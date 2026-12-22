(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const header = $('.site-header');
  const menu = $('#site-menu');
  const menuButton = $('[data-menu-open]');
  menuButton?.addEventListener('click', () => menu.showModal());
  $('[data-menu-close]')?.addEventListener('click', () => menu.close());
  menu?.addEventListener('close', () => menuButton.focus());
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.close()));
  $('[data-finish-close]')?.addEventListener('click', () => $('#inquiry').close());
  // Native dialog supplies the focus trap, Escape handling and modal semantics.
  const entryStatus = $('[data-entry-status]');
  function updateDate() {
    if (!entryStatus) return;
    const now = Date.now();
    const start = Date.parse('2026-11-01T10:00:00+09:00');
    const end = Date.parse('2026-12-20T23:59:59.999+09:00');
    const jstDay = time => Math.floor((time + 9 * 3600000) / 86400000);
    if (now < start) entryStatus.textContent = `募集開始まで あと${jstDay(start) - jstDay(now)}日`;
    else if (now <= end) entryStatus.textContent = `締切まで あと${jstDay(end) - jstDay(now)}日`;
    else entryStatus.textContent = '今回の募集は終了しました';
  }
  updateDate();
  if (entryStatus) setInterval(updateDate, 60000);
  const tc = $('[data-timecode]');
  const navLinks = $$('.site-nav a[href^="#"]');
  const sections = $$('main section[id^="section-"]');
  const mobileEntry = $('.mobile-entry');
  const hero = $('.hero');
  const heroImage = $('.hero-picture img');
  const heroMark = $('.hero-mark');
  // Original-image coordinates, inset into the visible tape to preserve its edges/shadows.
  const heroTape = {
    stage: {width:1672,height:941,path:'M1155 689 1255 729 1252 731 1208 715 1187 735 1181 733 1203 713 1152 691Z'},
    portrait: {width:1086,height:1448,path:'M483 1194 600 1145 604 1151 550 1173 576 1220 570 1222 542 1178 487 1199Z'}
  };
  function alignHeroMark() {
    if (!heroImage || !heroMark || !heroImage.naturalWidth) return;
    const tape = heroImage.currentSrc.includes('hero-portrait') ? heroTape.portrait : heroTape.stage;
    const width = heroImage.clientWidth, height = heroImage.clientHeight;
    const scale = Math.max(width / tape.width, height / tape.height);
    // Computed object-position resolves the site's center / percentage positions to percentages.
    const position = getComputedStyle(heroImage).objectPosition.split(' ').map(value=>parseFloat(value)/100);
    heroMark.setAttribute('viewBox', `0 0 ${tape.width} ${tape.height}`);
    heroMark.querySelector('path').setAttribute('d', tape.path);
    Object.assign(heroMark.style, {
      width:`${tape.width*scale}px`,height:`${tape.height*scale}px`,
      left:`${(width-tape.width*scale)*position[0]}px`,top:`${(height-tape.height*scale)*position[1]}px`
    });
  }
  if (heroImage) {
    heroImage.addEventListener('load', alignHeroMark);
    new ResizeObserver(alignHeroMark).observe(heroImage);
    alignHeroMark();
  }
  const final = $('.final');
  const visible = new Set();
  const compact = matchMedia('(max-width: 1023px)');
  function updateEntry() {
    if (mobileEntry) mobileEntry.hidden = !compact.matches || visible.size > 0;
  }
  if (mobileEntry) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target);
      updateEntry();
    });
    observer.observe(hero); observer.observe(final);
    compact.addEventListener('change', updateEntry);
  }
  let scheduled = false;
  function updateScroll() {
    scheduled = false;
    header?.classList.toggle('scrolled', scrollY > 30);
    if (tc) {
      const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const frame = Math.round(Math.max(0, Math.min(1, progress)) * 24 * 120);
      tc.textContent = [Math.floor(frame / 86400), Math.floor(frame / 1440) % 60, Math.floor(frame / 24) % 60, frame % 24].map(n => String(n).padStart(2, '0')).join(':');
    }
    let current = '';
    for (const section of sections) if (section.getBoundingClientRect().top <= innerHeight * .42) current = section.id;
    if (['section-4','section-5'].includes(current)) current = 'section-3';
    navLinks.forEach(link => link.hash === `#${current}` ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
  }
  addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); } }, {passive:true});
  updateScroll();
  if (!window.gsap || !window.ScrollTrigger) return;
  const {gsap, ScrollTrigger} = window;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add({desktop:'(min-width: 1024px) and (min-height: 700px)', compact:'(max-width: 1023px), (max-height: 699px)', reduce:'(prefers-reduced-motion: reduce)'}, context => {
    const {desktop, reduce} = context.conditions;
    if (reduce) return;
    document.documentElement.classList.add('motion-ready');
    const st = (trigger, extra={}) => ({trigger,start:'top 85%',end:'bottom 20%',invalidateOnRefresh:true,...extra});
    const scrub = (trigger, extra={}) => st(trigger,{scrub:.6,...extra});
    if (hero) {
      gsap.from('.viewfinder i',{x:(i)=>i%2 ? 35 : -35,y:i=>i<2 ? -25 : 25,opacity:0,duration:1.1,ease:'power3.out'});
      gsap.from('.hero h1 span',{clipPath:'inset(100% 0 0 0)',y:35,stagger:.15,duration:1,ease:'power3.out',delay:.15});
      // Wipe within the photographed tape, then return to its original texture.
      gsap.timeline({delay:.7})
        .fromTo('.hero-mark',{opacity:.55,clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.7,ease:'power3.out'})
        .to('.hero-mark',{opacity:0,duration:.25});
      gsap.to('.hero-picture',{scale:1.12,yPercent:10,ease:'none',scrollTrigger:scrub(hero,{start:'top top',end:'bottom top'})});
      gsap.to('.viewfinder i',{x:i=>i%2 ? -innerWidth*.08 : innerWidth*.2,y:i=>i<2 ? 60 : -80,ease:'none',scrollTrigger:scrub(hero,{start:'top top',end:'bottom top'})});
      gsap.fromTo('.hero-word',{fontVariationSettings:'"wdth" 85'},{yPercent:-90,fontVariationSettings:'"wdth" 110',ease:'none',scrollTrigger:scrub(hero,{start:'top top',end:'bottom top'})});
      gsap.to('.hero-content',{y:-90,opacity:0,ease:'none',scrollTrigger:scrub(hero,{start:'top -12%',end:'bottom 15%'})});
      gsap.to('.scroll-cue i',{scaleY:.1,transformOrigin:'bottom',ease:'none',scrollTrigger:scrub(hero,{start:'top top',end:'bottom 30%'})});
    }
    if ($('.tape-cross')) {
      gsap.fromTo('.ribbon-tape span',{x:-160},{x:80,ease:'none',scrollTrigger:scrub('.tape-cross')});
      gsap.fromTo('.ribbon-white span',{x:-40},{x:-360,ease:'none',scrollTrigger:scrub('.tape-cross')});
      gsap.to('.spotlight-copy',{backgroundPosition:'0% 0%',ease:'none',scrollTrigger:scrub('.intro',{start:'top 65%',end:'bottom 60%'})});
    }
    const film = $('.film-section');
    const selection = $('.selection');
    if (desktop && film) {
      film.classList.add('is-pinned');
      const distance=()=>Math.max(0,$('.film-track').scrollWidth-innerWidth);
      gsap.to('.film-track',{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:film,start:'top top',end:()=>`+=${distance()}`,pin:true,scrub:.8,invalidateOnRefresh:true}});
      gsap.fromTo('.frame-photo img',{xPercent:-7,yPercent:0},{xPercent:0,yPercent:-6,ease:'none',scrollTrigger:scrub(film,{start:'top top',end:()=>`+=${distance()}`})});
      // A keyboard user can reveal the final frame without having to scroll the pinned track.
      const onFocus = event => {
        if (!event.target.closest('.next-frame')) return;
        const trigger=ScrollTrigger.getAll().find(item=>item.trigger===film&&item.pin);
        if(trigger) scrollTo({top:trigger.end,behavior:'instant'});
      };
      film.addEventListener('focusin',onFocus);
      context.add(() => () => film.removeEventListener('focusin',onFocus));
    } else if (film) {
      $$('.frame-photo img').forEach(image => gsap.fromTo(image,{yPercent:0},{yPercent:-5,ease:'none',scrollTrigger:scrub(film)}));
    }
    $$('.department').forEach((panel,i) => {
      gsap.from(panel.querySelector('.department-image'),{clipPath:i?'inset(0 100% 0 0)':'inset(0 0 0 100%)',duration:1.2,ease:'power3.out',scrollTrigger:st(panel,{once:true})});
      gsap.fromTo(panel.querySelector('img'),{yPercent:i?-10:0},{yPercent:i?0:-10,ease:'none',scrollTrigger:scrub(panel)});
      gsap.fromTo(panel.querySelector('.department-word'),{fontVariationSettings:'"wdth" 85'},{fontVariationSettings:'"wdth" 110',ease:'none',scrollTrigger:scrub(panel)});
    });
    if ($('.call-sheet')) gsap.from('.call-sheet',{rotation:-.8,transformOrigin:'50% 50%',ease:'none',scrollTrigger:scrub('.call-sheet',{start:'top 95%',end:'top 65%'})});
    $$('.call-row').forEach(row => {
      gsap.from(row,{y:25,opacity:.4,duration:.8,scrollTrigger:st(row,{once:true})});
      gsap.from(row.querySelector('.taped i'),{scaleX:0,rotation:-5,duration:.8,ease:'power3.out',scrollTrigger:st(row,{start:'top 75%',once:true})});
      gsap.fromTo(row.querySelector('.taped'),{fontVariationSettings:'"wdth" 70'},{fontVariationSettings:'"wdth" 100',duration:.8,ease:'power3.out',scrollTrigger:st(row,{start:'top 75%',once:true})});
    });
    if (desktop && selection) {
      selection.classList.add('is-pinned');
      const takes=$$('.take');
      const slate=$('.large-slate .slate-number');
      let active=-1;
      const clapper=gsap.fromTo('.large-slate .clapper',{rotation:-18},{rotation:0,duration:.28,ease:'power3.in',paused:true});
      const switchTake=index=>{
        if(index===active)return;
        active=index;
        takes.forEach((take,i)=>{
          gsap.set(take,{autoAlpha:i===index?1:0,y:i===index?0:18});
          take.inert=i!==index;
          take.setAttribute('aria-hidden',String(i!==index));
        });
        slate.textContent=String(index+1).padStart(2,'0');
        clapper.restart();
      };
      gsap.fromTo('.take-meter i',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:selection,start:'top top',end:()=>`+=${innerHeight*1.6}`,pin:true,scrub:.5,invalidateOnRefresh:true,onUpdate:self=>switchTake(Math.min(2,Math.floor(self.progress*3)))}});
      switchTake(0);
    } else {
      $$('.small-slate .clapper').forEach(clapper=>gsap.from(clapper,{rotation:-18,duration:.35,ease:'power3.in',scrollTrigger:st(clapper,{once:true})}));
    }
    if ($('.fee-hero')) gsap.fromTo('.digit-reel',{y:0,yPercent:0},{yPercent:-75,duration:1.25,ease:'power3.inOut',scrollTrigger:st('.fee-hero',{once:true})});
    if ($('.fee-receipt')) gsap.from('.receipt-row',{opacity:0,y:10,stagger:.16,duration:.4,ease:'power2.out',scrollTrigger:st('.fee-receipt',{start:'top 80%',once:true})});
    if ($('.interlude')) {
      gsap.fromTo('.interlude-photo',{yPercent:-6,scale:1},{yPercent:6,scale:1.13,ease:'none',scrollTrigger:scrub('.interlude')});
      gsap.fromTo('.interlude-shade',{opacity:.5},{opacity:1,ease:'none',scrollTrigger:scrub('.interlude')});
      gsap.from('.interlude-copy',{y:55,ease:'none',scrollTrigger:scrub('.interlude')});
    }
    $$('.support-row').forEach((row,i)=>{
      gsap.fromTo(row.querySelector('img'),{yPercent:-10},{yPercent:0,ease:'none',scrollTrigger:scrub(row)});
      gsap.from(row.querySelector('.support-copy'),{y:i?-35:35,ease:'none',scrollTrigger:scrub(row)});
    });
    if (final) {
      gsap.fromTo('.final-photo',{clipPath:'circle(12% at 50% 72%)'},{clipPath:'circle(130% at 50% 72%)',ease:'none',scrollTrigger:scrub(final,{start:'top 95%',end:'top 40%',scrub:.25})});
      gsap.from('.final-statement',{y:40,opacity:0,duration:1,scrollTrigger:st(final,{start:'top 50%',once:true})});
      gsap.from('.entry-checks li',{'--check-opacity':0,stagger:.14,duration:.4,scrollTrigger:st('.entry-checks',{once:true})});
    }
    gsap.from('.footer-word',{yPercent:38,ease:'none',scrollTrigger:scrub('.site-footer',{start:'top bottom',end:'bottom bottom'})});
    return () => {
      document.documentElement.classList.remove('motion-ready');
      film?.classList.remove('is-pinned'); selection?.classList.remove('is-pinned');
      $$('.take').forEach(take=>{take.inert=false;take.removeAttribute('aria-hidden');});
    };
  });
  let refreshTimer;
  const refresh=()=>{clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>{ScrollTrigger.refresh();updateScroll();},150);};
  document.fonts?.ready.then(refresh);
  $$('img').forEach(image=>{if(!image.complete){image.addEventListener('load',refresh,{once:true});image.addEventListener('error',refresh,{once:true});}});
  $$('details').forEach(details=>details.addEventListener('toggle',()=>setTimeout(refresh,400)));
  let width=innerWidth;
  addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;refresh();}});
  addEventListener('load',refresh,{once:true});
})();
