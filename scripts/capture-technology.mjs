import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';
await fs.mkdir('artifacts/technology', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true,
  args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://localhost:5173/');
  await page.locator('.page-loader').waitFor({ state: 'detached', timeout: 90_000 });
  await page.evaluate(() => document.querySelector('#hero').dispatchEvent(new CustomEvent('proworks:preview', { detail: { shape: 2, phase: 'holding', time: 2.1 } })));
  await page.waitForFunction(() => document.querySelector('canvas')?.dataset.previewTime === '2.1');
  await page.locator('#hero').screenshot({ path: 'artifacts/technology/hero-desktop.png' });
  await page.addStyleTag({ content: '.site-header,.floating-contact{display:none!important}' });
  await page.locator('img').evaluateAll(images => images.forEach(image => image.loading = 'eager'));
  await page.waitForFunction(() => [...document.images].every(image => image.complete && image.naturalWidth > 0));
  await page.locator('#technology-stack').scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.evaluate(() => scrollTo({ top: document.querySelector('#technology-stack').getBoundingClientRect().top + scrollY - 100, behavior: 'instant' }));
  await page.mouse.move(10, 10);
  await page.waitForFunction(() => {
    const section = document.querySelector('#technology-stack');
    return section.dataset.paused === 'false' && section.dataset.manual === 'false' && [...document.querySelectorAll('.technology-track')].every(track => getComputedStyle(track).animationPlayState === 'running');
  });
  const positions = () => page.locator('.technology-track').evaluateAll(tracks => tracks.map(track => new DOMMatrix(getComputedStyle(track).transform).m41));
  const before = await positions();
  await page.waitForFunction(initial => {
    const current = [...document.querySelectorAll('.technology-track')].map(track => new DOMMatrix(getComputedStyle(track).transform).m41);
    return current[0] < initial[0] - 4 && current[1] > initial[1] + 4;
  }, before);
  const after = await positions();
  await page.locator('#technology-stack').screenshot({ path: 'artifacts/technology/technology-desktop.png' });
  await page.evaluate(() => { const bottom = document.querySelector('#hero').getBoundingClientRect().bottom + scrollY; scrollTo({ top: bottom - 170, behavior: 'instant' }); });
  await page.screenshot({ path: 'artifacts/technology/hero-to-concerns.png' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const name of ['voice', 'about']) await page.locator(`#${name}`).screenshot({ path: `artifacts/technology/${name}-desktop.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const name of ['hero', 'technology-stack', 'voice', 'about']) await page.locator(`#${name}`).screenshot({ path: `artifacts/technology/${name}-mobile.png` });
  const layouts = [];
  for (const width of [320, 390, 600, 768, 980, 1240, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator('#technology-stack').scrollIntoViewIfNeeded();
    layouts.push(await page.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth })));
  }
  const reviews = await page.locator('.feedback-card').evaluateAll(cards => ({ individual: cards.filter(card => card.dataset.audience === 'individual').length, business: cards.filter(card => card.dataset.audience === 'business').length, published: cards.filter(card => card.dataset.status === 'published').length }));
  const result = { layouts, motion: { before, after }, reviews, errors };
  await fs.writeFile('artifacts/technology/checks.json', JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result));
  if (errors.length || layouts.some(layout => layout.width !== layout.documentWidth)) process.exitCode = 1;
} finally { await browser.close(); }
