(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const bar = document.querySelector('.decision-bar');
  const final = document.querySelector('.final-cta');
  const progress = [...document.querySelectorAll('.reading-progress i')];
  const reading = () => {
    const p = Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight));
    progress.forEach((line, i) => { line.style.transform = `scaleX(${Math.max(0, p - i * .003)})`; });
    bar.hidden = innerWidth >= 1024 || hero.getBoundingClientRect().bottom > 80 || final.getBoundingClientRect().top < innerHeight;
  };
  addEventListener('scroll', reading, {passive:true});
  addEventListener('resize', reading);
  reading();
  const {gsap, ScrollTrigger} = window;
  if (!gsap || !ScrollTrigger) { root.dataset.motion = 'fallback'; return; }
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add({desktop:'(min-width:1024px)', mobile:'(max-width:1023px)', compact:'(max-width:600px)', reduce:'(prefers-reduced-motion:reduce)'}, context => {
    const {desktop, reduce} = context.conditions;
    root.dataset.motion = reduce ? 'reduced' : 'enabled';
    const flowSVG = document.querySelector('.flow-map svg');
    const flowPath = flowSVG.querySelector('.flow-thread');
    const stars = [...flowSVG.querySelectorAll('.flow-stars path')];
    const oldPath = flowPath.getAttribute('d');
    const oldStars = stars.map(star => star.getAttribute('d'));
    const arrangeFlow = () => {
      if (!context.conditions.compact) return;
      const map = document.querySelector('.flow-map');
      const ys = [...map.querySelectorAll('li')].map(el => el.getBoundingClientRect().top-map.getBoundingClientRect().top+16);
      flowSVG.setAttribute('viewBox',`0 0 40 ${map.clientHeight}`);
      flowPath.setAttribute('d',`M20 ${ys[0]} Q0 ${(ys[0]+ys[1])/2} 20 ${ys[1]} T20 ${ys[2]}`);
      stars.forEach((star,i) => {const y=ys[i];star.setAttribute('d',`M20 ${y-12} 24 ${y-4} 32 ${y} 24 ${y+4} 20 ${y+12} 16 ${y+4} 8 ${y} 16 ${y-4}Z`);});
      flowSVG.querySelectorAll('.yellow-stars path').forEach((star,i)=>star.setAttribute('d',stars[i].getAttribute('d')));
    };
    const restoreFlow = () => {
      ScrollTrigger.removeEventListener('refreshInit',arrangeFlow);
      flowSVG.setAttribute('viewBox','0 0 1000 180');flowPath.setAttribute('d',oldPath);
      stars.forEach((star,i)=>star.setAttribute('d',oldStars[i]));
    };
    arrangeFlow();ScrollTrigger.addEventListener('refreshInit',arrangeFlow);
    if (reduce) return restoreFlow;
    const amount = desktop ? 1 : .35;
    const scrub = (trigger, start='top 85%', end='bottom 35%') => ({trigger,start,end,scrub:.9,invalidateOnRefresh:true});
    document.querySelectorAll('[data-reg]').forEach(el => {
      const pink = el.querySelector('.ink-pink');
      const blue = el.querySelector('.ink-blue');
      if (el.closest('.hero')) {
        gsap.fromTo(pink, {x:-12 * amount,y:5 * amount}, {x:0,y:0,duration:1.7,ease:'power2.out'});
        gsap.fromTo(blue, {x:9 * amount,y:-4 * amount}, {x:0,y:0,duration:1.7,ease:'power2.out'});
      } else {
        const timeline = gsap.timeline({scrollTrigger:scrub(el,el.classList.contains('hero-art')?'top top':'top 90%','center 45%')});
        timeline.fromTo(pink,{x:-16*amount,y:8*amount},{x:0,y:0,ease:'none'},0);
        timeline.fromTo(blue,{x:12*amount,y:-6*amount},{x:0,y:0,ease:'none'},0);
      }
    });
    if (desktop) ScrollTrigger.create({trigger:hero,start:'top top',end:'+=50%',pin:true,anticipatePin:1});
    document.querySelectorAll('[data-speed]').forEach(el => {
      const distance = Number(el.dataset.speed) * 72 * amount;
      gsap.fromTo(el,{y:distance},{y:-distance,ease:'none',scrollTrigger:scrub(el,'top bottom','bottom top')});
    });
    document.querySelectorAll('[data-print]').forEach(el => {
      gsap.fromTo(el,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',ease:'none',scrollTrigger:scrub(el,'top 95%','center 75%')});
    });
    gsap.to('.scroll-badge svg',{rotation:360,duration:36,ease:'none',repeat:-1});
    const marquee = gsap.to('.marquee-track',{xPercent:-50,duration:45,repeat:-1,ease:'none'});
    const velocity = ScrollTrigger.create({onUpdate:self => {
      gsap.to(marquee,{timeScale:1+Math.min(4,Math.abs(self.getVelocity())/900),duration:.2,overwrite:true});
    }});
    let slowTimer;
    const slow = () => { clearTimeout(slowTimer); slowTimer = setTimeout(() => gsap.to(marquee,{timeScale:1,duration:.8,overwrite:true}),120); };
    addEventListener('scroll',slow,{passive:true});
    const intro = document.querySelector('.intro');
    const wordsStage = document.querySelector('.drifting-words');
    const words = [...wordsStage.querySelectorAll('[data-drift]')];
    intro.classList.add('intro-animated');
    const wordScale = () => desktop ? Math.min(1,(wordsStage.clientWidth-72)/words.reduce((sum,word)=>sum+word.offsetWidth,0)) : 1;
    const wordX = i => desktop ? words.slice(0,i).reduce((sum,word)=>sum+word.offsetWidth*wordScale()+24,0) : 0;
    const thoughts = gsap.timeline({scrollTrigger:{trigger:intro,start:desktop?'top 96px':'top 45%',end:desktop?()=>'+='+innerHeight:'bottom 65%',pin:desktop,scrub:1,anticipatePin:1,invalidateOnRefresh:true,
      onUpdate:self=>wordsStage.classList.toggle('registered',self.progress>.8)}});
    words.forEach((word,i)=>{
      thoughts.fromTo(word,{x:()=>desktop?wordsStage.clientWidth*[.02,.55,.04,.43][i]:(i%2?16:0),y:desktop?[-72,-50,62,78][i]:i*56+[12,-8,10,-10][i],rotation:[-5,4,3,-4][i]*(desktop?1:.5),scale:desktop?[1,.82,.95,1.05][i]:1.02},
        {x:()=>wordX(i),y:desktop?0:i*56,rotation:0,scale:wordScale,duration:1,ease:'power1.inOut'},0);
      thoughts.fromTo(word.querySelector('.ink-pink'),{x:desktop?-18:-10,y:desktop?8:4},{x:0,y:0,duration:1,ease:'power1.inOut'},0);
      thoughts.fromTo(word.querySelector('.ink-blue'),{x:desktop?12:8,y:desktop?-6:-3},{x:0,y:0,duration:1,ease:'power1.inOut'},0);
    });
    const track = document.querySelector('.poster-track');
    if (desktop) {
      gsap.to(track,{x:() => -Math.max(0,track.scrollWidth - document.querySelector('.poster-viewport').clientWidth),ease:'none',
        scrollTrigger:{trigger:'.poster-viewport',start:'top 14%',end:() => '+=' + Math.max(1,track.scrollWidth-innerWidth+160),pin:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true}});
    } else {
      document.querySelectorAll('.theme-poster').forEach((el,i) => gsap.fromTo(el,{x:(i%2?16:-16),y:16},{x:0,y:0,scrollTrigger:scrub(el,'top 95%','top 55%')}));
    }
    const cards = gsap.timeline({scrollTrigger:{trigger:'.methods-stage',start:desktop?'top 16%':'top 80%',end:desktop?'+=450':'bottom 50%',pin:desktop,scrub:1,anticipatePin:1}});
    cards.fromTo('.card-inner',{rotationY:180},{rotationY:0,stagger:.35,duration:1,ease:'power1.inOut'});
    gsap.fromTo('.zodiac-wheel',{rotation:-24},{rotation:45,ease:'none',scrollTrigger:scrub('.methods','top bottom','bottom top')});
    gsap.fromTo('.price-dial',{rotation:-30},{rotation:0,ease:'none',scrollTrigger:scrub('.pricing','top 85%','center 45%')});
    const wipe = gsap.timeline({scrollTrigger:scrub('.room-compare','top 65%','bottom 45%')});
    wipe.fromTo('.room-reveal',{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0%)',ease:'none'},0);
    wipe.fromTo('.wipe-line',{x:() => document.querySelector('.room-compare').clientWidth*.5},{x:() => -document.querySelector('.room-compare').clientWidth*.5,ease:'none'},0);
    const thread = document.querySelector('.flow-thread');
    const length = thread.getTotalLength();
    const line = gsap.timeline({scrollTrigger:scrub('.flow-map','top 80%','bottom 45%')});
    line.fromTo(thread,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,duration:1,ease:'none'},0);
    const yellow = document.querySelector('.flow-stars').cloneNode(true);
    yellow.classList.add('yellow-stars'); yellow.setAttribute('fill','#FFD23F');
    document.querySelector('.flow-map svg').append(yellow);
    line.fromTo(yellow.children,{opacity:0},{opacity:1,stagger:.35,duration:.1},0);
    document.querySelectorAll('[data-stamp]').forEach((el,i) => {
      gsap.fromTo(el,{scale:1.2,rotation:i%2?12:-12,opacity:.4},{scale:1,rotation:i%2?4:-4,opacity:1,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 80%',toggleActions:'play none none reverse'}});
    });
    return () => { removeEventListener('scroll',slow); clearTimeout(slowTimer); velocity.kill(); yellow.remove(); restoreFlow(); intro.classList.remove('intro-animated'); wordsStage.classList.remove('registered'); };
  });
  let refreshFrame;
  const refresh = () => { cancelAnimationFrame(refreshFrame); refreshFrame=requestAnimationFrame(() => {ScrollTrigger.refresh();reading();}); };
  document.fonts.ready.then(refresh);
  document.querySelectorAll('img').forEach(img => {if(!img.complete) img.addEventListener('load',refresh,{once:true});});
  document.querySelectorAll('details').forEach(el => el.addEventListener('toggle',refresh));
  addEventListener('pageshow',refresh);
})();
