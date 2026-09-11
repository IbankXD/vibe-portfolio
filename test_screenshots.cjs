const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const targets = [
  { file: 'desktop_1440.png', width: 1440, height: 900 },
  { file: 'tablet_768.png', width: 768, height: 1024 },
  { file: 'mobile_375.png', width: 375, height: 812 },
];

for (const t of targets) {
  const outPath = path.resolve(__dirname, t.file);
  const cmd = `"${chromePath}" --headless=new --screenshot="${outPath}" --window-size=${t.width},${t.height} --virtual-time-budget=2000 http://localhost:5173/`;
  try {
    execSync(cmd, { stdio: 'inherit' });
    console.log(`Successfully generated ${t.file} (${fs.statSync(outPath).size} bytes)`);
  } catch (err) {
    console.error(`Error generating ${t.file}:`, err.message);
  }
}
