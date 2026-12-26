import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findAppByPath,
  getNextQuipIndex,
  isHomePath,
  normalizePathname,
  resolveRouteState,
  shouldInterceptAppClick,
} from './routeMatch';

const SAMPLE_APPS = [
  {
    id: 'gummyjay',
    label: 'GummyJay',
    description: 'JSON editor',
    url: '/gummyjay/',
    accentHex: '#1D4ED8',
    accentDarkHex: '#60A5FA',
    deployed: true,
  },
  {
    id: 'gummystore',
    label: 'GummyStore',
    description: 'Asset catalog',
    url: '/gummystore/',
    accentHex: '#B45309',
    accentDarkHex: '#FBBF24',
    deployed: false,
  },
];

test('normalizePathname strips trailing slashes and queries', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/gummyjay///'), '/gummyjay');
  assert.equal(normalizePathname('/gummyjay/?tab=1'), '/gummyjay');
  assert.equal(normalizePathname('gummyjay'), '/gummyjay');
});

test('isHomePath matches root and index.html only', () => {
  assert.equal(isHomePath('/'), true);
  assert.equal(isHomePath('/index.html'), true);
  assert.equal(isHomePath('/gummyjay/'), false);
});

test('findAppByPath matches configured app subpath case-insensitively', () => {
  assert.equal(findAppByPath('/GummyJay/', SAMPLE_APPS)?.id, 'gummyjay');
  assert.equal(findAppByPath('/gummyjay/settings', SAMPLE_APPS)?.id, 'gummyjay');
  assert.equal(findAppByPath('/unknown', SAMPLE_APPS), null);
});

test('resolveRouteState returns home or not-cooked with matched app', () => {
  assert.deepEqual(resolveRouteState('/', SAMPLE_APPS), { view: 'home' });

  const matched = resolveRouteState('/gummyjay/', SAMPLE_APPS);
  assert.equal(matched.view, 'not-cooked');
  if (matched.view === 'not-cooked') {
    assert.equal(matched.app?.id, 'gummyjay');
    assert.equal(matched.requestedPath, '/gummyjay');
  }

  const missing = resolveRouteState('/missing-app', SAMPLE_APPS);
  assert.equal(missing.view, 'not-cooked');
  if (missing.view === 'not-cooked') {
    assert.equal(missing.app, null);
    assert.equal(missing.requestedPath, '/missing-app');
  }
});

test('shouldInterceptAppClick returns true when undeployed or URL empty', () => {
  assert.equal(shouldInterceptAppClick({ url: '/gummyjay/', deployed: true }), false);
  assert.equal(shouldInterceptAppClick({ url: '/gummystore/', deployed: false }), true);
  assert.equal(shouldInterceptAppClick({ url: '   ', deployed: true }), true);
});

test('getNextQuipIndex wraps around cleanly', () => {
  assert.equal(getNextQuipIndex(0, 3), 1);
  assert.equal(getNextQuipIndex(2, 3), 0);
  assert.equal(getNextQuipIndex(0, 0), 0);
});
