import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Sparkles, 
  Car, 
  Cpu, 
  Calculator, 
  ArrowUpRight, 
  CheckCircle,
  Layers,
  Flame
} from 'lucide-react';
import { Github } from './SocialIcons';
import FeaturedProjectModal from './FeaturedProjectModal';
import ParkingSimulation from './ParkingSimulation';

export default function Projects() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showInlineSimulator, setShowInlineSimulator] = useState(false);

  const secondaryProjects = [
    {
      title: 'Cloud AI Diagnostic & Model Inference Platform',
      subtitle: 'Huawei Cloud HCCDA-AI Architecture',
      category: 'AI & Cloud Computing',
      icon: Cpu,
      description: 'แพลตฟอร์มบริหารจัดการและประมวลผลโมเดล AI บนคลาวด์ ต่อยอดจากการสอบผ่านใบรับรองระดับสากล Huawei Cloud HCCDA-AI รองรับ Computer Vision และ Data Inference Dashboard',
      tags: ['Huawei Cloud', 'Python', 'AI Model Serving', 'RESTful API', 'React'],
      highlights: [
        'สถาปัตยกรรมคลาวด์เชื่อมต่อ Model Inference Endpoints',
        'ระบบแสดงผลการจำแนกภาพและการวิเคราะห์ข้อมูลแบบ Real-time',
        'สอดคล้องกับมาตรฐานความปลอดภัยและการประมวลผลบน Cloud Environment'
      ],
      github: 'https://github.com/IbankXD',
      badge: 'Certified Architecture',
      badgeColor: 'bg-purple-500/10 border-purple-500/30 text-purple-300'
    },
    {
      title: 'Full-Stack High-Throughput Computation Service',
      subtitle: 'CSI-401 Real-Time Calculation Engine',
      category: 'Full-Stack / Microservices',
      icon: Calculator,
      description: 'ระบบคำนวณสมการซับซ้อน (Polynomial, Exponentiation, Mathematical Modeling) ที่แยก Client-Server ชัดเจน รองรับการคำนวณแบบ Asynchronous และจัดการ State ข้อมูลแบบ Real-time',
      tags: ['React 18', 'Node.js', 'Express', 'Axios', 'REST API'],
      highlights: [
        'ออกแบบ RESTful API สำหรับคำนวณสมการคณิตศาสตร์ขั้นสูง',
        'จัดการ Error Boundary และ State Synchronization ฝั่ง Frontend',
        'Latency ต่ำ ตอบสนองทันที (Sub-50ms Response Time)'
      ],
      github: 'https://github.com/IbankXD/csi401',
      badge: 'GitHub Verified',
      badgeColor: 'bg-blue-500/10 border-blue-500/30 text-blue-300'
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>ผลงานและโปรเจกต์ (Projects & Case Studies)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            โปรเจกต์ที่ลงมือพัฒนาจริง พร้อมเจาะลึกกระบวนการคิด
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            แสดงทักษะการแก้ปัญหาเชิงวิศวกรรมซอฟต์แวร์ การจัดการสถาปัตยกรรม และการวัดผลลัพธ์ที่เป็นรูปธรรม
          </p>
        </div>

        {/* 1. Featured Project Showcase Card (Giant Highlight Card) */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#101726] to-[#0b0f19] border-2 border-cyan-500/40 p-6 sm:p-8 lg:p-10 shadow-2xl shadow-cyan-950/40 mb-16 overflow-hidden">
          
          {/* Subtle Top-right Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Featured Tag Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs tracking-wider uppercase shadow-md shadow-cyan-500/30">
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>FEATURED PROJECT (เจาะลึก 6 มิติ)</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Active Repository & Live Case Study</span>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Project Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Smart Parking & Reservation Web Application
                </h3>
                <p className="text-sm font-mono text-cyan-400 mt-1">
                  ระบบบริหารจัดการและจองช่องจอดรถอัจฉริยะ (Car-Parking)
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                เว็บแอปพลิเคชัน Full Stack สำหรับบริหารลานจอดรถในมหาวิทยาลัยและอาคารสถานที่ 
                ช่วยให้ผู้ใช้สามารถตรวจสอบสถานะช่องจอดแบบ Real-Time ผังลานจอด (Visual Grid Map), 
                ทำการจองช่องจอดล่วงหน้า และใช้บัตรจอดรถดิจิทัล QR Code สำหรับสแกนเข้า-ออกได้อย่างรวดเร็ว
              </p>

              {/* 6 Dimension Quick Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-rose-400 font-bold mb-1">Problem:</div>
                  <div className="text-slate-300">รถติดวนหาที่จอดเฉลี่ย 20 นาที ไร้ข้อมูลช่องว่าง</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-emerald-400 font-bold mb-1">Solution:</div>
                  <div className="text-slate-300">ผังแผนที่ช่องจอดสด + จองล่วงหน้า + QR Pass</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-cyan-400 font-bold mb-1">Role:</div>
                  <div className="text-slate-300">Full-Stack Lead Dev (15+ React Screens & State)</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-purple-400 font-bold mb-1">Outcome:</div>
                  <div className="text-slate-300">ลดเวลาหาที่จอดลง 65% ไร้การใช้บัตรกระดาษ</div>
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['React', 'Vite', 'Node.js', 'Express', 'Tailwind CSS', 'QR Code Generator', 'LocalStorage'].map((tech, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-md text-xs bg-cyan-950/60 border border-cyan-500/30 text-cyan-200 font-mono">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-3">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-md shadow-cyan-500/30 cursor-pointer"
                >
                  <span>เจาะลึก 6 มิติ (Problem, Tech, Outcome)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setShowInlineSimulator(!showInlineSimulator)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
                >
                  <Car className="w-4 h-4 text-cyan-400" />
                  <span>{showInlineSimulator ? 'ซ่อนการจำลอง' : 'ทดลองใช้ Live Demo ในหน้านี้'}</span>
                </button>

                <a
                  href="https://github.com/IbankXD/car-parking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>ดูโค้ดบน GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Right Column: Visual Preview & Live Slot Matrix Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-950/90 rounded-2xl border border-slate-800 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
                    <span>CAR-PARKING DASHBOARD PREVIEW</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">v1.2.0</span>
                </div>

                <div className="aspect-video bg-gradient-to-br from-slate-900 via-[#0a0f1d] to-cyan-950/40 rounded-xl border border-slate-800 p-4 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">Zone A - Floor 1</span>
                    <span className="text-emerald-400 font-mono font-semibold">Available: 6 / 8</span>
                  </div>

                  {/* Visual mini-map dots */}
                  <div className="grid grid-cols-4 gap-2 my-auto">
                    {['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4'].map((spot, idx) => (
                      <div
                        key={idx}
                        className={`p-2 rounded-lg text-center font-mono text-[11px] font-bold border ${
                          idx === 1 || idx === 6
                            ? 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                            : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                        }`}
                      >
                        {spot}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
                    <span>Active Vehicle Pass</span>
                    <span className="text-cyan-300 font-mono">1กข-8899</span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-xs text-slate-400">
                    คลิกปุ่มด้านซ้ายเพื่อเปิด Interactive Simulator หรือเจาะลึกเอกสารวิศวกรรม
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Inline Simulator Toggle Display */}
          {showInlineSimulator && (
            <div className="mt-8 pt-8 border-t border-slate-800/80 animate-fadeIn">
              <ParkingSimulation />
            </div>
          )}

        </div>

        {/* Secondary Projects Grid (2 More Projects) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryProjects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-6 sm:p-7 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block">
                          {project.category}
                        </span>
                        <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h4>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${project.badgeColor}`}>
                      {project.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Bullet points */}
                  <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                    <div className="text-xs font-semibold text-slate-400 font-mono">Key Architectural Points:</div>
                    {project.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="text-xs text-slate-300 flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((t, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 rounded text-[11px] bg-slate-800/60 border border-slate-700 text-slate-300 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-800 flex items-center justify-between">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>View on GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Featured Project In-Depth Modal */}
      <FeaturedProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
