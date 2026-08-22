/**
 * @file src/pages/HomePage.tsx
 * @description Landing page explaining Universal Master Profile LaTeX resume workflow and visual template catalog.
 */

import React from 'react';
import { Button } from '../components/UI/Button.js';
import { Card, CardContent, CardHeader, CardTitle } from '../components/UI/Card.js';
import { TemplateVisualPreview } from '../components/TemplateVisualPreview.js';
import { Sparkles, ArrowRight, Zap, Shield, FileText, CheckCircle2, Columns } from 'lucide-react';

interface Props {
  onStartBuilding: () => void;
}

export const HomePage: React.FC<Props> = ({ onStartBuilding }) => {
  return (
    <div className="space-y-12 py-6">
      {/* Hero Banner */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 border border-stone-300 text-stone-800 text-xs font-mono">
          12 Overleaf Templates & Built-In Vector PDF Engine
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
          One Universal Master Profile. <br />
          <span className="text-stone-700 underline decoration-stone-300 underline-offset-8">Tailored LaTeX Resumes for Every Role.</span>
        </h1>

        <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
          Store your full career history once. Paste any target job description to auto-select relevant projects, highlight matched skills, identify gaps, and compile ATS-optimized LaTeX PDFs instantly without installing local TeX tools.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Button size="lg" variant="primary" onClick={onStartBuilding} icon={<ArrowRight className="w-4 h-4" />}>
            Open Resume Builder
          </Button>
        </div>
      </section>

      {/* Visual Template Gallery Showcase */}
      <section className="max-w-6xl mx-auto space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-200 pb-3">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-stone-500">Curated LaTeX Catalog</span>
            <h2 className="text-xl font-bold text-stone-900 mt-0.5">12 Distinct Typographic &amp; Structural Formats</h2>
          </div>
          <button
            onClick={onStartBuilding}
            className="text-xs font-semibold text-stone-700 hover:text-stone-950 flex items-center gap-1 transition-colors"
          >
            <span>View all in builder</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              id: 'jakes_resume',
              name: "Jake's Resume",
              category: 'ATS Standard',
              desc: 'Small-caps headers with hairline rules. 100% ATS parser pass rate.',
            },
            {
              id: 'deedy_two_column',
              name: 'Deedy Two-Column',
              category: 'Two-Column / Modern',
              desc: '33% left sidebar credentials paired with deep experience narrative.',
            },
            {
              id: 'modern_sidebar',
              name: 'Executive Sidebar Pro',
              category: 'Two-Column / Modern',
              desc: 'Navy blue header & structured sidebar for staff engineers & leads.',
            },
            {
              id: 'developer_mono',
              name: 'Code Monospace Terminal',
              category: 'Software Engineering',
              desc: 'Terminal font, code comments (// 01), and prompt bullets (>).',
            },
          ].map((t) => (
            <div
              key={t.id}
              onClick={onStartBuilding}
              className="group bg-white rounded-xl border border-stone-200 p-3 shadow-xs hover:border-stone-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="mb-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[9px] font-bold text-stone-500 uppercase tracking-wider">{t.category}</span>
                </div>
                <h3 className="font-bold text-xs text-stone-900 group-hover:text-stone-950">{t.name}</h3>
              </div>

              <div className="rounded-lg overflow-hidden border border-stone-200/80 bg-stone-50 my-1">
                <TemplateVisualPreview templateId={t.id} size="thumb" />
              </div>

              <p className="text-[10px] text-stone-600 mt-2 leading-snug">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <Card className="border-stone-200">
          <CardContent className="space-y-3 p-6">
            <div className="font-mono text-xs font-bold text-stone-500 uppercase tracking-wider">
              01 / Instant Vector PDF
            </div>
            <h3 className="font-bold text-base text-stone-900">Zero Setup Required</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Compiles clean vector PDFs in under 50ms right in your browser or edge worker. Full compatibility with Tectonic XeTeX compilers when installed locally.
            </p>
          </CardContent>
        </Card>

        <Card className="border-stone-200">
          <CardContent className="space-y-3 p-6">
            <div className="font-mono text-xs font-bold text-stone-500 uppercase tracking-wider">
              02 / Real Variety
            </div>
            <h3 className="font-bold text-base text-stone-900">12 LaTeX Layouts</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Genuine structural diversity: Asymmetric Two-Column layouts, Hacker Terminal Monospace, Harvard Academic Serif, and High-Density 1-page fits.
            </p>
          </CardContent>
        </Card>

        <Card className="border-stone-200">
          <CardContent className="space-y-3 p-6">
            <div className="font-mono text-xs font-bold text-stone-500 uppercase tracking-wider">
              03 / Factual AI Match
            </div>
            <h3 className="font-bold text-base text-stone-900">Role-Tailored Matching</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Automatically selects the most relevant projects and highlights target job keywords without metric or employment hallucination.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Universal Master Profile Section */}
      <section className="bg-stone-900 text-stone-100 rounded-2xl p-8 max-w-6xl mx-auto space-y-6">
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-wider text-stone-400">Universal Master Profile Workflow</span>
          <h2 className="text-2xl font-bold mt-1">One Master File, Tailored Resumes</h2>
          <p className="text-xs text-stone-300 mt-2 leading-relaxed">
            Keep a master record of all your projects and let the system filter, re-order, and format the ideal resume for each company.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700/80 space-y-1">
            <h4 className="font-semibold text-sm text-stone-100">Deterministic Layouts</h4>
            <p className="text-xs text-stone-400">Exact margins and ATS-proven single &amp; two-column typography.</p>
          </div>
          <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700/80 space-y-1">
            <h4 className="font-semibold text-sm text-stone-100">Local Persistence</h4>
            <p className="text-xs text-stone-400">Your Master Profile stays securely saved in local storage on your device.</p>
          </div>
          <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700/80 space-y-1">
            <h4 className="font-semibold text-sm text-stone-100">Instant PDF Download</h4>
            <p className="text-xs text-stone-400">Export pristine PDF or copy raw LaTeX source code for Overleaf.</p>
          </div>
          <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700/80 space-y-1">
            <h4 className="font-semibold text-sm text-stone-100">Factual Integrity</h4>
            <p className="text-xs text-stone-400">Uses strictly verified facts from your Master Profile record.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
