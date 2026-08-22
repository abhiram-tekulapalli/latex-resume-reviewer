# Cloudflare Workers Deployment Guide

This LaTeX Resume Builder application is fully compatible with **Cloudflare Workers** and **Workers Static Assets**.

---

## 1. Architecture Overview

- **Frontend**: React 19 Single Page Application built with Vite into `./dist`.
- **Backend API & Asset Routing**: Handled via `worker.ts` with standard Web Fetch API (`Request`/`Response`).
- **Templates**: All 12 LaTeX templates are compiled into an in-memory catalog (`templateSources.ts`) with zero runtime disk I/O.
- **AI Job Matching**: Direct integration with Gemini 2.5 via `@google/genai` using Cloudflare environment bindings (`env.GEMINI_API_KEY`).
- **Static Assets**: Hosted using Cloudflare Workers Static Assets (`assets: { directory: "./dist" }`), avoiding legacy Workers Sites.

---

## 2. Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- A [Cloudflare account](https://dash.cloudflare.com/)

---

## 3. Local Development with Wrangler

1. Copy `.dev.vars.example` to `.dev.vars`:
   ```bash
   cp .dev.vars.example .dev.vars
   ```
2. Insert your Gemini API key in `.dev.vars`:
   ```env
   GEMINI_API_KEY="your-gemini-api-key"
   ```
3. Build the frontend assets and launch Wrangler dev server:
   ```bash
   npm run build
   npx wrangler dev
   ```

---

## 4. Deploying to Cloudflare

1. Log into your Cloudflare account via Wrangler CLI:
   ```bash
   npx wrangler login
   ```

2. Set your production secret for the Gemini API key:
   ```bash
   npx wrangler secret put GEMINI_API_KEY
   ```
   *(Paste your Gemini API key when prompted)*

3. Build and deploy:
   ```bash
   npm run deploy
   ```
   *(Or run `npm run build && npx wrangler deploy`)*

---

## 5. Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the local Express + Vite dev server (port 3000) |
| `npm run build` | Builds frontend assets to `dist/` and backend bundle |
| `npm run deploy` | Builds the project and deploys to Cloudflare Workers |
| `npm run wrangler:dev` | Runs local Cloudflare Worker preview with Wrangler |
| `npm test` | Runs the test suite |
