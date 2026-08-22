/**
 * @file tests/latexEscaper.test.ts
 * @description Unit tests for LaTeX character escaping and object sanitization.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeLatex, sanitizeObjectForLatex } from '../backend/utils/latexEscaper.js';

test('escapeLatex - handles special characters correctly', () => {
  const input = 'Software & Systems: 100% #1 $50k _test_ {foo} ~bar^';
  const expected = 'Software \\& Systems: 100\\% \\#1 \\$50k \\_test\\_ \\{foo\\} \\textasciitilde{}bar\\textasciicircum{}';
  assert.equal(escapeLatex(input), expected);
});

test('escapeLatex - handles null and undefined safely', () => {
  assert.equal(escapeLatex(null), '');
  assert.equal(escapeLatex(undefined), '');
});

test('sanitizeObjectForLatex - recursively sanitizes nested objects', () => {
  const raw = {
    name: 'Jane & John',
    skills: ['C++', 'R&D', '100%'],
    nested: {
      key: '$100k',
    },
  };

  const sanitized = sanitizeObjectForLatex(raw);
  assert.equal(sanitized.name, 'Jane \\& John');
  assert.equal(sanitized.skills[0], 'C++');
  assert.equal(sanitized.skills[1], 'R\\&D');
  assert.equal(sanitized.skills[2], '100\\%');
  assert.equal(sanitized.nested.key, '\\$100k');
});
