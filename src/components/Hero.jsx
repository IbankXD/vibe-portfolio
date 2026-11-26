import React from 'react';
import { ArrowRight, Download, Mail, Cpu, Terminal, Award } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

export default function Hero({ onOpenCV }) {
  return (
    <section id="hero" className="relative min-h-[88vh] flex items-center justify-center pt-28 pb-20 overflow-hidden">
      {/* Ultra-subtle, eye-friendly ambient wash (zero glare) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[420px] bg-sky-500/[0.06] dark:bg-sky-400/[0.05] rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-medium max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="truncate">พร้อมรับโอกาสฝึกงาน Full Stack / Software Engineer</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2.5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.2]">
                สวัสดีครับ, ผม{' '}
                <span className="text-sky-600 dark:text-sky-400 block sm:inline">
                  ศิวัฒน์ แก้วหนองสังข์
                </span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl font-medium text-slate-600 dark:text-slate-300 font-mono">
                Full Stack Developer · AI &amp; Web3 Builder
              </p>
            </div>

            {/* Bio Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              นักศึกษาชั้นปีที่ 4 สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ มหาวิทยาลัยศรีปทุม (<span className="text-slate-900 dark:text-slate-200 font-semibold">GPA 3.56</span>) 
              มุ่งเน้นการพัฒนา Web Application ด้วย React, Node.js รวมถึงระบบ AI (Explainable AI) และ Blockchain Smart Contracts ที่ใช้งานได้จริงและดูแลรักษาง่าย
            </p>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-3 gap-3 pt-1 max-w-md mx-auto lg:mx-0">
              <div className="calm-card p-3 sm:p-3.5 rounded-2xl text-center">
                <div className="text-lg sm:text-2xl font-bold text-sky-600 dark:text-sky-400 font-mono">3.56</div>
                <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">GPA ม.ศรีปทุม</div>
              </div>
              <div className="calm-card p-3 sm:p-3.5 rounded-2xl text-center">
                <div className="text-lg sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-mono">HCCDA</div>
                <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">Huawei AI Cert</div>
              </div>
              <div className="calm-card p-3 sm:p-3.5 rounded-2xl text-center">
                <div className="text-lg sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">10+</div>
                <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">GitHub Projects</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
              >
                <span>สำรวจผลงานโปรเจกต์</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenCV}
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm calm-card hover:border-sky-400 dark:hover:border-sky-500/50 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Download className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>ดู &amp; ดาวน์โหลด CV</span>
              </button>
            </div>

            {/* Social & Direct Contact Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-slate-500 dark:text-slate-400 text-sm">
              <span className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">Connect:</span>
              <a
                href="https://github.com/IbankXD"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl calm-card hover:border-sky-400 dark:hover:border-sky-500/40 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1.5"
              >
                <Github className="w-4 h-4" />
                <span className="text-xs font-mono">IbankXD</span>
              </a>
              <a
                href="https://linkedin.com/in/ศิวัฒน์-แก้วหนองสังข์-a798a943"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl calm-card hover:border-sky-400 dark:hover:border-sky-500/40 hover:text-sky-600 dark:hover:text-sky-300 transition-colors flex items-center gap-1.5"
              >
                <Linkedin className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span className="text-xs">LinkedIn</span>
              </a>
              <a
                href="mailto:siwat.kaewnongsang@gmail.com"
                className="px-3 py-2 rounded-xl calm-card hover:border-sky-400 dark:hover:border-sky-500/40 hover:text-sky-600 dark:hover:text-sky-300 transition-colors flex items-center gap-1.5"
              >
                <Mail className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span className="text-xs font-mono">Email</span>
              </a>
            </div>

          </div>

          {/* Right Column: Clean Profile Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px]">
              
              {/* Calm Elevated Photo Frame */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700/80 shadow-xl shadow-slate-900/10 dark:shadow-slate-950/50">
                <img
                  src="./profile.jpg"
                  alt="ศิวัฒน์ แก้วหนองสังข์ (Siwat Kaewnongsang)"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = './รูปตัวเอง.jpg';
                  }}
                />
                
                {/* Subtle bottom scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent pointer-events-none" />
                
                <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-slate-900/85 backdrop-blur-md p-3 rounded-2xl border border-slate-700/60">
                  <div className="text-[11px] font-medium text-sky-300 font-mono flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>siwat@portfolio:~$</span>
                  </div>
                  <div className="text-sm font-semibold text-white truncate">
                    ศิวัฒน์ แก้วหนองสังข์ (Bank)
                  </div>
                </div>
              </div>

              {/* Clean Floating Badge 1 */}
              <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-5 calm-card p-2.5 sm:p-3 rounded-2xl shadow-lg flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-500/15 flex items-center justify-center text-sky-600 dark:text-sky-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Core Stack</div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">React · Node · Web3</div>
                </div>
              </div>

              {/* Clean Floating Badge 2 */}
              <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-5 calm-card p-2.5 sm:p-3 rounded-2xl shadow-lg flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Certification</div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">Huawei HCCDA-AI</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
