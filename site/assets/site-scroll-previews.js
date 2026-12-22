const isEnglish = document.documentElement.lang === 'en';
const slugs = new Set([
  'yukishiro', 'aonagi', 'hitoyo', 'hiwadai-eye', 'kotobune', 'nukuri',
  'shirakaba-no-sato', 'sonaebiyori', 'soratsuzuri', 'tsukishiro-dental',
  'shinose', 'pharmachain', 'towami', 'tokiwano', 'clover',
  'arcline', 'yukino', 'tobei', 'theoria', 'mokudai',
  'kankindo', 'acne-care', 'custom-bridal-rings', 'entertainment-audition',
  'estate-cleanout', 'fortune-telling', 'steakhouse', 'lalala-q4',
  'miranage', 'used-fishing-gear', 'night-bra', 'pilates-studio',
  'corsage', 'remote-workers', 'agrimatch', 'tsugutte', 'oshibit',
  'q-match', 'kalimba', 'cafe-mog', 'staffy', 'animaly',
  'furimanbo', 'write-hub', 'tell-me', 'moving-up', 'salons-up',
  'scratch-up', 'oripa-gacha', 'mitsumate', 'ez-crane', 'clinic-reserve',
  'call2book', 'sushi-order-system', 'open-porker', 'fitstudion', 'hyperchat',
  'real-estate', 'outdoor', 'kaitai', 'driver-recruit', 'nursery-recruit',
  'line-safety-check', 'mens-esthetic', 'hvac', 'pillow', 'animal-hospital',
  'deco-tune', 'esthetic-salon', 'auto-parts', 'pet-hotel',
]);

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (const link of document.querySelectorAll('.project-link[href^="/works/"], .project-link[href^="/en/works/"]')) {
    const slug = link.pathname.split('/').filter(Boolean).at(-1);
    if (!slugs.has(slug)) continue;
    const image = link.querySelector('.project-image');
    const loading = document.createElement('span');
    loading.className = 'project-preview-loading';
    loading.textContent = isEnglish ? 'Loading page…' : 'ページを読み込み中…';
    loading.hidden = true;
    image.append(loading);
    let timer;
    let request;
    let animation;
    let objectUrl;
    let sequence = 0;

    function resetPreview() {
      sequence++;
      clearTimeout(timer);
      request?.abort();
      animation?.remove();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      request = animation = objectUrl = undefined;
      loading.hidden = true;
    }

    const startPreview = event => {
      if (event.type === 'pointerenter' && event.pointerType !== 'mouse') return;
      resetPreview();
      const current = sequence;
      timer = setTimeout(async () => {
        loading.hidden = false;
        request = new AbortController();
        try {
          const response = await fetch(new URL(`./${slug}-scroll.png`, import.meta.url).href, { signal: request.signal });
          if (!response.ok) throw new Error(`Preview HTTP ${response.status}`);
          const preview = new Image();
          const url = URL.createObjectURL(await response.blob());
          if (sequence !== current) {
            URL.revokeObjectURL(url);
            return;
          }
          objectUrl = url;
          preview.className = 'project-preview-animation';
          preview.alt = '';
          preview.setAttribute('aria-hidden', 'true');
          preview.onload = () => {
            if (sequence !== current) return;
            animation = preview;
            image.append(preview);
            loading.hidden = true;
          };
          preview.onerror = () => { loading.hidden = true; };
          preview.src = objectUrl;
        } catch (error) {
          if (error.name !== 'AbortError') loading.hidden = true;
        }
      }, 250);
    };
    link.addEventListener('pointerenter', startPreview);
    link.addEventListener('pointerleave', resetPreview);
    link.addEventListener('focusin', startPreview);
    link.addEventListener('focusout', resetPreview);
    document.addEventListener('visibilitychange', () => { if (document.hidden) resetPreview(); });
  }
}
