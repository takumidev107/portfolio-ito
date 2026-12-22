/* All inputs remain local to this page; no storage or network requests. */
document.documentElement.classList.add('js');
const header = document.querySelector('.site-header');
const indexDialog = document.querySelector('#drawing-index');
const indexToggle = document.querySelector('.index-toggle');
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let anchorTarget = null;
let keepHeaderUntil = 0;

function goToAnchor(target, immediate = false) {
  anchorTarget = target;
  keepHeaderUntil = performance.now() + 2200;
  header.classList.remove('is-hidden');
  const headerBottom = () => header.offsetHeight + document.querySelector('.reading-rule').offsetHeight;
  const position = () => Math.max(0, scrollY + target.getBoundingClientRect().top - headerBottom() - 12);
  // Lenis 1.3.26 subtracts CSS scroll-padding and scroll-margin for element targets.
  // A document coordinate avoids applying those offsets a second time.
  window.ScrollTrigger?.refresh();
  window.pageLenis?.resize();
  const finish = () => requestAnimationFrame(() => {
    if (anchorTarget !== target) return;
    window.ScrollTrigger?.refresh();
    const top = position();
    if (window.pageLenis) window.pageLenis.scrollTo(top, {immediate:true, force:true});
    else window.scrollTo({top, behavior:'instant'});
    if (!target.matches('input,select,textarea,button,a')) target.setAttribute('tabindex', '-1');
    target.focus({preventScroll:true});
    header.classList.remove('is-hidden');
    anchorTarget = null;
  });
  if (window.pageLenis) window.pageLenis.scrollTo(position(), {duration:1.05, immediate, onComplete:finish});
  else { window.scrollTo({top:position(), behavior:'instant'}); finish(); }
}
['wheel','touchstart'].forEach(name => addEventListener(name, () => { anchorTarget=null; keepHeaderUntil=0; }, {passive:true}));

function closeIndex(restoreFocus = true) {
  indexDialog.close();
  indexToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
  window.pageLenis?.start();
  if (restoreFocus) indexToggle.focus({preventScroll:true});
}
indexToggle?.addEventListener('click', () => {
  indexDialog.showModal();
  indexToggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
  window.pageLenis?.stop();
  indexDialog.querySelector('.index-close').focus();
});
indexDialog?.querySelector('.index-close').addEventListener('click', () => closeIndex());
indexDialog?.addEventListener('cancel', event => { event.preventDefault(); closeIndex(); });
indexDialog?.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const items = [...indexDialog.querySelectorAll('a,button')];
  const first = items[0], last = items.at(-1);
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  if (indexDialog?.open) closeIndex(false);
  goToAnchor(target, reducedMotion());
  history.replaceState(null, '', link.hash);
});
addEventListener('load', () => {
  if (location.hash) document.fonts.ready.then(() => {
    const target=document.getElementById(location.hash.slice(1));
    if(target)goToAnchor(target,true);
  });
}, {once:true});

let lastY = scrollY, scheduled = false;
const chapters = [...document.querySelectorAll('[data-dwg]')];
function updateReading() {
  scheduled = false;
  const y = scrollY;
  header?.classList.toggle('scrolled', y > 35);
  if (header && !indexDialog?.open) {
    header.classList.toggle('is-hidden', !reducedMotion() && performance.now()>keepHeaderUntil && y > lastY + 4 && y > 220 && !header.contains(document.activeElement));
    let current = null;
    for (const chapter of chapters) if (chapter.getBoundingClientRect().top < innerHeight * .45) current = chapter;
    if (current?.dataset.dwg === '03' && !document.documentElement.classList.contains('motion-desktop')) {
      const steps=[...document.querySelectorAll('.site-static-step')];
      const visible=steps.filter(step=>step.getBoundingClientRect().top<innerHeight*.45).at(-1);
      current.dataset.scale=['S=1:20','S=1:100','S=1:2,000,000'][Math.max(0,steps.indexOf(visible))];
    }
    header.classList.toggle('on-paper', current?.classList.contains('paper') || false);
    header.classList.toggle('on-char', current?.classList.contains('char') || false);
    const label = document.querySelector('.reading-label');
    if (label) {
      label.replaceChildren();
      const company=current?.dataset.dwg==='TITLE';
      label.append(document.createTextNode(company?'TITLE BLOCK ':`DWG.${current?.dataset.dwg || '00'} `));
      const title = document.createElement('b'); title.textContent = company?'会社概要':`${current?.dataset.title || 'PLATE TO PLAN'} — `;
      title.classList.toggle('company-label',company);
      label.append(title, document.createTextNode(company?'':current?.dataset.scale || 'S=1:1'));
    }
    document.querySelector('.reading-line').style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight-innerHeight)})`;
  }
  const cta = document.querySelector('.mobile-cta');
  if (cta) {
    const hero = document.querySelector('.hero').getBoundingClientRect();
    const contact = document.querySelector('#section-11').getBoundingClientRect();
    const footer = document.querySelector('.site-footer').getBoundingClientRect();
    cta.classList.toggle('visible', hero.bottom < 0 && contact.top >= innerHeight && footer.top >= innerHeight);
  }
  lastY = y;
}
addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateReading); } }, {passive:true});
addEventListener('resize', updateReading);
document.addEventListener('site-scale-change', updateReading);
updateReading();

document.querySelectorAll('[data-seats]').forEach(button => button.addEventListener('click', () => {
  const large = button.dataset.seats === '36';
  document.querySelectorAll('[data-seats]').forEach(other => other.setAttribute('aria-pressed', String(other.dataset.seats === button.dataset.seats)));
  const description = large ? '35坪・36席' : '25坪・24席';
  document.querySelectorAll('[data-table-count]').forEach(node=>node.textContent=large?'28':'16');
  document.querySelectorAll('[data-seat-count]').forEach(node=>{
    if(window.gsap&&!reducedMotion()){
      window.gsap.killTweensOf(node);
      window.gsap.to(node,{textContent:large?36:24,duration:.45,snap:{textContent:1},ease:'power2.out'});
    }else node.textContent=large?'36':'24';
  });
  document.querySelectorAll('[data-store-plan]').forEach(plan => {
    plan.classList.toggle('large', large);
    plan.setAttribute('aria-label', `${description}の店舗概念図`);
    plan.querySelector('.floor-caption').textContent = `${description} / 概念図`;
  });
}));

const costElements = [...document.querySelectorAll('[data-cost]')];
function highlightCost(id) { costElements.forEach(element => element.classList.toggle('active', element.dataset.cost === id)); }
costElements.forEach(element => {
  element.addEventListener('pointerenter', () => highlightCost(element.dataset.cost));
  element.addEventListener('pointerleave', () => highlightCost(document.activeElement?.dataset.cost));
  element.addEventListener('focus', () => highlightCost(element.dataset.cost));
  element.addEventListener('blur', () => highlightCost(null));
});

const salesInput = document.querySelector('#sales-input');
const salesRange = document.querySelector('#sales-range');
const yen = value => new Intl.NumberFormat('ja-JP').format(value);
function calculate(value, format = true) {
  const sales = Math.max(1000000, Math.min(10000000, Math.round(value / 100000) * 100000));
  salesRange.value = sales;
  salesRange.setAttribute('aria-valuetext', `${yen(sales)}円`);
  if (format) salesInput.value = yen(sales);
  const royalty = Math.round(sales * .04), tax = Math.round(royalty * .1);
  document.querySelector('#royalty').textContent = yen(royalty);
  document.querySelector('#sales-tax').textContent = yen(tax);
  document.querySelector('#monthly-total').textContent = yen(royalty + tax + 22000);
}
if (salesInput) {
  salesRange.addEventListener('input', () => calculate(Number(salesRange.value)));
  salesInput.addEventListener('input', () => {
    const value = Number(salesInput.value.replace(/[^0-9]/g, ''));
    if (value >= 1000000 && value <= 10000000) calculate(value, false);
  });
  salesInput.addEventListener('blur', () => calculate(Number(salesInput.value.replace(/[^0-9]/g, '')) || 1000000));
  salesInput.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); salesInput.blur(); } });
  calculate(3000000);
}
document.querySelectorAll('.contract-checks input').forEach(input => input.addEventListener('change', () => {
  document.querySelector('#checked-count').textContent = document.querySelectorAll('.contract-checks input:checked').length;
}));

const form = document.querySelector('#inquiry-form');
if (form) {
  const errorSummary = document.querySelector('#form-errors');
  const controls = [...form.querySelectorAll('input,select,textarea')];
  function showStep(name) {
    document.querySelectorAll('[data-step]').forEach(step => { step.hidden = step.dataset.step !== name; });
    document.querySelectorAll('.form-steps span').forEach((step, i) => step.classList.toggle('active', i === ['entry','confirmation','done'].indexOf(name)));
    window.ScrollTrigger?.refresh();
    window.pageLenis?.resize();
    const target = name === 'entry' ? form.elements.name : document.querySelector(`[data-step="${name}"] h3`);
    target.focus({preventScroll:true});
    const top = document.querySelector('.form-panel').getBoundingClientRect().top + scrollY - header.offsetHeight - 35;
    if (window.pageLenis) window.pageLenis.scrollTo(top, {immediate:true});
    else window.scrollTo({top, behavior:'instant'});
  }
  function validate() {
    const errors = [];
    controls.forEach(control => {
      control.removeAttribute('aria-invalid');
      const node = document.getElementById(`${control.id}-error`);
      if (node) node.textContent = '';
      let message = '';
      if (control.required && (control.type === 'checkbox' ? !control.checked : !control.value.trim())) message = control.type === 'checkbox' ? '費用・契約条件とプライバシーポリシーをご確認ください。' : `${control.dataset.label}を${control.tagName === 'SELECT' ? '選択' : '入力'}してください。`;
      else if (control.type === 'email' && control.validity.typeMismatch) message = 'メールアドレスの形式をご確認ください。';
      if (message) {
        control.setAttribute('aria-invalid', 'true');
        if (node) node.textContent = message;
        errors.push({control, message});
      }
    });
    errorSummary.replaceChildren(); errorSummary.hidden = !errors.length;
    if (!errors.length) return true;
    const title = document.createElement('p'); title.textContent = `${errors.length}項目の入力内容をご確認ください。`;
    const list = document.createElement('ul');
    errors.forEach(({control,message}) => {
      const li = document.createElement('li'), link = document.createElement('a');
      link.href = `#${control.id}`; link.textContent = message; li.append(link); list.append(li);
    });
    errorSummary.append(title,list);
    const first = errors[0].control;
    first.focus({preventScroll:true});
    if (window.pageLenis) window.pageLenis.scrollTo(first, {offset:-150});
    else first.scrollIntoView({block:'center',behavior:reducedMotion()?'instant':'smooth'});
    return false;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validate()) return;
    const list = document.querySelector('#confirm-list'); list.replaceChildren();
    controls.filter(control => control.name && control.type !== 'checkbox').forEach(control => {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = control.dataset.label; dd.textContent = control.value.trim() || '未入力'; list.append(dt, dd);
    });
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = 'ご確認事項'; dd.textContent = 'ご案内の費用・契約条件とプライバシーポリシーを確認しました。'; list.append(dt,dd);
    showStep('confirmation');
  });
  document.querySelector('[data-edit]').addEventListener('click', () => showStep('entry'));
  document.querySelector('[data-complete]').addEventListener('click', () => {
    form.reset(); document.querySelector('#confirm-list').replaceChildren(); showStep('done');
  });
  document.querySelector('[data-restart]').addEventListener('click', () => showStep('entry'));
}
document.querySelectorAll('details').forEach(details => details.addEventListener('toggle', () => {
  window.ScrollTrigger?.refresh(); window.pageLenis?.resize();
}));
