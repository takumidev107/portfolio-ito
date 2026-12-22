import { Sculptor, TAU, bezierLoop, clamp, colorMix, cubic, leaf, lerp, smooth, type Vec3 } from './sculpture';

// A broad, rounded rose petal. Unlike a polar sector, its outer edge closes
// into a real petal tip, so adjacent petals never become concentric rings.
const outline = bezierLoop([
  [[0, 0, 0], [-.24, .02, 0], [-.79, .19, 0], [-.94, .61, 0]],
  [[-.94, .61, 0], [-1.04, .99, 0], [-.50, 1.19, 0], [-.08, 1.105, 0]],
  [[-.08, 1.105, 0], [.27, 1.22, 0], [.91, 1.09, 0], [.97, .69, 0]],
  [[.97, .69, 0], [.99, .33, 0], [.35, .035, 0], [0, 0, 0]],
]);

export function makeRose() {
  const sculptor = new Sculptor();
  const pitch = .20;
  const head = (p: Vec3): Vec3 => [p[0], .65 + p[1] * Math.cos(pitch) - p[2] * Math.sin(pitch), p[1] * Math.sin(pitch) + p[2] * Math.cos(pitch)];
  const whorls = [
    { count: 3, base: .012, radius: .23, z: .49, height: .49, curl: .015 },
    { count: 4, base: .04, radius: .47, z: .19, height: .80, curl: .07 },
    { count: 5, base: .10, radius: .77, z: -.08, height: 1.02, curl: .15 },
    { count: 6, base: .21, radius: 1.08, z: -.34, height: 1.15, curl: .25 },
    { count: 7, base: .36, radius: 1.37, z: -.53, height: 1.14, curl: .34 },
    { count: 7, base: .53, radius: 1.60, z: -.67, height: 1.02, curl: .38 },
  ];
  whorls.forEach((whorl, layer) => {
    for (let petal = 0; petal < whorl.count; petal++) {
      const variation = Math.sin(petal * 9.71 + layer * 2.37);
      const angle = petal * TAU / whorl.count + layer * 2.399963 + variation * .085;
      sculptor.patch((u, v) => {
        const edge = outline(v), x = edge[0] * u, y = lerp(.565, edge[1], u);
        const along = clamp(y / 1.12), spread = Math.pow(Math.sin(along * Math.PI / 2), .94);
        const theta = angle + x * Math.PI / whorl.count * 1.28 - (1 - along) * (.33 + layer * .033);
        const radius = lerp(whorl.base, whorl.radius * (1 + variation * .065), spread)
          + Math.pow(along, 8) * (.025 + layer * .010);
        const folded = smooth(.68, 1, along);
        const z = whorl.z + whorl.height * Math.sin(along * Math.PI * .63)
          - whorl.curl * folded * (.55 + .45 * Math.pow(u, 4))
          - x * x * (.06 + layer * .023) * Math.sin(along * Math.PI)
          + .035 * Math.sin(x * 5 + petal * 1.3) * Math.pow(u, 6)
          + variation * .035 * spread + x * .028;
        const rim = Math.pow(u, 11) * smooth(.25, .75, along);
        let color = colorMix([.35 + layer * .018, .035, .075], [.98, .25, .34], smooth(.04, .94, along));
        color = colorMix(color, [1, .66, .69], rim * .90);
        color = colorMix(color, [.57, .055, .12], Math.abs(x) ** 4 * .13);
        return { position: head([Math.cos(theta) * radius, Math.sin(theta) * radius, z]),
          color, uv: [x, along], material: 3, wing: layer + 1, roughness: .9 };
      }, 42, 96, layer < 2 ? 2.2 : 1);
    }
  });
  // Three upright, tightly furled ribbons form the bud's asymmetric heart.
  for (let petal = 0; petal < 3; petal++) sculptor.patch((u, v) => {
    const a = petal * TAU / 3 + u * TAU * .65;
    const radius = .025 + v * .13 + u * .025;
    const z = .55 + v * .42 + Math.sin(u * Math.PI) * .06 - u * .035;
    return { position: head([Math.cos(a) * radius, Math.sin(a) * radius, z]),
      color: colorMix([.24, .02, .045], [1, .43, .49], smooth(.65, 1, v)),
      uv: [u * 2 - 1, v], material: 3, wing: 1, roughness: .88 };
  }, 44, 22, 2.4);
  sculptor.ellipsoid(head([0, 0, .86]), [.075, .075, .095], [.48, .055, .10], { material: 3, wing: 1, detail: 20, roughness: .9 });
  sculptor.patch((u, v) => {
    const a = u * TAU * 1.45, radius = .006 + u * .095 + (v - .5) * .025;
    return { position: head([Math.cos(a) * radius, Math.sin(a) * radius, .965 - u * .075 + Math.sin(v * Math.PI) * .024]),
      color: colorMix([.52, .06, .11], [.94, .32, .39], v), uv: [v * 2 - 1, u], material: 3, wing: 1, roughness: .9 };
  }, 72, 12, 2.4);
  sculptor.ellipsoid(head([0, 0, -.59]), [.30, .30, .19], [.065, .23, .07], { detail: 18 });
  for (let i = 0; i < 5; i++) sculptor.patch((u, v) => {
    const across = (v * 2 - 1) * Math.sin(u * Math.PI) * .095;
    const a = i * TAU / 5, r = .12 + u * .70;
    return { position: head([Math.cos(a) * r - Math.sin(a) * across, Math.sin(a) * r + Math.cos(a) * across, -.59 - u * .15 + Math.sin(u * Math.PI) * .09]),
      color: colorMix([.06, .23, .07], [.14, .35, .10], u), roughness: .8 };
  }, 26, 12);
  sculptor.tube(t => cubic(head([0, 0, -.61]), [-.10, -.27, -.36], [.07, -1.47, -.20], [-.13, -2.30, -.08], t), t => .043 - t * .018,
    t => colorMix([.14, .36, .085], [.055, .24, .065], t), { segments: 44, sides: 10 });
  sculptor.tube(t => cubic([-.02, -1.20, -.15], [-.24, -1.17, -.12], [-.38, -1.12, -.08], [-.47, -1.07, -.05], t), .013, [.11, .36, .12], { segments: 12, sides: 6 });
  leaf(sculptor, [-.28, -1.18, -.08], 1.42, 1.06, .32, [.10, .40, .16]);
  sculptor.tube(t => cubic([-.025, -1.63, -.12], [.14, -1.61, -.06], [.28, -1.49, -.02], [.35, -1.42, 0], t), .012, [.09, .34, .12], { segments: 12, sides: 6 });
  leaf(sculptor, [.21, -1.56, -.02], -1.20, .99, .29, [.08, .35, .14]);
  leaf(sculptor, [-.065, -1.87, -.10], 1.90, .61, .20, [.10, .35, .10]);
  for (const y of [-.9, -1.66]) sculptor.tube(t => cubic([0, y, -.14], [.09, y + .02, -.11], [.17, y + .06, -.08], [.10, y + .14, -.09], t), t => .032 * (1 - t) + .001, [.24, .26, .085], { segments: 8, sides: 6 });
  return sculptor.finish();
}
