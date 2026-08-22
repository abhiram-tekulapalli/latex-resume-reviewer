/**
 * @file backend/utils/logger.ts
 * @description Lightweight server logger with timestamped info, warn, and error formatting.
 */

export const logger = {
  info: (message: string, ...meta: unknown[]) => {
    console.log(`[INFO] [${new Date().toISOString()}] ${message}`, ...meta);
  },
  warn: (message: string, ...meta: unknown[]) => {
    console.warn(`[WARN] [${new Date().toISOString()}] ${message}`, ...meta);
  },
  error: (message: string, error?: unknown) => {
    console.error(`[ERROR] [${new Date().toISOString()}] ${message}`, error || '');
  },
};
