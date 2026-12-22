import {spring} from './spring.js';
import {createCloth} from './cloth.js';
export function initMotion(state){
 const {gsap,ScrollTrigger,Lenis}=window;if(!gsap||!ScrollTrigger)return;
 gsap.registerPlugin(ScrollTrigger);const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],mm=gsap.matchMedia();
 // Each media context owns its styles, listeners, pins, ticker and WebGL resources.
 mm.add({reduce:'(prefers-reduced-motion: reduce)',wide:'(min-width:1024px) and (min-height:680px)',fine:'(pointer:fine)',coarse:'(pointer:coarse)'},context=>{
  const {reduce,wide,fine}=context.conditions;const cleanups=[];let colorTrigger=null;
  const on=(el,type,fn,opts)=>{el?.addEventListener(type,fn,opts);cleanups.push(()=>el?.removeEventListener(type,fn,opts));};
  // Narrow touch screens keep their static sections and initialize only the cloth.
  if(!reduce&&!wide&&!fine){
   const canvas=$('[data-testid="hero-canvas"]');if(canvas){try{cleanups.push(createCloth(canvas,state));}catch{}}
   return()=>cleanups.forEach(fn=>fn());
  }
  function colorClick(e){const i=Number(e.currentTarget.dataset.colorTarget);if(colorTrigger){const y=colorTrigger.start+(colorTrigger.end-colorTrigger.start)*([.12,.5,.88][i]);if(state.lenis)state.lenis.scrollTo(y);else scrollTo({top:y,behavior:reduce?'instant':'smooth'});}else $$('.color-scene')[i]?.scrollIntoView({behavior:reduce?'instant':'smooth',block:'center'});}
  $$('[data-color-target]').forEach(el=>on(el,'click',colorClick));
  if(reduce){document.body.classList.remove('motion-ready');state.velocity=0;return()=>cleanups.forEach(fn=>fn());}
  document.body.classList.add('motion-ready');
  if(Lenis){const lenis=new Lenis({duration:1.05,smoothWheel:true,syncTouch:false,anchors:false});state.lenis=lenis;lenis.on('scroll',e=>{state.velocity=e.velocity;ScrollTrigger.update();});const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);if(state.locked)lenis.stop();cleanups.push(()=>{gsap.ticker.remove(tick);lenis.destroy();state.lenis=null;});}
  if($('[data-testid="hero-canvas"]')){try{cleanups.push(createCloth($('[data-testid="hero-canvas"]'),state));}catch{}}
  const headingSpring=spring(0,{stiffness:90,damping:14}),swing=spring(0,{stiffness:55,damping:7}),ringTop=spring(1),ringUnder=spring(1),cx=spring(-100,{stiffness:100,damping:20}),cy=spring(-100,{stiffness:100,damping:20}),squish=spring(1);
  const cursor=$('.soft-cursor'), headings=$$('.elastic:not(.unfold)'),tags=$$('.hanging-tag'),letters=$$('.footer-wordmark .logo-letter'),pressables=$$('.button,.color-switches button,.size-option,.swatch-label,.stepper button');
  const pressures=pressables.map(el=>({el,s:spring(1,{stiffness:240,damping:16})}));
  pressures.forEach(({el,s})=>{on(el,'pointerdown',()=>s.target=.96);on(el,'pointerup',()=>s.target=1);on(el,'pointerleave',()=>s.target=1);on(el,'pointercancel',()=>s.target=1);});
  on(document,'measurements',e=>{ringTop.target=Math.max(.75,Math.min(1.3,e.detail.top/89));ringUnder.target=Math.max(.75,Math.min(1.3,e.detail.under/71.5));});
  if(fine){on(document,'pointermove',e=>{cx.target=e.clientX;cy.target=e.clientY;cursor?.classList.toggle('on-hero',Boolean(e.target.closest('.hero')));squish.target=e.target.closest('button,a,label')?1.5:1;});$$('.button.primary').forEach(el=>{on(el,'pointermove',e=>{const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.07,y:(e.clientY-r.top-r.height/2)*.1,duration:.5,overwrite:'auto'});});on(el,'pointerleave',()=>gsap.to(el,{x:0,y:0,duration:.65,ease:'elastic.out(1,.5)'}));});}
  const cardSprings=[];
  function landing(el){const s=spring(.94,{stiffness:150,damping:15});let active=false;cardSprings.push({el,s,get active(){return active;}});ScrollTrigger.create({trigger:el,start:'top 94%',onEnter:()=>{active=true;s.value=.94;s.velocity=0;s.target=1;},onEnterBack:()=>{active=true;s.value=.97;s.target=1;}});}
  $$('.photo:not(.product-float):not(.color-product):not(.purchase-photo):not(.price-background):not(.touch-photo):not(.brand-photo),.receipt').forEach(landing);
  const footSprings=letters.map(()=>spring(1,{stiffness:80,damping:12}));
  const ticker=(time,delta)=>{if(document.hidden)return;const dt=Math.min(delta/1000,.032);headingSpring.target=Math.min(.08,Math.abs(state.velocity)*.0017);const h=headingSpring.step(dt);headings.forEach(el=>{el.style.scale=`1 ${1+h}`;el.style.letterSpacing=`${el.tagName==='H1'?-.055+h*.1:.02+h*.1}em`;});swing.target=Math.max(-10,Math.min(10,state.velocity*.25));const angle=swing.step(dt);tags.forEach((el,i)=>el.style.transform=`rotate(${angle*(1+i*.18)}deg)`);const tr=$('.top-ring'),ur=$('.under-ring');if(tr)tr.style.transform=`scaleX(${ringTop.step(dt)})`;if(ur)ur.style.transform=`scaleX(${ringUnder.step(dt)})`;if(fine&&cursor){const x=cx.step(dt),y=cy.step(dt),s=squish.step(dt);cursor.style.transform=`translate(${x-cursor.offsetWidth/2}px,${y-cursor.offsetHeight/2}px) scale(${s},${1/s})`;letters.forEach((el,i)=>{const r=el.getBoundingClientRect(),d=Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2);footSprings[i].target=d<160?1+.12*(1-d/160):1;el.style.scale=footSprings[i].step(dt);el.style.transformBox='fill-box';el.style.transformOrigin='center';});}pressures.forEach(({el,s})=>{const v=s.step(dt);el.style.scale=`${1+(1-v)*.25} ${v}`;});cardSprings.forEach(({el,s,active})=>{if(!active)return;const v=s.step(dt);el.style.scale=v;el.style.borderRadius=`${16+Math.max(0,1-v)*400}px`;});};
  gsap.ticker.add(ticker);cleanups.push(()=>{gsap.ticker.remove(ticker);[...headings,...tags,...letters,...pressables,...cardSprings.map(c=>c.el),$('.top-ring'),$('.under-ring'),cursor].filter(Boolean).forEach(el=>{['transform','scale','letter-spacing','border-radius','transform-box','transform-origin'].forEach(p=>el.style.removeProperty(p));});});
  if($('#top')){
   const placeHero=self=>{const p=self.progress;gsap.set('.hero-media',{scale:1-.12*p,y:50*p,borderRadius:48*p+'px'});gsap.set('.hero-content',{y:-140*p});};
   ScrollTrigger.create({trigger:'#top',start:'top top',end:'bottom top',onUpdate:placeHero,onRefresh:placeHero});
   cleanups.push(()=>gsap.set('.hero-media,.hero-content',{clearProps:'transform,borderRadius'}));
   const h1=$('#hero-title');if(!h1.dataset.split){h1.dataset.split='true';h1.setAttribute('aria-label',h1.textContent);[...h1.children].forEach(line=>{const text=line.textContent;line.setAttribute('aria-hidden','true');line.replaceChildren(...[...text].map(ch=>{const span=document.createElement('span');span.className='hero-letter';span.textContent=ch;return span;}));});}
   gsap.fromTo('.hero-letter',{scaleY:.8,filter:'blur(6px)',opacity:0},{scaleY:1,filter:'blur(0px)',opacity:1,duration:.7,stagger:.025,ease:'back.out(1.5)',delay:.12});
   try{if(!sessionStorage.getItem('lunevito-intro')){sessionStorage.setItem('lunevito-intro','1');const intro=document.createElement('div');intro.className='intro-cushion';intro.setAttribute('aria-hidden','true');intro.innerHTML='<span></span>';document.body.append(intro);const failSafe=setTimeout(()=>intro.remove(),1000);gsap.timeline({onComplete:()=>{clearTimeout(failSafe);intro.remove();}}).to(intro.firstChild,{scaleY:.78,scaleX:1.06,duration:.18}).to(intro.firstChild,{scale:1,duration:.35,ease:'elastic.out(1,.5)'}).to(intro,{opacity:0,duration:.3});cleanups.push(()=>{clearTimeout(failSafe);intro.remove();});}}catch{}
  }
  // Image overscan is 15%; opposing frame speeds make the layers legible.
  $$('.photo img').filter(el=>!el.closest('.color-product,.product-float,.purchase-photo')).forEach((el,i)=>gsap.fromTo(el,{yPercent:-3},{yPercent:3+(i%3),ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:1.2}}));
  [['.evening',-30],['.liedown',35],['.tag-photo',-22],['.parcel',28]].forEach(([selector,y])=>{if($(selector))gsap.fromTo(selector,{y:-y/2},{y,ease:'none',scrollTrigger:{trigger:$(selector).closest('section'),start:'top bottom',end:'bottom top',scrub:1.4}});});
  $$('.unfold').forEach(el=>{if(!wide||!el.closest('#feel'))gsap.fromTo(el,{scaleX:.9,letterSpacing:'-.06em',filter:'blur(3px)',color:'#5a5257'},{scaleX:1,letterSpacing:'.02em',filter:'blur(0px)',color:'#2a2529',duration:.9,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}});});
  if($('#touch')){gsap.fromTo('.touch-photo',{clipPath:'inset(35% 32% 35% 32% round 45% 40% 44% 38%)',scale:1.1},{clipPath:'inset(0% 0% 0% 0% round 0%)',scale:1,ease:'none',scrollTrigger:{trigger:'#touch',start:'top 85%',end:'top 15%',scrub:1}});const font={soft:0,weight:600};gsap.to(font,{soft:100,weight:350,ease:'none',onUpdate:()=>$('.soft-type').style.fontVariationSettings=`'SOFT' ${font.soft}, 'wght' ${font.weight}, 'opsz' 100`,scrollTrigger:{trigger:'#touch',start:'top bottom',end:'center center',scrub:1}});cleanups.push(()=>$('.soft-type').style.removeProperty('font-variation-settings'));}
  function drawLine(path,trigger){const length=path.getTotalLength();gsap.fromTo(path,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,scrollTrigger:{trigger,start:'top 85%',end:'center center',scrub:1},ease:'none'});}
  $$('.care-text svg path,.delivery-line path').forEach(p=>drawLine(p,p.closest('article')||'#price'));
  if(wide&&$('#feel')){
   const pinned=['feel','support','care','colors'];pinned.forEach(id=>$('#'+id).classList.add('is-pinned'));cleanups.push(()=>pinned.forEach(id=>$('#'+id).classList.remove('is-pinned')));
   const lines=$$('.feel-lines>p');
   function selectLine(index,progress){lines.forEach((el,i)=>{el.style.visibility=i===index?'visible':'hidden';});const q=Math.min(1,progress/.24),el=lines[index];gsap.set(el,{scaleX:.9+.1*q,letterSpacing:(-.06+.08*q)+'em',filter:`blur(${3*(1-q)}px)`,color:gsap.utils.interpolate('#5a5257','#2a2529',q)});}
   selectLine(0,0);
   ScrollTrigger.create({trigger:'#feel',pin:'.feel-stage',start:'top top',end:'+=210%',anticipatePin:1,onUpdate:self=>{const phase=Math.min(2.999,self.progress*3);selectLine(Math.floor(phase),phase%1);}});
   cleanups.push(()=>lines.forEach(el=>['visibility','filter','color','letter-spacing','transform'].forEach(p=>el.style.removeProperty(p))));
   const cards=$$('.support-card'),product=$('.product-float'),layout=$('.support-layout'),callout=$('.callout'),path=callout.querySelector('path'),dots=callout.querySelectorAll('circle');
   const anchors=[[.35,.31],[.38,.53],[.66,.51],[.5,.73]],zooms=[1.04,1.1,1.08,1],xs=[2,-3,2,0],ys=[3,-2,-1,0];let part=0;
   function connect(){
    const box=layout.getBoundingClientRect(),image=product.querySelector('img'),r=image.getBoundingClientRect(),windowRect=cards[part].querySelector('.photo').getBoundingClientRect();
    const scale=Math.min(r.width/image.naturalWidth,r.height/image.naturalHeight),w=image.naturalWidth*scale,h=image.naturalHeight*scale;
    if(!w||!h)return;
    const [ax,ay]=anchors[part],x=r.left+(r.width-w)/2+w*ax-box.left,y=r.top+(r.height-h)/2+h*ay-box.top,ex=windowRect.left-box.left,ey=windowRect.top+windowRect.height*.55-box.top;
    callout.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);path.setAttribute('d',`M${x} ${y} C${x+55} ${y} ${ex-55} ${ey} ${ex} ${ey}`);[[x,y],[ex,ey]].forEach(([cx,cy],i)=>{dots[i].setAttribute('cx',cx);dots[i].setAttribute('cy',cy);});
   }
   function selectPart(progress){const phase=Math.min(3.999,progress*4);part=Math.floor(phase);cards.forEach((el,i)=>el.classList.toggle('is-active',i===part));const q=Math.min(1,(phase%1)/.22),previous=Math.max(0,part-1);gsap.set(product,{scale:gsap.utils.interpolate(zooms[previous],zooms[part],q),xPercent:gsap.utils.interpolate(xs[previous],xs[part],q),yPercent:gsap.utils.interpolate(ys[previous],ys[part],q)});connect();const wire=$('.support-product .wire path');if(part===3){const f=Math.min(1,(phase%1)/.65);wire.setAttribute('d',`M10 ${20+20*f}Q125 ${150-150*f} 250 ${30+10*f}Q375 ${150-70*f} 490 ${20+20*f}`);wire.style.opacity=String(1-f);}else wire.style.opacity='0';}
   selectPart(0);
   ScrollTrigger.create({trigger:'#support',pin:'.support-stage',start:'top top',end:'+=300%',anticipatePin:1,onUpdate:self=>selectPart(self.progress),onRefresh:self=>selectPart(self.progress)});
   const supportObserver=new ResizeObserver(connect);supportObserver.observe(layout);const followWindow=()=>{const r=layout.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)connect();};gsap.ticker.add(followWindow);cleanups.push(()=>{gsap.ticker.remove(followWindow);supportObserver.disconnect();gsap.set(product,{clearProps:'transform'});cards.forEach(el=>el.classList.remove('is-active'));$('.support-product .wire path').style.removeProperty('opacity');});
   const careCards=$$('.care-card');const care=gsap.timeline({scrollTrigger:{trigger:'#care',pin:'.care-stage',start:'top top',end:'+=220%',scrub:.5,anticipatePin:1}});
   careCards.forEach((el,i)=>{gsap.set(el,{zIndex:i+1});if(i){care.fromTo(el,{y:-650,rotation:2,scale:.94},{y:i*100,rotation:0,scale:1,duration:.55,ease:'back.out(1.15)'},i*.9);care.to(careCards[i-1],{scaleY:.97,duration:.12},i*.9+.45).to(careCards[i-1],{scaleY:1,duration:.3,ease:'elastic.out(1,.5)'},i*.9+.57);}});care.to({}, {duration:.6});
   const scenes=$$('.color-scene'),bgs=['#d8d9de','#dfd4e8','#1e1c21'];
   // Each third holds still for 80%; only the final fifth changes color.
   const colorNodes=scenes.map(scene=>({scene,photo:scene.querySelector('.color-product'),name:scene.querySelector('.color-name'),caption:scene.querySelector('.color-caption')}));
   colorNodes.forEach(node=>{const window=document.createElement('div');window.className='color-name-window';window.setAttribute('aria-hidden','true');node.name.replaceWith(window);window.append(node.name);node.window=window;});
   function showColor(progress){
    const phase=Math.min(2.999999,progress*3),index=Math.floor(phase),local=phase-index,t=index<2?Math.max(0,(local-.8)/.2):0;
    const background=gsap.utils.interpolate(bgs[index],bgs[Math.min(2,index+1)],t);
    const luminance=gsap.utils.splitColor(background).slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
    const foreground=index===1&&t>0?(luminance>.179?'#000000':'#ffffff'):index===2?'#ecebf0':'#2a2529';
    colorNodes.forEach(({scene,photo,name,caption,window},i)=>{
     const current=i===index,next=t>0&&i===index+1,visible=current||next;
     gsap.set(scene,{autoAlpha:visible?1:0,filter:'none'});
     gsap.set(photo,{opacity:current?1-t:next?t:0,filter:`blur(${visible?(current?t:1-t)*6:0}px)`});
     gsap.set(name,{opacity:visible?1:0,xPercent:0,y:(current?-t:1-t)*window.clientHeight,filter:'none'});
     gsap.set(caption,{autoAlpha:(current&&t<.5)||(next&&t>=.5)?1:0,color:foreground});
    });
    gsap.set('.colors-stage',{backgroundColor:background,color:foreground});
    const selected=t>=.5?index+1:index;$$('[data-color-target]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));$('.colors-stage').dataset.theme=selected===2?'dark':'light';
   }
   colorTrigger=ScrollTrigger.create({trigger:'#colors',pin:'.colors-stage',start:'top top',end:'+=250%',anticipatePin:1,onUpdate:self=>showColor(self.progress),onRefresh:self=>showColor(self.progress)});showColor(colorTrigger.progress);
   cleanups.push(()=>{$('.colors-stage').removeAttribute('data-theme');gsap.set([...scenes,...colorNodes.flatMap(n=>[n.photo,n.name,n.caption]),$('.colors-stage')],{clearProps:'opacity,visibility,filter,transform,backgroundColor,color'});colorNodes.forEach(({name,window})=>window.replaceWith(name));});

  }else{
   $$('.care-card').forEach(landing);$$('.support-card .wire path').forEach(path=>{gsap.fromTo(path,{opacity:1},{attr:{d:'M10 40Q125 0 250 40Q375 80 490 40'},opacity:0,duration:1.2,scrollTrigger:{trigger:path.closest('.support-card'),start:'top 75%'}});});
  }
  $$('.price-digit').forEach(el=>gsap.from(el,{y:35,opacity:0,duration:.8,ease:'back.out(1.4)',scrollTrigger:{trigger:el,start:'top 90%'}}));
  if($('#exchange'))gsap.fromTo('#exchange',{borderRadius:'100px 100px 0 0'},{borderRadius:'40px 40px 0 0',ease:'none',scrollTrigger:{trigger:'#exchange',start:'top bottom',end:'top 20%',scrub:1}});
  const backgrounds=[['#support','#e9e4e5'],['#colors','#dfd4e8'],['#price','#1e1c21'],['#exchange','#e9e4e5']];backgrounds.forEach(([trigger,bg])=>{if($(trigger))gsap.to(document.body,{'--bg':bg,scrollTrigger:{trigger,start:'top bottom',end:'top center',scrub:1}});});
  requestAnimationFrame(()=>ScrollTrigger.refresh());
  return()=>{cleanups.forEach(fn=>fn());document.body.classList.remove('motion-ready');};
 });
 document.fonts.ready.then(()=>ScrollTrigger.refresh());document.querySelectorAll('img').forEach(img=>img.addEventListener('load',()=>ScrollTrigger.refresh(),{once:true}));
}
