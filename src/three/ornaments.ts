import { Sculptor, TAU, clamp, colorMix, cubic, lerp, smooth, type Vec3 } from './sculpture';

export function makeFan() {
  const sculptor = new Sculptor();
  const origin: Vec3 = [0, -1.45, 0];
  const blade = (r: number, t: number): Vec3 => {
    const a = lerp(-1.30, 1.30, t);
    const pleat = (Math.abs((t * 20 % 1) * 2 - 1) - .5) * .12;
    return [Math.sin(a) * r, origin[1] + Math.cos(a) * r, pleat * r / 2.7];
  };
  sculptor.patch((u, v) => {
    const r = lerp(.78, 2.68, u), p = blade(r, v);
    const color = colorMix([.25, .62, .79], [.90, .95, .95], .35 + .65 * smooth(.1, 1, u));
    return { position: p, color, uv: [v, u], material: 6, roughness: .75 };
  }, 42, 240);
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    sculptor.tube(u => {
      const p = blade(lerp(.03, 2.72, u), t);
      return [p[0], p[1], p[2] + .012];
    }, i === 0 || i === 20 ? .023 : .010, [.045, .095, .135], { segments: 30, sides: 6, roughness: .35 });
  }
  for (const radius of [2.68, 2.62, .83]) sculptor.tube(t => blade(radius, t), radius === 2.62 ? .006 : .014, radius === 2.62 ? [.79, .60, .24] : [.16, .53, .69], { segments: 150, sides: 6, roughness: .28 });
  sculptor.ellipsoid([0, -1.45, .06], [.10, .10, .04], [.72, .49, .18], { detail: 20, material: 4, roughness: .21 });
  sculptor.ellipsoid([0, -1.45, .10], [.035, .035, .01], [.09, .18, .24], { detail: 12 });
  sculptor.tube(t => cubic([.0, -1.47, .01], [.12, -1.70, -.01], [-.16, -1.80, .02], [-.05, -1.99, .03], t), .018, [.08, .44, .60], { segments: 32, sides: 7 });
  sculptor.ellipsoid([-.05, -1.99, .03], [.062, .055, .05], [.73, .54, .23], { detail: 12, material: 4 });
  for (let i = 0; i < 15; i++) {
    const a = i / 15 * TAU;
    sculptor.tube(t => [-.05 + Math.cos(a) * (.025 + t * .06), -2.02 - t * .39, .03 + Math.sin(a) * (.026 + t * .024)], t => .008 * (1 - t * .65), [.10, .46, .65], { segments: 10, sides: 5 });
  }
  return sculptor.finish();
}

export function makeHeart() {
  const sculptor = new Sculptor();
  for (const side of [-1, 1]) sculptor.patch((u, v) => {
    const angle = v * TAU;
    const x = 16 * Math.pow(Math.sin(angle), 3) / 8.9;
    const y = (13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)) / 8.9 + .24;
    const z = side * .73 * Math.sqrt(Math.max(0, 1 - u * u));
    const color = colorMix([.42, .008, .034], [.74, .035, .09], .5 + y * .12);
    return { position: [x * u, y * u, z], color, material: 5, roughness: .12, uv: [u, v] };
  }, 70, 180);
  return sculptor.finish();
}

export function makeFuji() {
  const sculptor = new Sculptor();
  const noise = (x: number, y: number) => {
    const hash = (a: number, b: number) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
    const a = Math.floor(x), b = Math.floor(y), u = smooth(0, 1, x - a), v = smooth(0, 1, y - b);
    return lerp(lerp(hash(a, b), hash(a + 1, b), u), lerp(hash(a, b + 1), hash(a + 1, b + 1), u), v);
  };
  sculptor.patch((u, v) => {
    const angle = v * TAU;
    const radius = .14 + u * 2.25;
    const disturbance = noise(Math.cos(angle) * 4 + u * 2, Math.sin(angle) * 4 - u);
    const ridges = Math.sin(angle * 15 + disturbance * 3.4 + u * 3) * .017;
    const rock = (noise(Math.cos(angle) * radius * 8, Math.sin(angle) * radius * 8) - .5) * .055 + (disturbance - .5) * .10;
    const y = 1.52 - Math.pow(u, .77) * 2.65 + (ridges + rock) * Math.sqrt(u);
    const r = radius * (1 + ridges * u);
    const snowline = .29 + Math.sin(angle * 7) * .035 + Math.sin(angle * 19) * .016 + disturbance * .025;
    const snow = 1 - smooth(snowline - .018, snowline + .008, u);
    let color = colorMix([.055, .16, .29], [.025, .065, .13], u);
    color = colorMix(color, [.78, .87, .90], snow);
    if (snow > .5) color = colorMix(color, [.44, .61, .71], clamp(-ridges * 6));
    return { position: [Math.cos(angle) * r, y, Math.sin(angle) * r * .65], color, uv: [v, u], material: 9, roughness: .96 };
  }, 90, 180);
  sculptor.patch((u, v) => {
    const angle = v * TAU, radius = u * .14;
    return { position: [Math.cos(angle) * radius, 1.43 + u * .09, Math.sin(angle) * radius * .65], color: colorMix([.18, .29, .35], [.81, .89, .91], u), roughness: .9 };
  }, 12, 80);
  sculptor.patch((u, v) => {
    const a = v * TAU, r = u * .91;
    return { position: [.87 + Math.cos(a) * r, 1.0 + Math.sin(a) * r, -1.34], color: colorMix([.98, .19, .055], [.70, .034, .012], u * .6), material: 7, roughness: 1 };
  }, 22, 120);
  for (const side of [-1, 1]) sculptor.patch((u, v) => {
    const x = lerp(-2.7, 2.7, u), depth = lerp(-.9, .9, v);
    const y = -1.18 + Math.sin(x * 1.8 + side) * .07 + Math.sin(x * 3.6) * .025 - v * .07;
    return { position: [x, y, -.50 - Math.abs(depth) * .8], color: [.08, .16, .23], roughness: 1 };
  }, 65, 8);
  sculptor.patch((u, v) => ({ position: [lerp(-2.65, 2.65, u), -1.15 + Math.sin(u * 15) * .035 + (v - .5) * .15, .55 + v * .45], color: [.30, .47, .57], material: 8, roughness: 1 }), 80, 4, 1.5);
  return sculptor.finish();
}
