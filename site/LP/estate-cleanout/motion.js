(() => {
 if(!window.gsap||!window.ScrollTrigger)return;
 const {gsap,ScrollTrigger}=window;gsap.registerPlugin(ScrollTrigger);
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  document.documentElement.classList.add('js-motion');
  gsap.from('.heading-mask>span',{yPercent:110,duration:1.3,stagger:.17,ease:'power3.out',delay:.15});
  gsap.to('.hero-photo',{scale:1.12,yPercent:-7,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  const copy=document.querySelector('.read-reveal');const original=copy.textContent;const words=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('ja',{granularity:'word'}).segment(original)].map(w=>w.segment):[...original];copy.replaceChildren(...words.map(word=>{const span=document.createElement('span');span.textContent=word;return span;}));
  gsap.fromTo(copy.children,{color:'#b4b5b3'},{color:'#1B2330',stagger:.1,ease:'none',scrollTrigger:{trigger:copy,start:'top 85%',end:'bottom 45%',scrub:true}});
  gsap.to('.album-photo',{y:()=>innerWidth<=700?-12:-40,ease:'none',scrollTrigger:{trigger:'.philosophy',start:'top bottom',end:'bottom top',scrub:true,invalidateOnRefresh:true}});
  document.querySelectorAll('.artifact').forEach((el,i)=>{const amount=innerWidth<=700?8+(i%3)*5:20+(i%3)*16;gsap.fromTo(el,{y:amount,rotation:(i%2?2:-2)},{y:-amount,rotation:(i%2?1:-1),ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}});});
  document.querySelectorAll('.draw-line').forEach(path=>{if(path.closest('.support-link'))return;const length=path.getTotalLength();gsap.fromTo(path,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:path.closest('section'),start:'top 75%',end:'center 40%',scrub:true}});});
  gsap.from('.support-link',{clipPath:'inset(0 0 100% 0)',scrollTrigger:{trigger:'.contract-diagram',start:'top 65%',end:'bottom 55%',scrub:true}});
  const priceTweens=[...document.querySelectorAll('[data-price]')].map(el=>{
   const amount={value:0};const tween=gsap.to(amount,{value:Number(el.dataset.price),duration:.8,paused:true,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(amount.value).toLocaleString('en-US')});
   ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>tween.play()});return tween;
  });
  const finishPrices=()=>priceTweens.forEach(tween=>tween.progress(1).pause());
  ScrollTrigger.create({trigger:'.pricing',start:'top bottom',end:'bottom top',onLeave:finishPrices,onLeaveBack:finishPrices});
  if(document.querySelector('.pricing').getBoundingClientRect().bottom<=0)finishPrices();
  gsap.from('.sheet-columns>div',{x:(i)=>i?-16:16,scrollTrigger:{trigger:'.estimate-sheet',start:'top 90%',end:'center 55%',scrub:true}});
  gsap.from('.sheet-columns p',{opacity:.15,y:8,stagger:.2,scrollTrigger:{trigger:'.estimate-sheet',start:'top 85%',end:'bottom 65%',scrub:true}});
  ['.estimate-photo img','.remote-photo img'].forEach(selector=>gsap.fromTo(selector,{yPercent:-5,scale:1.07},{yPercent:5,ease:'none',scrollTrigger:{trigger:selector,start:'top bottom',end:'bottom top',scrub:true}}));
  document.querySelectorAll('.timeline li').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 60%',end:'bottom 60%',toggleClass:'is-current'}));
  gsap.to('.closing-shade',{opacity:.6,ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'center center',scrub:true}});
  document.querySelectorAll('.scope-tags li').forEach((el,i)=>gsap.from(el,{y:-35,rotation:i%2?5:-5,opacity:.3,ease:'none',scrollTrigger:{trigger:'.packing-box',start:()=>`top ${85-i*6}%`,end:()=>`center ${68-i*6}%`,scrub:true}}));
  const dust=document.querySelector('#dust'),ctx=dust.getContext('2d'),hero=document.querySelector('.hero'),tag=document.querySelector('.hero-tag');let raf=0,active=false,w=0,h=0,mx=0,previous=0;
  const particles=Array.from({length:26},()=>({x:Math.random(),y:Math.random(),r:.4+Math.random()*1.2,s:.008+Math.random()*.015}));
  const size=()=>{w=hero.clientWidth;h=hero.clientHeight;const dpr=Math.min(devicePixelRatio,2);dust.width=w*dpr;dust.height=h*dpr;ctx?.setTransform(dpr,0,0,dpr,0,0);};size();
  const frame=time=>{if(!active||document.hidden||!ctx){raf=0;return;}const dt=Math.min((time-previous)/1000,.05);previous=time;ctx.clearRect(0,0,w,h);particles.forEach(p=>{p.y-=p.s*dt;p.x+=(.003+mx*.002)*dt;if(p.y<0)p.y=1;if(p.x>1)p.x=0;ctx.beginPath();ctx.fillStyle=`rgba(231,182,110,${.12+p.x*.24})`;ctx.arc(p.x*w,p.y*h,p.r,0,Math.PI*2);ctx.fill();});raf=requestAnimationFrame(frame);};
  const resume=()=>{tag.classList.toggle('is-active',active&&!document.hidden);if(active&&!document.hidden&&!raf){previous=performance.now();raf=requestAnimationFrame(frame);}else if(!active||document.hidden){cancelAnimationFrame(raf);raf=0;}};
  const observer=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;resume();});observer.observe(hero);const move=e=>mx=e.clientX/innerWidth-.5;hero.addEventListener('pointermove',move,{passive:true});document.addEventListener('visibilitychange',resume);addEventListener('resize',size);
  return()=>{document.documentElement.classList.remove('js-motion');copy.textContent=original;document.querySelectorAll('[data-price]').forEach(el=>el.textContent=Number(el.dataset.price).toLocaleString('en-US'));observer.disconnect();cancelAnimationFrame(raf);tag.classList.remove('is-active');ctx?.clearRect(0,0,w,h);hero.removeEventListener('pointermove',move);document.removeEventListener('visibilitychange',resume);removeEventListener('resize',size);};
 });
 mm.add({desktop:'(min-width:1100px) and (min-height:700px)',motion:'(prefers-reduced-motion: no-preference)'},context=>{
  if(!context.conditions.motion)return;
  const sorting=document.querySelector('.sorting'),stage=document.querySelector('.sorting-stage');
  if(context.conditions.desktop){
   sorting.classList.add('is-pinned');
   const board=document.querySelector('.sorting-board'),pile=document.querySelector('.sorting-pile'),label=pile.querySelector('.pile-label');
   const cards=[...document.querySelectorAll('.sort-card')].sort((a,b)=>a.dataset.order-b.dataset.order),countEls=[...document.querySelectorAll('.item-count')];
   countEls.forEach(el=>el.textContent='0');let previousPlaced=-1;
   gsap.set(cards,{zIndex:i=>cards.length-i});
   const timeline=gsap.timeline({onUpdate:function(){
    const placed=cards.filter((_,i)=>this.time()>=.35+i*.8+.65-.001).length;
    if(placed===previousPlaced)return;previousPlaced=placed;pile.classList.toggle('is-sorting',placed>0);
    countEls.forEach(el=>el.textContent=cards.slice(0,placed).filter(c=>c.closest('.destination')===el.closest('.destination')).length);
    label.textContent=placed===cards.length?'すべての品に行き先が決まりました':`これから確かめる品　${cards.length-placed}点`;
   },scrollTrigger:{trigger:stage,start:'top 80',end:'+=750',pin:true,scrub:.7,invalidateOnRefresh:true,onLeave:self=>self.animation.progress(1),onLeaveBack:self=>self.animation.progress(0),onRefresh:self=>self.animation.progress(self.progress)}});
   cards.forEach((card,i)=>timeline.fromTo(card,{
    x:()=>board.clientWidth/2-card.offsetLeft-card.clientWidth/2+(i%4-1.5)*7,
    y:()=>pile.offsetTop-card.offsetTop+i*3,
    rotation:(i%3-1)*5
   },{x:0,y:0,rotation:0,duration:.65,ease:'power1.inOut',immediateRender:true},.35+i*.8));
  }else document.querySelectorAll('.destination').forEach(el=>gsap.from(el.querySelectorAll('.sort-card'),{opacity:0,y:20,stagger:.12,duration:.7,scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
  const cases=document.querySelector('.cases'),track=document.querySelector('.cases-track'),viewport=document.querySelector('.cases-viewport');
  if(context.conditions.desktop){cases.classList.add('is-pinned');viewport.scrollLeft=0;const anim=gsap.to(track,{onUpdate:()=>window.omoiroCaseVisibility?.(),x:()=>-(track.scrollWidth-viewport.clientWidth),ease:'none',scrollTrigger:{trigger:'.cases-stage',start:'top top',end:()=>'+='+Math.max(850,(track.scrollWidth-viewport.clientWidth)*.62),pin:true,scrub:.7,invalidateOnRefresh:true,onUpdate:()=>window.omoiroCaseVisibility?.()}});window.omoiroCases=anim.scrollTrigger;document.querySelectorAll('.case-image img').forEach(el=>gsap.fromTo(el,{xPercent:-2},{xPercent:2,ease:'none',scrollTrigger:{trigger:'.cases-stage',start:'top top',end:()=>'+='+Math.max(850,(track.scrollWidth-viewport.clientWidth)*.62),scrub:true}}));}
  return()=>{sorting.classList.remove('is-pinned');document.querySelector('.sorting-pile').classList.remove('is-sorting');document.querySelector('.pile-label').textContent='これから確かめる品　8点';cases.classList.remove('is-pinned');window.omoiroCases=null;document.querySelectorAll('.item-count').forEach(el=>el.textContent=el.dataset.total);};
 });
 mm.add({desktop:'(min-width:1100px)',motion:'(prefers-reduced-motion: no-preference)'},context=>{
  if(!context.conditions.desktop||!context.conditions.motion)return;
  const thread=document.querySelector('.house-thread'),main=document.querySelector('main'),reveal=thread.querySelector('.thread-reveal');
  const joints=[...document.querySelectorAll('.chapter-joint')];let length=1;
  const draw=()=>{
   const w=main.clientWidth,h=main.scrollHeight,base=main.getBoundingClientRect().top;thread.setAttribute('viewBox',`0 0 ${w} ${h}`);
   const left=160,right=w-20;let side=left,d='';
   joints.forEach((joint,i)=>{
    const y=joint.getBoundingClientRect().top-base+31;const next=i%2?left:right;
    joint.classList.toggle('route-right',i%2===0);
    if(!i)d=`M ${left} ${y-25}`;
    d+=` L ${side} ${y-10} C ${side} ${y+30},${next} ${y-30},${next} ${y+10}`;
    side=next;
   });
   const closing=document.querySelector('.closing'),y=closing.getBoundingClientRect().top-base+closing.offsetHeight*.78;
   // The knot remains in the right outer margin, clear of the closing photograph and copy.
   d+=` L ${side} ${y-55} C ${side} ${y},${side-16} ${y+10},${side-12} ${y-12} C ${side-8} ${y-34},${side+14} ${y-10},${side-7} ${y+7} C ${side-28} ${y+22},${side-25} ${y-8},${side-10} ${y} L ${side-2} ${y+35}`;
   thread.querySelectorAll('path').forEach(path=>path.setAttribute('d',d));length=reveal.getTotalLength();reveal.style.strokeDasharray=length;
  };
  draw();const trigger=ScrollTrigger.create({trigger:main,start:'top top',end:'bottom bottom',onUpdate:self=>reveal.style.strokeDashoffset=length*(1-self.progress),onRefresh:self=>{draw();reveal.style.strokeDashoffset=length*(1-self.progress);}});
  return()=>{trigger.kill();reveal.style.strokeDasharray='';reveal.style.strokeDashoffset='';};
 });
 let refreshTimer;const refresh=()=>{clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>ScrollTrigger.refresh(),100);};document.fonts.ready.then(refresh);document.querySelectorAll('img').forEach(img=>{if(!img.complete)img.addEventListener('load',refresh,{once:true});});addEventListener('resize',refresh);addEventListener('load',refresh);refresh();
})();
