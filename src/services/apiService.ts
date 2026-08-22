/**
 * @file src/services/apiService.ts
 * @description REST API client for interacting with backend endpoints (templates, compilation, AI job analyzer, AI resume generator).
 */

import { ResumeData, TemplateMetadata, JobAnalysisResult, OptimizationResult } from '../types.js';

const API_BASE = '/api';

export const apiService = {
  /**
   * Fetches list of available LaTeX resume templates.
   */
  async getTemplates(): Promise<TemplateMetadata[]> {
    const response = await fetch(`${API_BASE}/templates`);
    const data = (await response.json()) as { success: boolean; data: TemplateMetadata[]; error?: { message?: string } };
    if (!response.ok || !data.success) {
      throw new Error(data.error?.message || 'Failed to fetch templates.');
    }
    return data.data;
  },

  /**
   * Fetches raw LaTeX template source code by template ID.
   */
  async getTemplateSource(templateId: string): Promise<string> {
    const response = await fetch(`${API_BASE}/templates/${templateId}`);
    const data = (await response.json()) as { success: boolean; data: { id: string; latexSource: string }; error?: { message?: string } };
    if (!response.ok || !data.success) {
      throw new Error(data.error?.message || 'Failed to fetch template source.');
    }
    return data.data.latexSource;
  },

  /**
   * Fast template rendering (without LLM call) for real-time form editing.
   */
  async renderLatex(resumeData: ResumeData, templateId: string): Promise<string> {
    const response = await fetch(`${API_BASE}/resume/render`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeData, templateId }),
    });

    const data = (await response.json()) as { success: boolean; data: { latexSource: string }; error?: { message?: string } };
    if (!response.ok || !data.success) {
      throw new Error(data.error?.message || 'Template rendering failed.');
    }
    return data.data.latexSource;
  },

  /**
   * Compiles LaTeX source string into PDF base64 payload.
   */
  async compileLatex(latexSource: string): Promise<{ pdfBase64: string; compiler: string; logs: string }> {
    const response = await fetch(`${API_BASE}/resume/compile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ latexSource }),
    });

    const data = (await response.json()) as {
      success: boolean;
      data: { pdfBase64: string; compiler: string; logs: string };
      error?: { message?: string };
    };
    if (!response.ok || !data.success) {
      throw new Error(data.error?.message || 'LaTeX compilation failed.');
    }
    return data.data;
  },

  /**
   * Analyzes candidate resume against job description.
   */
  async analyzeJob(jobDescription: string, resumeData: ResumeData): Promise<JobAnalysisResult> {
    const response = await fetch(`${API_BASE}/resume/analyze-job`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobDescription, resumeData }),
    });

    const data = (await response.json()) as {
      success: boolean;
      data: JobAnalysisResult;
      error?: { message?: string };
    };
    if (!response.ok || !data.success) {
      throw new Error(data.error?.message || 'Job analysis failed.');
    }
    return data.data;
  },

  /**
   * Generates AI-optimized resume content and rendered LaTeX source.
   */
  async generateOptimizedResume(
    resumeData: ResumeData,
    jobDescription: string,
    templateId: string
  ): Promise<OptimizationResult> {
    const response = await fetch(`${API_BASE}/resume/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeData, jobDescription, templateId }),
    });

    const data = (await response.json()) as {
      success: boolean;
      data: OptimizationResult;
      error?: { message?: string };
    };
    if (!response.ok || !data.success) {
      throw new Error(data.error?.message || 'Resume optimization failed.');
    }
    return data.data;
  },
};
