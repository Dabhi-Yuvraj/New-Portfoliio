const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// Where the van is: 0 is the first stop, 1 the second, and so on.
// It waits near each stop, then drives on. `stops` are scroll positions.
export function stopAt(scroll, stops) {
  if (scroll <= stops[0]) return 0;
  for (let i = 1; i < stops.length; i++) {
    if (scroll < stops[i]) return i - 1 + smooth(0.14, 0.86, (scroll - stops[i - 1]) / (stops[i] - stops[i - 1]));
  }
  return stops.length - 1;
}
