import * as THREE from './assets/vendor/three.module.min.js';

// ローディング中だけ動く時間駆動の演出。スクロール進行度ではなく自前の時計で描画する。
const DEPTH = 160;
const RADIUS = 7;
const NEAR = 0.6;
const BASE_SPEED = 44;
const MAX_BEND = 1.25 / DEPTH;
const BOOST_SECONDS = 0.75;
const SPRING = 10;
const POINTER_HOLD_SECONDS = 2.5;

// 視線の先ほど大きく曲がるトンネル。uBend の向きへ進路がそれて見える。
const tunnelChunk = `
  uniform float uDepth;
  uniform float uTravel;
  uniform vec2 uBend;
  vec3 tunnel(float d, vec2 ring) {
    return vec3(ring + uBend * d * d, -d);
  }
`;

const streakVertex = `
  ${tunnelChunk}
  uniform float uStretch;
  uniform float uWidth;
  uniform vec2 uHalfSize;
  attribute vec4 aMeta;
  varying float vFade;
  varying float vAlong;
  varying float vSide;
  varying float vTint;
  void main() {
    vec2 ring = vec2(cos(position.x), sin(position.x)) * position.y;
    float head = mod(position.z * uDepth - uTravel * aMeta.x, uDepth);
    float front = max(head, ${NEAR.toFixed(2)});
    float tail = front + uStretch * aMeta.x;
    vec4 headClip = projectionMatrix * viewMatrix * vec4(tunnel(front, ring), 1.0);
    vec4 tailClip = projectionMatrix * viewMatrix * vec4(tunnel(tail, ring), 1.0);
    vec2 direction = (headClip.xy / headClip.w - tailClip.xy / tailClip.w) * uHalfSize;
    direction = dot(direction, direction) > 1e-6 ? normalize(direction) : vec2(0.0, 1.0);
    float depth = mix(front, tail, aMeta.y);
    float width = uWidth * clamp(16.0 / depth, 0.4, 4.0) * (1.0 - 0.75 * aMeta.y);
    vec4 clip = mix(headClip, tailClip, aMeta.y);
    clip.xy += vec2(-direction.y, direction.x) * aMeta.z * width / uHalfSize * clip.w;
    gl_Position = clip;
    vFade = smoothstep(uDepth, uDepth * 0.4, depth) * smoothstep(${NEAR.toFixed(2)}, ${(NEAR + 2).toFixed(2)}, head);
    vAlong = aMeta.y;
    vSide = aMeta.z;
    vTint = aMeta.w;
  }
`;

const streakFragment = `
  varying float vFade;
  varying float vAlong;
  varying float vSide;
  varying float vTint;
  void main() {
    vec3 ember = vec3(0.62, 0.05, 0.02);
    vec3 flame = vec3(1.0, 0.2, 0.07);
    vec3 bronze = vec3(0.78, 0.5, 0.26);
    vec3 color = vTint > 0.72 ? bronze : mix(ember, flame, vTint / 0.72);
    float alpha = vFade * pow(1.0 - vAlong, 1.4) * smoothstep(0.0, 0.7, 1.0 - abs(vSide));
    gl_FragColor = vec4(color, alpha);
  }
`;

// position.z: 0/1 = 輪（交互に色を変える）、2 = 進行方向に伸びるレール。
const tunnelVertex = `
  ${tunnelChunk}
  uniform float uRadius;
  varying float vFade;
  varying float vDash;
  varying float vKind;
  void main() {
    float kind = position.z;
    float d = kind > 1.5 ? position.x * uDepth : mod(position.x * uDepth - uTravel, uDepth);
    d = max(d, ${NEAR.toFixed(2)});
    gl_Position = projectionMatrix * viewMatrix * vec4(tunnel(d, vec2(cos(position.y), sin(position.y)) * uRadius), 1.0);
    vFade = smoothstep(uDepth, uDepth * 0.3, d);
    vDash = d + uTravel;
    vKind = kind;
  }
`;

const tunnelFragment = `
  varying float vFade;
  varying float vDash;
  varying float vKind;
  void main() {
    vec3 color = vKind > 0.5 && vKind < 1.5 ? vec3(0.72, 0.46, 0.24) : vec3(0.78, 0.08, 0.03);
    float alpha = vKind > 1.5 ? 0.4 * step(0.5, fract(vDash / 9.0)) : 0.6;
    gl_FragColor = vec4(color, alpha * vFade);
  }
`;

function seededRandom() {
  const buffer = new Uint32Array(1);
  if (globalThis.crypto?.getRandomValues) crypto.getRandomValues(buffer);
  let state = buffer[0] || Date.now();
  return () => {
    state |= 0;
    state = state + 0x6D2B79F5 | 0;
    let value = Math.imul(state ^ state >>> 15, 1 | state);
    value = value + Math.imul(value ^ value >>> 7, 61 | value) ^ value;
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

function createStreakGeometry(count, random) {
  const position = new Float32Array(count * 12);
  const meta = new Float32Array(count * 16);
  const index = new Uint16Array(count * 6);
  for (let i = 0; i < count; i++) {
    const angle = random() * Math.PI * 2;
    const radius = RADIUS * (0.3 + 1.2 * random() ** 0.7);
    const phase = random();
    const speed = 0.75 + random() * 0.55;
    const tint = random();
    for (let corner = 0; corner < 4; corner++) {
      const vertex = i * 4 + corner;
      position.set([angle, radius, phase], vertex * 3);
      meta.set([speed, corner >> 1, corner & 1 ? 1 : -1, tint], vertex * 4);
    }
    const first = i * 4;
    index.set([first, first + 1, first + 2, first + 2, first + 1, first + 3], i * 6);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
  geometry.setAttribute('aMeta', new THREE.BufferAttribute(meta, 4));
  geometry.setIndex(new THREE.BufferAttribute(index, 1));
  return geometry;
}

function createTunnelGeometry() {
  const rings = 44;
  const segments = 48;
  const rails = 8;
  const steps = 90;
  const points = [];
  for (let ring = 0; ring < rings; ring++) {
    for (let segment = 0; segment < segments; segment++) {
      const from = segment / segments * Math.PI * 2;
      const to = (segment + 1) / segments * Math.PI * 2;
      points.push(ring / rings, from, ring % 2, ring / rings, to, ring % 2);
    }
  }
  for (let rail = 0; rail < rails; rail++) {
    const angle = (rail + 0.5) / rails * Math.PI * 2;
    for (let step = 0; step < steps; step++) points.push(step / steps, angle, 2, (step + 1) / steps, angle, 2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  return geometry;
}

export function createWarp(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x050505, 1);

  const random = seededRandom();
  const compact = matchMedia('(max-width: 700px)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(72, 1, 0.1, DEPTH * 2);
  const shared = {
    uDepth: { value: DEPTH },
    uTravel: { value: 0 },
    uBend: { value: new THREE.Vector2() },
  };
  const blend = { transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending };

  const streakMaterial = new THREE.ShaderMaterial({
    ...blend,
    side: THREE.DoubleSide,
    uniforms: {
      ...shared,
      uStretch: { value: 0 },
      uWidth: { value: 1.3 * dpr },
      uHalfSize: { value: new THREE.Vector2(1, 1) },
    },
    vertexShader: streakVertex,
    fragmentShader: streakFragment,
  });
  const streaks = new THREE.Mesh(createStreakGeometry(compact ? 900 : 1800, random), streakMaterial);
  streaks.frustumCulled = false;

  const tunnelMaterial = new THREE.ShaderMaterial({
    ...blend,
    uniforms: { ...shared, uRadius: { value: RADIUS } },
    vertexShader: tunnelVertex,
    fragmentShader: tunnelFragment,
  });
  const tunnel = new THREE.LineSegments(createTunnelGeometry(), tunnelMaterial);
  tunnel.frustumCulled = false;
  scene.add(tunnel, streaks);

  const bend = new THREE.Vector2();
  const velocity = new THREE.Vector2();
  const target = new THREE.Vector2();
  const bufferSize = new THREE.Vector2();
  let heading = 0;
  let nextTurn = 0;
  let cruise = 1;
  let progress = 0;
  let speed = BASE_SPEED * 0.8;
  let travel = 0;
  let clock = 0;
  let last = 0;
  let baseFov = 72;
  let boostStart = -1;
  let frame = 0;
  const mouseSteering = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // PCではカーソルの方向へ進路を曲げ、操作が止まったらランダムな切り返しに戻す。
  function steerToPointer(event) {
    if (event.pointerType !== 'mouse' || boostStart >= 0) return;
    const rect = canvas.getBoundingClientRect();
    const x = THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1);
    const y = THREE.MathUtils.clamp((event.clientY - rect.top) / rect.height * 2 - 1, -1, 1);
    target.set(x * MAX_BEND * 1.5, -y * MAX_BEND);
    nextTurn = clock + POINTER_HOLD_SECONDS;
  }

  // 上下左右と斜めの8方向から、直前とは45度より大きく違う向きへ切り返す。
  function turn() {
    if (random() < 0.14) {
      target.set(0, 0);
    } else {
      let next;
      do next = Math.floor(random() * 8) * Math.PI / 4;
      while (Math.cos(next - heading) > 0.7);
      heading = next;
      const amount = MAX_BEND * (0.5 + random() * 0.5);
      target.set(Math.cos(heading) * amount, Math.sin(heading) * amount);
    }
    cruise = 0.9 + random() * 0.35;
    nextTurn = clock + 0.9 + random() * 1.1;
  }

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    renderer.getDrawingBufferSize(bufferSize);
    streakMaterial.uniforms.uHalfSize.value.set(bufferSize.x / 2, bufferSize.y / 2);
    camera.aspect = width / height;
    baseFov = camera.aspect < 1 ? 84 : 72;
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    clock += dt;
    if (boostStart < 0 && clock >= nextTurn) turn();
    const boost = boostStart < 0 ? 0 : Math.min(1, (clock - boostStart) / BOOST_SECONDS);
    const surge = boost * boost * (3 - 2 * boost);

    // 臨界減衰ばねで曲がり具合を追従させ、切り返しでも角が立たないようにする。
    velocity.x += ((target.x - bend.x) * SPRING - velocity.x * 2 * Math.sqrt(SPRING)) * dt;
    velocity.y += ((target.y - bend.y) * SPRING - velocity.y * 2 * Math.sqrt(SPRING)) * dt;
    bend.addScaledVector(velocity, dt);

    const wanted = BASE_SPEED * cruise * (0.8 + progress * 0.45) * (1 + surge * 5);
    speed += (wanted - speed) * (1 - Math.exp(-dt * (boostStart < 0 ? 2.5 : 8)));
    travel += speed * dt;

    shared.uTravel.value = travel;
    shared.uBend.value.set(bend.x * Math.min(1, camera.aspect), bend.y);
    streakMaterial.uniforms.uStretch.value = speed * 0.07;

    const shake = 0.02 * speed / BASE_SPEED;
    camera.position.set(Math.sin(clock * 31) * shake + Math.sin(clock * 17) * shake, Math.sin(clock * 23 + 1) * shake, 0);
    // 曲がる先へ少し視線を振り、外側へ傾けてコースターのように体を持っていかれる感覚を出す。
    const lean = THREE.MathUtils.clamp(bend.x / MAX_BEND, -1, 1);
    camera.rotation.set(bend.y / MAX_BEND * 0.07, -lean * 0.07, -lean * 0.26);
    camera.fov = baseFov + surge * 30;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  turn();
  if (mouseSteering) window.addEventListener('pointermove', steerToPointer, { passive: true });
  frame = requestAnimationFrame(tick);

  return {
    setProgress(value) {
      if (Number.isFinite(value)) progress = Math.min(1, Math.max(0, value));
    },
    boost() {
      if (boostStart >= 0) return;
      boostStart = clock;
      target.set(0, 0);
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', steerToPointer);
      streaks.geometry.dispose();
      tunnel.geometry.dispose();
      streakMaterial.dispose();
      tunnelMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
