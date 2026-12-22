/* Hand-drawn lines: <span data-wh-line="house" data-src=".../img/line-house.svg"> gets that SVG inlined, and its strokes
   are drawn one after another as the line rises from the bottom of the screen (stroke-dashoffset, through WH.onScroll).
   With reduced motion the lines are simply there. */
(function () {
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-wh-line][data-src]'));
  if (!els.length) return;
  var reduce = window.WH ? window.WH.reduce : window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = [];

  function draw(item, p) {
    var n = item.shapes.length;
    item.shapes.forEach(function (s, i) {
      var t = Math.min(1, Math.max(0, p * n - i));
      s.style.strokeDashoffset = String(s.whLength * (1 - t));
    });
  }

  function update(y, vh) {
    items.forEach(function (item) {
      var r = item.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      draw(item, Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.5))));
    });
  }

  els.forEach(function (el) {
    fetch(el.getAttribute('data-src'))
      .then(function (res) { return res.text(); })
      .then(function (text) {
        // The theme's own SVG files (img/line-*.svg).
        el.innerHTML = text;
        var svg = el.querySelector('svg');
        if (!svg) return;
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        var shapes = Array.prototype.slice.call(svg.querySelectorAll('path,ellipse,circle,line,polyline'));
        shapes.forEach(function (s) {
          var len = s.getTotalLength ? s.getTotalLength() : 0;
          s.whLength = len;
          s.style.strokeDasharray = String(len);
          s.style.strokeDashoffset = reduce ? '0' : String(len);
        });
        if (reduce) return;
        var item = { el: el, shapes: shapes };
        items.push(item);
        update(window.scrollY, window.innerHeight);
      });
  });

  if (!reduce && window.WH && window.WH.onScroll) window.WH.onScroll(update);
})();
