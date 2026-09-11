import React, { useState } from 'react';
import { 
  Code2, 
  Server, 
  Database, 
  Terminal, 
  Cpu, 
  Layout, 
  GitBranch, 
  Cloud, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'ทั้งหมด (All)' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & Database' },
    { id: 'devops', label: 'DevOps & Tools' },
    { id: 'ai', label: 'AI & Vibe Coding' },
  ];

  const skillsData = [
    // Frontend
    { name: 'React', category: 'frontend', level: 'เชี่ยวชาญ (Proficient)', percent: 90, icon: '⚛️', desc: 'SPA, Hooks, Context API, Component Architecture' },
    { name: 'Vite', category: 'frontend', level: 'เชี่ยวชาญ (Proficient)', percent: 90, icon: '⚡', desc: 'Next-gen Frontend Tooling, HMR, Fast Bundling' },
    { name: 'JavaScript (ES6+)', category: 'frontend', level: 'เชี่ยวชาญ (Proficient)', percent: 88, icon: '📜', desc: 'Async/Await, Promises, DOM, Functional Programming' },
    { name: 'HTML5 & CSS3', category: 'frontend', level: 'เชี่ยวชาญ (Proficient)', percent: 95, icon: '🎨', desc: 'Semantic HTML, Flexbox, Grid, Responsive Design' },
    { name: 'Tailwind CSS', category: 'frontend', level: 'เชี่ยวชาญ (Proficient)', percent: 92, icon: '🌊', desc: 'Utility-first CSS, Dark mode, Custom design tokens' },

    // Backend & DB
    { name: 'Node.js', category: 'backend', level: 'ใช้งานคล่อง (Experienced)', percent: 85, icon: '🟢', desc: 'Server runtime, Express.js REST APIs, Middleware' },
    { name: 'SQL', category: 'backend', level: 'ใช้งานคล่อง (Experienced)', percent: 82, icon: '🗄️', desc: 'Relational Database Design, Queries, Joins, Normalization' },
    { name: 'MongoDB', category: 'backend', level: 'ใช้งานคล่อง (Experienced)', percent: 80, icon: '🍃', desc: 'NoSQL, Document Schemas, CRUD operations, Aggregation' },
    { name: 'Python', category: 'backend', level: 'พื้นฐานมั่นคง (Foundational)', percent: 75, icon: '🐍', desc: 'Data handling, Scripting, AI/ML basic pipelines' },
    { name: 'RESTful API Design', category: 'backend', level: 'เชี่ยวชาญ (Proficient)', percent: 88, icon: '🔌', desc: 'Endpoint architecture, HTTP methods, JSON contract, Postman' },

    // DevOps & Tools
    { name: 'Git & GitHub', category: 'devops', level: 'เชี่ยวชาญ (Proficient)', percent: 90, icon: '🐙', desc: 'Branching strategies, PRs, Version control, GitHub Pages' },
    { name: 'Docker', category: 'devops', level: 'ใช้งานคล่อง (Experienced)', percent: 78, icon: '🐳', desc: 'Containerization, Dockerfile, Compose, Environments' },
    { name: 'Figma', category: 'devops', level: 'ใช้งานคล่อง (Experienced)', percent: 80, icon: '📐', desc: 'UI/UX Wireframing, Prototyping, Component Handoff' },
    { name: 'Linux / Terminal', category: 'devops', level: 'ใช้งานคล่อง (Experienced)', percent: 82, icon: '💻', desc: 'Bash scripting, CLI workflows, Server basic administration' },

    // AI & Cloud
    { name: 'Huawei Cloud HCCDA-AI', category: 'ai', level: 'มีใบรับรอง (Certified)', percent: 92, icon: '☁️', desc: 'Model deployment, AI workflows, Computer Vision, Cloud Services' },
    { name: 'AI Vibe Coding', category: 'ai', level: 'เชี่ยวชาญ (Proficient)', percent: 95, icon: '🤖', desc: 'AI Pair Programming, Gemini/Claude prompting, Rapid prototyping' },
    { name: 'Prompt Engineering', category: 'ai', level: 'เชี่ยวชาญ (Proficient)', percent: 90, icon: '💡', desc: 'System prompts, Code generation, Debugging workflows, LLM orchestration' },
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skillsData 
    : skillsData.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>ทักษะและความสามารถ (Skills & Tech Stack)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            เครื่องมือและเทคโนโลยีที่ใช้สร้างสรรค์ซอฟต์แวร์
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            ครอบคลุมวงจรการพัฒนาตั้งแต่ Frontend User Interface, Backend API, การจัดการฐานข้อมูล ตลอดจน AI & Cloud
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25 scale-105'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl group-hover:scale-110 transition-transform">
                      {skill.icon}
                    </span>
                    <div>
                      <h3 className="font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </h3>
                      <span className="text-[11px] font-medium text-cyan-400/90 font-mono">
                        {skill.level}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-cyan-400 transition-colors">
                    {skill.percent}%
                  </span>
                </div>
                
                <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                  {skill.desc}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden mt-4">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${skill.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills & Work Culture Highlights */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-slate-900/90 border border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="text-base font-bold text-white flex items-center justify-center md:justify-start gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>ทักษะด้านการทำงานร่วมกับผู้อื่น (Soft Skills & Workflow)</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-400">
                การสื่อสารที่มีประสิทธิภาพ, การแก้ปัญหาเชิงตรรกะ, การทำงานเป็นทีม (Agile), และความกระตือรือร้นในการเรียนรู้
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {['Critical Thinking', 'Problem Solving', 'Team Collaboration', 'Fast Learner', 'Adaptability'].map((tag, idx) => (
                <span key={idx} className="px-3 py-1 rounded-lg text-xs bg-slate-800/80 border border-slate-700 text-slate-300 font-medium">
                  ✓ {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
