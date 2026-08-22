/**
 * @file src/components/PdfViewer.tsx
 * @description Live PDF preview panel with multi-format downloads (PDF, Original .tex, Overleaf ZIP package), copy, and raw LaTeX source view.
 */

import React, { useState, useEffect } from 'react';
import JSZip from 'jszip';
import { Button } from './UI/Button.js';
import { Alert } from './UI/Alert.js';
import {
  Download,
  RefreshCw,
  FileText,
  Eye,
  Terminal,
  ExternalLink,
  Archive,
  Copy,
  Check,
  Printer,
  Sparkles,
} from 'lucide-react';

interface Props {
  pdfBase64: string | null;
  latexSource: string;
  isCompiling: boolean;
  compileError: string | null;
  compileLogs: string;
  onRefresh: () => void;
  templateId?: string;
  templateName?: string;
  candidateName?: string;
}

export const PdfViewer: React.FC<Props> = ({
  pdfBase64,
  latexSource,
  isCompiling,
  compileError,
  compileLogs,
  onRefresh,
  templateId = 'jakes_resume',
  templateName = "Jake's Resume",
  candidateName = 'Resume',
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'latex' | 'logs'>('preview');
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [isZipping, setIsZipping] = useState<boolean>(false);

  // Clean filename slug (e.g. "Alexander_Hamilton_Deedy_Resume")
  const sanitizedCandidate = (candidateName || 'Resume').trim().replace(/[^a-zA-Z0-9_-]+/g, '_');
  const sanitizedTemplate = (templateId || 'template').trim().replace(/[^a-zA-Z0-9_-]+/g, '_');
  const baseFilename = `${sanitizedCandidate}_${sanitizedTemplate}`;

  // Convert base64 string to a secure Blob URL
  useEffect(() => {
    if (!pdfBase64) {
      setBlobUrl(null);
      return;
    }

    try {
      const binaryString = window.atob(pdfBase64);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const blob = new Blob([bytes.buffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setBlobUrl(url);

      return () => {
        URL.revokeObjectURL(url);
      };
    } catch (err) {
      console.error('Failed to parse PDF payload:', err);
    }
  }, [pdfBase64]);

  // 1. Download Compiled PDF
  const downloadPdf = () => {
    if (!blobUrl) return;
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = `${baseFilename}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 2. Download Original LaTeX Source (.tex)
  const downloadLatexSource = () => {
    if (!latexSource) return;
    const blob = new Blob([latexSource], { type: 'text/x-tex;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${baseFilename}.tex`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // 3. Download Overleaf Project ZIP Package
  const downloadOverleafZip = async () => {
    if (!latexSource) return;
    setIsZipping(true);
    try {
      const zip = new JSZip();

      // Main LaTeX document
      zip.file('main.tex', latexSource);

      // Overleaf instructions and compile metadata
      const readmeContent = `# ${candidateName} - LaTeX Resume (${templateName})

This package is configured for instant import and compilation in **Overleaf** or local TeX engines (Tectonic, pdflatex, xelatex).

## How to use in Overleaf:
1. Go to [https://www.overleaf.com/project](https://www.overleaf.com/project)
2. Click **New Project** → **Upload Project**
3. Select this \`.zip\` archive.
4. Set compiler to **pdfLaTeX** or **XeLaTeX** (Menu → Compiler).
5. Click **Recompile** to generate your vector PDF.

## Template Specifications:
- Template ID: \`${templateId}\`
- Name: ${templateName}
- Target Standard: ATS Scannable Single/Two Column Architecture
`;
      zip.file('README.md', readmeContent);

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${baseFilename}_Overleaf_Project.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to generate Overleaf ZIP:', err);
    } finally {
      setIsZipping(false);
    }
  };

  // Copy LaTeX code to clipboard
  const copyLatex = () => {
    navigator.clipboard.writeText(latexSource);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Open PDF in new browser tab
  const openInNewTab = () => {
    if (blobUrl) {
      window.open(blobUrl, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-xl border border-stone-200 shadow-xs overflow-hidden flex flex-col h-[780px]">
      {/* Top Header Controls */}
      <div className="px-3.5 py-2.5 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 bg-stone-200/70 p-0.5 rounded-lg">
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === 'preview' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-stone-700" />
            PDF Preview
          </button>
          <button
            onClick={() => setActiveTab('latex')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === 'latex' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-stone-700" />
            LaTeX Source (.tex)
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === 'logs' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-stone-700" />
            Logs
          </button>
        </div>

        {/* Quick Utilities */}
        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            onClick={onRefresh}
            isLoading={isCompiling}
            icon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Recompile
          </Button>

          {blobUrl && (
            <button
              onClick={openInNewTab}
              className="p-1.5 text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 rounded-lg transition-colors border border-stone-200 shadow-xs"
              title="Open PDF in new tab / Print"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Dedicated Multi-Format Download Action Bar */}
      <div className="px-3.5 py-2 bg-stone-100/90 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Active Template:</span>
          <span className="text-xs font-semibold text-stone-900 truncate" title={templateName}>
            {templateName}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* 1. Download PDF */}
          <Button
            variant="primary"
            size="sm"
            onClick={downloadPdf}
            disabled={!blobUrl}
            icon={<Download className="w-3.5 h-3.5" />}
          >
            Download PDF
          </Button>

          {/* 2. Download LaTeX .tex Source */}
          <Button
            variant="outline"
            size="sm"
            onClick={downloadLatexSource}
            disabled={!latexSource}
            icon={<FileText className="w-3.5 h-3.5 text-stone-700" />}
            title="Download editable original LaTeX .tex source file"
          >
            Download .tex
          </Button>

          {/* 3. Download Overleaf Project ZIP */}
          <Button
            variant="secondary"
            size="sm"
            onClick={downloadOverleafZip}
            isLoading={isZipping}
            disabled={!latexSource}
            icon={<Archive className="w-3.5 h-3.5 text-stone-700" />}
            title="Download full Overleaf project zip (main.tex + README)"
          >
            Overleaf ZIP
          </Button>
        </div>
      </div>

      {/* Compiler Error Alert */}
      {compileError && (
        <div className="p-3 bg-rose-50 border-b border-rose-200">
          <Alert type="error" title="Compilation Error">
            {compileError}
          </Alert>
        </div>
      )}

      {/* Main Content Body */}
      <div className="flex-1 bg-stone-100/60 p-3 overflow-auto flex justify-center items-center relative">
        {isCompiling && (
          <div className="absolute inset-0 bg-white/85 backdrop-blur-xs z-10 flex flex-col items-center justify-center gap-2">
            <RefreshCw className="w-6 h-6 text-stone-900 animate-spin" />
            <p className="text-xs font-medium text-stone-700">Compiling {templateName} layout...</p>
          </div>
        )}

        {/* Tab 1: PDF Preview */}
        {activeTab === 'preview' && (
          blobUrl ? (
            <iframe
              src={blobUrl}
              className="w-full h-full rounded-lg border border-stone-300 shadow-xs bg-white"
              title="LaTeX Resume PDF Preview"
            />
          ) : (
            <div className="text-center p-8 max-w-sm">
              <FileText className="w-10 h-10 text-stone-300 mx-auto mb-3" />
              <p className="text-sm font-medium text-stone-600">No PDF compiled yet</p>
              <p className="text-xs text-stone-400 mt-1">Click Recompile or update your profile details to build the document.</p>
            </div>
          )
        )}

        {/* Tab 2: Raw LaTeX Source (.tex) */}
        {activeTab === 'latex' && (
          <div className="w-full h-full flex flex-col bg-stone-900 rounded-lg border border-stone-800 p-4 text-stone-100 font-mono text-xs overflow-auto">
            <div className="flex justify-between items-center pb-2 border-b border-stone-800 mb-3">
              <div className="flex items-center gap-2">
                <span className="text-stone-400 font-semibold">{baseFilename}.tex</span>
                <span className="text-[10px] bg-stone-800 text-stone-400 px-2 py-0.5 rounded">
                  Overleaf Ready
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyLatex}
                  className="px-2.5 py-1 text-xs bg-stone-800 hover:bg-stone-700 text-stone-200 rounded border border-stone-700 flex items-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-stone-300" />}
                  {copied ? 'Copied!' : 'Copy LaTeX'}
                </button>

                <button
                  onClick={downloadLatexSource}
                  className="px-2.5 py-1 text-xs bg-stone-100 hover:bg-white text-stone-900 font-semibold rounded flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download .tex
                </button>
              </div>
            </div>
            <pre className="whitespace-pre-wrap leading-relaxed select-all">{latexSource}</pre>
          </div>
        )}

        {/* Tab 3: Compiler Logs */}
        {activeTab === 'logs' && (
          <div className="w-full h-full bg-stone-900 rounded-lg border border-stone-800 p-4 text-emerald-400 font-mono text-xs overflow-auto">
            <div className="text-stone-400 pb-2 border-b border-stone-800 mb-3">LaTeX Compiler Diagnostics &amp; Telemetry</div>
            <pre className="whitespace-pre-wrap">{compileLogs || 'No compilation log recorded.'}</pre>
          </div>
        )}
      </div>
    </div>
  );
};
