import React from 'react';
import { X, ExternalLink, CheckCircle2, AlertTriangle, Layers, Award, Terminal, Zap, Globe } from 'lucide-react';
import { Github } from './SocialIcons';
import ParkingSimulation from './ParkingSimulation';

export default function FeaturedProjectModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#162033] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950">
              FEATURED CASE STUDY
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono hidden sm:inline">
              6-Dimension Architecture Breakdown
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
          
          {/* Title */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 justify-between">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                Smart Parking &amp; Reservation System (Car-Parking)
              </h2>
              <div className="flex items-center gap-2">
                <a
                  href="https://ibankxd.github.io/car-parking/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://github.com/IbankXD/car-parking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg calm-surface-subtle hover:border-sky-400 text-slate-700 dark:text-slate-200 text-xs font-mono transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              เว็บแอปพลิเคชันบริหารจัดการลานจอดรถอัจฉริยะแบบเรียลไทม์ แก้ไขปัญหาการวนหาที่จอดรถ 
              พร้อมแผนผังช่องจอดแบบภาพ (Visual Parking Grid), การจองล่วงหน้า, การออกบัตร QR Code สำหรับ Check-in/Check-out และระบบจำลองการคำนวณค่าบริการ
            </p>
          </div>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            <div className="calm-surface-subtle p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>1. Problem (ปัญหาที่เกิดขึ้นจริง)</span>
              </div>
              <ul className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>ผู้ขับขี่เสียเวลาเฉลี่ย 15–25 นาทีในการขับวนหาช่องจอดช่วงเร่งด่วน</li>
                <li>เกิดการจราจรติดขัดสะสมบริเวณทางเข้า-ออกลานจอด</li>
                <li>ไม่มีข้อมูลแจ้งล่วงหน้าว่าแต่ละโซนว่างหรือเต็ม</li>
                <li>บัตรกระดาษแบบเดิมสูญหายง่ายและคำนวณค่าบริการล่าช้า</li>
              </ul>
            </div>

            <div className="calm-surface-subtle p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>2. Solution (ทางออกและการแก้ปัญหา)</span>
              </div>
              <ul className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                <li><strong className="text-slate-900 dark:text-white">Real-Time Visual Matrix:</strong> แสดงสถานะช่องจอดแบบ Grid ที่เข้าใจทันที</li>
                <li><strong className="text-slate-900 dark:text-white">Pre-Booking:</strong> จองช่องจอดรถล่วงหน้าตามช่วงเวลา</li>
                <li><strong className="text-slate-900 dark:text-white">Digital QR Ticket:</strong> ออกบัตร QR Code สแกนเข้า-ออก ไร้กระดาษ</li>
                <li><strong className="text-slate-900 dark:text-white">Automated Fee Engine:</strong> คำนวณค่าบริการตามประเภทช่องจอด (VIP, EV, Normal)</li>
              </ul>
            </div>

            <div className="calm-surface-subtle p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-semibold text-sm">
                <Zap className="w-4 h-4" />
                <span>3. Role (บทบาทและความรับผิดชอบ)</span>
              </div>
              <ul className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                <li><strong className="text-slate-900 dark:text-white">Full-Stack Lead Developer:</strong> ออกแบบ Component Architecture ใน React</li>
                <li>สร้างหน้าจอหลักกว่า 15 หน้าจอ (Dashboard, Findpark, VisualC/V, Payment, QRscanout)</li>
                <li>ออกแบบ State Management และ Logic การจองช่องจอดแบบ Dynamic</li>
              </ul>
            </div>

            <div className="calm-surface-subtle p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm">
                <Layers className="w-4 h-4" />
                <span>4. Tech Stack &amp; Architecture</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['React 18', 'Vite', 'Node.js', 'Express', 'Tailwind CSS', 'QR Engine', 'REST APIs'].map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-md text-xs calm-card text-slate-700 dark:text-slate-200 font-mono">
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 pt-1 leading-relaxed">
                สถาปัตยกรรมแยกเป็น Modular Components รองรับการเชื่อมต่อ Sensor Hardware IoT ได้ในอนาคต
              </p>
            </div>

          </div>

          {/* 5. Proof */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-semibold text-sm">
              <Terminal className="w-4 h-4" />
              <span>5. Proof (Interactive Simulator)</span>
            </div>
            <ParkingSimulation />
          </div>

          {/* 6. Outcome */}
          <div className="calm-surface-subtle p-6 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-base">
              <Award className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <span>6. Outcome &amp; Impact</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="calm-card p-3.5 rounded-xl text-center">
                <div className="text-2xl font-bold text-sky-600 dark:text-sky-400 font-mono">-65%</div>
                <div className="text-xs text-slate-700 dark:text-slate-200 mt-1">เวลาที่ใช้หาช่องจอด</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">จาก 20 นาที เหลือ &lt; 7 นาที</div>
              </div>
              <div className="calm-card p-3.5 rounded-xl text-center">
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">100%</div>
                <div className="text-xs text-slate-700 dark:text-slate-200 mt-1">Paperless Tickets</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">ใช้ระบบ QR Digital สมบูรณ์</div>
              </div>
              <div className="calm-card p-3.5 rounded-xl text-center">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-mono">15+ Views</div>
                <div className="text-xs text-slate-700 dark:text-slate-200 mt-1">Modular UI Screens</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">รองรับ Member และ Visitor</div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            github.com/IbankXD/car-parking
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
          >
            ปิดหน้าต่าง
          </button>
        </div>

      </div>
    </div>
  );
}
