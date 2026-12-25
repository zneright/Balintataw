import type { BackdropId, BackdropSpec } from '../types/episode';
import { rope } from '../physics/rigging';
import { onStage, type Space } from './CameraStage';
import { TAU, clamp, lerp, rng } from './math';
import { brush, disc, glow, okir, poly, stroke, vgrad, withDepth, type Ctx } from './paint';
import { bank, citadel, panorama, range } from './dawnPlaces';
import { galleon } from './places';
import { ORB, harvester, isle, prismEyes, root, throne } from './places2';
import { clouds, type Painter, type Shot } from './scenery';
import { BANNERS, banner, bolt, crest } from './skyPlaces';
import { bitmap, box, css, lensOf, lit, mix, slabs, type RGB } from './stagePlaces';
import { inOrder, spot, wipe, type Thing } from './underPlaces';

/**
 * THE COURT AND WHAT IT STANDS ON
 * The cistern under the Water Spire, the arena of the five crowns, the hollow
 * beneath the island, and the docks in the storm. Built in perspective: x
 * across, h up, z away from the actors' line.
 */
const INK = '#070406';
const wrap = (v: number, n: number) => ((v % n) + n) % n;
type V3 = [number, number, number];
const since = (at: number | undefined, elapsed: number) => (at === undefined ? -1 : at < 0 ? 1e6 : elapsed - at);
/** A round wall, cut into flat facets and hung from the far side round to the near. `img` picks the art for each. */
function drum(sp: Space, o: { cx: number; cz: number; r: number; n: number; h: number; strips?: number; skip?: (a: number) => boolean }, img: (i: number) => HTMLCanvasElement, mirror = false) {
  const at = (i: number): [number, number] => { const a = (i / o.n) * TAU; return [o.cx + Math.cos(a) * o.r, o.cz + Math.sin(a) * o.r]; };
  // Going clockwise as seen from inside, left to right.
  const order = Array.from({ length: o.n }, (_, i) => i).filter((i) => !o.skip?.(((i + 0.5) / o.n) * 360)).map((i) => { const [x0, z0] = at(i + 1); const [x1, z1] = at(i); return { i, x0, z0, x1, z1, d: sp.v((x0 + x1) / 2, (z0 + z1) / 2)[1] }; }).sort((a, b) => b.d - a.d);
  for (const f of order) if (sp.inFrame((f.x0 + f.x1) / 2, (f.z0 + f.z1) / 2, o.r * 0.4)) sp.wall(img(f.i), f.x0, f.z0, f.x1, f.z1, mirror ? -o.h : o.h, o.strips ?? 5);
}

/* ------------------------------------------------ 1. the moon-cistern sanctuary --- */
const POOL = { cx: 800, cz: 120, r: 1500, n: 16, h: 1150 };
const cisternWall = (i: number) => bitmap(`cistern${i % 4}`, 590, 1150, (c) => {
  const r = rng(1900 + (i % 4)); c.fillStyle = '#0c1a30'; c.fillRect(0, 0, 590, 1150);
  for (let y = 0; y < 1150; y += 92) for (let x = -(y % 184 ? 70 : 0); x < 590; x += 148) { const v = 0.75 + r() * 0.5; c.fillStyle = css([20 * v, 44 * v, 72 * v]); c.fillRect(x + 4, y + 4, 140, 84); c.fillStyle = 'rgba(150,216,240,.13)'; c.fillRect(x + 4, y + 4, 140, 7); if (r() > 0.6) stroke(c, x + 20, y + 84, x + 60, y + 40, 4, '#081222', x); }
  // The water line of every flood since the first, and the carvings that remember them.
  if (i % 2) {
    c.fillStyle = INK; c.beginPath(); c.moveTo(120, 1150); c.lineTo(120, 430); c.quadraticCurveTo(130, 210, 295, 170); c.quadraticCurveTo(460, 210, 470, 430); c.lineTo(470, 1150); c.fill();
    c.fillStyle = '#10304c'; c.beginPath(); c.moveTo(142, 1150); c.lineTo(142, 440); c.quadraticCurveTo(152, 232, 295, 196); c.quadraticCurveTo(438, 232, 448, 440); c.lineTo(448, 1150); c.fill();
    crest(c, 1, 295, 420, 1.5, '#7fd3ee'); for (const s of [-1, 1] as const) for (let k = 0; k < 4; k++) okir(c, 295 + s * 24, 1040 - k * 130, s > 0 ? -0.9 : Math.PI + 0.9, 150, s, ['#2a6a8c', '#5fb4d2'], 4, k % 3);
  } else {
    c.fillStyle = INK; c.fillRect(196, 0, 200, 1150); c.fillStyle = '#2f5f84'; c.fillRect(208, 0, 176, 1150); c.fillStyle = '#5b9abb'; c.fillRect(208, 0, 40, 1150); c.fillStyle = '#173a58'; c.fillRect(318, 0, 66, 1150);
    for (let y = 60; y < 1150; y += 210) { c.fillStyle = INK; c.fillRect(176, y - 8, 240, 48); c.fillStyle = '#6fb0cc'; c.fillRect(184, y, 224, 14); c.fillStyle = '#2a587a'; c.fillRect(184, y + 14, 224, 18); }
    for (let y = 130; y < 1100; y += 210) { c.strokeStyle = '#9fdcf0'; c.lineWidth = 8; c.beginPath(); c.arc(296, y + 62, 34, 0.5, 5.3); c.stroke(); }
  }
  const g = c.createLinearGradient(0, 800, 0, 1150); g.addColorStop(0, 'rgba(90,210,240,0)'); g.addColorStop(1, 'rgba(130,230,250,.42)'); c.fillStyle = g; c.fillRect(0, 800, 590, 350);
});
/** Where the moon comes in. */
const EYE = { x: 800, z: 1330, h: 930, r: 350 };
function moonEye(sp: Space, way: 1 | -1, dim: number) {
  if (!sp.beyond(EYE.x, EYE.z, 0)) return;
  // It leans in from the far vault. In the pool it lies nearer than it should, the way the moon always does.
  const { ctx } = sp; const ring = (r: number, dx = 0, dh = 0) => Array.from({ length: 30 }, (_, i): V3 => { const a = (i / 30) * TAU; const h = EYE.h + dh + Math.sin(a) * r; return [EYE.x + dx + Math.cos(a) * r, way > 0 ? h : -h * 0.42, EYE.z - Math.sin(a) * r * 0.34 * way]; });
  ctx.globalAlpha = dim; sp.face(ring(EYE.r + 62), '#07111f', 6); sp.face(ring(EYE.r + 34), '#6fb0cc', 5); sp.face(ring(EYE.r), '#0b1c34', 5);
  const lune = (R: number, k: number) => { const out: V3[] = []; const o = ring(R); const inn = ring(R * 0.88, R * k, R * 0.16); for (let i = 5; i <= 27; i++) out.push(o[i]); for (let i = 26; i >= 6; i--) out.push(inn[i]); return out; };
  sp.face(lune(EYE.r - 14, 0.4), '#bfeeff'); sp.face(lune(EYE.r - 34, 0.36), '#ffffff'); ctx.globalAlpha = 1;
  lit(ctx, () => spot(sp, EYE.x - 90, way > 0 ? EYE.h : -EYE.h * 0.42, EYE.z, 820, '150,226,255', 0.6 * dim));
}
/** What each year looked like. Silhouettes only: water keeps shapes, not faces. */
const visionArt = (kind: NonNullable<BackdropSpec['vision']>) => bitmap(`vision-${kind}`, 1500, 1000, (c) => {
  const man = (x: number, y: number, s: number, o: { crown?: boolean; dim?: boolean; reach?: number; blade?: boolean; bow?: number } = {}) => {
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.bow ?? 0); c.fillStyle = o.dim ? '#23405e' : '#0d2c48'; c.strokeStyle = o.dim ? 'rgba(180,220,240,.4)' : '#eafaff'; c.lineWidth = 7; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-96, 0); c.quadraticCurveTo(-62, -190, -58, -300); c.quadraticCurveTo(-50, -356, -16, -366); c.lineTo(-16, -384); c.arc(0, -414, 34, 2.1, 7.3); c.lineTo(16, -366); c.quadraticCurveTo(50, -356, 58, -300); c.quadraticCurveTo(62, -190, 96, 0); c.closePath(); c.fill(); c.stroke();
    if (o.reach) { c.lineCap = 'round'; c.lineWidth = 40; c.strokeStyle = '#eafaff'; c.beginPath(); c.moveTo(o.reach * 44, -310); c.quadraticCurveTo(o.reach * 100, -270, o.reach * 172, -286); c.stroke(); c.lineWidth = 28; c.strokeStyle = '#0d2c48'; c.stroke(); }
    if (o.blade) { c.lineWidth = 12; c.strokeStyle = '#eafaff'; c.beginPath(); c.moveTo(60, -240); c.lineTo(150, -470); c.stroke(); }
    if (o.crown) { c.fillStyle = '#eafaff'; for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(i * 13 - 8, -440 + Math.abs(i) * 5); c.lineTo(i * 17, -492 + Math.abs(i) * 10); c.lineTo(i * 13 + 8, -440 + Math.abs(i) * 5); c.fill(); } }
    c.restore();
  };
  c.translate(750, 960);
  if (kind === 'six') {
    c.strokeStyle = 'rgba(234,250,255,.5)'; c.lineWidth = 6; c.beginPath(); c.arc(0, -470, 420, Math.PI, 0); c.stroke();
    for (let i = 0; i < 6; i++) { const a = Math.PI * (1.1 + (i / 5) * 0.8); if (i < 5) crest(c, i, Math.cos(a) * 420, -470 + Math.sin(a) * 420, 0.7, '#eafaff'); else { disc(c, Math.cos(a) * 420, -470 + Math.sin(a) * 420, 50, '#eafaff'); disc(c, Math.cos(a) * 420, -470 + Math.sin(a) * 420, 41, '#0a1c30'); } }
    for (const [i, x] of [-560, -340, -120, 120, 340, 560].entries()) man(x, i % 2 ? -10 : 0, 1.2, { crown: true });
  } else if (kind === 'pact') {
    crest(c, 0, -430, -740, 1.9, '#eafaff'); crest(c, 1, 430, -740, 1.9, '#eafaff');
    // One bowl between them, and two cut palms over it.
    c.fillStyle = '#0d2c48'; c.strokeStyle = '#eafaff'; c.lineWidth = 8; c.beginPath(); c.moveTo(-120, -300); c.quadraticCurveTo(0, -180, 120, -300); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-40, -238); c.lineTo(-70, 0); c.lineTo(70, 0); c.lineTo(40, -238); c.fill(); c.stroke();
    man(-300, 0, 1.55, { crown: true, reach: 1 }); man(300, 0, 1.55, { crown: true, reach: -1 }); man(690, -40, 0.9, { crown: true, dim: true });
    for (const [x, y] of [[-14, -400], [10, -360], [-4, -325]]) { c.fillStyle = '#eafaff'; c.beginPath(); c.moveTo(x, y - 24); c.quadraticCurveTo(x + 15, y + 8, x, y + 12); c.quadraticCurveTo(x - 15, y + 8, x, y - 24); c.fill(); }
  } else if (kind === 'fall') {
    // Karimlan: towers that point down as well as up, and the two armies that came at night.
    c.fillStyle = '#0d2c48'; c.strokeStyle = '#eafaff'; c.lineWidth = 7; for (const [x, w, h, lean] of [[-250, 100, 520, -0.12], [-90, 130, 760, 0], [90, 110, 620, 0.06], [260, 100, 430, 0.24]]) { c.save(); c.translate(x, -90); c.rotate(lean); c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(-w * 0.36, -h * 0.72); c.lineTo(0, -h); c.lineTo(w * 0.36, -h * 0.72); c.lineTo(w / 2, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    disc(c, 0, -740, 132, '#eafaff'); disc(c, 0, -740, 118, '#071626');
    for (let i = 0; i < 9; i++) okir(c, -330 + i * 84, -110, -1.7 + ((i * 7) % 5) * 0.09, 190 + ((i * 37) % 90), i % 2 ? 1 : -1, ['#bfeaf8', '#ffffff'], 4, i % 3, '#0d2c48');
    for (let i = 0; i < 7; i++) { man(-690 + i * 62, 6, 0.66, { blade: true }); man(690 - i * 62, 6, 0.66, { blade: true }); }
  } else {
    // A guardian on its side, opened along the ribs, and small men carrying what was in them to a crucible.
    c.fillStyle = '#0d2c48'; c.strokeStyle = '#eafaff'; c.lineWidth = 8; c.beginPath(); c.moveTo(-720, -20); c.bezierCurveTo(-700, -260, -520, -330, -400, -250); c.bezierCurveTo(-250, -470, 120, -450, 300, -250); c.lineTo(380, -20); c.closePath(); c.fill(); c.stroke();
    for (let i = 0; i < 7; i++) { c.lineWidth = 21; c.lineCap = 'round'; c.beginPath(); c.moveTo(-300 + i * 82, -120); c.quadraticCurveTo(-330 + i * 88, -330, -240 + i * 84, -390 + Math.abs(i - 3) * 14); c.stroke(); }
    disc(c, -560, -190, 24, '#eafaff'); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-600, -286); c.quadraticCurveTo(-680 + i * 26, -380, -640 + i * 60, -470); c.lineWidth = 14; c.stroke(); }
    for (const x of [-170, 40, 210]) man(x, -4, 0.62, { reach: 1 }); man(420, 0, 0.66, { reach: 1, bow: 0.12 });
    c.fillStyle = '#0d2c48'; c.lineWidth = 9; c.beginPath(); c.moveTo(500, -210); c.lineTo(690, -210); c.lineTo(650, 0); c.lineTo(540, 0); c.closePath(); c.fill(); c.stroke(); for (let i = 0; i < 3; i++) okir(c, 540 + i * 55, -214, -1.6, 150, i % 2 ? 1 : -1, ['#bfeaf8', '#ffffff'], 4, i);
    c.strokeStyle = '#eafaff'; c.lineWidth = 12; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(-430 + i * 62, -560 + Math.sin(i) * 26, 36, i % 2 ? 9 : 22, 0.3, 0, TAU); c.stroke(); }
  }
  // Liquid silver over all of it.
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; const g = c.createLinearGradient(0, 0, 1500, 1000); g.addColorStop(0, 'rgba(230,250,255,.55)'); g.addColorStop(0.35, 'rgba(110,190,220,.12)'); g.addColorStop(0.6, 'rgba(240,252,255,.42)'); g.addColorStop(1, 'rgba(60,140,180,.16)'); c.fillStyle = g; c.fillRect(0, 0, 1500, 1000);
});
/** Water that has stood up and is holding a shape. Every strip of it is still moving. */
function hologram(sp: Space, kind: NonNullable<BackdropSpec['vision']>, k: number, t: number) {
  if (k <= 0) return;
  const { ctx } = sp; const img = visionArt(kind); const z = 560; const [cx, cy] = sp.p(800, 0, z); const s = sp.s(z) * 1.08; const w = 1500 * s; const h = 1000 * s; const n = 62;
  const sway = (i: number, up: number) => (Math.sin(t * 0.0021 + i * 0.27) * 9 + Math.sin(t * 0.0013 - i * 0.61) * 5) * s * (0.5 + up) + (1 - k) * Math.sin(i * 1.3 + t * 0.006) * 80 * s;
  lit(ctx, () => { glow(ctx, cx, cy - h * 0.42 * k, w * 0.62, '96,206,240', 0.55 * k); });
  for (const dir of [1, -1]) for (let i = 0; i < n; i++) {
    const v = i / n; const up = 1 - v; if (up > k) continue;
    // Upright picture, and the same one lying in the pool below it.
    ctx.globalAlpha = (dir > 0 ? 0.94 : 0.3) * Math.min(1, (k - up) * 9 + 0.15);
    const y = dir > 0 ? cy - up * h : cy + (up - 1 / n) * h * 0.8; ctx.drawImage(img, 0, v * 1000, 1500, 1000 / n + 1, cx - w / 2 + sway(i, up) * (dir > 0 ? 1 : 1.8), y, w, ((dir > 0 ? h : h * 0.8) / n) + 1);
  }
  ctx.globalAlpha = 1;
  // Ribbons that lift off the surface and go round it.
  lit(ctx, () => {
    for (let q = 0; q < 5; q++) { const pts = Array.from({ length: 22 }, (_, i) => { const u = i / 21; const a = u * 5.4 + t * 0.0011 + q * 1.26; return [cx + Math.cos(a) * w * (0.56 - u * 0.12), cy - u * h * 0.92 * k + Math.sin(a) * 34 * s]; }); ctx.globalAlpha = 0.36 * k; brush(ctx, pts, 26 * s, q % 2 ? '#8fe0f6' : '#e9fbff', q); }
    ctx.globalAlpha = 1; for (let i = 0; i < 26; i++) { const u = wrap(t * 0.00022 + i * 0.137, 1); glow(ctx, cx + Math.sin(i * 2.4) * w * 0.5, cy - u * h * k, 13 * s, '226,250,255', (1 - u) * 0.9); }
  });
}
function cistern(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s;
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, '#050b18');
    // The vault, closing in rings on the crescent.
    const n = 16; for (const [r0, h0, r1, h1, k] of [[1500, 1150, 1080, 1520, 0], [1080, 1520, 480, 1750, 1]]) for (let i = 0; i < n; i++) { const a = (i / n) * TAU; const b = ((i + 1) / n) * TAU; const q = (r: number, h: number, c: number): V3 => [lerp(POOL.cx, EYE.x, (1500 - r) / 1020) + Math.cos(c) * r, h, lerp(POOL.cz, 520, (1500 - r) / 1020) + Math.sin(c) * r]; if (sp.v(POOL.cx + Math.cos((a + b) / 2) * r1, POOL.cz + Math.sin((a + b) / 2) * r1)[1] > -sp.lens.D * 0.6) sp.face([q(r0, h0, a), q(r0, h0, b), q(r1, h1, b), q(r1, h1, a)], (i + k) % 2 ? '#122a46' : '#0d1f36', 4); }
    drum(sp, POOL, cisternWall);
    moonEye(sp, 1, 1);
    if (!sp.edgeOn) {
      // Ankle-deep, and still enough to hold the whole room upside down.
      ctx.save(); const rim = Array.from({ length: 40 }, (_, i): V3 => { const a = (i / 40) * TAU; return [POOL.cx + Math.cos(a) * POOL.r * 0.99, 0, POOL.cz + Math.sin(a) * POOL.r * 0.99]; });
      const y0 = Math.min(...rim.map(([x, , z]) => (sp.v(x, z)[1] > -sp.lens.D * 0.6 ? sp.p(x, 0, z)[1] : 1e6))); sp.face(rim, vgrad(ctx, y0, 1100, [[0, '#2f86a8'], [0.3, '#164f72'], [1, '#07233c']])); ctx.clip();
      ctx.globalAlpha = 0.34; drum(sp, POOL, cisternWall, true); ctx.globalAlpha = 1; moonEye(sp, -1, 0.6);
      lit(ctx, () => {
        spot(sp, 800, 0, 420, 900, '110,216,246', 0.5, 0.26);
        for (let i = 0; i < 7; i++) { const u = wrap(t * 0.00011 + i / 7, 1); sp.ground(800, 420, (c) => { c.strokeStyle = `rgba(190,240,255,${0.5 * (1 - u) * Math.min(1, u * 8)})`; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 80 + u * 1300, 0, TAU); c.stroke(); }); }
        for (let i = 0; i < 40; i++) { const x = 800 + Math.cos(i * 2.4) * (200 + ((i * 97) % 1150)); const z = 120 + Math.sin(i * 2.4) * (200 + ((i * 97) % 1150)); if (!sp.beyond(x, z, -500)) continue; const [px, py] = sp.p(x, 0, z); const q = sp.s(z, x); ctx.fillStyle = `rgba(214,246,255,${0.24 + 0.22 * Math.sin(t * 0.0017 + i * 2)})`; ctx.fillRect(px - 60 * q, py, 120 * q, 2.4 * q); }
      });
      ctx.restore();
    } else { ctx.fillStyle = vgrad(ctx, 838, 1000, [[0, '#3f9cc0'], [0.2, '#16507a'], [1, '#06203a']]); ctx.fillRect(-1400, 846, 4400, 700); lit(ctx, () => { ctx.fillStyle = 'rgba(200,244,255,.7)'; ctx.fillRect(-1400, 845, 4400, 3); }); }
    if (spec.mirrorAt !== undefined && sp.beyond(800, 560, 0)) hologram(sp, spec.vision ?? 'six', clamp(since(spec.mirrorAt, elapsed) / 1500) ** 0.7, t);
    // Moonlight, standing in the middle of the room like a pillar.
    if (sp.beyond(800, 900, 300)) lit(ctx, () => { const [ax, ay] = sp.p(EYE.x - 300, EYE.h, EYE.z); const [bx] = sp.p(EYE.x + 200, EYE.h, EYE.z); const [cx, cy] = sp.p(230, 0, 420); const [dx] = sp.p(1370, 0, 420); const top = Math.max(ay, -700); const g = ctx.createLinearGradient(0, top, 0, cy); const a = 0.3 + 0.04 * Math.sin(t * 0.0007); g.addColorStop(0, `rgba(206,240,255,${a})`); g.addColorStop(1, `rgba(120,200,236,${a * 0.2})`); poly(ctx, [[ax, ay], [bx, ay], [dx, cy], [cx, cy]], g); for (let i = 0; i < 26; i++) glow(ctx, lerp(cx, dx, wrap(i * 0.37, 1)), cy - wrap(i * 131 + t * 0.02, 900), 8, '226,248,255', 0.4 + 0.4 * Math.sin(t * 0.002 + i)); });
  }, s.view);
}

/* ------------------------------------------------ 2. the colosseum of five crowns --- */
const RING = { cx: 800, cz: 0, r: 1500, n: 24 };
/** Between these angles there are no stands, only pillars of light and a very long fall. */
const OPEN = (a: number) => a > 0 && a < 60;
/** One bay of the stands. Row 0 is the barrier wall; the rest are people. */
const bay = (row: number, i: number, empty = false) => bitmap(`arena${row}-${i % 3}${empty ? 'x' : ''}`, 400, [250, 430, 640, 880, 1060][row], (c) => {
  const h = [250, 430, 640, 880, 1060][row]; const r = rng(2000 + row * 10 + (i % 3));
  if (row === 4) { c.fillStyle = '#e8cfa4'; c.fillRect(0, 60, 400, h); c.fillStyle = '#b98f6a'; c.beginPath(); c.arc(200, 210, 84, Math.PI, 0); c.lineTo(284, 420); c.lineTo(116, 420); c.fill(); c.fillStyle = '#6d4638'; c.beginPath(); c.arc(210, 216, 68, Math.PI, 0); c.lineTo(278, 420); c.lineTo(142, 420); c.fill(); poly(c, [[-20, 80], [30, 0], [370, 0], [420, 80]], '#b1452e'); c.fillStyle = '#7a2a20'; c.fillRect(-20, 66, 440, 16); c.fillStyle = '#e8ad48'; c.fillRect(0, 82, 400, 14); stroke(c, 0, 96, 400, 96, 8); return; }
  if (row) { c.fillStyle = row % 2 ? '#cfae84' : '#dcbf94'; c.fillRect(0, 120, 400, h); c.fillStyle = '#8d6549'; c.fillRect(0, 128, 400, 20);
    // Nobody left: bare steps, some of them split, and what people dropped when they ran.
    if (empty) { for (let y = 150; y < h; y += 96) { c.fillStyle = 'rgba(70,40,34,.5)'; c.fillRect(0, y, 400, 14); } for (let k = 0; k < 3; k++) { const x = r() * 380; stroke(c, x, 120, x + (r() - 0.5) * 130, 330, 7, '#3a2320', k); } c.fillStyle = BANNERS[(r() * 5) | 0][2]; c.fillRect(40 + r() * 280, 104, 54, 18); return; }
    for (let k = 0; k < 2; k++) for (let x = 14 + k * 19; x < 400; x += 38) { const y = 66 + k * 44 + r() * 14; const [cloth, dark] = [BANNERS[(r() * 5) | 0][1], BANNERS[(r() * 5) | 0][2]]; c.fillStyle = r() > 0.4 ? cloth : dark; c.beginPath(); c.roundRect(x - 16, y + 10, 32, 60, 9); c.fill(); disc(c, x, y, 12, ['#6d4532', '#4a2c24', '#8a5c42'][(r() * 3) | 0]); if (r() > 0.72) { c.fillStyle = '#6d4532'; c.fillRect(x - 20, y - 26, 6, 40); c.fillRect(x + 13, y - 32, 6, 44); } } return; }
  c.fillStyle = '#ead2a8'; c.fillRect(0, 0, 400, h); c.fillStyle = '#b98f6a'; c.fillRect(0, 60, 400, 14); c.fillStyle = '#c79f74'; c.fillRect(0, 190, 400, 60); c.fillStyle = '#e8ad48'; c.fillRect(0, 0, 400, 18); stroke(c, 0, 18, 400, 18, 8); stroke(c, 0, 248, 400, 248, 12); for (let x = 0; x < 400; x += 100) stroke(c, x, 74, x, 190, 6, '#8d6549', x); crest(c, i % 5, 200, 132, 0.62, '#a4202c');
});
const HEX = 190;
/** Every slab in the floor: its middle, how far out it is, and when it lets go. */
const SLABS = (() => { const r = rng(2077); const out: { x: number; z: number; d: number; go: number; spin: number; v: number }[] = []; for (let q = -6; q <= 6; q++) for (let k = -6; k <= 6; k++) { const x = HEX * 1.5 * q; const z = HEX * Math.sqrt(3) * (k + (q & 1) / 2); const d = Math.hypot(x, z); if (d < 1510) out.push({ x: RING.cx + x, z: RING.cz + z, d, go: 240 + d * 0.62 + r() * 620, spin: (r() - 0.5) * 2, v: r() }); } return out; })();
const CRACKS = (() => { const r = rng(2099); return Array.from({ length: 11 }, (_, i) => { let a = (i / 11) * TAU + r() * 0.4; let d = 30; const pts: [number, number][] = [[800, 0]]; while (d < 1450) { pts.push([800 + Math.cos(a) * d, Math.sin(a) * d]); d += 90 + r() * 130; a += (r() - 0.5) * 0.5; } return pts; }); })();
function arenaFloor(sp: Space, spec: BackdropSpec, elapsed: number, t: number) {
  const { ctx } = sp; const stage = spec.fracture ?? 0; const age = stage === 3 ? since(spec.crackAt ?? 0, elapsed) : -1; const falling = age > 0;
  if (sp.edgeOn) { ctx.fillStyle = vgrad(ctx, 840, 960, [[0, '#f0d9a8'], [0.3, '#c99a64'], [1, '#6a4530']]); ctx.fillRect(-1400, 846, 4400, 700); return; }
  const rim = Array.from({ length: 48 }, (_, i): V3 => { const a = (i / 48) * TAU; return [RING.cx + Math.cos(a) * RING.r, 0, RING.cz + Math.sin(a) * RING.r]; });
  if (falling) {
    // There was never any ground under it. Cloud, and the dark under the cloud.
    ctx.save(); sp.face(rim, vgrad(ctx, 300, 1300, [[0, '#5a4c66'], [0.45, '#241a34'], [1, '#07040d']])); ctx.clip();
    for (let i = 0; i < 9; i++) { const x = 800 + Math.cos(i * 2.4) * (300 + i * 110); const z = Math.sin(i * 2.4) * (300 + i * 100); if (!sp.beyond(x, z, -300)) continue; const [px, py] = sp.p(x, -900 - (i % 3) * 260, z); const q = sp.s(z, x) * 0.62; ctx.globalAlpha = 0.95; ctx.drawImage(bank(i % 3, ['#57486e', '#8a7494', '#c9a2a4']), px - 850 * q, py - 420 * q, 1700 * q, 620 * q); } ctx.globalAlpha = 1;
    lit(ctx, () => { spot(sp, 800, -900, 0, 900, '255,176,70', 0.5 + 0.1 * Math.sin(t * 0.006), 0.5); }); ctx.restore();
  } else sp.face(rim, '#5a3a2a');
  for (const s of [...SLABS].sort((a, b) => sp.v(b.x, b.z)[1] - sp.v(a.x, a.z)[1])) {
    const dt = falling ? age - s.go : 0; const drop = dt > 0 ? 0.0011 * dt * dt : 0; if (drop > 3400 || !sp.inFrame(s.x, s.z, HEX * 1.2) || sp.v(s.x, s.z)[1] < -sp.lens.D * 0.62) continue;
    const loose = falling ? Math.min(1, Math.max(0, (dt + 260) / 260)) : stage === 2 ? 0.35 : 0; const tilt = drop * 0.0016 * s.spin + loose * s.spin * 0.05; const g = 5 + loose * 7;
    const at = (i: number, low: number): V3 => { const a = (i / 6) * TAU; const x = Math.cos(a) * (HEX - g); const z = Math.sin(a) * (HEX - g); return [s.x + x * Math.cos(tilt), -drop - low + x * Math.sin(tilt) + (loose && !drop ? Math.sin(t * 0.03 + s.v * 9) * 5 * loose : 0), s.z + z]; };
    const tone = mix([232, 200, 150], [196, 156, 112], s.v); const near = clamp(1 - sp.v(s.x, s.z)[1] / 2600, 0.55, 1.1);
    if (loose) for (let i = 0; i < 6; i++) { const [a, b] = [at(i, 0), at((i + 1) % 6, 0)]; const [c, d] = [at((i + 1) % 6, 74), at(i, 74)]; if (sp.p(...a)[0] > sp.p(...b)[0]) sp.face([a, b, c, d], i % 2 ? '#6a4632' : '#4f3226', drop ? 4 : 0); }
    sp.face(Array.from({ length: 6 }, (_, i) => at(i, 0)), css(mix(tone, [70, 40, 30], 1 - near) as RGB), loose ? 5 : 0);
    if (s.v > 0.72 && !loose) sp.face([at(0, -1), at(1, -1), at(2, -1)], 'rgba(120,72,44,.16)');
  }
  if (falling) return;
  sp.ground(800, 0, (c) => { c.strokeStyle = '#a4202c'; for (const [r, w] of [[1130, 16], [620, 10]]) { c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); } c.fillStyle = '#d99a38'; for (let i = 0; i < 24; i++) { c.rotate(TAU / 24); poly(c, [[-30, 640], [0, i % 2 ? 820 : 740], [30, 640]], '#d99a38'); } });
  if (stage) CRACKS.slice(0, stage === 1 ? 6 : 11).forEach((pts, i) => {
    const p = pts.filter(([x, z]) => sp.v(x, z)[1] > -sp.lens.D * 0.55).slice(0, stage === 1 ? 6 : 99).map(([x, z]) => sp.p(x, 1, z)); if (p.length < 3) return;
    brush(ctx, p, stage === 1 ? 15 : 34, '#1a0c0a', i); if (stage === 2) lit(ctx, () => { ctx.globalAlpha = 0.75 + 0.2 * Math.sin(t * 0.007 + i); brush(ctx, p, 13, '#ffb648', i); ctx.globalAlpha = 1; });
  });
}
function arena(sp: Space, s: Shot) {
  const { ctx } = sp; const { time: t, elapsed, spec } = s;
  // Four rows of people, the back one highest; a wave goes round them now and then.
  for (let row = 4; row >= 0; row--) { const h = [250, 430, 640, 880, 1060][row]; const wave = row && row < 4 ? Math.sin(t * 0.006 + row * 1.7) * 7 : 0; drum(sp, { ...RING, r: RING.r + [0, 190, 400, 610, 800][row], h: h + wave, strips: 2, skip: spec.empty ? (a) => OPEN(a) || (row > 0 && (a % 97) / 97 > 1.02 - row * 0.13) : OPEN }, (i) => bay(row, i, spec.empty)); }
  const things: Thing[] = [];
  BANNERS.forEach((_, k) => { const a = ((78 + k * 32) / 180) * Math.PI; const x = 800 + Math.cos(a) * 1900; const z = Math.sin(a) * 1900; things.push({ x, z, near: 200, draw: () => sp.plane(z, (c) => { c.save(); c.translate(0, -560); banner(c, k, x, 1080, t * 1.5); c.restore(); }, x) }); });
  if (spec.empty) { inOrder(sp, things.filter((_, i) => i % 2 === 0)); arenaFloor(sp, spec, elapsed, t); return; }
  // The barrier: six pillars, and light strung between them.
  const post = (i: number): [number, number] => { const a = ((-2 + i * 12.8) / 180) * Math.PI; return [800 + Math.cos(a) * 1490, Math.sin(a) * 1490]; };
  for (let i = 0; i < 6; i++) { const [x, z] = post(i); things.push({ x, z, near: 150, draw: () => { sp.plane(z, (c) => { c.fillStyle = INK; c.fillRect(x - 46, -640, 92, 644); c.fillStyle = '#f0dcb4'; c.fillRect(x - 38, -636, 76, 636); c.fillStyle = '#b98f6a'; c.fillRect(x + 6, -636, 32, 636); for (let y = -560; y < 0; y += 110) { c.fillStyle = '#ffd77a'; c.fillRect(x - 16, y, 32, 62); } poly(c, [[x - 60, -630], [x, -750], [x + 60, -630]], '#e8ad48'); }, x); lit(ctx, () => { spot(sp, x, 330, z, 330, '255,206,110', 0.5 + 0.12 * Math.sin(t * 0.003 + i)); });
    if (i < 5) { const [x1, z1] = post(i + 1); if (sp.beyond(x1, z1, -200)) lit(ctx, () => { for (let k = 0; k < 4; k++) { const a = sp.p(x, 120 + k * 130, z); const b = sp.p(x1, 120 + k * 130, z1); ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t * 0.004 + k * 2 + i); brush(ctx, Array.from({ length: 9 }, (_, q) => [lerp(a[0], b[0], q / 8), lerp(a[1], b[1], q / 8) + Math.sin(q * 1.4 + t * 0.008 + k) * 7]), 11, '#ffdf8a', k); } ctx.globalAlpha = 1; }); } } }); }
  inOrder(sp, things);
  arenaFloor(sp, spec, elapsed, t);
}
/** The last day of Alapaap: a black sun, a burning ring round it, and pieces of the city going up instead of down. */
function lastSky(sp: Space, t: number) {
  const { ctx } = sp;
  wipe(ctx, vgrad(ctx, -700, 900, [[0, '#0b0514'], [0.45, '#3a0f22'], [0.8, '#a83224'], [1, '#f08a3c']]));
  panorama(sp, 'arena-last', (c) => { range(c, 21, 720, 130, '#2a1020', '#7a2a24'); clouds(c, 2110, 560, 800, '90,24,34', 0.95, 60); });
  for (const [X, Z] of [[800, 4200], [-3300, -900], [4900, -900]] as const) {
    if (!sp.beyond(X, Z, 400)) continue; const [x, y] = sp.p(X, 2150, Z); const q = sp.s(Z, X) * 560;
    lit(ctx, () => { const g = ctx.createRadialGradient(x, y, q * 0.9, x, y, q * 2.6); g.addColorStop(0, 'rgba(255,190,110,.95)'); g.addColorStop(0.25, 'rgba(255,90,50,.5)'); g.addColorStop(1, 'rgba(255,60,40,0)'); ctx.fillStyle = g; ctx.fillRect(x - q * 3, y - q * 3, q * 6, q * 6); });
    ctx.fillStyle = '#08040c'; ctx.beginPath(); ctx.arc(x, y, q, 0, TAU); ctx.fill(); ctx.strokeStyle = '#ffe2a8'; ctx.lineWidth = q * 0.05; ctx.stroke();
  }
  const r = rng(2140); for (let i = 0; i < 26; i++) { const a = r() * TAU; const d = 2400 + r() * 1700; const x = 800 + Math.cos(a) * d; const z = Math.sin(a) * d; const up = 300 + ((r() * 2400 + t * (0.02 + r() * 0.03)) % 2400); if (!sp.beyond(x, z, 300)) continue; const [px, py] = sp.p(x, up, z); const q = sp.s(z, x) * (50 + r() * 130); ctx.save(); ctx.translate(px, py); ctx.rotate(t * 0.0002 * (r() - 0.5) + i); poly(ctx, [[-q, -q * 0.3], [-q * 0.2, -q * 0.7], [q, -q * 0.2], [q * 0.6, q * 0.6], [-q * 0.5, q * 0.5]], i % 3 ? '#2c1622' : '#4a2228'); ctx.restore(); }
}
function noonSky(sp: Space, t: number) {
  const { ctx } = sp;
  wipe(ctx, vgrad(ctx, -700, 900, [[0, '#1f5fae'], [0.5, '#7fbbe0'], [0.8, '#ffeec4'], [1, '#fff6dc']]));
  panorama(sp, 'arena-far', (c) => { range(c, 21, 720, 90, '#b9b4c8', '#fff0cf'); clouds(c, 2110, 560, 800, '255,250,234', 0.95, 60); });
  lit(ctx, () => { spot(sp, 2100, 2300, 3600, 1900, '255,234,170', 0.7); spot(sp, 2100, 2300, 3600, 330, '255,255,240', 1); });
  for (let i = 0; i < 10; i++) { const a = i * 0.63 + t * 0.00001; const x = 800 + Math.cos(a) * 4200; const z = Math.sin(a) * 4200; if (!sp.beyond(x, z, 400)) continue; const [px, py] = sp.p(x, -500 + (i % 3) * 200, z); const q = sp.s(z, x) * 2.6; ctx.drawImage(bank(i % 3, ['#ffe6bd', '#fff6e0', '#ffffff']), px - 850 * q, py - 420 * q, 1700 * q, 620 * q); }
  if (sp.beyond(5200, 1900, 0)) { const [px, py] = sp.p(5200, -100, 1900); isle(ctx, px, py, sp.s(1900, 5200) * 3.4, false, 2120); }
}
function colosseum(s: Shot) {
  const { ctx, cam, time: t, spec } = s;
  onStage(ctx, cam, lensOf(s), (sp) => {
    if (spec.empty && !spec.cleared) lastSky(sp, t); else noonSky(sp, t);
    if (spec.rampart) {
      // The roof above the stands: tile underfoot, and the ring like a coin at the bottom of a well.
      sp.sunk(1500, 1900, () => arena(sp, s));
      if (sp.beyond(800, 260, -400)) for (let row = 5; row >= -3; row--) { const z = row * 74; const h = -row * row * 1.2 + 6; for (let x = -900; x < 2500; x += 92) { const o = row % 2 ? 46 : 0; if (sp.inFrame(x + o, z, 90)) sp.face([[x + o, h, z], [x + o + 90, h, z], [x + o + 90, h - 4, z + 78], [x + o, h - 4, z + 78]], (x / 92 + row) % 3 ? '#b34a30' : '#963a28', 4); } }
      if (sp.edgeOn) { ctx.fillStyle = '#963a28'; ctx.fillRect(-1400, 846, 4400, 700); }
      ctx.fillStyle = vgrad(ctx, 850, 1000, [[0, '#a8432c'], [1, '#5a2019']]); if (sp.lens.hy > 300) { ctx.fillRect(-1400, 850, 4400, 700); for (let x = -900; x < 2600; x += 74) { ctx.fillStyle = '#c95f3c'; ctx.beginPath(); ctx.arc(x, 856, 35, 0, Math.PI); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); } }
      return;
    }
    if (spec.stands) {
      // The royal box: marble, crimson, and the best view of somebody else's danger.
      sp.sunk(520, 1750, () => arena(sp, s));
      if (sp.beyond(800, -640, 0)) sp.plane(-640, (c) => { c.fillStyle = '#7a1622'; c.fillRect(-900, -1300, 3400, 1300); for (let x = -880; x < 2500; x += 120) { c.fillStyle = '#a3222c'; c.fillRect(x, -1300, 54, 1300); c.fillStyle = '#4a0c14'; c.fillRect(x + 92, -1300, 16, 1300); } crest(c, 0, 800, -520, 3.4, '#e8ad48'); });
      slabs(sp, { x0: -700, x1: 2300, z0: -640, z1: 210, w: 190, d: 110, near: [150, 60, 54], far: [226, 176, 130], seed: 105, joint: '#4a1a1c', sheen: [255, 226, 170], lightX: 1000 });
      if (sp.beyond(800, 220, 0)) { for (let x = -660; x < 2280; x += 110) box(sp, x, x + 34, 0, 104, 206, 236, '#f2e2c2', '#b98f6a', '#fff6e0', 5); box(sp, -700, 2300, 104, 136, 190, 250, '#f7ead0', '#c79f8c', '#ffffff', 6); }
      const pillars: Thing[] = [-420, 330, 1270, 2020].map((x) => ({ x, z: 200, near: 40, draw: () => sp.plane(200, (c) => { c.fillStyle = INK; c.fillRect(x - 42, -1100, 84, 1100); c.fillStyle = '#f4e4c2'; c.fillRect(x - 34, -1100, 68, 1100); c.fillStyle = '#c79f74'; c.fillRect(x + 8, -1100, 26, 1100); }, x) })); inOrder(sp, pillars);
      if (sp.beyond(800, 200, 0)) sp.plane(200, (c) => { c.fillStyle = '#a4202c'; c.beginPath(); c.moveTo(-900, -1100); c.lineTo(2500, -1100); c.lineTo(2500, -830); for (let x = 2500; x > -900; x -= 170) c.quadraticCurveTo(x - 85, -740 + Math.sin(t * 0.0018 + x) * 10, x - 170, -830); c.fill(); c.strokeStyle = '#e8ad48'; c.lineWidth = 14; c.stroke(); });
      return;
    }
    arena(sp, s);
  }, s.view);
}

/* ------------------------------------------------ 3. under the roots --- */
const CORE = { x: 800, z: 1750, h: 700 };
const SHELF = 860;
/** A petrified root thicker than a tower, drawn upright and stamped. */
const trunk = (i: number) => bitmap(`trunk${i % 3}`, 620, 1800, (c) => {
  const tone: [string, string, string][] = [['#241a26', '#3b2c3a', '#6a4f58'], ['#1c151f', '#302432', '#574250'], ['#2a1e28', '#443240', '#76585c']];
  root(c, 120, 1840, 420, -60, 150, 2200 + i * 7, tone[i % 3]); root(c, 470, 1840, 210, -60, 92, 2210 + i * 5, tone[(i + 1) % 3]); root(c, 300, 1840, 330, -60, 62, 2220 + i, tone[(i + 2) % 3]);
});
/** Conduits through the air: from the far world, over the edge, to the engine and up into the city. */
const PIPES: V3[][] = [
  [[-2600, -900, 900], [-1400, -200, 1200], [-300, 300, 1500], [600, 640, 1700]], [[4200, -900, 900], [3000, -200, 1200], [1900, 300, 1500], [1000, 640, 1700]],
  [[-1500, -1500, 3000], [-600, -500, 2600], [200, 200, 2100], [700, 560, 1800]], [[3100, -1500, 3000], [2200, -500, 2600], [1400, 200, 2100], [900, 560, 1800]],
  [[760, 860, 1750], [640, 1400, 1700], [420, 1900, 1500], [300, 2700, 1300]], [[840, 860, 1750], [960, 1400, 1700], [1180, 1900, 1500], [1300, 2700, 1300]],
  [[-1900, 1500, 500], [-1000, 900, 700], [-200, 620, 1100], [600, 700, 1700]], [[3500, 1500, 500], [2600, 900, 700], [1800, 620, 1100], [1000, 700, 1700]],
  [[-1200, 900, -1100], [-300, 1500, -1300], [1500, 1300, -1300], [2800, 700, -900]],
];
const along = (p: V3[], u: number): V3 => { const q = (1 - u); const b = [q * q * q, 3 * q * q * u, 3 * q * u * u, u * u * u]; return [0, 1, 2].map((k) => p.reduce((s, v, i) => s + v[k] * b[i], 0)) as V3; };
function conduit(sp: Space, p: V3[], i: number, live: number, t: number) {
  const { ctx } = sp; const n = 16; const pts = Array.from({ length: n + 1 }, (_, k) => along(p, k / n)).filter(([x, , z]) => sp.v(x, z)[1] > -sp.lens.D * 0.45); if (pts.length < 3) return;
  const q = pts.map((v) => sp.p(...v)); const s = pts.reduce((a, [x, , z]) => a + sp.s(z, x), 0) / pts.length; const w = 92 * s;
  const run = () => { ctx.beginPath(); q.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  ctx.lineJoin = 'round'; ctx.lineCap = 'round'; for (const [k, col] of [[1.18, INK], [1, '#8d6424'], [0.72, '#d9a248'], [0.52, '#2a1a0a']] as const) { ctx.lineWidth = w * k; ctx.strokeStyle = col; run(); }
  lit(ctx, () => { ctx.lineWidth = w * 0.4; ctx.strokeStyle = `rgba(255,170,50,${0.35 + live * 0.4})`; run(); ctx.setLineDash([150 * s, 330 * s]); ctx.lineDashOffset = -t * (0.2 + live * 0.36) * s * 2 + i * 77; ctx.lineWidth = w * 0.26; ctx.strokeStyle = `rgba(255,244,200,${0.5 + live * 0.5})`; run(); ctx.setLineDash([]); });
  ctx.lineCap = 'butt'; ctx.setLineDash([20 * s, 260 * s]); ctx.lineWidth = w * 1.3; ctx.strokeStyle = '#c98f36'; run(); ctx.setLineDash([]);
}
function underRoots(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s; const live = spec.engine ?? 0.6; const open = clamp(since(spec.breachAt, elapsed) / 900);
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, vgrad(ctx, -400, 1300, [[0, '#060409'], [0.5, '#0e0913'], [0.72, '#1b1626'], [1, '#2a2a40']]));
    // A sky with the wrong thing on top of it: cloud below, wood above.
    for (let i = 0; i < 12; i++) { const a = i * 0.524 + t * 0.000012; const d = 2600 + (i % 3) * 800; const x = 800 + Math.cos(a) * d; const z = Math.sin(a) * d; if (!sp.beyond(x, z, 300)) continue; const [px, py] = sp.p(x, -1150 - (i % 3) * 260, z); const q = sp.s(z, x) * 2.1; ctx.globalAlpha = 0.85; ctx.drawImage(bank(i % 3, ['#26304c', '#3d4a6c', '#6f7ea4']), px - 850 * q, py - 420 * q, 1700 * q, 620 * q); } ctx.globalAlpha = 1;
    panorama(sp, 'root-roof', (c) => { for (let i = 0; i < 22; i++) root(c, i * 114, -40, i * 114 + ((i * 97) % 200) - 100, 330 + ((i * 131) % 260), 44, 2300 + i, ['#120d15', '#1b131e', '#2a1e2c']); });
    if (open > 0) { const [hx, hy] = sp.p(800, 1900, 700); const q = sp.s(700) * open; const cy = Math.max(hy, -140); ctx.save(); ctx.beginPath(); for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; const d = 1 + 0.16 * Math.sin(i * 5.3); ctx.lineTo(hx + Math.cos(a) * 640 * q * d, cy + Math.sin(a) * 300 * q * d); } ctx.closePath(); ctx.fillStyle = bolt(t) > 0.3 ? '#a9bbe6' : '#46546f'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.stroke(); ctx.clip(); ctx.strokeStyle = 'rgba(210,226,250,.6)'; ctx.lineWidth = 2.5; for (let i = 0; i < 46; i++) { const x = hx - 640 + wrap(i * 83, 1280); const y = cy - 320 + wrap(i * 59 + t * 1.2, 640); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 12, y + 44); ctx.stroke(); } ctx.restore(); lit(ctx, () => { ctx.globalAlpha = 0.2 * open + bolt(t) * 0.12; poly(ctx, [[hx - 520 * q, cy], [hx + 520 * q, cy], [hx + 760, 900], [hx - 760, 900]], '#a9c0ea'); ctx.globalAlpha = 1; }); }
    const things: Thing[] = [];
    for (let i = 0; i < 11; i++) { const a = i * 0.571 + 0.3; const d = 1700 + ((i * 370) % 900); const x = 800 + Math.cos(a) * d; const z = 200 + Math.sin(a) * d; if (Math.abs(x - 800) < 560 && z > 0 && z < 3000) continue; things.push({ x, z, near: 260, draw: () => { sp.plane(z, (c) => { c.save(); if (i % 2) { c.translate(x * 2, 0); c.scale(-1, 1); } c.drawImage(trunk(i), x - 420, -2600, 840, 3700); c.restore(); }, x); const p: V3[] = Array.from({ length: 4 }, (_, k): V3 => [x + (k % 2 ? 190 : -190), -500 + k * 900, z - 60]); conduit(sp, p, i, live * 0.8, t); } }); }
    PIPES.forEach((p, i) => { const [x, , z] = along(p, 0.55); things.push({ x, z, near: i === 8 ? 200 : 60, draw: () => conduit(sp, p, i, live, t) }); });
    if (spec.throne) things.push({ x: 800, z: 1050, near: 100, draw: () => { sp.plane(1050, (c) => throneArt(c, t), 800); if (spec.eyesAt !== undefined) { const [ex, ey] = sp.p(800, 900, 1050); prismEyes(ctx, ex, ey, 40 * sp.s(1050), clamp(since(spec.eyesAt, elapsed) / 900), t); } } });
    else {
      things.push({ x: CORE.x, z: CORE.z, near: 60, draw: () => sp.plane(CORE.z, (c) => { c.save(); c.translate(CORE.x - 800 * 1.9, -CORE.h - 400 * 1.9); c.scale(1.9, 1.9); harvester(c, t, live, true); c.restore(); }) });
      if (spec.eyesAt !== undefined) things.push({ x: 800, z: 1500, near: 60, draw: () => { const [ex, ey] = sp.p(800, 1180, 1500); prismEyes(ctx, ex, ey, 60, clamp(since(spec.eyesAt, elapsed) / 900), t); } });
    }
    // Six lights in orbit. The sixth is black with a gold edge, and it beats.
    if (spec.orbs) for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + t * 0.00016; const x = 800 + Math.cos(a) * 780; const z = 1050 + Math.sin(a) * 330; const h = 860 + Math.sin(a * 2 + 1) * 190 + Math.sin(t * 0.0011 + i) * 18; things.push({ x, z, near: 80, draw: () => { const [px, py] = sp.p(x, h, z); const q = sp.s(z, x); if (i < 5) lit(ctx, () => { glow(ctx, px, py, 230 * q, ORB[i], 0.8); glow(ctx, px, py, 78 * q, '255,255,255', 1); }); else { const b = 1 + 0.12 * Math.pow(Math.max(0, Math.sin(t * 0.005)), 4); lit(ctx, () => glow(ctx, px, py, 290 * q * b, '255,190,70', 0.95)); disc(ctx, px, py, 66 * q * b, '#ffcf6a'); disc(ctx, px, py, 57 * q * b, '#050208'); lit(ctx, () => { ctx.strokeStyle = '#ffcf6a'; ctx.lineWidth = 5 * q; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(px, py, (24 + k * 15) * q, t * 0.002 + k * 2, t * 0.002 + k * 2 + 1.6); ctx.stroke(); } }); } } }); }
    inOrder(sp, things);
    if (spec.pipes) { pipeway(sp, t); return; }
    // The shelf they landed on: roots grown into a floor, and an edge.
    if (sp.edgeOn) { ctx.fillStyle = vgrad(ctx, 840, 960, [[0, '#5a4450'], [0.2, '#2a1f2a'], [1, '#0a070c']]); ctx.fillRect(-1400, 846, 4400, 700); }
    else {
      const n = 26; const edge = Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * TAU; const d = SHELF * (1.12 + 0.14 * Math.sin(i * 4.7)); return [800 + Math.cos(a) * d * 1.3, 0, 40 + Math.sin(a) * d * 0.8]; });
      for (let i = 0; i < n; i++) { const [a, b] = [edge[i], edge[(i + 1) % n]]; if (sp.v(a[0], a[2])[1] < 0 && sp.p(...a)[0] > sp.p(...b)[0]) sp.face([a, b, [b[0], -150 - ((i * 53) % 130), b[2] + 40], [a[0], -150 - (((i + n - 1) * 53) % 130), a[2] + 40]], i % 2 ? '#1a131b' : '#130d14', 4); }
      sp.face(edge, '#2b2029', 7); ctx.save(); ctx.clip();
      for (let i = 0; i < 15; i++) { const z = -640 + i * 96; const pts = Array.from({ length: 15 }, (_, k) => { const x = -500 + k * 190; const zz = z + Math.sin(k * 0.9 + i * 2.1) * 54; return sp.v(x, zz)[1] > -sp.lens.D * 0.6 ? sp.p(x, 0, zz) : null; }).filter((p): p is [number, number] => !!p); if (pts.length > 4) { const w = 62 * sp.s(z) * clamp((850 - sp.lens.hy) / 700, 0.25, 1); brush(ctx, pts, w * 1.35, INK, i); brush(ctx, pts, w, i % 3 ? '#3b2c36' : '#4d3a42', i); brush(ctx, pts.map(([x, y]) => [x, y - w * 0.16]), w * 0.32, '#7d5f62', i); } }
      lit(ctx, () => { spot(sp, 800, 0, 500, 1100, '255,170,60', 0.24 + live * 0.24, 0.3); }); ctx.restore();
    }
    if (spec.smashed) for (const [x, z, lean] of [[250, 330, -0.5], [1500, 380, 0.45], [980, 470, 0.2]]) if (sp.beyond(x, z, 60)) sp.plane(z, (c) => { c.save(); c.translate(x, 0); c.rotate(lean); c.fillStyle = INK; c.fillRect(-52, -330, 104, 350); c.fillStyle = '#8d6424'; c.fillRect(-44, -326, 88, 346); c.fillStyle = '#d9a248'; c.fillRect(-36, -326, 26, 346); poly(c, [[-58, -318], [-30, -372], [-8, -334], [16, -388], [30, -340], [58, -322]], '#8d6424'); lit(c, () => { for (let i = 0; i < 12; i++) { const u = wrap(t * 0.0013 + i * 0.083, 1); glow(c, Math.sin(i * 3) * 60 * u, -330 - u * 330, 46 * (1 - u) + 8, '255,206,96', 1 - u); } }); c.restore(); }, x);
  }, s.view);
}
/** The seat, with nobody's face over it. */
function throneArt(c: Ctx, t: number) {
  c.save(); c.translate(800 - 800 * 1.25, -940 * 1.25 + 40); c.scale(1.25, 1.25);
  c.drawImage(bitmap('root-throne', 1600, 1000, (q) => { q.translate(0, 40); throne(q); }), 0, -40);
  // Glass veins, all of them drinking the same way.
  for (const [i, x] of [500, 590, 1010, 1100].entries()) { const p = new Path2D(`M${x},900 C${x + (x < 800 ? -60 : 60)},600 ${x},380 ${800 + (x - 800) * 0.42},180`); c.strokeStyle = INK; c.lineWidth = 34; c.stroke(p); c.strokeStyle = '#6d4819'; c.lineWidth = 25; c.stroke(p); lit(c, () => { c.strokeStyle = `rgba(255,186,70,${0.5 + 0.2 * Math.sin(t * 0.004 + i)})`; c.lineWidth = 15; c.stroke(p); c.setLineDash([60, 170]); c.lineDashOffset = -t * 0.22 + i * 60; c.strokeStyle = '#fff4c8'; c.lineWidth = 9; c.stroke(p); c.setLineDash([]); }); }
  c.restore();
}
/** Running on the main conduit while the rest of them come down. */
function pipeway(sp: Space, t: number) {
  const { ctx } = sp;
  for (let i = 0; i < 12; i++) { const x = 800 + (wrap(i * 431, 3400) - 1700); const z = 160 + ((i * 257) % 1000); if (!sp.beyond(x, z, 40)) continue; const h = 2100 - wrap(i * 373 + t * 1.15, 3300); const [px, py] = sp.p(x, h, z); const q = sp.s(z, x); ctx.save(); ctx.translate(px, py); ctx.rotate(t * 0.0014 * (i % 2 ? 1 : -1) + i); ctx.scale(q, q); ctx.fillStyle = INK; ctx.fillRect(-196, -48, 392, 96); ctx.fillStyle = '#7a5520'; ctx.fillRect(-190, -40, 380, 80); ctx.fillStyle = '#e0a848'; ctx.fillRect(-190, -40, 380, 24); ctx.fillStyle = '#c98f36'; ctx.fillRect(-60, -50, 30, 100); ctx.restore(); lit(ctx, () => glow(ctx, px + Math.cos(i) * 170 * q, py, 90 * q, '255,206,96', 0.9)); }
  const j = Math.sin(t * 0.013) * 3; ctx.fillStyle = INK; ctx.fillRect(-1400, 838 + j, 4400, 128); ctx.fillStyle = vgrad(ctx, 844, 960, [[0, '#ffe6a4'], [0.18, '#d9a248'], [0.62, '#7a5520'], [1, '#2a1a0a']]); ctx.fillRect(-1400, 844 + j, 4400, 114);
  for (let x = -1200; x < 2900; x += 260) { ctx.fillStyle = INK; ctx.fillRect(x - 5, 830 + j, 52, 146); ctx.fillStyle = '#8a5f22'; ctx.fillRect(x, 834 + j, 42, 136); ctx.fillStyle = '#ffe2a0'; ctx.fillRect(x, 834 + j, 12, 136); }
  lit(ctx, () => { for (let i = 0; i < 11; i++) glow(ctx, -900 + wrap(i * 360 + t * 0.8, 3600), 890, 150, '255,226,140', 0.6, 0.34); });
}

/* ------------------------------------------------ 4. the docks in the storm --- */
/** The Pale Scale flagship: a silver leviathan, bow on, scaled from ram to rudder. */
const SHIP = { w: 3600, h: 1900 };
const flagshipArt = () => bitmap('flagship', SHIP.w / 2, SHIP.h / 2, (c) => {
  c.scale(0.5, 0.5); c.lineJoin = 'round';
  const hull = [[60, 1080], [330, 900], [760, 800], [1500, 760], [2500, 780], [3180, 700], [3520, 560], [3440, 900], [3260, 1240], [2800, 1500], [1900, 1610], [1000, 1560], [430, 1370]];
  // Three masts of furled white, and the Order's sail between them.
  for (const [x, h, w] of [[900, 640, 250], [1750, 760, 330], [2620, 660, 260]]) { c.fillStyle = INK; c.fillRect(x - 24, 800 - h, 48, h); c.fillStyle = '#c9d3e2'; c.fillRect(x - 16, 804 - h, 22, h); c.fillStyle = '#7c89a2'; c.fillRect(x + 4, 804 - h, 12, h); for (const k of [0, 1]) { const y = 850 - h + k * h * 0.44; const q = w * (0.8 + k * 0.4); const cloth = [[x - q, y], [x + q, y], [x + q * 0.86, y + h * 0.34], [x + q * 0.3, y + h * 0.4], [x - q * 0.4, y + h * 0.36], [x - q * 0.92, y + h * 0.3]]; poly(c, cloth, '#e6ecf6'); poly(c, [cloth[1], cloth[2], cloth[3], [x + q * 0.2, y]], '#a3aec4'); brush(c, [...cloth, cloth[0]], 15); c.fillStyle = '#5d6880'; c.fillRect(x - q - 26, y - 14, q * 2 + 52, 26); } }
  c.strokeStyle = '#5d6880'; c.lineWidth = 12; for (const [x, y] of [[-20, 900], [560, 560], [1220, 620]]) for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(1750 + (k % 2) * 86 - 43 + x * 0, 440 + k * 60 + y * 0, 42, 0, Math.PI); c.stroke(); }
  poly(c, hull, '#aab6ca'); c.save(); c.clip();
  for (let y = 700, k = 0; y < 1700; y += 74, k++) for (let x = -(k % 2) * 60; x < 3600; x += 120) { const v = clamp(1 - (y - 760) / 1000); c.fillStyle = css(mix([84, 96, 124], [232, 239, 249], v * (0.7 + 0.3 * ((x + k) % 3 ? 1 : 0.6)))); c.beginPath(); c.arc(x + 60, y, 66, 0, Math.PI); c.fill(); c.strokeStyle = 'rgba(40,50,76,.75)'; c.lineWidth = 6; c.stroke(); }
  c.fillStyle = 'rgba(20,26,48,.5)'; c.beginPath(); c.moveTo(0, 1330); c.quadraticCurveTo(1700, 1420, 3600, 1080); c.lineTo(3600, 1900); c.lineTo(0, 1900); c.fill();
  c.restore(); brush(c, [...hull, hull[0]], 34);
  // Ram: a pangolin's skull in silver, taller than a house.
  poly(c, [[60, 1080], [-20, 1130], [40, 1210], [430, 1370], [520, 1130], [420, 940], [250, 930]], '#dfe7f3'); poly(c, [[40, 1210], [430, 1370], [520, 1130], [300, 1190]], '#7f8ca6'); brush(c, [[250, 930], [60, 1080], [-10, 1130], [40, 1210], [430, 1370]], 24); disc(c, 320, 1060, 40, INK); disc(c, 320, 1060, 27, '#bfe6ff'); for (let i = 0; i < 5; i++) poly(c, [[80 + i * 70, 1220 + i * 27], [110 + i * 70, 1300 + i * 28], [142 + i * 70, 1246 + i * 27]], '#eef4fc');
  c.fillStyle = '#3a455c'; c.beginPath(); c.moveTo(760, 800); c.lineTo(1500, 760); c.lineTo(2500, 780); c.lineTo(3180, 700); c.lineTo(3180, 646); c.lineTo(2500, 724); c.lineTo(1500, 704); c.lineTo(760, 744); c.fill(); for (let x = 800; x < 3180; x += 92) { c.fillStyle = '#dfe7f3'; c.fillRect(x, 690 - (x > 2500 ? (x - 2500) * 0.11 : 0), 14, 70); }
  for (let i = 0; i < 16; i++) { const x = 720 + i * 158; const y = 980 + Math.sin(i * 0.4) * 24; disc(c, x, y, 40, INK); disc(c, x, y, 30, '#d6efff'); disc(c, x + 8, y + 9, 22, '#8fbfe6'); }
  c.fillStyle = INK; c.fillRect(1590, 1190, 420, 320); c.fillStyle = '#1c2436'; c.fillRect(1606, 1206, 388, 304); c.strokeStyle = '#c9d3e2'; c.lineWidth = 16; c.strokeRect(1590, 1190, 420, 330);
});
/** An Imperial frigate against the storm: more shape than colour. */
const frigate = () => bitmap('frigate', 1000, 800, (c) => { galleon(c, 500, 560, 1, true, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(24,18,52,.72)'; c.fillRect(0, 0, 1000, 800); });
const DOCK = { x0: -1700, x1: 3300, z0: -520, z1: 430 };
function stormSky(sp: Space, t: number) {
  const { ctx } = sp; const f = bolt(t);
  wipe(ctx, vgrad(ctx, -600, 1000, f > 0.3 ? [[0, '#4b4a86'], [0.55, '#9a94c8'], [1, '#c6c2e4']] : [[0, '#0b0a1e'], [0.5, '#2a2348'], [0.85, '#4a3f6a'], [1, '#3a3558']]));
  panorama(sp, 'storm-far', (c) => { clouds(c, 2410, -60, 420, '58,48,98', 0.95, 90); clouds(c, 2411, 260, 700, '92,78,136', 0.75, 70); clouds(c, 2412, 560, 860, '46,42,80', 0.9, 60); }, -40);
  if (f > 0.15) { const n = Math.floor(t / 2700); const r = rng(n + 60); let [x, y] = [250 + r() * 1100, -500]; const pts = [[x, y]]; const fork: number[][] = []; while (y < 700) { x += (r() - 0.5) * 190; y += 60 + r() * 80; pts.push([x, y]); if (!fork.length && y > 80) fork.push([x, y]); else if (fork.length && fork.length < 6) fork.push([fork[fork.length - 1][0] + 60 + r() * 60, fork[fork.length - 1][1] + 40 + r() * 60]); } lit(ctx, () => { glow(ctx, pts[2][0], 40, 1200, '176,160,255', f * 0.75); brush(ctx, pts, 40 * f, '#b9a8ff', 1); brush(ctx, pts, 17 * f, '#ffffff', 2); if (fork.length > 3) brush(ctx, fork, 14 * f, '#e6dcff', 3); }); }
}
function docks(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s; const f = bolt(t); const alarm = 0.55 + 0.45 * Math.sin(t * 0.0052);
  onStage(ctx, cam, lensOf(s), (sp) => {
    stormSky(sp, t);
    const world = () => {
      let things: Thing[] = [];
      // The Empire has already closed the sky: frigates all round the horizon, red lamps lit.
      for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.35 + t * 0.000004; const d = 3600 + (i % 3) * 700; const x = 800 + Math.cos(a) * d; const z = Math.sin(a) * d; if (spec.flagship && Math.abs(x - 900) < 1500 && z > 0) continue; things.push({ x, z, near: 500, draw: () => { const [px, py] = sp.p(x, 500 + (i % 3) * 260 + Math.sin(t * 0.0009 + i) * 40, z); const q = sp.s(z, x) * 2.3; ctx.drawImage(frigate(), px - 500 * q, py - 560 * q, 1000 * q, 800 * q); lit(ctx, () => { for (const k of [-150, 0, 150]) glow(ctx, px + k * q, py + 20 * q, 60 * q, '255,60,50', 0.8); }); } }); }
      for (let i = 0; i < 14; i++) { const a = i * 2.4; const d = 1300 + ((i * 410) % 2600); const x = wrap(800 + Math.cos(a) * d + t * 0.09 + 3600, 8000) - 3600; const z = Math.sin(a) * d; things.push({ x, z, near: 380, draw: () => { const [px, py] = sp.p(x, -620 + (i % 4) * 90, z); const q = sp.s(z, x) * 1.9; ctx.drawImage(bank(i % 3, ['#312a56', '#4d4478', '#7a70a4']), px - 850 * q, py - 420 * q, 1700 * q, 620 * q); } }); }
      // Behind them, the city that wants them dead.
      things.push({ x: 800, z: -3300, near: 400, draw: () => { const [px, py] = sp.p(800, -200, -3300); const q = sp.s(-3300) * 1.05; ctx.drawImage(citadel(), px - 1900 * q, py - 3000 * q, 3800 * q, 4600 * q); ctx.globalAlpha = 0.72 - f * 0.4; ctx.drawImage(bitmap('citadel-night', 475, 575, (c) => { c.drawImage(citadel(), 0, 0, 475, 575); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#1b1638'; c.fillRect(0, 0, 475, 575); }), px - 1900 * q, py - 3000 * q, 3800 * q, 4600 * q); ctx.globalAlpha = 1; } });
      if (spec.flagship) things.push({ x: 900, z: 1050, near: 200, draw: () => { sp.plane(1050, (c) => { const y = Math.sin(t * 0.0008) * 14; c.drawImage(flagshipArt(), -1000, -1640 + y, SHIP.w, SHIP.h); if (f > 0.2) { c.globalAlpha = f * 0.35; lit(c, () => c.drawImage(flagshipArt(), -1000, -1640 + y, SHIP.w, SHIP.h)); c.globalAlpha = 1; } }, 900); lit(ctx, () => { for (let i = 0; i < 16; i += 2) spot(sp, -280 + i * 158, 640, 1040, 150, '190,226,255', 0.5); }); } });
      // Sky first, then the pier laid over it.
      inOrder(sp, things); things = [];
      if (!sp.edgeOn) {
        slabs(sp, { x0: DOCK.x0, x1: DOCK.x1, z0: DOCK.z0, z1: DOCK.z1, w: 250, d: 118, near: [48, 48, 78], far: [96, 94, 138], seed: 111, joint: '#17142c', sheen: f > 0.2 ? [236, 232, 255] : [170, 168, 220], lightX: 900 });
        // Standing water: it holds the alarm and the lightning, and every drop writes a ring on it.
        for (const [x, z, r] of [[380, 120, 210], [1240, 200, 260], [780, -160, 230], [2000, 60, 240], [-300, 40, 230]]) sp.ground(x, z, (c) => { c.fillStyle = f > 0.2 ? '#cfc8f4' : '#3b3866'; c.beginPath(); for (let k = 0; k < 18; k++) { const a = (k / 18) * TAU; const d = r * (0.8 + 0.22 * Math.sin(k * 2.7 + x)); c.lineTo(Math.cos(a) * d, Math.sin(a) * d); } c.fill(); c.fillStyle = `rgba(255,70,60,${0.22 * alarm})`; c.fill(); c.strokeStyle = 'rgba(214,214,250,.45)'; c.lineWidth = 5; c.stroke(); });
        for (let i = 0; i < 46; i++) { const u = wrap(t * 0.0021 + i * 0.381, 1); const n = Math.floor(t * 0.0021 + i * 0.381); const x = -500 + ((i * 419 + n * 173) % 2600); const z = -340 + ((i * 227 + n * 91) % 740); if (!sp.inFrame(x, z, 60)) continue; sp.ground(x, z, (c) => { c.strokeStyle = `rgba(222,224,255,${0.8 * (1 - u)})`; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 8 + u * 46, 0, TAU); c.stroke(); }); if (u < 0.35) { const [px, py] = sp.p(x, 0, z); const q = sp.s(z, x); ctx.strokeStyle = 'rgba(230,234,255,.7)'; ctx.lineWidth = 2 * q; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 7 * q, py - 30 * u * q * 2); ctx.moveTo(px, py); ctx.lineTo(px + 8 * q, py - 26 * u * q * 2); ctx.stroke(); } }
      } else { ctx.fillStyle = vgrad(ctx, 840, 960, [[0, '#8a88c0'], [0.15, '#3f3c68'], [1, '#100e20']]); ctx.fillRect(-1400, 846, 4400, 700); }
      for (const q of [-1, 1]) for (let x = -1500; x < 3200; x += 560) { if (q > 0 && spec.flagship && x > 500 && x < 1300) continue; const z = q > 0 ? DOCK.z1 - 30 : DOCK.z0 + 40; things.push({ x, z, near: 130, draw: () => { box(sp, x - 26, x + 26, 0, 150, z - 26, z + 26, '#3a365c', '#1e1b36', '#6a668f', 5); const a = sp.p(x, 130, z); const b = sp.p(x + 560, 130, z); if (sp.beyond(x + 560, z, 0)) brush(ctx, rope(a, b, t, { sag: 60 * sp.s(z, x), wind: 0.5, seed: x }), 13 * sp.s(z, x), '#17142a', x); } }); }
      // Alarm lamps, turning.
      for (const [x, z] of [[-420, 330], [260, 340], [1600, 340], [2300, 330], [60, -430], [1560, -430]]) things.push({ x, z, near: 140, draw: () => { sp.plane(z, (c) => { c.fillStyle = INK; c.fillRect(x - 16, -470, 32, 470); c.fillStyle = '#5a5680'; c.fillRect(x - 10, -466, 9, 466); poly(c, [[x - 46, -540], [x, -596], [x + 46, -540]], '#2a2648'); c.fillStyle = INK; c.fillRect(x - 34, -546, 68, 84); c.fillStyle = '#ff5a48'; c.fillRect(x - 26, -540, 52, 72); }, x); const [px, py] = sp.p(x, 505, z); const q = sp.s(z, x); lit(ctx, () => { glow(ctx, px, py, 340 * q, '255,60,46', 0.45 + 0.4 * alarm); for (const h of [0, Math.PI]) { const a = Math.cos(t * 0.0026 + x + h); const L = 900 * q * a; ctx.globalAlpha = 0.2 + 0.1 * Math.abs(a); poly(ctx, [[px, py - 10 * q], [px + L, py - 130 * q], [px + L, py + 150 * q], [px, py + 10 * q]], '#ff4436'); } ctx.globalAlpha = 1; }); } });
      if (spec.flagship && spec.rampAt !== undefined) {
        // Forty hundredweight of iron, let down on chains.
        const u = clamp(since(spec.rampAt, elapsed) / 1700); const a = (1 - u * u * (3 - 2 * u)) * 1.9; const top: [number, number] = [470, 760]; const L = 560; const base = -0.98; const ang = base + a; const foot: [number, number] = [top[0] + Math.sin(ang) * L, top[1] - Math.cos(ang) * L];
        things.push({ x: 900, z: 600, near: 0, draw: () => { sp.face([[720, foot[0] < 0 ? 0 : foot[0], foot[1]], [1080, foot[0] < 0 ? 0 : foot[0], foot[1]], [1070, top[0], top[1]], [730, top[0], top[1]]], '#4a4e6a', 8); for (let k = 1; k < 9; k++) { const h = lerp(Math.max(0, foot[0]), top[0], k / 9); const z = lerp(foot[1], top[1], k / 9); sp.face([[728, h, z], [1072, h, z], [1072, h + 14, z + 12], [728, h + 14, z + 12]], '#b9c2dc'); } for (const x of [724, 1076]) brush(ctx, [sp.p(x, Math.max(0, foot[0]) + 20, foot[1]), sp.p(x, 700, 830)], 14 * sp.s(600), '#1c1a30', x); lit(ctx, () => { ctx.globalAlpha = 0.34 * u; const p = [sp.p(740, 860, 860), sp.p(1060, 860, 860), sp.p(1190, 0, 330), sp.p(610, 0, 330)]; poly(ctx, p, '#c9e2ff'); ctx.globalAlpha = 1; }); } });
      }
      inOrder(sp, things);
    };
    if (spec.bridge) {
      // The command bridge: stone rail, crimson cloth, and everyone else far below.
      sp.sunk(620, 900, world);
      slabs(sp, { x0: -900, x1: 2500, z0: -500, z1: 200, w: 210, d: 110, near: [62, 44, 66], far: [120, 92, 122], seed: 113, joint: '#1d1428', sheen: [214, 206, 246] });
      if (sp.beyond(800, 210, 0)) { for (let x = -860; x < 2480; x += 116) box(sp, x, x + 36, 0, 110, 190, 222, '#6f688f', '#3a345a', '#a8a2c8', 5); box(sp, -900, 2500, 110, 144, 172, 240, '#847ca6', '#4a4470', '#c3bde0', 6); }
      if (sp.beyond(800, -520, 0)) sp.plane(-520, (c) => { c.fillStyle = '#4d446e'; c.fillRect(-900, -1200, 3400, 1200); for (const x of [200, 1400]) { poly(c, [[x - 150, -1100], [x + 150, -1100], [x + 150, -330], [x, -240], [x - 150, -330]], '#8c1826'); crest(c, 0, x, -740, 1.8, '#e8ad48'); } });
    } else world();
    if (f) lit(ctx, () => { ctx.fillStyle = `rgba(190,180,255,${f * 0.16})`; ctx.fillRect(-1400, -1400, 4400, 3700); });
  }, s.view);
}
/** Rain driven slantwise across the lens, near drops long and few. */
function rain({ ctx, cam, time: t }: Shot) {
  const f = bolt(t);
  withDepth(ctx, cam, 1.1, () => { ctx.lineCap = 'round'; for (const [n, len, w, v, a] of [[90, 60, 1.8, 1.9, 0.34], [46, 110, 3, 2.6, 0.42], [14, 210, 5.5, 3.5, 0.3]]) { ctx.strokeStyle = `rgba(${f > 0.2 ? '246,244,255' : '196,200,240'},${a + f * 0.3})`; ctx.lineWidth = w; ctx.beginPath(); for (let i = 0; i < n; i++) { const y = wrap(i * 197.3 + t * v, 1500) - 300; const x = wrap(i * 311.7 - t * v * 0.42, 2300) - 350; ctx.moveTo(x, y); ctx.lineTo(x - len * 0.42, y + len); } ctx.stroke(); } });
}

export const COURT_PLACES: Record<Extract<BackdropId, 'moon_cistern_sanctuary' | 'five_crowns_colosseum' | 'architect_under_roots' | 'alapaap_storm_docks'>, Painter> = {
  moon_cistern_sanctuary: { back: cistern }, five_crowns_colosseum: { back: colosseum }, architect_under_roots: { back: underRoots }, alapaap_storm_docks: { back: docks, front: rain },
};
