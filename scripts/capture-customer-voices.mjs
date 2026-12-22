import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';

await fs.mkdir('artifacts/customer-voices', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true,
  args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://localhost:5173/');
  await page.locator('.page-loader').waitFor({ state: 'detached', timeout: 90_000 });
  await page.addStyleTag({ content: '.site-header,.floating-contact{display:none!important}' });
  await page.locator('#voice').scrollIntoViewIfNeeded();
  await page.locator('.feedback-avatar img').evaluateAll(images => images.forEach(image => image.loading = 'eager'));
  await page.waitForFunction(() => [...document.querySelectorAll('.feedback-card .feedback-avatar img')].every(image => image.complete && image.naturalWidth > 0));
  await page.locator('#voice').screenshot({ path: 'artifacts/customer-voices/desktop.png' });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.mouse.move(8, 8);
  await page.waitForFunction(() => document.querySelector('.feedback-content').dataset.paused === 'false');
  await page.waitForTimeout(1200);
  const positions = () => page.locator('.feedback-track').evaluateAll(tracks => tracks.map(track => new DOMMatrix(getComputedStyle(track).transform).m41));
  const before = await positions();
  await page.waitForFunction(initial => {
    const current = [...document.querySelectorAll('.feedback-track')].map(track => new DOMMatrix(getComputedStyle(track).transform).m41);
    return current.length === 1 && current[0] < initial[0] - 8;
  }, before);
  const after = await positions();
  await page.locator('#voice').screenshot({ path: 'artifacts/customer-voices/desktop-moving.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#voice').screenshot({ path: 'artifacts/customer-voices/mobile.png' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#voice').screenshot({ path: 'artifacts/customer-voices/mobile-reduced.png' });
  const layouts = [];
  for (const width of [320, 390, 600, 768, 980, 1240, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator('#voice').scrollIntoViewIfNeeded();
    layouts.push(await page.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth })));
  }
  const reviews = await page.locator('.feedback-card').evaluateAll(cards => ({ individual: cards.filter(card => card.dataset.audience === 'individual').length, business: cards.filter(card => card.dataset.audience === 'business').length, samples: cards.filter(card => card.dataset.status === 'sample').length, published: cards.filter(card => card.dataset.status === 'published').length, portraitsLoaded: cards.every(card => { const image = card.querySelector('img'); return image?.complete && image.naturalWidth > 0; }) }));
  await page.setViewportSize({ width: 1440, height: 1050 });
  // A temporary review layout makes every avatar and sample visible at once.
  await page.addStyleTag({ content: '.feedback-rail { overflow: visible!important } .feedback-track,.feedback-group { display: contents!important } .feedback-group--copy { display: none!important } .feedback-rail { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px } .feedback-panel { width:100% }' });
  await page.locator('#voice').screenshot({ path: 'artifacts/customer-voices/all-cards.png' });
  const result = { layouts, motion: { before, after }, reviews, errors };
  await fs.writeFile('artifacts/customer-voices/checks.json', JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result));
  if (errors.length || layouts.some(layout => layout.width !== layout.documentWidth)) process.exitCode = 1;
} finally { await browser.close(); }
