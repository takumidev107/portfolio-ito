import { test, expect } from '@playwright/test';

const originals = [
  ['/web-services/agrimatch', '/web-services/agrimatch/images/jobs/job01.webp'],
  ['/web-services/oshibit', '/web-services/oshibit/images/cutout-cover.webp'],
  ['/web-services/remote-workers', '/web-services/remote-workers/images/open-window-view.webp'],
] as const;
const origins = ['http://localhost:5173', 'http://localhost:8080', 'http://localhost:4173'];

test('mirrored Next.js images decode on development and production, including responsive optimizer URLs', async ({ page, request }) => {
  for (const origin of origins) {
    await page.goto(`${origin}/contact/`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('まずは、お話から');
    for (const [base, original] of originals) {
      for (const width of [640, 1920]) {
        const url = `${origin}${base}/_next/image?url=${encodeURIComponent(original)}&w=${width}&q=75`;
        const response = await request.get(url);
        expect(response.status(), url).toBe(200);
        expect(response.headers()['content-type']).toBe('image/webp');
        expect(await page.evaluate(async source => {
          const image = new Image(); image.src = source;
          await image.decode();
          return image.naturalWidth > 0 && image.naturalHeight > 0;
        }, url)).toBe(true);
      }
    }
    const missing = await request.get(`${origin}/web-services/agrimatch/_next/image?url=%2Fmissing-image.webp&w=640&q=75`);
    expect(missing.status()).toBe(404);
    expect(missing.headers()['content-type']).not.toContain('text/html');
    const missingPage = await request.get(`${origin}/sites/nonexistent-project/`);
    expect(missingPage.status()).toBe(404);
    expect((await request.get(`${origin}/works/mitsumate/images/desktop-20260924.jpg`)).headers()['content-type']).toBe('image/jpeg');
  }
});

test('restored pages and public demo data return their actual content types on both servers', async ({ request }) => {
  for (const origin of origins) {
    for (const pathname of ['/LP/acne-care/privacy/', '/LP/driver-recruit/line/', '/web-services/tell-me/en/service/']) {
      const response = await request.get(origin + pathname);
      expect(response.status()).toBe(200);
      expect(await response.text()).toContain('<title>');
    }
    const programs = await request.get(`${origin}/apps/fitstudion/api/v1/public/programs`);
    expect(programs.status()).toBe(200);
    expect(programs.headers()['content-type']).toContain('application/json');
    expect((await programs.json()).data.length).toBeGreaterThan(0);
  }
});

test('static media supports suffix and invalid ranges without taking down the server', async ({ request }) => {
  for (const origin of origins) {
    const url = `${origin}/web-services/oshibit/images/cutout-cover.webp`;
    const full = await request.get(url);
    const bytes = await full.body();
    const suffix = await request.get(url, { headers: { Range: 'bytes=-16' } });
    expect(suffix.status()).toBe(206);
    expect(await suffix.body()).toEqual(bytes.subarray(-16));
    const invalid = await request.get(url, { headers: { Range: `bytes=${bytes.length + 1}-` } });
    expect(invalid.status()).toBe(416);
    expect((await request.get(url)).status()).toBe(200);
  }
});

test('WordPress SVG decorations load from the local origin without CORS errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const origin of origins) {
    await page.goto(`${origin}/wp/pet-hotel/about/`);
    await expect(page.getByRole('banner').locator('.site-logo')).toHaveAttribute('href', '/wp/pet-hotel/');
    expect(await page.locator('[data-wh-line][data-src]').count()).toBeGreaterThan(0);
    await expect.poll(() => page.locator('[data-wh-line][data-src]').evaluateAll(elements => elements.every(element => !!element.querySelector('svg')))).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('preview root and gallery load their scripts, styles and real images', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
      if (type.includes('webgl')) return null;
      return original.apply(this, [type, ...args] as Parameters<typeof original>);
    } as typeof original;
  });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://localhost:4173/');
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 10_000 });
  await expect(page.locator('#hero-title')).toBeVisible();
  await expect.poll(() => page.locator('img[src*="hero-dream-lake.webp"]').evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  await page.locator('.all-works').click();
  await expect(page).toHaveURL('http://localhost:4173/works/');
  await expect(page.locator('.work-card')).toHaveCount(101);
  await expect.poll(() => page.locator('.work-card img').first().evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  expect(errors).toEqual([]);
});

test('mirrored WordPress API responses and RSS keep their actual formats', async ({ request }) => {
  for (const origin of origins) {
    const api = await request.get(`${origin}/wp/animal-hospital/wp-json/`);
    expect(api.status()).toBe(200);
    expect(api.headers()['content-type']).toContain('application/json');
    expect(await api.json()).toHaveProperty('routes');
    const feed = await request.get(`${origin}/wp/pet-hotel/diary/feed/`);
    expect(feed.status()).toBe(200);
    expect(feed.headers()['content-type']).toContain('application/xml');
    expect(await feed.text()).toContain('<rss');
  }
});
