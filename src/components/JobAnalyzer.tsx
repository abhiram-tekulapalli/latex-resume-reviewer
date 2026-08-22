/**
 * @file src/components/JobAnalyzer.tsx
 * @description Job description matcher, project filter, and ATS keyword gap analyzer.
 */

import React from 'react';
import { JobAnalysisResult } from '../types.js';
import { TextArea } from './UI/Input.js';
import { Button } from './UI/Button.js';
import { ProgressBar } from './UI/ProgressBar.js';
import { Badge } from './UI/Badge.js';
import { Card, CardHeader, CardTitle, CardContent } from './UI/Card.js';
import { Sparkles, AlertTriangle, CheckCircle2, Search, Filter, Lightbulb, Trash2 } from 'lucide-react';

interface Props {
  jobDescription: string;
  onJobDescriptionChange: (val: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  analysisResult: JobAnalysisResult | null;
  suggestedMasterAdditions?: string[];
}

export const JobAnalyzer: React.FC<Props> = ({
  jobDescription,
  onJobDescriptionChange,
  onAnalyze,
  isAnalyzing,
  analysisResult,
  suggestedMasterAdditions = [],
}) => {
  return (
    <Card className="border-stone-200 bg-white shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between border-b border-stone-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-stone-900 text-stone-50 flex items-center justify-center">
            <Filter className="w-3.5 h-3.5" />
          </div>
          <div>
            <CardTitle className="text-sm font-bold text-stone-900">Target Job Description Matcher</CardTitle>
            <p className="text-[11px] text-stone-500">Filters universal projects & tailors bullet points for specific roles</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {jobDescription && (
            <button
              onClick={() => onJobDescriptionChange('')}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-md hover:bg-stone-100 transition-colors text-xs flex items-center gap-1"
              title="Clear Job Description"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={onAnalyze}
            isLoading={isAnalyzing}
            icon={<Search className="w-3.5 h-3.5" />}
            disabled={!jobDescription.trim()}
          >
            Analyze Fit
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pt-4 space-y-4">
        <TextArea
          label="Target Job Description text"
          rows={5}
          value={jobDescription}
          onChange={(e) => onJobDescriptionChange(e.target.value)}
          placeholder="Paste full target Job Description here (e.g. Senior Full Stack Engineer at Stripe)... We'll analyze fit, select relevant projects, and tailor your resume."
        />

        {/* Suggested Additions for Universal Master Profile */}
        {suggestedMasterAdditions.length > 0 && (
          <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-amber-900 space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-xs text-amber-800">
              <Lightbulb className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Suggested Additions for Your Universal Profile</span>
            </div>
            <p className="text-[11px] text-amber-800/90 leading-relaxed">
              This job description emphasizes skills missing in your Universal Master Profile. If you have experience with these, add them to your Master Profile:
            </p>
            <ul className="list-disc list-inside space-y-0.5 text-[11px] text-amber-900 font-medium pt-0.5">
              {suggestedMasterAdditions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {analysisResult && (
          <div className="pt-3 border-t border-stone-200 space-y-3.5">
            {/* Match Rating */}
            <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  Role Match Score
                </span>
                <span className="text-[11px] font-semibold text-stone-800 bg-white px-2 py-0.5 rounded border border-stone-200">
                  Target: {analysisResult.seniorityLevel}
                </span>
              </div>
              <ProgressBar value={analysisResult.matchScore} showValue={true} />
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">{analysisResult.overallSummary}</p>
            </div>

            {/* Missing Skills */}
            {analysisResult.missingSkills && analysisResult.missingSkills.length > 0 && (
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider mb-1 text-amber-800 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Missing Job Keywords
                </label>
                <div className="flex flex-wrap gap-1">
                  {analysisResult.missingSkills.map((skill) => (
                    <Badge key={skill} variant="amber" size="sm">
                      + {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Key Job Keywords */}
            {analysisResult.keyKeywords && analysisResult.keyKeywords.length > 0 && (
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider mb-1 text-stone-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  Matched Technical Skills
                </label>
                <div className="flex flex-wrap gap-1">
                  {analysisResult.keyKeywords.map((kw) => (
                    <Badge key={kw} variant="gray" size="sm">
                      {kw}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
