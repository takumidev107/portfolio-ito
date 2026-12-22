/* Pure position model, shared by all depth instruments and the Node regression test. */
globalThis.DepthModel = {
  sample(markers, scrollPosition, maxScroll) {
    const y = Math.max(0, Math.min(maxScroll, scrollPosition));
    let index = 0;
    for (let i = 1; i < markers.length; i++) {
      // Browser scroll offsets round to pixels while layout coordinates are fractional.
      if (y + .75 < markers[i].y) break;
      index = i;
    }
    const a = markers[index], b = markers[Math.min(index + 1, markers.length - 1)];
    const fraction = a === b ? 0 : Math.max(0, Math.min(1, (y - a.y) / Math.max(1, b.y - a.y)));
    const depth = y <= 0 ? 0 : y >= maxScroll - 1 ? 100 : a.depth + (b.depth - a.depth) * fraction;
    return {depth, index, fraction};
  },
};
