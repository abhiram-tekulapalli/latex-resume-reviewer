/**
 * @file src/components/Footer.tsx
 * @description Clean, professional site footer with copyright, license info, and standard links.
 */

import React from 'react';

interface Props {
  onNavigate?: (tab: 'home' | 'builder' | 'docs') => void;
}

export const Footer: React.FC<Props> = ({ onNavigate }) => {
  return (
    <footer className="bg-stone-900 text-stone-400 text-xs py-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <span className="font-medium text-stone-200">LaTeX Resume Builder</span>
          <span className="text-stone-500 mx-2">•</span>
          <span className="text-stone-400">Tectonic Compilation Engine</span>
        </div>

        <div className="flex items-center gap-5 text-stone-400">
          <a
            href="https://github.com/latex-resume-builder/latex-resume-builder"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-200 transition-colors"
          >
            GitHub
          </a>
          <button
            onClick={() => onNavigate?.('docs')}
            className="hover:text-stone-200 transition-colors text-xs font-normal bg-transparent border-0 p-0 cursor-pointer text-stone-400"
          >
            Documentation
          </button>
          <span className="text-stone-600">MIT License</span>
        </div>
      </div>
    </footer>
  );
};
