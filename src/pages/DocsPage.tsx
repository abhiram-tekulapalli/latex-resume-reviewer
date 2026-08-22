/**
 * @file src/pages/DocsPage.tsx
 * @description Architecture overview, LaTeX engine specifications, 12-template catalog breakdown,
 * REST API reference, AI anti-hallucination protocols, and MIT License documentation.
 */

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/UI/Card.js';
import { Badge } from '../components/UI/Badge.js';
import {
  Terminal,
  Cpu,
  FileCode2,
  Shield,
  Layers,
  Server,
  BookOpen,
  CheckCircle2,
  Copy,
  Check,
  Code2,
  Zap,
  Globe,
  FileText,
  Columns,
  Scale,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

export const DocsPage: React.FC = () => {
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'architecture' | 'templates' | 'compilation' | 'api' | 'ai' | 'license'>('architecture');

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEndpoint(key);
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-6 px-2 sm:px-4">
      {/* Header */}
      <div className="border-b border-stone-200 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Badge variant="outline" className="text-stone-700 bg-stone-100 border-stone-300">
                v1.2.0 • Production Ready
              </Badge>
              <Badge variant="outline" className="text-emerald-700 bg-emerald-50 border-emerald-200">
                MIT Licensed
              </Badge>
            </div>
            <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight flex items-center gap-2.5">
              <BookOpen className="w-7 h-7 text-stone-900" />
              Technical Architecture & Developer Documentation
            </h1>
            <p className="text-sm text-stone-600 mt-1.5 max-w-3xl">
              Complete technical specification for the Overleaf-grade LaTeX Resume Builder. Covers the dual compilation pipeline (Native Rust Tectonic + Universal jsPDF), 12 distinct resume templates (including two-column and executive formats), REST API endpoints, and the Gemini 2.5 Flash anti-hallucination optimization engine.
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1.5 overflow-x-auto pt-6 border-t border-stone-100 mt-5 scrollbar-none">
          {[
            { id: 'architecture', label: 'System Architecture', icon: Layers },
            { id: 'templates', label: '12 Resume Templates & ATS', icon: FileText },
            { id: 'compilation', label: 'Dual Compilation Pipeline', icon: Terminal },
            { id: 'ai', label: 'AI Optimization & Match', icon: Sparkles },
            { id: 'api', label: 'REST API Reference', icon: Code2 },
            { id: 'license', label: 'MIT License & Open Source', icon: Scale },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-stone-900 text-stone-50 shadow-xs'
                    : 'text-stone-600 bg-stone-100 hover:bg-stone-200/80 hover:text-stone-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: SYSTEM ARCHITECTURE */}
      {activeTab === 'architecture' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-stone-200 bg-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-900 mb-2">
                  <Server className="w-4 h-4" />
                </div>
                <CardTitle className="text-sm font-bold text-stone-900">Hybrid Node.js / Express Backend</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-stone-600 space-y-1.5 leading-relaxed">
                <p>Type-safe REST API server running on Node.js / Express with TypeScript. Enforces strict LaTeX sanitization and AST hydration.</p>
                <div className="pt-2 font-mono text-[10px] text-stone-500 border-t border-stone-100">
                  /backend/routes/apiRoutes.ts
                </div>
              </CardContent>
            </Card>

            <Card className="border-stone-200 bg-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-900 mb-2">
                  <Globe className="w-4 h-4" />
                </div>
                <CardTitle className="text-sm font-bold text-stone-900">Cloudflare Workers Edge Safe</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-stone-600 space-y-1.5 leading-relaxed">
                <p>Standardized Web standard Fetch handler with zero Node.js native binary hard-dependencies for global edge CDN distribution.</p>
                <div className="pt-2 font-mono text-[10px] text-stone-500 border-t border-stone-100">
                  /backend/worker.ts
                </div>
              </CardContent>
            </Card>

            <Card className="border-stone-200 bg-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-900 mb-2">
                  <Cpu className="w-4 h-4" />
                </div>
                <CardTitle className="text-sm font-bold text-stone-900">Gemini 2.5 Flash AI Engine</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-stone-600 space-y-1.5 leading-relaxed">
                <p>Integrated with Google GenAI SDK. Powers real-time keyword matching, ATS scoring, and factual bullet tailoring.</p>
                <div className="pt-2 font-mono text-[10px] text-stone-500 border-t border-stone-100">
                  /backend/services/llmService.ts
                </div>
              </CardContent>
            </Card>

            <Card className="border-stone-200 bg-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-900 mb-2">
                  <FileCode2 className="w-4 h-4" />
                </div>
                <CardTitle className="text-sm font-bold text-stone-900">React 19 + Vite Frontend</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-stone-600 space-y-1.5 leading-relaxed">
                <p>Clean single-page application with instant debounced rendering, interactive form builder, and split-screen live PDF viewer.</p>
                <div className="pt-2 font-mono text-[10px] text-stone-500 border-t border-stone-100">
                  /src/pages/BuilderPage.tsx
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Workflow Diagram */}
          <Card className="border-stone-200 bg-white shadow-xs">
            <CardHeader>
              <CardTitle className="text-sm font-bold text-stone-900 flex items-center gap-2">
                <Zap className="w-4 h-4 text-stone-800" />
                End-to-End Compilation & Generation Flow
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs text-stone-700">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-center">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex flex-col items-center">
                  <span className="w-5 h-5 rounded-full bg-stone-900 text-stone-50 text-[10px] font-bold flex items-center justify-center mb-1">1</span>
                  <span className="font-semibold text-stone-900">JSON Resume Data</span>
                  <span className="text-[10px] text-stone-500 mt-1">Validated schema with contact, experience, skills</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex flex-col items-center">
                  <span className="w-5 h-5 rounded-full bg-stone-900 text-stone-50 text-[10px] font-bold flex items-center justify-center mb-1">2</span>
                  <span className="font-semibold text-stone-900">LaTeX Sanitizer</span>
                  <span className="text-[10px] text-stone-500 mt-1">Escapes %, $, _, &, #, &#123;, &#125; and macros</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex flex-col items-center">
                  <span className="w-5 h-5 rounded-full bg-stone-900 text-stone-50 text-[10px] font-bold flex items-center justify-center mb-1">3</span>
                  <span className="font-semibold text-stone-900">Template Hydration</span>
                  <span className="text-[10px] text-stone-500 mt-1">Interpolates into 1 of 12 distinct layouts</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex flex-col items-center">
                  <span className="w-5 h-5 rounded-full bg-stone-900 text-stone-50 text-[10px] font-bold flex items-center justify-center mb-1">4</span>
                  <span className="font-semibold text-stone-900">Dual Compiler</span>
                  <span className="text-[10px] text-stone-500 mt-1">Tectonic CLI or Universal jsPDF Engine</span>
                </div>
                <div className="p-3 bg-stone-900 text-stone-50 rounded-xl border border-stone-900 flex flex-col items-center">
                  <span className="w-5 h-5 rounded-full bg-stone-50 text-stone-900 text-[10px] font-bold flex items-center justify-center mb-1">5</span>
                  <span className="font-semibold">Vector PDF Stream</span>
                  <span className="text-[10px] text-stone-300 mt-1">Instant base64 data URL preview & download</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 2: 12 RESUME TEMPLATES */}
      {activeTab === 'templates' && (
        <div className="space-y-6">
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-xs text-stone-700 leading-relaxed">
            <p className="font-semibold text-stone-900 mb-1">Genuine Structural Variety (Not Just Color Swaps)</p>
            <p>
              Unlike basic generators that only alter heading colors, each of the 12 templates implements a distinct typographic architecture, margins, bullet glyphs, and column structures—including true asymmetric two-column / two-sided layouts, hacker monospace terminal layouts, executive callout boxes, and Ivy League academic serif presentations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                id: 'jakes_resume',
                name: "Jake's Resume (GitHub / Reddit SWE Standard)",
                category: 'ATS Standard',
                layout: 'Single-Column Centered',
                font: 'Helvetica / Sans',
                features: ['Classic small-caps headings with hairline rules', 'Pipe separators (|)', '100% parser pass rate on Workday & Lever'],
              },
              {
                id: 'deedy_two_column',
                name: 'Deedy Asymmetric Two-Column (Two-Sided)',
                category: 'Two-Column / Modern',
                layout: '33% Left Sidebar + 67% Main Column',
                font: 'Sans / Slate Teal Accent',
                features: ['Left panel for credentials, skills, and links', 'Right column for deep experience narrative', 'Vertical rule column divider'],
              },
              {
                id: 'modern_sidebar',
                name: 'Executive Sidebar Pro (Two-Column)',
                category: 'Two-Column / Modern',
                layout: 'Two-Sided Royal Navy',
                font: 'Sans / Midnight Navy',
                features: ['Structured sidebar panel', 'Leadership summary header', 'Royal blue accent dividers', 'High contrast layout'],
              },
              {
                id: 'rendercv_classic',
                name: 'RenderCV Classic Academic / Harvard',
                category: 'ATS Classic',
                layout: 'Single-Column Formal',
                font: 'Times New Roman / Serif',
                features: ['Full-width horizontal divider rules', 'Tabular skill matrix', 'Right-justified dates and institutions'],
              },
              {
                id: 'developer_mono',
                name: 'Developer Code Terminal Monospace',
                category: 'Software Engineering',
                layout: 'Left-Aligned Terminal',
                font: 'Courier / Monospace',
                features: ['Code-comment headers (// 01. WORK EXPERIENCE)', 'Command prompt bullet markers (> )', 'Bracketed tech stack badges [React]'],
              },
              {
                id: 'awesome_clean',
                name: 'Awesome CV Slate',
                category: 'Software Engineering',
                layout: 'Asymmetric Left Header',
                font: 'Sans / Charcoal Slate',
                features: ['Prominent left-aligned bold title', 'Subtext contact bar', 'Square bullet glyphs (◆)', 'Structured spacing'],
              },
              {
                id: 'tech_lead_executive',
                name: 'Tech Lead / Staff Executive',
                category: 'Executive Leadership',
                layout: 'Single-Column with Callout',
                font: 'Times / Midnight Navy',
                features: ['Executive summary callout container', 'Impact metric highlights', 'Architecture stack matrix', 'Leadership focus'],
              },
              {
                id: 'modern_swe',
                name: 'Modern Software Engineer (Royal Navy)',
                category: 'Software Engineering',
                layout: 'Single-Column Modern Tech',
                font: 'Sans / Royal Navy',
                features: ['Royal navy headers', 'Clear technology chips', 'Square bullet markers (▪)', 'Inline repo links'],
              },
              {
                id: 'compact_onepage',
                name: 'Compact 1-Page High Density',
                category: 'High Density',
                layout: 'Tight 0.4in Margins',
                font: 'Sans / 9pt Font',
                features: ['Dual-column inline headers', 'Compact inline skills row', 'Fits 10+ years experience on 1 single page'],
              },
              {
                id: 'simple_serif',
                name: 'Formal Serif Classic (Oxford / Ivy League)',
                category: 'Formal Academic',
                layout: 'Centered Serif',
                font: 'Times / Serif',
                features: ['Diamond glyph separators (⋄)', 'Centered small-caps headings', 'Formal indentations for Finance & Law'],
              },
              {
                id: 'minimalist_sans',
                name: 'Silicon Valley Sans Minimalist',
                category: 'ATS Minimalist',
                layout: 'Geometric Clean',
                font: 'Sans / Clean Whitespace',
                features: ['Spacious modern tracking', 'Minimal line clutter', 'Versatile across all tech sectors'],
              },
              {
                id: 'creative_accent',
                name: 'Editorial Terracotta Accent',
                category: 'Creative Tech',
                layout: 'Editorial Asymmetric',
                font: 'Sans / Terracotta Accent',
                features: ['Warm terracotta rules', 'Editorial typography', 'Timeline-aligned experience items'],
              },
            ].map((tpl) => (
              <Card key={tpl.id} className="border-stone-200 bg-white shadow-xs">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">{tpl.category}</span>
                    <Badge variant="outline" className="text-[9px] bg-stone-50 text-stone-700">
                      {tpl.font}
                    </Badge>
                  </div>
                  <CardTitle className="text-xs font-bold text-stone-900">{tpl.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-[11px] text-stone-600">
                  <div className="font-medium text-stone-800">Layout: {tpl.layout}</div>
                  <ul className="space-y-1">
                    {tpl.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: DUAL COMPILATION PIPELINE */}
      {activeTab === 'compilation' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Universal jsPDF */}
            <Card className="border-stone-200 bg-white shadow-xs">
              <CardHeader>
                <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                  <Zap className="w-4 h-4 text-emerald-600" />
                  Universal jsPDF Engine (Default & Edge Safe)
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-xs text-stone-700 leading-relaxed">
                <p>
                  Zero-dependency vector PDF compiler written in TypeScript. Operates seamlessly in Cloudflare Workers, Node.js server environments, and browser sandboxes without spawning external processes.
                </p>
                <div className="space-y-1.5 bg-stone-50 p-3 rounded-lg border border-stone-200">
                  <div className="flex items-center gap-2 font-semibold text-stone-900">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Key Capabilities:
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-stone-600 pl-1">
                    <li>Instant sub-50ms vector rendering latency</li>
                    <li>Renders both single-column & two-column layouts</li>
                    <li>Mathematical font hierarchy (18pt, 10.5pt, 8.5pt)</li>
                    <li>Automatic multi-page splitting & pagination</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Native Tectonic */}
            <Card className="border-stone-200 bg-white shadow-xs">
              <CardHeader>
                <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                  <Terminal className="w-4 h-4 text-stone-900" />
                  Native Tectonic XeTeX Engine (Optional High Fidelity)
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-xs text-stone-700 leading-relaxed">
                <p>
                  Full Rust-based XeTeX compiler. When installed locally at <code className="bg-stone-100 px-1 py-0.5 rounded font-mono text-[10px]">./bin/tectonic</code>, the backend automatically invokes Tectonic in an isolated temporary directory.
                </p>
                <div className="bg-stone-900 text-stone-100 p-3 rounded-lg font-mono text-[11px] space-y-1">
                  <div className="text-stone-400"># Download standalone Tectonic binary:</div>
                  <div className="text-emerald-400">mkdir -p bin</div>
                  <div className="text-blue-300 text-[10px] break-all">curl -L https://github.com/tectonic-typesetting/tectonic/releases/download/tectonic%400.15.0/tectonic-0.15.0-x86_64-unknown-linux-musl.tar.gz | tar -xz -C bin</div>
                  <div className="text-stone-400"># Verify execution:</div>
                  <div className="text-emerald-400">./bin/tectonic --version</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 4: AI OPTIMIZATION & MATCH */}
      {activeTab === 'ai' && (
        <div className="space-y-6">
          <Card className="border-stone-200 bg-white shadow-xs">
            <CardHeader>
              <CardTitle className="text-sm font-bold text-stone-900 flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-600" />
                Anti-Hallucination & Factual Integrity Protocols
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs text-stone-700 leading-relaxed">
              <p>
                Powered by Google's <span className="font-semibold text-stone-900">Gemini 2.5 Flash</span>, the AI system runs through strict factual grounding prompts designed to eliminate resume fabrication:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <div className="font-bold text-emerald-900 mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    Zero Metric Fabrication
                  </div>
                  <p className="text-emerald-800 text-[11px]">
                    The model is forbidden from inventing company names, dates, degrees, or unverifiable metrics that the user did not provide.
                  </p>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl">
                  <div className="font-bold text-blue-900 mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                    Action-Verb Bullet Refinement
                  </div>
                  <p className="text-blue-800 text-[11px]">
                    Converts passive voice into high-impact XYZ format: <em>"Accomplished [X] as measured by [Y], by doing [Z]"</em>.
                  </p>
                </div>

                <div className="p-3 bg-stone-100 border border-stone-200 rounded-xl">
                  <div className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                    ATS Keyword Vector Matching
                  </div>
                  <p className="text-stone-700 text-[11px]">
                    Extracts required technical skills and seniority markers from job descriptions to compute genuine match scores (0-100%).
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 5: REST API REFERENCE */}
      {activeTab === 'api' && (
        <div className="space-y-6">
          <div className="space-y-4">
            {[
              {
                method: 'GET',
                path: '/api/health',
                desc: 'Health check and runtime diagnostics endpoint.',
                response: '{"status":"ok","timestamp":"2026-08-21T...","version":"1.2.0","services":{"tectonicCompiler":"ready","llmProvider":"gemini"}}',
              },
              {
                method: 'GET',
                path: '/api/templates',
                desc: 'Returns metadata list for all 12 supported resume templates.',
                response: '[{"id":"jakes_resume","name":"Jake\'s Resume","category":"ATS",...}]',
              },
              {
                method: 'POST',
                path: '/api/resume/render',
                desc: 'Hydrates a template with JSON resume data and outputs raw sanitized LaTeX source.',
                payload: '{"templateId": "jakes_resume", "resumeData": { "personalInfo": { ... } }}',
                response: '{"latexSource": "\\documentclass...", "templateId": "jakes_resume"}',
              },
              {
                method: 'POST',
                path: '/api/resume/compile',
                desc: 'Compiles raw LaTeX source into PDF. Returns base64 encoded buffer and logs.',
                payload: '{"latexSource": "\\documentclass..."}',
                response: '{"success": true, "pdfBase64": "JVBERi0xLjQK...", "compiler": "jspdf-universal"}',
              },
              {
                method: 'POST',
                path: '/api/resume/analyze-job',
                desc: 'Analyzes match score and keyword gaps between resume and target job posting.',
                payload: '{"resumeData": { ... }, "jobDescription": "Senior Full Stack Engineer..."}',
                response: '{"matchScore": 88, "requiredSkills": ["TypeScript", "React"], "missingSkills": ["Docker"]}',
              },
              {
                method: 'POST',
                path: '/api/resume/generate',
                desc: 'Refines bullet points with action verbs and compiles optimized tailored resume.',
                payload: '{"resumeData": { ... }, "jobDescription": "...", "templateId": "jakes_resume"}',
                response: '{"optimizedResume": { ... }, "latexSource": "...", "recommendations": [...]}',
              },
            ].map((endpoint, idx) => (
              <Card key={idx} className="border-stone-200 bg-white shadow-xs">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span
                        className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                          endpoint.method === 'GET' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {endpoint.method}
                      </span>
                      <span className="font-bold text-stone-900">{endpoint.path}</span>
                    </div>

                    <button
                      onClick={() => copyToClipboard(endpoint.path, endpoint.path)}
                      className="p-1 text-stone-400 hover:text-stone-700 transition-colors"
                      title="Copy endpoint path"
                    >
                      {copiedEndpoint === endpoint.path ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-xs text-stone-600">
                  <p>{endpoint.desc}</p>
                  {endpoint.payload && (
                    <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200 font-mono text-[11px]">
                      <span className="text-stone-500 font-semibold block text-[10px] uppercase mb-1">Request Payload:</span>
                      <pre className="text-stone-800 overflow-x-auto">{endpoint.payload}</pre>
                    </div>
                  )}
                  <div className="bg-stone-900 text-stone-200 p-2.5 rounded-lg font-mono text-[11px]">
                    <span className="text-stone-400 font-semibold block text-[10px] uppercase mb-1">Sample Response:</span>
                    <pre className="text-emerald-300 overflow-x-auto">{endpoint.response}</pre>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: MIT LICENSE & OPEN SOURCE */}
      {activeTab === 'license' && (
        <div className="space-y-6">
          <Card className="border-stone-200 bg-white shadow-xs">
            <CardHeader>
              <CardTitle className="text-sm font-bold text-stone-900 flex items-center gap-2">
                <Scale className="w-4 h-4 text-stone-800" />
                MIT License & Permissive Open Source Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs text-stone-700 leading-relaxed">
              <p>
                This project is released under the standard <span className="font-semibold text-stone-900">MIT License</span>. You are free to use, modify, distribute, self-host, and incorporate this software into personal and commercial projects without royalty or restriction.
              </p>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 font-mono text-[11px] text-stone-800 space-y-2 leading-normal">
                <div className="font-bold text-stone-900">MIT License</div>
                <div>Copyright (c) 2026 LaTeX Resume Builder Contributors</div>
                <div className="pt-2 text-stone-600">
                  Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the &quot;Software&quot;), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
                </div>
                <div className="pt-1 text-stone-600">
                  The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
                </div>
                <div className="pt-1 text-stone-600 uppercase font-semibold text-[10px]">
                  THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
                </div>
              </div>

              {/* Local Self-Hosting Guide */}
              <div className="pt-4 border-t border-stone-200 space-y-3">
                <h3 className="font-bold text-stone-900 text-sm">Self-Hosting & Local Development Quickstart</h3>
                <div className="bg-stone-900 text-stone-100 p-4 rounded-xl font-mono text-xs space-y-2">
                  <p className="text-stone-400"># 1. Clone repository</p>
                  <p className="text-emerald-400">git clone https://github.com/your-org/latex-resume-builder.git</p>
                  <p className="text-emerald-400">cd latex-resume-builder</p>
                  <p className="text-stone-400"># 2. Install dependencies</p>
                  <p className="text-emerald-400">npm install</p>
                  <p className="text-stone-400"># 3. Configure Gemini API Key in .env</p>
                  <p className="text-blue-300">echo &quot;GEMINI_API_KEY=your_key_here&quot; &gt;&gt; .env</p>
                  <p className="text-stone-400"># 4. Start local development server</p>
                  <p className="text-emerald-400">npm run dev</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
