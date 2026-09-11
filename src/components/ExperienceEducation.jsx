import React, { useState } from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Eye,
  X
} from 'lucide-react';

export default function ExperienceEducation() {
  const [selectedCert, setSelectedCert] = useState(null);

  const education = [
    {
      institution: 'มหาวิทยาลัยศรีปทุม (Sripatum University)',
      degree: 'วิทยาศาสตรบัณฑิต (วท.บ.) วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์',
      faculty: 'คณะเทคโนโลยีสารสนเทศ',
      period: '2564 – 2568 (คาดว่าจะสำเร็จการศึกษา 2027)',
      status: 'ชั้นปีที่ 4 (Current 4th Year Student)',
      gpa: '3.56',
      highlights: [
        'ผลการเรียนสะสมระดับดีเยี่ยม GPA 3.56',
        'โครงงานหลัก: ระบบเว็บแอปพลิเคชัน Full-Stack (Car-Parking)',
        'วิชาเน้นหนัก: Web Application Development, Database Systems, Software Engineering, AI & Data Structures',
      ]
    }
  ];

  const experience = [
    {
      role: 'IT Support Intern (นักศึกษาฝึกงานด้านเทคโนโลยีสารสนเทศ)',
      company: 'วิทยาลัยไทยบริหารธุรกิจ (Thai Business Administration Technological College)',
      period: '2562 – 2563',
      location: 'กรุงเทพมหานคร',
      duties: [
        'ให้การสนับสนุนและแก้ไขปัญหาด้านเทคโนโลยีสารสนเทศ (Hardware, Software, Network) แก่ผู้ใช้งานภายในองค์กร',
        'ดูแล ซ่อมบำรุง และตั้งค่าคอมพิวเตอร์และอุปกรณ์ IT ประจำห้องปฏิบัติการและสำนักงาน',
        'สนับสนุนการดำเนินงานด้านระบบเทคโนโลยีสารสนเทศและโครงข่ายคอมพิวเตอร์',
        'ฝึกฝนทักษะการประสานงาน การสื่อสารกับผู้ใช้งานจริง และการแก้ปัญหาเฉพาะหน้าภายใต้แรงกดดัน'
      ]
    }
  ];

  const certificates = [
    {
      title: 'Huawei Cloud Developer Certification – HCCDA-AI',
      issuer: 'Huawei Cloud',
      validity: 'Valid Until: 21 July 2029',
      image: './certs/4.jpg',
      badge: 'Professional AI Credential',
      desc: 'ผ่านการทดสอบทักษะการพัฒนา AI บน Huawei Cloud ครอบคลุม ModelArts, Computer Vision, NLP และ AI Service Architecture'
    },
    {
      title: 'Insights from Data and AI',
      issuer: 'Code.org',
      validity: 'Lifetime Credential',
      image: './certs/83.jpg',
      badge: 'Data & AI Foundations',
      desc: 'การทำความเข้าใจโครงสร้างข้อมูล การวิเคราะห์ข้อมูลเชิงลึก และพื้นฐานระบบปัญญาประดิษฐ์'
    },
    {
      title: 'Sripatum IT & Computer Science Portfolio Accreditations',
      issuer: 'SPU Faculty of Information Technology',
      validity: '25+ Certified Workshop Modules',
      image: null,
      badge: '25+ Certificates',
      desc: 'ชุดใบรับรองการผ่านการอบรมเชิงปฏิบัติการด้านการเขียนโปรแกรม, สถาปัตยกรรมซอฟต์แวร์, และระบบฐานข้อมูล'
    }
  ];

  return (
    <section id="experience" className="py-20 relative bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ประวัติและการศึกษา (Experience & Education)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            เส้นทางการเรียนรู้และประสบการณ์การทำงาน
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            ผสมผสานวิชาการระดับมหาวิทยาลัย ประสบการณ์หน้างานจริง และการรับรองมาตรฐานสากล
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Education (7 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-lg">
              <GraduationCap className="w-5 h-5" />
              <span>ประวัติด้านการศึกษา (Education)</span>
            </div>

            {education.map((edu, index) => (
              <div
                key={index}
                className="glass-panel p-6 sm:p-7 rounded-2xl border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-all"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">{edu.institution}</h3>
                    <p className="text-sm text-cyan-400 font-medium mt-0.5">{edu.faculty}</p>
                    <p className="text-xs text-slate-300 mt-1">{edu.degree}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 rounded-lg text-xs font-mono font-bold bg-cyan-500 text-slate-950">
                      GPA {edu.gpa}
                    </span>
                    <div className="text-[11px] font-mono text-slate-400 mt-1">{edu.period}</div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                  <span>{edu.status}</span>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  {edu.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Experience (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-lg">
              <Briefcase className="w-5 h-5" />
              <span>ประสบการณ์การทำงาน (Internship Experience)</span>
            </div>

            {experience.map((exp, index) => (
              <div
                key={index}
                className="glass-panel p-6 sm:p-7 rounded-2xl border border-slate-800 space-y-4 hover:border-blue-500/40 transition-all"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                    <p className="text-sm text-blue-400 font-medium mt-0.5">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                      <Calendar className="w-3 h-3 text-blue-400" />
                      <span>{exp.period}</span>
                    </span>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  {exp.duties.map((duty, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <ChevronRight className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{duty}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Certificates Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-lg">
              <Award className="w-5 h-5" />
              <span>ใบประกาศนียบัตรและการรับรอง (Certifications)</span>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Verified Credentials
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-purple-500/10 border border-purple-500/30 text-purple-300">
                      {cert.badge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">{cert.issuer}</span>
                  </div>

                  <h4 className="font-bold text-sm sm:text-base text-white group-hover:text-purple-300 transition-colors">
                    {cert.title}
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {cert.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{cert.validity}</span>
                  </span>

                  {cert.image && (
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-purple-300 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>ดูภาพ</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Certificate Image Preview Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-2xl w-full bg-slate-900 border border-purple-500/40 rounded-2xl p-4 sm:p-6 overflow-hidden space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-sm sm:text-base">
                {selectedCert.title}
              </h3>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center border border-slate-800 max-h-[70vh]">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
            <div className="text-right">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white transition-colors"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
