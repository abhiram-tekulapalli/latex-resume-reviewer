/**
 * @file src/types.ts
 * @description Frontend TypeScript interface declarations for resume data, template metadata, and AI job analysis results.
 */

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedIn: string;
  gitHub: string;
  portfolio: string;
  summary: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  relevantCoursework?: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location?: string;
  description?: string;
  bulletPoints: string[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  bulletPoints: string[];
}

export interface SkillsData {
  languages: string[];
  frameworks: string[];
  databases: string[];
  tools: string[];
  cloud: string[];
  other?: string[];
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillsData;
  certifications: CertificationEntry[];
}

export interface TemplateMetadata {
  id: string;
  name: string;
  description: string;
  category: 'ATS' | 'Software Engineering' | 'Two-Column / Modern' | 'Compact' | 'Executive';
  tags: string[];
  features: string[];
}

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
  latexSource: string;
  recommendations: string[];
  tailoredSummary: string;
  suggestedMasterAdditions?: string[];
}
