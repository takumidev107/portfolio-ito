import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2);
const origin = args.find(arg => arg.startsWith('--origin='))?.slice(9) || 'http://localhost:5173';
const reportName = args.find(arg => arg.startsWith('--report='))?.slice(9) || 'images';
const publicBase = args.find(arg => arg.startsWith('--public-base='))?.slice(14) || '';
const directory = path.resolve('artifacts/site-audit');
const source = JSON.parse(fs.readFileSync(path.join(directory, 'static.json'), 'utf8'));
const results = [];
if (!args.includes('--skip-images')) {
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
try {
  const page = await browser.newPage();
  await page.goto(origin + '/favicon.svg');
  await page.goto(origin + '/contact/');
  for (let index = 0; index < source.images.length; index += 12) {
    const batch = source.images.slice(index, index + 12).map(image => ({ ...image, url: image.file.startsWith('public/') ? publicBase + image.url : image.url }));
    const decoded = await page.evaluate(async images => Promise.all(images.map(async image => {
      try {
        const response = await fetch(image.url, { signal: AbortSignal.timeout(15_000) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const blob = await response.blob();
        if (!blob.type.startsWith('image/')) throw new Error(`Unexpected MIME type: ${blob.type}`);
        let width, height;
        if (!image.url.endsWith('.svg')) {
          const bitmap = await createImageBitmap(blob);
          width = bitmap.width; height = bitmap.height;
          bitmap.close();
        } else {
          const element = new Image();
          const objectUrl = URL.createObjectURL(blob);
          try { element.src = objectUrl; await element.decode(); width = element.naturalWidth; height = element.naturalHeight; }
          finally { URL.revokeObjectURL(objectUrl); }
        }
        if (!width || !height) throw new Error('Image has no dimensions');
        return { ...image, width, height, bytes: blob.size, type: blob.type };
      } catch (error) { return { ...image, error: error.message }; }
    })), batch);
    results.push(...decoded);
    if (index % 240 === 0 || results.length === source.images.length) console.log(JSON.stringify({ imagesChecked: results.length, total: source.images.length, failures: results.filter(item => item.error).length }));
  }
} finally { await browser.close(); }
}
let cursor = 0;
const pages = [];
await Promise.all(Array.from({ length: 8 }, async () => {
  while (cursor < source.pages.length) {
    const route = source.pages[cursor++];
    try {
      const response = await fetch(origin + route, { method: 'HEAD', signal: AbortSignal.timeout(15_000) });
      const type = response.headers.get('content-type') ?? '';
      pages.push({ route, status: response.status, type, ...(!response.ok || !type.includes('text/html') ? { error: 'Invalid HTML response' } : {}) });
    } catch (error) { pages.push({ route, error: error.message }); }
  }
}));
const summary = { origin, images: results.length, imageFailures: results.filter(item => item.error), pages: pages.length, pageFailures: pages.filter(item => item.error) };
fs.writeFileSync(path.join(directory, `${reportName}.json`), JSON.stringify({ summary, images: results, pages }, null, 2));
console.log(JSON.stringify(summary, null, 2));
if (summary.imageFailures.length || summary.pageFailures.length) process.exitCode = 1;
