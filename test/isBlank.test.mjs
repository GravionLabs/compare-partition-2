import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isBlank } from '../src/isBlank.mjs';

test('is true for an empty text', () => {
  assert.equal(isBlank(''), true);
});

test('is true for a text of only whitespace', () => {
  assert.equal(isBlank(' \t\n'), true);
});

test('is false for a text with other characters between whitespace', () => {
  assert.equal(isBlank(' a '), false);
});
