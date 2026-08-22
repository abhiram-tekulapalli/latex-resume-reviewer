/**
 * @file backend/services/compilationService.ts
 * @description Safe LaTeX to PDF compilation service using Tectonic CLI (if available) with jsPDF universal fallback.
 * Supports all 12 distinct template formats including Single-Column ATS, Two-Column / Sidebar, Monospace Hacker,
 * Executive Harvard Serif, and High-Density Compact layouts.
 */

import { jsPDF } from 'jspdf';
import { logger } from '../utils/logger.js';
import { config } from '../config/env.js';

export interface CompilationResult {
  success: boolean;
  pdfBuffer: Uint8Array | Buffer | null;
  logs: string;
  compiler: 'tectonic' | 'jspdf-universal';
  errorMessage?: string;
}

export class CompilationService {
  /**
   * Resolves available Tectonic executable path if exists in Node environment.
   */
  private static async getExecutablePath(): Promise<string | null> {
    try {
      if (typeof process === 'undefined' || typeof process.cwd !== 'function') return null;
      const fs = await import('fs').catch(() => null);
      const path = await import('path').catch(() => null);
      if (!fs || !path) return null;

      const customPath = path.resolve(process.cwd(), config?.tectonicPath || './bin/tectonic');
      if (fs.existsSync(customPath)) {
        return customPath;
      }
      const binPath = path.resolve(process.cwd(), 'bin', 'tectonic');
      if (fs.existsSync(binPath)) {
        return binPath;
      }
    } catch {
      return null;
    }
    return null;
  }

  /**
   * Compiles LaTeX source string into PDF buffer.
   */
  static async compileLatex(latexSource: string): Promise<CompilationResult> {
    const tectonicBin = await this.getExecutablePath();

    if (tectonicBin) {
      try {
        return await this.compileWithTectonic(tectonicBin, latexSource);
      } catch (err: any) {
        logger?.warn?.('Tectonic compilation failed or errored, using universal PDF compiler:', err.message);
        return await this.compileWithUniversalJsPDF(latexSource, err.message || 'Tectonic error');
      }
    }

    return await this.compileWithUniversalJsPDF(latexSource, 'Pure client & edge-safe vector PDF engine.');
  }

  /**
   * Executes Tectonic in an isolated temporary working directory (Node.js only).
   */
  private static async compileWithTectonic(binPath: string, latexSource: string): Promise<CompilationResult> {
    const fs = await import('fs');
    const path = await import('path');
    const os = await import('os');
    const { execFile } = await import('child_process');

    return new Promise((resolve) => {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'latex-resume-'));
      const texFilePath = path.join(tmpDir, 'resume.tex');
      const pdfFilePath = path.join(tmpDir, 'resume.pdf');

      fs.writeFileSync(texFilePath, latexSource, 'utf-8');

      const args = ['--untrusted', '--outdir', tmpDir, texFilePath];

      logger?.info?.(`Spawning Tectonic process: ${binPath} in ${tmpDir}`);

      execFile(
        binPath,
        args,
        {
          cwd: tmpDir,
          timeout: config?.compilationTimeoutMs || 15000,
          maxBuffer: 5 * 1024 * 1024,
        },
        (error, stdout, stderr) => {
          const logs = stdout + '\n' + stderr;

          try {
            if (fs.existsSync(pdfFilePath)) {
              const pdfBuffer = fs.readFileSync(pdfFilePath);
              try {
                fs.rmSync(tmpDir, { recursive: true, force: true });
              } catch {}
              resolve({
                success: true,
                pdfBuffer,
                logs,
                compiler: 'tectonic',
              });
              return;
            }

            try {
              fs.rmSync(tmpDir, { recursive: true, force: true });
            } catch {}
            resolve({
              success: false,
              pdfBuffer: null,
              logs: logs || error?.message || 'Tectonic failed to output PDF.',
              compiler: 'tectonic',
              errorMessage: 'Compilation finished without producing a PDF output.',
            });
          } catch (e: any) {
            try {
              fs.rmSync(tmpDir, { recursive: true, force: true });
            } catch {}
            resolve({
              success: false,
              pdfBuffer: null,
              logs,
              compiler: 'tectonic',
              errorMessage: e.message,
            });
          }
        }
      );
    });
  }

  /**
   * Generates a clean, professional ATS-compliant PDF using jsPDF (Universal, zero-dependency).
   * Dynamically renders 12 distinct template styles (Serif, Sans, Monospace, Colors, Layouts, Two-Column / Sidebars).
   */
  private static async compileWithUniversalJsPDF(latexSource: string, notice: string): Promise<CompilationResult> {
    try {
      // 1. Detect template ID & styling theme
      let templateId = 'jakes_resume';
      const templateIdMatch = latexSource.match(/%\s*template_id:\s*([a-zA-Z0-9_-]+)/);
      if (templateIdMatch) {
        templateId = templateIdMatch[1];
      } else if (latexSource.includes('deedy_two_column') || latexSource.includes('deedy_style')) {
        templateId = 'deedy_two_column';
      } else if (latexSource.includes('modern_sidebar')) {
        templateId = 'modern_sidebar';
      } else if (latexSource.includes('developer_mono') || latexSource.includes('\\ttfamily')) {
        templateId = 'developer_mono';
      } else if (latexSource.includes('creative_accent') || latexSource.includes('terracotta')) {
        templateId = 'creative_accent';
      } else if (latexSource.includes('modern_swe') || latexSource.includes('RGB}{30, 58, 138}')) {
        templateId = 'modern_swe';
      } else if (latexSource.includes('tech_lead_executive') || latexSource.includes('RGB}{20, 35, 60}')) {
        templateId = 'tech_lead_executive';
      } else if (latexSource.includes('awesome_clean') || latexSource.includes('charcoal')) {
        templateId = 'awesome_clean';
      } else if (latexSource.includes('rendercv_classic') || latexSource.includes('simple_serif')) {
        templateId = 'rendercv_classic';
      } else if (latexSource.includes('compact_onepage')) {
        templateId = 'compact_onepage';
      } else if (latexSource.includes('minimalist_sans')) {
        templateId = 'minimalist_sans';
      } else if (latexSource.includes('minimal_ats')) {
        templateId = 'minimal_ats';
      }

      // Template Style Configurations
      interface StyleConfig {
        fontFamily: 'helvetica' | 'times' | 'courier';
        headerColor: [number, number, number];
        accentColor: [number, number, number];
        subtextColor: [number, number, number];
        bodyColor: [number, number, number];
        headerAlign: 'center' | 'left';
        lineWidth: number;
        margin: number;
        lineSpacing: number;
        sectionPrefix: string;
        isMonospace: boolean;
        isTwoColumn?: boolean;
        hasSummaryBox?: boolean;
      }

      const styles: Record<string, StyleConfig> = {
        jakes_resume: {
          fontFamily: 'helvetica',
          headerColor: [17, 24, 39],
          accentColor: [203, 213, 225],
          subtextColor: [75, 85, 99],
          bodyColor: [55, 65, 81],
          headerAlign: 'center',
          lineWidth: 0.65,
          margin: 36,
          lineSpacing: 11.5,
          sectionPrefix: '',
          isMonospace: false,
        },
        deedy_two_column: {
          fontFamily: 'helvetica',
          headerColor: [15, 23, 42],
          accentColor: [15, 118, 110], // Slate Teal
          subtextColor: [71, 85, 105],
          bodyColor: [30, 41, 59],
          headerAlign: 'center',
          lineWidth: 0.8,
          margin: 32,
          lineSpacing: 11.0,
          sectionPrefix: '',
          isMonospace: false,
          isTwoColumn: true,
        },
        deedy_style: {
          fontFamily: 'helvetica',
          headerColor: [15, 23, 42],
          accentColor: [15, 118, 110],
          subtextColor: [71, 85, 105],
          bodyColor: [30, 41, 59],
          headerAlign: 'center',
          lineWidth: 0.8,
          margin: 32,
          lineSpacing: 11.0,
          sectionPrefix: '',
          isMonospace: false,
          isTwoColumn: true,
        },
        modern_sidebar: {
          fontFamily: 'helvetica',
          headerColor: [20, 35, 60], // Navy
          accentColor: [37, 99, 235], // Royal Blue
          subtextColor: [71, 85, 105],
          bodyColor: [30, 41, 59],
          headerAlign: 'left',
          lineWidth: 1.0,
          margin: 32,
          lineSpacing: 11.0,
          sectionPrefix: '',
          isMonospace: false,
          isTwoColumn: true,
        },
        minimal_ats: {
          fontFamily: 'helvetica',
          headerColor: [31, 41, 55],
          accentColor: [209, 213, 219],
          subtextColor: [107, 114, 128],
          bodyColor: [55, 65, 81],
          headerAlign: 'center',
          lineWidth: 0.5,
          margin: 36,
          lineSpacing: 11.5,
          sectionPrefix: '',
          isMonospace: false,
        },
        rendercv_classic: {
          fontFamily: 'times',
          headerColor: [15, 23, 42],
          accentColor: [148, 163, 184],
          subtextColor: [71, 85, 105],
          bodyColor: [30, 41, 59],
          headerAlign: 'center',
          lineWidth: 0.5,
          margin: 40,
          lineSpacing: 12,
          sectionPrefix: '',
          isMonospace: false,
        },
        modern_swe: {
          fontFamily: 'helvetica',
          headerColor: [30, 58, 138], // Royal Navy
          accentColor: [30, 58, 138],
          subtextColor: [75, 85, 99],
          bodyColor: [31, 41, 55],
          headerAlign: 'center',
          lineWidth: 1.2,
          margin: 36,
          lineSpacing: 11.5,
          sectionPrefix: '',
          isMonospace: false,
        },
        awesome_clean: {
          fontFamily: 'helvetica',
          headerColor: [44, 53, 64], // Charcoal Slate
          accentColor: [100, 116, 139],
          subtextColor: [85, 95, 110],
          bodyColor: [51, 65, 85],
          headerAlign: 'left',
          lineWidth: 0.75,
          margin: 38,
          lineSpacing: 12,
          sectionPrefix: '',
          isMonospace: false,
        },
        tech_lead_executive: {
          fontFamily: 'times',
          headerColor: [15, 23, 42], // Midnight Navy
          accentColor: [71, 85, 105],
          subtextColor: [71, 85, 105],
          bodyColor: [30, 41, 59],
          headerAlign: 'center',
          lineWidth: 0.8,
          margin: 36,
          lineSpacing: 11.5,
          sectionPrefix: '',
          isMonospace: false,
          hasSummaryBox: true,
        },
        developer_mono: {
          fontFamily: 'courier',
          headerColor: [180, 80, 50],
          accentColor: [214, 211, 209],
          subtextColor: [120, 113, 108],
          bodyColor: [41, 37, 36],
          headerAlign: 'left',
          lineWidth: 0.5,
          margin: 36,
          lineSpacing: 11.5,
          sectionPrefix: '// ',
          isMonospace: true,
        },
        compact_onepage: {
          fontFamily: 'helvetica',
          headerColor: [15, 23, 42],
          accentColor: [203, 213, 225],
          subtextColor: [100, 116, 139],
          bodyColor: [30, 41, 59],
          headerAlign: 'center',
          lineWidth: 0.5,
          margin: 28,
          lineSpacing: 10.0,
          sectionPrefix: '',
          isMonospace: false,
        },
        simple_serif: {
          fontFamily: 'times',
          headerColor: [17, 24, 39],
          accentColor: [156, 163, 175],
          subtextColor: [75, 85, 99],
          bodyColor: [31, 41, 55],
          headerAlign: 'center',
          lineWidth: 0.5,
          margin: 40,
          lineSpacing: 12,
          sectionPrefix: '',
          isMonospace: false,
        },
        minimalist_sans: {
          fontFamily: 'helvetica',
          headerColor: [17, 24, 39],
          accentColor: [226, 232, 240],
          subtextColor: [100, 116, 139],
          bodyColor: [51, 65, 85],
          headerAlign: 'left',
          lineWidth: 0.5,
          margin: 36,
          lineSpacing: 11.5,
          sectionPrefix: '',
          isMonospace: false,
        },
        creative_accent: {
          fontFamily: 'helvetica',
          headerColor: [184, 80, 66],
          accentColor: [184, 80, 66],
          subtextColor: [85, 95, 110],
          bodyColor: [40, 45, 52],
          headerAlign: 'left',
          lineWidth: 1.0,
          margin: 36,
          lineSpacing: 11.5,
          sectionPrefix: '',
          isMonospace: false,
        },
      };

      const style = styles[templateId] || styles.jakes_resume;

      const doc = new jsPDF({
        unit: 'pt',
        format: 'letter',
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = style.margin;
      const contentWidth = pageWidth - margin * 2;
      let y = margin + 4;

      const checkPageBreak = (neededHeight: number) => {
        if (y + neededHeight > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }
      };

      // 2. Extract body content between \begin{document} and \end{document}
      let bodyText = latexSource;
      const docBeginIdx = latexSource.indexOf('\\begin{document}');
      if (docBeginIdx !== -1) {
        const afterBegin = latexSource.substring(docBeginIdx + '\\begin{document}'.length);
        const docEndIdx = afterBegin.indexOf('\\end{document}');
        bodyText = docEndIdx !== -1 ? afterBegin.substring(0, docEndIdx) : afterBegin;
      }

      // LaTeX Markup Stripper
      const stripLatex = (str: string): string => {
        if (!str) return '';
        return str
          // 1. Remove comments
          .replace(/%.*$/gm, '')
          // 2. Strip \href{url}{text} -> text, and \url{url} -> url
          .replace(/\\href\s*\{[^}]*\}\s*\{([^}]*)\}/g, '$1')
          .replace(/\\href\s*\{[^}]*\}/g, '')
          .replace(/\\url\s*\{([^}]*)\}/g, '$1')
          // 3. Remove formatting macros but keep inner braced content
          .replace(/\\textbf\{([^}]*)\}/g, '$1')
          .replace(/\\textit\{([^}]*)\}/g, '$1')
          .replace(/\\emph\{([^}]*)\}/g, '$1')
          .replace(/\\underline\{([^}]*)\}/g, '$1')
          .replace(/\\MakeUppercase\{([^}]*)\}/g, '$1')
          // 4. Remove standalone styling commands and size switches
          .replace(/\\scshape\b/g, '')
          .replace(/\\bfseries\b/g, '')
          .replace(/\\itshape\b/g, '')
          .replace(/\\ttfamily\b/g, '')
          .replace(/\\Huge\b/g, '')
          .replace(/\\huge\b/g, '')
          .replace(/\\LARGE\b/g, '')
          .replace(/\\Large\b/g, '')
          .replace(/\\large\b/g, '')
          .replace(/\\normalsize\b/g, '')
          .replace(/\\small\b/g, '')
          .replace(/\\footnotesize\b/g, '')
          .replace(/\\tiny\b/g, '')
          // 5. Remove dimension arguments and spacing commands
          .replace(/\\\\\[\s*[-+]?\d+(\.\d+)?(pt|em|ex|in|cm|mm)?\s*\]/g, ' ')
          .replace(/\[\s*[-+]?\d+(\.\d+)?(pt|em|ex|in|cm|mm)\s*\]/g, ' ')
          .replace(/\\vspace\*?\{[^}]*\}/g, ' ')
          .replace(/\\hspace\*?\{[^}]*\}/g, ' ')
          .replace(/\\vspace\*?\[[^\]]*\]/g, ' ')
          .replace(/\\hspace\*?\[[^\]]*\]/g, ' ')
          .replace(/\\color\{[^}]*\}/g, ' ')
          .replace(/\\definecolor\{[^}]*\}\{[^}]*\}\{[^}]*\}/g, ' ')
          .replace(/\\rule\{[^}]*\}\{[^}]*\}/g, ' ')
          // 6. Decode LaTeX special character escapes
          .replace(/\\&/g, '&')
          .replace(/\\%/g, '%')
          .replace(/\\\$/g, '$')
          .replace(/\\_/g, '_')
          .replace(/\\#/g, '#')
          .replace(/\\\{/g, '{')
          .replace(/\\\}/g, '}')
          .replace(/\\\\/g, ' ')
          .replace(/\\hfill/g, '   ')
          // 7. Normalize separators & bullet glyphs to standard bullet
          .replace(/~\$\s*\\cdot\s*\$~/g, ' • ')
          .replace(/\$\s*\\cdot\s*\$/g, ' • ')
          .replace(/\\cdot\b/g, ' • ')
          .replace(/\$\s*\\bullet\s*\$/g, ' • ')
          .replace(/\\textbullet\b/g, ' • ')
          .replace(/\$\s*\\diamond\s*\$/g, ' • ')
          .replace(/~\s*\|\s*~/g, ' • ')
          .replace(/\$\s*\|\s*\$/g, ' • ')
          .replace(/\\quad\b/g, ' ')
          .replace(/~/g, ' ')
          // 8. Convert LaTeX en-dashes / em-dashes
          .replace(/---/g, ' — ')
          .replace(/--/g, ' – ')
          // 9. Remove any mailto: prefixes leaking into text
          .replace(/\bmailto:\s*/gi, '')
          // 10. Clean remaining backslash commands and unparsed tags
          .replace(/\\[a-zA-Z]+/g, ' ')
          .replace(/[{}]/g, '')
          .replace(/#[A-Z0-9_-]+/g, '')
          .replace(/\/[A-Z0-9_-]+/g, '')
          .replace(/\b[-+]?\d+(\.\d+)?(pt|em|ex|in|cm|mm)\b/gi, '')
          // 11. Normalize duplicate whitespace and bullets
          .replace(/\s*•\s*/g, ' • ')
          .replace(/^(?:\s*•\s*)+/, '')
          .replace(/(?:\s*•\s*)+$/, '')
          .replace(/\s+/g, ' ')
          .trim();
      };

      // Vector bullet renderer: eliminates any WinAnsi/UTF-8 font encoding artifacts
      const drawBullet = (bulletX: number, bulletY: number) => {
        if (style.isMonospace) {
          doc.setFont(style.fontFamily, 'normal');
          doc.setFontSize(8.5);
          doc.setTextColor(style.accentColor[0], style.accentColor[1], style.accentColor[2]);
          doc.text('>', bulletX, bulletY);
        } else {
          doc.setFillColor(style.accentColor[0], style.accentColor[1], style.accentColor[2]);
          doc.circle(bulletX + 2, bulletY - 2.5, 1.4, 'F');
        }
      };

      const extractBracedArgs = (str: string): string[] => {
        const args: string[] = [];
        let depth = 0;
        let current = '';
        let inside = false;

        for (let i = 0; i < str.length; i++) {
          const char = str[i];
          if (char === '{') {
            if (depth === 0) {
              inside = true;
              current = '';
            } else {
              current += char;
            }
            depth++;
          } else if (char === '}') {
            depth--;
            if (depth === 0) {
              inside = false;
              args.push(current.trim());
              current = '';
            } else {
              current += char;
            }
          } else if (inside) {
            current += char;
          }
        }
        return args;
      };

      // Handle Two-Column / Sidebar Layout Rendering
      if (style.isTwoColumn && bodyText.includes('\\begin{minipage}')) {
        // 1. Extract Header before first minipage
        const minipageIdx = bodyText.indexOf('\\begin{minipage}');
        const headerBlock = bodyText.substring(0, minipageIdx);
        const minipagesText = bodyText.substring(minipageIdx);

        // Render Top Header
        const headerLines = headerBlock.split('\n').map((l) => l.trim());
        for (const line of headerLines) {
          if (!line || line.startsWith('%') || line.startsWith('\\documentclass') || line.startsWith('\\usepackage')) continue;
          if (line.includes('\\Huge') || line.includes('\\huge') || line.includes('\\textbf{')) {
            const name = stripLatex(line);
            if (name && name.length < 50) {
              doc.setFont(style.fontFamily, 'bold');
              doc.setFontSize(18);
              doc.setTextColor(style.headerColor[0], style.headerColor[1], style.headerColor[2]);
              if (style.headerAlign === 'center') {
                doc.text(name, pageWidth / 2, y, { align: 'center' });
              } else {
                doc.text(name, margin, y);
              }
              y += 18;
            }
          } else if (line.includes('mailto:') || line.includes('LinkedIn') || line.includes('GitHub') || line.includes('@') || line.includes('|')) {
            const contact = stripLatex(line);
            if (contact && contact.length > 3) {
              doc.setFont(style.fontFamily, 'normal');
              doc.setFontSize(8.5);
              doc.setTextColor(style.subtextColor[0], style.subtextColor[1], style.subtextColor[2]);
              if (style.headerAlign === 'center') {
                doc.text(contact, pageWidth / 2, y, { align: 'center' });
              } else {
                doc.text(contact, margin, y);
              }
              y += 13;
            }
          }
        }

        // Header separator line
        y += 4;
        doc.setDrawColor(style.accentColor[0], style.accentColor[1], style.accentColor[2]);
        doc.setLineWidth(0.6);
        doc.line(margin, y, margin + contentWidth, y);
        y += 12;

        const twoColStartY = y;
        const sidebarWidth = 160;
        const mainWidth = contentWidth - sidebarWidth - 18;
        const mainX = margin + sidebarWidth + 18;

        // Split Left Minipage & Right Minipage
        const minipageParts = minipagesText.split('\\end{minipage}');
        const leftContent = minipageParts[0] || '';
        const rightContent = minipageParts[1] || '';

        // Render Left Sidebar Column
        let leftY = twoColStartY;
        const leftLines = leftContent.split('\n').map((l) => l.trim());
        for (let i = 0; i < leftLines.length; i++) {
          const line = leftLines[i];
          if (!line || line.startsWith('%') || line.startsWith('\\begin{') || line.startsWith('\\end{') || line.startsWith('\\vspace') || line.startsWith('\\small')) continue;

          if (line.startsWith('\\section')) {
            const title = stripLatex(line.replace(/\\section\*?\{?|\}/g, ''));
            if (title) {
              leftY += 8;
              doc.setFont(style.fontFamily, 'bold');
              doc.setFontSize(10);
              doc.setTextColor(style.accentColor[0], style.accentColor[1], style.accentColor[2]);
              doc.text(title.toUpperCase(), margin, leftY);
              leftY += 3;
              doc.setDrawColor(style.accentColor[0], style.accentColor[1], style.accentColor[2]);
              doc.setLineWidth(0.75);
              doc.line(margin, leftY, margin + sidebarWidth, leftY);
              leftY += 8;
            }
            continue;
          }

          if (line.startsWith('\\item')) {
            const clean = stripLatex(line.replace(/^\\item\s*/, ''));
            if (clean) {
              doc.setFont(style.fontFamily, 'normal');
              doc.setFontSize(8.5);
              doc.setTextColor(style.bodyColor[0], style.bodyColor[1], style.bodyColor[2]);
              drawBullet(margin + 2, leftY);
              const wrapped = doc.splitTextToSize(clean, sidebarWidth - 12);
              doc.text(wrapped, margin + 10, leftY);
              leftY += wrapped.length * style.lineSpacing + 2;
            }
            continue;
          }

          const clean = stripLatex(line);
          if (clean) {
            doc.setFont(style.fontFamily, line.includes('\\textbf') ? 'bold' : 'normal');
            doc.setFontSize(8.5);
            doc.setTextColor(line.includes('\\textbf') ? style.headerColor[0] : style.bodyColor[0], line.includes('\\textbf') ? style.headerColor[1] : style.bodyColor[1], line.includes('\\textbf') ? style.headerColor[2] : style.bodyColor[2]);
            const wrapped = doc.splitTextToSize(clean, sidebarWidth);
            doc.text(wrapped, margin, leftY);
            leftY += wrapped.length * style.lineSpacing + 2;
          }
        }

        // Render Right Main Column
        let rightY = twoColStartY;
        const rightLines = rightContent.split('\n').map((l) => l.trim());
        for (let i = 0; i < rightLines.length; i++) {
          const line = rightLines[i];
          if (!line || line.startsWith('%') || line.startsWith('\\begin{') || line.startsWith('\\end{') || line.startsWith('\\vspace') || line.startsWith('\\small')) continue;

          if (line.startsWith('\\section')) {
            const title = stripLatex(line.replace(/\\section\*?\{?|\}/g, ''));
            if (title) {
              rightY += 8;
              doc.setFont(style.fontFamily, 'bold');
              doc.setFontSize(10.5);
              doc.setTextColor(style.headerColor[0], style.headerColor[1], style.headerColor[2]);
              doc.text(title.toUpperCase(), mainX, rightY);
              rightY += 3;
              doc.setDrawColor(style.accentColor[0], style.accentColor[1], style.accentColor[2]);
              doc.setLineWidth(0.8);
              doc.line(mainX, rightY, mainX + mainWidth, rightY);
              rightY += 9;
            }
            continue;
          }

          if (line.startsWith('\\item')) {
            const clean = stripLatex(line.replace(/^\\item\s*/, ''));
            if (clean) {
              doc.setFont(style.fontFamily, 'normal');
              doc.setFontSize(8.5);
              doc.setTextColor(style.bodyColor[0], style.bodyColor[1], style.bodyColor[2]);
              drawBullet(mainX + 2, rightY);
              const wrapped = doc.splitTextToSize(clean, mainWidth - 12);
              doc.text(wrapped, mainX + 11, rightY);
              rightY += wrapped.length * style.lineSpacing + 1.5;
            }
            continue;
          }

          if (line.includes('\\hfill')) {
            const parts = line.split('\\hfill');
            const left = stripLatex(parts[0]);
            const right = stripLatex(parts[1]);
            doc.setFont(style.fontFamily, line.includes('\\textbf') ? 'bold' : 'normal');
            doc.setFontSize(8.75);
            doc.setTextColor(style.headerColor[0], style.headerColor[1], style.headerColor[2]);
            if (left) doc.text(left, mainX, rightY);
            if (right) doc.text(right, mainX + mainWidth, rightY, { align: 'right' });
            rightY += style.lineSpacing;
            continue;
          }

          const clean = stripLatex(line);
          if (clean) {
            doc.setFont(style.fontFamily, line.includes('\\textbf') ? 'bold' : line.includes('\\textit') ? 'italic' : 'normal');
            doc.setFontSize(8.5);
            doc.setTextColor(style.bodyColor[0], style.bodyColor[1], style.bodyColor[2]);
            const wrapped = doc.splitTextToSize(clean, mainWidth);
            doc.text(wrapped, mainX, rightY);
            rightY += wrapped.length * style.lineSpacing + 1.5;
          }
        }

        // Draw Vertical Divider Line between Sidebar and Main column
        const maxColHeight = Math.max(leftY, rightY);
        doc.setDrawColor(220, 226, 235);
        doc.setLineWidth(0.5);
        doc.line(margin + sidebarWidth + 9, twoColStartY, margin + sidebarWidth + 9, maxColHeight);

        const arrayBuffer = doc.output('arraybuffer');
        const uint8 = new Uint8Array(arrayBuffer);

        return {
          success: true,
          pdfBuffer: uint8,
          logs: `[Universal PDF Engine] Compiled two-column template: ${templateId}. Rendered ${doc.getNumberOfPages()} page(s). Mode: ${notice}`,
          compiler: 'jspdf-universal',
        };
      }

      // Standard Single-Column Flow
      const rawLines = bodyText.split('\n').map((l) => l.trim());
      let inHeader = true;

      for (let i = 0; i < rawLines.length; i++) {
        let line = rawLines[i];
        if (!line || line.startsWith('%')) continue;

        // Skip LaTeX preamble and structure macros
        if (
          line.startsWith('\\documentclass') ||
          line.startsWith('\\usepackage') ||
          line.startsWith('\\newcommand') ||
          line.startsWith('\\renewcommand') ||
          line.startsWith('\\newenvironment') ||
          line.startsWith('\\titleformat') ||
          line.startsWith('\\titlespacing') ||
          line.startsWith('\\setlist') ||
          line.startsWith('\\pagestyle') ||
          line.startsWith('\\geometry') ||
          line.startsWith('\\definecolor') ||
          line.startsWith('\\addtolength') ||
          line.startsWith('\\setlength') ||
          line.startsWith('\\urlstyle') ||
          line.startsWith('\\raggedbottom') ||
          line.startsWith('\\raggedright') ||
          line.startsWith('\\fancy') ||
          line.startsWith('\\begin{') ||
          line.startsWith('\\end{') ||
          line.startsWith('\\resumeSubHeadingListStart') ||
          line.startsWith('\\resumeSubHeadingListEnd') ||
          line.startsWith('\\resumeItemListStart') ||
          line.startsWith('\\resumeItemListEnd') ||
          line === 'center' ||
          line === 'itemize' ||
          line === 'tabular*' ||
          line === 'description' ||
          line.match(/^[-+]?\d+(\.\d+)?(pt|em|ex|in|cm|mm)$/) ||
          line.match(/^#\d(\s*#\d)*$/)
        ) {
          continue;
        }

        // 1. SECTION HEADERS
        if (
          line.startsWith('\\section') ||
          line.startsWith('\\resumesection') ||
          line.startsWith('\\secheader') ||
          line.startsWith('\\compactsection')
        ) {
          inHeader = false;
          const rawTitle = line.replace(/\\(section\*?|resumesection|secheader|compactsection|MakeUppercase)\{?|\}/g, '').trim();
          const title = stripLatex(rawTitle);

          if (title) {
            checkPageBreak(26);
            y += style.lineSpacing > 11 ? 6 : 4;
            doc.setFont(style.fontFamily, 'bold');
            doc.setFontSize(style.isMonospace ? 10 : 10.5);
            doc.setTextColor(style.headerColor[0], style.headerColor[1], style.headerColor[2]);

            const displayTitle = style.sectionPrefix + (style.isMonospace ? title : title.toUpperCase());
            doc.text(displayTitle, margin, y);
            y += 3;

            // Template-Specific Section Divider Line
            doc.setDrawColor(style.accentColor[0], style.accentColor[1], style.accentColor[2]);
            doc.setLineWidth(style.lineWidth);
            doc.line(margin, y, margin + contentWidth, y);
            y += style.lineSpacing > 11 ? 10 : 8;
          }
          continue;
        }

        // 2. SUBHEADINGS VIA MACROS
        if (line.startsWith('\\resumeSubheading')) {
          inHeader = false;
          let subStr = line;
          while (!subStr.includes('}') && i + 1 < rawLines.length) {
            i++;
            subStr += ' ' + rawLines[i];
          }
          const args = extractBracedArgs(subStr);
          if (args.length >= 2) {
            const left1 = stripLatex(args[0]);
            const right1 = stripLatex(args[1]);
            const left2 = args[2] ? stripLatex(args[2]) : '';
            const right2 = args[3] ? stripLatex(args[3]) : '';

            checkPageBreak(22);
            doc.setFont(style.fontFamily, 'bold');
            doc.setFontSize(style.isMonospace ? 9 : 9.5);
            doc.setTextColor(style.headerColor[0], style.headerColor[1], style.headerColor[2]);
            doc.text(left1, margin, y);
            if (right1) {
              doc.text(right1, margin + contentWidth, y, { align: 'right' });
            }
            y += style.lineSpacing;

            if (left2 || right2) {
              doc.setFont(style.fontFamily, style.isMonospace ? 'normal' : 'italic');
              doc.setFontSize(style.isMonospace ? 8.5 : 8.75);
              doc.setTextColor(style.subtextColor[0], style.subtextColor[1], style.subtextColor[2]);
              if (left2) doc.text(left2, margin, y);
              if (right2) doc.text(right2, margin + contentWidth, y, { align: 'right' });
              y += style.lineSpacing;
            }
            y += 1;
            continue;
          }
        }

        // 3. PROJECT HEADINGS
        if (line.startsWith('\\resumeProjectHeading')) {
          inHeader = false;
          let projStr = line;
          while (!projStr.includes('}') && i + 1 < rawLines.length) {
            i++;
            projStr += ' ' + rawLines[i];
          }
          const args = extractBracedArgs(projStr);
          if (args.length >= 1) {
            const left = stripLatex(args[0]);
            const right = args[1] ? stripLatex(args[1]) : '';

            checkPageBreak(16);
            doc.setFont(style.fontFamily, 'bold');
            doc.setFontSize(style.isMonospace ? 9 : 9.5);
            doc.setTextColor(style.headerColor[0], style.headerColor[1], style.headerColor[2]);
            doc.text(left, margin, y);
            if (right) {
              doc.setFont(style.fontFamily, 'normal');
              doc.setFontSize(8.5);
              doc.setTextColor(style.subtextColor[0], style.subtextColor[1], style.subtextColor[2]);
              doc.text(right, margin + contentWidth, y, { align: 'right' });
            }
            y += style.lineSpacing;
            continue;
          }
        }

        // 4. BULLET ITEMS
        if (line.startsWith('\\item') || line.startsWith('\\resumeItem') || line.startsWith('\\resumeSubItem')) {
          inHeader = false;
          let itemStr = line;
          if (line.startsWith('\\resumeItem') || line.startsWith('\\resumeSubItem')) {
            const args = extractBracedArgs(line);
            itemStr = args.length > 0 ? args[0] : line.replace(/\\resume(Item|SubItem)\{?|\}/g, '');
          } else {
            itemStr = line.replace(/^\\item\s*/, '');
          }

          const cleanItem = stripLatex(itemStr);
          if (cleanItem) {
            checkPageBreak(13);
            drawBullet(margin + 4, y);
            doc.setFont(style.fontFamily, 'normal');
            doc.setFontSize(style.isMonospace ? 8.5 : 8.75);
            doc.setTextColor(style.bodyColor[0], style.bodyColor[1], style.bodyColor[2]);

            const wrapped = doc.splitTextToSize(cleanItem, contentWidth - 16);
            doc.text(wrapped, margin + 14, y);
            y += wrapped.length * style.lineSpacing + 1.5;
          }
          continue;
        }

        // 5. TWO-COLUMN SPLIT WITH \hfill or &
        if (line.includes('\\hfill') || (line.includes('&') && !inHeader)) {
          const parts = line.includes('\\hfill') ? line.split('\\hfill') : line.split('&');
          if (parts.length >= 2) {
            const left = stripLatex(parts[0]);
            const right = stripLatex(parts[1]);
            if (left || right) {
              checkPageBreak(15);
              doc.setFont(style.fontFamily, line.includes('\\textbf') ? 'bold' : 'normal');
              doc.setFontSize(style.isMonospace ? 8.75 : 9);
              doc.setTextColor(style.headerColor[0], style.headerColor[1], style.headerColor[2]);
              if (left) doc.text(left, margin, y);
              if (right) doc.text(right, margin + contentWidth, y, { align: 'right' });
              y += style.lineSpacing;
              continue;
            }
          }
        }

        // 6. HEADER BLOCK
        if (inHeader) {
          if (
            line.includes('\\Huge') ||
            line.includes('\\huge') ||
            line.includes('\\LARGE') ||
            (line.includes('\\textbf{') && !line.includes(':'))
          ) {
            const name = stripLatex(line);
            if (name && name.length < 60) {
              checkPageBreak(28);
              doc.setFont(style.fontFamily, 'bold');
              doc.setFontSize(style.isMonospace ? 16 : 18);
              doc.setTextColor(style.headerColor[0], style.headerColor[1], style.headerColor[2]);

              if (style.headerAlign === 'center') {
                doc.text(name, pageWidth / 2, y, { align: 'center' });
              } else {
                doc.text(name, margin, y);
              }
              y += 18;
              continue;
            }
          }

          if (
            line.includes('mailto:') ||
            line.includes('LinkedIn') ||
            line.includes('GitHub') ||
            line.includes('\\href') ||
            line.includes('@') ||
            line.includes('+') ||
            line.includes('|')
          ) {
            const contact = stripLatex(line);
            if (contact && contact.length > 3) {
              checkPageBreak(15);
              doc.setFont(style.fontFamily, 'normal');
              doc.setFontSize(style.isMonospace ? 8 : 8.5);
              doc.setTextColor(style.subtextColor[0], style.subtextColor[1], style.subtextColor[2]);

              if (style.headerAlign === 'center') {
                doc.text(contact, pageWidth / 2, y, { align: 'center' });
              } else {
                doc.text(contact, margin, y);
              }
              y += 13;
              continue;
            }
          }
        }

        // 7. GENERAL TEXT (Summary, Skills: Languages, Frameworks, etc.)
        const cleanGeneral = stripLatex(line);
        if (cleanGeneral && cleanGeneral.length > 1) {
          checkPageBreak(13);
          doc.setFont(style.fontFamily, 'normal');
          doc.setFontSize(style.isMonospace ? 8.5 : 8.75);
          doc.setTextColor(style.bodyColor[0], style.bodyColor[1], style.bodyColor[2]);

          if (cleanGeneral.includes(':') && cleanGeneral.indexOf(':') < 28) {
            const colonIdx = cleanGeneral.indexOf(':');
            const label = cleanGeneral.substring(0, colonIdx + 1);
            const rest = cleanGeneral.substring(colonIdx + 1).trim();

            doc.setFont(style.fontFamily, 'bold');
            doc.setTextColor(style.headerColor[0], style.headerColor[1], style.headerColor[2]);
            doc.text(label, margin, y);
            const labelWidth = doc.getTextWidth(label + ' ');

            doc.setFont(style.fontFamily, 'normal');
            doc.setTextColor(style.bodyColor[0], style.bodyColor[1], style.bodyColor[2]);
            const wrappedRest = doc.splitTextToSize(rest, contentWidth - labelWidth);
            doc.text(wrappedRest, margin + labelWidth, y);
            y += wrappedRest.length * style.lineSpacing + 1.5;
          } else {
            const wrapped = doc.splitTextToSize(cleanGeneral, contentWidth);
            doc.text(wrapped, margin, y);
            y += wrapped.length * style.lineSpacing + 1.5;
          }
        }
      }

      const arrayBuffer = doc.output('arraybuffer');
      const uint8 = new Uint8Array(arrayBuffer);

      return {
        success: true,
        pdfBuffer: uint8,
        logs: `[Universal PDF Engine] Compiled template: ${templateId}. Rendered ${doc.getNumberOfPages()} page(s). Compiler mode: ${notice}`,
        compiler: 'jspdf-universal',
      };
    } catch (err: any) {
      return {
        success: false,
        pdfBuffer: null,
        logs: err.message,
        compiler: 'jspdf-universal',
        errorMessage: err.message,
      };
    }
  }
}
