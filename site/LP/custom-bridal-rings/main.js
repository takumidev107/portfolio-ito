const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
const updateHeader = () => {
  header?.classList.toggle('is-solid', !hero || hero.getBoundingClientRect().bottom <= header.offsetHeight);
  const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  document.querySelector('.reading-progress')?.style.setProperty('transform', `scaleX(${progress})`);
};
addEventListener('scroll', updateHeader, {passive:true});
updateHeader();

function setupDialog(dialog, openers, closeButton) {
  if (!dialog) return;
  let opener;
  let closeTimer;
  const close = () => {
    if (!dialog.open || dialog.classList.contains('is-closing')) return;
    dialog.classList.add('is-closing');
    closeTimer = setTimeout(() => dialog.close(), reducedMotion() ? 0 : 200);
  };
  openers.forEach(button => button.addEventListener('click', () => {
    opener = button;
    clearTimeout(closeTimer);
    dialog.classList.remove('is-closing');
    dialog.showModal();
    dialog.scrollTop = 0;
    window.siteLenis?.stop();
    if (dialog.id === 'mobile-menu') button.setAttribute('aria-expanded','true');
  }));
  closeButton?.addEventListener('click', close);
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('close', () => {
    dialog.classList.remove('is-closing');
    window.siteLenis?.start();
    opener?.setAttribute('aria-expanded', 'false');
    if (opener?.hasAttribute('data-open-form')) opener.removeAttribute('aria-expanded');
    if (!dialog.hasAttribute('data-navigating')) opener?.focus({preventScroll:true});
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  });
  // Native modal dialogs contain focus; an explicit wrap keeps both directions predictable.
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const focusables = [...dialog.querySelectorAll('a,button,input,select,textarea,[tabindex="0"]')].filter(el => !el.disabled && el.getClientRects().length);
    const first = focusables[0], last = focusables.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  return close;
}
const inquiry = document.querySelector('#inquiry');
setupDialog(inquiry, document.querySelectorAll('[data-open-form]'), document.querySelector('[data-close]'));
const menu = document.querySelector('#mobile-menu');
setupDialog(menu, document.querySelectorAll('.menu-toggle'), document.querySelector('[data-close-menu]'));
function navigateToSection(target, hash) {
  const destination = Math.max(0, target.getBoundingClientRect().top + scrollY - (header?.offsetHeight || 0) - 16);
  target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
  if (window.siteLenis) window.siteLenis.scrollTo(destination);
  else window.scrollTo({top:destination,behavior:reducedMotion()?'instant':'smooth'});
  history.replaceState(null,'',hash);
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  const target = link && document.getElementById(link.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  if (menu?.open && menu.contains(link)) {
    menu.setAttribute('data-navigating','');
    menu.addEventListener('close', () => {
      // Finish native dialog focus restoration and overflow recalculation first.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        menu.removeAttribute('data-navigating');
        navigateToSection(target,link.hash);
      }));
    },{once:true});
    menu.close();
  } else navigateToSection(target,link.hash);
});
matchMedia('(min-width:1024px)').addEventListener('change', event => { if (event.matches && menu?.open) menu.close(); });

const form = document.querySelector('.inquiry-form');
if (form) {
  const parts = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  form.elements.date.min = ['year','month','day'].map(key => parts.find(p => p.type === key).value).join('-');
  const showStep = step => {
    inquiry.querySelectorAll('[data-step]').forEach(el => {el.hidden = el.dataset.step !== step;});
    inquiry.scrollTop = 0;
    (step === 'entry' ? form.elements.name : inquiry.querySelector(`[data-step="${step}"] h3`)).focus();
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    document.querySelector('[data-error]').textContent = '';
    const list = document.querySelector('[data-confirm-list]');
    list.replaceChildren();
    for (const control of form.elements) {
      if (!control.name || control.type === 'checkbox' || !control.value) continue;
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = control.dataset.label;
      dd.textContent = control.value;
      list.append(dt,dd);
    }
    showStep('confirmation');
  });
  form.addEventListener('invalid', () => { document.querySelector('[data-error]').textContent = '必須項目と入力内容をご確認ください。'; }, true);
  document.querySelector('[data-edit]').addEventListener('click', () => showStep('entry'));
  document.querySelector('[data-complete]').addEventListener('click', () => {
    form.reset();
    document.querySelector('[data-confirm-list]').replaceChildren();
    showStep('done');
  });
  document.querySelector('[data-restart]').addEventListener('click', () => showStep('entry'));
}

const materials = [
  {name:'プラチナ',label:'Pt950',text:'澄んだ白い輝き。肌の上で、輪郭を静かに引き立てます。',color:'var(--pt)',center:.256},
  {name:'K18 イエローゴールド',label:'K18 YG',text:'あたたかな金色。日々の装いに、やわらかな明るさを添えます。',color:'var(--yg)',center:.5},
  {name:'K18 ピンクゴールド',label:'K18 PG',text:'ほのかに赤みを帯びた色。肌になじむ表情を、見本で確かめて。',color:'var(--pg)',center:.744}
];
let manualMaterial = false, currentMaterial = -1;
window.selectMaterial = (index, manual = false) => {
  if (manual) manualMaterial = true;
  if ((!manual && manualMaterial) || index === currentMaterial) return;
  currentMaterial = index;
  const material = materials[index];
  document.querySelectorAll('[data-material]').forEach((el,i) => el.setAttribute('aria-pressed', String(i === index)));
  document.querySelector('#material-name').textContent = material.name;
  document.querySelector('#material-description').textContent = material.text;
  document.querySelector('.cross-section').style.color = material.color;
  const canvas = document.querySelector('.material-canvas');
  const focus = document.querySelector('.material-focus');
  const scale = 1.75;
  const xPercent = (0.5 - material.center) * 100 * scale;
  const clipPath = `inset(0 ${(1-material.center-.16)*100}% 0 ${(material.center-.16)*100}%)`;
  focus.style.maskImage = `radial-gradient(ellipse 14% 36% at ${material.center*100}% 47%, #000 72%, transparent 100%)`;
  document.querySelector('.material-pointer').textContent = material.label;
  canvas.dataset.center = material.center;
  if (window.gsap && !reducedMotion()) {
    gsap.to(canvas, {x:0,y:0,xPercent,yPercent:-50,scale,transformOrigin:'50% 50%',duration:.7,ease:'power2.inOut',overwrite:true});
    gsap.to(focus, {clipPath,duration:.7,ease:'power2.inOut',overwrite:true});
  } else {
    canvas.style.transform = `translate(${xPercent}%, -50%) scale(${scale})`;
    focus.style.clipPath = clipPath;
  }
};
document.querySelectorAll('[data-material]').forEach(button => button.addEventListener('click', () => window.selectMaterial(Number(button.dataset.material), true)));
if (document.querySelector('.material-canvas')) window.selectMaterial(0);
const widthInput = document.querySelector('#ring-width');
widthInput?.addEventListener('input', () => {
  const value = Number(widthInput.value).toFixed(1);
  document.querySelector('#width-value').innerHTML = `${value}<span> mm</span>`;
  widthInput.setAttribute('aria-valuetext', `${value}mm`);
  const svg = document.querySelector('.cross-section');
  svg.setAttribute('aria-label', `幅${value}mmの甲丸断面`);
  const half = Number(value) * 20, left = 120 - half, right = 120 + half;
  svg.children[0].setAttribute('d', `M${left} 50C${left} 4 ${right} 4 ${right} 50Q120 42 ${left} 50Z`);
  svg.children[1].setAttribute('d', `M${left} 58H${right}M${left} 54V62M${right} 54V62`);
});
window.updateGallery = progress => {
  const p = Math.max(0, Math.min(1,progress));
  document.querySelector('.gallery-progress>div>span').style.transform = `scaleX(${(1 + p * 5) / 6})`;
  document.querySelector('#gallery-current').textContent = String(1 + Math.round(p * 5)).padStart(2,'0');
};
const gallery = document.querySelector('.gallery-viewport');
gallery?.addEventListener('scroll', () => window.updateGallery(gallery.scrollLeft / Math.max(1,gallery.scrollWidth - gallery.clientWidth)),{passive:true});
const sticky = document.querySelector('.sticky-cta');
if (sticky) {
  const visibility = new Map();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => visibility.set(entry.target,entry.isIntersecting));
    sticky.hidden = [...visibility.values()].some(Boolean);
  },{threshold:0});
  document.querySelectorAll('.hero,#section-11,.site-footer').forEach(el => {visibility.set(el,false);observer.observe(el);});
}
