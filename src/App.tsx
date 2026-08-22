/**
 * @file src/App.tsx
 * @description Root application component with tab-based routing (Home, Resume Builder, Architecture Docs).
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar.js';
import { Footer } from './components/Footer.js';
import { HomePage } from './pages/HomePage.js';
import { BuilderPage } from './pages/BuilderPage.js';
import { DocsPage } from './pages/DocsPage.js';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'builder' | 'docs'>('builder');

  return (
    <div className="min-h-screen bg-stone-50/80 flex flex-col font-sans text-stone-900 antialiased selection:bg-stone-200 selection:text-stone-900">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'home' && <HomePage onStartBuilding={() => setActiveTab('builder')} />}
        {activeTab === 'builder' && <BuilderPage />}
        {activeTab === 'docs' && <DocsPage />}
      </main>

      <Footer onNavigate={setActiveTab} />
    </div>
  );
}
