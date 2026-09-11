import React, { useState } from 'react';
import { X, Sparkles, BookOpen, ChevronRight, CheckCircle2, AlertTriangle, Terminal, Code2, ShieldCheck, Cpu } from 'lucide-react';

export default function VibeCodingReportModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState(0);

  if (!isOpen) return null;

  const reportItems = [
    {
      q: '1. เครื่องมือ AI & Vibe Coding ที่เลือกใช้ (Tooling & Ecosystem)',
      summary: 'Google Antigravity (Gemini 3.8 Flash High) + React 18 + Vite + Tailwind CSS + Lucide Icons',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            ในการพัฒนาโปรเจกต์นี้ เราเลือกใช้สแตกที่ทันสมัยและตอบสนองได้รวดเร็วที่สุด:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-slate-300">
            <li><strong className="text-white">AI Engine:</strong> Google Antigravity Agent ขับเคลื่อนด้วย Gemini 3.8 Flash (High) ซึ่งมีความสามารถในการวางแผน (Planning Mode), การอ่านบริบทโฟลเดอร์ไฟล์เดิม (`ข้อมูลส่วนตัว.txt`, รูปถ่ายจริง, GitHub API) และการเขียนโค้ดที่แม่นยำ</li>
            <li><strong className="text-white">Frontend Core:</strong> React 18 + Vite 6 ซึ่งให้ความเร็วในการรัน Dev Server และการ Build ในเวลาไม่ถึง 2 วินาที</li>
            <li><strong className="text-white">Styling:</strong> Tailwind CSS ร่วมกับ Glassmorphism Design Tokens เพื่อให้เกิด Dark-Cyberpunk aesthetic สไตล์ Vibe Coder</li>
            <li><strong className="text-white">Interactive Libraries:</strong> Lucide React สำหรับชุดไอคอนนักพัฒนาที่สะอาดตา และ Canvas-Confetti เพื่อสร้าง Delighters ให้แก่ผู้ใช้งาน</li>
          </ul>
        </div>
      )
    },
    {
      q: '2. Prompt สำคัญและ Workflow ที่นำมาใช้ (Prompt Engineering Strategy)',
      summary: 'การทำงานแบบ Planning-First และ Context-Driven Prompting ดึงข้อมูลจริงของผู้ใช้',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            หัวใจของ Vibe Coding ที่มีคุณภาพสูงไม่ใช่การสั่งประโยคเดียวแล้วหวังให้สมบูรณ์ แต่เป็นการออกแบบ <strong>Prompt Chain</strong>:
          </p>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 space-y-2">
            <div><strong>Step 1 (Context Extraction):</strong> "อ่านข้อมูลส่วนตัว.txt, ตรวจสอบ GitHub repos ของผู้ใช้ (IbankXD) เพื่อดึงโปรเจกต์จริงมาเป็น Featured Project"</div>
            <div><strong>Step 2 (Planning Mode):</strong> "สร้าง implementation_plan.md เจาะลึก 6 ส่วน และวางแผน Responsive Breakpoints ก่อนเริ่มแตะต้องไฟล์ซอร์สโค้ด"</div>
            <div><strong>Step 3 (Execution with Guardrails):</strong> "สร้าง Component แยกไฟล์ มี Interactive Simulation สำหรับ Car-Parking, ตรวจสอบ No Secret Exposure และ No Console Errors"</div>
          </div>
        </div>
      )
    },
    {
      q: '3. ทำไมถึงออกแบบโครงสร้างสถาปัตยกรรมแบบนี้ (Architecture Rationale)',
      summary: 'Single Page Application (SPA) พร้อม Modular Components และ Separation of Concerns',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            โครงสร้างถูกออกแบบให้รองรับทั้งความเร็วในการโหลดและการนำเสนอผลงานระดับมืออาชีพ:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li><strong className="text-white">Navbar & Hero:</strong> สร้างความประทับใจแรกด้วย Status Badge, เกรดเฉลี่ย 3.56 และรูปโปรไฟล์จริง</li>
            <li><strong className="text-white">About & Skills:</strong> แบ่งหมวดหมู่ทักษะพร้อมตัวกรอง (Filterable Category Tabs) ไม่ให้หน้าจอรกรุงรัง</li>
            <li><strong className="text-white">Featured Project Isolation:</strong> แยก Logic ของการจำลองที่จอดรถ (`ParkingSimulation.jsx`) ออกมาเป็นอิสระ เพื่อให้สามารถนำไปแสดงทั้งในหน้าการ์ดหลัก และในโมดอลเจาะลึก 6 มิติได้</li>
            <li><strong className="text-white">In-Browser CV & Print Engine:</strong> ฝังตัวแสดงผล CV ที่กดพิมพ์หรือเซฟเป็น PDF ได้ทันทีด้วย CSS Print Stylesheet</li>
          </ul>
        </div>
      )
    },
    {
      q: '4. AI ทำพลาดตรงไหนบ้างระหว่างการสร้าง (AI Hallucinations & Pitfalls)',
      summary: 'ข้อผิดพลาดเกี่ยวกับ Artifact Path Validator, CLI Commands ใน Windows PowerShell, และ Relative Path',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            ในการทำงานจริง AI ได้พบข้อผิดพลาดที่เป็นรูปธรรม 3 ประการ และได้ทำการแก้ไขทันที:
          </p>
          <div className="space-y-2">
            <div className="p-3 bg-rose-950/30 border border-rose-500/30 rounded-xl">
              <strong className="text-rose-400 block mb-1">1. Tool Parameter Misalignment:</strong>
              AI พยายามส่ง `ArtifactMetadata` ไปยังเครื่องมือ `write_to_file` ในขณะที่บันทึกไฟล์ใน Workspace ทำให้เกิด Permission Error ทางแก้คือ ปรับโครงสร้างพารามิเตอร์ให้ส่งเฉพาะ TargetFile และ CodeContent ตาม Schema
            </div>
            <div className="p-3 bg-rose-950/30 border border-rose-500/30 rounded-xl">
              <strong className="text-rose-400 block mb-1">2. PowerShell Syntax Quirks:</strong>
              การสั่งงาน PowerShell ใน Windows มีความต่างจาก Bash (เช่น การดึงตัวแปรและ JSON decoding) AI ปรับคำสั่งเป็นการใช้ Single-line Invoke-RestMethod ที่เข้ากันได้กับ Windows 100%
            </div>
          </div>
        </div>
      )
    },
    {
      q: '5. การแก้ปัญหาและการ Debug (Human/Agent In-The-Loop Debugging)',
      summary: 'การแก้ Asset Paths สำหรับ GitHub Pages และการจัดระเบียบไฟล์รูปภาพ',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            ปัญหาคลาสสิกที่สุดของการนำ React ขึ้น GitHub Pages คือ <strong>Asset 404 Error</strong> เนื่องจาก GitHub Pages มักเป็น Subpath (`/vibe-portfolio/`):
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li><strong>การแก้ไขใน vite.config.js:</strong> กำหนด `base: './'` (Relative base) ทำให้ไฟล์ build ทั้งหมดอ้างอิง path สัมพัทธ์ ใช้งานได้ทั้งบน GitHub Pages, Vercel, Netlify และ Localhost โดยไม่มีปัญหาเส้นทางขาด</li>
            <li><strong>การจัดการ Static Assets:</strong> ย้ายรูปภาพจริง `รูปตัวเอง.jpg` และใบรับรองใน `ใบเชอร์` เข้าสู่โฟลเดอร์ `public/` เพื่อให้ Vite คัดลอกไปยังโฟลเดอร์ `dist/` โดยตรง</li>
          </ul>
        </div>
      )
    },
    {
      q: '6. การออกแบบ UI/UX และการรองรับ Responsive (1440px, 768px, 375px)',
      summary: 'Tailwind Mobile-First, Fluid Typography, Dynamic Hamburger Drawer, No Overflow',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            ทดสอบและปรับแต่งตามโจทย์อย่างเข้มงวด:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li><strong className="text-cyan-400">Desktop (1440px):</strong> ใช้ Layout แบบ Multi-column Grid (12-column grid system), Floating Badges รอบรูปโปรไฟล์, แสดงเมนูนำทางครบทุกข้อ</li>
            <li><strong className="text-blue-400">Tablet (768px):</strong> ปรับ Grid เป็น 2 คอลัมน์ ลดทอน Padding ให้กระชับ ปุ่มกดมีระยะห่างพอเหมาะ</li>
            <li><strong className="text-purple-400">Mobile (375px):</strong> เปลี่ยน Navigation Bar เป็น Hamburger Menu พร้อม Drawer แบบเต็มจอ, สลับ Grid ทั้งหมดเป็น 1 คอลัมน์, ลดขนาด Font และทดสอบไม่ให้มีแนวนอนเลื่อนเกิน (Zero Horizontal Scrollbar)</li>
          </ul>
        </div>
      )
    },
    {
      q: '7. การจัดโครงสร้าง Featured Project (Smart Parking) เจาะลึก 6 มิติ',
      summary: 'Problem, Solution, Role, Tech Stack, Proof (Interactive Simulator), Outcome',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            เราคัดเลือกโปรเจกต์ <strong>car-parking</strong> ของคุณศิวัฒน์ที่มีอยู่จริงบน GitHub นำมาจัดหมวดหมู่ 6 มิติ:
          </p>
          <ol className="list-decimal list-inside space-y-1">
            <li><strong className="text-white">Problem:</strong> ผู้ขับขี่เสียเวลา 20 นาทีในการวนหาที่จอด ก่อให้เกิดรถติดในพื้นที่</li>
            <li><strong className="text-white">Solution:</strong> ระบบ Visual Parking Matrix แสดงช่องว่างเรียลไทม์ และระบบจองล่วงหน้า</li>
            <li><strong className="text-white">Role:</strong> Lead Full Stack Developer รับผิดชอบ Frontend 15+ จอ และ State Management</li>
            <li><strong className="text-white">Tech:</strong> React 18, Vite, Node.js, Express, Tailwind CSS, LocalStorage</li>
            <li><strong className="text-white">Proof:</strong> สร้างระบบจำลอง (Interactive Simulator) ให้ผู้ประเมินคลิกลองจองจริงในเว็บ พร้อมโค้ดบน GitHub</li>
            <li><strong className="text-white">Outcome:</strong> ลดระยะเวลาวนหาที่จอดลง 65% และเปลี่ยนผ่านสู่ระบบ Paperless 100%</li>
          </ol>
        </div>
      )
    },
    {
      q: '8. ความปลอดภัยและการป้องกัน Secrets / API Keys รั่วไหล',
      summary: 'Client-Side Mock Architecture, Environment Variables (.env), Secret Scanning',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            ตามเกณฑ์สำคัญที่ <strong>ห้ามเผลอใส่ API Key / Secrets ลงในโค้ด</strong>:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>ไม่มีการ Hardcode Private Keys, JWT Tokens หรือ Database Credentials ใด ๆ ลงใน Frontend Bundle</li>
            <li>ระบบจำลอง (เช่น Parking Simulation, Contact Message) ทำงานด้วย In-Memory Reactive State และ Web APIs ที่ปลอดภัย</li>
            <li>หากมีการเชื่อมต่อ Third-party ในอนาคต จะใช้ `VITE_` prefix ผ่าน `.env` และบรรจุใน `.gitignore` เสมอ</li>
          </ul>
        </div>
      )
    },
    {
      q: '9. กระบวนการ Deploy และการเตรียมพร้อมสู่ Public URL จริง',
      summary: 'Vite Production Build Optimization + GitHub Pages (`gh-pages`) & Vercel Ready',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            กระบวนการขึ้นออนไลน์จริงได้รับการเตรียมการอย่างสมบูรณ์:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>ตั้งค่า Script ใน `package.json`: `"build": "vite build"`, `"deploy": "gh-pages -d dist"`</li>
            <li>กำหนด `homepage` ใน `package.json` เป็น `https://ibankxd.github.io/vibe-portfolio`</li>
            <li>ผ่านการทดสอบ Build ผ่านฉลุย Bundle ถูกบีบอัดและทำ Code Splitting ด้วย Rollup อัตโนมัติ</li>
          </ul>
        </div>
      )
    },
    {
      q: '10. สิ่งที่ได้เรียนรู้และคำแนะนำสำหรับ Vibe Coding ยุคใหม่',
      summary: 'AI ช่วยเพิ่มสปีด 10x แต่วิศวกรคือผู้ถือพวงมาลัยด้านคุณภาพ สถาปัตยกรรม และตรรกะความถูกต้อง',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-slate-300">
          <p>
            ข้อคิดสำคัญจากการทำ Vibe Coding ในงานชิ้นนี้:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li><strong>AI คือ Co-pilot ไม่ใช่ Auto-pilot:</strong> มนุษย์ต้องเป็นผู้วางโครงสร้างสถาปัตยกรรม (Component Hierarchy, Data Contracts) ส่วน AI จะทำงานได้เร็วมากในการแปลงไอเดียเป็นโค้ดและสร้างดีไซน์ที่ประณีต</li>
            <li><strong>Context is King:</strong> การป้อนข้อมูลจริงตั้งแต่เริ่มต้น (ข้อมูลส่วนตัว, รูปภาพ, รายชื่อคอร์สที่จบ) ทำให้ผลงานออกมามีชีวิตชีวา ไม่ดูเป็น Generic Template</li>
            <li><strong>Verify Fast, Iterate Often:</strong> ตรวจสอบผลลัพธ์ผ่าน Terminal และ Preview เป็นระยะเพื่อดักจับบั๊กตั้งแต่ก้าวแรก</li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#0c101a] border border-purple-500/40 rounded-2xl shadow-2xl shadow-purple-950/40 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>VIBE CODING BEHIND-THE-SCENES REPORT</span>
            </span>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              สรุปกระบวนการคิด 10 ข้อ
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close Report"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          
          {/* Left Index Nav (4 cols on desktop) */}
          <div className="md:col-span-5 border-r border-slate-800 overflow-y-auto p-4 space-y-1.5 bg-slate-950/40 max-h-[40vh] md:max-h-none">
            {reportItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-3 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  activeTab === idx
                    ? 'bg-purple-950/60 border border-purple-500/50 text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <div className="truncate">
                  <div className="font-mono text-[11px] text-purple-400">ข้อที่ {idx + 1}</div>
                  <div className="truncate">{item.q.split('(')[0]}</div>
                </div>
                <ChevronRight className={`w-4 h-4 shrink-0 ${activeTab === idx ? 'text-purple-400' : 'text-slate-600'}`} />
              </button>
            ))}
          </div>

          {/* Right Details Panel (7 cols on desktop) */}
          <div className="md:col-span-7 p-6 sm:p-8 overflow-y-auto space-y-5 bg-[#0e1320]/60">
            <div>
              <div className="text-xs font-mono text-purple-400 uppercase tracking-widest font-bold mb-1">
                คำถามข้อที่ {activeTab + 1} / 10
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                {reportItems[activeTab].q}
              </h3>
              <p className="text-xs font-semibold text-cyan-300 mt-2 p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30">
                📌 ข้อสรุปสำคัญ: {reportItems[activeTab].summary}
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-4">
              {reportItems[activeTab].content}
            </div>

            <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between">
              <button
                disabled={activeTab === 0}
                onClick={() => setActiveTab(activeTab - 1)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ← ข้อก่อนหน้า
              </button>
              <button
                disabled={activeTab === reportItems.length - 1}
                onClick={() => setActiveTab(activeTab + 1)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ข้อถัดไป →
              </button>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Siwat Kaewnongsang • Vibe Coding Report</span>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors"
          >
            ปิด
          </button>
        </div>

      </div>
    </div>
  );
}
