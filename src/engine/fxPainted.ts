import type { VfxCue, VfxId } from '../types/episode';
import { bank } from './dawnPlaces';
import { TAU, clamp, lerp, rng } from './math';
import { mandala } from './MagicCircleRenderer';
import { brush, glow, okir, poly, type Ctx } from './paint';

/**
 * PAINTED EFFECTS
 * Drawn whole from their own age, with no particles to remember, so a paused or
 * rewound shot shows the same picture. `k` runs 0..1 over the cue.
 */
interface Mark { ctx: Ctx; x: number; y: number; tx: number; ty: number; k: number; age: number; left: number; n: number; v: VfxCue }
const seedOf = (m: Mark) => Math.round((m.v.dur ?? 7) + m.n * 31);

/** A foot, a drop or a hand on still water: rings that lie flat and slow down as they widen. */
function ripple({ ctx, x, y, k, n, v }: Mark) {
  const rgb = v.color ?? '196,240,255';
  for (let i = 0; i < 4; i++) {
    const u = clamp(k * 1.35 - i * 0.13); if (u <= 0 || u >= 1) continue;
    const r = 260 * n * (1 - Math.pow(1 - u, 2.2)) + 8;
    ctx.globalAlpha = (1 - u) * (0.95 - i * 0.17);
    ctx.strokeStyle = `rgb(${rgb})`; ctx.lineWidth = 7 * (1 - u) + 1.2;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.2, 0, 0, TAU); ctx.stroke();
    // Each ring carries a thin shadow on its inner side.
    ctx.globalAlpha *= 0.5; ctx.strokeStyle = '#0a2c48'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y + 3, r * 0.94, r * 0.186, 0, 0, TAU); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** LAMIG-SALAG, first half: fire leaves the enemy's steel in long streams and goes into the hollow of the blade. */
function heatdraw(m: Mark) {
  const { ctx, x, y, tx, ty, k, age, n } = m; const r = rng(seedOf(m));
  const a = Math.min(1, k * 6, (1 - k) * 5); const L = Math.hypot(tx - x, ty - y) || 1; const nx = -(ty - y) / L; const ny = (tx - x) / L;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 13; i++) {
    const from = 0.55 + r() * 0.75; const bow = (r() - 0.5) * 250 * n; const w = 6 + r() * 13; const ph = r(); const sx = lerp(x, tx, from) + nx * bow * 0.5; const sy = lerp(y, ty, from) + ny * bow * 0.5;
    const head = (age * 0.0017 + ph) % 1; const tail = Math.max(0, head - 0.42);
    const at = (u: number): number[] => { const e = u * u * (3 - 2 * u); const c = Math.sin(e * Math.PI) * bow + Math.sin(e * 11 + age * 0.012 + i) * 9 * (1 - e); return [lerp(sx, x, e) + nx * c, lerp(sy, y, e) + ny * c]; };
    const pts = Array.from({ length: 12 }, (_, q) => at(lerp(tail, head, q / 11)));
    ctx.globalAlpha = a * Math.sin(head * Math.PI) * 0.95; brush(ctx, pts, w * 2.3, i % 3 ? '#e8420f' : '#ff7a1c', i); brush(ctx, pts, w, '#ffd77a', i);
  }
  ctx.globalAlpha = 1; glow(ctx, x, y, 170 * n * (0.8 + 0.2 * Math.sin(age * 0.03)), '255,170,70', a * 0.95); glow(ctx, x, y, 60 * n, '255,250,220', a);
  ctx.restore();
}

/** Second half: ice runs up the shaft faster than the eye, and stands off it in needles. */
function frostcreep(m: Mark) {
  const { ctx, x, y, tx, ty, k, age, n } = m; const r = rng(seedOf(m));
  const L = Math.hypot(tx - x, ty - y); const reach = clamp(k * 3.2); const ang = Math.atan2(ty - y, tx - x);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = Math.min(1, (1 - k) * 6);
  const edge: number[][] = []; const low: number[][] = [];
  for (let q = 0; q <= 22; q++) { const u = (q / 22) * reach; edge.push([u * L, -(9 + r() * 13) * n]); low.unshift([u * L, (9 + r() * 13) * n]); }
  poly(ctx, [...edge, ...low], '#8fcdf2'); ctx.strokeStyle = '#0a1a34'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
  poly(ctx, [...edge.map(([a, b]) => [a, b * 0.6]), ...low.map(([a, b]) => [a, b * 0.1])], '#f2fbff');
  for (let i = 0; i < 34; i++) {
    const u = r(); const grown = clamp((reach - u) * 7); const s = r() > 0.5 ? 1 : -1; const h = (26 + r() * 74) * n * grown; const lean = (r() - 0.35) * 46 * n; const w = (7 + r() * 9) * n;
    if (!grown) continue; const px = u * L; const b = s * 8 * n;
    poly(ctx, [[px - w, b], [px + lean, b + s * h], [px + w, b]], i % 3 ? '#a8dcf8' : '#e9f8ff'); ctx.strokeStyle = '#0a1a34'; ctx.lineWidth = 3; ctx.stroke(); poly(ctx, [[px, b], [px + lean, b + s * h], [px + w, b]], '#5aa6dc');
  }
  ctx.globalCompositeOperation = 'lighter'; glow(ctx, reach * L, 0, 190 * n * (reach < 1 ? 1 : 0.6 + 0.2 * Math.sin(age * 0.02)), '170,226,255', 0.9 * ctx.globalAlpha);
  ctx.restore();
}

/** Pyre-Weaving through the Tide-Mirror: a rolling bank of steam that fills the whole arena and spreads what light there is. */
function steamveil(m: Mark) {
  const { ctx, x, y, age, left, n } = m; const r = rng(77);
  const a = Math.min(1, age / 700, left / 900); const wide = Math.min(1, 0.25 + age / 1500);
  ctx.save();
  for (let i = 0; i < 15; i++) {
    const row = i / 14; const drift = Math.sin(age * 0.0004 + i * 1.7) * 90 + (i % 2 ? 1 : -1) * age * 0.022; const w = (900 + r() * 700) * n * wide; const h = w * (0.34 + r() * 0.1);
    const px = x + (r() - 0.5) * 1750 * wide + drift; const py = y - 470 * wide * (1 - row) + 70 * row + Math.sin(age * 0.0007 + i) * 22;
    ctx.globalAlpha = a * (0.2 + 0.2 * row); ctx.drawImage(bank(i % 3, STEAM), px - w / 2, py - h * 0.62, w, h);
  }
  ctx.globalCompositeOperation = 'lighter';
  // Fire on one side of the cloud, moonwater on the other.
  glow(ctx, x - 430 * wide, y - 170, 640 * n, '255,150,90', a * 0.24, 0.7); glow(ctx, x + 330 * wide, y - 210, 660 * n, '130,200,255', a * 0.24, 0.7);
  ctx.restore();
}
/** Warm white, shaded blue. */
const STEAM = ['#d3d9e6', '#eef2f8', '#ffffff'];

/** GALE-VECTOR: a hoop of wind that stays where the arrow left it, and turns. `angle` is the way through. */
function windring({ ctx, x, y, k, age, left, n, v }: Mark) {
  const open = 1 - Math.pow(1 - clamp(age / 170), 3); const a = Math.min(1, left / 260); const R = 175 * n * open * (1 + 0.05 * Math.sin(age * 0.02)); const rgb = v.color ?? '92,240,218';
  ctx.save(); ctx.translate(x, y); ctx.rotate(((v.angle ?? 0) * Math.PI) / 180); ctx.scale(0.4, 1); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { ctx.globalAlpha = a * (0.95 - i * 0.28); ctx.strokeStyle = i ? `rgb(${rgb})` : '#f0fffb'; ctx.lineWidth = 9 + i * 11; ctx.beginPath(); ctx.arc(0, 0, R - i * 15, 0, TAU); ctx.stroke(); }
  for (let i = 0; i < 9; i++) { const q = (i / 9) * TAU + age * 0.012; const pts = Array.from({ length: 7 }, (_, j) => { const u = j / 6; const d = R * (1 + u * 0.42); const b = q + u * 0.75; return [Math.cos(b) * d, Math.sin(b) * d]; }); ctx.globalAlpha = a * 0.8; brush(ctx, pts, 15 * n, `rgb(${rgb})`, i); }
  ctx.globalAlpha = 1; glow(ctx, 0, 0, R * 1.9, rgb, a * (0.55 - k * 0.2)); ctx.restore();
}

/** The Sentinel's arm: a petrified root thrown like a rope, far longer than it has any right to be. */
function rootlash(m: Mark) {
  const { ctx, x, y, tx, ty, k, age, n } = m; const r = rng(5 + seedOf(m));
  const out = k < 0.3 ? 1 - Math.pow(1 - k / 0.3, 3) : k < 0.66 ? 1 : 1 - (k - 0.66) / 0.34; if (out <= 0.02) return;
  const L = Math.hypot(tx - x, ty - y) || 1; const nx = -(ty - y) / L; const ny = (tx - x) / L; const N = 20;
  const mid = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; const c = Math.sin(u * Math.PI) * -150 * n * (1.2 - out * 0.7) + Math.sin(u * 14 + age * 0.012) * 15 * u; return [lerp(x, tx, u * out) + nx * c, lerp(y, ty, u * out) + ny * c]; });
  const side = (s: number, q: number) => mid.map(([a, b], i) => { const w = lerp(46, 13, i / N) * n * q * (0.88 + 0.24 * Math.sin(i * 2.7)); return [a + nx * s * w, b + ny * s * w]; });
  poly(ctx, [...side(-1, 1.22), ...side(1, 1.22).reverse()], '#070406'); poly(ctx, [...side(-1, 1), ...side(1, 1).reverse()], '#3b2c36'); poly(ctx, [...side(-1, 0.9), ...[...mid].reverse()], '#6a5058');
  for (let i = 2; i < N; i += 2) { const [a, b] = mid[i]; const s = r() > 0.5 ? 1 : -1; const w = lerp(46, 13, i / N) * n; poly(ctx, [[a + nx * s * w * 0.8 - ny * -12, b + ny * s * w * 0.8], [a + nx * s * w * 2, b + ny * s * w * 2], [a + nx * s * w * 0.8 + ny * 16, b + ny * s * w * 0.8 - nx * 16]], '#4d3a44'); ctx.strokeStyle = '#070406'; ctx.lineWidth = 4; ctx.stroke(); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; brush(ctx, mid, 15 * n, '#ffb43c', 3); const [hx, hy] = mid[N]; glow(ctx, hx, hy, 130 * n, '255,180,70', 0.8); ctx.restore();
}

/** Light that has been through a prism, or a spell sent back where it came from. Without a colour it is every colour. */
const SPECTRUM = ['255,60,90', '255,170,60', '255,250,140', '90,250,160', '80,170,255', '190,110,255'];
function beam(m: Mark) {
  const { ctx, x, y, tx, ty, k, age, left, n, v } = m;
  const out = clamp(age / 90); const a = Math.min(1, left / 160); const ang = Math.atan2(ty - y, tx - x); const L = Math.hypot(tx - x, ty - y) * out; const pulse = 1 + Math.sin(age * 0.06) * 0.12; const w = 46 * n * pulse;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalCompositeOperation = 'lighter';
  const bands = v.color ? [v.color, v.color, v.color] : SPECTRUM;
  bands.forEach((rgb, i) => { const q = (i / (bands.length - 1) - 0.5) * 2; ctx.globalAlpha = a * 0.62; poly(ctx, [[0, q * w * 0.3], [L, q * w * 0.95 - w * 0.34], [L, q * w * 0.95 + w * 0.34], [0, q * w * 0.3 + 6]], `rgb(${rgb})`); });
  ctx.globalAlpha = a; poly(ctx, [[0, -w * 0.12], [L, -w * 0.4], [L + w * 0.5, 0], [L, w * 0.4], [0, w * 0.12]], '#fff');
  for (let i = 0; i < 7; i++) { const u = (i / 7 + age * 0.004) % 1; okir(ctx, u * L, (i % 2 ? 1 : -1) * w * 0.5, 0.2, 70 * n, i % 2 ? 1 : -1, [`rgb(${bands[i % bands.length]})`, '#fff'], 0, 2); }
  glow(ctx, L, 0, 210 * n * (1 - k * 0.3), v.color ?? '255,244,255', a); glow(ctx, 0, 0, 130 * n, v.color ?? '255,244,255', a);
  ctx.restore();
}

/** HUWAD NA TANGHALING-TAPAT: a sun made by hand, with a crust that turns and prominences that do not. */
function sun(m: Mark) {
  const { ctx, x, y, tx, ty, k, age, left, n, v } = m; const false_ = v.kingdom === 'falseSun' || !v.kingdom;
  const go = v.to ? clamp((k - 0.35) / 0.65) : 0; const px = lerp(x, tx, go * go); const py = lerp(y, ty, go * go); const a = Math.min(1, left / 120); const r = 130 * n * (1 - Math.pow(1 - clamp(age / 600), 3)) * (1 + 0.04 * Math.sin(age * 0.02));
  const tones = false_ ? ['#5c0f7a', '#e0305a', '#ffd9ff'] : ['#b3360f', '#ff9a2e', '#fff3bd'];
  ctx.save(); ctx.translate(px, py); ctx.globalAlpha = a;
  for (let i = 0; i < 14; i++) { const q = (i / 14) * TAU + age * 0.0011; okir(ctx, Math.cos(q) * r * 0.82, Math.sin(q) * r * 0.82, q + 0.5, r * (0.7 + 0.25 * Math.sin(age * 0.009 + i * 2)), i % 2 ? 1 : -1, tones, 5, i); }
  const g = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r); g.addColorStop(0, '#fff'); g.addColorStop(0.5, false_ ? '#ffc4d8' : '#ffe8a0'); g.addColorStop(1, false_ ? '#c02060' : '#ff8420'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.globalCompositeOperation = 'lighter'; glow(ctx, 0, 0, r * 3.2, false_ ? '220,60,190' : '255,150,60', a * 0.8); ctx.restore();
  if (r > 60) mandala(ctx, px, py, r * 1.9, false_ ? 'falseSun' : 'fire', age, a * 0.8);
}

/** Blossom, leaf-ember or chrome glass coming down out of the high dark, each on its own swing. */
function petals(m: Mark) {
  const { ctx, x, y, age, left, n, v } = m; const r = rng(31); const a = Math.min(1, age / 200, left / 500); const rgb = v.color ?? '120,250,150';
  ctx.save();
  for (let i = 0; i < 46 * n; i++) {
    const fall = 0.05 + r() * 0.11; const px = x + (r() - 0.5) * 1500 + Math.sin(age * 0.0016 + i * 1.9) * 46; const h = r() * 900; const py = y - 460 + ((h + age * fall) % 960); const s = 6 + r() * 13; const q = age * 0.002 * (i % 2 ? 1 : -1) + i;
    ctx.save(); ctx.translate(px, py); ctx.rotate(q); ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(age * 0.003 + i))); ctx.globalAlpha = a * 0.95; ctx.fillStyle = i % 4 ? `rgb(${rgb})` : '#fffbe0'; ctx.beginPath(); ctx.moveTo(-s, 0); ctx.quadraticCurveTo(0, -s * 0.9, s, 0); ctx.quadraticCurveTo(0, s * 0.6, -s, 0); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}

/** BLIZZARD-SPLIT. Every flake within 220 px hangs dead still for 90 ms, and then leaves along the cut. */
const FROZEN = 90;
function snowsplit(m: Mark) {
  const { ctx, x, y, age, left, n, v } = m; const r = rng(seedOf(m) + 5); const dir = ((v.angle ?? 0) * Math.PI) / 180; const go = Math.max(0, age - FROZEN); const e = 1 - Math.exp(-go / 210); const a = Math.min(1, left / 260);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 90 * n; i++) {
    const q = r() * TAU; const d = Math.sqrt(r()) * 220; const s = 3 + r() * 7; const speed = 420 + r() * 1100; const out = q + Math.atan2(Math.sin(dir - q), Math.cos(dir - q)) * (0.55 + r() * 0.4);
    const px = x + Math.cos(q) * d + Math.cos(out) * speed * e; const py = y + Math.sin(q) * d + Math.sin(out) * speed * e; const len = go ? 120 * Math.exp(-go / 190) : 0;
    ctx.globalAlpha = a; ctx.strokeStyle = i % 5 ? '#ffffff' : v.color ? `rgb(${v.color})` : '#ffe2a0'; ctx.lineWidth = s; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - Math.cos(out) * len, py - Math.sin(out) * len + 0.1); ctx.stroke();
  }
  // The edge of the still air, seen for exactly as long as it lasts, and the ring it becomes.
  ctx.globalAlpha = a * (go ? Math.exp(-go / 160) : 0.9); ctx.strokeStyle = '#f4f8ff'; ctx.lineWidth = go ? 26 * Math.exp(-go / 120) + 2 : 5; ctx.beginPath(); ctx.ellipse(x + Math.cos(dir) * 300 * e, y + Math.sin(dir) * 300 * e, 220 + 760 * e, 220 + 420 * e, dir, 0, TAU); ctx.stroke();
  ctx.restore();
}
/** An iron glove, thrown like a hammer, turning over as it goes. */
function gauntlet({ ctx, x, y, tx, ty, k, age, n }: Mark) {
  const px = lerp(x, tx, k); const py = lerp(y, ty, k) - Math.sin(k * Math.PI) * 60;
  ctx.save(); ctx.lineJoin = 'round'; for (let i = 4; i >= 0; i--) { const u = Math.max(0, k - i * 0.05); ctx.save(); ctx.globalAlpha = i ? 0.22 - i * 0.04 : 1; ctx.translate(lerp(x, tx, u), i ? lerp(y, ty, u) - Math.sin(u * Math.PI) * 60 : py); ctx.rotate(age * 0.03 - i * 0.4); ctx.scale(n, n); ctx.strokeStyle = '#0a0a12'; ctx.lineWidth = 6; poly(ctx, [[-20, 44], [-30, -8], [-26, -44], [22, -48], [34, -14], [20, 44]], '#6d7689'); ctx.stroke(); poly(ctx, [[2, 44], [6, -46], [22, -48], [34, -14], [20, 44]], '#d7deea'); poly(ctx, [[-30, -8], [-26, -44], [22, -48], [34, -14]], '#aeb8ca'); ctx.stroke(); for (const q of [-14, 2, 16]) { ctx.beginPath(); ctx.moveTo(q, -46); ctx.lineTo(q + 2, -16); ctx.stroke(); } ctx.restore(); }
  ctx.restore(); glow(ctx, px, py, 70 * n, '210,226,255', 0.4);
}

export const PAINTED: Partial<Record<VfxId, (m: Mark) => void>> = { ripple, heatdraw, frostcreep, steamveil, windring, rootlash, beam, sun, petals, snowsplit, gauntlet };
