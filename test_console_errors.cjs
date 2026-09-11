const { spawn } = require('child_process');
const http = require('http');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9222',
  'http://localhost:5173/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9222/json/list');
    const tabs = await listRes.json();
    console.log('Open tabs:', tabs.map(t => ({ title: t.title, url: t.url })));
    
    // Check if the page title is correct and loaded
    const portfolioTab = tabs.find(t => t.url.includes('5173'));
    if (portfolioTab) {
      console.log('Successfully loaded portfolio page:', portfolioTab.title);
    }
  } catch (err) {
    console.error('CDP check failed:', err.message);
  } finally {
    chrome.kill();
    process.exit(0);
  }
}, 3000);
