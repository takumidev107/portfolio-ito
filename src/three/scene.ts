import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { particleVertex, particleFragment, particleDepthFragment, atmosphereVertex, atmosphereFragment } from './shaders';
import type { ShapeData } from './shapes';
import { FORM_SCALES, MOTIONS, particleBudget } from './settings';
export { generateShapes } from './shapes';
export { particleBudget } from './settings';

export interface SceneController {
  select: (index: number) => void;
  setNavigating: (value: boolean) => void;
  dispose: () => void;
}
type Phase = 'forming' | 'holding' | 'dissolving' | 'storm';
interface PreviewFrame { shape: number; time: number; phase: Phase; progress?: number; }
const hash = (x: number) => { const n = Math.sin(x * 12.9898) * 43758.5453; return n - Math.floor(n); };

export function createParticleScene(canvas: HTMLCanvasElement, hero: HTMLElement, shapes: ShapeData[], onShapeChange: (index: number) => void, onFailure: () => void): SceneController {
  let disposed = false;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, .1, 100);
  camera.position.set(0, 0, 8);
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), .26, .45, .58);
  const output = new OutputPass();
  composer.addPass(renderPass); composer.addPass(bloom); composer.addPass(output);
  const reducedMedia = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedMedia.matches;
  const count = shapes[0].sizes.length;
  const geometry = new THREE.BufferGeometry();
  const mist = new Float32Array(count * 3), seeds = new Float32Array(count), sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const angle = hash(i + 11) * Math.PI * 2, radius = 1.4 + hash(i + 17) * 4.2;
    mist.set([Math.cos(angle) * radius, (hash(i + 19) - .5) * 7.5, Math.sin(angle) * radius], i * 3);
    seeds[i] = hash(i + 29); sizes[i] = .70 + hash(i + 23) * .50;
  }
  geometry.setAttribute('aMist', new THREE.BufferAttribute(mist, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const pointer = new THREE.Vector3(100, 100, 0);
  const uniforms = {
    uTime: { value: 0 }, uAssemble: { value: 0 }, uDissolve: { value: 0 }, uDust: { value: 1 },
    uPixelRatio: { value: 1 }, uReduced: { value: reduced ? 1 : 0 }, uKind: { value: 0 },
    uModelScale: { value: FORM_SCALES[0] as number }, uModelOffset: { value: 0 }, uPointer: { value: pointer },
    uModelTilt: { value: -.12 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader: particleVertex, fragmentShader: particleFragment,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, vertexColors: true,
  });
  const particles = new THREE.Points(geometry, material);
  particles.frustumCulled = false;
  const depthMaterial = new THREE.ShaderMaterial({
    uniforms, vertexShader: particleVertex, fragmentShader: particleDepthFragment,
    defines: { DEPTH_PASS: 1 }, vertexColors: true, colorWrite: false, depthWrite: true,
  });
  const depthPoints = new THREE.Points(geometry, depthMaterial);
  depthPoints.frustumCulled = false; depthPoints.renderOrder = -1;
  const sculpture = new THREE.Group();
  sculpture.add(depthPoints, particles); scene.add(sculpture);
  let active = 0, queued: number | null = null;
  function setShape(index: number) {
    active = index;
    const shape = shapes[index];
    const attributes = [
      ['position', shape.positions, 3], ['color', shape.colors, 3], ['normal', shape.normals, 3],
      ['aPhase', shape.phases, 1], ['aWing', shape.wings, 1], ['aUv', shape.uv, 2],
      ['aMaterial', shape.materials, 1], ['aMotion', shape.motions, 4],
      ['aSize', shape.sizes, 1],
    ] as const;
    for (const [name, values, itemSize] of attributes) {
      const existing = geometry.getAttribute(name);
      if (existing) { existing.array.set(values); existing.needsUpdate = true; }
      else geometry.setAttribute(name, new THREE.BufferAttribute(values.slice(), itemSize).setUsage(THREE.DynamicDrawUsage));
    }
    uniforms.uKind.value = index;
    uniforms.uModelScale.value = FORM_SCALES[index];
    uniforms.uModelOffset.value = index === 2 ? -.04 : 0;
    uniforms.uModelTilt.value = index === 0 ? -.12 : 0;
    canvas.dataset.form = String(index);
    canvas.dataset.motion = MOTIONS[index];
    onShapeChange(index);
  }
  setShape(0);
  canvas.dataset.rendering = 'points';

  const atmosphere: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>[] = [];
  function addAtmosphere(amount: number, smallAmount: number, size: number, opacity: number, speed: number, color: number) {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(amount * 3), sizes = new Float32Array(amount), seeds = new Float32Array(amount);
    for (let i = 0; i < amount; i++) {
      positions.set([(hash(i + amount) - .5) * 22, (hash(i + amount * 2) - .5) * 13, -2 - hash(i + amount * 3) * 9], i * 3);
      sizes[i] = size * (.45 + hash(i + 83)); seeds[i] = hash(i + 109);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1)); geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 }, uSpeed: { value: speed }, uColor: { value: new THREE.Color(color) }, uOpacity: { value: opacity } },
      vertexShader: atmosphereVertex, fragmentShader: atmosphereFragment,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const cloud = new THREE.Points(geo, mat); cloud.frustumCulled = false; cloud.userData.smallCount = smallAmount;
    atmosphere.push(cloud); scene.add(cloud);
  }
  addAtmosphere(2600, 1300, 2.8, .13, .065, 0x457caa);
  addAtmosphere(130, 70, 105, .023, .035, 0x335882);
  addAtmosphere(1400, 700, 1.4, .28, .012, 0x86b6dc);

  const targetMouse = new THREE.Vector2();
  const worldPoint = new THREE.Vector3();
  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const small = Math.min(innerWidth, innerHeight) < 700;
    const ratio = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
    renderer.setPixelRatio(ratio); renderer.setSize(rect.width, rect.height, false);
    composer.setPixelRatio(ratio); composer.setSize(rect.width, rect.height);
    camera.aspect = rect.width / rect.height; camera.updateProjectionMatrix();
    uniforms.uPixelRatio.value = ratio;
    const budget = Math.min(count, particleBudget(innerWidth, innerHeight));
    geometry.setDrawRange(0, budget); canvas.dataset.particles = String(budget);
    atmosphere.forEach(layer => {
      layer.material.uniforms.uPixelRatio.value = ratio;
      layer.geometry.setDrawRange(0, small ? layer.userData.smallCount : layer.geometry.getAttribute('position').count);
    });
    if (innerWidth <= 980 && innerHeight > innerWidth) {
      const viewWidth = 2 * Math.tan(THREE.MathUtils.degToRad(20)) * 8 * camera.aspect;
      sculpture.scale.setScalar(Math.min(.9, viewWidth / 5.5)); sculpture.position.set(0, 1.42, 0);
    } else {
      sculpture.scale.setScalar(innerWidth <= 980 ? .64 : .74);
      sculpture.position.set(innerWidth <= 980 ? 1.25 : .76, .90, 0);
    }
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas); resize();
  function move(event: PointerEvent) {
    if (event.pointerType === 'touch' || reduced) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 2 - 1, y = -(event.clientY - rect.top) / rect.height * 2 + 1;
    targetMouse.set(x, y); worldPoint.set(x, y, .5).unproject(camera);
    const direction = worldPoint.sub(camera.position).normalize();
    worldPoint.copy(camera.position).addScaledVector(direction, -camera.position.z / direction.z);
    sculpture.worldToLocal(worldPoint); pointer.copy(worldPoint);
  }
  function leave() { targetMouse.set(0, 0); pointer.set(100, 100, 0); }
  hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', leave);
  let elapsed = 0, cycleTime = 0, requestedExit = false;
  const durations = () => reduced ? [1.4, 10, 1.2, .35] : [3.4, 8, 2.5, 1.1];
  function dissolve() {
    const [form, hold] = durations();
    if (cycleTime < form) requestedExit = true;
    else if (cycleTime < form + hold) cycleTime = form + hold;
  }
  function click(event: MouseEvent) {
    if (event.target === canvas || (event.target as Element).closest('[data-scene-interaction]')) dissolve();
  }
  hero.addEventListener('click', click);

  let preview: PreviewFrame | null = null;
  function previewFrame(event: Event) {
    const requested = (event as CustomEvent<PreviewFrame | null>).detail;
    if (!requested) { preview = null; previous = 0; delete canvas.dataset.previewTime; return; }
    if (!Number.isInteger(requested.shape) || requested.shape < 0 || requested.shape >= shapes.length) return;
    if (!['forming', 'holding', 'dissolving', 'storm'].includes(requested.phase)) return;
    delete canvas.dataset.previewTime;
    setShape(requested.shape); preview = requested;
  }
  // Only the development visual-review harness can freeze a chosen phase.
  if (import.meta.env.DEV) hero.addEventListener('proworks:preview', previewFrame);
  let frame = 0, previous = 0, inView = true, navigating = false, pageHidden = false;
  const isRunning = () => !disposed && inView && !document.hidden && !navigating && !pageHidden;
  function animate(timestamp: number) {
    frame = 0;
    if (!isRunning()) return;
    const delta = previous ? Math.min((timestamp - previous) / 1000, 1) : 0;
    previous = timestamp;
    if (!preview) { elapsed += delta; cycleTime += delta; }
    const [form, hold, disperse, storm] = durations();
    if (!preview && requestedExit && cycleTime >= form && cycleTime < form + hold) {
      cycleTime = form + hold; requestedExit = false;
    }
    const total = form + hold + disperse + storm;
    if (!preview && cycleTime >= total) {
      cycleTime -= total;
      setShape(queued ?? (active + 1) % shapes.length); queued = null;
    }
    let phase: Phase = cycleTime < form ? 'forming' : cycleTime < form + hold ? 'holding' : cycleTime < form + hold + disperse ? 'dissolving' : 'storm';
    let assemble = Math.min(1, cycleTime / form);
    let dissolve = Math.max(0, Math.min(1, (cycleTime - form - hold) / disperse));
    let time = elapsed;
    if (preview) {
      phase = preview.phase; time = preview.time;
      assemble = phase === 'forming' ? Math.max(0, Math.min(1, preview.progress ?? .5)) : 1;
      dissolve = phase === 'dissolving' ? Math.max(0, Math.min(1, preview.progress ?? .5)) : phase === 'storm' ? 1 : 0;
    }
    const dust = phase === 'forming' ? 1 - assemble : phase === 'holding' ? 0 : phase === 'storm' ? 1 : dissolve;
    uniforms.uTime.value = time; uniforms.uAssemble.value = assemble; uniforms.uDissolve.value = dissolve;
    uniforms.uDust.value = dust; uniforms.uReduced.value = reduced ? 1 : 0;
    depthPoints.visible = phase !== 'storm' && !(phase === 'forming' && assemble < .30);
    canvas.dataset.phase = phase;
    canvas.dataset.progress = String(phase === 'forming' ? assemble : phase === 'dissolving' ? dissolve : 1);
    const motion = reduced || preview ? 0 : 1;
    sculpture.rotation.y = Math.sin(time * .11) * .32 * motion - .18;
    sculpture.rotation.x = Math.sin(time * .15) * .055 * motion + .10;
    sculpture.rotation.z = 0;
    camera.position.x += (targetMouse.x * .15 - camera.position.x) * .035;
    camera.position.y += (targetMouse.y * .10 - camera.position.y) * .035;
    camera.lookAt(0, 0, 0);
    atmosphere.forEach(layer => { layer.material.uniforms.uTime.value = reduced ? 0 : time; });
    bloom.strength = (Math.min(innerWidth, innerHeight) < 700 ? .20 : .26) + dust * .12;
    composer.render(delta);
    if (preview) canvas.dataset.previewTime = String(preview.time);
    frame = requestAnimationFrame(animate);
  }
  function syncRunning() {
    if (isRunning() && !frame) { previous = 0; frame = requestAnimationFrame(animate); }
    else if (!isRunning() && frame) { cancelAnimationFrame(frame); frame = 0; previous = 0; }
  }
  const intersection = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; syncRunning(); }, { threshold: 0 });
  intersection.observe(hero);
  function visibility() { syncRunning(); }
  function hide() { pageHidden = true; syncRunning(); }
  function show() { pageHidden = false; navigating = false; syncRunning(); }
  function reducedChange() { reduced = reducedMedia.matches; }
  function contextLost(event: Event) { event.preventDefault(); navigating = true; syncRunning(); onFailure(); }
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('pagehide', hide); window.addEventListener('pageshow', show);
  reducedMedia.addEventListener('change', reducedChange); canvas.addEventListener('webglcontextlost', contextLost);
  syncRunning();
  return {
    select(index) {
      if (index < 0 || index >= shapes.length || (index === active && queued === null)) return;
      queued = index; dissolve();
    },
    setNavigating(value) { navigating = value; syncRunning(); },
    dispose() {
      disposed = true; if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect(); intersection.disconnect();
      hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave); hero.removeEventListener('click', click);
      if (import.meta.env.DEV) hero.removeEventListener('proworks:preview', previewFrame);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('pagehide', hide); window.removeEventListener('pageshow', show);
      reducedMedia.removeEventListener('change', reducedChange); canvas.removeEventListener('webglcontextlost', contextLost);
      geometry.dispose(); material.dispose(); depthMaterial.dispose();
      atmosphere.forEach(layer => { layer.geometry.dispose(); layer.material.dispose(); });
      bloom.dispose(); output.dispose(); renderPass.dispose(); composer.dispose(); scene.clear(); renderer.dispose();
    },
  };
}
