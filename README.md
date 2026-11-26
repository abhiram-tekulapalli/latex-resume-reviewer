# LaTeX Resume Builder & AI Job Analyzer

<p align="center">
  <img src="https://raw.githubusercontent.com/abhiram-tekulapalli/project_readme_assets/main/header.svg" alt="LaTeX Resume Builder & AI Job Analyzer" width="100%" />
</p>

<p align="center">
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"></a>
  <a href="https://tectonic-typesetting.github.io/"><img src="https://img.shields.io/badge/Engine-Tectonic_LaTeX-008080?style=for-the-badge&logo=latex&logoColor=white" alt="Tectonic"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"></a>
  <a href="https://developers.cloudflare.com/workers/"><img src="https://img.shields.io/badge/Cloudflare-Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare Workers"></a>
  <a href="https://ai.google.dev/"><img src="https://img.shields.io/badge/Gemini-2.5%20Flash-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini"></a>
  <a href="https://openai.com/"><img src="https://img.shields.io/badge/OpenAI-gpt--4o--mini-412991?style=for-the-badge&logo=openai&logoColor=white" alt="OpenAI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="License"></a>
</p>

---

## 🎯 Overview

An open-source, full-stack web application for creating, tailoring, and compiling professional LaTeX resumes. Powered by an isolated **Tectonic compilation engine** for fast vector PDF rendering and **AI Job Matching** for ATS optimization and keyword alignment.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎨 **12+ Battle-Tested Templates** | Professional LaTeX templates for Software Engineers, Tech Leads, Executives, ATS compliance — *Jake's Resume*, *Deedy Style*, *RenderCV Classic*, *Modern SWE*, *Minimal ATS*, and more |
| 🤖 **AI-Powered ATS Job Analyzer** | Upload/paste job descriptions → keyword density analysis, ATS match scores, missing skills identification, fact-grounded bullet suggestions |
| ⚡ **Instant PDF Compilation** | Raw LaTeX → high-quality PDF in milliseconds via local or cloud Tectonic — no massive TeXLive distribution required |
| 🛡️ **LaTeX Escaping & Validation** | Automated escaping of reserved chars (`#`, `$`, `%`, `&`, `_`, `{`, `}`, `~`, `^`, `\`) to eliminate compilation errors |
| 👁️ **Live Visual Preview & Editor** | Split-screen workflow: direct section forms (Experience, Education, Projects, Skills, Certifications) + visual template gallery |
| 🌐 **Provider-Agnostic LLM Support** | Seamlessly switch between Google Gemini (`gemini-2.5-flash`) and OpenAI (`gpt-4o-mini`) |
| 🚀 **Edge & Node Ready** | Dual architecture: Node.js Express backend **or** serverless Cloudflare Workers with PDF compiled via API |

---

## 🛠️ Tech Stack

<div align="center">

| Category | Tools |
|----------|-------|
| **Frontend** | React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Motion (Framer Motion) |
| **Backend** | Node.js, Express, Cloudflare Workers API |
| **PDF Compiler** | Tectonic (XeTeX-compatible, on-demand package downloading) |
| **AI / LLM** | `@google/genai` (Gemini 2.5 Flash), OpenAI API (`gpt-4o-mini`) |
| **Build System** | Vite, `esbuild`, `tsx` |

</div>

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: v18.0.0+
- **npm** / **bun** / **pnpm**
- **Tectonic CLI** *(Optional — mock/fallback mode available)*

### Installation

```bash
# Clone the repository
git clone https://github.com/abhiram-tekulapalli/latex-resume-reviewer.git
cd latex-resume-reviewer

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
```

Edit `.env.local`:
```env
PORT=3000
LLM_PROVIDER=gemini
GEMINI_API_KEY="your_gemini_api_key_here"
# OPENAI_API_KEY="your_openai_api_key_here"
```

### Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔧 Tectonic Engine Setup

For real local PDF compilation from LaTeX:

| OS | Command |
|----|---------|
| **Windows** (Scoop/Cargo) | `cargo install tectonic` or download binary to `./bin/tectonic.exe` |
| **macOS** (Homebrew) | `brew install tectonic` |
| **Linux** | `cargo install tectonic` |

> If Tectonic is not found on PATH or in `./bin/tectonic`, the app gracefully falls back to structured PDF compilation or client-side rendering mode.

---

## 📂 Project Structure

```
latex-resume-builder/
├── backend/
│   ├── config/              # Environment config loader
│   ├── middleware/          # Error handler, request validators
│   ├── routes/              # API routes (compile, analyze, templates)
│   ├── services/            # Tectonic compilation, LLM, template logic
│   ├── templates/           # 12+ LaTeX (.tex) templates
│   └── utils/               # LaTeX escaper, logging utilities
├── src/
│   ├── components/          # UI components (FormSections, PdfViewer, JobAnalyzer, etc.)
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # HomePage, BuilderPage, DocsPage
│   ├── services/            # Frontend API service
│   └── utils/               # Sample resume data
├── tests/                   # Unit & integration tests
├── server.ts                # Express development server
├── worker.ts                # Cloudflare Worker entry point
├── wrangler.jsonc           # Cloudflare deployment config
└── vite.config.ts           # Vite bundler config
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/templates` | List all available LaTeX resume templates |
| `GET` | `/api/templates/:id` | Get raw LaTeX template content by ID |
| `POST` | `/api/compile` | Compile LaTeX code or JSON data into PDF |
| `POST` | `/api/analyze-job` | Match resume against job description using AI |
| `GET` | `/api/health` | Service health status check |

---

## 🧪 Running Tests

```bash
# Test suite
npm test

# Type checks
npm run lint
```

---

## 🚀 Deployment

### Node.js Production Build
```bash
npm run build
npm start
```

### Cloudflare Workers Deployment
```bash
npm run deploy
```

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

---

<p align="center">
  <img src="https://raw.githubusercontent.com/abhiram-tekulapalli/project_readme_assets/main/footer.svg" alt="Footer" width="100%" />
</p>