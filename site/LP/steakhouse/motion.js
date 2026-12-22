/* Local GSAP + Lenis; all choreography is a progressive enhancement. */
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add({desktop:'(min-width: 900px)', mobile:'(max-width: 899px)', reduce:'(prefers-reduced-motion: reduce)'}, context => {
    const {desktop, reduce} = context.conditions;
    const cleanups = [];
    if (reduce) {
      document.querySelectorAll('.day-ticks i').forEach(tick => tick.classList.add('filled'));
      return () => {};
    }
    if (window.Lenis) {
      const lenis = new Lenis({smoothWheel:true, syncTouch:false, duration:1.08});
      window.pageLenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const tick = time => lenis.raf(time * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      cleanups.push(() => { gsap.ticker.remove(tick); lenis.destroy(); window.pageLenis = null; });
    }
    if (!document.querySelector('.hero')) return () => cleanups.forEach(fn => fn());
    const hero = gsap.timeline({defaults:{ease:'power2.out'}});
    hero.from('.plate-guides .draw-path', {strokeDasharray:1, strokeDashoffset:1, duration:1.5, stagger:.12}, 0)
      .fromTo('.hero-plate .photograph', {clipPath:'circle(0% at 50% 50%)'}, {clipPath:'circle(72% at 50% 50%)',duration:1.65}, .65)
      .from('.plate-note', {opacity:0,y:12,duration:.7,stagger:.12}, 1.2);
    gsap.to('.hero-plate', {rotation:4,scale:1.08,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
    gsap.to('.hero-word', {yPercent:28,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
    gsap.to('.plate-note', {yPercent:-65,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1.2}});
    const marquee = document.querySelector('.marquee>div');
    const march = gsap.to(marquee, {xPercent:-25,duration:35,ease:'none',repeat:-1});
    ScrollTrigger.create({trigger:'.marquee',start:'top bottom',end:'bottom top',onUpdate:self => {
      gsap.to(march, {timeScale:self.direction * Math.min(5,1+Math.abs(self.getVelocity())/1500),duration:.3,overwrite:true});
    }});
    gsap.from('.concept-statement span', {opacity:.22,stagger:.3,scrollTrigger:{trigger:'.concept-statement',start:'top 80%',end:'bottom 40%',scrub:1}});
    document.querySelectorAll('.concept-statement span').forEach(span => {
      const line = document.createElement('i'); line.className = 'word-underline'; line.setAttribute('aria-hidden','true'); span.append(line);
      gsap.fromTo(line,{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:span,start:'top 80%',end:'bottom 45%',scrub:1}});
      cleanups.push(() => line.remove());
    });
    document.querySelectorAll('.menu-item').forEach((item,i) => {
      const reveal=gsap.timeline({paused:true});
      reveal.fromTo(item.querySelector('.photograph'),{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.9,ease:'power1.inOut'},0)
        .fromTo(item.querySelector('.scan-line'),{left:'0%',opacity:1},{left:'100%',duration:.9,ease:'power1.inOut'},0)
        .set(item.querySelector('.scan-line'),{opacity:0});
      ScrollTrigger.create({trigger:item,start:'top 95%',once:true,onEnter:()=>reveal.play()});
      ScrollTrigger.create({trigger:item.querySelector('.menu-plate'),start:'center 65%',once:true,onEnter:()=>reveal.progress(1)});
      if (desktop) gsap.fromTo(item.querySelector('.menu-plate'),{yPercent:4+i*2,rotation:-3+i},{yPercent:-5-i*2,rotation:3-i,ease:'none',scrollTrigger:{trigger:item,start:'top bottom',end:'bottom top',scrub:1}});
    });
    const counter = {value:0};
    const countNode = document.querySelector('[data-count]');
    gsap.to(counter, {value:1892,duration:1.6,ease:'power2.out',onUpdate:() => countNode.textContent = Math.round(counter.value).toLocaleString('ja-JP'),scrollTrigger:{trigger:countNode,start:'top 85%',once:true}});
    cleanups.push(() => { countNode.textContent='1,892'; });
    gsap.from('.cost-room', {opacity:.18,scale:.97,stagger:.09,duration:.65,scrollTrigger:{trigger:'.cost-plan',start:'top 80%'}});
    gsap.from('.cost-walls path', {strokeDasharray:1,strokeDashoffset:1,duration:1.4,ease:'none',scrollTrigger:{trigger:'.cost-plan',start:'top 85%'}});
    gsap.from('.support-timeline i', {scaleY:0,transformOrigin:'bottom',stagger:.13,duration:.6,scrollTrigger:{trigger:'.support-timeline',start:'top 85%'}});
    gsap.fromTo('.support-photo img',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.support-photo',start:'top bottom',end:'bottom top',scrub:1}});

    const trainingViewport = document.querySelector('.training-viewport');
    const trainingTrack = document.querySelector('.training-track');
    const ticks = [...document.querySelectorAll('.day-ticks i')];
    function updateTraining(progress) {
      gsap.set('.training-progress i',{scaleX:Math.max(1/6,progress)});
      document.querySelector('.training-counter').textContent = `${String(Math.min(6,Math.floor(progress*5)+1)).padStart(2,'0')} / 06`;
    }
    gsap.from('.day-ticks i',{scaleY:0,transformOrigin:'bottom',duration:.65,scrollTrigger:{trigger:'.training-ruler',start:'top 90%',once:true}});
    if (desktop) {
      document.documentElement.classList.add('motion-desktop');
      const scene=document.querySelector('.scene-interactive');
      const camera=scene.querySelector('.store-camera');
      const envelope=scene.querySelector('.store-envelope');
      const region=scene.querySelector('.region-map');
      const stages=[...document.querySelectorAll('.site-step-copy')];
      const revealed=new Set();
      let active=-1;
      const revealPhoto=stage=>{
        const photo=stages[stage].querySelector('.photograph');
        if(!photo||revealed.has(stage))return;
        revealed.add(stage);
        gsap.fromTo(photo,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.9,ease:'power1.inOut'});
      };
      const setStage=(stage,moving=false)=>{
        scene.dataset.phase=stage;
        scene.classList.toggle('is-moving',moving);
        if(stage===active)return;
        active=stage;
        stages.forEach((copy,i)=>{copy.classList.toggle('is-active',i===stage);copy.inert=i!==stage;});
        const scale=['1:20','1:100','1:2,000,000'][stage];
        document.querySelector('#site-scale').textContent=scale;
        document.querySelector('#site-step').textContent=`0${stage+1}`;
        document.querySelector('#section-3').dataset.scale=`S=${scale}`;
        document.dispatchEvent(new Event('site-scale-change'));
        if(document.querySelector('.desktop-journey').getBoundingClientRect().top<innerHeight)revealPhoto(stage);
      };
      gsap.set(camera,{attr:{transform:'matrix(2 0 0 2 -100 0)'}});
      const walls=envelope.querySelectorAll('.store-wall,.store-partition');
      gsap.set(walls,{strokeDasharray:1,strokeDashoffset:1});
      gsap.set(envelope.querySelectorAll('.seat'),{opacity:0});
      gsap.set(envelope.querySelectorAll('.table-geometry,.seats,.dimension-path'),{opacity:0});gsap.set(region,{opacity:0});
      setStage(0);
      const syncStage=time=>{
        setStage(time<36?0:time<74?1:2,(time>28&&time<36)||(time>64&&time<74));
        const scale=time<28?'1:20':time<36?`1:${Math.round(20+(time-28)/8*80)}`:time<64?'1:100':time<74?`1:${Math.round(100*Math.pow(20000,(time-64)/10)).toLocaleString('en-US')}`:'1:2,000,000';
        document.querySelector('#site-scale').textContent=scale;
        document.querySelector('#section-3').dataset.scale=`S=${scale}`;
        document.dispatchEvent(new Event('site-scale-change'));
      };
      const siteTimeline=gsap.timeline({defaults:{ease:'power2.inOut'},onUpdate:()=>syncStage(siteTimeline.time()),scrollTrigger:{trigger:'.desktop-journey',start:'top 112px',end:'+=250%',pin:true,scrub:.35,invalidateOnRefresh:true,onEnter:()=>revealPhoto(active),onRefresh:self=>{
        // Refresh restores the playhead with callbacks suppressed; restore its labels too.
        requestAnimationFrame(()=>syncStage(self.animation.time()));
      }}});
      siteTimeline.to(camera,{attr:{transform:'matrix(1 0 0 1 0 0)'},duration:8},28)
        .to(walls,{strokeDashoffset:0,duration:8,ease:'none'},28)
        .to(envelope.querySelectorAll('.table-geometry,.dimension-path'),{opacity:1,duration:5},29)
        .to(envelope.querySelectorAll('.seat'),{opacity:1,duration:2,stagger:.08},30)
        .set(envelope.querySelector('.seats'),{opacity:1},30)
        .to(camera,{attr:{transform:'matrix(.014 0 0 .014 308.64 307.36)'},duration:10},64)
        .to(region,{opacity:1,duration:5},65)
        .fromTo(region.querySelectorAll('[data-pref-key]'),{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:8,ease:'none'},65)
        .to(camera,{opacity:0,duration:1},74)
        .to({}, {duration:25},75);
      gsap.to('.scene-interactive .flow-path',{strokeDashoffset:-100,duration:3,ease:'none',repeat:-1});
      const travel=(track,viewport)=>Math.max(0,track.lastElementChild.offsetLeft+track.lastElementChild.offsetWidth-track.firstElementChild.offsetLeft-viewport.clientWidth);
      const move = gsap.to(trainingTrack,{x:() => -travel(trainingTrack,trainingViewport),ease:'none',scrollTrigger:{trigger:'.training-pin',start:'top 125px',end:() => `+=${travel(trainingTrack,trainingViewport)+innerHeight*.2}`,pin:true,scrub:true,invalidateOnRefresh:true,onUpdate:self => updateTraining(self.progress)}});
      document.querySelectorAll('.training-card').forEach(card => {
        const reveal=gsap.fromTo(card.querySelector('.photo-curtain'),{scaleX:1},{scaleX:0,duration:.8,ease:'power1.inOut',paused:true});
        const revealVisible=()=>{
          const rect=card.getBoundingClientRect();
          if(rect.left<innerWidth&&rect.right>0&&rect.top<innerHeight&&rect.bottom>0)reveal.play();
        };
        ScrollTrigger.create({trigger:card,start:'top bottom',once:true,onEnter:revealVisible});
        ScrollTrigger.create({trigger:card,containerAnimation:move,start:'left 100%',once:true,onEnter:()=>{
          // The container trigger knows the horizontal position before its transform is painted.
          if(card.getBoundingClientRect().top<innerHeight)reveal.play();
        }});
        gsap.fromTo(card.querySelector('img'),{xPercent:-4,scale:1.09},{xPercent:4,scale:1.09,ease:'none',scrollTrigger:{trigger:card,containerAnimation:move,start:'left right',end:'right left',scrub:true}});
      });
      const processTrack = document.querySelector('.process-track'), processViewport = document.querySelector('.process-viewport');
      gsap.to(processTrack,{x:() => -travel(processTrack,processViewport),ease:'none',scrollTrigger:{trigger:'.process-pin',start:'top 135px',end:'+=130%',pin:true,scrub:true,invalidateOnRefresh:true,onUpdate:self => gsap.set('.process-progress i',{scaleX:Math.max(.03,self.progress)})}});
      const keyboardScroll = event => {
        if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
        event.preventDefault(); const trigger=move.scrollTrigger;
        const position=Math.max(trigger.start,Math.min(trigger.end,scrollY+(event.key==='ArrowRight'?430:-430)));
        if(window.pageLenis)window.pageLenis.scrollTo(position);else window.scrollTo(0,position);
      };
      trainingViewport.addEventListener('keydown',keyboardScroll);
      cleanups.push(() => {
        document.documentElement.classList.remove('motion-desktop');
        stages.forEach(copy=>{copy.inert=false;});
        scene.removeAttribute('data-phase');scene.classList.remove('is-moving');
        trainingViewport.removeEventListener('keydown',keyboardScroll);
      });
    } else {
      document.querySelectorAll('.site-static-stack .kitchen-geometry>path, .site-static-stack .store-wall').forEach(path => gsap.from(path,{strokeDasharray:1,strokeDashoffset:1,duration:1,scrollTrigger:{trigger:path,start:'top 85%'}}));
      document.querySelectorAll('.site-static-stack .site-photo .photograph').forEach(photo => gsap.fromTo(photo,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1,scrollTrigger:{trigger:photo,start:'top 85%'}}));
      const update = () => updateTraining(trainingViewport.scrollLeft / Math.max(1,trainingTrack.scrollWidth-trainingViewport.clientWidth));
      trainingViewport.addEventListener('scroll',update,{passive:true}); update();
      cleanups.push(() => trainingViewport.removeEventListener('scroll',update));
      document.querySelectorAll('.training-card').forEach(card => gsap.fromTo(card.querySelector('.photo-curtain'),{scaleX:1},{scaleX:0,duration:.75,scrollTrigger:{trigger:card,start:'top 85%'}}));
    }
    const elevation=gsap.timeline({scrollTrigger:{trigger:'.store-elevation',start:desktop?'top 112px':'top 80%',end:desktop?'+=100%':'bottom 20%',pin:desktop,scrub:.3,invalidateOnRefresh:true},defaults:{ease:'none'}});
    elevation.fromTo('.store-twin .photograph',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:55},15)
      .fromTo('.store-twin .scan-line',{left:'0%',opacity:0},{opacity:1,duration:1},15)
      .to('.store-twin .scan-line',{left:'100%',duration:55},15)
      .to('.store-twin .scan-line',{opacity:0,duration:1},70);
    if(desktop)elevation.fromTo('.elevation-title',{y:65,opacity:0},{y:0,opacity:1,duration:10,ease:'power2.out'},70);
    elevation.to({}, {duration:20},80);

    cleanups.push(() => { ticks.forEach(tick => tick.classList.add('filled')); });
    return () => cleanups.forEach(fn => fn());
  });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh(), {once:true});
  document.querySelectorAll('img').forEach(image => image.addEventListener('load', () => {
    clearTimeout(window.imageRefreshTimer); window.imageRefreshTimer=setTimeout(() => ScrollTrigger.refresh(),100);
  }, {once:true}));
})();
