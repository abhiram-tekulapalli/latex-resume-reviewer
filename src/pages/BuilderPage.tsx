/**
 * @file src/pages/BuilderPage.tsx
 * @description Workspace for managing Universal Master Profile, pasting Job Descriptions, tailoring role-specific resumes, and previewing LaTeX PDFs.
 */

import React, { useState } from 'react';
import { useResumeData } from '../hooks/useResumeData.js';
import { TemplateSelector } from '../components/TemplateSelector.js';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal.js';
import { JobAnalyzer } from '../components/JobAnalyzer.js';
import { PdfViewer } from '../components/PdfViewer.js';
import { Accordion } from '../components/UI/Accordion.js';
import { Button } from '../components/UI/Button.js';
import { Alert } from '../components/UI/Alert.js';
import { PersonalInfoForm } from '../components/FormSections/PersonalInfoForm.js';
import { EducationForm } from '../components/FormSections/EducationForm.js';
import { ExperienceForm } from '../components/FormSections/ExperienceForm.js';
import { ProjectsForm } from '../components/FormSections/ProjectsForm.js';
import { SkillsForm } from '../components/FormSections/SkillsForm.js';
import { CertificationsForm } from '../components/FormSections/CertificationsForm.js';
import { TemplateMetadata } from '../types.js';
import {
  User,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Wrench,
  Award,
  Sparkles,
  RotateCcw,
  Trash2,
  Database,
  Target,
  FileCheck,
} from 'lucide-react';

export const BuilderPage: React.FC = () => {
  const {
    resumeData,
    setResumeData,
    selectedTemplateId,
    setSelectedTemplateId,
    jobDescription,
    setJobDescription,
    templates,
    latexSource,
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
    runJobAnalysis,
    runAiOptimization,
    loadSampleData,
    clearData,
  } = useResumeData();

  const [activeTab, setActiveTab] = useState<'universal' | 'jd'>('universal');

  return (
    <div className="space-y-6 pb-12">
      {/* Top Bar: Mode Tabs & Actions */}
      <div className="bg-white rounded-xl border border-stone-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Universal Profile vs JD Mode Tabs */}
        <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200/80">
          <button
            onClick={() => setActiveTab('universal')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'universal'
                ? 'bg-stone-900 text-stone-50 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            1. Universal Master Profile
          </button>
          <button
            onClick={() => setActiveTab('jd')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'jd'
                ? 'bg-stone-900 text-stone-50 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            2. Match Job Description & Tailor
          </button>
        </div>

        {/* Global Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={loadSampleData}
            icon={<RotateCcw className="w-3.5 h-3.5" />}
          >
            Load Sample Data
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearData}
            icon={<Trash2 className="w-3.5 h-3.5 text-stone-400" />}
          >
            Clear Form
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={runAiOptimization}
            isLoading={isGenerating}
            icon={<Sparkles className="w-3.5 h-3.5 text-amber-300" />}
          >
            Match & Tailor Resume for JD
          </Button>
        </div>
      </div>

      {/* AI Tailoring Insights Banner */}
      {recommendations.length > 0 && (
        <Alert type="info" title="Role-Specific Resume Tailoring Insights">
          <ul className="list-disc list-inside space-y-0.5 text-xs text-stone-800 mt-1">
            {recommendations.map((rec, i) => (
              <li key={i}>{rec}</li>
            ))}
          </ul>
        </Alert>
      )}

      {/* Main 2-Column Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Input Forms or Job Description Matcher (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {activeTab === 'jd' && (
            <JobAnalyzer
              jobDescription={jobDescription}
              onJobDescriptionChange={setJobDescription}
              onAnalyze={runJobAnalysis}
              isAnalyzing={isAnalyzing}
              analysisResult={analysisResult}
              suggestedMasterAdditions={suggestedMasterAdditions}
            />
          )}

          {/* Form Sections */}
          <div className="space-y-3">
            <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 flex items-center justify-between text-xs text-stone-600">
              <span className="font-medium flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-stone-700" />
                {activeTab === 'universal'
                  ? 'Universal Master Profile (Saves all career history automatically)'
                  : 'Tailoring view — edits update your Universal Profile'}
              </span>
              <span className="text-[10px] bg-stone-200 text-stone-700 px-2 py-0.5 rounded-full font-mono">
                {resumeData.projects.length} Projects | {resumeData.experience.length} Roles
              </span>
            </div>

            <Accordion
              title="1. Personal Information"
              subtitle="Contact details, location, links, and profile summary"
              icon={<User className="w-4 h-4 text-stone-700" />}
              defaultOpen={false}
            >
              <PersonalInfoForm
                data={resumeData.personalInfo}
                onChange={(personalInfo) => setResumeData({ ...resumeData, personalInfo })}
              />
            </Accordion>

            <Accordion
              title="2. Work Experience"
              subtitle="Positions, companies, dates, and bullet achievements"
              icon={<Briefcase className="w-4 h-4 text-stone-700" />}
              defaultOpen={false}
            >
              <ExperienceForm
                entries={resumeData.experience}
                onChange={(experience) => setResumeData({ ...resumeData, experience })}
              />
            </Accordion>

            <Accordion
              title="3. Technical Projects"
              subtitle="Projects list (AI selects relevant ones for each target job)"
              icon={<FolderGit2 className="w-4 h-4 text-stone-700" />}
              defaultOpen={false}
            >
              <ProjectsForm
                entries={resumeData.projects}
                onChange={(projects) => setResumeData({ ...resumeData, projects })}
              />
            </Accordion>

            <Accordion
              title="4. Technical Skills & Tools"
              subtitle="Languages, frameworks, databases, platforms, and cloud"
              icon={<Wrench className="w-4 h-4 text-stone-700" />}
              defaultOpen={false}
            >
              <SkillsForm
                data={resumeData.skills}
                onChange={(skills) => setResumeData({ ...resumeData, skills })}
              />
            </Accordion>

            <Accordion
              title="5. Education"
              subtitle="Degrees, institutions, GPA, and coursework"
              icon={<GraduationCap className="w-4 h-4 text-stone-700" />}
              defaultOpen={false}
            >
              <EducationForm
                entries={resumeData.education}
                onChange={(education) => setResumeData({ ...resumeData, education })}
              />
            </Accordion>

            <Accordion
              title="6. Certifications & Licenses"
              subtitle="Industry credentials and certifications"
              icon={<Award className="w-4 h-4 text-stone-700" />}
              defaultOpen={false}
            >
              <CertificationsForm
                entries={resumeData.certifications || []}
                onChange={(certifications) => setResumeData({ ...resumeData, certifications })}
              />
            </Accordion>
          </div>
        </div>

        {/* Right Column: Template Gallery & Live PDF Preview (5 cols) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
          <div className="bg-white rounded-xl border border-stone-200 p-3.5 shadow-xs">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2.5 flex items-center justify-between">
              <span>LaTeX Resume Templates (12 Styles)</span>
            </h3>
            <TemplateSelector
              selectedTemplateId={selectedTemplateId}
              onSelect={setSelectedTemplateId}
              onPreviewTemplate={(tpl) => setPreviewTemplate(tpl)}
            />
          </div>

          <PdfViewer
            pdfBase64={pdfBase64}
            latexSource={latexSource}
            isCompiling={isCompiling}
            compileError={compileError}
            compileLogs={compileLogs}
            onRefresh={() => setResumeData({ ...resumeData })}
            templateId={selectedTemplateId}
            templateName={templates.find((t) => t.id === selectedTemplateId)?.name || selectedTemplateId}
            candidateName={resumeData.personalInfo.fullName || 'Resume'}
          />
        </div>
      </div>

      {/* Template Preview Modal */}
      <TemplatePreviewModal
        template={previewTemplate}
        isOpen={Boolean(previewTemplate)}
        onClose={() => setPreviewTemplate(null)}
        onSelect={setSelectedTemplateId}
        isSelected={previewTemplate?.id === selectedTemplateId}
      />
    </div>
  );
};
