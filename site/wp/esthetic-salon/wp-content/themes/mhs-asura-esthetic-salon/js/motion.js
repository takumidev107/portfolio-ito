// Scroll effects for elements with data-motion="<name> ..." (the names are listed in DESIGN.md「スクロールの演出」).
// Nothing is set up when the visitor asks for less motion: the CSS shows every element as it is.
// Runs after js/flow.js, so the top's pinned section is measured first.
(() => {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap || !window.ScrollTrigger) return;
	gsap.registerPlugin(ScrollTrigger);
	const ease = 'power3.out';
	const wide = gsap.matchMedia();
	const once = (trigger, start = 'top 85%') => ({ trigger, start, once: true });
	const scrub = (trigger, start = 'top bottom', end = 'bottom top') => ({ trigger, start, end, scrub: true });
	// the children, or the items when the only child is a list (the cards and voices are printed as one <ul>)
	const kids = (el) => {
		const only = el.children.length === 1 ? el.firstElementChild : null;
		const list = only && /^(UL|OL)$/.test(only.tagName) ? only : el;
		return list.children.length ? [...list.children] : [el];
	};

	const effects = {
		// a heading rises in letter by letter (its pieces, one span per place it may break, keep the line breaks); the CSS hides them until then
		lines: (el) => {
			el.setAttribute('aria-label', el.textContent.trim()); // read as one heading, not letter by letter
			const chars = [];
			for (const piece of kids(el)) {
				piece.style.animation = 'none';
				piece.style.opacity = '1';
				const walker = document.createTreeWalker(piece, NodeFilter.SHOW_TEXT);
				const texts = [];
				while (walker.nextNode()) texts.push(walker.currentNode); // nested spans (.num) keep their own letters
				for (const text of texts) {
					const letters = [...text.data].map((c) => {
						if (/\s/.test(c)) return c;
						const span = document.createElement('span');
						span.className = 'char';
						span.ariaHidden = 'true';
						span.textContent = c;
						chars.push(span);
						return span;
					});
					text.replaceWith(...letters);
				}
			}
			gsap.fromTo(chars, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease, stagger: 0.04, scrollTrigger: once(el, 'top 92%') });
		},
		// a number counts up from 0 as it comes on screen; until then the page keeps the real number (a screen reader reads it, not 0)
		count: (el) => {
			const to = +el.textContent;
			const n = { v: 0 };
			gsap.to(n, { v: to, duration: 1.6, ease: 'power2.out', scrollTrigger: once(el, 'top bottom'), onUpdate: () => { el.textContent = Math.round(n.v); } });
		},
		// warm specks of light drift up over the photo, like steam in the window light; drawn only while the photo is on screen
		motes: (el) => {
			const canvas = Object.assign(document.createElement('canvas'), { className: 'motes', ariaHidden: 'true' });
			el.append(canvas);
			const ctx = canvas.getContext('2d');
			const dpr = Math.min(devicePixelRatio, 2);
			let w = 0;
			let h = 0;
			let specks = [];
			let shown = false;
			let last = 0;
			new ResizeObserver(() => {
				w = canvas.clientWidth;
				h = canvas.clientHeight;
				canvas.width = w * dpr;
				canvas.height = h * dpr;
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				specks = Array.from({ length: Math.round((w * h) / 16000) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 3, v: 8 + Math.random() * 16, s: Math.random() * 6.3, a: 0.3 + Math.random() * 0.5 }));
			}).observe(canvas);
			const draw = (t) => {
				if (!shown) return;
				const dt = Math.min(0.05, (t - last) / 1000);
				last = t;
				ctx.clearRect(0, 0, w, h);
				for (const p of specks) {
					p.y -= p.v * dt;
					p.s += dt;
					if (p.y < -12) Object.assign(p, { y: h + 12, x: Math.random() * w });
					const x = p.x + Math.sin(p.s) * 14;
					const g = ctx.createRadialGradient(x, p.y, 0, x, p.y, p.r * 4);
					g.addColorStop(0, `rgba(255, 246, 234, ${p.a * (0.6 + 0.4 * Math.sin(p.s * 1.7))})`);
					g.addColorStop(1, 'rgba(255, 246, 234, 0)');
					ctx.fillStyle = g;
					ctx.fillRect(x - p.r * 4, p.y - p.r * 4, p.r * 8, p.r * 8);
				}
				requestAnimationFrame(draw);
			};
			new IntersectionObserver(([entry]) => {
				const was = shown;
				shown = entry.isIntersecting;
				if (shown && !was) requestAnimationFrame((t) => { last = t; draw(t); });
			}).observe(el);
		},
		// children rise in one after another
		rise: (el) => gsap.from(kids(el), { y: 48, opacity: 0, duration: 1, ease, stagger: 0.12, scrollTrigger: once(el) }),
		// the photos inside settle from 1.08 to their size while they come up the screen
		settle: (el) => el.querySelectorAll('figure img').forEach((img) => gsap.fromTo(img, { scale: 1.08 }, { scale: 1, ease: 'none', scrollTrigger: scrub(img.parentElement, 'top bottom', 'center center') })),
		// a photo larger than its frame moves slowly against the scroll
		'drift-photo': (el) => gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: scrub(el.parentElement) }),
		// calendar cells come in from the left, once
		cells: (el) => gsap.from(el.querySelectorAll('.day'), { y: 14, opacity: 0, duration: 0.6, ease, stagger: 0.03, scrollTrigger: once(el) }),
		// children drift up and down at different speeds (wide screens only: one column would overlap)
		float: (el) => wide.add('(min-width: 960px)', () => {
			kids(el).forEach((child, i) => gsap.fromTo(child, { y: [40, -10, 70][i % 3] }, { y: [-40, 10, -70][i % 3], ease: 'none', scrollTrigger: scrub(el) }));
		}),
		// a strip wider than the screen flows sideways (wide screens; phones swipe it)
		strip: (el) => wide.add('(min-width: 960px)', () => {
			el.parentElement.style.overflowX = 'clip';
			gsap.fromTo(el, { x: 0 }, { x: () => -Math.max(0, el.scrollWidth - el.parentElement.clientWidth), ease: 'none', scrollTrigger: { ...scrub(el.parentElement), invalidateOnRefresh: true } });
			return () => { el.parentElement.style.overflowX = ''; };
		}),
		// a line (an svg or a box) is drawn from the left with the scroll
		draw: (el) => gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: scrub(el, 'top 85%', 'bottom 45%') }),
		// a photo is wiped in from the right edge (sideways, not a growing shape)
		wipe: (el) => {
			el.style.animation = 'none'; // the CSS keeps it clipped until now
			gsap.fromTo(el, { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.4, ease: 'power3.inOut', scrollTrigger: once(el, 'top 92%') });
		},
		// rules under the rows (and each row's time bar) grow from the left as their row comes up
		rule: (el) => el.querySelectorAll('[data-rule]').forEach((r) => gsap.from(r, { scaleX: 0, transformOrigin: 'left center', duration: 1.1, ease, scrollTrigger: once(r.closest('li') || r) })),
		// a vertical line is drawn down with the scroll (a clip, so a dotted line keeps its dots round)
		grow: (el) => gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: scrub(el.parentElement, 'top 70%', 'bottom 70%') }),
		// はじめての方へ: the minutes passed at the line 60% down the screen, read between the steps' own minutes (wide screens; phones read each step's dial)
		clock: (el) => wide.add('(min-width: 960px)', () => {
			const num = el.querySelector('.day-clock__num');
			const steps = [...document.querySelectorAll('[data-minute]')];
			const update = () => {
				const line = innerHeight * 0.6;
				const tops = steps.map((s) => s.getBoundingClientRect().top);
				let minute = 0;
				steps.forEach((s, i) => {
					if (tops[i] > line) return;
					const next = steps[i + 1];
					const span = next ? tops[i + 1] - tops[i] : 1;
					const part = next ? Math.min(1, (line - tops[i]) / span) : 0;
					minute = +s.dataset.minute + (next ? (next.dataset.minute - s.dataset.minute) * part : 0);
				});
				num.textContent = Math.round(minute);
				el.style.setProperty('--p', minute / 90);
			};
			const st = ScrollTrigger.create({ trigger: steps[0].parentElement, start: 'top bottom', end: 'bottom top', onUpdate: update, onRefresh: update });
			return () => { st.kill(); num.textContent = '90'; el.style.setProperty('--p', 1); };
		}),
		// steps darken as they reach the middle of the screen
		steps: (el) => kids(el).forEach((step) => gsap.fromTo(step, { opacity: 0.3 }, { opacity: 1, ease: 'none', scrollTrigger: scrub(step, 'top 75%', 'top 50%') })),
		// the reading bar under the header (hidden unless this runs)
		progress: (el) => {
			el.hidden = false;
			gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true } });
		},
	};

	for (const el of document.querySelectorAll('[data-motion]')) {
		for (const name of el.dataset.motion.split(/\s+/)) effects[name]?.(el);
	}

	// every page: the ground colour moves between three near tones (cream, blush, linen: COLOR.md) from chapter to chapter
	const root = document.documentElement;
	const tones = ['--paper', '--tone-blush', '--tone-linen'].map((name) => getComputedStyle(root).getPropertyValue(name).trim());
	document.querySelectorAll('main > section').forEach((section, i) => {
		const tone = tones[i % tones.length];
		ScrollTrigger.create({ trigger: section, start: 'top 55%', end: 'bottom 55%', onToggle: (self) => self.isActive && gsap.to(root, { '--paper': tone, duration: 0.9, ease: 'power2.out', overwrite: true }) });
	});

	// mouse and trackpad only: a soft light follows the pointer, and the buttons lean toward it (CSS moves them with translate, their transform stays free)
	if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
		const glow = Object.assign(document.createElement('div'), { className: 'cursor-glow', ariaHidden: 'true' });
		document.body.append(glow);
		const x = gsap.quickTo(glow, 'x', { duration: 0.7, ease: 'power3' });
		const y = gsap.quickTo(glow, 'y', { duration: 0.7, ease: 'power3' });
		addEventListener('pointermove', (e) => { glow.classList.add('is-on'); x(e.clientX); y(e.clientY); }, { passive: true });
		document.documentElement.addEventListener('pointerleave', () => glow.classList.remove('is-on'));
		for (const button of document.querySelectorAll('.button')) {
			button.addEventListener('pointermove', (e) => {
				const r = button.getBoundingClientRect();
				button.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 12}px`);
				button.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 8}px`);
			});
			button.addEventListener('pointerleave', () => { button.style.removeProperty('--mx'); button.style.removeProperty('--my'); });
		}
	}
	// fonts and photos change the heights the triggers were measured with
	document.fonts.ready.then(() => ScrollTrigger.refresh());
	addEventListener('load', () => ScrollTrigger.refresh());
})();
