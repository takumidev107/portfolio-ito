import { test, expect } from '@playwright/test';

async function openLanding(page: import('@playwright/test').Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 60_000 });
}

test('technology rows move in opposite directions and offer pause, keyboard and offscreen controls', async ({ page }) => {
  await openLanding(page);
  const stack = page.locator('#technology-stack');
  await stack.scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(stack).toHaveAttribute('data-paused', 'false');
  await expect(stack).toHaveAttribute('data-manual', 'false');
  const positions = () => page.locator('.technology-track').evaluateAll(tracks => tracks.map(track => new DOMMatrix(getComputedStyle(track).transform).m41));
  const initial = await positions();
  await page.waitForFunction(initial => {
    const tracks = [...document.querySelectorAll('.technology-track')];
    const current = tracks.map(track => new DOMMatrix(getComputedStyle(track).transform).m41);
    return current[0] < initial[0] - 3 && current[1] > initial[1] + 3;
  }, initial);
  await page.getByRole('button', { name: '技術スタックの自動再生を停止する' }).click();
  await expect(stack).toHaveAttribute('data-paused', 'true');
  await expect(page.locator('.technology-track').first()).toHaveCSS('animation-play-state', 'paused');
  await page.getByRole('button', { name: '技術スタックの自動再生を再開する' }).click();
  await expect(stack).toHaveAttribute('data-paused', 'false');
  const row = page.locator('.technology-viewport').first();
  await row.focus();
  await expect(stack).toHaveAttribute('data-manual', 'true');
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => row.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole('button', { name: '技術スタックの自動再生を再開する' }).click();
  await page.locator('#about').scrollIntoViewIfNeeded();
  await expect(stack).toHaveAttribute('data-paused', 'true');
});

test('28 original brand SVGs load locally, reduced motion is manual, and all widths fit', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await openLanding(page);
  const icons = page.locator('[data-stack-primary] .technology-icon img');
  await expect(icons).toHaveCount(28);
  expect(new Set(await icons.evaluateAll(images => images.map(image => image.getAttribute('src')))).size).toBe(28);
  await icons.evaluateAll(images => images.forEach(image => (image as HTMLImageElement).loading = 'eager'));
  await expect.poll(() => icons.evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  const stack = page.locator('#technology-stack');
  await stack.scrollIntoViewIfNeeded();
  await expect(stack).toHaveAttribute('data-manual', 'true');
  await expect(page.locator('.technology-track').first()).toHaveCSS('animation-name', 'none');
  for (const width of [320, 390, 768, 980, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await stack.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const row = page.locator('.technology-viewport').first();
    await row.evaluate(element => { element.scrollLeft = element.scrollWidth; });
    expect(await row.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  }
  expect(errors).toEqual([]);
});

test('combined feedback has seven individual and seven business cards with accessible carousel controls', async ({ page }) => {
  await openLanding(page);
  await page.locator('#voice').scrollIntoViewIfNeeded();
  for (const audience of ['individual', 'business']) {
    await expect(page.locator(`.feedback-card[data-audience="${audience}"]`)).toHaveCount(7);
  }
  const row = page.locator('[data-feedback-group="all"]');
  const rail = row.locator('.feedback-rail');
  await expect(row.locator('.feedback-navigation button').first()).toBeDisabled();
  await row.locator('.feedback-navigation button').last().click();
  await expect.poll(() => rail.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  await expect(row.locator('.feedback-navigation button').first()).toBeEnabled();
  await row.locator('.feedback-navigation button').first().click();
  await expect.poll(() => rail.evaluate(element => element.scrollLeft)).toBeLessThan(4);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await expect(page.locator('#about')).toContainText('ABOUT ME');
  await expect(page.locator('#about')).toContainText('個人で活動するエンジニア');
  await expect(page.locator('#about')).not.toContainText('WHO WE ARE');
});

test('a real touch swipe switches the moving mobile rows to native horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openLanding(page);
  const stack = page.locator('#technology-stack');
  await stack.scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(stack).toHaveAttribute('data-manual', 'false');
  const row = page.locator('.technology-viewport').first();
  await row.evaluate(element => { element.scrollLeft = 0; });
  const box = await row.boundingBox();
  if (!box) throw new Error('The technology row is not visible.');
  const y = box.y + box.height / 2;
  const cdp = await page.context().newCDPSession(page);
  let touchActive = false;
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  try {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 315, y, id: 1 }] });
    touchActive = true;
    await expect(stack).toHaveAttribute('data-manual', 'true');
    for (const x of [285, 245, 205, 165, 125]) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y, id: 1 }] });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    touchActive = false;
    await expect.poll(() => row.evaluate(element => element.scrollLeft)).toBeGreaterThan(50);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  } finally {
    if (touchActive) await cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
    await cdp.detach();
  }
});
