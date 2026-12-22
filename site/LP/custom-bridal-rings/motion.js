function updateChapterRail() {
  const body = document.querySelector('.story-body');
  if (!body || innerWidth < 900) return;
  const rail = document.querySelector('.chapter-rail');
  const svg = rail.querySelector('svg');
  const bodyTop = body.getBoundingClientRect().top + scrollY;
  const naturalTop = element => {
    const box = element.getBoundingClientRect();
    const spacer = element.closest('.pin-spacer');
    if (!spacer) return box.top + scrollY - bodyTop;
    return spacer.getBoundingClientRect().top + scrollY - bodyTop + box.top - spacer.firstElementChild.getBoundingClientRect().top;
  };
  const chapters = [...document.querySelectorAll('section[id^="section-"]')];
  const positions = chapters.map(section=>naturalTop(section.querySelector(section.id==='section-11'?'.eyebrow':'h2'))+20);
  const crest = document.querySelector('.final-crest').getBoundingClientRect();
  const crestTop = crest.top + scrollY - bodyTop;
  svg.setAttribute('viewBox',`0 0 ${body.clientWidth} ${body.getBoundingClientRect().height}`);
  rail.querySelectorAll('a').forEach((link,index)=>{
    link.style.top=`${positions[index]-22}px`;
    link.classList.toggle('on-dark',chapters[index].classList.contains('dark'));
  });
  svg.querySelectorAll('path').forEach((path,index)=>{
    const x=index?52:44, other=index?44:52;
    let d=`M${x} 0`;
    positions.forEach(y=>{d+=` L${x} ${y-18} C${x} ${y-7} ${other} ${y-7} ${other} ${y} C${other} ${y+7} ${x} ${y+7} ${x} ${y+18}`;});
    const endX=crest.left+(index?185/120:-65/120)*crest.width;
    const endY=crestTop+(index?.875:.125)*crest.height;
    // Meet each incoming stroke in its direction of travel, without a cusp.
    d+=index
      ? ` C${x} ${endY+70} ${endX+80} ${endY+70} ${endX+80} ${endY+35} C${endX+80} ${endY+8} ${endX+45} ${endY} ${endX} ${endY}`
      : ` C${x} ${endY} ${endX-100} ${endY} ${endX} ${endY}`;
    path.setAttribute('d',d);
  });
}
addEventListener('resize',updateChapterRail);
addEventListener('load',updateChapterRail);
document.fonts.ready.then(updateChapterRail);

/* Locally bundled GSAP and Lenis; native scrolling remains the baseline. */
if (window.gsap && window.ScrollTrigger) {
  document.documentElement.classList.add('js');
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.addEventListener('refresh',updateChapterRail);
  const mm = gsap.matchMedia();
  mm.add({desktop:'(min-width:900px)',mobile:'(max-width:899px)',reduce:'(prefers-reduced-motion:reduce)'}, context => {
    const {desktop,reduce} = context.conditions;
    if (reduce) { updateChapterRail(); return; }
    let lenis, ticker;
    if (desktop && matchMedia('(pointer:fine)').matches && window.Lenis) {
      lenis = new Lenis({duration:1.05,smoothWheel:true,syncTouch:false,prevent:el => Boolean(el.closest('dialog'))});
      window.siteLenis = lenis;
      lenis.on('scroll',ScrollTrigger.update);
      ticker = time => lenis.raf(time * 1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    }
    const title = document.querySelector('#hero-title');
    const original = title.innerHTML;
    title.setAttribute('aria-label',title.textContent);
    title.querySelectorAll(':scope > span').forEach(line => {
      const text = line.textContent;
      line.setAttribute('aria-hidden','true');
      line.replaceChildren(...Array.from(text,char => {const span=document.createElement('span');span.className='char';span.textContent=char;return span;}));
    });
    gsap.from(title.querySelectorAll('.char'),{y:24,opacity:0,stagger:.045,duration:1.1,ease:'power3.out',delay:.1});
    function draw(paths, options) {
      paths.forEach(path => {
        const length = path.getTotalLength();
        gsap.fromTo(path,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,...options});
      });
    }
    // Mask copies follow the exact same path and timing as their overpassing ring.
    draw([...document.querySelectorAll('.hero-crest .crest-outline,.hero-crest .crest-loop,.hero-crest .crest-cut')],{duration:2.2,ease:'power2.inOut',delay:.2});
    const finalLines = [...document.querySelectorAll('.final-crest .crest-outline,.final-crest .crest-loop,.final-crest .crest-arrival,.final-crest .crest-cut')];
    finalLines.forEach(path=>{const length=path.getTotalLength();gsap.set(path,{strokeDasharray:length,strokeDashoffset:length});});
    gsap.timeline({scrollTrigger:{trigger:'.final-crest',start:'top 90%',end:'bottom 50%',scrub:.4}})
      .to('.final-crest .crest-arrival',{strokeDashoffset:0,duration:.3,ease:'none'})
      .to('.final-crest .crest-outline,.final-crest .crest-loop,.final-crest .crest-cut',{strokeDashoffset:0,duration:.6,ease:'none'},.2)
      .to('.final-crest .thread-gold',{stroke:'#ead19b',opacity:1,duration:.2},.8);
    document.querySelectorAll('.manifesto>span').forEach(line => gsap.from(line,{opacity:.2,filter:'blur(3px)',y:20,scrollTrigger:{trigger:line,start:'top 90%',end:'top 55%',scrub:1}}));
    document.querySelectorAll('.parallax-photo').forEach(photo => gsap.fromTo(photo,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:photo.parentElement,start:'top bottom',end:'bottom top',scrub:1}}));
    document.querySelectorAll('.wish').forEach((el,index) => gsap.fromTo(el,{y:25 + index * 12},{y:-25 - index * 12,ease:'none',scrollTrigger:{trigger:'.consult',start:'top bottom',end:'bottom top',scrub:1}}));
    document.querySelectorAll('.order-card').forEach((card,index) => gsap.from(card,{x:desktop ? (index ? 65 : -65) : 0,y:25,opacity:.6,scrollTrigger:{trigger:card,start:'top 92%',end:'top 35%',scrub:1}}));
    document.querySelectorAll('.duration-bar').forEach(bar => gsap.from(bar,{scaleX:.02,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:bar,start:'top 90%',once:true}}));
    document.querySelectorAll('[data-count]').forEach(el => {
      const final = Number(el.dataset.count), state = {value:final*.85};
      gsap.to(state,{value:final,duration:.85,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},onUpdate:()=>{el.textContent=(Math.round(state.value/1000)*1000).toLocaleString('ja-JP');},onComplete:()=>{el.textContent=final.toLocaleString('ja-JP');}});
    });
    if (desktop) {
      gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'+=35%',pin:true,scrub:.25}})
        .to('.hero-meta,.hero-sign,#hero-title,.hero-bottom,.scroll-cue',{opacity:0,duration:.25,ease:'none'},0)
        .to('.hero-photo',{scale:1.05,clipPath:'inset(3% 3% 3% 3%)',duration:.7,ease:'none'},.3);
      ScrollTrigger.create({trigger:'.materials-stage',start:'top 72px',end:'+=50%',pin:true,onUpdate:self=>window.selectMaterial(Math.min(2,Math.floor(self.progress * 3)))});
      const stage = document.querySelector('.gallery-stage'), track = document.querySelector('.gallery-track');
      stage.classList.add('gallery-pinned');
      const distance = () => track.scrollWidth - innerWidth;
      const travel = () => Math.min(distance()*.55,innerHeight*1.5);
      const horizontal = gsap.to(track,{xPercent:()=>-distance()/track.offsetWidth*100,ease:'none',scrollTrigger:{trigger:stage,start:'top 88px',end:()=>`+=${travel()}`,pin:true,scrub:.5,invalidateOnRefresh:true,onUpdate:self=>window.updateGallery(self.progress)}});
      gsap.to('.sample-photo img',{xPercent:-9,ease:'none',scrollTrigger:{trigger:stage,start:'top 88px',end:()=>`+=${travel()}`,scrub:.5}});
      // Keyboard users can traverse the pinned gallery with arrow keys.
      const gallery = document.querySelector('.gallery-viewport');
      const onGalleryKey = event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        const st = horizontal.scrollTrigger;
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        const destination = event.key === 'Home' ? st.start : event.key === 'End' ? st.end : Math.max(st.start, Math.min(st.end,scrollY + direction * travel() / 5));
        if (lenis) lenis.scrollTo(destination); else window.scrollTo({top:destination,behavior:'smooth'});
      };
      gallery.addEventListener('keydown',onGalleryKey);
      context.galleryCleanup = () => {stage.classList.remove('gallery-pinned');gallery.removeEventListener('keydown',onGalleryKey);};
      const process = document.querySelector('.process');
      process.classList.add('process-enhanced');
      const pictures = [...document.querySelectorAll('.process-picture')];
      const items = [...document.querySelectorAll('[data-process]')];
      let active = -1;
      const selectStep = index => {
        if (index === active) return;
        active=index;
        items.forEach((item,i)=>item.classList.toggle('is-active',i===index));
        pictures.forEach((photo,i) => {
          gsap.killTweensOf(photo);
          if (i === index) gsap.fromTo(photo,{visibility:'visible',clipPath:'inset(0 0 100% 0)',zIndex:2},{clipPath:'inset(0 0 0% 0)',duration:.65,ease:'power2.inOut'});
          else gsap.set(photo,{zIndex:0});
        });
      };
      selectStep(0);
      ScrollTrigger.create({trigger:'.process-layout',start:'top 100px',end:'bottom 80%',pin:'.process-pictures',pinSpacing:false});
      items.forEach((item,index)=>ScrollTrigger.create({trigger:item,start:'top 55%',end:'bottom 55%',onEnter:()=>selectStep(index),onEnterBack:()=>selectStep(index)}));
    }
    updateChapterRail();
    if (desktop) {
      document.querySelectorAll('.story-threads path').forEach(path=>gsap.fromTo(path,
        {strokeDasharray:()=>path.getTotalLength(),strokeDashoffset:()=>path.getTotalLength()},
        {strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.story-body',start:'top 75%',endTrigger:'.final-crest',end:'top 60%',scrub:.4,invalidateOnRefresh:true}}));
    } else {
      document.querySelectorAll('.chapter-knot').forEach(knot=>draw([...knot.querySelectorAll('path')],{duration:.6,scrollTrigger:{trigger:knot,start:'top 88%',once:true}}));
    }
    return () => {
      if (ticker) gsap.ticker.remove(ticker);
      lenis?.destroy();window.siteLenis=null;
      title.innerHTML=original;title.removeAttribute('aria-label');
      context.galleryCleanup?.();
      document.querySelector('.process')?.classList.remove('process-enhanced');
      document.querySelectorAll('[data-count]').forEach(el=>el.textContent=Number(el.dataset.count).toLocaleString('ja-JP'));
    };
  });
  document.fonts.ready.then(()=>ScrollTrigger.refresh());
  addEventListener('load',()=>ScrollTrigger.refresh());
  // Refreshing mid native smooth-scroll aborts anchor navigation in Chromium.
  let refreshTimer;
  const refreshWhenSettled = () => {
    clearTimeout(refreshTimer);
    refreshTimer=setTimeout(()=>{refreshTimer=null;ScrollTrigger.refresh();},220);
  };
  document.querySelectorAll('img').forEach(img=>img.addEventListener('load',refreshWhenSettled,{once:true}));
  addEventListener('scroll',()=>{if(refreshTimer)refreshWhenSettled();},{passive:true});
}
