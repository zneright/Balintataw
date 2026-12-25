import { Space, onStage } from './CameraStage';
import { TAU, clamp, rng } from './math';
import { disc, glow, okir, poly, stroke, vgrad, type Ctx } from './paint';
import { flick, type Painter, type Shot } from './scenery';
import { bitmap, box, cloth, css, jar, lensOf, lit, mix, slabs, type RGB } from './stagePlaces';

/** THE KUSINA: woven walls, a clay stove, and the low table the three of them eat at. One room, seen from any side. */
const ROOM = { x0: -140, x1: 1740, back: 640, front: -900, top: 860 };
/** Shelves and windows are drawn for a lower wall, and stand on the floor of this one. */
const UP = ROOM.top - 700;
const DEPTH = ROOM.back - ROOM.front;
const INK = '#070406';
export const HAPAG = { x0: 520, x1: 1080, z0: -120, z1: 120, h: 112 };

/** Split bamboo, woven over and under. */
function sawali(c: Ctx, w: number, seed: number, tone: RGB) {
  c.fillStyle = '#120a08'; c.fillRect(0, 0, w, ROOM.top);
  const r = rng(seed); const s = 32;
  for (let y = 0, j = 0; y < ROOM.top; y += s, j++) for (let x = 0, i = 0; x < w; x += s, i++) {
    const over = (i + j) % 2; const v = (over ? 0.94 : 0.8) * (0.86 + r() * 0.24) * (0.72 + 0.28 * (y / ROOM.top));
    c.fillStyle = css([tone[0] * v, tone[1] * v, tone[2] * v]); c.fillRect(x + 1.5, y + 1.5, s - 3, s - 3);
    c.fillStyle = over ? 'rgba(255,214,150,.13)' : 'rgba(0,0,0,.22)';
    if (over) { c.fillRect(x + 2, y + 9, s - 4, 3); c.fillRect(x + 2, y + 20, s - 4, 3); } else { c.fillRect(x + 9, y + 2, 3, s - 4); c.fillRect(x + 20, y + 2, 3, s - 4); }
  }
}
const bamboo = (c: Ctx, x: number, w = 30) => {
  c.fillStyle = '#6d4d28'; c.fillRect(x, 0, w, ROOM.top); c.fillStyle = 'rgba(255,220,150,.25)'; c.fillRect(x + 6, 0, 5, ROOM.top); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x + w - 9, 0, 9, ROOM.top);
  for (let y = 70; y < ROOM.top; y += 118) stroke(c, x - 2, y, x + w + 2, y, 6, INK, y);
  stroke(c, x, 0, x, ROOM.top, 7, INK); stroke(c, x + w, 0, x + w, ROOM.top, 7, INK);
};
const pot = (c: Ctx, x: number, y: number, r: number, tone = '#5a2f22') => {
  c.beginPath(); c.moveTo(x - r * 0.62, y - r * 1.25); c.bezierCurveTo(x - r * 1.3, y - r * 0.9, x - r * 1.05, y, x - r * 0.45, y); c.lineTo(x + r * 0.45, y); c.bezierCurveTo(x + r * 1.05, y, x + r * 1.3, y - r * 0.9, x + r * 0.62, y - r * 1.25); c.closePath();
  c.fillStyle = tone; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#2b1712'; c.fillRect(x - r * 0.74, y - r * 1.42, r * 1.48, r * 0.2); stroke(c, x - r * 0.74, y - r * 1.42, x + r * 0.74, y - r * 1.42, 5, INK);
  c.strokeStyle = 'rgba(255,190,120,.4)'; c.lineWidth = 4; c.beginPath(); c.arc(x, y - r * 0.6, r * 0.7, 2.7, 3.7); c.stroke();
};
const shelf = (c: Ctx, x: number, y: number, w: number) => { c.fillStyle = '#4a2b1a'; c.fillRect(x, y, w, 16); stroke(c, x - 6, y, x + w + 6, y, 5, INK); stroke(c, x - 6, y + 16, x + w + 6, y + 16, 7, INK); };
/** Garlic, dried chillies and fish, hung where the smoke keeps them. */
const hanging = (c: Ctx, x: number, y: number, kind: number) => {
  stroke(c, x, y - 40, x, y + 90, 4, INK);
  if (kind === 0) for (let i = 0; i < 7; i++) { disc(c, x + (i % 2 ? 11 : -11), y + 8 + i * 15, 14, INK); disc(c, x + (i % 2 ? 11 : -11), y + 7 + i * 15, 11, '#e8dcc6'); }
  else if (kind === 1) for (let i = 0; i < 9; i++) { const q = i % 2 ? 1 : -1; poly(c, [[x, y + i * 11], [x + q * 30, y + 16 + i * 11], [x + q * 8, y + 14 + i * 11]], '#c3301c'); }
  else for (let i = 0; i < 3; i++) { const q = x - 30 + i * 30; poly(c, [[q, y], [q + 13, y + 40], [q, y + 92], [q + 14, y + 116], [q - 14, y + 116], [q, y + 92], [q - 13, y + 40]], '#7d7466'); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); }
};
const windowIn = (c: Ctx, x: number, y: number, w: number, h: number) => {
  c.fillStyle = INK; c.fillRect(x - 16, y - 16, w + 32, h + 32);
  c.fillStyle = vgrad(c, y, y + h, [[0, '#4b1f3a'], [0.5, '#c2502a'], [1, '#ffbf6b']]); c.fillRect(x, y, w, h);
  poly(c, [[x, y + h], [x, y + h * 0.7], [x + w * 0.3, y + h * 0.45], [x + w * 0.55, y + h * 0.72], [x + w * 0.8, y + h * 0.55], [x + w, y + h * 0.78], [x + w, y + h]], '#2a1420');
  for (const k of [0.33, 0.66]) { c.fillStyle = '#3a2212'; c.fillRect(x + w * k - 7, y, 14, h); }
  c.fillStyle = '#4a2b1a'; c.fillRect(x - 26, y + h, w + 52, 20); stroke(c, x - 28, y + h + 20, x + w + 28, y + h + 20, 7, INK);
};
const WOVEN: RGB = [150, 98, 54];
const backWall = () => bitmap('kusina-back', ROOM.x1 - ROOM.x0, ROOM.top, (c) => {
  sawali(c, 1880, 4, WOVEN);
  for (const x of [0, 260, 610, 1180, 1850]) bamboo(c, x);
  c.translate(0, UP);
  // The way back to the forge: its brick, its furnace, its anvil, seen through the same cloth that hangs on the other side.
  c.fillStyle = INK; c.fillRect(290, -96, 320, 796); c.save(); c.beginPath(); c.rect(308, -78, 284, 778); c.clip();
  c.fillStyle = '#1d0f0f'; c.fillRect(308, -78, 284, 778);
  for (let y = -78, r = 0; y < 560; y += 52, r++) for (let x = 270 - (r % 2) * 50; x < 600; x += 100) { c.fillStyle = `rgba(${96 + ((x * 7 + y) % 40)},46,34,1)`; c.fillRect(x + 3, y + 3, 94, 46); }
  c.fillStyle = vgrad(c, 560, 700, [[0, '#3a1a14'], [1, '#8a3f22']]); c.fillRect(308, 560, 284, 140);
  poly(c, [[430, 560], [430, 390], [470, 330], [540, 330], [580, 390], [580, 560]], INK); poly(c, [[448, 560], [448, 410], [480, 356], [530, 356], [562, 410], [562, 560]], '#ff8a2c'); poly(c, [[466, 560], [466, 450], [490, 400], [520, 400], [544, 450], [544, 560]], '#ffd98a');
  glow(c, 505, 480, 300, '255,120,40', 0.6);
  poly(c, [[318, 560], [334, 536], [420, 536], [420, 556], [392, 566], [392, 606], [408, 624], [340, 624], [356, 606], [356, 566]], '#120b0c');
  c.restore(); cloth(c, 308, -78);
  windowIn(c, 760, 190, 330, 220);
  shelf(c, 1250, 300, 540); shelf(c, 1250, 160, 540);
  for (let i = 0; i < 5; i++) pot(c, 1300 + i * 108, 300, 30 + (i % 3) * 6, ['#6b3423', '#3d2a2a', '#7d4a2a'][i % 3]);
  for (let i = 0; i < 6; i++) { const x = 1290 + i * 88; c.beginPath(); c.ellipse(x, 142, 34, 15, 0, 0, TAU); c.fillStyle = i % 2 ? '#c9b08a' : '#8f6a3f'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
  [[665, 1], [715, 0], [1135, 2]].forEach(([x, k]) => hanging(c, x, 190, k));
});
const sideWall = (key: string, seed: number) => bitmap(`kusina-${key}`, DEPTH, ROOM.top, (c) => {
  sawali(c, DEPTH, seed, WOVEN);
  for (const x of [0, 420, 980, 1510]) bamboo(c, x);
  c.translate(0, UP);
  if (key === 'left') {
    windowIn(c, 560, 200, 340, 220);
    // A sleeping mat, rolled out to air.
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { c.fillStyle = (i + j) % 2 ? '#b23a2c' : (i * j) % 3 ? '#d9a13c' : '#2f6b57'; c.fillRect(1080 + i * 40, 160 + j * 40, 38, 38); }
    stroke(c, 1076, 156, 1444, 156, 12, INK); hanging(c, 470, 180, 0);
  } else {
    shelf(c, 80, 330, 300); for (let i = 0; i < 3; i++) pot(c, 140 + i * 90, 330, 34, i % 2 ? '#3d2a2a' : '#6b3423');
    [[500, 1], [570, 0], [640, 2], [900, 1]].forEach(([x, k]) => hanging(c, x, 200, k));
    // Winnowing baskets.
    for (const [x, y, r] of [[770, 260, 84], [1150, 230, 100], [1350, 300, 74]]) { disc(c, x, y, r + 7, INK); disc(c, x, y, r, '#c39a5c'); c.strokeStyle = '#7a552b'; c.lineWidth = 5; for (let q = 14; q < r; q += 17) { c.beginPath(); c.arc(x, y, q, 0, TAU); c.stroke(); } }
  }
});
const frontWall = () => bitmap('kusina-front', ROOM.x1 - ROOM.x0, ROOM.top, (c) => { sawali(c, 1880, 9, WOVEN); for (const x of [0, 480, 940, 1400, 1850]) bamboo(c, x); c.translate(0, UP); windowIn(c, 560, 200, 320, 210); shelf(c, 1040, 300, 320); for (let i = 0; i < 3; i++) pot(c, 1100 + i * 100, 300, 36); });

const flames = (c: Ctx, x: number, y: number, w: number, t: number) => { for (let i = 0; i < 5; i++) { const h = 26 + 16 * Math.sin(t * 0.009 + i * 1.9); const q = x - w / 2 + (i + 0.5) * (w / 5); poly(c, [[q - 11, y], [q - 4, y - h * 0.6], [q + Math.sin(t * 0.007 + i) * 5, y - h], [q + 6, y - h * 0.5], [q + 11, y]], i % 2 ? '#ff8a2a' : '#ffd45e'); } };
const steam = (c: Ctx, x: number, y: number, t: number, n = 2, k = 1) => {
  c.lineCap = 'round';
  for (let i = 0; i < n; i++) for (let s = 0; s < 3; s++) {
    const u = ((t * 0.00028 + i * 0.41 + s / 3) % 1 + 1) % 1; const yy = y - u * 78 * k; const xx = x + (i - (n - 1) / 2) * 13 * k + Math.sin(u * 7 + i * 2) * 7 * k;
    c.strokeStyle = `rgba(255,244,226,${0.42 * Math.sin(u * Math.PI)})`; c.lineWidth = 4 * k; c.beginPath(); c.moveTo(xx, yy); c.quadraticCurveTo(xx + 8 * k, yy - 9 * k, xx - 2 * k, yy - 20 * k); c.stroke();
  }
};
/** The clay stove, built along the wall. */
function kalan(sp: Space, t: number, f: number) {
  box(sp, 1090, 1580, 0, 190, 440, ROOM.back - 4, '#7a4630', '#54301f', '#99603f', 7);
  sp.panel(1335, 440, (c) => {
    for (const x of [-150, 0, 150]) { c.beginPath(); c.moveTo(x - 48, -20); c.lineTo(x - 48, -70); c.quadraticCurveTo(x, -136, x + 48, -70); c.lineTo(x + 48, -20); c.closePath(); c.fillStyle = '#160807'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); if (x) { flames(c, x, -22, 78, t + x); lit(c, () => glow(c, x, -46, 120, '255,120,40', 0.7 * f)); } }
    for (let i = 0; i < 4; i++) okir(c, -190 + i * 126, -160, -0.1, 44, i % 2 ? 1 : -1, ['#c07a3a'], 0, 0);
  });
  sp.plane(520, (c) => { pot(c, 1200, -190, 56, '#33211f'); pot(c, 1480, -190, 64, '#4a2a20'); steam(c, 1200, -280, t, 3, 1.4); steam(c, 1480, -290, t + 900, 2, 1.4); }, 1335);
}

/** What is on the table now: anything somebody is holding is not. */
export interface Meal { cups?: string[]; bread?: number; kettle?: boolean }
const SEATS: Record<string, [number, number]> = { daki: [600, 20], lira: [800, 76], kaelen: [1000, 20] };
function hapag(sp: Space, t: number, meal: Meal) {
  const { x0, x1, z0, z1, h } = HAPAG; const { ctx } = sp;
  for (const [x, z] of [[x0 + 26, z1 - 40], [x1 - 56, z1 - 40], [x0 + 26, z0 + 12], [x1 - 56, z0 + 12]].sort((a, b) => sp.v(b[0], b[1])[1] - sp.v(a[0], a[1])[1])) box(sp, x, x + 30, 0, h - 26, z, z + 28, '#4a2917', '#351c10', '#4a2917', 5);
  box(sp, x0 + 16, x1 - 16, h - 40, h - 16, z0 + 14, z1 - 14, '#55301c', '#3d2214', '#55301c', 5);
  box(sp, x0, x1, h - 16, h, z0, z1, '#7c4a2a', '#5e3720', '#a3683c', 6);
  if (sp.lens.hy < 850 - h) {
    for (let i = 1; i < 4; i++) { const z = z0 + ((z1 - z0) * i) / 4; sp.face([[x0, h, z], [x1, h, z], [x1, h, z + 5], [x0, h, z + 5]], 'rgba(40,18,8,.55)'); }
    // A banana leaf for a cloth.
    sp.face([[590, h + 1, -6], [660, h + 1, -62], [940, h + 1, -66], [1020, h + 1, -4], [940, h + 1, 52], [660, h + 1, 50]], '#3f7a3a', 4); sp.face([[596, h + 1, -6], [1014, h + 1, -8], [1014, h + 1, -1], [596, h + 1, 1]], '#7fb35a');
  }
  const on: [number, number, (c: Ctx) => void][] = [];
  if (meal.kettle !== false) on.push([800, 0, (c) => {
    pot(c, 0, 0, 40, '#4a2a22'); poly(c, [[34, -34], [74, -62], [78, -52], [40, -18]], '#4a2a22'); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
    c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.arc(0, -54, 38, Math.PI * 1.08, -0.08 * Math.PI); c.stroke(); c.strokeStyle = '#b98a4a'; c.lineWidth = 6; c.stroke(); steam(c, 76, -64, t, 2);
  }]);
  const n = meal.bread ?? 5;
  on.push([705, -34, (c) => {
    for (let i = 0; i < n; i++) { const [x, y] = [[-26, -30], [26, -30], [0, -34], [-14, -50], [16, -52]][i]; c.beginPath(); c.ellipse(x, y, 25, 18, 0, 0, TAU); c.fillStyle = '#c87a34'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.beginPath(); c.ellipse(x - 4, y - 6, 15, 8, -0.2, 0, TAU); c.fillStyle = '#f0b562'; c.fill(); c.strokeStyle = '#8a4a1c'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 11, y - 3); c.quadraticCurveTo(x, y - 12, x + 12, y - 4); c.stroke(); }
    poly(c, [[-62, -30], [62, -30], [46, 0], [-46, 0]], '#b58645'); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); for (let i = -4; i < 5; i++) stroke(c, i * 13, -28, i * 10, -2, 3, '#6e4a20', i); stroke(c, -60, -17, 58, -17, 3, '#6e4a20'); stroke(c, -65, -31, 65, -31, 8, '#7a5426');
  }]);
  on.push([892, -36, (c) => {
    c.beginPath(); c.ellipse(0, -5, 60, 11, 0, 0, TAU); c.fillStyle = '#5b3520'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
    for (const [x, y, a] of [[-22, -20, 0.2], [20, -19, -0.25], [0, -34, 0.05]]) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-34, 0); c.bezierCurveTo(-22, -20, 18, -20, 34, -2); c.bezierCurveTo(18, 14, -20, 15, -34, 0); c.fillStyle = '#8c3f52'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.strokeStyle = 'rgba(255,190,190,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-18, -8); c.quadraticCurveTo(0, -14, 16, -8); c.stroke(); c.restore(); }
    disc(c, 34, -22, 11, INK); disc(c, 34, -22, 8, '#ffb347'); steam(c, 0, -46, t + 400, 2);
  }]);
  for (const who of (meal.cups ?? Object.keys(SEATS)).filter((w) => w in SEATS)) on.push([...SEATS[who], (c) => {
    poly(c, [[-19, -34], [19, -34], [14, -4], [8, 0], [-8, 0], [-14, -4]], '#c9b08a'); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); poly(c, [[5, -33], [18, -33], [13, -4], [7, -1]], '#92794f');
    c.beginPath(); c.ellipse(0, -34, 19, 5.5, 0, 0, TAU); c.fillStyle = '#d98a2c'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); steam(c, 0, -40, t + who.length * 300, 2);
  }]);
  on.sort((a, b) => sp.v(b[0], b[1])[1] - sp.v(a[0], a[1])[1]).forEach(([x, z, draw]) => sp.plane(z, (c) => { c.translate(x, -h); draw(c); }, x));
  lit(ctx, () => { const [x, y] = sp.p(800, h + 40, 0); glow(ctx, x, y, 420, '255,170,80', 0.16); });
}

function room(s: Shot) {
  const { ctx, cam, time: t } = s; const l = lensOf(s); const f = flick(t);
  onStage(ctx, cam, l, (sp) => {
    ctx.fillStyle = '#0b0605'; ctx.fillRect(-4000, -2000, 9600, 5600);
    const [ex, ez] = sp.eye;
    slabs(sp, { x0: ROOM.x0, x1: ROOM.x1, z0: ROOM.front, z1: ROOM.back, w: 420, d: 74, near: [92, 56, 32], far: [78, 46, 28], seed: 21, joint: '#150a06', sheen: mix([210, 120, 54], [210, 120, 54], 0), lightX: 1100 });
    if (ex <= ROOM.x0 && ez < ROOM.back) { slabs(sp, { x0: ROOM.x0 - 900, x1: ROOM.x0, z0: ROOM.front, z1: ROOM.back, w: 420, d: 74, near: [92, 56, 32], far: [78, 46, 28], seed: 23, joint: '#150a06', sheen: [210, 120, 54], lightX: 1100 }); sp.wall(frontWall(), ROOM.x0 - 1880, ROOM.back, ROOM.x0, ROOM.back, ROOM.top); }
    if (ez < ROOM.back) sp.wall(backWall(), ROOM.x0, ROOM.back, ROOM.x1, ROOM.back, ROOM.top);
    if (ex < ROOM.x1) sp.wall(sideWall('right', 14), ROOM.x1, ROOM.back, ROOM.x1, ROOM.front, ROOM.top);
    if (ez > ROOM.front) sp.wall(frontWall(), ROOM.x1, ROOM.front, ROOM.x0, ROOM.front, ROOM.top);
    if (ex > ROOM.x0) sp.wall(sideWall('left', 33), ROOM.x0, ROOM.front, ROOM.x0, ROOM.back, ROOM.top);
    for (const z of [520, 220, -80, -380, -680].sort((a, b) => sp.v(800, b)[1] - sp.v(800, a)[1])) box(sp, ROOM.x0, ROOM.x1, 790, 830, z, z + 34, '#5a3c20', '#3a2412', '#3a2412');
    // The mat they sit on.
    if (!sp.edgeOn) { sp.face([[330, 1, -230], [1270, 1, -230], [1270, 1, 330], [330, 1, 330]], '#8f3a2a', 5); sp.face([[366, 1, -200], [1234, 1, -200], [1234, 1, 300], [366, 1, 300]], '#c08a48'); for (let i = 0; i < 9; i++) sp.face([[380 + i * 98, 2, 262], [428 + i * 98, 2, 236], [476 + i * 98, 2, 262], [428 + i * 98, 2, 290]], i % 2 ? '#8f3a2a' : '#2f6b57'); }
    const things: [number, number, () => void][] = [
      [1335, 520, () => kalan(sp, t, f)],
      [40, 420, () => { jar(sp, 40, 470); jar(sp, 0, 340); }],
      [1600, 40, () => { for (let r = 0; r < 4; r++) for (let i = 0; i < 5 - r; i++) sp.plane(40, (c) => { disc(c, 1540 + i * 44 + r * 22, -24 - r * 38, 24, INK); disc(c, 1540 + i * 44 + r * 22, -24 - r * 38, 20, '#8a5a34'); disc(c, 1540 + i * 44 + r * 22, -24 - r * 38, 9, '#c99a62'); }, 1628); }],
    ];
    things.map((q) => ({ d: sp.v(q[0], q[1])[1], draw: q[2] })).filter((q) => q.d > 40).sort((a, b) => b.d - a.d).forEach((q) => { ctx.globalAlpha = clamp((q.d - 40) / 120); q.draw(); ctx.globalAlpha = 1; });
    lit(ctx, () => {
      const spot = (X: number, h: number, z: number, r: number, c: string, a: number) => { if (sp.beyond(X, z, -l.D * 0.4)) { const [x, y] = sp.p(X, h, z); glow(ctx, x, y, r, c, a); } };
      spot(1335, 120, 440, 760 * f, '255,124,44', 0.42); spot(310, 300, ROOM.back, 520, '255,130,60', 0.3); spot(800, 420, 60, 620, '255,184,96', 0.2);
    });
  }, s.view);
}
export const kitchenPlace: Painter = {
  back: room,
  front(s) { onStage(s.ctx, s.cam, lensOf(s), (sp) => hapag(sp, s.time, s.spec.meal ?? {}), s.view); },
};
