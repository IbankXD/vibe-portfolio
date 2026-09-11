import React from 'react';
import { Sparkles, ArrowRight, Download, Mail, ShieldCheck, Cpu, Terminal, Award } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

export default function Hero({ onOpenCV, onOpenReport }) {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 -z-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-[11px] sm:text-xs md:text-sm font-medium shadow-inner shadow-cyan-500/20 max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="truncate">พร้อมรับการฝึกงาน Full Stack / Software Engineer</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                สวัสดีครับ, ผม <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent block sm:inline">
                  ศิวัฒน์ แก้วหนองสังข์
                </span>
              </h1>
              <p className="text-base sm:text-xl md:text-2xl font-semibold text-slate-300 font-mono">
                Full Stack Developer & AI Vibe Coder
              </p>
            </div>

            {/* Bio Description */}
            <p className="text-xs sm:text-base text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              นักศึกษาชั้นปีที่ 4 สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ มหาวิทยาลัยศรีปทุม (<span className="text-cyan-300 font-semibold">GPA 3.56</span>) 
              มุ่งเน้นการสร้างสรรค์ Web Application ที่มีประสิทธิภาพสูงด้วย React, Node.js และผสานพลัง AI ยุคใหม่ (Vibe Coding) 
              เพื่อส่งมอบคุณค่างานที่รวดเร็ว ประณีต และใช้งานได้จริง
            </p>

            {/* Quick Metrics Badges */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2 max-w-lg mx-auto lg:mx-0">
              <div className="p-2 sm:p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                <div className="text-lg sm:text-2xl font-black text-cyan-400 font-mono">3.56</div>
                <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5">GPA ม.ศรีปทุม</div>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                <div className="text-lg sm:text-2xl font-black text-purple-400 font-mono">HCCDA</div>
                <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Huawei AI</div>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                <div className="text-lg sm:text-2xl font-black text-emerald-400 font-mono">Year 4</div>
                <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5">CS Innovation</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-4">
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>สำรวจผลงานโปรเจกต์</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenCV}
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-slate-200 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>ดู & ดาวน์โหลด CV</span>
              </button>

              <button
                onClick={onOpenReport}
                className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/40 text-purple-300 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Vibe Coding Report</span>
              </button>
            </div>

            {/* Social & Direct Contact Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-3 text-slate-400 text-sm">
              <span className="text-xs uppercase tracking-wider text-slate-500 font-mono">Connect:</span>
              <a
                href="https://github.com/IbankXD"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <Github className="w-4 h-4" />
                <span className="text-xs font-mono">IbankXD</span>
              </a>
              <a
                href="https://linkedin.com/in/ศิวัฒน์-แก้วหนองสังข์-a798a943"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800 hover:text-cyan-300 border border-slate-800 hover:border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                <span className="text-xs">LinkedIn</span>
              </a>
              <a
                href="mailto:siwat.kaewnongsang@gmail.com"
                className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800 hover:text-cyan-300 border border-slate-800 hover:border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono">Email</span>
              </a>
            </div>

          </div>

          {/* Right Column: Hero Profile Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
              
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyan-500 via-sky-400 to-purple-600 p-1 animate-pulse-slow shadow-2xl shadow-cyan-500/20" />
              
              {/* Image Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-800/80">
                <img
                  src="./profile.jpg"
                  alt="ศิวัฒน์ แก้วหนองสังข์ (Siwat Kaewnongsang)"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback to local original path if needed
                    e.target.onerror = null;
                    e.target.src = './รูปตัวเอง.jpg';
                  }}
                />
                
                {/* Bottom gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-4 left-4 right-4 text-center sm:text-left bg-slate-950/80 backdrop-blur-md p-3 rounded-xl border border-slate-700/50">
                  <div className="text-xs font-bold text-cyan-300 font-mono flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>siwat@portfolio:~$</span>
                  </div>
                  <div className="text-sm font-semibold text-white truncate">
                    ศิวัฒน์ แก้วหนองสังข์ (Bank)
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: React & Vite */}
              <div className="absolute -top-3 -left-3 sm:-top-5 sm:-left-5 bg-[#0e1422]/90 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl border border-cyan-500/40 shadow-xl flex items-center gap-2 animate-float">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono">Tech Stack</div>
                  <div className="text-xs font-bold text-cyan-300">React + Node.js</div>
                </div>
              </div>

              {/* Floating Badge 2: AI Certified */}
              <div className="absolute -bottom-3 -right-3 sm:-bottom-5 sm:-right-5 bg-[#0e1422]/90 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl border border-purple-500/40 shadow-xl flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono">Certification</div>
                  <div className="text-xs font-bold text-purple-300">Huawei HCCDA-AI</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
