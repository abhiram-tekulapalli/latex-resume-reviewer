/**
 * @file backend/routes/apiRoutes.ts
 * @description Main REST API router combining health check, template catalog, and resume compiler endpoints.
 */

import { Router, Request, Response } from 'express';
import templateRoutes from './templateRoutes.js';
import resumeRoutes from './resumeRoutes.js';
import { config } from '../config/env.js';
import fs from 'fs';
import path from 'path';

const router = Router();

/**
 * GET /api/health
 * System health and service configuration check.
 */
router.get('/health', (req: Request, res: Response) => {
  let hasTectonic = false;
  try {
    if (typeof process !== 'undefined' && typeof process.cwd === 'function' && typeof fs.existsSync === 'function') {
      const customBin = path.resolve(process.cwd(), config.tectonicPath || './bin/tectonic');
      const localBin = path.resolve(process.cwd(), 'bin', 'tectonic');
      hasTectonic = fs.existsSync(customBin) || fs.existsSync(localBin);
    }
  } catch {
    hasTectonic = false;
  }

  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    services: {
      tectonicCompiler: hasTectonic ? 'available' : 'fallback-pdfkit',
      llmProvider: config.llmProvider,
      geminiConfigured: Boolean(config.geminiApiKey || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : undefined)),
      openAiConfigured: Boolean(config.openAiApiKey),
    },
  });
});

router.use('/templates', templateRoutes);
router.use('/resume', resumeRoutes);

export default router;
