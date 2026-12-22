import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';

await fs.mkdir('artifacts/landing', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true,
  args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://localhost:5173/');
  await page.locator('.page-loader').waitFor({ state: 'detached', timeout: 90000 });
  // Render a stable rose without changing the production animation.
  await page.evaluate(() => document.querySelector('#hero').dispatchEvent(new CustomEvent('proworks:preview', { detail: { shape: 2, phase: 'holding', time: 2.1 } })));
  await page.waitForFunction(() => document.querySelector('canvas')?.dataset.previewTime === '2.1');
  await page.screenshot({ path: 'artifacts/landing/rose.png', clip: { x: 480, y: 90, width: 920, height: 700 } });
  // Keep fixed overlays out of individual section exports; live UI is unchanged.
  await page.addStyleTag({ content: '.site-header, .floating-contact { display: none !important; }' });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await page.locator('img').evaluateAll(items => items.forEach(image => image.loading = 'eager'));
  await page.waitForFunction(() => [...document.images].every(image => image.complete && image.naturalWidth > 0));
  for (const section of await page.locator('[data-landing-section]').all()) {
    const name = await section.getAttribute('data-landing-section');
    await section.screenshot({ path: `artifacts/landing/${name}.png`, animations: 'disabled' });
    console.log(`Captured ${name}`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  for (const name of ['concerns', 'services', 'pricing', 'about', 'explore']) {
    await page.locator(`[data-landing-section="${name}"]`).screenshot({ path: `artifacts/landing/${name}-mobile.png`, animations: 'disabled' });
  }
  const layouts = [];
  for (const width of [320, 390, 680, 768, 980, 1240, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    layouts.push(await page.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth, imagesLoaded: [...document.images].every(img => img.complete && img.naturalWidth > 0), character: document.querySelector('.about-portrait img')?.getAttribute('src') })));
  }
  await fs.writeFile('artifacts/landing/layout-checks.json', JSON.stringify({ layouts, errors }, null, 2));
  if (layouts.some(layout => layout.width !== layout.documentWidth || !layout.imagesLoaded)) throw new Error('Responsive width or image verification failed.');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://localhost:5173/contact/?area=ai');
  await page.screenshot({ path: 'artifacts/landing/contact-page-mobile.png', fullPage: true });
  console.log(JSON.stringify({ errors }));
  if (errors.length) process.exitCode = 1;
} finally { await browser.close(); }
