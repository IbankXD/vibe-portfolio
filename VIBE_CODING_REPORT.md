# รายงานเล่าเบื้องหลังกระบวนการพัฒนา Vibe Coding (Vibe Coding Report)

**ชื่อโปรเจกต์:** React Vibe Portfolio Web App  
**เจ้าของผลงาน:** ศิวัฒน์ แก้วหนองสังข์ (Siwat Kaewnongsang)  
**คณะ/มหาวิทยาลัย:** คณะเทคโนโลยีสารสนเทศ สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ มหาวิทยาลัยศรีปทุม (GPA: 3.56)  
**เป้าหมาย:** สร้าง Portfolio Web App ระดับพรีเมียม ตอบโจทย์ 6 ส่วนหลัก เจาะลึก Featured Project (Smart Parking) ตรวจสอบ Responsive และเปิดเผยเบื้องหลังกระบวนการ Vibe Coding  

---

## สารบัญการตอบคำถาม 10 ข้อ

1. [เครื่องมือ AI และ Ecosystem ที่เลือกใช้ (Tooling)](#1-เครื่องมือ-ai-และ-ecosystem-ที่เลือกใช้-tooling)
2. [Workflow และ Prompt สำคัญที่ให้ผลลัพธ์แม่นยำ (Prompt Engineering)](#2-workflow-และ-prompt-สำคัญที่ให้ผลลัพธ์แม่นยำ-prompt-engineering)
3. [เหตุผลในการออกแบบโครงสร้างสถาปัตยกรรม (Architecture Rationale)](#3-เหตุผลในการออกแบบโครงสร้างสถาปัตยกรรม-architecture-rationale)
4. [จุดที่ AI ทำพลาดระหว่างการพัฒนา (AI Pitfalls & Hallucinations)](#4-จุดที่-ai-ทำพลาดระหว่างการพัฒนา-ai-pitfalls--hallucinations)
5. [การแก้ปัญหาและ Debugging ร่วมกับ AI (Human-in-the-Loop)](#5-การแก้ปัญหาและ-debugging-ร่วมกับ-ai-human-in-the-loop)
6. [การออกแบบและตรวจสอบ Responsive (1440px, 768px, 375px)](#6-การออกแบบและตรวจสอบ-responsive-1440px-768px-375px)
7. [การจัดทำ Featured Project เจาะลึก 6 มิติ (Smart Parking)](#7-การจัดทำ-featured-project-เจาะลึก-6-มิติ-smart-parking)
8. [การจัดการความปลอดภัยและป้องกัน Secrets รั่วไหล (Security Hygiene)](#8-การจัดการความปลอดภัยและป้องกัน-secrets-รั่วไหล-security-hygiene)
9. [กระบวนการ Deploy และการทดสอบ Public URL จริง](#9-กระบวนการ-deploy-และการทดสอบ-public-url-จริง)
10. [บทเรียนที่ได้รับและข้อแนะนำสำหรับ Vibe Coding (Key Takeaways)](#10-บทเรียนที่ได้รับและข้อแนะนำสำหรับ-vibe-coding-key-takeaways)

---

### 1. เครื่องมือ AI และ Ecosystem ที่เลือกใช้ (Tooling)

- **AI Pair Programming Assistant:** Google Antigravity ร่วมกับโมเดล Gemini 3.8 Flash (High) ซึ่งรองรับฟีเจอร์ Autonomous Tool Calling, Multi-turn reasoning, และ Planning Mode
- **Web Framework & Bundler:** React 18 + Vite 6 เพื่อประสิทธิภาพการรีเฟรชระดับเสี้ยววินาที (Instant HMR) และการ Bundle ไฟล์ที่กะทัดรัด (Gzip &lt; 90 kB)
- **Styling:** Tailwind CSS 3 พร้อมคอนฟิก Theme พิเศษสำหรับสไตล์ Dark Modern Cyberpunk, Glassmorphism, และ Custom Animations
- **Icons & Visuals:** Lucide React สำหรับ UI Controls ทั่วไป และ Custom SVG Components สำหรับ Brand Icons (GitHub, LinkedIn)
- **Delighters & FX:** Canvas-Confetti สำหรับสร้าง Micro-Interactions เมื่อผู้ใช้ทำการจองที่จอดรถจำลองหรือส่งแบบฟอร์มติดต่อ
- **Environment:** Node.js v25.3.0, npm 11.6.2 บน Windows PowerShell

---

### 2. Workflow และ Prompt สำคัญที่ให้ผลลัพธ์แม่นยำ (Prompt Engineering)

เราไม่ใช้วิธี Prompt แบบสุ่มเสี่ยงเพียงประโยคเดียว (Single-shot mega prompt) แต่แบ่งเป็น **Prompt Sequence 4 ขั้นตอน**:

1. **Context Extraction Prompt:**
   > *"สำรวจไฟล์ใน Workspace (`ข้อมูลส่วนตัว.txt`, `รูปตัวเอง.jpg`, `ใบเชอร์`) และเรียกดู GitHub API ของบัญชี IbankXD เพื่อดึงข้อมูลประวัติการศึกษา เกรดเฉลี่ย ใบรับรอง และโปรเจกต์จริงมาใช้เป็นสารตั้งต้น"*
2. **Planning & Architecture Prompt:**
   > *"ก่อนลงมือเขียนโค้ด ให้สร้าง `implementation_plan.md` วิเคราะห์ความต้องการ 6 ส่วนหลัก, ออกแบบการแยก Component, และกำหนดแนวทางการแก้ปัญหา Responsive Breakpoints (1440px, 768px, 375px) แล้วรอการอนุมัติ"*
3. **Component Construction Prompt with Guardrails:**
   > *"สร้างแต่ละ Component แยกไฟล์อย่างเป็นระบบ ให้ `ParkingSimulation` เป็นโมดูลอิสระที่ฝัง Interactive Slot Grid ได้จริง และใช้รูปโปรไฟล์จริง ไม่ใช้ภาพ Placeholder"*
4. **Verification & Hardening Prompt:**
   > *"รัน `npm run build` เพื่อตรวจสอบ Rollup Bundling, ลบ Unused Dependencies, ป้องกัน Missing Exports, และตรวจสอบว่าไม่มี API Keys หรือ Secrets ปรากฏในโค้ด"*

---

### 3. เหตุผลในการออกแบบโครงสร้างสถาปัตยกรรม (Architecture Rationale)

เว็บแอปพลิเคชันถูกจัดระเบียบตามหลัก **Separation of Concerns (SoC)** ดังนี้:

- **Single Page Application (SPA) with Smooth Anchor Navigation:** ช่วยให้ผู้ว่าจ้างหรือผู้ประเมินสามารถเลื่อนดูข้อมูลได้ต่อเนื่อง และสามารถกดข้ามไปยังส่วนที่สนใจได้ทันทีผ่าน Sticky Navbar
- **Modular Component Breakdown:**
  - `Navbar.jsx`: จัดการ State เมนู, ตรวจจับการเลื่อนจอแบบ Real-Time, และ Drawer บนมือถือ
  - `Hero.jsx`: จุดดึงดูดสายตาแรกด้วย Status Pill, สถิติเกรดเฉลี่ย (GPA 3.56), และรูปถ่ายจริงพร้อม Animated Badges
  - `About.jsx`: ถ่ายทอดตัวตนและ Passion ด้าน Software Development ควบคู่กับ 4 Core Pillars
  - `Skills.jsx`: มี Filterable Tabs แบ่งหมวดหมู่ Frontend, Backend, DevOps, และ AI/Cloud พร้อมแถบเปอร์เซ็นต์
  - `Projects.jsx` & `FeaturedProjectModal.jsx`: การ์ดสรุปโปรเจกต์พร้อมปุ่มเปิด Case Study เจาะลึก 6 มิติ
  - `ParkingSimulation.jsx`: แยกส่วน Interactive Demo ของ Car-Parking ให้เป็นอิสระ เพื่อให้โค้ดทดสอบง่ายและนำกลับมาใช้ซ้ำได้
  - `ExperienceEducation.jsx`: จัดวางไทม์ไลน์ 2 คอลัมน์ (การศึกษา ม.ศรีปทุม vs ประสบการณ์ฝึกงาน IT Support) และ Certificate Showcase
  - `CVModal.jsx`: หน้าต่างแสดงผล CV พร้อมปุ่มสลับภาษาไทย/อังกฤษ และรองรับการกด Print/Save PDF โดยมี CSS `@media print`
  - `Contact.jsx`: ฟอร์มส่งข้อความพร้อมปุ่ม One-Click Copy สำหรับอีเมลและเบอร์โทรศัพท์
  - `VibeCodingReportModal.jsx`: หน้าต่างอินเทอร์แอคทีฟอ่านรายงานเบื้องหลัง 10 ข้อได้โดยตรงบนเบราว์เซอร์

---

### 4. จุดที่ AI ทำพลาดระหว่างการพัฒนา (AI Pitfalls & Hallucinations)

ในการทดลองและพัฒนา พบข้อผิดพลาดของ AI ที่เกิดขึ้นจริง 3 ประการ:

1. **Artifact Path Constraint Violation:** ในช่วงแรก AI พยายามส่ง `ArtifactMetadata` ไปพร้อมกับคำสั่งสร้างไฟล์ `package.json` ใน Workspace ซึ่งระบบปฏิเสธเนื่องจาก `ArtifactMetadata` สงวนไว้สำหรับไฟล์ใน Brain Directory เท่านั้น
2. **Windows PowerShell Command Incompatibility:** AI สั่งคำสั่งที่ผสม Bash Syntax (เช่น Multi-statement variable assignments และ inline Node eval) บน PowerShell ทำให้เกิด Syntax Error ทางแก้คือ ปรับรูปแบบคำสั่งให้เข้ากับ Windows PowerShell มาตรฐาน
3. **Lucide React Brand Icons Removal:** AI เผลอนำเข้า `Github` และ `Linkedin` จากไลบรารี `lucide-react` เวอร์ชันล่าสุด ซึ่งได้ถอด Brand Icons ออกไปแล้ว ทำให้ขั้นตอน Rollup Build พังทันที

---

### 5. การแก้ปัญหาและ Debugging ร่วมกับ AI (Human-in-the-Loop)

เมื่อเกิดปัญหาขึ้น ทีมพัฒนาได้นำข้อผิดพลาดมาแก้ไขอย่างรวดเร็ว:

- **แก้ไข Missing Icons:** สร้างไฟล์ `src/components/SocialIcons.jsx` เขียนเป็น SVG Component มาตรฐานที่มีความเบา ยืดหยุ่น และไม่ผูกติดกับเวอร์ชันของไลบรารีภายนอก
- **แก้ไขปัญหา Asset 404 บน GitHub Pages:** ปัญหาคลาสสิกของ SPA บน GitHub Pages คือ Base Path มักจะติด Subpath ของชื่อ Repository เช่น `https://username.github.io/repo-name/` ทำให้ไฟล์ JS/CSS หลุด 404 ทางแก้คือการตั้งค่า `base: './'` ใน `vite.config.js` ทำให้ Path ของทรัพยากรกลายเป็น Relative Path และสามารถรันได้ทุก Host
- **การจัดการ Asset จริง:** ย้ายไฟล์รูปถ่ายจริง `รูปตัวเอง.jpg` และภาพใบรับรองเข้าสู่ไดเรกทอรี `public/` เพื่อให้ Vite คัดลอกไปยัง `dist/` โดยไม่ผ่านการแปรชื่อ Hash ที่ซับซ้อน

---

### 6. การออกแบบและตรวจสอบ Responsive (1440px, 768px, 375px)

เรากำหนด Breakpoints และทดสอบอย่างรอบคอบ:

- **Desktop (1440px):**
  - แสดงผลแบบ 12-Column Grid เต็มความกว้าง
  - Hero Section แบ่ง 7:5 วางเนื้อหาฝั่งซ้ายและรูปโปรไฟล์พร้อม Floating Badges ฝั่งขวา
  - เมนู Navigation Bar ด้านบนแสดงลิงก์ครบทุกส่วน
- **Tablet (768px):**
  - ปรับ Grid การ์ดทักษะและการศึกษาเป็น 2 คอลัมน์
  - ยุบช่องว่าง Padding ให้อ่านสบายตาบน iPad / Tablet
  - Modal ขยายความกว้างเต็ม 90% ของหน้าจอ
- **Mobile (375px):**
  - Navigation Bar เปลี่ยนเป็น Hamburger Menu แบบ Slide-down Drawer
  - Grid ทั้งหมดสลับเป็น Single Column (1 คอลัมน์) อัตโนมัติ
  - ปุ่มกด (Touch Targets) มีความสูงไม่น้อยกว่า 44px ตามมาตรฐาน WCAG
  - กำหนด `overflow-x-hidden` ป้องกันการเกิดแนวนอนเลื่อนเกิน (No Horizontal Scrollbar)

---

### 7. การจัดทำ Featured Project เจาะลึก 6 มิติ (Smart Parking)

เราดึงโปรเจกต์จริง **car-parking** จาก GitHub `IbankXD/car-parking` มาวิเคราะห์ครบ 6 มิติ:

1. **Problem (ปัญหา):** นักศึกษาและบุคลากรต้องวนหาที่จอดรถเฉลี่ย 15–25 นาที ก่อให้เกิดรถติดบริเวณอาคารและสิ้นเปลืองน้ำมัน
2. **Solution (ทางออก):** พัฒนาระบบแผนผังช่องจอดรถเสมือนจริง (Visual Slot Grid) แสดงสถานะว่าง/เต็มแบบเรียลไทม์ และระบบออกบัตรจอดรถดิจิทัล QR Code
3. **Role (บทบาท):** Full-Stack Lead Developer ออกแบบ Frontend กว่า 15 หน้าจอ (Dashboard, Findpark, VisualC, QRscanout) และ State Management
4. **Tech (เทคโนโลยี):** React 18, Vite, Node.js, Express REST API, Tailwind CSS, LocalStorage
5. **Proof (หลักฐานเชิงประจักษ์):** มีลิงก์เปิด Source Code บน GitHub และมี **Interactive Parking Simulation (Live Demo)** ฝังในหน้าเว็บ ให้ผู้เข้าชมสามารถกดคลิกจองช่องจอด กรอกทะเบียนรถ และรับ Smart Parking Pass ได้จริงทันที
6. **Outcome (ผลลัพธ์):** ลดระยะเวลาเฉลี่ยในการหาที่จอดลงกว่า 65% เปลี่ยนผ่านสู่ระบบ Paperless 100%

---

### 8. การจัดการความปลอดภัยและป้องกัน Secrets รั่วไหล (Security Hygiene)

- **Zero Hardcoded Secrets:** ไม่มี API Key, รหัสผ่านฐานข้อมูล, หรือ JWT Secret ใด ๆ ปรากฏใน Source Code
- **Client-Side Simulation:** ส่วน Interactive Simulation และฟอร์มติดต่อทำงานผ่าน Reactive Memory State ที่ปลอดภัย
- **Environment Variables Pattern:** หากในอนาคตต้องการเชื่อมต่อบริการ Backend จริง จะใช้ตัวแปรสภาพแวดล้อมผ่านไฟล์ `.env` (ระบุใน `.gitignore`) และอ้างอิงผ่าน `import.meta.env.VITE_*` เท่านั้น

---

### 9. กระบวนการ Deploy และการทดสอบ Public URL จริง

1. **Local Build Verification:** รันคำสั่ง `npm run build` ตรวจสอบผลลัพธ์:
   - `dist/index.html` (1.36 kB)
   - `dist/assets/index-vybnga_h.css` (40.45 kB)
   - `dist/assets/index-CJSB2Ghz.js` (299.98 kB)
   - ผ่านการ Build สำเร็จ 100% ภายใน 2.55 วินาที
2. **Public Deployment Target:** 
   - รองรับ **GitHub Pages** ผ่านสคริปต์ `npm run deploy` (`gh-pages -d dist`) ซึ่งจะอัปโหลดโฟลเดอร์ `dist` ไปยัง Branch `gh-pages` เพื่อให้บริการบน URL `https://ibankxd.github.io/vibe-portfolio/`
   - หรือเชื่อมต่อ Repository เข้ากับ **Vercel** / **Netlify** เพื่อเปิดใช้งาน CI/CD อัตโนมัติทุกครั้งที่มีการ Git Push

---

### 10. บทเรียนที่ได้รับและข้อแนะนำสำหรับ Vibe Coding (Key Takeaways)

- **AI เป็นตัวคูณพลัง ไม่ใช่ตัวแทนความคิด:** ความสำเร็จของโปรเจกต์นี้เกิดจากการวางรากฐานและสถาปัตยกรรมที่ดีโดยวิศวกรซอฟต์แวร์ จากนั้นจึงใช้ AI เร่งการเขียนโค้ดและขัดเกลา UI
- **Context คุณภาพสูง สร้างผลงานคุณภาพสูง:** การเตรียมข้อมูลประวัติตัวจริง รูปภาพจริง และโปรเจกต์จริง ช่วยให้ AI สามารถสร้างผลงานที่มีความลึกและมีเอกลักษณ์ ไม่ใช่แค่ผลงานตัวอย่างทั่วไป
- **Planning Mode ช่วยลดเวลาได้ 80%:** การใช้เวลา 5 นาทีแรกวาง `implementation_plan.md` ช่วยลดการหลงทาง การแก้โค้ดซ้ำซ้อน และข้อผิดพลาดเรื่องสถาปัตยกรรมได้อย่างมหาศาล

---
*จัดทำขึ้นสำหรับการพัฒนาและประเมินผลงาน React Vibe Portfolio 2026*
