/* Every page: the menu on narrow screens, the header's background once the page scrolls, the fade-in of .reveal,
   and one shared scroll loop (WH.onScroll) so the scenes and the hand-drawn lines read the scroll position in one
   requestAnimationFrame. */
(function () {
  var WH = (window.WH = window.WH || {});
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  WH.reduce = reduce;

  var subs = [];
  var queued = false;
  function frame() {
    queued = false;
    var y = window.scrollY;
    var vh = window.innerHeight;
    document.documentElement.classList.toggle('is-scrolled', y > 8);
    for (var i = 0; i < subs.length; i++) subs[i](y, vh);
  }
  function queue() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(frame);
    }
  }
  WH.onScroll = function (fn) {
    subs.push(fn);
    queue();
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  queue();

  var button = document.querySelector('.menu-button');
  var nav = document.getElementById('site-nav');
  if (button && nav) {
    var close = function () {
      button.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('nav-open');
    };
    button.addEventListener('click', function () {
      var open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      document.documentElement.classList.toggle('nav-open', open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });
  }

  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }
})();
