import React, { useState } from 'react';
import {
  GraduationCap,
  Briefcase,
  Award,
  Calendar,
  CheckCircle2,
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
        'ผลงานวิจัยและโครงงาน: Smart Parking, AgriShield AI (Grad-CAM), Blockchain DApps',
        'วิชาเน้นหนัก: Web Application Development, Database Systems, Blockchain & Smart Contracts, AI',
      ]
    }
  ];

  const experience = [
    {
      role: 'IT Support Intern (นักศึกษาฝึกงานด้านเทคโนโลยีสารสนเทศ)',
      company: 'วิทยาลัยไทยบริหารธุรกิจ (Thai Business Administration Technological College)',
      period: '2562 – 2563',
      duties: [
        'ให้การสนับสนุนและแก้ไขปัญหาด้านเทคโนโลยีสารสนเทศ (Hardware, Software, Network) แก่ผู้ใช้งานภายในองค์กร',
        'ดูแล ซ่อมบำรุง และตั้งค่าคอมพิวเตอร์และอุปกรณ์ IT ประจำห้องปฏิบัติการและสำนักงาน',
        'สนับสนุนการดำเนินงานด้านระบบเทคโนโลยีสารสนเทศและโครงข่ายคอมพิวเตอร์',
        'ฝึกฝนทักษะการประสานงาน การสื่อสารกับผู้ใช้งานจริง และการแก้ปัญหาเฉพาะหน้า'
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
      title: 'Sripatum IT & Computer Science Accreditations',
      issuer: 'SPU Faculty of IT',
      validity: '25+ Certified Workshop Modules',
      image: null,
      badge: '25+ Certificates',
      desc: 'ชุดใบรับรองการผ่านการอบรมเชิงปฏิบัติการด้านการเขียนโปรแกรม สถาปัตยกรรมซอฟต์แวร์ และระบบฐานข้อมูล'
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 border border-sky-200/80 dark:border-sky-500/20 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ประวัติและการศึกษา (Experience &amp; Education)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-50">
            เส้นทางการเรียนรู้และประสบการณ์
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            ผสมผสานวิชาการระดับมหาวิทยาลัย ประสบการณ์หน้างานจริง และใบรับรองมาตรฐานสากล
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-14">
          
          {/* Education */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400 font-semibold text-base">
              <GraduationCap className="w-5 h-5" />
              <span>ประวัติด้านการศึกษา (Education)</span>
            </div>

            {education.map((edu, index) => (
              <div key={index} className="calm-card p-6 sm:p-7 rounded-2xl space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{edu.institution}</h3>
                    <p className="text-sm text-sky-600 dark:text-sky-400 font-medium mt-0.5">{edu.faculty}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{edu.degree}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 rounded-lg text-xs font-mono font-bold bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950">
                      GPA {edu.gpa}
                    </span>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">{edu.period}</div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg calm-surface-subtle text-xs font-mono text-sky-700 dark:text-sky-300">
                  <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                  <span>{edu.status}</span>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                  {edu.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-semibold text-base">
              <Briefcase className="w-5 h-5" />
              <span>ประสบการณ์การทำงาน (Internship)</span>
            </div>

            {experience.map((exp, index) => (
              <div key={index} className="calm-card p-6 sm:p-7 rounded-2xl space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{exp.role}</h3>
                    <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">{exp.company}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 calm-surface-subtle px-2.5 py-1 rounded-lg">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{exp.period}</span>
                  </span>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                  {exp.duties.map((duty, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <ChevronRight className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <span>{duty}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Certificates */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold text-base">
              <Award className="w-5 h-5" />
              <span>ใบประกาศนียบัตรและการรับรอง (Certifications)</span>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Verified Credentials
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="calm-card calm-card-hover p-5 rounded-2xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300">
                      {cert.badge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{cert.issuer}</span>
                  </div>

                  <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                    {cert.title}
                  </h4>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {cert.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{cert.validity}</span>
                  </span>

                  {cert.image && (
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="px-2.5 py-1 rounded-lg calm-surface-subtle hover:border-sky-400 text-sky-700 dark:text-sky-300 text-xs flex items-center gap-1 transition-colors cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative max-w-2xl w-full bg-white dark:bg-[#162033] border border-slate-200 dark:border-slate-700 rounded-2xl p-5 sm:p-6 overflow-hidden space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                {selectedCert.title}
              </h3>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 flex items-center justify-center border border-slate-200 dark:border-slate-800 max-h-[70vh]">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
            <div className="text-right">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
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
