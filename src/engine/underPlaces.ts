import type { BackdropId } from '../types/episode';
import { onStage, type Space } from './CameraStage';
import { TAU, clamp, lerp, ramp, rng } from './math';
import { brush, disc, glow, okir, poly, stroke, vgrad, type Ctx } from './paint';
import { PLACES } from './places';
import type { Painter, Shot } from './scenery';
import { bitmap, box, css, lensOf, lit, mix, slabs } from './stagePlaces';

/**
 * THE WORLD UNDER THE MOUNTAIN
 * Four solid sets, built like those in stagePlaces.ts: every lens and every
 * `view` looks at the same stone. Far things are drawn before near ones, and
 * whatever stands between the lens and the actors is left out.
 */
const INK = '#070406';
/** Upright round things look the same from every side, so they turn with the lens. */
export interface Thing { x: number; z: number; draw: () => void; /** How far in front of the actors it may still be drawn. */ near?: number }
export function inOrder(sp: Space, things: Thing[]) {
  const { ctx } = sp;
  things.map((t) => ({ t, d: sp.v(t.x, t.z)[1] })).filter(({ t, d }) => d > (t.near ?? 60)).sort((a, b) => b.d - a.d).forEach(({ t, d }) => {
    ctx.globalAlpha = clamp((d - (t.near ?? 60)) / 140);
    t.draw();
    ctx.globalAlpha = 1;
  });
}
export const spot = (sp: Space, X: number, h: number, z: number, r: number, rgb: string, a: number, squash = 1) => {
  if (!sp.beyond(X, z, -sp.lens.D * 0.3)) return;
  const [x, y] = sp.p(X, h, z);
  glow(sp.ctx, x, y, r * Math.min(1.4, Math.max(0.25, sp.s(z, X))), rgb, a, squash);
};
export const wipe = (ctx: Ctx, fill: string | CanvasGradient) => { ctx.fillStyle = fill; ctx.fillRect(-1400, -1400, 4400, 3700); };
/** Pieces of broken rock, cut once and stamped. */
export const rock = (i: number, tone: [string, string, string], key: string) => bitmap(`rock-${key}${i % 5}`, 220, 220, (c) => {
  const r = rng(300 + (i % 5) * 17);
  c.translate(110, 110);
  const pts = Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * TAU - 2.7; const d = 70 + r() * 32; return [Math.cos(a) * d, Math.sin(a) * d]; });
  poly(c, pts, tone[0]);
  poly(c, [pts[0], pts[1], pts[2], pts[3], [22, -18], [-34, 12]], tone[1]);
  poly(c, [pts[1], pts[2], [22, -18]], tone[2]);
  c.strokeStyle = INK; c.lineWidth = 9; c.lineJoin = 'round'; poly(c, pts); c.stroke();
  stroke(c, -34, 12, 22, -18, 6); stroke(c, 22, -18, pts[5][0], pts[5][1], 6); stroke(c, -34, 12, pts[6][0], pts[6][1], 5);
});
/** One heavy iron or stone link, seen flat or edge-on. */
const linkArt = (edge: boolean, tone: [string, string, string], key: string) => bitmap(`link-${key}${edge}`, 260, 170, (c) => {
  c.translate(130, 85);
  const ry = edge ? 15 : 56;
  c.lineWidth = 46; c.strokeStyle = INK; c.beginPath(); c.ellipse(0, 0, 96, ry, 0, 0, TAU); c.stroke();
  c.lineWidth = 31; c.strokeStyle = tone[0]; c.stroke();
  c.lineWidth = 10; c.strokeStyle = tone[1]; c.beginPath(); c.ellipse(0, -7, 98, ry, 0, Math.PI * 1.05, Math.PI * 1.9); c.stroke();
  c.lineWidth = 6; c.strokeStyle = tone[2]; c.beginPath(); c.ellipse(0, 9, 96, ry, 0, 0.2, 2.2); c.stroke();
});
function hungLink(sp: Space, a: [number, number, number], b: [number, number, number], i: number, size: number, tone: [string, string, string], key: string) {
  if (!sp.beyond((a[0] + b[0]) / 2, (a[2] + b[2]) / 2, -200)) return;
  const [x0, y0] = sp.p(...a);
  const [x1, y1] = sp.p(...b);
  const k = (sp.s((a[2] + b[2]) / 2, (a[0] + b[0]) / 2) * size) / 220;
  const { ctx } = sp;
  ctx.save();
  ctx.translate((x0 + x1) / 2, (y0 + y1) / 2);
  ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
  ctx.scale(k, k);
  ctx.drawImage(linkArt(i % 2 === 1, tone, key), -130, -85);
  ctx.restore();
}

/* --------------------------------------------- 1. the quartz mines of basalt --- */
const PALE: [string, string, string] = ['#1b2233', '#38465f', '#6d86a8'];
/** A colossal column of fused basalt, split by a vein of living quartz. */
const pierArt = (i: number, glowing: boolean) => bitmap(`pier${i % 3}${glowing}`, 420, 1500, (c) => {
  const r = rng(71 + (i % 3) * 9);
  if (!glowing) {
    let x = 40;
    for (let k = 0; k < 6; k++) {
      const w = 48 + r() * 22;
      const v = 1 - Math.abs(x + w / 2 - 170) / 300;
      c.fillStyle = css([24 * v + 6, 29 * v + 7, 42 * v + 9]); c.fillRect(x, 0, w + 1, 1500);
      c.fillStyle = css([50 * v + 8, 62 * v + 10, 86 * v + 12]); c.fillRect(x, 0, w * 0.26, 1500);
      for (let y = r() * 120; y < 1500; y += 90 + r() * 170) { stroke(c, x, y, x + w, y + 8, 7, INK, y); c.fillStyle = 'rgba(140,170,210,.12)'; c.fillRect(x + 4, y + 7, w - 8, 5); }
      stroke(c, x, 0, x, 1500, 9, INK, k);
      x += w;
    }
    stroke(c, x, 0, x, 1500, 11, INK, 9);
  }
  // Quartz: a crooked seam, and crystals pushing out of it.
  const pts: number[][] = [];
  let x = 130 + r() * 120;
  for (let y = -20; y < 1540; y += 70) { pts.push([x, y]); x = clamp(x + (r() - 0.5) * 90, 80, 330); }
  if (glowing) { c.filter = 'blur(16px)'; c.strokeStyle = 'rgba(120,200,255,.95)'; c.lineWidth = 46; c.beginPath(); pts.forEach(([a, b], k) => (k ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke(); c.filter = 'none'; }
  brush(c, pts, glowing ? 15 : 34, glowing ? '#e8f8ff' : '#0a1020', i);
  if (!glowing) brush(c, pts, 20, '#5fa6d8', i + 1);
  pts.forEach(([a, b], k) => { if (k % 3 !== 1) return; for (let q = 0; q < 3; q++) { const s = 24 + r() * 40; const an = (r() - 0.5) * 2.4 + (q % 2 ? 0 : Math.PI); const ex = a + Math.cos(an) * s; const ey = b + Math.sin(an) * s * 0.8 - 16; poly(c, [[a - 9, b], [ex, ey], [a + 9, b + 11]], glowing ? 'rgba(210,240,255,.8)' : q % 2 ? '#8fcbf0' : '#4b86b8'); if (!glowing) stroke(c, a + 9, b + 11, ex, ey, 4, INK, q); } });
});
const NAVE = { x0: -330, x1: 1930, zs: [-1500, -760, 860, 1700, 2620, 3620, 4700], top: 1500 };
const RAIL = 1230;
/** Rough wall of the gallery: columns, seams, old props and lamps. */
const mineWall = (n: number) => bitmap(`mine-wall${n}`, 1700, 900, (c) => {
  const r = rng(500 + n);
  c.fillStyle = '#090b12'; c.fillRect(0, 0, 1700, 900);
  for (let x = 0; x < 1700;) {
    const w = 44 + r() * 46; const top = 60 + r() * 120; const v = 0.6 + r() * 0.6;
    c.fillStyle = css([17 * v, 21 * v, 31 * v]); c.fillRect(x, top, w, 900);
    c.fillStyle = css([34 * v, 43 * v, 62 * v]); c.fillRect(x, top, w * 0.3, 900);
    poly(c, [[x, top], [x + w * 0.3, top - 16], [x + w, top - 6], [x + w * 0.7, top + 12]], css([58 * v, 72 * v, 98 * v]));
    for (let y = top + r() * 80; y < 900; y += 70 + r() * 120) stroke(c, x, y, x + w, y + 5, 5, INK, y);
    stroke(c, x, top, x, 900, 6, INK, x);
    x += w;
  }
  for (let k = 0; k < 4; k++) {
    const pts: number[][] = []; let x = 160 + k * 420 + r() * 120; let y = 120 + r() * 100;
    for (let q = 0; q < 9; q++) { pts.push([x, y]); x += (r() - 0.4) * 130; y += 50 + r() * 50; }
    c.shadowColor = '#7cc8ff'; c.shadowBlur = 40; brush(c, pts, 24, '#5aa7dc', k); c.shadowBlur = 12; brush(c, pts, 9, '#eefaff', k + 3); c.shadowBlur = 0;
    for (const [a, b] of pts) if (r() > 0.4) { const s = 24 + r() * 44; const an = r() * TAU; poly(c, [[a - 8, b], [a + Math.cos(an) * s, b + Math.sin(an) * s], [a + 8, b + 9]], r() > 0.5 ? '#a9dcf8' : '#4f8dbe'); }
  }
  for (const x of [90, 820, 1560]) { c.fillStyle = '#20140f'; c.fillRect(x, 330, 36, 570); c.fillStyle = '#4a3022'; c.fillRect(x, 330, 9, 570); stroke(c, x, 330, x, 900, 8); stroke(c, x + 36, 330, x + 36, 900, 9); }
  c.fillStyle = '#20140f'; c.fillRect(70, 306, 1530, 34); stroke(c, 60, 340, 1610, 340, 9);
});
function crateBlock(sp: Space, x: number, z: number, s: number, marked: boolean) {
  box(sp, x - 110 * s, x + 110 * s, 0, 160 * s, z - 80 * s, z + 80 * s, '#3a2a21', '#241813', '#5a4334', 6);
  if (!marked) return;
  sp.panel(x, z - 80 * s, (c) => {
    c.scale(s, s);
    c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(-98, -148, 196, 136); c.fillStyle = '#5c6373';
    for (const [a, b] of [[-110, -160], [86, -160], [-110, -24], [86, -24]]) c.fillRect(a, b, 24, 24);
    // The Empire's sun, and the Order's scales stamped over it.
    c.strokeStyle = '#d98432'; c.lineWidth = 6; c.beginPath(); c.arc(-34, -80, 20, 0, TAU); c.stroke();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; poly(c, [[-34 + Math.cos(a - 0.2) * 26, -80 + Math.sin(a - 0.2) * 26], [-34 + Math.cos(a) * 40, -80 + Math.sin(a) * 40], [-34 + Math.cos(a + 0.2) * 26, -80 + Math.sin(a + 0.2) * 26]], '#d98432'); }
    c.strokeStyle = '#c3cee2'; c.lineWidth = 6; for (let a = 0; a < 3; a++) for (let b = 0; b < 3 - (a % 2); b++) { c.beginPath(); c.arc(14 + b * 24 + (a % 2) * 12, -104 + a * 20, 13, 0, Math.PI); c.stroke(); }
  });
}
/** An ore cart on its side. Something has bitten the axle through. */
function cart(sp: Space, x0 = 520, z = 230, k = 1) {
  sp.plane(z, (c) => {
    c.translate(x0, 0); c.scale(k, k); c.rotate(-0.24 / k);
    poly(c, [[-170, -60], [-150, -210], [150, -210], [176, -60]], '#39313a'); poly(c, [[-170, -60], [-150, -210], [-120, -210], [-134, -60]], '#6d616b');
    brush(c, [[-170, -60], [-150, -210], [0, -214], [150, -210], [176, -60], [0, -56], [-170, -60]], 11);
    for (const x of [-90, 0, 90]) stroke(c, x, -206, x * 1.08, -62, 7);
    // Three furrows, a hand's breadth apart.
    for (const q of [0, 44, 88]) { brush(c, [[-60 + q, -200], [-34 + q, -150], [-30 + q, -84]], 17, '#0a0608', q); brush(c, [[-54 + q, -198], [-28 + q, -150], [-24 + q, -86]], 5, '#c9d4e4', q); }
    for (const x of [-104, 96]) { disc(c, x, -40, 50, INK); disc(c, x, -40, 41, '#4a4450'); disc(c, x, -40, 13, INK); for (let i = 0; i < 5; i++) stroke(c, x, -40, x + Math.cos(i * 1.26) * 38, -40 + Math.sin(i * 1.26) * 38, 6, '#1c181f'); }
    c.fillStyle = '#7a7480'; c.fillRect(-90, -46, 78, 13); poly(c, [[-12, -48], [4, -40], [-4, -32], [-14, -33]], '#cfd4de'); c.fillStyle = '#7a7480'; c.fillRect(34, -40, 66, 13); poly(c, [[34, -42], [16, -30], [28, -26]], '#cfd4de');
  }, x0);
}
/** Tala's perch: pit-props and planks on the actors' own line, right of the light. */
const scaffoldArt = () => bitmap('scaffold', 620, 760, (c) => {
  const beam = (x0: number, y0: number, x1: number, y1: number, w: number) => { stroke(c, x0, y0, x1, y1, w * 1.7 + 8, INK, x0); stroke(c, x0, y0, x1, y1, w * 1.7, '#3b261b', x0); stroke(c, x0 - w * 0.2, y0, x1 - w * 0.2, y1, w * 0.4, '#7a5136', y0); };
  for (const x of [70, 310, 550]) beam(x, 40, x, 760, 30);
  beam(70, 740, 310, 250, 16); beam(310, 740, 550, 250, 16); beam(70, 480, 550, 480, 18);
  c.fillStyle = INK; c.fillRect(8, 216, 604, 40); for (let x = 12; x < 600; x += 84) { c.fillStyle = (x / 84) % 2 > 1 ? '#5a3c29' : '#6b4932'; c.fillRect(x, 220, 80, 28); }
  for (const x of [70, 310, 550]) { stroke(c, x - 24, 270, x + 26, 258, 11, '#8a7a5a', x); stroke(c, x - 24, 258, x + 26, 272, 11, '#6a5a3e', x); }
});

function mines(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s;
  const l = lensOf(s);
  const pulse = 0.72 + 0.28 * Math.sin(t * 0.0013);
  const gone = spec.collapseAt === undefined ? 0 : spec.collapseAt < 0 ? 1 : ramp(elapsed, spec.collapseAt, 1500, 'inOut');
  onStage(ctx, cam, l, (sp) => {
    wipe(ctx, vgrad(ctx, -200, 1000, [[0, '#05060b'], [0.45, '#0b1322'], [0.7, '#142840'], [1, '#070b14']]));
    // The abyss breathes light: mist far below, and the dust of a million spores.
    lit(ctx, () => { spot(sp, 800, 300, 4600, 2900, '60,130,190', 0.85); spot(sp, 1500, -300, 2600, 2000, '70,160,210', 0.6, 0.5); spot(sp, 200, -300, 1900, 1900, '60,120,200', 0.55, 0.5); });
    const walls: [number, number, number, number, number][] = [[-1500, 1300, -330 - 1100, 5200, 1], [NAVE.x1 + 640, 5200, NAVE.x1 + 640, 900, 2], [NAVE.x1 + 640, 900, NAVE.x1 + 640, -2000, 3], [NAVE.x1 + 640, -2000, -960, -2000, 4], [-960, -2000, -960, 1300, 5]];
    for (const [x0, z0, x1, z1, n] of walls) { const [ex, ez] = sp.eye; if ((x1 - x0) * (ez - z0) - (z1 - z0) * (ex - x0) < 0) sp.wall(mineWall(n), x0, z0, x1, z1, 1650, 40); }
    // Mine floor, up to the lip.
    const lip = 1180;
    slabs(sp, { x0: -960, x1: NAVE.x1 + 640, z0: -2000, z1: lip, w: 220, d: 168, near: [35, 40, 54], far: [27, 34, 50], seed: 19, joint: '#06070b', sheen: [92, 150, 196], lightX: 1000 });
    if (!sp.edgeOn && sp.beyond(800, lip, 60)) for (let i = 0; i < 12; i++) { const x = -960 + i * 300; sp.face([[x, 0, lip], [x + 300, 0, lip], [x + 260, -420, lip + 40], [x + 60, -520, lip + 40]], i % 2 ? '#0d111b' : '#131a28', 5); }
    // Rails run straight on over the edge, on what is left of a trestle.
    for (let i = 0; i < 26; i++) { const z = -1900 + i * 150; if (z > lip + 640 && i % 3 === 0) continue; if (sp.inFrame(RAIL, z, 240)) sp.face([[RAIL - 170, 3, z], [RAIL + 170, 3, z], [RAIL + 170, 3, z + 46], [RAIL - 170, 3, z + 46]], z > lip ? '#2a1b14' : '#241812', 3); }
    for (const x of [RAIL - 100, RAIL + 100]) { sp.face([[x - 9, 16, -1900], [x + 9, 16, -1900], [x + 9, 16, lip + 980], [x - 9, 16, lip + 980]], '#6f7d94'); sp.face([[x + 4, 18, -1900], [x + 9, 18, -1900], [x + 9, 18, lip + 980], [x + 4, 18, lip + 980]], '#c3d8ea'); }
    const things: Thing[] = [];
    for (let i = 0; i < 4; i++) things.push({ x: RAIL, z: lip + 170 + i * 260, draw: () => { const z = lip + 170 + i * 260; for (const q of [-150, 150]) sp.face([[RAIL + q - 14, 0, z], [RAIL + q + 14, 0, z], [RAIL + q * 1.5 + 14, -900, z], [RAIL + q * 1.5 - 14, -900, z]], '#23160f', 4); sp.face([[RAIL - 160, -60, z], [RAIL - 150, -96, z], [RAIL + 216, -440, z], [RAIL + 206, -400, z]], '#2c1c14', 3); } });
    // Piers, and the ribs that spring from them.
    const rib = (x0: number, z0: number, x1: number, z1: number, tone: string) => {
      const out: [number, number, number][] = []; const inn: [number, number, number][] = [];
      for (let i = 0; i <= 14; i++) { const u = i / 14; const a = Math.PI * u; const h = 760 + Math.sin(a) * 640; out.push([lerp(x0, x1, u), h + 170, lerp(z0, z1, u)]); inn.unshift([lerp(x0, x1, u), h, lerp(z0, z1, u)]); }
      sp.face([...out, ...inn], tone, 6);
      const seam = inn.map(([a, b, c]) => sp.p(a, b + 70, c));
      if (sp.beyond((x0 + x1) / 2, (z0 + z1) / 2, 100)) lit(ctx, () => { ctx.globalAlpha = 0.55 * pulse; brush(ctx, seam, 26 * sp.s((z0 + z1) / 2, (x0 + x1) / 2), '#5fb4ea', x0); ctx.globalAlpha = 1; });
    };
    NAVE.zs.forEach((z, i) => {
      const far = clamp(z / 4700);
      const tone = css(mix([20, 26, 40], [44, 74, 104], far));
      things.push({ x: 800, z: z + 4, near: 300, draw: () => rib(NAVE.x0, z, NAVE.x1, z, tone) });
      for (const x of [NAVE.x0, NAVE.x1]) {
        if (NAVE.zs[i + 1]) things.push({ x, z: (z + NAVE.zs[i + 1]) / 2, near: 160, draw: () => rib(x, z, x, NAVE.zs[i + 1], tone) });
        things.push({ x, z, near: 160, draw: () => sp.plane(z, (c) => {
          const base = z > lip ? 1100 : 0;
          c.drawImage(pierArt(i + (x > 0 ? 1 : 0), false), x - 210, -1560, 420, 1560 + base);
          c.globalCompositeOperation = 'lighter'; c.globalAlpha *= pulse; c.drawImage(pierArt(i + (x > 0 ? 1 : 0), true), x - 210, -1560, 420, 1560 + base);
          c.globalCompositeOperation = 'source-over';
          if (far > 0.1) { c.globalAlpha = far * 0.62; c.fillStyle = '#16304c'; c.fillRect(x - 170, -1560, 330, 1560 + base); }
          c.globalAlpha = 1;
        }, x) });
      }
    });
    // Crystal beds along the walls.
    for (const [x, z, k] of [[-120, 620, 1.3], [180, 980, 0.9], [1720, 560, 1.5], [1560, 1020, 1], [-640, 200, 1.6], [2240, -120, 1.8], [-700, -900, 1.4], [2160, -1100, 1.5], [420, -1500, 1.6], [1700, -1640, 1.8]]) things.push({ x, z, draw: () => sp.plane(z, (c) => {
      const r = rng(Math.round(x + z));
      for (let i = 0; i < 9; i++) { const q = (i - 4) * 26 * k; const h = (60 + r() * 150) * k * (1 - Math.abs(i - 4) * 0.13); const a = (i - 4) * 8 * k; const w = (12 + r() * 13) * k; poly(c, [[x + q - w, 0], [x + q + a - w * 0.7, -h * 0.8], [x + q + a, -h], [x + q + a + w * 0.8, -h * 0.76], [x + q + w, 0]], '#3f78ac'); poly(c, [[x + q - w, 0], [x + q + a - w * 0.7, -h * 0.8], [x + q + a, -h], [x + q, 0]], '#a7dbf6'); brush(c, [[x + q - w, 0], [x + q + a - w * 0.7, -h * 0.8], [x + q + a, -h], [x + q + a + w * 0.8, -h * 0.76], [x + q + w, 0]], 5, INK, i); }
      lit(c, () => glow(c, x, -70 * k, 260 * k, '110,200,255', 0.55 * pulse));
    }, x) });
    if (spec.crates) for (const [x, z, k, m] of [[180, 330, 1.25, 1], [470, 420, 1, 1], [250, 380, 0, 0], [1480, 360, 1.2, 1], [-260, 120, 1.3, 1], [-420, -300, 1.2, 1], [2050, 260, 1.3, 1], [1080, -900, 1.2, 0], [700, -980, 1.3, 1]]) if (k) things.push({ x, z, draw: () => crateBlock(sp, x, z, k, !!m) });
    things.push({ x: 520, z: 230, near: 90, draw: () => { if (!spec.crates && !spec.cover) cart(sp); } });
    inOrder(sp, things);
    if (spec.scaffold) sp.plane(0, (c) => c.drawImage(scaffoldArt(), 1010, -740), 1320);
    lit(ctx, () => {
      for (const [x, h, z] of [[NAVE.x0, 520, 860], [NAVE.x1, 640, 860], [NAVE.x0, 700, 1700], [NAVE.x1, 420, 2620], [NAVE.x1, 520, -760], [NAVE.x0, 520, -760]]) spot(sp, x, h, z, 620, '90,180,255', 0.36 * pulse);
      // Spore-dust: slow, close and far.
      for (let i = 0; i < 46; i++) { const x = -500 + ((i * 397 + t * 0.012 * (1 + (i % 3))) % 2700); const z = 40 + ((i * 211) % 1500); const h = 60 + ((i * 173 + t * 0.016) % 900); if (!sp.beyond(x, z, 0)) continue; const [px, py] = sp.p(x, h + Math.sin(t * 0.0008 + i) * 24, z); glow(ctx, px, py, (i % 7 ? 9 : 20) * sp.s(z, x) + 3, i % 4 ? '150,226,255' : '214,255,240', 0.35 + 0.4 * Math.abs(Math.sin(t * 0.0011 + i * 1.7))); }
      if (!sp.edgeOn) sp.ground(900, 420, (c) => glow(c, 0, 0, 1000, '70,150,210', 0.3 * pulse));
    });
    if (gone > 0) {
      // The floor of the gallery lets go, slab by slab, from the middle outward.
      const r = rng(12);
      const n = 26;
      const edge = Array.from({ length: n }, (_, i): [number, number, number] => { const a = (i / n) * TAU; const d = (0.78 + r() * 0.4) * gone; return [820 + Math.cos(a) * 980 * d, 0, 120 + Math.sin(a) * 640 * d]; });
      if (!sp.edgeOn) {
        sp.face(edge, '#020308', 12);
        lit(ctx, () => sp.ground(820, 200, (c) => glow(c, 0, 0, 700 * gone, '60,130,190', 0.5)));
        for (let i = 0; i < 24; i++) { const a = r() * TAU; const d = r(); const u = clamp((elapsed - (spec.collapseAt! < 0 ? -4000 : spec.collapseAt!) - (1 - d) * 200 - r() * 500) / 900); if (u <= 0 || u >= 1) continue; const [x, y] = sp.p(820 + Math.cos(a) * 840 * d, -900 * u * u, 120 + Math.sin(a) * 520 * d); const q = (90 + r() * 120) * (1 - u * 0.5); ctx.save(); ctx.translate(x, y); ctx.rotate(u * (r() - 0.5) * 5); ctx.drawImage(rock(i, PALE, 'mine'), -q / 2, -q / 2, q, q); ctx.restore(); }
      }
    }
  }, s.view);
}

/* The smugglers' mouth: a crawl of a tunnel behind Daki's water trough. */
const MOUTH = { x0: 560, x1: 1040, h: 845, z: 420 };
const mouthRock = () => bitmap('mouth-rock', 2000, 900, (c) => {
  const r = rng(88);
  c.fillStyle = '#0c0a0d'; c.fillRect(0, 0, 2000, 900);
  for (let i = 0; i < 150; i++) {
    const x = r() * 2000; const y = r() * 900; const q = 50 + r() * 110; const v = 0.5 + r() * 0.8;
    const pts = Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * TAU + r() * 0.4; return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.7]; });
    poly(c, pts, css([26 * v, 23 * v, 28 * v])); poly(c, [pts[3], pts[4], pts[5], [x, y]], css([58 * v, 46 * v, 46 * v])); brush(c, [...pts, pts[0]], 7, INK, i);
  }
});
const slabArt = () => bitmap('mouth-slab', 560, 600, (c) => {
  c.fillStyle = '#2b2a33'; c.fillRect(0, 0, 560, 600); c.fillStyle = '#4b4a57'; c.fillRect(0, 0, 60, 600); c.fillStyle = '#17161c'; c.fillRect(470, 0, 90, 600);
  for (let i = 0; i < 6; i++) { stroke(c, 0, 70 + i * 96, 560, 84 + i * 96, 9, INK, i); stroke(c, 80 + i * 90, 0, 84 + i * 88, 600, 7, INK, i + 7); }
  okir(c, 130, 420, -0.6, 250, 1, ['#5a5866', '#33313c'], 5, 0); okir(c, 430, 420, Math.PI + 0.6, 250, -1, ['#5a5866', '#33313c'], 5, 0);
  c.strokeStyle = INK; c.lineWidth = 16; c.strokeRect(6, 6, 548, 588);
});
const shutOf = (s: Shot) => (s.spec.slabAt === undefined ? 0 : s.spec.slabAt < 0 ? 1 : ramp(s.elapsed, s.spec.slabAt, 2100, 'inOut'));
function mouth(s: Shot) {
  const { ctx, cam, time: t } = s;
  const shut = shutOf(s);
  const f = 0.86 + 0.14 * Math.sin(t * 0.011) * Math.sin(t * 0.0047);
  onStage(ctx, cam, lensOf(s), (sp) => {
    wipe(ctx, '#050407');
    const x0 = -260; const x1 = 1860; const back = MOUTH.z; const front = -1700; const top = 960;
    slabs(sp, { x0, x1, z0: front, z1: back + 500, w: 190, d: 140, near: [92, 74, 70], far: [54, 45, 52], seed: 41, joint: '#120c10', sheen: shut < 1 ? [220, 122, 60] : [96, 132, 168], lightX: 800 });
    sp.face([[x0, top, back], [x1, top, back], [x1, top, front], [x0, top, front]], '#0a080b');
    const [ex, ez] = sp.eye;
    if (ez < back) {
      // Through the hole: the forge, still warm.
      if (shut < 1) sp.plane(back + 340, (c) => { c.fillStyle = vgrad(c, -620, 0, [[0, '#3a1710'], [0.5, '#a8481c'], [1, '#ffb45a']]); c.fillRect(380, -700, 860, 700); c.fillStyle = 'rgba(30,12,10,.75)'; c.fillRect(470, -430, 60, 430); c.fillRect(1010, -520, 90, 520); lit(c, () => glow(c, 860, -210, 480 * f, '255,150,60', 0.9)); });
      const art = mouthRock();
      sp.wall(art, x0, back, MOUTH.x0, back, top, 1); sp.wall(art, MOUTH.x1, back, x1, back, top, 1);
      sp.face([[MOUTH.x0 - 6, MOUTH.h, back], [MOUTH.x1 + 6, MOUTH.h, back], [MOUTH.x1 + 6, top, back], [MOUTH.x0 - 6, top, back]], '#1d1920', 8);
      for (const [a, b] of [[MOUTH.x0, -1], [MOUTH.x1, 1]]) sp.face([[a, 0, back], [a, MOUTH.h, back], [a, MOUTH.h, back + 150], [a, 0, back + 150]], b < 0 ? '#5a3020' : '#3a2018', 7);
    }
    if (ex > x0) sp.wall(mouthRock(), x0, front, x0, back, top, 30);
    if (ex < x1) sp.wall(mouthRock(), x1, back, x1, front, top, 30);
    // The other way: down, and a breath of blue.
    if (ez > front) lit(ctx, () => { spot(sp, 800, 240, front, 900, '70,150,200', 0.8); spot(sp, 800, 200, front, 300, '180,236,255', 0.7); });
    lit(ctx, () => { if (shut < 1) { spot(sp, 800, 220, back, 900, '255,140,60', 0.5 * f * (1 - shut)); if (!sp.edgeOn) sp.ground(800, 120, (c) => glow(c, 0, 0, 620, '255,130,50', 0.5 * f * (1 - shut))); } });
  }, s.view);
  if (s.spec.slabAt !== undefined && s.spec.slabAt < 0) slab(s);
}
const mineFront = (s: Shot) => {
  // Once shut it is simply part of the wall behind them.
  if (s.spec.mouth && s.spec.slabAt !== undefined && s.spec.slabAt >= 0) slab(s);
  if (s.spec.cover) onStage(s.ctx, s.cam, lensOf(s), (sp) => { sp.ctx.save(); sp.ctx.filter = 'brightness(.42)'; cart(sp, 470, -70, 1.55); sp.ctx.restore(); }, s.view);
};
const slab = (s: Shot) => {
  // The slab closes over whoever is standing on the far side of it.
  const shut = shutOf(s);
  onStage(s.ctx, s.cam, lensOf(s), (sp) => {
    if (sp.eye[1] > MOUTH.z) return;
    const w = MOUTH.x1 - MOUTH.x0 + 60;
    const x = MOUTH.x1 + 40 - w * shut;
    // The stone over the opening is nearer to us than anybody in it.
    if (shut < 1) sp.face([[MOUTH.x0 - 6, MOUTH.h, MOUTH.z], [MOUTH.x1 + 6, MOUTH.h, MOUTH.z], [MOUTH.x1 + 6, 960, MOUTH.z], [MOUTH.x0 - 6, 960, MOUTH.z]], '#1d1920', 8);
    if (shut > 0) {
      sp.ctx.save();
      const [ax, ay] = sp.p(MOUTH.x0, MOUTH.h, MOUTH.z); const [bx, by] = sp.p(MOUTH.x1, 0, MOUTH.z);
      if (Math.abs(sp.yaw % 360) < 25) { sp.ctx.beginPath(); sp.ctx.rect(ax - 4, ay - 4, bx - ax + 8, by - ay + 10); sp.ctx.clip(); }
      sp.wall(slabArt(), x, MOUTH.z, x + w, MOUTH.z, MOUTH.h + 6, 1);
      sp.ctx.restore();
      if (shut < 1) lit(s.ctx, () => { const [lx, ly] = sp.p(x, 260, MOUTH.z); glow(s.ctx, lx - 20, ly, 210, '255,170,80', 0.5, 1.7); });
    }
  }, s.view);
};

/* --------------------------------------------------- 2. the Seal of Hours --- */
const cliffArt = (i: number) => bitmap(`abyss-col${i % 4}`, 330, 1500, (c) => {
  const r = rng(140 + (i % 4) * 7);
  for (let k = 0, x = 6; k < 5; k++) {
    const w = 46 + r() * 28; const top = r() * 170; const v = 0.7 + r() * 0.5;
    c.fillStyle = css([24 * v, 22 * v, 40 * v]); c.fillRect(x, top, w, 1500 - top * 2); c.fillStyle = css([58 * v, 54 * v, 86 * v]); c.fillRect(x, top, w * 0.28, 1500 - top * 2);
    poly(c, [[x, top], [x + w * 0.3, top - 18], [x + w, top - 4], [x + w * 0.7, top + 14]], css([108 * v, 96 * v, 124 * v]));
    for (let y = top + 60; y < 1400; y += 80 + r() * 130) stroke(c, x, y, x + w, y + 7, 6, INK, y);
    stroke(c, x, top, x, 1500 - top, 8, INK, k); x += w;
  }
});
/** The Inverted Shrine from outside: a stepped mountain of obsidian, built downward out of the roof. */
const shrineArt = () => bitmap('shrine-far', 1500, 1300, (c) => {
  const tier = (x: number, y: number, w0: number, n: number, h: number, body: string, edge: string) => {
    let w = w0; let yy = y;
    for (let i = 0; i < n; i++) {
      poly(c, [[x - w / 2, yy], [x + w / 2, yy], [x + w / 2 - 14, yy + h], [x - w / 2 + 14, yy + h]], body);
      poly(c, [[x - w / 2, yy], [x - w * 0.16, yy], [x - w * 0.18, yy + h], [x - w / 2 + 14, yy + h]], '#2c2440');
      c.fillStyle = edge; c.fillRect(x - w / 2, yy, w, 6);
      for (let k = x - w / 2 + 26; k < x + w / 2 - 20; k += 46) { c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(k, yy + 20, 18, h - 26); if ((k * 7 + i) % 5 < 2) { c.fillStyle = '#ffcf6a'; c.fillRect(k + 5, yy + 30, 7, h - 50); } }
      brush(c, [[x - w / 2, yy], [x - w / 2 + 14, yy + h], [x + w / 2 - 14, yy + h], [x + w / 2, yy]], 9);
      yy += h; w *= 0.76;
    }
    poly(c, [[x - 20, yy], [x + 20, yy], [x, yy + 150]], body); c.fillStyle = edge; c.fillRect(x - 4, yy, 7, 110);
  };
  c.fillStyle = '#120e1c'; c.fillRect(60, 0, 1380, 90); c.fillStyle = '#b8883a'; c.fillRect(60, 84, 1380, 7);
  for (const s of [-1, 1]) { tier(750 + s * 560, 90, 250, 4, 54, '#17122a', '#8a6830'); tier(750 + s * 340, 90, 320, 5, 62, '#191430', '#a87c36'); }
  tier(750, 90, 660, 9, 92, '#1b1530', '#e8b04a');
  for (let i = 0; i < 6; i++) okir(c, 480 + i * 108, 62, -0.2, 90, i % 2 ? 1 : -1, ['#c08a38'], 0, 0);
  disc(c, 750, 420, 66, '#e8b04a'); disc(c, 750, 420, 56, '#050307');
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; poly(c, [[750 + Math.cos(a - 0.08) * 72, 420 + Math.sin(a - 0.08) * 72], [750 + Math.cos(a) * 108, 420 + Math.sin(a) * 108], [750 + Math.cos(a + 0.08) * 72, 420 + Math.sin(a + 0.08) * 72]], '#e8b04a'); }
});
function abyss(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s;
  const l = lensOf(s);
  const [from, to] = spec.approach ?? [0.2, 0.2];
  const near = lerp(from, to, ramp(elapsed, 0, 7600, 'inOut'));
  const still = !!spec.frozen;
  const fall = still ? 0 : t * 1.7;
  onStage(ctx, cam, l, (sp) => {
    wipe(ctx, vgrad(ctx, -300, 1200, [[0, '#0a0a1c'], [0.45, '#191636'], [0.75, '#33244c'], [1, '#6a4038']]));
    lit(ctx, () => { spot(sp, 800, 0, 3400, 2600, '255,176,80', still ? 0.65 : 0.4); spot(sp, 800, 1500, 3000, 2200, '80,120,230', 0.6); });
    // Far off and hanging: the thing at the mountain's heart.
    const zs = lerp(5200, 2200, near);
    if (sp.beyond(800, zs, 100)) {
      lit(ctx, () => spot(sp, 800, 520, zs, 1500 + near * 900, '255,190,90', 0.45 + near * 0.35));
      sp.plane(zs, (c) => c.drawImage(shrineArt(), 800 - 1125, -2150, 2250, 1950));
      lit(ctx, () => { spot(sp, 800, 1520, zs, 420, '255,200,96', 0.6 + 0.2 * Math.sin(t * 0.002)); spot(sp, 800, 380, zs, 300, '170,110,255', 0.6); });
    }
    const things: Thing[] = [];
    // The throat of the chasm, lined with columns.
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * TAU + 0.12; const d = 1750 + ((i * 137) % 500);
      if (Math.abs(((a - Math.PI / 2 + Math.PI * 3) % TAU) - Math.PI) < 0.36) continue;
      const x = 800 + Math.cos(a) * d * 1.05; const z = Math.sin(a) * d * 1.2;
      const drop = ((i * 311 + fall * 0.5) % 1500);
      things.push({ x, z, near: 500, draw: () => sp.plane(z, (c) => { for (const q of [-1, 0, 1]) c.drawImage(cliffArt(i), x - 260, -1500 + q * 1500 - drop + 750, 520, 1560); }, x) });
    }
    // Boulders. In the Seal they hang, turning a hair's breadth an hour.
    for (let i = 0; i < 34; i++) {
      const r = rng(900 + i); const a = r() * TAU; const d = 260 + r() * 1300; const x = 800 + Math.cos(a) * d; const z = Math.sin(a) * d; const size = 60 + r() * 210;
      const h0 = -500 + r() * 1700; const h = still ? h0 + Math.sin(t * 0.0005 + i) * 14 : ((h0 - fall * (0.6 + r() * 0.6) + 40000) % 2400) - 900;
      things.push({ x, z, near: 130, draw: () => { const [px, py] = sp.p(x, h, z); const q = size * sp.s(z, x); if (py < -500 || py > 1400) return; if (!still) { ctx.fillStyle = 'rgba(120,120,190,.25)'; ctx.fillRect(px - q * 0.3, py - q * 4, q * 0.6, q * 4); } ctx.save(); ctx.translate(px, py); ctx.rotate(r() * TAU + t * (still ? 0.00005 : 0.003) * (i % 2 ? 1 : -1)); ctx.drawImage(rock(i, ['#1d1930', '#463d62', '#8a7aa0'], 'abyss'), -q / 2, -q / 2, q, q); ctx.restore(); if (still && i % 2) { ctx.strokeStyle = i % 4 > 1 ? 'rgba(255,214,120,.55)' : 'rgba(130,190,255,.5)'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(px, py, q * 0.68, t * 0.0005 + i, t * 0.0005 + i + 3.9); ctx.stroke(); } } });
    }
    // Lift chains, cut from whatever they held.
    for (let k = 0; k < 5; k++) { const a = 0.7 + k * 1.21; const x = 800 + Math.cos(a) * 1050; const z = Math.sin(a) * 1150; things.push({ x, z, near: 200, draw: () => { for (let i = 0; i < 17; i++) { const h = 1650 - i * 92; const sway = Math.sin((still ? t * 0.0004 : t * 0.003) + i * 0.34 + k) * i * (still ? 5 : 9); hungLink(sp, [x + sway, h, z], [x + sway + 6, h - 100, z], i, 128, ['#4a5064', '#a9b4cc', '#252a38'], 'iron'); } } }); }
    inOrder(sp, things);
    if (still) {
      // The dial of the Seal, ticking backward behind everyone.
      ctx.save(); ctx.translate(...sp.p(800, 420, 420)); ctx.scale(1, 0.96);
      [360, 430, 520, 640].forEach((q, i) => { ctx.save(); ctx.rotate(t * 0.00013 * (i % 2 ? -1 : 1)); ctx.strokeStyle = i % 2 ? 'rgba(130,186,255,.34)' : 'rgba(255,208,110,.42)'; ctx.lineWidth = 3 + (i % 3) * 2; ctx.setLineDash([[46, 12], [5, 28], [130, 34], [16, 16]][i]); ctx.beginPath(); ctx.arc(0, 0, q, 0, TAU); ctx.stroke(); ctx.restore(); });
      ctx.setLineDash([]);
      for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate((i / 12) * TAU - t * 0.00006); okir(ctx, 0, -470, -1.2, 74, i % 2 ? 1 : -1, ['rgba(255,214,130,.5)'], 0, i); ctx.restore(); }
      ctx.restore();
    }
    lit(ctx, () => { for (let i = 0; i < 70; i++) { const x = 800 + Math.cos(i * 2.4) * (200 + ((i * 67) % 1300)); const z = Math.sin(i * 2.4) * (200 + ((i * 67) % 1300)); if (!sp.beyond(x, z, -300)) continue; const h = still ? ((i * 149) % 1500) - 300 + Math.sin(t * 0.0006 + i) * 20 : ((i * 149 + t * 1.2) % 1800) - 400; const [px, py] = sp.p(x, h, z); glow(ctx, px, py, (i % 6 ? 10 : 24) * sp.s(z, x) + 2, i % 2 ? '255,216,130' : '130,190,255', 0.4 + 0.45 * Math.abs(Math.sin(t * 0.001 + i)), still ? 1 : 5); } });
  }, s.view);
}

/* ------------------------------------------------------ 3. the shrine hall --- */
const HALL = { x0: -900, x1: 2500, back: 1750, front: -1700, top: 1700 };
const GOLDS = ['#6a4d20', '#a67a30', '#e2b252'];
/** Six Sovereigns in tarnished gold. The last has been burned, and then drowned. */
const muralArt = () => bitmap('hall-mural', 2000, 1000, (c) => {
  const r = rng(5);
  c.fillStyle = '#120e1b'; c.fillRect(0, 0, 2000, 1000);
  for (let y = 0; y < 1000; y += 84) for (let x = -(y % 168 ? 70 : 0); x < 2000; x += 150) { const v = 0.7 + r() * 0.5; c.fillStyle = css([26 * v, 21 * v, 38 * v]); c.fillRect(x + 3, y + 3, 145, 79); }
  c.fillStyle = '#2a1f14'; c.fillRect(120, 130, 1760, 800); c.strokeStyle = GOLDS[0]; c.lineWidth = 16; c.strokeRect(120, 130, 1760, 800); c.strokeStyle = GOLDS[2]; c.lineWidth = 4; c.strokeRect(138, 148, 1724, 764);
  for (let i = 0; i < 20; i++) okir(c, 150 + i * 88, 112, -0.1, 84, i % 2 ? 1 : -1, [GOLDS[1]], 3, 0);
  const hue = ['#e0582a', '#3f9ed8', '#5fae4a', '#dfe8f0', '#b0793c', '#7a4ad0'];
  for (let i = 0; i < 6; i++) {
    const x = 280 + i * 288; const y = 905;
    c.save(); c.translate(x, y);
    c.globalAlpha = 0.24; disc(c, 0, -560, 130, hue[i]); c.globalAlpha = 1;
    c.strokeStyle = GOLDS[1]; c.lineWidth = 7; c.beginPath(); c.arc(0, -560, 120, 0, TAU); c.stroke();
    for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU; stroke(c, Math.cos(a) * 126, -560 + Math.sin(a) * 126, Math.cos(a) * 154, -560 + Math.sin(a) * 154, 8, GOLDS[2], k); }
    poly(c, [[-104, 0], [-66, -330], [-104, -430], [-46, -478], [46, -478], [104, -430], [66, -330], [104, 0]], GOLDS[0]);
    poly(c, [[-104, 0], [-66, -330], [-104, -430], [-46, -478], [0, -478], [-10, -300], [-34, 0]], GOLDS[1]);
    for (let k = 0; k < 6; k++) brush(c, [[-80 + k * 4, -60 - k * 62], [0, -36 - k * 62], [80 - k * 4, -60 - k * 62]], 8, '#1a120c', k);
    for (const q of [-1, 1]) okir(c, q * 30, -150, q > 0 ? -0.8 : Math.PI + 0.8, 90, q > 0 ? 1 : -1, [hue[i]], 3, i);
    // The blade they hold upright before them.
    poly(c, [[-13, -60], [-17, -390], [0, -420], [17, -390], [13, -60]], i === 5 ? '#16121e' : '#cfa44c'); poly(c, [[-46, -52], [46, -52], [34, -78], [-34, -78]], GOLDS[2]); brush(c, [[-13, -60], [-17, -390], [0, -420], [17, -390], [13, -60]], 6);
    if (i === 5) { for (let k = 0; k < 5; k++) poly(c, [[17, -110 - k * 58], [40, -130 - k * 58], [15, -148 - k * 58]], '#16121e'); stroke(c, 0, -90, 0, -390, 5, '#a9dcff'); }
    poly(c, [[-44, -484], [-50, -566], [-30, -604], [30, -604], [50, -566], [44, -484], [0, -462]], GOLDS[1]);
    for (let k = -2; k < 3; k++) poly(c, [[k * 20 - 12, -600], [k * 22, -650 - (k ? 0 : 34)], [k * 20 + 12, -600]], GOLDS[2]);
    c.fillStyle = '#140d10'; c.fillRect(-28, -556, 19, 7); c.fillRect(9, -556, 19, 7); c.fillRect(-10, -508, 20, 5);
    c.restore();
    brush(c, [[x - 104, y], [x - 66, y - 330], [x - 104, y - 430], [x - 46, y - 478]], 9); brush(c, [[x + 104, y], [x + 66, y - 330], [x + 104, y - 430], [x + 46, y - 478]], 11);
  }
  // First fire over the sixth, then water over the fire.
  const x = 1720; const y = 345;
  c.fillStyle = '#080508'; c.beginPath(); for (let k = 0; k < 20; k++) { const a = (k / 20) * TAU; const d = 74 + r() * 46; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * 1.1); } c.fill();
  for (let k = 0; k < 9; k++) okir(c, x - 100 + k * 25, y + 90 + r() * 30, -1.6 + (r() - 0.5) * 0.7, 120 + r() * 60, k % 2 ? 1 : -1, ['#1a0a08', '#5a1f10'], 0, k);
  for (let k = 0; k < 13; k++) { const q = x - 120 + k * 20; brush(c, [[q, y - 90 + r() * 80], [q + 6, y + 120], [q - 4, y + 260 + r() * 260]], 10 + r() * 8, k % 2 ? 'rgba(86,150,170,.55)' : 'rgba(160,206,206,.4)', k); }
  // Verdigris and four centuries.
  for (let k = 0; k < 90; k++) { c.fillStyle = r() > 0.6 ? 'rgba(70,130,112,.24)' : 'rgba(8,5,12,.34)'; c.beginPath(); c.ellipse(r() * 2000, 140 + r() * 800, 20 + r() * 60, 8 + r() * 30, r() * 3, 0, TAU); c.fill(); }
});
const hallWall = (n: number) => bitmap(`hall-wall${n}`, 1700, 850, (c) => {
  const r = rng(60 + n);
  c.fillStyle = '#0c0914'; c.fillRect(0, 0, 1700, 850);
  for (let y = 0; y < 850; y += 70) for (let x = -(y % 140 ? 60 : 0); x < 1700; x += 130) { const v = 0.6 + r() * 0.6; c.fillStyle = css([24 * v, 19 * v, 36 * v]); c.fillRect(x + 2, y + 2, 126, 66); if (r() > 0.9) { c.strokeStyle = '#6a4aa8'; c.lineWidth = 3; c.beginPath(); c.arc(x + 65, y + 34, 18, 0, 4); c.stroke(); } }
  // Niches, each with a kneeling keeper turned the wrong way up.
  for (let i = 0; i < 4; i++) {
    const x = 210 + i * 420;
    c.fillStyle = '#050309'; c.beginPath(); c.moveTo(x - 92, 0); c.lineTo(x - 92, 380); c.quadraticCurveTo(x, 520, x + 92, 380); c.lineTo(x + 92, 0); c.fill(); c.strokeStyle = GOLDS[0]; c.lineWidth = 11; c.stroke(); c.strokeStyle = GOLDS[2]; c.lineWidth = 3; c.stroke();
    poly(c, [[x - 60, 0], [x - 44, 150], [x - 58, 230], [x - 24, 262], [x - 28, 320], [x, 346], [x + 28, 320], [x + 24, 262], [x + 58, 230], [x + 44, 150], [x + 60, 0]], '#2a2238'); poly(c, [[x - 60, 0], [x - 44, 150], [x - 58, 230], [x - 24, 262], [x - 10, 150], [x - 20, 0]], '#4d4164'); c.fillStyle = '#ffcf6a'; c.fillRect(x - 15, 296, 10, 4); c.fillRect(x + 5, 296, 10, 4);
  }
  // Stairs that run along the ceiling.
  for (let i = 0; i < 44; i++) { c.fillStyle = i % 2 ? '#1f1830' : '#2c2442'; c.fillRect(i * 40, 0, 40, 44 + Math.abs(((i * 1.2) % 24) - 12) * 13); }
  c.fillStyle = GOLDS[0]; c.fillRect(0, 700, 1700, 10); for (let i = 0; i < 18; i++) okir(c, 30 + i * 96, 742, -0.1, 80, i % 2 ? 1 : -1, ['#5a4320'], 0, 0);
});
const pillarArt = () => bitmap('hall-pillar', 260, 1400, (c) => {
  c.fillStyle = '#0f0b18'; c.fillRect(30, 0, 200, 1400); c.fillStyle = '#2d2542'; c.fillRect(38, 0, 46, 1400); c.fillStyle = '#5a4c80'; c.fillRect(46, 0, 9, 1400); c.fillStyle = '#07050c'; c.fillRect(180, 0, 50, 1400);
  for (let y = 60; y < 1400; y += 220) { c.fillStyle = '#5c431c'; c.fillRect(20, y, 220, 34); c.fillStyle = GOLDS[2]; c.fillRect(20, y, 220, 6); okir(c, 60, y + 130, -0.4, 100, 1, ['#241c38'], 4, 0); okir(c, 200, y + 130, Math.PI + 0.4, 100, -1, ['#1b152a'], 4, 0); }
  stroke(c, 30, 0, 30, 1400, 13); stroke(c, 230, 0, 230, 1400, 15);
});
const GLYPHS = ['M-9,-14 L9,-14 L0,0 L9,14 L-9,14', 'M-9,14 L0,-14 L9,14 M-5,4 L5,4', 'M-9,-10 Q0,12 9,-10 M0,2 L0,14', 'M-8,-14 L-8,14 M-8,0 L9,-12 M-8,0 L9,12'];
let glyphs: Path2D[] | null = null;
/** Runes cut in the floor. They sleep violet and wake gold. */
export function runes(sp: Space, power: number, t: number, rings: number[], cz: number) {
  if (sp.edgeOn) return;
  glyphs ??= GLYPHS.map((d) => new Path2D(d));
  lit(sp.ctx, () => rings.forEach((q, k) => {
    const n = Math.round(q / 58);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + k; const x = 800 + Math.cos(a) * q; const z = cz + Math.sin(a) * q;
      if (!sp.beyond(x, z, -300) || !sp.inFrame(x, z, 60)) continue;
      const w = 0.6 + 0.4 * Math.sin(t * 0.002 + i * 1.3 + k);
      sp.ground(x, z, (c) => { c.rotate(a + Math.PI / 2); c.globalAlpha = Math.min(1, (0.16 + power * 0.84) * w); c.strokeStyle = (i + k) % 3 ? '#9a6aff' : '#ffce70'; c.lineWidth = 3.4; c.scale(1.9, 1.9); c.stroke(glyphs![(i + k) % 4]); c.globalAlpha = 1; });
    }
  }));
}
function hall(s: Shot) {
  const { ctx, cam, time: t, spec } = s;
  const l = lensOf(s);
  const power = spec.runes ?? 0.2;
  onStage(ctx, cam, l, (sp) => {
    wipe(ctx, '#050309');
    const [ex, ez] = sp.eye;
    slabs(sp, { x0: HALL.x0, x1: HALL.x1, z0: HALL.front, z1: HALL.back, w: 240, d: 172, near: [33, 27, 47], far: [28, 23, 42], seed: 61, joint: '#050308', sheen: [116, 84, 150], lightX: 800 });
    if (ez < HALL.back) sp.wall(muralArt(), HALL.x0, HALL.back, HALL.x1, HALL.back, HALL.top, 40);
    if (ex < HALL.x1) sp.wall(hallWall(1), HALL.x1, HALL.back, HALL.x1, HALL.front, HALL.top, 40);
    if (ez > HALL.front) sp.wall(hallWall(2), HALL.x1, HALL.front, HALL.x0, HALL.front, HALL.top, 40);
    if (ex > HALL.x0) sp.wall(hallWall(3), HALL.x0, HALL.front, HALL.x0, HALL.back, HALL.top, 40);
    lit(ctx, () => { if (ez < HALL.back) { spot(sp, 800, 900, HALL.back, 1500, '255,176,76', 0.3 + power * 0.3); spot(sp, 2030, 1000, HALL.back, 520, '150,90,255', 0.4); } });
    // The pyramid that was built from the roof down. Its lowest step ends above their heads.
    const cz = 620;
    for (let i = 0; i < 6; i++) { const q = 1180 - i * 190; const h1 = HALL.top - i * 150; const c = css(mix([22, 17, 36], [58, 44, 84], i / 6)); const e = css(mix([14, 11, 24], [36, 28, 54], i / 6)); box(sp, 800 - q, 800 + q, h1 - 150, h1, cz - q * 0.72, cz + q * 0.72, c, e, e, 6);
      const z = cz - q * 0.72; if (sp.eye[1] < z && sp.beyond(800, z, 60)) { sp.face([[800 - q, h1 - 150, z], [800 + q, h1 - 150, z], [800 + q, h1 - 137, z], [800 - q, h1 - 137, z]], i > 3 ? GOLDS[2] : GOLDS[1]); for (let k = -4; k < 5; k++) { const x = 800 + (k * q) / 4.6; sp.face([[x - 15, h1 - 96, z], [x + 15, h1 - 96, z], [x + 15, h1 - 16, z], [x - 15, h1 - 16, z]], (k * 3 + i) % 4 ? '#070410' : '#c9983e'); } } }
    if (sp.beyond(800, cz, 0)) { sp.plane(cz, (c) => { poly(c, [[740, -800], [860, -800], [800, -590]], '#4a3a70'); poly(c, [[740, -800], [790, -800], [800, -590]], '#8a74b8'); brush(c, [[740, -800], [800, -590], [860, -800]], 9); }); lit(ctx, () => spot(sp, 800, 590, cz, 330 + 30 * Math.sin(t * 0.002), '190,130,255', 0.8)); }
    const things: Thing[] = [];
    for (const z of [-1350, -620, 330, 960, 1520]) for (const x of [-260, 1860]) things.push({ x, z, near: 160, draw: () => sp.plane(z, (c) => c.drawImage(pillarArt(), x - 120, -1720, 240, 1720), x) });
    for (const z of [-1000, 0, 700, 1300]) for (const x of [-560, 2160]) things.push({ x, z, near: 160, draw: () => { sp.plane(z, (c) => { poly(c, [[x - 54, 0], [x - 34, -190], [x + 34, -190], [x + 54, 0]], '#1c1630'); brush(c, [[x - 54, 0], [x - 34, -190], [x + 34, -190], [x + 54, 0]], 8); poly(c, [[x - 60, -190], [x + 60, -190], [x + 40, -232], [x - 40, -232]], '#7a5a28'); }, x); lit(ctx, () => { spot(sp, x, 262, z, 260, '160,100,255', 0.6 + 0.2 * Math.sin(t * 0.006 + x + z)); spot(sp, x, 256, z, 80, '255,226,170', 0.9); }); } });
    runes(sp, power, t, [300, 620, 980, 1360], 260);
    inOrder(sp, things);
    lit(ctx, () => {
      if (!sp.edgeOn) sp.ground(800, 420, (c) => glow(c, 0, 0, 1100, '150,96,240', 0.22 + power * 0.2));
      for (let i = 0; i < 34; i++) { const x = -300 + ((i * 397 + t * 0.014) % 2300); const z = 60 + ((i * 211) % 1400); if (!sp.beyond(x, z, 0)) continue; const [px, py] = sp.p(x, 80 + ((i * 173 + t * 0.02) % 1200), z); glow(ctx, px, py, 8 + (i % 5) * 3, i % 2 ? '255,214,130' : '180,130,255', 0.3 + 0.4 * Math.abs(Math.sin(t * 0.001 + i))); }
    });
  }, s.view);
}

/* --------------------------------------------------- 4. the altar in the void --- */
export const DISC = { x: 800, z: 330, r: 1330 };
const STONE: [string, string, string] = ['#3a3448', '#8a80a0', '#1a1624'];
export const nebula = (warm: boolean) => bitmap(`nebula${warm}`, 1800, 900, (c) => {
  const r = rng(77);
  c.fillStyle = vgrad(c, 0, 900, warm ? [[0, '#160a18'], [0.5, '#3a1420'], [1, '#1a0a10']] : [[0, '#05040f'], [0.5, '#120b2a'], [1, '#050310']]); c.fillRect(0, 0, 1800, 900);
  for (let i = 0; i < 60; i++) glow(c, r() * 1800, 200 + r() * 560, 90 + r() * 230, i % 3 ? (warm ? '190,60,40' : '92,52,170') : warm ? '255,150,60' : '40,80,170', 0.22 + r() * 0.2, 0.5);
  for (let i = 0; i < 520; i++) { const q = r(); c.fillStyle = `rgba(${q > 0.8 ? '255,220,150' : '214,222,255'},${0.25 + r() * 0.75})`; const z = q > 0.96 ? 3.6 : 1 + r() * 1.5; c.fillRect(r() * 1800, r() * 900, z, z); }
});
export const floorArt = (key: string, tones: [string, string, string]) => bitmap(`disc-${key}`, 1200, 1200, (c) => {
  // Seen from straight above; the lens lays it down.
  const r = rng(31);
  c.translate(600, 600);
  disc(c, 0, 0, 598, '#050308');
  let q = 588;
  for (const [w, n] of [[86, 40], [104, 30], [110, 22], [104, 14], [90, 8]]) { for (let i = 0; i < n; i++) { const a0 = (i / n) * TAU; const a1 = ((i + 0.95) / n) * TAU; c.beginPath(); c.arc(0, 0, q, a0, a1); c.arc(0, 0, q - w + 6, a1, a0, true); c.closePath(); c.fillStyle = r() > 0.72 ? tones[2] : r() > 0.45 ? tones[1] : tones[0]; c.fill(); } q -= w; }
  c.strokeStyle = GOLDS[1]; for (const [d, w] of [[592, 9], [500, 5], [290, 7], [96, 6]]) { c.lineWidth = w; c.beginPath(); c.arc(0, 0, d, 0, TAU); c.stroke(); }
  c.lineWidth = 6; for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; c.beginPath(); c.moveTo(Math.cos(a) * 100, Math.sin(a) * 100); c.lineTo(Math.cos(a) * 590, Math.sin(a) * 590); c.stroke(); disc(c, Math.cos(a) * 394, Math.sin(a) * 394, 46, GOLDS[0]); disc(c, Math.cos(a) * 394, Math.sin(a) * 394, 36, i === 5 ? '#0a0612' : tones[0]); }
  for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; okir(c, Math.cos(a) * 540, Math.sin(a) * 540, a + 1.8, 84, 1, [GOLDS[0]], 0, 0); }
});
/** A round floor projected in rings of thin quads would crawl, so it is cut into tiles, each laid by its own affine map. */
export function laidDisc(sp: Space, img: HTMLCanvasElement) {
  if (sp.edgeOn) return;
  const { ctx } = sp;
  const n = 11; const R = DISC.r; const step = (R * 2) / n; const px = img.width / n;
  const cells: [number, number, number][] = [];
  for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { const x = DISC.x - R + (i + 0.5) * step; const z = DISC.z - R + (k + 0.5) * step; if (Math.hypot(x - DISC.x, z - DISC.z) < R + step * 0.72 && sp.v(x, z)[1] > -sp.lens.D * 0.66 + step * 0.75 && sp.inFrame(x, z, step)) cells.push([i, k, sp.v(x, z)[1]]); }
  for (const [i, k] of cells.sort((a, b) => b[2] - a[2])) {
    const x = DISC.x - R + i * step; const z = DISC.z - R + k * step;
    const p = [sp.p(x, 0, z), sp.p(x + step, 0, z), sp.p(x + step, 0, z + step), sp.p(x, 0, z + step)];
    for (const [a, b, c, u] of [[0, 1, 3, 0], [2, 3, 1, 1]] as const) {
      ctx.save();
      const q = [p[a], p[b], p[c]];
      // Overlap the seams by a hair.
      const mx = (q[0][0] + q[1][0] + q[2][0]) / 3; const my = (q[0][1] + q[1][1] + q[2][1]) / 3;
      ctx.beginPath(); q.forEach(([vx, vy], j) => { const d = Math.hypot(vx - mx, vy - my) || 1; const e = 1 + 1.4 / d; const X = mx + (vx - mx) * e; const Y = my + (vy - my) * e; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.closePath(); ctx.clip();
      const s = u ? -1 : 1;
      ctx.transform((q[1][0] - q[0][0]) / px * s, (q[1][1] - q[0][1]) / px * s, (q[2][0] - q[0][0]) / px * s, (q[2][1] - q[0][1]) / px * s, u ? q[1][0] + q[2][0] - q[0][0] : q[0][0], u ? q[1][1] + q[2][1] - q[0][1] : q[0][1]);
      ctx.drawImage(img, i * px - 1, k * px - 1, px + 2, px + 2, -1, -1, px + 2, px + 2);
      ctx.restore();
    }
  }
}
/** Rim, underside and the shattered stone that hangs from it. */
export function discEdge(sp: Space, tone: [string, string]) {
  const n = 40;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU; const b = ((i + 1) / n) * TAU; const m = (a + b) / 2;
    const x = DISC.x + Math.cos(m) * DISC.r; const z = DISC.z + Math.sin(m) * DISC.r;
    if (sp.v(x, z)[1] < -sp.lens.D * 0.5) continue;
    const [ex, ez] = sp.eye;
    if ((ex - x) * Math.cos(m) + (ez - z) * Math.sin(m) < 0) continue;
    const q = (d: number, h: number, c: number): [number, number, number] => [DISC.x + Math.cos(c) * d, h, DISC.z + Math.sin(c) * d];
    sp.face([q(DISC.r, 0, a), q(DISC.r, 0, b), q(DISC.r - 90, -90 - ((i * 53) % 130), b), q(DISC.r - 90, -90 - (((i - 1 + n) * 53) % 130), a)], i % 2 ? tone[0] : tone[1], 4);
  }
}
/** Six stone chains hold the sanctum in the dark. Five gave way long ago. */
export function sixChains(sp: Space, t: number): Thing[] {
  return Array.from({ length: 6 }, (_, k): Thing[] => {
    const a = (k / 6) * TAU + 0.52; const whole = k === 1; const n = whole ? 11 : 2 + (k % 2);
    const at = (i: number): [number, number, number] => { const u = i / 10; const d = DISC.r + 420 + u * 2300; const sag = whole ? 0 : u * u * 900; return [DISC.x + Math.cos(a) * d, 60 + u * 1900 - sag + Math.sin(t * 0.0006 + k + i * 0.4) * 10 * i * 0.4, DISC.z + Math.sin(a) * d]; };
    return Array.from({ length: n }, (_, i) => { const [p, q] = [at(i), at(i + 1)]; return { x: (p[0] + q[0]) / 2, z: (p[2] + q[2]) / 2, near: 200, draw: () => hungLink(sp, p, q, i, 210, STONE, 'stone') }; });
  }).flat();
}
const shardArt = () => bitmap('veritas', 300, 520, (c) => {
  poly(c, [[150, 6], [280, 200], [150, 514], [20, 200]], '#08050f'); poly(c, [[150, 6], [20, 200], [110, 210]], '#4a3a78'); poly(c, [[150, 6], [110, 210], [196, 206]], '#1d1436'); poly(c, [[20, 200], [110, 210], [150, 514]], '#241942'); poly(c, [[196, 206], [280, 200], [150, 514]], '#0f0a1e');
  brush(c, [[150, 6], [280, 200], [150, 514], [20, 200], [150, 6]], 12); stroke(c, 20, 200, 280, 200, 7); stroke(c, 110, 210, 150, 6, 5, '#ffd98a'); stroke(c, 110, 210, 150, 514, 5, '#ffd98a');
});
export const ALTAR = { x: 800, z: 760 };
function veritas(sp: Space, t: number, power: number) {
  const { ctx } = sp;
  if (!sp.beyond(ALTAR.x, ALTAR.z, 60)) return;
  const h = 520 + Math.sin(t * 0.0011) * 16;
  const [x, y] = sp.p(ALTAR.x, h, ALTAR.z);
  const k = sp.s(ALTAR.z, ALTAR.x);
  const beat = 0.75 + 0.25 * Math.pow(Math.abs(Math.sin(t * 0.0021)), 3);
  lit(ctx, () => { glow(ctx, x, y, 760 * k, '255,180,70', (0.42 + power * 0.5) * beat); glow(ctx, x, y, 420 * k, '150,90,255', 0.6 * beat); });
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  const rings = (front: boolean) => [[270, 0.26, 0.0004, 8]].forEach(([r, f, v, w], i) => { ctx.save(); ctx.rotate(t * v + i * 1.1); ctx.strokeStyle = i ? '#e8ae44' : '#ffe2a0'; ctx.lineWidth = w; ctx.globalAlpha = 0.55 + power * 0.45; ctx.beginPath(); ctx.ellipse(0, 0, r, r * f, 0, front ? 0 : Math.PI, front ? Math.PI : TAU); ctx.stroke(); ctx.restore(); });
  rings(false);
  ctx.drawImage(shardArt(), -105, -182, 210, 364);
  // The corona of a sun that is somewhere behind it.
  lit(ctx, () => { ctx.strokeStyle = 'rgba(255,214,120,.9)'; ctx.lineWidth = 9 * beat; ctx.beginPath(); ctx.arc(0, -20, 200, 0, TAU); ctx.stroke(); for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + t * 0.0001; okir(ctx, Math.cos(a) * 206, -20 + Math.sin(a) * 206, a + 0.5, (40 + (i % 3) * 22) * beat, i % 2 ? 1 : -1, ['rgba(255,196,90,.75)'], 0, i); } });
  rings(true);
  ctx.restore();
}
export function steps(sp: Space) {
  const [front, side, top] = ['#2b2340', '#171224', '#4b3f68'];
  for (const [r, h0, h1] of [[430, 0, 46], [330, 46, 92], [220, 92, 176]]) box(sp, ALTAR.x - r, ALTAR.x + r, h0, h1, ALTAR.z - r * 0.62, ALTAR.z + r * 0.62, front, side, top, 6);
  if (sp.eye[1] < ALTAR.z - 140) sp.face([[ALTAR.x - 220, 168, ALTAR.z - 137], [ALTAR.x + 220, 168, ALTAR.z - 137], [ALTAR.x + 220, 176, ALTAR.z - 137], [ALTAR.x - 220, 176, ALTAR.z - 137]], GOLDS[2]);
}
/** The southern stair (view 180): the way they came in, and the way he comes in. */
export function southStair(sp: Space, broken: number) {
  const z0 = DISC.z - DISC.r;
  if (!sp.beyond(800, z0, 100)) return;
  for (let i = 11; i >= 0; i--) {
    if (broken > 0 && i > 1 && i < 8) continue;
    const z = z0 - 60 - i * 130;
    box(sp, 800 - 330, 800 + 330, i * 74 - 90, i * 74 + 10, z - 130, z, '#352b4e', '#1a1428', '#574a78', 5);
  }
  const gz = z0 - 1700;
  sp.panel(800, gz, (c) => { c.fillStyle = '#1a1430'; c.fillRect(-620, -2000, 1240, 1300); c.strokeStyle = GOLDS[1]; c.lineWidth = 18; c.strokeRect(-610, -1990, 1220, 1280); c.fillStyle = '#05030a'; c.beginPath(); c.moveTo(-230, -800); c.lineTo(-230, -1420); c.quadraticCurveTo(0, -1680, 230, -1420); c.lineTo(230, -800); c.fill(); c.strokeStyle = GOLDS[2]; c.lineWidth = 10; c.stroke(); for (let i = 0; i < 6; i++) okir(c, -540 + i * 200, -1880, -0.2, 170, i % 2 ? 1 : -1, ['#6a4d20'], 4, 0); }, [-1, 0]);
}
function sanctum(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s;
  const l = lensOf(s);
  const power = spec.runes ?? 0.35;
  const dark = spec.blackoutAt === undefined ? 0 : spec.blackoutAt < 0 ? 1 : ramp(elapsed, spec.blackoutAt, 600, 'inOut');
  const broken = spec.breachAt === undefined ? 0 : spec.breachAt < 0 ? 1 : elapsed > spec.breachAt ? 1 : 0;
  onStage(ctx, cam, l, (sp) => {
    wipe(ctx, '#04030a');
    if (dark < 1) {
      sky(sp, nebula(false));
      discEdge(sp, ['#120d1e', '#1b1430']);
      laidDisc(sp, floorArt('obsidian', ['#1f1930', '#2a2240', '#171126']));
      runes(sp, power, t, [430, 760, 1120], DISC.z);
      southStair(sp, broken);
      inOrder(sp, [...sixChains(sp, t), { x: ALTAR.x, z: ALTAR.z, near: 200, draw: () => { steps(sp); if (!spec.taken) veritas(sp, t, power); } }]);
      lit(ctx, () => { if (!sp.edgeOn) sp.ground(800, 500, (c) => glow(c, 0, 0, 900, spec.taken ? '120,96,190' : '255,176,80', spec.taken ? 0.16 : 0.16 + power * 0.26)); for (let i = 0; i < 26; i++) { const x = -300 + ((i * 397 + t * 0.01) % 2300); const z = 60 + ((i * 211) % 1100); if (!sp.beyond(x, z, 0)) continue; const [px, py] = sp.p(x, ((i * 173 + t * 0.03) % 1100), z); glow(ctx, px, py, 7 + (i % 5) * 3, i % 2 ? '255,214,130' : '180,140,255', 0.3 + 0.4 * Math.abs(Math.sin(t * 0.001 + i))); } });
    }
    if (dark > 0) { ctx.globalAlpha = dark; wipe(ctx, '#000'); ctx.globalAlpha = 1; }
  }, s.view);
}
/** Stars all the way round. The picture scrolls with the lens and repeats every half turn. */
export function sky(sp: Space, img: HTMLCanvasElement, tilt = 0) {
  const { ctx, lens: l } = sp;
  const w = 3000; const h = 1700;
  const far = (sp.yaw / 180) * w; const n = Math.floor(far / w); const x = n * w - far;
  const y = Math.min(l.hy, 700) - h * 0.62 + tilt;
  // Every other picture is turned over, so the edges always meet.
  for (let i = -1; x + i * w < 2600; i++) { const q = x + i * w; if (q + w < -900) continue; ctx.save(); ctx.translate(q, y); if ((n + i) % 2) { ctx.translate(w, 0); ctx.scale(-1, 1); } ctx.drawImage(img, 0, 0, w + 1, h); ctx.restore(); }
}

export const UNDER_PLACES: Record<Extract<BackdropId, 'basalt_quartz_mines' | 'chrono_seal_abyss' | 'eclipse_shrine_hall' | 'eclipse_altar_sanctum'>, Painter> = {
  basalt_quartz_mines: { back: (s) => (s.spec.mouth ? mouth(s) : mines(s)), front: mineFront },
  chrono_seal_abyss: { back: abyss },
  eclipse_shrine_hall: { back: hall },
  eclipse_altar_sanctum: { back: sanctum, front: (s) => PLACES.shrine.front?.(s) },
};
