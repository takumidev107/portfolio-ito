import { test, expect } from '@playwright/test';

test('landing: reference sections, ten development needs, real content and working controls', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('progressbar')).toBeHidden();
  expect(await page.locator('[data-landing-section]').evaluateAll(items => items.map(item => item.getAttribute('data-landing-section')))).toEqual([
    'technology', 'concerns', 'reasons', 'services', 'pricing', 'cases', 'voice', 'faq', 'about', 'contact', 'explore',
  ]);
  await expect(page.locator('.concern-item')).toHaveCount(10);
  await page.locator('.concern-item').filter({ hasText: 'CLOUD / SRE' }).click();
  await expect(page.locator('#concern-detail')).toContainText('クラウド・SREエンジニア');
  await expect(page.locator('.concern-item[aria-pressed="true"]')).toHaveCount(1);
  await expect(page.locator('#concerns').getByRole('link', { name: 'この分野について相談する' })).toHaveAttribute('href', '/contact?area=cloud');
  await page.locator('#services .lp-heading').scrollIntoViewIfNeeded();
  await expect(page.locator('.site-header')).toHaveClass(/is-light/);
  await expect(page.locator('.service-card')).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    const service = page.locator('.service-card button').nth(i);
    const title = await service.locator('h3').innerText();
    await service.click();
    await expect(page.locator('.lp-dialog')).toBeVisible();
    await expect(page.locator('#service-dialog-title')).toHaveText(title);
    await page.keyboard.press('Escape');
    await expect(page.locator('.lp-dialog')).toBeHidden();
  }
  await expect(page.locator('#pricing')).toContainText('個別お見積り');
  await expect(page.locator('#pricing')).not.toContainText('6,000');
  await page.getByRole('button', { name: 'お見積りの構成例を見る' }).click();
  await expect(page.locator('#estimate-sample')).toBeVisible();
  await expect(page.locator('.lp-case')).toHaveCount(6);
  await expect(page.locator('#voice .feedback-card')).toHaveCount(14);
  const secondFaq = page.locator('.faq-item').nth(1);
  await secondFaq.locator('summary').click();
  await expect(secondFaq).toHaveAttribute('open', '');
  await expect(secondFaq.locator('.faq-answer')).toBeVisible();
  await secondFaq.locator('summary').click();
  await expect(secondFaq).not.toHaveAttribute('open');
  const integrity = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map(item => item.id);
    const anchors = [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    return { duplicateIds: ids.filter((id, i) => ids.indexOf(id) !== i), brokenAnchors: anchors.map(a => a.hash.slice(1)).filter(id => id && !document.getElementById(id)) };
  });
  expect(integrity).toEqual({ duplicateIds: [], brokenAnchors: [] });
  await page.locator('#about').scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator('.about-portrait img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await expect(page.locator('.about-portrait img')).toHaveAttribute('src', /\/landing\/developer-character\.webp$/);
  await expect(page.locator('img[src*="portrait.jpg"]')).toHaveCount(0);
  await page.locator('#voice').scrollIntoViewIfNeeded();
  await expect(page.locator('.floating-contact img')).toHaveAttribute('src', /\/landing\/developer-character\.webp$/);
  await page.locator('.floating-contact-close').click();
  await expect(page.locator('.floating-contact')).toHaveCount(0);
  expect(await page.evaluate(() => sessionStorage.getItem('proworks-contact-dismissed'))).toBe('1');
  expect(errors).toEqual([]);
});

test('landing: mobile sections stay inside the viewport and support keyboard controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('progressbar')).toBeHidden();
  for (const section of await page.locator('[data-landing-section]').all()) {
    await section.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  }
  const target = page.locator('.concern-item').filter({ hasText: 'DATA ENGINEERING' });
  await target.focus(); await page.keyboard.press('Enter');
  await expect(target).toHaveAttribute('aria-pressed', 'true');
  expect(await target.evaluate(element => getComputedStyle(element).outlineStyle)).toBe('solid');
  await page.locator('.faq-item summary').last().focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.faq-item').last()).toHaveAttribute('open', '');
});

test('contact: direct email and Chatwork links without an enquiry form on development and production', async ({ page }) => {
  for (const origin of ['http://localhost:5173', 'http://localhost:8080']) {
    await page.goto(`${origin}/contact/?area=cloud`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('まずは、お話から');
    await expect(page.locator('form, input, textarea, select, .contact-draft')).toHaveCount(0);
    await expect(page.locator('.contact-page-channels a').first()).toHaveAttribute('href', 'mailto:pikachu.business107@gmail.com');
    await expect(page.locator('.contact-page-channels a').first()).toContainText('pikachu.business107@gmail.com');
    await expect(page.locator('.contact-page-channels a').last()).toHaveAttribute('href', 'https://www.chatwork.com/pikachu107');
    await expect(page.locator('.contact-page-channels a').last()).toContainText('pikachu107');
    await expect(page.locator('.contact-page-header .brand-type')).toContainText('proworks');
    await expect(page.locator('body')).not.toContainText(/asura|acudamour|arcdamour|アークダムール/i);
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    const portraitResponse = await page.request.get(origin === 'http://localhost:5173' ? '/landing/developer-character.webp' : 'http://localhost:8080/proworks/landing/developer-character.webp');
    expect(portraitResponse.status()).toBe(200);
  }
});

test('production landing: split 3D modules, fonts and landing assets render without browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('http://localhost:8080/proworks/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('progressbar')).toBeHidden();
  await expect(page.locator('#hero')).not.toHaveClass(/has-fallback/);
  await expect(page.locator('.canvas-layer canvas')).toHaveAttribute('data-rendering', 'points');
  await expect(page.locator('.canvas-layer canvas')).toHaveAttribute('data-phase', 'holding');
  await page.locator('#services .lp-heading').scrollIntoViewIfNeeded();
  await expect(page.locator('.site-header')).toHaveClass(/is-light/);
  await expect(page.locator('[data-landing-section]')).toHaveCount(11);
  await page.locator('#voice').scrollIntoViewIfNeeded();
  await expect(page.locator('#voice .feedback-row')).toHaveCount(1);
  const voicePhotos = page.locator('#voice .feedback-card .feedback-avatar img');
  await expect(voicePhotos).toHaveCount(14);
  await voicePhotos.evaluateAll(images => images.forEach(image => (image as HTMLImageElement).loading = 'eager'));
  await expect.poll(() => voicePhotos.evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  for (const image of await voicePhotos.all()) await expect(image).toHaveAttribute('src', /^\/proworks\/customer-voices\//);
  await page.locator('#about').scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator('.about-portrait img').evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  expect(errors).toEqual([]);
});
