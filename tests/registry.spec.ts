import { test, expect } from '@playwright/test';

test('all hero categories show actual registry counts and open matching work, detail and back links', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('progressbar')).toBeHidden();
  const categories = await page.locator('.category-card').evaluateAll(elements => elements.map(element => ({
    href: element.getAttribute('href')!,
    count: Number(element.querySelector('.category-count')!.textContent!.trim()),
  })));
  expect(categories).toHaveLength(11);
  expect(categories.every(category => Number.isInteger(category.count) && category.count > 0)).toBe(true);
  await page.getByRole('link', { name: /コスメLPの制作実績/ }).click();
  await expect(page).toHaveURL(/\/works\/\?category=beauty$/);
  await expect(page.locator('.work-card')).toHaveCount(2);
  await expect(page.locator('[data-work-id="acne-care"]')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect.poll(() => page.locator('.work-card img').first().evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);

  for (const category of categories) {
    await page.goto(category.href, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.work-card')).toHaveCount(category.count);
    await expect(page.locator('.gallery-filters button[aria-pressed="true"]')).toHaveCount(1);
  }
  await page.goto('/works/?category=beauty');
  await page.getByRole('button', { name: /^採用サイト/ }).click();
  await expect(page).toHaveURL(/category=recruit$/);
  await expect(page.locator('[data-work-id="driver-recruit"]')).toBeVisible();
  await page.getByRole('button', { name: /^コスメLP/ }).click();
  await page.goBack();
  await expect(page.locator('[data-work-id="driver-recruit"]')).toBeVisible();
  await expect(page.getByRole('button', { name: /^採用サイト/ })).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-work-id="driver-recruit"] a').click();
  await expect(page).toHaveURL(/\/works\/driver-recruit\/$/);
  await expect(page.locator('h1')).toContainText('サンライズ運送');
  await page.goBack();
  await expect(page.locator('[data-work-id="driver-recruit"]')).toBeVisible();
  await page.getByRole('link', { name: 'proworks ヒーローへ戻る' }).click();
  await expect(page).toHaveURL(/\/#works$/);
  await expect(page.locator('#hero')).toBeVisible();
});

test('production: original registry links to the hero, filtered gallery and real detail on the same server', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('http://localhost:8080/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('link', { name: 'proworks', exact: true }).click();
  await expect(page).toHaveURL('http://localhost:8080/proworks/#hero');
  await expect(page.getByRole('progressbar')).toBeHidden();
  await page.getByRole('link', { name: /コスメLPの制作実績/ }).click();
  await expect(page).toHaveURL('http://localhost:8080/works/?category=beauty');
  await expect(page.locator('.work-card')).toHaveCount(2);
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect.poll(() => page.locator('.work-card img').first().evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  await page.getByRole('button', { name: /^すべて/ }).click();
  await expect(page.locator('.work-card')).toHaveCount(101);
  await page.getByRole('button', { name: /^コスメLP/ }).click();
  await page.locator('[data-work-id="acne-care"] a').click();
  await expect(page).toHaveURL('http://localhost:8080/works/acne-care/');
  await expect(page.locator('h1')).toContainText('SENILCA');
  await page.goBack();
  await page.getByRole('link', { name: 'proworks ヒーローへ戻る' }).click();
  await expect(page).toHaveURL('http://localhost:8080/proworks/#works');
  await expect(page.locator('#hero')).toBeVisible();
});
