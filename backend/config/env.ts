/**
 * @file backend/config/env.ts
 * @description Centralized configuration helper for loading and validating environment variables.
 */

import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  host: process.env.HOST || '0.0.0.0',
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',

  // LLM Provider options: 'gemini' | 'openai'
  llmProvider: process.env.LLM_PROVIDER || 'gemini',
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  openAiApiKey: process.env.OPENAI_API_KEY || '',
  openAiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',

  // Tectonic compilation path override
  tectonicPath: process.env.TECTONIC_PATH || './bin/tectonic',

  // Security & Limits
  maxPayloadBytes: 2 * 1024 * 1024, // 2MB
  compilationTimeoutMs: 15000, // 15s timeout
};
