import {t,isEnglish} from './i18n.js?v=9049f44f38db';
// Readable, local scrolling remains available when the optional motion module fails.
import {chapters} from './home.js?v=9049f44f38db';
export function mountStaticHome(){
  document.body.classList.remove('motion-ready','header-away');document.body.classList.add('static-day');
  document.querySelector('.hero')?.classList.remove('is-opening');
  const button=document.querySelector('#clock-toggle'),menu=document.querySelector('#chapter-menu');
  const close=()=>{menu.hidden=true;button.setAttribute('aria-expanded','false');};
  const toggle=()=>{menu.hidden=!menu.hidden;button.setAttribute('aria-expanded',String(!menu.hidden));};
  const key=e=>{if(e.key==='Escape'&&!menu.hidden){close();button.focus();}};
  const outside=e=>{if(!e.target.closest('.sundial'))close();};
  const update=()=>{
    let current=chapters[0];for(const c of chapters){const section=document.getElementById(c[0]),heading=section.querySelector('.chapter-heading')||section;if(heading.getBoundingClientRect().top<=innerHeight*.4)current=c;}
    const [,time,name]=current;document.querySelector('#day-clock').setAttribute('aria-label',time);document.querySelector('#clock-chapter').textContent=name;button.setAttribute('aria-label',`${time} ${name}${t("・一日の目次を開く")}`);
    [...time.replace(':','')].forEach((digit,i)=>{const reel=document.querySelectorAll('.digit-reel')[i];reel.style.transition='none';reel.style.transform=`translateY(-${Number(digit)*1.15}em)`;});
  };
  document.querySelectorAll('.visit-viewport,.gallery-viewport').forEach(el=>{el.tabIndex=0;el.setAttribute('role','region');el.setAttribute('aria-label',el.classList.contains('visit-viewport')?t("初診の流れ"):t("院内の写真"));});
  button.addEventListener('click',toggle);document.addEventListener('keydown',key);document.addEventListener('click',outside);addEventListener('scroll',update,{passive:true});update();
  return {scrollTo(id){close();const target=document.getElementById(id);if(target)window.scrollTo({top:target.getBoundingClientRect().top+scrollY-88,behavior:'instant'});update();},destroy(){button.removeEventListener('click',toggle);document.removeEventListener('keydown',key);document.removeEventListener('click',outside);removeEventListener('scroll',update);document.body.classList.remove('static-day');}};
}
