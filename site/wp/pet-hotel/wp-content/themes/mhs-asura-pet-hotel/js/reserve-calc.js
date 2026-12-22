/* Price estimate for the reservation form. No DOM: window.whEstimate in the browser, module.exports in Node (tests).
   days = wh_calendar() rows ({date, state, busy, left}), prices = prices.json, f = {in, out, room, weight, dogs, options: [keys]}. */
(function (root) {
  function fail(reason) {
    return { ok: false, reason: reason, nights: [], options: [], total: 0 };
  }

  function whEstimate(days, prices, f) {
    if (!f.in || !f.out || f.out <= f.in) return fail('order');
    var byDate = {};
    days.forEach(function (d) { byDate[d.date] = d; });
    var start = days.findIndex(function (d) { return d.date === f.in; });
    var end = days.findIndex(function (d) { return d.date === f.out; });
    if (start < 0 || end < 0) return fail('outside');
    if (byDate[f.in].state === 'closed') return fail('closed_in');
    if (byDate[f.out].state === 'closed') return fail('closed_out');
    var room = prices.rooms.find(function (r) { return r.key === f.room; });
    var dogs = Number(f.dogs) || 0;
    if (!room || dogs < 1 || dogs > room.max_dogs) return fail('too_many_dogs');
    var stay = days.slice(start, end);
    if (stay.some(function (d) { return d.left[f.room] < 1; })) return fail('full');

    var rate = prices.hotel[f.weight][f.room];
    var nights = stay.map(function (d) {
      return { date: d.date, busy: d.busy, price: rate[d.busy ? 'busy' : 'normal'] * dogs };
    });
    var times = { stay: 1, dog: dogs, night: dogs * nights.length };
    var options = (f.options || []).map(function (key) {
      var o = prices.options.find(function (x) { return x.key === key; });
      return o ? { key: key, price: o.price * times[o.unit] } : null;
    }).filter(Boolean);
    var total = nights.concat(options).reduce(function (sum, x) { return sum + x.price; }, 0);
    return { ok: true, reason: null, nights: nights, options: options, total: total };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { whEstimate: whEstimate };
  else root.whEstimate = whEstimate;
})(typeof window !== 'undefined' ? window : this);
