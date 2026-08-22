/**
 * @file src/components/FormSections/ExperienceForm.tsx
 * @description Dynamic repeating list form for work experience and achievement bullet points.
 */

import React from 'react';
import { ExperienceEntry } from '../../types.js';
import { Input, TextArea } from '../UI/Input.js';
import { Button } from '../UI/Button.js';
import { Plus, Trash2, X } from 'lucide-react';

interface Props {
  entries: ExperienceEntry[];
  onChange: (updated: ExperienceEntry[]) => void;
}

export const ExperienceForm: React.FC<Props> = ({ entries, onChange }) => {
  const addEntry = () => {
    const newEntry: ExperienceEntry = {
      id: `exp-${Date.now()}`,
      company: '',
      role: '',
      startDate: '',
      endDate: '',
      location: '',
      description: '',
      bulletPoints: ['Architected and delivered...'],
    };
    onChange([...entries, newEntry]);
  };

  const updateEntry = (index: number, field: keyof ExperienceEntry, value: any) => {
    const updated = [...entries];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeEntry = (index: number) => {
    const updated = entries.filter((_, i) => i !== index);
    onChange(updated);
  };

  const addBullet = (expIndex: number) => {
    const updated = [...entries];
    updated[expIndex].bulletPoints.push('');
    onChange(updated);
  };

  const updateBullet = (expIndex: number, bulletIndex: number, text: string) => {
    const updated = [...entries];
    updated[expIndex].bulletPoints[bulletIndex] = text;
    onChange(updated);
  };

  const removeBullet = (expIndex: number, bulletIndex: number) => {
    const updated = [...entries];
    updated[expIndex].bulletPoints = updated[expIndex].bulletPoints.filter((_, i) => i !== bulletIndex);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {entries.map((exp, index) => (
        <div key={exp.id || index} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <span className="text-xs font-bold text-slate-600 uppercase">Experience #{index + 1}</span>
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
              label="Company / Organization"
              value={exp.company || ''}
              onChange={(e) => updateEntry(index, 'company', e.target.value)}
              placeholder="e.g. Google"
            />
            <Input
              label="Role / Title"
              value={exp.role || ''}
              onChange={(e) => updateEntry(index, 'role', e.target.value)}
              placeholder="e.g. Senior Software Engineer"
            />
            <Input
              label="Start Date"
              value={exp.startDate || ''}
              onChange={(e) => updateEntry(index, 'startDate', e.target.value)}
              placeholder="e.g. Jun 2022"
            />
            <Input
              label="End Date"
              value={exp.endDate || ''}
              onChange={(e) => updateEntry(index, 'endDate', e.target.value)}
              placeholder="e.g. Present"
            />
            <Input
              label="Location (Optional)"
              value={exp.location || ''}
              onChange={(e) => updateEntry(index, 'location', e.target.value)}
              placeholder="e.g. San Francisco, CA"
            />
            <Input
              label="Department / Team (Optional)"
              value={exp.description || ''}
              onChange={(e) => updateEntry(index, 'description', e.target.value)}
              placeholder="e.g. Cloud Infrastructure Team"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-700 uppercase">Achievement Bullets</label>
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

            {exp.bulletPoints.map((bullet, bIndex) => (
              <div key={bIndex} className="flex items-center gap-2">
                <TextArea
                  rows={2}
                  value={bullet}
                  onChange={(e) => updateBullet(index, bIndex, e.target.value)}
                  placeholder="e.g. Engineered microservice handling 10M daily requests, reducing p99 latency by 35%."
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
        Add Experience Entry
      </Button>
    </div>
  );
};
