import { createRows } from './row.js';

export function initMotion({ getProgram, onProgram }) {
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.reading-progress');
  const sticky = document.querySelector('.sticky-cta');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const { rows, position, setResistance, getResistance } = createRows();
  let lenis;
  let lastY = window.scrollY;
  let anchorLock = false;
  let navigating = false;
  let refreshTimer;
  const headerHeight = () => header.getBoundingClientRect().height;
  const exclusions = ['top', 'booking', 'footer'].map(id => document.getElementById(id)).filter(Boolean);
  function updateChrome() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 25);
    if (!anchorLock && !document.body.classList.contains('modal-open') && Math.abs(y - lastY) > 4) {
      header.classList.toggle('is-hidden', y > lastY && y > 120);
    }
    if (anchorLock || y < 80) header.classList.remove('is-hidden');
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (sticky) {
      const excluded = exclusions.some(element => { const rect = element.getBoundingClientRect(); return rect.top < innerHeight && rect.bottom > 0; });
      const visible = !excluded && !document.body.classList.contains('modal-open');
      sticky.classList.toggle('is-visible', visible);
      sticky.tabIndex = visible ? 0 : -1;
      sticky.setAttribute('aria-hidden', String(!visible));
    }
    lastY = y;
  }
  addEventListener('scroll', updateChrome, { passive: true });
  ['wheel', 'touchstart', 'keydown'].forEach(type => addEventListener(type, () => { if (!navigating) anchorLock = false; }, { passive: true }));
  function anchor(target, immediate = false) {
    anchorLock = true;
    navigating = true;
    header.classList.remove('is-hidden');
    const finish = () => { navigating = false; updateChrome(); };
    // Lenis 1.3.26 subtracts CSS scroll-margin and scroll-padding for element
    // targets. Numeric coordinates keep the header offset applied exactly once.
    const destination = target.getBoundingClientRect().top + window.scrollY - headerHeight();
    if (lenis) lenis.scrollTo(destination, { duration: .95, immediate: immediate || reduced.matches, onComplete: finish });
    else {
      const y = target.getBoundingClientRect().top + scrollY - headerHeight();
      window.scrollTo({ top: y, behavior: immediate || reduced.matches ? 'instant' : 'smooth' });
      setTimeout(finish, immediate || reduced.matches ? 0 : 1000);
    }
  }
  function refresh() {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      // With no active triggers, a refresh can restore a stale cached scroll
      // position after lazy image loading. Reduced motion needs no geometry pass.
      if (!reduced.matches && window.ScrollTrigger?.getAll().length) ScrollTrigger.refresh();
    }, 120);
  }
  updateChrome();
  if (!window.gsap || !window.ScrollTrigger) return { anchor, refresh, setResistance };
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add({ desktop: '(min-width: 900px)', mobile: '(max-width: 899px)', reduce: '(prefers-reduced-motion: reduce)', tall: '(min-height: 700px)' }, context => {
    const { desktop, reduce, tall } = context.conditions;
    let frame;
    let tick;
    if (!reduce && window.Lenis) {
      lenis = new Lenis({ duration: .85, smoothWheel: true, syncTouch: false, anchors: false });
      lenis.on('scroll', ScrollTrigger.update);
      tick = time => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    if (reduce) {
      const count = document.querySelector('.instructor-count');
      if (count) count.textContent = '48';
      rows.forEach(row => {
        position(row, .5);
        if (row.kind === 'booking') row.lanes.forEach(({ lane }) => lane.classList.add('lit'));
      });
      document.querySelectorAll('.flow-steps li').forEach(step => step.classList.add('is-reached'));
      gsap.set('.stretch-word', { fontVariationSettings: '"wdth" 100, "wght" 500' });
      return;
    }
    // Only the currently visible program diagram runs on an animation clock.
    let lastFrame = 0;
    let programSeconds = 0;
    let machineSeconds = 0;
    function animate(now) {
      const programRow = rows.find(row => row.kind === 'program');
      if (programRow?.visible && !document.hidden && !document.body.classList.contains('modal-open')) {
        if (lastFrame) programSeconds += Math.min((now - lastFrame) / 1000, .06);
        const program = getProgram();
        const phase = programSeconds * Math.PI * 2 / program.period;
        position(programRow, .5 + Math.sin(phase) * program.amplitude / 2, .012 * Math.cos(phase));
      }
      const machineRow = rows.find(row => row.kind === 'machine');
      if (machineRow?.visible && !document.hidden && !document.body.classList.contains('modal-open')) {
        if (lastFrame) machineSeconds += Math.min((now - lastFrame) / 1000, .06);
        position(machineRow, .5 + Math.sin(machineSeconds * Math.PI * 2 / 3.6) * getResistance() / 2);
      }
      lastFrame = now;
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    for (const row of rows.filter(row => !['program', 'hero', 'machine', 'feature'].includes(row.kind))) {
      ScrollTrigger.create({ trigger: row.svg, start: 'top bottom', end: 'bottom top', onUpdate: self => {
        if (!self.isActive) return;
        const amplitude = row.kind === 'machine' ? getResistance() * .42 : .42;
        position(row, .5 + Math.sin(self.progress * Math.PI * 4) * amplitude, .008);
        if (row.kind === 'booking') row.lanes.forEach(({ lane }, i) => lane.classList.toggle('lit', i < Math.ceil(Math.min(1, self.progress * 1.8) * row.lanes.length)));
      } });
    }
    const heroLines = document.querySelectorAll('.line-mask>span');
    if (heroLines.length) gsap.from(heroLines, { yPercent: 110, duration: .9, stagger: .13, delay: .15, ease: 'power3.out' });
    gsap.utils.toArray('.stretch-word').forEach(element => {
      gsap.fromTo(element, { fontVariationSettings: '"wdth" 62, "wght" 500' }, { fontVariationSettings: '"wdth" 125, "wght" 500', ease: 'none', scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom 20%', scrub: .6 } });
    });
    gsap.utils.toArray('.parallax').forEach(image => gsap.fromTo(image, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: .6 } }));
    gsap.utils.toArray('.section h2,.section-top h2').forEach(heading => gsap.from(heading, { y: 24, duration: .65, scrollTrigger: { trigger: heading, start: 'top 93%', once: true } }));
    const day = document.querySelector('.day-night img');
    if (day) gsap.fromTo(day, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: '.day-pictures', start: 'top 85%', end: 'bottom 45%', scrub: .5 } });
    const axis = document.querySelector('.rules-timeline');
    if (axis) {
      gsap.fromTo(axis, { '--axis-progress': 0 }, { '--axis-progress': 1, duration: .9, scrollTrigger: { trigger: axis, start: 'top 85%', once: true } });
      gsap.from(axis.children, { y: 12, stagger: .12, duration: .45, scrollTrigger: { trigger: axis, start: 'top 85%', once: true } });
    }
    const band = document.querySelector('.duration-band');
    if (band) {
      const flow = gsap.timeline({ scrollTrigger: { trigger: '.flow-layout', start: 'top 75%', end: 'bottom 65%', scrub: .4 } });
      flow.from(band.children, { scaleX: 0, transformOrigin: 'left', stagger: .18, duration: .3 }, 0);
      const steps = [...document.querySelectorAll('.flow-steps li')];
      ScrollTrigger.create({ trigger: '.flow-layout', start: 'top 75%', end: 'bottom 65%', onUpdate: self => {
        steps.forEach((step, index) => step.classList.toggle('is-reached', self.progress >= index / steps.length));
      } });
    }
    const count = document.querySelector('.instructor-count');
    if (count) { const state = { value: 0 }; gsap.to(state, { value: 48, duration: 1.2, onUpdate: () => { count.textContent = Math.round(state.value); }, scrollTrigger: { trigger: count, start: 'top 90%', once: true } }); }
    const hero = document.querySelector('.hero');
    if (hero) {
      const heroRow = rows.find(row => row.kind === 'hero');
      const heroTrigger = desktop && tall
        ? { trigger: hero, start: 'top top', end: '+=550', pin: '.hero-frame', scrub: .65, invalidateOnRefresh: true }
        : { trigger: hero, start: 'top top', end: 'bottom 5%', scrub: .5, invalidateOnRefresh: true };
      const transition = gsap.timeline({ scrollTrigger: heroTrigger });
      transition.to('.hero-copy,.hero-scroll', { clipPath: 'inset(0 0 100% 0)', y: -25, duration: .22 }, 0)
        .to('.hero-morph', { opacity: 1, duration: .3 }, .15)
        .to('.hero-morph .row-stage', { opacity: 1, duration: .25 }, .45)
        .to('.top-row-photo', { opacity: 0, duration: .35 }, .62)
        .to('.hero-bottom', { opacity: .35, duration: .25 }, .6);
      const state = { x: .35 };
      transition.to(state, { x: .75, duration: .5, onUpdate: () => position(heroRow, state.x) }, .5);
      const rails = heroRow.svg.querySelectorAll('.rail');
      rails.forEach(path => { const length = path.getTotalLength(); gsap.set(path, { strokeDasharray: length, strokeDashoffset: length }); });
      transition.to(rails, { strokeDashoffset: 0, duration: .4, stagger: .009 }, .4);
    }
    const feature = document.querySelector('.feature-pin');
    const featureRow = rows.find(row => row.kind === 'feature');
    if (feature && featureRow) {
      const pinned = desktop && tall && innerHeight >= 820;
      position(featureRow, .06);
      ScrollTrigger.create({
        trigger: feature,
        start: pinned ? () => `top ${headerHeight()}` : 'top bottom',
        end: pinned ? () => `+=${innerHeight * 1.5}` : 'bottom top',
        pin: pinned ? feature : false,
        invalidateOnRefresh: true,
        onUpdate: self => {
          const phase = self.progress * Math.PI * 4;
          position(featureRow, .5 - Math.cos(phase) * .44, .03 * Math.sin(phase));
        },
      });
    }
    const program = document.querySelector('.program-pin');
    if (program && desktop && tall && innerHeight >= 820) ScrollTrigger.create({ trigger: program, start: () => `top ${headerHeight()}`, end: '+=300', pin: program, invalidateOnRefresh: true, onUpdate: self => { if (self.isActive) onProgram(Math.min(5, Math.floor(self.progress * 6))); } });
    const timetable = document.querySelector('.timetable-pin');
    if (timetable && desktop && tall) {
      const track = document.querySelector('.timetable-track');
      const viewport = document.querySelector('.timetable-window');
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth + parseFloat(getComputedStyle(viewport).paddingLeft) * 2);
      gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: '#timetable', start: () => `top ${headerHeight()}`, end: () => `+=${Math.min(distance(), 400)}`, pin: timetable, scrub: .65, invalidateOnRefresh: true } });
    }
    return () => {
      cancelAnimationFrame(frame);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = undefined;
    };
  });
  const loaded = [...document.images].filter(image => !image.complete).map(image => new Promise(resolve => { image.addEventListener('load', resolve, { once: true }); image.addEventListener('error', resolve, { once: true }); }));
  document.fonts.ready.then(() => {
    if (!reduced.matches) ScrollTrigger.refresh();
    if (location.hash) { const target = document.getElementById(location.hash.slice(1)); if (target) anchor(target, true); }
  });
  // Lazy images may finish after their section enters the viewport.
  Promise.all(loaded).then(refresh);
  document.querySelectorAll('img').forEach(image => image.addEventListener('load', refresh, { once: true }));
  return { get lenis() { return lenis; }, anchor, refresh, setResistance };
}
