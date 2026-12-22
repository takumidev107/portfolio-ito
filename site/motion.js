const { gsap, ScrollTrigger } = window;
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width: 700px)');
let cleanup = () => {};

if (gsap && ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  reduced.addEventListener('change', sync);
  compact.addEventListener('change', sync);
  sync();
} else {
  root.dataset.motion = 'off';
}

function sync() {
  cleanup();
  const enabled = !reduced.matches;
  root.dataset.motion = enabled ? 'on' : 'off';
  cleanup = enabled ? startMotion() : () => {};
  document.dispatchEvent(new CustomEvent('portfolio:motion', { detail: { enabled } }));
}

function startMotion() {
  const small = compact.matches;
  const intensity = small ? 0.45 : 1;
  let refreshFrame = 0;

  const context = gsap.context(() => {
    function parallax(target, from, to, trigger, start = 'top bottom', end = 'bottom top') {
      gsap.fromTo(target, from, {
        ...to,
        ease: 'none',
        scrollTrigger: { trigger, start, end, scrub: 0.65, invalidateOnRefresh: true },
      });
    }

    parallax('.section-heading h2', { y: 36 * intensity }, { y: -30 * intensity }, '.works');
    parallax('.section-heading>p', { y: 18 * intensity }, { y: -14 * intensity }, '.works');
    document.querySelectorAll('.project').forEach(project => {
      parallax(project.querySelector('.project-info'), { y: 10 * intensity }, { y: -8 * intensity }, project);
    });
    parallax('.about-statement', { y: 42 * intensity }, { y: -24 * intensity }, '.about');
    parallax('.about-description', { y: 18 * intensity }, { y: -10 * intensity }, '.about');
    parallax('.footer-wordmark', { y: 18 * intensity }, { y: -10 * intensity }, '.site-footer');
    parallax('.page-atmosphere', { yPercent: 12, rotation: -8 }, { yPercent: -18, rotation: 8 }, document.body, 'top top', 'bottom bottom');
  });

  function refresh() {
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  document.addEventListener('portfolio:filter', refresh);
  window.addEventListener('pageshow', refresh);
  refresh();

  return () => {
    cancelAnimationFrame(refreshFrame);
    context.revert();
    document.removeEventListener('portfolio:filter', refresh);
    window.removeEventListener('pageshow', refresh);
  };
}

window.addEventListener('pagehide', event => {
  if (event.persisted) return;
  cleanup();
  reduced.removeEventListener('change', sync);
  compact.removeEventListener('change', sync);
});
