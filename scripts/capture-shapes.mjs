import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

await fs.mkdir('artifacts/rebuilt', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(process.argv[2] || 'http://localhost:8080/proworks/', { waitUntil: 'domcontentloaded' });
  await page.locator('.page-loader').waitFor({ state: 'detached' });
  const names = ['SAKURA', 'CHO', 'BARA', 'UMA', 'OUGI', 'KOKORO', 'FUJI'];
  const selected = process.argv[3] ? process.argv[3].split(',').map(Number) : names.map((_, index) => index);
  for (const i of selected) {
    if (i) {
      await page.locator('.shape-dots button').nth(i).click();
      await page.locator('.shape-english').filter({ hasText: names[i] }).waitFor();
    }
    await page.waitForFunction(index => {
      const canvas = document.querySelector('canvas');
      return canvas?.dataset.form === String(index) && canvas?.dataset.phase === 'holding';
    }, i, { timeout: 45000 });
    if ((await page.locator('.hero').getAttribute('class')).includes('has-fallback')) throw new Error(`WebGL failed while capturing ${names[i]}`);
    if (i === 0) await page.screenshot({ path: 'artifacts/rebuilt/desktop.png', fullPage: true });
    await page.screenshot({ path: `artifacts/rebuilt/${names[i].toLowerCase()}.png`, clip: { x: 480, y: 90, width: 920, height: 700 } });
    console.log(`Captured ${names[i]}`);
  }
  console.log(await page.locator('.shape-name p').evaluate(e => ({ text: e.textContent, font: getComputedStyle(e).fontFamily, size: getComputedStyle(e).fontSize })));
  console.log(JSON.stringify({ errors }));
} finally { await browser.close(); }
