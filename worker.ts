/// <reference types="@cloudflare/workers-types" />

/**
 * @file worker.ts
 * @description Cloudflare Workers entry point with Workers Static Assets routing and native API endpoints.
 */

import { TemplateService, ResumeData } from './backend/services/templateService.js';
import { LLMService } from './backend/services/llmService.js';
import { CompilationService } from './backend/services/compilationService.js';

export interface Env {
  ASSETS: Fetcher;
  GEMINI_API_KEY?: string;
  OPENAI_API_KEY?: string;
  LLM_PROVIDER?: string;
}

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept',
};

function toBase64(bytes: Uint8Array | Buffer): string {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...CORS_HEADERS,
    },
  });
}

function errorResponse(code: string, message: string, status = 400, details?: unknown): Response {
  return jsonResponse(
    {
      success: false,
      error: {
        code,
        message,
        ...(details ? { details } : {}),
      },
    },
    status
  );
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // 1. CORS Preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: CORS_HEADERS,
      });
    }

    // 2. API Routes
    if (url.pathname.startsWith('/api/')) {
      try {
        return await handleApi(request, env, url);
      } catch (err: any) {
        return errorResponse('INTERNAL_SERVER_ERROR', err.message || 'Server error occurred', 500);
      }
    }

    // 3. Static Assets (Frontend Single-Page App)
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Static asset handler not configured', { status: 500 });
  },
};

async function handleApi(request: Request, env: Env, url: URL): Promise<Response> {
  const path = url.pathname;
  const method = request.method;

  // GET /api/health
  if (method === 'GET' && path === '/api/health') {
    const hasGeminiKey = Boolean(env.GEMINI_API_KEY || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : undefined));
    return jsonResponse({
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      runtime: 'cloudflare-workers',
      services: {
        tectonicCompiler: 'cloudflare-worker-safe',
        llmProvider: env.LLM_PROVIDER || 'gemini',
        geminiConfigured: hasGeminiKey,
        openAiConfigured: Boolean(env.OPENAI_API_KEY),
      },
    });
  }

  // GET /api/templates
  if (method === 'GET' && path === '/api/templates') {
    const templates = TemplateService.getTemplates();
    return jsonResponse({
      success: true,
      data: templates,
    });
  }

  // GET /api/templates/:id
  if (method === 'GET' && path.startsWith('/api/templates/')) {
    const id = path.replace('/api/templates/', '').trim();
    try {
      const source = TemplateService.getTemplateSource(id);
      return jsonResponse({
        success: true,
        data: { id, latexSource: source },
      });
    } catch (err: any) {
      return errorResponse('TEMPLATE_NOT_FOUND', err.message || 'Template not found.', 404);
    }
  }

  // POST /api/resume/render
  if (method === 'POST' && path === '/api/resume/render') {
    const body = (await request.json().catch(() => ({}))) as { resumeData?: ResumeData; templateId?: string };
    if (!body.resumeData) {
      return errorResponse('INVALID_RESUME_DATA', 'Missing resumeData payload');
    }
    const latexSource = TemplateService.renderLatex(body.templateId || 'jakes_resume', body.resumeData);
    return jsonResponse({
      success: true,
      data: { latexSource },
    });
  }

  // POST /api/resume/compile
  if (method === 'POST' && path === '/api/resume/compile') {
    const body = (await request.json().catch(() => ({}))) as { latexSource?: string; format?: string };
    if (!body.latexSource || typeof body.latexSource !== 'string') {
      return errorResponse('INVALID_INPUT', 'Request body must include a non-empty latexSource string.');
    }

    const result = await CompilationService.compileLatex(body.latexSource);
    if (!result.success || !result.pdfBuffer) {
      return errorResponse('COMPILATION_FAILED', result.errorMessage || 'LaTeX compilation failed.', 422, result.logs);
    }

    if (body.format === 'binary' || request.headers.get('accept') === 'application/pdf') {
      return new Response(result.pdfBuffer, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'inline; filename="resume.pdf"',
          ...CORS_HEADERS,
        },
      });
    }

    return jsonResponse({
      success: true,
      data: {
        pdfBase64: toBase64(result.pdfBuffer),
        compiler: result.compiler,
        logs: result.logs,
      },
    });
  }

  // POST /api/resume/analyze-job
  if (method === 'POST' && path === '/api/resume/analyze-job') {
    const body = (await request.json().catch(() => ({}))) as { jobDescription?: string; resumeData?: ResumeData };
    if (!body.jobDescription || body.jobDescription.length < 10) {
      return errorResponse('INVALID_JOB_DESCRIPTION', 'Job description must be at least 10 characters.');
    }
    if (!body.resumeData || typeof body.resumeData !== 'object') {
      return errorResponse('INVALID_RESUME_DATA', 'Request must include a valid resumeData object.');
    }

    const apiKey = env.GEMINI_API_KEY || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : undefined);
    const analysis = await LLMService.analyzeJobDescription(body.jobDescription, body.resumeData, apiKey);

    return jsonResponse({
      success: true,
      data: analysis,
    });
  }

  // POST /api/resume/generate
  if (method === 'POST' && path === '/api/resume/generate') {
    const body = (await request.json().catch(() => ({}))) as {
      resumeData?: ResumeData;
      jobDescription?: string;
      templateId?: string;
    };
    if (!body.resumeData || typeof body.resumeData !== 'object') {
      return errorResponse('INVALID_RESUME_DATA', 'Request must include a valid resumeData object.');
    }

    const templateId = body.templateId || 'jakes_resume';
    const apiKey = env.GEMINI_API_KEY || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : undefined);

    const optimization = await LLMService.generateOptimizedResume(
      body.resumeData,
      body.jobDescription,
      templateId,
      apiKey
    );

    const latexSource = TemplateService.renderLatex(templateId, optimization.optimizedResume);

    return jsonResponse({
      success: true,
      data: {
        optimizedResume: optimization.optimizedResume,
        latexSource,
        recommendations: optimization.recommendations,
        tailoredSummary: optimization.tailoredSummary,
        suggestedMasterAdditions: optimization.suggestedMasterAdditions || [],
      },
    });
  }

  return errorResponse('NOT_FOUND', `Route not found: ${method} ${path}`, 404);
}
