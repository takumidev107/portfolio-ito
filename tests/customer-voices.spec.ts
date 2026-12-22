import { test, expect } from '@playwright/test';

async function openVoice(page: import('@playwright/test').Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 60_000 });
  await page.locator('#voice').scrollIntoViewIfNeeded();
  await page.mouse.move(8, 8);
}

const positions = (page: import('@playwright/test').Page) => page.locator('.feedback-track').evaluateAll(tracks => tracks.map(track => new DOMMatrix(getComputedStyle(track).transform).m41));

async function focusForReading(page: import('@playwright/test').Page) {
  await page.getByRole('button', { name: '企業・個人の声の次の感想を見る' }).focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('#feedback-all')).toBeFocused();
}

test('voice cards keep flowing through hover and mouse clicks, with pause and keyboard controls', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await openVoice(page);
  const content = page.locator('.feedback-content');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(content).toHaveAttribute('data-revealed', 'true');
  await expect(content).toHaveAttribute('data-paused', 'false');
  const initial = await positions(page);
  await page.waitForFunction(initial => {
    const current = [...document.querySelectorAll('.feedback-track')].map(track => new DOMMatrix(getComputedStyle(track).transform).m41);
    return current.length === 1 && current[0] < initial[0] - 3;
  }, initial);
  const rail = page.locator('#feedback-all');
  await rail.hover();
  await expect.poll(() => rail.locator('.feedback-track').evaluate(track => track.getAnimations()[0]?.playState)).toBe('running');
  const hovered = await positions(page);
  await expect.poll(async () => (await positions(page))[0]).toBeLessThan(hovered[0] - 3);
  await rail.click({ position: { x: 150, y: 100 } });
  await expect(page.locator('[data-feedback-group="all"]')).toHaveAttribute('data-manual', 'false');
  await expect(content).toHaveAttribute('data-paused', 'false');
  const clicked = await positions(page);
  await expect.poll(async () => (await positions(page))[0]).toBeLessThan(clicked[0] - 3);
  await page.getByRole('button', { name: 'お客様の声の自動再生を停止する' }).click();
  await expect(content).toHaveAttribute('data-paused', 'true');
  const loop = await rail.locator('.feedback-track').evaluate(track => {
    const animation = track.getAnimations()[0];
    const duration = Number(animation.effect!.getTiming().duration);
    const sampleAt = (time: number) => {
      animation.currentTime = time;
      const x = track.parentElement!.getBoundingClientRect().left + 100;
      const card = [...track.querySelectorAll('.feedback-panel')].find(card => {
        const bounds = card.getBoundingClientRect();
        return bounds.left <= x && bounds.right > x;
      })!;
      return { title: card.querySelector('h4')!.textContent, left: card.getBoundingClientRect().left };
    };
    return { before: sampleAt(duration - 16), after: sampleAt(duration + 16) };
  });
  expect(loop.after.title).toBe(loop.before.title);
  expect(Math.abs(loop.after.left - loop.before.left)).toBeLessThan(3);
  await page.mouse.move(8, 8);
  await expect.poll(() => rail.locator('.feedback-track').evaluate(track => track.getAnimations()[0]?.playState)).toBe('paused');
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const stopped = await positions(page);
  await page.waitForTimeout(200);
  expect(await positions(page)).toEqual(stopped);
  await page.getByRole('button', { name: 'お客様の声の自動再生を再開する' }).click();
  await focusForReading(page);
  await expect(page.locator('[data-feedback-group="all"]')).toHaveAttribute('data-manual', 'true');
  const beforeKey = await rail.evaluate(element => element.scrollLeft);
  await page.keyboard.press('ArrowRight');
  await expect(rail).toHaveCSS('outline-style', 'solid');
  await expect.poll(() => rail.evaluate(element => element.scrollLeft)).toBeGreaterThan(beforeKey);
  await page.getByRole('button', { name: 'お客様の声の自動再生を再開する' }).click();
  await expect(page.locator('[data-feedback-group="all"]')).toHaveAttribute('data-manual', 'false');
  await rail.hover();
  // Switch near the end of the loop to verify the currently visible comment
  // survives rotation from the duplicate group into native scrolling.
  await rail.locator('.feedback-track').evaluate(track => {
    const animation = track.getAnimations()[0];
    animation.currentTime = Number(animation.effect!.getTiming().duration) - 2000;
  });
  const visibleTopic = () => rail.evaluate(rail => {
    const x = rail.getBoundingClientRect().left + 100;
    return [...rail.querySelectorAll('.feedback-panel')].find(card => {
      const bounds = card.getBoundingClientRect();
      return bounds.left <= x && bounds.right > x;
    })?.querySelector('.feedback-evaluation strong')?.textContent;
  });
  const beforeReading = await visibleTopic();
  expect(beforeReading).toBeTruthy();
  await focusForReading(page);
  await expect(page.locator('[data-feedback-group="all"]')).toHaveAttribute('data-manual', 'true');
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  expect(await visibleTopic()).toBe(beforeReading);
  await page.getByRole('button', { name: 'お客様の声の自動再生を再開する' }).click();
  await page.locator('#hero').scrollIntoViewIfNeeded();
  await expect(content).toHaveAttribute('data-paused', 'true');
  await page.locator('#voice').scrollIntoViewIfNeeded();
  await expect(content).toHaveAttribute('data-paused', 'false');
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, value: true }); document.dispatchEvent(new Event('visibilitychange')); });
  await expect(content).toHaveAttribute('data-paused', 'true');
  await page.evaluate(() => { delete (document as unknown as { hidden?: boolean }).hidden; document.dispatchEvent(new Event('visibilitychange')); });
  await expect(content).toHaveAttribute('data-paused', 'false');
  expect(errors).toEqual([]);
});

test('automatic flow starts on entry and keeps moving after resizing to a phone width', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.getByRole('progressbar')).toBeHidden({ timeout: 60_000 });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator('#voice').scrollIntoViewIfNeeded();
    await page.mouse.move(8, 8);
    await expect(page.locator('.feedback-content')).toHaveAttribute('data-paused', 'false');
    await expect(page.locator('.feedback-row')).toHaveAttribute('data-manual', 'false');
    const initial = (await positions(page))[0];
    await expect.poll(async () => (await positions(page))[0]).toBeLessThan(initial - 10);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test('feedback stays honest, accessible and responsive with motion reduced', async ({ page }) => {
  await openVoice(page);
  await expect(page.locator('.feedback-row')).toHaveCount(1);
  await expect(page.locator('.feedback-card')).toHaveCount(14);
  await expect(page.locator('.feedback-card[data-status="published"]')).toHaveCount(0);
  await expect(page.locator('.feedback-card[data-status="sample"]')).toHaveCount(14);
  await expect(page.locator('.feedback-notice')).toContainText('コメントは架空のサンプル');
  expect(new Set(await page.locator('.feedback-card h4').allTextContents()).size).toBe(14);
  expect(new Set(await page.locator('.feedback-card .feedback-body').allTextContents()).size).toBe(14);
  await expect(page.locator('.feedback-card .feedback-footer-label').filter({ hasText: '写真はイメージ・コメントはサンプル' })).toHaveCount(14);
  await expect(page.locator('.feedback-playback')).toHaveCount(0);
  await expect(page.locator('.feedback-track').first()).toHaveCSS('animation-name', 'none');
  for (const audience of ['individual', 'business']) {
    await expect(page.locator(`.feedback-card[data-audience="${audience}"]`)).toHaveCount(7);
  }
  expect(await page.locator('.feedback-card').evaluateAll(cards => cards.every((card, i) => card.getAttribute('data-audience') === (i % 2 ? 'individual' : 'business')))).toBe(true);
  await expect(page.locator('.feedback-group--copy')).toBeHidden();
  await expect(page.locator('.feedback-group--copy')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('.feedback-group--copy')).toHaveAttribute('inert', '');
  const photos = page.locator('.feedback-card .feedback-avatar img');
  await expect(photos).toHaveCount(14);
  expect(new Set(await photos.evaluateAll(images => images.map(image => image.getAttribute('src')))).size).toBe(14);
  await photos.evaluateAll(images => images.forEach(image => (image as HTMLImageElement).loading = 'eager'));
  await expect.poll(() => photos.evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  for (const width of [320, 390, 600, 768, 980, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator('#voice').scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test('mobile swipe stops automatic feedback motion and scrolls the cards natively', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openVoice(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const rail = page.locator('#feedback-all');
  await rail.scrollIntoViewIfNeeded();
  const box = await rail.boundingBox();
  if (!box) throw new Error('The feedback row is not visible.');
  const y = Math.min(700, box.y + box.height / 2);
  const cdp = await page.context().newCDPSession(page);
  let active = false;
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  try {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 315, y, id: 1 }] });
    active = true;
    await expect(page.locator('[data-feedback-group="all"]')).toHaveAttribute('data-manual', 'true');
    for (const x of [285, 245, 205, 165, 125]) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y, id: 1 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    active = false;
    await expect.poll(() => rail.evaluate(element => element.scrollLeft)).toBeGreaterThan(50);
    await expect(page.locator('.feedback-content')).toHaveAttribute('data-paused', 'true');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  } finally {
    if (active) await cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
    await cdp.detach();
  }
});
