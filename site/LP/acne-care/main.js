(() => {
  const $=s=>document.querySelector(s);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const menu=$('#mobile-menu'),toggle=$('.menu-toggle'),order=$('#order-dialog');
  let opener=null;
  function lock(){document.body.classList.add('overlay-open');window.dispatchEvent(new Event('overlaychange'));}
  function unlock(){document.body.classList.remove('overlay-open');window.dispatchEvent(new Event('overlaychange'));}
  toggle?.addEventListener('click',()=>{opener=toggle;menu.showModal();toggle.setAttribute('aria-expanded','true');lock();});
  $('.menu-close')?.addEventListener('click',()=>menu.close());
  menu?.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');unlock();toggle.focus({preventScroll:true});});
  menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.close()));
  matchMedia('(min-width: 901px)').addEventListener('change',e=>{if(e.matches&&menu.open)menu.close();});
  // Keep the keyboard cycle inside the visible modal controls.
  document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('keydown',e=>{
    if(e.key!=='Tab')return;
    const items=[...dialog.querySelectorAll('a[href],button,input,select,[tabindex="0"]')].filter(el=>!el.disabled&&el.getClientRects().length);
    const first=items[0],last=items.at(-1);
    if(e.shiftKey&&(document.activeElement===first||!items.includes(document.activeElement))){e.preventDefault();last?.focus();}
    else if(!e.shiftKey&&(document.activeElement===last||!items.includes(document.activeElement))){e.preventDefault();first?.focus();}
  }));
  document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  }));
  const quantity=$('#quantity');
  const clamp=value=>Math.min(5,Math.max(1,Math.round(Number(value)||1)));
  const yen=value=>value.toLocaleString('ja-JP')+'円';
  function updatePurchase(){
    if(!quantity)return;quantity.value=clamp(quantity.value);
    const total=$('[data-purchase-total]'),next=(2310*Number(quantity.value)+440).toLocaleString('ja-JP'),previous=total.dataset.amount;
    total.dataset.amount=next;
    const readable=document.createElement('span');readable.className='total-readable';readable.textContent=next;
    const digits=[...next].map((char,i)=>{const box=document.createElement('span'),value=document.createElement('span');box.className='total-digit';box.setAttribute('aria-hidden','true');value.textContent=char;box.append(value);
      if(previous&&previous!==next&&!reduced.matches){
        const old=document.createElement('span'),incoming=document.createElement('span');old.textContent=previous[i+previous.length-next.length]||'\u00a0';incoming.textContent=char;value.className='digit-reel';value.replaceChildren(old,incoming);
        const animation=value.animate([{transform:'translateY(0)'},{transform:'translateY(-50%)'}],{duration:380,delay:i*28,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});
        animation.onfinish=()=>{value.className='';value.textContent=char;animation.cancel();};
      }
      return box;});total.replaceChildren(readable,...digits);
    document.querySelector('[data-quantity="-1"]').disabled=Number(quantity.value)===1;document.querySelector('[data-quantity="1"]').disabled=Number(quantity.value)===5;
  }
  document.querySelectorAll('[data-quantity]').forEach(b=>b.addEventListener('click',()=>{quantity.value=clamp(Number(quantity.value)+Number(b.dataset.quantity));updatePurchase();}));
  quantity?.addEventListener('change',updatePurchase);quantity?.addEventListener('input',()=>{if(quantity.value)updatePurchase();});updatePurchase();
  reduced.addEventListener('change',()=>{if(reduced.matches)updatePurchase();});
  if(order){
    const form=order.querySelector('form');const count=form.elements.quantity;
    const showStep=name=>{order.querySelectorAll('[data-step]').forEach(el=>{el.hidden=el.dataset.step!==name;});order.scrollTop=0;order.querySelector(`[data-step="${name}"] h3`)?.focus();};
    const updateOrder=()=>{count.value=clamp(count.value);$('[data-order-total]').textContent=yen(2310*Number(count.value)+440);$('[data-order-subtotal]').textContent=yen(2310*Number(count.value));};
    document.querySelectorAll('[data-open-order]').forEach(b=>b.addEventListener('click',()=>{opener=b;form.reset();count.value=quantity.value;updateOrder();showStep('entry');order.showModal();lock();}));
    order.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>order.close()));
    order.addEventListener('close',()=>{form.reset();$('.confirm-list').replaceChildren();showStep('entry');unlock();opener?.focus({preventScroll:true});});
    order.querySelectorAll('[data-condition-link]').forEach(a=>a.addEventListener('click',()=>order.close()));
    count.addEventListener('change',updateOrder);
    form.addEventListener('submit',e=>{
      e.preventDefault();if(!form.reportValidity())return;
      const data=new FormData(form);const n=Number(count.value);const entries=[['商品','セニルカ ウォッシュ100g'],['数量',`${n}本`],['商品代',yen(n*2310)],['送料',yen(440)],['税込総額',yen(n*2310+440)],['お名前',data.get('name')],['メールアドレス',data.get('email')],['お届け先住所',data.get('address')],['支払方法',data.get('payment')]];
      $('.confirm-list').replaceChildren(...entries.map(([label,value])=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;row.append(dt,dd);return row;}));showStep('confirmation');
    });
    $('[data-edit]').addEventListener('click',()=>{showStep('entry');count.focus();});
    $('[data-complete]').addEventListener('click',()=>{form.reset();$('.confirm-list').replaceChildren();showStep('done');});
  }
  document.querySelectorAll('.faq-list details').forEach(details=>{
    const summary=details.querySelector('summary'),answer=details.querySelector('.faq-answer');let animation;
    summary.addEventListener('click',e=>{
      if(reduced.matches)return;e.preventDefault();if(animation)animation.cancel();
      const closing=details.open;const start=closing?answer.getBoundingClientRect().height:0;
      details.open=true;const end=closing?0:answer.scrollHeight;
      animation=answer.animate([{height:`${start}px`},{height:`${end}px`}],{duration:280,easing:'ease-out'});
      animation.onfinish=()=>{details.open=!closing;animation=null;window.ScrollTrigger?.refresh();};
    });
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');if(!a)return;const target=document.getElementById(a.hash.slice(1));if(!target)return;
    e.preventDefault();const offset=-parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header'))-15;
    if(window.senilcaLenis)window.senilcaLenis.scrollTo(target,{offset});else window.scrollTo({top:target.getBoundingClientRect().top+scrollY+offset,behavior:reduced.matches?'instant':'smooth'});
    history.replaceState(null,'',a.hash);target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
  });
  const heroCTA=$('.hero-actions .button'),bar=$('.decision-bar'),purchase=$('#purchase'),footer=$('#footer');
  let previous=scrollY,scheduled=false;
  function scrollUI(){scheduled=false;const y=scrollY;const header=$('.site-header'),mobile=innerWidth<1024,overlay=document.body.classList.contains('overlay-open');header.classList.toggle('is-hidden',mobile&&!overlay&&!reduced.matches&&y>130&&y>previous);previous=y;
    const max=document.documentElement.scrollHeight-innerHeight;$('.reading-progress').style.transform=`scaleX(${max?y/max:0})`;
    if(!bar)return;const visible=mobile&&!overlay&&heroCTA.getBoundingClientRect().bottom<0&&purchase.getBoundingClientRect().top>=innerHeight&&footer.getBoundingClientRect().top>=innerHeight;
    bar.hidden=!visible;
    // Retain the measured bottom space when hidden to keep the page height stable.
    if(visible)document.documentElement.style.setProperty('--bar',`${bar.offsetHeight}px`);
    else if(!mobile)document.documentElement.style.setProperty('--bar','0px');
    document.documentElement.style.scrollPaddingBottom=visible?`${bar.offsetHeight+30}px`:'20px';
  }
  window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(scrollUI);}},{passive:true});window.addEventListener('resize',scrollUI);window.addEventListener('overlaychange',scrollUI);scrollUI();
})();
