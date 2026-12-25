import { clamp } from '../engine/math';

/**
 * RIGGING
 * Rope, sail-cloth and jumps for anyone who fights above the clouds. Rope and
 * cloth are functions of time, not of the last frame, so that stepping back
 * and forth through a beat always shows the same wind.
 */
export type RopePoint = [x: number, y: number];
/** Gusts arrive on their own clock and travel along whatever they touch. 0..1. */
export const gust = (t: number, along = 0) => 0.5 + 0.28 * Math.sin(t * 0.0021 - along * 3.1) + 0.16 * Math.sin(t * 0.0053 - along * 5.7 + 1.3) + 0.06 * Math.sin(t * 0.0127 - along * 9);

/**
 * A rope between two points: it sags under its own weight, streams downwind
 * and carries a running wave. `load` is a body on it, `at` (0..1) along the
 * rope, pressing it down into a V by `drop` px.
 */
export function rope(a: RopePoint, b: RopePoint, t: number, o: { sag?: number; wind?: number; load?: { at: number; drop: number }; n?: number; seed?: number } = {}): RopePoint[] {
  const n = o.n ?? 18; const sag = o.sag ?? 40; const wind = o.wind ?? 1; const seed = o.seed ?? 0;
  const taut = o.load ? 0.35 : 1;
  return Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n; const belly = 4 * u * (1 - u);
    let y = a[1] + (b[1] - a[1]) * u + sag * belly * taut;
    if (o.load) { const { at, drop } = o.load; y += drop * (u < at ? u / Math.max(0.02, at) : (1 - u) / Math.max(0.02, 1 - at)); }
    const g = gust(t + seed * 700, u);
    return [a[0] + (b[0] - a[0]) * u - wind * belly * (14 + 34 * g) * taut, y + Math.sin(t * 0.009 - u * 11 + seed) * 5 * wind * belly * taut];
  });
}

/** How far a sail stands out from its yard: `u` across, `v` from head (0) to foot (1). It fills, spills and snaps. */
export function belly(t: number, u: number, v: number, seed = 0) {
  const full = Math.sin(Math.PI * clamp(u, 0, 1)) * (0.35 + 0.65 * Math.sin(Math.PI * clamp(v * 0.86 + 0.1, 0, 1)));
  const luff = Math.sin(t * 0.011 - v * 7 + u * 4 + seed) * 0.09 * v;
  return full * (0.62 + 0.55 * gust(t + seed * 900, u * 0.4 + v * 0.3)) + luff;
}

/**
 * Height of a jump, 0..1 of the way through it. With `boost`, the jumper is
 * already falling when a gale catches the soles: a second parabola starts from
 * where the first one had got to, and it climbs higher.
 */
export function jumpArc(u: number, leap: number, boost?: { at: number; up: number }) {
  if (!boost) return 4 * leap * u * (1 - u);
  const { at, up } = boost;
  // The first hop is aimed to land early, so that at `at` it is on its way down.
  const span = Math.min(1, at * 1.34);
  if (u < at) return 4 * leap * (u / span) * (1 - u / span);
  const from = 4 * leap * (at / span) * (1 - at / span);
  const w = (u - at) / (1 - at);
  return from * (1 - w) + 4 * up * w * (1 - w);
}
