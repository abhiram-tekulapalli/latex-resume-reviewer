/**
 * @file backend/middleware/errorHandler.ts
 * @description Centralized Express error-handling middleware preventing stack trace leaks in production.
 */

import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger.js';
import { config } from '../config/env.js';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  logger.error(`API Error on ${req.method} ${req.path}:`, err);

  const statusCode = err.status || err.statusCode || 500;
  const errorCode = err.code || 'INTERNAL_SERVER_ERROR';
  const message = err.message || 'An unexpected error occurred on the server.';

  res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message: message,
      ...(config.isProd ? {} : { details: err.stack }),
    },
  });
}
