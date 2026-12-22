/* Input → confirm → done for the forms that send nothing (the reservation and the visit request).
   <form data-wh-form> holds <div data-wh-step="input|confirm|done">; buttons [data-wh-go="confirm|input|done"] move
   between them. Going to confirm checks the fields (and stops while the form has data-wh-blocked, set by reserve.js),
   then fills [data-wh-show="<field name>"] with what was entered. Nothing is ever submitted. */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('form[data-wh-form]'), function (form) {
    function text(name) {
      var items = Array.prototype.filter.call(form.elements, function (el) { return el.name === name; });
      var parts = items.map(function (el) {
        if (el.type === 'checkbox' || el.type === 'radio') return el.checked ? (el.dataset.label || el.value) : '';
        if (el.tagName === 'SELECT') return el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : '';
        if (el.type === 'date' && el.value) {
          var d = new Date(el.value + 'T00:00:00');
          return (d.getMonth() + 1) + '月' + d.getDate() + '日（' + '日月火水木金土'[d.getDay()] + '）';
        }
        return el.value.trim();
      }).filter(Boolean);
      return parts.length ? parts.join('、') : 'なし';
    }

    function show(step) {
      Array.prototype.forEach.call(form.querySelectorAll('[data-wh-step]'), function (el) {
        el.hidden = el.dataset.whStep !== step;
      });
      form.dataset.step = step;
      var top = form.getBoundingClientRect().top + window.scrollY - 120;
      if (window.scrollY > top) window.scrollTo(0, top);
      var head = form.querySelector('[data-wh-step="' + step + '"] [tabindex="-1"]');
      if (head) head.focus({ preventScroll: true });
    }

    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('click', function (e) {
      var b = e.target.closest('[data-wh-go]');
      if (!b) return;
      var to = b.dataset.whGo;
      if (to === 'confirm') {
        if (form.hasAttribute('data-wh-blocked') || !form.reportValidity()) return;
        Array.prototype.forEach.call(form.querySelectorAll('[data-wh-show]'), function (el) {
          el.textContent = text(el.dataset.whShow);
        });
      }
      show(to);
    });
    form.dataset.step = 'input';
  });
})();
