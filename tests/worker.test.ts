/// <reference types="@cloudflare/workers-types" />

/**
 * @file tests/worker.test.ts
 * @description Unit tests for Cloudflare Worker entry point and API routes.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { Env } from '../worker.js';

const mockEnv: Env = {
  ASSETS: {
    fetch: async (req: Request) => new Response('Mock SPA index.html', { status: 200 }),
  } as any,
  GEMINI_API_KEY: 'test-gemini-key',
  LLM_PROVIDER: 'gemini',
};

const mockCtx: ExecutionContext = {
  waitUntil: () => {},
  passThroughOnException: () => {},
} as any;

test('Worker - handles CORS OPTIONS preflight', async () => {
  const req = new Request('https://resume-app.workers.dev/api/health', {
    method: 'OPTIONS',
  });
  const res = await worker.fetch(req, mockEnv, mockCtx);
  assert.equal(res.status, 204);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');
});

test('Worker - handles GET /api/health', async () => {
  const req = new Request('https://resume-app.workers.dev/api/health');
  const res = await worker.fetch(req, mockEnv, mockCtx);
  assert.equal(res.status, 200);
  const data = (await res.json()) as any;
  assert.equal(data.status, 'ok');
  assert.equal(data.runtime, 'cloudflare-workers');
  assert.equal(data.services.geminiConfigured, true);
});

test('Worker - handles GET /api/templates', async () => {
  const req = new Request('https://resume-app.workers.dev/api/templates');
  const res = await worker.fetch(req, mockEnv, mockCtx);
  assert.equal(res.status, 200);
  const json = (await res.json()) as any;
  assert.equal(json.success, true);
  assert.ok(Array.isArray(json.data));
  assert.ok(json.data.length >= 12);
});

test('Worker - handles GET /api/templates/:id', async () => {
  const req = new Request('https://resume-app.workers.dev/api/templates/jakes_resume');
  const res = await worker.fetch(req, mockEnv, mockCtx);
  assert.equal(res.status, 200);
  const json = (await res.json()) as any;
  assert.equal(json.success, true);
  assert.ok(json.data.latexSource.includes('\\documentclass'));
});

test('Worker - handles POST /api/resume/render', async () => {
  const req = new Request('https://resume-app.workers.dev/api/resume/render', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      templateId: 'minimal_ats',
      resumeData: {
        personalInfo: {
          fullName: 'Bob Smith',
          email: 'bob@example.com',
          phone: '123-4567',
        },
        education: [],
        experience: [],
        projects: [],
        skills: {
          languages: ['Rust', 'TypeScript'],
        },
      },
    }),
  });
  const res = await worker.fetch(req, mockEnv, mockCtx);
  assert.equal(res.status, 200);
  const json = (await res.json()) as any;
  assert.equal(json.success, true);
  assert.ok(json.data.latexSource.includes('Bob Smith'));
});

test('Worker - handles POST /api/resume/compile', async () => {
  const req = new Request('https://resume-app.workers.dev/api/resume/compile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      latexSource: '\\documentclass{article}\\begin{document}\\section{Experience}\\item Software Engineer at Google\\end{document}',
    }),
  });
  const res = await worker.fetch(req, mockEnv, mockCtx);
  assert.equal(res.status, 200);
  const json = (await res.json()) as any;
  assert.equal(json.success, true);
  assert.ok(json.data.pdfBase64.length > 50);
  assert.equal(json.data.compiler, 'jspdf-universal');
});

test('Worker - falls back to static assets for non-API routes', async () => {
  const req = new Request('https://resume-app.workers.dev/');
  const res = await worker.fetch(req, mockEnv, mockCtx);
  assert.equal(res.status, 200);
  const text = await res.text();
  assert.equal(text, 'Mock SPA index.html');
});
