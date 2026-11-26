import React, { useState } from 'react';
import { X, Printer, Mail, Phone, MapPin, Award, GraduationCap, Briefcase, Code, Globe } from 'lucide-react';

export default function CVModal({ isOpen, onClose }) {
  const [lang, setLang] = useState('th');

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/65 backdrop-blur-sm animate-fadeIn overflow-y-auto print:p-0 print:bg-white">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#162033] print:bg-white text-slate-900 dark:text-slate-100 print:text-slate-900 border border-slate-200 dark:border-slate-700 print:border-none rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[95vh] print:max-h-none flex flex-col">
        
        {/* Top Action Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 print:hidden bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-500/25">
              CURRICULUM VITAE
            </span>
            <div className="flex bg-slate-200/80 dark:bg-slate-800 rounded-lg p-0.5 text-xs font-medium">
              <button
                onClick={() => setLang('th')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${lang === 'th' ? 'bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950 font-semibold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
              >
                ภาษาไทย
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${lang === 'en' ? 'bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950 font-semibold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
              >
                <Globe className="w-3 h-3" />
                <span>English</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>พิมพ์ / บันทึก PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close CV"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 print:p-8 print:text-black">
          
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 print:border-slate-300 pb-6">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 print:text-slate-900 tracking-tight">
                  {lang === 'th' ? 'ศิวัฒน์ แก้วหนองสังข์' : 'Siwat Kaewnongsang'}
                </h1>
                <p className="text-sm sm:text-base font-semibold text-sky-600 dark:text-sky-400 print:text-sky-700 mt-1">
                  {lang === 'th'
                    ? 'นักศึกษาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ | Full Stack Developer Intern'
                    : 'Computer Science & Software Innovation Student | Full Stack Developer Intern'}
                </p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 text-xs text-slate-600 dark:text-slate-300 print:text-slate-600 font-mono">
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-sky-500" /> siwat.kaewnongsang@gmail.com</span>
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-emerald-500" /> 096-986-2172</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-rose-500" /> Bangkok, Thailand</span>
                </div>
              </div>
              <div className="text-xs space-y-1 font-mono text-slate-500 dark:text-slate-400 print:text-slate-600 shrink-0">
                <div>GitHub: <a href="https://github.com/IbankXD" className="text-sky-600 dark:text-sky-400 underline">github.com/IbankXD</a></div>
                <div>LinkedIn: <a href="https://linkedin.com/in/ศิวัฒน์-แก้วหนองสังข์-a798a943" className="text-sky-600 dark:text-sky-400 underline">siwat-kaewnongsang</a></div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h2 className="text-xs uppercase tracking-wider font-mono font-bold text-sky-700 dark:text-sky-400 print:text-sky-800 border-b border-slate-200 dark:border-slate-800 print:border-slate-300 pb-1">
              {lang === 'th' ? 'เกี่ยวกับฉัน (Professional Summary)' : 'Professional Summary'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 print:text-slate-700 leading-relaxed">
              {lang === 'th'
                ? 'นักศึกษาชั้นปีที่ 4 คณะเทคโนโลยีสารสนเทศ มหาวิทยาลัยศรีปทุม สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ เกรดเฉลี่ยสะสม 3.56 มีทักษะการพัฒนา Full Stack Web Application (React, Vite, Node.js, SQL, MongoDB), ระบบ Explainable AI (Grad-CAM) และ Blockchain Smart Contracts (Solidity / Ethereum Sepolia) พร้อมผ่านการรับรอง Huawei Cloud HCCDA-AI'
                : '4th-year Computer Science & Software Innovation student at Sripatum University (GPA 3.56). Experienced in Full Stack Web Application Development (React, Vite, Node.js, SQL, MongoDB), Explainable AI (MobileNetV3 & Grad-CAM), and Blockchain Smart Contracts (Solidity on Ethereum Sepolia). Certified in Huawei Cloud HCCDA-AI.'}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-mono font-bold text-sky-700 dark:text-sky-400 print:text-sky-800 border-b border-slate-200 dark:border-slate-800 print:border-slate-300 pb-1 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>{lang === 'th' ? 'การศึกษา (Education)' : 'Education'}</span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-between items-start gap-1">
              <div>
                <div className="font-bold text-sm text-slate-900 dark:text-slate-100 print:text-slate-900">
                  {lang === 'th' ? 'มหาวิทยาลัยศรีปทุม (Sripatum University)' : 'Sripatum University'}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 print:text-slate-700">
                  {lang === 'th'
                    ? 'คณะเทคโนโลยีสารสนเทศ สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์'
                    : 'Faculty of Information Technology — Computer Science & Software Innovation'}
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-300 print:text-slate-900">GPA: 3.56</span>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 print:text-slate-600">ชั้นปีที่ 4 (Expected 2027)</div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-mono font-bold text-sky-700 dark:text-sky-400 print:text-sky-800 border-b border-slate-200 dark:border-slate-800 print:border-slate-300 pb-1 flex items-center gap-2">
              <Code className="w-4 h-4" />
              <span>{lang === 'th' ? 'ทักษะด้านเทคนิค (Technical Skills)' : 'Technical Skills'}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-xl calm-surface-subtle print:bg-slate-100 print:border-slate-200">
                <strong className="text-slate-900 dark:text-white print:text-slate-900 block mb-1">Frontend:</strong>
                <span className="text-slate-600 dark:text-slate-300 print:text-slate-700">React (v18/v19), Vite, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap</span>
              </div>
              <div className="p-3 rounded-xl calm-surface-subtle print:bg-slate-100 print:border-slate-200">
                <strong className="text-slate-900 dark:text-white print:text-slate-900 block mb-1">Backend &amp; Database:</strong>
                <span className="text-slate-600 dark:text-slate-300 print:text-slate-700">Node.js, Express, RESTful APIs, SQL, MongoDB, Python</span>
              </div>
              <div className="p-3 rounded-xl calm-surface-subtle print:bg-slate-100 print:border-slate-200">
                <strong className="text-slate-900 dark:text-white print:text-slate-900 block mb-1">Blockchain &amp; AI:</strong>
                <span className="text-slate-600 dark:text-slate-300 print:text-slate-700">Solidity, Ethereum Sepolia DApps, MobileNetV3, Grad-CAM (XAI), Huawei Cloud HCCDA-AI</span>
              </div>
              <div className="p-3 rounded-xl calm-surface-subtle print:bg-slate-100 print:border-slate-200">
                <strong className="text-slate-900 dark:text-white print:text-slate-900 block mb-1">DevOps &amp; Tools:</strong>
                <span className="text-slate-600 dark:text-slate-300 print:text-slate-700">Git, GitHub Actions (CI/CD), Docker, Figma, Postman, Linux CLI</span>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-mono font-bold text-sky-700 dark:text-sky-400 print:text-sky-800 border-b border-slate-200 dark:border-slate-800 print:border-slate-300 pb-1 flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>{lang === 'th' ? 'ผลงานโครงการสำคัญ (Key Projects)' : 'Key Projects'}</span>
            </h2>
            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between items-center font-bold text-slate-900 dark:text-white print:text-slate-900">
                  <span>Smart Parking &amp; Reservation System (Car-Parking)</span>
                  <span className="text-sky-600 dark:text-sky-400 font-mono text-[11px]">React, Vite, Node.js</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 print:text-slate-700 mt-0.5">
                  {lang === 'th'
                    ? 'เว็บแอปพลิเคชันบริหารลานจอดรถแบบ Real-time พร้อมผังช่องจอด, จองล่วงหน้า, บัตร QR Code และคำนวณค่าบริการ'
                    : 'Full-stack smart parking web app featuring real-time visual slot grid, reservation booking, QR pass, and fee calculation.'}
                </p>
              </div>
              <div>
                <div className="flex justify-between items-center font-bold text-slate-900 dark:text-white print:text-slate-900">
                  <span>AgriShield AI — Crop Disease Diagnosis</span>
                  <span className="text-sky-600 dark:text-sky-400 font-mono text-[11px]">Python, MobileNetV3, Grad-CAM</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 print:text-slate-700 mt-0.5">
                  {lang === 'th'
                    ? 'ระบบ AI วินิจฉัยโรคพืช 4 ชนิดด้วย 4 Modular Specialist Models พร้อม Explainable AI (Grad-CAM) และคำแนะนำสารชีวภัณฑ์'
                    : 'Specialist AI diagnosis system for 4 economic crops using MobileNetV3 Large with Grad-CAM explainability (SDG 12).'}
                </p>
              </div>
              <div>
                <div className="flex justify-between items-center font-bold text-slate-900 dark:text-white print:text-slate-900">
                  <span>CookingByMe — Smart Recipe &amp; Kitchen Assistant</span>
                  <span className="text-sky-600 dark:text-sky-400 font-mono text-[11px]">React 19, Vite 7, React Router v7</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 print:text-slate-700 mt-0.5">
                  {lang === 'th'
                    ? 'เว็บแอปพลิเคชันจัดการสูตรอาหารจากวัตถุดิบในตู้เย็น พร้อมโหมดช่วยทำอาหารทีละขั้นตอนและนาฬิกาจับเวลาในครัว'
                    : 'React 19 smart recipe assistant matching fridge ingredients with step-by-step cooking mode and built-in kitchen timer.'}
                </p>
              </div>
              <div>
                <div className="flex justify-between items-center font-bold text-slate-900 dark:text-white print:text-slate-900">
                  <span>Blockchain DApps Suite (TicketChain, Freelance Escrow, GreenFarm)</span>
                  <span className="text-sky-600 dark:text-sky-400 font-mono text-[11px]">Solidity, Ethereum Sepolia</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 print:text-slate-700 mt-0.5">
                  {lang === 'th'
                    ? 'ชุด Decentralized Applications บน Ethereum Sepolia สำหรับจำหน่ายตั๋ว, ค้ำประกันงานฟรีแลนซ์ และตรวจสอบย้อนกลับสินค้าเกษตร'
                    : 'Suite of Ethereum Sepolia DApps covering blockchain ticketing, freelance escrow contracts, and agricultural supply chain traceability.'}
                </p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-mono font-bold text-sky-700 dark:text-sky-400 print:text-sky-800 border-b border-slate-200 dark:border-slate-800 print:border-slate-300 pb-1 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>{lang === 'th' ? 'ประสบการณ์การทำงาน (Work Experience)' : 'Work Experience'}</span>
            </h2>
            <div>
              <div className="flex justify-between items-center font-bold text-sm text-slate-900 dark:text-slate-100 print:text-slate-900">
                <span>{lang === 'th' ? 'วิทยาลัยไทยบริหารธุรกิจ' : 'Thai Business Administration Technological College'}</span>
                <span className="text-slate-500 dark:text-slate-400 print:text-slate-600 font-mono text-xs">2562 – 2563</span>
              </div>
              <div className="text-xs font-semibold text-sky-600 dark:text-sky-400 print:text-slate-800 mb-1">
                IT Support Intern
              </div>
              <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 print:text-slate-700 space-y-1">
                <li>{lang === 'th' ? 'ให้การสนับสนุนและแก้ไขปัญหาด้านเทคโนโลยีสารสนเทศแก่ผู้ใช้งาน' : 'Provided first-line IT technical support to internal users.'}</li>
                <li>{lang === 'th' ? 'ดูแลและแก้ไขปัญหาเบื้องต้นเกี่ยวกับคอมพิวเตอร์และอุปกรณ์ IT ประจำห้องปฏิบัติการ' : 'Maintained and troubleshot computer workstations and hardware equipment.'}</li>
                <li>{lang === 'th' ? 'สนับสนุนการทำงานด้านระบบเทคโนโลยีสารสนเทศและโครงข่ายคอมพิวเตอร์' : 'Supported network maintenance and IT infrastructure.'}</li>
              </ul>
            </div>
          </div>

          {/* Certifications & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-slate-800 print:border-slate-300">
            <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300 print:text-slate-700">
              <strong className="block font-mono text-[11px] uppercase tracking-wider text-sky-700 dark:text-sky-400 print:text-slate-900">Certifications:</strong>
              <div>• Huawei Cloud Developer (HCCDA-AI) — Valid to 2029</div>
              <div>• Insights from Data and AI (Code.org)</div>
            </div>
            <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300 print:text-slate-700">
              <strong className="block font-mono text-[11px] uppercase tracking-wider text-sky-700 dark:text-sky-400 print:text-slate-900">Languages:</strong>
              <div>• ภาษาไทย (Thai): Native</div>
              <div>• ภาษาอังกฤษ (English): Basic</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
