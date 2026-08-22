/**
 * @file backend/services/templateService.ts
 * @description LaTeX template management and data hydration service.
 */

import { sanitizeObjectForLatex } from '../utils/latexEscaper.js';
import { templateSources } from '../templates/templateSources.js';

export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedIn: string;
    gitHub: string;
    portfolio: string;
    summary: string;
  };
  education: Array<{
    id?: string;
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    gpa?: string;
    relevantCoursework?: string;
  }>;
  experience: Array<{
    id?: string;
    company: string;
    role: string;
    startDate: string;
    endDate: string;
    location?: string;
    description?: string;
    bulletPoints: string[];
  }>;
  projects: Array<{
    id?: string;
    name: string;
    description: string;
    technologies: string[];
    link?: string;
    bulletPoints: string[];
  }>;
  skills: {
    languages: string[];
    frameworks: string[];
    databases: string[];
    tools: string[];
    cloud: string[];
    other?: string[];
  };
  certifications?: Array<{
    id?: string;
    name: string;
    issuer: string;
    date: string;
    url?: string;
  }>;
}

export interface TemplateMetadata {
  id: string;
  name: string;
  description: string;
  category: 'ATS' | 'Software Engineering' | 'Two-Column / Modern' | 'Compact' | 'Executive';
  tags: string[];
  features: string[];
}

const TEMPLATES: TemplateMetadata[] = [
  {
    id: 'jakes_resume',
    name: "Jake's Resume (GitHub / Reddit SWE Standard)",
    description: 'The definitive ATS standard on GitHub and Reddit. Centered header, small-caps section titles, and balanced single-column layout.',
    category: 'ATS',
    tags: ['ATS-Standard', 'GitHub-Popular', 'Single-Column', 'Software-Engineer'],
    features: ['100% ATS parser pass rate', 'Classic formatting', 'Balanced whitespace', 'Tabular header alignments'],
  },
  {
    id: 'deedy_two_column',
    name: 'Deedy Asymmetric Two-Column (Two-Sided)',
    description: 'Iconic two-column layout with 33% left sidebar for skills, education, and credentials, paired with 67% right column for deep experience narrative.',
    category: 'Two-Column / Modern',
    tags: ['Two-Column', 'Deedy', 'Sidebar', 'Asymmetric', 'Modern'],
    features: ['Two-sided architecture', 'Left sidebar credentials', 'Clean section rules', 'Dense technical layout'],
  },
  {
    id: 'modern_sidebar',
    name: 'Executive Sidebar Pro (Two-Column)',
    description: 'Sophisticated executive two-column resume with left panel for core competencies, credentials, and links, and primary right column for leadership achievements.',
    category: 'Two-Column / Modern',
    tags: ['Two-Column', 'Executive', 'Sidebar', 'Navy-Blue', 'Leadership'],
    features: ['Structured sidebar panel', 'Leadership summary header', 'Royal blue dividers', 'High visual contrast'],
  },
  {
    id: 'rendercv_classic',
    name: 'RenderCV Classic Academic / Harvard',
    description: 'Formal serif typography inspired by RenderCV and Harvard standards, featuring horizontal rules across all sections and tabular skill matrix.',
    category: 'ATS',
    tags: ['Harvard-Style', 'RenderCV', 'Classic-Serif', 'Formal-Academic'],
    features: ['Times Serif typography', 'Full horizontal rules', 'Tabular skill summary', 'Formal presentation'],
  },
  {
    id: 'developer_mono',
    name: 'Developer Code Terminal Monospace',
    description: 'Terminal-inspired monospace layout for backend and systems engineers. Code comments style headers and bracketed technology stack badges.',
    category: 'Software Engineering',
    tags: ['Monospace', 'Code-Terminal', 'Hacker', 'Systems-Engineer'],
    features: ['Courier monospace typography', 'Code-comment headers (//)', 'Prompt bullets (> )', 'Bracketed tech tags'],
  },
  {
    id: 'awesome_clean',
    name: 'Awesome CV Slate (Asymmetric Header)',
    description: 'Inspired by the famous Awesome-CV LaTeX package with prominent left-aligned bold name, contact strip, and square bullet indicators.',
    category: 'Software Engineering',
    tags: ['Awesome-CV', 'Slate-Charcoal', 'Asymmetric-Header', 'Clean'],
    features: ['Asymmetrical header', 'Subtext contact bar', 'Square bullet glyphs (◆)', 'Structured role spacing'],
  },
  {
    id: 'tech_lead_executive',
    name: 'Tech Lead / Staff Executive',
    description: 'Executive-level single column format with a distinguished summary block, leadership competencies, and metric-focused career milestones.',
    category: 'Executive',
    tags: ['Executive', 'Staff-Engineer', 'Tech-Lead', 'Leadership', 'Navy'],
    features: ['Executive summary block', 'Impact metric highlights', 'Refined midnight navy palette', 'Architecture stack matrix'],
  },
  {
    id: 'modern_swe',
    name: 'Modern Software Engineer (Navy Accent)',
    description: 'Refined modern tech design featuring royal navy headers, clear technology chips, and clean square bullet points.',
    category: 'Software Engineering',
    tags: ['Modern-Tech', 'Navy-Accent', 'Full-Stack', 'Structured'],
    features: ['Royal navy headers', 'Clear technology chips', 'Square bullet markers (▪)', 'GitHub & portfolio links'],
  },
  {
    id: 'compact_onepage',
    name: 'Compact 1-Page High Density',
    description: 'Maximizes information density for senior engineers or candidates with extensive project portfolios needing a strict 1-page fit.',
    category: 'Compact',
    tags: ['High-Density', '1-Page-Fit', 'Compact', 'Senior-Engineer'],
    features: ['Tight 0.4in margins', 'Inline skills & project rows', 'Fits 10+ years experience', 'Zero wasted space'],
  },
  {
    id: 'simple_serif',
    name: 'Formal Serif Classic (Oxford / Ivy League)',
    description: 'Traditional centered serif typography with diamond glyph ornaments, designed for consulting, finance, law, and academic research.',
    category: 'ATS',
    tags: ['Formal-Serif', 'Oxford', 'Consulting', 'Finance', 'Traditional'],
    features: ['Diamond glyph separators (⋄)', 'Centered small-caps headings', 'Formal justified indentations'],
  },
  {
    id: 'minimalist_sans',
    name: 'Silicon Valley Sans Minimalist',
    description: 'Contemporary sans-serif template with generous whitespace, subtle divider dots, and clean geometric layout.',
    category: 'ATS',
    tags: ['Sans-Serif', 'Silicon-Valley', 'Clean-Whitespace', 'Universal'],
    features: ['Geometric sans typography', 'Minimal line clutter', 'Versatile across all tech sectors'],
  },
  {
    id: 'creative_accent',
    name: 'Editorial Terracotta Accent',
    description: 'Elegant terracotta accent rules and dark slate headers for product engineers, creative technologists, and design systems leads.',
    category: 'Software Engineering',
    tags: ['Editorial', 'Terracotta-Accent', 'Creative-Tech', 'Design-Engineer'],
    features: ['Warm terracotta rules', 'Editorial typography', 'Distinctive visual hierarchy', 'Timeline alignment'],
  },
  {
    id: 'minimal_ats',
    name: 'Minimal ATS Fast-Track (100% Machine Scannable)',
    description: 'Ultra-clean layout strictly engineered for automated ATS parsers (Workday, Greenhouse, Lever, Taleo) with zero formatting hurdles.',
    category: 'ATS',
    tags: ['ATS-Optimized', 'Universal-Scanner', 'High-Legibility'],
    features: ['Standard section naming', 'Universal scanner pass rate', 'Standard margins & fonts'],
  },
];

export class TemplateService {
  /**
   * Retrieves list of all supported templates.
   */
  static getTemplates(): TemplateMetadata[] {
    return TEMPLATES;
  }

  /**
   * Retrieves raw LaTeX source file for a template ID.
   */
  static getTemplateSource(templateId: string): string {
    const validIds = [
      'jakes_resume',
      'deedy_two_column',
      'deedy_style',
      'modern_sidebar',
      'minimal_ats',
      'rendercv_classic',
      'modern_swe',
      'awesome_clean',
      'tech_lead_executive',
      'developer_mono',
      'compact_onepage',
      'simple_serif',
      'minimalist_sans',
      'creative_accent',
    ];
    let targetId = validIds.includes(templateId) ? templateId : 'jakes_resume';
    if (targetId === 'deedy_style') targetId = 'deedy_two_column';

    if (templateSources[targetId]) {
      return templateSources[targetId];
    }
    throw new Error(`Template source not found for ID: ${templateId}`);
  }

  /**
   * Fills a LaTeX template with sanitized resume data.
   */
  static renderLatex(templateId: string, rawResumeData: ResumeData): string {
    const rawSource = this.getTemplateSource(templateId);
    const data = sanitizeObjectForLatex(rawResumeData);

    const personal = data.personalInfo || ({} as ResumeData['personalInfo']);

    // Build Formatted Section Blocks
    const expItems = (data.experience || [])
      .map((exp) => {
        const bullets = (exp.bulletPoints || []).map((b) => `  \\item ${b}`).join('\n');
        const bulletBlock = bullets ? `\\begin{itemize}\n${bullets}\n\\end{itemize}` : '';
        const locationStr = exp.location ? ` | ${exp.location}` : '';

        return (
          `\\textbf{${exp.company}} \\hfill ${exp.startDate} -- ${exp.endDate} \\\\\n` +
          `\\textit{${exp.role}}${locationStr} \\\\\n` +
          `${bulletBlock}\n\\vspace{4pt}`
        );
      })
      .join('\n\n');

    const eduItems = (data.education || [])
      .map((edu) => {
        const coursework = edu.relevantCoursework ? `\\\\ \\small \\textbf{Coursework:} ${edu.relevantCoursework}` : '';
        const gpa = edu.gpa ? ` (GPA: ${edu.gpa})` : '';

        return (
          `\\textbf{${edu.institution}} \\hfill ${edu.startDate} -- ${edu.endDate} \\\\\n` +
          `\\textit{${edu.degree} in ${edu.field}}${gpa}${coursework}\n\\vspace{4pt}`
        );
      })
      .join('\n\n');

    const eduItemsCompact = (data.education || [])
      .map((edu) => {
        const gpa = edu.gpa ? ` (GPA: ${edu.gpa})` : '';
        return (
          `\\textbf{${edu.institution}}\\\\\n` +
          `\\textit{${edu.degree} in ${edu.field}}${gpa}\\\\\n` +
          `\\small ${edu.startDate} -- ${edu.endDate}\n\\vspace{4pt}`
        );
      })
      .join('\n\n');

    const projItems = (data.projects || [])
      .map((proj) => {
        const techStr = proj.technologies && proj.technologies.length > 0 ? ` [${proj.technologies.join(', ')}]` : '';
        const bullets = (proj.bulletPoints || []).map((b) => `  \\item ${b}`).join('\n');
        const bulletBlock = bullets ? `\\begin{itemize}\n${bullets}\n\\end{itemize}` : '';
        const linkStr = proj.link ? ` \\hfill \\href{${proj.link}}{Project Link}` : '';

        return (
          `\\textbf{${proj.name}}${techStr}${linkStr} \\\\\n` +
          `${proj.description ? proj.description + ' \\\\\n' : ''}` +
          `${bulletBlock}\n\\vspace{4pt}`
        );
      })
      .join('\n\n');

    const certItems = (data.certifications || [])
      .map((cert) => {
        const linkStr = cert.url ? ` -- \\href{${cert.url}}{Verify}` : '';
        return `\\textbf{${cert.name}} -- ${cert.issuer} \\hfill ${cert.date}${linkStr}`;
      })
      .join('\n');

    const certItemsCompact = (data.certifications || [])
      .map((cert) => {
        const linkStr = cert.url ? ` (\\href{${cert.url}}{Verify})` : '';
        return (
          `\\textbf{${cert.name}}\\\\\n` +
          `\\small ${cert.issuer}${linkStr}\\\\\n` +
          `\\small ${cert.date}\n\\vspace{3pt}`
        );
      })
      .join('\n\n');

    const skills = data.skills || ({} as ResumeData['skills']);

    // Perform String Replacements
    let rendered = rawSource
      .replace(/\{\{FULL_NAME\}\}/g, personal.fullName || 'John Doe')
      .replace(/\{\{EMAIL\}\}/g, personal.email || 'john@example.com')
      .replace(/\{\{PHONE\}\}/g, personal.phone || '+1 (555) 000-0000')
      .replace(/\{\{LOCATION\}\}/g, personal.location || 'San Francisco, CA')
      .replace(/\{\{LINKEDIN\}\}/g, personal.linkedIn || 'https://linkedin.com')
      .replace(/\{\{GITHUB\}\}/g, personal.gitHub || 'https://github.com')
      .replace(/\{\{PORTFOLIO\}\}/g, personal.portfolio || 'https://example.com')
      .replace(/\{\{SUMMARY\}\}/g, personal.summary || '')
      .replace(/\{\{EXPERIENCE_ITEMS\}\}/g, expItems)
      .replace(/\{\{EDUCATION_ITEMS\}\}/g, eduItems)
      .replace(/\{\{EDUCATION_ITEMS_COMPACT\}\}/g, eduItemsCompact)
      .replace(/\{\{PROJECT_ITEMS\}\}/g, projItems)
      .replace(/\{\{CERTIFICATION_ITEMS\}\}/g, certItems)
      .replace(/\{\{CERTIFICATION_ITEMS_COMPACT\}\}/g, certItemsCompact)
      .replace(/\{\{LANGUAGES\}\}/g, (skills.languages || []).join(', '))
      .replace(/\{\{FRAMEWORKS\}\}/g, (skills.frameworks || []).join(', '))
      .replace(/\{\{DATABASES\}\}/g, (skills.databases || []).join(', '))
      .replace(/\{\{TOOLS\}\}/g, (skills.tools || []).join(', '))
      .replace(/\{\{CLOUD\}\}/g, (skills.cloud || []).join(', '))
      .replace(/\{\{OTHER_SKILLS\}\}/g, (skills.other || []).join(', '));

    // Handle Conditional Blocks cleanly (keep inner content if present, remove block if absent)
    const processConditional = (tag: string, condition: boolean) => {
      const regex = new RegExp(`\\{\\{#${tag}\\}\\}([\\s\\S]*?)\\{\\{/${tag}\\}\\}`, 'g');
      if (condition) {
        rendered = rendered.replace(regex, '$1');
      } else {
        rendered = rendered.replace(regex, '');
      }
    };

    processConditional('SUMMARY', Boolean(personal.summary && personal.summary.trim().length > 0));
    processConditional('PORTFOLIO', Boolean(personal.portfolio && personal.portfolio.trim().length > 0));
    processConditional('LINKEDIN', Boolean(personal.linkedIn && personal.linkedIn.trim().length > 0));
    processConditional('GITHUB', Boolean(personal.gitHub && personal.gitHub.trim().length > 0));
    processConditional('LOCATION', Boolean(personal.location && personal.location.trim().length > 0));
    processConditional('PHONE', Boolean(personal.phone && personal.phone.trim().length > 0));
    processConditional('HAS_CERTIFICATIONS', Boolean(data.certifications && data.certifications.length > 0));

    // Skill conditionals
    ['LANGUAGES', 'FRAMEWORKS', 'DATABASES', 'TOOLS', 'CLOUD', 'OTHER_SKILLS'].forEach((sKey) => {
      const arr = skills[sKey.toLowerCase() as keyof ResumeData['skills']] || [];
      processConditional(sKey, Array.isArray(arr) && arr.length > 0);
    });

    // Safety sweep: Remove any remaining unhandled mustache tags
    rendered = rendered.replace(/\{\{#[A-Za-z0-9_-]+\}\}[\s\S]*?\{\{\/[A-Za-z0-9_-]+\}\}/g, '');
    rendered = rendered.replace(/\{\{[#/]?[A-Za-z0-9_-]+\}\}/g, '');

    if (!rendered.startsWith('% template_id:')) {
      rendered = `% template_id: ${templateId}\n` + rendered;
    }

    return rendered;
  }
}
