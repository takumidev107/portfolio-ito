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

	// The header slides away while reading down and comes back on the way up.
	const header = document.querySelector('.site-header');
	let lastY = scrollY;
	addEventListener('scroll', () => {
		const y = scrollY;
		if (Math.abs(y - lastY) < 8) return;
		header.classList.toggle('is-hidden', y > lastY && y > 160 && !root.classList.contains('menu-open') && !header.contains(document.activeElement));
		lastY = y;
	}, { passive: true });

	// The cart and checkout blocks change the cart without a reload: keep the header's count in step.
	addEventListener('load', () => {
		const data = window.wp && window.wp.data;
		const count = document.querySelector('.site-cart__count');
		// Only where the blocks are: there the cart store starts from the page's own cart, not from an empty default.
		if (!data || !count || !document.querySelector('.wp-block-woocommerce-cart, .wp-block-woocommerce-checkout')) return;
		data.subscribe(() => {
			const store = data.select('wc/store/cart');
			const cart = store && store.getCartData();
			if (cart && cart.itemsCount !== undefined) count.textContent = cart.itemsCount;
		});
	});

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
})();
