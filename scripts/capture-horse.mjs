import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

await fs.mkdir('artifacts/horse', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true,
  args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded' });
  await page.locator('.page-loader').waitFor({ state: 'detached', timeout: 90000 });
  async function pose(time) {
    await page.evaluate(time => document.querySelector('#hero').dispatchEvent(new CustomEvent('proworks:preview', {
      detail: { shape: 3, phase: 'holding', time, progress: 1 },
    })), time);
    await page.waitForFunction(time => document.querySelector('canvas')?.dataset.previewTime === String(time)
      && document.querySelectorAll('.shape-dots button')[3]?.getAttribute('aria-pressed') === 'true', time);
    await page.locator('.shape-name').evaluate(async element => {
      await Promise.all(element.getAnimations().map(animation => animation.finished));
    });
  }
  const stride = Math.PI * 2 / 3.2;
  for (let frame = 0; frame < 4; frame++) {
    await pose(frame / 4 * stride);
    await page.screenshot({ path: `artifacts/horse/stride-${frame + 1}.png`, clip: { x: 480, y: 90, width: 920, height: 700 } });
    console.log(`Captured stride ${frame + 1}`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await pose(stride / 4);
  await page.screenshot({ path: 'artifacts/horse/mobile.png', fullPage: true });
  console.log(JSON.stringify({ errors }));
  if (errors.length) process.exitCode = 1;
} finally { await browser.close(); }
