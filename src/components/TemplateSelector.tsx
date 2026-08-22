/**
 * @file src/components/TemplateSelector.tsx
 * @description Gallery selector for 12+ Overleaf-style LaTeX resume templates with category filters, search, and preview modal.
 */

import React, { useEffect, useState } from 'react';
import { TemplateMetadata } from '../types.js';
import { apiService } from '../services/apiService.js';
import { Badge } from './UI/Badge.js';
import { TemplateVisualPreview } from './TemplateVisualPreview.js';
import { Check, FileText, Search, Eye, Sparkles, X, LayoutTemplate } from 'lucide-react';

interface Props {
  selectedTemplateId: string;
  onSelect: (templateId: string) => void;
  onPreviewTemplate?: (tpl: TemplateMetadata) => void;
}

export const TemplateSelector: React.FC<Props> = ({ selectedTemplateId, onSelect, onPreviewTemplate }) => {
  const [templates, setTemplates] = useState<TemplateMetadata[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    async function load() {
      try {
        const list = await apiService.getTemplates();
        setTemplates(list);
      } catch (err) {
        console.error('Failed to load templates', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const categories = ['All', 'ATS', 'Two-Column / Modern', 'Software Engineering', 'Executive', 'Compact'];

  const filteredTemplates = templates.filter((tpl) => {
    const matchesCategory = selectedCategory === 'All' || tpl.category === selectedCategory;
    const matchesSearch =
      tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return <div className="text-xs text-stone-500 animate-pulse py-4">Loading 12+ LaTeX Overleaf templates...</div>;
  }

  return (
    <div className="space-y-3">
      {/* Search and Category Filters */}
      <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="Search templates by tag, layout or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-400 text-stone-800"
          />
        </div>

        <div className="flex gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-stone-900 text-stone-50'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid with Visual Previews */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[440px] overflow-y-auto pr-1">
        {filteredTemplates.map((tpl) => {
          const isSelected = tpl.id === selectedTemplateId;

          return (
            <div
              key={tpl.id}
              onClick={() => onSelect(tpl.id)}
              className={`group relative rounded-xl border p-2.5 transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-stone-900 bg-stone-900/5 ring-2 ring-stone-900/30 shadow-xs'
                  : 'border-stone-200 bg-white hover:border-stone-400 hover:shadow-xs'
              }`}
            >
              {/* Card Header & Selected Badge */}
              <div className="flex justify-between items-start gap-1 mb-1.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] font-bold text-stone-500 uppercase tracking-wider">
                      {tpl.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-stone-900 truncate" title={tpl.name}>
                    {tpl.name}
                  </h4>
                </div>
                {isSelected ? (
                  <span className="w-4 h-4 rounded-full bg-stone-900 text-stone-50 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                ) : (
                  <span className="w-4 h-4 rounded-full border border-stone-200 group-hover:border-stone-400 shrink-0" />
                )}
              </div>

              {/* Document Thumbnail Preview */}
              <div className="relative my-1.5 rounded-lg overflow-hidden border border-stone-200/80 bg-stone-50 group-hover:border-stone-400 transition-colors">
                <TemplateVisualPreview templateId={tpl.id} size="thumb" />
                <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/5 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-[10px] font-semibold bg-white/95 text-stone-900 px-2 py-0.5 rounded shadow-xs border border-stone-200">
                    Click to Select
                  </span>
                </div>
              </div>

              {/* Description & Tags */}
              <p className="text-[10.5px] text-stone-600 line-clamp-2 my-1 leading-tight">{tpl.description}</p>

              <div className="flex items-center justify-between pt-1.5 border-t border-stone-100 mt-1">
                <div className="flex flex-wrap gap-1">
                  {tpl.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 border border-stone-200/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {onPreviewTemplate && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPreviewTemplate(tpl);
                    }}
                    className="flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded transition-colors"
                    title="Enlarge preview"
                  >
                    <Eye className="w-3 h-3" />
                    Preview
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
