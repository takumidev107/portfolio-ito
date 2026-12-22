import { cross, normalize, type SculptureData, type Vec3 } from './sculpture';

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** CPU shadow atlas for the sampling blueprint, never a rendered mesh.
 * Directional shadows reveal overlapping petals even between point cores. */
export function flowerLighting(mesh: SculptureData, lightDirection: Vec3 = [-.48, .70, 1]) {
  const direction = normalize(lightDirection);
  const right = normalize(cross([0, 1, 0], direction)), up = cross(direction, right);
  const resolution = 512, projected = new Float32Array(mesh.positions.length);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < mesh.positions.length; i += 3) {
    const p: Vec3 = [mesh.positions[i], mesh.positions[i + 1], mesh.positions[i + 2]];
    const x = dot(p, right), y = dot(p, up);
    projected.set([x, y, dot(p, direction)], i);
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  }
  const scaleX = (resolution - 3) / (maxX - minX), scaleY = (resolution - 3) / (maxY - minY);
  for (let i = 0; i < projected.length; i += 3) {
    projected[i] = (projected[i] - minX) * scaleX + 1;
    projected[i + 1] = (projected[i + 1] - minY) * scaleY + 1;
  }
  const depth = new Float32Array(resolution * resolution).fill(-Infinity);
  for (let i = 0; i < mesh.indices.length; i += 3) {
    const a = mesh.indices[i] * 3, b = mesh.indices[i + 1] * 3, c = mesh.indices[i + 2] * 3;
    const ax = projected[a], ay = projected[a + 1], bx = projected[b], by = projected[b + 1], cx = projected[c], cy = projected[c + 1];
    const denominator = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(denominator) < .000001) continue;
    const left = Math.max(0, Math.floor(Math.min(ax, bx, cx))), rightEdge = Math.min(resolution - 1, Math.ceil(Math.max(ax, bx, cx)));
    const bottom = Math.max(0, Math.floor(Math.min(ay, by, cy))), top = Math.min(resolution - 1, Math.ceil(Math.max(ay, by, cy)));
    for (let y = bottom; y <= top; y++) for (let x = left; x <= rightEdge; x++) {
      const wa = ((by - cy) * (x + .5 - cx) + (cx - bx) * (y + .5 - cy)) / denominator;
      const wb = ((cy - ay) * (x + .5 - cx) + (ax - cx) * (y + .5 - cy)) / denominator;
      const wc = 1 - wa - wb;
      if (wa < -.0001 || wb < -.0001 || wc < -.0001) continue;
      const z = projected[a + 2] * wa + projected[b + 2] * wb + projected[c + 2] * wc;
      const pixel = y * resolution + x;
      depth[pixel] = Math.max(depth[pixel], z);
    }
  }
  return (position: Vec3, normal: Vec3) => {
    const px = Math.floor((dot(position, right) - minX) * scaleX + 1), py = Math.floor((dot(position, up) - minY) * scaleY + 1);
    const z = dot(position, direction) + .025;
    let visible = 0, total = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const x = px + dx * 2, y = py + dy * 2;
      if (x < 0 || y < 0 || x >= resolution || y >= resolution) continue;
      const difference = depth[y * resolution + x] - z;
      visible += difference <= 0 ? 1 : Math.exp(-difference * 48);
      total++;
    }
    return { diffuse: Math.max(0, dot(normal, direction)), visibility: total ? visible / total : 1 };
  };
}
