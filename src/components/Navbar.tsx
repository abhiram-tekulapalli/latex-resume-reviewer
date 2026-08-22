/**
 * @file src/components/Navbar.tsx
 * @description Header navigation bar with links to Home, Resume Builder, and Architecture Documentation.
 */

import React from 'react';

interface Props {
  activeTab: 'home' | 'builder' | 'docs';
  setActiveTab: (tab: 'home' | 'builder' | 'docs') => void;
}

export const Navbar: React.FC<Props> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-50 bg-stone-50/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Title */}
        <div
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-stone-900 text-stone-50 flex items-center justify-center font-mono font-bold text-xs tracking-tighter">
            TeX
          </div>
          <div>
            <span className="font-bold text-stone-900 text-sm tracking-tight flex items-center gap-2">
              LaTeX Resume Builder
              <span className="text-[10px] font-mono text-stone-600 bg-stone-200/70 px-1.5 py-0.5 rounded">
                v2.0
              </span>
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 sm:gap-1.5">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'home'
                ? 'bg-stone-200 text-stone-900'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('builder')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'builder'
                ? 'bg-stone-900 text-stone-50 shadow-xs'
                : 'text-stone-700 bg-stone-100 hover:bg-stone-200'
            }`}
          >
            Resume Builder
          </button>
          <button
            onClick={() => setActiveTab('docs')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'docs'
                ? 'bg-stone-200 text-stone-900'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            Documentation
          </button>
        </nav>
      </div>
    </header>
  );
};
