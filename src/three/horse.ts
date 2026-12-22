import { Sculptor, TAU, clamp, colorMix, cubic, lerp, normalize, rotate, type Vec3 } from './sculpture';
import { HORSE_HIND_LEGS } from './horse-rig';

interface Ellipsoid { c: Vec3; r: Vec3; tilt: number; }
interface Bone { a: Vec3; b: Vec3; start: number; end: number; }

/** A continuous anatomical isosurface: muscle volumes fuse into the torso
 * and the limbs are tapered bones, never a collection of disconnected balls. */
export function makeHorse() {
  const sculptor = new Sculptor();
  const muscles: Ellipsoid[] = [
    { c: [-.19, .27, 0], r: [.97, .52, .36], tilt: 0 },
    { c: [-.84, .32, 0], r: [.53, .56, .40], tilt: -.20 },
    { c: [.49, .28, 0], r: [.45, .63, .39], tilt: -.10 },
    { c: [.56, .63, 0], r: [.29, .59, .28], tilt: -.35 },
    { c: [.85, 1.10, 0], r: [.23, .48, .23], tilt: -.37 },
    { c: [1.11, 1.47, 0], r: [.28, .24, .205], tilt: -.35 },
    { c: [1.37, 1.41, 0], r: [.38, .18, .175], tilt: -.36 },
    { c: [1.63, 1.28, 0], r: [.19, .135, .155], tilt: -.2 },
    { c: [1.10, 1.31, .02], r: [.19, .21, .20], tilt: -.35 },
    { c: [1.01, 1.84, -.13], r: [.067, .24, .065], tilt: -.22 },
    { c: [1.20, 1.84, .12], r: [.066, .23, .062], tilt: -.35 },
    { c: [.49, .01, .24], r: [.205, .38, .18], tilt: -.07 },
    { c: [.53, .00, -.24], r: [.19, .35, .17], tilt: .12 },
    { c: [-.85, -.02, .24], r: [.29, .46, .22], tilt: -.38 },
    { c: [-.86, -.05, -.24], r: [.25, .44, .20], tilt: -.42 },
  ];
  const bones: Bone[] = [
    { a: [.52, .10, .25], b: [.63, -.70, .25], start: .145, end: .10 },
    { a: [.63, -.70, .25], b: [.53, -1.35, .25], start: .073, end: .060 },
    { a: [.53, -1.35, .25], b: [.61, -1.56, .25], start: .085, end: .065 },
    { a: [.55, .06, -.25], b: [.78, -.67, -.25], start: .13, end: .095 },
    { a: [.78, -.67, -.25], b: [.88, -1.32, -.25], start: .070, end: .055 },
    { a: [.88, -1.32, -.25], b: [.98, -1.53, -.25], start: .078, end: .062 },
    ...HORSE_HIND_LEGS.flatMap((leg, side): Bone[] => {
      const radii = side === 0 ? [[.23, .145], [.14, .085], [.077, .055], [.071, .060]] : [[.20, .13], [.12, .075], [.068, .055]];
      const joints = [leg.hip, leg.stifle, leg.hock, leg.fetlock, leg.toe];
      return radii.map(([start, end], i) => ({ a: [...joints[i]], b: [...joints[i + 1]], start, end }));
    }),
  ];
  function field(x: number, y: number, z: number) {
    let distance = 10;
    const union = (d: number, k: number) => {
      const h = Math.max(k - Math.abs(distance - d), 0) / k;
      distance = Math.min(distance, d) - h * h * h * k / 6;
    };
    for (const muscle of muscles) {
      const dx = x - muscle.c[0], dy = y - muscle.c[1], dz = z - muscle.c[2];
      const px = dx * Math.cos(muscle.tilt) + dy * Math.sin(muscle.tilt);
      const py = -dx * Math.sin(muscle.tilt) + dy * Math.cos(muscle.tilt);
      const k0 = Math.hypot(px / muscle.r[0], py / muscle.r[1], dz / muscle.r[2]);
      const k1 = Math.hypot(px / muscle.r[0] ** 2, py / muscle.r[1] ** 2, dz / muscle.r[2] ** 2);
      union(k0 * (k0 - 1) / (k1 || .0001), .17);
    }
    for (const bone of bones) {
      const ax = x - bone.a[0], ay = y - bone.a[1], az = z - bone.a[2];
      const bx = bone.b[0] - bone.a[0], by = bone.b[1] - bone.a[1], bz = bone.b[2] - bone.a[2];
      const t = clamp((ax * bx + ay * by + az * bz) / (bx * bx + by * by + bz * bz));
      union(Math.hypot(ax - bx * t, ay - by * t, az - bz * t) - lerp(bone.start, bone.end, t), .115);
    }
    return distance;
  }

  const dimensions = [78, 72, 29], min: Vec3 = [-2.38, -1.72, -.62], max: Vec3 = [1.91, 2.13, .62];
  const step = dimensions.map((n, i) => (max[i] - min[i]) / (n - 1));
  const [nx, ny, nz] = dimensions;
  const index = (x: number, y: number, z: number) => (x * ny + y) * nz + z;
  const values = new Float32Array(nx * ny * nz);
  for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) for (let z = 0; z < nz; z++) values[index(x, y, z)] = field(min[0] + x * step[0], min[1] + y * step[1], min[2] + z * step[2]);
  const gradients = new Float32Array(values.length * 3);
  for (let x = 1; x < nx - 1; x++) for (let y = 1; y < ny - 1; y++) for (let z = 1; z < nz - 1; z++) {
    const k = index(x, y, z) * 3;
    gradients[k] = (values[index(x + 1, y, z)] - values[index(x - 1, y, z)]) / step[0];
    gradients[k + 1] = (values[index(x, y + 1, z)] - values[index(x, y - 1, z)]) / step[1];
    gradients[k + 2] = (values[index(x, y, z + 1)] - values[index(x, y, z - 1)]) / step[2];
  }
  function normalAt(p: Vec3): Vec3 {
    const grid = p.map((v, i) => clamp((v - min[i]) / step[i], 1, dimensions[i] - 2.001));
    const base = grid.map(Math.floor), t = grid.map((v, i) => v - base[i]);
    const normal: Vec3 = [0, 0, 0];
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) {
      const weight = (a ? t[0] : 1 - t[0]) * (b ? t[1] : 1 - t[1]) * (c ? t[2] : 1 - t[2]);
      const i = index(base[0] + a, base[1] + b, base[2] + c) * 3;
      for (let j = 0; j < 3; j++) normal[j] += gradients[i + j] * weight;
    }
    return normalize(normal);
  }
  const offsets: Vec3[] = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
  const tetrahedra = [[0, 5, 1, 6], [0, 1, 2, 6], [0, 2, 3, 6], [0, 3, 7, 6], [0, 7, 4, 6], [0, 4, 5, 6]];
  for (let x = 0; x < nx - 1; x++) for (let y = 0; y < ny - 1; y++) for (let z = 0; z < nz - 1; z++) {
    const samples = offsets.map(o => values[index(x + o[0], y + o[1], z + o[2])]);
    if (samples.every(v => v >= 0) || samples.every(v => v < 0)) continue;
    const points = offsets.map(o => [min[0] + (x + o[0]) * step[0], min[1] + (y + o[1]) * step[1], min[2] + (z + o[2]) * step[2]] as Vec3);
    const interpolate = (a: number, b: number): Vec3 => {
      const t = samples[a] / (samples[a] - samples[b]);
      return [lerp(points[a][0], points[b][0], t), lerp(points[a][1], points[b][1], t), lerp(points[a][2], points[b][2], t)];
    };
    const triangle = (a: Vec3, b: Vec3, c: Vec3) => {
      const center = (a[1] + b[1] + c[1]) / 3;
      const color = colorMix([.30, .48, .63], [.58, .75, .85], .42 + .12 * Math.sin(center * 2));
      sculptor.triangle(a, b, c, color, 0, [normalAt(a), normalAt(b), normalAt(c)]);
    };
    for (const tetrahedron of tetrahedra) {
      const inside = tetrahedron.filter(i => samples[i] < 0), outside = tetrahedron.filter(i => samples[i] >= 0);
      if (inside.length === 1) triangle(interpolate(inside[0], outside[0]), interpolate(inside[0], outside[1]), interpolate(inside[0], outside[2]));
      else if (inside.length === 3) triangle(interpolate(outside[0], inside[0]), interpolate(outside[0], inside[2]), interpolate(outside[0], inside[1]));
      else if (inside.length === 2) {
        const a = interpolate(inside[0], outside[0]), b = interpolate(inside[0], outside[1]), c = interpolate(inside[1], outside[0]), d = interpolate(inside[1], outside[1]);
        triangle(a, b, c); triangle(b, d, c);
      }
    }
  }
  const hoofs: [Vec3, number][] = [[[.68, -1.61, .25], -.12], [[1.04, -1.58, -.25], -.18], [[-2.29, .24, .25], -.9], [[-1.87, -1.15, -.25], -.65]];
  for (const [center, tilt] of hoofs) {
    const outline = (angle: number, size: number): Vec3 => [Math.sign(Math.cos(angle)) * Math.pow(Math.abs(Math.cos(angle)), .53) * .15 * size, 0, Math.sign(Math.sin(angle)) * Math.pow(Math.abs(Math.sin(angle)), .53) * .11 * size];
    sculptor.patch((u, v) => {
      const p = outline(v * TAU, lerp(1.05, .80, u)); p[1] = (u - .5) * .18;
      return { position: rotate(p, tilt, center), color: u > .86 ? [.26, .38, .44] : [.045, .09, .125], roughness: .41 };
    }, 8, 32);
    for (const side of [-1, 1]) sculptor.patch((u, v) => {
      const p = outline(v * TAU, u * (side > 0 ? .80 : 1.05)); p[1] = side * .09;
      return { position: rotate(p, tilt, center), color: [.07, .12, .15], roughness: .46 };
    }, 5, 32);
  }
  for (const side of [-1, 1]) {
    sculptor.ellipsoid([1.30, 1.57, side * .171], [.057, .040, .026], [.018, .025, .035], { tilt: -.18, roughness: .08, detail: 13 });
    sculptor.ellipsoid([1.295, 1.585, side * .192], [.015, .013, .006], [.65, .86, .92], { detail: 7 });
    sculptor.ellipsoid([1.64, 1.29, side * .163], [.064, .035, .015], [.045, .085, .105], { tilt: -.38, detail: 12 });
    sculptor.tube(t => [lerp(1.51, 1.76, t), 1.225 - .013 * Math.sin(t * Math.PI), side * .143], .006, [.09, .15, .18], { segments: 15, sides: 5 });
  }
  // A ribbon-like mane and individual fine strands follow the neck crest.
  sculptor.patch((u, v) => ({
    position: [.99 - u * .69 - v * (.30 + u * .12), 1.73 - u * 1.08 - v * .28 + Math.sin(v * Math.PI) * .04, -.035 + Math.sin(v * Math.PI) * .055],
    color: colorMix([.07, .16, .23], [.19, .36, .46], v), roughness: .67,
  }), 50, 18);
  for (let i = 0; i < 40; i++) {
    const t = i / 39, x = lerp(1.01, .30, t), y = lerp(1.73, .65, t);
    const z = Math.sin(i * 2.399) * .065;
    sculptor.tube(u => cubic([x, y, z], [x - .14, y + .06, z], [x - .39, y - .12, z + .07], [x - .38 - t * .12, y - .30, z + .1], u), u => .010 * (1 - u) + .002, [.18 + t * .05, .35, .45], { segments: 18, sides: 5, roughness: .53 });
  }
  for (let i = 0; i < 42; i++) {
    const a = i / 42 * TAU, spread = .035 + (i % 7) * .014;
    sculptor.tube(t => cubic([-1.13, .58, Math.sin(a) * .065], [-1.62, .96, Math.sin(a) * .13], [-2.0, 1.36, Math.sin(a) * .16], [-2.54 - Math.cos(a) * spread, .83 + Math.sin(a * 2) * spread, Math.sin(a) * .15], t), t => .013 * (1 - t * .85), [.30, .56, .72], { segments: 36, sides: 5, roughness: .36 });
  }
  return sculptor.finish();
}
