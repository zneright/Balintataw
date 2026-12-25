import type { CameraMove, CameraShot } from '../types/episode';

export const W = 1600;
export const H = 900;
export const TAU = Math.PI * 2;
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const EASE = {
  linear: (t: number) => t,
  inOut: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  out: (t: number) => 1 - Math.pow(1 - t, 3),
  snap: (t: number) => 1 - Math.pow(1 - t, 7),
  /** Accelerates all the way in: a blow is fastest at the moment it lands. */
  strike: (t: number) => Math.pow(t, 2.4),
  /** Gone, and then there: four fifths of the way in the first quarter. */
  burst: (t: number) => 1 - Math.pow(1 - t, 5.5),
  over: (t: number) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2),
  whip: (t: number) => { const c = 1.9; return t < 0.5 ? (Math.pow(2 * t, 2) * ((c + 1) * 2 * t - c)) / 2 : 1 - Math.pow(-2 * t + 2, 4) / 2; },
};

/** Eased 0..1 progress of a window starting at `at` and lasting `dur`. */
export const ramp = (t: number, at: number, dur: number, ease: keyof typeof EASE = 'out') =>
  EASE[ease](clamp((t - at) / Math.max(1, dur)));

/** Deterministic PRNG so painted scenery is identical on every visit. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Cam { x: number; y: number; zoom: number; rot: number; /** Degrees the lens has circled around the actors. */ orbit?: number }

const full = (s: CameraShot = {}): Cam => ({ x: s.x ?? 800, y: s.y ?? 450, zoom: s.zoom ?? 1, rot: s.rot ?? 0 });

export function cameraAt(move: CameraMove | undefined, elapsed: number, duration: number): Cam {
  const from = full(move?.from);
  const to = full({ ...from, ...(move?.to ?? {}) });
  const p = ramp(elapsed, 0, move?.dur ?? duration, move?.ease ?? 'inOut');
  return { x: lerp(from.x, to.x, p), y: lerp(from.y, to.y, p), zoom: lerp(from.zoom, to.zoom, p), rot: lerp(from.rot, to.rot, p), orbit: move?.sweep ? lerp(move.sweep[0], move.sweep[1], EASE.inOut(clamp(elapsed / duration)) * 0.6 + clamp(elapsed / duration) * 0.4) : 0 };
}

/** 2D affine matrix [a b c d e f], same order as canvas and SVG. */
export type Mat = [number, number, number, number, number, number];
export const mul = (m: Mat, n: Mat): Mat => [
  m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
];
export const translate = (x: number, y: number): Mat => [1, 0, 0, 1, x, y];
export const scaling = (s: number): Mat => [s, 0, 0, s, 0, 0];
export function rotate(deg: number, cx = 0, cy = 0): Mat {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return [c, s, -s, c, cx - c * cx + s * cy, cy - s * cx - c * cy];
}
export const chain = (...ms: Mat[]): Mat => ms.reduce(mul);
export function invert([a, b, c, d, e, f]: Mat): Mat {
  const k = 1 / (a * d - b * c || 1e-9);
  return [d * k, -b * k, -c * k, a * k, (c * f - d * e) * k, (b * e - a * f) * k];
}
export const apply = (m: Mat, x: number, y: number): [number, number] => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
export const svg = (m: Mat) => `matrix(${m.map((v) => v.toFixed(3)).join(' ')})`;

/** Camera projection for a parallax depth: 0 = sky, 1 = the actors, above 1 = foreground. */
export function project(cam: Cam, depth: number): Mat {
  const s = 1 + (cam.zoom - 1) * depth;
  return chain(
    translate(W / 2, H / 2), rotate(cam.rot * Math.min(1, depth + 0.4)), scaling(s),
    translate(-(W / 2 + (cam.x - W / 2) * depth), -(H / 2 + (cam.y - H / 2) * depth)),
  );
}
