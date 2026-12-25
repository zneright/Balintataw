import type { BattleScar, CameraAngle, CameraMove } from '../types/episode';
import { TAU, clamp, project, rng, type Cam, type Mat } from './math';
import { glow, poly, type Ctx, tongsArt } from './paint';

/**
 * CAMERA STAGE
 * Every angle is a real lens over the same set. The actors stand on the plane
 * z = 0, whose floor is always y = 850; everything else is projected behind (or
 * in front of) that plane through the horizon and focal distance below, so one
 * painted place gives a different picture from each angle.
 */
export const FLOOR = 850;
/** The mark on the floor everything turns around. */
export const PIVOT = 800;
export interface Lens {
  /** Horizon on the stage. Low cameras put it near the floor, high cameras above the frame. */
  hy: number;
  /** Focal distance: smaller is wider and exaggerates depth. */
  D: number;
  /** Out-of-focus blur on the set behind the actors, px at 1600 wide. */
  blur: number;
  /** Vertical foreshortening of bodies seen from above or below. */
  squash: number;
  /** Motion blur across the set, px. */
  smear: number;
  /** Framing used when a beat gives no camera of its own. */
  shot: { y: number; zoom: number; by: number; rot?: number };
}
const lens = (hy: number, D: number, y: number, zoom: number, o: Partial<Lens> & { by?: number; rot?: number } = {}): Lens => ({
  hy, D, blur: 0, squash: 1, smear: 0, ...o, shot: { y, zoom, by: o.by ?? 0.07, rot: o.rot },
});
export const LENSES: Record<CameraAngle, Lens> = {
  wide_establishing: lens(470, 1500, 450, 1),
  medium_two_shot: lens(430, 1300, 410, 1.24, { blur: 1.4 }),
  low_angle_hero: lens(790, 1050, 432, 1.17, { blur: 1.1, squash: 1.05 }),
  high_angle_overlook: lens(-130, 1500, 480, 1.05, { squash: 0.87 }),
  over_shoulder_left: lens(400, 1000, 385, 1.34, { blur: 2.2 }),
  over_shoulder_right: lens(400, 1000, 385, 1.34, { blur: 2.2 }),
  split_level_vertical: lens(430, 1500, 465, 1.02),
  worm_eye_cathedral: lens(880, 820, 402, 1.02, { squash: 1.1 }),
  extreme_closeup: lens(390, 1200, 262, 2.3, { blur: 8, by: 0.16 }),
  macro_footwork: lens(590, 760, 742, 2.5, { blur: 4, by: 0.12 }),
  whip_pan_dash: lens(540, 900, 460, 1.2, { smear: 70 }),
  clash_lock_closeup: lens(410, 1000, 330, 1.7, { blur: 5, by: 0.16 }),
  z_depth_rush: lens(560, 760, 440, 1.06, { blur: 1.5 }),
  manga_eye_cutin: lens(410, 1000, 330, 1.7, { blur: 5 }),
  dutch_combat: lens(620, 1000, 440, 1.24, { rot: 12, blur: 0.8 }),
};
export const lensFor = (a?: CameraAngle) => (a ? LENSES[a] : LENSES.wide_establishing);
/** Bodies are foreshortened with the lens. */
export const squashOf = (a?: CameraAngle) => (a ? LENSES[a].squash : 1);
export function framing(a?: CameraAngle, x = 800): CameraMove | undefined {
  if (!a) return undefined;
  const { y, zoom, by, rot = 0 } = LENSES[a].shot;
  return { from: { x, y, zoom, rot }, to: { zoom: zoom + by, rot: rot * 0.86 }, ease: 'linear' };
}
/** Where the orbiting lens sees a point of the actors' plane, and how much nearer or further it has come. */
export function circled(cam: Cam, l: Lens, x: number, y: number, z = 0): [x: number, y: number, k: number] {
  const a = ((cam.orbit ?? 0) / 180) * Math.PI;
  if (!a && !z) return [x, y, 1];
  const k = l.D / Math.max(l.D * 0.3, l.D + (x - PIVOT) * Math.sin(a) + z * Math.cos(a));
  return [cam.x + (PIVOT + (x - PIVOT) * Math.cos(a) - z * Math.sin(a) - cam.x) * k, l.hy + (y - l.hy) * k, k];
}
/** How flat the floor lies at this distance: a circle on the ground is drawn this much shorter than it is wide. */
export const floorTilt = (l: Lens, k = 1) => clamp(((FLOOR - l.hy) * k) / l.D, 0.05, 0.75);
/** Where a body of this apparent scale stands when it is that far from the lens. */
export const feetAt = (a: CameraAngle, scale: number) => LENSES[a].hy + (FLOOR - LENSES[a].hy) * scale;

/** Perspective in stage coordinates. X across, h up from the floor, z away from the lens. */
export class Space {
  private readonly sin: number;
  private readonly cos: number;
  /** Everything drawn now lies this far below, and this far beyond, the place the actors stand. */
  private drop = 0;
  private back = 0;
  /** The set has been slid this far, so that the same marks stand in another part of the room. */
  side = 0;
  /** `yaw` turns the whole set around the actors' mark, in degrees. */
  constructor(readonly ctx: Ctx, readonly cam: Cam, readonly lens: Lens, readonly yaw = 0) {
    const a = (yaw / 180) * Math.PI;
    this.sin = Math.sin(a);
    this.cos = Math.cos(a);
  }
  /** World floor position to lens position: across, and away. */
  v(X: number, z0: number): [number, number] { const z = z0 + this.back; const x = X + this.side - PIVOT; return [PIVOT + x * this.cos - z * this.sin, x * this.sin + z * this.cos]; }
  /** Draw a place seen from high above: from its own balcony, or its roof. */
  sunk(drop: number, back: number, fn: () => void) { this.drop = drop; this.back = back; fn(); this.drop = this.back = 0; }
  /** Is this spot on the far side of the actors, where the set belongs? */
  beyond(X: number, z: number, by = -60) { return this.v(X, z)[1] > by; }
  /** Where the lens itself stands in the world. */
  get eye(): [number, number] { const x = this.cam.x - PIVOT; return [PIVOT - this.side + x * this.cos - this.lens.D * this.sin, -x * this.sin - this.lens.D * this.cos]; }
  /** Could a thing of this reach, standing here, be in the picture? */
  inFrame(X: number, z: number, reach: number) {
    const [x, d] = this.v(X, z);
    if (d + reach < -this.lens.D * 0.72) return false;
    const s = this.k(d + reach);
    return Math.abs(x - this.cam.x) * s < 920 / Math.max(0.5, this.cam.zoom) + reach * this.k(d - reach);
  }
  private k(d: number) { return this.lens.D / Math.max(this.lens.D * 0.2, this.lens.D + d); }
  private put(x: number, h: number, d: number): [number, number] {
    const s = this.k(d);
    return [this.cam.x + (x - this.cam.x) * s, this.lens.hy + (FLOOR + this.drop - this.lens.hy - h) * s];
  }
  s(z: number, X = PIVOT) { return this.k(this.v(X, z)[1]); }
  p(X: number, h: number, z: number): [number, number] {
    const [x, d] = this.v(X, z);
    return this.put(x, h, d);
  }
  /** Fill a polygon given in space. */
  face(pts: [number, number, number][], fill: string | CanvasGradient, ink = 0) {
    const near = -this.lens.D * 0.72;
    const v = pts.map(([X, h, z]): [number, number, number] => { const [x, d] = this.v(X, z); return [x, h, d]; });
    let out = v;
    if (v.some((q) => q[2] < near)) {
      // Cut away whatever is behind the lens.
      out = [];
      v.forEach((b, i) => {
        const a = v[(i + v.length - 1) % v.length];
        if (a[2] >= near !== b[2] >= near) { const u = (near - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, near]); }
        if (b[2] >= near) out.push(b);
      });
      if (out.length < 3) return;
    }
    poly(this.ctx, out.map(([x, h, d]) => this.put(x, h, d)), fill);
    if (ink) { this.ctx.strokeStyle = '#070406'; this.ctx.lineWidth = ink; this.ctx.lineJoin = 'round'; this.ctx.stroke(); }
  }
  /** Hang a picture on a wall that runs from (x0, z0) to (x1, z1), left to right as seen from inside. Seen from behind it is not drawn. */
  wall(img: HTMLCanvasElement, x0: number, z0: number, x1: number, z1: number, h: number, strips = 48) {
    const { ctx } = this;
    const near = -this.lens.D * 0.72;
    // Square on to the lens there is no perspective to correct.
    if (Math.abs(this.v(x0, z0)[1] - this.v(x1, z1)[1]) < 2) strips = 1;
    const dw = img.width / strips;
    for (let i = 0; i < strips; i++) {
      const [ax, ad] = this.v(x0 + ((x1 - x0) * i) / strips, z0 + ((z1 - z0) * i) / strips);
      const [bx, bd] = this.v(x0 + ((x1 - x0) * (i + 1)) / strips, z0 + ((z1 - z0) * (i + 1)) / strips);
      if (ad < near || bd < near) continue;
      const [lx, ly] = this.put(ax, h, ad);
      const [rx, ry] = this.put(bx, h, bd);
      if (rx <= lx || rx < this.cam.x - 2600 || lx > this.cam.x + 2600) continue;
      const base = this.put((ax + bx) / 2, 0, (ad + bd) / 2)[1];
      ctx.save();
      ctx.transform((rx - lx) / dw, (ry - ly) / dw, 0, (base - (ly + ry) / 2) / img.height, lx, ly);
      ctx.drawImage(img, i * dw, 0, dw, img.height, 0, 0, dw + (dw * 1.4) / (rx - lx), img.height);
      ctx.restore();
    }
  }
  /** Draw art on an upright face at (X, z) that runs along +x (or along `dir`). It is skewed with the wall and skipped from behind. */
  panel(X: number, z: number, fn: (c: Ctx) => void, dir: [number, number] = [1, 0]) {
    const [ox, oy] = this.p(X, 0, z);
    const [ax, ay] = this.p(X - dir[0] * 150, 0, z - dir[1] * 150);
    const [bx, by] = this.p(X + dir[0] * 150, 0, z + dir[1] * 150);
    if (bx <= ax) return;
    const { ctx } = this;
    ctx.save();
    ctx.transform((bx - ax) / 300, (by - ay) / 300, 0, this.s(z, X), ox, oy);
    fn(ctx);
    ctx.restore();
  }
  /** Draw flat art standing upright at depth z: x across the stage, y = 0 on the floor, negative up. */
  plane(z: number, fn: (c: Ctx) => void, X = PIVOT) {
    const { ctx, cam, lens: l } = this;
    const [x, d] = this.v(X, z);
    if (d < -l.D * 0.7) return;
    const s = this.k(d);
    ctx.save();
    ctx.transform(s, 0, 0, s, cam.x + (x - X - cam.x) * s, l.hy + (FLOOR + this.drop - l.hy) * s);
    fn(ctx);
    ctx.restore();
  }
  /** Draw on the floor around (X, z), foreshortened by the lens. */
  ground(X: number, z: number, fn: (c: Ctx) => void, up = 0) {
    if (!this.beyond(X, z, -this.lens.D * 0.6)) return;
    // From under it, the top of a thing cannot be seen.
    if (up && FLOOR - up - this.lens.hy < 20) return;
    const [x, y] = this.p(X, up, z);
    const { ctx } = this;
    const s = this.s(z, X);
    ctx.save();
    ctx.transform(s, 0, 0, clamp(((FLOOR - up + this.drop - this.lens.hy) * s * s) / this.lens.D, 0.035, 0.75), x, y);
    ctx.rotate(-(this.yaw / 180) * Math.PI);
    fn(ctx);
    ctx.restore();
  }
  /** Is this floor seen at all? A low lens looks along it. */
  get edgeOn() { return FLOOR + this.drop - this.lens.hy < 40; }
}
/** Run `fn` in stage coordinates under this shot's framing. */
export function onStage(ctx: Ctx, cam: Cam, l: Lens, fn: (s: Space) => void, view = 0) {
  ctx.save();
  ctx.transform(...(project(cam, 1) as Mat));
  fn(new Space(ctx, cam, l, view + (cam.orbit ?? 0)));
  ctx.restore();
}
/** Drag the finished picture sideways, as a fast pan does. */
export function motionBlur(ctx: Ctx, px: number) {
  ctx.save();
  ctx.globalAlpha = 0.5;
  for (let d = 3; d < px; d *= 2) { ctx.drawImage(ctx.canvas, d, 0, 1600, 900); }
  ctx.restore();
}

/* ------------------------------------------------ lasting battle damage --- */
export interface LiveScar { scar: BattleScar; age: number; /** Which way the lens faced when it happened. */ view?: number }

/** Craters, scorch, frost and broken blades. Drawn between the set and the actors, from cue data alone, so seeking backwards un-breaks the floor. */
export function paintScars(ctx: Ctx, cam: Cam, l: Lens, scars: LiveScar[], time: number, view = 0) {
  if (!scars.length) return;
  // A mark stays where it was made in the room, so it moves across the frame when the lens looks another way.
  scars.forEach(({ scar: q, age, view: then = 0 }, i) => onStage(ctx, cam, l, (sp) => {
    if (!sp.inFrame(q.at[0], q.at[1], 420)) return;
    const seed = Math.round(q.at[0] * 7 + q.at[1] * 13) + i * 101;
    if (q.type === 'shards') bladePieces(sp, q, age, seed, time);
    else if (q.type === 'tongs') fallenTongs(sp, q, age);
    else {
      sp.ground(q.at[0], q.at[1], (c) => mark(c, q, age, seed, time), q.up);
      // Over the lip and down the front of the stone.
      if (q.type === 'blood' && q.up && sp.eye[1] < q.at[1] - 70) sp.plane(q.at[1] - 68, (c) => {
        for (const [w, fill] of [[1, '#1d0206'], [0.72, '#7d0b14']] as const) [[-78, 0.55, 15], [-30, 1, 21], [16, 0.72, 17], [70, 0.36, 12]].forEach(([dx, far, r], k) => { const d = 84 * far * (1 - Math.exp(-Math.max(0, age - k * 160) / 900)); c.fillStyle = fill; c.beginPath(); c.moveTo(q.at[0] + dx - r * w * 1.7, -q.up! - 2); c.quadraticCurveTo(q.at[0] + dx - r * w * 0.5, -q.up! + d * 0.4, q.at[0] + dx - r * w * 0.55, -q.up! + d); c.arc(q.at[0] + dx, -q.up! + d, r * w * 0.62, Math.PI, 0, true); c.quadraticCurveTo(q.at[0] + dx + r * w * 0.5, -q.up! + d * 0.4, q.at[0] + dx + r * w * 1.7, -q.up! - 2); c.fill(); });
      }, q.at[0]);
    }
  }, view - then));
}

function mark(c: Ctx, q: BattleScar, age: number, seed: number, time: number) {
  const size = (q.size ?? 1) * 130;
  const r = rng(seed);
  const grow = 1 - Math.pow(1 - clamp(age / 130), 3);
  const blob = (rad: number, rough: number, fill: string) => {
    c.beginPath();
    for (let k = 0; k < 18; k++) { const a = (k / 18) * TAU; const d = rad * grow * (1 - rough / 2 + r() * rough); c.lineTo(Math.cos(a) * d, Math.sin(a) * d); }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
  };
  if (q.type === 'blood') {
    // It goes on spreading for as long as we look at it, and the light lies on it.
    const wide = 0.25 + 0.75 * (1 - Math.exp(-age / 1300)); const drops = Array.from({ length: 13 }, (_, k) => { const a = k * 2.4; const d = Math.sqrt(k / 13) * size; return [Math.cos(a) * d, Math.sin(a) * d, size * (0.34 + r() * 0.2)] as const; });
    const flung = Array.from({ length: 16 }, () => { const a = r() * TAU; const d = size * (1.25 + r() * 1.1); return [Math.cos(a) * d, Math.sin(a) * d, 4 + r() * size * 0.09] as const; });
    for (const [k, fill, o] of [[1.14, '#1d0206', 0], [1, '#6d0710', 0], [0.6, '#960f19', -4]] as const) { c.fillStyle = fill; for (const [x, y, w] of drops) { c.beginPath(); c.arc(x * wide, y * wide + o, w * k * wide, 0, TAU); c.fill(); } if (k > 0.6) for (const [x, y, w] of flung) { c.beginPath(); c.arc(x * grow, y * grow, w * k, 0, TAU); c.fill(); } }
    c.fillStyle = 'rgba(255,186,170,.6)'; for (const [x, y, w] of [[-0.3, -0.34, 0.4], [0.34, -0.1, 0.24]]) { c.beginPath(); c.ellipse(x * size * wide, y * size * wide, w * size * wide, w * size * 0.16 * wide, -0.12, 0, TAU); c.fill(); }
  } else if (q.type === 'crater') {
    // Radial cracks first, then the broken plates tilting into the hole.
    c.lineJoin = 'round';
    for (let k = 0; k < 13; k++) {
      let a = (k / 13) * TAU + r() * 0.35;
      let d = size * 0.35;
      const long = size * (1.1 + r() * 1.5) * grow;
      const pts: [number, number][] = [];
      while (d < long) { pts.push([Math.cos(a) * d, Math.sin(a) * d]); d += size * (0.16 + r() * 0.22); a += (r() - 0.5) * 0.34; }
      pts.forEach(([x, y], n) => { if (!n) return; c.beginPath(); c.moveTo(...pts[n - 1]); c.lineTo(x, y); c.lineWidth = 12 * (1 - n / pts.length) + 1.5; c.strokeStyle = '#050304'; c.stroke(); });
    }
    blob(size * 0.86, 0.35, '#0b0809');
    for (let k = 0; k < 11; k++) {
      const a = (k / 11) * TAU + r() * 0.3;
      const d = size * (0.72 + r() * 0.3) * grow;
      const w = size * (0.17 + r() * 0.13);
      c.save(); c.translate(Math.cos(a) * d, Math.sin(a) * d); c.rotate(a);
      poly(c, [[-w, -w * 0.8], [w * 0.7, -w], [w, w * 0.7], [-w * 0.6, w]], '#41363a');
      poly(c, [[-w, -w * 0.8], [w * 0.7, -w], [w * 0.4, -w * 0.3], [-w * 0.7, -w * 0.1]], '#75656a');
      c.restore();
    }
    blob(size * 0.48, 0.3, '#030203');
    const hot = Math.exp(-age / 1500);
    c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, size * 1.2, '255,120,40', hot * 0.8); c.globalCompositeOperation = 'source-over';
  } else if (q.type === 'scorch') {
    c.globalAlpha = 0.5; blob(size * 1.5, 0.4, '#080405');
    c.globalAlpha = 0.92; blob(size, 0.55, '#030202');
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'lighter';
    const live = 0.25 + 0.75 * Math.exp(-age / 2600);
    for (let k = 0; k < 16; k++) { const a = r() * TAU; const d = size * (0.5 + r() * 0.6); glow(c, Math.cos(a) * d, Math.sin(a) * d, 16 + r() * 22, '255,96,30', live * (0.45 + 0.4 * Math.sin(time * 0.004 + k * 2))); }
    c.globalCompositeOperation = 'source-over';
  } else if (q.type === 'slice') {
    // One clean cut through the paving, its lips lifted and still warm.
    const a = -0.35 + r() * 0.7;
    c.rotate(a);
    const long = size * 2.7 * grow;
    poly(c, [[-long, 0], [-long * 0.2, -size * 0.13], [long, 0], [long * 0.1, size * 0.1]], '#050304');
    c.lineWidth = 5; c.strokeStyle = '#85757a';
    c.beginPath(); c.moveTo(-long, -2); c.lineTo(-long * 0.2, -size * 0.13); c.lineTo(long, -2); c.stroke();
    c.lineWidth = 3; c.strokeStyle = '#120d10';
    for (let k = 0; k < 7; k++) { const x = (r() * 1.6 - 0.8) * long; const y = (r() < 0.5 ? -1 : 1) * size * (0.2 + r() * 0.35) * grow; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + (r() - 0.5) * 60, y); c.stroke(); }
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.exp(-age / 900); c.lineWidth = 7; c.strokeStyle = '#ffd9a0'; c.beginPath(); c.moveTo(-long * 0.95, 0); c.lineTo(long * 0.95, 0); c.stroke();
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  } else {
    glow(c, 0, 0, size * 1.9 * grow, '170,220,255', 0.5);
    c.strokeStyle = 'rgba(225,245,255,.8)';
    for (let k = 0; k < 15; k++) {
      const a = (k / 15) * TAU + r() * 0.3;
      const d = size * (0.7 + r()) * grow;
      c.lineWidth = 5;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * d, Math.sin(a) * d); c.stroke();
      c.lineWidth = 3;
      for (const u of [0.45, 0.7]) for (const w of [-0.5, 0.5]) { c.beginPath(); c.moveTo(Math.cos(a) * d * u, Math.sin(a) * d * u); c.lineTo(Math.cos(a) * d * u + Math.cos(a + w) * d * 0.22, Math.sin(a) * d * u + Math.sin(a + w) * d * 0.22); c.stroke(); }
    }
  }
}

/** Knocked out of the air: end over end to the floor, one clatter, and there they stay. */
function fallenTongs(sp: Space, q: BattleScar, age: number) {
  const [fx, fy] = q.from ?? [q.at[0], 400]; const [lx, ly] = sp.p(q.at[0], 6, q.at[1]); const c = sp.ctx; const s = sp.s(q.at[1], q.at[0]);
  const T = 560; const B = 230; const REST = 0.22; let [x, y, rot, flat] = [lx, ly, REST, clamp((FLOOR - sp.lens.hy) / 700, 0.26, 0.8)];
  if (age < T) { const u = age / T; const g = 0.0024; const vy = (ly - fy - 0.5 * g * T * T) / T; x = fx + (lx - 50 - fx) * u; y = fy + vy * age + 0.5 * g * age * age; rot = REST + (age - T) * 0.017; flat = 1; }
  else if (age < T + B) { const u = (age - T) / B; x = lx - 50 * (1 - u); y = ly - 4 * 34 * u * (1 - u); rot = REST + Math.sin(u * Math.PI) * 0.5; flat = 1 + (flat - 1) * u; }
  c.save(); c.translate(x, y); c.scale(s * 0.86, s * 0.86 * flat); c.rotate(rot); tongsArt(c); c.restore();
}
/** A blade's pieces: thrown from the break, one bounce, then lying where they fell and cooling. */
function bladePieces(sp: Space, q: BattleScar, age: number, seed: number, time: number) {
  const r = rng(seed);
  const [fx, fy] = q.from ?? [q.at[0], 420];
  const c = sp.ctx;
  const cool = 0.3 + 0.7 * Math.exp(-age / 5200);
  for (let i = 0; i < (q.count ?? 20); i++) {
    const spread = (q.size ?? 1) * 460;
    const X = q.at[0] + (r() - 0.5) * 2 * spread;
    const z = q.at[1] + (r() - 0.35) * 260;
    const flight = 420 + r() * 520;
    const size = 11 + r() * 24;
    const spin = (r() - 0.5) * 0.03;
    const rest = r() * TAU;
    const gold = r() > 0.35;
    const [lx, ly] = sp.p(X, 0, z);
    let x = lx;
    let y = ly;
    let rot = rest;
    let flat = clamp((FLOOR - sp.lens.hy) / 900, 0.16, 0.7);
    const hop = 150 + r() * 120;
    if (age < flight) {
      // y = y0 + vy t + g t²/2, solved so that it lands on its mark.
      const g = 0.0022;
      const vy = (ly - fy - 0.5 * g * flight * flight) / flight;
      const u = age / flight;
      x = fx + (lx - 40 * Math.sign(lx - fx) - fx) * u;
      y = fy + vy * age + 0.5 * g * age * age;
      rot = rest + (age - flight) * spin;
      flat = 0.8;
    } else if (age < flight + hop) {
      const u = (age - flight) / hop;
      x = lx - 40 * Math.sign(lx - fx) * (1 - u);
      y = ly - 4 * 26 * u * (1 - u);
      rot = rest + u * 0.6 - 0.6;
    }
    const s = sp.s(z, X);
    c.save();
    c.translate(x, y);
    c.scale(s, s * flat);
    c.globalCompositeOperation = 'lighter';
    glow(c, 0, 0, size * 2.6, gold ? '255,140,40' : '255,70,30', cool * (0.55 + 0.12 * Math.sin(time * 0.006 + i)));
    c.globalCompositeOperation = 'source-over';
    c.rotate(rot);
    poly(c, [[-size, -size * 0.1], [-size * 0.2, -size * 0.42], [size, size * 0.05], [size * 0.1, size * 0.4]], '#4a150b');
    c.globalAlpha = 0.35 + 0.65 * cool;
    poly(c, [[-size * 0.8, -size * 0.06], [-size * 0.15, -size * 0.28], [size * 0.8, size * 0.03], [size * 0.06, size * 0.24]], gold ? '#ffb24a' : '#ff6a2c');
    poly(c, [[-size * 0.4, 0], [size * 0.5, 0.5], [0, size * 0.12]], '#fff1c4');
    c.restore();
  }
}
