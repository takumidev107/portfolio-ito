/* Scroll scenes: <section data-wh-scene="day-night|stay-day|ages" [data-wh-pin] [data-wh-steps="4"]>.
   One loop (WH.onScroll from site.js) writes the scroll progress 0..1 into the section's --p, and the step
   (0..steps-1) into data-step; the stylesheet does the rest (photos crossfading, the clock's hands, the colours).
   A pinned scene is a tall section with a sticky inside: p runs while it is pinned. Otherwise p runs while the
   section crosses the screen. The day of stay scrolls sideways on wide screens: its height comes from its track.
   Reduced motion: nothing runs, the stylesheet lays the scenes out flat. */
(function () {
  var scenes = Array.prototype.slice.call(document.querySelectorAll('[data-wh-scene]'));
  if (!scenes.length || !window.WH || window.WH.reduce) return;
  var wide = window.matchMedia('(min-width: 960px)');

  function measure() {
    scenes.forEach(function (s) {
      if (s.dataset.whScene !== 'stay-day') return;
      var track = s.querySelector('.stay-day__track');
      if (!wide.matches) {
        s.style.height = '';
        s.removeAttribute('data-wh-pin');
        return;
      }
      s.setAttribute('data-wh-pin', '');
      var shift = Math.max(0, track.scrollWidth - track.parentNode.clientWidth);
      s.style.setProperty('--shift', shift);
      // 2.5px of scroll per 1px sideways, and at least 1.5 screens, so the clock has time to turn
      s.style.height = (window.innerHeight + Math.max(shift * 2.5, window.innerHeight * 1.5)) + 'px';
    });
  }

  function update(y, vh) {
    scenes.forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) return;
      var p = s.hasAttribute('data-wh-pin')
        ? -r.top / Math.max(1, r.height - vh)
        : (vh * 0.85 - r.top) / Math.max(1, r.height + vh * 0.35);
      p = Math.min(1, Math.max(0, p));
      s.style.setProperty('--p', p.toFixed(4));
      var steps = +s.dataset.whSteps;
      var times = s.dataset.whTimes ? s.dataset.whTimes.split(',').map(Number) : null;
      if (times) { // the clock's hour, between the times of the schedule (7, 9, 12 ...), and the nearest item
        var x = p * (times.length - 1), k = Math.min(times.length - 2, Math.floor(x));
        s.style.setProperty('--t', (times[k] + (times[k + 1] - times[k]) * (x - k)).toFixed(3));
        s.dataset.step = String(Math.round(x));
      } else if (steps) {
        var step = String(Math.min(steps - 1, Math.floor(p * steps)));
        if (s.dataset.step !== step) s.dataset.step = step;
      }
    });
  }

  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure); // the photos' widths are known once they load
  document.documentElement.classList.add('has-scenes');
  window.WH.onScroll(update);
})();
