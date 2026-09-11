import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceEducation from './components/ExperienceEducation';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CVModal from './components/CVModal';
import VibeCodingReportModal from './components/VibeCodingReportModal';

export default function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080b11] text-slate-100 selection:bg-cyan-500 selection:text-black font-sans relative">
      
      {/* Top Navbar */}
      <Navbar 
        onOpenCV={() => setIsCVOpen(true)}
        onOpenReport={() => setIsReportOpen(true)}
      />

      {/* Main Content Sections (6 Mandatory Sections) */}
      <main className="space-y-4">
        {/* 1. Hero Section */}
        <Hero 
          onOpenCV={() => setIsCVOpen(true)}
          onOpenReport={() => setIsReportOpen(true)}
        />

        {/* 2. About Section */}
        <About />

        {/* 3. Skills Section */}
        <Skills />

        {/* 4. Projects Section (with Featured Deep-Dive) */}
        <Projects />

        {/* 5. Experience & Education Section */}
        <ExperienceEducation />

        {/* 6. Contact & CV Section */}
        <Contact 
          onOpenCV={() => setIsCVOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer 
        onOpenReport={() => setIsReportOpen(true)}
        onOpenCV={() => setIsCVOpen(true)}
      />

      {/* Interactive CV Modal (Print & PDF ready) */}
      <CVModal 
        isOpen={isCVOpen} 
        onClose={() => setIsCVOpen(false)} 
      />

      {/* Vibe Coding Behind-the-Scenes 10 Q&A Modal */}
      <VibeCodingReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
      />

    </div>
  );
}
