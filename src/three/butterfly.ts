import { Sculptor, TAU, bezierLoop, clamp, colorMix, cubic, lerp, smooth, type Curve, type Vec3 } from './sculpture';

const forewing = bezierLoop([
  [[.10, .20, 0], [.22, .80, 0], [.47, 1.43, 0], [1.24, 1.81, 0]],
  [[1.24, 1.81, 0], [1.63, 2.06, 0], [2.02, 2.05, 0], [2.20, 1.66, 0]],
  [[2.20, 1.66, 0], [2.45, 1.27, 0], [2.43, .83, 0], [2.32, .61, 0]],
  [[2.32, .61, 0], [2.22, .26, 0], [1.97, .03, 0], [1.72, -.12, 0]],
  [[1.72, -.12, 0], [1.12, -.20, 0], [.38, -.02, 0], [.10, .20, 0]],
]);
const hindwing = bezierLoop([
  [[.10, .03, 0], [.51, .14, 0], [1.21, .08, 0], [1.72, -.12, 0]],
  [[1.72, -.12, 0], [2.03, -.31, 0], [1.99, -.83, 0], [1.68, -1.15, 0]],
  [[1.68, -1.15, 0], [1.47, -1.48, 0], [1.11, -1.65, 0], [.86, -1.54, 0]],
  [[.86, -1.54, 0], [.43, -1.49, 0], [.16, -.92, 0], [.10, -.54, 0]],
  [[.10, -.54, 0], [.06, -.35, 0], [.08, -.12, 0], [.10, .03, 0]],
]);

function wingDepth(x: number, y: number, upper: boolean) {
  return .12 + x * .11 + .12 * Math.sin(x * 1.5) * Math.cos(y * 1.8) + (upper ? .018 : -.055);
}

export function makeButterfly() {
  const sculptor = new Sculptor();
  for (const side of [-1, 1]) for (const upper of [false, true]) {
    const outline = upper ? forewing : hindwing;
    const center: Vec3 = upper ? [1.23, .87, 0] : [.94, -.67, 0];
    sculptor.patch((u, v) => {
      const edge = outline(v), x = lerp(center[0], edge[0], u), y = lerp(center[1], edge[1], u);
      const scallop = .012 * Math.sin(v * TAU * (upper ? 13 : 16)) * Math.pow(u, 15);
      const z = wingDepth(x, y, upper) + scallop;
      const band = smooth(.83, .94, u);
      const brightness = .72 + .22 * Math.sin(x * 2.4 + y * .4);
      let color = colorMix([.012, .14, .55], [.028, .66 * brightness, .99], .25 + .75 * smooth(.08, 1.9, x));
      const scales = Math.sin(x * 210) * Math.sin(y * 145 + x * 12) * .028;
      color = color.map(c => clamp(c + scales)) as Vec3;
      color = colorMix(color, [.012, .025, .065], band);
      // Discrete ivory submarginal spots, rather than a white outline.
      if (upper && u > .91 && u < .963 && v > .22 && v < .62) {
        const spots = Math.pow(Math.max(0, Math.cos((v - .24) * TAU * 15)), 14);
        color = colorMix(color, [.87, .92, .90], spots * .8);
      }
      return { position: [side * x, y, z], color, uv: [x, y], material: 2, roughness: .29, wing: side };
    }, 30, 150);

    // Raised primary and branching veins follow the actual wing planform.
    const endpoints = upper ? [[.68, 1.37], [1.19, 1.78], [1.77, 1.86], [2.17, 1.43], [2.32, .91], [2.18, .44], [1.73, -.10]] : [[1.68, -.19], [1.84, -.60], [1.65, -1.13], [1.18, -1.51], [.83, -1.48], [.40, -1.06]];
    endpoints.forEach(([endX, endY]) => {
      const root: Vec3 = [.11, upper ? .22 : -.14, 0];
      const vein: Curve = t => {
        const p = cubic(root, [endX * .39, lerp(root[1], endY, .20), 0], [endX * .68, endY * .82, 0], [endX, endY, 0], t * .94);
        return [side * p[0], p[1], wingDepth(p[0], p[1], upper) + .010];
      };
      sculptor.tube(vein, t => .010 * (1 - t * .45), [.022, .11, .19], { segments: 24, sides: 5, wing: side, importance: 2, roughness: .43 });
    });
  }
  // Head, furry thorax, and an articulated abdomen keep the silhouette legible.
  sculptor.ellipsoid([0, .38, .18], [.12, .32, .13], [.035, .055, .065], { detail: 22, roughness: .78 });
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    sculptor.ellipsoid([0, .12 - t * .91, .16], [.092 * (1 - t * .50), .092, .092 * (1 - t * .35)], i % 2 ? [.035, .062, .07] : [.065, .11, .12], { detail: 10, roughness: .65 });
  }
  sculptor.ellipsoid([0, .72, .17], [.107, .10, .09], [.04, .052, .06], { detail: 16 });
  for (const side of [-1, 1]) {
    sculptor.ellipsoid([side * .082, .745, .21], [.047, .054, .041], [.10, .19, .20], { roughness: .17, detail: 13 });
    sculptor.tube(t => cubic([side * .047, .78, .17], [side * .12, 1.10, .17], [side * .32, 1.26, .15], [side * .35, 1.33, .12], t), t => .009 - t * .004, [.17, .21, .22], { segments: 28, sides: 6, importance: 4 });
    sculptor.ellipsoid([side * .35, 1.33, .12], [.023, .047, .018], [.22, .27, .28], { tilt: -side * .45, detail: 9 });
    for (let i = 0; i < 3; i++) sculptor.tube(t => cubic([side * .07, .42 - i * .12, .14], [side * .21, .26 - i * .14, .25], [side * .29, .04 - i * .12, .31], [side * .37, -.02 - i * .14, .25], t), .006, [.17, .22, .23], { segments: 13, sides: 5 });
  }
  return sculptor.finish();
}
