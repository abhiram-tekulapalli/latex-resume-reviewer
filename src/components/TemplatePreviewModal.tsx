/**
 * @file src/components/TemplatePreviewModal.tsx
 * @description Modal dialog for inspecting LaTeX template visual page structure and features before selecting.
 */

import React from 'react';
import { TemplateMetadata } from '../types.js';
import { Button } from './UI/Button.js';
import { TemplateVisualPreview } from './TemplateVisualPreview.js';
import { CheckCircle2, FileText, ShieldCheck } from 'lucide-react';

interface Props {
  template: TemplateMetadata | null;
  isOpen: boolean;
  onClose: () => void;
  onSelect: (templateId: string) => void;
  isSelected: boolean;
}

export const TemplatePreviewModal: React.FC<Props> = ({
  template,
  isOpen,
  onClose,
  onSelect,
  isSelected,
}) => {
  if (!isOpen || !template) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl border border-stone-200 shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 bg-stone-50/90 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold tracking-wider text-stone-700 bg-stone-200 px-2 py-0.5 rounded uppercase">
                {template.category}
              </span>
              {isSelected && (
                <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Currently Selected
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-stone-900">{template.name}</h3>
            <p className="text-xs text-stone-600 mt-0.5">{template.description}</p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-800 rounded-lg hover:bg-stone-200/60 transition-colors text-sm font-semibold"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          {/* Authentic Document Visual Preview */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-stone-900 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-stone-700" />
                Original Visual Layout Architecture
              </h4>
              <span className="text-[10px] font-mono text-stone-500 bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
                LaTeX ID: {template.id}
              </span>
            </div>

            <div className="bg-stone-100/80 border border-stone-200 p-4 rounded-xl flex justify-center shadow-inner">
              <div className="w-full max-w-lg shadow-md rounded overflow-hidden">
                <TemplateVisualPreview templateId={template.id} size="full" />
              </div>
            </div>
          </div>

          {/* Key Features & ATS Compliance */}
          <div className="space-y-3">
            <h4 className="font-bold text-stone-900 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Template Highlights & ATS Compatibility
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {template.features.map((feat, i) => (
                <div key={i} className="p-2.5 bg-stone-50 border border-stone-200/90 rounded-lg text-stone-700 text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-3.5 border-t border-stone-200 bg-stone-50/90 flex justify-between items-center">
          <div className="text-[11px] text-stone-500 hidden sm:block">
            Instant vector rendering with zero configuration required
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                onSelect(template.id);
                onClose();
              }}
            >
              {isSelected ? 'Currently Selected' : 'Use This Template'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
