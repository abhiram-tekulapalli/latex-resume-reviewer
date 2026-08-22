/**
 * @file src/components/FormSections/SkillsForm.tsx
 * @description Categorized skill inputs (languages, frameworks, tools, cloud, databases) with chip tags.
 */

import React from 'react';
import { SkillsData } from '../../types.js';
import { Input } from '../UI/Input.js';
import { Badge } from '../UI/Badge.js';

interface Props {
  data: SkillsData;
  onChange: (updated: SkillsData) => void;
}

export const SkillsForm: React.FC<Props> = ({ data, onChange }) => {
  const categories: Array<{ key: keyof SkillsData; label: string; placeholder: string }> = [
    { key: 'languages', label: 'Programming Languages', placeholder: 'e.g. JavaScript, TypeScript, Python, Go, C++' },
    { key: 'frameworks', label: 'Frameworks & Libraries', placeholder: 'e.g. React, Next.js, Express, Node.js, FastAPI' },
    { key: 'databases', label: 'Databases & Storage', placeholder: 'e.g. PostgreSQL, Redis, MongoDB, DynamoDB' },
    { key: 'tools', label: 'Developer Tools & Utilities', placeholder: 'e.g. Git, Docker, Kubernetes, Webpack, Vite' },
    { key: 'cloud', label: 'Cloud & Infrastructure', placeholder: 'e.g. AWS (ECS, Lambda), GCP Cloud Run, Vercel' },
  ];

  const handleKeyDown = (key: keyof SkillsData, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = e.currentTarget.value.trim();
      if (val) {
        const currentList = data[key] || [];
        if (!currentList.includes(val)) {
          onChange({
            ...data,
            [key]: [...currentList, val],
          });
        }
        e.currentTarget.value = '';
      }
    }
  };

  const removeItem = (key: keyof SkillsData, item: string) => {
    const currentList = data[key] || [];
    onChange({
      ...data,
      [key]: currentList.filter((i) => i !== item),
    });
  };

  return (
    <div className="space-y-4">
      {categories.map(({ key, label, placeholder }) => {
        const list = data[key] || [];
        return (
          <div key={key} className="p-3.5 border border-slate-200 rounded-lg bg-slate-50/50">
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              {label} (Press Enter to add)
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {list.map((item) => (
                <Badge key={item} variant="gray" onRemove={() => removeItem(key, item)}>
                  {item}
                </Badge>
              ))}
              {list.length === 0 && <span className="text-xs text-slate-400 italic">No items added yet.</span>}
            </div>
            <Input
              placeholder={placeholder}
              onKeyDown={(e) => handleKeyDown(key, e)}
            />
          </div>
        );
      })}
    </div>
  );
};
