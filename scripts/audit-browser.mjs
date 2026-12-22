import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2);
const option = (name, fallback) => args.find(arg => arg.startsWith(`${name}=`))?.slice(name.length + 1) ?? fallback;
const origin = option('--origin', 'http://localhost:5173');
const reportName = option('--report', 'browser');
const output = path.resolve('artifacts/site-audit');
fs.mkdirSync(output, { recursive: true });
const core = ['/', '/works/', '/contact/', ...['ai', 'frontend', 'backend', 'mobile', 'data', 'cloud', 'security', 'quality', 'dx', 'architecture'].map(area => `/contact/?area=${area}`)];
const staticReport = args.includes('--all') ? JSON.parse(fs.readFileSync(path.join(output, 'static.json'), 'utf8')) : null;
let routes = [...new Set([...core, ...(staticReport?.pages ?? [])])];
const routeFile = option('--routes', '');
if (routeFile) routes = JSON.parse(fs.readFileSync(routeFile, 'utf8'));
const filter = option('--filter', '');
if (filter) routes = routes.filter(route => route.includes(filter));
const limit = Number(option('--limit', '0'));
const offset = Number(option('--offset', '0'));
if (offset) routes = routes.slice(offset);
if (limit) routes = routes.slice(0, limit);
const results = [];
const reportFile = path.join(output, `${reportName}.jsonl`);
fs.writeFileSync(reportFile, '');
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
let cursor = 0;
const started = Date.now();
async function worker() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  let record;
  page.on('pageerror', error => record?.errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') record?.consoleErrors.push(message.text()); });
  page.on('requestfailed', request => {
    if (request.failure()?.errorText !== 'net::ERR_ABORTED') record?.failedRequests.push({ url: request.url(), type: request.resourceType(), error: request.failure()?.errorText });
  });
  page.on('response', response => { if (response.status() >= 400) record?.httpErrors.push({ url: response.url(), status: response.status(), type: response.request().resourceType(), method: response.request().method() }); });
  while (cursor < routes.length) {
    const route = routes[cursor++];
    const time = Date.now();
    record = { route, errors: [], consoleErrors: [], failedRequests: [], httpErrors: [] };
    try {
      let response;
      for (let attempt = 0; attempt < 3; attempt++) {
        try { response = await page.goto(origin + route, { waitUntil: 'domcontentloaded', timeout: 20_000 }); break; }
        catch (error) { if (attempt === 2) throw error; await page.waitForTimeout(1000); }
      }
      record.status = response?.status();
      record.actualUrl = page.url();
      if (route === '/' || route.startsWith('/proworks/')) {
        await page.locator('.page-loader').waitFor({ state: 'hidden', timeout: 60_000 });
      }
      await page.evaluate(async () => {
        document.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
        for (const portion of [0, 0.25, 0.5, 0.75, 1]) {
          scrollTo({ top: portion * document.documentElement.scrollHeight, behavior: 'instant' });
          await new Promise(resolve => setTimeout(resolve, 100));
        }
        await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 2000))]);
        document.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
        await new Promise(resolve => setTimeout(resolve, 100));
        await Promise.all([...document.images].filter(image => image.getAttribute('src') || image.getAttribute('srcset')).map(image => new Promise(resolve => {
          const finish = () => { clearTimeout(timer); image.removeEventListener('load', finish); image.removeEventListener('error', finish); resolve(); };
          const timer = setTimeout(finish, 10_000);
          if (image.complete && image.currentSrc) { finish(); return; }
          image.addEventListener('load', finish, { once: true });
          image.addEventListener('error', finish, { once: true });
        })));
      });
      Object.assign(record, await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map(element => element.id);
        const deferred = new Set([...document.images].filter(image => image.loading === 'lazy' && !image.currentSrc));
        return {
          title: document.title,
          imageCount: document.images.length,
          imageSources: [...new Set([...document.images].flatMap(image => [image.src, ...(!image.srcset.startsWith('data:') ? image.srcset.split(',').map(item => item.trim().split(/\s+/)[0]) : [])]).filter(source => source && !/^(?:data:|blob:)/.test(source)).map(source => new URL(source, document.baseURI).href))],
          brokenImages: [...document.images].filter(image => !deferred.has(image) && (image.getAttribute('src') || image.getAttribute('srcset')) && (!image.complete || !image.naturalWidth)).map(image => ({ src: image.getAttribute('src'), currentSrc: image.currentSrc, alt: image.alt, html: image.outerHTML.slice(0, 350) })),
          deferredImages: [...deferred].map(image => image.src),
          duplicateIds: [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))],
          brokenAnchors: [...new Set([...document.querySelectorAll('a[href^="#"]')].map(link => link.hash.slice(1)).filter(id => id && id !== '!' && !document.getElementById(decodeURIComponent(id)) && !document.getElementsByName(id).length))],
          desktop: { width: innerWidth, documentWidth: document.documentElement.scrollWidth },
        };
      }));
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(120);
      record.mobile = await page.evaluate(() => ({
        width: innerWidth, documentWidth: document.documentElement.scrollWidth,
        overflow: [...document.querySelectorAll('body *')].filter(element => {
          const rect = element.getBoundingClientRect();
          return rect.width && (rect.right > innerWidth + 2 || rect.left < -2) && getComputedStyle(element).position !== 'fixed';
        }).slice(0, 5).map(element => ({ tag: element.tagName, class: typeof element.className === 'string' ? element.className : '', width: Math.round(element.getBoundingClientRect().width) })),
      }));
      if (args.includes('--screenshots') && (route === '/' || route === '/works/' || route === '/contact/')) {
        await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
        await page.screenshot({ path: path.join(output, `${reportName}-${route === '/' ? 'home' : route.split('/')[1]}-mobile.png`), fullPage: route !== '/works/', timeout: 30_000 });
      }
      await page.setViewportSize({ width: 1440, height: 1050 });
      if (args.includes('--screenshots') && route === '/') {
        await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
        await page.screenshot({ path: path.join(output, `${reportName}-home-desktop.png`), fullPage: true, timeout: 15_000 });
      }
    } catch (error) { record.auditError = error.message; }
    record.duration = Date.now() - time;
    record.consoleErrors = [...new Set(record.consoleErrors)];
    fs.appendFileSync(reportFile, JSON.stringify(record) + '\n');
    results.push(record);
    const bad = record.auditError || record.status >= 400 || record.brokenImages?.length || record.errors.length || record.httpErrors.length;
    if (bad || results.length % 25 === 0 || results.length === routes.length) {
      console.log(JSON.stringify({ done: results.length, total: routes.length, route, images: record.imageCount, broken: record.brokenImages?.length, errors: record.errors.length, http: record.httpErrors.length, auditError: record.auditError?.slice(0, 100), elapsedSeconds: Math.round((Date.now() - started) / 1000) }));
    }
    record = null;
  }
  await context.close();
}
try { await Promise.all(Array.from({ length: Number(option('--workers', '2')) }, worker)); }
finally { await browser.close(); }
const summary = {
  origin, pages: results.length, imageElements: results.reduce((sum, result) => sum + (result.imageCount ?? 0), 0),
  pagesWithBrokenImages: results.filter(result => result.brokenImages?.length).length,
  pagesWithRuntimeErrors: results.filter(result => result.errors.length).length,
  pagesWithHttpErrors: results.filter(result => result.httpErrors.length).length,
  pagesWithFailedRequests: results.filter(result => result.failedRequests.length).length,
  pagesWithBrokenAnchors: results.filter(result => result.brokenAnchors?.length).length,
  pagesWithDuplicateIds: results.filter(result => result.duplicateIds?.length).length,
  mobileOverflow: results.filter(result => result.mobile?.documentWidth > result.mobile?.width + 1).length,
  auditFailures: results.filter(result => result.auditError).length,
  durationSeconds: Math.round((Date.now() - started) / 1000),
};
fs.writeFileSync(path.join(output, `${reportName}-summary.json`), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
