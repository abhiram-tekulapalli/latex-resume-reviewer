/**
 * @file src/components/FormSections/EducationForm.tsx
 * @description Dynamic repeating list form for candidate education entries.
 */

import React from 'react';
import { EducationEntry } from '../../types.js';
import { Input } from '../UI/Input.js';
import { Button } from '../UI/Button.js';
import { Plus, Trash2 } from 'lucide-react';

interface Props {
  entries: EducationEntry[];
  onChange: (updated: EducationEntry[]) => void;
}

export const EducationForm: React.FC<Props> = ({ entries, onChange }) => {
  const addEntry = () => {
    const newEntry: EducationEntry = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: '',
      relevantCoursework: '',
    };
    onChange([...entries, newEntry]);
  };

  const updateEntry = (index: number, field: keyof EducationEntry, value: string) => {
    const updated = [...entries];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeEntry = (index: number) => {
    const updated = entries.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {entries.map((edu, index) => (
        <div key={edu.id || index} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-3 relative">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <span className="text-xs font-bold text-slate-600 uppercase">Education #{index + 1}</span>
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
              label="Institution / University"
              value={edu.institution || ''}
              onChange={(e) => updateEntry(index, 'institution', e.target.value)}
              placeholder="e.g. UC Berkeley"
            />
            <Input
              label="Degree"
              value={edu.degree || ''}
              onChange={(e) => updateEntry(index, 'degree', e.target.value)}
              placeholder="e.g. B.S. or M.S."
            />
            <Input
              label="Field of Study"
              value={edu.field || ''}
              onChange={(e) => updateEntry(index, 'field', e.target.value)}
              placeholder="e.g. Computer Science"
            />
            <Input
              label="GPA (Optional)"
              value={edu.gpa || ''}
              onChange={(e) => updateEntry(index, 'gpa', e.target.value)}
              placeholder="e.g. 3.8 / 4.0"
            />
            <Input
              label="Start Date"
              value={edu.startDate || ''}
              onChange={(e) => updateEntry(index, 'startDate', e.target.value)}
              placeholder="e.g. Aug 2018"
            />
            <Input
              label="End Date / Expected"
              value={edu.endDate || ''}
              onChange={(e) => updateEntry(index, 'endDate', e.target.value)}
              placeholder="e.g. May 2022"
            />
          </div>

          <Input
            label="Relevant Coursework"
            value={edu.relevantCoursework || ''}
            onChange={(e) => updateEntry(index, 'relevantCoursework', e.target.value)}
            placeholder="e.g. Operating Systems, Data Structures, Algorithms"
          />
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={addEntry}
        icon={<Plus className="w-4 h-4" />}
        className="w-full"
      >
        Add Education Entry
      </Button>
    </div>
  );
};
