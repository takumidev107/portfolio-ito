// The top's 「90分を並べる」 (the section under the hero): as the page scrolls, the seven photos leave the stack one by one and are dealt onto the 0–90 minute ruler.
// The CSS lays the photos out on the ruler (the end state, which is also what reduced motion shows); this only adds the way there.
// Wide screens only: below 960px the row is a film the visitor swipes, with nothing pinned.
(() => {
	const stage = document.querySelector('.flow__stage');
	if (!stage || matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap || !window.ScrollTrigger) return;
	gsap.registerPlugin(ScrollTrigger);
	const $ = (s) => stage.querySelector(s);
	const intro = $('.flow__intro');
	const bottom = $('.flow__bottom');
	const dot = $('.flow__dot');
	const clock = $('.flow__clock-num');
	const cards = [...stage.querySelectorAll('.flow__card')];
	const leads = [...stage.querySelectorAll('.flow__leads path')];
	const captions = cards.map((card) => card.querySelector('figcaption'));
	const tilt = [-7, 5, -3, 8, -5, 3, 0];
	const nudge = [[-18, 10], [14, -8], [-8, 6], [20, -12], [-12, 8], [6, -4], [0, 0]];
	const clamp01 = gsap.utils.clamp(0, 1);
	const ease = gsap.parseEase('power2.inOut');

	gsap.matchMedia().add('(min-width: 960px)', () => {
		stage.classList.add('flow-live');
		const state = { p: 0 };
		let slots = [];
		let pile = { x: 0, y: 0 };
		let scale = 1;
		let retreat = 0;

		const render = () => {
			const p = state.p;
			gsap.set(intro, { y: -retreat * clamp01(p / 0.12) });
			const deal = clamp01((p - 0.1) / 0.88);
			cards.forEach((card, i) => {
				const t = ease(clamp01((deal - i * 0.12) / 0.25));
				const k = 1 - t;
				gsap.set(card, {
					x: (pile.x + nudge[i][0] - slots[i].x) * k,
					y: (pile.y + nudge[i][1] - slots[i].y) * k,
					rotation: tilt[i] * k,
					scale: 1 + (scale - 1) * k,
					zIndex: t >= 1 ? 1 : t > 0 ? 20 : 10 - i,
				});
				leads[i].style.opacity = t;
				captions[i].style.opacity = t; // the stack shows photos only
			});
			dot.style.left = `${deal * 100}%`;
			clock.textContent = Math.round(deal * 90);
		};

		const measure = () => {
			gsap.set([intro, ...cards], { clearProps: 'transform' });
			const box = stage.getBoundingClientRect();
			slots = cards.map((card) => {
				const r = card.getBoundingClientRect();
				return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, w: r.width, h: r.height };
			});
			pile = { x: box.width * 0.74, y: box.height * 0.47 };
			scale = Math.min(1.9, (box.height * 0.55) / slots[0].h);
			// on short screens the intro and the row overlap in the layout: the intro moves up before the first photo lands
			retreat = Math.max(0, intro.getBoundingClientRect().bottom + 16 - bottom.getBoundingClientRect().top);
			render();
		};

		measure();
		ScrollTrigger.addEventListener('refresh', measure);
		const header = document.querySelector('.site-header').offsetHeight;
		gsap.to(state, {
			p: 1,
			ease: 'none',
			onUpdate: render,
			scrollTrigger: { trigger: stage, start: `top ${header}px`, end: '+=150%', pin: true, scrub: 0.5, refreshPriority: 1 },
		});
		return () => {
			ScrollTrigger.removeEventListener('refresh', measure);
			stage.classList.remove('flow-live');
			gsap.set([intro, ...cards], { clearProps: 'all' });
			[...leads, ...captions].forEach((el) => { el.style.opacity = ''; });
			dot.style.left = '';
			clock.textContent = '90';
		};
	});
	document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
