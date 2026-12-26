import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createAppSlug,
  createComponentName,
  generateConfigSnippet,
  getNextTabIndex,
  getTransitionDirection,
  resolveActiveAppId,
  resolveSelectedAppId,
  validateAppDraft,
} from './appNavigation';

const SAMPLE_APPS = [
  { id: 'gummyjay' },
  { id: 'gummyfrog' },
  { id: 'gummybear' },
];

test('createAppSlug normalizes whitespace and symbols', () => {
  assert.equal(createAppSlug('  Gummy Bear!  '), 'gummy-bear');
  assert.equal(createAppSlug('My___App'), 'myapp');
  assert.equal(createAppSlug('!!!'), '');
});

test('createComponentName outputs PascalCase App component name', () => {
  assert.equal(createComponentName('gummy bear'), 'GummyBearApp');
  assert.equal(createComponentName('GummyFox'), 'GummyFoxApp');
});

test('resolveSelectedAppId returns null when empty or unknown', () => {
  assert.equal(resolveSelectedAppId('GUMMYFROG', SAMPLE_APPS), 'gummyfrog');
  assert.equal(resolveSelectedAppId('unknown', SAMPLE_APPS), null);
  assert.equal(resolveSelectedAppId(null, SAMPLE_APPS), null);
  assert.equal(resolveSelectedAppId('   ', SAMPLE_APPS), null);
});

test('resolveActiveAppId matches case-insensitively and falls back to first', () => {
  assert.equal(resolveActiveAppId('GUMMYFROG', SAMPLE_APPS), 'gummyfrog');
  assert.equal(resolveActiveAppId('unknown', SAMPLE_APPS), 'gummyjay');
  assert.equal(resolveActiveAppId(null, SAMPLE_APPS), 'gummyjay');
});

test('getTransitionDirection computes forward and backward direction', () => {
  assert.equal(getTransitionDirection('gummyjay', 'gummyfrog', SAMPLE_APPS), 1);
  assert.equal(getTransitionDirection('gummyfrog', 'gummyjay', SAMPLE_APPS), -1);
  assert.equal(getTransitionDirection('gummyfrog', 'gummyfrog', SAMPLE_APPS), 1);
});

test('getNextTabIndex wraps properly for keyboard navigation', () => {
  assert.equal(getNextTabIndex(0, 'ArrowLeft', 3), 2);
  assert.equal(getNextTabIndex(2, 'ArrowRight', 3), 0);
  assert.equal(getNextTabIndex(1, 'Home', 3), 0);
  assert.equal(getNextTabIndex(1, 'End', 3), 2);
});

test('validateAppDraft catches empty and duplicate IDs', () => {
  assert.equal(
    validateAppDraft({ name: '   ', shortDesc: '', accentKey: 'amber' }, ['gummyjay', 'gummyfrog'])
      .valid,
    false,
  );
  const dup = validateAppDraft(
    { name: 'GummyJay', shortDesc: '', accentKey: 'amber' },
    ['gummyjay', 'gummyfrog'],
  );
  assert.equal(dup.valid, false);
  assert.match(dup.error ?? '', /sudah terdaftar/);

  const ok = validateAppDraft(
    { name: 'Gummy Bear', shortDesc: 'Catatan ringan', accentKey: 'amber' },
    ['gummyjay', 'gummyfrog'],
  );
  assert.equal(ok.valid, true);
  assert.equal(ok.slug, 'gummy-bear');
  assert.equal(ok.componentName, 'GummyBearApp');
});

test('generateConfigSnippet includes required fields', () => {
  const snippet = generateConfigSnippet({
    id: 'gummy-bear',
    label: 'Gummy Bear',
    shortDesc: "Pengatur catatan's cepat",
    accentHex: '#B45309',
    softBgHex: '#FFFBEB',
    componentName: 'GummyBearApp',
  });
  assert.match(snippet, /id: 'gummy-bear'/);
  assert.match(snippet, /component: GummyBearApp/);
  assert.match(snippet, /catatan\\'s/);
});
