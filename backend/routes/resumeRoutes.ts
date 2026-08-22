/**
 * @file backend/routes/resumeRoutes.ts
 * @description API endpoints for resume compilation, AI job analysis, and resume content generation.
 */

import { Router, Request, Response, NextFunction } from 'express';
import { CompilationService } from '../services/compilationService.js';
import { TemplateService, ResumeData } from '../services/templateService.js';
import { LLMService } from '../services/llmService.js';
import {
  validateCompileRequest,
  validateAnalyzeJobRequest,
  validateGenerateRequest,
} from '../middleware/validator.js';

const router = Router();

/**
 * POST /api/resume/compile
 * Compiles raw LaTeX source string into PDF.
 */
router.post(
  '/compile',
  validateCompileRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { latexSource, format } = req.body;
      const result = await CompilationService.compileLatex(latexSource);

      if (!result.success || !result.pdfBuffer) {
        res.status(422).json({
          success: false,
          error: {
            code: 'COMPILATION_FAILED',
            message: result.errorMessage || 'LaTeX compilation failed.',
            logs: result.logs,
          },
        });
        return;
      }

      // If client requests raw PDF binary via format query/body or Accept header
      const wantsBinary = format === 'binary' || req.headers.accept === 'application/pdf';

      if (wantsBinary) {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="resume.pdf"');
        res.send(result.pdfBuffer);
        return;
      }

      // Return base64 PDF payload with logs
      const pdfBase64 = result.pdfBuffer ? Buffer.from(result.pdfBuffer).toString('base64') : '';
      res.json({
        success: true,
        data: {
          pdfBase64,
          compiler: result.compiler,
          logs: result.logs,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * POST /api/resume/analyze-job
 * Compares candidate resume against job description using LLM.
 */
router.post(
  '/analyze-job',
  validateAnalyzeJobRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { jobDescription, resumeData } = req.body;
      const analysis = await LLMService.analyzeJobDescription(
        jobDescription,
        resumeData as ResumeData
      );

      res.json({
        success: true,
        data: analysis,
      });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * POST /api/resume/render
 * Pure template rendering without calling LLM (for fast real-time typing/editing).
 */
router.post('/render', (req: Request, res: Response, next: NextFunction) => {
  try {
    const { resumeData, templateId } = req.body;
    const latexSource = TemplateService.renderLatex(templateId || 'jakes_resume', resumeData);
    res.json({
      success: true,
      data: { latexSource },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/resume/generate
 * Generates tailored resume content and returns rendered LaTeX.
 */
router.post(
  '/generate',
  validateGenerateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { resumeData, jobDescription, templateId } = req.body;

      // 1. Optimize resume content via LLM
      const optimization = await LLMService.generateOptimizedResume(
        resumeData as ResumeData,
        jobDescription,
        templateId
      );

      // 2. Render LaTeX source code using template engine
      const latexSource = TemplateService.renderLatex(
        templateId || 'jakes_resume',
        optimization.optimizedResume
      );

      res.json({
        success: true,
        data: {
          optimizedResume: optimization.optimizedResume,
          latexSource,
          recommendations: optimization.recommendations,
          tailoredSummary: optimization.tailoredSummary,
          suggestedMasterAdditions: optimization.suggestedMasterAdditions || [],
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
