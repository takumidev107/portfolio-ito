// The top's case is decorated as the visitor scrolls: parts fly in one at a time, the finished case fades in over them, then the title.
// Without this script, or with reduced motion, the page shows the finished case and the title from the start (style.css).
(() => {
	const hero = document.querySelector('.hero');
	if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	const box = hero.querySelector('.hero__case');
	const full = hero.querySelector('.hero__full');
	const copy = hero.querySelector('.hero__copy');
	const hint = hero.querySelector('.hero__hint');
	const parts = [...hero.querySelectorAll('.hero__part')].map((el) => ({ el, from: el.dataset.from.split(' ').map(Number) }));
	const clamp = (v) => Math.min(1, Math.max(0, v));
	const ease = (t) => 1 - (1 - t) ** 3;
	hero.classList.add('is-anim');

	let queued = false;
	const draw = () => {
		queued = false;
		const r = hero.getBoundingClientRect();
		const p = clamp(-r.top / (r.height - innerHeight)); // 0 at the top of the hero, 1 when its stage lets go
		const w = box.offsetWidth;
		parts.forEach(({ el, from: [x, y, turn] }, i) => {
			const t = clamp((p - 0.03 - i * 0.07) / 0.12);
			const k = 1 - ease(t);
			el.style.transform = `translate(${x * w * k}px, ${y * w * k}px) rotate(${turn * k}deg) scale(${1 + 0.5 * k})`;
			el.style.opacity = Math.min(1, t * 4);
		});
		full.style.opacity = clamp((p - 0.72) / 0.1); // drawn above the parts, so they need not fade
		const c = clamp((p - 0.84) / 0.1);
		copy.style.opacity = c;
		copy.style.transform = `translateY(${24 * (1 - c)}px)`;
		hint.style.opacity = 1 - clamp(p / 0.06);
	};
	const queue = () => {
		if (!queued) {
			queued = true;
			requestAnimationFrame(draw);
		}
	};
	addEventListener('scroll', queue, { passive: true });
	addEventListener('resize', queue);
	draw();
})();
