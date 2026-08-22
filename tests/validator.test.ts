/**
 * @file tests/validator.test.ts
 * @description Unit tests for input validation middleware logic.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCompileRequest } from '../backend/middleware/validator.js';

test('validateCompileRequest - rejects empty latexSource', () => {
  let statusCode = 0;
  let responseData: any = null;

  const req: any = { body: { latexSource: '' } };
  const res: any = {
    status: (code: number) => {
      statusCode = code;
      return {
        json: (data: any) => {
          responseData = data;
        },
      };
    },
  };
  const next = () => {};

  validateCompileRequest(req, res, next);
  assert.equal(statusCode, 400);
  assert.equal(responseData.error.code, 'INVALID_INPUT');
});
