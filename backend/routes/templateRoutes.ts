/**
 * @file backend/routes/templateRoutes.ts
 * @description API endpoints for querying LaTeX template catalog and source code.
 */

import { Router, Request, Response } from 'express';
import { TemplateService } from '../services/templateService.js';

const router = Router();

/**
 * GET /api/templates
 * Returns list of available LaTeX resume templates.
 */
router.get('/', (req: Request, res: Response) => {
  const templates = TemplateService.getTemplates();
  res.json({
    success: true,
    data: templates,
  });
});

/**
 * GET /api/templates/:id
 * Returns raw LaTeX source code for a specific template.
 */
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const source = TemplateService.getTemplateSource(id);
    res.json({
      success: true,
      data: {
        id,
        latexSource: source,
      },
    });
  } catch (err: any) {
    res.status(404).json({
      success: false,
      error: {
        code: 'TEMPLATE_NOT_FOUND',
        message: err.message || 'Template not found.',
      },
    });
  }
});

export default router;
