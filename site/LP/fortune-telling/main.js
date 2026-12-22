const dialog = document.querySelector('#inquiry');
const form = document.querySelector('.inquiry-form');
let lastOpener;
if (dialog) {
  document.querySelectorAll('[data-open-form]').forEach(button => button.addEventListener('click', () => {
    lastOpener = button;
    dialog.showModal();
    dialog.querySelector('[data-step]:not([hidden]) input, [data-step]:not([hidden]) h3')?.focus();
  }));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => lastOpener?.focus({preventScroll:true}));
  dialog.addEventListener('click', event => {
    const r = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close();
  });
}
if (form) {
  const date = form.elements.date;
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  date.min = ['year','month','day'].map(k => parts.find(p => p.type === k).value).join('-');
  const error = form.querySelector('[data-error]');
  const list = dialog.querySelector('[data-confirm-list]');
  const showStep = step => {
    dialog.querySelectorAll('[data-step]').forEach(panel => { panel.hidden = panel.dataset.step !== step; });
    dialog.scrollTop = 0;
    dialog.querySelector(step === 'entry' ? 'input' : `[data-step="${step}"] h3`).focus();
  };
  date.addEventListener('input', () => date.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    error.textContent = '';
    date.setCustomValidity('');
    if (new Date(date.value + 'T12:00:00+09:00').getUTCDay() === 2) date.setCustomValidity('定休日です。別の希望日を選んでください。');
    if (!form.reportValidity()) {
      error.textContent = '入力内容をご確認ください。必須項目と表示された条件を満たしてください。';
      return;
    }
    list.replaceChildren();
    for (const control of form.elements) {
      if (!control.name || control.type === 'checkbox' || !control.value) continue;
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = control.dataset.label;
      dd.textContent = control.value;
      list.append(dt, dd);
    }
    showStep('confirmation');
  });
  dialog.querySelector('[data-edit]').addEventListener('click', () => showStep('entry'));
  dialog.querySelector('[data-complete]').addEventListener('click', () => {
    showStep('done');
    form.reset();
    date.setCustomValidity('');
    list.replaceChildren();
  });
  dialog.querySelector('[data-restart]').addEventListener('click', () => showStep('entry'));
}
const menu = document.querySelector('#menu');
const menuButton = document.querySelector('.menu-button');
// Keep keyboard traversal inside each open paper panel, including its end points.
document.querySelectorAll('dialog').forEach(panel => panel.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const controls = [...panel.querySelectorAll('a[href],button,input,select,textarea,[tabindex="0"]')]
    .filter(el => !el.disabled && el.getClientRects().length);
  const first = controls[0], last = controls.at(-1);
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
}));
if (menu && menuButton) {
  menuButton.addEventListener('click', () => menu.showModal());
  menu.querySelector('[data-menu-close]').addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => menuButton.focus({preventScroll:true}));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.close();
    const id = link.hash;
    const target = id && document.querySelector(id);
    if (target) {
      target.tabIndex = -1;
      target.focus({preventScroll:true});
    }
  }));
}
const header = document.querySelector('.site-header');
const updateHeader = () => header?.classList.toggle('scrolled', scrollY > 24);
addEventListener('scroll', updateHeader, {passive:true});
updateHeader();
