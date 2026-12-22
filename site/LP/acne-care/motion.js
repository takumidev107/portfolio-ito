(() => {
  if(!window.gsap||!window.ScrollTrigger)return;
  const {gsap,ScrollTrigger}=window;gsap.registerPlugin(ScrollTrigger);
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const mm=gsap.matchMedia();
  // No content is hidden until its animation has been created successfully.
  function split(el){
    if(el.dataset.split)return;el.dataset.split='true';
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(node=>{const phrase=document.createElement('span');phrase.className='hero-phrase';for(const char of node.textContent){const mask=document.createElement('span'),letter=document.createElement('span');mask.className='hero-char-mask';letter.className='hero-char';letter.textContent=char;mask.append(letter);phrase.append(mask);}node.replaceWith(phrase);});
  }
  function particles(){
    const canvas=$('.bubble-canvas');if(!canvas)return()=>{};const ctx=canvas.getContext('2d');if(!ctx)return()=>{};
    let w=0,h=0,frame=0,inside=false,last=0,speed=0,oldY=scrollY;const pointer={x:-1000,y:-1000};
    const dots=Array.from({length:44},()=>({x:Math.random(),y:Math.random(),r:5+Math.random()*22,v:.008+Math.random()*.018}));
    function size(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2);w=rect.width;h=rect.height;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
    function draw(t){frame=0;if(!inside||document.hidden)return;const dt=Math.min((t-last)/1000,.05)||.016;last=t;ctx.clearRect(0,0,w,h);speed*=.94;
      dots.forEach(b=>{let x=b.x*w,y=b.y*h;b.y-=dt*(b.v+speed*.000025);if(b.y<-.06){b.y=1.06;b.x=Math.random();}
        const dx=x-pointer.x,dy=y-pointer.y,d=Math.hypot(dx,dy);if(d<105&&d>0){b.x+=dx/d*dt*.085;b.y+=dy/d*dt*.045;}
        ctx.beginPath();ctx.arc(x,y,b.r,0,Math.PI*2);ctx.strokeStyle='rgba(35,101,82,.18)';ctx.lineWidth=.75;ctx.stroke();ctx.beginPath();ctx.arc(x-1,y-1,b.r*.85,Math.PI*1.05,Math.PI*1.6);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=1.5;ctx.stroke();
      });frame=requestAnimationFrame(draw);
    }
    function start(){cancelAnimationFrame(frame);frame=0;if(inside&&!document.hidden){last=performance.now();frame=requestAnimationFrame(draw);}}
    const observer=new IntersectionObserver(([e])=>{inside=e.isIntersecting;start();});observer.observe(canvas);
    const move=e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;};const leave=()=>{pointer.x=-1000;pointer.y=-1000;};const scroll=()=>{speed=Math.min(500,Math.abs(scrollY-oldY));oldY=scrollY;};
    window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerout',leave);window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',size);document.addEventListener('visibilitychange',start);size();
    return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('pointermove',move);window.removeEventListener('pointerout',leave);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',size);document.removeEventListener('visibilitychange',start);ctx.clearRect(0,0,w,h);};
  }
  mm.add({desktop:'(min-width: 1024px) and (min-height: 680px)',reduce:'(prefers-reduced-motion: reduce)',any:'all'},context=>{
    const {desktop,reduce}=context.conditions;
    if(reduce){document.body.classList.remove('motion-ready','motion-desktop');return;}
    document.body.classList.add('motion-ready');if(desktop)document.body.classList.add('motion-desktop');
    const cleanups=[];let lenis;
    if(window.Lenis){
      lenis=new Lenis({duration:1.1,smoothWheel:true,anchors:false});window.senilcaLenis=lenis;
      lenis.on('scroll',ScrollTrigger.update);const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);
      const overlay=()=>document.body.classList.contains('overlay-open')?lenis.stop():lenis.start();window.addEventListener('overlaychange',overlay);
      cleanups.push(()=>{gsap.ticker.remove(tick);window.removeEventListener('overlaychange',overlay);lenis.destroy();window.senilcaLenis=null;});
    }
    const refresh=()=>ScrollTrigger.refresh();
    if($('#hero')){
      let introDelay=0;
      try{if(!sessionStorage.getItem('senilca-intro')){sessionStorage.setItem('senilca-intro','1');const bubble=document.createElement('div');bubble.className='intro-bubble';bubble.setAttribute('aria-hidden','true');document.body.append(bubble);const timeout=setTimeout(()=>bubble.remove(),1150);cleanups.push(()=>{clearTimeout(timeout);bubble.remove();});introDelay=.2;}}catch{/* The introduction is optional. */}
      split($('#hero-heading'));
      gsap.fromTo('.hero-char',{yPercent:110,opacity:0},{yPercent:0,opacity:1,duration:.65,stagger:.022,delay:introDelay,ease:'power3.out',clearProps:'transform,opacity'});
      const hero=gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.7}});
      hero.to('.hero-photo',{yPercent:8,scale:1.1,ease:'none'},0).to('.hero-line:first-child',{xPercent:-12,y:-100,opacity:0,ease:'none'},0).to('.hero-line:last-child',{xPercent:12,y:-130,opacity:0,ease:'none'},0).to('.bubble-canvas',{yPercent:-25,ease:'none'},0);
      cleanups.push(particles());
      const reflection=gsap.timeline({scrollTrigger:{trigger:'.reflection',start:desktop?'top top':'top 70%',end:desktop?()=>`+=${innerHeight*.7}`:'bottom 50%',pin:desktop,scrub:.4,invalidateOnRefresh:true}});
      split($('.fill-heading'));
      reflection.fromTo('.fill-heading .hero-char',{opacity:.3},{opacity:1,stagger:.016,ease:'none',duration:.4});
      $$('.promise').forEach((el,i)=>gsap.to(el,{y:(i%2?-1:1)*16,duration:2.7+i*.5,repeat:-1,yoyo:true,ease:'sine.inOut',scrollTrigger:{trigger:el,toggleActions:'play pause resume pause'}}));
      gsap.fromTo('.product-frame',{clipPath:'circle(24% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)',ease:'none',scrollTrigger:{trigger:'.product-frame',start:'top 90%',end:'top 15%',scrub:.6}});
      $$('.parallax-photo').forEach(img=>gsap.fromTo(img,{yPercent:-3,scale:1.08},{yPercent:3,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:.6}}));
      const marquee=gsap.to('.marquee span',{xPercent:-25,duration:35,repeat:-1,ease:'none'});
      ScrollTrigger.create({trigger:'.product',start:'top bottom',end:'bottom top',onUpdate:self=>gsap.to(marquee,{timeScale:self.direction,duration:.6,overwrite:true}),onToggle:self=>self.isActive?marquee.play():marquee.pause()});
      const foam=gsap.timeline({scrollTrigger:{trigger:'.foam-stage',start:desktop?'top top':'top 85%',end:desktop?()=>`+=${innerHeight*.7}`:'top 15%',pin:desktop,scrub:.4}});
      foam.fromTo('.foam-mask',{clipPath:'circle(4% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)',duration:1,ease:'none'},0).fromTo('.foam-photo',{scale:1.15},{scale:1,duration:1},0);
      if(desktop)foam.to('.foam-intro',{opacity:0,duration:.2},.3).fromTo('.foam-content',{opacity:0,y:25},{opacity:1,y:0,duration:.3},.45);
      if(desktop){
        const stops=[0,1.3/3.3,2.3/3.3,1];
        const travel=gsap.timeline({scrollTrigger:{id:'ritual-panels',trigger:'.ritual',start:'top top',end:()=>`+=${innerHeight*2.8}`,pin:true,scrub:.35,invalidateOnRefresh:true,snap:{snapTo:stops,duration:.45,delay:.25,ease:'power2.inOut',directional:true},onUpdate:self=>{
          const step=Math.max(1,Math.min(3,Math.round(Math.max(0,self.progress*3.3-.3))));$('.ritual-counter').textContent=`0${step} / 03`;gsap.set('.progress-ring',{strokeDashoffset:113.1*(1-step/3)});
          $$('[data-ritual-target]').forEach(a=>{if(Number(a.dataset.ritualTarget)===step)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');});
        }}});
        travel.to('.ritual-track',{x:()=>-innerWidth*3,duration:3,ease:'none'},.3);
        $$('.ritual-step').forEach((panel,i)=>{
          const arrival=1.3+i;
          travel.fromTo(panel.querySelector('.ritual-photo'),{clipPath:'circle(10% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)',duration:.7,ease:'none'},arrival-.7);
          travel.fromTo(panel.querySelector('.outline-kanji'),{x:-100},{x:55,duration:.8,ease:'none'},arrival-.8);
          travel.fromTo(panel.querySelector('.ritual-photo img'),{xPercent:-3,scale:1.08},{xPercent:3,duration:.75,ease:'none'},arrival-.75);
          travel.fromTo(panel.querySelector('.ritual-copy'),{x:28},{x:0,duration:.75,ease:'none'},arrival-.75);
        });
        travel.fromTo('.ruler-bar',{strokeDasharray:82,strokeDashoffset:82},{strokeDashoffset:0,duration:.35},.95);
        const goTo=e=>{const a=e.target.closest('[data-ritual-target]');if(!a)return;e.preventDefault();e.stopPropagation();const trigger=travel.scrollTrigger;const y=trigger.start+(trigger.end-trigger.start)*stops[Number(a.dataset.ritualTarget)];if(lenis)lenis.scrollTo(y,{duration:.7});else window.scrollTo({top:y,behavior:'smooth'});};
        $('.ritual-progress').addEventListener('click',goTo);cleanups.push(()=>$('.ritual-progress').removeEventListener('click',goTo));
        $$('.return-card').slice(0,-1).forEach((card,i)=>gsap.to(card,{scale:.95-i*.015,ease:'none',scrollTrigger:{trigger:card.nextElementSibling,start:'top 80%',end:'top 170px',scrub:true}}));
      }else{
        $$('.ritual-step').forEach((panel,i)=>{
          gsap.fromTo(panel.querySelector('.outline-kanji'),{x:40},{x:-40,ease:'none',scrollTrigger:{trigger:panel,start:'top bottom',end:'bottom top',scrub:.5}});
          gsap.fromTo(panel.querySelector('img'),{yPercent:-3,scale:1.08},{yPercent:3,ease:'none',scrollTrigger:{trigger:panel,start:'top bottom',end:'bottom top',scrub:.5}});
          gsap.fromTo(panel.querySelector('.ritual-photo'),{clipPath:'circle(16% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)',ease:'none',scrollTrigger:{trigger:panel,start:'top 85%',end:'top 20%',scrub:.4}});
          ScrollTrigger.create({trigger:panel,start:'top 60%',end:'bottom 60%',onToggle:self=>{if(self.isActive){$('.ritual-counter').textContent=`0${i+1} / 03`;gsap.set('.progress-ring',{strokeDashoffset:113.1*(1-(i+1)/3)});}}});
        });
        gsap.fromTo('.ruler-bar',{strokeDasharray:82,strokeDashoffset:82},{strokeDashoffset:0,scrollTrigger:{trigger:'.ruler',start:'top 85%'}});
        $$('.return-card').forEach(card=>gsap.from(card,{y:35,opacity:0,duration:.7,scrollTrigger:{trigger:card,start:'top 92%'}}));
      }
      gsap.fromTo('.water-boundary',{yPercent:0},{yPercent:-100,ease:'none',scrollTrigger:{trigger:'.care',start:'top 85%',end:'top 10%',scrub:.5}});
      gsap.fromTo('.care-water',{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:'.care',start:'top bottom',end:'bottom top',scrub:.8}});
      gsap.fromTo('.care-bubbles',{yPercent:12},{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.care',start:'top bottom',end:'bottom top',scrub:.8}});
      $$('[data-theme="dark"]').forEach(section=>ScrollTrigger.create({trigger:section,start:'top 90px',end:'bottom 90px',onToggle:self=>$('.site-header').classList.toggle('is-dark',self.isActive)}));
      $$('[data-count]').forEach(el=>{const amount={value:Number(el.dataset.count)};gsap.from(amount,{value:0,duration:1.25,ease:'power2.out',scrollTrigger:{trigger:'.receipt',start:'top 80%',once:true},onUpdate:()=>{el.textContent=Math.round(amount.value).toLocaleString('ja-JP');}});});
      gsap.fromTo('.timeline-line path',{strokeDasharray:400,strokeDashoffset:400},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.delivery-timeline',start:'top 90%',end:'top 55%',scrub:.5}});
      gsap.fromTo('.morning-photo',{yPercent:0},{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.morning-frame',start:'top bottom',end:'bottom top',scrub:.7}});
      $$('.brand-statement h2>span').forEach((el,i)=>gsap.fromTo(el,{y:35+i*12},{y:-15-i*8,ease:'none',scrollTrigger:{trigger:'.brand-story',start:'top bottom',end:'bottom top',scrub:.45}}));
      gsap.fromTo('.purchase-photo',{scale:1},{scale:1.1,ease:'none',scrollTrigger:{trigger:'.purchase',start:'top bottom',end:'bottom top',scrub:.7}});
      gsap.fromTo('.footer-outline',{xPercent:-3},{xPercent:2,ease:'none',scrollTrigger:{trigger:'.site-footer',start:'top bottom',end:'bottom bottom',scrub:1}});
      // Gentle color shifts link the white, mint and water chapters.
      gsap.to('.reflection',{backgroundColor:'#FBFEFD',ease:'none',scrollTrigger:{trigger:'.reflection',start:'top bottom',end:'bottom top',scrub:1}});
      gsap.to('.foam',{backgroundColor:'#DCEEF0',ease:'none',scrollTrigger:{trigger:'.droplet-grid',start:'top bottom',end:'bottom top',scrub:1}});
      if(matchMedia('(pointer: fine)').matches){$$('.magnetic').forEach(button=>{const move=e=>{const r=button.getBoundingClientRect();gsap.to(button,{x:(e.clientX-r.left-r.width/2)*.045,y:(e.clientY-r.top-r.height/2)*.08,duration:.35});};const leave=()=>gsap.to(button,{x:0,y:0,duration:.4});button.addEventListener('pointermove',move);button.addEventListener('pointerleave',leave);cleanups.push(()=>{button.removeEventListener('pointermove',move);button.removeEventListener('pointerleave',leave);gsap.set(button,{clearProps:'transform'});});});}
    }
    let refreshTimer;const loaded=()=>{clearTimeout(refreshTimer);refreshTimer=setTimeout(refresh,80);};
    $$('img').forEach(img=>img.addEventListener('load',loaded));document.fonts.ready.then(refresh);refresh();
    return()=>{cleanups.forEach(fn=>fn());clearTimeout(refreshTimer);$$('img').forEach(img=>img.removeEventListener('load',loaded));document.body.classList.remove('motion-ready','motion-desktop');$('.site-header').classList.remove('is-dark');$$('[data-count]').forEach(el=>el.textContent=Number(el.dataset.count).toLocaleString('ja-JP'));};
  });
})();
