export function counterpartPath(pathname) {
  if (pathname === '/') return '/en/';
  if (pathname === '/en/') return '/';
  const match = pathname.match(/^(\/en)?\/works\/([a-z0-9-]+)\/?$/);
  return match ? `${match[1] ? '' : '/en'}/works/${match[2]}/` : null;
}

export function langCookie(lang) {
  return `asura_lang=${lang}; Max-Age=31536000; Path=/; SameSite=Lax; Secure`;
}

export function mountLangSwitch(container, doc = document) {
  const counterpart = counterpartPath(doc.location.pathname);
  if (!counterpart) return null;
  const current = doc.location.pathname.startsWith('/en/') ? 'en' : 'ja';
  const switcher = doc.createElement('div');
  switcher.className = 'lang-switch';
  for (const lang of ['ja', 'en']) {
    const link = doc.createElement('a');
    const path = lang === current ? doc.location.pathname : counterpart;
    link.lang = lang;
    link.hreflang = lang;
    link.textContent = lang === 'ja' ? '日本語' : 'English';
    link.href = path + doc.location.hash;
    if (lang === current) link.setAttribute('aria-current', 'true');
    link.addEventListener('click', () => {
      doc.cookie = langCookie(lang);
    });
    switcher.append(link);
  }
  container.append(switcher);
  return switcher;
}
