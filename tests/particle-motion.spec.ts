import { test, expect } from '@playwright/test';

test('GPU: object-specific movement, reduced motion, and continuous dust handoff for every shape', async ({ page }) => {
  await page.goto('/works/', { waitUntil: 'domcontentloaded' });
  const result = await page.evaluate(async () => {
    const shapesPath = '/src/three/shapes.ts', shadersPath = '/src/three/shaders.ts', settingsPath = '/src/three/settings.ts', rigPath = '/src/three/horse-rig.ts';
    const [{ generateShape }, { particleVertex }, { FORM_SCALES }, { HORSE_HIND_LEGS, hindLegWeights }] = await Promise.all([
      import(/* @vite-ignore */ shapesPath), import(/* @vite-ignore */ shadersPath), import(/* @vite-ignore */ settingsPath),
      import(/* @vite-ignore */ rigPath),
    ]);
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) throw new Error('A real WebGL2 context is required for the particle motion probe.');
    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)!);
      return s;
    };
    const vertex = shader(gl.VERTEX_SHADER, `#version 300 es
      precision highp float;
      in vec3 position; in vec3 normal; in vec3 color;
      uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix; uniform mat3 normalMatrix;
      ${particleVertex.replace(/\battribute\b/g, 'in').replace(/\bvarying\b/g, 'out')}`);
    const fragment = shader(gl.FRAGMENT_SHADER, '#version 300 es\nprecision highp float;out vec4 pixel;void main(){pixel=vec4(0.);}');
    const program = gl.createProgram()!;
    gl.attachShader(program, vertex); gl.attachShader(program, fragment);
    gl.transformFeedbackVaryings(program, ['vParticlePosition'], gl.INTERLEAVED_ATTRIBS);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program)!);
    gl.useProgram(program);
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const count = 1536, buffers = new Map<string, WebGLBuffer>();
    const attribute = (name: string, data: Float32Array, size: number) => {
      const location = gl.getAttribLocation(program, name);
      if (location < 0) return;
      let buffer = buffers.get(name);
      if (!buffer) { buffer = gl.createBuffer()!; buffers.set(name, buffer); }
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(location); gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    };
    const uniform = (name: string, value: number) => gl.uniform1f(gl.getUniformLocation(program, name), value);
    const identity4 = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    const identity3 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'modelViewMatrix'), false, identity4);
    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'projectionMatrix'), false, identity4);
    gl.uniformMatrix3fv(gl.getUniformLocation(program, 'normalMatrix'), false, identity3);
    gl.uniform3f(gl.getUniformLocation(program, 'uPointer'), 100, 100, 100);
    uniform('uPixelRatio', 1); uniform('uReduced', 0);
    const mist = new Float32Array(count * 3), seeds = new Float32Array(count), sizes = new Float32Array(count).fill(1);
    for (let i = 0; i < count; i++) {
      seeds[i] = (i * .61803398875) % 1;
      const a = i * 2.399963, r = 1.4 + seeds[i] * 4.2;
      mist.set([Math.cos(a) * r, ((i * .381966) % 1 - .5) * 7.5, Math.sin(a) * r], i * 3);
    }
    attribute('aMist', mist, 3); attribute('aSeed', seeds, 1); attribute('aSize', sizes, 1);
    const feedback = gl.createTransformFeedback(), output = gl.createBuffer();
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, feedback);
    gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, output);
    gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER, count * 3 * 4, gl.DYNAMIC_READ);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, output);
    gl.enable(gl.RASTERIZER_DISCARD);
    const models = Array.from({ length: 7 }, (_, index) => generateShape(index, count));
    function bind(index: number) {
      const shape = models[index];
      for (const [name, data, size] of [
        ['position', shape.positions, 3], ['normal', shape.normals, 3], ['color', shape.colors, 3],
        ['aPhase', shape.phases, 1], ['aWing', shape.wings, 1], ['aUv', shape.uv, 2],
        ['aMaterial', shape.materials, 1], ['aMotion', shape.motions, 4],
      ] as [string, Float32Array, number][]) attribute(name, data, size);
      uniform('uKind', index); uniform('uModelScale', FORM_SCALES[index]);
      uniform('uModelOffset', index === 2 ? -.04 : 0); uniform('uModelTilt', index === 0 ? -.12 : 0);
    }
    function read(time: number, assemble = 1, dissolve = 0, reduced = 0) {
      uniform('uTime', time); uniform('uAssemble', assemble); uniform('uDissolve', dissolve);
      uniform('uDust', dissolve || 1 - assemble); uniform('uReduced', reduced);
      gl.beginTransformFeedback(gl.POINTS); gl.drawArrays(gl.POINTS, 0, count); gl.endTransformFeedback();
      const values = new Float32Array(count * 3);
      gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, output); gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, values);
      if (gl.getError() !== gl.NO_ERROR) throw new Error('Particle transform-feedback GPU error.');
      return values;
    }
    function distance(a: Float32Array, b: Float32Array, include?: (i: number) => boolean) {
      let sum = 0, maximum = 0, moved = 0, points = 0;
      for (let i = 0; i < count; i++) {
        if (include && !include(i)) continue;
        const d = Math.hypot(a[i * 3] - b[i * 3], a[i * 3 + 1] - b[i * 3 + 1], a[i * 3 + 2] - b[i * 3 + 2]);
        sum += d; maximum = Math.max(maximum, d); if (d > .007) moved++; points++;
      }
      return { mean: sum / points, maximum, movingFraction: moved / points };
    }
    const width = (p: Float32Array) => {
      let min = Infinity, max = -Infinity;
      for (let i = 0; i < p.length; i += 3) { min = Math.min(min, p[i]); max = Math.max(max, p[i]); }
      return max - min;
    };
    const motion = [], reduced = [], handoffs = [];
    for (let index = 0; index < 7; index++) {
      bind(index);
      const a = read(.16), b = read(.66);
      motion.push(distance(a, b)); reduced.push(distance(read(.16, 1, 0, 1), read(.66, 1, 0, 1)).maximum);
      const oldDust = read(22, 1, 1);
      bind((index + 1) % 7);
      handoffs.push(distance(oldDust, read(22, 0, 0)).maximum);
    }
    bind(4); const fan = { open: width(read(1.48)), closed: width(read(4.49)) };
    bind(5); const heart = { first: width(read(.166)), second: width(read(.444)), resting: width(read(.90)) };
    bind(1);
    const zMax = (p: Float32Array) => Math.max(...Array.from({ length: count }, (_, i) => p[i * 3 + 2]));
    const butterflyDepthChange = Math.abs(zMax(read(.37)) - zMax(read(1.20)));
    const wingA = read(.16), wingB = read(.66);
    let wingLengthError = 0;
    for (const side of [-1, 1]) {
      const samples = Array.from({ length: count }, (_, i) => i).filter(i => models[1].wings[i] === side && models[1].positions[i * 3 + 1] > .4).slice(0, 20);
      for (let i = 1; i < samples.length; i++) {
        const a = samples[0], b = samples[i];
        const span = (points: Float32Array) => Math.hypot(...[0, 1, 2].map(k => points[a * 3 + k] - points[b * 3 + k]));
        wingLengthError = Math.max(wingLengthError, Math.abs(span(wingA) - span(wingB)));
      }
    }
    bind(3); const a = read(.16), b = read(.66);
    const legs = distance(a, b, i => models[3].motions[i * 4] > .5 && models[3].motions[i * 4] < 4.5);
    const torso = distance(a, b, i => models[3].motions[i * 4] === 0);
    const hindHooves = [3, 4].map(part => distance(a, b, i => models[3].motions[i * 4] === part && models[3].motions[i * 4 + 3] > .99));
    // Probe each anatomical joint through the actual GPU shader for a full stride.
    // Movement alone missed a leg that swung while remaining permanently folded.
    const markers = new Float32Array(count * 3), markerNormals = new Float32Array(count * 3), markerMotion = new Float32Array(count * 4);
    const joints: number[][][] = [];
    for (let side = 0; side < 2; side++) {
      const leg = HORSE_HIND_LEGS[side], chain = [leg.hip, leg.stifle, leg.hock, leg.fetlock, leg.toe];
      joints.push(chain);
      for (let joint = 0; joint < chain.length; joint++) {
        const marker = side * 5 + joint;
        markers.set(chain[joint], marker * 3); markerNormals[marker * 3 + 2] = 1;
        markerMotion.set([leg.part, ...hindLegWeights(chain[joint], leg)], marker * 4);
      }
    }
    attribute('position', markers, 3); attribute('normal', markerNormals, 3);
    attribute('aMotion', markerMotion, 4); attribute('aPhase', new Float32Array(count), 1);
    uniform('uModelScale', 1); uniform('uModelOffset', 0); uniform('uModelTilt', 0);
    const hindJoints = [0, 1].map(() => ({ stifleMin: 180, stifleMax: 0, hockMin: 180, hockMax: 0, maxBoneError: 0, hoofTravel: 0 }));
    const separation = (a: number[], b: number[]) => Math.hypot(...a.map((value, k) => value - b[k]));
    const jointAngle = (a: number[], b: number[], c: number[]) => {
      const u = a.map((value, k) => value - b[k]), v = c.map((value, k) => value - b[k]);
      const cosine = u.reduce((sum, value, k) => sum + value * v[k], 0) / (Math.hypot(...u) * Math.hypot(...v));
      return Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI;
    };
    const hoofFrames: number[][][] = [[], []];
    for (let frame = 0; frame <= 32; frame++) {
      const points = read(frame / 32 * Math.PI * 2 / 3.2);
      for (let side = 0; side < 2; side++) {
        const p = Array.from({ length: 5 }, (_, joint) => Array.from(points.slice((side * 5 + joint) * 3, (side * 5 + joint + 1) * 3)));
        const result = hindJoints[side], stifle = jointAngle(p[0], p[1], p[2]), hock = jointAngle(p[1], p[2], p[3]);
        result.stifleMin = Math.min(result.stifleMin, stifle); result.stifleMax = Math.max(result.stifleMax, stifle);
        result.hockMin = Math.min(result.hockMin, hock); result.hockMax = Math.max(result.hockMax, hock);
        for (let joint = 0; joint < 4; joint++) result.maxBoneError = Math.max(result.maxBoneError,
          Math.abs(separation(p[joint], p[joint + 1]) - separation(joints[side][joint], joints[side][joint + 1])));
        hoofFrames[side].push(p[4]);
      }
    }
    for (let side = 0; side < 2; side++) for (const a of hoofFrames[side]) for (const b of hoofFrames[side]) {
      hindJoints[side].hoofTravel = Math.max(hindJoints[side].hoofTravel, separation(a, b));
    }
    bind(0); const dustMotion = distance(read(22, 1, 1), read(23, 1, 1));
    const finite = motion.every(item => Number.isFinite(item.mean));
    gl.disable(gl.RASTERIZER_DISCARD); gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
    buffers.forEach(buffer => gl.deleteBuffer(buffer)); gl.deleteBuffer(output); gl.deleteTransformFeedback(feedback);
    gl.deleteVertexArray(vao); gl.deleteProgram(program); gl.deleteShader(vertex); gl.deleteShader(fragment);
    return { motion, reduced, handoffs, fan, heart, butterflyDepthChange, wingLengthError, legs, torso, hindHooves, hindJoints, dustMotion, finite };
  });
  expect(result.finite).toBe(true);
  console.log('Hind-leg stride:', JSON.stringify(result.hindJoints));
  for (const motion of result.motion) { expect(motion.mean).toBeGreaterThan(.007); expect(motion.movingFraction).toBeGreaterThan(.06); }
  for (const motion of result.reduced) expect(motion).toBeLessThan(.00001);
  for (const jump of result.handoffs) expect(jump).toBeLessThan(.00001);
  expect(result.fan.closed).toBeLessThan(result.fan.open * .72);
  expect(result.heart.first).toBeGreaterThan(result.heart.second);
  expect(result.heart.second).toBeGreaterThan(result.heart.resting * 1.02);
  expect(result.butterflyDepthChange).toBeGreaterThan(.4);
  expect(result.wingLengthError).toBeLessThan(.002);
  expect(result.legs.mean).toBeGreaterThan(result.torso.mean * 1.5);
  for (const hoof of result.hindHooves) { expect(hoof.movingFraction).toBeGreaterThan(.9); expect(hoof.maximum).toBeGreaterThan(.4); }
  for (const leg of result.hindJoints) {
    expect(leg.stifleMax).toBeGreaterThan(170); expect(leg.stifleMin).toBeLessThan(125);
    expect(leg.hockMax).toBeGreaterThan(170); expect(leg.hockMin).toBeLessThan(125);
    expect(leg.maxBoneError).toBeLessThan(.001); expect(leg.hoofTravel).toBeGreaterThan(.6);
  }
  expect(result.dustMotion.mean).toBeGreaterThan(.2);
});
