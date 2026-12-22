// サンライズ運送 ドライバー採用LP — スクロールの演出
// HTML と CSS の初期表示は「夜明けのあと」の最後の状態。演出は JS が途中の状態を作って再生する。
// GSAP が読めないとき・視差効果を減らす設定のときは、最後の状態のまま読める。

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// LINE のやりとりの例：面接日の候補を今日から先の平日にする
(function fillDates() {
  const wrap = $('[data-dates]');
  if (!wrap) return;
  const week = '日月火水木金土';
  const slots = ['14:00', '10:00', '15:00'];
  const days = [];
  const d = new Date();
  d.setHours(12);
  while (days.length < 3) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d));
  }
  const spans = $$('span', wrap);
  days.forEach((day, i) => { spans[i].textContent = `${day.getMonth() + 1}/${day.getDate()}（${week[day.getDay()]}）${slots[i]}`; });
  const picked = days[1];
  const booked = $('[data-booked]');
  if (booked) booked.textContent = `${picked.getMonth() + 1}月${picked.getDate()}日（${week[picked.getDay()]}）${slots[1]}`;
})();

// ヘッダーの地とスマホの固定ボタン：ヒーローを抜けたら出す（GSAP なしでも動く）
(function chrome() {
  const header = $('[data-header]');
  const dock = $('[data-dock]');
  const sentinel = $('#line-steps');
  if (!sentinel) return;
  const io = new IntersectionObserver(([entry]) => {
    const past = entry.boundingClientRect.top < 80;
    header.classList.toggle('is-solid', past);
    dock?.classList.toggle('is-on', past);
  }, { threshold: [0, 1], rootMargin: '0px 0px -100% 0px' });
  io.observe(sentinel);
  // ページ途中で読み込まれたときのために一度判定する
  const past = sentinel.getBoundingClientRect().top < 80;
  header.classList.toggle('is-solid', past);
  dock?.classList.toggle('is-on', past);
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

  // ページ内リンク：ヘッダーの高さだけずらして移動する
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
    night(desktop);
    reveals(desktop);
    parallax(desktop);
  });

  // 画像の読み込みで高さが変わったら測り直す
  window.addEventListener('load', () => ScrollTrigger.refresh());
});

/* ---------- ヒーロー：夜から夜明けへ ---------- */
function hero(desktop) {
  const root = $('[data-hero]');
  if (!root) return;
  const img = $('.hero__img', root);
  const night = $('.hero__night', root);
  const stars = $('.hero__stars', root);
  const sun = $('.hero__sun', root);
  const lamp = $('.hero__lamp', root);
  const lines = $('[data-hero-lines]', root);
  const [line1, line2] = [...lines.children];
  const content = [...$('[data-hero-content]', root).children];
  const qr = $('.hero__qr', root);
  const time = $('[data-hero-time]', root);
  const route = $('[data-hero-route]', root);

  // 21:00 から 翌05:40 まで。10分刻みで進める
  const clock = { p: 0 };
  const from = 21 * 60;
  const to = 24 * 60 + 5 * 60 + 40;
  const setClock = () => {
    const m = Math.round((from + (to - from) * clock.p) / 10) * 10 % (24 * 60);
    time.textContent = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    route.style.transform = `scaleX(${clock.p})`;
  };

  gsap.set(night, { opacity: 1 });
  gsap.set(stars, { opacity: 1 });
  gsap.set(sun, { opacity: 0, scale: .45, yPercent: 14 });
  gsap.set(lamp, { opacity: .95 });
  gsap.set(img, { scale: 1.16 });
  gsap.set(lines, { autoAlpha: 1 });
  gsap.set(line2, { autoAlpha: 0, y: 34 });
  gsap.set(content, { autoAlpha: 0, y: 46 });
  if (qr) gsap.set(qr, { autoAlpha: 0, y: 24 });
  setClock();

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: root, start: 'top top', end: desktop ? '+=150%' : '+=120%', scrub: .9, pin: true, anticipatePin: 1 },
  });
  tl.to(clock, { p: 1, duration: 1, onUpdate: setClock }, 0)
    .to(img, { scale: 1, duration: 1 }, 0)
    .to(line1, { y: -8, duration: .5 }, 0)
    .to(line2, { autoAlpha: 1, y: 0, duration: .14, ease: 'power2.out' }, .1)
    .to(stars, { opacity: 0, yPercent: -12, duration: .34 }, .24)
    .to(night, { opacity: 0, duration: .44 }, .28)
    .to(sun, { opacity: 1, scale: 1.12, yPercent: 0, duration: .46, ease: 'power1.out' }, .3)
    .to(lamp, { opacity: .3, duration: .3 }, .46)
    .to(lines, { autoAlpha: 0, y: -50, scale: .92, duration: .14, ease: 'power2.in' }, .52)
    .to(content, { autoAlpha: 1, y: 0, stagger: .045, duration: .16, ease: 'power2.out' }, .6);
  if (qr) tl.to(qr, { autoAlpha: 1, y: 0, duration: .12, ease: 'power2.out' }, .8);
  tl.to({}, { duration: .06 });
}

/* ---------- LINEで3ステップ ---------- */
function steps(desktop) {
  const root = $('[data-steps]');
  if (!root) return;
  const stepEls = $$('.step', root);
  const talk = $('[data-talk]', root);
  const log = $('[data-log]', root);
  const groups = [0, 1, 2].map((i) => $$(`[data-msg="${i}"]`, log));
  // 段階ごとに、最後に見えている吹き出しが画面に入るよう log を上へ送る量
  const offsets = groups.map((g) => {
    const last = g[g.length - 1];
    return () => Math.max(0, last.offsetTop + last.offsetHeight - talk.clientHeight + 18);
  });
  const setActive = (n) => stepEls.forEach((el, i) => el.classList.toggle('is-active', i === n));
  gsap.set(groups.flat(), { autoAlpha: 0, y: 14 });
  setActive(-1);

  if (desktop) {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: {
        trigger: root, start: 'top top', end: '+=170%', scrub: .7, pin: $('.steps__pin', root), invalidateOnRefresh: true,
        onUpdate: (st) => setActive(st.progress < .02 ? -1 : st.progress < .36 ? 0 : st.progress < .69 ? 1 : 2),
      },
    });
    tl.to(groups[0], { autoAlpha: 1, y: 0, stagger: .05, duration: .1 }, .04)
      .to(groups[1], { autoAlpha: 1, y: 0, stagger: .05, duration: .1 }, .38)
      .to(log, { y: () => -offsets[1](), duration: .12 }, .5)
      .to(groups[2], { autoAlpha: 1, y: 0, stagger: .05, duration: .1 }, .7)
      .to(log, { y: () => -offsets[2](), duration: .12 }, .8)
      .to({}, { duration: .08 });
  } else {
    // スマホ：画面に入ったら自動で会話を進める
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    tl.call(() => setActive(0)).to(groups[0], { autoAlpha: 1, y: 0, stagger: .35, duration: .4 })
      .call(() => setActive(1), null, '+=.5').to(groups[1], { autoAlpha: 1, y: 0, stagger: .35, duration: .4 })
      .to(log, { y: () => -offsets[1](), duration: .6 }, '-=.4')
      .call(() => setActive(2), null, '+=.5').to(groups[2], { autoAlpha: 1, y: 0, stagger: .35, duration: .4 })
      .to(log, { y: () => -offsets[2](), duration: .6 }, '-=.6');
    ScrollTrigger.create({ trigger: talk, start: 'top 75%', once: true, onEnter: () => tl.play() });
  }
}

/* ---------- ある夜の運行：横に流れる ---------- */
function night(desktop) {
  const root = $('[data-night]');
  if (!root) return;
  const track = $('[data-night-track]', root);
  const scenes = $$('.scene', track);
  const time = $('[data-night-time]', root);
  const bar = $('[data-night-bar]', root);

  if (!desktop) {
    scenes.forEach((scene) => {
      gsap.from(scene, { autoAlpha: 0, y: 60, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: scene, start: 'top 82%' } });
      const img = $('[data-scene-img]', scene);
      gsap.fromTo(img, { xPercent: -4 }, { xPercent: 4, ease: 'none', scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    return;
  }

  const distance = () => track.scrollWidth - document.documentElement.clientWidth;
  const dawn = $('.night__dawn', root);
  const stars = $('.night__stars', root);
  const sun = $('.night__sun', root);
  gsap.set(bar, { scaleX: 0 });
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root, start: 'top top', end: () => `+=${distance()}`, scrub: .8, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (st) => {
        const i = Math.min(scenes.length - 1, Math.round(st.progress * (scenes.length - 1)));
        if (time.textContent !== scenes[i].dataset.time) time.textContent = scenes[i].dataset.time;
      },
    },
  });
  tl.to(track, { x: () => -distance(), duration: 1 }, 0)
    .to(bar, { scaleX: 1, duration: 1 }, 0)
    .to(stars, { opacity: 0, duration: .3 }, .5)
    .to(dawn, { opacity: 1, duration: .4 }, .48)
    .fromTo(sun, { opacity: 0, yPercent: 10 }, { opacity: 1, yPercent: -18, duration: .4 }, .58);

  // 写真は額縁の中で逆向きに少しずらして、奥行きを出す
  scenes.forEach((scene) => {
    const img = $('[data-scene-img]', scene);
    gsap.fromTo(img, { xPercent: 6 }, {
      xPercent: -6, ease: 'none',
      scrollTrigger: { trigger: scene, containerAnimation: tl, start: 'left right', end: 'right left', scrub: true },
    });
  });
}

/* ---------- 出てくる演出 ---------- */
function reveals(desktop) {
  // 見出し：斜めの帯が伸び、文字が左から入る
  $$('.section .h2, .night .h2').forEach((h) => {
    const slash = $('.slash', h);
    const line = $('.h2__line', h);
    const tl = gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 85%' } });
    if (slash) tl.from(slash, { scaleY: 0, transformOrigin: 'bottom', duration: .5, ease: 'power3.out' });
    tl.from(line, { autoAlpha: 0, x: -40, duration: .8, ease: 'power3.out' }, '-=.25');
  });

  // 数字：数え上げと黄色の線
  $$('[data-count]').forEach((b) => {
    const end = Number(b.dataset.count);
    const decimals = (b.dataset.count.split('.')[1] || '').length;
    const value = b.closest('.numbers__value');
    const obj = { v: 0 };
    b.textContent = (0).toFixed(decimals);
    value.style.setProperty('--bar', 0);
    gsap.timeline({ scrollTrigger: { trigger: value, start: 'top 85%' } })
      .to(obj, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => { b.textContent = obj.v.toFixed(decimals); } })
      .to(value, { '--bar': 1, duration: .9, ease: 'power3.out' }, .3);
  });

  // 車両のカード：左右の車線から入ってくる
  $$('.truck-card').forEach((card) => {
    const dir = card.dataset.lane === 'left' ? -1 : 1;
    gsap.from(card, { x: desktop ? dir * 90 : 0, y: desktop ? 0 : 50, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%' } });
  });

  // 一覧ものは少しずつずらして出す
  [['.job__points li', '.job__points'], ['.perks li', '.perks'], ['.qa', '.faq__list'], ['.pay-card', '.pay__cards']].forEach(([items, trigger]) => {
    const els = $$(items);
    if (!els.length) return;
    gsap.from(els, { autoAlpha: 0, y: 34, duration: .8, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: $(trigger), start: 'top 85%' } });
  });

  // お取引先の写真：荷受け場のシャッターが上がるように見せる
  $$('[data-shutter]').forEach((client) => {
    const photo = $('.client__photo', client);
    const img = $('img', photo);
    gsap.timeline({ scrollTrigger: { trigger: client, start: 'top 80%' } })
      .fromTo(photo, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut' })
      .from(img, { scale: 1.2, duration: 1.6, ease: 'power3.out' }, 0)
      .from([...$('.client__body', client).children], { autoAlpha: 0, y: 26, stagger: .1, duration: .7, ease: 'power3.out' }, .5);
  });

  // 見守る人・最後の呼びかけの見出し
  $$('.band__title, .cta__title span, .band__text').forEach((el) => {
    gsap.from(el, { autoAlpha: 0, y: 50, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // 先輩の声（カード自体はパララックスで動かすので、中身を出す）
  $$('.voice').forEach((v, i) => {
    gsap.from([...v.children], { autoAlpha: 0, y: 60, duration: 1.1, stagger: .08, delay: desktop ? i * .12 : 0, ease: 'power3.out', scrollTrigger: { trigger: v, start: 'top 88%' } });
  });
}

/* ---------- パララックス ---------- */
function parallax(desktop) {
  // 額縁の中の写真
  $$('[data-parallax-img]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // 帯の写真はゆっくり動かす
  $$('[data-band-img]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // 車列の言葉は左右へ流す
  const fleet = $$('.fleet__copy span');
  if (fleet.length === 2) {
    const st = { trigger: '.fleet', start: 'top bottom', end: 'bottom top', scrub: true };
    gsap.fromTo(fleet[0], { xPercent: 6 }, { xPercent: -8, ease: 'none', scrollTrigger: st });
    gsap.fromTo(fleet[1], { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { ...st } });
  }
  // 最後の呼びかけ：太陽が昇る
  const ctaSun = $('.cta__sun');
  if (ctaSun) gsap.fromTo(ctaSun, { yPercent: 30, opacity: .2 }, { yPercent: -12, opacity: .75, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  // 先輩の声：カードごとに違う速さで流れる
  if (desktop) {
    $$('.voice[data-speed]').forEach((v) => {
      const s = Number(v.dataset.speed);
      gsap.fromTo(v, { y: (s - 1) * -160 }, { y: (s - 1) * 160, ease: 'none', scrollTrigger: { trigger: '.voices__list', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }
}
