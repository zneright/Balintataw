import type { BackdropId } from '../types/episode';
import { gust, belly, rope, type RopePoint } from '../physics/rigging';
import { onStage, type Space } from './CameraStage';
import { TAU, clamp, lerp, ramp, rng } from './math';
import { brush, disc, glow, okir, poly, stroke, vgrad, withDepth, type Ctx } from './paint';
import { GOLD_TONES, bank, citadel, panorama, range } from './dawnPlaces';
import { galleon } from './places';
import { isle, paleShip, skyRay, skyfall, suspension } from './places2';
import { L, R, clouds, type Painter, type Shot } from './scenery';
import { bitmap, box, lensOf, lit, slabs } from './stagePlaces';
import { inOrder, spot, wipe, type Thing } from './underPlaces';

/**
 * ALAPAAP
 * The galleon that climbs to it, the gate it keeps, the room Tala is given in
 * it, and the white ship moored beside it with a locked door. Built in
 * perspective: x across, h up, z away from the actors' line.
 */
const INK = '#070406';
const wrap = (v: number, n: number) => ((v % n) + n) % n;
const AZURE = '96,214,255';

/* ------------------------------------------------------ 1. the sky-galleon --- */
const DECK = { x0: -1700, x1: 2500, z: 470 };
/** Morning above the weather, and everything in it sliding past the ship. */
function heavens(sp: Space, t: number, low: number) {
  const { ctx } = sp;
  wipe(ctx, vgrad(ctx, -800, 1000, [[0, '#1f58a8'], [0.42, '#6fa8d6'], [0.66, '#ffd99a'], [1, '#fff1cc']]));
  panorama(sp, 'galleon-far', (c) => { range(c, 14, 700, 120, '#c9b7bb', '#ffe9c6'); clouds(c, 1610, 600, 820, '255,240,208', 0.9, 60); clouds(c, 1611, 690, 900, '255,206,140', 0.8, 50); });
  lit(ctx, () => { spot(sp, 2600, 900, 4200, 2300, '255,216,140', 0.7); spot(sp, 2600, 900, 4200, 460, '255,252,230', 1); });
  const things: Thing[] = [];
  for (let i = 0; i < 5; i++) { const z = 2400 + ((i * 1130) % 3400); const x = 5600 - wrap(i * 2300 + t * 0.12, 10400); things.push({ x, z, near: 500, draw: () => { const h = 300 + ((i * 670) % 1500); const [px, py] = sp.p(x, h + Math.sin(t * 0.0005 + i) * 24, z); const q = sp.s(z, x) * (2.2 + (i % 3)); isle(ctx, px, py, q, false, 1620 + i); skyfall(ctx, px - 70 * q, py + 14 * q, 22 * q, 420 * q, t + i * 300, false); } }); }
  // Sky-rays keep them company, one near enough to see the lights on its back.
  for (const [i, h, z, k] of [[0, 520, 1500, 1.7], [1, 1150, 2300, 2], [2, -260, 1250, 1.5], [3, 900, -1700, 1.8]]) { const x = 800 + Math.sin(t * 0.00016 + i * 1.9) * 900 + i * 240 - 300; things.push({ x, z, near: 420, draw: () => { const [px, py] = sp.p(x, h + Math.sin(t * 0.0008 + i * 2) * 70, z); skyRay(ctx, px, py, k * sp.s(z, x) * 1.3, t + i * 800, ['#5f93bd', '#335c86']); } }); }
  for (let i = 0; i < 16; i++) { const a = i * 2.4; const z = Math.sin(a) * (1500 + ((i * 397) % 2600)); const x = 5200 - wrap(i * 730 + t * (0.3 + (i % 3) * 0.08), 9600); things.push({ x, z, near: 320, draw: () => { const [px, py] = sp.p(x, low + ((i * 83) % 220), z); const q = sp.s(z, x) * 2; ctx.drawImage(bank(i % 3, GOLD_TONES), px - 850 * q, py - 420 * q, 1700 * q, 620 * q); } }); }
  inOrder(sp, things);
}
/** A sail hung from its yard: seams, patches, and a belly that fills and spills with every gust. */
function sail(c: Ctx, x: number, y: number, w: number, h: number, t: number, seed: number, tone: [string, string, string]) {
  const n = 9; const m = 7;
  const at = (u: number, v: number): RopePoint => { const b = belly(t, u, v, seed); return [x + u * w - b * w * 0.1 + (u - 0.5) * -w * 0.08 * v, y + v * h + b * h * 0.13 - Math.sin(Math.PI * u) * h * 0.1 * v]; };
  for (let i = 0; i < n; i++) {
    const u0 = i / n; const u1 = (i + 1) / n; const strip: RopePoint[] = [];
    for (let k = 0; k <= m; k++) strip.push(at(u0, k / m));
    for (let k = m; k >= 0; k--) strip.push(at(u1 + 0.004, k / m));
    // Light comes through the cloth where it is fullest.
    const k = belly(t, (u0 + u1) / 2, 0.55, seed); poly(c, strip, tone[k > 0.72 ? 0 : k > 0.42 ? 1 : 2]);
  }
  c.lineJoin = 'round';
  for (let i = 0; i <= n; i++) brush(c, Array.from({ length: m + 1 }, (_, k) => at(i / n, k / m)), i % n ? 5 : 15, i % n ? '#8f4a2e' : INK, i + seed);
  brush(c, Array.from({ length: n * 2 + 1 }, (_, i) => at(i / (n * 2), 1)), 14, INK, seed);
  for (const v of [0.34, 0.67]) brush(c, Array.from({ length: n * 2 + 1 }, (_, i) => at(i / (n * 2), v)), 7, '#a65a34', seed + 2);
}
const CLOTH: [string, string, string] = ['#fff0c4', '#f2bd78', '#cf7c46'];
function mastAndYards(c: Ctx, x: number, h: number, w: number, t: number, seed: number, foot: number) {
  sail(c, x - w * 0.8, -h * 0.98, w * 1.6, h * 0.36, t, seed + 1, CLOTH);
  sail(c, x - w, -h * 0.58, w * 2, h * 0.58 - foot, t, seed, CLOTH);
  c.fillStyle = '#4a2a1c'; c.fillRect(x - 30, -h * 1.16, 60, h * 1.16); c.fillStyle = '#9c6238'; c.fillRect(x - 30, -h * 1.16, 20, h * 1.16); stroke(c, x - 30, -h * 1.16, x - 30, 0, 8, INK, 1); stroke(c, x + 30, -h * 1.16, x + 30, 0, 10, INK, 2);
  for (const [y, q] of [[-h * 0.98, w * 0.92], [-h * 0.58, w * 1.12]]) { c.fillStyle = '#5a3622'; c.fillRect(x - q, y - 20, q * 2, 34); c.fillStyle = '#b87a48'; c.fillRect(x - q, y - 20, q * 2, 10); stroke(c, x - q, y - 20, x + q, y - 20, 7, INK, 3); stroke(c, x - q, y + 14, x + q, y + 14, 9, INK, 4); }
  for (let y = -160; y > -h; y -= 230) { c.fillStyle = '#d9c9a4'; c.fillRect(x - 34, y, 68, 26); c.fillStyle = '#8c7a5a'; c.fillRect(x + 8, y, 26, 26); }
  // Crow's nest and a long pennant.
  poly(c, [[x - 92, -h * 1.08], [x + 92, -h * 1.08], [x + 62, -h * 1.0], [x - 62, -h * 1.0]], '#7a4a2e'); brush(c, [[x - 92, -h * 1.08], [x, -h * 1.09], [x + 92, -h * 1.08]], 12);
  const p = Array.from({ length: 9 }, (_, i): RopePoint => [x - i * 46, -h * 1.15 + Math.sin(t * 0.008 - i * 0.9) * i * 3.4]); poly(c, [...p.map(([a, b], i) => [a, b - 24 + i * 2]), ...[...p].reverse().map(([a, b], i) => [a, b + 24 - (8 - i) * 2])], '#c22d3a');
}
function line(sp: Space, a: [number, number, number], b: [number, number, number], t: number, seed: number, w = 8, sag = 60) {
  if (!sp.beyond(a[0], a[2], -40) || !sp.beyond(b[0], b[2], -40)) return;
  const k = (sp.s(a[2], a[0]) + sp.s(b[2], b[0])) / 2;
  brush(sp.ctx, rope(sp.p(...a), sp.p(...b), t, { sag: sag * k, wind: k, seed }), w * k * 1.5, '#3d2417', seed);
}
function deck(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s;
  onStage(ctx, cam, lensOf(s), (sp) => {
    heavens(sp, t, -900);
    if (spec.approach) {
      // The archipelago, coming up over the bow.
      const k = lerp(spec.approach[0], spec.approach[1], ramp(elapsed, 0, 7000, 'inOut')); const x = lerp(11000, 6200, k); const z = 1100;
      if (sp.beyond(x, z, 0)) { const [px, py] = sp.p(x, 900, z); const q = sp.s(z, x) * 1.05; for (const d of [-1, 1]) { const [bx, by] = sp.p(x + 500, 1200, z - d * 3300); isle(ctx, bx, by, q * 3, false, 1650 + d); suspension(ctx, px + d * 1300 * q, py, bx, by, q * 3, false); } ctx.drawImage(citadel(), px - 1900 * q, py - 3000 * q, 3800 * q, 4600 * q); }
    }
    const things: Thing[] = [];
    // The hull is a wall of light on both flanks: wind-stone runes, breathing.
    if (!sp.edgeOn) slabs(sp, { x0: DECK.x0, x1: DECK.x1, z0: -DECK.z, z1: DECK.z, w: 560, d: 58, near: [150, 92, 54], far: [206, 146, 88], seed: 81, joint: '#371d13', sheen: [255, 214, 150], lightX: 1300 });
    // Long shadows of the rigging lie across the planks.
    if (!sp.edgeOn) { ctx.globalAlpha = 0.2; for (const [x, w] of [[120, 46], [420, 16], [980, 16], [1300, 46], [1620, 16]]) { const q = Math.sin(t * 0.0009 + x) * 30; sp.face([[x + q, 0, DECK.z], [x + w + q, 0, DECK.z], [x + w - 420 + q, 0, -DECK.z], [x - 420 + q, 0, -DECK.z]], '#2a1020'); } ctx.globalAlpha = 1; }
    for (const q of [-1, 1]) {
      const z = q * DECK.z;
      for (let x = DECK.x0; x < DECK.x1; x += 420) things.push({ x: x + 210, z, near: 170, draw: () => {
        for (let k = 0; k < 3; k++) box(sp, x + k * 140, x + k * 140 + 26, 0, 150, z - 13, z + 13, '#7a4a2e', '#4a2a1c', '#c98e54', 4);
        box(sp, x, x + 420, 150, 186, z - 26, z + 26, '#a3683c', '#5a3622', '#e8b06c', 5);
        const on = 0.6 + 0.4 * Math.sin(t * 0.0024 + x * 0.004);
        lit(ctx, () => { spot(sp, x + 210, 40, z + q * 30, 420, AZURE, 0.85 * on, 0.55); spot(sp, x + 210, 96, z - q * 16, 120, AZURE, 0.8 * on); });
        const [gx, gy] = sp.p(x + 210, 96, z - q * 14); const k = sp.s(z, x + 210); ctx.strokeStyle = `rgba(${AZURE},${0.55 + 0.45 * on})`; ctx.lineWidth = 6 * k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(gx, gy, 22 * k, 0.6, 5.2); ctx.moveTo(gx + 34 * k, gy); ctx.lineTo(gx + 74 * k, gy - 16 * k); ctx.moveTo(gx - 34 * k, gy); ctx.lineTo(gx - 74 * k, gy + 16 * k); ctx.stroke();
      } });
    }
    ([[-420, 1700, 520, 1], [1180, 2050, 640, 2], [2260, 1500, 430, 3]] as const).forEach(([x, h, w, k]) => things.push({ x, z: 210, near: 130, draw: () => {
      sp.plane(210, (c) => mastAndYards(c, x, h, w, t, k * 3, 640), x);
      for (const q of [-1, 1]) for (let i = 0; i < 4; i++) line(sp, [x - 210 + i * 140, 170, q * DECK.z], [x + (i - 1.5) * 10, h * 0.94, 210], t, k * 10 + i, 7, 26);
    } }));
    // The sterncastle and its wheel; the bow and the naga that looks ahead.
    things.push({ x: -1500, z: 0, near: 260, draw: () => { box(sp, -1700, -1080, 0, 260, -DECK.z + 40, DECK.z - 40, '#8a5434', '#5a3622', '#d39a5c', 6); box(sp, -1080, -960, 0, 130, -180, 180, '#a3683c', '#6a4028', '#e0a860', 5); sp.plane(0, (c) => { c.save(); c.translate(-1300, -400); c.rotate(Math.sin(t * 0.0011) * 0.5); c.strokeStyle = INK; c.lineWidth = 26; c.beginPath(); c.arc(0, 0, 92, 0, TAU); c.stroke(); c.strokeStyle = '#b87a48'; c.lineWidth = 15; c.stroke(); for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); stroke(c, 0, 0, 0, -132, 14, '#7a4a2e', i); } c.restore(); }, -1300); } });
    things.push({ x: 2700, z: 0, near: 260, draw: () => sp.plane(0, (c) => { c.lineCap = 'round'; for (const [w, col] of [[128, INK], [106, '#7a3a26'], [46, '#d9843e']] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(2420, -40); c.bezierCurveTo(2760, -120, 2860, -420, 2700, -620); c.quadraticCurveTo(2610, -760, 2800, -800); c.stroke(); } poly(c, [[2720, -880], [2990, -800], [2760, -730]], '#e8b04c'); disc(c, 2790, -812, 16, INK); disc(c, 2790, -812, 9, '#8ff4ff'); for (let i = 0; i < 5; i++) okir(c, 2690 - i * 14, -870 + i * 90, 2.6, 110, -1, ['#e8b04c'], 5, i); }, 2700) });
    ([[430, 330, 100], [540, 300, 76], [1620, 340, 110], [1500, -360, 90], [-140, -350, 100]] as const).forEach(([x, z, q], i) => things.push({ x, z, near: 110, draw: () => box(sp, x - q / 2, x + q / 2, 0, q * (i % 2 ? 0.8 : 1), z - q / 2, z + q / 2, i % 2 ? '#8a5a34' : '#a06a3c', '#5a3622', '#c98e52', 5) }));
    inOrder(sp, things);
    line(sp, [-420, 1500, 210], [1180, 1700, 210], t, 51, 8, 160); line(sp, [1180, 1700, 210], [2260, 1300, 210], t, 52, 8, 130); line(sp, [1180, 1200, 210], [2700, 700, 0], t, 53, 9, 90);
  }, s.view);
}
/** Aloft: a yard, a rope or the bowsprit for a floor, sails for walls, and two thousand metres of morning underneath. */
function aloft(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s;
  const roll = spec.heel ? lerp(spec.heel[0], spec.heel[1], ramp(elapsed, 200, 1300, 'inOut')) : Math.sin(t * 0.0009) * 2.2;
  onStage(ctx, cam, lensOf(s), (sp) => {
    // The ship heels; the horizon answers.
    ctx.save(); ctx.translate(800, 850); ctx.rotate((-roll * Math.PI) / 180); ctx.translate(-800, -850); ctx.scale(1, 1);
    heavens(sp, t, -1500);
    ctx.restore();
    // The deck they left, a long way down.
    if (sp.lens.hy < 420) { sp.face([[-900, -1700, 90], [1900, -1700, 40], [2500, -1700, 260], [1900, -1700, 520], [-900, -1700, 480]], '#b97e4c', 5); for (let z = 130; z < 480; z += 44) sp.face([[-880, -1698, z], [1900, -1698, z], [1900, -1698, z + 8], [-880, -1698, z + 8]], '#6f4128'); for (const x of [-500, 500, 1500]) lit(ctx, () => spot(sp, x, -1690, 40, 700, AZURE, 0.6)); }
    const things: Thing[] = [];
    if (!spec.bowsprit) {
      things.push({ x: 800, z: 520, near: 60, draw: () => sp.plane(520, (c) => { sail(c, -900, -1250, 1050, 1300, t, 4, CLOTH); sail(c, 1500, -1150, 1050, 1250, t, 7, CLOTH); sail(c, 270, -1500, 1120, 1020, t, 5, ['#ffe6b0', '#dd9a5c', '#b0603a']); }) });
      for (const x of [190, 1440]) things.push({ x, z: 330, near: 40, draw: () => sp.plane(330, (c) => { c.fillStyle = '#4a2a1c'; c.fillRect(x - 34, -2600, 68, 5000); c.fillStyle = '#9c6238'; c.fillRect(x - 34, -2600, 22, 5000); stroke(c, x - 34, -2600, x - 34, 2400, 9); stroke(c, x + 34, -2600, x + 34, 2400, 12); for (let y = -1100; y < 1100; y += 250) { c.fillStyle = '#d9c9a4'; c.fillRect(x - 38, y, 76, 28); c.fillStyle = '#8c7a5a'; c.fillRect(x + 10, y, 28, 28); } }, x) });
      for (let i = 0; i < 6; i++) things.push({ x: -300 + i * 420, z: 250, near: 0, draw: () => { line(sp, [-300 + i * 420, -900, 250], [-120 + i * 420, 1500, 250], t, 60 + i, 8, 0); if (i % 2) for (let k = 0; k < 9; k++) line(sp, [-240 + i * 420 + k * 9, 60 + k * 120, 250], [90 + i * 420 + k * 9, 60 + k * 120, 250], t, 80 + k, 5, 14); } });
    } else {
      // Nothing ahead of the bow but where they are going.
      things.push({ x: 1500, z: 4300, near: 400, draw: () => { const [px, py] = sp.p(1700, 300, 4300); const q = sp.s(4300, 1700) * 0.72; ctx.drawImage(citadel(), px - 1900 * q, py - 3000 * q, 3800 * q, 4600 * q); } });
      things.push({ x: -200, z: 200, near: -20, draw: () => sp.plane(200, (c) => { const at = (u: number, v: number): RopePoint => { const b = belly(t, u, v, 9); return [lerp(-760, 1100 - v * 900, u) + b * 70, lerp(-1500 + u * 1380, -120, v) + b * 60]; }; const m = 8; for (let i = 0; i < m; i++) { const strip = [...Array.from({ length: 7 }, (_, k) => at(i / m, k / 6)), ...Array.from({ length: 7 }, (_, k) => at((i + 1.05) / m, 1 - k / 6))]; poly(c, strip, CLOTH[belly(t, i / m, 0.5, 9) > 0.6 ? 0 : i % 2 ? 1 : 2]); } brush(c, Array.from({ length: 13 }, (_, i) => at(i / 12, 0)), 14); brush(c, Array.from({ length: 13 }, (_, i) => at(i / 12, 1)), 11); }, -200) });
      line(sp, [1230, 40, 0], [-500, 1700, 120], t, 71, 10, 30); line(sp, [1230, -40, 0], [200, -700, 60], t, 72, 9, 40);
    }
    inOrder(sp, things);
    // What they are standing on.
    ctx.save(); ctx.translate(800, 850); ctx.rotate((roll * 0.55 * Math.PI) / 180); ctx.translate(-800, -850);
    if (spec.rope) {
      const pts = rope([L - 200, 800], [R + 200, 800], t, { sag: 0, wind: 0.25, load: { at: 0.5, drop: 54 } });
      brush(ctx, pts.map(([x, y]) => [x, y + 9]), 40, INK, 1); brush(ctx, pts.map(([x, y]) => [x, y + 8]), 28, '#b48a56', 1);
      for (let i = 0; i < 120; i++) { const u = i / 120; const k = u * (pts.length - 1); const a = Math.floor(k); const [x0, y0] = pts[a]; const [x1, y1] = pts[Math.min(pts.length - 1, a + 1)]; const x = lerp(x0, x1, k - a); const y = lerp(y0, y1, k - a) + 8; stroke(ctx, x - 7, y + 11, x + 8, y - 11, 4.5, i % 3 ? '#6b4a2c' : '#f0d6a0', i); }
    } else {
      const tip = spec.bowsprit ? 1250 : R + 300;
      poly(ctx, spec.bowsprit ? [[L - 300, 842], [tip, 846], [tip + 16, 862], [tip, 880], [L - 300, 960]] : [[L - 300, 842], [tip, 842], [tip, 920], [L - 300, 920]], '#5a3622');
      poly(ctx, spec.bowsprit ? [[L - 300, 842], [tip, 846], [tip, 856], [L - 300, 880]] : [[L - 300, 842], [tip, 842], [tip, 864], [L - 300, 864]], '#d39a5c');
      brush(ctx, [[L - 300, 842], [400, 841], [tip, 843]], 11, INK, 1); brush(ctx, spec.bowsprit ? [[L - 300, 960], [400, 914], [tip, 880]] : [[L - 300, 920], [400, 922], [tip, 919]], 15, INK, 2);
      for (let x = -360; x < tip - 40; x += 232) { const h = spec.bowsprit ? lerp(110, 40, (x + 700) / 2000) : 82; ctx.fillStyle = INK; ctx.fillRect(x - 4, 834, 40, h + 10); ctx.fillStyle = '#e4d3aa'; ctx.fillRect(x, 838, 32, h); ctx.fillStyle = '#98835c'; ctx.fillRect(x + 19, 838, 13, h); for (let k = 0; k < 5; k++) stroke(ctx, x, 846 + k * (h / 5), x + 32, 842 + k * (h / 5), 3, '#7a6644', k); }
      if (!spec.bowsprit) for (let i = 0; i < 12; i++) brush(ctx, rope([-380 + i * 232, 918], [-148 + i * 232, 918], t, { sag: 92, seed: i }), 11, '#3d2417', i);
    }
    ctx.restore();
  }, s.view);
}
const galleonDeck: Painter = {
  back: (s) => (s.spec.rigging || s.spec.rope || s.spec.bowsprit ? aloft(s) : deck(s)),
  front({ ctx, cam, time: t, spec }) {
    // Loose sheets whip past the lens.
    withDepth(ctx, cam, 1.4, () => {
      const far = spec.rigging || spec.rope;
      for (const [x, w, i] of far ? [[60, 22, 1], [1590, 26, 2]] : [[-60, 24, 3]]) brush(ctx, rope([x - 90, -420], [x + 60, 1360], t, { wind: 2.6, seed: i }), w, '#1d100c', i);
    });
  },
};

/* --------------------------------------------------------- 2. the Grand Gate --- */
export const BANNERS: [name: string, cloth: string, dark: string, mark: string][] = [['apoy', '#c2262f', '#6f0f1b', '#ffcf5a'], ['tubig', '#2f62b0', '#173264', '#d8f0ff'], ['hangin', '#dfe6ee', '#94a3b8', '#2f8f92'], ['lupa', '#a8703a', '#5c3a20', '#f2d49a'], ['kalikasan', '#3d8a4c', '#1c4a2c', '#e6f2a0']];
export function crest(c: Ctx, k: number, x: number, y: number, s: number, col: string) {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round';
  if (k === 0) { for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; poly(c, [[Math.cos(a - 0.16) * 36, Math.sin(a - 0.16) * 36], [Math.cos(a) * (i % 2 ? 56 : 72), Math.sin(a) * (i % 2 ? 56 : 72)], [Math.cos(a + 0.16) * 36, Math.sin(a + 0.16) * 36]], col); } disc(c, 0, 0, 28, col); }
  else if (k === 1) for (const q of [-34, 0, 34]) { c.beginPath(); c.moveTo(-62, q); c.bezierCurveTo(-34, q - 34, -26, q + 30, 0, q); c.bezierCurveTo(26, q - 30, 34, q + 34, 62, q); c.stroke(); }
  else if (k === 2) for (const q of [0, 2.1, 4.2]) { c.beginPath(); for (let i = 0; i < 22; i++) { const a = q + i * 0.15; const r = 10 + i * 2.7; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); }
  else if (k === 3) { poly(c, [[-66, 50], [-24, -34], [0, 6], [22, -58], [68, 50]], col); }
  else { c.beginPath(); c.moveTo(0, 66); c.quadraticCurveTo(-70, 0, 0, -70); c.quadraticCurveTo(70, 0, 0, 66); c.fill(); c.strokeStyle = '#1c4a2c'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 60); c.lineTo(0, -40); c.moveTo(0, 20); c.lineTo(24, -6); c.moveTo(0, 0); c.lineTo(-22, -24); c.stroke(); }
  c.restore();
}
/** A banner as tall as a house. It takes the wind from the top down. */
export function banner(c: Ctx, k: number, x: number, h: number, t: number) {
  const [, cloth, dark, mark] = BANNERS[k]; const w = 118; const n = 9;
  const edge = (q: number, i: number): RopePoint => { const v = i / n; return [x + q * w + belly(t, 0.5, v, k * 3) * 60 * v * (0.6 + 0.4 * q), -h + v * h * 0.78 + Math.sin(t * 0.004 - v * 5 + q * 2 + k) * 14 * v]; };
  c.fillStyle = INK; c.fillRect(x - 17, -h - 90, 34, h + 90); c.fillStyle = '#e3ab48'; c.fillRect(x - 12, -h - 86, 24, h + 86); c.fillStyle = '#8f6226'; c.fillRect(x + 3, -h - 86, 9, h + 86); poly(c, [[x - 34, -h - 86], [x, -h - 190], [x + 34, -h - 86]], '#ffd573'); brush(c, [[x - 34, -h - 86], [x, -h - 190], [x + 34, -h - 86]], 9);
  const lft = Array.from({ length: n + 1 }, (_, i) => edge(-1, i)); const mid = Array.from({ length: n + 1 }, (_, i) => edge(0.15, i)); const rgt = Array.from({ length: n + 1 }, (_, i) => edge(1, i));
  poly(c, [...lft, [mid[n][0], mid[n][1] + 100], ...[...rgt].reverse()], cloth); poly(c, [...mid, [mid[n][0], mid[n][1] + 100], ...[...rgt].reverse()], dark);
  brush(c, lft, 11); brush(c, rgt, 13); brush(c, [lft[n], [mid[n][0], mid[n][1] + 100], rgt[n]], 11);
  c.fillStyle = '#e3ab48'; c.fillRect(x - w - 14, -h - 18, w * 2 + 28, 24); stroke(c, x - w - 14, -h - 18, x + w + 14, -h - 18, 7);
  const q = edge(0, 4); crest(c, k, q[0], q[1], 1.12, mark);
}
/** Towers of white coral-stone, tiered roofs, and a leaf of bronze sixty feet high. */
const gateArt = (dusk: boolean) => bitmap(`grand-gate${dusk}`, 3000, 1900, (c) => {
  const [stone, shade, line, gold, roof] = dusk ? ['#8d7c96', '#4d4164', '#332a4a', '#d99a3c', '#7a2c3a'] : ['#f6ead4', '#c79f8c', '#a37c74', '#e8ad48', '#b1452e'];
  c.translate(1500, 1900);
  c.fillStyle = stone; c.fillRect(-1500, -720, 3000, 720); c.fillStyle = shade; c.fillRect(-1500, -650, 3000, 40);
  for (let x = -1480; x < 1500; x += 148) { c.fillStyle = shade; c.beginPath(); c.arc(x + 74, -380, 46, Math.PI, 0); c.lineTo(x + 120, 0); c.lineTo(x + 28, 0); c.fill(); c.fillStyle = line; c.beginPath(); c.arc(x + 80, -374, 34, Math.PI, 0); c.lineTo(x + 114, 0); c.lineTo(x + 46, 0); c.fill(); if (dusk) { c.fillStyle = '#ffb85a'; c.fillRect(x + 62, -340, 36, 60); } stroke(c, x, -720, x, 0, 6, line, x); }
  c.fillStyle = gold; c.fillRect(-1500, -740, 3000, 26); stroke(c, -1500, -742, 1500, -742, 10);
  for (const q of [-1, 1]) {
    const x = q * 470; poly(c, [[x - 190, 0], [x - 160, -1180], [x + 160, -1180], [x + 190, 0]], stone); poly(c, [[x + 30, 0], [x + 24, -1180], [x + 160, -1180], [x + 190, 0]], shade); brush(c, [[x - 190, 0], [x - 172, -600], [x - 160, -1180]], 13); brush(c, [[x + 190, 0], [x + 172, -600], [x + 160, -1180]], 15);
    for (let k = 0; k < 4; k++) { const y = -1180 - k * 130; const w = 270 - k * 56; c.fillStyle = k % 2 ? gold : roof; c.beginPath(); c.moveTo(x - w - 30, y + 6); c.quadraticCurveTo(x - w * 0.6, y - 18, x - w * 0.42, y - 108); c.lineTo(x + w * 0.42, y - 108); c.quadraticCurveTo(x + w * 0.6, y - 18, x + w + 30, y + 6); c.quadraticCurveTo(x, y + 40, x - w - 30, y + 6); c.fill(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke(); poly(c, [[x + w * 0.06, y - 108], [x + w * 0.42, y - 108], [x + w * 0.62, y - 24], [x + w * 0.1, y + 14]], 'rgba(40,14,30,.26)'); }
    for (const y of [-1000, -760]) { c.fillStyle = line; c.beginPath(); c.arc(x - 30, y, 34, Math.PI, 0); c.lineTo(x + 4, y + 90); c.lineTo(x - 64, y + 90); c.fill(); if (dusk) { c.fillStyle = '#ffcf7a'; c.fillRect(x - 54, y, 48, 80); } }
  }
  // The leaf: okir from hinge to hinge, and a sun over it.
  c.fillStyle = dusk ? '#4a2a34' : '#8a4a2c'; c.beginPath(); c.moveTo(-290, 0); c.lineTo(-290, -640); c.quadraticCurveTo(-240, -980, 0, -1040); c.quadraticCurveTo(240, -980, 290, -640); c.lineTo(290, 0); c.fill(); c.strokeStyle = INK; c.lineWidth = 34; c.stroke(); c.strokeStyle = gold; c.lineWidth = 20; c.stroke();
  for (let i = 0; i < 5; i++) for (const q of [-1, 1]) okir(c, q * 40, -90 - i * 150, q > 0 ? -0.5 : Math.PI + 0.5, 210, q > 0 ? 1 : -1, [gold, '#fff0b8'], 5, i);
  stroke(c, 0, 0, 0, -1030, 9); c.save(); c.translate(0, -1170); crest(c, 0, 0, 0, 2, gold); disc(c, 0, 0, 34, '#fff0b8'); c.restore();
});
const spire = (dusk: boolean) => bitmap(`water-spire${dusk}`, 700, 2300, (c) => {
  const [a, b, d] = dusk ? ['#4a62a8', '#28366e', '#141b44'] : ['#6f9ad6', '#3c5fa8', '#1f3470'];
  poly(c, [[180, 2300], [230, 300], [470, 300], [520, 2300]], a); poly(c, [[370, 2300], [364, 300], [470, 300], [520, 2300]], b); brush(c, [[180, 2300], [206, 1300], [230, 300]], 14); brush(c, [[520, 2300], [494, 1300], [470, 300]], 16);
  for (let k = 0; k < 4; k++) { const y = 300 - k * 70; const w = 180 - k * 38; c.fillStyle = k % 2 ? '#dfeaf6' : d; c.beginPath(); c.moveTo(350 - w, y + 10); c.quadraticCurveTo(350 - w * 0.5, y - 10, 350 - w * 0.4, y - 60); c.lineTo(350 + w * 0.4, y - 60); c.quadraticCurveTo(350 + w * 0.5, y - 10, 350 + w, y + 10); c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); }
  for (let y = 420; y < 2200; y += 230) { c.strokeStyle = '#cfe6fb'; c.lineWidth = 8; c.beginPath(); for (let x = 224; x < 470; x += 6) c.lineTo(x, y + Math.sin(x * 0.07) * 14); c.stroke(); }
  // Where she stands: a balcony of white coral under a round moon-door.
  disc(c, 350, 760, 96, INK); disc(c, 350, 760, 84, '#101844'); disc(c, 350, 760, 60, dusk ? '#ffdf9a' : '#8fb6e6'); c.fillStyle = '#f2f5fb'; c.fillRect(120, 840, 460, 40); for (let x = 130; x < 570; x += 46) c.fillRect(x, 780, 16, 62); c.fillRect(120, 770, 460, 18); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(120, 770, 460, 110);
});
const nobles = (n: number, dusk: boolean) => bitmap(`nobles${n}${dusk}`, 1100, 330, (c) => {
  const r = rng(1700 + n); const own = BANNERS[n % 5];
  for (let i = 0; i < 14; i++) {
    const x = 50 + i * 76 + r() * 18; const h = 210 + r() * 46; const y = 322; const [, cloth, dark, mark] = r() > 0.35 ? own : BANNERS[(i + n) % 5]; const w = 34 + r() * 8;
    poly(c, [[x - w, y], [x - w * 0.5, y - h * 0.55], [x - w * 0.8, y - h * 0.76], [x, y - h * 0.84], [x + w * 0.8, y - h * 0.76], [x + w * 0.5, y - h * 0.55], [x + w, y]], cloth); poly(c, [[x + 5, y], [x + 4, y - h * 0.82], [x + w * 0.8, y - h * 0.76], [x + w * 0.5, y - h * 0.55], [x + w, y]], dark); c.fillStyle = mark; c.fillRect(x - w * 0.5, y - h * 0.56, w, 7); c.fillRect(x - w * 0.86, y - 26, w * 1.72, 6);
    disc(c, x, y - h * 0.92, 18, INK); disc(c, x, y - h * 0.92, 15, ['#a5704c', '#c98f64', '#8a5a3e'][i % 3]); c.fillStyle = '#1c1014'; c.beginPath(); c.arc(x, y - h * 0.95, 16, Math.PI, 0); c.fill(); if (i % 3 === 0) poly(c, [[x - 16, y - h * 0.98], [x - 10, y - h * 1.1], [x, y - h * 1.02], [x + 10, y - h * 1.1], [x + 16, y - h * 0.98]], mark); if (i % 4 === 2) { poly(c, [[x + 18, y - h * 0.6], [x + 54, y - h * 0.86], [x + 60, y - h * 0.62]], '#f3e6cc'); }
  }
  if (dusk) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(40,22,66,.42)'; c.fillRect(0, 0, 1100, 330); c.globalCompositeOperation = 'source-over'; }
});
const GATE_Z = 1500; const SPIRE_AT = { x: 1980, z: 1050 };
function citySky(sp: Space, t: number, dusk: boolean) {
  const { ctx } = sp;
  wipe(ctx, vgrad(ctx, -800, 1000, dusk ? [[0, '#0f1238'], [0.4, '#3a2a68'], [0.64, '#b0546c'], [1, '#ffb070']] : [[0, '#1c56ab'], [0.42, '#74b0dc'], [0.68, '#ffe6b0'], [1, '#fff6dc']]));
  panorama(sp, `city-far${dusk}`, (c) => { range(c, 24, 700, 110, dusk ? '#6a4470' : '#c4c2d0', dusk ? '#ff9a78' : '#fff0d2'); clouds(c, 1711, 610, 860, dusk ? '255,150,120' : '255,250,232', 0.8, 60); if (dusk) { const r = rng(9); for (let i = 0; i < 190; i++) disc(c, r() * 2400, r() * 520, 1 + r() * 2, '#fff2d8'); } });
  lit(ctx, () => { const [x, h] = dusk ? [-1900, 420] : [-700, 1900]; spot(sp, x, h, 4600, 2300, dusk ? '255,120,70' : '255,232,170', 0.7); spot(sp, x, h, 4600, 420, '255,250,226', 0.9); });
  const far: Thing[] = [];
  for (const [x, h, z, k, i] of [[-2700, 700, 3600, 2.7, 1], [3700, 900, 3900, 3, 2], [-1300, 1700, 5200, 2.2, 3], [2700, 2100, 5600, 2.1, 4], [-2400, 300, -2600, 2.4, 5], [3300, 700, -2900, 2.8, 6], [600, 1300, -4200, 2.6, 7]]) far.push({ x, z, near: 400, draw: () => { const [px, py] = sp.p(x, h + Math.sin(t * 0.0005 + i) * 22, z); const q = k * sp.s(z, x) * 1.5; isle(ctx, px, py, q, dusk, 1720 + i); skyfall(ctx, px - 100 * q, py + 18 * q, 30 * q, 520 * q, t + i * 400, dusk); skyfall(ctx, px + 120 * q, py + 18 * q, 20 * q, 440 * q, t + i * 900, dusk); } });
  inOrder(sp, far);
  // Golden bridges tie the islands to the pier.
  for (const [x0, h0, z0, x1, h1, z1] of [[-1250, 30, 900, -2500, 760, 3500], [2800, 30, 900, 3500, 960, 3800], [-1250, 30, -900, -2250, 340, -2500], [2800, 30, -900, 3150, 740, -2800]]) if (sp.beyond(x0, z0, 0) && sp.beyond(x1, z1, 0)) { const a = sp.p(x0, h0, z0); const b = sp.p(x1, h1, z1); suspension(ctx, a[0], a[1], b[0], b[1], 1.5, dusk); }
  for (const [i, h, z, k] of [[0, 1500, 3000, 1.9], [1, 1000, -2400, 1.8]]) { const x = wrap(t * (0.05 + i * 0.02) + i * 2600, 6800) - 2600; if (sp.beyond(x, z, 300)) { const [px, py] = sp.p(x, h + Math.sin(t * 0.0008 + i) * 50, z); skyRay(ctx, px, py, k * sp.s(z, x) * 1.5, t + i * 700, dusk ? ['#5a4a86', '#33285c'] : ['#6a9cc4', '#3c6890']); } }
  for (const [x, h, z, k] of [[-1900, 260, 1900, 1.5], [3300, 320, 1700, 1.6]]) if (sp.beyond(x, z, 200)) { const [px, py] = sp.p(x, h + Math.sin(t * 0.001 + x) * 12, z); galleon(ctx, px, py, k * sp.s(z, x), dusk, t); }
  if (sp.beyond(2900, -1900, 300)) { const [px, py] = sp.p(2900, 760, -1900); paleShip(ctx, px, py, 1.3 * sp.s(-1900, 2900), t); }
}
function gate(s: Shot) {
  const { ctx, cam, time: t, spec } = s; const dusk = !!spec.banquet;
  onStage(ctx, cam, lensOf(s), (sp) => {
    citySky(sp, t, dusk);
    slabs(sp, { x0: -1350, x1: 2950, z0: -1500, z1: GATE_Z, w: 260, d: 150, near: dusk ? [92, 74, 104] : [206, 180, 150], far: dusk ? [150, 104, 120] : [246, 228, 196], seed: 91, joint: dusk ? '#2c2040' : '#8d6f62', sheen: dusk ? [255, 176, 110] : [255, 246, 220], lightX: 500 });
    if (!sp.edgeOn) sp.ground(800, 0, (c) => { c.globalAlpha = dusk ? 0.55 : 0.8; for (const [r, w] of [[640, 20], [600, 6], [330, 14]]) { c.strokeStyle = '#d99a38'; c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); } for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU - Math.PI / 2; crest(c, i, Math.cos(a) * 465, Math.sin(a) * 465, 1.3, BANNERS[i][1]); } for (let i = 0; i < 20; i++) { c.rotate(TAU / 20); poly(c, [[-20, 330], [0, i % 2 ? 210 : 130], [20, 330]], '#d99a38'); } c.globalAlpha = 1; });
    const things: Thing[] = [];
    things.push({ x: 800, z: GATE_Z, near: 200, draw: () => { sp.panel(800, GATE_Z, (c) => c.drawImage(gateArt(dusk), -2150, -2720, 4300, 2723)); for (const x of [-900, 2500]) { const [px, py] = sp.p(x, 640, GATE_Z - 20); const q = sp.s(GATE_Z, x); skyfall(ctx, px, py, 130 * q, 660 * q, t + x, dusk); } } });
    things.push({ x: SPIRE_AT.x, z: SPIRE_AT.z, near: 200, draw: () => sp.plane(SPIRE_AT.z, (c) => c.drawImage(spire(dusk), SPIRE_AT.x - 385, -2360, 770, 2530), SPIRE_AT.x) });
    // Five tall banners, five crowns.
    BANNERS.forEach((_, k) => { const x = -340 + k * 570; const z = k === 2 ? 1250 : 1000 - Math.abs(k - 2) * 190; things.push({ x, z, near: 160, draw: () => sp.plane(z, (c) => banner(c, k, x, 1050, t), x) }); });
    BANNERS.forEach((_, k) => { const x = -340 + k * 570; const z = -1150; things.push({ x, z, near: 160, draw: () => sp.plane(z, (c) => banner(c, 4 - k, x, 980, t + 900), x) }); });
    ([[-520, 620, 0], [2080, 620, 1], [330, 860, 2], [1330, 860, 3], [-700, -300, 4], [2350, -200, 1], [180, -820, 3], [1500, -820, 0], [-820, 250, 2]] as const).forEach(([x, z, n]) => things.push({ x, z, near: 170, draw: () => sp.plane(z, (c) => c.drawImage(nobles(n, dusk), x - 460, -300 + Math.sin(t * 0.0016 + n * 2) * 3, 920, 302), x) }));
    if (dusk) {
      // Low tables, brass and fruit, and a net of lanterns overhead.
      ([[-240, 420], [1850, 420], [-260, -480], [1900, -480]] as const).forEach(([x, z], i) => things.push({ x, z, near: 150, draw: () => { box(sp, x - 330, x + 330, 70, 96, z - 80, z + 80, '#7a2c3a', '#4a1a28', '#b5823e', 5); sp.plane(z, (c) => { for (let k = 0; k < 7; k++) { const q = x - 280 + k * 92; if (k % 2) { disc(c, q, -118, 20, INK); disc(c, q, -118, 16, ['#e2552c', '#8fbd63', '#e8ad48'][(k + i) % 3]); disc(c, q + 22, -112, 13, '#c22d3a'); } else { poly(c, [[q - 16, -98], [q - 20, -140], [q + 20, -140], [q + 16, -98]], '#e8ad48'); poly(c, [[q + 4, -98], [q + 5, -140], [q + 20, -140], [q + 16, -98]], '#8f6226'); } } }, x); } }));
      for (let i = 0; i < 22; i++) { const a = i * 2.4; const x = 800 + Math.cos(a) * (300 + i * 54); const z = Math.sin(a) * (260 + i * 48); const h = 560 + Math.sin(i * 1.7) * 90; things.push({ x, z, near: 120, draw: () => { const [px, py] = sp.p(x + Math.sin(t * 0.0012 + i) * 10, h, z); const q = sp.s(z, x); stroke(ctx, px, py - 700 * q, px, py - 34 * q, 3 * q, '#2c1a24', i); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(px, py, 31 * q, 38 * q, 0, 0, TAU); ctx.fill(); ctx.fillStyle = i % 3 ? '#ffb347' : '#ff7a52'; ctx.beginPath(); ctx.ellipse(px, py, 26 * q, 33 * q, 0, 0, TAU); ctx.fill(); lit(ctx, () => glow(ctx, px, py, 150 * q, '255,184,90', 0.75)); } }); }
    }
    for (const x of [-1330, 2930]) for (let z = -1400; z < GATE_Z; z += 480) things.push({ x, z: z + 240, near: 150, draw: () => { box(sp, x - 26, x + 26, 0, 130, z, z + 470, dusk ? '#8d7c96' : '#f0e2ca', dusk ? '#4d4164' : '#c79f8c', '#e8ad48', 5); } });
    inOrder(sp, things);
    lit(ctx, () => { if (!dusk) for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(255,238,190,${0.045 + 0.03 * Math.sin(t * 0.0006 + i)})`; poly(ctx, [[-300, -700], [200 + i * 330, 1300], [380 + i * 330, 1300]]); ctx.fill(); } });
  }, s.view);
}
const PERCH = 700; const RING_Z = 2400;
/** The same square, with the floor dropped away under the spire. */
function balcony(s: Shot) {
  const { ctx, cam, time: t } = s; const dusk = !!s.spec.banquet;
  onStage(ctx, cam, lensOf(s), (sp) => {
    citySky(sp, t, dusk);
    const down = -PERCH;
    const at = (x: number, z: number): [number, number, number] => [x, down, z];
    sp.face([at(-1500, 500), at(3100, 500), at(3100, 3900), at(-1500, 3900)], dusk ? '#4a3a58' : '#e6d2b2', 6);
    if (dusk) lit(ctx, () => { const r = rng(1778); for (let i = 0; i < 60; i++) { const x = -1300 + r() * 4200; const z = 700 + r() * 3000; if (!sp.beyond(x, z, 0)) continue; const [px, py] = sp.p(x, down + 120, z); glow(ctx, px, py, 90 * sp.s(z, x), '255,180,90', 0.8); } });
    else if (sp.beyond(800, RING_Z, 0)) {
      const [cx, cy] = sp.p(800, down, RING_Z); const q = sp.s(RING_Z) * 0.72; const f = q * clamp(((850 + PERCH - sp.lens.hy) * sp.s(RING_Z)) / (sp.lens.D + RING_Z), 0.05, 0.8) * 1.4;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(q, f); for (const [r, w] of [[900, 26], [840, 9], [430, 20]]) { ctx.strokeStyle = '#d99a38'; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); } for (let i = 0; i < 20; i++) { ctx.rotate(TAU / 20); poly(ctx, [[-28, 430], [0, 200], [28, 430]], '#d99a38'); } ctx.restore();
      // Crowds as grains; and in the ring they have left open, one patch of frost.
      const r = rng(1777); for (let i = 0; i < 420; i++) { const a = r() * TAU; const d = 960 + r() * 1100; const x = 800 + Math.cos(a) * d; const z = RING_Z + Math.sin(a) * d * 0.8; if (z < 520 || z > 3850) continue; const [px, py] = sp.p(x, down + 60, z); const k = sp.s(z, x) * 0.72; ctx.fillStyle = BANNERS[(i * 7) % 5][i % 4 ? 1 : 2]; ctx.fillRect(px - 15 * k, py - 40 * k, 30 * k, 74 * k); disc(ctx, px, py - 52 * k, 14 * k, '#3a2220'); }
      lit(ctx, () => { const [fx, fy] = sp.p(660, down + 30, RING_Z); glow(ctx, fx, fy, 420 * q, '170,226,255', 0.9, 0.42); });
      for (const [x, col] of [[660, '#2a2630'], [960, '#b81f2c'], [430, '#5a1220']] as const) { const [px, py] = sp.p(x, down, RING_Z); poly(ctx, [[px - 26 * q, py], [px - 15 * q, py - 150 * q], [px + 15 * q, py - 150 * q], [px + 26 * q, py]], col); disc(ctx, px, py - 168 * q, 17 * q, '#3a2220'); }
    }
    BANNERS.forEach((_, k) => { const x = -700 + k * 750; const z = 3900; if (!sp.beyond(x, z, 0)) return; ctx.save(); const [px, py] = sp.p(x, down, z); const q = sp.s(z, x); ctx.translate(px - x * q, py); ctx.scale(q, q); banner(ctx, k, x, 1050, t); ctx.restore(); });
    if (!sp.edgeOn) slabs(sp, { x0: -500, x1: 2200, z0: -700, z1: 170, w: 180, d: 110, near: dusk ? [52, 58, 100] : [150, 166, 210], far: dusk ? [104, 104, 156] : [222, 232, 250], seed: 95, joint: dusk ? '#20244a' : '#5a6a9c' });
    if (sp.beyond(800, 180, 0)) { for (let x = -420; x < 2120; x += 120) box(sp, x, x + 30, 0, 96, 164, 192, dusk ? '#8088b8' : '#e6ecf8', dusk ? '#3c4478' : '#8f9cc4', dusk ? '#b4b8e0' : '#ffffff', 5); box(sp, -500, 2200, 96, 126, 148, 208, dusk ? '#9aa0cc' : '#f6f8fd', dusk ? '#4a5288' : '#9aa6cc', dusk ? '#c8cae8' : '#ffffff', 6); }
    if (sp.beyond(800, -700, 0)) sp.plane(-700, (c) => { c.fillStyle = '#4668b4'; c.fillRect(-700, -1500, 3200, 1500); for (let i = 0; i < 9; i++) { c.strokeStyle = '#9fc2ee'; c.lineWidth = 9; c.beginPath(); for (let x = -700; x < 2500; x += 20) c.lineTo(x, -160 - i * 160 + Math.sin(x * 0.012 + i) * 24); c.stroke(); } disc(c, 800, -420, 330, INK); disc(c, 800, -420, 306, '#151d50'); disc(c, 800, -420, 240, '#27347c'); });
  }, s.view);
}
const grandGate: Painter = { back: (s) => (s.spec.balcony ? balcony(s) : gate(s)) };

/* ------------------------------------------------- 3. the room they gave her --- */
const ROOM = { x0: -260, x1: 1960, z0: -900, z1: 760, h: 980 };
const windowWall = () => bitmap('tala-window', 2220, 980, (c) => {
  c.fillStyle = '#7d5a5c'; c.fillRect(0, 0, 2220, 980); const r = rng(1801);
  for (let y = 0; y < 980; y += 76) for (let x = -(y % 152 ? 60 : 0); x < 2220; x += 150) { const v = r(); c.fillStyle = v > 0.7 ? '#94706a' : v > 0.3 ? '#86625f' : '#6f4e55'; c.fillRect(x + 4, y + 4, 142, 68); c.fillStyle = 'rgba(255,214,160,.16)'; c.fillRect(x + 4, y + 4, 142, 8); }
  // Three great arches with nothing in them but morning.
  for (const x of [370, 1110, 1850]) { c.save(); c.beginPath(); c.moveTo(x - 270, 800); c.lineTo(x - 270, 380); c.quadraticCurveTo(x - 260, 110, x, 60); c.quadraticCurveTo(x + 260, 110, x + 270, 380); c.lineTo(x + 270, 800); c.closePath(); c.lineWidth = 60; c.strokeStyle = INK; c.stroke(); c.lineWidth = 44; c.strokeStyle = '#d8b48c'; c.stroke(); c.lineWidth = 12; c.strokeStyle = '#fff0c8'; c.stroke(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.fill(); c.restore(); }
  c.fillStyle = '#d8b48c'; c.fillRect(60, 796, 2100, 38); c.fillStyle = '#8a5f56'; c.fillRect(60, 834, 2100, 20); stroke(c, 60, 796, 2160, 796, 9);
  c.fillStyle = '#4a2a24'; c.fillRect(0, 0, 2220, 40); for (let x = 60; x < 2220; x += 210) { c.fillStyle = '#5e372c'; c.fillRect(x, 0, 56, 66); }
});
const sideWall = (n: number) => bitmap(`tala-side${n}`, 1660, 980, (c) => {
  c.fillStyle = '#5a3d46'; c.fillRect(0, 0, 1660, 980); const r = rng(1810 + n);
  for (let y = 0; y < 980; y += 76) for (let x = -(y % 152 ? 60 : 0); x < 1660; x += 150) { const v = r(); c.fillStyle = v > 0.7 ? '#74525a' : v > 0.3 ? '#674750' : '#523741'; c.fillRect(x + 4, y + 4, 142, 68); }
  c.fillStyle = '#4a2a24'; c.fillRect(0, 0, 1660, 40);
  if (n === 0) {
    // The Empire's sun, and the rack where a smith would look first.
    poly(c, [[180, 90], [560, 90], [560, 640], [370, 730], [180, 640]], '#9c1c2a'); poly(c, [[380, 90], [560, 90], [560, 640], [370, 730]], '#66101c'); brush(c, [[180, 90], [180, 640], [370, 730], [560, 640], [560, 90]], 12); crest(c, 0, 370, 360, 2, '#e8ad48');
    c.fillStyle = '#4a2a1c'; c.fillRect(800, 250, 640, 26); stroke(c, 800, 250, 1440, 250, 8); for (let i = 0; i < 6; i++) { const x = 850 + i * 104; stroke(c, x, 276, x, 560 - (i % 3) * 50, 16, '#8a5a34', i); if (i % 2) { c.fillStyle = INK; c.fillRect(x - 44, 530 - (i % 3) * 50, 88, 48); c.fillStyle = '#8b93a4'; c.fillRect(x - 38, 536 - (i % 3) * 50, 76, 36); } else { c.strokeStyle = '#6f7788'; c.lineWidth = 14; c.beginPath(); c.arc(x, 580 - (i % 3) * 50, 30, 0.5, 5.6); c.stroke(); } }
  } else {
    c.fillStyle = INK; c.fillRect(560, 230, 420, 750); c.fillStyle = '#5e3524'; c.fillRect(576, 246, 388, 734); for (let i = 0; i < 4; i++) stroke(c, 672 + i * 96, 246, 672 + i * 96, 980, 7); for (const y of [360, 760]) { c.fillStyle = '#b98a3e'; c.fillRect(576, y, 388, 30); } disc(c, 920, 620, 22, '#e8ad48');
    for (let k = 0; k < 3; k++) { c.fillStyle = '#4a2a1c'; c.fillRect(1100, 330 + k * 150, 430, 22); for (let i = 0; i < 9; i++) { c.fillStyle = ['#8f3a30', '#c99a4a', '#3f6e78', '#e0d2b2'][(i + k) % 4]; const h = 70 + ((i * 37) % 44); c.fillRect(1112 + i * 45, 330 + k * 150 - h, 38, h); } }
  }
});
function quarters(s: Shot) {
  const { ctx, cam, time: t, spec } = s; const night = !!spec.night;
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, '#241620');
    const [ex, ez] = sp.eye;
    const breath = 0.92 + 0.08 * Math.sin(t * 0.0007);
    if (ez < ROOM.z1) {
      // Outside first, then the wall with its holes laid over it.
      wipe(ctx, vgrad(ctx, -500, 900, night ? [[0, '#070b24'], [0.6, '#1f2c62'], [1, '#46598f']] : [[0, '#6d8fc8'], [0.4, '#f0b28e'], [0.72, '#ffe0a4'], [1, '#fff5d8']]));
      lit(ctx, () => { spot(sp, 1350, 620, 5200, 2300, night ? '120,150,230' : '255,206,120', 0.8); spot(sp, 1350, 620, 5200, night ? 260 : 460, night ? '232,240,255' : '255,254,236', 1); });
      for (const [x, h, z, k, i] of [[-900, 560, 4200, 3, 1], [2600, 760, 4600, 3.1, 2], [700, 360, 5600, 2.4, 3]]) if (sp.beyond(x, z, 0)) { const [px, py] = sp.p(x, h + Math.sin(t * 0.0005 + i) * 20, z); isle(ctx, px, py, k * sp.s(z, x) * 1.4, night, 1830 + i); }
      for (let i = 0; i < 9; i++) { const z = 1700 + i * 330; const x = wrap(i * 910 + t * 0.055, 7000) - 2700; if (!sp.beyond(x, z, 200)) continue; const [px, py] = sp.p(x, -140 + ((i * 71) % 170), z); const q = sp.s(z, x) * 1.9; ctx.globalAlpha = night ? 0.4 : 0.95; ctx.drawImage(bank(i % 3, GOLD_TONES), px - 850 * q, py - 420 * q, 1700 * q, 620 * q); ctx.globalAlpha = 1; }
      sp.wall(windowWall(), ROOM.x0, ROOM.z1, ROOM.x1, ROOM.z1, ROOM.h);
    }
    if (ex > ROOM.x0) sp.wall(sideWall(0), ROOM.x0, ROOM.z0, ROOM.x0, ROOM.z1, ROOM.h);
    if (ex < ROOM.x1) sp.wall(sideWall(1), ROOM.x1, ROOM.z1, ROOM.x1, ROOM.z0, ROOM.h);
    if (ez > ROOM.z0) sp.wall(sideWall(1), ROOM.x1, ROOM.z0, ROOM.x0, ROOM.z0, ROOM.h);
    slabs(sp, { x0: ROOM.x0, x1: ROOM.x1, z0: ROOM.z0, z1: ROOM.z1, w: 210, d: 120, near: night ? [52, 44, 72] : [120, 82, 76], far: night ? [84, 84, 126] : [208, 156, 116], seed: 97, joint: '#3a2230' });
    // The windows lie down across the floor, all the way to the desk.
    if (!sp.edgeOn) lit(ctx, () => { ctx.globalAlpha = 0.34 * breath; for (const x of [110, 850, 1590]) for (const [a, b, z0, z1] of [[-250, -12, 690, 100], [12, 250, 690, 100], [-250, -12, 60, -640], [12, 250, 60, -640]]) sp.face([[x + a - (690 - z0) * 0.5, 1, z0], [x + b - (690 - z0) * 0.5, 1, z0], [x + b - (690 - z1) * 0.5, 1, z1], [x + a - (690 - z1) * 0.5, 1, z1]], night ? '#4a62b0' : '#ff9e4a'); ctx.globalAlpha = 1; });
    const things: Thing[] = [];
    // The desk, his reed and ink, and a long shadow behind it.
    things.push({ x: 1330, z: 330, near: 120, draw: () => {
      box(sp, 1060, 1620, 196, 226, 230, 450, '#8a5434', '#5a3622', '#c98e54', 5); for (const x of [1080, 1570]) box(sp, x, x + 30, 0, 196, 250, 430, '#6d3f28', '#4a2a1c', '#8a5434', 4);
      sp.plane(330, (c) => { poly(c, [[1130, -230], [1300, -236], [1310, -228], [1140, -222]], '#efe6d2'); for (let i = 0; i < 3; i++) { poly(c, [[1420 + i * 46, -226], [1412 + i * 46, -262 - i * 6], [1452 + i * 46, -262 - i * 6], [1444 + i * 46, -226]], ['#1c1620', '#8f3a30', '#3f6e78'][i]); } stroke(c, 1432, -258, 1470, -350, 8, '#6b4329', 1); disc(c, 1200, -240, 14, '#e8ad48'); }, 1330);
    } });
    // The portable anvil: Imperial field issue, brass-bound, on a drum of teak.
    things.push({ x: 250, z: 300, near: 120, draw: () => { box(sp, 170, 330, 0, 190, 230, 380, '#6d3f28', '#4a2a1c', '#a3683c', 5); sp.plane(300, (c) => { poly(c, [[190, -190], [206, -226], [180, -256], [120, -272], [60, -296], [60, -304], [380, -304], [380, -266], [320, -250], [300, -226], [316, -190]], '#454b5a'); poly(c, [[60, -304], [380, -304], [374, -290], [74, -290]], '#c2c9d6'); brush(c, [[190, -190], [206, -226], [180, -256], [60, -300], [380, -304], [380, -266], [300, -226], [316, -190]], 9); c.fillStyle = '#c98e34'; c.fillRect(166, -150, 168, 18); c.fillRect(166, -60, 168, 18); }, 250); } });
    things.push({ x: 1700, z: -420, near: 160, draw: () => { box(sp, 1420, 1940, 0, 96, -640, -200, '#6d3f28', '#4a2a1c', '#e8dcc4', 5); box(sp, 1420, 1940, 96, 130, -640, -500, '#c23a44', '#7a1a26', '#e2606a', 4); } });
    inOrder(sp, things);
    // Dawn through the arches, thick with dust.
    if (sp.beyond(850, 700, 0)) lit(ctx, () => { for (const x of [110, 850, 1590]) { const [ax, ay] = sp.p(x - 230, 860, 740); const [bx] = sp.p(x + 230, 860, 740); const [cx, cy] = sp.p(x - 640, 0, 20); const [dx] = sp.p(x - 60, 0, 20); const g = ctx.createLinearGradient(0, ay, 0, cy); g.addColorStop(0, night ? 'rgba(120,150,240,.22)' : `rgba(255,214,140,${0.36 * breath})`); g.addColorStop(1, 'rgba(255,190,110,0)'); poly(ctx, [[ax, ay], [bx, ay], [dx, cy], [cx, cy]], g); } for (let i = 0; i < 34; i++) { const [px, py] = sp.p(-100 + ((i * 271) % 1900), wrap(i * 137 - t * 0.012, 820), -100 + ((i * 191) % 700)); glow(ctx, px, py, 5 + (i % 4) * 2, night ? '170,196,255' : '255,232,180', 0.35 + 0.35 * Math.sin(t * 0.001 + i)); } });
  }, s.view);
}
const forgeQuarters: Painter = { back: quarters };

/* ---------------------------------------------------------- 4. the white ship --- */
/** Distant strikes on an irregular clock, 0..1. Pure in time. */
export const bolt = (t: number) => { const n = Math.floor(t / 2700); const k = t - n * 2700 - 500 - ((n * 733) % 1300); return k < 0 || k > 420 ? 0 : k < 70 ? 1 : k < 130 ? 0.25 : 1 - (k - 130) / 290; };
const hull = (bay: boolean) => bitmap(`brig-hull${bay}`, 2400, 1000, (c) => {
  c.fillStyle = vgrad(c, 0, 1000, [[0, '#59657d'], [0.45, '#a9b5c8'], [1, '#5d6880']]); c.fillRect(0, 0, 2400, 1000);
  // Overlapping plates: the ship wears the Order's own scales.
  for (let y = -40; y < 1000; y += 92) for (let x = (y / 92) % 2 ? -60 : 0; x < 2400; x += 120) { c.fillStyle = (x + y) % 240 ? 'rgba(236,243,252,.14)' : 'rgba(40,50,74,.16)'; c.beginPath(); c.arc(x + 60, y, 60, 0, Math.PI); c.fill(); c.strokeStyle = 'rgba(46,56,80,.5)'; c.lineWidth = 4; c.stroke(); }
  for (const x of [400, 1200, 2000]) { disc(c, x, 420, 188, INK); disc(c, x, 420, 178, '#dfe7f2'); c.save(); c.beginPath(); c.arc(x + 26, 446, 178, 0, TAU); c.clip(); disc(c, x, 420, 178, '#8996ae'); c.restore(); disc(c, x, 420, 150, INK); c.save(); c.globalCompositeOperation = 'destination-out'; disc(c, x, 420, 138, '#000'); c.restore(); for (let i = 0; i < 12; i++) disc(c, x + Math.cos((i / 12) * TAU) * 164, 420 + Math.sin((i / 12) * TAU) * 164, 8, '#4a5670'); c.fillStyle = INK; c.fillRect(x - 11, 282, 22, 276); c.fillRect(x - 138, 409, 276, 22); c.fillStyle = '#a9b5c8'; c.fillRect(x - 6, 282, 9, 276); c.fillRect(x - 138, 413, 276, 8); }
  for (const x of [0, 800, 1600, 2360]) { c.fillStyle = INK; c.fillRect(x - 40, 0, 88, 1000); c.fillStyle = '#e9eff8'; c.fillRect(x - 32, 0, 40, 1000); c.fillStyle = '#7c89a2'; c.fillRect(x + 8, 0, 32, 1000); for (let y = 60; y < 1000; y += 120) disc(c, x - 12, y, 8, '#7c89a2'); }
  c.fillStyle = '#39435a'; c.fillRect(0, 880, 2400, 120); c.fillStyle = '#e9eff8'; c.fillRect(0, 872, 2400, 14);
  if (bay) { c.fillStyle = '#4a5670'; c.fillRect(560, 640, 480, 26); c.fillRect(1360, 640, 480, 26); }
});
const bulkhead = (door: boolean) => bitmap(`brig-bulk${door}`, 1300, 1000, (c) => {
  c.fillStyle = vgrad(c, 0, 1000, [[0, '#454f66'], [0.5, '#8592aa'], [1, '#4a556c']]); c.fillRect(0, 0, 1300, 1000); for (let x = 0; x < 1300; x += 130) stroke(c, x, 0, x, 1000, 6, '#39435a', x);
  if (door) { c.fillStyle = INK; c.fillRect(380, 150, 540, 850); c.fillStyle = '#c9d3e2'; c.fillRect(400, 170, 500, 830); c.fillStyle = '#7c89a2'; c.fillRect(650, 170, 250, 830); stroke(c, 650, 170, 650, 1000, 12); for (const y of [320, 620, 880]) { c.fillStyle = '#4a5670'; c.fillRect(400, y, 500, 34); for (let x = 420; x < 900; x += 60) disc(c, x, y + 17, 8, '#dfe7f2'); } disc(c, 650, 500, 86, INK); disc(c, 650, 500, 76, '#e9eff8'); c.strokeStyle = '#4a5670'; c.lineWidth = 9; for (const [x, y] of [[624, 474], [676, 474], [650, 520]]) { c.beginPath(); c.arc(x, y, 30, 0, Math.PI); c.stroke(); } }
});
const SILVER = '214,232,255';
function brig(s: Shot) {
  const { ctx, cam, time: t, spec } = s; const flash = bolt(t); const bay = !!spec.bay;
  onStage(ctx, cam, lensOf(s), (sp) => {
    const X0 = -400; const X1 = 2000; const Z = 560; const H = 900;
    wipe(ctx, flash > 0.3 ? '#8fa6d6' : vgrad(ctx, 0, 900, [[0, '#0a0f1e'], [1, '#26345a']]));
    // Storm behind the glass.
    for (let i = 0; i < 10; i++) glow(ctx, wrap(i * 377 + t * 0.2, 2600) - 500, 180 + (i % 4) * 110, 340, flash > 0.3 ? '190,206,240' : '70,86,128', 0.6, 0.6);
    if (flash > 0.2) { const r = rng(Math.floor(t / 2700) + 3); let [x, y] = [420 + r() * 800, -200]; const pts = [[x, y]]; while (y < 760) { x += (r() - 0.5) * 150; y += 60 + r() * 60; pts.push([x, y]); } lit(ctx, () => { brush(ctx, pts, 26 * flash, '#dfe9ff', 1); glow(ctx, x, 300, 900, '200,220,255', flash * 0.7); }); }
    const [ex, ez] = sp.eye;
    if (ez < Z) sp.wall(hull(bay), X0, Z, X1, Z, H); if (ez > -Z) sp.wall(hull(false), X1, -Z, X0, -Z, H);
    if (ex > X0) sp.wall(bulkhead(!bay), X0, -Z, X0, Z, H); if (ex < X1) sp.wall(bulkhead(true), X1, Z, X1, -Z, H);
    slabs(sp, { x0: X0, x1: X1, z0: -Z, z1: Z, w: 240, d: 140, near: [74, 86, 110], far: [128, 142, 170], seed: 99, joint: '#2a3246', sheen: [214, 230, 255], lightX: 800 });
    if (flash && !sp.edgeOn) lit(ctx, () => { ctx.globalAlpha = flash * 0.5; for (const x of [0, 800, 1600]) sp.face([[x - 90, 1, Z - 30], [x + 90, 1, Z - 30], [x + 260, 1, -Z], [x - 160, 1, -Z]], '#9fb8f0'); ctx.globalAlpha = 1; });
    const things: Thing[] = [];
    if (bay) {
      // The table, the restraints, and glass that drinks from it.
      things.push({ x: 1180, z: 170, near: 60, draw: () => { box(sp, 880, 1480, 150, 190, 60, 280, '#dfe7f2', '#8996ae', '#f6f9fe', 5); for (const x of [920, 1410]) box(sp, x, x + 34, 0, 150, 90, 250, '#7c89a2', '#4a5670', '#a9b5c8', 4); } });
      things.push({ x: 760, z: 400, near: 80, draw: () => sp.plane(400, (c) => {
        c.fillStyle = INK; c.fillRect(516, -720, 14, 720); c.fillRect(960, -720, 14, 720); c.fillRect(500, -726, 490, 18); c.fillStyle = '#a9b5c8'; c.fillRect(519, -716, 6, 716); c.fillRect(963, -716, 6, 716);
        for (let i = 0; i < 4; i++) { const x = 580 + i * 108; const lv = 0.35 + 0.5 * wrap(t * 0.00006 + i * 0.23, 1); c.fillStyle = 'rgba(214,230,250,.28)'; c.beginPath(); c.roundRect(x - 34, -660, 68, 330, 30); c.fill(); c.save(); c.clip(); c.fillStyle = '#eef5ff'; c.fillRect(x - 34, -330 - 330 * lv, 68, 330 * lv); c.fillStyle = '#a9c4f0'; c.fillRect(x + 8, -330 - 330 * lv, 26, 330 * lv); c.restore(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.strokeStyle = '#f6faff'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 20, -630); c.lineTo(x - 20, -400); c.stroke(); lit(c, () => glow(c, x, -330 - 165 * lv, 150, SILVER, 0.5 + 0.2 * Math.sin(t * 0.002 + i))); }
        c.strokeStyle = INK; c.lineWidth = 15; c.lineCap = 'round'; const tube = () => { c.beginPath(); c.moveTo(904, -330); c.bezierCurveTo(910, -120, 1060, -260, 1110, -210); c.stroke(); }; tube(); c.strokeStyle = '#e6efff'; c.lineWidth = 8; tube(); lit(c, () => { const k = wrap(t * 0.0005, 1); glow(c, lerp(1110, 904, k), lerp(-210, -330, k * k), 60, '255,255,255', 0.9); });
      }, 760) });
      for (const x of [40, 180]) things.push({ x, z: 440, near: 90, draw: () => box(sp, x, x + 110, 0, 330, 400, 500, '#a9b5c8', '#5d6880', '#e9eff8', 5) });
    } else for (const [x, z] of [[420, 520], [1260, 520]]) things.push({ x, z, near: 60, draw: () => sp.plane(z, (c) => { for (let k = 0; k < 9; k++) { const q = x - 170 + k * 42; c.fillStyle = INK; c.fillRect(q - 4, -560, 26, 560); c.fillStyle = '#8996ae'; c.fillRect(q, -560, 11, 560); } c.fillStyle = INK; c.fillRect(x - 190, -580, 400, 30); c.fillRect(x - 190, -300, 400, 22); }, x) });
    // Pale lamps, each with its own small star of cold.
    for (const [x, z] of [[-120, 0], [500, 330], [1120, 330], [1740, 0]]) things.push({ x, z, near: 100, draw: () => { const [px, py] = sp.p(x + Math.sin(t * 0.0011 + x) * 9, 640, z); const q = sp.s(z, x); stroke(ctx, px, py - 700 * q, px, py - 50 * q, 7 * q, '#1c2436'); poly(ctx, [[px - 34 * q, py - 50 * q], [px + 34 * q, py - 50 * q], [px + 24 * q, py + 34 * q], [px - 24 * q, py + 34 * q]], '#f2f8ff'); lit(ctx, () => { glow(ctx, px, py, 480 * q, '170,206,255', 0.42 + 0.05 * gust(t * 3, x)); glow(ctx, px, py, 90 * q, '255,255,255', 0.9); }); } });
    inOrder(sp, things);
    if (flash) lit(ctx, () => { ctx.fillStyle = `rgba(170,200,255,${flash * 0.16})`; ctx.fillRect(-1400, -1400, 4400, 3700); });
  }, s.view);
}
const flagshipBrig: Painter = {
  back: brig,
  front({ ctx, cam, spec }) { if (spec.bars) withDepth(ctx, cam, 1.25, () => { for (let x = -260; x < 1980; x += 210) { ctx.fillStyle = '#10151f'; ctx.fillRect(x, -400, 32, 1800); ctx.fillStyle = '#8996ae'; ctx.fillRect(x + 5, -400, 8, 1800); } }); },
};

export const SKY_PLACES: Record<Extract<BackdropId, 'alapaap_sky_galleon_deck' | 'alapaap_grand_gate' | 'tala_forge_quarters' | 'pale_scale_flagship_brig'>, Painter> = {
  alapaap_sky_galleon_deck: galleonDeck, alapaap_grand_gate: grandGate, tala_forge_quarters: forgeQuarters, pale_scale_flagship_brig: flagshipBrig,
};
