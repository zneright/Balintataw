import type { BackdropSpec } from '../types/episode';
import { H, W, rng, type Cam } from './math';
import type { Lens } from './CameraStage';
import { glow, poly, type Ctx } from './paint';

/** Building blocks shared by every painted place. */
export interface Shot { ctx: Ctx; cam: Cam; time: number; elapsed: number; spec: BackdropSpec; /** The lens on this shot. Places built in perspective are drawn through it. */ lens?: Lens; split?: boolean; /** Which way the lens looks, degrees. */ view?: number }
export interface Painter { back: (s: Shot) => void; front?: (s: Shot) => void }

export const L = -420;
export const R = W + 420;
export const flick = (t: number, p = 0) => 0.82 + 0.1 * Math.sin(t * 0.011 + p) + 0.08 * Math.sin(t * 0.027 + p * 2.3);

/** Hexagonal basalt columns with lit left faces, filling [x0, x1] below an uneven skyline. */
export function basalt(c: Ctx, seed: number, x0: number, x1: number, top: (x: number) => number, w: number, tone: [string, string, string]) {
  const r = rng(seed);
  for (let x = x0; x < x1; ) {
    const cw = w * (0.7 + r() * 0.6);
    const y = top(x + cw / 2) + (r() - 0.5) * w * 1.5;
    const k = cw * 0.3;
    c.fillStyle = tone[0];
    c.fillRect(x, y, cw + 1, H + 260 - y);
    c.fillStyle = tone[1];
    c.fillRect(x, y, k, H + 260 - y);
    poly(c, [[x, y], [x + k, y - k * 0.6], [x + cw - k * 0.4, y - k * 0.6], [x + cw, y], [x + cw - k, y + k * 0.4], [x + k, y + k * 0.4]], tone[2]);
    c.strokeStyle = 'rgba(0,0,0,.42)';
    c.lineWidth = 1.5;
    for (let j = y + 40 + r() * 90; j < H + 240; j += 60 + r() * 130) { c.beginPath(); c.moveTo(x, j); c.lineTo(x + k, j + 6); c.lineTo(x + cw, j - 2); c.stroke(); }
    x += cw;
  }
}

/** Stilt house with the swept, horned gable of a torogan. */
export function house(c: Ctx, x: number, y: number, s: number, body: string, roof: string, lit: string | null) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.fillStyle = body;
  [-44, -16, 14, 40].forEach((px) => c.fillRect(px, -6, 6, 40));
  c.fillRect(-52, -48, 104, 46);
  c.fillStyle = roof;
  c.beginPath();
  c.moveTo(-86, -40);
  c.quadraticCurveTo(-50, -60, -40, -112);
  c.quadraticCurveTo(-52, -128, -70, -132);
  c.quadraticCurveTo(-20, -122, 0, -118);
  c.quadraticCurveTo(20, -122, 70, -132);
  c.quadraticCurveTo(52, -128, 40, -112);
  c.quadraticCurveTo(50, -60, 86, -40);
  c.closePath();
  c.fill();
  if (lit) { c.fillStyle = lit; c.fillRect(-34, -34, 17, 21); c.fillRect(8, -34, 24, 21); c.fillStyle = body; c.fillRect(19, -34, 2, 21); c.fillRect(-27, -34, 2, 21); }
  c.restore();
}

/** Stepped temple hanging point-down out of the clouds. */
export function invertedTemple(c: Ctx, x: number, y: number, s: number, col: string, edge: string) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  let w = 240;
  let yy = 0;
  for (let i = 0; i < 7; i++) {
    const h = 34 - i * 2;
    poly(c, [[-w / 2 - 14, yy], [w / 2 + 14, yy], [w / 2, yy + h], [-w / 2, yy + h]], col);
    c.fillStyle = edge;
    c.fillRect(-w / 2 - 14, yy, w + 28, 2.5);
    for (let k = -w / 2 + 12; k < w / 2 - 8; k += 22) { c.fillStyle = 'rgba(0,0,0,.34)'; c.fillRect(k, yy + 9, 8, h - 11); }
    yy += h;
    w *= 0.72;
  }
  poly(c, [[-12, yy], [12, yy], [0, yy + 96]], col);
  c.restore();
}

export function smokePlume(ctx: Ctx, x: number, y: number, t: number, s: number, rgb: string, a: number, seed: number) {
  for (let i = 0; i < 9; i++) {
    const k = ((t * 0.00011 + i / 9 + seed) % 1 + 1) % 1;
    glow(ctx, x - k * k * 190 * s + Math.sin(k * 7 + i + seed) * 18 * s, y - k * 300 * s, (24 + k * 120) * s, rgb, a * Math.sin(k * Math.PI));
  }
}

export function clouds(c: Ctx, seed: number, y0: number, y1: number, rgb: string, a: number, n = 40) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) glow(c, L + r() * (R - L), y0 + r() * (y1 - y0), 130 + r() * 280, rgb, a * (0.4 + r() * 0.6), 0.24);
}

export function coralBridge(c: Ctx, x0: number, y0: number, x1: number, y1: number, sag: number, th: number, col: string, hi: string, seed: number) {
  const at = (k: number) => [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * -sag];
  const pts = Array.from({ length: 31 }, (_, i) => at(i / 30));
  c.lineCap = 'round';
  const branch = (x: number, y: number, a: number, l: number, w: number, d: number, r: () => number) => {
    const nx = x + Math.cos(a) * l;
    const ny = y + Math.sin(a) * l;
    c.lineWidth = w;
    c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke();
    if (d > 0) { branch(nx, ny, a - 0.32 - r() * 0.3, l * 0.72, w * 0.66, d - 1, r); branch(nx, ny, a + 0.32 + r() * 0.3, l * 0.72, w * 0.66, d - 1, r); }
  };
  const r = rng(seed);
  c.strokeStyle = col;
  for (let i = 2; i < 29; i += 2) branch(pts[i][0], pts[i][1], Math.PI / 2 + (r() - 0.5) * 0.5, th * (1.4 + r() * 1.7), th * 0.5, 3, r);
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.lineWidth = th;
  c.stroke();
  c.strokeStyle = hi;
  c.lineWidth = th * 0.2;
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y - th * 0.4) : c.moveTo(x, y - th * 0.4)));
  c.stroke();
  c.strokeStyle = col;
  for (let i = 1; i < 30; i++) { c.lineWidth = th * 0.16; c.beginPath(); c.moveTo(pts[i][0], pts[i][1]); c.lineTo(pts[i][0], pts[i][1] - th * 1.15); c.stroke(); }
}
