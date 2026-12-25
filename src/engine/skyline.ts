import type { Space } from './CameraStage';
import { TAU, lerp, rng } from './math';
import { brush, disc, glow, poly, type Ctx } from './paint';
import { flick, type Shot } from './scenery';

/** What burns outside the forge's high arches. `d` runs from the last of the sun (0) to the blue hour, with only the volcano still alight (1). */
type RGB = [number, number, number];
const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const lit = (ctx: Ctx, fn: () => void) => { ctx.globalCompositeOperation = 'lighter'; fn(); ctx.globalCompositeOperation = 'source-over'; };
export const hour = (a: RGB, b: RGB, c: RGB, d: number) => (d < 0.5 ? mix(a, b, d * 2) : mix(b, c, d * 2 - 1));

/** Things so far off that only the direction matters. */
export function heaven(sp: Space, s: Shot, d: number) {
  const { ctx, cam, time: t } = s; const hy = sp.lens.hy; const x0 = cam.x - 2600; const w = 5200;
  const at = (X: number, Z: number, fn: (c: Ctx) => void) => { if (sp.v(X, Z)[1] > 400) sp.plane(Z, (c) => { c.translate(X, 0); fn(c); }, X); };
  const top = hour([64, 28, 52], [38, 12, 30], [10, 14, 34], d); const mid = hour([190, 72, 44], [140, 26, 26], [38, 34, 66], d); const low = hour([255, 188, 96], [240, 84, 34], [150, 58, 50], d);
  const g = ctx.createLinearGradient(0, hy - 1150, 0, hy); g.addColorStop(0, css(top)); g.addColorStop(0.55, css(mid)); g.addColorStop(1, css(low));
  ctx.fillStyle = css(top); ctx.fillRect(x0, hy - 4200, w, 3100); ctx.fillStyle = g; ctx.fillRect(x0, hy - 1151, w, 1160);
  if (d > 0.45) { const r = rng(77); for (let i = 0; i < 70; i++) { const [x, y] = [cam.x - 1500 + r() * 3000, hy - 420 - r() * 1300]; ctx.globalAlpha = (d - 0.45) * 1.6 * (0.4 + 0.6 * Math.abs(Math.sin(t * 0.001 + i))); disc(ctx, x, y, 1.4 + r() * 2.2, '#dfe6ff'); } ctx.globalAlpha = 1; }
  // The sun, going.
  at(1500, -14000, (c) => { const y = -lerp(3300, -900, d); lit(c, () => glow(c, 0, y, 9500, '255,140,60', 0.75 * (1 - d * 0.75))); if (d < 0.8) { disc(c, 0, y, 1250, css(hour([255, 236, 180], [255, 120, 60], [200, 50, 30], d))); } });
  // Bars of cloud, cut flat, lit from beneath.
  const r = rng(31);
  for (let i = 0; i < 26; i++) {
    const X = -22000 + r() * 46000; const y = -(3000 + r() * 7600); const l = 2600 + r() * 5200; const h = 170 + r() * 330; const drift = Math.sin(t * 0.00002 + i) * 500;
    at(X, -13500, (c) => { c.translate(drift, y); c.beginPath(); c.moveTo(-l, 0); c.quadraticCurveTo(-l * 0.4, -h * 1.5, 0, -h * 0.7); c.quadraticCurveTo(l * 0.5, -h * 1.7, l, 0); c.quadraticCurveTo(0, h * 0.5, -l, 0); c.fillStyle = css(mix(top, mid, 0.35), 0.86); c.fill(); c.beginPath(); c.moveTo(-l, 0); c.quadraticCurveTo(0, h * 0.5, l, 0); c.quadraticCurveTo(0, h * 0.05, -l, 0); c.fillStyle = css(low, 0.75); c.fill(); });
  }
  // The mountain that feeds the forge, and its smoke.
  at(-1900, -12000, (c) => {
    const body = css(hour([92, 40, 48], [54, 18, 28], [18, 16, 32], d));
    const puff = (i: number): [number, number, number] => { const u = i / 14; return [u * u * 6200 + Math.sin(t * 0.0003 + i * 1.3) * 200, -4300 - u * 5600, 560 + u * 1300 + Math.sin(i * 2.1) * 160]; };
    for (const [o, a] of [[0, 0.62], [-0.32, 0.4]]) { c.beginPath(); for (let i = 0; i < 14; i++) { const [x, y, q] = puff(i); c.moveTo(x + q * (1 + o), y); c.arc(x + q * o, y + q * o * 0.4, q * (1 + o * 0.9), 0, TAU); } c.fillStyle = css(o ? mix(top, mid, 0.4) : mix(top, [18, 8, 16], 0.5), a); c.fill(); }
    lit(c, () => { for (let i = 0; i < 4; i++) { const [x, y] = puff(i); glow(c, x, y + 300, 1500, '255,90,40', 0.3); } });
    poly(c, [[-7600, 0], [-4200, -1500], [-2300, -2700], [-760, -4350], [-300, -4180], [250, -4260], [820, -4330], [2300, -2600], [4600, -1300], [8600, 0]], body);
    lit(c, () => { glow(c, 0, -4400, 2100, '255,96,40', 0.5 + 0.35 * d * flick(t)); });
    for (const [a, l] of [[-200, 1], [300, 0.7], [560, 0.85]]) brush(c, Array.from({ length: 9 }, (_, i) => [a + Math.sin(i * 1.7 + a) * 130 + i * a * 0.35, -4250 + i * 330 * l]), 90, css([255, 110 + 50 * flick(t, a), 40], 0.5 + 0.5 * d), a);
  });
  // Ridge behind ridge, and the lamps of the town on the last one.
  [[-9000, 1500, 0.55, 3], [-6500, 1000, 0.3, 8], [-4600, 560, 0.08, 14]].forEach(([Z, h, k, seed]) => {
    const tone = css(mix(hour([70, 30, 36], [40, 14, 22], [12, 11, 24], d), low, k * (1 - d * 0.6)));
    const q = rng(seed); const far = -Z; const n = Math.round(far / 105);
    // The land goes on all the way round, so it never runs out at the side of a turned lens.
    const ring = (u: number): [number, number] => [800 + Math.sin(u * TAU) * far, -Math.cos(u * TAU) * far];
    const tall = Array.from({ length: n }, () => h * (0.45 + q() * 0.75));
    for (let i = 0; i < n; i++) { const a = ring(i / n); const b = ring((i + 1) / n); if (sp.v(...a)[1] < far * 0.3 || sp.v(...b)[1] < far * 0.3) continue; const [ax, ay] = sp.p(a[0], tall[i], a[1]); const [bx, by] = sp.p(b[0], tall[(i + 1) % n], b[1]); poly(ctx, [[ax - 1, ay], [bx + 1, by], [bx + 1, hy + 60], [ax - 1, hy + 60]], tone); }
    if (seed === 14) lit(ctx, () => { for (let i = 0; i < 130; i++) { const [X, z] = ring(q()); const hh = 60 + q() * 190; if (sp.v(X, z)[1] < far * 0.3) continue; const [x, y] = sp.p(X, hh, z); glow(ctx, x, y, 13, '255,190,110', (0.35 + 0.65 * d) * flick(t, i)); } });
  });
}
