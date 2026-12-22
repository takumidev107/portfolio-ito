import { test, expect } from '@playwright/test';

test('desktop: real WebGL, all seven finite point clouds, clock, and shape selection', async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.set(window, '__heroDraws', 0);
    Reflect.set(window, '__pointCounts', new Set<number>());
    Reflect.set(window, '__solidDraws', 0);
    const prototype = WebGL2RenderingContext.prototype;
    const original = prototype.drawArrays;
    prototype.drawArrays = function (...args) {
      Reflect.set(window, '__heroDraws', Reflect.get(window, '__heroDraws') + 1);
      if (args[0] === 0) Reflect.get(window, '__pointCounts').add(args[2]);
      if (args[0] === 4 && args[2] > 6) Reflect.set(window, '__solidDraws', Reflect.get(window, '__solidDraws') + 1);
      return original.apply(this, args);
    };
    const originalElements = prototype.drawElements;
    prototype.drawElements = function (...args) {
      if (args[0] === 4 && args[1] > 6) Reflect.set(window, '__solidDraws', Reflect.get(window, '__solidDraws') + 1);
      return originalElements.apply(this, args);
    };
  });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 60_000 });
  await expect(page.locator('.hero')).toHaveClass(/is-ready/);
  await expect(page.locator('.hero')).not.toHaveClass(/has-fallback/);
  await expect(page.locator('.canvas-layer canvas')).toHaveAttribute('data-rendering', 'points');
  await expect(page.locator('.canvas-layer canvas')).toHaveAttribute('data-particles', '110000');
  await expect(page.locator('.category-card')).toHaveCount(11);
  await expect(page.locator('.shape-dots button')).toHaveCount(7);
  await expect(page.locator('.button--primary')).toHaveAttribute('href', '/contact');
  await expect(page.locator('.button--secondary')).toHaveAttribute('href', '#concept');
  const clock = await page.locator('.clock-digital time').innerText();
  const jst = await page.evaluate(() => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()));
  expect(clock.slice(0, 5)).toBe(jst);
  await page.getByRole('button', { name: '蝶（CHO）を表示' }).click();
  await expect(page.locator('.shape-english')).toHaveText('CHO');
  await expect(page.getByRole('button', { name: '蝶（CHO）を表示' })).toHaveAttribute('aria-pressed', 'true');
  const shapeData = await page.evaluate(async () => {
    // Exercise the same generators used by the scene, including the horse and folded fan.
    const path = '/src/three/shapes.ts';
    const { generateShape } = await import(/* @vite-ignore */ path);
    return Array.from({ length: 7 }, (_, index) => {
      const shape = generateShape(index, 22000);
      const vertices = shape.mesh.positions.length / 3;
      const meshFinite = [shape.mesh.positions, shape.mesh.normals, shape.mesh.colors, shape.mesh.uv].every((attribute: Float32Array) => attribute.every(Number.isFinite));
      const validIndices = shape.mesh.indices.every((vertex: number) => vertex >= 0 && vertex < vertices);
      let validNormals = true;
      for (let i = 0; i < shape.mesh.normals.length; i += 3) {
        const n = Math.hypot(shape.mesh.normals[i], shape.mesh.normals[i + 1], shape.mesh.normals[i + 2]);
        if (Math.abs(n - 1) > .01) validNormals = false;
      }
      return {
        points: shape.sizes.length,
        finite: [...shape.positions, ...shape.colors, ...shape.phases].every(Number.isFinite),
        colorRange: [...shape.colors].every(value => value >= 0 && value <= 1),
        meshFinite, validIndices, validNormals, hasDetailedSurface: vertices > 1000,
      };
    });
  });
  expect(shapeData).toEqual(Array.from({ length: 7 }, () => ({ points: 22000, finite: true, colorRange: true, meshFinite: true, validIndices: true, validNormals: true, hasDetailedSurface: true })));
  expect(await page.evaluate(() => Reflect.get(window, '__pointCounts').has(110000))).toBe(true);
  expect(await page.evaluate(() => Reflect.get(window, '__solidDraws'))).toBe(0);
  await page.evaluate(() => {
    const spacer = document.createElement('div');
    spacer.style.height = '1800px'; document.body.appendChild(spacer);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
  });
  await page.waitForTimeout(1000);
  const pausedDraws = await page.evaluate(() => Reflect.get(window, '__heroDraws'));
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => Reflect.get(window, '__heroDraws'))).toBe(pausedDraws);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect.poll(() => page.evaluate(() => Reflect.get(window, '__heroDraws'))).toBeGreaterThan(pausedDraws);
  expect(errors).toEqual([]);
});

test('mobile: portrait layout, no horizontal overflow, menu and keyboard access', async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.set(window, '__pointCounts', new Set<number>());
    const prototype = WebGL2RenderingContext.prototype;
    const original = prototype.drawArrays;
    prototype.drawArrays = function (...args) {
      if (args[0] === 0) Reflect.get(window, '__pointCounts').add(args[2]);
      return original.apply(this, args);
    };
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 60_000 });
  await expect(page.locator('.hero-information')).toBeHidden();
  await page.locator('.hero-copy').evaluate(async element => {
    await Promise.all(element.getAnimations().map(animation => animation.finished));
  });
  const layout = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    viewport: innerWidth,
    top: document.querySelector('.hero-copy')!.getBoundingClientRect().top,
    canvasHeight: document.querySelector('.canvas-layer canvas')!.getBoundingClientRect().height,
    columns: getComputedStyle(document.querySelector('.category-grid')!).gridTemplateColumns.split(' ').length,
    count: getComputedStyle(document.querySelector('.category-count')!).display,
    fontSize: getComputedStyle(document.querySelector('h1')!).fontSize,
  }));
  expect(layout).toEqual({ width: 390, viewport: 390, top: expect.closeTo(844 * .46, 0), canvasHeight: 844, columns: 2, count: 'none', fontSize: '34px' });
  expect(await page.evaluate(() => Array.from(Reflect.get(window, '__pointCounts')).sort((a, b) => Number(a) - Number(b)))).toEqual([70, 700, 1300, 55000]);
  await page.getByRole('button', { name: 'メニューを開く' }).click();
  await expect(page.locator('.desktop-nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.desktop-nav')).toBeHidden();
  await page.locator('.button--primary').focus();
  expect(await page.locator('.button--primary').evaluate(element => getComputedStyle(element).outlineStyle)).toBe('solid');
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
});

test('WebGL failure completes loading and leaves all content and selectors usable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
      if (type.includes('webgl')) return null;
      return original.apply(this, [type, ...args] as Parameters<typeof original>);
    } as typeof original;
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 10_000 });
  await expect(page.locator('.hero')).toHaveClass(/has-fallback/);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.category-card')).toHaveCount(11);
  await page.getByRole('button', { name: '富士（FUJI）を表示' }).click();
  await expect(page.locator('.shape-english')).toHaveText('FUJI');
  await expect(page.locator('.button--primary')).toHaveAttribute('href', '/contact');
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
});

test('reduced motion: instant CSS entrances and working shorter 3D transition', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 60_000 });
  const duration = await page.locator('.hero-copy').evaluate(element => getComputedStyle(element).animationDuration);
  expect(parseFloat(duration)).toBeLessThan(.001);
  await page.getByRole('button', { name: '扇（OUGI）を表示' }).click();
  await expect(page.locator('.shape-english')).toHaveText('OUGI');
  await page.locator('.scene-touch-area').click({ position: { x: 30, y: 30 } });
  await expect(page.locator('.hero')).not.toHaveClass(/has-fallback/);
});

test('shape changes disperse fully into a storm before the last requested form gathers', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 60_000 });
  const canvas = page.locator('.canvas-layer canvas');
  await expect(canvas).toHaveAttribute('data-phase', 'holding');
  await page.getByRole('button', { name: '扇（OUGI）を表示' }).click();
  await expect(canvas).toHaveAttribute('data-phase', 'dissolving');
  await page.getByRole('button', { name: '蝶（CHO）を表示' }).click();
  await expect(canvas).toHaveAttribute('data-phase', 'storm');
  await expect(canvas).toHaveAttribute('data-form', '0');
  await expect(canvas).toHaveAttribute('data-form', '1');
  await expect(canvas).toHaveAttribute('data-phase', 'forming');
  await expect(canvas).toHaveAttribute('data-phase', 'holding');
  await expect(page.getByRole('button', { name: '蝶（CHO）を表示' })).toHaveAttribute('aria-pressed', 'true');
  await expect(canvas).toHaveAttribute('data-motion', 'wingbeat');
});
