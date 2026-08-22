/**
 * @file src/hooks/useResumeData.ts
 * @description Master & Role-Tailored Resume hook with debounced rendering and job matching.
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { ResumeData, JobAnalysisResult, TemplateMetadata } from '../types.js';
import { SAMPLE_RESUME_DATA, SAMPLE_JOB_DESCRIPTION } from '../utils/sampleData.js';
import { apiService } from '../services/apiService.js';

export const EMPTY_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedIn: '',
    gitHub: '',
    portfolio: '',
    summary: '',
  },
  education: [],
  experience: [],
  projects: [],
  skills: {
    languages: [],
    frameworks: [],
    databases: [],
    tools: [],
    cloud: [],
    other: [],
  },
  certifications: [],
};

const MASTER_STORAGE_KEY = 'latex_resume_master_profile_v2';

export function useResumeData() {
  // Master Universal Data (empty by default unless loaded from localStorage)
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    try {
      const saved = localStorage.getItem(MASTER_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      // Ignore parse error
    }
    return EMPTY_RESUME_DATA;
  });

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('jakes_resume');
  const [jobDescription, setJobDescription] = useState<string>('');

  const [templates, setTemplates] = useState<TemplateMetadata[]>([]);
  const [latexSource, setLatexSource] = useState<string>('');
  const [pdfBase64, setPdfBase64] = useState<string | null>(null);

  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const [compileError, setCompileError] = useState<string | null>(null);
  const [compileLogs, setCompileLogs] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<JobAnalysisResult | null>(null);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [suggestedMasterAdditions, setSuggestedMasterAdditions] = useState<string[]>([]);

  // Selected template preview modal state
  const [previewTemplate, setPreviewTemplate] = useState<TemplateMetadata | null>(null);

  // Active view tab: 'master' or 'tailored'
  const [activeTab, setActiveTab] = useState<'master' | 'tailored'>('master');

  const compileTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Save master resume data to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(resumeData));
    } catch (e) {
      // localStorage error fallback
    }
  }, [resumeData]);

  // Load templates list on mount
  useEffect(() => {
    apiService.getTemplates().then(setTemplates).catch(() => {});
  }, []);

  /**
   * Fast debounced compilation (renders LaTeX from resumeData, compiles to PDF)
   */
  const renderAndCompile = useCallback(
    async (dataToRender: ResumeData, templateId: string) => {
      setIsCompiling(true);
      setCompileError(null);

      try {
        const latex = await apiService.renderLatex(dataToRender, templateId);
        setLatexSource(latex);

        const compileRes = await apiService.compileLatex(latex);
        setPdfBase64(compileRes.pdfBase64);
        setCompileLogs(compileRes.logs || '');
      } catch (err: any) {
        setCompileError(err.message || 'LaTeX compilation failed.');
      } finally {
        setIsCompiling(false);
      }
    },
    []
  );

  // Auto compile on changes to resumeData or selectedTemplateId
  useEffect(() => {
    if (compileTimerRef.current) {
      clearTimeout(compileTimerRef.current);
    }

    compileTimerRef.current = setTimeout(() => {
      renderAndCompile(resumeData, selectedTemplateId);
    }, 500);

    return () => {
      if (compileTimerRef.current) clearTimeout(compileTimerRef.current);
    };
  }, [resumeData, selectedTemplateId, renderAndCompile]);

  /**
   * Runs AI Job Analysis
   */
  const runJobAnalysis = async () => {
    if (!jobDescription.trim()) {
      setCompileError('Please paste a target Job Description first.');
      return;
    }
    setIsAnalyzing(true);
    setCompileError(null);
    try {
      const result = await apiService.analyzeJob(jobDescription, resumeData);
      setAnalysisResult(result);
    } catch (err: any) {
      setCompileError(err.message || 'Job analysis failed.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  /**
   * Tailors Universal Resume for Target Job Description
   */
  const runAiOptimization = async () => {
    if (!jobDescription.trim()) {
      setCompileError('Please paste a Job Description to match and filter your Universal Master Profile.');
      return;
    }

    setIsGenerating(true);
    setCompileError(null);
    try {
      const result = await apiService.generateOptimizedResume(
        resumeData,
        jobDescription,
        selectedTemplateId
      );

      setResumeData(result.optimizedResume);
      setLatexSource(result.latexSource);
      setRecommendations(result.recommendations || []);
      setSuggestedMasterAdditions(result.suggestedMasterAdditions || []);

      // Compile newly tailored LaTeX
      const compileRes = await apiService.compileLatex(result.latexSource);
      setPdfBase64(compileRes.pdfBase64);
      setCompileLogs(compileRes.logs || '');
      setActiveTab('tailored');
    } catch (err: any) {
      setCompileError(err.message || 'Failed to tailor resume for job description.');
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Loads Sample Software Engineer Data (Only when user explicitly clicks button)
   */
  const loadSampleData = () => {
    setResumeData(SAMPLE_RESUME_DATA);
    setJobDescription(SAMPLE_JOB_DESCRIPTION);
  };

  /**
   * Clears form to completely empty state
   */
  const clearData = () => {
    setResumeData(EMPTY_RESUME_DATA);
    setJobDescription('');
    setAnalysisResult(null);
    setRecommendations([]);
    setSuggestedMasterAdditions([]);
  };

  return {
    resumeData,
    setResumeData,
    selectedTemplateId,
    setSelectedTemplateId,
    jobDescription,
    setJobDescription,
    templates,
    latexSource,
    setLatexSource,
    pdfBase64,
    isCompiling,
    isAnalyzing,
    isGenerating,
    compileError,
    compileLogs,
    analysisResult,
    recommendations,
    suggestedMasterAdditions,
    previewTemplate,
    setPreviewTemplate,
    activeTab,
    setActiveTab,
    runJobAnalysis,
    runAiOptimization,
    loadSampleData,
    clearData,
  };
}
