import type { BackdropId } from '../types/episode';
import { onStage, type Space } from './CameraStage';
import { TAU, clamp, lerp, ramp, rng } from './math';
import { brush, disc, glow, okir, poly, stroke, vgrad, withDepth, type Ctx } from './paint';
import { PLACES, galleon } from './places';
import { PLACES_ARC2, isle, paleShip, skyRay, skyfall, suspension } from './places2';
import { L, R, basalt, clouds, house, type Painter, type Shot } from './scenery';
import { bitmap, box, lensOf, lit, scrollClouds, slabs } from './stagePlaces';
import { ALTAR, DISC, discEdge, floorArt, inOrder, laidDisc, nebula, rock, runes, sixChains, sky, southStair, spot, steps, wipe, type Thing } from './underPlaces';

/**
 * THE END OF ARC ONE
 * From the burning sanctum down the river, up to the grave on the ridge, over
 * the coral bridge and through the clouds. Built in perspective like the rest:
 * x across, h up, z away from the actors' line.
 */
const INK = '#070406';
const wrap = (v: number, n: number) => ((v % n) + n) % n;

/* ------------------------------------------ 1. the sanctum comes down --- */
/** Lava has found the joints of the floor. */
const cracks = () => bitmap('inferno-cracks', 1200, 1200, (c) => {
  c.drawImage(floorArt('cinder', ['#2a1a1f', '#38222a', '#1b1015']), 0, 0);
  const r = rng(404);
  c.lineCap = 'round'; c.lineJoin = 'round';
  for (let i = 0; i < 17; i++) {
    let a = (i / 17) * TAU + r() * 0.3; let x = 600 + Math.cos(a) * 60; let y = 600 + Math.sin(a) * 60;
    const pts: number[][] = [[x, y]];
    while (Math.hypot(x - 600, y - 600) < 560) { a += (r() - 0.5) * 0.9; x += Math.cos(a) * 46; y += Math.sin(a) * 46; pts.push([x, y]); }
    for (const [w, col] of [[17, '#5a1006'], [10, '#e2481a'], [4, '#ffd98a']] as const) { c.strokeStyle = col; c.lineWidth = w * (0.6 + r() * 0.5); c.beginPath(); pts.forEach(([px, py], k) => (k ? c.lineTo(px, py) : c.moveTo(px, py))); c.stroke(); }
  }
});
const obsidianPillar = (i: number) => bitmap(`inferno-pillar${i % 3}`, 280, 1500, (c) => {
  const r = rng(700 + i);
  const top = [120, 520, 820][i % 3];
  const crown = [[24, top + 90], [70, top + 20], [104, top + 64], [150, top], [196, top + 74], [256, top + 40]];
  poly(c, [...crown, [262, 1500], [18, 1500]], '#120c16');
  poly(c, [[24, top + 90], [70, top + 20], [104, top + 64], [96, 1500], [18, 1500]], '#33222e');
  for (let k = 0; k < 10; k++) { const y = top + 130 + r() * 900; poly(c, [[30 + r() * 170, y], [80 + r() * 160, y + 30], [50 + r() * 160, y + 90 + r() * 90]], r() > 0.5 ? '#4a2f36' : '#1f1420'); }
  // Heat runs up through it like blood.
  for (let k = 0; k < 3; k++) { const pts = Array.from({ length: 9 }, (_, q) => [60 + k * 70 + (r() - 0.5) * 44, 1500 - q * (1360 - top) / 8]); brush(c, pts, 13, '#c43a12', k); brush(c, pts, 5, '#ffc462', k + 3); }
  brush(c, [[18, 1500], [24, top + 90], [70, top + 20], [104, top + 64], [150, top], [196, top + 74], [256, top + 40], [262, 1500]], 14);
});
/** Ribs of the vault, climbing from the rim of the floor to the hole he came through. */
function vault(sp: Space, t: number, open: number) {
  const n = 12;
  const at = (a: number, u: number, d: number): [number, number, number] => { const q = lerp(DISC.r * 1.5, 430, Math.sin((u * Math.PI) / 2) ** 1.7) + d; return [DISC.x + Math.cos(a) * q, 60 + u * 2350, DISC.z + Math.sin(a) * q]; };
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + 0.13;
    if (!sp.beyond(DISC.x + Math.cos(a) * DISC.r, DISC.z + Math.sin(a) * DISC.r, 200)) continue;
    const reach = i % 5 === 2 ? 0.62 : 1;
    for (let k = 0; k < 9; k++) {
      const u0 = (k / 9) * reach; const u1 = ((k + 1) / 9) * reach;
      sp.face([at(a - 0.045, u0, 0), at(a + 0.045, u0, 0), at(a + 0.045, u1, 0), at(a - 0.045, u1, 0)], k % 2 ? '#231620' : '#2d1d28', 4);
    }
  }
  // The torn oculus, and what is on the other side of it: morning.
  if (open > 0) {
    const [x, y] = sp.p(DISC.x, 2420, DISC.z);
    if (y > -1500) lit(sp.ctx, () => { glow(sp.ctx, x, y, 900 * open, '255,206,120', 0.75, 0.7); glow(sp.ctx, x, y, 360 * open, '255,250,226', 0.9 + 0.1 * Math.sin(t * 0.004), 0.7); });
  }
}
/** A shaft of Spirit-Choir: silver, and too bright to have edges. */
function pillarOfLight(sp: Space, x: number, z: number, w: number, a: number, t: number, rgb = '214,232,255') {
  const { ctx } = sp;
  if (!sp.beyond(x, z, 40)) return;
  const [px, py] = sp.p(x, 0, z); const s = sp.s(z, x); const q = w * s * (0.94 + 0.06 * Math.sin(t * 0.007 + x));
  const g = ctx.createLinearGradient(px - q, 0, px + q, 0);
  g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(0.36, `rgba(${rgb},${0.3 * a})`); g.addColorStop(0.5, `rgba(255,255,255,${0.75 * a})`); g.addColorStop(0.64, `rgba(${rgb},${0.3 * a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(px - q, py - 3000, q * 2, 3000);
  glow(ctx, px, py, q * 2.2, rgb, 0.7 * a, 0.22);
}
const inferno: Painter = {
  back(s) {
    const { ctx, cam, time: t, spec } = s;
    const choir = spec.runes ?? 0.4;
    onStage(ctx, cam, lensOf(s), (sp) => {
      wipe(ctx, '#0c0508');
      sky(sp, nebula(true));
      lit(ctx, () => { spot(sp, 800, -200, 2600, 2400, '255,84,24', 0.7); spot(sp, 800, -200, -2600, 2400, '255,84,24', 0.7); });
      vault(sp, t, spec.breach ? 1 : 0);
      discEdge(sp, ['#1d0f12', '#2b151a']);
      laidDisc(sp, cracks());
      if (!sp.edgeOn) lit(ctx, () => sp.ground(800, 330, (c) => glow(c, 0, 0, 1250, '255,92,28', 0.24 + 0.05 * Math.sin(t * 0.003))));
      runes(sp, choir * 0.7, t, [430, 1120], DISC.z);
      southStair(sp, 1);
      const things: Thing[] = sixChains(sp, t);
      for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.36; const x = DISC.x + Math.cos(a) * 1140; const z = DISC.z + Math.sin(a) * 1140; things.push({ x, z, near: 190, draw: () => sp.plane(z, (c) => c.drawImage(obsidianPillar(i), x - 140, -1420, 280, 1500), x) }); }
      things.push({ x: ALTAR.x, z: ALTAR.z, near: 200, draw: () => { steps(sp); lit(ctx, () => spot(sp, ALTAR.x, 260, ALTAR.z, 420, '255,176,80', 0.6)); } });
      // The vault, arriving a piece at a time.
      for (let i = 0; i < 26; i++) {
        const r = rng(5200 + i); const x = -500 + r() * 2600; const z = 120 + r() * 1700; const v = 0.55 + r() * 0.8; const size = 40 + r() * 130;
        things.push({ x, z, near: 110, draw: () => {
          const h = 2300 - wrap(t * v + r() * 2700, 2700); const [px, py] = sp.p(x, h, z); const q = size * sp.s(z, x); const spin = t * 0.002 * (i % 2 ? 1 : -1) + i;
          lit(ctx, () => { ctx.fillStyle = 'rgba(255,120,40,.2)'; ctx.fillRect(px - q * 0.24, py - q * 5, q * 0.48, q * 5); glow(ctx, px, py, q * 1.1, '255,110,34', 0.4); });
          ctx.save(); ctx.translate(px, py); ctx.rotate(spin); ctx.drawImage(rock(i, ['#120a10', '#4c2a28', '#ff8a3a'], 'inferno'), -q / 2, -q / 2, q, q); ctx.restore();
        } });
      }
      inOrder(sp, things);
      lit(ctx, () => {
        ([[-140, 900, 120], [1790, 760, 150], [420, 1500, 200], [1260, 1350, 130]] as const).forEach(([x, z, w], i) => pillarOfLight(sp, x, z, w, clamp(choir * 1.2 - i * 0.12) * (0.8 + 0.2 * Math.sin(t * 0.0023 + i * 2)), t));
        if (spec.breach) pillarOfLight(sp, 800, 700, 620, 0.42, t, '255,214,140');
        // Solar Ash, white-gold, going round and round on the updraught.
        for (let i = 0; i < 74; i++) { const a = i * 2.4 + t * 0.00026 * (1 + (i % 3) * 0.4); const d = 160 + ((i * 97) % 1250); const x = 800 + Math.cos(a) * d; const z = 380 + Math.sin(a) * d; if (!sp.beyond(x, z, -160)) continue; const [px, py] = sp.p(x, wrap(i * 173 + t * (0.05 + (i % 5) * 0.018), 1500), z); glow(ctx, px, py, (6 + (i % 5) * 3.4) * Math.max(0.5, sp.s(z, x)), i % 3 ? '255,220,140' : '255,252,236', 0.5 + 0.5 * Math.abs(Math.sin(t * 0.002 + i))); }
      });
    }, s.view);
  },
  front: (s) => PLACES.shrine.front?.(s),
};

/* ------------------------------------------------- pines, shared by all --- */
const pine = (i: number, tone: [string, string, string], key: string) => bitmap(`pine-${key}${i % 4}`, 300, 760, (c) => {
  const r = rng(810 + i);
  c.fillStyle = tone[0]; c.fillRect(140, 120, 20, 640);
  for (let k = 0; k < 9; k++) {
    // Boughs in flat layers, drooping, blown a little to one side.
    const y = 60 + k * 70; const w = (26 + k * 14) * (0.85 + r() * 0.3); const lean = 6 + r() * 12;
    const under = [[150 - w, y + 50 + r() * 14], [150 - w * 0.6, y + 38], [150 - w * 0.34, y + 56], [150, y + 40], [150 + w * 0.4, y + 58], [150 + w * 0.7, y + 40], [150 + w + lean, y + 52 + r() * 14]];
    poly(c, [[150 + lean * 0.3, y - 34], ...under.reverse()], tone[1]);
    poly(c, [[150 + lean * 0.3, y - 34], [150 - w, y + 50], [150 - w * 0.6, y + 38], [150 - w * 0.2, y + 22]], tone[2]);
    brush(c, [[150 - w, y + 50], [150 - w * 0.6, y + 38], [150 - w * 0.34, y + 56], [150, y + 40], [150 + w * 0.4, y + 58], [150 + w * 0.7, y + 40], [150 + w + lean, y + 52]], 6, tone[0], k);
  }
});
const NEAR_PINE: [string, string, string] = ['#0c1514', '#1f3a30', '#5c7a48'];
const MISTY: [string, string, string] = ['#2a3b48', '#3f5a62', '#8a8f86'];
function forest(sp: Space, spots: [x: number, z: number, h: number][], tone: [string, string, string], key: string, t: number): Thing[] {
  return spots.map(([x, z, h], i) => ({ x, z, near: 130, draw: () => sp.plane(z, (c) => { c.save(); c.translate(x, 6); c.transform(1, 0, Math.sin(t * 0.0011 + i) * 0.012, 1, 0, 0); c.drawImage(pine(i, tone, key), -h * 0.2, -h, h * 0.4, h); c.restore(); }, x) }));
}
/** A ring of far country, painted once and wrapped round the horizon. */
export function panorama(sp: Space, key: string, draw: (c: Ctx) => void, rise = 0) {
  const { ctx, lens: l } = sp;
  const img = bitmap(key, 2400, 900, draw);
  const w = 2700; const x = -wrap((sp.yaw / 180) * w, w); const y = Math.min(l.hy, 760) - 675 + rise;
  for (let q = x - w; q < 2700; q += w) if (q + w > -900) ctx.drawImage(img, q, y, w + 1, 1012);
}
const seam = (x: number) => 0.5 - 0.5 * Math.cos((x / 2400) * TAU);
/** Mountains whose two ends meet. */
export function range(c: Ctx, seed: number, base: number, high: number, tone: string, rim: string) {
  const r = rng(seed); const pts: number[][] = [];
  for (let i = 0; i <= 30; i++) { const x = i * 80; pts.push([x, base - high * (0.25 + 0.75 * Math.abs(Math.sin(i * 1.9 + seed))) * (0.55 + 0.45 * r()) * (0.35 + 0.65 * seam(x))]); }
  pts[30][1] = pts[0][1];
  poly(c, [[0, 900], ...pts, [2400, 900]], tone); brush(c, pts, 7, rim, seed);
}

/* ------------------------------------------------------ 2. river and fall --- */
const boreWall = (n: number) => bitmap(`bore${n}`, 1500, 900, (c) => { c.fillStyle = '#05080d'; c.fillRect(0, 0, 1500, 900); basalt(c, 920 + n, -40, 1540, (x) => 20 + Math.sin(x * 0.01 + n) * 50, 74, ['#0b131c', '#172634', '#33506a']); const g = c.createLinearGradient(0, 560, 0, 900); g.addColorStop(0, 'rgba(70,150,166,0)'); g.addColorStop(1, 'rgba(90,190,200,.4)'); c.fillStyle = g; c.fillRect(0, 560, 1500, 340); });
function rapids(s: Shot) {
  const { ctx, cam, time: t } = s;
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, '#04070c');
    const z1 = 3600; const z0 = -1500; const x0 = -260; const x1 = 1860;
    lit(ctx, () => { spot(sp, 800, 380, z1, 2600, '150,220,230', 0.8); spot(sp, 800, 420, z1, 1200, '255,214,150', 0.9); });
    // The way out: a ragged hole full of morning.
    if (sp.beyond(800, z1, 0)) sp.plane(z1, (c) => { poly(c, [[60, 200], [-40, -500], [240, -1060], [760, -1300], [1330, -1120], [1640, -520], [1540, 200]], '#ffdca2'); poly(c, [[200, 200], [140, -440], [380, -900], [780, -1090], [1210, -940], [1450, -460], [1380, 200]], '#fff6de'); });
    const [ex] = sp.eye;
    if (ex > x0) sp.wall(boreWall(1), x0, z0, x0, z1, 1200, 44);
    if (ex < x1) sp.wall(boreWall(2), x1, z1, x1, z0, 1200, 44);
    // Fangs of the roof, rushing overhead.
    const things: Thing[] = [];
    for (let i = 0; i < 24; i++) { const r = rng(930 + i); const x = -100 + r() * 1800; const z = wrap(r() * 4600 - t * 0.9, 4600) - 700; const w = 90 + r() * 130; const h = 260 + r() * 420; things.push({ x, z, near: 160, draw: () => sp.plane(z, (c) => { poly(c, [[x - w, -1500], [x + w, -1500], [x + w * 0.3, -1300 + h * 0.4], [x, -1200 + h]], '#0d1620'); poly(c, [[x - w, -1500], [x - w * 0.2, -1500], [x, -1200 + h]], '#223849'); }, x) }); }
    // Boulders that split the current.
    for (let i = 0; i < 9; i++) { const r = rng(960 + i); const x = i % 2 ? 1330 + r() * 400 : -130 + r() * 380; const z = wrap(i * 520 - t * 0.9, 4680) - 500; const q = 150 + r() * 160; things.push({ x, z, near: 200, draw: () => { sp.plane(z, (c) => c.drawImage(rock(i, ['#0a121a', '#22384a', '#6da0b0'], 'river'), x - q, -q * 1.4, q * 2, q * 2), x); lit(ctx, () => spot(sp, x, 60, z, 240, '220,246,250', 0.6, 0.35)); } }); }
    inOrder(sp, things);
    // Water: a floor that never holds still.
    if (!sp.edgeOn) {
      sp.face([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], '#143a48');
      ctx.lineCap = 'round';
      for (let i = 0; i < 120; i++) {
        const r = rng(970 + i); const x = x0 + 40 + r() * (x1 - x0 - 80); const z = wrap(r() * 4200 + t * (0.9 + r() * 0.5), 4200) - 600; const len = 120 + r() * 260;
        if (!sp.beyond(x, z, -560)) continue;
        const [ax, ay] = sp.p(x, 6 + Math.sin(t * 0.006 + i) * 8, z); const [bx, by] = sp.p(x + Math.sin(i) * 20, 6, z + len);
        const k = sp.s(z, x);
        ctx.strokeStyle = i % 4 ? `rgba(120,206,216,${0.25 + 0.3 * k})` : `rgba(244,253,252,${0.4 + 0.4 * k})`; ctx.lineWidth = Math.max(1.5, 9 * k);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + bx) / 2 + 14 * k, (ay + by) / 2, bx, by); ctx.stroke();
      }
      lit(ctx, () => sp.ground(800, 2400, (c) => glow(c, 0, 0, 1500, '255,226,170', 0.6)));
    }
    lit(ctx, () => { for (let i = 0; i < 20; i++) glow(ctx, -200 + wrap(i * 211 + t * 0.2, 2000), 640 + Math.sin(t * 0.003 + i) * 40, 170, '190,236,240', 0.16, 0.5); });
  }, s.view);
}
/** Foam scrolls in the old woodblock manner, riding a wave line. */
const crest = () => bitmap('river-crest', 1700, 240, (c) => { for (let i = 0; i < 20; i++) { okir(c, 40 + i * 86, 150 + (i % 3) * 14, -0.5 - (i % 4) * 0.16, 74 + (i % 5) * 16, i % 4 ? 1 : -1, ['#1f6474', '#7fd0d6', '#f4fdfb'], 4, i % 3); } });
const FALL = { x0: 330, x1: 910, z: 1150, h: 2100 };
function fallingWater(sp: Space, t: number) {
  const { ctx } = sp;
  if (!sp.beyond(620, FALL.z, 0)) return;
  sp.plane(FALL.z, (c) => {
    const w = FALL.x1 - FALL.x0;
    c.fillStyle = vgrad(c, -FALL.h, 60, [[0, '#ffe9c4'], [0.2, '#bfe0e4'], [1, '#5f9fae']]);
    c.beginPath(); c.moveTo(FALL.x0 + 30, -FALL.h); c.quadraticCurveTo(FALL.x0 + 10, -900, FALL.x0 - 40, 60); c.lineTo(FALL.x1 + 60, 60); c.quadraticCurveTo(FALL.x1 + 6, -900, FALL.x1 - 20, -FALL.h); c.fill();
    c.lineCap = 'round';
    for (let i = 0; i < 46; i++) { const r = rng(990 + i); const x = FALL.x0 + r() * w; const y = -FALL.h + wrap(r() * 2100 + t * (1.0 + r() * 0.5), 2100); c.strokeStyle = i % 3 ? 'rgba(255,255,255,.7)' : 'rgba(50,120,140,.5)'; c.lineWidth = 5 + r() * 12; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (x - 620) * 0.05, y + 150 + r() * 220); c.stroke(); }
    brush(c, [[FALL.x0 + 30, -FALL.h], [FALL.x0, -900], [FALL.x0 - 40, 60]], 14, INK, 1); brush(c, [[FALL.x1 - 20, -FALL.h], [FALL.x1 + 10, -900], [FALL.x1 + 60, 60]], 16, INK, 2);
  });
  for (let i = 0; i < 15; i++) { const k = wrap(t * 0.0003 + i * 0.137, 1); const [x, y] = sp.p(FALL.x0 - 60 + ((i * 97) % 700), k * 520, FALL.z - 60); glow(ctx, x, y, 300 + k * 260, '246,240,226', 0.5 * Math.sin(k * Math.PI), 0.55); }
}
const cliffFace = () => bitmap('fall-cliff', 2200, 1500, (c) => { c.fillStyle = '#131a22'; c.fillRect(0, 60, 2200, 1500); basalt(c, 940, -40, 2240, (x) => 40 + Math.sin(x * 0.006) * 46, 84, ['#1b2530', '#3d4a55', '#c08a62']); for (let i = 0; i < 30; i++) c.drawImage(pine(i, NEAR_PINE, 'n'), i * 74 - 30, 40 + Math.sin(i * 0.44) * 40 - 130, 90, 210); });
function valley(s: Shot) {
  const { ctx, cam, time: t } = s;
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, vgrad(ctx, -400, 900, [[0, '#35486e'], [0.4, '#a77a80'], [0.62, '#ffc88c'], [1, '#ffe8c0']]));
    panorama(sp, 'valley-far', (c) => { range(c, 3, 690, 330, '#7d7c93', '#d8a890'); range(c, 8, 740, 240, '#566a78', '#b99684'); for (let i = 0; i < 60; i++) c.drawImage(pine(i, MISTY, 'm'), i * 41, 610 + ((i * 37) % 60), 66, 150); clouds(c, 951, 640, 800, '255,226,196', 0.6, 34); });
    lit(ctx, () => { spot(sp, 1900, 760, 4200, 2600, '255,206,130', 0.85); spot(sp, 1900, 760, 4200, 640, '255,250,226', 1); });
    if (s.spec.airship) {
      // The white ship, going into the open sky with her aboard. It is far enough off to hang still while the lens turns.
      const k = Math.min(1, s.elapsed / 7000); const ax = 880 + k * 210; const ay = 232 - k * 44;
      lit(ctx, () => glow(ctx, ax, ay, 300, '255,226,180', 0.4 + k * 0.3));
      paleShip(ctx, ax, ay, 0.5 * (1 - k * 0.35), t);
    }
    // Wet shingle and the pool it slopes into.
    if (!sp.edgeOn) {
      sp.face([[-2600, 0, -2400], [4200, 0, -2400], [4200, 0, 3200], [-2600, 0, 3200]], '#4c5a4c');
      sp.face([[-900, 0, 260], [1700, 0, 260], [1900, 0, 700], [1500, 0, 1300], [-500, 0, 1300], [-1100, 0, 800]], '#4f8c98', 6);
      for (let i = 0; i < 26; i++) { const r = rng(1010 + i); const x = -500 + r() * 1900; const z = 330 + r() * 800; const [x0, y0] = sp.p(x, 2, z); const w = (60 + r() * 130) * sp.s(z, x) * (1 + 0.2 * Math.sin(t * 0.002 + i)); ctx.strokeStyle = i % 3 ? 'rgba(255,240,214,.7)' : 'rgba(24,60,74,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 - w, y0); ctx.quadraticCurveTo(x0, y0 - 7, x0 + w, y0); ctx.stroke(); }
      for (let i = 0; i < 90; i++) { const r = rng(1040 + i); const x = -900 + r() * 3400; const z = -900 + r() * 1140; if (!sp.beyond(x, z, -420) || !sp.inFrame(x, z, 60)) continue; const q = 16 + r() * 44; sp.ground(x, z, (c) => { c.fillStyle = INK; c.beginPath(); c.ellipse(0, 0, q + 4, q * 0.8 + 4, r() * 3, 0, TAU); c.fill(); c.fillStyle = ['#6d6a68', '#8b7a6c', '#525a5e'][i % 3]; c.beginPath(); c.ellipse(-2, -4, q, q * 0.76, r() * 3, 0, TAU); c.fill(); }); }
    }
    if (sp.beyond(620, FALL.z, 40)) sp.panel(620, FALL.z + 30, (c) => c.drawImage(cliffFace(), -1450, -2060, 2900, 2120));
    fallingWater(sp, t);
    const wood: [number, number, number][] = [];
    for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; const d = 1500 + ((i * 173) % 900); const x = 800 + Math.cos(a) * d; const z = Math.sin(a) * d; if (z > 500 && x > -300 && x < 1500) continue; wood.push([x, z, 900 + ((i * 131) % 500)]); }
    inOrder(sp, forest(sp, wood, NEAR_PINE, 'n', t));
    // Mist off the pool, lit from the side.
    for (let i = 0; i < 16; i++) { const x = -700 + wrap(i * 260 + t * 0.03, 3200); const z = 300 + ((i * 197) % 1500); if (sp.beyond(x, z, 80)) spot(sp, x, 90, z, 460, '255,238,214', 0.26, 0.34); }
    lit(ctx, () => { for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(255,222,160,${0.05 + 0.03 * Math.sin(t * 0.0007 + i)})`; poly(ctx, [[2100, -500], [1700 - i * 330, 1300], [1520 - i * 330, 1300]]); ctx.fill(); } });
  }, s.view);
}
const waterfall: Painter = {
  back: (s) => (s.spec.valley ? valley(s) : rapids(s)),
  front({ ctx, cam, time: t, spec }) {
    if (spec.valley) return;
    // The current runs in front of the swimmers too.
    withDepth(ctx, cam, 1.05, () => {
      for (const [y, a, v] of [[700, 0.72, 0.52], [800, 0.95, 0.8]] as const) {
        ctx.beginPath(); ctx.moveTo(L, 1500);
        for (let x = L; x <= R; x += 36) ctx.lineTo(x, y + Math.sin(x * 0.009 - t * 0.0075 * v * 2) * 24 + Math.sin(x * 0.023 - t * 0.012) * 11);
        ctx.lineTo(R, 1500);
        ctx.globalAlpha = a; ctx.fillStyle = vgrad(ctx, y - 40, y + 260, [[0, '#9fdfe2'], [0.14, '#2a7584'], [1, '#07202a']]); ctx.fill(); ctx.strokeStyle = '#f2fdfb'; ctx.lineWidth = 6; ctx.stroke(); ctx.globalAlpha = 1;
        const x = wrap(t * v, 1660); for (const q of [-1, 0, 1]) ctx.drawImage(crest(), L + x + q * 1660, y - 130 + Math.sin(t * 0.004 + q) * 12, 1700, 240);
      }
    });
  },
};

/* ------------------------------------------------------ 3. the grave --- */
/** Imperial Sky-Dreadnought: a crimson fortress with a ram for a face. */
function dreadnought(c: Ctx, x: number, y: number, s: number, t: number) {
  c.save(); c.translate(x, y + Math.sin(t * 0.0007 + x) * 8); c.scale(s, s);
  poly(c, [[-560, -30], [-470, -150], [-120, -190], [330, -170], [640, -40], [760, 6], [610, 40], [360, 130], [-320, 140], [-520, 70]], '#7a1420');
  poly(c, [[-520, 70], [-560, -30], [-100, -20], [760, 6], [610, 40], [360, 130], [-320, 140]], '#3d0a14');
  for (let i = 0; i < 8; i++) { const q = -430 + i * 124; poly(c, [[q, -20], [q + 40, 10], [q + 24, 96], [q - 26, 90]], '#5a0f1a'); brush(c, [[q, -20], [q + 40, 10], [q + 24, 96]], 6, INK, i); }
  // Castle, fins, the horned sun of the Empire.
  for (const [q, w, h] of [[-330, 120, 150], [-150, 160, 250], [70, 120, 170]]) { poly(c, [[q - w / 2, -170], [q - w * 0.42, -170 - h], [q + w * 0.42, -170 - h], [q + w / 2, -170]], '#5a1019'); poly(c, [[q - w * 0.8, -160 - h], [q, -240 - h], [q + w * 0.8, -160 - h], [q, -178 - h]], '#c9952f'); c.fillStyle = '#ffdf8a'; for (let k = 0; k < 3; k++) c.fillRect(q - w * 0.3 + k * w * 0.26, -150 - h * 0.6, 12, 26); }
  poly(c, [[-540, -60], [-700, -210], [-640, -20], [-720, 120], [-510, 50]], '#8e1a26');
  brush(c, [[-560, -30], [-470, -150], [-120, -190], [330, -170], [640, -40], [760, 6]], 12); brush(c, [[-520, 70], [-320, 140], [360, 130], [610, 40], [760, 6]], 14);
  c.strokeStyle = '#e0a83e'; c.lineWidth = 7; c.beginPath(); c.moveTo(-540, -34); c.lineTo(-90, -24); c.lineTo(740, 4); c.stroke();
  disc(c, 440, -70, 44, '#e0a83e'); disc(c, 440, -70, 26, '#7a1420');
  lit(c, () => { for (let i = 0; i < 4; i++) glow(c, -300 + i * 190, 156, 130, '255,110,60', 0.6 + 0.2 * Math.sin(t * 0.004 + i), 0.5); });
  c.restore();
}
const CAIRN: [x: number, h: number, w: number, k: number][] = [[-86, 0, 118, 0], [28, 0, 128, 1], [120, 0, 92, 2], [-30, 44, 120, 3], [72, 46, 104, 4], [12, 88, 112, 5], [36, 126, 78, 6], [4, 158, 60, 7]];
export const GRAVE = { x: 800, z: 150 };
function cairn(sp: Space, stones: number, hammer: boolean) {
  if (!sp.beyond(GRAVE.x, GRAVE.z, 20)) return;
  sp.plane(GRAVE.z, (c) => {
    c.save(); c.translate(GRAVE.x, 8);
    c.fillStyle = 'rgba(20,14,14,.45)'; c.beginPath(); c.ellipse(14, 0, 230, 22, 0, 0, TAU); c.fill();
    if (hammer) {
      // Head down among the stones, handle to the sky: the old smithing hammer, burned black at the grip.
      c.save(); c.translate(16, -150); c.rotate(0.1);
      c.fillStyle = '#4a2f21'; c.fillRect(-9, -236, 18, 250); c.fillStyle = '#7a5338'; c.fillRect(-9, -236, 6, 250); c.fillStyle = '#17100f'; c.fillRect(-11, -226, 22, 80);
      for (let k = 0; k < 5; k++) stroke(c, -11, -220 + k * 16, 11, -212 + k * 16, 4, '#6b4c38', k);
      stroke(c, -10, -236, -10, 10, 5); stroke(c, 10, -236, 10, 10, 6);
      poly(c, [[-62, -6], [-56, -54], [56, -54], [66, -8], [60, 40], [-58, 42]], '#5b5d68'); poly(c, [[-62, -6], [-56, -54], [56, -54], [50, -34], [-46, -34]], '#9b9ca8'); brush(c, [[-62, -6], [-56, -54], [56, -54], [66, -8], [60, 40], [-58, 42], [-62, -6]], 9);
      c.restore();
    }
    CAIRN.slice(0, stones).forEach(([x, h, w, k]) => c.drawImage(rock(k, ['#3c3a40', '#77747a', '#d9b48c'], 'cairn'), x - w / 2, -h - w * 0.66, w, w * 0.78));
    c.restore();
  }, GRAVE.x);
}
const blade = (c: Ctx, x: number, y: number, h: number, lean: number, w: number, fill: string) => { c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x + lean * 0.3, y - h * 0.6, x + lean, y - h); c.quadraticCurveTo(x + lean * 0.4 + w, y - h * 0.5, x + w, y); c.fillStyle = fill; c.fill(); };
const ridgeCairn: Painter = {
  back(s) {
    const { ctx, cam, time: t, spec } = s;
    onStage(ctx, cam, lensOf(s), (sp) => {
      wipe(ctx, vgrad(ctx, -400, 900, [[0, '#3f73ae'], [0.42, '#9fc4d6'], [0.62, '#ffe2ae'], [1, '#ffedc8']]));
      panorama(sp, 'ridge-far', (c) => { range(c, 5, 700, 260, '#8ea4b4', '#f0d2a8'); range(c, 11, 760, 210, '#5f7f86', '#d8b27c'); for (let i = 0; i < 60; i++) c.drawImage(pine(i, ['#3a5a58', '#4d7466', '#a5a878'], 'r'), i * 41, 640 + ((i * 53) % 70), 60, 130); clouds(c, 961, 700, 830, '255,240,212', 0.55, 30); });
      lit(ctx, () => { spot(sp, 2100, 1100, 4200, 2200, '255,226,160', 0.7); });
      // Bantay-Bato, or the hole where it was.
      const bz = 4300; const bx = 560;
      if (sp.beyond(bx, bz, 0)) {
        sp.plane(bz, (c) => {
          poly(c, [[bx - 3000, 900], [bx - 2400, 0], [bx - 1500, -620], [bx - 760, -1250], [bx - 520, -1330], [bx - 300, -1040], [bx - 40, -960], [bx + 240, -1090], [bx + 420, -1400], [bx + 700, -1240], [bx + 1500, -560], [bx + 2400, 0], [bx + 3000, 900]], '#4c4250');
          poly(c, [[bx - 3000, 900], [bx - 2400, 0], [bx - 1500, -620], [bx - 760, -1250], [bx - 520, -1330], [bx - 460, -900], [bx - 900, -300], [bx - 1000, 0], [bx - 1150, 900]], '#8a6a60');
          brush(c, [[bx - 1500, -620], [bx - 760, -1250], [bx - 520, -1330], [bx - 300, -1040], [bx - 40, -960], [bx + 240, -1090], [bx + 420, -1400], [bx + 700, -1240], [bx + 1500, -560]], 22, INK, 4);
          if (spec.peace) { c.save(); c.beginPath(); [[-3000, 900], [-2400, 0], [-1500, -620], [-760, -1250], [-520, -1330], [-300, -1040], [-40, -960], [240, -1090], [420, -1400], [700, -1240], [1500, -560], [2400, 0], [3000, 900]].forEach(([x, y], i) => (i ? c.lineTo(bx + x, y) : c.moveTo(bx + x, y))); c.clip(); c.fillStyle = vgrad(c, -1300, 300, [[0, 'rgba(120,150,120,.25)'], [0.45, 'rgba(96,146,84,.85)'], [1, 'rgba(126,168,84,.95)']]); c.fillRect(bx - 3000, -1500, 6000, 2500); c.restore(); }
          else for (let k = 0; k < 6; k++) brush(c, [[bx - 260 + k * 110, -980], [bx - 330 + k * 130, -640], [bx - 300 + k * 140, -330 + k * 30]], 20, k % 2 ? '#d9501e' : '#7a2616', k);
        }, bx);
        if (!spec.peace) lit(ctx, () => spot(sp, bx + 20, 1040, bz, 1300, '255,96,36', 0.7, 0.6));
        if (!spec.peace) for (let i = 0; i < 12; i++) { const k = wrap(t * 0.00007 + i / 12, 1); const [x, y] = sp.p(bx - k * 900, 1040 + k * 1500, bz); glow(ctx, x, y, 170 + k * 380, i % 2 ? '58,46,56' : '96,74,76', 0.8 * Math.sin(k * Math.PI)); }
      }
      // The Empire has come to look at what it paid for.
      if (!spec.peace) for (const [x, h, z, k] of [[1750, 1240, 3300, 0.8], [-560, 1500, 3900, 0.62], [2900, 1000, 4600, 0.7]]) if (sp.beyond(x, z, 0)) { const [px, py] = sp.p(x, h, z); dreadnought(ctx, px, py, k * sp.s(z, x) * 1.5, t); }
      if (!sp.edgeOn) {
        sp.face([[-2600, 0, -2600], [4200, 0, -2600], [4200, 0, 900], [2600, 0, 1200], [-1000, 0, 1200], [-2600, 0, 900]], '#7f8f4c', 8);
        sp.face([[-2600, 0, -900], [4200, 0, -700], [4200, 0, -100], [-2600, 0, 60]], '#96a257');
        for (let i = 0; i < 40; i++) { const r = rng(1100 + i); const x = -900 + r() * 3400; const z = -500 + r() * 1500; if (!sp.beyond(x, z, -300)) continue; sp.ground(x, z, (c) => { c.fillStyle = i % 2 ? 'rgba(52,72,40,.4)' : 'rgba(232,206,120,.35)'; c.beginPath(); c.ellipse(0, 0, 100 + r() * 190, 60, 0.2, 0, TAU); c.fill(); }); }
      }
      const things = forest(sp, [[-620, 620, 1150], [-260, 980, 900], [2180, 560, 1220], [2560, 900, 1000], [-900, -300, 1200], [2500, -400, 1250], [100, -1500, 1200], [1500, -1600, 1300], [780, -1900, 1100], [-600, -1200, 1300], [2100, -1300, 1100]], ['#101c18', '#2c5038', '#93a052'], 'g', t);
      things.push({ x: GRAVE.x, z: GRAVE.z, near: 20, draw: () => cairn(sp, spec.cairn ?? 0, !!spec.hammer) });
      // Grass, laid over by each gust as it crosses the ridge.
      for (let q = 0; q < 7; q++) { const z = 1050 - q * 150; things.push({ x: 800, z, near: 20, draw: () => sp.plane(z, (c) => { for (let i = 0; i < 74; i++) { const x = -1300 + i * 58 + ((i * 37 + q * 53) % 40); const g = Math.sin(t * 0.0021 - x * 0.0042 + q) * 0.5 + 0.5; if (Math.abs(x - 800) < 210 && z < 300) continue; blade(c, x, 8, 44 + ((i * 29) % 46), 26 + g * 46, 5, (i + q) % 3 ? '#6d8040' : '#c4b45e'); } }) }); }
      inOrder(sp, things);
    }, s.view);
  },
  front({ ctx, cam, time: t }) {
    withDepth(ctx, cam, 1.22, () => { for (let i = 0; i < 64; i++) { const x = L + i * 40 + ((i * 31) % 26); const g = Math.sin(t * 0.0023 - x * 0.004) * 0.5 + 0.5; blade(ctx, x, 1010, 90 + ((i * 41) % 90), 40 + g * 80, 8, i % 3 ? '#35482a' : '#6c7a3a'); } });
  },
};

/* ------------------------------------------- 4. the coral bridge and the port --- */
/** One of the sea-serpents: coiled on its plinth, crowned, turned to watch the road. */
const serpent = (left: boolean) => bitmap(`serpent${left}`, 420, 1100, (c) => {
  if (!left) { c.translate(420, 0); c.scale(-1, 1); }
  c.fillStyle = '#b9ab9e'; c.fillRect(60, 800, 300, 300); c.fillStyle = '#e9dfd2'; c.fillRect(60, 800, 190, 300); c.fillStyle = '#d8a24a'; c.fillRect(46, 786, 328, 28); stroke(c, 60, 800, 60, 1100, 10); stroke(c, 360, 800, 360, 1100, 12); stroke(c, 40, 786, 380, 786, 9);
  for (let i = 0; i < 3; i++) okir(c, 110 + i * 80, 970, -0.4, 80, i % 2 ? 1 : -1, ['#8c7d74'], 4, i);
  const body = (w: number, col: string) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(110, 740); c.bezierCurveTo(430, 800, 420, 560, 220, 590); c.bezierCurveTo(20, 620, 60, 380, 230, 400); c.bezierCurveTo(360, 420, 330, 240, 240, 190); c.stroke(); };
  body(112, INK); body(94, '#a99c93'); c.save(); c.translate(-12, -8); body(52, '#f2e9dc'); c.restore();
  for (let i = 0; i < 9; i++) okir(c, 120 + ((i * 67) % 190), 420 + i * 38, -0.4 + i, 44, i % 2 ? 1 : -1, ['#c2b3a6'], 2.5, 0);
  poly(c, [[200, 230], [160, 160], [190, 96], [280, 80], [390, 140], [400, 170], [300, 196], [270, 236]], '#efe5d8'); poly(c, [[300, 196], [400, 170], [380, 210], [270, 236]], '#a4968d'); brush(c, [[200, 230], [160, 160], [190, 96], [280, 80], [390, 140], [400, 170], [300, 196]], 10);
  for (let i = 0; i < 4; i++) poly(c, [[180 + i * 30, 104 - i * 4], [160 + i * 22, 14 + i * 10], [206 + i * 30, 96 - i * 4]], '#d8a24a'); disc(c, 286, 134, 13, INK); disc(c, 288, 132, 7, '#58d6d0');
});
const SPAN = 5600;
const deckAt = (z: number) => (z < 0 ? 0 : 640 * Math.sin(Math.min(1, z / SPAN) * Math.PI * 0.86) ** 1.4);
/** Harbour town hung on a cliff, with ships where the boats should be. */
const portCliff = () => bitmap('port-cliff', 1800, 1500, (c) => {
  poly(c, [[60, 1500], [150, 900], [90, 640], [300, 420], [420, 180], [700, 60], [1000, 110], [1300, 40], [1560, 300], [1700, 700], [1760, 1500]], '#8f6f62');
  poly(c, [[900, 100], [1300, 40], [1560, 300], [1700, 700], [1760, 1500], [1000, 1500], [1120, 700]], '#5e4550');
  basalt(c, 1200, 130, 1740, (x) => 700 + Math.sin(x * 0.01) * 120, 70, ['#6b5058', '#8d6e64', '#d9a67e']);
  for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++) { const x = 230 + i * 168 + (row % 2) * 70 - row * 8; const y = 250 + row * 150 + Math.sin(i * 1.7) * 26; if (x < 170 || x > 1660 || (row === 0 && (i < 2 || i > 7))) continue; house(c, x, y, 1.3, row % 2 ? '#6b4436' : '#8a5a44', i % 3 ? '#b1452e' : '#2f8a86', '#ffe9b0'); }
  for (let row = 0; row < 4; row++) { const y = 420 + row * 260; c.fillStyle = '#4a2d24'; c.fillRect(40, y, 1720, 20); c.fillStyle = '#e0a860'; c.fillRect(40, y, 1720, 5); for (let x = 60; x < 1750; x += 90) { c.fillStyle = '#3a221c'; c.fillRect(x, y + 20, 9, 90); } }
  brush(c, [[60, 1500], [150, 900], [90, 640], [300, 420], [420, 180], [700, 60], [1000, 110], [1300, 40], [1560, 300], [1700, 700], [1760, 1500]], 16);
});
const people = (n: number) => bitmap(`dockers${n}`, 900, 260, (c) => {
  const r = rng(1300 + n);
  const cloth = ['#a63b2c', '#2f7f86', '#d0923a', '#6b4a7a', '#4e6b3a', '#8a5a44'];
  for (let i = 0; i < 13; i++) { const x = 40 + i * 68 + r() * 20; const h = 150 + r() * 44; const y = 252; const col = cloth[(i + n) % 6]; poly(c, [[x - 26, y], [x - 19, y - h * 0.62], [x - 26, y - h * 0.74], [x, y - h * 0.8], [x + 26, y - h * 0.74], [x + 19, y - h * 0.62], [x + 26, y]], col); poly(c, [[x + 4, y], [x + 6, y - h * 0.78], [x + 26, y - h * 0.74], [x + 19, y - h * 0.62], [x + 26, y]], 'rgba(20,10,18,.4)'); disc(c, x, y - h * 0.88, 15, INK); disc(c, x, y - h * 0.88, 12.5, '#a5704c'); if (i % 3 === 0) poly(c, [[x - 34, y - h * 0.9], [x, y - h * 1.08], [x + 34, y - h * 0.9]], '#d8b26a'); if (i % 4 === 1) { c.fillStyle = '#7a5230'; c.fillRect(x - 26, y - h * 1.22, 52, 34); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x - 26, y - h * 1.22, 52, 34); } }
});
const daySky = (sp: Space) => {
  wipe(sp.ctx, vgrad(sp.ctx, -500, 900, [[0, '#2f6db0'], [0.45, '#8fc6dc'], [0.7, '#ffe9bf'], [1, '#fff3d6']]));
  panorama(sp, 'border-far', (c) => {
    range(c, 4, 640, 210, '#9ab4c2', '#fbe6c4');
    // An inland sea, and green country all the way to it.
    c.fillStyle = vgrad(c, 640, 760, [[0, '#bfe6e6'], [1, '#3f9aa8']]); c.fillRect(0, 640, 2400, 130); const r = rng(6); for (let i = 0; i < 80; i++) { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(r() * 2400, 650 + r() * 100, 20 + r() * 70, 3); }
    for (let i = 0; i < 9; i++) { const x = i * 280 + 40; c.fillStyle = i % 2 ? '#5f9a56' : '#7fb060'; c.beginPath(); c.ellipse(x, 800, 250, 60, 0, 0, TAU); c.fill(); }
    c.fillStyle = vgrad(c, 770, 900, [[0, '#79ad5c'], [1, '#3c6b42']]); c.fillRect(0, 790, 2400, 110);
    for (let i = 0; i < 70; i++) { c.fillStyle = i % 2 ? '#a9c56a' : '#4f8648'; c.beginPath(); c.ellipse(r() * 2400, 800 + r() * 90, 50 + r() * 90, 7 + r() * 6, 0, 0, TAU); c.fill(); }
  });
};
function bridge(s: Shot) {
  const { ctx, cam, time: t } = s;
  onStage(ctx, cam, lensOf(s), (sp) => {
    daySky(sp);
    lit(ctx, () => spot(sp, 2300, 1500, 5000, 2400, '255,230,170', 0.65));
    scrollClouds(ctx, cam, t, 60, 'day', ['#ffffff', '#ffe9cc', '#f4c9a0'], 0.5);
    // Where the road goes.
    const pz = SPAN + 500;
    if (sp.beyond(800, pz, 0)) {
      sp.plane(pz, (c) => { c.drawImage(portCliff(), 1000, -3900, 3900, 4300); c.drawImage(portCliff(), -3300, -3000, 3400, 3500); });
      for (const [x, h, z, k] of [[300, 2300, 5000, 2.2], [1500, 2900, 5400, 1.7], [-700, 1700, 4600, 1.8], [2500, 2100, 4800, 1.6]]) { const [px, py] = sp.p(x, h + Math.sin(t * 0.001 + x) * 30, z); galleon(ctx, px, py, k * sp.s(z, x), x > 2000, t); }
    }
    // The span itself, section by section from the far end, rising like the back of an animal.
    const w = 430; const dz = 200; const cuts: number[] = [];
    for (let z = -3600; z < SPAN; z += dz) cuts.push(z);
    cuts.sort((a, b) => sp.v(800, b)[1] - sp.v(800, a)[1]);
    for (const z of cuts) {
      if (!sp.beyond(800, z, -sp.lens.D * 0.66)) continue;
      const a = deckAt(z); const b = deckAt(z + dz); const k = Math.round(z / dz);
      for (const q of [-1, 1]) {
        const x = 800 + q * w;
        sp.face([[x, a, z], [x, b, z + dz], [x, b - 210, z + dz], [x, a - 210, z]], '#a5968c', 3);
        // Fingers of old reef hold it up.
        if (k % 2 === 0 && z > 200) { const [px, py] = sp.p(x, a - 200, z); const m = sp.s(z, x); poly(ctx, [[px - 90 * m, py], [px + 90 * m, py], [px + 50 * m, py + 420 * m], [px + 120 * m, py + 1500 * m], [px - 120 * m, py + 1500 * m], [px - 50 * m, py + 420 * m]], '#c9bcae'); poly(ctx, [[px + 20 * m, py], [px + 90 * m, py], [px + 50 * m, py + 420 * m], [px + 120 * m, py + 1500 * m], [px + 30 * m, py + 1500 * m]], '#8d8080'); }
      }
      if (sp.lens.hy < 850 - Math.min(a, b) || !sp.edgeOn) sp.face([[800 - w, a, z], [800 + w, a, z], [800 + w, b, z + dz], [800 - w, b, z + dz]], k % 2 ? '#ece2d4' : '#d9cdbe', 3);
      if (!sp.edgeOn && z > -600 && z < 2400) for (let i = 0; i < 4; i++) { const x = 800 - w + 60 + ((k * 193 + i * 211) % 740); const [px, py] = sp.p(x + 30, lerp(a, b, 0.5) + 2, z + dz / 2); const m = sp.s(z, x); ctx.strokeStyle = 'rgba(150,120,110,.55)'; ctx.lineWidth = 4 * m; ctx.beginPath(); ctx.ellipse(px, py, 34 * m, 9 * m, 0, 0, TAU); ctx.stroke(); }
      for (const q of [-1, 1]) {
        const x = 800 + q * (w - 26);
        sp.face([[x, a, z], [x, b, z + dz], [x, b + 110, z + dz], [x, a + 110, z]], q < 0 ? '#f6eee2' : '#b9aa9e', 3);
        if (k % 4 === 1 && sp.beyond(x, z, 110)) sp.plane(z, (c) => c.drawImage(serpent(q < 0), 800 + q * (w + 60) - 190, -a - 960, 380, 995), 800);
      }
    }
    lit(ctx, () => { for (let i = 0; i < 40; i++) { const x = -200 + ((i * 331) % 2000); const z = 100 + ((i * 257) % 2600); if (!sp.beyond(x, z, 0)) continue; const [px, py] = sp.p(x, 80 + wrap(i * 119 + t * 0.03, 900) + deckAt(z), z); glow(ctx, px, py, 9, i % 2 ? '255,246,210' : '120,236,226', 0.4 + 0.5 * Math.abs(Math.sin(t * 0.0012 + i))); } });
  }, s.view);
}
function docks(s: Shot) {
  const { ctx, cam, time: t } = s;
  onStage(ctx, cam, lensOf(s), (sp) => {
    daySky(sp);
    scrollClouds(ctx, cam, t, 150, 'day', ['#ffffff', '#ffe9cc', '#f4c9a0'], 0.65);
    lit(ctx, () => spot(sp, 300, 1300, 3600, 2200, '255,232,176', 0.7));
    if (sp.beyond(2300, 1700, 0)) sp.plane(1900, (c) => c.drawImage(portCliff(), 1500, -2700, 2600, 2900));
    if (sp.beyond(-1500, 2600, 0)) sp.plane(2900, (c) => c.drawImage(portCliff(), -3500, -2700, 2700, 3400));
    if (sp.beyond(800, -2300, 0)) sp.plane(-2300, (c) => c.drawImage(portCliff(), -1100, -2500, 3800, 2700));
    const things: Thing[] = [];
    for (const [x, h, z, k] of [[520, 420, 1500, 2.1], [-900, 900, 2300, 1.5], [1500, 1500, 3000, 1.6], [200, 1900, 3600, 1.1]]) things.push({ x, z, near: 300, draw: () => { const [px, py] = sp.p(x, h + Math.sin(t * 0.001 + x) * 22, z); galleon(ctx, px, py, k * sp.s(z, x), false, t); } });
    inOrder(sp, things);
    // Boardwalk over nothing.
    if (!sp.edgeOn) slabs(sp, { x0: -1500, x1: 3100, z0: -2200, z1: 760, w: 520, d: 92, near: [150, 96, 58], far: [186, 128, 82], seed: 71, joint: '#3a1f16' });
    box(sp, -1500, 3100, -80, 0, 740, 800, '#6d3f28', '#4a2a1c', '#a36a3e', 5);
    const near: Thing[] = [];
    for (let i = 0; i < 12; i++) { const x = -1200 + i * 370; near.push({ x, z: 720, near: 60, draw: () => { box(sp, x - 22, x + 22, 0, 210, 700, 744, '#6d3f28', '#4a2a1c', '#c98e54', 5); if (i % 2) lit(ctx, () => spot(sp, x, 236, 720, 150, '255,196,96', 0.8)); if (i < 11) { const pts = Array.from({ length: 9 }, (_, k) => sp.p(x + k * 46, 180 - Math.sin((k / 8) * Math.PI) * 60, 720)); brush(ctx, pts, 9 * sp.s(720), '#5a3a24', i); } } }); }
    ([[-260, 560, 0], [1560, 600, 1], [560, 660, 2], [-900, -700, 1], [1900, -800, 0]] as const).forEach(([x, z, n]) => near.push({ x, z, near: 150, draw: () => sp.plane(z, (c) => c.drawImage(people(n), x - 420, -300 + Math.abs(Math.sin(t * 0.003 + n)) * 5, 1040, 300), x) }));
    ([[1700, 260, 90], [1830, 300, 120], [-180, 300, 110], [-330, 240, 84]] as const).forEach(([x, z, q], i) => near.push({ x, z, near: 90, draw: () => box(sp, x - q / 2, x + q / 2, 0, q, z - q / 2, z + q / 2, i % 2 ? '#8a5a34' : '#a06a3c', '#5a3622', '#c08a52', 5) }));
    // Mast and yard of the ship they will take. Somebody is using it as a bed.
    near.push({ x: 1220, z: 130, near: -20, draw: () => sp.plane(130, (c) => {
      c.fillStyle = '#4a2a1c'; c.fillRect(1186, -2400, 70, 2400); c.fillStyle = '#9a6238'; c.fillRect(1186, -2400, 24, 2400); stroke(c, 1186, -2400, 1186, 0, 9); stroke(c, 1256, -2400, 1256, 0, 11);
      c.fillStyle = '#5a3622'; c.fillRect(820, -404, 880, 40); c.fillStyle = '#b87a48'; c.fillRect(820, -404, 880, 13); brush(c, [[810, -404], [1250, -408], [1710, -402]], 8); brush(c, [[810, -362], [1250, -360], [1710, -364]], 10);
      const b = Math.sin(t * 0.0014) * 30; poly(c, [[850, -424], [1650, -424], [1610 + b, -900], [1540 + b, -1500], [1240, -1720], [930 + b, -1500], [880 + b, -900]], '#e8a45c'); poly(c, [[1240, -424], [1650, -424], [1610 + b, -900], [1540 + b, -1500], [1240, -1720]], '#c2683a'); for (let k = 0; k < 4; k++) brush(c, [[870 + b * 0.6, -640 - k * 240], [1240, -600 - k * 240], [1620 + b * 0.6, -640 - k * 240]], 8, '#7a3324', k); for (let k = 0; k < 9; k++) { const x = 850 + k * 100; stroke(c, x, -424, x + 6, -384, 7, '#f3dca8', k); }
    }, 1220) });
    inOrder(sp, near);
  }, s.view);
}
export const portPlace: Painter = { back: docks };
const coral: Painter = { back: (s) => (s.spec.docks ? docks(s) : bridge(s)) };

/* ------------------------------------------------ 5. through the golden clouds --- */
const SPIRES: [x: number, w: number, h: number, hue: string, mark: string][] = [[-560, 120, 760, '#e2552c', '255,120,60'], [-300, 140, 980, '#3a94d0', '110,200,255'], [0, 190, 1330, '#f0c04c', '255,226,140'], [310, 140, 960, '#4f9a5a', '150,240,160'], [560, 120, 740, '#a9b6cc', '236,244,255']];
/** The heart of the Citadel: one drowned mountain, turned to a palace and hung in the sky. */
export const citadel = () => bitmap('golden-citadel', 1900, 2300, (c) => {
  c.translate(950, 1500);
  const under: number[][] = [[-820, 0], [-700, 130], [-560, 210], [-460, 390], [-270, 470], [-130, 690], [20, 780], [160, 640], [300, 500], [470, 380], [600, 200], [760, 120], [830, 0]];
  poly(c, under, '#a8766a'); poly(c, [[40, 0], [830, 0], [760, 120], [600, 200], [470, 380], [300, 500], [160, 640], [20, 780]], '#6d4658'); brush(c, under, 16);
  for (let i = 0; i < 12; i++) brush(c, [[-700 + i * 124, 20], [-690 + i * 120, 120], [-640 + i * 108, 200 + ((i * 71) % 160)]], 10, i > 6 ? '#8d5f66' : '#d9a184', i);
  // Terraces.
  for (let k = 0; k < 4; k++) { const w = 820 - k * 110; const y = -k * 74; c.fillStyle = '#f6ead4'; c.fillRect(-w, y - 74, w * 2, 78); c.fillStyle = '#c79b84'; c.fillRect(w * 0.12, y - 74, w * 0.88, 78); c.fillStyle = '#e8ad48'; c.fillRect(-w - 14, y - 82, w * 2 + 28, 14); stroke(c, -w - 14, y - 82, w + 14, y - 82, 7); for (let x = -w + 24; x < w - 20; x += 62) { c.fillStyle = '#7d5c66'; c.beginPath(); c.arc(x + 14, y - 32, 15, Math.PI, 0); c.fillRect(x - 1, y - 32, 30, 36); c.fill(); } for (let x = -w; x < w; x += 130) disc(c, x + 40, y - 88, 26, k % 2 ? '#6fa257' : '#8fbd63'); }
  for (const [x, w, h, hue] of [...SPIRES].sort((a, b) => a[2] - b[2])) {
    const y = -290 + Math.abs(x) * 0.18;
    poly(c, [[x - w / 2, y], [x - w * 0.36, y - h * 0.7], [x + w * 0.36, y - h * 0.7], [x + w / 2, y]], '#fbf1de'); poly(c, [[x + w * 0.08, y], [x + w * 0.06, y - h * 0.7], [x + w * 0.36, y - h * 0.7], [x + w / 2, y]], '#c9a08c');
    for (let k = 0; k < 5; k++) { const q = w * (0.9 - k * 0.13); const ry = y - h * (0.28 + k * 0.13); c.fillStyle = k % 2 ? '#e8ad48' : hue; c.beginPath(); c.moveTo(x - q, ry + 12); c.quadraticCurveTo(x - q * 0.6, ry - 6, x - q * 0.36, ry - 48); c.lineTo(x + q * 0.36, ry - 48); c.quadraticCurveTo(x + q * 0.6, ry - 6, x + q, ry + 12); c.quadraticCurveTo(x, ry + 28, x - q, ry + 12); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    poly(c, [[x - w * 0.2, y - h * 0.78], [x, y - h * 1.16], [x + w * 0.2, y - h * 0.78]], hue); poly(c, [[x, y - h * 0.78], [x, y - h * 1.16], [x + w * 0.2, y - h * 0.78]], 'rgba(30,14,30,.3)'); brush(c, [[x - w * 0.2, y - h * 0.78], [x, y - h * 1.16], [x + w * 0.2, y - h * 0.78]], 7); brush(c, [[x - w / 2, y], [x - w * 0.36, y - h * 0.7]], 8); brush(c, [[x + w / 2, y], [x + w * 0.36, y - h * 0.7]], 9);
    for (let q = y - 60; q > y - h * 0.24; q -= 46) { c.fillStyle = '#5a7fb0'; c.fillRect(x - w * 0.22, q, w * 0.13, 22); c.fillRect(x - w * 0.02, q, w * 0.13, 22); }
  }
});
export const bank = (n: number, tones: string[]) => bitmap(`gold-bank${n}${tones[0]}`, 1700, 620, (c) => {
  const r = rng(1400 + n);
  for (let i = 0; i < 26; i++) glow(c, 160 + r() * 1380, 300 + r() * 160, 150 + r() * 130, '255,232,186', 0.8, 0.55);
  for (let i = 0; i < 15; i++) okir(c, 130 + i * 104, 330 + r() * 90, -0.5 - r() * 0.5, 130 + r() * 120, i % 3 ? 1 : -1, tones, 3.5, i % 4);
  for (let i = 0; i < 12; i++) glow(c, 160 + r() * 1380, 500 + r() * 70, 190, '255,214,146', 0.9, 0.4);
});
export const GOLD_TONES = ['#ffcf86', '#ffe9bd', '#fffaf0'];
const goldenClouds: Painter = {
  back(s) {
    const { ctx, cam, time: t, elapsed, spec } = s;
    // `approach` pulls the clouds aside like a curtain.
    const part = spec.approach ? lerp(spec.approach[0], spec.approach[1], ramp(elapsed, 900, 4200, 'inOut')) : 1;
    onStage(ctx, cam, lensOf(s), (sp) => {
      wipe(ctx, vgrad(ctx, -700, 1000, [[0, '#2a5aa8'], [0.36, '#86a9cf'], [0.6, '#ffd592'], [0.8, '#fff0c6'], [1, '#ffd890']]));
      const cz = 4200; const [sx, sy] = sp.p(800, 1700, cz + 900);
      if (sp.beyond(800, cz, 0)) lit(ctx, () => {
        glow(ctx, sx, sy, 1500, '255,214,120', 0.8); glow(ctx, sx, sy, 420, '255,252,232', 1);
        ctx.save(); ctx.translate(sx, sy); for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU + t * 0.00004; ctx.fillStyle = `rgba(255,236,176,${0.07 + 0.05 * Math.sin(i * 2.1 + t * 0.0008)})`; poly(ctx, [[0, 0], [Math.cos(a - 0.06) * 2200, Math.sin(a - 0.06) * 2200], [Math.cos(a + 0.06) * 2200, Math.sin(a + 0.06) * 2200]]); ctx.fill(); } ctx.restore();
      });
      const things: Thing[] = [];
      const bob = (i: number) => Math.sin(t * 0.0005 + i) * 26;
      for (const [x, h, z, k, i] of [[-2700, 1000, 5200, 2.6, 1], [3900, 1400, 5400, 2.9, 2], [-1500, 2300, 6200, 1.9, 3], [3100, 2700, 6400, 1.7, 4], [2600, 500, 3300, 1.4, 5], [-1150, 300, 3100, 1.5, 6]]) things.push({ x, z, near: 400, draw: () => { const [px, py] = sp.p(x, h + bob(i), z); const q = k * sp.s(z, x) * 1.6; isle(ctx, px, py, q, false, 1500 + i); skyfall(ctx, px - 90 * q, py + 20 * q, 26 * q, 520 * q, t, false); } });
      things.push({ x: 800, z: cz, near: 400, draw: () => {
        const h = 820 + bob(0); const q = sp.s(cz) * 0.66; const [px, py] = sp.p(800, h, cz);
        for (const [x1, h1, z1] of [[-2300, 1100, 5000], [3500, 1450, 5200]]) { const [bx, by] = sp.p(x1, h1 + bob(x1 > 0 ? 2 : 1), z1); suspension(ctx, px + (x1 > 0 ? 1 : -1) * 1500 * q, py - 40 * q, bx, by, 1.5 * q * 2.4, false); }
        ctx.drawImage(citadel(), px - 1900 * q, py - 3000 * q, 3800 * q, 4600 * q);
        // Rivers that fall off the edge of the sky and are gone before the clouds.
        for (const [x, w] of [[-1180, 150], [-460, 110], [330, 170], [1120, 130]]) skyfall(ctx, px + x * q, py + 30 * q, w * q, 1900 * q, t, false);
        lit(ctx, () => SPIRES.forEach(([x, , hh, , rgb], i) => glow(ctx, px + x * 2 * q, py - (580 - Math.abs(x) * 0.36 + hh * 2.3) * q, 300 * q, rgb, 0.75 + 0.25 * Math.sin(t * 0.0016 + i))));
      } });
      for (const [i, h, z, k] of [[0, 1500, 2700, 1.9], [1, 2100, 3700, 1.6], [2, 700, 1900, 1.5]]) { const x = wrap(t * (0.05 + i * 0.016) + i * 2300, 6400) - 2400; things.push({ x, z, near: 300, draw: () => { const [px, py] = sp.p(x, h + Math.sin(t * 0.0007 + i) * 60, z); skyRay(ctx, px, py, k * sp.s(z, x) * 1.7, t + i * 900, ['#fff2d6', '#c08a78']); } }); }
      { const x = -500 + ((t * 0.03) % 3200); things.push({ x, z: 2400, near: 300, draw: () => { const [px, py] = sp.p(x, 640, 2400); galleon(ctx, px, py, sp.s(2400, x) * 1.4, false, t); } }); }
      for (let i = 0; i < 12; i++) { const z = 4900 - i * 380; const dir = i % 2 ? 1 : -1; const x = 800 + dir * (300 + ((i * 211) % 900) + part * 700) + Math.sin(t * 0.0001 + i) * 120; things.push({ x, z, near: 260, draw: () => { const [px, py] = sp.p(x, -340 + ((i * 83) % 160), z); const q = sp.s(z, x) * 2.3; ctx.globalAlpha = 0.95; ctx.drawImage(bank(i % 3, GOLD_TONES), px - 850 * q, py - 420 * q, 1700 * q, 620 * q); } }); }
      inOrder(sp, things);
      if (part < 1) for (const d of [-1, 1]) for (let k = 0; k < 4; k++) { const q = 1.5 + k * 0.2; ctx.globalAlpha = clamp((1 - part) * 1.6); ctx.drawImage(bank(k % 3, GOLD_TONES), 800 - 850 * q + d * (120 + part * 1900 + k * 90), -160 + k * 230 - 200, 1700 * q, 620 * q); ctx.globalAlpha = 1; }
      if (spec.deck) {
        // The rail of the ship that carries them.
        if (!sp.edgeOn) slabs(sp, { x0: -900, x1: 2500, z0: -1400, z1: 330, w: 460, d: 78, near: [146, 92, 56], far: [196, 138, 84], seed: 73, joint: '#3a1f16' });
        for (let x = -880; x < 2500; x += 130) box(sp, x, x + 26, 0, 190, 300, 326, '#7a4a2e', '#4a2a1c', '#c98e54', 4);
        box(sp, -900, 2500, 190, 224, 286, 340, '#9a6238', '#5a3622', '#e0a860', 5);
      }
    }, s.view);
  },
  front({ ctx, cam, time: t, spec }) {
    if (spec.deck) return;
    withDepth(ctx, cam, 1.15, () => { for (const [v, y, k] of [[0.05, 850, 0.8], [0.08, 910, 1]]) { const w = 1700 * k; const x = wrap(t * v, w); for (const q of [-1, 0, 1]) ctx.drawImage(bank(1, GOLD_TONES), L + x + q * w * 0.98, y - 60, w, 620 * k); } });
  },
};

/* ---------------------------------------------------- what waits below them --- */
const HEARTS = ['255,104,52', '90,190,255', '130,226,110', '240,240,255', '214,156,92', '255,204,84'];
const tease: Painter = {
  back(s) {
    const { ctx, cam, time: t, elapsed, spec } = s;
    PLACES_ARC2.architect_under_roots.back({ ...s, spec: { ...spec, throne: true, orbs: false } });
    const k = spec.orbAt === undefined ? 0 : spec.orbAt < 0 ? 1 : ramp(elapsed, spec.orbAt, 700, 'out');
    withDepth(ctx, cam, 0.72, () => HEARTS.forEach((rgb, i) => {
      const a = Math.PI * (1.08 + (i / 5) * 0.84); const x = 800 + Math.cos(a) * 640; const y = 560 + Math.sin(a) * 430 + Math.sin(t * 0.0011 + i) * 9;
      const on = i < 5 ? 0.8 : k; const flash = i === 5 && spec.orbAt !== undefined && spec.orbAt >= 0 ? Math.exp(-Math.max(0, elapsed - spec.orbAt) / 500) * (elapsed > spec.orbAt ? 1 : 0) : 0;
      stroke(ctx, x, y + 40, x + (800 - x) * 0.08, 1000, 13, '#241a24', i);
      disc(ctx, x, y, 50, INK); disc(ctx, x, y, 44, on ? `rgba(${rgb},.55)` : '#15101a'); ctx.strokeStyle = '#8d6424'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, 48, 0, TAU); ctx.stroke();
      lit(ctx, () => { glow(ctx, x, y, 170 * on + 900 * flash, rgb, 0.8 * on + flash); glow(ctx, x, y, 44 * on + 160 * flash, '255,255,255', on); });
      if (i === 5 && !on) { ctx.strokeStyle = 'rgba(120,96,120,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x - 6, y - 6, 28, 3.4, 4.8); ctx.stroke(); }
    }));
  },
};

export const DAWN_PLACES: Record<Extract<BackdropId, 'collapsing_shrine_inferno' | 'underground_river_waterfall' | 'bantay_bato_ridge_cairn' | 'coral_bridge_and_pasig_ulap' | 'alapaap_golden_clouds' | 'architect_under_roots_tease'>, Painter> = {
  collapsing_shrine_inferno: inferno, underground_river_waterfall: waterfall, bantay_bato_ridge_cairn: ridgeCairn,
  coral_bridge_and_pasig_ulap: coral, alapaap_golden_clouds: goldenClouds, architect_under_roots_tease: tease,
};
