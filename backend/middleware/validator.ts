/**
 * @file backend/middleware/validator.ts
 * @description Input validation middleware for incoming API payloads (resume data, job descriptions, compile requests).
 */

import { Request, Response, NextFunction } from 'express';

export function validateCompileRequest(req: Request, res: Response, next: NextFunction): void {
  const { latexSource } = req.body;

  if (!latexSource || typeof latexSource !== 'string' || latexSource.trim().length === 0) {
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_INPUT',
        message: 'Request body must include a non-empty "latexSource" string.',
      },
    });
    return;
  }

  if (latexSource.length > 500000) { // 500KB limit on raw latex
    res.status(400).json({
      success: false,
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'LaTeX source exceeds maximum allowed limit (500KB).',
      },
    });
    return;
  }

  next();
}

export function validateAnalyzeJobRequest(req: Request, res: Response, next: NextFunction): void {
  const { jobDescription, resumeData } = req.body;

  if (!jobDescription || typeof jobDescription !== 'string' || jobDescription.trim().length < 10) {
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JOB_DESCRIPTION',
        message: 'Job description must be a valid text string with at least 10 characters.',
      },
    });
    return;
  }

  if (!resumeData || typeof resumeData !== 'object') {
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_RESUME_DATA',
        message: 'Request must include a valid "resumeData" object.',
      },
    });
    return;
  }

  next();
}

export function validateGenerateRequest(req: Request, res: Response, next: NextFunction): void {
  const { resumeData, templateId } = req.body;

  if (!resumeData || typeof resumeData !== 'object') {
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_RESUME_DATA',
        message: 'Request must include a valid "resumeData" object.',
      },
    });
    return;
  }

  if (!templateId || typeof templateId !== 'string') {
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_TEMPLATE_ID',
        message: 'Request must include a valid "templateId" string.',
      },
    });
    return;
  }

  next();
}
