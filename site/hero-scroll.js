const isEnglish = document.documentElement.lang === 'en';

function createVideoScrubber(video, { epsilon = 1 / 60, start = 0, end = null } = {}) {
  let latest = 0;
  let disposed = false;
  function flush() {
    if (disposed || video.seeking || video.readyState < 1 || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const last = Math.max(0, video.duration - 1 / 60);
    const from = Math.min(Math.max(0, start), last);
    const to = Math.max(from, Math.min(end ?? last, last));
    const target = from + latest * (to - from);
    if (Math.abs(video.currentTime - target) > epsilon) video.currentTime = target;
  }
  video.addEventListener('seeked', flush);
  video.addEventListener('loadedmetadata', flush);
  return {
    setProgress(progress) {
      if (disposed || !Number.isFinite(progress)) return;
      latest = Math.max(0, Math.min(1, progress));
      flush();
    },
    flush,
    dispose() {
      disposed = true;
      video.removeEventListener('seeked', flush);
      video.removeEventListener('loadedmetadata', flush);
    },
  };
}

async function loadVideoAsBlob(video, url, { signal, timeoutMs = 20000, onProgress = () => {} } = {}) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Video HTTP ${response.status}: ${url}`);
  const total = Number(response.headers.get('content-length'));
  let blob;
  if (response.body && total > 0) {
    const reader = response.body.getReader();
    const chunks = [];
    let loaded = 0;
    onProgress(0);
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      loaded += value.byteLength;
      onProgress(Math.min(1, loaded / total));
    }
    blob = new Blob(chunks, { type: response.headers.get('content-type') || 'video/mp4' });
  } else {
    onProgress(null);
    blob = await response.blob();
  }
  signal?.throwIfAborted();
  const objectUrl = URL.createObjectURL(blob);
  let released = false;
  function release() {
    if (released) return;
    released = true;
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(objectUrl);
  }
  try {
    await new Promise((resolve, reject) => {
      const cleanup = () => {
        clearTimeout(timer);
        video.removeEventListener('loadedmetadata', ready);
        video.removeEventListener('error', fail);
        signal?.removeEventListener('abort', abort);
      };
      const ready = () => { cleanup(); resolve(); };
      const fail = () => { cleanup(); reject(new Error(`Video cannot be decoded: ${url}`)); };
      const abort = () => { cleanup(); reject(signal.reason ?? new DOMException('Aborted', 'AbortError')); };
      const timer = setTimeout(fail, timeoutMs);
      video.addEventListener('loadedmetadata', ready, { once: true });
      video.addEventListener('error', fail, { once: true });
      signal?.addEventListener('abort', abort, { once: true });
      video.src = objectUrl;
      video.load();
    });
    return release;
  } catch (error) {
    release();
    throw error;
  }
}

function primeVideoForIOS(video, afterPrime = () => {}) {
  let pending = false;
  let disposed = false;
  const remove = () => {
    window.removeEventListener('pointerdown', prime);
    window.removeEventListener('keydown', prime);
  };
  const prime = async event => {
    if (pending || disposed || video.readyState < 1) return;
    pending = true;
    const wasMuted = video.muted;
    try {
      video.muted = true;
      await video.play();
      video.pause();
      if (!disposed) {
        afterPrime();
        remove();
      }
    } catch {
      // Try again after the next real user gesture.
    } finally {
      video.muted = wasMuted;
      pending = false;
    }
  };
  window.addEventListener('pointerdown', prime, { passive: true });
  window.addEventListener('keydown', prime);
  return () => {
    disposed = true;
    remove();
  };
}

const { gsap, ScrollTrigger } = window;
const root = document.documentElement;
const hero = document.querySelector('#hero');
const video = hero?.querySelector('.hero-video');
const chapters = hero ? [...hero.querySelectorAll('[data-scene]')] : [];
const progressBar = hero?.querySelector('.hero-scroll-progress span');
const status = hero?.querySelector('.hero-video-status');
const loader = hero?.querySelector('.hero-loader');
const loaderPercent = hero?.querySelector('.hero-loader-percent');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width: 700px)');
const STORY_END = 0.76;
const SOUND_TAIL_MS = 650;
const FINAL_COPY_START = 0.76;
const FINAL_COPY_FADE = 0.04;
const STORY_SEEN_KEY = 'asura:hero-story-seen';
// 管理画面が公開HTMLへ書き出す data-story-cooldown（時間）。属性が無ければ24時間、0なら毎回再生する。
const configuredCooldownHours = Number(hero?.dataset.storyCooldown);
const STORY_COOLDOWN_MS = (Number.isFinite(configuredCooldownHours) && configuredCooldownHours >= 0 ? configuredCooldownHours : 24) * 60 * 60 * 1000;

const cues = [
  [0.00, 0.01],
  [0.09, 0.01],
  [0.20, 0.06],
  [0.38, 0.24],
  [0.56, 0.39],
  [0.66, 0.49],
  [0.74, 0.60],
  [0.83, 0.74],
  [0.93, 0.92],
  [0.97, 0.96],
  [1.00, 0.995],
];

let abortController;
let releaseVideo = () => {};
let disposePrime = () => {};
let scrubber;
let trigger;
let loadedVariant = '';
let dead = false;
let soundPauseTimer;
let loaderReleaseTimer;
let scrollAudio;
let loaderWarp;
let experienceStarted = hero?.dataset.loader === 'released';

const storyReady = Boolean(hero && video && gsap && ScrollTrigger);

if (storyReady && !storyOnCooldown()) {
  startLoaderWarp();
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  reduced.addEventListener('change', syncMotion);
  compact.addEventListener('change', loadVariant);
  document.addEventListener('portfolio:motion', syncMotion);
  loader?.addEventListener('click', startExperience);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('wheel', playScrollSound, { passive: true });
  window.addEventListener('scroll', playScrollSound, { passive: true });
  window.addEventListener('touchmove', playScrollSound, { passive: true });
  window.addEventListener('keydown', playScrollSound);
  loadVariant();
} else if (storyReady) {
  // 24時間以内に再生済みのため、映像を読み込まず静止画のヒーローを見せる。
  hero.dataset.loader = 'released';
  hero.dataset.scrollVideo = 'off';
  status.textContent = '';
} else if (hero) {
  hero.dataset.scrollVideo = 'off';
}

// 「開始」を押した時刻を覚えておき、24時間は映像を再生しない。ハードリロードは例外とする。
function storyOnCooldown() {
  let seenAt;
  try {
    seenAt = Number(localStorage.getItem(STORY_SEEN_KEY));
  } catch {
    return false;
  }
  const elapsed = Date.now() - seenAt;
  if (!(seenAt > 0 && elapsed >= 0 && elapsed < STORY_COOLDOWN_MS)) {
    forgetStory();
    return false;
  }
  return !isHardReload();
}

function markStorySeen() {
  try {
    localStorage.setItem(STORY_SEEN_KEY, String(Date.now()));
  } catch {
    // 保存できない環境では毎回再生する。
  }
}

function forgetStory() {
  try {
    localStorage.removeItem(STORY_SEEN_KEY);
  } catch {
    // 消せなくても判定結果は変わらない。
  }
}

function isHardReload() {
  const [navigation] = performance.getEntriesByType('navigation');
  if (navigation?.type !== 'reload') return false;
  // ハードリロードはキャッシュを使わないため、自サイトのCSS/JSが全文転送される。
  // キャッシュ利用は transferSize が0、304の再検証は本文より小さい転送量になる。
  const assets = performance.getEntriesByType('resource').filter(entry =>
    ['link', 'script'].includes(entry.initiatorType)
    && entry.name.startsWith(`${location.origin}/`)
    && entry.encodedBodySize > 0);
  return assets.length > 0 && assets.every(entry => entry.transferSize >= entry.encodedBodySize);
}

async function startLoaderWarp() {
  if (!loader || reduced.matches || experienceStarted) return;
  // 管理画面が生成する公開HTMLが旧マークアップのままでも、ワープ用のcanvasを用意する。
  let canvas = loader.querySelector('.hero-loader-warp');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.className = 'hero-loader-warp';
    canvas.setAttribute('aria-hidden', 'true');
    loader.prepend(canvas);
  }
  try {
    const { createWarp } = await import('./hero-warp.js');
    if (dead || !['loading', 'ready'].includes(hero.dataset.loader)) return;
    loaderWarp = createWarp(canvas);
    loaderWarp?.setProgress(Number(hero.style.getPropertyValue('--load-progress')) || 0);
  } catch {
    loaderWarp = undefined;
  }
}

function disposeLoaderWarp() {
  loaderWarp?.dispose();
  loaderWarp = undefined;
}

function mapCue(progress) {
  for (let i = 1; i < cues.length; i++) {
    const [p1, t1] = cues[i];
    if (progress <= p1) {
      const [p0, t0] = cues[i - 1];
      return t0 + ((progress - p0) / Math.max(0.0001, p1 - p0)) * (t1 - t0);
    }
  }
  return cues.at(-1)[1];
}

function sceneOpacity(progress, start, end) {
  const fade = 0.045;
  const fadeIn = start === 0 ? 1 : Math.min(1, Math.max(0, (progress - start) / fade));
  const fadeOut = end === 1 ? 1 : Math.min(1, Math.max(0, (end - progress) / fade));
  return Math.min(fadeIn, fadeOut);
}

function render(progress) {
  const safe = Math.min(1, Math.max(0, progress));
  const storyProgress = Math.min(1, safe / STORY_END);
  scrubber?.setProgress(mapCue(storyProgress));
  hero.style.setProperty('--return-opacity', Math.min(1, Math.max(0, (storyProgress - 0.97) / 0.03)).toFixed(3));
  progressBar?.style.setProperty('transform', `scaleX(${storyProgress})`);
  for (const chapter of chapters) {
    let opacity = sceneOpacity(storyProgress, Number(chapter.dataset.start), Number(chapter.dataset.end));
    if (chapter.dataset.scene === 'intro') {
      const finalOpacity = Math.min(1, Math.max(0, (safe - FINAL_COPY_START) / FINAL_COPY_FADE));
      opacity = Math.max(opacity, finalOpacity);
    }
    chapter.style.opacity = opacity.toFixed(3);
    chapter.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
  }
}

function playScrollSound(event) {
  if (event.type === 'keydown' && !['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) return;
  const insideHero = trigger && scrollY >= trigger.start && scrollY <= trigger.end;
  if (!scrollAudio || !insideHero || hero.dataset.loader !== 'released' || hero.dataset.scrollVideo !== 'on' || reduced.matches) return;
  playSoundPreview();
}

async function playSoundPreview() {
  if (!scrollAudio) return false;
  try {
    if (scrollAudio.paused && Math.abs(scrollAudio.currentTime - video.currentTime) > 0.08) scrollAudio.currentTime = video.currentTime;
    await scrollAudio.play();
    hero.dataset.scrollAudio = 'on';
    status.textContent = '';
    clearTimeout(soundPauseTimer);
    soundPauseTimer = setTimeout(() => scrollAudio?.pause(), SOUND_TAIL_MS);
    return true;
  } catch {
    hero.dataset.scrollAudio = 'blocked';
    return false;
  }
}

async function startExperience() {
  if (!scrollAudio || hero.dataset.loader !== 'ready') return;
  loader.disabled = true;
  status.textContent = (isEnglish ? 'Starting audio.' : '音声を開始しています。');
  if (!await playSoundPreview()) {
    loader.disabled = false;
    status.textContent = (isEnglish ? 'Audio could not start. Please try again.' : '音声を開始できませんでした。もう一度押してください。');
    return;
  }

  experienceStarted = true;
  markStorySeen();
  hero.dataset.loader = 'leaving';
  loaderWarp?.boost();
  loader.setAttribute('aria-label', (isEnglish ? 'Starting the experience' : '体験を開始します'));
  clearTimeout(loaderReleaseTimer);
  loaderReleaseTimer = setTimeout(() => {
    hero.dataset.loader = 'released';
    disposeLoaderWarp();
    status.textContent = '';
    refresh();
  }, 1000);
}

function pauseScrollSound() {
  clearTimeout(soundPauseTimer);
  scrollAudio?.pause();
}

function updateLoader(progress) {
  const known = Number.isFinite(progress);
  const safe = known ? Math.min(1, Math.max(0, progress)) : 0;
  hero.style.setProperty('--load-progress', safe.toFixed(3));
  loaderWarp?.setProgress(safe);
  if (loaderPercent) loaderPercent.textContent = known ? `${Math.round(safe * 100)}%` : (isEnglish ? 'Loading' : '読み込み中');
}

function disposeScrollAudio() {
  pauseScrollSound();
  scrollAudio?.removeAttribute('src');
  scrollAudio?.load();
  scrollAudio?.remove();
  scrollAudio = undefined;
  delete hero.dataset.scrollAudio;
}

function syncMotion() {
  const enabled = root.dataset.motion === 'on' && !reduced.matches && Boolean(scrubber);
  pauseScrollSound();
  trigger?.kill();
  trigger = undefined;
  hero.dataset.scrollVideo = enabled ? 'on' : 'off';

  if (!enabled) {
    render(0.02);
    hero.style.setProperty('--return-opacity', '1');
    for (const chapter of chapters) {
      const intro = chapter.dataset.scene === 'intro';
      chapter.style.opacity = intro ? '1' : '0';
      chapter.style.visibility = intro ? 'visible' : 'hidden';
    }
    return;
  }

  trigger = ScrollTrigger.create({
    trigger: hero,
    start: 'top top',
    end: 'bottom bottom',
    invalidateOnRefresh: true,
    onUpdate: self => render(self.progress),
    onRefresh: self => render(self.progress),
  });
  render(trigger.progress);
}

async function loadVariant() {
  const variant = compact.matches ? 'mobile' : 'desktop';
  if (variant === loadedVariant || dead) return;
  loadedVariant = variant;
  pauseScrollSound();
  abortController?.abort();
  disposeScrollAudio();
  releaseVideo();
  disposePrime();
  scrubber?.dispose();
  abortController = new AbortController();
  const src = new URL(compact.matches ? './assets/hero-asura-scroll-mobile.mp4' : './assets/hero-asura-scroll.mp4', import.meta.url).href;
  hero.dataset.scrollVideo = 'loading';
  if (!experienceStarted) {
    hero.dataset.loader = 'loading';
    loader.disabled = true;
    loader.setAttribute('aria-label', (isEnglish ? 'Loading video' : '映像を読み込んでいます'));
  }
  updateLoader(0);
  status.textContent = (isEnglish ? 'Loading video.' : '映像を読み込んでいます。');

  try {
    releaseVideo = await loadVideoAsBlob(video, src, { signal: abortController.signal, onProgress: updateLoader });
    if (dead) return;
    scrubber = createVideoScrubber(video, { start: 0.1 });
    scrollAudio = document.createElement('audio');
    scrollAudio.className = 'hero-scroll-audio';
    scrollAudio.src = video.src;
    scrollAudio.preload = 'metadata';
    scrollAudio.volume = 1;
    hero.append(scrollAudio);
    disposePrime = primeVideoForIOS(video, scrubber.flush);
    status.textContent = '';
    syncMotion();
    refresh();
    if (!experienceStarted) {
      updateLoader(1);
      hero.dataset.loader = 'ready';
      loader.disabled = false;
      loader.setAttribute('aria-label', (isEnglish ? 'Start the experience with sound' : '音ありで体験を開始する'));
      status.textContent = (isEnglish ? 'Ready. Press to start the experience with sound.' : '読み込みが完了しました。押すと音ありで体験を開始します。');
      requestAnimationFrame(() => loader.focus({ preventScroll: true }));
    } else {
      hero.dataset.loader = 'released';
    }
  } catch (error) {
    if (error?.name === 'AbortError') return;
    hero.dataset.scrollVideo = 'off';
    hero.dataset.loader = 'released';
    disposeLoaderWarp();
    status.textContent = (isEnglish ? 'The video could not load. Showing a still image.' : '映像を読み込めなかったため、静止画を表示しています。');
  }
}

function refresh() {
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

window.addEventListener('pagehide', event => {
  if (event.persisted) return;
  dead = true;
  trigger?.kill();
  abortController?.abort();
  scrubber?.dispose();
  disposePrime();
  disposeScrollAudio();
  releaseVideo();
  pauseScrollSound();
  clearTimeout(loaderReleaseTimer);
  disposeLoaderWarp();
  reduced.removeEventListener('change', syncMotion);
  compact.removeEventListener('change', loadVariant);
  document.removeEventListener('portfolio:motion', syncMotion);
  loader?.removeEventListener('click', startExperience);
  window.removeEventListener('pageshow', refresh);
  window.removeEventListener('wheel', playScrollSound);
  window.removeEventListener('scroll', playScrollSound);
  window.removeEventListener('touchmove', playScrollSound);
  window.removeEventListener('keydown', playScrollSound);
});
