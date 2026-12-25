import { heaven, hour } from './skyline';
import type { BackdropId } from '../types/episode';
import { LENSES, Space, onStage, type Lens } from './CameraStage';
import { H, TAU, W, clamp, ramp, rng } from './math';
import { brush, disc, glow, okir, poly, stroke, tongsArt, vgrad, withDepth, type Ctx } from './paint';
import { L, R, basalt, coralBridge, flick, house, invertedTemple, smokePlume, type Painter, type Shot } from './scenery';

/**
 * PLACES BUILT IN PERSPECTIVE
 * These sets are solid: the same walls, floor and furniture are projected
 * through whatever lens the shot uses. World units: x across, h up, z away
 * from the actors' line.
 */
export const lensOf = (s: Shot): Lens => s.lens ?? LENSES.wide_establishing;
export type RGB = [number, number, number];
export const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const css = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
export const lit = (ctx: Ctx, fn: () => void) => { ctx.globalCompositeOperation = 'lighter'; fn(); ctx.globalCompositeOperation = 'source-over'; };

const bitmaps = new Map<string, HTMLCanvasElement>();
/** Art painted once. `blur` softens it for good, so a foreground out of focus costs nothing per frame. */
export function bitmap(key: string, w: number, h: number, draw: (c: Ctx) => void, blur = 0) {
  let b = bitmaps.get(key);
  if (!b) {
    b = document.createElement('canvas');
    b.width = w; b.height = h;
    const c = b.getContext('2d')!;
    if (blur) c.filter = `blur(${blur}px)`;
    draw(c);
    bitmaps.set(key, b);
  }
  return b;
}
/** A floor of irregular slabs, darker with distance. `sheen` is light lying along wet or polished stone. */
export function slabs(sp: Space, o: { x0: number; x1: number; z0: number; z1: number; w: number; d: number; near: RGB; far: RGB; seed: number; joint: string; sheen?: RGB; lightX?: number }) {
  if (sp.edgeOn) return;
  sp.face([[o.x0, 0, o.z0], [o.x1, 0, o.z0], [o.x1, 0, o.z1], [o.x0, 0, o.z1]], o.joint);
  const r = rng(o.seed);
  // Slabs of one shade go down together: far fewer strokes for the same floor.
  const tones = new Map<string, [number, number][][]>();
  let row = 0;
  for (let z = o.z1 - o.d; z >= o.z0 - 1; z -= o.d, row++) {
    const k = clamp((z - o.z0) / (o.z1 - o.z0));
    for (let x = o.x0 - (row % 2) * o.w * 0.5; x < o.x1; x += o.w) {
      const v = r();
      const j = r() * 0.2;
      if (!sp.inFrame(x + o.w / 2, z + o.d / 2, o.w * 0.7)) continue;
      let c = mix(o.near, o.far, Math.pow(k, 0.7));
      if (o.sheen) c = mix(c, o.sheen, Math.max(0, 0.42 - Math.abs(x + o.w / 2 - (o.lightX ?? 800)) / 2600) * (0.35 + v * 0.65));
      const g = 5;
      const shade = css(mix(c, [0, 0, 0], v * 0.34).map((q) => Math.round(q / 5) * 5) as RGB);
      const slab: [number, number, number][] = [[x + g, 0, z + g], [x + o.w - g, 0, z + g], [x + o.w - g - o.w * j * 0.2, 0, z + o.d - g], [x + g + o.w * j * 0.3, 0, z + o.d - g]];
      if (slab.some(([a, , b]) => sp.v(a, b)[1] < -sp.lens.D * 0.7)) { sp.face(slab, shade); continue; }
      const list = tones.get(shade) ?? [];
      if (!list.length) tones.set(shade, list);
      list.push(slab.map((q) => sp.p(...q)));
    }
  }
  tones.forEach((list, shade) => {
    sp.ctx.beginPath();
    for (const q of list) { q.forEach((p, i) => (i ? sp.ctx.lineTo(...p) : sp.ctx.moveTo(...p))); sp.ctx.closePath(); }
    sp.ctx.fillStyle = shade;
    sp.ctx.fill();
  });
}
const INK = '#070406';
/** A solid block: only the sides that face the lens are drawn, each with an ink edge. */
export function box(sp: Space, x0: number, x1: number, h0: number, h1: number, z0: number, z1: number, front: string, side: string, top: string, ink = 5) {
  const sides: [number, number, number, number, string][] = [[x0, z0, x1, z0, front], [x1, z0, x1, z1, side], [x1, z1, x0, z1, front], [x0, z1, x0, z0, side]];
  const [ex, ez] = sp.eye;
  const above = sp.lens.hy < 850 - h1;
  if (above) sp.face([[x0, h1, z0], [x1, h1, z0], [x1, h1, z1], [x0, h1, z1]], top, ink);
  else if (h0 > 40) sp.face([[x0, h0, z0], [x1, h0, z0], [x1, h0, z1], [x0, h0, z1]], side);
  for (const [ax, az, bx, bz, c] of sides) if ((bx - ax) * (ez - az) - (bz - az) * (ex - ax) < 0) sp.face([[ax, h0, az], [bx, h0, bz], [bx, h1, bz], [ax, h1, az]], c, ink);
}
/** Which side of a line of wall the lens is on decides whether the wall is in the picture at all. */
const inside = (sp: Space, wall: 'back' | 'front' | 'left' | 'right') => { const [x, z] = sp.eye; return wall === 'back' ? z < ROOM.back : wall === 'front' ? z > ROOM.front : wall === 'left' ? x > ROOM.x0 : x < ROOM.x1; };

/* ------------------------------------------------------------- the forge --- */
/** A hall, not a room: the working end is on the right, and the rest is floor. */
const ROOM = { x0: -2100, x1: 1920, back: 980, front: -1350, top: 1750 };
/** Things on the walls were drawn for a man's height, and hang at it. */
const UP = ROOM.top - 900;
const WIDE = ROOM.x1 - ROOM.x0;
const AMBER: RGB = [255, 104, 32];
const COLD: RGB = [120, 190, 255];
const DEPTH = ROOM.back - ROOM.front;

/** Stone or timber laid flat and then drawn over in ink, the way a woodblock is. */
function masonry(c: Ctx, w: number, seed: number, tone: RGB, row = 74) {
  c.fillStyle = '#080506'; c.fillRect(0, 0, w, ROOM.top);
  const r = rng(seed);
  for (let y = 0, i = 0; y < ROOM.top; y += row, i++) for (let x = -(i % 2) * 70; x < w;) {
    const q = 110 + r() * 120; const v = 0.72 + r() * 0.5;
    c.fillStyle = css([tone[0] * v, tone[1] * v, tone[2] * v]); c.fillRect(x + 3, y + 3, q - 5, row - 5);
    c.fillStyle = 'rgba(255,196,140,.09)'; c.fillRect(x + 4, y + 4, q - 8, 5);
    if (r() > 0.55) for (let k = 0; k < 4; k++) stroke(c, x + q - 14 - k * 9, y + row - 8, x + q - 4 - k * 5, y + row * 0.5 + k * 6, 3, 'rgba(6,3,5,.6)', k + x);
    if (r() > 0.4) stroke(c, x, y + 2, x + q, y + 2, 7, INK, x + y);
    if (r() > 0.4) stroke(c, x + q, y, x + q, y + row, 6, INK, x - y);
    x += q;
  }
}
const planks = (c: Ctx, w: number, seed: number, tone: RGB) => {
  c.fillStyle = '#080506'; c.fillRect(0, 0, w, ROOM.top);
  const r = rng(seed);
  for (let x = 0; x < w;) {
    const q = 70 + r() * 60; const v = 0.7 + r() * 0.5;
    c.fillStyle = css([tone[0] * v, tone[1] * v, tone[2] * v]); c.fillRect(x + 2, 0, q - 3, ROOM.top);
    for (let k = 0; k < 3; k++) { const gx = x + 12 + r() * (q - 24); stroke(c, gx, r() * 300, gx + 6, 400 + r() * 480, 2.6, 'rgba(6,3,5,.65)', gx); }
    stroke(c, x, 0, x + 2, ROOM.top, 7, INK, x);
    x += q;
  }
};
const post = (c: Ctx, x: number, w = 46, tone = '#1d110f') => { c.fillStyle = tone; c.fillRect(x, 0, w, ROOM.top); c.fillStyle = 'rgba(255,170,100,.16)'; c.fillRect(x + 4, 0, 5, ROOM.top); stroke(c, x, 0, x, ROOM.top, 9); stroke(c, x + w, 0, x + w, ROOM.top, 9); };

/** 0 degrees: brick, the tool rack, and the hole for the doors. */
const brickWall = () => bitmap('forge-wall', ROOM.x1 - ROOM.x0, ROOM.top, (c) => {
  masonry(c, WIDE, 66, [44, 25, 26]);
  for (const x of [120, 780, 1440]) post(c, x, 60);
  c.translate(-320 - ROOM.x0, UP);
  c.fillStyle = '#070405'; c.fillRect(1060, 420, 330, 14);
  for (let i = 0; i < 7; i++) {
    const x = 1084 + i * 44; c.fillStyle = '#0a0708'; c.fillRect(x, 430, 7, 110 + (i % 3) * 24);
    if (i % 3 === 0) { c.fillStyle = '#4a3c40'; c.fillRect(x - 17, 536, 41, 24); } else if (i % 3 === 1) poly(c, [[x - 6, 560], [x + 13, 560], [x + 9, 640], [x - 2, 640]], '#4a3c40'); else { c.strokeStyle = '#4a3c40'; c.lineWidth = 6; c.beginPath(); c.arc(x + 3, 604, 15, 0.6, 5.6); c.stroke(); }
  }
});
/** 90 degrees: the bellows wall. Two great lungs of hide, ducts, ingots cooling on a shelf, sacks of charcoal. */
const bellowsWall = () => bitmap('forge-bellows', DEPTH, ROOM.top, (c) => {
  planks(c, DEPTH, 12, [74, 38, 24]);
  for (const x of [20, 640, 1180, 1960, 2580]) post(c, x);
  c.translate(0, UP);
  for (const x of [760, 1010]) {
    // Ribbed hide lungs standing taller than a man.
    c.beginPath(); c.moveTo(x, 900); c.bezierCurveTo(x - 50, 640, x - 30, 430, x + 90, 380); c.bezierCurveTo(x + 220, 430, x + 240, 640, x + 190, 900); c.closePath(); c.fillStyle = '#6b2f1c'; c.fill(); c.strokeStyle = INK; c.lineWidth = 12; c.stroke();
    for (let i = 0; i < 7; i++) brush(c, Array.from({ length: 9 }, (_, k) => { const u = k / 8; return [x - 24 + u * 232, 470 + i * 62 + Math.sin(u * Math.PI) * 26]; }), 11, INK, i);
    for (let i = 0; i < 6; i++) brush(c, Array.from({ length: 7 }, (_, k) => { const u = k / 6; return [x + 4 + u * 110, 496 + i * 62 + Math.sin(u * 2) * 20]; }), 5, '#b7582c', i);
    c.fillStyle = '#1b1012'; c.fillRect(x + 60, 200, 60, 190); stroke(c, x + 60, 200, x + 60, 390, 8); stroke(c, x + 120, 200, x + 120, 390, 8);
  }
  c.fillStyle = '#1b1012'; c.fillRect(0, 170, 1200, 64); stroke(c, 0, 170, 1200, 170, 10); stroke(c, 0, 234, 1200, 234, 12);
  for (const y of [400, 560]) { c.fillStyle = '#150c0b'; c.fillRect(2070, y, 440, 20); stroke(c, 2060, y + 20, 2520, y + 20, 9); for (let i = 0; i < 7; i++) { const x = 2086 + i * 60; poly(c, [[x, y], [x + 8, y - 34], [x + 40, y - 34], [x + 50, y]], i % 3 ? '#5a4d55' : '#d9561f'); stroke(c, x, y - 1, x + 8, y - 34, 5); stroke(c, x + 50, y, x + 40, y - 34, 6); } }
  for (let i = 0; i < 4; i++) { const x = 2060 + i * 112; c.beginPath(); c.moveTo(x, 900); c.bezierCurveTo(x - 26, 800, x + 6, 720, x + 44, 716); c.bezierCurveTo(x + 110, 720, x + 130, 810, x + 108, 900); c.fillStyle = '#4a3426'; c.fill(); c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); }
});
/** Where the high arches stand, along the wall that looks out on the mountain. */
const ARCHES = [-1720, -960, -200];
const ARCH = { w: 600, sill: 130, h: 1480 };
function archway(c: Ctx, x: number) {
  const { w, sill, h } = ARCH; const top = ROOM.top - h; const foot = ROOM.top - sill;
  const shape = (g: number) => { c.beginPath(); c.moveTo(x - w / 2 - g, foot + g); c.lineTo(x - w / 2 - g, top + 380); c.quadraticCurveTo(x - w / 2 - g, top + 110, x, top - g); c.quadraticCurveTo(x + w / 2 + g, top + 110, x + w / 2 + g, top + 380); c.lineTo(x + w / 2 + g, foot + g); c.closePath(); };
  shape(46); c.fillStyle = '#1a1016'; c.fill(); c.strokeStyle = INK; c.lineWidth = 12; c.stroke();
  shape(24); c.strokeStyle = '#6b3520'; c.lineWidth = 9; c.stroke();
  c.save(); c.globalCompositeOperation = 'destination-out'; shape(0); c.fill(); c.restore();
  shape(0); c.strokeStyle = INK; c.lineWidth = 14; c.stroke();
  // Okir in the head of the arch, two slender mullions, a rail.
  c.save(); shape(0); c.clip();
  for (const k of [-1, 1]) { okir(c, x + k * 50, top + 290, k < 0 ? -2.3 : -0.84, 300, k < 0 ? 1 : -1, ['#1a1016'], 0, 0); c.fillStyle = '#160d12'; c.fillRect(x + k * 104 - 9, top + 280, 18, h); }
  c.fillStyle = '#160d12'; c.fillRect(x - w / 2, top + 350, w, 22); c.fillRect(x - w / 2, foot - 22, w, 22); c.restore();
}
/** 180 degrees: the wall with the round window, and every blade Daki never sold. */
const MOON = { x: 1120, h: 520, r: 230 };
const moonWall = (night: boolean) => bitmap(`forge-moon${night}`, ROOM.x1 - ROOM.x0, ROOM.top, (c) => {
  planks(c, WIDE, 31, [34, 34, 48]);
  for (const x of [80, 640, 1554]) post(c, x, 52, '#14121b');
  // The empty end of the hall stands open to the mountain, through arches as high as a house.
  for (const x of ARCHES) archway(c, ROOM.x1 - x);
  c.translate(0, UP);
  const y = 900 - MOON.h;
  const g = c.createRadialGradient(MOON.x, y, 20, MOON.x, y, MOON.r);
  (night ? [[0, '#e8f0ff'], [0.35, '#9fb6e2'], [1, '#3d5188']] : [[0, '#fff0c4'], [0.4, '#f59a48'], [1, '#a53a22']]).forEach(([o, q]) => g.addColorStop(o as number, q as string));
  c.fillStyle = g; c.beginPath(); c.arc(MOON.x, y, MOON.r, 0, TAU); c.fill();
  // Okir lattice across the glass.
  c.save(); c.beginPath(); c.arc(MOON.x, y, MOON.r, 0, TAU); c.clip();
  for (let i = 0; i < 6; i++) okir(c, MOON.x, y, (i / 6) * TAU, 250, i % 2 ? 1 : -1, ['#17101a'], 0, 0);
  for (const k of [-1, 0, 1]) { stroke(c, MOON.x + k * 130, y - 240, MOON.x + k * 130, y + 240, 13, '#17101a', k); }
  c.restore();
  c.strokeStyle = '#1a1016'; c.lineWidth = 36; c.beginPath(); c.arc(MOON.x, y, MOON.r + 12, 0, TAU); c.stroke();
  c.strokeStyle = INK; c.lineWidth = 8; for (const q of [-8, 32]) { c.beginPath(); c.arc(MOON.x, y, MOON.r + q, 0, TAU); c.stroke(); }
  // Hanging blades: kampilan, barong, kris.
  for (const base of [190, 1660]) {
    c.fillStyle = '#0c090f'; c.fillRect(base - 30, 236, 440, 20);
    for (let i = 0; i < 6; i++) {
      const x = base + i * 70; const l = 250 + (i * 71) % 130;
      c.fillStyle = '#2a1a16'; c.fillRect(x - 6, 256, 14, 66);
      const edge = Array.from({ length: 9 }, (_, k) => [x + 16 + (i % 3 === 1 ? Math.sin(k * 1.7) * 9 : k * 1.6), 322 + (l * k) / 8]);
      poly(c, [[x - 10, 322], ...edge, [x + 4, 322 + l + 26]], i % 2 ? '#6d7690' : '#8b93aa'); brush(c, [[x - 10, 322], [x - 3, 322 + l / 2], [x + 4, 322 + l + 26]], 7); brush(c, edge, 5, '#e6ecff', i);
    }
  }
  c.fillStyle = '#0f0c13'; c.fillRect(760, 812, 700, 88); stroke(c, 750, 812, 1470, 812, 12);
});
/** -90 degrees: screens of capiz shell glowing like honeycomb, and the ancestors' altar. */
const shellWall = (night: boolean) => bitmap(`forge-shell${night}`, DEPTH, ROOM.top, (c) => {
  planks(c, DEPTH, 47, [54, 26, 26]);
  c.translate(-960 - ROOM.front, UP);
  const r = rng(8);
  for (const x0 of [90, 560, 1390]) {
    const n = 7; const s = 58;
    for (let i = 0; i < n; i++) for (let j = 0; j < 9; j++) {
      const v = 0.62 + r() * 0.38;
      c.fillStyle = night ? css([132 * v, 158 * v, 205 * v]) : css([216 * v, 146 * v, 78 * v]);
      c.fillRect(x0 + i * s, 230 + j * s, s, s);
      c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 2; c.beginPath(); c.arc(x0 + i * s + s / 2, 230 + j * s + s * 0.7, s * 0.4, 3.5, 5.9); c.stroke();
    }
    for (let i = 0; i <= n; i++) stroke(c, x0 + i * s, 226, x0 + i * s, 756, i % n ? 8 : 22, '#160b0b', i);
    for (let j = 0; j <= 9; j++) stroke(c, x0 - 8, 230 + j * s, x0 + n * s + 8, 230 + j * s, j % 9 ? 8 : 22, '#160b0b', j);
  }
  for (const x of [20, 510, 988, 1340, 1830]) post(c, x, 40);
  // The altar: carved ancestors, brass, woven cloth.
  c.fillStyle = '#8c1f22'; c.fillRect(1050, 300, 270, 420);
  for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#d9a13c' : '#150b10'; for (let k = 0; k < 9; k++) poly(c, [[1050 + k * 30, 316 + i * 60], [1065 + k * 30, 300 + i * 60], [1080 + k * 30, 316 + i * 60], [1065 + k * 30, 332 + i * 60]]), c.fill(); }
  stroke(c, 1050, 300, 1050, 720, 9); stroke(c, 1320, 300, 1320, 720, 9);
  c.fillStyle = '#2c1712'; c.fillRect(1030, 700, 310, 200); stroke(c, 1020, 700, 1350, 700, 14); okir(c, 1060, 830, -0.2, 130, 1, ['#8a4a22'], 4, 0); okir(c, 1310, 830, Math.PI + 0.2, 130, -1, ['#8a4a22'], 4, 0);
  for (const [x, h] of [[1090, 150], [1185, 210], [1280, 150]]) { poly(c, [[x - 26, 700], [x - 30, 700 - h * 0.55], [x - 16, 700 - h * 0.62], [x - 20, 700 - h * 0.9], [x, 700 - h], [x + 20, 700 - h * 0.9], [x + 16, 700 - h * 0.62], [x + 30, 700 - h * 0.55], [x + 26, 700]], '#3d231a'); brush(c, [[x + 26, 700], [x + 30, 700 - h * 0.55], [x + 16, 700 - h * 0.62], [x + 20, 700 - h * 0.9], [x, 700 - h]], 8); c.fillStyle = '#ffce73'; c.fillRect(x - 11, 700 - h * 0.8, 7, 4); c.fillRect(x + 5, 700 - h * 0.8, 7, 4); }
});

/** The cloth over the doorway between forge and kusina. It hangs on both sides of the wall. */
export function cloth(c: Ctx, x: number, y: number) {
  c.fillStyle = '#5a3a1c'; c.fillRect(x - 14, y - 4, 312, 16); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(x - 14, y - 4, 312, 16);
  for (let i = 0; i < 5; i++) {
    const q = x + i * 57; const l = 78 + (i % 2) * 20;
    poly(c, [[q, y + 12], [q + 56, y + 12], [q + 51, y + l], [q + 28, y + l + 14], [q + 5, y + l]], i % 2 ? '#9c2822' : '#d0913a'); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
    poly(c, [[q + 28, y + 28], [q + 40, y + 44], [q + 28, y + 60], [q + 16, y + 44]], i % 2 ? '#e0a94a' : '#7c1f1c');
  }
}
/** The way into the kusina: woven wall, the stove's glow, the end of the table. */
const kusinaDoor = () => bitmap('forge-kusina-door', 330, 800, (c) => {
  c.fillStyle = INK; c.fillRect(0, 0, 330, 800); c.translate(0, 100); c.save(); c.beginPath(); c.rect(22, -78, 284, 778); c.clip();
  for (let y = -84, r = 0; y < 580; y += 28, r++) for (let x = 22, i = 0; x < 310; x += 28, i++) { const v = ((i + r) % 2 ? 1 : 0.8) * (0.86 + 0.1 * Math.sin(x * 3 + y)); c.fillStyle = css([196 * v, 124 * v, 62 * v]); c.fillRect(x + 1, y + 1, 26, 26); }
  c.fillStyle = vgrad(c, 580, 700, [[0, '#6b3a1e'], [1, '#c98a4a']]); c.fillRect(22, 580, 284, 120);
  c.fillStyle = INK; c.fillRect(60, 268, 200, 10); for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(86 + i * 48, 250, 19, 20, 0, 0, TAU); c.fillStyle = i % 2 ? '#6b3423' : '#3d2a2a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
  poly(c, [[150, 580], [150, 440], [310, 440], [310, 580]], '#8a4e34'); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); poly(c, [[190, 580], [190, 510], [228, 470], [266, 510], [266, 580]], '#ffb04a');
  poly(c, [[22, 604], [140, 604], [140, 624], [22, 624]], '#a3683c'); c.stroke(); poly(c, [[112, 624], [128, 624], [128, 676], [112, 676]], '#4a2917'); c.stroke();
  glow(c, 200, 470, 330, '255,186,96', 0.55); c.restore(); cloth(c, 22, -78);
});
/**
 * From in here the kusina is a small house of its own: bamboo and split-cane walls on short stilts of stone, a nipa eave,
 * a lamp, garlic and chillies drying. Nothing about it is like the iron doors in the brick, and it stands across the hall from them.
 */
const HUT = { w: 860, h: 1000 };
const kusinaFront = () => bitmap('forge-kusina-front', HUT.w, HUT.h, (c) => {
  const m = HUT.w / 2; const foot = HUT.h;
  for (let y = 250, r = 0; y < foot - 40; y += 30, r++) for (let x = 60, i = 0; x < 800; x += 30, i++) { const v = ((i + r) % 2 ? 1 : 0.8) * (0.62 + 0.38 * ((y - 250) / 710)); c.fillStyle = css([172 * v, 116 * v, 62 * v]); c.fillRect(x + 1, y + 1, 28, 28); }
  c.fillStyle = '#4a3a34'; c.fillRect(50, foot - 44, 760, 44); for (let x = 50; x < 810; x += 84) stroke(c, x, foot - 44, x + 4, foot, 6, INK, x); stroke(c, 46, foot - 44, 814, foot - 44, 8);
  const pole = (x: number, y0: number, y1: number, w = 34) => { c.fillStyle = '#8a6631'; c.fillRect(x, y0, w, y1 - y0); c.fillStyle = 'rgba(255,226,150,.4)'; c.fillRect(x + 6, y0, 6, y1 - y0); for (let y = y0 + 60; y < y1; y += 120) stroke(c, x - 3, y, x + w + 3, y, 7, INK, y); stroke(c, x, y0, x, y1, 7); stroke(c, x + w, y0, x + w, y1, 7); };
  pole(44, 230, foot); pole(782, 230, foot); pole(m - 206, 230, foot, 28); pole(m + 178, 230, foot, 28);
  // A window propped open with a stick.
  c.fillStyle = INK; c.fillRect(100, 470, 104, 190); c.fillStyle = vgrad(c, 470, 660, [[0, '#ffcf7a'], [1, '#d9772e']]); c.fillRect(110, 480, 84, 170); stroke(c, 152, 480, 152, 650, 8); poly(c, [[92, 470], [212, 470], [226, 410], [78, 410]], '#6d4a22'); c.strokeStyle = INK; c.lineWidth = 7; c.stroke();
  // Garlic and chillies, and a jar with a ladle.
  for (let i = 0; i < 8; i++) { disc(c, 684 + (i % 2 ? 12 : -12), 420 + i * 17, 16, INK); disc(c, 684 + (i % 2 ? 12 : -12), 419 + i * 17, 12, '#efe3cc'); } for (let i = 0; i < 9; i++) poly(c, [[742, 410 + i * 13], [742 + (i % 2 ? 32 : -32), 430 + i * 13], [742, 428 + i * 13]], '#cc3420');
  c.beginPath(); c.moveTo(660, foot - 44); c.bezierCurveTo(610, foot - 110, 630, foot - 210, 680, foot - 226); c.lineTo(742, foot - 226); c.bezierCurveTo(796, foot - 210, 812, foot - 110, 764, foot - 44); c.closePath(); c.fillStyle = '#7d3f2a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); okir(c, 672, foot - 120, -0.3, 96, 1, ['#d09048'], 0, 0);
  c.drawImage(kusinaDoor(), m - 165, foot - 800);
  // The nipa eave, layer on layer.
  for (let k = 3; k >= 0; k--) { const y = 60 + k * 62; const x = 60 - k * 18; const pts: number[][] = [[x + 40, y - 40], [HUT.w - x - 40, y - 40]]; for (let i = 0; i <= 26; i++) pts.push([HUT.w - x - ((HUT.w - 2 * x) * i) / 26, y + 58 + (i % 2) * 30 + ((i * 7) % 5) * 3]); poly(c, pts, k % 2 ? '#a67a38' : '#8a6029'); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); for (let i = 1; i < 26; i++) { const q = x + ((HUT.w - 2 * x) * i) / 26; stroke(c, q, y - 30, q - 3, y + 60, 3, 'rgba(40,20,8,.6)', i); } }
  c.fillStyle = '#6d4a22'; c.fillRect(80, 4, HUT.w - 160, 26); stroke(c, 76, 30, HUT.w - 76, 30, 8); stroke(c, 76, 4, HUT.w - 76, 4, 8);
  // A capiz lamp by the door.
  stroke(c, m + 236, 330, m + 236, 392, 5); poly(c, [[m + 236, 390], [m + 268, 424], [m + 236, 466], [m + 204, 424]], '#ffe2a0'); c.strokeStyle = INK; c.lineWidth = 7; c.stroke();
});
/** Everything in the room is drawn from these places, so all angles agree. */
const FURNACE = { x: 1410, z: 560 };
const DOOR = { x0: 560, x1: 940, h: 520 };
const KUSINA = { x: ROOM.x1, z: -600 };
const WINDOW = { x0: 60, x1: 320, h0: 300, h1: 560 };
const BARREL = { x: 440, z: 270 };
const TROUGH = { x: 90, z: 330 };

function doors(sp: Space, t: number, open: number, night: boolean) {
  const { ctx } = sp;
  if (open) {
    sp.plane(ROOM.back + 40, (c) => {
      c.fillStyle = vgrad(c, -DOOR.h, 0, night ? [[0, '#0a0d16'], [1, '#39404f']] : [[0, '#6b2412'], [0.6, '#e0732c'], [1, '#ffd391']]);
      c.fillRect(DOOR.x0 - 80, -DOOR.h - 40, DOOR.x1 - DOOR.x0 + 160, DOOR.h + 40);
      if (night) for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(200,198,208,${0.14 + (i % 4) * 0.1})`; c.fillRect(DOOR.x1 + 60 - ((i * 97 + t * (0.7 + (i % 5) * 0.1)) % 520), -((i * 149) % DOOR.h), 52, 3); }
      else lit(c, () => glow(c, 750, -200, 380, '255,220,160', 0.7));
    });
  }
  const span: [number, number][] = [[ROOM.x0, DOOR.x0], [DOOR.x1, ROOM.x1]];
  const art = brickWall();
  // Brick either side of the doorway, and above it.
  for (const [a, b] of span) sp.wall(part(art, a - ROOM.x0, 0, b - a, ROOM.top, `brick${a}`), a, ROOM.back, b, ROOM.back, ROOM.top, 12);
  sp.panel(750, ROOM.back, (c) => {
    c.drawImage(art, DOOR.x0 - ROOM.x0, 0, DOOR.x1 - DOOR.x0, ROOM.top - DOOR.h, DOOR.x0 - 750 - 2, -ROOM.top, DOOR.x1 - DOOR.x0 + 4, ROOM.top - DOOR.h);
    c.translate(-750, 0);
    c.fillStyle = '#0a0607'; c.fillRect(DOOR.x0 - 34, -DOOR.h - 44, DOOR.x1 - DOOR.x0 + 68, 46); c.fillRect(DOOR.x0 - 34, -DOOR.h, 34, DOOR.h); c.fillRect(DOOR.x1, -DOOR.h, 34, DOOR.h);
    for (let i = 0; i < 6; i++) okir(c, DOOR.x0 + 6 + i * 64, -DOOR.h - 14, -0.2, 56, 1, ['#a35a2a'], 0, 0);
  });
  sp.panel(190, ROOM.back, (c) => {
    c.translate(-190, 0);
    c.fillStyle = '#080506'; c.fillRect(WINDOW.x0 - 16, -WINDOW.h1 - 16, 292, 292);
    c.fillStyle = night ? '#26304a' : '#b04a20'; c.fillRect(WINDOW.x0, -WINDOW.h1, 260, 260);
    for (let i = 0; i < 7; i++) { c.fillStyle = '#150d0c'; c.fillRect(WINDOW.x0 - 4, -WINDOW.h1 + 4 + i * 37, 268, 22); }
    c.fillStyle = '#0c0708'; c.fillRect(184, -WINDOW.h1, 13, 260);
  });
  [-1, 1].forEach((side) => {
    // Real leaves on real hinges, swinging in towards the lens.
    const hinge = side < 0 ? DOOR.x0 : DOOR.x1;
    const w = (DOOR.x1 - DOOR.x0) / 2;
    const a = open * 1.75 + (open > 0 && open < 1 ? 0 : open * 0.05 * Math.sin(t * 0.002));
    const x = hinge - side * Math.cos(a) * w;
    const z = ROOM.back - Math.sin(a) * w;
    sp.face([[hinge, 0, ROOM.back], [x, 0, z], [x, DOOR.h, z], [hinge, DOOR.h, ROOM.back]], open > 0.5 ? '#2a1611' : '#3a2018', 6);
    for (const h of [120, 380]) sp.face([[hinge, h, ROOM.back], [x, h, z], [x, h + 26, z], [hinge, h + 26, ROOM.back]], '#5c5158', 3);
    sp.face([[x, 0, z], [x + side * 10, 0, z], [x + side * 10, DOOR.h, z], [x, DOOR.h, z]], '#0c0605');
  });
  // Light thrown in across the floor.
  if (open && !sp.edgeOn) lit(ctx, () => { const g = ctx.createLinearGradient(0, sp.p(750, 0, ROOM.back)[1], 0, sp.p(750, 0, -100)[1]); g.addColorStop(0, night ? `rgba(130,150,200,${0.34 * open})` : `rgba(255,150,70,${0.55 * open})`); g.addColorStop(1, 'rgba(0,0,0,0)'); sp.face([[DOOR.x0, 0, ROOM.back], [DOOR.x1, 0, ROOM.back], [DOOR.x1 + 300, 0, -100], [DOOR.x0 - 300, 0, -100]], g); });
}
/** A piece of a painted wall as a picture of its own. */
const part = (img: HTMLCanvasElement, x: number, y: number, w: number, h: number, key: string) => bitmap(key, w, h, (c) => c.drawImage(img, x, y, w, h, 0, 0, w, h));

/** A whole tree, dressed and carved, holding up the roof. */
function trunk(sp: Space, x: number, z: number) {
  const art = bitmap('forge-trunk', 200, ROOM.top, (c) => {
    c.fillStyle = '#2a1713'; c.fillRect(24, 0, 152, ROOM.top); c.fillStyle = '#4b2a1d'; c.fillRect(36, 0, 34, ROOM.top); c.fillStyle = '#170c0c'; c.fillRect(132, 0, 44, ROOM.top);
    for (let i = 0; i < 7; i++) stroke(c, 50 + i * 17, i * 40, 46 + i * 18, ROOM.top - i * 30, 3, 'rgba(6,3,5,.6)', i);
    for (const y of [ROOM.top - 760, ROOM.top - 200]) { c.fillStyle = '#7c1f1c'; c.fillRect(20, y, 160, 96); for (let i = 0; i < 4; i++) poly(c, [[20 + i * 40, y + 48], [40 + i * 40, y + 14], [60 + i * 40, y + 48], [40 + i * 40, y + 82]], '#cf8f38'); stroke(c, 18, y, 182, y, 9); stroke(c, 18, y + 96, 182, y + 96, 9); }
    c.fillStyle = '#3a3036'; c.fillRect(6, ROOM.top - 60, 188, 60); stroke(c, 4, ROOM.top - 60, 196, ROOM.top - 60, 9); stroke(c, 24, 0, 24, ROOM.top, 11); stroke(c, 176, 0, 176, ROOM.top, 11);
  });
  sp.plane(z, (c) => c.drawImage(art, x - 100, -ROOM.top), x);
}
/** An iron basket of fire on a stand. */
function brazier(sp: Space, x: number, z: number, t: number, heat: number) {
  sp.plane(z, (c) => {
    c.translate(x, 0); for (const k of [-1, 1]) stroke(c, k * 58, 0, k * 10, -190, 13); poly(c, [[-76, -270], [76, -270], [48, -186], [-48, -186]], '#1d1418'); c.strokeStyle = INK; c.lineWidth = 8; c.stroke(); stroke(c, -80, -270, 80, -270, 14, '#5c3a2a');
    for (let i = 0; i < 6; i++) okir(c, -58 + i * 23, -270, -1.55 + Math.sin(t * 0.005 + i * 2 + x) * 0.2, (120 + (i % 3) * 40 + 20 * Math.sin(t * 0.009 + i)) * heat, i % 2 ? 1 : -1, ['#c22a12', '#ff7a1e', '#ffd566'], 3, i);
    lit(c, () => glow(c, 0, -300, 560 * flick(t, x), '255,120,44', 0.5 * heat));
  }, x);
}

function forgeSet(s: Shot) {
  const { ctx, cam, time: t, elapsed, spec } = s;
  const l = lensOf(s);
  const night = !!spec.night;
  const frost = (spec.frost ?? 0) * (spec.frostAt === undefined ? 1 : ramp(elapsed, spec.frostAt, 3400, 'inOut'));
  const f = flick(t);
  const heat = 1 - frost * 0.68;
  const light = mix(AMBER, COLD, frost);
  const rgb = light.map((v) => v | 0).join(',');
  const open = spec.doorsOpenAt === undefined ? 0 : spec.doorsOpenAt < 0 ? 1 : ramp(elapsed, spec.doorsOpenAt, night ? 900 : 190, 'out');
  const dusk = night ? 1 : clamp(spec.dusk ?? 0.12);
  onStage(ctx, cam, l, (sp) => {
    sp.side = spec.down ?? 0;
    ctx.fillStyle = '#070506'; ctx.fillRect(-4000, -3000, 9600, 6600);
    // Outside the arches: only as much sky as the wall has room for.
    const span = [ROOM.x1, ROOM.x0].map((X) => sp.v(X, ROOM.front)[1]);
    const seen = ARCHES.some((X) => sp.inFrame(X, ROOM.front, 420) && sp.v(X, ROOM.front)[1] > 0);
    if (inside(sp, 'front') && seen) {
      ctx.save();
      if (Math.min(...span) > -l.D * 0.6) { ctx.beginPath(); ([[ROOM.x1, 0], [ROOM.x1, ROOM.top], [ROOM.x0, ROOM.top], [ROOM.x0, 0]] as const).forEach(([X, h], i) => { const q = sp.p(X, h, ROOM.front); if (i) ctx.lineTo(...q); else ctx.moveTo(...q); }); ctx.clip(); }
      heaven(sp, s, dusk); ctx.restore();
    }
    /** Light hanging at a point of the room, if that point is in front of the lens. */
    const spot = (X: number, h: number, z: number, r: number, c: string, a: number) => { if (!sp.beyond(X, z, -l.D * 0.4)) return; const [x, y] = sp.p(X, h, z); glow(ctx, x, y, r, c, a); };
    sp.face([[ROOM.x0, ROOM.top, ROOM.back], [ROOM.x1, ROOM.top, ROOM.back], [ROOM.x1, ROOM.top, ROOM.front], [ROOM.x0, ROOM.top, ROOM.front]], css(mix([58, 28, 24], [26, 18, 30], dusk)));
    slabs(sp, { x0: ROOM.x0, x1: ROOM.x1, z0: ROOM.front, z1: ROOM.back, w: 160, d: 122, near: [46, 31, 32], far: [38, 26, 28], seed: 7, joint: '#0a0607', sheen: mix([168, 70, 32], [70, 110, 150], frost), lightX: 1300 });
    // Seen from outside the shell wall, the brick runs on out of the picture.
    if (!inside(sp, 'left') && inside(sp, 'back')) { slabs(sp, { x0: ROOM.x0 - 2240, x1: ROOM.x0, z0: ROOM.front, z1: ROOM.back, w: 160, d: 122, near: [40, 27, 28], far: [34, 24, 26], seed: 9, joint: '#0a0607', sheen: mix([168, 70, 32], [70, 110, 150], frost), lightX: 1300 }); for (const n of [2, 1]) sp.wall(part(brickWall(), 1120, 0, 1120, ROOM.top, 'brick-on'), ROOM.x0 - 1120 * n, ROOM.back, ROOM.x0 - 1120 * (n - 1), ROOM.back, ROOM.top, 12); }
    if (!inside(sp, 'right') && inside(sp, 'front')) { slabs(sp, { x0: ROOM.x1, x1: ROOM.x1 + 1120, z0: ROOM.front, z1: ROOM.back, w: 160, d: 122, near: [46, 31, 32], far: [38, 26, 28], seed: 11, joint: '#0a0607', sheen: mix([168, 70, 32], [70, 110, 150], frost), lightX: 1300 }); for (const n of [1, 2]) sp.wall(part(moonWall(night), 60, 0, 620, ROOM.top, `moon-on${night}`), ROOM.x1 + 620 * n, ROOM.front, ROOM.x1 + 620 * (n - 1), ROOM.front, ROOM.top, 12); }
    // The four walls. Whichever ones the lens can see.
    if (inside(sp, 'back')) doors(sp, t, open, night);
    if (inside(sp, 'right')) { sp.wall(bellowsWall(), ROOM.x1, ROOM.back, ROOM.x1, ROOM.front, ROOM.top, 130); sp.wall(kusinaFront(), ROOM.x1 - 4, KUSINA.z + HUT.w / 2, ROOM.x1 - 4, KUSINA.z - HUT.w / 2, HUT.h, 60); }
    if (inside(sp, 'front')) sp.wall(moonWall(night), ROOM.x1, ROOM.front, ROOM.x0, ROOM.front, ROOM.top);
    if (inside(sp, 'left')) sp.wall(shellWall(night || dusk > 0.7), ROOM.x0, ROOM.front, ROOM.x0, ROOM.back, ROOM.top, 170);
    const beams = Array.from({ length: 6 }, (_, i) => ROOM.front + 130 + i * 470).sort((a, b) => sp.v(800, b)[1] - sp.v(800, a)[1]);
    for (const z of beams) box(sp, ROOM.x0, ROOM.x1, 1500, 1590, z, z + 70, '#38201a', '#25140f', '#2f1a15');
    // Solid things, furthest first. Whatever stands between the lens and the actors is left out.
    const things: [number, number, () => void][] = [
      [1445, 770, () => furnace(sp, t, f, heat, frost)],
      [BARREL.x, BARREL.z, () => barrel(sp, frost)],
      [250, -640, () => grindstone(sp, t)],
      [1500, -1150, () => { box(sp, 1360, 1640, 0, 120, -1230, -1070, '#2a1a15', '#1b100e', '#3a251d'); sp.plane(-1150, (c) => { for (let i = 0; i < 9; i++) disc(c, 1390 + i * 28, -122 - (i % 3) * 16, 24, i % 2 ? '#0c090b' : '#17120f'); }, 1500); }],
      [-1960, 300, () => { for (const [x, z] of [[-1980, 180], [-1960, 330], [-1990, 480]]) jar(sp, x, z); }],
      ...[-1340, -580, 180].map((x): [number, number, () => void] => [x, -1120, () => trunk(sp, x, -1120)]),
      ...[-1500, -700].map((x): [number, number, () => void] => [x, 860, () => trunk(sp, x, 860)]),
      ...[-1160, -400, 420].map((x): [number, number, () => void] => [x, -1010, () => brazier(sp, x, -1010, t, heat)]),
    ];
    if (spec.anvilAt) { const at = spec.anvilAt; things.push([at[0], at[1], () => standing(sp, at, t, spec.tongs)]); }
    if (spec.trough || spec.tunnelAt !== undefined) things.push([TROUGH.x, TROUGH.z + 90, () => trough(sp, s)]);
    things.map((q) => ({ d: sp.v(q[0], q[1])[1], draw: q[2] })).filter((q) => q.d > 40).sort((a, b) => b.d - a.d).forEach((q) => { ctx.globalAlpha = clamp((q.d - 40) / 120); q.draw(); ctx.globalAlpha = 1; });
    lit(ctx, () => {
      spot(FURNACE.x, 200, FURNACE.z, 980 * f, rgb, (night ? 0.36 : 0.46) * heat);
      if (inside(sp, 'right')) { spot(KUSINA.x, 300, KUSINA.z, 620, '255,186,96', 0.42); spot(KUSINA.x - 40, 560, KUSINA.z - 236, 190, '255,220,150', 0.6); }
      // The whole hall takes the colour of the hour.
      if (inside(sp, 'front')) for (const X of [-1500, -400]) spot(X, 620, ROOM.front + 60, 1500, hour([255, 132, 66], [226, 60, 34], [70, 74, 150], dusk).map((v) => v | 0).join(','), 0.4);
      // What is left of the day comes in through the arches, and lies down along the floor.
      if (inside(sp, 'front')) for (const X of ARCHES) {
        if (!sp.beyond(X, ROOM.front, 200)) continue;
        const c = hour([255, 150, 70], [255, 84, 40], [96, 110, 190], dusk).map((v) => v | 0).join(','); const w = ARCH.w / 2; const lean = 420;
        const g = ctx.createLinearGradient(0, sp.p(X, ARCH.h, ROOM.front)[1], 0, sp.p(X, 0, ROOM.front + 1300)[1]); g.addColorStop(0, `rgba(${c},.34)`); g.addColorStop(1, `rgba(${c},0)`);
        sp.face([[X - w, ARCH.h, ROOM.front], [X + w, ARCH.h, ROOM.front], [X + w + lean, 0, ROOM.front + 1300], [X - w + lean, 0, ROOM.front + 1300]], g);
        if (!sp.edgeOn) sp.face([[X - w, 2, ROOM.front], [X + w, 2, ROOM.front], [X + w + lean, 2, ROOM.front + 1300], [X - w + lean, 2, ROOM.front + 1300]], `rgba(${c},.2)`);
      }
      spot(190, 430, ROOM.back, 300, night ? '120,150,220' : '255,130,60', 0.3);
      if (!sp.edgeOn) sp.ground(FURNACE.x - 240, 200, (c) => glow(c, 0, 0, 820, rgb, 0.36 * f * heat));
      // The round window throws a leaning column of light; the shell screens only breathe.
      if (inside(sp, 'front') && sp.beyond(800, ROOM.front, 0)) {
        const mx = ROOM.x1 - MOON.x;
        const tint = night ? '150,180,255' : '255,160,84';
        spot(mx, MOON.h, ROOM.front, 620, tint, 0.55);
        const [ax, ay] = sp.p(mx + MOON.r, MOON.h, ROOM.front); const [bx] = sp.p(mx - MOON.r, MOON.h, ROOM.front); const r0 = Math.abs(bx - ax) / 2;
        const g = ctx.createLinearGradient(0, ay - r0, 0, 900); g.addColorStop(0, `rgba(${tint},.34)`); g.addColorStop(1, `rgba(${tint},0)`);
        for (let i = 0; i < 4; i++) { const q = ax + (bx - ax) * (0.1 + i * 0.24); const w = r0 * (0.16 + (i % 2) * 0.1); poly(ctx, [[q, ay - r0 * 0.8], [q + w, ay - r0 * 0.8], [q + w * 2.4 + 300, 930], [q - w + 250, 930]], g); }
      }
      if (inside(sp, 'left')) for (const z of [-650, -170, 660]) spot(ROOM.x0, 400, z, 430, night ? '130,160,220' : '255,170,84', 0.34);
      if (inside(sp, 'left')) for (const z of [90, 185, 280]) spot(ROOM.x0 + 20, 250, z + 40, 130 * flick(t, z), '255,196,96', 0.7);
      if (inside(sp, 'right')) { spot(ROOM.x1, 400, 300, 700 * f, rgb, 0.4 * heat); spot(ROOM.x1, 420, -560, 330, '255,110,40', 0.42 * f * heat); }
      if (frost > 0) {
        spot(BARREL.x + 120, 40, BARREL.z, 760, '130,190,255', 0.4 * frost);
        for (let i = 0; i < 9; i++) { const x = ROOM.x0 + ((i * 271 + t * 0.03) % 2200); const [mx, my] = sp.p(x, 30, 40 + (i % 4) * 160); glow(ctx, mx, my, 260, '190,222,255', 0.16 * frost, 0.3); }
      }
    });
    // A gutter of molten iron runs the length of the wall. When the day has gone it is what lights them.
    if (!sp.edgeOn && inside(sp, 'front')) {
      const z = ROOM.front + 110; const a = 0.55 + 0.45 * dusk; const from = ROOM.x0; const to = 700;
      for (let x = from; x < to; x += 200) { if (!sp.inFrame(x + 100, z, 160)) continue; const v = (0.8 + 0.2 * Math.sin(t * 0.002 + x)) * heat; sp.face([[x, 1, z - 34], [x + 201, 1, z - 34], [x + 201, 1, z + 34], [x, 1, z + 34]], '#0a0506'); sp.face([[x, 2, z - 20], [x + 201, 2, z - 20], [x + 201, 2, z + 20], [x, 2, z + 20]], `rgb(255,${(110 + 90 * v) | 0},${(40 + 40 * v) | 0})`); }
      lit(ctx, () => { for (let x = from + 150; x < to; x += 420) if (sp.inFrame(x, z, 400) && sp.beyond(x, z)) { const [gx, gy] = sp.p(x, 30, z); glow(ctx, gx, gy, 430 * flick(t, x), rgb, 0.34 * a * heat, 0.5); } });
    }
    // Frost grows across the slabs as fern scrolls.
    if (frost > 0) for (let i = 0; i < 5; i++) sp.ground(BARREL.x - 160 + i * 190, 60 + (i * 97) % 240, (c) => {
      c.globalAlpha = 0.5 * frost;
      for (let k = 0; k < 5; k++) okir(c, 0, 0, (k / 5) * TAU + i, (150 + (k * 53) % 80) * frost, k % 2 ? 1 : -1, ['#cfeaff', '#8fc4ee'], 0, k);
      c.globalAlpha = 1;
    });
  }, s.view);
}
/** Quench barrel: where the oil froze. */
function barrel(sp: Space, frost: number) {
  sp.plane(BARREL.z, (c) => {
    poly(c, [[BARREL.x - 70, 0], [BARREL.x - 84, -90], [BARREL.x - 72, -176], [BARREL.x + 72, -176], [BARREL.x + 84, -90], [BARREL.x + 70, 0]], '#38221a');
    poly(c, [[BARREL.x + 20, 0], [BARREL.x + 26, -176], [BARREL.x + 72, -176], [BARREL.x + 84, -90], [BARREL.x + 70, 0]], '#55301f');
    for (const y of [-34, -140]) { c.fillStyle = '#5d565f'; c.fillRect(BARREL.x - 80, y, 160, 11); }
    for (const q of [-40, -8, 26]) stroke(c, BARREL.x + q, -4, BARREL.x + q * 1.1, -172, 5, INK, q);
    brush(c, [[BARREL.x - 70, 0], [BARREL.x - 84, -90], [BARREL.x - 72, -176]], 11); brush(c, [[BARREL.x + 70, 0], [BARREL.x + 84, -90], [BARREL.x + 72, -176]], 13);
    c.fillStyle = frost > 0.2 ? '#cfe9fb' : '#0b0708'; c.beginPath(); c.ellipse(BARREL.x, -176, 72, 14, 0, 0, TAU); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
    if (frost > 0.2) for (let i = 0; i < 9; i++) { const q = BARREL.x - 66 + i * 16.5; const h = (34 + (i * 47) % 88) * frost; poly(c, [[q - 9, -174], [q + 9, -174], [q + 2, -174 + h]], i % 2 ? '#e9f7ff' : '#a9d6f6'); stroke(c, q + 9, -174, q + 2, -174 + h, 3, '#1d3a5c', i); const up = (26 + (i * 31) % 44) * frost; poly(c, [[q - 8, -174], [q + 8, -174], [q + (i - 4) * 4, -174 - up]], i % 2 ? '#c6e6fb' : '#f4fbff'); }
  }, BARREL.x);
}
function grindstone(sp: Space, t: number) {
  sp.plane(-640, (c) => {
    c.translate(250, 0);
    poly(c, [[-110, 0], [-60, -170], [-34, -170], [-70, 0]], '#3a231a'); poly(c, [[110, 0], [60, -170], [34, -170], [70, 0]], '#3a231a');
    stroke(c, -110, 0, -60, -170, 9); stroke(c, 110, 0, 60, -170, 9);
    disc(c, 0, -170, 104, INK); disc(c, 0, -170, 96, '#565064'); disc(c, 0, -170, 70, '#6d667c'); disc(c, 0, -170, 14, INK);
    for (let i = 0; i < 5; i++) { const a = i * 1.26 + t * 0.0002; stroke(c, Math.cos(a) * 30, -170 + Math.sin(a) * 30, Math.cos(a) * 84, -170 + Math.sin(a) * 84, 5, '#332d3c', i); }
  }, 250);
}
export function jar(sp: Space, x: number, z: number) {
  sp.plane(z, (c) => {
    c.beginPath(); c.moveTo(x - 34, 0); c.bezierCurveTo(x - 86, -70, x - 70, -150, x - 28, -172); c.lineTo(x + 28, -172); c.bezierCurveTo(x + 70, -150, x + 86, -70, x + 34, 0); c.closePath();
    c.fillStyle = '#5a2f22'; c.fill(); c.strokeStyle = INK; c.lineWidth = 9; c.stroke();
    okir(c, x - 40, -70, -0.3, 86, 1, ['#c07a3a'], 0, 0); c.fillStyle = '#23130f'; c.fillRect(x - 34, -188, 68, 18); stroke(c, x - 34, -170, x + 34, -170, 7);
  }, x);
}
function furnace(sp: Space, t: number, f: number, heat: number, frost: number) {
  const { x, z } = FURNACE;
  box(sp, x - 260, x + 330, 0, 470, z, ROOM.back - 4, '#2c1b1a', '#1d1213', '#3a2420', 8);
  box(sp, x - 130, x + 180, 470, ROOM.top + 60, z + 90, ROOM.back - 4, '#241718', '#160e0f', '#241718', 7);
  // The mouth is in one side of the block, and foreshortens with it.
  if (sp.eye[1] < z) sp.panel(x, z, (c) => {
    c.translate(-x, 0);
    c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 5;
    for (let y = -440; y < 0; y += 56) { c.beginPath(); c.moveTo(x - 260, y); c.lineTo(x + 330, y); c.stroke(); for (let q = x - 230 + ((y / 56) % 2 ? 40 : 0); q < x + 320; q += 96) { c.beginPath(); c.moveTo(q, y); c.lineTo(q, y + 56); c.stroke(); } }
    const mouth = () => { c.beginPath(); c.moveTo(x - 150, -70); c.lineTo(x - 150, -220); c.quadraticCurveTo(x, -400, x + 160, -220); c.lineTo(x + 160, -70); c.closePath(); };
    c.fillStyle = '#050303'; mouth(); c.fill(); c.strokeStyle = '#52301f'; c.lineWidth = 16; c.stroke();
    c.save(); mouth(); c.clip();
    lit(c, () => {
      glow(c, x, -100, 260, '255,84,20', 0.95 * f * heat);
      for (let i = 0; i < 20; i++) { const k = ((t * 0.0011 + i * 0.137) % 1 + 1) % 1; glow(c, x - 130 + ((i * 53) % 265) + Math.sin(t * 0.004 + i) * 9, -90 - k * 200 * heat, 56 * (1 - k * 0.7), frost > 0.5 && i % 2 ? '130,190,255' : i % 3 ? '255,120,30' : '255,206,110', 0.66 * (1 - k) * heat, 1.6); }
    });
    // Tongues of flame, cut like a print.
    for (let i = 0; i < 7; i++) { const w = Math.sin(t * 0.005 + i * 1.9); okir(c, x - 128 + i * 42, -76, -1.5 + w * 0.16, (150 + (i * 47) % 70 + w * 26) * heat, (i + Math.floor(t / 420)) % 2 ? 1 : -1, frost > 0.5 ? ['#2f6ea8', '#8ecbf5', '#eaf8ff'] : ['#c22a12', '#ff7a1e', '#ffd566'], 3, i % 3 ? 2 : 1); }
    const r = rng(3);
    for (let i = 0; i < 44; i++) { const cx = x - 145 + r() * 300; const cy = -104 + r() * 36; const h = (0.5 + 0.5 * Math.sin(t * 0.002 + i * 1.7)) * heat; disc(c, cx, cy, 9 + r() * 10, `rgb(${100 + 155 * h},${22 + 98 * h},${14 + 20 * h})`); disc(c, cx + 3, cy + 4, 6 + r() * 5, '#170a0a'); }
    c.restore();
    // Bellows, breathing.
    const b = Math.sin(t * 0.0021) * 26;
    poly(c, [[x + 350, -120], [x + 520, -230 - b], [x + 530, -40 + b], [x + 350, -70]], '#2a1812');
    c.strokeStyle = '#0a0505'; c.lineWidth = 6;
    for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(x + 350 + i * 36, -124 - i * (22 + b * 0.2)); c.lineTo(x + 350 + i * 36, -66 + i * (6 + b * 0.2)); c.stroke(); }
  });
}
/** Stone water trough. It grinds sideways off the smugglers' tunnel. */
function trough(sp: Space, { elapsed, spec, time }: Shot) {
  const { x, z } = TROUGH;
  const k = spec.tunnelAt === undefined ? 0 : spec.tunnelAt < 0 ? 1 : ramp(elapsed, spec.tunnelAt, 1700, 'inOut');
  if (k > 0) {
    sp.face([[x - 130, 0, z + 20], [x + 170, 0, z + 20], [x + 170, 0, z + 240], [x - 130, 0, z + 240]], '#020102');
    sp.face([[x - 130, 0, z + 240], [x + 170, 0, z + 240], [x + 170, -90, z + 220], [x - 130, -90, z + 220]], '#17110f');
    const [gx, gy] = sp.p(x + 20, 30, z + 130);
    lit(sp.ctx, () => { glow(sp.ctx, gx, gy, 260, '110,190,210', 0.4 * k); for (let i = 0; i < 5; i++) { const u = ((time * 0.0004 + i * 0.2) % 1); glow(sp.ctx, gx + Math.sin(i * 9 + time * 0.001) * 60, gy - u * 200, 70 + u * 80, '150,200,215', 0.22 * k * (1 - u)); } });
  }
  const o = x - k * 330;
  box(sp, o - 170, o + 190, 0, 112, z, z + 190, '#38323a', '#221d23', '#4d4650');
  sp.face([[o - 150, 113, z + 20], [o + 170, 113, z + 20], [o + 170, 113, z + 170], [o - 150, 113, z + 170]], '#101a22');
  const [a, b] = [sp.p(o - 100, 114, z + 60), sp.p(o + 120, 114, z + 110)];
  sp.ctx.strokeStyle = 'rgba(190,220,240,.5)'; sp.ctx.lineWidth = 2; sp.ctx.beginPath(); sp.ctx.moveTo(...a); sp.ctx.lineTo(...b); sp.ctx.stroke();
}

/** The house cut open like a drawing: rafters, forge floor, cellar. Standing people are about 0.4 scale here. */
export const LEVELS = { rafters: 300, floor: 604, cellar: 868 };
function crossSection({ ctx, cam, time: t }: Shot) {
  withDepth(ctx, cam, 1, () => {
    const f = flick(t);
    ctx.fillStyle = '#040304'; ctx.fillRect(-900, -900, 3400, 2800);
    // Roof space.
    poly(ctx, [[-120, 330], [800, -110], [1720, 330]], '#120b0c');
    for (let i = 0; i < 9; i++) { const x = 60 + i * 185; ctx.strokeStyle = '#1f1312'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x, 316); ctx.lineTo(800 + (x - 800) * 0.4, 316 - (1 - Math.abs(x - 800) / 920) * 300); ctx.stroke(); }
    // Forge room.
    ctx.drawImage(brickWall(), -320 - ROOM.x0, UP + 380, 2240, 520, 40, 330, 1520, 274);
    ctx.fillStyle = 'rgba(8,4,5,.42)'; ctx.fillRect(40, 330, 1520, 274);
    lit(ctx, () => { glow(ctx, 1330, 520, 520 * f, '255,100,32', 0.75); glow(ctx, 1000, 600, 700, '255,110,40', 0.3 * f, 0.3); });
    poly(ctx, [[1200, 604], [1222, 420], [1290, 380], [1290, 330], [1410, 330], [1410, 380], [1470, 420], [1490, 604]], '#1c1213');
    ctx.fillStyle = '#050202'; ctx.beginPath(); ctx.moveTo(1270, 590); ctx.lineTo(1270, 510); ctx.quadraticCurveTo(1345, 430, 1420, 510); ctx.lineTo(1420, 590); ctx.fill();
    lit(ctx, () => { for (let i = 0; i < 12; i++) { const k = ((t * 0.0011 + i * 0.137) % 1 + 1) % 1; glow(ctx, 1285 + ((i * 53) % 120), 584 - k * 90, 34 * (1 - k * 0.6), i % 3 ? '255,120,30' : '255,206,110', 0.8 * (1 - k), 1.5); } });
    // The beam somebody can lie along, lit from beneath.
    ctx.fillStyle = '#0b0707'; ctx.fillRect(30, LEVELS.rafters, 1540, 32);
    ctx.fillStyle = '#7a4524'; ctx.fillRect(30, LEVELS.rafters + 28, 1540, 4);
    // Floorboards and the joists beneath.
    ctx.fillStyle = '#23150f'; ctx.fillRect(20, LEVELS.floor, 1560, 15);
    ctx.fillStyle = '#0d0808'; ctx.fillRect(20, LEVELS.floor + 15, 1560, 22);
    for (let x = 60; x < 1560; x += 74) { ctx.fillStyle = '#050303'; ctx.fillRect(x, LEVELS.floor, 5, 15); }
    // Cellar.
    ctx.fillStyle = vgrad(ctx, 640, 880, [[0, '#0b0d14'], [1, '#141923']]); ctx.fillRect(40, 641, 1520, 230);
    const r = rng(5);
    for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(120,140,170,${0.03 + r() * 0.05})`; ctx.fillRect(40 + r() * 1460, 650 + r() * 200, 40 + r() * 60, 18); }
    for (const [x, w, h] of [[90, 120, 90], [220, 90, 60], [1240, 150, 110], [1400, 100, 70]]) { ctx.fillStyle = '#1c1613'; ctx.fillRect(x, LEVELS.cellar - h, w, h); ctx.strokeStyle = '#0a0706'; ctx.lineWidth = 4; ctx.strokeRect(x, LEVELS.cellar - h, w, h); ctx.beginPath(); ctx.moveTo(x, LEVELS.cellar - h); ctx.lineTo(x + w, LEVELS.cellar); ctx.stroke(); }
    ctx.fillStyle = '#07090d'; ctx.fillRect(20, LEVELS.cellar, 1560, 700);
    // Lamplight through the cracks, falling on whoever is hiding there.
    lit(ctx, () => { for (let x = 62; x < 1560; x += 74) { const a = 0.1 + 0.16 * Math.exp(-Math.abs(x - 1100) / 420); poly(ctx, [[x, 640], [x + 5, 640], [x - 24, 868], [x - 52, 868]], `rgba(255,150,70,${a * f})`); } });
    ctx.fillStyle = '#030203'; ctx.fillRect(-900, -900, 930, 2800); ctx.fillRect(1570, -900, 930, 2800);
  });
}

/** What stands between us and the two who are hiding: the great beam and its braces above, crates and sacks below. */
function hidingPlaces({ ctx, cam }: Shot) {
  withDepth(ctx, cam, 1, () => {
    const wood = (x: number, y: number, w: number, h: number, c: string, top: string) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); ctx.fillStyle = top; ctx.fillRect(x, y, w, 5); ctx.strokeStyle = '#050304'; ctx.lineWidth = 5; ctx.strokeRect(x, y, w, h); };
    // Rafters: she lies along the tie-beam, and it is thicker than she is.
    wood(560, 236, 720, 100, '#24150f', '#5d3520');
    for (const x of [640, 760, 880, 1000, 1120, 1240]) { ctx.strokeStyle = '#120a08'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 250); ctx.lineTo(x + 60, 252); ctx.moveTo(x - 30, 300); ctx.lineTo(x + 40, 297); ctx.stroke(); }
    poly(ctx, [[1040, 236], [1076, 236], [1210, -20], [1174, -20]], '#1a0f0c'); poly(ctx, [[640, 236], [676, 236], [540, 40], [504, 40]], '#1a0f0c');
    // Cellar: everything the house could not throw away.
    const dark = vgrad(ctx, 640, 868, [[0, 'rgba(3,4,8,.62)'], [1, 'rgba(3,4,8,.25)']]); ctx.fillStyle = dark; ctx.fillRect(40, 641, 640, 227); ctx.fillRect(900, 641, 660, 227);
    wood(676, 786, 96, 82, '#33241a', '#5b4230'); wood(852, 772, 108, 96, '#2c2018', '#55402f'); wood(870, 706, 74, 66, '#3a291d', '#5f4633');
    for (const [x, r] of [[790, 30], [838, 26]] as const) { ctx.fillStyle = '#4a3b2a'; ctx.beginPath(); ctx.ellipse(x, 868 - r * 0.8, r * 1.1, r, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#050304'; ctx.lineWidth = 5; ctx.stroke(); }
    ctx.fillStyle = '#07090d'; ctx.fillRect(20, 868, 1560, 40);
  });
}

/** Paint the hall's great walls ahead of time, one at a time, so that no cut ever waits for them. Returns a way to stop. */
export function warmForge(night: boolean): () => void {
  const jobs = [() => moonWall(night), () => brickWall(), () => bellowsWall(), () => shellWall(false), () => shellWall(true), () => { kusinaFront(); }];
  let id = 0; const next = () => { jobs.shift()?.(); if (jobs.length) id = window.setTimeout(next, 90); };
  id = window.setTimeout(next, 30);
  return () => window.clearTimeout(id);
}

const forgePlace: Painter = {
  back: (s) => (s.split ? crossSection(s) : forgeSet(s)),
  front(s) {
    if (s.split) { hidingPlaces(s); return; }
    const { ctx, cam, spec, time } = s;
    if (spec.anvil) paintAnvil(ctx, cam, time, spec.frost ?? 0, Math.abs(s.view ?? 0) > 90);
    if (spec.anvilAt) { const at = spec.anvilAt; onStage(ctx, cam, lensOf(s), (sp) => { sp.side = spec.down ?? 0; const d = sp.v(at[0], at[1])[1]; if (d <= 40 && d > -420) standing(sp, at, time, spec.tongs); }, s.view); }
    if (spec.shutters) paintShutters(ctx, cam);
    // Out-of-focus ironwork between the lens and the room.
    if (!spec.down) if (s.lens === LENSES.medium_two_shot || s.lens === LENSES.low_angle_hero || s.lens === LENSES.dutch_combat) {
      const near = bitmap('forge-near', 560, 820, (c) => {
        c.lineCap = 'round';
        for (let i = 0; i < 17; i++) { c.strokeStyle = '#0a0708'; c.lineWidth = 13; c.beginPath(); c.ellipse(170 + Math.sin(i) * 3, 20 + i * 34, i % 2 ? 6 : 15, 21, 0, 0, TAU); c.stroke(); }
        c.strokeStyle = '#0a0708'; c.lineWidth = 24; c.beginPath(); c.moveTo(170, 590); c.bezierCurveTo(170, 700, 290, 720, 290, 640); c.stroke();
        c.strokeStyle = 'rgba(255,130,60,.55)'; c.lineWidth = 5; c.beginPath(); c.moveTo(186, 40); c.lineTo(186, 590); c.stroke();
      }, 9);
      withDepth(ctx, cam, 1.5, () => { ctx.save(); ctx.translate((s.view ?? 0) < 0 ? 1460 : 150, -120); ctx.rotate(Math.sin(time * 0.0009) * 0.035); ctx.drawImage(near, -170, 0); ctx.restore(); });
    }
  },
};
export function paintAnvil(ctx: Ctx, cam: Shot['cam'], time: number, frost = 0, behind = false) {
  withDepth(ctx, cam, 1, () => {
    if (behind) { ctx.translate(1600, 0); ctx.scale(-1, 1); }
    anvilArt(ctx, time, frost);
  });
}
function anvilArt(ctx: Ctx, time: number, frost: number) {
    poly(ctx, [[640, 980], [664, 742], [936, 742], [960, 980]], '#130b0a');
    ctx.fillStyle = '#26130f'; ctx.fillRect(664, 742, 272, 9);
    poly(ctx, [[560, 588], [598, 574], [1010, 574], [1010, 628], [900, 650], [862, 700], [908, 744], [692, 744], [738, 700], [704, 652], [640, 632]], '#1d1a1f');
    poly(ctx, [[560, 588], [598, 574], [1010, 574], [1010, 588], [600, 592]], '#5d5159');
    ctx.fillStyle = frost > 0.5 ? 'rgba(150,210,255,.5)' : 'rgba(255,120,50,.4)'; ctx.fillRect(1004, 588, 6, 40);
    const f = flick(time, 3);
    lit(ctx, () => {
      poly(ctx, [[600, 566], [930, 562], [966, 569], [930, 577], [600, 576]], frost > 0.5 ? 'rgba(170,220,255,.9)' : `rgba(255,${(140 + 40 * f) | 0},60,.95)`);
      glow(ctx, 780, 568, 260, frost > 0.5 ? '140,200,255' : '255,110,34', 0.55 * f, 0.4);
    });
}
/** The anvil on its block, standing on the floor of the room. */
export const standing = (sp: Parameters<Parameters<typeof onStage>[3]>[0], [X, Z]: [number, number], time: number, tongs = false) => sp.plane(Z, (c) => { c.translate(X, 0); c.scale(0.78, 0.78); c.translate(-800, -980); anvilArt(c, time, 0); if (tongs) { c.translate(770, 562); c.rotate(-0.05); tongsArt(c, 1.15); } }, X);
/** Looking out between the slats. */
function paintShutters(ctx: Ctx, cam: Shot['cam']) {
  const slat = bitmap('slats', 2440, 1500, (c) => {
    c.fillStyle = '#050304';
    for (const [y, h] of [[0, 380], [980, 520]]) c.fillRect(0, y, 2440, h);
    for (const y of [440, 890]) { c.fillStyle = '#120b0a'; c.fillRect(0, y, 2440, 62); c.fillStyle = 'rgba(200,214,245,.2)'; c.fillRect(0, y + 56, 2440, 5); }
    c.fillStyle = '#080506'; c.fillRect(330, 0, 74, 1500); c.fillRect(2040, 0, 74, 1500);
  }, 5);
  withDepth(ctx, cam, 0.25, () => ctx.drawImage(slat, -420, -300));
}

/* ------------------------------------------------------------- the cliff --- */
let matte: Painter | null = null;
/** The distant volcano, temples and coral bridges are one painting; the lens only slides its horizon. */
export const useMatte = (p: Painter) => { matte = p; };

/** Scrolling cloud banks, cut in flat tones with an ink edge. */
export function scrollClouds(ctx: Ctx, cam: Shot['cam'], t: number, y: number, key: string, tones: string[], a: number, shift = 0) {
  const art = bitmap(`scrolls-${key}`, 1800, 360, (c) => {
    const r = rng(19);
    for (let i = 0; i < 17; i++) {
      const x = 90 + i * 98 + r() * 40; const q = 120 + r() * 120; const base = 250 + r() * 50;
      okir(c, x, base, -0.35 - r() * 0.5, q, i % 3 ? 1 : -1, tones, 3.5, i % 2 ? 0 : 3);
      brush(c, [[x - 110, base + 16], [x - 20, base + 6], [x + 90, base + 14], [x + 190, base + 4]], 26, tones[0], i);
      brush(c, [[x - 90, base + 24], [x, base + 14], [x + 110, base + 22]], 5, tones[tones.length - 1], i);
    }
  });
  withDepth(ctx, cam, 0.12, () => {
    ctx.globalAlpha = a;
    for (const [dy, v, k] of [[0, 0.011, 1], [-150, 0.006, 0.7]]) { const x = (((t * v + shift) % 1700) + 1700) % 1700; for (const q of [-1, 0]) ctx.drawImage(art, L + x * k + q * 1700 * k, y + dy, 1800 * k, 360 * k); if (k < 1) ctx.drawImage(art, L + x * k + 1700 * k, y + dy, 1800 * k, 360 * k); }
    ctx.globalAlpha = 1;
  });
}
const TOWN = { x0: -1800, x1: 3400, z: -760, h: 1700 };
/** The town side of the ledge road: basalt, stairs, houses on stilts one above another, and the forge's front. Painted at half size. */
const townWall = (night: boolean) => bitmap(`town${night}`, 2600, 850, (c) => {
  c.scale(0.5, 0.5);
  c.fillStyle = night ? '#0c0c14' : '#2a1418'; c.fillRect(0, 0, 5200, 1700);
  c.save(); c.scale(1.9, 1.9); basalt(c, 71, -40, 2800, (x) => 60 + Math.sin(x * 0.006) * 40, 74, night ? ['#171823', '#222535', '#353a50'] : ['#3a2024', '#5a2f2a', '#8a4a34']); c.restore();
  const roof = night ? '#0d0d16' : '#260f12'; const body = night ? '#1f2130' : '#4a2620';
  for (const [row, y, k, step] of [[0, 520, 2.5, 420], [1, 860, 3.1, 520], [2, 1260, 3.8, 640]]) {
    for (let x = 120 + row * 90; x < 5200; x += step) {
      if (Math.abs(x - 2600) < 620 && row > 0) continue;
      house(c, x, y, k, body, roof, (x / 10 + row) % 3 > 0.9 ? '#ffb452' : null);
    }
    stroke(c, 0, y + 70, 5200, y + 90, 16, INK, row);
  }
  // Zigzag stairs with lamps.
  for (const x of [900, 4200]) for (let i = 0; i < 4; i++) { const y = 1650 - i * 340; const d = i % 2 ? -1 : 1; stroke(c, x - d * 260, y, x + d * 260, y - 330, 46, night ? '#2c2f42' : '#704031', i); for (let k = 0; k < 9; k++) { const u = k / 8; stroke(c, x - d * 260 + d * 520 * u - 20, y - 330 * u - 16, x - d * 260 + d * 520 * u + 24, y - 330 * u - 16, 6, INK, k); } }
  // The forge: a horned gable, tall doors, one round eye of light.
  c.fillStyle = night ? '#191722' : '#371a19'; c.fillRect(2160, 820, 880, 880);
  for (let x = 2160; x < 3040; x += 62) stroke(c, x, 820, x, 1700, 8, INK, x);
  poly(c, [[1960, 900], [2230, 760], [2360, 430], [2230, 350], [2600, 420], [2970, 350], [2840, 430], [2970, 760], [3240, 900]], night ? '#0f0e18' : '#2a1013');
  brush(c, [[1960, 900], [2230, 760], [2360, 430], [2230, 350], [2600, 420], [2970, 350], [2840, 430], [2970, 760], [3240, 900]], 26, night ? '#4c5372' : '#b0593a');
  okir(c, 2230, 356, -2.4, 210, 1, [night ? '#4c5372' : '#b0593a'], 8, 0); okir(c, 2970, 356, -0.74, 210, -1, [night ? '#4c5372' : '#b0593a'], 8, 0);
  c.fillStyle = '#0b0608'; c.fillRect(2380, 1120, 440, 580);
  c.fillStyle = vgrad(c, 1140, 1700, [[0, '#7c2210'], [1, '#ff9838']]); c.fillRect(2576, 1150, 48, 550);
  for (const x of [2380, 2570, 2628, 2820]) stroke(c, x, 1110, x, 1700, 20, INK, x);
  disc(c, 2600, 980, 92, INK); disc(c, 2600, 980, 78, '#ff8a34'); for (let i = 0; i < 5; i++) okir(c, 2600, 980, i * 1.256, 86, 1, ['#2a0d0a'], 0, 0);
});

const cliffPlace: Painter = {
  back(s) {
    const { ctx, cam, time: t, spec } = s;
    const l = lensOf(s);
    const night = !!spec.night;
    const high = l.hy < 150;
    const yaw = (((s.view ?? 0) + (cam.orbit ?? 0) + 540) % 360) - 180;
    const away = Math.abs(yaw) > 128;
    if (away) { ctx.fillStyle = night ? '#0c0c14' : '#2a1418'; ctx.fillRect(0, 0, W, H); }
    else if (high) abyss(s, night);
    else {
      const dy = clamp(l.hy - 540, -170, 190);
      ctx.save();
      ctx.translate(0, dy * cam.zoom);
      // Looking along the road the mountain slides out to one side.
      if (Math.abs(yaw) > 1) { const k = 1 + Math.min(0.32, Math.abs(yaw) / 200); ctx.translate(W / 2, H * 0.6); ctx.scale(yaw < -40 ? -k : k, k); ctx.translate(-W / 2 - clamp(yaw / 90, -1, 1) * (yaw < -40 ? -1 : 1) * 190, -H * 0.6); }
      matte!.back(s);
      ctx.restore();
      ctx.save(); ctx.translate(0, dy * cam.zoom); scrollClouds(ctx, cam, t, 90, night ? 'night' : 'dusk', night ? ['#1d2134', '#2f3650', '#59648a'] : ['#6a2420', '#b0492c', '#f0a45c'], night ? 0.5 : 0.62, yaw * 14); ctx.restore();
      ctx.fillStyle = '#070508';
      if (dy < 0) {
        // Under the bridge there is only haze, lit from far below.
        const top = H + dy * cam.zoom; const deep = H - top;
        ctx.fillStyle = night ? '#0d0c15' : '#29100f'; ctx.fillRect(0, top, W, deep + 1);
        const g = ctx.createLinearGradient(0, top - 130, 0, H);
        const c = night ? '40,44,70' : '150,62,34';
        g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(130 / (deep + 130), `rgba(${c},.62)`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, top - 130, W, deep + 130);
      }
      if (dy > 0 && dy * cam.zoom > 0) { ctx.fillStyle = night ? '#040407' : '#08060b'; ctx.fillRect(0, 0, W, Math.max(0, dy * cam.zoom - 236)); }
      // Lamps and lava light caught inside the calcified coral.
      if (Math.abs(yaw) < 30) withDepth(ctx, cam, 0.74, () => {
        ctx.translate(0, dy);
        lit(ctx, () => { for (let i = 0; i < 15; i++) { const u = i / 14; glow(ctx, 470 + 660 * u, 560 - 40 * u - Math.sin(u * Math.PI) * 64 + 24, 66, i % 3 ? '255,190,120' : '150,226,214', (night ? 0.5 : 0.34) * flick(t, i * 1.3)); } });
      });
      if (spec.torches && Math.abs(yaw) < 60) torchLine(s, dy);
    }
    if (spec.ledge || Math.abs(yaw) > 1) onStage(ctx, cam, l, (sp) => {
      // The basalt road along the edge, and what glows up through it.
      const z1 = high ? 330 : 300;
      if (!sp.edgeOn) {
        sp.face([[-900, 0, z1], [2500, 0, z1], [2500, -900, z1 + 30], [-900, -900, z1 + 30]], night ? '#0b090d' : '#1a0f12');
        slabs(sp, { x0: Math.abs(yaw) > 30 ? -1700 : -900, x1: Math.abs(yaw) > 30 ? 3300 : 2500, z0: TOWN.z, z1, w: 210, d: 130, near: night ? [30, 27, 35] : [48, 32, 34], far: night ? [22, 20, 27] : [66, 38, 34], seed: 21, joint: '#070506', sheen: night ? [70, 74, 96] : [170, 84, 44], lightX: 1130 });
      } else sp.face([[-900, 0, 0], [2500, 0, 0], [2500, -500, 0], [-900, -500, 0]], '#0c090c');
      if (sp.eye[1] > TOWN.z) sp.wall(townWall(night), TOWN.x1, TOWN.z, TOWN.x0, TOWN.z, TOWN.h, 110);
      for (const [x, z, q] of [[190, 170, 1], [1420, 120, 1.3], [820, 240, 0.7]]) if (sp.beyond(x, z)) vent(sp, x, z, q, t);
      const posts = Array.from({ length: 15 }, (_, i) => -1350 + i * 310 + (i % 2) * 40).filter((x) => sp.beyond(x, z1 - 12, -sp.lens.D * 0.3)).sort((p, q) => sp.v(q, z1)[1] - sp.v(p, z1)[1]);
      for (const x of posts) {
        const i = Math.round((x + 1350) / 310);
        sp.panel(x + 155, z1 - 12, (c) => { brush(c, [[-155, -78], [-80, -48], [0, -38], [80, -48], [155, -78]], 11, night ? '#3a3548' : '#74462f', i); });
        sp.plane(z1 - 12, (c) => { poly(c, [[x - 15, 6], [x - 10, -92 - (i % 3) * 16], [x + 8, -100 - (i % 3) * 16], [x + 16, 6]], night ? '#1f1b2b' : '#3c2325'); stroke(c, x + 13, 4, x + 8, -100 - (i % 3) * 16, 8); c.fillStyle = night ? '#4a4460' : '#a55a34'; c.fillRect(x - 11, -96 - (i % 3) * 16, 5, 100); }, x);
      }
      if (away) lit(ctx, () => { const [x, y] = sp.p(800, 260, TOWN.z); glow(ctx, x, y, 420 * flick(t), '255,120,44', 0.6); const [gx, gy] = sp.p(800, 0, TOWN.z + 160); if (!sp.edgeOn) glow(ctx, gx, gy, 380, '255,120,44', 0.4, 0.35); });
    }, s.view);
  },
  front(s) {
    const { ctx, cam, spec } = s;
    if (Math.abs(s.view ?? 0) > 60 || (!spec.ledge && lensOf(s) !== LENSES.high_angle_overlook)) return;
    const coral = bitmap('coral-near', 620, 900, (c) => { c.translate(-40, 120); coralBridge(c, 0, 520, 560, 90, 20, 46, '#0a0709', 'rgba(255,150,80,.35)', 8); }, 10);
    withDepth(ctx, cam, 1.5, () => { ctx.drawImage(coral, -330, 330); ctx.save(); ctx.scale(-1, 1); ctx.drawImage(coral, -1900, 420); ctx.restore(); });
  },
};
/** A crack in the ledge with the mountain's light behind it. */
function vent(sp: Space, x: number, z: number, q: number, t: number) {
  if (sp.edgeOn) return;
  const f = flick(t, x);
  sp.ground(x, z, (c) => {
    c.lineJoin = 'round';
    for (const [w, col] of [[30, '#050304'], [17, '#ff5a1c'], [7, '#ffd98a']] as [number, string][]) { c.strokeStyle = col; c.lineWidth = w * q; c.beginPath(); c.moveTo(-190 * q, 30); c.lineTo(-90 * q, -20); c.lineTo(-20 * q, 24); c.lineTo(70 * q, -26); c.lineTo(180 * q, 14); c.stroke(); }
    lit(c, () => glow(c, 0, 0, 330 * q, '255,96,30', 0.7 * f));
  });
  const [px, py] = sp.p(x, 0, z);
  smokePlume(sp.ctx, px, py, t, 0.5 * q * sp.s(z), '96,58,50', 0.42, x);
  lit(sp.ctx, () => { for (let i = 0; i < 6; i++) { const k = ((t * 0.0007 + i * 0.17 + x) % 1 + 1) % 1; glow(sp.ctx, px + Math.sin(i * 5 + t * 0.002) * 40 * q, py - k * 190 * q, 9 * (1 - k), '255,170,80', 1 - k); } });
}
const PASS: [number, number][] = [[1500, 380], [1330, 430], [1180, 470], [1290, 512], [1420, 548], [1290, 590], [1130, 610], [1010, 640], [1120, 684], [1010, 730], [860, 752]];
const along = (pts: [number, number][], u: number): [number, number] => { const k = clamp(u) * (pts.length - 1); const i = Math.min(pts.length - 2, Math.floor(k)); const q = k - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q]; };
/** White torches, two by two, down the switchbacks. */
function torchLine({ ctx, cam, elapsed, time: t }: Shot, dy: number, pts = PASS, depth = 0.74) {
  withDepth(ctx, cam, depth, () => {
    ctx.translate(0, dy);
    ctx.strokeStyle = 'rgba(150,160,190,.2)'; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y + 8) : ctx.moveTo(x, y + 8))); ctx.stroke();
    lit(ctx, () => {
      for (let i = 0; i < 46; i++) {
        const u = 0.16 + elapsed * 0.000045 - i * 0.021 + 0.34;
        if (u < 0 || u > 1) continue;
        const [x, y] = along(pts, u);
        const f = 0.75 + 0.25 * Math.sin(t * 0.014 + i * 2.1);
        glow(ctx, x + (i % 2) * 9, y, 34, '200,220,255', 0.75 * f);
        glow(ctx, x + (i % 2) * 9, y, 7, '255,255,255', f);
      }
    });
  });
}
/** Straight down past the edge: roofs like dropped shells, and the river of fire far below. */
function abyss(s: Shot, night: boolean) {
  const { ctx, cam, time: t, spec } = s;
  withDepth(ctx, cam, 0.4, () => {
    ctx.fillStyle = vgrad(ctx, -200, 1100, night ? [[0, '#0c0a11'], [1, '#1b1016']] : [[0, '#241015'], [1, '#451a12']]);
    ctx.fillRect(L, -300, R - L, 1700);
    const river: [number, number][] = [[-200, 120], [210, 210], [430, 330], [700, 300], [930, 400], [1220, 350], [1450, 470], [1900, 440]];
    lit(ctx, () => { ctx.lineJoin = 'round'; for (const [w, c, a] of [[120, '#7a1c08', 0.5], [54, '#ff5a1c', 0.85], [20, '#ffd48a', 0.9]] as [number, string, number][]) { ctx.globalAlpha = a * (0.86 + 0.14 * Math.sin(t * 0.0016 + w)); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); river.forEach(([x, y], i) => { if (!i) ctx.moveTo(x, y); else { const [a, b] = river[i - 1]; ctx.quadraticCurveTo(a + 60, b, (a + x) / 2, (b + y) / 2); } }); ctx.stroke(); } ctx.globalAlpha = 1; });
    const r = rng(14);
    for (let i = 0; i < 120; i++) {
      const x = L + r() * (R - L); const y = -160 + r() * 1100;
      if (Math.abs(y - 110 - (x + 200) * 0.17) < 130) continue;
      const w = 34 + r() * 46; const v = night ? 18 + r() * 14 : 40 + r() * 26;
      const hex = (k: number, dy: number) => Array.from({ length: 6 }, (_, q) => [x + Math.cos((q / 6) * TAU) * w * k, y + dy + Math.sin((q / 6) * TAU) * w * 0.62 * k]);
      poly(ctx, hex(1, 26), css([v * 0.4, v * 0.3, v * 0.34])); poly(ctx, hex(1, 0), css([v * 1.2, v * 0.8, v * 0.86]));
    }
    for (let i = 0; i < 9; i++) house(ctx, 300 + ((i * 217) % 1240), 560 + ((i * 91) % 260), 1 + (i % 3) * 0.2, '#120a0d', '#1d1216', '#ffbd62');
  });
  withDepth(ctx, cam, 0.7, () => { for (let i = 0; i < 6; i++) glow(ctx, ((i * 330 + t * 0.02) % 2100) - 260, 260 + (i % 3) * 170, 420, night ? '40,34,46' : '120,58,44', 0.42, 0.4); });
  if (spec.torches) torchLine(s, 0, [[1700, 40], [1420, 110], [1080, 90], [820, 170], [1060, 260], [1340, 300], [1180, 400], [860, 430], [600, 520], [780, 640], [1050, 700]], 0.5);
}

/* ------------------------------------------------- the plaza in the storm --- */
export function soldier(c: Ctx, x: number, y: number, s: number, front: boolean) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const [body, dark, metal] = front ? ['#4a5160', '#2b303c', '#8f99ad'] : ['#2b2f3a', '#1b1e27', '#565d6d'];
  c.fillStyle = '#0e1016'; c.fillRect(34, -238, 4.5, 238);
  poly(c, [[29, -232], [36, -282], [44, -232], [36, -222]], '#aab4c8');
  // Long coat, scaled pauldrons, slit helm under a broad pale brim.
  c.beginPath(); c.moveTo(-17, -118); c.quadraticCurveTo(-36, -60, -34, 0); c.lineTo(34, 0); c.quadraticCurveTo(36, -60, 17, -118); c.closePath(); c.fillStyle = body; c.fill();
  c.beginPath(); c.moveTo(3, -118); c.lineTo(6, 0); c.lineTo(34, 0); c.quadraticCurveTo(36, -60, 17, -118); c.closePath(); c.fillStyle = dark; c.fill();
  for (const q of [-1, 1]) { c.beginPath(); c.ellipse(q * 22, -108, 13, 10, q * 0.4, 0, TAU); c.fillStyle = q < 0 ? metal : body; c.fill(); }
  poly(c, [[-11, -118], [-12, -142], [12, -142], [11, -118]], dark);
  c.fillStyle = '#dfe8ff'; c.fillRect(-7, -133, 14, 2.4);
  c.beginPath(); c.moveTo(-25, -138); c.quadraticCurveTo(-6, -150, 0, -172); c.quadraticCurveTo(6, -150, 25, -138); c.quadraticCurveTo(0, -132, -25, -138); c.fillStyle = metal; c.fill();
  c.beginPath(); c.moveTo(2, -168); c.quadraticCurveTo(7, -150, 25, -138); c.quadraticCurveTo(12, -134, 2, -134); c.fillStyle = body; c.fill();
  c.restore();
}
/** One soldier, painted once. */
const trooper = (front: boolean) => bitmap(`trooper${front}`, 220, 700, (c) => soldier(c, 100, 690, 2.3, front));
/** 0 degrees: the cliff, the pass, the Order's gate and its bell. Half size. */
const gateWall = () => bitmap('plaza-gate', 4000, 700, (c) => {
  c.scale(0.5, 0.5); c.translate(3200, 1340);
  poly(c, [[-3200, 60], [-3200, -900], [-1500, -1250], [-300, -760], [500, -640], [1100, -700], [2100, -1300], [4800, -1000], [4800, 60]], '#1b1f2d');
  const r = rng(9);
  for (let x = -3100; x < 4700; x += 120) stroke(c, x, -900 + r() * 260, x + 30, 40, 14, r() > 0.5 ? '#0c0e16' : '#2c3246', x);
  for (const x of [430, 1000]) { poly(c, [[x, 20], [x + 20, -760], [x + 160, -760], [x + 170, 20]], '#10131d'); poly(c, [[x - 30, -760], [x + 90, -900], [x + 210, -760]], '#0a0c13'); brush(c, [[x - 30, -760], [x + 90, -900], [x + 210, -760]], 16, '#6d7a9c'); stroke(c, x + 20, -760, x, 20, 12, '#4c5876'); }
  c.fillStyle = '#10131d'; c.fillRect(440, -640, 720, 110); stroke(c, 440, -640, 1160, -640, 14, '#6d7a9c');
});
/** 180 degrees: the steps climbing to the forge under the balete tree, and temples hanging in the cloud. Half size. */
const stepsWall = () => bitmap('plaza-steps', 3200, 800, (c) => {
  c.scale(0.5, 0.5);
  c.fillStyle = '#161926'; c.fillRect(0, 300, 6400, 1300);
  for (const [x, k] of [[900, 1.6], [2100, 1], [4500, 1.2], [5600, 1.8]]) invertedTemple(c, x, 0, k, '#232840', '#59658a');
  c.save(); c.scale(2, 2); basalt(c, 41, -40, 3300, (x) => 260 - Math.exp(-Math.pow((x - 1600) / 520, 2)) * 90, 70, ['#1b1f2c', '#2a3042', '#48516c']); c.restore();
  for (let i = 0; i < 9; i++) { const y = 1600 - i * 58; const w = 1500 - i * 74; c.fillStyle = i % 2 ? '#39415a' : '#444d69'; c.fillRect(3200 - w / 2, y - 58, w, 58); stroke(c, 3200 - w / 2, y - 58, 3200 + w / 2, y - 58, 12, INK, i); }
  c.fillStyle = '#161420'; c.fillRect(2860, 600, 680, 480);
  poly(c, [[2680, 660], [2890, 560], [2990, 330], [2880, 250], [3200, 320], [3520, 250], [3410, 330], [3510, 560], [3720, 660]], '#0d0d17');
  brush(c, [[2680, 660], [2890, 560], [2990, 330], [2880, 250], [3200, 320], [3520, 250], [3410, 330], [3510, 560], [3720, 660]], 22, '#7f8db3');
  okir(c, 2880, 256, -2.4, 170, 1, ['#7f8db3'], 6, 0); okir(c, 3520, 256, -0.74, 170, -1, ['#7f8db3'], 6, 0);
  c.fillStyle = vgrad(c, 700, 1080, [[0, '#8c2812'], [1, '#ffb050']]); c.fillRect(3040, 700, 320, 380); for (const x of [3040, 3200, 3360]) stroke(c, x, 690, x, 1080, 16, INK, x); stroke(c, 3030, 700, 3370, 700, 20);
  // The balete tree: roots poured over the stone.
  for (let i = 0; i < 13; i++) { const x = 1500 + i * 62; brush(c, [[x, 1600], [1880 + (i - 6) * 26, 1240], [1880 + (i - 6) * 17, 900], [1880 + (i - 6) * 60, 560], [1880 + (i - 6) * 130, 330 + Math.abs(i - 6) * 30]], 60, i % 2 ? '#11111b' : '#1d1f2e', i); }
  for (let i = 0; i < 16; i++) okir(c, 1240 + i * 86, 420 + (i % 4) * 34, -1.6 + (i - 8) * 0.12, 240, i % 2 ? 1 : -1, ['#171a29', '#262c42'], 6, i);
  for (const x of [4500, 5100]) house(c, x, 1330, 4.4, '#242a3b', '#10131d', '#ffb860');
});
const FLARES: [number, number, number][] = [[-120, 620, 0], [1720, 520, 2.1], [420, 1250, 4], [1220, 1250, 5.3]];
const plazaPlace: Painter = {
  back(s) {
    const { ctx, cam, time: t, spec } = s;
    const l = lensOf(s);
    withDepth(ctx, cam, 0.05, () => {
      ctx.fillStyle = vgrad(ctx, -260, Math.max(200, l.hy + 60), [[0, '#07080e'], [0.6, '#1a1f2c'], [1, '#4a5263']]);
      ctx.fillRect(L, -600, R - L, 2400);
      for (let i = 0; i < 16; i++) glow(ctx, ((i * 263 - t * 0.035) % 2300 + 2300) % 2300 - 350, l.hy - 430 + ((i * 137) % 420), 330, i % 3 ? '20,22,32' : '92,100,122', 0.6, 0.36);
    });
    scrollClouds(ctx, cam, t * 4, l.hy - 430, 'storm', ['#161a28', '#2a3148', '#66739a'], 0.75, (s.view ?? 0) * 12);
    onStage(ctx, cam, l, (sp) => {
      const far = 2100;
      const back = -1300;
      const D = sp.lens.D;
      if (sp.eye[1] < far) {
        sp.wall(gateWall(), -3200, far, 4800, far, 1340, 90);
        if (sp.beyond(800, far, 0)) sp.plane(far, (c) => { c.translate(800, -530); c.rotate(Math.sin(t * 0.0078) * 0.45); poly(c, [[-14, 0], [14, 0], [52, 118], [-52, 118]], '#d09a48'); brush(c, [[-14, 0], [-52, 118], [52, 118], [14, 0]], 9); });
      }
      if (sp.eye[1] > back) sp.wall(stepsWall(), 4000, back, -2400, back, 1600, 120);
      const rows = [-1, 1].flatMap((side) => Array.from({ length: 9 }, (_, i) => ({ side, i, x: side < 0 ? -260 - (i % 2) * 90 : 1860 + (i % 2) * 90, z: -960 + i * 340 }))).filter((q) => sp.beyond(q.x, q.z, 60)).sort((p, q) => sp.v(q.x, q.z)[1] - sp.v(p.x, p.z)[1]);
      slabs(sp, { x0: -2100, x1: 3700, z0: back, z1: far, w: 250, d: 170, near: [34, 38, 50], far: [70, 78, 98], seed: 33, joint: '#0b0c12', sheen: [150, 166, 206], lightX: 800 });
      for (const q of rows) { const k = clamp(sp.v(q.x, q.z)[1] / 2000); const base = q.side < 0 ? 31 : 57; sp.plane(q.z, (c) => house(c, q.x, 0, 4.2 + ((q.i * base) % 5) * 0.2, css(mix([30, 34, 48], [46, 53, 72], k)), css(mix([14, 16, 24], [30, 35, 48], k)), (q.i + base) % 3 === 1 ? '#f0a85c' : null), q.x); }
      // Wet stone: every flare stands on its own reflection.
      if (!sp.edgeOn) for (let i = 0; i < 9; i++) sp.ground(-500 + ((i * 457) % 2700), -700 + ((i * 311) % 1600), (c) => { c.fillStyle = 'rgba(176,196,236,.13)'; c.beginPath(); c.ellipse(0, 0, 150 + (i * 53) % 130, 120, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(220,232,255,.25)'; c.lineWidth = 3; const k = ((t * 0.0006 + i * 0.3) % 1); c.globalAlpha = 1 - k; c.beginPath(); c.arc(0, 0, 100 * k, 0, TAU); c.stroke(); });
      if (spec.soldiers !== false) {
        const men = ([[1080, 170, 0], [760, 190, 80]] as const).flatMap(([z, step, off]) => Array.from({ length: Math.floor((3000 - off) / step) }, (_, i) => ({ x: -700 + off + i * step, z }))).filter((q) => Math.abs(q.x - 800) > 210 && sp.beyond(q.x, q.z, 160) && sp.inFrame(q.x, q.z, 260)).sort((p, q) => sp.v(q.x, q.z)[1] - sp.v(p.x, p.z)[1]);
        for (const q of men) sp.plane(q.z, (c) => c.drawImage(trooper(q.z < 900), q.x - 100, -690 + Math.sin(q.x) * 6), q.x);
      }
      for (const [x, z, p] of FLARES) {
        if (!sp.beyond(x, z, -D * 0.2)) continue;
        const f = 0.78 + 0.22 * Math.sin(t * 0.013 + p) * Math.sin(t * 0.0071 + p);
        sp.plane(z, (c) => { c.fillStyle = '#0a0b11'; c.fillRect(x - 8, -560, 16, 560); poly(c, [[x - 36, -560], [x + 36, -560], [x + 20, -520], [x - 20, -520]], '#1b1e29'); }, x);
        const [fx, fy] = sp.p(x, 600, z);
        const [, gy] = sp.p(x, 0, z);
        const k = sp.s(z, x);
        lit(ctx, () => { glow(ctx, fx, fy, 900 * k, '196,216,255', 0.62 * f); glow(ctx, fx, fy, 120 * k, '255,255,255', f); smokePlume(ctx, fx, fy, t, 1.1 * k, '150,164,196', 0.25, p); if (!sp.edgeOn) glow(ctx, fx, gy + 90 * k, 190 * k, '196,216,255', 0.6 * f, 1.8); });
      }
      if (sp.eye[1] > back && sp.beyond(800, back, 0)) lit(ctx, () => { const [x, y] = sp.p(800, 700, back); glow(ctx, x, y, 420 * flick(t), '255,140,60', 0.65); });
      if (spec.soldiers !== false) for (const x of [60, 1540]) if (sp.beyond(x, 300, 60)) sp.plane(300, (c) => {
        const sway = Math.sin(t * 0.002 + x) * 14;
        c.fillStyle = '#0c0d13'; c.fillRect(x - 6, -640, 12, 640);
        poly(c, [[x + 6, -630], [x - 170 + sway, -612], [x - 150 + sway, -330], [x - 76 + sway * 0.7, -370], [x + 6, -318]], '#c3cada');
        brush(c, [[x + 6, -630], [x - 170 + sway, -612], [x - 150 + sway, -330], [x - 76 + sway * 0.7, -370], [x + 6, -318]], 9);
        c.strokeStyle = '#5c6679'; c.lineWidth = 6;
        for (let a = 0; a < 3; a++) for (let b = 0; b < 3 - (a % 2); b++) { c.beginPath(); c.arc(x - 120 + b * 40 + (a % 2) * 20, -540 + a * 36, 21, 0, Math.PI); c.stroke(); }
      }, x);
    }, s.view);
  },
  front(s) { if (s.spec.shutters) paintShutters(s.ctx, s.cam); },
};

export const STAGE_PLACES: Record<Extract<BackdropId, 'bantay_bato_cliff' | 'black_cinder_forge' | 'bantay_bato_plaza_storm'>, Painter> = {
  bantay_bato_cliff: cliffPlace, black_cinder_forge: forgePlace, bantay_bato_plaza_storm: plazaPlace,
};
