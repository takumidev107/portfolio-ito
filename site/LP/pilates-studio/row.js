/** Shared carriage geometry. Springs stretch with transforms, never layout. */
export function createRows() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 899px)');
  const rows = [...document.querySelectorAll('[data-testid="row-stage"]')].map(svg => ({
    svg,
    kind: svg.dataset.kind,
    visible: false,
    lanes: [...svg.querySelectorAll('.lane')].map(lane => ({
      lane, carriage: lane.querySelector('.carriage'), springs: lane.querySelector('.springs'),
    })),
  }));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const row = rows.find(row => row.svg === entry.target);
      row.visible = entry.isIntersecting;
    }
  });
  rows.forEach(row => observer.observe(row.svg));
  function position(row, value, wave = 0) {
    const x = Math.max(0, Math.min(1, value));
    row.svg.dataset.x = x.toFixed(2);
    row.lanes.forEach(({ carriage, springs }, index) => {
      const laneX = Math.max(0, Math.min(1, x + Math.sin(index * .14) * wave));
      const distance = 70 + laneX * 300;
      carriage.setAttribute('transform', `translate(${distance.toFixed(2)} 0)`);
      springs.setAttribute('transform', `scale(${(distance / 160).toFixed(4)} 1)`);
    });
  }
  function layout() {
    rows.forEach(row => {
      if (row.kind === 'hero' || row.kind === 'machine') return;
      const box = row.kind === 'feature' ? (mobile.matches ? '60 0 630 245' : '60 0 630 455') : (mobile.matches ? '0 0 740 245' : '0 0 740 455');
      row.svg.setAttribute('viewBox', box);
      row.lanes.forEach(({ lane }, i) => { lane.style.display = mobile.matches && i >= 6 ? 'none' : ''; });
    });
  }
  layout();
  mobile.addEventListener('change', layout);
  rows.forEach(row => position(row, .5));
  let resistance = .6;
  function setResistance(value) {
    const row = rows.find(row => row.kind === 'machine');
    if (!row) return;
    const levels = { light: { count: 1, width: 1.5, x: .9 }, medium: { count: 2, width: 2, x: .55 }, heavy: { count: 3, width: 3, x: .28 } };
    const level = levels[value];
    resistance = level.x;
    row.svg.querySelectorAll('.spring-wire').forEach((wire, i) => {
      wire.style.display = i < level.count ? '' : 'none';
      wire.style.strokeWidth = level.width;
    });
    if (reduced.matches) position(row, .5);
  }
  setResistance('medium');
  return { rows, position, setResistance, getResistance: () => resistance };
}

