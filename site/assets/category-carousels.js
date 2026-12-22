const isEnglish = document.documentElement.lang === 'en';
const stylesheet = document.createElement('link');
stylesheet.rel = 'stylesheet';
stylesheet.href = new URL('./category-carousels.css?v=20261013a', import.meta.url).href;
document.head.append(stylesheet);

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const carousels = [];
const artworkAliases = { katabami: 'clover' };

function createCarousel(heading) {
  const group = heading.dataset.groupTitle;
  const cards = [...document.querySelectorAll('.project')].filter(card => card.dataset.group === group);
  if (!cards.length) return;
  const label = heading.childNodes[0].textContent.trim();
  const items = cards.map(card => {
    const link = card.querySelector('.project-link');
    const slug = link.pathname.split('/').filter(Boolean).at(-1);
    return {
      href: link.href,
      title: card.querySelector('.project-title h3').textContent,
      description: card.querySelector('.project-description').textContent,
      cover: card.querySelector('.project-image img').src,
      artwork: new URL(`./carousel/${artworkAliases[slug] ?? slug}.webp?v=20261110b`, import.meta.url).href,
    };
  });
  const section = document.createElement('section');
  section.className = 'category-feature';
  section.dataset.carouselGroup = group;
  section.setAttribute('aria-label', isEnglish ? `${label} projects` : `${label}の作品紹介`);
  section.setAttribute('aria-roledescription', isEnglish ? 'carousel' : 'カルーセル');
  section.innerHTML = `
    <div class="feature-stage">
      <a class="feature-artwork"><img decoding="async" loading="lazy" width="1672" height="941"></a>
      <div class="feature-info">
        <p class="feature-eyebrow">${isEnglish ? 'Featured projects' : '作品ピックアップ'}</p>
        <a class="feature-detail"><h4></h4></a>
        <p class="feature-description"></p>
        <div class="feature-preview"><img alt="" loading="lazy" decoding="async" width="640" height="360"></div>
        <a class="feature-cta">${isEnglish ? 'View project details' : '作品解説を見る'} <span aria-hidden="true"><svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg></span></a>
      </div>
    </div>
    <div class="feature-controls">
      <span class="feature-count" aria-hidden="true"></span>
      <div class="feature-pagination" role="group" aria-label="${isEnglish ? 'Choose a project' : '紹介する作品を選ぶ'}"></div>
      <div class="feature-navigation">
        <button class="feature-play" type="button" aria-label="${isEnglish ? 'Pause slideshow' : '自動切り替えを停止'}">${isEnglish ? 'Pause' : '一時停止'}</button>
        <button class="feature-prev" type="button" aria-label="${isEnglish ? 'Previous project' : '前の作品'}">←</button>
        <button class="feature-next" type="button" aria-label="${isEnglish ? 'Next project' : '次の作品'}">→</button>
      </div>
    </div>
    <p class="feature-announcement" aria-live="polite" aria-atomic="true"></p>`;
  heading.after(section);
  const select = selector => section.querySelector(selector);
  const artworkLink = select('.feature-artwork');
  let artwork = artworkLink.querySelector('img');
  let preview = select('.feature-preview img');
  const play = select('.feature-play');
  const pagination = select('.feature-pagination');
  const dots = Array.from({ length: Math.min(5, items.length) }, () => {
    const dot = document.createElement('button');
    dot.type = 'button';
    pagination.append(dot);
    dot.addEventListener('click', () => show(Number(dot.dataset.index), true));
    return dot;
  });
  let index = 0;
  let request = 0;
  let timer;
  let visible = false;
  let hovered = false;
  let focused = false;
  let paused = false;
  let touch;
  let suppressClickUntil = 0;

  function schedule() {
    clearTimeout(timer);
    if (items.length < 2 || paused || hovered || focused || !visible || section.hidden || document.hidden || reduced.matches) return;
    const upcoming = items[(index + 1) % items.length];
    for (const src of [upcoming.artwork, upcoming.cover]) new Image().src = src;
    timer = setTimeout(() => show(index + 1), 2000);
  }

  const load = src => {
    const img = new Image();
    img.src = src;
    return img.decode().then(() => img);
  };

  // Changing src on the shown images repaints them later than the text, so swap in images that are already decoded.
  function show(next, announce = false) {
    index = (next + items.length) % items.length;
    const item = items[index];
    const current = ++request;
    Promise.all([load(item.artwork).catch(() => load(item.cover)), load(item.cover)]).then(
      ([art, cover]) => { if (current === request) render(item, announce, art, cover); },
      () => { if (current === request) render(item, announce); },
    );
  }

  function render(item, announce, art, cover) {
    if (art) {
      art.width = 1672;
      art.height = 941;
      artwork.replaceWith(art);
      artwork = art;
      if (!reduced.matches) artwork.animate({ opacity: [0.6, 1] }, { duration: 300 });
      cover.alt = '';
      cover.width = 640;
      cover.height = 360;
      preview.replaceWith(cover);
      preview = cover;
    } else {
      artwork.src = item.artwork;
      preview.src = item.cover;
    }
    for (const anchor of section.querySelectorAll('a')) anchor.href = item.href;
    artworkLink.setAttribute('aria-label', isEnglish ? `View ${item.title} project details` : `${item.title}の作品解説を見る`);
    artwork.alt = isEnglish ? `${item.title} project artwork` : `${item.title}の紹介ビジュアル`;
    select('h4').textContent = item.title;
    select('.feature-description').textContent = item.description;
    select('.feature-count').textContent = `${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    section.dataset.slide = String(index);
    const firstDot = Math.min(Math.max(index - 2, 0), items.length - dots.length);
    dots.forEach((dot, offset) => {
      const target = firstDot + offset;
      dot.dataset.index = String(target);
      dot.setAttribute('aria-label', `${target + 1}${isEnglish ? ': ' : '：'}${items[target].title}`);
      dot.setAttribute('aria-current', String(target === index));
    });
    if (announce) select('.feature-announcement').textContent = `${index + 1} / ${items.length}${isEnglish ? ': ' : '：'}${item.title}`;
    schedule();
  }

  // Keep the work reachable if an image is unavailable.
  artwork.addEventListener('load', () => {
    if (!reduced.matches) artwork.animate({ opacity: [0.6, 1] }, { duration: 300 });
  });
  artwork.addEventListener('error', () => {
    if (artwork.src !== items[index].cover) artwork.src = items[index].cover;
  });
  select('.feature-prev').addEventListener('click', () => show(index - 1, true));
  select('.feature-next').addEventListener('click', () => show(index + 1, true));
  play.addEventListener('click', () => {
    paused = !paused;
    play.textContent = isEnglish ? (paused ? 'Play' : 'Pause') : (paused ? '自動再生' : '一時停止');
    play.setAttribute('aria-label', isEnglish ? (paused ? 'Resume slideshow' : 'Pause slideshow') : (paused ? '自動切り替えを再開' : '自動切り替えを停止'));
    schedule();
  });
  section.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovered = true; schedule(); } });
  section.addEventListener('pointerleave', () => { hovered = false; schedule(); });
  section.addEventListener('focusin', () => { focused = true; schedule(); });
  section.addEventListener('focusout', event => { focused = section.contains(event.relatedTarget); schedule(); });
  section.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1), true);
  });
  artworkLink.addEventListener('touchstart', event => {
    const point = event.touches[0];
    touch = { x: point.clientX, y: point.clientY };
  }, { passive: true });
  artworkLink.addEventListener('touchend', event => {
    if (!touch) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - touch.x;
    const dy = point.clientY - touch.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      suppressClickUntil = Date.now() + 500;
      show(index + (dx < 0 ? 1 : -1), true);
    }
    touch = null;
  }, { passive: true });
  artworkLink.addEventListener('touchcancel', () => { touch = null; });
  artworkLink.addEventListener('click', event => { if (Date.now() < suppressClickUntil) event.preventDefault(); });

  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    schedule();
  }, { threshold: 0.2 });
  observer.observe(section);
  function sync() {
    const selected = document.querySelector('.filters [aria-pressed="true"]')?.dataset.filter ?? 'all';
    section.hidden = selected !== 'all' && selected !== group;
    play.hidden = reduced.matches || items.length < 2;
    schedule();
  }
  render(items[0], false);
  sync();
  return { sync, stop: () => clearTimeout(timer) };
}

for (const heading of document.querySelectorAll('[data-group-title]')) {
  const carousel = createCarousel(heading);
  if (carousel) carousels.push(carousel);
}
const syncAll = () => carousels.forEach(carousel => carousel.sync());
document.addEventListener('portfolio:filter', syncAll);
document.addEventListener('visibilitychange', syncAll);
reduced.addEventListener('change', syncAll);
window.addEventListener('pagehide', () => carousels.forEach(carousel => carousel.stop()));
window.addEventListener('pageshow', syncAll);
stylesheet.addEventListener('load', () => document.dispatchEvent(new Event('portfolio:filter')));
