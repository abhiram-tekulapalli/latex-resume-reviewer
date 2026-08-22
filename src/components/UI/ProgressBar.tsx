/**
 * @file src/components/UI/ProgressBar.tsx
 * @description Linear progress bar for ATS match score visualizations.
 */

import React from 'react';

interface ProgressBarProps {
  value: number; // 0 to 100
  label?: string;
  showValue?: boolean;
  color?: 'blue' | 'green' | 'amber' | 'red';
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  showValue = true,
  color,
  className = '',
}) => {
  const percentage = Math.max(0, Math.min(100, value));

  const autoColor = color || (percentage >= 80 ? 'green' : percentage >= 60 ? 'blue' : percentage >= 40 ? 'amber' : 'red');

  const colorStyles = {
    green: 'bg-emerald-500',
    blue: 'bg-blue-600',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
  };

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between items-center text-xs font-semibold text-slate-700 mb-1.5">
          {label && <span>{label}</span>}
          {showValue && <span>{percentage}%</span>}
        </div>
      )}
      <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ease-out ${colorStyles[autoColor]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
