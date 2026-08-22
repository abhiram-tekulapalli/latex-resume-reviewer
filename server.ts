/**
 * @file server.ts
 * @description Main application server combining Express REST API endpoints with Vite dev middleware / static serving.
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import apiRoutes from './backend/routes/apiRoutes.js';
import { errorHandler } from './backend/middleware/errorHandler.js';
import { logger } from './backend/utils/logger.js';
import { config } from './backend/config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = config.port;
  const HOST = config.host;

  // Middleware
  app.use(express.json({ limit: config.maxPayloadBytes }));
  app.use(express.urlencoded({ extended: true, limit: config.maxPayloadBytes }));

  // CORS headers
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept');
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
      return;
    }
    next();
  });

  // REST API Routes FIRST
  app.use('/api', apiRoutes);

  // Vite middleware for Development or Static Files for Production
  if (process.env.NODE_ENV !== 'production') {
    logger.info('Starting Vite development server middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    logger.info('Serving static production files from /dist...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Centralized Error Handler
  app.use(errorHandler);

  app.listen(PORT, HOST, () => {
    logger.info(`Server listening on http://${HOST}:${PORT} (Environment: ${config.nodeEnv})`);
  });
}

startServer().catch((err) => {
  logger.error('Failed to start server:', err);
  process.exit(1);
});
