/**
 * @file src/components/FormSections/ProjectsForm.tsx
 * @description Dynamic repeating list form for candidate technical projects and technology tags.
 */

import React from 'react';
import { ProjectEntry } from '../../types.js';
import { Input, TextArea } from '../UI/Input.js';
import { Button } from '../UI/Button.js';
import { Badge } from '../UI/Badge.js';
import { Plus, Trash2, X } from 'lucide-react';

interface Props {
  entries: ProjectEntry[];
  onChange: (updated: ProjectEntry[]) => void;
}

export const ProjectsForm: React.FC<Props> = ({ entries, onChange }) => {
  const addEntry = () => {
    const newEntry: ProjectEntry = {
      id: `proj-${Date.now()}`,
      name: '',
      description: '',
      technologies: ['React', 'TypeScript'],
      link: '',
      bulletPoints: ['Engineered open source tool with...'],
    };
    onChange([...entries, newEntry]);
  };

  const updateEntry = (index: number, field: keyof ProjectEntry, value: any) => {
    const updated = [...entries];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeEntry = (index: number) => {
    const updated = entries.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleTechKeyDown = (projIndex: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = e.currentTarget.value.trim();
      if (val) {
        const updated = [...entries];
        if (!updated[projIndex].technologies.includes(val)) {
          updated[projIndex].technologies.push(val);
          onChange(updated);
        }
        e.currentTarget.value = '';
      }
    }
  };

  const removeTech = (projIndex: number, techName: string) => {
    const updated = [...entries];
    updated[projIndex].technologies = updated[projIndex].technologies.filter((t) => t !== techName);
    onChange(updated);
  };

  const addBullet = (projIndex: number) => {
    const updated = [...entries];
    updated[projIndex].bulletPoints.push('');
    onChange(updated);
  };

  const updateBullet = (projIndex: number, bulletIndex: number, text: string) => {
    const updated = [...entries];
    updated[projIndex].bulletPoints[bulletIndex] = text;
    onChange(updated);
  };

  const removeBullet = (projIndex: number, bulletIndex: number) => {
    const updated = [...entries];
    updated[projIndex].bulletPoints = updated[projIndex].bulletPoints.filter((_, i) => i !== bulletIndex);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {entries.map((proj, index) => (
        <div key={proj.id || index} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <span className="text-xs font-bold text-slate-600 uppercase">Project #{index + 1}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => removeEntry(index)}
              icon={<Trash2 className="w-4 h-4 text-red-500" />}
            >
              Remove
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input
              label="Project Name"
              value={proj.name || ''}
              onChange={(e) => updateEntry(index, 'name', e.target.value)}
              placeholder="e.g. Distributed Cache Engine"
            />
            <Input
              label="Project Link / Repository"
              value={proj.link || ''}
              onChange={(e) => updateEntry(index, 'link', e.target.value)}
              placeholder="e.g. https://github.com/alex/fastkv"
            />
          </div>

          <TextArea
            label="Brief Description"
            rows={2}
            value={proj.description || ''}
            onChange={(e) => updateEntry(index, 'description', e.target.value)}
            placeholder="High-level overview of the project's purpose and architecture."
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Technologies Used (Press Enter to add)
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {proj.technologies.map((tech) => (
                <Badge key={tech} variant="blue" onRemove={() => removeTech(index, tech)}>
                  {tech}
                </Badge>
              ))}
            </div>
            <Input
              placeholder="e.g. TypeScript, Redis, Docker (Press Enter)"
              onKeyDown={(e) => handleTechKeyDown(index, e)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-700 uppercase">Highlight Bullets</label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => addBullet(index)}
                icon={<Plus className="w-3.5 h-3.5" />}
              >
                Add Bullet
              </Button>
            </div>

            {proj.bulletPoints.map((bullet, bIndex) => (
              <div key={bIndex} className="flex items-center gap-2">
                <TextArea
                  rows={2}
                  value={bullet}
                  onChange={(e) => updateBullet(index, bIndex, e.target.value)}
                  placeholder="e.g. Built automated LaTeX build suite in Docker reducing compilation time by 50%."
                />
                <button
                  type="button"
                  onClick={() => removeBullet(index, bIndex)}
                  className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-200/50"
                  title="Remove bullet"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={addEntry}
        icon={<Plus className="w-4 h-4" />}
        className="w-full"
      >
        Add Project Entry
      </Button>
    </div>
  );
};
