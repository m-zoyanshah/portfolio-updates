/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { ToolsSection } from './components/ToolsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ExportModal } from './components/ExportModal';

export default function App() {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-200 antialiased selection:bg-cyan-500/30 selection:text-cyan-200 font-sans relative">
      
      {/* Top Fixed Blurred Navbar */}
      <Navbar onOpenExportModal={() => setIsExportModalOpen(true)} />

      {/* Main Content Flow */}
      <main id="main-content-flow" className="relative z-10">
        {/* 1. Hero Section with Interactive Code Terminal */}
        <Hero />

        {/* 2. Stats Bar Metrics */}
        <StatsBar />

        {/* 3. Categorized Tools & Stack Grid */}
        <ToolsSection />

        {/* 4. Featured Case Studies & Projects */}
        <ProjectsSection />

        {/* 5. Recognition & Certifications */}
        <CertificationsSection />

        {/* 6. Contact & Interactive Message Form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenExportModal={() => setIsExportModalOpen(true)} />

      {/* Single-File HTML Exporter Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
}
