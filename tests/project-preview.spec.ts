import { createHash } from 'node:crypto';
import { test, expect } from '@playwright/test';

test('landing projects start their existing scroll animation when the card title is hovered, before any click', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 60_000 });
  const cases = page.locator('.lp-case');
  await cases.first().scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const originalUrl = page.url();
  for (const card of await cases.all()) {
    const preview = card.locator('.project-preview');
    await expect(preview).toHaveAttribute('data-preview-state', 'idle');
    await card.locator('h3').hover();
    await expect(preview).toHaveAttribute('data-preview-state', 'playing');
    await expect(preview.locator('.project-preview-scroll')).toBeVisible();
    expect(page.url()).toBe(originalUrl);
    await page.mouse.move(0, 0);
    await expect(preview).toHaveAttribute('data-preview-state', 'idle');
    await expect(preview.locator('.project-preview-scroll')).toHaveCount(0);
  }
});

test('gallery previews animate real pixels on hover, restart, and support keyboard focus in development and production', async ({ page }) => {
  for (const origin of ['http://localhost:5173', 'http://localhost:8080']) {
    await page.goto(`${origin}/works/?category=beauty`);
    const card = page.locator('[data-work-id="acne-care"]');
    const preview = card.locator('.project-preview');
    await expect(preview.locator('.project-preview-scroll')).toHaveCount(0);
    await card.locator('h3').hover();
    await expect(preview).toHaveAttribute('data-preview-state', 'playing');
    const animated = preview.locator('.project-preview-scroll');
    await expect(animated).toHaveCSS('opacity', '1');
    const firstSource = await animated.getAttribute('src');
    const digest = async () => createHash('sha256').update(await animated.screenshot()).digest('hex');
    const firstFrame = await digest();
    await expect.poll(digest, { timeout: 15_000, intervals: [500, 1000] }).not.toBe(firstFrame);
    expect(page.url()).toBe(`${origin}/works/?category=beauty`);
    await page.mouse.move(0, 0);
    await expect(preview).toHaveAttribute('data-preview-state', 'idle');
    await card.locator('h3').hover();
    await expect(preview).toHaveAttribute('data-preview-state', 'playing');
    expect(await animated.getAttribute('src')).not.toBe(firstSource);
    await page.mouse.move(0, 0);
    await page.keyboard.press('Tab');
    await card.locator('a').focus();
    await expect(preview).toHaveAttribute('data-preview-state', 'playing');
    await card.locator('a').click();
    await expect(page).toHaveURL(`${origin}/works/acne-care/`);
    await expect(page.locator('.wordmark')).toHaveText('proworks.');
    await expect(page).toHaveTitle(/proworks/);
  }
});

test('reduced motion keeps covers still, and a failed animation leaves the project link usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/works/?category=beauty');
  const card = page.locator('[data-work-id="acne-care"]');
  const preview = card.locator('.project-preview');
  await card.hover();
  await expect(preview).toHaveAttribute('data-preview-state', 'idle');
  await expect(preview.locator('.project-preview-scroll')).toHaveCount(0);
  await page.route('**/assets/acne-care-scroll.png', route => route.fulfill({ status: 404, body: '' }));
  await page.mouse.move(0, 0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const request = page.waitForRequest('**/assets/acne-care-scroll.png');
  await card.hover();
  await request;
  await expect(preview).toHaveAttribute('data-preview-state', 'idle');
  await expect(preview.locator('.project-preview-cover')).toBeVisible();
  await card.locator('a').click();
  await expect(page).toHaveURL(/\/works\/acne-care\/$/);
});
