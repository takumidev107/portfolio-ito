/* The shiba frame: <figure data-wh-dog data-focus="left|center|right"><img></figure> gets the left-facing shiba head
   (window.WH_OUTLINE) as an SVG clip path. Each frame starts as an arch and turns into the dog when it scrolls into view;
   then an ear twitches now and then, both ears fold back under the mouse and on fast scrolling. Only frames on screen are
   updated, and the animation loop stops once everything is still. Reduced motion: the dog shape at once, no ears moving. */
(function () {
  var O = window.WH_OUTLINE;
  var figures = document.querySelectorAll('figure[data-wh-dog]');
  if (!O || !figures.length) return;

  var NS = 'http://www.w3.org/2000/svg';
  var N = O.pts.length;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clipOk = CSS.supports('clip-path', 'url(#a)') || CSS.supports('-webkit-clip-path', 'url(#a)');
  var FOCUS = { left: '0% 50%', center: '50% 50%', right: '100% 50%' };
  var MORPH_MS = 1100, HOVER_DEG = 40, EAR_MIN = -15, EAR_MAX = 50;

  function clamp(v, a, b) { return Math.min(Math.max(v, a), b); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function resample(poly, n) {
    var loop = poly.concat([poly[0]]), len = [0], out = [];
    for (var i = 1; i < loop.length; i++) len.push(len[i - 1] + Math.hypot(loop[i][0] - loop[i - 1][0], loop[i][1] - loop[i - 1][1]));
    for (var k = 0, j = 1; k < n; k++) {
      var d = len[len.length - 1] * k / n;
      while (len[j] < d) j++;
      var u = (d - len[j - 1]) / (len[j] - len[j - 1] || 1);
      out.push([loop[j - 1][0] + (loop[j][0] - loop[j - 1][0]) * u, loop[j - 1][1] + (loop[j][1] - loop[j - 1][1]) * u]);
    }
    return out;
  }

  // a rounded-top arch filling the box, clockwise from the bottom centre like the outline, so the points pair up
  function arch(n) {
    var poly = [[0.5, 1], [0, 1], [0, 0.5]];
    for (var a = 180; a <= 360; a += 3) poly.push([0.5 + 0.5 * Math.cos(a * Math.PI / 180), 0.5 + 0.5 * Math.sin(a * Math.PI / 180)]);
    poly.push([1, 1]);
    return resample(poly, n);
  }

  // every high peak of the outline is an ear: the run of points above (tip + depth), turning around the run's base
  function findEars(pts) {
    var found = [], depth = 0.24;
    for (var i = 0; i < N; i++) {
      var y = pts[i][1], peak = y < 0.35;
      for (var k = -6; k <= 6 && peak; k++) if (k && pts[(i + k + N) % N][1] < y) peak = false;
      if (!peak || found.some(function (e) { return Math.abs(e.tip - i) < 12; })) continue;
      var a = i, b = i;
      while (pts[(a - 1 + N) % N][1] < y + depth && i - a < N / 4) a--;
      while (pts[(b + 1) % N][1] < y + depth && b - i < N / 4) b++;
      var pa = pts[(a + N) % N], pb = pts[b % N];
      found.push({ tip: i, from: a, to: b, pivot: [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2], tipY: y });
    }
    return found;
  }

  // closed Catmull-Rom through the points, in objectBoundingBox units
  function smooth(p) {
    var f = function (v) { return v.toFixed(4); };
    var d = 'M' + f(p[0][0]) + ',' + f(p[0][1]);
    for (var i = 0; i < p.length; i++) {
      var a = p[(i - 1 + p.length) % p.length], b = p[i], c = p[(i + 1) % p.length], e = p[(i + 2) % p.length];
      d += 'C' + f(b[0] + (c[0] - a[0]) / 6) + ',' + f(b[1] + (c[1] - a[1]) / 6) + ' ' + f(c[0] - (e[0] - b[0]) / 6) + ',' +
        f(c[1] - (e[1] - b[1]) / 6) + ' ' + f(c[0]) + ',' + f(c[1]);
    }
    return d + 'Z';
  }

  // positive degrees turn clockwise on screen, which is backwards for a dog facing left
  function rot(p, c, deg) {
    var r = deg * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r);
    return [c[0] + (p[0] - c[0]) * cs - (p[1] - c[1]) * sn, c[1] + (p[0] - c[0]) * sn + (p[1] - c[1]) * cs];
  }

  var FROM = arch(N), EARS = findEars(O.pts);
  var defs = document.createElementNS(NS, 'svg');
  defs.setAttribute('width', '0');
  defs.setAttribute('height', '0');
  defs.setAttribute('aria-hidden', 'true');
  defs.style.position = 'absolute';
  document.body.appendChild(defs);

  var frames = Array.prototype.map.call(figures, function (fig, i) {
    var imgs = fig.querySelectorAll('img'); // several photos share one frame in the ages scene
    var img = imgs[0];
    var id = 'wh-dog-' + i;
    var cp = document.createElementNS(NS, 'clipPath');
    cp.setAttribute('id', id);
    cp.setAttribute('clipPathUnits', 'objectBoundingBox');
    var path = document.createElementNS(NS, 'path');
    cp.appendChild(path);
    defs.appendChild(cp);
    var f = { fig: fig, img: img, path: path, t: reduce ? 1 : 0, start: null, visible: false, hover: false, next: 0,
      ears: EARS.map(function () { return { x: 0, v: 0 }; }) };
    if (img) {
      Array.prototype.forEach.call(imgs, function (im) {
        im.style.aspectRatio = String(O.aspect);
        im.style.objectFit = 'cover';
        im.style.objectPosition = FOCUS[fig.dataset.focus] || FOCUS.center;
        if (clipOk) {
          im.style.clipPath = 'url(#' + id + ')';
          im.style.webkitClipPath = 'url(#' + id + ')';
        }
      });
      if (!clipOk) fig.classList.add('wh-dog--plain'); // rounded rectangle from the stylesheet
      fig.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { f.hover = true; wake(); } });
      fig.addEventListener('pointerleave', function () { f.hover = false; wake(); });
    }
    draw(f);
    return f;
  });

  function draw(f) {
    var k = ease(f.t);
    var pts = O.pts.map(function (p, i) { return [FROM[i][0] + (p[0] - FROM[i][0]) * k, FROM[i][1] + (p[1] - FROM[i][1]) * k]; });
    if (f.t >= 1) EARS.forEach(function (e, j) {
      var deg = clamp(f.ears[j].x, EAR_MIN, EAR_MAX);
      if (!deg) return;
      for (var i = e.from; i <= e.to; i++) {
        var idx = (i + N) % N, w = clamp((e.pivot[1] - O.pts[idx][1]) / (e.pivot[1] - e.tipY), 0, 1); // the base stays, the tip moves most
        pts[idx] = rot(pts[idx], e.pivot, deg * w);
      }
    });
    f.path.setAttribute('d', smooth(pts));
  }

  if (reduce) return;

  var running = false, lastT = 0, lastY = window.scrollY, lean = 0;

  function tick(now) {
    var dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;
    var speed = Math.abs(window.scrollY - lastY) / Math.max(dt, 0.001);
    lastY = window.scrollY;
    lean += (Math.min(speed / 120, 16) - lean) * Math.min(dt * 8, 1);
    if (lean < 0.05) lean = 0;
    var busy = lean > 0;
    frames.forEach(function (f) {
      if (!f.visible) return;
      if (f.start !== null && f.t < 1) f.t = clamp((now - f.start) / MORPH_MS, 0, 1);
      var still = f.t >= 1 || f.start === null; // a frame peeking in below 30% waits as an arch
      if (f.t >= 1) {
        if (now > f.next) { // one ear twitches forward every 3-6 s
          if (f.next && f.ears.length) f.ears[Math.floor(Math.random() * f.ears.length)].v -= 260;
          f.next = now + 3000 + Math.random() * 3000;
        }
        var target = (f.hover ? HOVER_DEG : 0) + lean;
        f.ears.forEach(function (s) {
          s.v += (260 * (target - s.x) - 14 * s.v) * dt;
          s.x += s.v * dt;
          if (Math.abs(s.x - target) > 0.05 || Math.abs(s.v) > 0.05) still = false;
        });
      }
      draw(f);
      if (!still) busy = true;
    });
    running = busy;
    if (running) window.requestAnimationFrame(tick);
  }

  function wake() {
    if (running) return;
    running = true;
    lastT = performance.now();
    window.requestAnimationFrame(tick);
  }

  // the next twitch of a still frame wakes the loop again
  setInterval(function () {
    var now = performance.now();
    if (frames.some(function (f) { return f.visible && f.t >= 1 && f.next && now > f.next; })) wake();
  }, 500);

  var io = new IntersectionObserver(function (entries) {
    var order = 0;
    entries.forEach(function (e) {
      var f = frames.find(function (x) { return x.fig === e.target; });
      f.visible = e.isIntersecting;
      if (e.intersectionRatio >= 0.3 && f.start === null) f.start = performance.now() + (order++) * 160;
    });
    wake();
  }, { threshold: [0, 0.3] });
  frames.forEach(function (f) { io.observe(f.fig); });
  window.addEventListener('scroll', wake, { passive: true });
})();
