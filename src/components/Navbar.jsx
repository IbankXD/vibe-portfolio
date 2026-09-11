import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Sparkles, Terminal, Code2, ExternalLink } from 'lucide-react';

export default function Navbar({ onOpenCV, onOpenReport }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'หน้าแรก', href: '#hero', id: 'hero' },
    { name: 'เกี่ยวกับฉัน', href: '#about', id: 'about' },
    { name: 'ทักษะ (Skills)', href: '#skills', id: 'skills' },
    { name: 'ผลงาน (Projects)', href: '#projects', id: 'projects' },
    { name: 'การศึกษา/ประสบการณ์', href: '#experience', id: 'experience' },
    { name: 'ติดต่อ', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0a0d14]/90 backdrop-blur-md border-b border-cyan-500/20 shadow-lg shadow-cyan-950/20 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-black font-bold text-lg shadow-md shadow-cyan-500/30 group-hover:scale-105 transition-transform">
              <Code2 className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                Siwat<span className="text-cyan-400">.dev</span>
              </span>
              <span className="text-[10px] uppercase font-mono tracking-wider text-cyan-500/80 -mt-1">
                Full Stack & AI
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeSection === link.id
                    ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 shadow-sm shadow-cyan-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Vibe Report Button */}
            <button
              onClick={onOpenReport}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/10 border border-purple-500/40 text-purple-300 hover:bg-purple-500/20 hover:border-purple-400 transition-all shadow-sm shadow-purple-500/10 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              <span>Vibe Report (10 ข้อ)</span>
            </button>

            {/* CV Modal Trigger */}
            <button
              onClick={onOpenCV}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-all shadow-md shadow-cyan-500/25 hover:shadow-cyan-500/40 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>ดู / ดาวน์โหลด CV</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenReport}
              className="md:hidden p-2 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/30 text-xs flex items-center gap-1"
              title="Vibe Coding Report"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#0c101a]/95 backdrop-blur-xl border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={handleNavClick}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                activeSection === link.id
                  ? 'text-cyan-400 bg-cyan-950/50 border-l-4 border-cyan-400'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-2 border-t border-slate-800">
            <button
              onClick={() => { setIsOpen(false); onOpenCV(); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>ดูและพิมพ์ CV (Resume)</span>
            </button>
            <button
              onClick={() => { setIsOpen(false); onOpenReport(); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-purple-950/60 text-purple-300 border border-purple-500/40 hover:bg-purple-900/60 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>อ่านเบื้องหลัง Vibe Coding 10 ข้อ</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
