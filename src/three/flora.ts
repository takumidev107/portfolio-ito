import { Sculptor, TAU, colorMix, cubic, bezierLoop, leaf, lerp, rotate, smooth, type Vec3, type Curve } from './sculpture';

// Six Bezier arcs retain the rounded lobes and small cleft of a real sakura.
const cherryOutline = bezierLoop([
  [[0, .045, 0], [-.30, .20, 0], [-.78, .65, 0], [-.79, 1.23, 0]],
  [[-.79, 1.23, 0], [-.83, 1.75, 0], [-.40, 2.02, 0], [-.14, 1.93, 0]],
  [[-.14, 1.93, 0], [-.075, 1.88, 0], [-.035, 1.79, 0], [0, 1.74, 0]],
  [[0, 1.74, 0], [.035, 1.79, 0], [.075, 1.88, 0], [.14, 1.93, 0]],
  [[.14, 1.93, 0], [.40, 2.02, 0], [.83, 1.75, 0], [.79, 1.23, 0]],
  [[.79, 1.23, 0], [.78, .65, 0], [.30, .20, 0], [0, .045, 0]],
]);

function cherryPetal(sculptor: Sculptor, angle: number, scale: number, center: Vec3, variation: number, detachedId = 0) {
  sculptor.patch((u, v) => {
    const edge = cherryOutline(v), x = edge[0] * u, y = lerp(.98, edge[1], u);
    const along = y / 1.95;
    // A sunken throat, raised shoulders and individually rolled rims catch light.
    const cup = -.20 * Math.sin(along * Math.PI) + .38 * along * along
      + .30 * x * x + .07 * x * Math.sin(variation * 2.3)
      + .024 * Math.sin(x * 8 + y * 5 + variation) * Math.pow(u, 4);
    const edgeCurl = .075 * Math.pow(u, 9) * (.4 + .6 * smooth(.5, 1.4, y));
    const pitch = Math.sin(variation * 2.7) * .065;
    const position = rotate([x * scale, y * scale, (cup + edgeCurl + y * pitch) * scale], angle, center);
    const blush = smooth(.10, 1.78, y);
    let color = colorMix([.62, .055, .19], [1, .66, .76], blush);
    color = colorMix(color, [1, .85, .87], Math.pow(u, 10) * .52);
    return { position, color, uv: [x, y], material: detachedId ? 10 + detachedId : 1, wing: variation + 1, roughness: .8 };
  }, 40, 108);
}

export function makeSakura() {
  const sculptor = new Sculptor();
  for (let i = 0; i < 5; i++) {
    cherryPetal(sculptor, i * TAU / 5 + .035 + Math.sin(i * 8) * .025,
      1 + Math.sin(i * 7) * .035, [0, 0, Math.sin(i * 3) * .025], i);
  }
  sculptor.ellipsoid([0, .012, -.015], [.21, .20, .115], [.53, .045, .15], { detail: 22, roughness: .85 });
  for (let i = 0; i < 52; i++) {
    const angle = i * 2.399963, ring = .12 + (i % 13) / 13 * .29;
    const height = .24 + .14 * (.5 + .5 * Math.sin(i * 2.1));
    const tip: Vec3 = [Math.cos(angle) * ring, Math.sin(angle) * ring, height];
    const filament: Curve = t => cubic(
      [Math.cos(angle) * .065, Math.sin(angle) * .065, .035],
      [Math.cos(angle + .13) * ring * .35, Math.sin(angle + .13) * ring * .35, .19],
      [tip[0] * .91, tip[1] * .91, height + .09], tip, t);
    sculptor.tube(filament, t => .0065 * (1 - .30 * t), t => colorMix([.83, .29, .39], [1, .86, .65], t),
      { segments: 17, sides: 6, material: 4, importance: 7, roughness: .8 });
    sculptor.ellipsoid(tip, [.029, .019, .024], [.97, .55, .08], { tilt: angle, material: 4, detail: 8 });
    sculptor.ellipsoid([tip[0] + .016, tip[1] + .006, tip[2] + .007], [.020, .018, .020], [1, .81, .24], { material: 4, detail: 7 });
  }
  sculptor.tube(t => cubic([0, 0, .02], [.02, .02, .28], [-.025, .04, .40], [0, .045, .44], t), .011, [.98, .85, .61], { material: 4, sides: 7, segments: 16, importance: 8 });
  sculptor.ellipsoid([0, .045, .44], [.025, .021, .015], [.74, .85, .30], { material: 4, detail: 9 });
  sculptor.tube(t => cubic([0, 0, -.13], [-.04, -.42, -.31], [-.52, -.92, -.43], [-.85, -1.24, -.45], t), t => .032 - t * .010, [.27, .18, .105], { segments: 25, sides: 8 });
  for (let i = 0; i < 5; i++) leaf(sculptor, [0, 0, -.50], i * TAU / 5, .39, .07, [.10, .16, .045]);
  cherryPetal(sculptor, -.65, .21, [2.0, -.87, -.3], 2, 1);
  cherryPetal(sculptor, 1.05, .16, [-2.16, .69, -.5], 1, 2);
  cherryPetal(sculptor, 2.5, .13, [1.48, 1.65, -.2], 4, 3);
  return sculptor.finish();
}

