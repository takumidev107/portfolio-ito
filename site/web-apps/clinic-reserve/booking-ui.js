import {t,isEnglish} from './i18n.js?v=9049f44f38db';
export function timeBand(times, selected) {
  const period=(name,start,end)=>{
    const choices=times.filter(t=>Number(t.slice(0,2))>=start&&Number(t.slice(0,2))<end);
    return `<div class="time-period"><p>${name}<span>${start}:00–${end}:00</span></p><div class="time-grid">${choices.map(t=>`<button type="button" role="radio" aria-checked="${t===selected}" tabindex="${t===selected||(!selected&&times[0]===t)?0:-1}" data-time="${t}" data-testid="time-${t}" class="${t===selected?'selected':''}">${t}</button>`).join('')}</div>${choices.length?'':`<p class="muted">${t("空きがありません")}</p>`}</div>`;
  };
  return `<div class="day-band" role="radiogroup" aria-label="${t("ご希望の時間")}">${period(t("午前"),9,13)}<span class="lunch-break">${t("13:00–14:00 お昼休み")}</span>${period(t("午後"),14,18)}</div>`;
}
export function bookingLight(time) {
  const hour=time?Number(time.slice(0,2))+Number(time.slice(3))/60:9;
  const p=(hour-9)/9;
  const color=[242,244,243].map((n,i)=>Math.round(n+([244,235,221][i]-n)*p));
  return `<div class="booking-light" aria-hidden="true" style="--booking-wall:rgb(${color.join(',')});--light-angle:${(hour-13)*9}deg;--light-length:${.75+Math.abs(hour-13)/5}"><time>${time||'—:—'}</time></div>`;
}
