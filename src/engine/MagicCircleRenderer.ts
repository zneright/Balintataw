import type { Kingdom, VfxCue } from '../types/episode';
import { TAU, clamp } from './math';
import { glow, okir, type Ctx } from './paint';

/**
 * OKIR MANDALAS
 * The spell-circles of Kalayaan. Three carved wheels, each cut once and kept as a
 * bitmap, turning at different speeds: the fern scrolls of the rim, the kingdom's
 * own six-pointed figure, and the old letters round the heart.
 */
export interface Hue { deep: string; main: string; core: string }
export const KINGDOMS: Record<Kingdom, Hue> = {
  fire: { deep: '196,32,24', main: '255,150,54', core: '255,238,184' },
  water: { deep: '60,72,214', main: '132,178,255', core: '236,246,255' },
  wind: { deep: '16,140,134', main: '92,240,218', core: '236,255,250' },
  earth: { deep: '168,74,24', main: '255,176,74', core: '255,240,200' },
  nature: { deep: '14,132,72', main: '92,246,150', core: '240,255,206' },
  eclipse: { deep: '120,86,24', main: '255,206,96', core: '240,244,255' },
  falseSun: { deep: '132,26,190', main: '255,70,96', core: '255,226,255' },
  prism: { deep: '150,96,255', main: '255,214,140', core: '255,255,255' },
};
const GLYPHS = ['M-14,-24 L14,-24 L0,0 L14,24 L-14,24', 'M-15,24 L0,-24 L15,24 M-8,6 L8,6', 'M-15,-16 Q0,20 15,-16 M0,4 L0,24', 'M-13,-24 L-13,24 M-13,0 L15,-20 M-13,0 L15,20', 'M-14,-20 Q14,-20 12,0 Q10,22 -14,20 M-14,0 L6,0', 'M0,-24 Q-20,0 0,24 Q20,0 0,-24'].map((d) => new Path2D(d));
const S = 512;
const wheels = new Map<string, HTMLCanvasElement[]>();

function cut(k: Kingdom): HTMLCanvasElement[] {
  const have = wheels.get(k);
  if (have) return have;
  const h = KINGDOMS[k];
  const wheel = (draw: (c: Ctx) => void) => { const el = document.createElement('canvas'); el.width = el.height = S; const c = el.getContext('2d')!; c.translate(S / 2, S / 2); c.lineJoin = c.lineCap = 'round'; draw(c); return el; };
  const ring = (c: Ctx, r: number, w: number, rgb: string, a = 1) => { c.globalAlpha = a; c.strokeStyle = `rgb(${rgb})`; c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); c.globalAlpha = 1; };
  const outer = wheel((c) => {
    ring(c, 246, 3, h.main); ring(c, 236, 7, h.deep, 0.9); ring(c, 178, 3, h.main);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; okir(c, Math.cos(a) * 186, Math.sin(a) * 186, a + 1.15, 78, i % 2 ? 1 : -1, [`rgb(${h.deep})`, `rgb(${h.main})`, `rgb(${h.core})`], 0, i); }
    c.fillStyle = `rgb(${h.core})`; for (let i = 0; i < 72; i++) { c.save(); c.rotate((i / 72) * TAU); c.fillRect(-1, -246, i % 6 ? 2 : 5, i % 6 ? 7 : 13); c.restore(); }
  });
  const middle = wheel((c) => {
    ring(c, 168, 5, h.main); ring(c, 118, 3, h.main);
    for (const [turn, rgb, w] of [[0, h.main, 6], [Math.PI / 3, h.core, 4]] as const) { c.strokeStyle = `rgb(${rgb})`; c.lineWidth = w; c.beginPath(); for (let i = 0; i < 4; i++) { const a = turn + (i / 3) * TAU - Math.PI / 2; c.lineTo(Math.cos(a) * 166, Math.sin(a) * 166); } c.stroke(); }
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU - Math.PI / 2; c.fillStyle = `rgb(${h.deep})`; c.beginPath(); c.arc(Math.cos(a) * 166, Math.sin(a) * 166, 17, 0, TAU); c.fill(); c.strokeStyle = `rgb(${h.core})`; c.lineWidth = 3; c.stroke(); }
    if (k === 'eclipse') { c.fillStyle = `rgb(${h.main})`; for (let i = 0; i < 24; i++) { c.save(); c.rotate((i / 24) * TAU); c.beginPath(); c.moveTo(-6, -120); c.lineTo(0, i % 2 ? -138 : -152); c.lineTo(6, -120); c.fill(); c.restore(); } }
  });
  const inner = wheel((c) => {
    ring(c, 108, 4, h.main); ring(c, 62, 5, h.main); ring(c, 50, 2, h.core);
    c.strokeStyle = `rgb(${h.core})`; c.lineWidth = 5; for (let i = 0; i < 9; i++) { c.save(); c.rotate((i / 9) * TAU); c.translate(0, -85); c.scale(0.72, 0.72); c.stroke(GLYPHS[i % GLYPHS.length]); c.restore(); }
    for (let i = 0; i < 8; i++) okir(c, 0, 0, (i / 8) * TAU, 52, 1, [`rgb(${h.main})`, `rgb(${h.core})`], 0, 1);
  });
  const made = [outer, middle, inner];
  wheels.set(k, made);
  return made;
}

/** `grow` 0..1 opens the wheels one after another; `flat` lays the circle on the ground. */
export function mandala(ctx: Ctx, x: number, y: number, r: number, k: Kingdom, time: number, alpha: number, grow = 1, flat = 1) {
  if (alpha <= 0.01) return;
  const h = KINGDOMS[k];
  ctx.save();
  ctx.translate(x, y); ctx.scale(1, flat); ctx.globalCompositeOperation = 'lighter';
  glow(ctx, 0, 0, r * 1.5, h.deep, alpha * 0.55);
  cut(k).forEach((art, i) => {
    const g = clamp(grow * 1.7 - (2 - i) * 0.3); if (!g) return;
    const s = r * (1 - Math.pow(1 - g, 4)) * (1 + Math.sin(time * 0.004 + i) * 0.012);
    ctx.save(); ctx.rotate(time * [0.00034, -0.00062, 0.0011][i] * (k === 'falseSun' ? 2.4 : 1));
    ctx.globalAlpha = alpha * (0.78 + 0.22 * Math.sin(time * 0.007 + i * 2));
    ctx.drawImage(art, -s, -s, s * 2, s * 2);
    ctx.restore();
  });
  glow(ctx, 0, 0, r * 0.4, h.core, alpha * (0.5 + 0.2 * Math.sin(time * 0.009)));
  ctx.restore();
}

/** The same circle driven by a cue. `breakAt`: it is struck, and the wheels fly apart. */
export function mandalaCue(ctx: Ctx, x: number, y: number, v: VfxCue, age: number, left: number, flat: number) {
  const r = 230 * (v.amount ?? 1);
  const gone = v.breakAt !== undefined ? clamp((age - v.breakAt) / 420) : 0;
  const a = clamp(age / 90) * clamp(left / 260) * (1 - gone);
  if (!gone) { mandala(ctx, x, y, r, v.kingdom ?? 'eclipse', age, a, clamp(age / 420), flat); return; }
  const arts = cut(v.kingdom ?? 'eclipse');
  ctx.save(); ctx.translate(x, y); ctx.scale(1, flat); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a;
  // Eight broken sectors, thrown outwards.
  for (let i = 0; i < 8; i++) {
    const q = (i / 8) * TAU; const d = r * gone * (0.7 + (i % 3) * 0.35);
    ctx.save(); ctx.translate(Math.cos(q + 0.4) * d, Math.sin(q + 0.4) * d); ctx.rotate(gone * (i % 2 ? 1 : -1)); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 1.05, q, q + TAU / 8); ctx.closePath(); ctx.clip();
    for (const art of arts) ctx.drawImage(art, -r, -r, r * 2, r * 2);
    ctx.restore();
  }
  ctx.restore();
}
