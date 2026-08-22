/**
 * @file src/components/FormSections/PersonalInfoForm.tsx
 * @description Form inputs for personal contact details and professional summary.
 */

import React from 'react';
import { PersonalInfo } from '../../types.js';
import { Input, TextArea } from '../UI/Input.js';

interface Props {
  data: PersonalInfo;
  onChange: (updated: PersonalInfo) => void;
}

export const PersonalInfoForm: React.FC<Props> = ({ data, onChange }) => {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          value={data.fullName || ''}
          onChange={(e) => handleChange('fullName', e.target.value)}
          placeholder="e.g. Alex Rivera"
        />
        <Input
          label="Email Address"
          type="email"
          value={data.email || ''}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="e.g. alex@example.com"
        />
        <Input
          label="Phone Number"
          value={data.phone || ''}
          onChange={(e) => handleChange('phone', e.target.value)}
          placeholder="e.g. +1 (555) 000-0000"
        />
        <Input
          label="Location"
          value={data.location || ''}
          onChange={(e) => handleChange('location', e.target.value)}
          placeholder="e.g. San Francisco, CA"
        />
        <Input
          label="LinkedIn Profile URL"
          value={data.linkedIn || ''}
          onChange={(e) => handleChange('linkedIn', e.target.value)}
          placeholder="e.g. https://linkedin.com/in/alex"
        />
        <Input
          label="GitHub Profile URL"
          value={data.gitHub || ''}
          onChange={(e) => handleChange('gitHub', e.target.value)}
          placeholder="e.g. https://github.com/alex"
        />
        <Input
          label="Portfolio / Website URL"
          value={data.portfolio || ''}
          onChange={(e) => handleChange('portfolio', e.target.value)}
          placeholder="e.g. https://alexrivera.dev"
          className="md:col-span-2"
        />
      </div>

      <TextArea
        label="Professional Summary"
        rows={3}
        value={data.summary || ''}
        onChange={(e) => handleChange('summary', e.target.value)}
        placeholder="Brief 2-3 sentence overview of your background, core strengths, and engineering focus."
      />
    </div>
  );
};
