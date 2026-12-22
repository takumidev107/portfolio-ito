import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

await fs.mkdir('artifacts/particles', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded' });
  await page.locator('.page-loader').waitFor({ state: 'detached', timeout: 90000 });
  async function pose(shape, phase, time, progress = 1) {
    await page.evaluate(detail => document.querySelector('#hero').dispatchEvent(new CustomEvent('proworks:preview', { detail })), { shape, phase, time, progress });
    await page.waitForFunction(({ shape, phase, time }) => {
      const data = document.querySelector('canvas')?.dataset;
      return data?.form === String(shape) && data?.phase === phase && data?.previewTime === String(time)
        && document.querySelectorAll('.shape-dots button')[shape]?.getAttribute('aria-pressed') === 'true';
    }, { shape, phase, time }, { timeout: 30000 });
    await page.locator('.shape-name').evaluate(async element => {
      await Promise.all(element.getAnimations().map(animation => animation.finished));
    });
  }
  const names = ['sakura', 'cho', 'bara', 'uma', 'ougi', 'kokoro', 'fuji'];
  for (let shape = 0; shape < 7; shape++) {
    await pose(shape, 'holding', 2.1);
    await page.screenshot({ path: `artifacts/particles/${names[shape]}.png`, clip: { x: 480, y: 90, width: 920, height: 700 } });
    console.log(`Captured ${names[shape]}`);
  }
  await pose(4, 'holding', 4.3);
  await page.screenshot({ path: 'artifacts/particles/fan-closed.png', clip: { x: 480, y: 90, width: 920, height: 700 } });
  for (const [name, shape, phase, time, progress] of [
    ['disperse', 4, 'dissolving', 6, .50],
    ['storm', 4, 'storm', 6.9, 1],
    ['reassemble', 1, 'forming', 7.4, .55],
  ]) {
    await pose(shape, phase, time, progress);
    await page.screenshot({ path: `artifacts/particles/${name}.png`, clip: { x: 480, y: 90, width: 920, height: 700 } });
  }
  await pose(0, 'holding', 2.1);
  await page.screenshot({ path: 'artifacts/particles/desktop.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await pose(0, 'holding', 2.2);
  await page.screenshot({ path: 'artifacts/particles/mobile.png', fullPage: true });
  console.log(JSON.stringify({ errors, particles: await page.locator('canvas').getAttribute('data-particles') }));
  if (errors.length) process.exitCode = 1;
} finally { await browser.close(); }
