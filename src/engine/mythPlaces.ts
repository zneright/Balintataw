import type { BackdropId } from '../types/episode';
import { rope } from '../physics/rigging';
import { onStage, type Space } from './CameraStage';
import { bank, panorama, range } from './dawnPlaces';
import { mandala } from './MagicCircleRenderer';
import { TAU, clamp, lerp, rng } from './math';
import { brush, disc, glow, okir, poly, vgrad, withDepth, type Ctx } from './paint';
import { ORB, root, skyfall, throne } from './places2';
import { clouds, smokePlume, type Painter, type Shot } from './scenery';
import { bolt, crest } from './skyPlaces';
import { bitmap, box, lensOf, lit, slabs, type RGB } from './stagePlaces';
import { inOrder, rock, spot, wipe, type Thing } from './underPlaces';

/**
 * THE NORTH, THE FOREST AND THE SERPENT
 * Every place of Arcs 3 and 4. Built in perspective like the others: x across,
 * h up, z away from the line the actors stand on.
 */
const INK = '#070406';
type V3 = [number, number, number];
const wrap = (v: number, n: number) => ((v % n) + n) % n;
export const since = (at: number | undefined, elapsed: number) => (at === undefined ? -1 : at < 0 ? 1e6 : elapsed - at);
export const done = (at: number | undefined, elapsed: number, dur: number) => clamp(since(at, elapsed) / dur);

/** A broad shelf of rock with a broken edge and the drop under it. */
function shelf(sp: Space, o: { rx: number; rz: number; cz?: number; top: string; side: [string, string]; seed: number; deep?: number }) {
  const { ctx } = sp; const n = 26; const cz = o.cz ?? 60;
  if (sp.edgeOn) { ctx.fillStyle = o.top; ctx.fillRect(-1400, 846, 4400, 26); ctx.fillStyle = o.side[1]; ctx.fillRect(-1400, 872, 4400, 700); return; }
  const edge = Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * TAU; const d = 1 + 0.13 * Math.sin(i * 4.7 + o.seed); return [800 + Math.cos(a) * o.rx * d, 0, cz + Math.sin(a) * o.rz * d]; });
  const h = o.deep ?? 190;
  for (let i = 0; i < n; i++) { const a = edge[i]; const b = edge[(i + 1) % n]; if (sp.v(a[0], a[2])[1] < 0 && sp.p(...a)[0] > sp.p(...b)[0]) sp.face([a, b, [b[0], -h - ((i * 53) % 150), b[2] + 40], [a[0], -h - (((i + n - 1) * 53) % 150), a[2] + 40]], o.side[i % 2], 4); }
  sp.face(edge, o.top, 7);
}
/** Slow far things: islands, ships, banks of cloud on a ring round the stage. */
export const ringOf = (n: number, d: number, vary: number, turn: number, make: (i: number, x: number, z: number) => () => void, near = 500): Thing[] =>
  Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + turn; const r = d + (i % 3) * vary; const x = 800 + Math.cos(a) * r; const z = Math.sin(a) * r; return { x, z, near, draw: make(i, x, z) }; });
export const cloudBank = (sp: Space, i: number, x: number, z: number, h: number, tones: string[], k = 2, a = 1) => () => { const [px, py] = sp.p(x, h, z); const q = sp.s(z, x) * k; sp.ctx.globalAlpha *= a; sp.ctx.drawImage(bank(i % 3, tones), px - 850 * q, py - 420 * q, 1700 * q, 620 * q); };
/** A golden chain as thick as a house, link by link. */
export function greatChain(ctx: Ctx, from: number[], to: number[], w: number, sag: number, t: number, live = true, tones = ['#9a6a22', '#e0a83e', '#fff0bc']) {
  const pts = rope([from[0], from[1]], [to[0], to[1]], t, { sag: Math.hypot(to[0] - from[0], to[1] - from[1]) * sag, wind: 0.3, n: 26 });
  for (let i = 0; i < pts.length - 1; i++) {
    const [x, y] = pts[i]; const [bx, by] = pts[i + 1]; const L = Math.hypot(bx - x, by - y);
    ctx.save(); ctx.translate((x + bx) / 2, (y + by) / 2); ctx.rotate(Math.atan2(by - y, bx - x)); ctx.scale(1, i % 2 ? 0.45 : 1);
    ctx.lineWidth = w * 0.62; ctx.strokeStyle = INK; ctx.beginPath(); ctx.ellipse(0, 0, L * 0.74, w * 0.72, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = w * 0.4; ctx.strokeStyle = i % 2 ? tones[0] : tones[1]; ctx.stroke(); ctx.lineWidth = w * 0.1; ctx.strokeStyle = tones[2]; ctx.beginPath(); ctx.ellipse(0, -w * 0.08, L * 0.74, w * 0.72, 0, Math.PI, TAU); ctx.stroke();
    ctx.restore();
  }
  if (live) lit(ctx, () => { for (let i = 0; i < 3; i++) { const p = pts[Math.floor(wrap(t * 0.0006 + i / 3, 1) * (pts.length - 1))]; glow(ctx, p[0], p[1], w * 3.4, '255,190,80', 0.8); } });
}
/** Snow driven across the lens, or hanging in it. */
export const snow = (amount: number) => ({ ctx, cam, time: t, spec, elapsed }: Shot) => {
  const still = spec.stillAt !== undefined && since(spec.stillAt, elapsed) >= 0; const T = still ? 5000 : t;
  withDepth(ctx, cam, 1.1, () => { ctx.lineCap = 'round'; for (const [n, r, v, a] of [[90, 2.6, 0.9, 0.7], [44, 5, 1.5, 0.75], [12, 11, 2.3, 0.5]]) { ctx.strokeStyle = ctx.fillStyle = `rgba(236,244,255,${a})`; for (let i = 0; i < n * amount; i++) { const x = wrap(i * 311.7 - T * v, 2300) - 350; const y = wrap(i * 197.3 + T * v * 0.28, 1300) - 200; if (still) { ctx.beginPath(); ctx.arc(x, y, r * 1.1, 0, TAU); ctx.fill(); } else { ctx.lineWidth = r; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + r * 7 * v, y - r * 1.8 * v); ctx.stroke(); } } } });
};

/* ================================================ ARC 3 ================= */
/* ------------------------------------------------ the Silver Blood-Loom --- */
const loomWall = (i: number) => bitmap(`loom${i % 4}`, 520, 900, (c) => {
  c.fillStyle = vgrad(c, 0, 900, [[0, '#141a2c'], [0.6, '#2a3450'], [1, '#56678c']]); c.fillRect(0, 0, 520, 900);
  // Gothic glass between two ribs of silver.
  const arch = (k: number) => { c.beginPath(); c.moveTo(260 - 170 * k, 860); c.lineTo(260 - 170 * k, 330); c.quadraticCurveTo(260 - 150 * k, 120, 260, 60 + 60 * (1 - k)); c.quadraticCurveTo(260 + 150 * k, 120, 260 + 170 * k, 330); c.lineTo(260 + 170 * k, 860); c.closePath(); };
  arch(1); c.fillStyle = INK; c.fill(); arch(0.92); c.fillStyle = vgrad(c, 100, 860, [[0, '#d9ecff'], [0.4, '#7fa6dc'], [1, i % 2 ? '#6a4a9c' : '#3a5a94']]); c.fill();
  c.save(); c.clip(); c.strokeStyle = INK; c.lineWidth = 7; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(90, 120 + k * 92); c.lineTo(430, 190 + k * 92 - (k % 2) * 140); c.stroke(); } c.beginPath(); c.arc(260, 330, 92, 0, TAU); c.fillStyle = '#eef6ff'; c.fill(); c.stroke(); for (let k = 0; k < 6; k++) okir(c, 260, 330, (k / 6) * TAU, 96, 1, ['#6f8fc4', '#dfeeff'], 4, 1); c.restore();
  for (const x of [22, 498]) { c.fillStyle = INK; c.fillRect(x - 26, 0, 52, 900); c.fillStyle = '#8795b4'; c.fillRect(x - 19, 0, 38, 900); c.fillStyle = '#e2ebfa'; c.fillRect(x - 19, 0, 9, 900); }
});
function loom(s: Shot) {
  const { ctx, cam, time: t, spec } = s; const spin = (spec.overload ? 3.4 : 1) * (spec.loomBroken ? 0 : 1);
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, vgrad(ctx, -500, 1000, [[0, '#070a16'], [0.6, '#141b30'], [1, '#2b3654']]));
    const n = 14; const R = 1250; const at = (i: number): [number, number] => { const a = (i / n) * TAU; return [800 + Math.cos(a) * R, 420 + Math.sin(a) * R]; };
    Array.from({ length: n }, (_, i) => { const [x0, z0] = at(i + 1); const [x1, z1] = at(i); return { i, x0, z0, x1, z1, d: sp.v((x0 + x1) / 2, (z0 + z1) / 2)[1] }; }).sort((a, b) => b.d - a.d).forEach((f) => sp.wall(loomWall(f.i), f.x0, f.z0, f.x1, f.z1, 1500, 5));
    slabs(sp, { x0: -700, x1: 2300, z0: -520, z1: 1400, w: 210, d: 150, near: [70, 82, 116], far: [120, 140, 184], seed: 301, joint: '#0f1424', sheen: [226, 240, 255], lightX: 800 });
    if (!sp.edgeOn) for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2; const q: [number, number][] = [0.12, 0.5, 0.95].map((k) => [800 + Math.cos(a) * 1200 * k, 420 + Math.sin(a) * 1200 * k]); const pts = q.filter(([x, z]) => sp.beyond(x, z, -sp.lens.D * 0.5)).map(([x, z]) => sp.p(x, 2, z)); if (pts.length > 1) lit(ctx, () => { ctx.strokeStyle = `rgba(200,226,255,${0.35 + 0.25 * Math.sin(t * 0.004 + i)})`; ctx.lineWidth = 9; ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }); }
    const things: Thing[] = [];
    // The loom: three wheels of crystal lenses about a hanging prism, and threads that run down out of it.
    things.push({ x: 800, z: 620, near: 60, draw: () => sp.plane(620, (c) => {
      const cy = -640;
      if (spec.loomBroken) { for (let i = 0; i < 16; i++) { const a = i * 1.9; c.save(); c.translate(800 + Math.cos(a) * (140 + i * 34), -20 - (i % 4) * 26); c.rotate(a); poly(c, [[-40, 0], [0, -26], [46, 4], [4, 30]], i % 2 ? '#bcd6f6' : '#7f9ac8'); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore(); } return; }
      for (let i = 0; i < 9; i++) { const x = 800 + (i - 4) * 46; lit(c, () => { c.strokeStyle = `rgba(226,240,255,${0.4 + 0.3 * Math.sin(t * 0.005 + i)})`; c.lineWidth = 3; c.beginPath(); c.moveTo(800 + (i - 4) * 16, cy + 130); c.quadraticCurveTo(x, cy + 380, 800 + (i - 4) * 150, 0); c.stroke(); }); }
      ([[430, 0.0004, 12, '#9fb2d6'], [330, -0.0007, 9, '#dfeafc'], [235, 0.0011, 6, '#b79be6']] as const).forEach(([r, v, m, col], k) => {
        c.save(); c.translate(800, cy); c.scale(1, 0.94 - k * 0.05); c.rotate(t * v * spin); c.lineWidth = 34; c.strokeStyle = INK; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); c.lineWidth = 22; c.strokeStyle = col; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#fff'; c.beginPath(); c.arc(0, 0, r + 6, 0.4, 2.2); c.stroke();
        for (let i = 0; i < m; i++) { c.save(); c.rotate((i / m) * TAU); c.translate(r, 0); poly(c, [[-22, -30], [26, 0], [-22, 30], [-34, 0]], '#e9f4ff'); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); poly(c, [[-22, 30], [26, 0], [-34, 0]], '#86a6da'); c.restore(); } c.restore();
      });
      lit(c, () => { glow(c, 800, cy, 420, spec.overload ? '226,150,255' : '196,220,255', 0.7 + 0.2 * Math.sin(t * 0.006)); });
    }) });
    for (let i = 0; i < 7; i++) { const x = [-160, 180, 1420, 1760, -420, 2020, 1100][i]; const z = [300, 760, 760, 300, 900, 900, 1150][i]; things.push({ x, z, near: 90, draw: () => { const a = sp.p(x, 1500, z); const b = sp.p(x + Math.sin(t * 0.0008 + i) * 30, 520 + (i % 3) * 130, z); const w = 20 * sp.s(z, x); ctx.strokeStyle = INK; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([w * 1.2, w * 0.7]); ctx.strokeStyle = '#c3cfe6'; ctx.lineWidth = w * 0.6; ctx.stroke(); ctx.setLineDash([]); poly(ctx, [[b[0] - w * 1.3, b[1]], [b[0] + w * 1.3, b[1]], [b[0], b[1] + w * 4]], '#aebbd6'); } }); }
    inOrder(sp, things);
    if (spec.breachAt !== undefined && done(spec.breachAt, s.elapsed, 260) > 0) { const k = done(spec.breachAt, s.elapsed, 260); const [x, y] = sp.p(1650, 300, 700); lit(ctx, () => { glow(ctx, x, y, 700 * k, '190,130,255', 0.9); glow(ctx, x, y, 300 * k, '255,255,255', 1); }); }
  }, s.view);
}

/* ------------------------------------------------ the glacier causeway --- */
const spire = (i: number) => bitmap(`spire${i % 4}`, 420, 1500, (c) => {
  const r = rng(700 + i); c.lineJoin = 'round';
  for (const [x, w, h] of [[210, 150, 1440], [100, 84, 940], [330, 76, 820]]) {
    const pts = [[x - w, 1500], [x - w * 0.62, 1500 - h * 0.45], [x - w * 0.3, 1500 - h * 0.8], [x, 1500 - h], [x + w * 0.26, 1500 - h * 0.78], [x + w * 0.66, 1500 - h * 0.4], [x + w, 1500]];
    poly(c, pts, '#2b3a5c'); poly(c, [[x, 1500 - h], [x + w * 0.26, 1500 - h * 0.78], [x + w * 0.66, 1500 - h * 0.4], [x + w, 1500], [x + 10, 1500]], '#141c34'); poly(c, [[x - w * 0.3, 1500 - h * 0.8], [x, 1500 - h], [x - 6, 1500 - h * 0.5], [x - w * 0.5, 1500 - h * 0.3]], '#7fa0cc'); brush(c, pts, 16);
    for (let k = 0; k < 8; k++) { const y = 1500 - r() * h * 0.7; c.fillStyle = r() > 0.4 ? '#ffd98a' : '#cfe4ff'; c.fillRect(x - w * 0.3 + r() * w * 0.4, y, 8, 26); }
  }
});
function causeway(collapse: boolean) {
  return (s: Shot) => {
    const { ctx, cam, time: t, elapsed, spec } = s; const f = bolt(t); const clear = done(spec.clearAt, elapsed, 700);
    onStage(ctx, cam, lensOf(s), (sp) => {
      wipe(ctx, vgrad(ctx, -500, 1000, collapse ? [[0, '#120a24'], [0.5, '#3a1838'], [0.8, '#8c2c24'], [1, '#ff8a3a']] : f > 0.3 ? [[0, '#5a4a9c'], [1, '#c4bcf0']] : [[0, '#0a0c22'], [0.5, '#26284e'], [1, '#5f6c98']]));
      panorama(sp, `glacier-far${collapse}`, (c) => { clouds(c, 3310, 0, 420, collapse ? '96,40,70' : '70,66,124', 0.9, 80); range(c, 31, 720, 420, collapse ? '#3a2440' : '#4a5a86', collapse ? '#ff9a5a' : '#c6d8f4'); range(c, 37, 800, 300, collapse ? '#24162c' : '#33426a', collapse ? '#d8602e' : '#9fb6dc'); });
      if (clear > 0) { const [x, y] = [cam.x, 90]; ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, 900 * clear, 330 * clear, 0, 0, TAU); ctx.fillStyle = '#060a24'; ctx.fill(); ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(220,214,255,.5)'; ctx.stroke(); ctx.clip(); lit(ctx, () => { for (let i = 0; i < 90; i++) glow(ctx, x - 900 + wrap(i * 211, 1800), y - 330 + wrap(i * 97, 660), 4 + (i % 5) * 3, '230,240,255', 0.6 + 0.4 * Math.sin(t * 0.002 + i)); }); ctx.restore(); }
      if (f > 0.15 && clear < 0.5) { const q = rng(Math.floor(t / 2700) + 5); let [x, y] = [200 + q() * 1200, -400]; const pts = [[x, y]]; while (y < 640) { x += (q() - 0.5) * 200; y += 70 + q() * 70; pts.push([x, y]); } lit(ctx, () => { brush(ctx, pts, 34, `rgba(176,120,255,${f})`); brush(ctx, pts, 13, `rgba(255,250,255,${f})`); }); }
      if (spec.haloAt !== undefined) { const k = 1 - Math.pow(1 - done(spec.haloAt, elapsed, 800), 3); const [x, y] = sp.p(800, 420, 700); if (k > 0) { mandala(ctx, x, y, 470 * k, 'eclipse', t, 0.95); disc(ctx, x, y, 170 * k, '#050208'); lit(ctx, () => { ctx.lineWidth = 12; ctx.strokeStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(x, y, 172 * k, 0, TAU); ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#eef4ff'; ctx.beginPath(); ctx.arc(x, y, 194 * k, 0, TAU); ctx.stroke(); }); } }
      const things: Thing[] = ringOf(9, 2200, 700, 0.3, (i, x, z) => () => sp.plane(z, (c) => { const lean = collapse ? Math.sin(i * 3) * 0.16 : 0; c.save(); c.translate(x, 900); c.rotate(lean); c.drawImage(spire(i), -320, -2300, 640, 2300); c.restore(); }, x), 300);
      if (collapse) for (let i = 0; i < 6; i++) { const x = -900 + i * 680; things.push({ x, z: 1300 + (i % 2) * 500, near: 200, draw: () => { const [px, py] = sp.p(x, -300, 1300); lit(ctx, () => { glow(ctx, px, py, 420, '255,110,40', 0.6 + 0.2 * Math.sin(t * 0.005 + i)); smokePlume(ctx, px, py, t, 2.4, '255,120,50', 0.4, i); }); } }); }
      things.push(...ringOf(10, 1500, 500, 0.1 + t * 0.00001, (i, x, z) => cloudBank(sp, i, x, z, -760, collapse ? ['#5a2030', '#b0442c', '#ff9a4a'] : ['#2c3560', '#566494', '#a9b8dc'], 1.7), 340));
      inOrder(sp, things);
      // The bridge: ice over obsidian, eleven strides wide.
      if (sp.edgeOn) { ctx.fillStyle = vgrad(ctx, 844, 1000, [[0, '#e9f4ff'], [0.12, '#6f8cbc'], [0.3, '#1a2038'], [1, '#0a0c18']]); ctx.fillRect(-1400, 846, 4400, 700); } else {
        const gap = spec.spanBroken ? 1 : 0; const parts: [number, number][] = gap ? [[-2600, 1230], [1330, 4200]] : [[-2600, 4200]];
        for (const [x0, x1] of parts) { sp.face([[x0, 0, -300], [x1, 0, -300], [x1, -170, -270], [x0, -170, -270]], '#11172c', 5); slabs(sp, { x0, x1, z0: -300, z1: 1150, w: 300, d: 200, near: [120, 148, 190], far: [180, 204, 236], seed: 311 + x0, joint: '#20294a', sheen: collapse ? [255, 180, 130] : [244, 250, 255], lightX: 800 }); }
        if (collapse || spec.spanBroken) for (let i = 0; i < 9; i++) { const pts = Array.from({ length: 5 }, (_, k): [number, number, number] => [-300 + i * 270 + Math.sin(k * 2.1 + i) * 60, 0, -260 + k * 130]).filter(([x, , z]) => sp.beyond(x, z, -sp.lens.D * 0.5)).map((p) => sp.p(...p)); if (pts.length > 2) { brush(ctx, pts, 24, INK, i); lit(ctx, () => brush(ctx, pts, 11, `rgba(255,140,60,${0.7 + 0.3 * Math.sin(t * 0.006 + i)})`, i)); } }
      }
      const rails: Thing[] = []; for (const z of [1160, -330]) for (let x = -1500; x < 3300; x += 330) { if (spec.spanBroken && x > 700) continue; rails.push({ x, z, near: 110, draw: () => sp.plane(z, (c) => { const h = 150 + ((x * 7) % 90); poly(c, [[x - 44, 0], [x - 30, -h], [x + 6, -h - 60], [x + 34, -h + 10], [x + 48, 0]], '#5c78a8'); poly(c, [[x + 6, -h - 60], [x + 34, -h + 10], [x + 48, 0], [x + 4, 0]], '#26345a'); brush(c, [[x - 44, 0], [x - 30, -h], [x + 6, -h - 60], [x + 34, -h + 10], [x + 48, 0]], 9); poly(c, [[x - 30, -h], [x + 6, -h - 60], [x + 20, -h - 16], [x - 8, -h + 10]], '#f2f8ff'); }, x) }); } inOrder(sp, rails);
      if (f) lit(ctx, () => { ctx.fillStyle = `rgba(190,170,255,${f * 0.14})`; ctx.fillRect(-1400, -1400, 4400, 3700); });
    }, s.view);
  };
}

/* ------------------------------------------------ the campfire --- */
const pineArt = (i: number, green = false) => bitmap(`${green ? 'gpine' : 'npine'}${i % 3}`, 300, 700, (c) => { c.fillStyle = '#1a1216'; c.fillRect(138, 560, 24, 140); for (let k = 0; k < 6; k++) { const y = 80 + k * 96; const w = 46 + k * 20; poly(c, [[150, y - 80], [150 - w, y + 54], [150 - w * 0.4, y + 36], [150, y + 62], [150 + w * 0.4, y + 36], [150 + w, y + 54]], k % 2 ? (green ? '#1d3b30' : '#1c3040') : green ? '#25493a' : '#223a4a'); poly(c, [[150, y - 80], [150 - w, y + 54], [150 - w * 0.5, y + 30], [150 - w * 0.2, y - 10]], green ? '#3f7050' : '#dbe8f6'); } });
function campfire(s: Shot) {
  const { ctx, cam, time: t } = s; const green = !!s.spec.peace; const fl = 0.85 + 0.1 * Math.sin(t * 0.013) + 0.06 * Math.sin(t * 0.031);
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, vgrad(ctx, -500, 900, [[0, '#050a22'], [0.55, '#1b2a58'], [0.85, '#54558a'], [1, '#d08a72']]));
    lit(ctx, () => { for (let i = 0; i < 130; i++) glow(ctx, -200 + wrap(i * 173.3 - sp.yaw * 9, 2000), -160 + wrap(i * 91.7, 640), 3 + (i % 6) * 2, i % 5 ? '226,236,255' : '255,226,180', 0.5 + 0.4 * Math.sin(t * 0.0016 + i)); });
    panorama(sp, green ? 'camp-green' : 'camp-far', (c) => { range(c, 41, 730, 360, '#2b3866', green ? '#46588a' : '#a9bce4'); range(c, 47, 790, 230, '#1c2548', green ? '#2f4458' : '#7d92c4'); });
    const things: Thing[] = ringOf(26, 900, 330, 0.1, (i, x, z) => () => sp.plane(z, (c) => c.drawImage(pineArt(i, green), x - 230, -980 - (i % 4) * 90, 460, 1080 + (i % 4) * 90), x), 260);
    if (sp.edgeOn) { ctx.fillStyle = green ? '#2f4a38' : '#8fa4cc'; ctx.fillRect(-1400, 846, 4400, 700); } else { sp.face([[-2600, 0, -600], [4200, 0, -600], [4200, 0, 2200], [-2600, 0, 2200]], green ? '#2c4636' : '#5a6da0'); for (let i = 0; i < 16; i++) { const x = -500 + ((i * 419) % 2600); const z = -300 + ((i * 227) % 1500); sp.ground(x, z, (c) => { c.fillStyle = green ? (i % 2 ? '#3a5a40' : '#243c30') : i % 2 ? '#7d92c4' : '#475a8c'; c.beginPath(); c.ellipse(0, 0, 330, 210, i, 0, TAU); c.fill(); }); } lit(ctx, () => spot(sp, 800, 0, 260, 1150, '255,150,60', 0.75 * fl, 0.32)); }
    things.push({ x: 800, z: 260, near: 40, draw: () => sp.plane(260, (c) => {
      for (const [x, r] of [[-70, 0.5], [70, -0.5], [0, 0.08], [-34, -0.24]]) { c.save(); c.translate(800 + x * 0.6, -16); c.rotate(r); c.fillStyle = INK; c.fillRect(-92, -17, 184, 34); c.fillStyle = '#5a3826'; c.fillRect(-88, -13, 176, 25); c.fillStyle = '#ff9a4a'; c.fillRect(-88, -13, 176, 6); c.restore(); }
      for (let i = 0; i < 9; i++) { const h = (120 + (i % 3) * 58) * fl * (1 + 0.16 * Math.sin(t * 0.012 + i * 2)); okir(c, 800 + (i - 4) * 17, -22, -Math.PI / 2 + Math.sin(t * 0.004 + i) * 0.2, h, i % 2 ? 1 : -1, ['#c8380f', '#ff8a24', '#ffe07a'], 4, 2); }
      lit(c, () => { glow(c, 800, -90, 420 * fl, '255,150,60', 0.8); for (let i = 0; i < 16; i++) { const u = wrap(t * 0.00036 + i * 0.0625, 1); glow(c, 800 + Math.sin(i * 4 + u * 6) * 80, -120 - u * 700, 8 * (1 - u) + 3, '255,190,100', 1 - u); } });
    }) });
    for (const [x, z] of [[360, 420], [1250, 430], [560, 640], [1060, 660]]) things.push({ x, z, near: 60, draw: () => sp.plane(z, (c) => { c.fillStyle = INK; c.beginPath(); c.ellipse(x, -36, 154, 46, 0, 0, TAU); c.fill(); c.fillStyle = '#4a3026'; c.beginPath(); c.ellipse(x, -36, 146, 39, 0, 0, TAU); c.fill(); c.fillStyle = green ? '#6a4632' : '#e9f1fc'; c.beginPath(); c.ellipse(x, -60, 130, 17, 0, 0, TAU); c.fill(); }, x) });
    inOrder(sp, things);
  }, s.view);
}

/* ================================================ ARC 4 ================= */
/* ------------------------------------------------ the golden terraces --- */
const terrace = (i: number) => bitmap(`terrace${i % 4}`, 900, 1300, (c) => {
  const r = rng(860 + i); c.lineJoin = 'round';
  for (let k = 0; k < 8; k++) { const w = 190 + k * 34 + r() * 40; const y = 110 + k * 150; const pts = [[450 - w, y], [450 + w, y], [450 + w + 22, y + 170], [450 - w - 22, y + 170]];
    poly(c, pts, k % 2 ? '#c98a42' : '#b8763a'); poly(c, [[450 + w * 0.2, y], [450 + w, y], [450 + w + 22, y + 170], [450 + w * 0.24, y + 170]], '#7c4a2a'); for (let j = 0; j < 3; j++) brush(c, [[450 - w, y + 50 + j * 36], [450 + w * 0.1, y + 56 + j * 36], [450 + w, y + 48 + j * 36]], 5, '#6a3c22', j); brush(c, [[450 - w - 8, y], [450, y + 5], [450 + w + 8, y]], 16);
    c.fillStyle = '#ffd98a'; c.fillRect(450 - w, y + 2, w * 1.1, 11); for (let j = 0; j < 9; j++) { const x = 450 - w + 20 + r() * w * 1.9; glow(c, x, y - 4, 30, r() > 0.5 ? '110,150,60' : '170,170,70', 0.95, 0.6); }
    if (k % 3 === 1) for (let j = 0; j < 4; j++) { c.fillStyle = INK; c.fillRect(450 - w + 50 + j * 70, y + 60, 30, 58); c.fillStyle = '#ffcf74'; c.fillRect(450 - w + 54 + j * 70, y + 66, 22, 50); } }
});
function aqueduct(sp: Space, x: number, z: number, h: number, t: number, broken: boolean) {
  sp.plane(z, (c) => {
    c.fillStyle = INK; c.fillRect(x - 660, -h - 8, 1320, 82); c.fillStyle = '#d8a860'; c.fillRect(x - 660, -h, 1320, 66); c.fillStyle = '#8e5e34'; c.fillRect(x - 660, -h + 36, 1320, 30); c.fillStyle = '#bfeaff'; c.fillRect(x - 660, -h - 4, 1320, 12);
    for (let i = 0; i < 5; i++) { const q = x - 600 + i * 300; poly(c, [[q - 26, -h + 66], [q + 26, -h + 66], [q + 12, -h + 230], [q, -h + 280], [q - 12, -h + 230]], '#a6dcf4'); brush(c, [[q - 26, -h + 66], [q, -h + 280], [q + 26, -h + 66]], 8); }
    if (!broken) for (const [q, w] of [[x - 420, 120], [x + 330, 150]]) skyfall(c, q, -h + 40, w, h + 900, t, false);
  }, x);
}
function vaultGate(sp: Space, t: number, open: number) {
  sp.plane(980, (c) => {
    const W2 = 470; const H2 = 1500;
    poly(c, [[800 - W2 - 190, 0], [800 - W2 - 130, -H2 - 60], [800 - 250, -H2 - 260], [800 + 250, -H2 - 260], [800 + W2 + 130, -H2 - 60], [800 + W2 + 190, 0]], INK); poly(c, [[800 - W2 - 172, 0], [800 - W2 - 114, -H2 - 50], [800 - 244, -H2 - 240], [800 + 244, -H2 - 240], [800 + W2 + 114, -H2 - 50], [800 + W2 + 172, 0]], '#a8703a'); poly(c, [[800 + 60, -H2 - 240], [800 + 244, -H2 - 240], [800 + W2 + 114, -H2 - 50], [800 + W2 + 172, 0], [800 + W2, 0], [800 + W2, -H2 + 60]], '#6d4224');
    crest(c, 3, 800, -H2 - 120, 2.6, '#ffce6a');
    c.fillStyle = '#120806'; c.fillRect(800 - W2, -H2 + 60, W2 * 2, H2 - 60);
    if (open > 0) lit(c, () => { glow(c, 800, -H2 * 0.5, 1000, '255,214,130', open); for (let i = 0; i < 60; i++) { const u = wrap(t * 0.00022 + i * 0.0167, 1); glow(c, 800 + Math.sin(i * 7) * W2 + Math.sin(u * 6 + i) * 60, -u * H2, 22 * (1 - u) + 6, '255,206,110', open * (1 - u)); } });
    c.globalAlpha *= 1 - open;
    for (const d of [-1, 1]) { const x0 = 800 + (d < 0 ? -W2 : 6); c.fillStyle = '#8c5a30'; c.fillRect(x0, -H2 + 60, W2 - 6, H2 - 60); c.fillStyle = d < 0 ? '#c08444' : '#9c6636'; c.fillRect(x0 + 16, -H2 + 76, W2 - 38, H2 - 92); for (let k = 0; k < 6; k++) for (const e of [-1, 1]) okir(c, x0 + W2 / 2, -170 - k * 215, -Math.PI / 2 + e * 0.8, 190, e as 1 | -1, ['#5c3218', '#e8a848'], 6, k); }
    c.fillStyle = INK; c.fillRect(794, -H2 + 60, 12, H2 - 60);
    lit(c, () => { for (let k = 0; k < 7; k++) for (const d of [-1, 1]) glow(c, 800 + d * 235, -140 - k * 200, 80 + 24 * Math.sin(t * 0.002 + k), '255,170,60', 0.7 * (1 - open)); });
  });
}
function terraces(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s; const bad = spec.falseSun ? 1 : 0; const open = done(spec.vaultAt, elapsed, 2600);
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, vgrad(ctx, -500, 1000, bad ? [[0, '#3c1a5c'], [0.5, '#a8406a'], [0.8, '#ff9a6a'], [1, '#ffd49a']] : [[0, '#3f7fb4'], [0.45, '#f2c98a'], [0.75, '#ffe4ac'], [1, '#fff2cc']]));
    panorama(sp, `terrace-far${bad}`, (c) => { clouds(c, 4410, 60, 420, bad ? '190,80,140' : '255,240,206', 0.9, 60); range(c, 51, 700, 460, bad ? '#8c4a6a' : '#d8a86c', bad ? '#ffb080' : '#fff0c4'); range(c, 57, 790, 330, bad ? '#6a3450' : '#b8803f', '#ffd98a'); });
    lit(ctx, () => { const [x, y] = [cam.x - 420, 60]; glow(ctx, x, y, 560, bad ? '255,110,190' : '255,230,160', 0.8); });
    const things: Thing[] = ringOf(10, 1500, 520, 0.2, (i, x, z) => () => { if (z > 700 && Math.abs(x - 800) < 900) return; sp.plane(z, (c) => { c.save(); c.translate(x, 0); if (i % 2) c.scale(-1, 1); c.drawImage(terrace(i), -760, -1750, 1520, 2900); c.restore(); }, x); }, 300);
    things.push({ x: 800, z: 980, near: 80, draw: () => vaultGate(sp, t, open) });
    if (!sp.edgeOn || sp.lens.hy > 700) for (const [x, z, h] of [[-700, 700, 760], [2300, 720, 820], [-900, -900, 700], [2500, -1000, 760]]) things.push({ x, z, near: 160, draw: () => aqueduct(sp, x, z, h, spec.hushed ? 0 : t, !!spec.aqueductBroken && x > 800) });
    if (spec.siege) for (const [x, z] of [[-500, 1100], [2200, 1250], [250, 1500], [1500, -900]]) things.push({ x, z, near: 160, draw: () => { const [px, py] = sp.p(x, 200, z); smokePlume(ctx, px, py, t, 3.4 * sp.s(z, x), '70,24,30', 0.8, x); lit(ctx, () => smokePlume(ctx, px, py + 30, t, 1.8 * sp.s(z, x), '255,70,40', 0.7, x + 1)); } });
    things.push(...ringOf(11, 1250, 460, t * 0.00001, (i, x, z) => cloudBank(sp, i, x, z, -720, bad ? ['#b0507c', '#f0907c', '#ffd0a0'] : ['#e8b878', '#ffdca4', '#fff6dc'], 1.6), 340));
    inOrder(sp, things);
    shelf(sp, { rx: 1500, rz: 800, top: bad ? '#a8664c' : '#c98f4c', side: ['#8a5630', '#6a3e24'], seed: 4 });
    if (!sp.edgeOn) { ctx.save(); ctx.clip(); slabs(sp, { x0: -900, x1: 2500, z0: -700, z1: 900, w: 260, d: 170, near: bad ? [150, 82, 66] : [196, 136, 70], far: bad ? [214, 132, 92] : [240, 194, 116], seed: 415, joint: '#5a3420', sheen: [255, 236, 180], lightX: 500 }); if (!spec.hushed) for (const [x, z] of [[200, 380], [1420, 420]]) sp.ground(x, z, (c) => { for (let k = 0; k < 6; k++) okir(c, 0, 0, (k / 6) * TAU, 170, 1, ['#6a3c20', '#ffbe5a'], 5, 1); }); ctx.restore(); }
  }, s.view);
}

/* ------------------------------------------------ the living forest --- */
const giant = (i: number, dead: boolean) => bitmap(`giant${i % 4}${dead}`, 760, 1900, (c) => {
  const tone: [string, string, string] = dead ? ['#2a2c30', '#474a4e', '#7c8084'] : (['#10231f', '#1f3f34', '#4a7a5a'] as [string, string, string]);
  root(c, 380, 1920, 360, -80, 200, 900 + i, tone); root(c, 210, 1920, 330, 700, 96, 910 + i, tone); root(c, 580, 1920, 420, 620, 104, 920 + i, tone); root(c, 100, 1900, 260, 1330, 62, 930 + i, tone); root(c, 690, 1900, 500, 1240, 60, 940 + i, tone);
  const r = rng(950 + i); for (let k = 0; k < 8; k++) { const pts = Array.from({ length: 9 }, (_, q) => [300 + r() * 26 + Math.sin(q * 1.4 + k) * 46 + k * 18, q * 230 - 40]); brush(c, pts, 15, INK, k); brush(c, pts, 8, dead ? '#5c6064' : '#4ff0d0', k); }
  for (let k = 0; k < 9; k++) { const y = 260 + r() * 1300; const x = 230 + (k % 2) * 300; for (let q = 0; q < 3; q++) { c.fillStyle = INK; c.beginPath(); c.ellipse(x + q * 26, y + q * 34, 66 - q * 12, 20, 0, Math.PI, TAU); c.fill(); c.fillStyle = dead ? '#6a6c70' : ['#ffcf6a', '#7af0b0', '#ff9ac8'][k % 3]; c.beginPath(); c.ellipse(x + q * 26, y + q * 34 - 3, 58 - q * 12, 15, 0, Math.PI, TAU); c.fill(); } }
});
const leaves = (i: number, dead: boolean) => bitmap(`leaves${i % 3}${dead}`, 1200, 620, (c) => { const r = rng(970 + i); for (let k = 0; k < 90; k++) { const x = 100 + r() * 1000; const y = 90 + r() * 330 + Math.abs(x - 600) * 0.16; okir(c, x, y, r() * TAU, 90 + r() * 110, r() > 0.5 ? 1 : -1, dead ? ['#33363a', '#5a5e62'] : k % 3 ? ['#0f3a2c', '#1f7a50'] : ['#1a5a3c', '#5ad080', '#d8ffb0'], 4, k); } });
function mossBridge(sp: Space, x0: number, x1: number, h: number, z: number, t: number, i: number) {
  const { ctx } = sp; if (!sp.beyond((x0 + x1) / 2, z, 60)) return; const at = (u: number, up = 0): [number, number] => sp.p(lerp(x0, x1, u), h - Math.sin(u * Math.PI) * 90 + up + Math.sin(t * 0.0008 + i + u * 5) * 6, z);
  const line = (up: number) => Array.from({ length: 13 }, (_, k) => at(k / 12, up)); const q = sp.s(z);
  brush(ctx, line(0), 54 * q, INK, 1); brush(ctx, line(4), 38 * q, '#2f7a50', 1); brush(ctx, line(14), 12 * q, '#b8f4a0', 1); for (const up of [120]) brush(ctx, line(up), 9 * q, '#c8f0e0', 2);
  for (let k = 1; k < 12; k++) { const [ax, ay] = at(k / 12); const [bx, by] = at(k / 12, 120); ctx.strokeStyle = '#7ab49a'; ctx.lineWidth = 4 * q; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); if (k % 3 === 0) lit(ctx, () => { glow(ctx, bx, by + 30 * q, 90 * q, '255,206,96', 0.8); glow(ctx, bx, by + 30 * q, 24 * q, '255,250,220', 1); }); }
}
function forestAir(s: Shot, dead: boolean) {
  const { ctx, time: t } = s;
  wipe(ctx, vgrad(ctx, -600, 1000, dead ? [[0, '#26282e'], [0.6, '#565a62'], [1, '#8c9096']] : [[0, '#06201e'], [0.4, '#0f4a40'], [0.75, '#3f9a78'], [1, '#c4f0b4']]));
  if (!dead) lit(ctx, () => { for (let i = 0; i < 38; i++) { const a = t * 0.0005 + i * 1.7; glow(ctx, 800 + wrap(i * 263 + Math.sin(a) * 90, 2000) - 1000, 100 + wrap(i * 149, 700) + Math.cos(a * 1.3) * 40, 9 + (i % 4) * 6, i % 3 ? '255,222,120' : '150,255,190', 0.5 + 0.5 * Math.sin(a * 3)); } });
}
function canopy(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s; const dead = !!spec.hushed; const broke = done(spec.skylightAt, elapsed, 500);
  onStage(ctx, cam, lensOf(s), (sp) => {
    forestAir(s, dead);
    { const x = cam.x + 40; const y = sp.edgeOn || sp.lens.hy > 700 ? 40 : -120; lit(ctx, () => glow(ctx, x, y, 720, dead ? '220,226,236' : '190,255,200', 0.75)); if (broke > 0) { for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; brush(ctx, [[x, y], [x + Math.cos(a) * 240 * broke, y + Math.sin(a + 0.2) * 150 * broke], [x + Math.cos(a) * 640 * broke, y + Math.sin(a) * 390 * broke]], 16, '#f4fff4', i); } lit(ctx, () => ['255,90,120', '255,220,120', '110,255,190', '120,170,255'].forEach((c, i) => glow(ctx, x + (i - 1.5) * 210, y + 60, 460 * broke, c, 0.6))); } }
    const things: Thing[] = ringOf(9, 1050, 560, 0.35, (i, x, z) => () => sp.plane(z, (c) => { c.drawImage(giant(i, dead), x - 520, -2600, 1040, 3500); if (!dead) lit(c, () => { for (let k = 0; k < 5; k++) glow(c, x - 60 + Math.sin(k * 3 + i) * 90, -300 - k * 360 + wrap(t * 0.05 + k * 70, 360), 90, '80,250,214', 0.5); }); }, x), 300);
    things.push(...ringOf(8, 900, 700, 0.9, (i, x, z) => () => sp.plane(z, (c) => { c.save(); c.translate(x, -1180 - (i % 3) * 300); c.rotate(Math.sin(t * 0.0007 + i) * 0.02); c.drawImage(leaves(i, dead), -900, -470, 1800, 930); c.restore(); }, x), 260));
    ([[-700, 2300, 560, 760], [-300, 1800, 980, 1100], [-1100, 1300, 240, 1350]] as const).forEach(([a, b, h, z], i) => things.push({ x: 800, z, near: 80, draw: () => mossBridge(sp, a, b, spec.bridgeDown && i === 1 ? h - 420 : h, z, t, i) }));
    things.push(...ringOf(8, 1000, 380, t * 0.00001, (i, x, z) => cloudBank(sp, i, x, z, -700, dead ? ['#5c6068', '#8a8e96', '#c0c4ca'] : ['#1f6a5a', '#5ab494', '#d4f8dc'], 1.5, 0.9), 300));
    inOrder(sp, things);
    // They stand on a limb as wide as a road.
    shelf(sp, { rx: 1700, rz: 520, top: dead ? '#54585c' : '#2a5a40', side: dead ? ['#33363a', '#26282c'] : ['#1a3a2c', '#12281f'], seed: 7, deep: 120 });
    if (!sp.edgeOn) { ctx.save(); ctx.clip(); for (let i = 0; i < 10; i++) { const z = -400 + i * 96; const pts = Array.from({ length: 13 }, (_, k) => [-700 + k * 250, z + Math.sin(k * 0.8 + i * 2) * 40]).filter(([x, q]) => sp.beyond(x, q, -sp.lens.D * 0.55)).map(([x, q]) => sp.p(x, 0, q)); if (pts.length > 3) { brush(ctx, pts, 30, dead ? '#3c4044' : '#173828', i); if (!dead && i % 3 === 0) lit(ctx, () => brush(ctx, pts, 7, 'rgba(90,250,214,.6)', i)); } } if (!dead) for (let i = 0; i < 40; i++) { const x = -300 + ((i * 419) % 2300); const z = -360 + ((i * 227) % 860); if (!sp.beyond(x, z, -300)) continue; const [px, py] = sp.p(x, 0, z); const q = sp.s(z, x); okir(ctx, px, py, -Math.PI / 2 + Math.sin(t * 0.001 + i) * 0.1, 46 * q, i % 2 ? 1 : -1, ['#14503a', '#6ae08c'], 3, 2); if (i % 4 === 0) lit(ctx, () => glow(ctx, px, py - 40 * q, 34 * q, '255,214,110', 0.9)); } ctx.restore(); }
  }, s.view);
}

/* ------------------------------------------------ the council, and the tree's heart --- */
const elderPost = (i: number) => bitmap(`elder${i % 3}`, 220, 640, (c) => { c.lineJoin = 'round'; poly(c, [[50, 640], [40, 170], [70, 60], [110, 24], [150, 60], [180, 170], [170, 640]], '#5c4230'); poly(c, [[112, 24], [150, 60], [180, 170], [170, 640], [118, 640]], '#33241c'); brush(c, [[50, 640], [40, 170], [70, 60], [110, 24], [150, 60], [180, 170], [170, 640]], 13); for (const d of [-1, 1]) { poly(c, [[110 + d * 12, 176], [110 + d * 52, 158], [110 + d * 50, 190]], '#0a0604'); glow(c, 110 + d * 34, 176, 26, '150,255,170', 1); okir(c, 110, 330, -Math.PI / 2 + d * 0.9, 120, d as 1 | -1, ['#2a1a12', '#b8864a'], 5, i); okir(c, 110, 480, Math.PI / 2 - d * 0.9, 110, d as 1 | -1, ['#2a1a12', '#7fae5a'], 5, i + 1); } poly(c, [[110, 180], [92, 250], [128, 250]], '#7a5a40'); brush(c, [[72, 284], [110, 300], [148, 284]], 12); poly(c, [[30, 100], [70, 40], [60, -10], [110, 24], [160, -10], [150, 40], [190, 100], [150, 80], [110, 60], [70, 80]], '#3f7a4a'); });
function hollow(heart: boolean) {
  return (s: Shot) => {
    const { ctx, cam, time: t, elapsed, spec } = s; const dead = !!spec.hushed; const broke = done(spec.skylightAt, elapsed, 700); const split = done(spec.splitAt, elapsed, 1600);
    onStage(ctx, cam, lensOf(s), (sp) => {
      forestAir(s, dead);
      const things: Thing[] = ringOf(heart ? 12 : 9, heart ? 980 : 1150, heart ? 60 : 300, 0.2, (i, x, z) => () => sp.plane(z, (c) => { c.drawImage(giant(i, dead), x - (heart ? 430 : 520), -2300, heart ? 860 : 1040, 3000); }, x), 260);
      if (heart) {
        // Rivers of sap, going the wrong way: up.
        for (let i = 0; i < 7; i++) { const a = 0.35 + (i / 7) * TAU; const x = 800 + Math.cos(a) * 900; const z = 250 + Math.sin(a) * 900; things.push({ x, z, near: 160, draw: () => sp.plane(z, (c) => { const g = dead ? ['#4c5054', '#8c9094'] : ['#0f8a5c', '#7affb4']; const pts = Array.from({ length: 12 }, (_, k) => [x + Math.sin(k * 0.9 + i) * 60, -k * 190]); brush(c, pts, 96, INK, i); brush(c, pts, 78, g[0], i); brush(c, pts, 34, g[1], i); if (!dead) lit(c, () => { for (let k = 0; k < 8; k++) { const u = wrap(t * 0.00018 + k / 8, 1); glow(c, x + Math.sin(u * 11 * 0.9 + i) * 60, -u * 2090, 70, '190,255,210', 0.7); } }); }, x) }); }
        const roof = () => { const [x, y] = [cam.x, sp.lens.hy > 700 ? 40 : -150]; ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.5); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; const f = broke * (200 + (i * 71) % 260); ctx.save(); ctx.translate(Math.cos(a) * f, Math.sin(a) * f + broke * 200); ctx.globalAlpha = 1 - broke * 0.9; poly(ctx, [[0, 0], [Math.cos(a) * 620, Math.sin(a) * 620], [Math.cos(a + 0.39) * 620, Math.sin(a + 0.39) * 620]], dead ? '#7c8084' : ['#2ac07c', '#a6f08c', '#ffe07a', '#4ad8c0'][i % 4]); ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.stroke(); ctx.restore(); } ctx.restore(); lit(ctx, () => glow(ctx, x, y, 700, broke ? '255,240,255' : '200,255,190', 0.6 + broke * 0.4)); }; roof();
        if (!spec.shardTaken) things.push({ x: 800, z: 520, near: 40, draw: () => sp.plane(520, (c) => { for (let k = 0; k < 5; k++) root(c, 800 + (k - 2) * 150, 20, 800 + (k - 2) * 26, -230, 34, 980 + k, ['#1a3a2c', '#2f6a48', '#7ac48a']); const y = -430 + Math.sin(t * 0.0012) * 18; mandala(c, 800, y, 230, 'nature', t, 0.75); poly(c, [[800, y - 110], [846, y - 20], [800, y + 120], [754, y - 20]], '#2ad080'); poly(c, [[800, y - 110], [846, y - 20], [800, y + 120]], '#0f7a4c'); poly(c, [[800, y - 110], [812, y - 20], [800, y + 120], [782, y - 20]], '#dcffd0'); lit(c, () => { glow(c, 800, y, 330, '110,255,160', 0.8); }); }) });
      } else {
        things.push({ x: 800, z: 900, near: 60, draw: () => sp.plane(900, (c) => { for (let k = 0; k < 13; k++) { const d = k - 6; root(c, 800 + d * 190, 30, 800 + d * 62, -1700, 96 - Math.abs(d) * 6, 990 + k, ['#17382c', '#2a6248', '#78c492']); } if (!dead) lit(c, () => { for (let k = 0; k < 6; k++) glow(c, 800 + (k - 2.5) * 200, -500 - (k % 3) * 260, 260, '120,255,180', 0.5 + 0.2 * Math.sin(t * 0.002 + k)); }); }) });
        for (let i = 0; i < 8; i++) { const a = 0.42 + (i / 8) * TAU; const x = 800 + Math.cos(a) * 760; const z = 260 + Math.sin(a) * 560; if (z < 0) continue; things.push({ x, z, near: 90, draw: () => sp.plane(z, (c) => c.drawImage(elderPost(i), x - 130, -760, 260, 770), x) }); }
      }
      inOrder(sp, things);
      shelf(sp, { rx: 1300, rz: 760, cz: 160, top: dead ? '#5c6064' : heart ? '#2c7050' : '#3a6a44', side: ['#1a3a2c', '#12281f'], seed: 9 });
      if (!sp.edgeOn) { ctx.save(); ctx.clip(); for (const [r, w] of [[620, 16], [430, 9], [240, 12]]) sp.ground(800, 330, (c) => { c.strokeStyle = dead ? '#7c8084' : 'rgba(160,255,190,.55)'; c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); for (let k = 0; k < 12; k++) okir(c, Math.cos((k / 12) * TAU) * r, Math.sin((k / 12) * TAU) * r, (k / 12) * TAU + 1.2, 90, k % 2 ? 1 : -1, dead ? ['#44484c'] : ['#1a4a34', '#9ae0a0'], 3, k); }); ctx.restore(); }
      if (split > 0) { const w = 200 * split; poly(ctx, [[cam.x - 60 - w, -1400], [cam.x + 60 + w, -1400], [cam.x + 20 + w * 0.7, 400], [cam.x + 60 + w, 1500], [cam.x - 60 - w, 1500], [cam.x - 30 - w * 0.6, 500]], '#ffd8b0'); lit(ctx, () => glow(ctx, cam.x, 450, 900 * split, '255,200,140', 0.9)); }
    }, s.view);
  };
}

/* ------------------------------------------------ the First Age --- */
const spireCity = (dark: boolean) => bitmap(`karimlan${dark}`, 2000, 900, (c) => { const r = rng(1200); for (let i = 0; i < 34; i++) { const x = 40 + i * 58 + r() * 30; const h = 220 + r() * 560 * (1 - Math.abs(x - 1000) / 1300); const w = 24 + r() * 26; poly(c, [[x - w, 900], [x - w * 0.7, 900 - h * 0.7], [x, 900 - h], [x + w * 0.7, 900 - h * 0.7], [x + w, 900]], dark ? '#150a16' : '#3a2c4c'); poly(c, [[x, 900 - h], [x + w * 0.7, 900 - h * 0.7], [x + w, 900], [x, 900]], dark ? '#080409' : '#221830'); for (let k = 0; k < 5; k++) { c.fillStyle = dark ? '#ff6a2a' : '#ffd98a'; c.fillRect(x - 6, 900 - h * 0.65 + k * 46, 7, 18); } } });
function vision(s: Shot) {
  const { ctx, cam, time: t, spec } = s; const era = spec.era ?? 'oath'; const night = era === 'betrayal' || era === 'bones';
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, vgrad(ctx, -500, 1000, night ? [[0, '#14060e'], [0.55, '#5c1420'], [0.85, '#c8441f'], [1, '#ffb050']] : era === 'conduits' ? [[0, '#1c1410'], [1, '#6a4824']] : [[0, '#5a3a4c'], [0.4, '#c98a56'], [0.75, '#ffd98e'], [1, '#fff4d0']]));
    // Seven moons, before six of them were eaten.
    const moons = night ? 1 : 7; for (let i = 0; i < moons; i++) { const u = moons === 1 ? 0.5 : i / 6; const x = 800 + (u - 0.5) * 1500 - (cam.x - 800) * 0.2; const y = 60 - Math.sin(u * Math.PI) * 130; const r = 52 + (i % 3) * 14 + (i === 3 ? 34 : 0); lit(ctx, () => glow(ctx, x, y, r * 3.4, night ? '255,80,50' : '255,240,200', 0.7)); disc(ctx, x, y, r, night ? '#d8452c' : '#fff6dc'); disc(ctx, x + r * 0.26, y + r * 0.1, r * 0.8, night ? '#a02a1c' : '#ffe6b0'); }
    panorama(sp, `firstage${night}`, (c) => { range(c, 61, 740, 260, night ? '#3a1018' : '#c88a58', night ? '#ff8a4a' : '#fff0c4'); c.drawImage(spireCity(night), 200, 60, 2000, 780); });
    const things: Thing[] = [];
    if (era === 'oath' || era === 'pillars') things.push({ x: 800, z: 1300, near: 80, draw: () => sp.plane(1300, (c) => {
      const y = -1120 + Math.sin(t * 0.0008) * 20; const shard = era === 'pillars'; mandala(c, 800, y, 620, 'prism', t, 0.9);
      ORB.forEach((rgb, i) => { const a = (i / 6) * TAU - Math.PI / 2 + (shard ? t * 0.00016 : 0); const d = shard ? 520 : 74; const x = 800 + Math.cos(a) * d; const q = y + Math.sin(a) * d * (shard ? 0.6 : 1); c.save(); c.translate(x, q); c.rotate(a + Math.PI / 2); poly(c, [[0, -150], [62, -20], [0, 110], [-62, -20]], INK); poly(c, [[0, -138], [52, -20], [0, 98], [-52, -20]], i === 5 ? '#1c1408' : `rgb(${rgb})`); poly(c, [[0, -138], [14, -20], [0, 98], [-20, -20]], '#fffbe8'); c.restore(); lit(c, () => { glow(c, x, q, 260, rgb, 0.7); if (shard) { c.fillStyle = `rgba(${rgb},.4)`; c.fillRect(x - 26, q + 90, 52, 1700); } }); });
      lit(c, () => glow(c, 800, y, 700, '255,240,200', 0.7));
    }) });
    if (era === 'keeper') things.push({ x: 800, z: 1500, near: 80, draw: () => { const [x, y] = sp.p(800, 700, 1500); lit(ctx, () => { glow(ctx, x, y, 800, '255,220,140', 0.8); }); mandala(ctx, x, y, 420, 'prism', t, 0.6); } });
    if (era === 'conduits') for (let i = 0; i < 9; i++) { const x = -500 + i * 330; things.push({ x, z: 700 + (i % 3) * 300, near: 60, draw: () => { const a = sp.p(x, -900, 700); const b = sp.p(800 + (x - 800) * 0.2, 1700, 1400); const pts = Array.from({ length: 9 }, (_, k) => [lerp(a[0], b[0], k / 8) + Math.sin(k + i) * 40, lerp(a[1], b[1], k / 8)]); brush(ctx, pts, 60, INK, i); brush(ctx, pts, 44, '#c98f36', i); lit(ctx, () => { brush(ctx, pts, 17, 'rgba(255,240,190,.9)', i); const u = wrap(t * 0.0005 + i * 0.13, 1); const p = pts[Math.floor(u * 8)]; glow(ctx, p[0], p[1], 130, '255,206,110', 1); }); } }); }
    if (night) for (let i = 0; i < 8; i++) { const x = -500 + i * 370; const z = 700 + ((i * 310) % 700); things.push({ x, z, near: 100, draw: () => { const [px, py] = sp.p(x, 0, z); const q = sp.s(z, x); const cold = i % 3 === 2; for (let k = 0; k < 6; k++) okir(ctx, px + (k - 2.5) * 50 * q, py, -Math.PI / 2 + Math.sin(t * 0.004 + k + i) * 0.24, (260 + (k % 3) * 120) * q, k % 2 ? 1 : -1, cold ? ['#1c3f8c', '#7ab8f0', '#f0faff'] : ['#8c140f', '#ff6a1c', '#ffd45e'], 5, k); lit(ctx, () => glow(ctx, px, py - 120 * q, 420 * q, cold ? '90,160,255' : '255,110,40', 0.6)); } }); }
    inOrder(sp, things);
    if (sp.edgeOn) { ctx.fillStyle = night ? '#4a1a18' : '#e8b878'; ctx.fillRect(-1400, 846, 4400, 700); } else slabs(sp, { x0: -1400, x1: 3000, z0: -600, z1: 1600, w: 300, d: 200, near: (night ? [70, 26, 28] : [214, 160, 100]) as RGB, far: (night ? [168, 66, 40] : [255, 222, 158]) as RGB, seed: 520, joint: night ? '#1c080c' : '#8c5c38', sheen: night ? [255, 150, 80] : [255, 250, 220], lightX: 800 });
  }, s.view);
}
/** A memory has soft edges: light from the rim, nothing sharp near it. */
const dream = ({ ctx }: Shot) => { ctx.save(); const g = ctx.createRadialGradient(800, 450, 420, 800, 450, 980); g.addColorStop(0, 'rgba(255,236,190,0)'); g.addColorStop(1, 'rgba(255,226,170,.62)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1600, 900); ctx.restore(); };

/* ------------------------------------------------ THE BAKUNAWA --- */
const COIL = (u: number): [number, number, number] => {
  // One line from the tail's loop, along the mountain, up the neck to the brow.
  const k: [number, number, number][] = [[2350, 1330, 14], [2560, 1130, 34], [2380, 960, 54], [2190, 1120, 74], [2330, 1330, 100], [2050, 1420, 150], [1700, 1240, 205], [1330, 1160, 235], [980, 1240, 220], [700, 1130, 190], [620, 860, 168], [740, 600, 156], [690, 400, 150]];
  const f = u * (k.length - 1); const i = Math.min(k.length - 2, Math.floor(f)); const q = f - i; const P = (n: number) => k[Math.min(k.length - 1, Math.max(0, n))];
  return [0, 1, 2].map((d) => { const [a, b, c, e] = [P(i - 1)[d], P(i)[d], P(i + 1)[d], P(i + 2)[d]]; return 0.5 * (2 * b + (c - a) * q + (2 * a - 5 * b + 4 * c - e) * q * q + (3 * b - a - 3 * c + e) * q * q * q); }) as [number, number, number];
};
const serpent = () => bitmap('bakunawa', 2700, 1650, (c) => {
  c.lineJoin = c.lineCap = 'round'; const n = 130; const mid = Array.from({ length: n + 1 }, (_, i) => COIL(i / n));
  const nor = mid.map((_, i) => { const a = mid[Math.max(0, i - 1)]; const b = mid[Math.min(n, i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; });
  const side = (s: number, from = 0, to = n) => mid.slice(from, to + 1).map(([x, y, w], i) => [x + nor[from + i][0] * w * s, y + nor[from + i][1] * w * s]);
  // Drawn in stretches, so the coil passes over itself.
  for (let a = 0; a < n; a += 10) {
    const b = Math.min(n, a + 11); const L = side(1, a, b); const R = side(-1, a, b);
    // The living mountain on its back: crags, snow and dead forest.
    if (a >= 40 && a < 90) for (let i = a; i < b; i += 2) { const [x, y, w] = mid[i]; const [nx, ny] = nor[i]; const up = ny < 0 ? 1 : -1; const h = 90 + 210 * Math.abs(Math.sin(i * 1.7)) * Math.sin(((i - 40) / 50) * Math.PI); const tx = x + nx * up * (w + h); const ty = y + ny * up * (w + h); poly(c, [[x - 90, y + ny * up * w * 0.8], [x - 30, ty + h * 0.4], [tx, ty], [x + 46, ty + h * 0.5], [x + 100, y + ny * up * w * 0.8]], '#2a2430'); poly(c, [[tx, ty], [x + 46, ty + h * 0.5], [x + 100, y + ny * up * w * 0.8], [x + 10, y + ny * up * w * 0.8]], '#15111c'); poly(c, [[x - 30, ty + h * 0.4], [tx, ty], [tx + 8, ty + h * 0.3], [x - 14, ty + h * 0.6]], '#8a7f9c'); brush(c, [[x - 90, y + ny * up * w * 0.8], [x - 30, ty + h * 0.4], [tx, ty], [x + 46, ty + h * 0.5], [x + 100, y + ny * up * w * 0.8]], 11); }
    poly(c, [...L, ...[...R].reverse()], '#1a1838'); poly(c, [...L, ...mid.slice(a, b + 1).map(([x, y, w], i) => [x + nor[a + i][0] * w * 0.2, y + nor[a + i][1] * w * 0.2]).reverse()], '#2e2f66'); poly(c, [...R, ...mid.slice(a, b + 1).map(([x, y, w], i) => [x - nor[a + i][0] * w * 0.55, y - nor[a + i][1] * w * 0.55]).reverse()], '#0a0918');
    for (let i = a; i < b; i++) { const [x, y, w] = mid[i]; const [nx, ny] = nor[i]; for (let q = -3; q <= 3; q++) { const u = (q + (i % 2) * 0.5) / 3.6; if (Math.abs(u) > 0.92) continue; const px = x + nx * w * u; const py = y + ny * w * u; const r = w * 0.17; c.strokeStyle = u > 0.1 ? '#5f66b0' : '#2a2a58'; c.lineWidth = Math.max(2, w * 0.022); c.beginPath(); c.arc(px, py, r, Math.atan2(-nx, ny) - 1.4, Math.atan2(-nx, ny) + 1.4); c.stroke(); } }
    brush(c, L, 17); brush(c, R, 20);
  }
  // Seams of starlight down its whole length.
  c.globalCompositeOperation = 'lighter'; const r = rng(66); for (let i = 0; i < n; i++) { const [x, y, w] = mid[i]; const [nx, ny] = nor[i]; const u = 0.35 * Math.sin(i * 0.24); glow(c, x + nx * w * u, y + ny * w * u, 26 + r() * 20, '90,200,255', 0.8); if (i % 2) glow(c, x + nx * w * (r() * 1.6 - 0.8), y + ny * w * (r() * 1.6 - 0.8), 9 + r() * 12, '226,240,255', 1); } c.globalCompositeOperation = 'source-over';
  // The loop of the tail ends in a fin like a torn sail.
  poly(c, [[2350, 1330], [2260, 1230], [2290, 1330], [2210, 1360], [2300, 1390], [2280, 1470], [2370, 1390]], '#3a3f86'); brush(c, [[2350, 1330], [2260, 1230], [2290, 1330], [2210, 1360], [2300, 1390], [2280, 1470], [2370, 1390]], 10);
  head(c);
});
/** The head, in three-quarter profile, facing screen-left. One horn, on the nose, and it is carved. */
function head(c: Ctx) {
  c.save(); c.translate(640, 330);
  for (let i = 0; i < 5; i++) { const y = 70 + i * 34; const p = [[120, y], [280 + i * 14, y - 60 + i * 26], [390 - i * 20, y - 90 + i * 52], [230, y + 40]]; poly(c, p, i % 2 ? '#2e2f66' : '#4a4c94'); brush(c, [...p, p[0]], 9); }
  const skull = [[160, 250], [190, 90], [110, -20], [-20, -70], [-170, -50], [-330, 20], [-420, 84], [-400, 128], [-250, 150], [-100, 170], [-20, 230], [60, 300]]; const jaw = [[60, 300], [-40, 262], [-150, 236], [-300, 226], [-390, 212], [-360, 262], [-210, 310], [-60, 350], [80, 360], [150, 300]];
  poly(c, [[60, 250], [-60, 190], [-260, 160], [-400, 150], [-380, 210], [-200, 240], [-40, 280]], '#5c0f24'); poly(c, jaw, '#1a1838'); brush(c, [...jaw, jaw[0]], 16); poly(c, skull, '#25265a'); poly(c, [[110, -20], [-20, -70], [-170, -50], [-330, 20], [-420, 84], [-300, 60], [-120, 30], [40, 50], [150, 130]], '#474a96'); brush(c, [...skull, skull[0]], 18);
  for (let i = 0; i < 8; i++) { const x = -370 + i * 46; poly(c, [[x - 15, 128 + i * 4], [x + 15, 131 + i * 4], [x - 3, 186 + i * 5]], '#f2ecd6'); poly(c, [[x - 6, 218 + i * 4], [x + 20, 224 + i * 5], [x + 2, 178 + i * 5]], '#d8cfb4'); }
  const horn = [[-330, 24], [-352, -120], [-430, -262], [-392, -276], [-290, -150], [-226, -20]]; poly(c, horn, '#e8dcc0'); poly(c, [[-392, -276], [-290, -150], [-226, -20], [-280, 0], [-310, -120]], '#9a8a74'); brush(c, [...horn, horn[0]], 14); for (let i = 0; i < 5; i++) { okir(c, -318 - i * 14, -20 - i * 46, -1.9, 44 - i * 5, i % 2 ? 1 : -1, ['#5a4a6a', '#c98f36'], 3, i); }
  for (const [x, y, L] of [[-390, 150, 230], [-360, 246, 190]]) brush(c, [[x, y], [x - 70, y + 60], [x - 60, y + L * 0.7], [x - 130, y + L]], 17, '#6a70c0');
  poly(c, [[-210, 40], [-140, 6], [-60, 20], [-90, 72], [-170, 78]], '#05040c'); c.restore();
}
/** Eyes that wax with the eclipse, chains that pull, and the throne riveted to the brow. Coordinates are the serpent bitmap's. */
function bakunawa(ctx: Ctx, x: number, y: number, k: number, t: number, o: { roar?: number; chains?: boolean; throne?: boolean } = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 0.0004) * 22 * k); ctx.scale(k, k); ctx.translate(-1300, -900); ctx.rotate(Math.sin(t * 0.0003) * 0.012);
  ctx.drawImage(serpent(), 0, 0);
  if (o.chains !== false) for (const [a, b, w] of [[[1500, 1050], [1330, -200], 34], [[1000, 1060], [700, 1700], 34], [[1900, 1220], [2560, 300], 28], [[640, 700], [60, 1400], 24]] as const) greatChain(ctx, [...a], [...b], w, 0.08, t);
  lit(ctx, () => { const p = 0.7 + 0.3 * Math.sin(t * 0.0017); for (let i = 0; i < 22; i++) { const [px, py] = COIL(wrap(i / 22 + t * 0.00003, 1)); glow(ctx, px, py, 100, '90,190,255', 0.4 * p); } glow(ctx, 505, 372, 250, '255,226,150', 0.9); });
  // Lunar eye: a crescent that is almost full.
  disc(ctx, 503, 373, 40, '#fff2c4'); disc(ctx, 503 + 22, 367, 31, '#1a0612'); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(503, 373, 43, 0, TAU); ctx.stroke();
  if (o.throne) { ctx.save(); ctx.translate(700, 268); ctx.scale(0.24, 0.24); ctx.drawImage(bitmap('root-throne', 1600, 1000, (q) => { q.translate(0, 40); throne(q); }), -800, -960); ctx.restore(); lit(ctx, () => glow(ctx, 700, 150, 330, '255,214,130', 0.9)); }
  if (o.roar) lit(ctx, () => { for (let i = 0; i < 4; i++) { ctx.globalAlpha = clamp(1 - wrap(o.roar! + i / 4, 1)); ctx.strokeStyle = '#bfe0ff'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(230, 520, 120 + wrap(o.roar! + i / 4, 1) * 900, 2.2, 4.1); ctx.stroke(); } });
  ctx.restore();
}
function eclipseSky(s: Shot, sp: Space, dark: number, cx = 0) {
  const { ctx, cam, time: t } = s;
  wipe(ctx, vgrad(ctx, -600, 1000, dark > 0.5 ? [[0, '#120410'], [0.45, '#4a0f1c'], [0.78, '#b03a20'], [1, '#ff9a4a']] : [[0, '#4a5a8c'], [0.5, '#e8a468'], [1, '#ffe0a0']]));
  const x = cam.x + 60 + cx - wrap(sp.yaw + 180, 360) * 9 + 180 * 9; const y = 20;
  panorama(sp, `blood-far${dark > 0.5}`, (c) => { clouds(c, 5510, 0, 420, dark > 0.5 ? '110,20,30' : '255,226,180', 0.9, 80); clouds(c, 5511, 380, 820, dark > 0.5 ? '206,70,36' : '255,206,140', 0.7, 70); });
  lit(ctx, () => { glow(ctx, x, y, 760, '255,80,40', 0.8); glow(ctx, x, y, 380, '255,180,110', 0.9); });
  if (dark > 0) { for (let i = 0; i < 18; i++) okir(ctx, x + Math.cos((i / 18) * TAU) * 128, y + Math.sin((i / 18) * TAU) * 128, (i / 18) * TAU + 0.5, 130 + 30 * Math.sin(t * 0.002 + i), i % 2 ? 1 : -1, ['#a01c14', '#ff7a30', '#ffe0a0'], 0, i); disc(ctx, x - (1 - dark) * 240, y, 134, '#080106'); lit(ctx, () => { ctx.strokeStyle = '#ffd0a0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, 136, 0, TAU); ctx.stroke(); }); } else disc(ctx, x, y, 130, '#fff6d8');
}
/** One ship of each fleet, seen from the side. Tones: fire, water, earth, wind, nature. */
const FLEET: [string, string, string][] = [['#a3222c', '#4c0c16', '#ffcf5a'], ['#e8edf6', '#8a97b8', '#9fd0ff'], ['#a8703a', '#5c3820', '#ffbe5a'], ['#3f8f8c', '#1c4a4c', '#d0fff0'], ['#3d8a4c', '#1a4228', '#d8f08a']];
const warship = (i: number) => bitmap(`warship${i}`, 900, 640, (c) => { const [a, b, g] = FLEET[i]; c.lineJoin = 'round';
  for (const x of i === 2 ? [450] : [260, 450, 640]) { c.fillStyle = INK; c.fillRect(x - 9, 90, 18, 330); const w = 96; const p = [[x - w, 130], [x + w * 0.5, 110], [x + w, 350], [x - w * 0.6, 360]]; poly(c, p, a); poly(c, [[x + 6, 116], [x + w * 0.5, 110], [x + w, 350], [x + 20, 355]], b); brush(c, [...p, p[0]], 9); crest(c, [0, 1, 3, 2, 4][i], x - 8, 240, 1.1, g); }
  const hull = [[60, 400], [150, 420], [740, 420], [880, 360], [800, 500], [640, 580], [260, 580], [130, 510]]; poly(c, hull, a); poly(c, [[130, 510], [800, 500], [640, 580], [260, 580]], b); brush(c, [...hull, hull[0]], 13); c.fillStyle = g; c.fillRect(150, 432, 620, 11); for (let k = 0; k < 8; k++) { c.fillStyle = INK; c.fillRect(200 + k * 68, 462, 30, 24); c.fillStyle = g; c.fillRect(205 + k * 68, 466, 20, 15); }
  if (i === 4) for (let k = 0; k < 9; k++) okir(c, 120 + k * 80, 420, -1.2, 80, k % 2 ? 1 : -1, ['#1a4228', '#7ad07a'], 4, k); if (i === 2) { brush(c, [[300, 410], [460, 190], [640, 150]], 24); brush(c, [[300, 410], [460, 190], [640, 150]], 13, '#8c5a30'); disc(c, 640, 150, 30, '#3a2a24'); } });
function armada(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s; const dark = spec.eclipseAt === undefined ? 1 : done(spec.eclipseAt, elapsed, 1800); const f = bolt(t); const rise = spec.riseAt === undefined ? 1 : 1 - Math.pow(1 - done(spec.riseAt, elapsed, 5200), 2);
  onStage(ctx, cam, lensOf(s), (sp) => {
    eclipseSky(s, sp, dark);
    const things: Thing[] = [];
    if (spec.serpent !== false) things.push({ x: 900, z: 3000, near: 500, draw: () => { const wide = spec.roarAt !== undefined; const [x, y] = sp.p(wide ? 1000 : 900, (wide ? 330 : 760) - (1 - rise) * 2100, 3000); bakunawa(ctx, x, y, (wide ? 0.72 : 1.02) * sp.s(3000) * 2.1, t, { throne: true, roar: spec.roarAt !== undefined && since(spec.roarAt, elapsed) > 0 ? since(spec.roarAt, elapsed) / 700 : undefined }); } });
    if (spec.boil) for (let i = 0; i < 15; i++) { const x = -3200 + i * 560; const k = clamp(since(spec.boil < 0 ? -1 : spec.boil, elapsed) / 1600 - (i % 4) * 0.1); things.push({ x, z: 2300 + (i % 2) * 260, near: 400, draw: () => { const h = 1500 * k * (0.7 + 0.3 * Math.sin(i * 2.2)); const [px, py] = sp.p(x, -500 + h, 2300); const q = sp.s(2300) * 2.2; ctx.drawImage(bank(i % 3, ['#c89a90', '#ffe0cc', '#ffffff']), px - 850 * q, py - 300 * q, 1700 * q, 620 * q + h); } }); }
    if (spec.fleet) things.push(...Array.from({ length: 26 }, (_, i): Thing => { const a = i * 2.39996; const d = 1100 + ((i * 397) % 2500); const x = 800 + Math.cos(a) * d; const z = 260 + Math.abs(Math.sin(a)) * d * 0.9 * (i % 6 ? 1 : -1); return { x, z, near: 420, draw: () => { const [px, py] = sp.p(x + Math.sin(t * 0.0003 + i) * 60, 160 + ((i * 211) % 900) + Math.sin(t * 0.0009 + i) * 24, z); const q = sp.s(z, x) * (i % 5 === 0 ? 1.1 : 0.72); ctx.save(); ctx.translate(px, py); if (x > 800) ctx.scale(-1, 1); ctx.drawImage(warship(i % 5), -450 * q, -320 * q, 900 * q, 640 * q); ctx.restore(); if (spec.firing) { const u = wrap(t * 0.0011 + i * 0.37, 1); if (u < 0.4) lit(ctx, () => { const w = i % 5 === 1 ? '130,190,255' : '255,130,50'; const [tx, ty] = sp.p(900, 760, 3000); const hx = lerp(px, tx, u * 2.5); const hy = lerp(py, ty, u * 2.5); glow(ctx, px, py, 150 * (1 - u * 2.5) * q * 2, w, 1); brush(ctx, [[lerp(px, tx, Math.max(0, u * 2.5 - 0.16)), lerp(py, ty, Math.max(0, u * 2.5 - 0.16))], [hx, hy]], 17, `rgb(${w})`); glow(ctx, hx, hy, 70, w, 1); }); } } }; }));
    if (spec.spears) for (let i = 0; i < 16; i++) { const u = wrap(t * 0.0009 + i * 0.173, 1); const x = -700 + ((i * 419) % 3000); const z = 300 + ((i * 257) % 1500); things.push({ x, z, near: 160, draw: () => { const [px, py] = sp.p(x - u * 500, 1900 - u * 2600, z); const q = sp.s(z, x); lit(ctx, () => { brush(ctx, [[px + 150 * q, py - 420 * q], [px + 40 * q, py - 120 * q], [px, py]], 34 * q, `rgb(${['255,150,190', '255,230,150', '150,240,255'][i % 3]})`, i); glow(ctx, px, py, 120 * q, '255,246,255', 0.9); }); } }); }
    things.push(...ringOf(12, 1500, 600, t * 0.00002, (i, x, z) => cloudBank(sp, i, x, z, -760, dark > 0.5 ? ['#4a1020', '#a8341f', '#ff9450'] : ['#c89070', '#ffd0a0', '#fff0d0'], 1.9), 380));
    inOrder(sp, things);
    if (f > 0.15) { const q = rng(Math.floor(t / 2700) + 9); let [x, y] = [300 + q() * 1000, -400]; const pts = [[x, y]]; while (y < 520) { x += (q() - 0.5) * 210; y += 60 + q() * 70; pts.push([x, y]); } lit(ctx, () => { brush(ctx, pts, 32, `rgba(255,90,70,${f})`); brush(ctx, pts, 12, `rgba(255,244,220,${f})`); }); }
    if (spec.aloft) return;
    if (spec.shipDeck) {
      if (sp.edgeOn) { ctx.fillStyle = vgrad(ctx, 844, 960, [[0, '#ffcf6a'], [0.1, '#8c2a26'], [1, '#2a0a10']]); ctx.fillRect(-1400, 846, 4400, 700); } else { slabs(sp, { x0: -1100, x1: 2700, z0: -420, z1: 420, w: 520, d: 74, near: [122, 60, 44], far: [186, 104, 62], seed: 555, joint: '#2a0c10', sheen: [255, 190, 130], lightX: 900 }); }
      const rail: Thing[] = []; for (const z of [430, -440]) for (let x = -1100; x < 2700; x += 190) rail.push({ x, z, near: 110, draw: () => { box(sp, x - 14, x + 14, 0, 120, z - 14, z + 14, '#a3222c', '#4c0c16', '#ffcf5a', 4); box(sp, x, x + 190, 112, 136, z - 10, z + 10, '#c8963a', '#7a5218', '#ffe6a0', 4); } });
      for (const x of [-260, 1880]) rail.push({ x, z: 250, near: 120, draw: () => sp.plane(250, (c) => { c.fillStyle = INK; c.fillRect(x - 46, -1700, 92, 1700); c.fillStyle = '#7a3a28'; c.fillRect(x - 38, -1700, 76, 1700); c.fillStyle = '#d88a4a'; c.fillRect(x - 38, -1700, 20, 1700); const w = Math.sin(t * 0.0014 + x) * 24; const q = [[x - 520, -1400], [x + 520, -1400], [x + 460 + w, -560], [x, -480 + w], [x - 460 + w, -560]]; poly(c, q, '#a3222c'); poly(c, [[x, -1400], [x + 520, -1400], [x + 460 + w, -560], [x, -480 + w]], '#7a1620'); brush(c, [...q, q[0]], 15); crest(c, 0, x, -940, 4.6, '#ffcf5a'); }, x) });
      inOrder(sp, rail);
    } else shelf(sp, { rx: 1300, rz: 560, top: '#5a3434', side: ['#3a1c24', '#260f18'], seed: 12 });
    if (f) lit(ctx, () => { ctx.fillStyle = `rgba(255,120,90,${f * 0.12})`; ctx.fillRect(-1400, -1400, 4400, 3700); });
  }, s.view);
}

/* ------------------------------------------------ on its back --- */
const scaleArt = (i: number) => bitmap(`bscale${i % 4}`, 300, 260, (c) => { const tone = [['#2b2c5e', '#14142e', '#6a70c0'], ['#232450', '#101026', '#565ca8'], ['#31326c', '#181838', '#7c84d4'], ['#28243c', '#130f20', '#6c6488']][i % 4]; const p = [[10, 40], [150, 6], [290, 40], [270, 170], [150, 254], [30, 170]]; poly(c, p, tone[0]); poly(c, [[150, 6], [290, 40], [270, 170], [150, 254]], tone[1]); poly(c, [[10, 40], [150, 6], [150, 40], [40, 72]], tone[2]); brush(c, [...p, p[0]], 13); });
function spine(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s; const f = bolt(t); const tilt = ((spec.pitch ?? 0) * Math.PI) / 180;
  if (spec.serpentEye !== undefined) { planetEye(s); return; }
  onStage(ctx, cam, lensOf(s), (sp) => {
    ctx.save(); ctx.translate(cam.x, 850); ctx.rotate(-tilt * 0.55); ctx.translate(-cam.x, -850);
    eclipseSky(s, sp, 1, 80);
    const things: Thing[] = ringOf(12, 1700, 700, t * 0.00003, (i, x, z) => cloudBank(sp, i, x + Math.sin(t * 0.0002 + i) * 300, z, -520 + (i % 3) * 240, ['#4a1020', '#a8341f', '#ff9450'], 1.9), 400);
    // Fins like the ribs of drowned ships.
    for (let i = 0; i < 9; i++) { const x = -1100 + i * 480; const z = 620 + (i % 2) * 330; things.push({ x, z, near: 120, draw: () => sp.plane(z, (c) => { const h = 760 + (i % 3) * 220; const sw = Math.sin(t * 0.0006 + i) * 20; const p = [[x - 150, 0], [x - 40, -h * 0.6], [x + 110 + sw, -h], [x + 70, -h * 0.5], [x + 150, 0]]; poly(c, p, '#2b2c5e'); poly(c, [[x + 110 + sw, -h], [x + 70, -h * 0.5], [x + 150, 0], [x + 10, 0]], '#12122a'); brush(c, [...p, p[0]], 18); lit(c, () => { for (let k = 0; k < 7; k++) glow(c, x - 60 + k * 16, -k * h * 0.13 - 40, 34, '90,200,255', 0.8); }); }, x) }); }
    if (!spec.brow) for (const [x, z, h] of [[-300, 900, 1700], [1900, 1050, 1900], [700, 1500, 2200], [-900, -900, 1500]]) things.push({ x, z, near: 200, draw: () => { const a = sp.p(x, -40, z); const b = sp.p(x + 900 * Math.sign(800 - x || 1), h, z + 300); if (!spec.freed) greatChain(ctx, a, b, 62 * sp.s(z, x), 0.07, t); } });
    if (spec.brow) {
      things.push({ x: 800, z: 1500, near: 80, draw: () => { sp.plane(1500, (c) => { const p = [[560, 0], [600, -900], [500, -1700], [610, -1760], [820, -1000], [1040, 0]]; poly(c, p, '#e8dcc0'); poly(c, [[610, -1760], [820, -1000], [1040, 0], [840, 0], [700, -960]], '#9a8a74'); brush(c, [...p, p[0]], 20); for (let k = 0; k < 7; k++) okir(c, 700 + (k % 2) * 40, -120 - k * 200, -1.6, 180 - k * 14, k % 2 ? 1 : -1, ['#5a4a6a', '#c98f36'], 5, k); }); } });
      if (spec.throne) things.push({ x: 800, z: 900, near: 60, draw: () => sp.plane(900, (c) => { c.save(); c.translate(800 - 960, -1180); c.scale(1.2, 1.2); c.drawImage(bitmap('root-throne', 1600, 1000, (q) => { q.translate(0, 40); throne(q); }), 0, 0); c.restore(); lit(c, () => glow(c, 800, -520, 720, '255,206,110', 0.6)); }) });
      if (spec.orbs) for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + t * 0.0005; const x = 800 + Math.cos(a) * 620; const z = 860 + Math.sin(a) * 260; things.push({ x, z, near: 60, draw: () => { const [px, py] = sp.p(x, 620 + Math.sin(a * 2) * 120, z); const q = sp.s(z, x); poly(ctx, [[px, py - 90 * q], [px + 38 * q, py], [px, py + 90 * q], [px - 38 * q, py]], `rgb(${ORB[i]})`); poly(ctx, [[px, py - 90 * q], [px + 9 * q, py], [px, py + 90 * q], [px - 14 * q, py]], '#fff'); lit(ctx, () => glow(ctx, px, py, 280 * q, ORB[i], 0.9)); } }); }
    }
    inOrder(sp, things);
    if (sp.edgeOn) { ctx.fillStyle = vgrad(ctx, 844, 980, [[0, '#7c84d4'], [0.12, '#2b2c5e'], [1, '#0a0918']]); ctx.fillRect(-2000, 846, 5600, 900); } else {
      sp.face([[-2600, 0, -620], [4200, 0, -620], [4200, 0, 620], [-2600, 0, 620]], '#0a0918');
      // Molten light under the plates; then the plates, far rows first.
      lit(ctx, () => { for (let i = 0; i < 9; i++) spot(sp, -500 + i * 330, 0, -200 + ((i * 230) % 700), 300, i % 3 ? '255,100,40' : '190,80,255', 0.8 + 0.2 * Math.sin(t * 0.004 + i), 0.3); });
      for (let j = 0; j < 9; j++) { const z = 560 - j * 138; for (let i = -7; i < 15; i++) { const x = i * 262 + (j % 2) * 131; if (!sp.inFrame(x, z, 200)) continue; const breathe = Math.sin(t * 0.0009 + i * 0.5 + j) * 7; sp.ground(x, z, (c) => { c.rotate((sp.yaw / 180) * Math.PI); c.drawImage(scaleArt(i * 3 + j + 40), -139, -116 + breathe, 278, 236); }); } }
      for (let i = 0; i < 6; i++) { const x = -300 + i * 440; const z = -120 + ((i * 190) % 520); const u = wrap(t * 0.0004 + i * 0.29, 1); if (u < 0.35 && sp.beyond(x, z, 40) && !spec.brow) sp.plane(z, (c) => { for (let k = 0; k < 4; k++) okir(c, x + (k - 1.5) * 26, 0, -Math.PI / 2 + (k - 1.5) * 0.12, 460 * Math.sin((u / 0.35) * Math.PI), k % 2 ? 1 : -1, ['#8c140f', '#ff6a1c', '#ffe07a'], 5, k); lit(c, () => glow(c, x, -120, 330, '255,120,40', 0.8)); }, x); }
    }
    if (f > 0.15) { const q = rng(Math.floor(t / 2700) + 19); let [x, y] = [200 + q() * 1200, -500]; const pts = [[x, y]]; while (y < 560) { x += (q() - 0.5) * 210; y += 60 + q() * 70; pts.push([x, y]); } lit(ctx, () => { brush(ctx, pts, 34, `rgba(255,80,60,${f})`); brush(ctx, pts, 13, `rgba(255,244,220,${f})`); }); }
    ctx.restore();
    void elapsed;
  }, s.view);
}
/** Far below everything: an eye the size of a kingdom, open by one hair. */
function planetEye(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s; const k = done(spec.serpentEye, elapsed, 1500);
  onStage(ctx, cam, lensOf(s), () => {
    wipe(ctx, vgrad(ctx, -200, 1000, [[0, '#0a0508'], [0.7, '#1c0a12'], [1, '#3a0f14']]));
    for (let i = 0; i < 16; i++) ctx.drawImage(rock(i, ['#1c1418', '#2c2026', '#4a343c'], 'core'), -300 + wrap(i * 397, 2300), i % 2 ? -60 - (i % 5) * 30 : 640 + (i % 5) * 40, 420, 380);
    ctx.save(); ctx.translate(800, 470);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU + j * 0.12; const R = 1 + j * 0.24; ctx.save(); ctx.translate(Math.cos(a) * 560 * R, Math.sin(a) * 250 * R); ctx.rotate(a + Math.PI / 2); ctx.drawImage(scaleArt(i + j), -80, -66, 160, 132); ctx.restore(); }
    const open = 170 * k * (0.96 + 0.04 * Math.sin(t * 0.003)); ctx.beginPath(); ctx.moveTo(-520, 0); ctx.quadraticCurveTo(0, -open * 2, 520, 0); ctx.quadraticCurveTo(0, open * 2, -520, 0); ctx.closePath(); ctx.fillStyle = '#ffcf6a'; ctx.fill(); ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.stroke(); ctx.save(); ctx.clip(); const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 420); g.addColorStop(0, '#fff6c8'); g.addColorStop(0.35, '#ffb23c'); g.addColorStop(1, '#7a1a2c'); ctx.fillStyle = g; ctx.fillRect(-560, -340, 1120, 680); disc(ctx, 0, 0, 178, '#120410'); disc(ctx, 60, -16, 150, '#fff0c0'); disc(ctx, 78, -18, 132, '#1a0612'); ctx.restore();
    ctx.restore(); lit(ctx, () => { glow(ctx, 800, 470, 900, '255,150,60', 0.55 * k); });
  }, 0);
}

const back = (p: (s: Shot) => void, front?: (s: Shot) => void): Painter => ({ back: p, ...(front && { front }) });
export const MYTH_PLACES: Record<Extract<BackdropId, 'silver_blood_loom_chamber' | 'spire_glacier_causeway' | 'glacier_collapse_inferno' | 'northern_pine_campfire' | 'lupa_bato_golden_terraces' | 'gubat_diwa_bioluminescent_canopy' | 'emerald_council_hollow' | 'mythic_first_age_vision' | 'world_tree_sanctum' | 'blood_eclipse_armada_sky' | 'bakunawa_living_spine'>, Painter> = {
  silver_blood_loom_chamber: back(loom), spire_glacier_causeway: back(causeway(false), snow(1)), glacier_collapse_inferno: back(causeway(true), snow(0.6)), northern_pine_campfire: back(campfire, snow(0)),
  lupa_bato_golden_terraces: back(terraces), gubat_diwa_bioluminescent_canopy: back(canopy), emerald_council_hollow: back(hollow(false)), mythic_first_age_vision: back(vision, dream), world_tree_sanctum: back(hollow(true)),
  blood_eclipse_armada_sky: back(armada), bakunawa_living_spine: back(spine),
};
