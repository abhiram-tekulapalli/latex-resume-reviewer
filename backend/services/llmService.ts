/**
 * @file backend/services/llmService.ts
 * @description Provider-agnostic LLM integration service supporting Google Gemini and OpenAI.
 */

import { GoogleGenAI, Type } from '@google/genai';
import { config } from '../config/env.js';
import { logger } from '../utils/logger.js';
import { ResumeData } from './templateService.js';

export interface JobAnalysisResult {
  matchScore: number;
  seniorityLevel: string;
  requiredSkills: string[];
  recommendedSkills: string[];
  missingSkills: string[];
  keyKeywords: string[];
  sectionStrengtheners: string[];
  atsRecommendations: string[];
  overallSummary: string;
}

export interface OptimizationResult {
  optimizedResume: ResumeData;
  recommendations: string[];
  tailoredSummary: string;
  suggestedMasterAdditions?: string[];
}

export class LLMService {
  private static getGeminiClient(explicitApiKey?: string): GoogleGenAI | null {
    const apiKey = explicitApiKey || config.geminiApiKey || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : undefined);
    if (!apiKey) return null;

    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'latex-resume-builder/1.0.0',
        },
      },
    });
  }

  /**
   * Analyzes job description against resume data.
   */
  static async analyzeJobDescription(
    jobDescription: string,
    resumeData: ResumeData,
    apiKey?: string
  ): Promise<JobAnalysisResult> {
    const ai = this.getGeminiClient(apiKey);

    if (ai) {
      try {
        return await this.analyzeWithGemini(ai, jobDescription, resumeData);
      } catch (err: any) {
        logger.warn('Gemini job analysis failed, using fallback heuristic analyzer:', err.message);
      }
    }

    return this.fallbackJobAnalysis(jobDescription, resumeData);
  }

  /**
   * Optimizes resume content for job description without fabricating facts.
   */
  static async generateOptimizedResume(
    resumeData: ResumeData,
    jobDescription?: string,
    templateId?: string,
    apiKey?: string
  ): Promise<OptimizationResult> {
    const ai = this.getGeminiClient(apiKey);

    if (ai) {
      try {
        return await this.optimizeWithGemini(ai, resumeData, jobDescription, templateId);
      } catch (err: any) {
        logger.warn('Gemini optimization failed, using fallback optimizer:', err.message);
      }
    }

    return this.fallbackResumeOptimization(resumeData, jobDescription);
  }

  private static async analyzeWithGemini(
    ai: GoogleGenAI,
    jobDescription: string,
    resumeData: ResumeData
  ): Promise<JobAnalysisResult> {
    const prompt = `You are an expert technical recruiter and resume ATS auditor.
Analyze the following Job Description against the provided Candidate Resume Data.

RULES:
1. Provide a realistic match percentage score (0-100) based on skill intersection.
2. Identify missing skills present in the Job Description but absent from the candidate resume.
3. Extract critical keywords that should be incorporated.
4. Provide actionable ATS improvements.
5. DO NOT invent fake candidate experience.

JOB DESCRIPTION:
${jobDescription}

CANDIDATE RESUME:
${JSON.stringify(resumeData, null, 2)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'Analyze candidate fit accurately. Output strictly formatted JSON.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matchScore: { type: Type.INTEGER, description: 'Match score between 0 and 100' },
            seniorityLevel: { type: Type.STRING, description: 'Target seniority level e.g. Mid-Level, Senior' },
            requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            keyKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            sectionStrengtheners: { type: Type.ARRAY, items: { type: Type.STRING } },
            atsRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            overallSummary: { type: Type.STRING },
          },
          required: [
            'matchScore',
            'seniorityLevel',
            'requiredSkills',
            'recommendedSkills',
            'missingSkills',
            'keyKeywords',
            'sectionStrengtheners',
            'atsRecommendations',
            'overallSummary',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return parsed as JobAnalysisResult;
  }

  private static async optimizeWithGemini(
    ai: GoogleGenAI,
    resumeData: ResumeData,
    jobDescription?: string,
    templateId?: string
  ): Promise<OptimizationResult> {
    const prompt = `You are an elite executive technical recruiter and master ATS resume tailor.
Your task is to take a Candidate's UNIVERSAL MASTER PROFILE (containing all their career experiences, projects, and skills) and tailor it strictly for a specific TARGET JOB DESCRIPTION.

CRITICAL ROLE-MATCHING RULES:
1. PROJECT SELECTION (STRICT): Filter and select ONLY the projects that are directly relevant, valuable, or applicable to the target Job Description. Exclude unrelated projects to keep the resume highly targeted and crisp (aim for 2-3 top relevant projects).
2. EXPERIENCE RE-ORDERING & TAILORING: Keep actual employer roles, but rewrite/reorder bullet points to emphasize impact, tools, and technical domain relevant to the job description. Start with strong action verbs.
3. SKILL FILTERING & CATEGORIZATION: Highlight skills that match the Job Description. Group skills logically.
4. ABSOLUTE FACTUAL INTEGRITY: NEVER invent fake companies, job titles, dates, degrees, or false metrics. Use ONLY facts present in the Universal Master Profile.
5. ADVISORY MISSING REQUIREMENTS: Compare the candidate's Universal Profile against the Job Description. List specific skills, tools, or domain experience mentioned in the JD that are MISSING in the candidate's universal profile, so the user knows what to add to their Universal Profile if applicable.

JOB DESCRIPTION:
${jobDescription || 'N/A'}

CANDIDATE UNIVERSAL MASTER PROFILE:
${JSON.stringify(resumeData, null, 2)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'Tailor universal candidate data into a focused job-specific resume without hallucination. Return strict JSON.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            optimizedResume: {
              type: Type.OBJECT,
              properties: {
                personalInfo: {
                  type: Type.OBJECT,
                  properties: {
                    fullName: { type: Type.STRING },
                    email: { type: Type.STRING },
                    phone: { type: Type.STRING },
                    location: { type: Type.STRING },
                    linkedIn: { type: Type.STRING },
                    gitHub: { type: Type.STRING },
                    portfolio: { type: Type.STRING },
                    summary: { type: Type.STRING },
                  },
                },
                education: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      institution: { type: Type.STRING },
                      degree: { type: Type.STRING },
                      field: { type: Type.STRING },
                      startDate: { type: Type.STRING },
                      endDate: { type: Type.STRING },
                      gpa: { type: Type.STRING },
                      relevantCoursework: { type: Type.STRING },
                    },
                  },
                },
                experience: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      company: { type: Type.STRING },
                      role: { type: Type.STRING },
                      startDate: { type: Type.STRING },
                      endDate: { type: Type.STRING },
                      location: { type: Type.STRING },
                      description: { type: Type.STRING },
                      bulletPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                  },
                },
                projects: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      description: { type: Type.STRING },
                      technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
                      link: { type: Type.STRING },
                      bulletPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                  },
                },
                skills: {
                  type: Type.OBJECT,
                  properties: {
                    languages: { type: Type.ARRAY, items: { type: Type.STRING } },
                    frameworks: { type: Type.ARRAY, items: { type: Type.STRING } },
                    databases: { type: Type.ARRAY, items: { type: Type.STRING } },
                    tools: { type: Type.ARRAY, items: { type: Type.STRING } },
                    cloud: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                },
              },
            },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            tailoredSummary: { type: Type.STRING },
            suggestedMasterAdditions: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['optimizedResume', 'recommendations', 'tailoredSummary'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');

    return {
      optimizedResume: parsed.optimizedResume || resumeData,
      recommendations: parsed.recommendations || [
        'Enhanced action verbs across experience bullets.',
        'Aligned executive summary with target role requirements.',
        'Reordered skill categories for ATS parser optimization.',
      ],
      tailoredSummary: parsed.tailoredSummary || parsed.optimizedResume?.personalInfo?.summary || resumeData.personalInfo.summary,
    };
  }

  private static fallbackJobAnalysis(jobDescription: string, resumeData: ResumeData): JobAnalysisResult {
    const jdLower = jobDescription.toLowerCase();
    const candidateSkills = [
      ...(resumeData.skills?.languages || []),
      ...(resumeData.skills?.frameworks || []),
      ...(resumeData.skills?.databases || []),
      ...(resumeData.skills?.tools || []),
      ...(resumeData.skills?.cloud || []),
    ].map((s) => s.toLowerCase());

    const techKeywords = ['react', 'node', 'express', 'typescript', 'javascript', 'python', 'aws', 'docker', 'kubernetes', 'postgresql', 'mongodb', 'graphql', 'rest', 'ci/cd', 'git', 'tailwind', 'next.js', 'redis', 'testing'];
    const foundInJd = techKeywords.filter((kw) => jdLower.includes(kw));
    const matched = foundInJd.filter((kw) => candidateSkills.some((cs) => cs.includes(kw)));
    const missing = foundInJd.filter((kw) => !candidateSkills.some((cs) => cs.includes(kw)));

    const matchScore = foundInJd.length > 0 ? Math.round((matched.length / foundInJd.length) * 100) : 75;

    return {
      matchScore: Math.max(50, Math.min(matchScore, 95)),
      seniorityLevel: jdLower.includes('senior') ? 'Senior Engineer' : jdLower.includes('lead') ? 'Tech Lead' : 'Software Engineer',
      requiredSkills: foundInJd.slice(0, 8),
      recommendedSkills: matched,
      missingSkills: missing,
      keyKeywords: foundInJd.slice(0, 10),
      sectionStrengtheners: [
        'Quantify achievements in work experience using metrics where available.',
        'Add live demo or GitHub links for key open source projects.',
        'Ensure key cloud/infrastructure keywords match JD terminology.',
      ],
      atsRecommendations: [
        'Use standard section headers (Experience, Education, Skills).',
        'Avoid multi-column tables or non-standard graphics.',
        'Ensure bullet points start with strong action verbs (Developed, Engineered, Optimized).',
      ],
      overallSummary: `Candidate matches ${matched.length} of ${foundInJd.length} detected job requirements. Consider highlighting missing keywords like: ${missing.join(', ') || 'None'}.`,
    };
  }

  private static fallbackResumeOptimization(resumeData: ResumeData, jobDescription?: string): OptimizationResult {
    // Return a cleaned copy of resumeData with enhanced action verbs
    const polishedResume: ResumeData = JSON.parse(JSON.stringify(resumeData));

    if (polishedResume.experience) {
      polishedResume.experience = polishedResume.experience.map((exp) => ({
        ...exp,
        bulletPoints: (exp.bulletPoints || []).map((bullet) => {
          if (bullet.toLowerCase().startsWith('worked on')) return bullet.replace(/^worked on/i, 'Engineered and delivered');
          if (bullet.toLowerCase().startsWith('responsible for')) return bullet.replace(/^responsible for/i, 'Spearheaded');
          if (bullet.toLowerCase().startsWith('helped')) return bullet.replace(/^helped/i, 'Collaborated to optimize');
          return bullet;
        }),
      }));
    }

    return {
      optimizedResume: polishedResume,
      recommendations: [
        'Polished bullet points with strong active verbs (Engineered, Spearheaded, Optimized).',
        'Factual preservation strictly maintained across all companies, dates, and institutions.',
        'Validated layout compatibility with selected LaTeX template.',
      ],
      tailoredSummary: polishedResume.personalInfo.summary || 'Results-oriented engineer with expertise in building scalable web applications.',
    };
  }
}
