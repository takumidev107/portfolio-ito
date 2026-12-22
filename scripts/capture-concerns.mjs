import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';

await fs.mkdir('artifacts/concerns', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true,
  args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1253, height: 868 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(60000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://localhost:5173/');
  await page.locator('.page-loader').waitFor({ state: 'detached', timeout: 90000 });
  await page.evaluate(() => document.fonts.ready);
  // Isolate the section for comparison, without changing the live page.
  await page.addStyleTag({ content: '.site-header,.floating-contact,#hero,.landing-content>:not(#concerns),.landing-footer{display:none!important}*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}' });
  await page.locator('.site-header').waitFor({ state: 'hidden' });
  await page.evaluate(() => scrollTo(0, document.getElementById('concerns').getBoundingClientRect().top + scrollY));
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await page.screenshot({ path: 'artifacts/concerns/reference-size.png' });
  await page.screenshot({ path: 'artifacts/concerns/full-section.png', fullPage: true });
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await page.screenshot({ path: `artifacts/concerns/mobile-${width}.png`, fullPage: true });
    const state = await page.evaluate(() => {
      const title = document.querySelector('.concern-heading-english');
      return { viewport: innerWidth, documentWidth: document.documentElement.scrollWidth, titleWidth: title.scrollWidth, titleBox: title.clientWidth };
    });
    console.log(JSON.stringify(state));
  }
  console.log(JSON.stringify({ errors, items: await page.locator('.concern-item').count() }));
  if (errors.length) process.exitCode = 1;
} finally { await browser.close(); }
