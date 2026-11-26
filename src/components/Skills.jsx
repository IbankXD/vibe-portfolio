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
  Blocks,
  Box,
  Palette,
  FileCode2,
  Workflow,
  Brain,
  Check
} from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'ทั้งหมด' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & DB' },
    { id: 'web3', label: 'Blockchain & Web3' },
    { id: 'ai', label: 'AI & Cloud' },
    { id: 'devops', label: 'DevOps & Tools' },
  ];

  const skillsData = [
    // Frontend
    { name: 'React (v18 / v19)', category: 'frontend', level: 'Proficient', percent: 92, Icon: Code2, desc: 'SPA, Hooks, Context API, React Router v7, Modular Architecture' },
    { name: 'Vite & Modern Tooling', category: 'frontend', level: 'Proficient', percent: 90, Icon: Sparkles, desc: 'Fast HMR, Production Bundling, Static Deployment' },
    { name: 'JavaScript (ES6+)', category: 'frontend', level: 'Proficient', percent: 88, Icon: FileCode2, desc: 'Async/Await, Promises, DOM Manipulation, Functional Patterns' },
    { name: 'HTML5, CSS3 & Tailwind', category: 'frontend', level: 'Proficient', percent: 94, Icon: Layout, desc: 'Semantic HTML, Responsive Grid/Flexbox, Design Systems, Bootstrap' },

    // Backend & DB
    { name: 'Node.js & Express', category: 'backend', level: 'Experienced', percent: 85, Icon: Server, desc: 'RESTful APIs, Middleware, Server-Side Logic, Automated Tests' },
    { name: 'SQL & MongoDB', category: 'backend', level: 'Experienced', percent: 82, Icon: Database, desc: 'Relational Schema Design, Queries, NoSQL Document Modeling' },
    { name: 'Python', category: 'backend', level: 'Experienced', percent: 80, Icon: Terminal, desc: 'AI/ML Pipelines, Deep Learning Inference, Automation Scripts' },

    // Blockchain & Web3
    { name: 'Solidity & Smart Contracts', category: 'web3', level: 'Experienced', percent: 84, Icon: Blocks, desc: 'Escrow, Ticketing, Supply Chain Traceability, Rental Contracts' },
    { name: 'Ethereum Sepolia & DApps', category: 'web3', level: 'Experienced', percent: 82, Icon: Workflow, desc: 'ABI Integration, MetaMask Wallet Connect, Etherscan Verification' },

    // AI & Cloud
    { name: 'Explainable AI & CV', category: 'ai', level: 'Experienced', percent: 85, Icon: Brain, desc: 'MobileNetV3 Large, Specialist Models, Grad-CAM Visualization' },
    { name: 'Huawei Cloud HCCDA-AI', category: 'ai', level: 'Certified', percent: 92, Icon: Cloud, desc: 'Cloud AI Services, Model Deployment, Data Insights' },

    // DevOps & Tools
    { name: 'Git, GitHub & CI/CD', category: 'devops', level: 'Proficient', percent: 90, Icon: GitBranch, desc: 'GitHub Actions Workflows, Automated Testing, GitHub Pages' },
    { name: 'Docker', category: 'devops', level: 'Experienced', percent: 78, Icon: Box, desc: 'Containerization, Dockerfile, Reproducible Environments' },
    { name: 'Figma & UI/UX', category: 'devops', level: 'Experienced', percent: 82, Icon: Palette, desc: 'Wireframing, Prototyping, Accessibility & Responsive Layout' },
  ];

  const filteredSkills = activeCategory === 'all'
    ? skillsData
    : skillsData.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 border border-sky-200/80 dark:border-sky-500/20 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>ทักษะและความสามารถ (Skills &amp; Tech Stack)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-50">
            เครื่องมือและเทคโนโลยีที่ใช้พัฒนาจริง
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            ครอบคลุมตั้งแต่ Frontend, Backend, Database ไปจนถึง Explainable AI และ Blockchain Smart Contracts
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950 font-semibold'
                  : 'calm-card text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-sky-300 dark:hover:border-sky-500/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill, index) => {
            const Icon = skill.Icon;
            return (
              <div
                key={index}
                className="calm-card calm-card-hover p-5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                          {skill.name}
                        </h3>
                        <span className="text-[11px] font-medium text-sky-600 dark:text-sky-400 font-mono">
                          {skill.level}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                      {skill.percent}%
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {skill.desc}
                  </p>
                </div>

                {/* Calm Progress Bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-4">
                  <div
                    className="bg-sky-600 dark:bg-sky-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Soft Skills Strip */}
        <div className="mt-10 calm-card p-6 rounded-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                ทักษะการทำงานร่วมกับทีม (Soft Skills)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                สื่อสารชัดเจน แก้ปัญหาเป็นระบบ และพร้อมเรียนรู้เทคโนโลยีใหม่ร่วมกับทีม
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {['Critical Thinking', 'Problem Solving', 'Team Collaboration', 'Fast Learner', 'Adaptability'].map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs calm-surface-subtle text-slate-700 dark:text-slate-300 font-medium"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
