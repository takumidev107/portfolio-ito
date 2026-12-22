export type Vec3 = [number, number, number];
export type Vec2 = [number, number];
export type Curve = (t: number) => Vec3;
export interface SculptureData {
  positions: Float32Array;
  normals: Float32Array;
  colors: Float32Array;
  uv: Float32Array;
  surfaces: Float32Array;
  wings: Float32Array;
  indices: Uint32Array;
  importance: Float32Array;
}
export interface SurfaceSample {
  position: Vec3;
  color: Vec3;
  uv?: Vec2;
  material?: number;
  roughness?: number;
  wing?: number;
}
export const TAU = Math.PI * 2;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (a: number, b: number, t: number) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
export const colorMix = (a: Vec3, b: Vec3, t: number): Vec3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const subtract = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const multiply = (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s];
export const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const normalize = (p: Vec3): Vec3 => multiply(p, 1 / (Math.hypot(...p) || 1));
export function rotate(p: Vec3, angle: number, center: Vec3 = [0, 0, 0]): Vec3 {
  return [p[0] * Math.cos(angle) - p[1] * Math.sin(angle) + center[0], p[0] * Math.sin(angle) + p[1] * Math.cos(angle) + center[1], p[2] + center[2]];
}
export function cubic(a: Vec3, b: Vec3, c: Vec3, d: Vec3, t: number): Vec3 {
  const q = 1 - t;
  return [0, 1, 2].map(i => q * q * q * a[i] + 3 * q * q * t * b[i] + 3 * q * t * t * c[i] + t * t * t * d[i]) as Vec3;
}
export function bezierLoop(segments: [Vec3, Vec3, Vec3, Vec3][]): Curve {
  return t => { const s = clamp(t, 0, .999999) * segments.length, i = Math.floor(s); return cubic(...segments[i], s - i); };
}

/** All ornament surfaces are merged into one indexed draw per sculpture. */
export class Sculptor {
  private p: number[] = [];
  private c: number[] = [];
  private uv: number[] = [];
  private surface: number[] = [];
  private wing: number[] = [];
  private triangles: number[] = [];
  private importance: number[] = [];
  private suppliedNormals = new Map<number, Vec3>();

  patch(fn: (u: number, v: number) => SurfaceSample, rows = 24, columns = 36, importance = 1) {
    const start = this.p.length / 3;
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= columns; j++) {
      const u = i / rows, v = j / columns, sample = fn(u, v);
      this.p.push(...sample.position); this.c.push(...sample.color);
      this.uv.push(...(sample.uv ?? [u, v])); this.surface.push(sample.material ?? 0, sample.roughness ?? .45);
      this.wing.push(sample.wing ?? 0);
    }
    for (let i = 0; i < rows; i++) for (let j = 0; j < columns; j++) {
      const a = start + i * (columns + 1) + j, b = a + columns + 1;
      this.triangles.push(a, b, a + 1, a + 1, b, b + 1); this.importance.push(importance, importance);
    }
  }

  ellipsoid(center: Vec3, radius: Vec3, color: Vec3, options: { tilt?: number; material?: number; roughness?: number; wing?: number; detail?: number } = {}) {
    const detail = options.detail ?? 16;
    this.patch((u, v) => {
      const phi = u * Math.PI, theta = v * TAU;
      const p: Vec3 = [Math.sin(phi) * Math.cos(theta) * radius[0], Math.cos(phi) * radius[1], Math.sin(phi) * Math.sin(theta) * radius[2]];
      return { position: rotate(p, options.tilt ?? 0, center), color, material: options.material, roughness: options.roughness, wing: options.wing };
    }, detail, detail * 2);
  }

  tube(curve: Curve, radius: number | ((t: number) => number), color: Vec3 | ((t: number) => Vec3), options: { segments?: number; sides?: number; material?: number; roughness?: number; wing?: number; importance?: number } = {}) {
    this.patch((u, v) => {
      const p = curve(u), tangent = normalize(subtract(curve(Math.min(1, u + .001)), curve(Math.max(0, u - .001))));
      const axis = normalize(cross(tangent, Math.abs(tangent[1]) < .9 ? [0, 1, 0] : [1, 0, 0]));
      const bitangent = normalize(cross(tangent, axis));
      const r = typeof radius === 'number' ? radius : radius(u);
      const position = add(p, add(multiply(axis, Math.cos(v * TAU) * r), multiply(bitangent, Math.sin(v * TAU) * r)));
      return { position, color: typeof color === 'function' ? color(u) : color, material: options.material, roughness: options.roughness, wing: options.wing };
    }, options.segments ?? 24, options.sides ?? 8, options.importance ?? 1);
  }

  triangle(a: Vec3, b: Vec3, c: Vec3, color: Vec3, material = 0, normals?: [Vec3, Vec3, Vec3]) {
    const start = this.p.length / 3;
    for (const p of [a, b, c]) {
      this.p.push(...p); this.c.push(...color); this.uv.push(0, 0); this.surface.push(material, .48); this.wing.push(0);
    }
    this.triangles.push(start, start + 1, start + 2); this.importance.push(1);
    if (normals) normals.forEach((normal, i) => this.suppliedNormals.set(start + i, normal));
  }

  finish(): SculptureData {
    const positions = new Float32Array(this.p), indices = new Uint32Array(this.triangles), normals = new Float32Array(this.p.length);
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i] * 3, b = indices[i + 1] * 3, c = indices[i + 2] * 3;
      const ab: Vec3 = [positions[b] - positions[a], positions[b + 1] - positions[a + 1], positions[b + 2] - positions[a + 2]];
      const ac: Vec3 = [positions[c] - positions[a], positions[c + 1] - positions[a + 1], positions[c + 2] - positions[a + 2]];
      const normal = cross(ab, ac);
      for (const k of [a, b, c]) { normals[k] += normal[0]; normals[k + 1] += normal[1]; normals[k + 2] += normal[2]; }
    }
    for (let i = 0; i < normals.length; i += 3) {
      const length = Math.hypot(normals[i], normals[i + 1], normals[i + 2]);
      if (length > .0000001) { normals[i] /= length; normals[i + 1] /= length; normals[i + 2] /= length; }
      else normals[i + 2] = 1;
    }
    for (const [index, normal] of this.suppliedNormals) normals.set(normalize(normal), index * 3);
    return { positions, indices, normals, colors: new Float32Array(this.c), uv: new Float32Array(this.uv), surfaces: new Float32Array(this.surface), wings: new Float32Array(this.wing), importance: new Float32Array(this.importance) };
  }
}

export function leaf(sculptor: Sculptor, base: Vec3, direction: number, length: number, width: number, color: Vec3 = [.075, .29, .105]) {
  sculptor.patch((u, v) => {
    const across = v * 2 - 1;
    const serration = 1 + .04 * Math.sin(u * 75) * Math.pow(Math.abs(across), 8);
    const x = Math.pow(Math.max(.00001, Math.sin(u * Math.PI)), .72) * width * across * serration;
    const z = .18 * Math.sin(u * Math.PI) * (1 - across * across) + .10 * u * u;
    const vein = Math.exp(-Math.abs(across) * 65) + Math.exp(-Math.abs(Math.sin(u * 35 - Math.abs(across) * 7)) * 30) * .28;
    return { position: rotate([x, u * length, z], direction, base), color: colorMix(color, [.19, .48, .18], clamp(vein * .65)), uv: [u, v], roughness: .64 };
  }, 32, 18);
}
