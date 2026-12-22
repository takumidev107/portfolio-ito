(() => {
	const root = document.documentElement;

	// The nav item of the current page (blog articles live under /blog/ too).
	for (const a of document.querySelectorAll('.site-nav a, .dock a')) {
		const path = new URL(a.href).pathname;
		if (location.pathname.startsWith(path)) a.setAttribute('aria-current', 'page');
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
	matchMedia('(min-width: 960px)').addEventListener('change', () => setMenu(false));

	// メニューと料金: the tab of the group crossing the upper middle of the screen gets the mark.
	const tabs = [...document.querySelectorAll('.menu-tabs a')];
	const watch = new IntersectionObserver((entries) => {
		for (const entry of entries.filter((e) => e.isIntersecting)) {
			for (const a of tabs) {
				if (a.hash === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
				else a.removeAttribute('aria-current');
			}
		}
	}, { rootMargin: '-30% 0px -60% 0px' });
	for (const a of tabs) watch.observe(document.querySelector(a.hash));

	// The sample booking window: every .js-reserve opens it, with the menu and day it was pressed for. Nothing is sent.
	const dialog = document.querySelector('.reserve-dialog');
	const choice = dialog.querySelector('.reserve-dialog__choice');
	const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
	let opener = null;
	document.addEventListener('click', (e) => {
		const trigger = e.target.closest('.js-reserve');
		if (!trigger || trigger.disabled) return;
		const { menu, date } = trigger.dataset;
		const parts = [];
		if (menu) parts.push(menu);
		if (date) {
			const [y, m, d] = date.split('-').map(Number);
			parts.push(`${m}月${d}日（${weekdays[new Date(y, m - 1, d).getDay()]}）`);
		}
		choice.textContent = parts.join('　');
		choice.hidden = parts.length === 0;
		opener = trigger;
		setMenu(false);
		dialog.showModal();
	});
	dialog.addEventListener('click', (e) => {
		if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
	});
	dialog.addEventListener('close', () => opener && opener.focus());
})();
