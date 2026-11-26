import React from 'react';
import { ArrowUp, Code2, ShieldCheck, FileText } from 'lucide-react';

export default function Footer({ onOpenCV }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-600 dark:text-slate-400 py-12 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800/80">
          
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-600 dark:bg-sky-500/15 dark:border dark:border-sky-400/30 flex items-center justify-center text-white dark:text-sky-400">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-900 dark:text-slate-100 text-base">
                Siwat Kaewnongsang <span className="text-sky-600 dark:text-sky-400 font-mono text-sm">Portfolio</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm">
              Computer Science &amp; Software Innovation Student at Sripatum University (GPA 3.56). Open to Full Stack Developer Internships.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCV}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold calm-card hover:border-sky-400 dark:hover:border-sky-500/40 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>เปิดดู CV / Resume</span>
            </button>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-200 dark:border-sky-500/25 transition-colors cursor-pointer"
              title="กลับขึ้นด้านบน"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            © 2026 Siwat Kaewnongsang. Built with React &amp; Tailwind CSS.
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Clean &amp; Accessible UI</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
