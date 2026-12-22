import { programs, studios, prices } from './data.js';
import { initMotion } from './motion.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const format = value => Math.round(value).toLocaleString('ja-JP');
let selectedProgram = programs[0];
let manualProgram = false;
let motion;

function selectProgram(id, manual = false) {
  const next = programs.find(program => program.id === id);
  if (!next || (!manual && manualProgram)) return;
  if (manual) manualProgram = true;
  const changed = selectedProgram.id !== id;
  selectedProgram = next;
  $$('[data-program]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.program === id)));
  $$('[data-program-panel]').forEach(panel => {
    const active = panel.dataset.programPanel === id;
    panel.classList.toggle('is-active', active);
    panel.querySelector('h3').removeAttribute('data-testid');
    if (active) {
      panel.querySelector('h3').dataset.testid = 'program-name';
      if ((manual || changed) && !reduced.matches && window.gsap) {
        gsap.fromTo(panel.querySelector('figure'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .45, overwrite: true });
        gsap.fromTo(panel.querySelectorAll('.filled'), { scale: 0 }, { scale: 1, stagger: .04, duration: .3, overwrite: true });
      }
    }
  });
  const tempo = $('#program-tempo');
  if (tempo) tempo.textContent = next.tempo;
  if (manual) {
    const tabs = $('.program-tabs');
    const button = $('[data-program="' + id + '"]');
    if (tabs && button && matchMedia('(max-width: 899px)').matches) {
      const viewport = tabs.getBoundingClientRect();
      const chip = button.getBoundingClientRect();
      const left = tabs.scrollLeft + chip.left - viewport.left - (viewport.width - chip.width) / 2;
      tabs.scrollTo({ left, behavior: reduced.matches ? 'instant' : 'smooth' });
    }
    motion?.refresh();
  }
}
selectProgram('first-step');
const programTabs = $('.program-tabs');
if (programTabs) {
  programTabs.scrollLeft = 0;
  addEventListener('pageshow', () => { if (!manualProgram) programTabs.scrollLeft = 0; });
}
$$('[data-program]').forEach(button => button.addEventListener('click', () => selectProgram(button.dataset.program, true)));

// Pure calculation, with monthly plans winning exact ties.
export function estimatePlan(area, visits) {
  const [m4, m8, free] = prices[area];
  const candidates = [
    { id: 'm4', name: 'マンスリー4', extra: Math.max(0, visits - 4), total: m4 + 660 + Math.max(0, visits - 4) * 2420 },
    { id: 'm8', name: 'マンスリー8', extra: Math.max(0, visits - 8), total: m8 + 660 + Math.max(0, visits - 8) * 2420 },
    { id: 'free', name: 'フリー', extra: 0, total: free + 660 },
    { id: 'drop', name: 'ドロップイン', extra: 0, total: visits * 4180 },
  ];
  return candidates.reduce((best, candidate) => candidate.total < best.total ? candidate : best);
}
let area = 'a';
function updateEstimate() {
  const range = $('[data-testid="visits"]');
  if (!range) return;
  const visits = Number(range.value);
  const best = estimatePlan(area, visits);
  $('#visits-value').value = visits;
  const suffix = best.extra ? `＋追加${best.extra}回` : '';
  $('[data-testid="estimate"]').textContent = best.id === 'drop'
    ? `月3回までなら、入会せずにドロップイン（1回4,180円）が目安。月${visits}回：${format(best.total)}円`
    : `月${visits}回なら：${best.name}${suffix} ${format(best.total)}円`;
  $$('[data-plan]').forEach(card => {
    const chosen = card.dataset.plan === best.id;
    card.classList.toggle('is-recommended', chosen);
    $('.plan-recommendation', card).hidden = !chosen;
  });
}
const priceTweens = new Map();
$$('[data-area]').forEach(button => button.addEventListener('click', () => {
  area = button.dataset.area;
  $$('[data-area]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  $('.area-studios').textContent = studios.filter(studio => studio.area.toLowerCase() === area).map(studio => studio.name).join('・');
  ['m4', 'm8', 'free', 'day'].forEach((id, index) => {
    const element = $(`[data-testid="plan-${id}"]`);
    priceTweens.get(id)?.kill();
    const target = prices[area][index];
    if (reduced.matches || !window.gsap) element.textContent = format(target);
    else {
      const state = { value: Number(element.textContent.replaceAll(',', '')) };
      priceTweens.set(id, gsap.to(state, { value: target, duration: .35, ease: 'power2.out', onUpdate: () => { element.textContent = format(state.value); }, onComplete: () => { element.textContent = format(target); } }));
    }
  });
  updateEstimate();
}));
$('[data-testid="visits"]')?.addEventListener('input', updateEstimate);
updateEstimate();

function selectStudio(id) {
  $$('[data-studio]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.studio === id)));
  $$('[data-map-studio]').forEach(point => point.classList.toggle('is-selected', point.dataset.mapStudio === id));
  motion?.refresh();
}
$$('[data-studio]').forEach(button => button.addEventListener('click', () => selectStudio(button.dataset.studio)));
$$('[data-map-studio]').forEach(point => point.addEventListener('click', () => selectStudio(point.dataset.mapStudio)));
selectStudio('ebisu');

const dialog = $('[data-testid="booking-dialog"]');
const form = $('#booking-form');
const menu = $('#mobile-nav');
const toggle = $('[data-testid="nav-toggle"]');
let opener;
let closeTimer;
let lockedScroll = 0;
let menuActive = false;
function lockPage() {
  lockedScroll = window.scrollY;
  motion?.lenis?.stop();
  document.body.classList.add('modal-open');
}
function unlockPage() {
  document.body.classList.remove('modal-open');
  motion?.lenis?.start();
  window.scrollTo({ top: lockedScroll, behavior: 'instant' });
}
function setView(view) {
  $$('[data-view]', dialog).forEach(panel => {
    panel.hidden = panel.dataset.view !== view;
    panel.querySelector('h2').removeAttribute('id');
  });
  const heading = $(`[data-view="${view}"] h2`, dialog);
  heading.id = 'dialog-title';
  dialog.scrollTop = 0;
  if (dialog.open) heading.focus({ preventScroll: true });
}
function jstToday() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const value = type => parts.find(part => part.type === type).value;
  return `${value('year')}-${value('month')}-${value('day')}`;
}
function validateDate() {
  const dateInput = form.elements.date;
  const slot = form.elements.slot;
  dateInput.min = jstToday();
  const date = new Date(`${dateInput.value}T12:00:00Z`);
  const day = date.getUTCDay();
  const thirdWednesday = day === 3 && date.getUTCDate() >= 15 && date.getUTCDate() <= 21;
  const dateError = thirdWednesday ? '第3水曜日はマシン点検のため休館です。別の日を選んでください。' : dateInput.value && dateInput.value < dateInput.min ? '今日以降の日付を選んでください。' : '';
  const slotError = (day === 0 || day === 6) && slot.value === 'night' ? '土日祝の最終クラスは18:00開始です。' : '';
  dateInput.setCustomValidity(dateError);
  slot.setCustomValidity(slotError);
  $('#date-error').textContent = dateError;
  $('#slot-error').textContent = slotError;
  dateInput.setAttribute('aria-invalid', String(Boolean(dateError)));
  slot.setAttribute('aria-invalid', String(Boolean(slotError)));
}
form.noValidate = true;
form.elements.date.min = jstToday();
form.elements.date.addEventListener('change', validateDate);
form.elements.slot.addEventListener('change', validateDate);
$$('[data-booking]').forEach(button => button.addEventListener('click', () => {
  opener = button;
  clearTimeout(closeTimer);
  dialog.classList.remove('is-closing');
  lockPage();
  dialog.showModal();
  dialog.scrollTop = 0;
  $('[data-view]:not([hidden]) h2', dialog).focus({ preventScroll: true });
}));
function closeBooking() {
  if (dialog.classList.contains('is-closing')) return;
  dialog.classList.add('is-closing');
  closeTimer = setTimeout(() => dialog.close(), reduced.matches ? 0 : 200);
}
$('[data-testid="dialog-close"]').addEventListener('click', closeBooking);
dialog.addEventListener('cancel', event => { event.preventDefault(); closeBooking(); });
dialog.addEventListener('close', () => {
  dialog.classList.remove('is-closing');
  unlockPage();
  opener?.focus({ preventScroll: true });
});
form.addEventListener('submit', event => {
  event.preventDefault();
  validateDate();
  if (!form.reportValidity()) return;
  const list = $('.confirmation-list', dialog);
  list.replaceChildren();
  const labels = { studio: '店舗', date: '希望日', slot: '希望の時間帯', name: 'お名前', email: 'メールアドレス', experience: '運動経験', message: '体調などで気になること', consent: '同意' };
  for (const [key, label] of Object.entries(labels)) {
    const input = form.elements[key];
    const entry = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = key === 'consent' ? '確認しました' : input.tagName === 'SELECT' ? input.selectedOptions[0].textContent : input.value || '記入なし';
    entry.append(dt, dd);
    list.append(entry);
  }
  setView('confirm');
});
$('[data-testid="btn-edit"]').addEventListener('click', () => setView('input'));
$('[data-testid="btn-complete"]').addEventListener('click', () => setView('complete'));
$('[data-testid="btn-restart"]').addEventListener('click', () => { form.reset(); validateDate(); setView('input'); });

toggle.addEventListener('click', () => {
  lockPage();
  menuActive = true;
  menu.showModal();
  toggle.setAttribute('aria-expanded', 'true');
  $('.menu-close').focus();
});
$('.menu-close').addEventListener('click', () => menu.close());
function releaseMenu() {
  if (!menuActive) return;
  menuActive = false;
  toggle.setAttribute('aria-expanded', 'false');
  unlockPage();
  toggle.focus({ preventScroll: true });
}
menu.addEventListener('close', releaseMenu);
$$('a[href*="#"]').forEach(link => link.addEventListener('click', event => {
  const url = new URL(link.href);
  if (url.pathname !== location.pathname || !url.hash) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  event.preventDefault();
  if (menu.open) {
    menu.close();
    // Release scroll synchronously before navigation; the dialog close event
    // can arrive after the animation frame and must not restore an old offset.
    releaseMenu();
  }
  requestAnimationFrame(() => {
    history.pushState(null, '', url.hash);
    motion?.anchor(target);
    if (!motion) target.scrollIntoView();
    const heading = target.matches('main') ? target : target.querySelector('h1,h2');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
  });
}));
$$('.faq details').forEach(detail => detail.addEventListener('toggle', () => motion?.refresh()));

// Initialization adds the enhancement class only once the UI is ready.
document.documentElement.classList.add('js');
motion = initMotion({ getProgram: () => selectedProgram, onProgram: index => selectProgram(programs[index].id) });
$$('[data-resistance]').forEach(button => button.addEventListener('click', () => {
  $$('[data-resistance]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  $('[data-testid="spring-readout"]').textContent = `抵抗：${button.textContent.trim()}`;
  motion.setResistance(button.dataset.resistance);
}));
const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', hourCycle: 'h23', hour: '2-digit', minute: '2-digit', weekday: 'short' }).formatToParts(new Date());
const part = key => parts.find(p => p.type === key)?.value;
const minutes = Number(part('hour')) * 60 + Number(part('minute'));
const cards = $$('[data-time]');
const next = !['Sat', 'Sun'].includes(part('weekday')) ? cards.find(card => { const [h, m] = card.dataset.time.split(':').map(Number); return h * 60 + m > minutes; }) || cards[0] : cards[0];
if (next) { const badge = document.createElement('span'); badge.className = 'next-badge'; badge.textContent = 'NEXT'; next.append(badge); }
