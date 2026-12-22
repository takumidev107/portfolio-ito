import {t,isEnglish} from './i18n.js?v=9049f44f38db';
import {arrowIcon} from './home.js?v=9049f44f38db';
export const isClosed = date => new Date(`${date}T00:00Z`).getUTCDay()===0;
export function japanNow(now=new Date()) {
  const d=new Date(now.getTime()+9*3600000);
  return {date:d.toISOString().slice(0,10),day:d.getUTCDay(),minutes:d.getUTCHours()*60+d.getUTCMinutes()};
}
export function statusAt(now=new Date()) {
  const {date,minutes}=japanNow(now);
  if(isClosed(date))return t("本日は休診日です");
  if(minutes>=780&&minutes<840)return t("お昼休み");
  if(minutes>=540&&minutes<1080)return t("ただいま診療中");
  if(minutes<540)return t("本日は9:00から診療します");
  return t("本日の診療は終了しました");
}
export function reservationClock(now=new Date()) {
  const current=japanNow(now);let {date,minutes}=current;
  if(isClosed(date)||minutes<540||minutes>=1080){
    if(minutes>=1080)date=new Date(Date.parse(date+'T00:00Z')+86400000).toISOString().slice(0,10);
    while(isClosed(date))date=new Date(Date.parse(date+'T00:00Z')+86400000).toISOString().slice(0,10);
    return {time:'09:00',label:t("次の診療開始"),date};
  }
  if(minutes>=780&&minutes<840)return {time:'14:00',label:t("次の診療開始"),date};
  minutes=Math.round(minutes/30)*30;
  return {time:`${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`,label:t("いまの時間"),date};
}
export function mountClinicTime() {
  let active=true;
  const controller=new AbortController();
  const update=()=>{
    const now=japanNow();
    document.querySelectorAll('[data-weekday]').forEach(el=>el.classList.toggle('is-today',+el.dataset.weekday===now.day));
    const line=document.querySelector('.current-time-line');
    if(line){line.hidden=isClosed(now.date)||now.minutes<540||now.minutes>1080;line.style.left=`${(now.minutes-540)/540*100}%`;line.setAttribute('aria-label',`${t("現在")} ${Math.floor(now.minutes/60)}:${String(now.minutes%60).padStart(2,'0')}`);}
    const status=document.querySelector('#clinic-status');if(status)status.textContent=statusAt();
    const heroStatus=document.querySelector('#hero-status');if(heroStatus)heroStatus.textContent=statusAt();
  };
  async function earliest(){
    try{
      const now=japanNow();
      for(let i=0;i<=60&&active;i++){
        const date=new Date(Date.parse(`${now.date}T00:00Z`)+i*86400000).toISOString().slice(0,10);
        if(isClosed(date))continue;
        const results=await Promise.all(['aoki','mori'].map(async doctor=>{
          const r=await fetch(`./api/slots?date=${date}&service=first&doctor=${doctor}`,{signal:controller.signal});
          if(!r.ok)throw Error('slots');const body=await r.json();return body.times.map(time=>({doctor,time}));
        }));
        const slot=results.flat().sort((a,b)=>a.time.localeCompare(b.time))[0];
        if(slot&&active){
          const el=document.querySelector('#earliest-slot');if(!el)return;
          const label=i===0?t("本日"):isEnglish?new Date(date+'T00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}):`${Number(date.slice(5,7))}/${Number(date.slice(8))}`;
          el.innerHTML=`<span class="clinic-live"><i></i><span id="hero-status">${statusAt()}</span></span><a href="#reserve?service=first&doctor=${slot.doctor}&date=${date}&time=${slot.time}"><small>${t("初診のいちばん早い空き")}</small><strong>${label} <time>${slot.time}</time></strong><span>${t("予約する")} ${arrowIcon}</span></a>`;el.hidden=false;return;
        }
      }
    }catch{/* Availability is an enhancement; failure leaves only this block hidden. */}
  }
  update();earliest();const timer=setInterval(update,60000);
  return ()=>{active=false;controller.abort();clearInterval(timer);};
}
