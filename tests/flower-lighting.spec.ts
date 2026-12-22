import { test, expect } from '@playwright/test';

test('petal lighting casts soft shadows between overlapping layers without self-shadowing', async ({ page }) => {
  await page.goto('/works/', { waitUntil: 'domcontentloaded' });
  const result = await page.evaluate(async () => {
    const sculpturePath = '/src/three/sculpture.ts', lightingPath = '/src/three/flower-lighting.ts';
    const [{ Sculptor }, { flowerLighting }] = await Promise.all([
      import(/* @vite-ignore */ sculpturePath), import(/* @vite-ignore */ lightingPath),
    ]);
    const model = new Sculptor();
    model.patch((u: number, v: number) => ({ position: [u * 2 - 1, v * 2 - 1, 0], color: [1, 1, 1] }), 8, 8);
    model.patch((u: number, v: number) => ({ position: [(u - .5) * .50, (v - .5) * .50, .30], color: [1, 1, 1] }), 8, 8);
    const lighting = flowerLighting(model.finish());
    const normal: [number, number, number] = [0, 0, 1];
    return {
      shadowed: lighting([.144, -.21, 0], normal),
      exposed: lighting([-.75, .75, 0], normal),
      upperPetal: lighting([0, 0, .30], normal),
      grazing: lighting([-.75, .75, 0], [0, 1, 0]),
    };
  });
  expect(result.shadowed.visibility).toBeLessThan(.1);
  expect(result.exposed.visibility).toBeGreaterThan(.95);
  expect(result.upperPetal.visibility).toBeGreaterThan(.95);
  expect(result.exposed.diffuse).toBeGreaterThan(result.grazing.diffuse);
  expect(Object.values(result).every(light => Number.isFinite(light.diffuse) && Number.isFinite(light.visibility))).toBe(true);
});
