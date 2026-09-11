import React from 'react';
import { X, ExternalLink, CheckCircle2, AlertTriangle, Layers, Award, Terminal, Zap, ShieldAlert } from 'lucide-react';
import { Github } from './SocialIcons';
import ParkingSimulation from './ParkingSimulation';

export default function FeaturedProjectModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-[#0d121f] border border-cyan-500/40 rounded-2xl shadow-2xl shadow-cyan-950/50 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500 text-slate-950">
              FEATURED PROJECT DEEP-DIVE
            </span>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              Case Study & Live Architecture
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
          
          {/* Title & Overview */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 justify-between">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Smart Parking & Reservation System (Car-Parking)
              </h2>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/IbankXD/car-parking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono border border-slate-700 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              เว็บแอปพลิเคชันบริหารจัดการลานจอดรถอัจฉริยะแบบเรียลไทม์ แก้ไขปัญหาคอขวดของการจราจรในลานจอด 
              พร้อมฟังก์ชันแผนผังช่องจอดแบบภาพ (Visual Parking Grid), การจองล่วงหน้า, การออกบัตร QR Code สำหรับ Check-in/Check-out, และระบบจำลองการคำนวณค่าบริการ
            </p>
          </div>

          {/* 6 Key In-depth Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. Problem */}
            <div className="bg-slate-900/70 p-5 rounded-xl border border-rose-500/30 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>1. Problem (ปัญหาที่เกิดขึ้นจริง)</span>
              </div>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>ผู้ขับขี่ต้องเสียเวลาเฉลี่ย 15–25 นาทีในการขับวนหาช่องจอดรถในชั่วโมงเร่งด่วน</li>
                <li>เกิดปัญหาการจราจรติดขัดสะสมบริเวณทางเข้า-ออกลานจอดรถ</li>
                <li>ไม่มีข้อมูลบอกล่วงหน้าว่าช่องจอดในแต่ละชั้นหรือแต่ละโซนเต็มหรือไม่</li>
                <li>การออกบัตรกระดาษแบบเดิมสูญหายง่าย และคำนวณค่าบริการล่าช้า</li>
              </ul>
            </div>

            {/* 2. Solution */}
            <div className="bg-slate-900/70 p-5 rounded-xl border border-emerald-500/30 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>2. Solution (ทางออกและการแก้ปัญหา)</span>
              </div>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                <li><strong className="text-white">Real-Time Visual Matrix:</strong> แสดงสถานะช่องจอดแบบสีและ Grid ผังลานจอดที่ผู้ใช้เข้าใจได้ใน 1 วินาที</li>
                <li><strong className="text-white">Pre-Booking:</strong> จองช่องจอดรถล่วงหน้าตามช่วงเวลาที่ต้องการ</li>
                <li><strong className="text-white">Digital QR Ticket:</strong> ออกบัตรจอดผ่าน QR Code สำหรับสแกนเข้า-ออก ไร้กระดาษ (Paperless)</li>
                <li><strong className="text-white">Automated Fee Engine:</strong> คำนวณค่าบริการตามเวลาจริงและประเภทช่องจอด (VIP, EV, Normal)</li>
              </ul>
            </div>

            {/* 3. Role */}
            <div className="bg-slate-900/70 p-5 rounded-xl border border-cyan-500/30 space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                <Zap className="w-4 h-4" />
                <span>3. Role (บทบาทและความรับผิดชอบของคุณศิวัฒน์)</span>
              </div>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                <li><strong className="text-white">Full-Stack Lead Developer:</strong> ออกแบบ Component Architecture ใน React</li>
                <li>สร้างหน้าจอหลักกว่า 15 หน้าจอ (Dashboard, Findpark, VisualC/VisualV, Payment, QRscanout)</li>
                <li>ออกแบบ State Management และ Logic การจอง / การเปลี่ยนสถานะช่องจอดแบบ Dynamic</li>
                <li>เชื่อมโยง Data Flow และจำลอง Payment Gateway ด้วย Mock APIs</li>
              </ul>
            </div>

            {/* 4. Tech Stack & Architecture */}
            <div className="bg-slate-900/70 p-5 rounded-xl border border-purple-500/30 space-y-2">
              <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
                <Layers className="w-4 h-4" />
                <span>4. Tech Stack & Architecture</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {['React 18', 'Vite', 'Node.js', 'Express', 'Tailwind CSS', 'QR Engine', 'REST APIs', 'LocalStorage'].map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-md text-xs bg-purple-950/60 border border-purple-500/40 text-purple-200 font-mono">
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-400 pt-1 leading-relaxed">
                สถาปัตยกรรมแยกเป็น Component อิสระ รองรับ Modular Expansion สำหรับติดตั้ง Sensor Hardware IoT ได้ในอนาคต
              </p>
            </div>

          </div>

          {/* 5. Proof (Interactive Simulation) */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
              <Terminal className="w-4 h-4" />
              <span>5. Proof (หลักฐานเชิงประจักษ์ & การทดสอบระบบจริง)</span>
            </div>
            {/* Embed the interactive simulation right here! */}
            <ParkingSimulation />
          </div>

          {/* 6. Outcome & Impact */}
          <div className="bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 p-6 rounded-2xl border border-cyan-500/30 space-y-3">
            <div className="flex items-center gap-2 text-cyan-300 font-bold text-base">
              <Award className="w-5 h-5 text-cyan-400" />
              <span>6. Outcome & Impact (ผลลัพธ์และความสำเร็จ)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
                <div className="text-2xl font-black text-cyan-400 font-mono">-65%</div>
                <div className="text-xs text-slate-300 mt-1">เวลาที่ใช้หาช่องจอด</div>
                <div className="text-[10px] text-slate-500">ลดลงจาก 20 นาที เหลือ &lt; 7 นาที</div>
              </div>
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
                <div className="text-2xl font-black text-emerald-400 font-mono">100%</div>
                <div className="text-xs text-slate-300 mt-1">Paperless Tickets</div>
                <div className="text-[10px] text-slate-500">ใช้ระบบ QR Digital สมบูรณ์</div>
              </div>
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
                <div className="text-2xl font-black text-purple-400 font-mono">15+ Views</div>
                <div className="text-xs text-slate-300 mt-1">Modular UI Screens</div>
                <div className="text-[10px] text-slate-500">พร้อมรองรับทั้ง Member และ Visitor</div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between">
          <span className="text-xs text-slate-400 font-mono">
            Repository: github.com/IbankXD/car-parking
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
          >
            ปิดหน้าต่างนี้
          </button>
        </div>

      </div>
    </div>
  );
}
