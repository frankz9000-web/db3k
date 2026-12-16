/* Screenshot verifica badge categoria su scheda Salvo Pedalino */
const fs = require('fs');
const puppeteer = require('puppeteer-core');
const path = require('path');

const BASE = process.argv[2] || 'http://localhost:4321';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(`${BASE}/atleti/salvo-pedalino/`, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 800));
  const file = 'shots/check-pedalino-categoria.png';
  await page.screenshot({ path: path.join(__dirname, '..', file) });
  console.log('OK', file);

  // card nella griglia
  await page.goto(`${BASE}/atleti/`, { waitUntil: 'networkidle2' });
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = () => {
        y += 600;
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(step, 120);
        else { window.scrollTo(0, 0); resolve(); }
      };
      step();
    });
  });
  await new Promise((r) => setTimeout(r, 1200));
  const el = await page.$('a[href="/atleti/salvo-pedalino/"]');
  const file2 = 'shots/card-salvo-pedalino.png';
  await el.screenshot({ path: path.join(__dirname, '..', file2) });
  console.log('OK', file2);
  await browser.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
