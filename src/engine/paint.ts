import { H, TAU, W, project, type Cam, type Mat } from './math';

export type Ctx = CanvasRenderingContext2D;

const sprites = new Map<string, HTMLCanvasElement>();
/** Soft radial light, cached per colour ("r,g,b"). */
export function glowSprite(rgb: string) {
  let s = sprites.get(rgb);
  if (!s) {
    s = document.createElement('canvas');
    s.width = s.height = 128;
    const c = s.getContext('2d')!;
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, `rgba(${rgb},1)`);
    g.addColorStop(0.25, `rgba(${rgb},.55)`);
    g.addColorStop(0.6, `rgba(${rgb},.13)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
    sprites.set(rgb, s);
  }
  return s;
}
export function glow(ctx: Ctx, x: number, y: number, r: number, rgb: string, a = 1, sy = 1) {
  if (a <= 0 || r <= 0) return;
  ctx.globalAlpha = Math.min(1, a);
  ctx.drawImage(glowSprite(rgb), x - r, y - r * sy, r * 2, r * 2 * sy);
  ctx.globalAlpha = 1;
}
export function poly(ctx: Ctx, pts: number[][], fill?: string | CanvasGradient) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function vgrad(ctx: Ctx, y0: number, y1: number, stops: [number, string][]) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  return g;
}
export function withDepth(ctx: Ctx, cam: Cam, depth: number, fn: () => void) {
  ctx.save();
  ctx.transform(...(project(cam, depth) as Mat));
  fn();
  ctx.restore();
}

/** Painted layers are cached as bitmaps so only light, smoke and particles cost anything per frame. */
const PAD_X = 420;
const PAD_Y = 240;
const RES = 1.15;
const layers = new Map<string, HTMLCanvasElement>();
let owner = '';
export function claimLayers(id: string) {
  if (owner !== id) { layers.clear(); owner = id; }
}
export function layer(ctx: Ctx, cam: Cam, depth: number, key: string, draw: (c: Ctx) => void) {
  let l = layers.get(key);
  if (!l) {
    l = document.createElement('canvas');
    l.width = (W + PAD_X * 2) * RES;
    l.height = (H + PAD_Y * 2) * RES;
    const c = l.getContext('2d')!;
    c.scale(RES, RES);
    c.translate(PAD_X, PAD_Y);
    draw(c);
    layers.set(key, l);
  }
  withDepth(ctx, cam, depth, () => ctx.drawImage(l!, -PAD_X, -PAD_Y, W + PAD_X * 2, H + PAD_Y * 2));
}

const images = new Map<string, HTMLImageElement>();
/** Loads user artwork once; returns null until it is ready (or if it is missing). */
export function artwork(url: string) {
  let i = images.get(url);
  if (!i) { i = new Image(); i.src = url; images.set(url, i); }
  return i.complete && i.naturalWidth > 0 ? i : null;
}
export function drawCover(ctx: Ctx, img: HTMLImageElement, cam: Cam) {
  withDepth(ctx, cam, 0.55, () => {
    const w = W + 240;
    const h = H + 135;
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    ctx.drawImage(img, W / 2 - (img.naturalWidth * s) / 2, H / 2 - (img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
  });
}
export function disc(ctx: Ctx, x: number, y: number, r: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

/** A line laid down by a loaded brush: it presses in, swells and lifts off. */
export function brush(c: Ctx, pts: number[][], w: number, fill = '#070406', seed = 1) {
  const n = pts.length - 1;
  const up: number[][] = [];
  const down: number[][] = [];
  pts.forEach(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)];
    const [bx, by] = pts[Math.min(n, i + 1)];
    const l = Math.hypot(bx - ax, by - ay) || 1;
    const u = i / n;
    const k = w * (0.18 + 0.82 * Math.pow(Math.sin(Math.min(1, u * 1.25 + 0.06) * Math.PI), 0.7)) * (0.8 + 0.25 * Math.sin(seed * 7 + i * 2.3)) * 0.5;
    up.push([x - ((by - ay) / l) * k, y + ((bx - ax) / l) * k]);
    down.unshift([x + ((by - ay) / l) * k, y - ((bx - ax) / l) * k]);
  });
  poly(c, [...up, ...down], fill);
}
/** The same line, straight, with a little life in it. */
export function stroke(c: Ctx, x0: number, y0: number, x1: number, y1: number, w: number, fill = '#070406', seed = 1) {
  const l = Math.hypot(x1 - x0, y1 - y0) || 1;
  brush(c, Array.from({ length: 7 }, (_, i) => { const u = i / 6; const q = Math.sin(seed * 3.1 + i * 1.9) * Math.min(3, l * 0.012); return [x0 + (x1 - x0) * u - ((y1 - y0) / l) * q, y0 + (y1 - y0) * u + ((x1 - x0) / l) * q]; }), w, fill, seed);
}

/**
 * OKIR
 * The carved fern scroll of Mindanao houses and blades. Fire, frost and wind
 * are all drawn with it: flat colour, ink edge, a stem that curls back on itself.
 * Unit size, rooted at 0,0, growing along +x and curling towards +y.
 */
const scroll = (turn: number, fat: number) => {
  const mid: number[][] = [];
  let x = 0; let y = 0; const n = 26;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const a = -0.5 + turn * Math.pow(u, 1.9);
    mid.push([x, y, a, fat * Math.pow(1 - u, 0.85) * (0.55 + 0.75 * Math.sin(Math.min(1, u * 2.2) * Math.PI * 0.5))]);
    const step = 0.072 * (1 - u * 0.72);
    x += Math.cos(a) * step; y += Math.sin(a) * step;
  }
  const p = new Path2D();
  mid.forEach(([mx, my, a, w], i) => { const q: [number, number] = [mx + Math.sin(a) * w, my - Math.cos(a) * w]; if (i) p.lineTo(...q); else p.moveTo(...q); });
  [...mid].reverse().forEach(([mx, my, a, w]) => p.lineTo(mx - Math.sin(a) * w * 0.7, my + Math.cos(a) * w * 0.7));
  p.closePath();
  return p;
};
const SCROLLS = [scroll(6.4, 0.15), scroll(4.4, 0.19), scroll(2.5, 0.2), scroll(8, 0.12)];
/** `fills` run from the outside in; `ink` is the edge line in px. `hand` flips the curl. */
export function okir(ctx: Ctx, x: number, y: number, angle: number, size: number, hand: 1 | -1, fills: string[], ink = 4, kind = 0, inkColor = '#0a0406') {
  if (size < 4) return;
  const k = ((kind % 4) + 4) % 4;
  // Line weight in steps, so that one drawing serves every scroll of about this size.
  const edge = ink ? Math.min(6, Math.max(1, Math.round((ink / size) * 60))) : 0;
  const key = `${fills.join()}|${k}|${edge}|${inkColor}`;
  let art = scrolls.get(key);
  if (!art) {
    art = document.createElement('canvas');
    art.width = SCROLL * 1.5; art.height = SCROLL * 1.3;
    const c = art.getContext('2d')!;
    c.translate(SCROLL * 0.25, SCROLL * 0.6);
    c.lineJoin = 'round';
    fills.forEach((f, i) => {
      const s = SCROLL * (1 - i * 0.24);
      c.save();
      c.translate(SCROLL * 0.05 * i, 0);
      c.scale(s, s);
      if (!i && edge) { c.lineWidth = edge / 30; c.strokeStyle = inkColor; c.stroke(SCROLLS[k]); }
      c.fillStyle = f;
      c.fill(SCROLLS[k]);
      c.restore();
    });
    scrolls.set(key, art);
  }
  const s = size / SCROLL;
  const a = Math.cos(angle) * s;
  const b = Math.sin(angle) * s;
  ctx.save();
  ctx.transform(a, b, -b * hand, a * hand, x, y);
  ctx.drawImage(art, -SCROLL * 0.25, -SCROLL * 0.6);
  ctx.restore();
}
/** Each scroll is cut once at this size and stamped from then on. */
const SCROLL = 256;
const scrolls = new Map<string, HTMLCanvasElement>();

/** The smith's tongs, pivot at the origin, jaws to the right: in the air, on the anvil and on the floor. */
export function tongsArt(c: Ctx, k = 1) {
  c.save(); c.scale(k, k); c.lineJoin = 'round';
  for (const s of [1, -1]) {
    poly(c, [[-150, 10 * s], [-6, -7 * s], [64, 20 * s], [112, 22 * s], [128, 4 * s], [116, 2 * s], [104, 11 * s], [66, 9 * s], [6, -16 * s], [-150, 0]], s > 0 ? '#5d6474' : '#98a0b2');
    c.strokeStyle = '#070406'; c.lineWidth = 5; c.stroke();
  }
  c.beginPath(); c.arc(0, -2, 10, 0, Math.PI * 2); c.fillStyle = '#d9c08a'; c.fill(); c.lineWidth = 4; c.stroke();
  c.restore();
}
