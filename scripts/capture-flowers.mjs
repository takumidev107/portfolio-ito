import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

await fs.mkdir('artifacts/flowers', { recursive: true });
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded' });
  await page.locator('.page-loader').waitFor({ state: 'detached', timeout: 90000 });
  async function pose(shape, time, phase = 'holding', progress = 1) {
    await page.evaluate(detail => document.querySelector('#hero').dispatchEvent(new CustomEvent('proworks:preview', { detail })), { shape, time, phase, progress });
    await page.waitForFunction(({ shape, time, phase }) => {
      const data = document.querySelector('canvas')?.dataset;
      return data?.form === String(shape) && data?.phase === phase && data?.previewTime === String(time)
        && document.querySelectorAll('.shape-dots button')[shape]?.getAttribute('aria-pressed') === 'true';
    }, { shape, time, phase });
    await page.locator('.shape-name').evaluate(async element => {
      await Promise.all(element.getAnimations().map(animation => animation.finished));
    });
  }
  for (const [name, shape] of [['sakura', 0], ['rose', 2]]) {
    await pose(shape, 2.1);
    await page.screenshot({ path: `artifacts/flowers/${name}.png`, clip: { x: 480, y: 90, width: 920, height: 700 } });
    await page.screenshot({ path: `artifacts/flowers/${name}-desktop.png`, fullPage: true });
    await pose(shape, 5.7);
    await page.screenshot({ path: `artifacts/flowers/${name}-wind.png`, clip: { x: 480, y: 90, width: 920, height: 700 } });
    console.log(`Captured ${name}`);
  }
  await pose(2, 6, 'dissolving', .5);
  await page.screenshot({ path: 'artifacts/flowers/rose-dispersing.png', clip: { x: 480, y: 90, width: 920, height: 700 } });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [name, shape] of [['sakura', 0], ['rose', 2]]) {
    await pose(shape, 2.1);
    await page.screenshot({ path: `artifacts/flowers/${name}-mobile.png`, fullPage: true });
  }
  console.log(JSON.stringify({ errors, particles: await page.locator('canvas').getAttribute('data-particles') }));
  if (errors.length) process.exitCode = 1;
} finally { await browser.close(); }
