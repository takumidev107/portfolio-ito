const base='/web-services/tell-me';
const english=location.pathname.startsWith(base+'/en/');
const control=document.createElement('div');
control.className='language-switch';
control.setAttribute('role','group');
control.setAttribute('aria-label',english?'Language':'表示言語');
control.innerHTML=`<button class="language-toggle" type="button" aria-expanded="false" aria-label="${english?'Language: English':'表示言語：日本語'}">${english?'EN':'JA'}</button><div class="language-options"><a lang="ja" data-language="ja">日本語</a><a lang="en" data-language="en">English</a></div>`;
const toggle=control.querySelector('button');
function close(){control.removeAttribute('data-open');toggle.setAttribute('aria-expanded','false');}
toggle.addEventListener('click',()=>{const open=!control.hasAttribute('data-open');control.toggleAttribute('data-open',open);toggle.setAttribute('aria-expanded',String(open));});
document.addEventListener('click',event=>{if(!control.contains(event.target))close();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&control.hasAttribute('data-open')){close();toggle.focus();}});
function update(){
 const path=location.pathname.replace(base+'/en/',base+'/');
 for(const link of control.querySelectorAll('a')){
  const language=link.dataset.language;
  link.href=(language==='en'?path.replace(base+'/',base+'/en/'):path)+location.search+location.hash;
  if((language==='en')===english)link.setAttribute('aria-current','page');
 }
}
control.addEventListener('click',event=>{
 const link=event.target.closest('[data-language]');
 if(link)document.cookie=`asura_lang=${link.dataset.language}; Max-Age=31536000; Path=/; SameSite=Lax; Secure`;
});
const header=document.querySelector('body>header');
header?.append(control);
const mobile=document.querySelector('#mobile-menu nav');
const narrow=matchMedia('(max-width:900px)');
function place(){close();(mobile&&narrow.matches?mobile:header)?.append(control);}
narrow.addEventListener('change',place);place();update();
addEventListener('hashchange',update);
