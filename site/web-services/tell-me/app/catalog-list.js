import {t} from '../shared/i18n.js';
import {catalogPage} from './catalog.js';

export function mountCatalog(state,values={},initialCount=12){
 const grid=document.querySelector('#advisor-results');
 const more=document.querySelector('#catalog-more');
 const progress=document.querySelector('#catalog-progress');
 const button=document.querySelector('#load-advisors');
 const search=document.querySelector('#search');
 let offset=0,observer,disposed=false;
 for(const [name,value] of Object.entries(values)){
  const input=search.elements.namedItem(name);
  if(input.type==='checkbox')input.checked=Boolean(value);else input.value=value;
 }
 function append(limit=12){
  if(disposed)return;
  const page=catalogPage(state,values,offset,limit);
  if(!offset)grid.innerHTML=page.html;else grid.insertAdjacentHTML('beforeend',page.html);
  offset=page.nextOffset;
  progress.textContent=page.total?t`${page.total}名中 ${offset}名の鑑定士を表示`:'';
  button.hidden=offset>=page.total;
  if(button.hidden)observer?.disconnect();
 }
 append(initialCount);
 if(!button.hidden&&'IntersectionObserver'in window){
  observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting))append();},{rootMargin:'240px'});
  observer.observe(more);
 }
 const loadMore=()=>append();
 button.addEventListener('click',loadMore);
 return ()=>{disposed=true;observer?.disconnect();button.removeEventListener('click',loadMore);};
}
