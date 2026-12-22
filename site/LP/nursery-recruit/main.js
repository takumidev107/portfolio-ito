// くるみのこ保育園 保育士採用LP — スクロールの演出
// HTML と CSS の初期表示は「絵本が開いたあと」の最後の状態。途中の状態は JS が作って再生する。
// GSAP が読めないとき・視差効果を減らす設定のときは、最後の状態のまま読める。

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// LINE のやりとりの例：見学日の候補を今日から先の平日にする
(function fillDates() {
  const wrap = $('[data-dates]');
  if (!wrap) return;
  const week = '日月火水木金土';
  const days = [];
  const d = new Date();
  d.setHours(12);
  while (days.length < 3) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d));
  }
  $$('span', wrap).forEach((span, i) => { span.textContent = `${days[i].getMonth() + 1}/${days[i].getDate()}（${week[days[i].getDay()]}）`; });
  const booked = $('[data-booked]');
  if (booked) booked.textContent = `${days[1].getMonth() + 1}月${days[1].getDate()}日（${week[days[1].getDay()]}）10:00`;
})();

// ヘッダーの地とスマホの固定ボタン：ヒーローを抜けたら出す（GSAP なしでも動く）
(function chrome() {
  const header = $('[data-header]');
  const dock = $('[data-dock]');
  const sentinel = $('#line-steps');
  const update = () => {
    const past = sentinel.getBoundingClientRect().top < 80;
    header.classList.toggle('is-solid', past);
    dock?.classList.toggle('is-on', past);
  };
  new IntersectionObserver(update, { threshold: [0, 1], rootMargin: '0px 0px -100% 0px' }).observe(sentinel);
  update();
})();

window.addEventListener('DOMContentLoaded', () => {
  if (reduced || !window.gsap || !window.ScrollTrigger) return;
  // トークの画面を JS で送るときだけ、手でスクロールできないようにする
  document.documentElement.classList.add('js');
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1, smoothWheel: true, syncTouch: false, anchors: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id.length > 1 ? $(id) : null;
      if (!target) return;
      e.preventDefault();
      const offset = -($('[data-header]')?.offsetHeight || 0);
      if (lenis) lenis.scrollTo(target, { offset, duration: 1.2 });
      else window.scrollTo({ top: target.getBoundingClientRect().top + scrollY + offset, behavior: 'smooth' });
    });
  });

  const mm = gsap.matchMedia();
  mm.add({ desktop: '(min-width: 960px)', mobile: '(max-width: 959px)' }, (ctx) => {
    const { desktop } = ctx.conditions;
    hero(desktop);
    steps(desktop);
    const undoBook = storybook(desktop);
    reveals(desktop);
    parallax(desktop);
    return () => undoBook?.();
  });
  window.addEventListener('load', () => ScrollTrigger.refresh());
});

/* ---------- ヒーロー：閉じた絵本が開いて、切り絵が起き上がる ---------- */
function hero(desktop) {
  const root = $('[data-hero]');
  const book = $('[data-book]', root);
  const scene = $('[data-scene]', root);
  const cover = $('[data-cover]', root);
  // 空は絵本のページそのものなので起こさない。奥から手前の順に並んでいる
  const layers = $$('.layer', scene).filter((l) => !l.classList.contains('layer--sky'));
  const copy = [...$('[data-hero-copy]', root).children];
  const qr = $('.hero__qr', root);
  const squirrel = $('[data-tree-squirrel]', root);

  cover.classList.add('is-on');
  gsap.set(book, { scale: desktop ? .62 : .8 });
  gsap.set(scene, { borderRadius: 22, boxShadow: '0 40px 70px -30px rgba(74,46,27,.6)' });
  gsap.set(cover, { rotateY: 0, autoAlpha: 1 });
  gsap.set(layers, { transformPerspective: 1100, rotateX: 80, transformOrigin: '50% 100%' });
  gsap.set(copy, { autoAlpha: 0, y: 40 });
  if (qr) gsap.set(qr, { autoAlpha: 0, y: 20 });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: root, start: 'top top', end: desktop ? '+=170%' : '+=140%', scrub: .9, pin: true, anticipatePin: 1 },
  });
  tl.to(cover, { rotateY: -168, duration: .3, ease: 'power1.inOut' }, 0)
    .to(book, { scale: desktop ? .84 : .9, duration: .28, ease: 'power1.inOut' }, .02)
    .to(layers, { rotateX: 0, duration: .22, stagger: .03, ease: 'back.out(1.6)' }, .2)
    .to(book, { scale: 1, duration: .24, ease: 'power2.inOut' }, .3)
    .to(scene, { borderRadius: 0, boxShadow: '0 0px 0px 0px rgba(74,46,27,0)', duration: .24 }, .3)
    .to(cover, { autoAlpha: 0, duration: .06 }, .44)
    .to(copy, { autoAlpha: 1, y: 0, duration: .14, stagger: .04, ease: 'power2.out' }, .56);
  if (qr) tl.to(qr, { autoAlpha: 1, y: 0, duration: .1 }, .72);
  // 開いたあとは、層ごとに違う速さで沈み、奥行きを見せる
  layers.forEach((layer) => {
    const depth = Number(layer.dataset.depth || .3);
    tl.to(layer, { yPercent: depth * -10, duration: .45 }, .55);
  });
  if (squirrel) tl.to(squirrel, { keyframes: [{ y: -26, rotate: -8, duration: .05 }, { y: 0, rotate: 0, duration: .05 }] }, .8);
  tl.to({}, { duration: .04 });
}

/* ---------- LINEで、見学までひとっとび：リスが飛び石を渡る ---------- */
function steps(desktop) {
  const root = $('[data-steps]');
  const river = $('[data-river]', root);
  const stones = $$('.stone', river);
  const hopper = $('[data-hopper]', river);
  const talk = $('[data-talk]', root);
  const log = $('.phone__log', root);
  const groups = [0, 1, 2, 3].map((i) => $$(`[data-msg="${i}"]`, log));
  const offsets = groups.map((g) => () => {
    const last = g[g.length - 1];
    return Math.max(0, last.offsetTop + last.offsetHeight - talk.clientHeight + 16);
  });
  // 石の中心の x と、リスを石に乗せる y（川の上端から）
  const spot = (i) => {
    const s = stones[i].getBoundingClientRect();
    const r = river.getBoundingClientRect();
    return { x: s.left - r.left + s.width / 2 - hopper.offsetWidth / 2, y: s.top - r.top - hopper.offsetHeight * .62 };
  };
  const setActive = (n) => stones.forEach((s, i) => s.classList.toggle('is-active', i <= n));
  gsap.set(hopper, { left: 0, top: 0, x: () => spot(0).x, y: () => spot(0).y });
  gsap.set(groups.flat(), { autoAlpha: 0, y: 12 });
  setActive(-1);

  const jump = (tl, i, at, d = .16) => {
    tl.to(hopper, {
      keyframes: [
        { x: () => (spot(i - 1).x + spot(i).x) / 2, y: () => Math.min(spot(i - 1).y, spot(i).y) - hopper.offsetHeight * .7, duration: d / 2, ease: 'sine.out' },
        { x: () => spot(i).x, y: () => spot(i).y, duration: d / 2, ease: 'sine.in' },
      ],
    }, at);
  };

  if (desktop) {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: {
        trigger: root, start: 'top top', end: '+=190%', scrub: .7, pin: $('.steps__pin', root), invalidateOnRefresh: true,
        onUpdate: (st) => setActive(st.progress < .03 ? -1 : st.progress < .3 ? 0 : st.progress < .55 ? 1 : st.progress < .8 ? 2 : 3),
      },
    });
    tl.to(groups[0], { autoAlpha: 1, y: 0, duration: .08 }, .04);
    jump(tl, 1, .18);
    tl.to(groups[1], { autoAlpha: 1, y: 0, stagger: .03, duration: .08 }, .32)
      .to(log, { y: () => -offsets[1](), duration: .08 }, .44);
    jump(tl, 2, .44);
    tl.to(groups[2], { autoAlpha: 1, y: 0, duration: .08 }, .57)
      .to(log, { y: () => -offsets[2](), duration: .08 }, .62);
    jump(tl, 3, .69);
    tl.to(groups[3], { autoAlpha: 1, y: 0, stagger: .03, duration: .08 }, .82)
      .to(log, { y: () => -offsets[3](), duration: .08 }, .88)
      .to({}, { duration: .06 });
  } else {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    tl.call(() => setActive(0)).to(groups[0], { autoAlpha: 1, y: 0, duration: .4 });
    jump(tl, 1, '+=.4', .7);
    tl.call(() => setActive(1)).to(groups[1], { autoAlpha: 1, y: 0, stagger: .3, duration: .4 })
      .to(log, { y: () => -offsets[1](), duration: .5 }, '-=.4');
    jump(tl, 2, '+=.3', .7);
    tl.call(() => setActive(2)).to(groups[2], { autoAlpha: 1, y: 0, duration: .4 })
      .to(log, { y: () => -offsets[2](), duration: .5 }, '-=.3');
    jump(tl, 3, '+=.3', .7);
    tl.call(() => setActive(3)).to(groups[3], { autoAlpha: 1, y: 0, stagger: .3, duration: .4 })
      .to(log, { y: () => -offsets[3](), duration: .5 }, '-=.4');
    // スマホはトークの画面が先に来るので、画面の半ばまで来たら自動で進める
    ScrollTrigger.create({ trigger: talk, start: 'top 50%', once: true, onEnter: () => tl.play() });
  }
}

/* ---------- 保育士の1日：PCはページがめくれる絵本、スマホは縦に並べる ---------- */
function storybook(desktop) {
  const root = $('[data-day]');
  const book = $('[data-storybook]', root);
  const list = $('.storybook__pages', book);
  const spreads = $$('.spread', list);
  if (!desktop) {
    spreads.forEach((s) => gsap.from(s, { autoAlpha: 0, y: 60, rotate: -1.5, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 85%' } }));
    return null;
  }
  const textOf = (i) => `<div class="face-text">${$('.spread__text', spreads[i]).innerHTML}</div>`;
  const picOf = (i) => `<div class="face-pic">${$('.spread__pic', spreads[i]).outerHTML}</div>`;
  const n = spreads.length;
  const fb = document.createElement('div');
  fb.className = 'flipbook';
  fb.setAttribute('aria-hidden', 'true');
  let html = `<div class="flipbook__shadow"></div><div class="flipbook__page flipbook__page--left">${textOf(0)}</div><div class="flipbook__page flipbook__page--right">${picOf(n - 1)}</div>`;
  // 葉 i：表は i 番の絵、裏は i+1 番の文。めくると裏が左のページになる
  for (let i = 0; i < n - 1; i += 1) {
    html += `<div class="leaf" style="z-index:${n - i}"><div class="leaf__face leaf__face--front">${picOf(i)}</div><div class="leaf__face leaf__face--back">${textOf(i + 1)}</div></div>`;
  }
  fb.innerHTML = html + '<div class="flipbook__spine"></div>';
  fb.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; img.alt = ''; });
  list.classList.add('visually-hidden');
  book.prepend(fb);
  const leaves = $$('.leaf', fb);
  const tl = gsap.timeline({
    defaults: { ease: 'power1.inOut' },
    scrollTrigger: { trigger: root, start: 'top top', end: `+=${(n - 1) * 75}%`, scrub: .8, pin: $('.day__pin', root), invalidateOnRefresh: true },
  });
  leaves.forEach((leaf, i) => {
    const at = i * 1.25 + .2;
    tl.to(leaf, { rotateY: -180, duration: 1 }, at)
      .set(leaf, { zIndex: 100 + i }, at + .5)
      .fromTo($('.leaf__face--front', leaf), { filter: 'brightness(1)' }, { filter: 'brightness(.7)', duration: .5 }, at)
      .fromTo($('.leaf__face--back', leaf), { filter: 'brightness(.7)' }, { filter: 'brightness(1)', duration: .5 }, at + .5);
  });
  tl.to({}, { duration: .3 });
  return () => { fb.remove(); list.classList.remove('visually-hidden'); };
}

/* ---------- 出てくる演出 ---------- */
function reveals(desktop) {
  $$('.head').forEach((h) => {
    const sq = $('.head__squirrel', h);
    const title = $('.h2', h);
    const tl = gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 85%' } });
    if (sq) tl.from(sq, { scale: 0, rotate: -25, y: 30, duration: .7, ease: 'back.out(2)' });
    if (title) tl.from(title, { autoAlpha: 0, y: 26, duration: .7, ease: 'power3.out' }, '-=.45');
  });

  $$('[data-count]').forEach((b) => {
    const end = Number(b.dataset.count);
    if (!end) return;
    const decimals = (b.dataset.count.split('.')[1] || '').length;
    const obj = { v: 0 };
    b.textContent = (0).toFixed(decimals);
    gsap.to(obj, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => { b.textContent = obj.v.toFixed(decimals); }, scrollTrigger: { trigger: b, start: 'top 88%' } });
  });

  [['.fact', '.facts'], ['.promise', '.promises'], ['.perks li', '.perks'], ['.pay-card', '.pay'], ['.voice', '.voices__list'], ['.ticket', '.visit__cards'], ['.flow li', '.flow'], ['.qa', '.faq__list']].forEach(([items, trigger]) => {
    const els = $$(items);
    if (!els.length) return;
    gsap.from(els, { autoAlpha: 0, y: 40, rotate: (i) => (i % 2 ? 2 : -2), duration: .9, stagger: .09, ease: 'back.out(1.4)', scrollTrigger: { trigger: $(trigger), start: 'top 85%' } });
  });

  // ご両親の声：写真が貼られ、手紙が出てくる
  $$('.letter').forEach((letter, i) => {
    const dir = i % 2 ? 1 : -1;
    gsap.timeline({ scrollTrigger: { trigger: letter, start: 'top 80%' } })
      .from($('.letter__photo', letter), { autoAlpha: 0, x: desktop ? dir * 80 : 0, y: desktop ? 0 : 40, rotate: dir * 6, duration: 1, ease: 'power3.out' })
      .from($('.letter__body', letter), { autoAlpha: 0, y: 40, duration: .8, ease: 'power3.out' }, '-=.6');
  });

  // 最後の呼びかけ
  gsap.from('.torn--cta', { autoAlpha: 0, y: 60, rotate: -3, duration: 1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.cta', start: 'top 70%' } });
  gsap.from('.cta__actions', { autoAlpha: 0, y: 30, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.cta', start: 'top 60%' } });
}

/* ---------- パララックス ---------- */
function parallax(desktop) {
  $$('[data-parallax-img]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // 夕焼けの絵本：層ごとに違う速さで動かす
  $$('.cta__layer').forEach((layer) => {
    const depth = Number(layer.dataset.depth || .3);
    gsap.fromTo(layer, { yPercent: depth * 18 }, { yPercent: depth * -6, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  });
  // リスが手を振る
  const wave = $('.cta__layer--wave');
  if (wave) gsap.to(wave, { rotate: 6, transformOrigin: '50% 100%', duration: .6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  // 絵本からのぞくリス
  const peek = $('.storybook__peek');
  if (peek) gsap.fromTo(peek, { y: 40 }, { y: 0, ease: 'back.out(2)', scrollTrigger: { trigger: '[data-day]', start: 'top 40%', toggleActions: 'play none none reverse' } });
  if (desktop) {
    // 出てくる演出が y を使うので、こちらは yPercent で動かす
    $$('.voice').forEach((v, i) => {
      gsap.fromTo(v, { yPercent: (i - 1) * 6 }, { yPercent: (i - 1) * -6, ease: 'none', scrollTrigger: { trigger: '.voices__list', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }
}
