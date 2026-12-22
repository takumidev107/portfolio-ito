// 入ってきたブロックを浮かべる・大きな数字の数え上げ・動く絵を画面にある間だけ動かす・画面下のボタン
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 浮かべる：読み込んだ時点で画面より下にあるものだけ（見えているものは隠さない）
const revealTargets = document.querySelectorAll('.blk .wrap > *, .feature, .return-card, .voice, .days__grid li, .materials li, .checks li');
const inView = (el) => el.getBoundingClientRect().top < innerHeight;
if (!still) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const el of revealTargets) if (!inView(el)) { el.dataset.reveal = ''; io.observe(el); }
}

// 数え上げ（1.2 秒）
const fmt = (n, comma) => (comma ? n.toLocaleString('ja-JP') : String(n));
const countIo = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    countIo.unobserve(e.target);
    const el = e.target, to = Number(el.dataset.count), comma = el.dataset.format === 'comma';
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 1200);
      el.textContent = fmt(Math.round(to * (1 - (1 - k) ** 3)), comma);
      if (k < 1) requestAnimationFrame(tick);
    };
    el.textContent = fmt(0, comma);
    requestAnimationFrame(tick);
  }
}, { threshold: .6 });
if (!still) for (const el of document.querySelectorAll('[data-count]')) if (!inView(el)) countIo.observe(el);

// 動く絵：画面に入っている間だけ繰り返す
const animIo = new IntersectionObserver((entries) => {
  for (const e of entries) e.target.classList.toggle('is-playing', e.isIntersecting);
});
for (const el of document.querySelectorAll('[data-anim]')) animIo.observe(el);

// 画面下のボタン：ファーストビューを過ぎたら出し、最後のボタンが見えたら引っ込める
const dock = document.querySelector('[data-dock]');
const fv = document.querySelector('.fv');
const last = document.querySelector('.closing .cta');
let pastFv = false, atEnd = false;
const sync = () => {
  const on = pastFv && !atEnd;
  dock.classList.toggle('is-shown', on);
  dock.setAttribute('aria-hidden', String(!on));
  dock.querySelector('a').tabIndex = on ? 0 : -1;
};
new IntersectionObserver(([e]) => { pastFv = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); }).observe(fv);
new IntersectionObserver(([e]) => { atEnd = e.isIntersecting; sync(); }).observe(last);
