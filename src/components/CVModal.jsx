import React, { useState } from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, ExternalLink, Award, GraduationCap, Briefcase, Code } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

export default function CVModal({ isOpen, onClose }) {
  const [lang, setLang] = useState('th'); // 'th' | 'en'

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto print:p-0 print:bg-white">
      <div className="relative w-full max-w-4xl bg-slate-900 print:bg-white text-slate-100 print:text-slate-900 border border-slate-800 print:border-none rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[95vh] print:max-h-none flex flex-col">
        
        {/* Top Action Bar (Hidden in Print) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 print:hidden bg-slate-950/60">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              CURRICULUM VITAE
            </span>
            <div className="flex bg-slate-800 rounded-lg p-0.5 text-xs font-medium">
              <button
                onClick={() => setLang('th')}
                className={`px-2.5 py-1 rounded-md transition-colors ${lang === 'th' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                ภาษาไทย 🇹🇭
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-md transition-colors ${lang === 'en' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                English 🌐
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/25 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4 stroke-[2.5]" />
              <span>พิมพ์ / บันทึก PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close CV"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Document Container */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 print:p-8 font-sans print:text-black">
          
          {/* Header Section */}
          <div className="border-b border-slate-700/80 print:border-slate-300 pb-6">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white print:text-slate-900 tracking-tight">
                  {lang === 'th' ? 'ศิวัฒน์ แก้วหนองสังข์' : 'Siwat Kaewnongsang'}
                </h1>
                <p className="text-sm sm:text-base font-semibold text-cyan-400 print:text-cyan-700 mt-1">
                  {lang === 'th' 
                    ? 'นักศึกษาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ | Full Stack Developer Intern' 
                    : 'Computer Science & Software Innovation Student | Full Stack Developer Intern'}
                </p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 text-xs text-slate-300 print:text-slate-600 font-mono">
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-cyan-400" /> siwat.kaewnongsang@gmail.com</span>
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-emerald-400" /> 096-986-2172</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-rose-400" /> กรุงเทพมหานคร</span>
                </div>
              </div>
              <div className="text-xs space-y-1 font-mono text-slate-400 print:text-slate-600 shrink-0">
                <div>GitHub: <a href="https://github.com/IbankXD" className="text-cyan-400 underline">github.com/IbankXD</a></div>
                <div>LinkedIn: <a href="https://linkedin.com/in/ศิวัฒน์-แก้วหนองสังข์-a798a943" className="text-cyan-400 underline">siwat-kaewnongsang</a></div>
              </div>
            </div>
          </div>

          {/* Profile / About */}
          <div className="space-y-2">
            <h2 className="text-xs uppercase tracking-widest font-mono font-bold text-cyan-400 print:text-cyan-800 border-b border-cyan-500/30 print:border-slate-300 pb-1 flex items-center gap-2">
              <span>{lang === 'th' ? 'เกี่ยวกับฉัน (Professional Summary)' : 'Professional Summary'}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 print:text-slate-700 leading-relaxed">
              {lang === 'th' 
                ? 'นักศึกษาชั้นปีที่ 4 คณะเทคโนโลยีสารสนเทศ มหาวิทยาลัยศรีปทุม สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ เกรดเฉลี่ยสะสม 3.56 มีความสนใจและมุ่งมั่นด้าน Full Stack Web Application Development มีทักษะการใช้งาน React, Vite, Node.js, SQL, MongoDB ตลอดจนเครื่องมืออย่าง Git, GitHub, Docker และมีความเชี่ยวชาญการประยุกต์ใช้ AI ในกระบวนการพัฒนาซอฟต์แวร์ (Vibe Coding) พร้อมต่อยอดการทำงานจริง'
                : '4th-year Computer Science & Software Innovation student at Sripatum University with a 3.56 GPA. Focused on Full Stack Web Application Development, with solid hands-on experience in React, Vite, Node.js, SQL, MongoDB, Docker, and Git. Certified in Huawei Cloud HCCDA-AI, adept at integrating AI-assisted engineering workflows (Vibe Coding) to build high-performance, user-friendly solutions.'}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-widest font-mono font-bold text-cyan-400 print:text-cyan-800 border-b border-cyan-500/30 print:border-slate-300 pb-1 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>{lang === 'th' ? 'การศึกษา (Education)' : 'Education'}</span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-between items-start gap-1">
              <div>
                <div className="font-bold text-sm text-white print:text-slate-900">
                  {lang === 'th' ? 'มหาวิทยาลัยศรีปทุม (Sripatum University)' : 'Sripatum University'}
                </div>
                <div className="text-xs text-slate-300 print:text-slate-700">
                  {lang === 'th' 
                    ? 'คณะเทคโนโลยีสารสนเทศ สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์' 
                    : 'Faculty of Information Technology - Computer Science & Software Innovation'}
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono text-xs font-bold text-cyan-300 print:text-slate-900">GPA: 3.56</span>
                <div className="text-[11px] text-slate-400 print:text-slate-600">ชั้นปีที่ 4 (คาดว่าจะจบ 2027)</div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-widest font-mono font-bold text-cyan-400 print:text-cyan-800 border-b border-cyan-500/30 print:border-slate-300 pb-1 flex items-center gap-2">
              <Code className="w-4 h-4" />
              <span>{lang === 'th' ? 'ทักษะด้านเทคนิค (Technical Skills)' : 'Technical Skills'}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-950/60 print:bg-slate-100 border border-slate-800 print:border-slate-200">
                <strong className="text-white print:text-slate-900 block mb-1">Frontend:</strong>
                <span className="text-slate-300 print:text-slate-700">React, Vite, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/60 print:bg-slate-100 border border-slate-800 print:border-slate-200">
                <strong className="text-white print:text-slate-900 block mb-1">Backend & Database:</strong>
                <span className="text-slate-300 print:text-slate-700">Node.js, Express, RESTful APIs, SQL, MongoDB, Python</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/60 print:bg-slate-100 border border-slate-800 print:border-slate-200">
                <strong className="text-white print:text-slate-900 block mb-1">DevOps & Tools:</strong>
                <span className="text-slate-300 print:text-slate-700">Git, GitHub, Docker, Figma, Postman, Linux CLI</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/60 print:bg-slate-100 border border-slate-800 print:border-slate-200">
                <strong className="text-white print:text-slate-900 block mb-1">Cloud & AI:</strong>
                <span className="text-slate-300 print:text-slate-700">Huawei Cloud (HCCDA-AI), AI Vibe Coding, Prompt Engineering</span>
              </div>
            </div>
          </div>

          {/* Featured Projects in CV */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-widest font-mono font-bold text-cyan-400 print:text-cyan-800 border-b border-cyan-500/30 print:border-slate-300 pb-1 flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>{lang === 'th' ? 'ผลงานโครงการสำคัญ (Key Projects)' : 'Key Projects'}</span>
            </h2>
            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between items-center font-bold text-white print:text-slate-900">
                  <span>Smart Parking & Reservation System (Car-Parking)</span>
                  <span className="text-cyan-400 font-mono text-[11px]">React, Vite, Node.js, Express</span>
                </div>
                <p className="text-slate-300 print:text-slate-700 mt-0.5">
                  {lang === 'th'
                    ? 'ออกแบบและพัฒนาเว็บแอปพลิเคชันบริหารลานจอดรถ แสดงผลช่องจอดแบบ Real-time, ระบบจองช่องจอด, บัตรดิจิทัล QR Code สำหรับ Check-out และคำนวณค่าบริการ'
                    : 'Architected and built a full-stack smart parking web app featuring real-time visual slot grid, reservation booking flow, QR digital pass, and fee calculation.'}
                </p>
              </div>
              <div>
                <div className="flex justify-between items-center font-bold text-white print:text-slate-900">
                  <span>Full-Stack Asynchronous Calculation Engine (CSI-401)</span>
                  <span className="text-cyan-400 font-mono text-[11px]">React, Express, Axios, REST</span>
                </div>
                <p className="text-slate-300 print:text-slate-700 mt-0.5">
                  {lang === 'th'
                    ? 'สถาปัตยกรรม Microservices สำหรับการประมวลผลทางคณิตศาสตร์แบบ Asynchronous ที่มี Latency ต่ำ และระบบ State Synchronization'
                    : 'Built high-throughput mathematical calculation microservice with sub-50ms latency and robust state synchronization.'}
                </p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-widest font-mono font-bold text-cyan-400 print:text-cyan-800 border-b border-cyan-500/30 print:border-slate-300 pb-1 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>{lang === 'th' ? 'ประสบการณ์การทำงาน (Work Experience)' : 'Work Experience'}</span>
            </h2>
            <div>
              <div className="flex justify-between items-center font-bold text-sm text-white print:text-slate-900">
                <span>{lang === 'th' ? 'วิทยาลัยไทยบริหารธุรกิจ' : 'Thai Business Administration Technological College'}</span>
                <span className="text-slate-400 print:text-slate-600 font-mono text-xs">2562 – 2563</span>
              </div>
              <div className="text-xs font-semibold text-cyan-400 print:text-slate-800 mb-1">
                IT Support Intern
              </div>
              <ul className="list-disc list-inside text-xs text-slate-300 print:text-slate-700 space-y-1">
                <li>{lang === 'th' ? 'ให้การสนับสนุนและแก้ไขปัญหาด้านเทคโนโลยีสารสนเทศแก่ผู้ใช้งาน' : 'Provided first-line IT technical support to internal users.'}</li>
                <li>{lang === 'th' ? 'ดูแลและแก้ไขปัญหาเบื้องต้นเกี่ยวกับคอมพิวเตอร์และอุปกรณ์ IT ประจำห้องปฏิบัติการ' : 'Maintained and troubleshot computer workstations and hardware equipment.'}</li>
                <li>{lang === 'th' ? 'สนับสนุนการทำงานด้านระบบเทคโนโลยีสารสนเทศและโครงข่ายคอมพิวเตอร์' : 'Supported network maintenance and IT infrastructure.'}</li>
              </ul>
            </div>
          </div>

          {/* Certifications & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-700/80 print:border-slate-300">
            <div className="text-xs space-y-1">
              <strong className="text-white print:text-slate-900 block font-mono text-[11px] uppercase tracking-wider text-cyan-400">Certifications:</strong>
              <div>• Huawei Cloud Developer (HCCDA-AI) - Valid to 2029</div>
              <div>• Insights from Data and AI (Code.org)</div>
            </div>
            <div className="text-xs space-y-1">
              <strong className="text-white print:text-slate-900 block font-mono text-[11px] uppercase tracking-wider text-cyan-400">Languages:</strong>
              <div>• ภาษาไทย (Thai): Native</div>
              <div>• ภาษาอังกฤษ (English): Basic</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
