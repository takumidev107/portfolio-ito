(() => {
	const root = document.documentElement;

	// The nav item of the current section (news articles live under /news/ too).
	for (const a of document.querySelectorAll('.site-nav a')) {
		if (location.pathname.startsWith(new URL(a.href).pathname)) a.setAttribute('aria-current', 'page');
	}

	// Phone menu.
	const button = document.querySelector('.menu-button');
	const setMenu = (open) => {
		button.setAttribute('aria-expanded', String(open));
		root.classList.toggle('menu-open', open);
	};
	button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && root.classList.contains('menu-open')) {
			setMenu(false);
			button.focus();
		}
	});

	// The header gets lower once the page scrolls.
	const header = document.querySelector('.site-header');
	const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 40);
	addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	// Mark today's column in the hours table, in Japan time (0 = Sunday).
	const today = new Date(Date.now() + 9 * 3600e3).getUTCDay();
	for (const el of document.querySelectorAll(`.hours [data-day="${today}"]`)) el.classList.add('is-today');

	// Headings and photos rise in once, unless the visitor asks for less motion.
	if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
		root.classList.add('js-reveal');
		const io = new IntersectionObserver((entries) => {
			for (const e of entries) {
				if (e.isIntersecting) {
					e.target.classList.add('is-in');
					io.unobserve(e.target);
				}
			}
		}, { rootMargin: '0px 0px -8% 0px' });
		for (const el of document.querySelectorAll('.reveal')) io.observe(el);
	}

	// The contact form is a demo: it checks the fields and shows the finished message, and sends nothing.
	const form = document.querySelector('.contact-form');
	if (!form) return;
	const message = (el) => {
		const v = el.validity;
		if (v.valueMissing) return el.type === 'checkbox' ? '同意してください' : el.tagName === 'SELECT' ? '選んでください' : '入力してください';
		if (v.typeMismatch) return 'メールアドレスの形で入力してください';
		return '';
	};
	const check = (el) => {
		const text = message(el);
		document.getElementById(`${el.id}-error`).textContent = text;
		if (text) el.setAttribute('aria-invalid', 'true');
		else el.removeAttribute('aria-invalid');
		return !text;
	};
	const fields = [...form.querySelectorAll('input, select, textarea')];
	// On input, not change: change fires on blur, and the message vanishing then moves the next field under the pointer.
	for (const el of fields) el.addEventListener('input', () => el.hasAttribute('aria-invalid') && check(el));
	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const bad = fields.filter((el) => !check(el));
		if (bad.length) {
			bad[0].focus();
			return;
		}
		form.hidden = true;
		form.previousElementSibling.hidden = true;
		const done = document.getElementById('contact-done');
		done.hidden = false;
		done.querySelector('h2').focus();
	});
})();
