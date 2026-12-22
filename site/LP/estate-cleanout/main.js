const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const header=document.querySelector('.site-header');
const menu=document.querySelector('#menu');
const toggle=document.querySelector('.menu-toggle');
const refresh=()=>window.ScrollTrigger?.refresh();
let lastScroll=0;
function updateHeader(){const y=window.scrollY;header?.classList.toggle('is-scrolled',y>30);header?.classList.toggle('is-hidden',innerWidth<=900&&y>300&&y>lastScroll&&!header.contains(document.activeElement));lastScroll=y;}
addEventListener('scroll',updateHeader,{passive:true});updateHeader();
if(menu){
 toggle.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');menu.querySelector('.menu-close').focus();});
 menu.querySelector('.menu-close').addEventListener('click',()=>menu.close());
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.close()));
 menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus({preventScroll:true});});
 matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches&&menu.open)menu.close();});
}
// Native modal dialogs provide inert backgrounds; explicitly wrap Tab for consistent keyboard behavior.
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('keydown',event=>{
 if(event.key!=='Tab')return;
 const list=[...dialog.querySelectorAll('a[href],button,input,select,textarea,[tabindex="0"]')].filter(el=>!el.disabled&&el.getClientRects().length);
 const first=list[0],last=list.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
}));
const inquiry=document.querySelector('#inquiry');
const form=document.querySelector('.inquiry-form');
let opener;
if(form&&inquiry){
 const error=form.querySelector('[data-error]');
 const list=inquiry.querySelector('[data-confirm-list]');
 const date=form.elements.date;
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());date.min=today;
 const setStep=step=>{inquiry.querySelectorAll('[data-step]').forEach(el=>el.hidden=el.dataset.step!==step);inquiry.scrollTop=0;(step==='entry'?form.querySelector('input'):inquiry.querySelector(`[data-step="${step}"] h3`)).focus();};
 const clear=()=>{form.reset();list.replaceChildren();error.textContent='';[...form.elements].forEach(el=>el.setCustomValidity?.(''));};
 document.querySelectorAll('[data-open-form]').forEach(button=>button.addEventListener('click',()=>{opener=button;inquiry.showModal();inquiry.querySelector('[data-step]:not([hidden]) input, [data-step]:not([hidden]) h3')?.focus();}));
 inquiry.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>inquiry.close()));
 inquiry.addEventListener('close',()=>{clear();inquiry.querySelectorAll('[data-step]').forEach(el=>el.hidden=el.dataset.step!=='entry');opener?.focus({preventScroll:true});});
 date.addEventListener('input',()=>{date.setCustomValidity('');if(date.value&&new Date(date.value+'T12:00:00+09:00').getUTCDay()===0)date.setCustomValidity('日曜は休みです。別の希望日を選んでください。');});
 form.elements.photos.addEventListener('change',()=>{const input=form.elements.photos;input.setCustomValidity('');for(const file of input.files){if(file.size>8*1024*1024){input.setCustomValidity('写真は1枚8MB以内で選んでください。');break;}if(!['image/jpeg','image/png','image/webp'].includes(file.type)){input.setCustomValidity('JPEG・PNG・WebPの写真を選んでください。');break;}}});
 form.addEventListener('invalid',()=>{error.textContent='入力内容をご確認ください。';},true);
 form.addEventListener('submit',event=>{event.preventDefault();error.textContent='';if(!form.reportValidity())return;list.replaceChildren();for(const control of form.elements){if(!control.name||control.type==='checkbox')continue;const value=control.type==='file'?[...control.files].map(f=>f.name).join('、'):control.value;if(!value)continue;const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=control.dataset.label;dd.textContent=value;list.append(dt,dd);}setStep('confirmation');});
 inquiry.querySelector('[data-edit]').addEventListener('click',()=>setStep('entry'));
 inquiry.querySelector('[data-complete]').addEventListener('click',()=>{clear();setStep('done');});
 inquiry.querySelector('[data-restart]').addEventListener('click',()=>setStep('entry'));
}
document.querySelectorAll('.faq-list details').forEach(details=>{
 let animation,expanded=details.open;
 const summary=details.querySelector('summary');
 summary.addEventListener('click',event=>{
  if(reduced.matches)return;
  event.preventDefault();const from=details.getBoundingClientRect().height;animation?.cancel();expanded=!expanded;
  details.open=true;details.style.height='auto';const to=expanded?details.getBoundingClientRect().height:summary.getBoundingClientRect().height;
  details.style.overflow='hidden';animation=details.animate({height:[`${from}px`,`${to}px`]},{duration:300,easing:'cubic-bezier(.2,.7,.3,1)'});
  animation.onfinish=()=>{details.open=expanded;details.style.height='';details.style.overflow='';animation=null;refresh();};
 });
 details.addEventListener('toggle',()=>{if(!animation){expanded=details.open;refresh();}});
});
const sticky=document.querySelector('.mobile-cta'),hero=document.querySelector('.hero'),closing=document.querySelector('.closing'),footer=document.querySelector('.site-footer');
if(sticky&&hero){let closingVisible=false,footerVisible=false;const update=()=>{sticky.hidden=innerWidth>=1100||hero.getBoundingClientRect().bottom>0||closingVisible||footerVisible;};new IntersectionObserver(entries=>{closingVisible=entries[0].isIntersecting;update();}).observe(closing);const footerObserver=new IntersectionObserver(entries=>{footerVisible=entries[0].isIntersecting;update();});footerObserver.observe(footer);addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();}
const viewport=document.querySelector('.cases-viewport');
if(viewport){
 const cards=[...viewport.querySelectorAll('.case-card')];
 // Pinned motion always has one current card; native swiping keeps its full-copy rule.
 const updateCopy=()=>{
  const frame=viewport.getBoundingClientRect();
  const boxes=cards.map(card=>card.querySelector('.case-copy').getBoundingClientRect());
  const pinned=!!viewport.closest('.is-pinned');
  const nearest=boxes.reduce((best,box,i)=>Math.abs((box.left+box.right)/2-innerWidth/2)<Math.abs((boxes[best].left+boxes[best].right)/2-innerWidth/2)?i:best,0);
  cards.forEach((card,i)=>card.classList.toggle('copy-visible',pinned?i===nearest:boxes[i].left>=frame.left+12&&boxes[i].right<=frame.right-12));
  const shown=cards.findIndex(card=>card.classList.contains('copy-visible'));
  if(shown>=0)document.dispatchEvent(new CustomEvent('case-progress',{detail:shown}));
 };
 viewport.classList.add('js-cases');window.omoiroCaseVisibility=updateCopy;
 viewport.addEventListener('scroll',updateCopy,{passive:true});addEventListener('resize',updateCopy);addEventListener('load',updateCopy);document.fonts.ready.then(updateCopy);updateCopy();
}
if(viewport){const cards=[...viewport.querySelectorAll('.case-card')];let index=0;const indicator=document.querySelector('.case-indicator');const show=i=>{index=Math.max(0,Math.min(2,i));indicator.textContent=`0${index+1} / 03`;};viewport.addEventListener('scroll',()=>{if(!viewport.closest('.is-pinned'))show(Math.round(viewport.scrollLeft/(cards[1].offsetLeft-cards[0].offsetLeft)));},{passive:true});document.querySelectorAll('[data-case-prev],[data-case-next]').forEach(button=>button.addEventListener('click',()=>{const next=Math.max(0,Math.min(2,index+(button.hasAttribute('data-case-next')?1:-1)));if(window.omoiroCases){const st=window.omoiroCases;window.scrollTo({top:st.start+(st.end-st.start)*next/2,behavior:reduced.matches?'instant':'smooth'});}else viewport.scrollTo({left:next*(cards[1].offsetLeft-cards[0].offsetLeft),behavior:reduced.matches?'instant':'smooth'});if(!window.omoiroCases)show(next);}));document.addEventListener('case-progress',e=>show(e.detail));}

const chapterIndex=document.querySelector('.inventory-index');
if(chapterIndex){
 const links=[...chapterIndex.querySelectorAll('a')],sections=links.map(a=>document.querySelector(a.getAttribute('href')));
 const progressLine=document.querySelector('.reading-thread');let scheduled=false;
 const updateReading=()=>{
  scheduled=false;const heroBottom=hero.getBoundingClientRect().bottom,footerTop=footer.getBoundingClientRect().top;
  chapterIndex.hidden=innerWidth<1100||heroBottom>100||footerTop<innerHeight;
  const current=sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.45).at(-1)||sections[0];
  links.forEach((a,i)=>{if(sections[i]===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  const total=document.documentElement.scrollHeight-innerHeight;progressLine.style.setProperty('--reading-progress',String(total>0?Math.min(1,scrollY/total):0));
 };
 const queue=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateReading);}};
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);addEventListener('load',queue);document.fonts.ready.then(queue);updateReading();
}
