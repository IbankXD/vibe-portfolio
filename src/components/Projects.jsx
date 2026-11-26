import React, { useState } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Car,
  Leaf,
  Utensils,
  Ticket,
  ShieldCheck,
  Sprout,
  Building2,
  Coins,
  Award,
  ArrowUpRight,
  CheckCircle2,
  Globe
} from 'lucide-react';
import { Github } from './SocialIcons';
import FeaturedProjectModal from './FeaturedProjectModal';
import ParkingSimulation from './ParkingSimulation';

export default function Projects() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showInlineSimulator, setShowInlineSimulator] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'ทั้งหมด (8)' },
    { id: 'web', label: 'Web & Full-Stack' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'web3', label: 'Blockchain & Web3' },
  ];

  const projectsList = [
    {
      title: 'AgriShield AI',
      subtitle: 'Explainable AI Crop Disease Diagnosis',
      category: 'ai',
      categoryLabel: 'AI & Machine Learning',
      icon: Leaf,
      description: 'ระบบผู้เชี่ยวชาญ AI วินิจฉัยโรคพืชเศรษฐกิจ 4 ชนิด (ข้าว, มะเขือเทศ, ข้าวโพด, มันฝรั่ง) ด้วย 4 Modular Specialist Models บน MobileNetV3 Large พร้อม Explainable AI (Grad-CAM) และคำแนะนำการใช้สารชีวภัณฑ์ตามแนวทาง SDG 12',
      tags: ['Python', 'MobileNetV3', 'Grad-CAM (XAI)', 'Computer Vision', 'SDG 12'],
      highlights: [
        'สถาปัตยกรรม 4 Modular Specialist Models ลดการสับสนข้ามชนิดพืช',
        'อธิบายผลการวินิจฉัยด้วย Heatmap (Grad-CAM) ให้เกษตรกรเข้าใจง่าย',
        'แนะนำแนวทางการใช้สารชีวภัณฑ์ที่เป็นมิตรต่อสิ่งแวดล้อม'
      ],
      github: 'https://github.com/IbankXD/Agrishield',
      liveDemo: null,
      badge: 'AI System',
      badgeStyle: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/25 text-emerald-700 dark:text-emerald-300'
    },
    {
      title: 'CookingByMe',
      subtitle: 'Smart Recipe & Kitchen Assistant',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      icon: Utensils,
      description: 'เว็บแอปพลิเคชันจัดการสูตรอาหารอัจฉริยะที่ช่วยตอบโจทย์ "มีของในตู้เย็นแค่นี้ ทำอะไรกินได้บ้าง?" พร้อมโหมดช่วยทำอาหารแบบโฟกัสทีละขั้นตอน (Step-by-Step) และนาฬิกาจับเวลาในครัว',
      tags: ['React 19', 'Vite 7', 'React Router v7', 'Bootstrap 5', 'GitHub Pages'],
      highlights: [
        'ค้นหาและจับคู่เมนูอาหารจากวัตถุดิบที่มีอยู่จริงในตู้เย็น',
        'โหมด Cooking Mode โฟกัสทีละขั้นตอนพร้อม Timer ในตัว',
        'พัฒนาด้วย React 19.2 และ Vite 7.1 พร้อม Deploy อัตโนมัติ'
      ],
      github: 'https://github.com/IbankXD/CookingByMe',
      liveDemo: 'https://ibankxd.github.io/CookingByMe/',
      badge: 'Live Demo · React 19',
      badgeStyle: 'bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/25 text-sky-700 dark:text-sky-300'
    },
    {
      title: 'TicketChain',
      subtitle: 'Blockchain Concert Ticketing DApp',
      category: 'web3',
      categoryLabel: 'Blockchain & Web3',
      icon: Ticket,
      description: 'ระบบจำหน่ายและจัดการตั๋วคอนเสิร์ตบน Ethereum Blockchain (Sepolia Testnet) ป้องกันตั๋วปลอมและการโก่งราคาด้วย Smart Contract ที่ตรวจสอบย้อนหลังได้บน Etherscan',
      tags: ['Solidity', 'Ethereum Sepolia', 'Web3 / ABI', 'JavaScript', 'Smart Contract'],
      highlights: [
        'Deploy Smart Contract จริงบนเครือข่าย Ethereum Sepolia Testnet',
        'ป้องกันการปลอมแปลงบัตรและตรวจสอบความเป็นเจ้าของบนบล็อกเชน',
        'เปิดใช้งานจริงผ่าน GitHub Pages เชื่อมต่อ Wallet ได้ทันที'
      ],
      github: 'https://github.com/IbankXD/csi301-ticketchain',
      liveDemo: 'https://ibankxd.github.io/csi301-ticketchain/',
      badge: 'Live DApp · Sepolia',
      badgeStyle: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300'
    },
    {
      title: 'DigitalWork — Freelance Escrow',
      subtitle: 'Decentralized Freelance Escrow Contract',
      category: 'web3',
      categoryLabel: 'Blockchain & Web3',
      icon: ShieldCheck,
      description: 'ระบบจ้างงานและวางเงินประกันผลงานดิจิทัลบน Ethereum Sepolia ใช้ Smart Contract ทำหน้าที่เป็นคนกลาง (Escrow) แก้ปัญหาการเบี้ยวค่าจ้างและการส่งมอบงานไม่ตรงข้อตกลง',
      tags: ['Solidity', 'Escrow Pattern', 'Ethereum Sepolia', 'JavaScript'],
      highlights: [
        'กลไก Escrow ถือครองเงินอย่างโปร่งใสจนกว่างานจะได้รับการอนุมัติ',
        'ตรวจสอบธุรกรรมและสถานะสัญญาได้จริงบน Sepolia Etherscan',
        'ลดความเสี่ยงทั้งฝั่งผู้ว่าจ้างและฟรีแลนซ์โดยไม่ต้องพึ่งตัวกลาง'
      ],
      github: 'https://github.com/IbankXD/csi301-freelance-escrow',
      liveDemo: 'https://ibankxd.github.io/csi301-freelance-escrow/',
      badge: 'Live DApp · Escrow',
      badgeStyle: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300'
    },
    {
      title: 'GreenFarm Supply Chain DApp',
      subtitle: 'Agricultural Traceability on Blockchain',
      category: 'web3',
      categoryLabel: 'Blockchain & Web3',
      icon: Sprout,
      description: 'Serverless DApp สำหรับบันทึกและตรวจสอบย้อนกลับสินค้าเกษตรตลอดห่วงโซ่อุปทาน ตั้งแต่แหล่งที่มา การเก็บเกี่ยว การขนส่ง ไปจนถึงมือผู้บริโภคบน Ethereum Sepolia',
      tags: ['Solidity', 'Supply Chain', 'Serverless DApp', 'Ethereum Sepolia'],
      highlights: [
        'บันทึกข้อมูลแหล่งที่มาและการขนส่งแบบ Immutable ป้องกันการแก้ไขย้อนหลัง',
        'ตรวจสอบเส้นทางสินค้าเกษตรได้ครบทุกขั้นตอนบนบล็อกเชน',
        'เปิดให้ทดลองใช้งานจริงผ่าน Live Web Application บน GitHub Pages'
      ],
      github: 'https://github.com/IbankXD/csi301-greenfarm-dapp',
      liveDemo: 'https://ibankxd.github.io/csi301-greenfarm-dapp/',
      badge: 'Live DApp · Traceability',
      badgeStyle: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/25 text-emerald-700 dark:text-emerald-300'
    },
    {
      title: 'SmartLiving Property Rental',
      subtitle: 'Smart Property Rental & Deposit DApp',
      category: 'web3',
      categoryLabel: 'Blockchain & Web3',
      icon: Building2,
      description: 'ระบบสัญญาเช่าอสังหาริมทรัพย์และบริหารจัดการเงินมัดจำอัตโนมัติด้วย Smart Contract ลดข้อพิพาทระหว่างผู้ให้เช่าและผู้เช่า พร้อมบันทึกเงื่อนไขบนบล็อกเชน',
      tags: ['Solidity', 'Contract ABI', 'Web3', 'Ethereum Sepolia'],
      highlights: [
        'จัดการสัญญาเช่าและการคืนเงินมัดจำด้วยเงื่อนไขใน Smart Contract',
        'เชื่อมต่อ ABI และหน้าเว็บอินเทอร์เฟซสำหรับทำธุรกรรมโดยตรง',
        'เพิ่มความโปร่งใสในการบริหารสัญญาเช่าอสังหาริมทรัพย์'
      ],
      github: 'https://github.com/IbankXD/csi301-smartproperty-rental',
      liveDemo: 'https://ibankxd.github.io/csi301-smartproperty-rental/',
      badge: 'Live DApp · Rental',
      badgeStyle: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300'
    },
    {
      title: 'InnovateFund Crowdfunding',
      subtitle: 'Decentralized Crowdfunding DApp',
      category: 'web3',
      categoryLabel: 'Blockchain & Web3',
      icon: Coins,
      description: 'แพลตฟอร์มระดมทุนออนไลน์แบบกระจายศูนย์ด้วย Smart Contract จัดการเป้าหมายการระดมทุน การติดตามยอดบริจาค และการคืนเงินอัตโนมัติหากไม่ถึงเป้าอย่างโปร่งใส',
      tags: ['Solidity', 'Crowdfunding', 'Web3', 'Ethereum Sepolia'],
      highlights: [
        'สร้างแคมเปญระดมทุนพร้อมกำหนดเป้าหมายและระยะเวลาบนบล็อกเชน',
        'กลไกถอนเงินและคืนเงิน (Refund) อัตโนมัติตามเงื่อนไข Smart Contract',
        'ตรวจสอบยอดระดมทุนและธุรกรรมได้แบบเปิดเผย'
      ],
      github: 'https://github.com/IbankXD/csi301-innovatefund-crowdfunding',
      liveDemo: 'https://ibankxd.github.io/csi301-innovatefund-crowdfunding/',
      badge: 'Live DApp · DeFi',
      badgeStyle: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300'
    },
    {
      title: 'SkillTrust Certificate',
      subtitle: 'Blockchain Certificate Verification DApp',
      category: 'web3',
      categoryLabel: 'Blockchain & Web3',
      icon: Award,
      description: 'ระบบออกและตรวจสอบความถูกต้องของใบประกาศนียบัตรบนบล็อกเชน ป้องกันการปลอมแปลงวุฒิการศึกษาและใบรับรองทักษะ พร้อมยืนยันตัวตนผู้ออกเอกสารได้ทันที',
      tags: ['Solidity', 'Verification', 'Web3', 'Ethereum Sepolia'],
      highlights: [
        'ออกใบรับรองดิจิทัลที่บันทึกลายเซ็นและแฮชบน Smart Contract',
        'ตรวจสอบความถูกต้องของใบรับรองได้ทันทีโดยไม่พึ่งฐานข้อมูลกลาง',
        'ลดปัญหาการปลอมแปลงเอกสารสำคัญและวุฒิการศึกษา'
      ],
      github: 'https://github.com/IbankXD/csi301-skilltrust-certificate',
      liveDemo: 'https://ibankxd.github.io/csi301-skilltrust-certificate/',
      badge: 'Live DApp · Verify',
      badgeStyle: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300'
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsList
    : projectsList.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 border border-sky-200/80 dark:border-sky-500/20 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>ผลงานและโปรเจกต์ (Projects &amp; Case Studies)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-50">
            ผลงานที่ลงมือพัฒนาจริงบน GitHub
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            รวบรวมโปรเจกต์ล่าสุดทั้งด้าน Full-Stack Web, Explainable AI และ Blockchain DApps พร้อมลิงก์ Live Demo ให้ทดลองใช้งานจริง
          </p>
        </div>

        {/* 1. Featured Project Showcase Card */}
        <div className="calm-card rounded-3xl p-6 sm:p-8 lg:p-10 mb-16 border-sky-200/90 dark:border-sky-500/25">
          
          {/* Featured Tag Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950 font-semibold text-xs tracking-wide uppercase">
              <Car className="w-3.5 h-3.5" />
              <span>Featured Project · Case Study 6 มิติ</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Live Demo &amp; Interactive Simulator</span>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Narrative */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                  Smart Parking &amp; Reservation System
                </h3>
                <p className="text-sm font-mono text-sky-600 dark:text-sky-400 mt-1">
                  ระบบบริหารจัดการและจองช่องจอดรถอัจฉริยะ (Car-Parking)
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                เว็บแอปพลิเคชัน Full Stack สำหรับบริหารลานจอดรถในมหาวิทยาลัยและอาคารสถานที่ 
                ช่วยให้ผู้ใช้ตรวจสอบสถานะช่องจอดแบบ Real-Time ผ่านผังลานจอด (Visual Grid Map), 
                จองช่องจอดล่วงหน้า และใช้บัตรจอดรถดิจิทัล QR Code สำหรับสแกนเข้า-ออก
              </p>

              {/* 4 Compact Summary Boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl calm-surface-subtle">
                  <div className="text-rose-600 dark:text-rose-400 font-semibold mb-1">Problem</div>
                  <div className="text-slate-600 dark:text-slate-300">วนหาที่จอดเฉลี่ย 20 นาที ไร้ข้อมูลช่องว่างแบบสด</div>
                </div>
                <div className="p-3.5 rounded-xl calm-surface-subtle">
                  <div className="text-emerald-600 dark:text-emerald-400 font-semibold mb-1">Solution</div>
                  <div className="text-slate-600 dark:text-slate-300">ผังช่องจอดเรียลไทม์ + จองล่วงหน้า + QR Pass</div>
                </div>
                <div className="p-3.5 rounded-xl calm-surface-subtle">
                  <div className="text-sky-600 dark:text-sky-400 font-semibold mb-1">Role</div>
                  <div className="text-slate-600 dark:text-slate-300">Full-Stack Lead Dev (15+ React Screens &amp; State)</div>
                </div>
                <div className="p-3.5 rounded-xl calm-surface-subtle">
                  <div className="text-indigo-600 dark:text-indigo-400 font-semibold mb-1">Outcome</div>
                  <div className="text-slate-600 dark:text-slate-300">ลดเวลาหาที่จอดลง 65% และลดการใช้บัตรกระดาษ</div>
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['React', 'Vite', 'Node.js', 'Express', 'Tailwind CSS', 'QR Pass'].map((tech, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-xs bg-sky-50 dark:bg-sky-500/10 border border-sky-200/80 dark:border-sky-500/20 text-sky-700 dark:text-sky-300 font-mono">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href="https://ibankxd.github.io/car-parking/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
                >
                  <Globe className="w-4 h-4" />
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold calm-card hover:border-sky-400 dark:hover:border-sky-500/50 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <span>Case Study 6 มิติ</span>
                </button>

                <button
                  onClick={() => setShowInlineSimulator(!showInlineSimulator)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold calm-card hover:border-sky-400 dark:hover:border-sky-500/50 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <Car className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span>{showInlineSimulator ? 'ซ่อนการจำลอง' : 'Mini Simulator'}</span>
                </button>

                <a
                  href="https://github.com/IbankXD/car-parking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold calm-card hover:border-slate-400 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Right Column: Clean Dashboard Preview */}
            <div className="lg:col-span-5">
              <div className="calm-surface-subtle rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-sky-600 dark:text-sky-400 font-medium">
                    <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                    <span>CAR-PARKING PREVIEW</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">v1.2</span>
                </div>

                <div className="aspect-video bg-slate-50 dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">Zone A · Floor 1</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-mono font-semibold">Available: 6 / 8</span>
                  </div>

                  {/* Visual mini-map slots */}
                  <div className="grid grid-cols-4 gap-2 my-auto">
                    {['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4'].map((spot, idx) => (
                      <div
                        key={idx}
                        className={`p-2 rounded-lg text-center font-mono text-[11px] font-semibold border ${
                          idx === 1 || idx === 6
                            ? 'bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300'
                            : 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {spot}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-2">
                    <span>Active Vehicle Pass</span>
                    <span className="text-sky-600 dark:text-sky-400 font-mono font-medium">1กข-8899</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                  เปิดใช้งานจริงผ่านปุ่ม "Live Demo" หรือทดสอบจองผ่าน "Mini Simulator"
                </p>
              </div>
            </div>

          </div>

          {/* Inline Simulator */}
          {showInlineSimulator && (
            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
              <ParkingSimulation />
            </div>
          )}

        </div>

        {/* Filter Bar for Latest GitHub Projects */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              โปรเจกต์ล่าสุดจาก GitHub
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              อัปเดตผลงานจริงจาก github.com/IbankXD
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950 font-semibold'
                    : 'calm-card text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Latest Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <div
                key={idx}
                className="calm-card calm-card-hover rounded-2xl p-6 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          {project.categoryLabel}
                        </span>
                        <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                          {project.title}
                        </h4>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-medium border shrink-0 ${project.badgeStyle}`}>
                      {project.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="calm-surface-subtle p-3.5 rounded-xl space-y-1.5">
                    {project.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((t, tIdx) => (
                      <span key={tIdx} className="px-2.5 py-0.5 rounded-md text-[11px] calm-surface-subtle text-slate-600 dark:text-slate-300 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Links */}
                <div className="pt-4 mt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-500/25 transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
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
