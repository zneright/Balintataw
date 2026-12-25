import type { BackdropId } from '../types/episode';
import { onStage, type Space } from './CameraStage';
import { panorama, range } from './dawnPlaces';
import { TAU, clamp, rng } from './math';
import { cloudBank, done, greatChain, ringOf, snow } from './mythPlaces';
import { brush, disc, glow, okir, poly, vgrad } from './paint';
import { clouds, type Painter, type Shot } from './scenery';
import { bolt } from './skyPlaces';
import { bitmap, box, lensOf, lit, slabs } from './stagePlaces';
import { inOrder, wipe, type Thing } from './underPlaces';

/**
 * THE ROAD NORTH
 * The stolen skiff, the Purge Catacombs, and the bridge in front of the fortress.
 */
const INK = '#070406';
const wrap = (v: number, n: number) => ((v % n) + n) % n;
/** Bakal-Patay, which is never gold. */
const PALE = ['#5a667e', '#aebbd2', '#f4f8ff'];
const VIOLET = ['#241a44', '#4c3a7c', '#9a86cc'];

/** KUTA NG PUTING KALISKIS: a cathedral with the ribs of something larger. The Blood-Spire stands in the middle; its tip is at (1000, 40). */
const fortress = () => bitmap('white-fortress', 2000, 1800, (c) => {
  const r = rng(1313); c.lineJoin = 'round';
  const tower = (x: number, w: number, top: number, tone: [string, string, string], pane: string) => {
    const pts = [[x - w, 1800], [x - w, top + w * 2.4], [x - w * 0.5, top + w * 1.9], [x, top], [x + w * 0.5, top + w * 1.9], [x + w, top + w * 2.4], [x + w, 1800]];
    poly(c, pts, tone[0]); poly(c, [[x, top], [x + w * 0.5, top + w * 1.9], [x + w, top + w * 2.4], [x + w, 1800], [x + w * 0.1, 1800]], tone[1]); poly(c, [[x - w, top + w * 2.4], [x - w * 0.5, top + w * 1.9], [x - w * 0.62, 1800], [x - w, 1800]], tone[2]); brush(c, pts, 13);
    for (let y = top + w * 3; y < 1640; y += 96 + r() * 50) { const q = w * 0.24; c.fillStyle = INK; c.beginPath(); c.moveTo(x - q - 5, y + 66); c.lineTo(x - q - 5, y); c.quadraticCurveTo(x, y - q * 2.6, x + q + 5, y); c.lineTo(x + q + 5, y + 66); c.fill(); c.fillStyle = r() > 0.25 ? pane : '#3a4668'; c.beginPath(); c.moveTo(x - q, y + 60); c.lineTo(x - q, y); c.quadraticCurveTo(x, y - q * 2.2, x + q, y); c.lineTo(x + q, y + 60); c.fill(); }
  };
  const bone: [string, string, string] = ['#d9dfec', '#7f8bab', '#ffffff'];
  // Ribs: buttresses that used to hold a heart in.
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const x = 1000 + s * (300 + i * 104); const h = 560 + i * 128; brush(c, [[1000 + s * 190, h - 60], [x - s * 10, h - 90], [x + s * 60, h + 170], [x + s * 74, 1800]], 46, INK, i); brush(c, [[1000 + s * 190, h - 60], [x - s * 10, h - 90], [x + s * 60, h + 170], [x + s * 74, 1800]], 30, s < 0 ? '#f0f3fa' : '#a4afc8', i); }
  for (const [x, w, top] of [[150, 66, 980], [1850, 66, 960], [330, 74, 700], [1670, 74, 720], [540, 82, 470], [1460, 82, 490]] as const) tower(x, w, top, bone, '#bfe0ff');
  // The west front and its rose.
  const front = [[620, 1800], [620, 880], [1000, 470], [1380, 880], [1380, 1800]]; poly(c, front, '#cdd5e6'); poly(c, [[1000, 470], [1380, 880], [1380, 1800], [1010, 1800]], '#95a0bd'); brush(c, front, 16);
  tower(1000, 104, 40, ['#8e3040', '#4a1626', '#d8707a'], '#ff5a5a');
  disc(c, 1000, 1010, 226, INK); disc(c, 1000, 1010, 208, '#eef4ff'); for (let i = 0; i < 12; i++) { c.save(); c.translate(1000, 1010); c.rotate((i / 12) * TAU); poly(c, [[0, -40], [34, -126], [0, -196], [-34, -126]], i % 2 ? '#6fa6e6' : '#c03a50'); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.restore(); } disc(c, 1000, 1010, 44, '#fff2d8');
  c.fillStyle = INK; c.beginPath(); c.moveTo(830, 1800); c.lineTo(830, 1480); c.quadraticCurveTo(1000, 1250, 1170, 1480); c.lineTo(1170, 1800); c.fill(); c.fillStyle = vgrad(c, 1360, 1800, [[0, '#1c1430'], [1, '#6a5aa8']]); c.beginPath(); c.moveTo(850, 1800); c.lineTo(850, 1490); c.quadraticCurveTo(1000, 1290, 1150, 1490); c.lineTo(1150, 1800); c.fill();
  for (let i = 0; i < 26; i++) { const x = 640 + r() * 720; const y = 1240 + r() * 520; c.fillStyle = 'rgba(40,50,84,.35)'; c.fillRect(x, y, 40 + r() * 60, 5); }
});
const castle = (sp: Space, z: number, k: number, foot: number, t: number, a = 1) => { const { ctx } = sp; const [x, y] = sp.p(800, foot, z); const q = sp.s(z, 800) * k; ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(fortress(), x - 1000 * q, y - 1800 * q, 2000 * q, 1800 * q); lit(ctx, () => { glow(ctx, x, y - 790 * q, 420 * q, '190,216,255', 0.6 + 0.1 * Math.sin(t * 0.003)); glow(ctx, x, y - 1500 * q, 300 * q, '255,80,90', 0.5 + 0.15 * Math.sin(t * 0.004)); }); ctx.restore(); return [x, y - 1760 * q, q] as const; };
const forked = (sp: Space, t: number, f: number, seed: number, rgb: string) => { if (f < 0.15) return; const { ctx } = sp; const q = rng(Math.floor(t / 2700) + seed); let [x, y] = [150 + q() * 1300, -420]; const pts = [[x, y]]; while (y < 660) { x += (q() - 0.5) * 220; y += 60 + q() * 70; pts.push([x, y]); } lit(ctx, () => { brush(ctx, pts, 36, `rgba(${rgb},${f})`); brush(ctx, pts, 13, `rgba(255,250,255,${f})`); }); };

/* ------------------------------------------------ the stolen skiff --- */
const skiffArt = () => bitmap('skiff', 1500, 900, (c) => {
  c.lineJoin = 'round';
  c.fillStyle = INK; c.fillRect(676, 60, 34, 520); c.fillStyle = '#aebbd2'; c.fillRect(682, 60, 14, 520);
  const sail = [[690, 80], [1150, 430], [1080, 520], [700, 500]]; poly(c, sail, '#e2e8f4'); poly(c, [[690, 300], [1100, 480], [1080, 520], [700, 500]], '#8d99b6'); brush(c, [...sail, sail[0]], 12); const jib = [[676, 130], [330, 480], [660, 500]]; poly(c, jib, '#b9c5da'); brush(c, [...jib, jib[0]], 11); disc(c, 830, 380, 44, '#4a5270'); disc(c, 830, 380, 28, '#e2e8f4');
  const hull = [[90, 520], [260, 560], [1120, 560], [1440, 440], [1300, 640], [1050, 750], [430, 750], [190, 660]]; poly(c, hull, '#aab6cc'); poly(c, [[190, 660], [1300, 640], [1050, 750], [430, 750]], '#4d5770'); brush(c, [...hull, hull[0]], 15);
  for (let i = 0; i < 9; i++) { const x = 320 + i * 100; brush(c, [[x, 590], [x + 26, 625], [x - 6, 655]], 13, '#7fdcff', i); } poly(c, [[90, 520], [20, 440], [10, 700], [190, 660]], '#7885a0'); brush(c, [[90, 520], [20, 440], [10, 700], [190, 660]], 12);
});
function stormSky(s: Shot, sp: Space) {
  const { ctx, time: t } = s; const f = bolt(t);
  wipe(ctx, vgrad(ctx, -500, 1000, f > 0.3 ? [[0, '#6a54b4'], [1, '#d2c4f8']] : [[0, '#0c0820'], [0.45, '#2a1c54'], [0.8, '#5a4690'], [1, '#8a7ab8']]));
  panorama(sp, 'skiff-far', (c) => { clouds(c, 1301, 0, 460, '70,50,130', 0.95, 90); clouds(c, 1302, 420, 860, '120,100,176', 0.8, 70); });
  // The aurora crackles here instead of drifting.
  lit(ctx, () => { for (let k = 0; k < 4; k++) { const pts = Array.from({ length: 13 }, (_, i) => [-300 + i * 185 - wrap(sp.yaw * 9, 185), -60 + k * 80 + Math.sin(i * 0.8 + t * 0.0012 + k) * 70 + Math.sin(t * 0.02 + i * 5) * 9]); brush(ctx, pts, 90 - k * 14, `rgba(${k % 2 ? '150,110,255' : '90,240,210'},${0.15 + 0.06 * Math.sin(t * 0.005 + k)})`, k); brush(ctx, pts, 9, `rgba(${k % 2 ? '220,200,255' : '190,255,236'},.38)`, k); } });
  forked(sp, t, f, 131, '176,120,255');
  return f;
}
/** Cloud that goes by, because she is doing ninety knots. */
const stream = (sp: Space, t: number, n: number, h: number, k: number): Thing[] => Array.from({ length: n }, (_, i) => { const x = wrap(i * 733 - t * (0.9 + (i % 3) * 0.2), 7600) - 3000; const z = (i % 2 ? 1 : -1) * (700 + (i % 4) * 480); return { x, z, near: 360, draw: cloudBank(sp, i, x, z, h - (i % 3) * 160, VIOLET, k) }; });
function skiff(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s; const clear = done(spec.clearAt, elapsed, 900);
  onStage(ctx, cam, lensOf(s), (sp) => {
    const f = stormSky(s, sp); const things: Thing[] = stream(sp, t, 14, spec.aloft ? -500 : -360, 2);
    if (spec.clearAt !== undefined) things.push({ x: 800, z: 3300, near: 500, draw: () => { lit(ctx, () => { const [x, y] = sp.p(800, 700, 3300); glow(ctx, x, y, 1000 * clear, '206,222,255', 0.8); }); castle(sp, 3300, 1.75, -900, t, clear); } });
    inOrder(sp, things);
    if (spec.clearAt !== undefined && clear > 0) lit(ctx, () => { for (let i = 0; i < 6; i++) { const x = 200 + i * 230 + Math.sin(t * 0.0004 + i) * 40; poly(ctx, [[x, -500], [x + 90, -500], [x + 330, 900], [x + 40, 900]], `rgba(206,222,255,${0.09 * clear})`); } });
    if (spec.aloft) { const [x, y] = [800, 560 + Math.sin(t * 0.0016) * 18]; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05 + Math.sin(t * 0.0011) * 0.04); lit(ctx, () => { for (let i = 0; i < 6; i++) brush(ctx, [[-430, 120 + i * 14], [-900, 150 + i * 26], [-1500, 190 + i * 30]], 14, 'rgba(120,220,255,.3)', i); glow(ctx, 0, 170, 620, '90,200,255', 0.5); }); ctx.drawImage(skiffArt(), -750 * 0.86, -450 * 0.86, 1500 * 0.86, 900 * 0.86); ctx.restore(); return; }
    if (spec.rigging) {
      // One yard of silver iron to stand on, and her deck a long way down.
      const w = 900; ctx.save(); ctx.globalAlpha *= 0.9; ctx.drawImage(skiffArt(), 800 - w / 2, 1000, w, 540); ctx.restore();
      ctx.fillStyle = INK; ctx.fillRect(250, 840, 1100, 48); ctx.fillStyle = vgrad(ctx, 846, 884, [[0, '#eef4fd'], [0.4, '#9aa6be'], [1, '#434b60']]); ctx.fillRect(256, 846, 1088, 36); ctx.fillStyle = INK; ctx.fillRect(768, 540, 64, 900); ctx.fillStyle = '#8d99b2'; ctx.fillRect(776, 540, 48, 900); ctx.fillStyle = '#e2e9f5'; ctx.fillRect(776, 540, 14, 900);
      for (const x of [300, 1300]) { brush(ctx, [[x, 850], [800, 500]], 9); brush(ctx, [[x, 880], [x + (x < 800 ? -60 : 60), 1500]], 9); } const p = [[320, 886], [1280, 886], [1190 + Math.sin(t * 0.004) * 30, 1500], [430, 1500]]; poly(ctx, p, '#c8d2e4'); poly(ctx, [[800, 886], [1280, 886], [1190, 1500], [820, 1500]], '#8f9bb6'); brush(ctx, [...p, p[0]], 12); return;
    }
    if (sp.edgeOn) { ctx.fillStyle = vgrad(ctx, 844, 1000, [[0, '#dfe8f6'], [0.12, '#5c6880'], [0.4, '#262c3e'], [1, '#0e111c']]); ctx.fillRect(-1400, 846, 4400, 700); lit(ctx, () => { for (let i = 0; i < 16; i++) glow(ctx, -900 + i * 220, 880, 90, '90,210,255', 0.6 + 0.3 * Math.sin(t * 0.005 + i)); }); } else {
      sp.face([[-900, 0, -340], [2300, 0, -340], [2300, -230, -260], [-900, -230, -260]], '#4a546c', 6);
      slabs(sp, { x0: -900, x1: 2300, z0: -340, z1: 380, w: 240, d: 90, near: [70, 80, 104], far: [104, 118, 150], seed: 1313, joint: '#171c2c', sheen: [206, 226, 255], lightX: 900 });
      sp.face([[2300, 0, -340], [3100, 0, 20], [2300, 0, 380]], '#5c6882', 6);
      lit(ctx, () => { for (const z of [-300, 340]) for (let i = 0; i < 16; i++) { const x = -800 + i * 200; if (!sp.beyond(x, z, -sp.lens.D * 0.55)) continue; const a = [[x, 2, z], [x + 60, 2, z + 14], [x + 90, 2, z - 14], [x + 160, 2, z]].map((p) => sp.p(p[0], p[1], p[2])); brush(ctx, a, 15 * sp.s(z, x), `rgba(110,220,255,${0.6 + 0.35 * Math.sin(t * 0.006 - i * 0.7)})`, i); } });
    }
    const rig: Thing[] = []; for (const z of [390, -350]) for (let x = -900; x < 2300; x += 200) rig.push({ x, z, near: 90, draw: () => { box(sp, x - 11, x + 11, 0, 112, z - 11, z + 11, '#8d99b2', '#454e64', '#e6edf8', 4); box(sp, x, x + 200, 100, 120, z - 8, z + 8, '#c3cee0', '#6a7690', '#f4f8ff', 4); } });
    rig.push({ x: 330, z: 230, near: 60, draw: () => sp.plane(230, (c) => { c.fillStyle = INK; c.fillRect(292, -1900, 76, 1900); c.fillStyle = '#7f8ba4'; c.fillRect(300, -1900, 60, 1900); c.fillStyle = '#e2e9f5'; c.fillRect(300, -1900, 15, 1900); if (spec.clearAt !== undefined) return; /* furled: there is something to look at */ const w = Math.sin(t * 0.003) * 26; const q = [[330, -1500], [1300, -820 + w], [1240 + w, -560], [340, -500]]; poly(c, q, '#dfe6f2'); poly(c, [[340, -760], [1270, -690 + w], [1240 + w, -560], [340, -500]], '#98a4be'); brush(c, [...q, q[0]], 13); disc(c, 660, -900, 86, '#4a5270'); disc(c, 660, -900, 60, '#dfe6f2'); poly(c, [[660, -950], [690, -900], [660, -850], [630, -900]], '#4a5270'); }, 330) });
    // The rudder post, astern.
    rig.push({ x: -560, z: 60, near: 60, draw: () => sp.plane(60, (c) => { poly(c, [[-600, 0], [-600, -260], [-520, -300], [-520, 0]], '#6c7892'); brush(c, [[-600, 0], [-600, -260], [-520, -300], [-520, 0]], 10); c.save(); c.translate(-560, -330); c.rotate(Math.sin(t * 0.0013) * 0.4); c.lineWidth = 26; c.strokeStyle = INK; c.beginPath(); c.arc(0, 0, 130, 0, TAU); c.stroke(); c.lineWidth = 14; c.strokeStyle = '#cbd6e8'; c.stroke(); for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); c.fillStyle = INK; c.fillRect(-9, -172, 18, 172); c.fillStyle = '#aab6cc'; c.fillRect(-5, -168, 10, 166); } c.restore(); }, -560) });
    inOrder(sp, rig);
    if (f) lit(ctx, () => { ctx.fillStyle = `rgba(190,160,255,${f * 0.16})`; ctx.fillRect(-1400, -1400, 4400, 3700); });
  }, s.view);
}

/* ------------------------------------------------ the Purge Catacombs --- */
const NICHE = { x0: -260, x1: 1860, z0: -1500, z1: 3300, h: 1050 };
const iceWall = (i: number) => bitmap(`catacomb${i % 3}`, 1500, 1050, (c) => {
  const r = rng(1400 + i); c.fillStyle = vgrad(c, 0, 1050, [[0, '#0c1626'], [0.5, '#1f3a58'], [1, '#3c668c']]); c.fillRect(0, 0, 1500, 1050); c.lineJoin = 'round';
  for (let k = 0; k < 34; k++) { const x = r() * 1500; const y = r() * 1000; const w = 60 + r() * 150; poly(c, [[x, y], [x + w, y - 40], [x + w * 0.7, y + 120 + r() * 90], [x - 30, y + 90]], ['rgba(130,190,230,.16)', 'rgba(10,18,34,.3)', 'rgba(200,236,255,.13)'][k % 3]); }
  // Alcoves: a shape in the ice in every one, and a row of chain across it like a shut eye.
  for (let k = 0; k < 4; k++) { const x = 190 + k * 374; const arch = (g: number) => { c.beginPath(); c.moveTo(x - 118 - g, 930); c.lineTo(x - 118 - g, 420); c.quadraticCurveTo(x, 200 - g * 1.6, x + 118 + g, 420); c.lineTo(x + 118 + g, 930); c.closePath(); }; arch(20); c.fillStyle = INK; c.fill(); arch(12); c.fillStyle = '#7fa6c6'; c.fill(); arch(0); c.fillStyle = vgrad(c, 260, 930, [[0, '#050a14'], [1, '#17304a']]); c.fill();
    c.fillStyle = 'rgba(180,214,236,.3)'; disc(c, x, 470, 42, 'rgba(180,214,236,.32)'); poly(c, [[x - 62, 560], [x, 516], [x + 62, 560], [x + 44, 900], [x - 44, 900]], 'rgba(180,214,236,.24)');
    for (let j = 0; j < 4; j++) for (let q = 0; q < 11; q++) { c.lineWidth = 9; c.strokeStyle = INK; const cx = x - 120 + q * 24; const cy = 500 + j * 112 + Math.sin((q / 10) * Math.PI) * 38; c.beginPath(); c.ellipse(cx, cy, 15, q % 2 ? 5 : 10, 0.1, 0, TAU); c.stroke(); c.lineWidth = 5; c.strokeStyle = q % 2 ? '#8c98ae' : '#dfe7f4'; c.stroke(); } }
});
function catacombs(s: Shot) {
  const { ctx, cam, time: t } = s; const n = NICHE;
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, '#060b16');
    const run = 1200; const walls: { d: number; fn: () => void }[] = [];
    for (let k = 0; k < 4; k++) { const a = n.z0 + k * run; const b = a + run; walls.push({ d: sp.v(n.x0, (a + b) / 2)[1], fn: () => sp.wall(iceWall(k), n.x0, a, n.x0, b, n.h, 24) }, { d: sp.v(n.x1, (a + b) / 2)[1], fn: () => sp.wall(iceWall(k + 1), n.x1, b, n.x1, a, n.h, 24) }); }
    walls.push({ d: sp.v(800, n.z1)[1], fn: () => sp.wall(iceWall(0), n.x0, n.z1, n.x1, n.z1, n.h, 4) }, { d: sp.v(800, n.z0)[1], fn: () => sp.wall(iceWall(2), n.x1, n.z0, n.x0, n.z0, n.h, 4) });
    walls.sort((a, b) => b.d - a.d).forEach((w) => w.fn());
    slabs(sp, { x0: n.x0, x1: n.x1, z0: n.z0, z1: n.z1, w: 260, d: 170, near: [44, 72, 100], far: [66, 104, 138], seed: 1414, joint: '#0a1424', sheen: [190, 232, 255], lightX: 800 });
    if (sp.edgeOn) { ctx.fillStyle = vgrad(ctx, 844, 1000, [[0, '#a8d2ec'], [0.15, '#2c4c6c'], [1, '#081020']]); ctx.fillRect(-1400, 846, 4400, 700); }
    const things: Thing[] = [];
    for (let k = 0; k < 6; k++) { const z = -900 + k * 760; things.push({ x: 800, z, near: 240, draw: () => sp.plane(z, (c) => { for (const [w, col] of [[128, INK], [104, k % 2 ? '#5f8cae' : '#76a6c8'], [30, '#cfeaff']] as const) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(n.x0 + 20, 0); c.lineTo(n.x0 + 20, -520); c.quadraticCurveTo(n.x0 + 120, -1010, 800, -1050); c.quadraticCurveTo(n.x1 - 120, -1010, n.x1 - 20, -520); c.lineTo(n.x1 - 20, 0); c.stroke(); } for (let i = 0; i < 9; i++) { const x = 60 + i * 190; const h = 70 + ((i * 67 + k * 31) % 110); poly(c, [[x - 24, -1010], [x + 24, -1010], [x, -1010 + h]], '#d5f0ff'); } }) }); }
    // Bakal-Patay, hung to dry.
    for (let k = 0; k < 12; k++) { const x = k % 2 ? 1500 + (k % 3) * 90 : 60 - (k % 3) * 80; const z = -500 + k * 290; const y0 = 980; things.push({ x, z, near: 120, draw: () => { const q = sp.s(z, x); const a = sp.p(x, y0, z); const b = sp.p(x + 30 * Math.sin(t * 0.0011 + k) + (k % 2 ? 210 : -210), 330 + (k % 4) * 90, z); greatChain(ctx, a, b, 15 * q, 0.09, t, false, PALE); } }); }
    inOrder(sp, things);
    lit(ctx, () => { for (let k = 0; k < 7; k++) { const [x, y] = sp.p(k % 2 ? n.x1 - 130 : n.x0 + 130, 300, -400 + k * 520); if (sp.beyond(k % 2 ? n.x1 - 130 : n.x0 + 130, -400 + k * 520, 40)) glow(ctx, x, y, 330 * sp.s(-400 + k * 520), '110,200,255', 0.34 + 0.1 * Math.sin(t * 0.002 + k)); } });
  }, s.view);
}

/* ------------------------------------------------ the fortress bridge --- */
const iceCliff = (i: number) => bitmap(`icecliff${i % 4}`, 900, 1900, (c) => {
  const r = rng(1500 + i); const top = (x: number) => 130 + Math.abs(Math.sin(x * 0.006 + i * 2)) * 300; const edge: number[][] = []; for (let x = 0; x <= 900; x += 75) edge.push([x, top(x) + (r() - 0.5) * 90]);
  poly(c, [[0, 1900], ...edge, [900, 1900]], '#35527e'); c.lineJoin = 'round';
  for (let k = 0; k < 13; k++) { const x = k * 72; const y = top(x); const q = [[x, y], [x + 40, y + 60], [x + 58 + r() * 40, 1900], [x - 14, 1900]]; poly(c, q, ['#8fb6dc', '#22365c', '#5f86b4', '#cfe6fa'][k % 4]); }
  for (let k = 0; k < 7; k++) { const x = 60 + r() * 780; brush(c, [[x, 400 + r() * 200], [x + (r() - 0.5) * 120, 900], [x + (r() - 0.5) * 220, 1500]], 11, '#0d1a34', k); } brush(c, edge, 17); brush(c, edge.map(([x, y]) => [x, y + 14]), 9, '#f4fbff');
});
const rod = () => bitmap('silver-rod', 300, 1500, (c) => { c.lineJoin = 'round'; const p = [[96, 1500], [120, 520], [134, 240], [150, 20], [166, 240], [180, 520], [204, 1500]]; poly(c, p, '#dbe4f2'); poly(c, [[150, 20], [166, 240], [180, 520], [204, 1500], [152, 1500]], '#66728e'); brush(c, p, 11); for (const [y, w] of [[330, 78], [560, 104], [820, 124]]) { poly(c, [[150 - w, y - 26], [150, y], [150 + w, y - 26], [150, y + 34]], '#aebbd2'); brush(c, [[150 - w, y - 26], [150, y], [150 + w, y - 26], [150, y + 34], [150 - w, y - 26]], 9); } });
/** Where the glacial water freezes round the Wardens' ankles. */
const FROZEN = [960, 1230];
const pillars = (c: CanvasRenderingContext2D, x0: number, k: number, front: boolean) => { for (let i = 0; i < 5; i++) { const x = x0 - 96 + i * 48 + (front ? 14 : 0); const h = (front ? 90 : 170) * (0.6 + ((i * 37 + x0) % 50) / 80) * k; const w = 34; const lean = (i - 2) * 13; const p = [[x - w, 14], [x - w * 0.6 + lean * 0.4, -h * 0.6], [x + lean, -h], [x + w * 0.5 + lean * 0.4, -h * 0.5], [x + w, 14]]; poly(c, p, front ? '#a9d8f4' : '#6ea6d2'); poly(c, [[x + lean, -h], [x + w * 0.5 + lean * 0.4, -h * 0.5], [x + w, 14], [x + 4, 14]], '#3a6c9e'); brush(c, p, 7); } };
function fortressBridge(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s; const f = bolt(t); const beam = done(spec.beamAt, elapsed, 420); const flood = done(spec.floodAt, elapsed, 420); const ice = done(spec.iceAt, elapsed, 260);
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, vgrad(ctx, -500, 1000, f > 0.3 ? [[0, '#6c7cc0'], [1, '#dfe8ff']] : [[0, '#0a1030'], [0.5, '#2c3e70'], [1, '#8fa8d4']]));
    panorama(sp, 'bridge-far', (c) => { clouds(c, 1501, 0, 500, '80,96,160', 0.9, 80); range(c, 61, 760, 460, '#4a6290', '#dcebff'); });
    forked(sp, t, f, 151, '190,206,255');
    let tip = [800, 0];
    if (beam > 0) { const z = 2900; const [x, y] = sp.p(800, -1250 + 1760 * 1.95, z); tip = [x, y]; lit(ctx, () => { const w = 90 * beam; ctx.fillStyle = `rgba(206,226,255,${0.55 * beam})`; ctx.fillRect(x - w * 1.6, -1500, w * 3.2, y + 1500); ctx.fillStyle = `rgba(255,255,255,${0.9 * beam})`; ctx.fillRect(x - w * 0.5, -1500, w, y + 1500); glow(ctx, x, Math.max(y, -200), 900 * beam, '214,230,255', 0.9); }); }
    const things: Thing[] = ringOf(13, 2400, 260, 0.24, (i, x, z) => () => { if (z > 1500 && Math.abs(x - 800) < 1500) return; sp.plane(z, (c) => c.drawImage(iceCliff(i), x - 900, -2050, 1800, 3300), x); }, 300);
    things.push({ x: 800, z: 2900, near: 500, draw: () => { castle(sp, 2900, 1.95, -1250, t); if (spec.alarm) lit(ctx, () => { const k = Math.max(0, Math.sin(t * 0.009)); const [x, y] = sp.p(800, 700, 2900); glow(ctx, x, y, 1100, '255,60,80', 0.55 * k); }); } });
    // Spires that are always about to be struck.
    for (let i = 0; i < 6; i++) { const x = [-900, 2500, -260, 1860, 100, 1500][i]; const z = [1300, 1300, 1900, 1900, -1300, -1300][i]; things.push({ x, z, near: 300, draw: () => { sp.plane(z, (c) => c.drawImage(rod(), x - 190, -1500 - (i % 2) * 120, 380, 1900), x); const [px, py] = sp.p(x, 1440 + (i % 2) * 120, z); const q = sp.s(z, x); const on = Math.sin(t * 0.013 + i * 2.1); lit(ctx, () => { glow(ctx, px, py, 260 * q, '206,220,255', 0.7); if (on > 0.1) { const g = rng(Math.floor(t / 70) + i * 17); for (let k = 0; k < 2; k++) { const pts = Array.from({ length: 6 }, (_, j) => [px + (g() - 0.5) * 260 * q, py + j * 120 * q]); brush(ctx, pts, 13 * q, `rgba(220,230,255,${on})`, k); } } }); } }); }
    things.push(...ringOf(9, 1400, 420, 0.1 + t * 0.00001, (i, x, z) => cloudBank(sp, i, x, z, -900, ['#3a5488', '#7f9ed0', '#dcebff'], 1.5), 300));
    inOrder(sp, things);
    // Obsidian and iron, seven strides across.
    if (sp.edgeOn) { ctx.fillStyle = vgrad(ctx, 844, 1000, [[0, '#e9f4ff'], [0.1, '#5a6484'], [0.26, '#191a28'], [1, '#07070e']]); ctx.fillRect(-1400, 846, 4400, 700); } else {
      sp.face([[-2800, 0, -280], [4400, 0, -280], [4400, -190, -240], [-2800, -190, -240]], '#12121e', 6);
      slabs(sp, { x0: -2800, x1: 4400, z0: -280, z1: 560, w: 330, d: 140, near: [46, 46, 64], far: [78, 82, 110], seed: 1515, joint: '#c4d8f0', sheen: [220, 234, 255], lightX: 800 });
      if (spec.spanBroken) for (let i = 0; i < 9; i++) { const pts = Array.from({ length: 5 }, (_, k): [number, number, number] => [300 + i * 170 + Math.sin(k * 2.3 + i) * 70, 1, -250 + k * 190]).filter(([x, , z]) => sp.beyond(x, z, -sp.lens.D * 0.5)).map((p) => sp.p(...p)); if (pts.length > 2) { brush(ctx, pts, 30, '#030308', i); brush(ctx, pts, 8, '#dff0ff', i + 3); } }
      if (flood > 0) { const e = 2100 * flood; sp.face([[1100 - e, 5, -270], [1100 + e, 5, -270], [1100 + e, 5, 550], [1100 - e, 5, 550]], ice > 0 ? `rgba(196,232,255,${0.6 + 0.3 * ice})` : 'rgba(70,140,214,.62)'); lit(ctx, () => { for (let i = 0; i < 22; i++) { const x = 1100 - e + ((i * 397) % (2 * e || 1)); const z = -220 + ((i * 173) % 720); if (!sp.beyond(x, z, -sp.lens.D * 0.5)) continue; const w = ice > 0 ? 0 : Math.sin(t * 0.006 + i) * 26; const a = sp.p(x - 90, 6, z); const b = sp.p(x + 90, 6, z + 8 + w * 0.2); const m = sp.p(x, 6, z + 22 + w * 0.3); brush(ctx, [a, m, b], 10 * sp.s(z, x), 'rgba(210,240,255,.6)', i); } }); }
    }
    const rails: Thing[] = []; for (const z of [570, -300]) for (let x = -1700; x < 3500; x += 300) rails.push({ x, z, near: 90, draw: () => { box(sp, x - 24, x + 24, 0, 170, z - 24, z + 24, '#3a3a4e', '#191924', '#dfeeff', 5); const a = sp.p(x, 140, z); const b = sp.p(x + 300, 140, z); if (sp.beyond(x + 300, z, -sp.lens.D * 0.5)) greatChain(ctx, a, b, 13 * sp.s(z, x), 0.1, t, false, PALE); } });
    if (ice > 0) FROZEN.forEach((x) => rails.push({ x, z: 34, near: 100, draw: () => sp.plane(34, (c) => pillars(c, x, ice, false), x) }));
    inOrder(sp, rails);
    // The cable overhead: a wind-walker's idea of a pavement.
    const hang = [-2400, -900, 300, 1500, 2700, 4200].map((x, i) => sp.p(x, 470 + (i % 2) * 26, 30)); if (hang.every(([x, y]) => Number.isFinite(x + y))) { brush(ctx, hang, 24); brush(ctx, hang, 12, '#8e9ab4'); }
    if (beam > 0) lit(ctx, () => { ctx.fillStyle = `rgba(210,226,255,${0.16 * beam})`; ctx.fillRect(-1400, -1400, 4400, 3700); glow(ctx, tip[0], Math.max(-100, tip[1]), 420, '255,255,255', beam); for (let i = 0; i < 4; i++) okir(ctx, tip[0], Math.max(-40, tip[1]), (i / 4) * TAU + t * 0.001, 190 * beam, 1, ['#8fb6ff', '#fff'], 0, i); });
    if (f) lit(ctx, () => { ctx.fillStyle = `rgba(206,220,255,${f * 0.12})`; ctx.fillRect(-1400, -1400, 4400, 3700); });
  }, s.view);
}
/** Ice in front of the boots it is holding, then the weather. */
const bridgeFront = (s: Shot) => { const k = done(s.spec.iceAt, s.elapsed, 260); if (k > 0) onStage(s.ctx, s.cam, lensOf(s), (sp) => FROZEN.forEach((x) => sp.plane(-20, (c) => pillars(c, x, clamp(k), true), x)), s.view); snow(0.8)(s); };

export const NORTH_PLACES: Record<Extract<BackdropId, 'storm_skiff_clouds' | 'purge_catacombs' | 'glacier_fortress_bridge'>, Painter> = {
  storm_skiff_clouds: { back: skiff, front: snow(1.2) }, purge_catacombs: { back: catacombs }, glacier_fortress_bridge: { back: fortressBridge, front: bridgeFront },
};
