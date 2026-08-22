# 📄 LaTeX Resume Builder & AI Job Analyzer

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb.svg)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8.svg)](https://tailwindcss.com/)
[![Tectonic Engine](https://img.shields.io/badge/Engine-Tectonic_LaTeX-008080.svg)](https://tectonic-typesetting.github.io/)

An open-source, full-stack web application for creating, tailoring, and compiling professional LaTeX resumes. Powered by an isolated **Tectonic compilation engine** for fast vector PDF rendering and **AI Job Matching** for ATS optimization and keyword alignment.

---

## ✨ Features

- 🎨 **12+ Battle-Tested LaTeX Templates**: Professional templates suitable for Software Engineers, Tech Leads, Executives, and General ATS compliance (e.g., *Jake's Resume*, *Deedy Style*, *RenderCV Classic*, *Modern SWE*, *Minimal ATS*).
- 🤖 **AI-Powered ATS Job Analyzer**: Upload or paste job descriptions to analyze keyword density, generate ATS match scores, identify missing skills, and receive fact-grounded bullet point suggestions.
- ⚡ **Instant PDF Compilation**: Compiles raw LaTeX into high-quality PDFs in milliseconds using a local or cloud Tectonic engine—no massive TeXLive distribution required.
- 🛡️ **LaTeX Escaping & Validation**: Automated escaping of LaTeX reserved characters (`#`, `$`, `%`, `&`, `_`, `{`, `}`, `~`, `^`, `\`) to eliminate compilation errors before rendering.
- 👁️ **Live Visual Preview & Editor**: Split-screen workflow with direct section forms (Experience, Education, Projects, Skills, Certifications) and visual template gallery preview.
- 🌐 **Provider Agnostic LLM Support**: Seamlessly switch between Google Gemini (`gemini-2.5-flash`) and OpenAI (`gpt-4o-mini`).
- 🚀 **Edge & Node Ready**: Dual architecture designed to run on a Node.js Express backend or deploy serverless to Cloudflare Workers with PDF compiled via API.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Motion (Framer Motion)
- **Backend**: Node.js, Express, Cloudflare Workers API
- **PDF Compiler**: Tectonic (XeTeX-compatible engine with on-demand package downloading)
- **AI / LLM Integration**: `@google/genai` (Gemini 2.5 Flash), OpenAI API (`gpt-4o-mini`)
- **Build System**: Vite, `esbuild`, `tsx`

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm** or **bun** / **pnpm**
- **Tectonic CLI** *(Optional for local PDF compilation, or mock/fallback mode will be used)*

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/latex-resume-builder.git
   cd latex-resume-builder
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy the example environment file and set your API keys:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local`:
   ```env
   PORT=3000
   LLM_PROVIDER=gemini
   GEMINI_API_KEY="your_gemini_api_key_here"
   # OPENAI_API_KEY="your_openai_api_key_here"
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔧 Tectonic Engine Setup

For real local PDF compilation from LaTeX code, install the **Tectonic** executable:

- **Windows (Scoop / Cargo / Direct download)**:
  ```powershell
  cargo install tectonic
  # or download binary and place it at ./bin/tectonic.exe
  ```
- **macOS (Homebrew)**:
  ```bash
  brew install tectonic
  ```
- **Linux**:
  ```bash
  cargo install tectonic
  # or apt / dnf where available
  ```

If Tectonic is not found on your system path or in `./bin/tectonic`, the application gracefully falls back to structured PDF compilation or client-side rendering mode.

---

## 📂 Project Structure

```text
latex-resume-builder/
├── backend/
│   ├── config/              # Environment config loader
│   ├── middleware/          # Error handler and request validators
│   ├── routes/              # API routes (compile, analyze, templates)
│   ├── services/            # Tectonic compilation, LLM, and template logic
│   ├── templates/           # 12+ LaTeX (.tex) templates
│   └── utils/               # LaTeX escaper and logging utilities
├── src/
│   ├── components/          # UI components (FormSections, PdfViewer, JobAnalyzer, etc.)
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # HomePage, BuilderPage, DocsPage
│   ├── services/            # Frontend API service
│   └── utils/               # Sample resume data
├── tests/                   # Suite of unit and integration tests
├── server.ts                # Express development server
├── worker.ts                # Cloudflare Worker entry point
├── wrangler.jsonc           # Cloudflare deployment configuration
└── vite.config.ts           # Vite bundler configuration
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/templates` | List all available LaTeX resume templates |
| `GET` | `/api/templates/:id` | Get raw LaTeX template content by ID |
| `POST` | `/api/compile` | Compile LaTeX code or JSON data into a PDF document |
| `POST` | `/api/analyze-job` | Match resume content against a job description using AI |
| `GET` | `/api/health` | Service health status check |

---

## 🧪 Running Tests

Execute the test suite using Node's built-in test runner with `tsx`:

```bash
npm test
```

To run TypeScript type checks:

```bash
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

This project is licensed under the [MIT License](LICENSE).

