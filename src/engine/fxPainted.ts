import type { VfxCue, VfxId } from '../types/episode';
import { bank } from './dawnPlaces';
import { TAU, clamp, lerp, rng } from './math';
import { mandala } from './MagicCircleRenderer';
import { brush, glow, okir, poly, type Ctx, tongsArt } from './paint';

/**
 * PAINTED EFFECTS
 * Drawn whole from their own age, with no particles to remember, so a paused or
 * rewound shot shows the same picture. `k` runs 0..1 over the cue.
 */
interface Mark { ctx: Ctx; x: number; y: number; tx: number; ty: number; k: number; age: number; left: number; n: number; v: VfxCue; warp: (x: number, y: number, z?: number) => [x: number, y: number, k: number]; anchors: Map<string, [number, number]> }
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
  for (let i = 0; i < 3; i++) { ctx.globalAlpha = a * (0.95 - i * 0.28); ctx.strokeStyle = i ? `rgb(${rgb})` : '#f0fffb'; ctx.lineWidth = 9 + i * 11; ctx.beginPath(); ctx.arc(0, 0, Math.max(0, R - i * 15), 0, TAU); ctx.stroke(); }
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

const FLAME = ['#c2230f', '#ff7418', '#ffd45e'];
/** A smooth way through every point. */
function along(way: number[][], u: number): number[] {
  const n = way.length - 1; const q = clamp(u) * n; const i = Math.min(n - 1, Math.floor(q)); const t = q - i;
  const [a, b, c, d] = [way[Math.max(0, i - 1)], way[i], way[i + 1], way[Math.min(n, i + 2)]];
  return b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t));
}
/**
 * APOY-ULUPONG. The flame leaves the blade and is a serpent: a crowned head on a
 * river of carved scales, with fire for a mane. It flies its way once and is gone.
 */
function serpent(m: Mark): [number, number] | void {
  const { ctx, k, age, left, n, v, warp } = m; const way = v.way; if (!way) return;
  const head = clamp(k * 1.18); const long = 0.62; const tail = Math.max(0, head - long * clamp(k * 5));
  const N = 46; const live = Math.min(1, age / 160, left / 190);
  const pts = Array.from({ length: N + 1 }, (_, i) => {
    const u = lerp(tail, head, i / N); const p = along(way, u); const swim = Math.sin(i * 0.42 - age * 0.011) * 24 * (1 - i / N * 0.5);
    const [x, y, s] = warp(p[0], p[1] + swim, p[2]); return [x, y, s];
  });
  const girth = (i: number) => { const u = i / N; return 62 * n * pts[i][2] * Math.min(1, u * 2.6 + 0.05) * (0.82 + 0.18 * Math.sin(i * 0.9 - age * 0.02)) * (u > 0.93 ? 0.86 : 1); };
  const nrm = pts.map((_, i) => { const a = pts[Math.max(0, i - 1)]; const b = pts[Math.min(N, i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  const hide = (q: number, o = 0) => [...pts.map((p, i) => [p[0] + nrm[i][0] * girth(i) * (q + o), p[1] + nrm[i][1] * girth(i) * (q + o)]), ...pts.map((p, i) => [p[0] - nrm[i][0] * girth(i) * (q - o), p[1] - nrm[i][1] * girth(i) * (q - o)]).reverse()];
  const [hx, hy, hs] = pts[N]; const back = pts[N - 3]; const dir = Math.atan2(hy - back[1], hx - back[0]); const up = Math.cos(dir) >= 0 ? 1 : -1;
  ctx.save(); ctx.globalAlpha = live; ctx.lineJoin = 'round';
  // The mane streams off its back, behind the scales.
  for (let i = 4; i < N; i += 2) { const s = -up; const g = girth(i); const a = Math.atan2(nrm[i][1] * s, nrm[i][0] * s) + up * 0.75; okir(ctx, pts[i][0] + nrm[i][0] * s * g * 0.8, pts[i][1] + nrm[i][1] * s * g * 0.8, a + Math.sin(age * 0.012 + i) * 0.25, g * (1.9 + 0.5 * Math.sin(age * 0.017 + i * 1.7)), up > 0 ? 1 : -1, FLAME, 5, i, '#1d0405'); }
  poly(ctx, hide(1.14), '#1d0405'); poly(ctx, hide(1), '#c2230f'); poly(ctx, hide(0.7, up * 0.22), '#ff7418'); poly(ctx, hide(0.34, up * 0.5), '#ffd45e');
  // Scales: one carved crescent after another.
  ctx.strokeStyle = 'rgba(60,6,4,.75)'; for (let i = 3; i < N - 1; i++) { const g = girth(i); const a = Math.atan2(nrm[i][1], nrm[i][0]); ctx.lineWidth = Math.max(1.5, g * 0.07); for (const q of [-0.45, 0.1]) { ctx.beginPath(); ctx.arc(pts[i][0] + nrm[i][0] * g * q * -up, pts[i][1] + nrm[i][1] * g * q * -up, g * 0.34, a - 1.4 + (up > 0 ? Math.PI / 2 : -Math.PI / 2), a + 1.4 + (up > 0 ? Math.PI / 2 : -Math.PI / 2)); ctx.stroke(); } }
  // The head.
  const S = 1.42 * n * hs; const gape = 0.16 + 0.3 * clamp((k - 0.35) * 3) + Math.sin(age * 0.02) * 0.04;
  ctx.translate(hx, hy); ctx.rotate(dir); ctx.scale(S, S * up);
  for (const [a, l, q] of [[-2.55, 150, 0], [-2.9, 175, 1], [2.85, 130, 2], [-2.2, 120, 3]] as const) okir(ctx, -20, a < 0 ? -34 : 26, a + Math.sin(age * 0.013 + q) * 0.12, l, a < 0 ? 1 : -1, FLAME, 5, q, '#1d0405');
  const plate = (p: number[][], fill: string, ink = 6) => { poly(ctx, p, fill); ctx.strokeStyle = '#1d0405'; ctx.lineWidth = ink; ctx.stroke(); };
  ctx.save(); ctx.rotate(gape); plate([[-46, 20], [30, 16], [118, 26], [134, 12], [120, 46], [40, 62], [-34, 54]], '#a01a0c'); poly(ctx, [[-20, 26], [100, 30], [40, 44]], '#ffd45e'); for (const x of [46, 74, 102]) plate([[x - 8, 24], [x, -6], [x + 8, 25]], '#fff6dc', 3); ctx.restore();
  ctx.save(); ctx.rotate(-gape * 0.55);
  plate([[-66, 26], [-60, -44], [-4, -66], [54, -44], [96, -34], [146, -20], [150, 6], [128, 14], [30, 14]], '#c2230f'); poly(ctx, [[-50, -34], [-4, -56], [54, -36], [138, -14], [60, -14], [-20, -18]], '#ff7418'); poly(ctx, [[-30, -40], [0, -50], [46, -34], [0, -34]], '#ffd45e');
  for (const x of [56, 86, 126]) plate([[x - 9, 12], [x, x > 100 ? 52 : 40], [x + 9, 12]], '#fff6dc', 3);
  plate([[4, -38], [44, -28], [20, -14]], '#fffbe6', 5); poly(ctx, [[20, -34], [27, -31], [22, -17]], '#1d0405');
  // Horns, and a crown of three points.
  for (const [x, h, l] of [[-46, 78, -60], [-22, 96, -40], [4, 70, -16]]) plate([[x - 12, -46], [x + l, -46 - h], [x + 14, -56]], '#ffd45e', 5);
  ctx.restore(); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, hx, hy, 420 * n * hs, '255,120,40', live * 0.55); for (let i = 6; i < N; i += 8) glow(ctx, pts[i][0], pts[i][1], 230 * n * pts[i][2], '255,90,30', live * 0.32); ctx.restore();
  return [hx, hy];
}

/** KORONANG APOY. What Alab believes he is: a crowned giant of fire that stands up behind him, in a ring of flame. */
function colossus(m: Mark): [number, number] | void {
  const { ctx, x, y, age, left, n, v } = m; const rise = 1 - Math.pow(1 - clamp(age / 1300), 3); const go = v.hold ? 1 : clamp(left / 420); const S = n * 1.55 * (0.35 + 0.65 * rise) * (0.25 + 0.75 * go);
  const sway = Math.sin(age * 0.0021) * 0.02;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = Math.min(1, age / 260) * go;
  ctx.globalCompositeOperation = 'lighter'; glow(ctx, 0, -520 * S, 980 * S, '255,70,24', 0.62 * go * rise); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = Math.min(1, age / 260) * go;
  ctx.scale(S, S); ctx.rotate(sway); ctx.lineJoin = 'round';
  const lick = (px: number, py: number, a: number, s: number, h: 1 | -1, i: number) => okir(ctx, px, py, a + Math.sin(age * 0.009 + i * 1.9) * 0.16, s * (0.9 + 0.16 * Math.sin(age * 0.013 + i)), h, FLAME, 5, i, '#1d0405');
  const plate = (p: number[][], fill: string, ink = 9) => { poly(ctx, p, fill); if (ink) { ctx.strokeStyle = '#1d0405'; ctx.lineWidth = ink; ctx.stroke(); } };
  // The ring on the floor, its far half.
  for (let i = 0; i < 15; i++) { const a = Math.PI + (i / 14) * Math.PI; lick(Math.cos(a) * 420, Math.sin(a) * 70, -Math.PI / 2 + Math.cos(a) * 0.4, 190, i % 2 ? 1 : -1, i); }
  const arm = clamp((age - 700) / 700); const reach = 1 - Math.pow(1 - arm, 3);
  const blaze = ctx.createRadialGradient(0, -560, 30, 0, -520, 520); blaze.addColorStop(0, '#fff3b8'); blaze.addColorStop(0.16, '#ffc648'); blaze.addColorStop(0.42, '#ff6a14'); blaze.addColorStop(0.78, '#b81c0a'); blaze.addColorStop(1, '#5c0a08');
  /** A closed shape with every corner rounded off. */
  const soft = (p: number[][], fill: string | CanvasGradient, ink = 9) => {
    ctx.beginPath(); p.forEach((q, i) => { const w = p[(i + 1) % p.length]; const mx = (q[0] + w[0]) / 2; const my = (q[1] + w[1]) / 2; if (!i) { const l = p[p.length - 1]; ctx.moveTo((l[0] + q[0]) / 2, (l[1] + q[1]) / 2); } ctx.quadraticCurveTo(q[0], q[1], mx, my); });
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (ink) { ctx.strokeStyle = '#1d0405'; ctx.lineWidth = ink; ctx.stroke(); }
  };
  // A cloak of flame on either side, longest at the shoulders.
  for (let q = 5; q >= 0; q--) for (const s of [-1, 1] as const) lick(s * (96 + q * 34), -70 - q * 104, -Math.PI / 2 + s * (0.55 + q * 0.09), 330 + q * 22, s, q * 2 + (s > 0 ? 1 : 0));
  // The arms: one holds the ring of fire down, the other lifts the blade.
  soft([[-150, -650], [-262, -640], [-352, -520], [-400, -372], [-372, -330], [-318, -350], [-262, -470], [-150, -540]], blaze); lick(-384, -350, 2.2, 150, -1, 61); lick(-350, -340, 1.7, 130, 1, 62);
  const hx = 340 + reach * 46; const hy = -430 - reach * 420;
  soft([[140, -660], [260, -670], [hx - 10, lerp(-560, -640, reach)], [hx + 46, hy - 6], [hx + 6, hy - 44], [hx - 42, hy], [lerp(270, 296, reach), lerp(-470, -580, reach)], [150, -530]], blaze);
  if (reach > 0.02) {
    ctx.save(); ctx.translate(hx, hy - 20); ctx.rotate(0.2 - reach * 0.12);
    for (let i = 0; i < 6; i++) lick(i % 2 ? 26 : -26, -90 - i * 74 * reach, -Math.PI / 2 + (i % 2 ? 0.5 : -0.5), 150, i % 2 ? 1 : -1, 70 + i);
    soft([[-30, 30], [-44, -160 * reach], [-30, -380 * reach], [26, -560 * reach], [40, -360 * reach], [34, -120 * reach], [26, 30]], '#ff7418', 8); soft([[-8, 10], [-16, -180 * reach], [12, -500 * reach], [16, -160 * reach], [10, 10]], '#fff3b8', 0);
    ctx.restore();
  }
  // The trunk is fire all the way through: broad above, and nothing but tongues below.
  soft([[-214, -640], [-120, -716], [0, -700], [120, -716], [214, -640], [188, -470], [120, -330], [150, -120], [60, -20], [0, -70], [-60, -20], [-150, -120], [-120, -330], [-188, -470]], blaze);
  for (let row = 0; row < 5; row++) for (let i = 0; i < 5 - (row > 2 ? 1 : 0); i++) { const n0 = 5 - (row > 2 ? 1 : 0); const q = i - (n0 - 1) / 2; lick(q * (66 - row * 5), -420 + row * 78 - Math.abs(q) * 26, -Math.PI / 2 + q * 0.34, 132 - row * 6, q < 0 ? -1 : 1, 80 + row * 7 + i); }
  for (const s of [-1, 1] as const) for (let i = 0; i < 3; i++) lick(s * (128 + i * 34), -650 + i * 16, -Math.PI / 2 + s * (0.35 + i * 0.35), 190 - i * 14, s, 120 + i);
  // The face: a carved war mask, lit from inside.
  for (let i = -3; i <= 3; i++) lick(i * 30, -690, Math.PI / 2 - i * 0.24, 150 - Math.abs(i) * 12, i < 0 ? 1 : -1, 130 + i);
  soft([[-84, -900], [0, -928], [84, -900], [92, -800], [60, -712], [0, -668], [-60, -712], [-92, -800]], '#7c1009'); soft([[-54, -880], [0, -900], [54, -880], [40, -800], [0, -760], [-40, -800]], '#b8240c', 0);
  for (const s of [-1, 1]) { plate([[s * 78, -868], [s * 16, -826], [s * 12, -806], [s * 74, -838]], '#3a0605', 0); plate([[s * 68, -826], [s * 18, -800], [s * 30, -784], [s * 62, -796]], '#fffbe0', 0); plate([[s * 46, -716], [s * 34, -756], [s * 24, -714]], '#fff3d0', 4); }
  plate([[0, -808], [-14, -764], [14, -764]], '#3a0605', 0); plate([[-52, -742], [0, -726], [52, -742], [30, -700], [-30, -700]], '#ffd45e', 5);
  // The crown.
  for (const [q, h] of [[-3, 96], [3, 96], [-2, 150], [2, 150], [-1, 190], [1, 190], [0, 250]] as const) { lick(q * 28, -900 - h * 0.5, -Math.PI / 2 + q * 0.16, h * 0.95, q < 0 ? -1 : 1, 140 + q); plate([[q * 29 - 18, -886], [q * 38, -900 - h], [q * 29 + 18, -886]], q % 2 ? '#ff9a2a' : '#ffd45e', 6); }
  soft([[-104, -906], [0, -936], [104, -906], [100, -870], [0, -898], [-100, -870]], '#ffd45e', 7);
  ctx.restore();
  return [x, y - 560 * S];
}

/** The wrapped sword drinks. Fire bends towards it, thins, and is blue before it arrives. */
function siphon(m: Mark): [number, number] | void {
  const { ctx, x, y, tx, ty, age, left, n } = m; const r = rng(41); const a = Math.min(1, age / 300, left / 300); const L = Math.hypot(tx - x, ty - y) || 1; const nx = -(ty - y) / L; const ny = (tx - x) / L;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 15; i++) {
    const bow = (r() - 0.5) * 420; const w = (7 + r() * 13) * n; const far = 0.75 + r() * 0.5; const head = (age * 0.00085 + r()) % 1; const tail = Math.max(0, head - 0.34);
    const at = (u: number): number[] => { const e = u * u * (3 - 2 * u); const c = Math.sin(e * Math.PI) * bow + Math.sin(e * 9 + age * 0.006 + i) * 12 * (1 - e); return [lerp(tx, x, 1 - far + far * e) + nx * c, lerp(ty, y, 1 - far + far * e) + ny * c]; };
    const blue = clamp((head - 0.42) * 4); const pts = Array.from({ length: 11 }, (_, q) => at(lerp(tail, head, q / 10)));
    ctx.globalAlpha = a * Math.sin(head * Math.PI) * 0.95; brush(ctx, pts, w * 2.2, blue > 0.5 ? '#1f5fd0' : '#e8420f', i); brush(ctx, pts, w, blue > 0.5 ? '#c4ecff' : '#ffd77a', i);
  }
  const beat = 0.7 + 0.3 * Math.pow(Math.sin(age * 0.0042), 2); glow(ctx, x, y, 210 * n * beat, '70,150,255', a * 0.9); glow(ctx, x, y, 70 * n, '224,246,255', a * beat);
  ctx.restore();
  return [x, y];
}

/** Power given: a braided stream leaves each open palm, crosses over, and is folded into whatever it is for. */
function bestow(m: Mark): [number, number] | void {
  const { ctx, x, y, age, left, n, v, anchors } = m; const who = typeof v.to === 'string' ? v.to.split('.')[0] : 'tala'; const palms = [anchors.get(`${who}.hand`), anchors.get(`${who}.handB`)];
  const a = Math.min(1, age / 350, left / 350); const go = clamp(age / 620); const rgb = v.color ?? '255,80,56';
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  palms.forEach((p, h) => {
    if (!p) return; const L = Math.hypot(x - p[0], y - p[1]) || 1; const nx = -(y - p[1]) / L; const ny = (x - p[0]) / L; const amp = Math.min(46, L * 0.16) * n;
    const at = (u: number, ph: number, k = 1): number[] => { const c = Math.sin(u * Math.PI) * Math.sin(u * 7.5 - age * 0.0062 + ph) * amp * k; return [lerp(p[0], x, u) + nx * c, lerp(p[1], y, u) + ny * c]; };
    for (let q = 0; q < 3; q++) {
      const pts = Array.from({ length: 22 }, (_, i) => at((i / 21) * go, h * 3.1 + q * 2.1)); const w = (q ? 6 : 11) * n;
      ctx.globalAlpha = a * (q ? 0.6 : 0.9); brush(ctx, pts, w * 2.4, `rgb(${rgb})`, q); brush(ctx, pts, w, q ? '#ffc46a' : '#fff0c8', q);
    }
    // Sparks of it, carried along.
    for (let i = 0; i < 9; i++) { const u = (age * 0.0011 + i / 9) % 1; if (u > go) continue; const s = at(u, i * 1.7, 1.7); ctx.globalAlpha = a * Math.sin(u * Math.PI); glow(ctx, s[0], s[1], 15 * n, '255,226,150', 1); }
    ctx.globalAlpha = a; glow(ctx, p[0], p[1], (74 + 10 * Math.sin(age * 0.011 + h)) * n, rgb, 0.95); glow(ctx, p[0], p[1], 26 * n, '255,246,220', 1);
  });
  if (go >= 1) { const b = 0.75 + 0.25 * Math.sin(age * 0.009); ctx.globalAlpha = a; glow(ctx, x, y, 170 * n * b, rgb, 0.85); glow(ctx, x, y, 58 * n, '255,240,200', b); }
  ctx.restore();
  return [x, y];
}

/** One blue spark, let go by the sword: down the arm, into the hammer. */
function bluevein(m: Mark): [number, number] | void {
  const { ctx, x, y, age, left, n, v, anchors } = m; const who = typeof v.at === 'string' ? v.at.split('.')[0] : 'kaelen'; const hand = anchors.get(`${who}.hand`); const tip = anchors.get(`${who}.tip`); if (!hand || !tip) return;
  const mid = [(x + hand[0]) / 2 + (hand[1] - y) * 0.16, (y + hand[1]) / 2 - (hand[0] - x) * 0.12]; const way = [[x + 6, y - 60], [x, y], mid, hand, tip]; const go = clamp(age / 1000); const a = Math.min(1, left / 200);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let q = 0; q < 3; q++) {
    const r = rng(Math.floor(age / 55) * 7 + q); const pts = Array.from({ length: 25 }, (_, i) => { const u = (i / 24) * go; const p = along(way, u); const j = (q ? 26 : 11) * n; return [p[0] + (r() - 0.5) * j, p[1] + (r() - 0.5) * j]; });
    ctx.globalAlpha = a * (q ? 0.55 : 1); brush(ctx, pts, (q ? 6 : 17) * n, '#2f7dff', q); if (!q) brush(ctx, pts, 7 * n, '#eafaff', q);
  }
  const [hx, hy] = along(way, go); glow(ctx, hx, hy, (150 + 60 * Math.sin(age * 0.03)) * n, '90,170,255', a); glow(ctx, hx, hy, 48 * n, '240,252,255', a);
  if (go >= 1) glow(ctx, (hand[0] + tip[0]) / 2, (hand[1] + tip[1]) / 2, 190 * n, '70,150,255', a * 0.8);
  ctx.restore();
  return [hx, hy];
}

/** Something heavy, thrown end over end, with the marks of its own turning behind it. */
function thrown({ ctx, x, y, tx, ty, k, n }: Mark) {
  for (let i = 4; i >= 0; i--) {
    const u = k - i * 0.045; if (u < 0) continue;
    ctx.save(); ctx.globalAlpha = i ? 0.26 - i * 0.05 : 1; ctx.translate(x + (tx - x) * u, y + (ty - y) * u - Math.sin(u * Math.PI) * 60); ctx.rotate(u * 13 - 0.6); tongsArt(ctx, 1.05 * n); ctx.restore();
  }
}

export const PAINTED: Partial<Record<VfxId, (m: Mark) => [number, number] | void>> = { ripple, heatdraw, frostcreep, steamveil, windring, rootlash, beam, sun, petals, snowsplit, gauntlet, serpent, colossus, siphon, bluevein, thrown, bestow };
