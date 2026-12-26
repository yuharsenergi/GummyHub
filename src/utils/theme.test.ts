import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextTheme, resolveInitialTheme, sanitizeAppHref } from './theme';

test('resolveInitialTheme honors saved preference before system default', () => {
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(undefined, false), 'light');
  assert.equal(resolveInitialTheme('invalid', true), 'dark');
});

test('getNextTheme toggles cleanly between light and dark', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});

test('sanitizeAppHref allows safe relative, http, and https URLs only', () => {
  assert.equal(sanitizeAppHref('/gummyjay/'), '/gummyjay/');
  assert.equal(sanitizeAppHref('http://10.10.0.15:5174/'), 'http://10.10.0.15:5174/');
  assert.equal(sanitizeAppHref('https://gummyjay.kantor.local'), 'https://gummyjay.kantor.local/');
  assert.equal(sanitizeAppHref('javascript:alert(1)'), '#');
  assert.equal(sanitizeAppHref('   '), '#');
});
