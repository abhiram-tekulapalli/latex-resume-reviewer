/**
 * @file src/components/FormSections/CertificationsForm.tsx
 * @description Dynamic repeating list form for candidate certifications and professional licenses.
 */

import React from 'react';
import { CertificationEntry } from '../../types.js';
import { Input } from '../UI/Input.js';
import { Button } from '../UI/Button.js';
import { Plus, Trash2 } from 'lucide-react';

interface Props {
  entries: CertificationEntry[];
  onChange: (updated: CertificationEntry[]) => void;
}

export const CertificationsForm: React.FC<Props> = ({ entries, onChange }) => {
  const addEntry = () => {
    const newEntry: CertificationEntry = {
      id: `cert-${Date.now()}`,
      name: '',
      issuer: '',
      date: '',
      url: '',
    };
    onChange([...entries, newEntry]);
  };

  const updateEntry = (index: number, field: keyof CertificationEntry, value: string) => {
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
      {entries.map((cert, index) => (
        <div key={cert.id || index} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-3 relative">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <span className="text-xs font-bold text-slate-600 uppercase">Certification #{index + 1}</span>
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
              label="Certification Name"
              value={cert.name || ''}
              onChange={(e) => updateEntry(index, 'name', e.target.value)}
              placeholder="e.g. AWS Certified Solutions Architect"
            />
            <Input
              label="Issuing Organization"
              value={cert.issuer || ''}
              onChange={(e) => updateEntry(index, 'issuer', e.target.value)}
              placeholder="e.g. Amazon Web Services"
            />
            <Input
              label="Issue Date"
              value={cert.date || ''}
              onChange={(e) => updateEntry(index, 'date', e.target.value)}
              placeholder="e.g. Dec 2023"
            />
            <Input
              label="Credential URL / Verification Link"
              value={cert.url || ''}
              onChange={(e) => updateEntry(index, 'url', e.target.value)}
              placeholder="e.g. https://aws.amazon.com/verification"
            />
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
        Add Certification Entry
      </Button>
    </div>
  );
};
