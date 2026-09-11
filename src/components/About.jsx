import React from 'react';
import { User, Target, Zap, Shield, BookOpen, Heart, Code, Layers } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: Zap,
      title: 'AI & Vibe Coding Velocity',
      description: 'ผสมผสานหลักคิด Software Engineering เข้ากับ AI Workflow ยุคใหม่ เร่งสปีดการพัฒนา ทดสอบ และแก้ปัญหาอย่างตรงจุด',
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/30'
    },
    {
      icon: Layers,
      title: 'Full Stack Integration',
      description: 'เข้าใจทั้งฝั่ง Client (React, Vite, Tailwind) และฝั่ง Server (Node.js, Express, REST APIs, SQL, MongoDB)',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/30'
    },
    {
      icon: Shield,
      title: 'Code Quality & Security',
      description: 'ให้ความสำคัญกับโครงสร้างโค้ดที่สะอาด อ่านง่าย ปลอดภัย ไม่ทิ้ง Secrets หรือข้อผิดพลาดค้างใน Console',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30'
    },
    {
      icon: BookOpen,
      title: 'Continuous Growth',
      description: 'ไม่หยุดเรียนรู้เทคโนโลยีใหม่ เช่น Cloud AI, Docker และการพัฒนาเว็บแอปพลิเคชันยุคใหม่ พร้อมลุยงานจริง',
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/30'
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest">
            <User className="w-3.5 h-3.5" />
            <span>เกี่ยวกับฉัน (About Me)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            จากรากฐานวิทยาการคอมพิวเตอร์ สู่การเป็น <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Full Stack Developer & AI Innovator
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            ผมเชื่อมั่นในพลังของการเขียนโค้ดเพื่อแก้ปัญหาจริง และเชื่อว่าการนำ AI เข้ามาเสริมกระบวนการพัฒนา (Vibe Coding) 
            ช่วยให้นักพัฒนาสามารถโฟกัสที่สถาปัตยกรรมระดับสูงและส่งมอบประสบการณ์ที่ยอดเยี่ยมแก่ผู้ใช้งานได้อย่างทรงพลัง
          </p>
        </div>

        {/* Narrative & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Main Story Box */}
          <div className="lg:col-span-7 bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-5 flex flex-col justify-between">
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                สวัสดีครับ ผมชื่อ <strong className="text-white font-semibold">ศิวัฒน์ แก้วหนองสังข์ (แบงค์)</strong> ปัจจุบันกำลังศึกษาชั้นปีที่ 4 คณะเทคโนโลยีสารสนเทศ 
                สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ <strong className="text-cyan-300">มหาวิทยาลัยศรีปทุม</strong> มีผลการเรียนสะสม <strong className="text-cyan-300 font-mono">GPA 3.56</strong>
              </p>
              <p>
                ตลอดระยะเวลาการศึกษา ผมได้ฝึกฝนทั้งภาคทฤษฎีและปฏิบัติอย่างเข้มข้น ตั้งแต่การออกแบบ Data Structures & Algorithms, การพัฒนาเว็บแอปพลิเคชันด้วย 
                <span className="text-white"> React, Vite, Node.js</span>, การบริหารจัดการฐานข้อมูลทั้ง <span className="text-white">SQL</span> และ <span className="text-white">MongoDB</span>, 
                ตลอดจนการใช้เครื่องมือมาตรฐานอุตสาหกรรมอย่าง <span className="text-white">Docker, Git & GitHub</span>
              </p>
              <p>
                นอกจากนี้ ผมยังได้รับใบรับรองระดับสากล <strong className="text-purple-300">Huawei Cloud Developer Certification (HCCDA-AI)</strong> สะท้อนถึงความสนใจและศักยภาพด้าน Artificial Intelligence และ Cloud Computing 
                และพร้อมที่จะนำทักษะเหล่านี้ไปสร้างคุณค่าให้แก่องค์กรในฐานะ <strong className="text-emerald-300">Full Stack Developer Intern</strong>
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-4 items-center justify-between text-xs sm:text-sm text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span>Language: ภาษาไทย (Native), ภาษาอังกฤษ (Basic)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                <span>Location: กรุงเทพมหานคร / นนทบุรี</span>
              </div>
            </div>
          </div>

          {/* Quick Fact / Philosophy Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-cyan-950/30 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                ปรัชญาการทำงาน (Vibe Coding with Engineering Mindset)
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                "Vibe Coding ไม่ใช่แค่การปล่อยให้ AI คิดแทนทั้งหมด แต่คือการเป็นสถาปนิกที่คุมทิศทาง โดยใช้ AI ย่นระยะเวลาเขียนโค้ดซ้ำซ้อน 
                แล้วนำเวลาและสมาธิไปลงลึกกับ User Experience, System Reliability, Edge Cases และ Business Value"
              </p>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>สิ่งที่หลงใหลและขับเคลื่อนผม</span>
              </div>
              <p className="text-xs text-slate-400">
                การได้เห็นไอเดียในหัวเปลี่ยนเป็นผลิตภัณฑ์ที่ใช้งานได้จริงบนเบราว์เซอร์ และช่วยแก้ปัญหาให้ผู้คนได้อย่างเป็นรูปธรรม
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
                className="glass-panel p-5 rounded-xl border border-slate-800/80 hover:border-cyan-500/40 transition-all group"
              >
                <div className={`w-10 h-10 rounded-lg ${pillar.bg} ${pillar.border} border flex items-center justify-center ${pillar.color} mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5">{pillar.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
