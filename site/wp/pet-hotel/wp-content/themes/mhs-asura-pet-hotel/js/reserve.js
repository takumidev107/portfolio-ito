/* /reserve/: the two-month calendar of the chosen room (○△× from the days' rooms left, busy and closed days marked),
   picking the stay by pressing two days (or with the date fields), and the price estimate from whEstimate().
   window.WH_RESERVE = { days: wh_calendar() rows, prices } comes from the page. While the estimate does not pass,
   the form carries data-wh-blocked and "確認へ" is disabled, with the reason next to it. */
(function () {
  var R = window.WH_RESERVE;
  var form = document.querySelector('form[data-wh-form="reserve"]');
  if (!R || !form || !window.whEstimate) return;
  var P = R.prices, days = R.days, el = form.elements;
  var cal = form.querySelector('[data-wh-cal]');
  var go = form.querySelector('[data-wh-go="confirm"]');
  var WD = '日月火水木金土';
  var REASONS = {
    start: 'カレンダーで、お預けの日とお迎えの日を押してください。',
    order: 'お迎えの日は、お預けの日より後の日を選んでください。',
    closed_in: 'お預けの日が受付休みの日です。ほかの日を選んでください。',
    closed_out: 'お迎えの日が受付休みの日です。ほかの日を選んでください。',
    full: '満室の夜が入っています。日にちかお部屋を変えてください。',
    too_many_dogs: 'このお部屋に泊まれる頭数を超えています。広い個室を選ぶか、頭数を変えてください。',
    outside: '空き状況を出している2か月の中から選んでください。'
  };

  function yen(n) { return n.toLocaleString('ja-JP'); }
  // option names come from the admin screen (a site admin on a multisite has no unfiltered_html)
  function h(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function md(ymd) {
    var d = new Date(ymd + 'T00:00:00');
    return (d.getMonth() + 1) + '/' + d.getDate() + '（' + WD[d.getDay()] + '）';
  }
  function room() { return el.room.value; }
  function mark(d) {
    if (d.state === 'closed') return '休';
    var left = d.left[room()];
    return left >= 2 ? '○' : left === 1 ? '△' : '×';
  }

  el.in.min = el.out.min = days[0].date;
  el.in.max = el.out.max = days[days.length - 1].date;

  function drawCalendar() {
    var months = [], cur = null;
    days.forEach(function (d) {
      var key = d.date.slice(0, 7);
      if (!cur || cur.key !== key) months.push(cur = { key: key, days: [] });
      cur.days.push(d);
    });
    var a = el.in.value, b = el.out.value, html = '';
    months.forEach(function (m) {
      var first = new Date(m.days[0].date + 'T00:00:00');
      var y = first.getFullYear(), mo = first.getMonth();
      var lead = new Date(y, mo, 1).getDay() + (first.getDate() - 1);
      html += '<div class="cal__month"><p class="cal__title"><span class="num">' + (mo + 1) + '</span>月</p><div class="cal__grid" role="grid">';
      for (var w = 0; w < 7; w++) html += '<span class="cal__wd' + (w === 0 ? ' is-sun' : w === 6 ? ' is-sat' : '') + '" aria-hidden="true">' + WD[w] + '</span>';
      for (var i = 0; i < lead; i++) html += '<span class="cal__blank"></span>';
      m.days.forEach(function (d) {
        var k = mark(d);
        var cls = 'cal__day' + (d.state === 'closed' ? ' is-closed' : '') + (d.busy ? ' is-busy' : '') + (k === '×' ? ' is-full' : '') +
          (d.date === a ? ' is-in' : '') + (d.date === b ? ' is-out' : '') + (a && b && d.date > a && d.date < b ? ' is-range' : '');
        var label = md(d.date) + ' ' + ({ '○': '空きあり', '△': '残り1部屋', '×': '満室', '休': '受付休み' })[k] + (d.busy ? '・繁忙期' : '');
        html += '<button type="button" class="' + cls + '" data-date="' + d.date + '" aria-label="' + label + '" aria-pressed="' + (d.date === a || d.date === b) + '">' +
          '<span class="cal__n">' + Number(d.date.slice(8)) + '</span><span class="cal__mark">' + k + '</span></button>';
      });
      html += '</div></div>';
    });
    cal.innerHTML = html; // built only from the page's own calendar data
  }

  function update() {
    var f = {
      in: el.in.value, out: el.out.value, room: room(), weight: el.weight.value, dogs: el.dogs.value,
      options: Array.prototype.filter.call(form.querySelectorAll('input[name="options"]'), function (c) { return c.checked; }).map(function (c) { return c.value; })
    };
    var max = Number(form.querySelector('input[name="room"]:checked').dataset.maxDogs);
    Array.prototype.forEach.call(el.dogs.options, function (o) { o.disabled = Number(o.value) > max; });
    var r = f.in && f.out ? window.whEstimate(days, P, f) : { ok: false, reason: 'start' };
    var html;
    if (r.ok) {
      var groups = {};
      r.nights.forEach(function (n) {
        var k = n.busy ? 'busy' : 'normal';
        groups[k] = groups[k] || { n: 0, price: n.price };
        groups[k].n++;
      });
      html = '<p class="estimate__dates">' + md(f.in) + '〜' + md(f.out) + '<span>' + r.nights.length + '泊</span></p><ul class="estimate__lines">';
      ['normal', 'busy'].forEach(function (k) {
        if (groups[k]) html += '<li><span>' + (k === 'busy' ? '繁忙期の夜' : '通常の夜') + '　' + yen(groups[k].price) + '円 × ' + groups[k].n + '泊</span><span>' + yen(groups[k].price * groups[k].n) + '円</span></li>';
      });
      r.options.forEach(function (o) {
        var label = P.options.find(function (x) { return x.key === o.key; }).label;
        html += '<li><span>' + h(label) + '</span><span>' + yen(o.price) + '円</span></li>';
      });
      html += '</ul><p class="estimate__total">合計の目安<span><span class="num" data-wh-total>' + yen(r.total) + '</span>円</span></p>';
    } else {
      html = '<p class="estimate__title">料金の目安</p><p class="estimate__reason" role="status">' + REASONS[r.reason] + '</p>';
    }
    Array.prototype.forEach.call(form.querySelectorAll('[data-wh-estimate]'), function (box) { box.innerHTML = html; }); // our own strings, numbers and escaped names
    form.toggleAttribute('data-wh-blocked', !r.ok);
    go.disabled = !r.ok;
    drawCalendar();
  }

  cal.addEventListener('click', function (e) {
    var b = e.target.closest('[data-date]');
    if (!b) return;
    var d = b.dataset.date;
    if (!el.in.value || el.out.value || d <= el.in.value) {
      el.in.value = d;
      el.out.value = '';
    } else {
      el.out.value = d;
    }
    update();
    var again = cal.querySelector('[data-date="' + d + '"]');
    if (again) again.focus();
  });
  form.addEventListener('change', update);
  update();
})();
