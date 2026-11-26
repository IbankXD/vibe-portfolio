import React from 'react';
import { User, Target, Zap, Shield, BookOpen, Heart, Layers } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: Zap,
      title: 'Modern AI-Assisted Velocity',
      description: 'ผสมผสานหลักคิด Software Engineering เข้ากับเครื่องมือ AI ยุคใหม่ เพื่อพัฒนา ทดสอบ และส่งมอบงานได้รวดเร็วและแม่นยำ',
      color: 'text-sky-600 dark:text-sky-400',
      bg: 'bg-sky-50 dark:bg-sky-500/10',
    },
    {
      icon: Layers,
      title: 'Full Stack & Web3 Builder',
      description: 'เข้าใจทั้ง Frontend (React, Vite, Tailwind), Backend (Node.js, REST API, SQL/MongoDB) ไปจนถึง Smart Contracts (Solidity)',
      color: 'text-indigo-600 dark:text-indigo-400',
      bg: 'bg-indigo-50 dark:bg-indigo-500/10',
    },
    {
      icon: Shield,
      title: 'Code Quality & Reliability',
      description: 'ให้ความสำคัญกับโครงสร้างโค้ดที่อ่านง่าย ปลอดภัย มี Automated Testing (CI/CD) และปราศจากข้อผิดพลาดค้างในระบบ',
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    },
    {
      icon: BookOpen,
      title: 'Continuous Growth',
      description: 'เรียนรู้เทคโนโลยีใหม่อยู่เสมอ ทั้ง Explainable AI, Cloud Computing และ Blockchain เพื่อนำไปประยุกต์แก้ปัญหาจริง',
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-500/10',
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 border border-sky-200/80 dark:border-sky-500/20 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>เกี่ยวกับฉัน (About Me)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
            จากรากฐานวิทยาการคอมพิวเตอร์ สู่การสร้างสรรค์{' '}
            <span className="text-sky-600 dark:text-sky-400">Software ที่ใช้งานได้จริง</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            เชื่อมั่นในการเขียนโค้ดเพื่อแก้ปัญหาในชีวิตประจำวัน โดยโฟกัสที่ประสบการณ์ผู้ใช้ ความเสถียร และคุณค่าที่จับต้องได้
          </p>
        </div>

        {/* Narrative & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          
          {/* Main Story Box */}
          <div className="lg:col-span-7 calm-card rounded-2xl p-6 sm:p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                สวัสดีครับ ผมชื่อ <strong className="text-slate-900 dark:text-white font-semibold">ศิวัฒน์ แก้วหนองสังข์ (แบงค์)</strong> กำลังศึกษาชั้นปีที่ 4 คณะเทคโนโลยีสารสนเทศ 
                สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ <strong className="text-sky-700 dark:text-sky-300">มหาวิทยาลัยศรีปทุม</strong> มีผลการเรียนสะสม <strong className="text-sky-700 dark:text-sky-300 font-mono">GPA 3.56</strong>
              </p>
              <p>
                ตลอดระยะเวลาการเรียน ผมได้ลงมือสร้างโปรเจกต์จริงหลากหลายโดเมน ตั้งแต่เว็บแอปพลิเคชัน Full Stack ด้วย{' '}
                <span className="text-slate-900 dark:text-slate-100 font-medium">React, Vite, Node.js, SQL และ MongoDB</span>, 
                ระบบวินิจฉัยโรคพืชด้วย <span className="text-slate-900 dark:text-slate-100 font-medium">Explainable AI (Grad-CAM)</span>, 
                ไปจนถึง Decentralized Applications บน <span className="text-slate-900 dark:text-slate-100 font-medium">Ethereum Blockchain &amp; Solidity</span>
              </p>
              <p>
                นอกจากนี้ยังผ่านการรับรอง <strong className="text-indigo-600 dark:text-indigo-300">Huawei Cloud Developer Certification (HCCDA-AI)</strong> และพร้อมนำทักษะทั้งหมดไปร่วมพัฒนาผลิตภัณฑ์กับทีมในตำแหน่ง <strong className="text-emerald-700 dark:text-emerald-300">Full Stack Developer Intern</strong>
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                <span>ภาษาไทย (Native) · English (Basic)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>กรุงเทพมหานคร / นนทบุรี</span>
              </div>
            </div>
          </div>

          {/* Philosophy Card */}
          <div className="lg:col-span-5 calm-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center text-sky-600 dark:text-sky-400">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                แนวทางการทำงาน (Engineering Mindset)
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                "การใช้เครื่องมือยุคใหม่ช่วยลดงานซ้ำซ้อน ทำให้เราสามารถทุ่มเทเวลาและสมาธิไปกับโครงสร้างระบบ (Architecture), 
                ความสะดวกสบายของผู้ใช้งาน (UX), การจัดการ Edge Cases และการส่งมอบงานที่เชื่อถือได้"
              </p>
            </div>

            <div className="mt-6 p-4 rounded-xl calm-surface-subtle space-y-1.5">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>แรงบันดาลใจในการพัฒนาซอฟต์แวร์</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                การได้เปลี่ยนไอเดียบนกระดาษให้กลายเป็นเว็บแอปพลิเคชันที่คนทั่วไปสามารถเปิดใช้งานและแก้ปัญหาได้จริง
              </p>
            </div>
          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="calm-card calm-card-hover p-5 rounded-2xl"
              >
                <div className={`w-10 h-10 rounded-xl ${pillar.bg} flex items-center justify-center ${pillar.color} mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">{pillar.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
