import { makeSakura } from './flora';
import { makeRose } from './rose';
import { makeButterfly } from './butterfly';
import { makeHorse } from './horse';
import { HORSE_HIND_LEGS, hindLegWeights } from './horse-rig';
import { makeFan, makeHeart, makeFuji } from './ornaments';
import { flowerLighting } from './flower-lighting';
import { clamp, colorMix, cross, normalize, smooth, subtract, type SculptureData, type Vec3 } from './sculpture';

export { SHAPES } from './settings';

export interface ShapeData {
  positions: Float32Array;
  colors: Float32Array;
  phases: Float32Array;
  sizes: Float32Array;
  wings: Float32Array;
  normals: Float32Array;
  uv: Float32Array;
  materials: Float32Array;
  motions: Float32Array;
  mesh: SculptureData;
}
const builders = [makeSakura, makeButterfly, makeRose, makeHorse, makeFan, makeHeart, makeFuji];
const surfaceCache = new Map<number, { mesh: SculptureData; cdf: Float64Array; area: number; lighting?: ReturnType<typeof flowerLighting> }>();
function randomSource(seed: number) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export function formationPhase(position: Vec3, shape: number) {
  return clamp(shape === 0 || shape === 4 ? Math.hypot(position[0], position[1]) / 2.8 : shape === 1 || shape === 3 ? Math.abs(position[0]) / 2.8 : (position[1] + 2.6) / 5.3);
}

export async function generateShapes(count: number, onProgress: (fraction: number) => void): Promise<ShapeData[]> {
  const shapes: ShapeData[] = [];
  for (let shape = 0; shape < builders.length; shape++) {
    shapes.push(generateShape(shape, count));
    onProgress((shape + 1) / builders.length);
    await new Promise<void>(resolve => setTimeout(resolve, 0));
  }
  return shapes;
}

/** Area-weighted sampling puts every particle on the modeled surface. */
function samplingSurface(shape: number) {
  const cached = surfaceCache.get(shape);
  if (cached) return cached;
  if (!builders[shape]) throw new RangeError(`Unknown sculpture: ${shape}`);
  const mesh = builders[shape]();
  const lighting = shape === 0 || shape === 2 ? flowerLighting(mesh) : undefined;
  const visibility = shape === 2 ? flowerLighting(mesh, [.18, -.10, 1]) : undefined;
  const triangles = mesh.indices.length / 3, cdf = new Float64Array(triangles);
  let area = 0;
  for (let triangle = 0; triangle < triangles; triangle++) {
    const p = [0, 1, 2].map(k => {
      const index = mesh.indices[triangle * 3 + k] * 3;
      return [mesh.positions[index], mesh.positions[index + 1], mesh.positions[index + 2]] as Vec3;
    });
    const n = cross(subtract(p[1], p[0]), subtract(p[2], p[0]));
    // Put detail on visible petal folds rather than spending most of the
    // budget on the many surfaces hidden inside a densely layered bloom.
    const exposed = visibility ? visibility([
      (p[0][0] + p[1][0] + p[2][0]) / 3,
      (p[0][1] + p[1][1] + p[2][1]) / 3,
      (p[0][2] + p[1][2] + p[2][2]) / 3,
    ], [0, 0, 1]).visibility : 1;
    area += Math.hypot(...n) * .5 * mesh.importance[triangle] * (.15 + exposed * .85);
    cdf[triangle] = area;
  }
  const surface = { mesh, cdf, area, lighting };
  surfaceCache.set(shape, surface);
  return surface;
}

export function generateShape(shape: number, count: number): ShapeData {
  const { mesh, cdf, area, lighting } = samplingSurface(shape);
  const triangles = mesh.indices.length / 3;
  const random = randomSource(731 + shape * 137);
  const positions = new Float32Array(count * 3), colors = new Float32Array(count * 3), phases = new Float32Array(count), sizes = new Float32Array(count), wings = new Float32Array(count);
  const normals = new Float32Array(count * 3), uv = new Float32Array(count * 2), materials = new Float32Array(count), motions = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    // Every prefix covers the whole model, preserving detail at lower budgets.
    const target = ((i * .618033988749895 + random() / count) % 1) * area;
    let low = 0, high = triangles - 1;
    while (low < high) { const middle = (low + high) >>> 1; if (cdf[middle] < target) low = middle + 1; else high = middle; }
    const a = mesh.indices[low * 3], b = mesh.indices[low * 3 + 1], c = mesh.indices[low * 3 + 2];
    const r = Math.sqrt(random()), weights = [1 - r, r * (1 - random())]; weights.push(1 - weights[0] - weights[1]);
    const indices = [a, b, c];
    const position: Vec3 = [0, 0, 0], normal: Vec3 = [0, 0, 0], color: Vec3 = [0, 0, 0];
    for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
      position[k] += mesh.positions[indices[j] * 3 + k] * weights[j];
      normal[k] += mesh.normals[indices[j] * 3 + k] * weights[j];
      color[k] += mesh.colors[indices[j] * 3 + k] * weights[j];
    }
    for (let j = 0; j < 3; j++) for (let k = 0; k < 2; k++) uv[i * 2 + k] += mesh.uv[indices[j] * 2 + k] * weights[j];
    const material = mesh.surfaces[a * 2];
    materials[i] = material;
    const petal = (shape === 0 && (material === 1 || material > 10)) || (shape === 2 && material === 3);
    if (shape === 0 && petal) {
      const x = uv[i * 2], y = uv[i * 2 + 1];
      const angle = Math.atan2(x, y + .14);
      const vein = Math.exp(-Math.pow(Math.sin(angle * 13 + Math.sin(y * 3) * .14) * 21, 2));
      const branching = Math.exp(-Math.pow(Math.sin(angle * 29 + y * 3.2) * 25, 2));
      const strength = (vein * .20 + branching * .065) * smooth(.17, .48, y) * (1 - smooth(1.25, 1.94, y));
      const painted = colorMix(color, [.66, .15, .31], strength);
      color.splice(0, 3, ...painted);
    } else if (shape === 2 && petal) {
      const across = uv[i * 2], along = uv[i * 2 + 1];
      const striation = .96 + .04 * Math.sin(across * 49 + Math.sin(along * 6) * .7);
      for (let k = 0; k < 3; k++) color[k] *= striation;
      const velvet = Math.exp(-Math.pow((along - .81) / .12, 2)) * (.42 + .58 * Math.cos(across * 1.4));
      const finished = colorMix(color, [1, .54, .60], velvet * .53);
      color.splice(0, 3, ...finished);
    }
    if (shape === 4 && material === 6) {
      const wave = (x: number, y: number) => {
        const fx = x - Math.floor(x), fy = y - Math.floor(y), r = Math.hypot(fx - .5, fy) * 4;
        return 1 - smooth(.065, .105, Math.abs(r - Math.floor(r) - .5));
      };
      const u = uv[i * 2], v = uv[i * 2 + 1];
      const pattern = Math.max(wave(u * 16, v * 5), wave(u * 16 + .5, v * 5 + .5) * .72);
      const painted = smooth(.16, .25, v) * (1 - smooth(.80, .87, v));
      const dyed = colorMix(color, [.035, .13, .23], pattern * painted * .78);
      const gilding = clamp(1 - smooth(.008, .018, Math.abs(v - .88)) + 1 - smooth(.005, .012, Math.abs(v - .13)));
      const finished = colorMix(dyed, [.70, .49, .19], gilding);
      color.splice(0, 3, ...finished);
    }
    const n = normalize(normal);
    // Petals are thin, two-sided tissue: keep their lighting normals outward.
    if (petal && n[2] < 0) for (let k = 0; k < 3; k++) n[k] *= -1;
    const light = Math.max(0, n[0] * -.34 + n[1] * .48 + Math.abs(n[2]) * .81);
    normals.set(n, i * 3);
    const rim = Math.pow(1 - Math.abs(n[2]), 3) * .10;
    const specular = Math.pow(Math.max(0, -n[0] * .18 + n[1] * .26 + Math.abs(n[2]) * .948), 40) * .08;
    const flowerLight = lighting?.(position, n);
    for (let k = 0; k < 3; k++) {
      positions[i * 3 + k] = position[k] + n[k] * .006;
      if (flowerLight && petal) {
        const shade = (.53 + flowerLight.diffuse * .60) * (.41 + flowerLight.visibility * .59);
        const transmission = (1 - flowerLight.visibility) * .075;
        colors[i * 3 + k] = clamp(color[k] * (shade + transmission) + rim * [1, .36, .47][k] * .50 + specular * [1, .65, .73][k] * .30);
      } else {
        colors[i * 3 + k] = clamp(color[k] * ((lighting ? .58 : .48) + light * .65) + rim * [.55, .78, 1][k] + specular);
      }
    }
    phases[i] = formationPhase(position, shape);
    sizes[i] = .60 + random() * .60;
    wings[i] = mesh.wings[a];
    const [x, y, z] = position;
    if (shape === 0 && material > 10) {
      const id = material - 10, anchors = [[2.0, -.87], [-2.16, .69], [1.48, 1.65]];
      motions.set([id, ...anchors[id - 1], 0], i * 4);
    } else if (shape === 3) {
      let part = 0, weight = 0, lower = 0, hock = 0;
      if (x < -1.22 && y > .48) { part = 5; weight = smooth(-1.15, -2.35, x); }
      else if (x > .18 && y < -.12) {
        part = z > 0 ? 1 : 2; weight = smooth(.03, -.48, y);
        lower = smooth(-.55, -.94, y);
      } else if ((x < -.50 && y < .45) || (x < -1.35 && y < .48)) {
        const leg = HORSE_HIND_LEGS[z > 0 ? 0 : 1];
        part = leg.part;
        [weight, lower, hock] = hindLegWeights(position, leg);
      }
      motions.set([part, weight, lower, hock], i * 4);
    } else if (shape === 6 && material === 9 && color[0] > .5) motions[i * 4] = 1;
  }
  return { positions, colors, phases, sizes, wings, normals, uv, materials, motions, mesh };
}
