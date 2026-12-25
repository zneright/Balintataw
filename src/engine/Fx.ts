import type { Ambient, At, Cue, TrailStyle, VfxCue } from '../types/episode';
import { H, TAU, W, clamp, project, rng, type Cam, type Mat } from './math';
import { glow, okir, poly, type Ctx } from './paint';
import type { Sweep } from './PlaybackEngine';
import { PAINTED } from './fxPainted';
import { emits, type SpellLight } from './HighFantasyRenderer';
import { mandalaCue } from './MagicCircleRenderer';
import { greatChain } from './mythPlaces';
import { ChainSim, coil, tumble, type LooseLink } from '../physics/chain';

type Kind = 'spark' | 'shard' | 'smoke' | 'flame' | 'frost' | 'mud' | 'flake';
interface P {
  kind: Kind; x: number; y: number; vx: number; vy: number; age: number; life: number;
  size: number; rgb: string; rot: number; vr: number; grav: number; drag: number;
  /** Drawn as a carved flame in these tones, outside in, instead of as light. */
  tongue?: string[];
}
interface Emitter { cue: VfxCue; left: number; total: number; carry: number; /** Where it began: painted strokes do not follow the hand. */ pin?: [number, number]; seed?: number; /** The real path of the blade a smear is painted from. */ blade?: string; path?: Sweep[]; chain?: { sim: ChainSim; behind: boolean[]; long: number } }
interface Ring { x: number; y: number; age: number; life: number; rgb: string; r: number; /** Strength of the light inside the ring. */ fill?: number }

/** One swing: where the edge has been, newest last. */
interface Trail { cue: VfxCue; left: number; pts: { x: number; y: number; hx: number; hy: number; /** The body it turns about. */ px: number; py: number; age: number }[] }
const TRAIL_MS = 210;
interface Stone { x: number; y: number; vx: number; vy: number; rot: number; vr: number; size: number; shape: [number, number][]; age: number; rest: boolean }
const RUNE = ['M-14,-24 L14,-24 L0,0 L14,24 L-14,24', 'M-15,24 L0,-24 L15,24 M-8,6 L8,6', 'M-15,-16 Q0,20 15,-16 M0,4 L0,24', 'M-13,-24 L-13,24 M-13,0 L15,-20 M-13,0 L15,20'].map((d) => new Path2D(d));
/** body, edge, core of each smear; `dark` ones are painted, not lit. */
const SMEAR: Record<TrailStyle, { body: string; edge: string; core: string; dark?: boolean }> = {
  steel: { body: '150,170,200', edge: '215,228,245', core: '255,255,255' }, fire: { body: '214,48,16', edge: '255,138,40', core: '255,240,180' },
  crimson: { body: '176,12,28', edge: '255,60,50', core: '255,214,170' }, frost: { body: '10,8,18', edge: '96,150,210', core: '205,238,255', dark: true },
  chain: { body: '110,124,150', edge: '190,204,226', core: '255,255,255' }, solar: { body: '236,150,34', edge: '255,218,120', core: '255,252,232' },
  plasma: { body: '90,170,255', edge: '255,232,150', core: '255,255,255' }, soul: { body: '84,30,150', edge: '190,120,255', core: '244,226,255' },
  eclipse: { body: '8,5,12', edge: '255,196,70', core: '255,250,226', dark: true },
};
/** Flat tones for the drawn scrolls of each style, outside in, with their ink. */
const WOODBLOCK: Partial<Record<TrailStyle, { fills: string[]; ink: string }>> = {
  fire: { fills: ['#c2230f', '#ff7418', '#ffd45e'], ink: '#1d0405' }, crimson: { fills: ['#8d0b1c', '#e52a26', '#ffb04e'], ink: '#16030a' },
  frost: { fills: ['#1c4f8c', '#79bdf0', '#f1fbff'], ink: '#050a1a' }, steel: { fills: ['#8296b8', '#e8f0fc'], ink: '#141926' },
  solar: { fills: ['#c9761a', '#ffc64a', '#fff6d0'], ink: '#2a1204' }, plasma: { fills: ['#2b66d8', '#8fd0ff', '#fff3b8'], ink: '#061030' },
  soul: { fills: ['#47168a', '#a661f2', '#f0dcff'], ink: '#10031f' }, eclipse: { fills: ['#0b0712', '#5d3a12', '#ffca55'], ink: '#ffb63e' },
};
const RGB = {
  ember: '255,140,40', hot: '255,226,160', gold: '255,204,84', crimson: '255,66,38', shadow: '118,72,190',
  frost: '190,230,255', white: '240,246,255', steel: '170,178,196', smoke: '58,48,50', mud: '40,32,30',
};
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

const flakes = (() => {
  const r = rng(77);
  return Array.from({ length: 190 }, () => ({ x: r() * W, y: r() * H, d: 0.25 + r() * 1.5, p: r() * TAU, s: r() }));
})();
const boulders = (() => {
  const r = rng(12);
  return Array.from({ length: 13 }, () => {
    const n = 6 + Math.floor(r() * 3);
    return {
      x: r() * W, y: 90 + r() * 560, d: 0.4 + r() * 0.8, p: r() * TAU, s: 12 + r() * 34,
      pts: Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU; const q = 0.68 + r() * 0.4; return [Math.cos(a) * q, Math.sin(a) * q * 0.8]; }),
    };
  });
})();
/** Layered value noise, small enough to threshold every frame, biased so the edges of the picture go first. */
let ash: { c: HTMLCanvasElement; x: Ctx; img: ImageData; noise: Float32Array } | null = null;
function makeAsh() {
  const w = 320; const h = 180;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d')!;
  const noise = new Float32Array(w * h);
  const r = rng(1913);
  let sum = 0;
  for (const [cell, amp] of [[52, 1], [24, 0.6], [11, 0.34], [5, 0.2], [2, 0.1]]) {
    const gw = Math.ceil(w / cell) + 2;
    const g = Float32Array.from({ length: gw * (Math.ceil(h / cell) + 2) }, () => r());
    const s = (t: number) => t * t * (3 - 2 * t);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const gx = Math.floor(i / cell); const gy = Math.floor(j / cell);
      const u = s(i / cell - gx); const v = s(j / cell - gy);
      const a = g[gy * gw + gx] * (1 - u) + g[gy * gw + gx + 1] * u;
      const b = g[(gy + 1) * gw + gx] * (1 - u) + g[(gy + 1) * gw + gx + 1] * u;
      noise[j * w + i] += (a * (1 - v) + b * v) * amp;
    }
    sum += amp;
  }
  let lo = 9; let hi = 0;
  for (let k = 0; k < noise.length; k++) { const dx = ((k % w) / w - 0.5) * 2; const dy = (Math.floor(k / w) / h - 0.5) * 2; noise[k] = noise[k] / sum - Math.min(1, Math.hypot(dx, dy)) * 0.3; lo = Math.min(lo, noise[k]); hi = Math.max(hi, noise[k]); }
  for (let k = 0; k < noise.length; k++) noise[k] = 0.02 + 0.98 * ((noise[k] - lo) / (hi - lo));
  return { c, x, img: x.createImageData(w, h), noise };
}
const mod = (v: number, m: number) => ((v % m) + m) % m;

export class Fx {
  private ps: P[] = [];
  private emitters: Emitter[] = [];
  private rings: Ring[] = [];
  private trails: Trail[] = [];
  /** Fixed points on the stage move with an orbiting lens. */
  warp: (x: number, y: number, z?: number) => [x: number, y: number, k: number] = (x, y) => [x, y, 1];
  /** The weight of the world, set by the stage every frame. */
  weight = 1;
  private rings3: LooseLink[] = [];
  private stones: Stone[] = [];
  constructor(private anchors: Map<string, [number, number]>, private sweeps: Map<string, Sweep[]> = new Map()) {}

  clear() { this.ps = []; this.emitters = []; this.rings = []; this.trails = []; this.rings3 = []; this.stones = []; }
  /** Whose weapon draws this smear: named outright, or whoever stands armed at its pivot. */
  private bladeNear(v: VfxCue, x: number, y: number): string | undefined {
    if (typeof v.blade === 'string') return v.blade;
    if (typeof v.at === 'string') { const tip = v.at.replace(/\.\w+$/, '.tip'); return this.anchors.has(tip) ? tip : undefined; }
    let best: string | undefined; let near = 300;
    this.anchors.forEach(([ax, ay], k) => { if (!k.endsWith('.chest')) return; const d = Math.hypot(ax - x, ay - y); if (d < near) { near = d; best = k.replace('.chest', '.tip'); } });
    return best;
  }
  /** On an ordinary cut the old shot's debris must not hang in the new framing. */
  cut() { this.clear(); }

  cue(c: Cue) {
    if (c.erosion) this.emitters.push({ cue: { type: 'erode', amount: -1 }, left: c.erosion, total: c.erosion, carry: 0 });
    if (!c.vfx) return;
    (Array.isArray(c.vfx) ? c.vfx : [c.vfx]).forEach((v) => this.trigger(v));
  }
  private at(v: { at?: At }): [number, number] { const [x, y] = this.spot(v); return [x, y]; }
  /** And how near the lens it is. */
  private spot(v: { at?: At }): [number, number, number?] {
    if (!v.at) return [W / 2, H / 2];
    return typeof v.at === 'string' ? this.anchors.get(v.at) ?? [W / 2, H / 2] : this.warp(v.at[0], v.at[1], v.at[2]);
  }
  private add(kind: Kind, x: number, y: number, o: Partial<P>) {
    if (this.ps.length > 1300) this.ps.shift();
    const p: P = { kind, x, y, vx: 0, vy: 0, age: 0, life: 600, size: 3, rgb: RGB.ember, rot: rnd(0, TAU), vr: 0, grav: 0, drag: 0, ...o };
    // Some of the fire is light; the rest is drawn.
    if (kind === 'flame' && p.size > 24 && p.size < 90 && Math.random() < 0.3) { const [q, g, b] = p.rgb.split(',').map(Number); p.tongue = b > q ? WOODBLOCK.frost!.fills : g < 60 && b > 60 ? [`rgb(${p.rgb})`, '#e9b8ff'] : WOODBLOCK.fire!.fills; }
    this.ps.push(p);
  }
  private burst(v: VfxCue, x: number, y: number, n: number, rgb: () => string) {
    const dir = ((v.angle ?? -90) * Math.PI) / 180;
    const spread = v.angle === undefined ? Math.PI : 0.95;
    for (let i = 0; i < n; i++) {
      const a = dir + rnd(-spread, spread);
      const sp = rnd(0.12, 1.35) * (0.6 + Math.random() * 0.6);
      this.add('spark', x, y, { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.12, life: rnd(260, 1150), size: rnd(1.2, 4.2), rgb: rgb(), grav: 0.0016, drag: 0.0011 });
    }
  }

  trigger(v: VfxCue) {
    const [x, y] = this.at(v);
    const n = v.amount ?? 1;
    switch (v.type) {
      case 'sparks':
        this.burst(v, x, y, 110 * n, () => (Math.random() < 0.4 ? RGB.hot : RGB.ember));
        this.rings.push({ x, y, age: 0, life: 260, rgb: RGB.hot, r: 170 * n });
        break;
      case 'goldSparks': this.burst(v, x, y, 90 * n, () => (Math.random() < 0.5 ? RGB.gold : RGB.hot)); break;
      case 'shadowSparks': this.burst(v, x, y, 70 * n, () => RGB.shadow); break;
      case 'ring': this.rings.push({ x, y, age: 0, life: v.dur ?? 520, rgb: v.color ?? RGB.white, r: 620 * n }); break;
      case 'shards':
        for (let i = 0; i < 46 * n; i++) {
          const a = rnd(0, TAU);
          const sp = rnd(0.15, 1.5);
          this.add('shard', x + rnd(-40, 40), y + rnd(-30, 30), { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.25, life: rnd(700, 1900), size: rnd(8, 38), rgb: v.color ?? (Math.random() < 0.45 ? RGB.ember : RGB.steel), vr: rnd(-0.015, 0.015), grav: 0.0011, drag: 0.0006 });
        }
        break;
      case 'dust':
        for (let i = 0; i < 34 * n; i++) this.add('smoke', x + rnd(-260, 260), y + rnd(-16, 16), { vx: rnd(-0.16, 0.16), vy: rnd(-0.12, 0.02), life: rnd(900, 2200), size: rnd(40, 130), rgb: '92,78,74', drag: 0.001 });
        break;
      case 'mud':
        for (let i = 0; i < 50 * n; i++) this.add('mud', x + rnd(-50, 50), y, { vx: rnd(-0.5, 0.5), vy: rnd(-0.75, -0.1), life: rnd(400, 900), size: rnd(3, 11), rgb: RGB.mud, grav: 0.0022 });
        break;
      case 'ashBurst':
        for (let i = 0; i < 80 * n; i++) this.add('flake', x + rnd(-120, 120), y + rnd(-150, 150), { vx: rnd(-0.7, 0.7), vy: rnd(-0.3, 0.2), life: rnd(900, 2600), size: rnd(2, 7), rgb: '150,140,140', vr: rnd(-0.004, 0.004), grav: 0.0001, drag: 0.0012 });
        break;
      case 'debris':
        for (let i = 0; i < 26 * n; i++) this.add('shard', x + rnd(-90, 90), y + rnd(-30, 10), { vx: rnd(-0.75, 0.75), vy: rnd(-1.15, -0.2), life: rnd(700, 1700), size: rnd(7, 34), rgb: v.color ?? (Math.random() < 0.5 ? '64,54,60' : '104,90,92'), vr: rnd(-0.012, 0.012), grav: 0.0019, drag: 0.0004 });
        this.trigger({ type: 'dust', at: [x, y], amount: 0.5 * n });
        break;
      case 'kickup': {
        // Grit off a boot: thrown the way the sole is grinding, with real weight.
        const a = ((v.angle ?? -90) * Math.PI) / 180;
        for (let i = 0; i < 7 * n; i++) { const q = a + rnd(-0.45, 0.45); const sp = rnd(0.2, 0.75) * n; this.add('shard', x + rnd(-16, 16), y - 4, { vx: Math.cos(q) * sp, vy: Math.sin(q) * sp - 0.12, life: rnd(320, 760), size: rnd(3, 9), rgb: Math.random() < 0.4 ? '122,106,104' : '70,58,62', vr: rnd(-0.02, 0.02), grav: 0.0026 }); }
        for (let i = 0; i < 3 * n; i++) this.add('smoke', x + rnd(-20, 20), y - rnd(0, 20), { vx: Math.cos(a) * rnd(0.05, 0.3), vy: rnd(-0.12, -0.02), life: rnd(500, 1100), size: rnd(26, 70), rgb: '120,104,98', drag: 0.002 });
        if (v.color) this.burst({ ...v, angle: v.angle ?? -90 }, x, y - 4, 9 * n, () => v.color!);
        break;
      }
      case 'smear': case 'impact': {
        const total = v.dur ?? (v.type === 'smear' ? 230 : 95);
        this.emitters.push({ cue: v, left: total, total, carry: 0, pin: [x, y], seed: Math.floor(Math.random() * 9999), ...(v.type === 'smear' && { blade: this.bladeNear(v, x, y), path: [] }) });
        break;
      }
      case 'rune': this.emitters.push({ cue: v, left: v.dur ?? 4000, total: v.dur ?? 4000, carry: 0, pin: [x, y], seed: Math.floor(Math.random() * 99) }); break;
      case 'rubble':
        for (let i = 0; i < 16 * n; i++) {
          const a = rnd(0, TAU);
          const size = rnd(12, 66) * (Math.random() < 0.2 ? 1.5 : 1);
          this.stones.push({ x: x + Math.cos(a) * rnd(120, 780), y: y + Math.sin(a) * rnd(40, 330), vx: rnd(-0.02, 0.02), vy: rnd(-0.03, 0.01), rot: rnd(0, TAU), vr: rnd(-0.0012, 0.0012), size, age: 0, rest: false, shape: Array.from({ length: 7 }, (_, k) => { const b = (k / 7) * TAU - 2.6; const d = rnd(0.72, 1.05); return [Math.cos(b) * d, Math.sin(b) * d]; }) });
        }
        break;
      case 'trail': this.trails.push({ cue: v, left: v.dur ?? 260, pts: [] }); break;
      case 'splash': {
        // A crown of water: sheets thrown outwards, then droplets falling back.
        for (let i = 0; i < 46 * n; i++) {
          const a = -Math.PI / 2 + rnd(-1.15, 1.15);
          const sp = rnd(0.35, 1.5) * Math.sqrt(n);
          this.add('spark', x + rnd(-60, 60) * n, y, { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: rnd(420, 1250), size: rnd(2, 6.4), rgb: Math.random() < 0.4 ? RGB.white : '150,206,236', grav: 0.0026, drag: 0.0007 });
        }
        for (let i = 0; i < 9 * n; i++) this.add('frost', x + rnd(-130, 130) * n, y - rnd(0, 70), { vx: rnd(-0.12, 0.12), vy: rnd(-0.2, -0.04), life: rnd(700, 1500), size: rnd(50, 120) * n, rgb: '214,236,248' });
        this.rings.push({ x, y, age: 0, life: 620, rgb: '190,226,244', r: 300 * n });
        break;
      }
      case 'drips':
        this.add('spark', x, y, { vx: rnd(-0.02, 0.02), vy: 0.05, life: rnd(380, 640), size: rnd(1.6, 3) * n, rgb: '196,226,244', grav: 0.0022 });
        break;
      case 'steam':
        for (let i = 0; i < 46 * n; i++) this.add('smoke', x + rnd(-300, 300) * n, y + rnd(-60, 60), { vx: rnd(-0.42, 0.42), vy: rnd(-0.5, -0.02), life: rnd(1100, 3400), size: rnd(80, 210), rgb: Math.random() < 0.3 ? '236,206,190' : '206,216,230', drag: 0.0009 });
        this.rings.push({ x, y, age: 0, life: 700, rgb: '255,240,230', r: 700 * n });
        break;
      default: this.emitters.push({ cue: v, left: v.dur ?? 900, total: v.dur ?? 900, carry: 0 });
    }
  }

  private emit(e: Emitter, dt: number) {
    const v = e.cue;
    // On the first frame of a shot nobody has taken their mark yet.
    if (typeof v.at === 'string' && !this.anchors.has(v.at)) return;
    const n = v.amount ?? 1;
    const [x, y] = this.at(v);
    if (v.type === 'grind') {
      if (Math.random() < 0.55) this.burst({ ...v, angle: rnd(-160, -20) }, x, y, 5, () => (Math.random() < 0.5 ? RGB.hot : RGB.ember));
      return;
    }
    const rate = { wave: 0.42, blaze: 0.16, firestorm: 0.5, drain: 0.16, fire: 0.22, frostMist: 0.06, aura: 0.1, solar: 0.12, choir: 0.0032, gravity: 0.2 }[v.type as 'wave' | 'blaze' | 'firestorm' | 'drain' | 'fire' | 'frostMist' | 'aura' | 'solar' | 'choir' | 'gravity'] ?? 0;
    e.carry += rate * dt * n;
    while (e.carry >= 1) {
      e.carry--;
      if (v.type === 'wave') {
        // Runs along the floor and stands up as it goes.
        const k = 1 - e.left / e.total;
        const front = x + (v.angle === 180 ? -1 : 1) * k * 1150;
        const c = SMEAR[v.style ?? 'fire'];
        this.add('flame', front + rnd(-50, 50), y - rnd(0, 250) * (0.5 + 0.5 * Math.sin(k * Math.PI)), { vx: v.angle === 180 ? -0.25 : 0.25, vy: rnd(-0.5, -0.1), life: rnd(240, 560), size: rnd(26, 80), rgb: Math.random() < 0.35 ? c.core : Math.random() < 0.6 ? c.edge : c.body, grav: -0.0003 });
      } else if (v.type === 'blaze') {
        this.add('flame', x + rnd(-430, 430) * n, y + rnd(-14, 14), { vx: rnd(-0.03, 0.03), vy: rnd(-0.34, -0.08), life: rnd(420, 1000), size: rnd(18, 58), rgb: v.color ?? (Math.random() < 0.35 ? RGB.crimson : Math.random() < 0.2 ? RGB.hot : RGB.ember), grav: -0.0002 });
      } else if (v.type === 'firestorm') {
        this.add('flame', rnd(-60, 1660), y + rnd(-70, 60), { vx: rnd(-0.6, 0.6), vy: rnd(0.02, 0.34), life: rnd(500, 1100), size: rnd(50, 150), rgb: Math.random() < 0.4 ? RGB.crimson : Math.random() < 0.3 ? RGB.hot : RGB.ember, grav: -0.0004 });
      } else if (v.type === 'drain' || v.type === 'gravity') {
        const a = rnd(0, TAU);
        const r = rnd(220, 620);
        const life = rnd(380, 720);
        this.add('spark', x + Math.cos(a) * r, y + Math.sin(a) * r * 0.7, { vx: (-Math.cos(a) * r) / life, vy: (-Math.sin(a) * r * 0.7) / life, life, size: rnd(2, 5), rgb: v.color ?? (Math.random() < 0.5 ? RGB.hot : RGB.ember) });
      } else if (v.type === 'fire') {
        // Blades burn along their whole length: spread between the hand and the tip.
        let px = x;
        let py = y;
        if (typeof v.at === 'string' && v.at.endsWith('.tip')) {
          const h = this.anchors.get(v.at.replace('.tip', '.hand'));
          if (h) { const k = Math.random(); px = x + (h[0] - x) * k * 0.86; py = y + (h[1] - y) * k * 0.86; }
        }
        const a = ((v.angle ?? -90) * Math.PI) / 180 + rnd(-0.4, 0.4);
        const sp = v.angle === undefined ? rnd(0.05, 0.24) : rnd(0.5, 1.1);
        this.add('flame', px + rnd(-6, 6), py + rnd(-6, 6), { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: rnd(220, 620), size: rnd(14, 44), rgb: v.color ?? (Math.random() < 0.3 ? RGB.crimson : RGB.ember), grav: -0.0004 });
      } else if (v.type === 'choir') {
        this.rings.push({ x, y, age: 0, life: 1500, rgb: v.color ?? '222,236,255', r: 1100, fill: 0.16 });
        for (let i = 0; i < 16; i++) { const a = rnd(0, TAU); const r = rnd(160, 420); this.add('spark', x + Math.cos(a) * r, y + Math.sin(a) * r, { vx: Math.cos(a) * 0.3, vy: Math.sin(a) * 0.3, life: rnd(700, 1500), size: rnd(1.5, 4), rgb: RGB.white }); }
      } else if (v.type === 'solar') {
        this.add('spark', x + rnd(-150, 150), y + rnd(-30, 60), { vx: rnd(-0.08, 0.08), vy: rnd(-0.42, -0.08), life: rnd(700, 1700), size: rnd(1.5, 5), rgb: Math.random() < 0.5 ? '255,246,214' : RGB.gold });
      } else if (v.type === 'frostMist') {
        this.add('frost', x + rnd(-190, 190), y + rnd(-14, 14), { vx: rnd(-0.05, 0.05), vy: rnd(-0.07, 0.01), life: rnd(900, 2400), size: rnd(30, 100), rgb: RGB.frost });
      } else {
        this.add('flame', x + rnd(-130, 130), y + rnd(-20, 40), { vx: rnd(-0.02, 0.02), vy: rnd(-0.55, -0.2), life: rnd(500, 1300), size: rnd(20, 70), rgb: v.color ?? RGB.gold });
      }
    }
  }

  update(dt: number) {
    if (dt <= 0) return;
    for (const e of this.emitters) if (e.blade && e.path && e.total - e.left < 130) { const run = this.sweeps.get(e.blade); if (run) e.path.push(...run); }
    this.emitters = this.emitters.filter((e) => { this.emit(e, dt); e.left -= dt; if (e.cue.type === 'whip' && e.left > 0 && (typeof e.cue.at !== 'string' || this.anchors.has(e.cue.at))) this.swing(e, dt); return e.left > 0; });
    const g = this.weight;
    this.rings3 = this.rings3.filter((l) => { if (tumble(l, dt, g, 846) && Math.random() < 0.2) this.burst({ type: 'sparks', angle: -90 }, l.x, l.y, 3, () => RGB.gold); return l.age < 9000; });
    for (const s of this.stones) {
      s.age += dt;
      if (s.rest) continue;
      s.vy += 0.0026 * g * dt * (g < 0.3 ? 0.02 : 1);
      s.x += s.vx * dt; s.y += s.vy * dt; s.rot += s.vr * dt;
      if (g > 0.5 && s.y > 850 - s.size * 0.4) {
        s.y = 850 - s.size * 0.4; s.rest = true;
        this.trigger({ type: 'kickup', at: [s.x, 850], amount: 0.5 + s.size / 60 });
        if (s.size > 44) this.trigger({ type: 'dust', at: [s.x, 850], amount: 0.3 });
      }
    }
    // Splinters in the Seal of Hours are stopped where they flew.
    const thrown = g < 0.3 ? 0.12 : 1;
    this.trails = this.trails.filter((t) => {
      t.pts.forEach((q) => { q.age += dt; });
      t.pts = t.pts.filter((q) => q.age < TRAIL_MS);
      t.left -= dt;
      if (t.left > 0 && (typeof t.cue.at !== 'string' || this.anchors.has(t.cue.at))) {
        const [x, y] = this.at(t.cue);
        const name = typeof t.cue.at === 'string' ? t.cue.at : '';
        const [hx, hy] = this.anchors.get(name.endsWith('.tipB') ? name.replace('.tipB', '.handB') : name.endsWith('.tip') ? name.replace('.tip', '.hand') : name.replace(/\.handB?$/, '.chest')) ?? [x, y];
        const [px, py] = this.anchors.get(name.replace(/\.\w+$/, '.chest')) ?? [hx, hy];
        t.pts.push({ x, y, hx, hy, px, py, age: 0 });
      }
      return t.left > 0 || t.pts.length > 1;
    });
    this.rings = this.rings.filter((r) => (r.age += dt) < r.life);
    this.ps = this.ps.filter((p) => {
      const heavy = p.kind === 'shard';
      p.age += heavy ? dt * thrown : dt;
      p.vy += p.grav * dt * (p.grav > 0 ? g : 1);
      const k = Math.max(0, 1 - (p.drag + (heavy && g < 0.3 ? 0.006 : 0)) * dt);
      p.vx *= k;
      p.vy *= k;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      return p.age < p.life;
    });
  }

  draw(ctx: Ctx, cam: Cam, time: number) {
    ctx.save();
    ctx.transform(...(project(cam, 1) as Mat));
    for (const p of this.ps) if (p.kind === 'smoke' || p.kind === 'mud' || p.kind === 'flake' || p.tongue) this.particle(ctx, p);
    this.loose(ctx);
    for (const t of this.trails) this.smear(ctx, t);
    this.painted(ctx, false);
    for (const e of this.emitters) if (e.cue.type === 'smear') this.sakuga(ctx, e); else if (e.cue.type === 'slash') this.crescent(ctx, e); else if (e.cue.type === 'whip') this.whip(ctx, e); else if (e.cue.type === 'gale') this.gale(ctx, e); else if (e.cue.type === 'tide') this.tide(ctx, e); else if (e.cue.type === 'bolt') this.bolt(ctx, e); else if (e.cue.type === 'gravity') this.gravity(ctx, e);
    this.circles(ctx, 1, true);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.ps) if (p.kind !== 'smoke' && p.kind !== 'mud' && p.kind !== 'flake' && !p.tongue) this.particle(ctx, p);
    for (const r of this.rings) {
      const k = r.age / r.life;
      const e = 1 - Math.pow(1 - k, 3);
      ctx.globalAlpha = 1 - k;
      ctx.strokeStyle = `rgb(${r.rgb})`;
      ctx.lineWidth = 16 * (1 - k) + 1;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.r * e, r.r * e * 0.82, 0, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = 1;
      glow(ctx, r.x, r.y, r.r * 0.9, r.rgb, (1 - k) * (r.fill ?? 0.85));
    }
    ctx.restore();
    for (const e of this.emitters) this.screenEffect(ctx, e, cam, time);
    for (const e of this.emitters) if (e.cue.type === 'impact') this.ink(ctx, e, cam);
  }

  /**
   * SMEAR FRAME. One painted ribbon through 140 to 220 degrees: it opens to full
   * sweep in the first 70 ms, then the tail chases the head and it thins away.
   */
  private sakuga(ctx: Ctx, e: Emitter) {
    const v = e.cue;
    const c = SMEAR[v.style ?? 'steel'];
    if (e.path && this.bladeCut(ctx, e)) return;
    const [x, y] = e.pin!;
    const t = e.total - e.left;
    const R0 = v.radius ?? 330;
    const start = ((v.angle ?? -150) * Math.PI) / 180;
    const sweep = ((v.sweep ?? 190) * Math.PI) / 180;
    const head = 1 - Math.pow(1 - clamp((t + 16) / 72), 2);
    const tail = Math.pow(clamp((t - 60) / (e.total - 60)), 1.5) * 0.9;
    if (head - tail < 0.02) return;
    const r = rng(e.seed!);
    const rough = Array.from({ length: 33 }, () => r());
    const thin = 1 - tail * 0.6;
    /** Full at the head, a hair at the tail; `inner` and `outer` are fractions of the blade's length. */
    const ribbon = (inner: number, outer: number, fill: string, alpha: number, lit: boolean, tear = 0) => {
      ctx.globalCompositeOperation = lit ? 'lighter' : 'source-over';
      ctx.globalAlpha = alpha;
      ctx.fillStyle = fill;
      ctx.beginPath();
      const at = (u: number, k: number) => { const a = start + sweep * (tail + (head - tail) * u); ctx.lineTo(x + Math.cos(a) * R0 * k, y + Math.sin(a) * R0 * k * 0.86); };
      const S = 32;
      for (let i = 0; i <= S; i++) at(i / S, outer + tear * rough[i] * Math.sin((i / S) * Math.PI));
      for (let i = S; i >= 0; i--) { const u = i / S; at(u, outer - (outer - inner) * Math.pow(u, 1.3) * thin - (tear ? tear * 0.8 * rough[S - i] * u : 0)); }
      ctx.fill();
    };
    ctx.save();
    const fire = v.style === 'fire' || v.style === 'crimson';
    if (c.dark) {
      ribbon(0.4, 1.06, '#050409', 0.94, false, 0.09);
      ribbon(0.62, 1.03, `rgb(${c.body})`, 0.9, false, 0.05);
      ribbon(0.84, 1.02, `rgb(${c.edge})`, 0.75, true, 0.04);
      ribbon(0.95, 1.01, `rgb(${c.core})`, 1, true);
    } else if (fire) {
      ribbon(0.34, 1.16, `rgb(${SMEAR.crimson.body})`, 0.72, false, 0.22);
      ribbon(0.52, 1.1, 'rgb(255,86,24)', 0.85, false, 0.15);
      ribbon(0.7, 1.05, 'rgb(255,190,60)', 0.9, false, 0.09);
      ribbon(0.9, 1.01, 'rgb(255,248,214)', 1, true, 0.02);
    } else {
      ribbon(0.42, 1.08, `rgb(${c.body})`, 0.6, true, 0.08);
      ribbon(0.68, 1.04, v.ink?.edge ?? `rgb(${c.edge})`, 0.75, true, 0.05);
      ribbon(0.9, 1.01, v.ink?.core ?? `rgb(${c.core})`, 1, true);
    }
    // Scrolls break off the back of the swing: flames, frost or wind, all in the one carved hand.
    ctx.globalCompositeOperation = 'source-over';
    const cut = WOODBLOCK[v.style ?? 'steel'];
    if (cut) {
      const s = Math.sign(sweep) as 1 | -1;
      // Steel only stirs the air; the elements bloom.
      const wind = !v.style || v.style === 'steel' || v.style === 'chain';
      const count = Math.round(wind ? 2 + Math.abs(sweep) : 6 + Math.abs(sweep) * 2.2);
      ctx.globalAlpha = clamp((1 - tail) * 2.4) * (wind ? 0.75 : 1);
      for (let i = 0; i < count; i++) {
        const u = (i + 0.4) / count;
        if (u > head || u < tail * 0.9) { r(); r(); continue; }
        const a = start + sweep * u;
        const live = clamp((head - u) * 5 + 0.25) * clamp((u - tail) * 6 + 0.35);
        const k = 0.94 + r() * 0.16;
        // Rooted on the arc, streaming back along it and outwards.
        okir(ctx, x + Math.cos(a) * R0 * k, y + Math.sin(a) * R0 * k * 0.86, a - s * (Math.PI / 2 - 0.55) + (r() - 0.5) * 0.3 + tail * s * 0.5, R0 * (0.34 + 0.3 * Math.sin(u * Math.PI)) * live * (wind ? 0.55 : 1), s, cut.fills, wind ? 2.5 : 5, wind ? 3 : i, cut.ink);
      }
    }
    // Dry-brush lines running with the swing, and flecks thrown off the head.
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = `rgb(${c.core})`;
    for (let i = 0; i < 7; i++) {
      const k = 0.5 + r() * 0.62;
      const u = tail + (head - tail) * (0.25 + r() * 0.4);
      ctx.globalAlpha = 0.4 * (1 - tail);
      ctx.lineWidth = 1 + r() * 3;
      ctx.beginPath();
      ctx.ellipse(x, y, R0 * k, R0 * k * 0.86, 0, start + sweep * u, start + sweep * head, sweep < 0);
      ctx.stroke();
    }
    ctx.restore();
    if (t < 90) { const a = start + sweep * head; for (let i = 0; i < 2; i++) this.add('spark', x + Math.cos(a) * R0, y + Math.sin(a) * R0 * 0.86, { vx: -Math.sin(a) * Math.sign(sweep) * rnd(0.3, 1), vy: Math.cos(a) * Math.sign(sweep) * rnd(0.3, 1), life: rnd(200, 520), size: rnd(2, 5), rgb: `${c.edge}`, grav: 0.001 }); }
  }

  /**
   * THE CUT. A smear painted from where the edge has really been: a hair at the
   * tail, full at the head, outlined in ink. The tail then runs up to the blade
   * and is gone. False when nobody's blade moved, and the plain arc is drawn.
   */
  private bladeCut(ctx: Ctx, e: Emitter): boolean {
    const path = e.path!;
    const v = e.cue;
    const age = e.total - e.left;
    let long = 0;
    const run = path.map((q, i) => (long += i ? Math.hypot(q[0] - path[i - 1][0], q[1] - path[i - 1][1]) : 0));
    if (long < 160) return !!e.blade && age < 60;
    const c = SMEAR[v.style ?? 'steel'];
    const tail = Math.pow(clamp((age - 95) / Math.max(60, e.total - 95)), 0.8) * long;
    if (tail > long * 0.985) return true;
    const r = rng(e.seed!);
    const first = Math.max(0, run.findIndex((d) => d >= tail));
    const pts = path.slice(first);
    const live = long - tail;
    const us = run.slice(first).map((d) => clamp((d - tail) / live));
    if (pts.length < 3) return true;
    const fade = clamp((e.total - age) / 70);
    /** `inner` and `outer` as shares of hand to tip; `rag` tears the back edge. */
    const ribbon = (inner: number, outer: number, fill: string, alpha: number, lit: boolean, rag = 0) => {
      ctx.globalCompositeOperation = lit ? 'lighter' : 'source-over';
      ctx.globalAlpha = alpha * fade;
      ctx.fillStyle = fill;
      ctx.beginPath();
      pts.forEach((q, i) => { const k = outer + rag * 0.5 * Math.sin(us[i] * 23 + e.seed!) * Math.sin(us[i] * Math.PI); ctx.lineTo(q[2] + (q[0] - q[2]) * k, q[3] + (q[1] - q[3]) * k); });
      for (let i = pts.length - 1; i >= 0; i--) { const q = pts[i]; const k = outer - (outer - inner) * Math.pow(us[i], 0.75) - rag * us[i] * (0.5 + 0.5 * Math.sin(us[i] * 31 + e.seed! * 2)); ctx.lineTo(q[2] + (q[0] - q[2]) * k, q[3] + (q[1] - q[3]) * k); }
      ctx.fill();
    };
    const ink = WOODBLOCK[v.style ?? 'steel']?.ink ?? '#0b0a12';
    const edge = v.ink?.edge ?? `rgb(${c.edge})`;
    const core = v.ink?.core ?? `rgb(${c.core})`;
    const hot = v.style === 'fire' || v.style === 'crimson' || v.style === 'solar';
    ctx.save();
    ribbon(hot ? 0.62 : 0.6, hot ? 1.12 : 1.08, ink, 0.8, false, hot ? 0.08 : 0.04);
    ribbon(hot ? 0.68 : 0.66, hot ? 1.09 : 1.06, `rgb(${c.body})`, 0.88, false, hot ? 0.07 : 0.03);
    ribbon(hot ? 0.8 : 0.8, 1.05, edge, 0.95, false, hot ? 0.08 : 0.02);
    ribbon(0.93, 1.03, core, 1, false);
    const cut = WOODBLOCK[v.style ?? 'steel'];
    if (cut) {
      const wind = !v.style || v.style === 'steel' || v.style === 'chain';
      const count = wind ? 3 : 8;
      for (let i = 0; i < count; i++) {
        const u = 0.12 + (0.8 * (i + r() * 0.6)) / count;
        const n = Math.max(1, us.findIndex((w) => w >= u));
        const [a, b] = [pts[n - 1], pts[n]];
        const dir = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const turn = (b[0] - b[2]) * Math.sin(dir) - (b[1] - b[3]) * Math.cos(dir) > 0 ? 1 : -1;
        const reach = Math.hypot(b[0] - b[2], b[1] - b[3]);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = fade * (wind ? 0.8 : 1);
        okir(ctx, b[0], b[1], dir + Math.PI + turn * 0.5, reach * (wind ? 0.2 : 0.3 + 0.26 * Math.sin(u * Math.PI)), turn as 1 | -1, cut.fills, wind ? 2.5 : 4, i, cut.ink);
      }
    }
    // Speed lines dragged along inside the arc.
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = core;
    for (let i = 0; i < 5; i++) {
      const k = 0.5 + r() * 0.5;
      const from = Math.floor(pts.length * (0.2 + r() * 0.4));
      ctx.globalAlpha = 0.6 * fade; ctx.lineWidth = 1 + r() * 2.4;
      ctx.beginPath();
      for (const q of pts.slice(from)) ctx.lineTo(q[2] + (q[0] - q[2]) * k, q[3] + (q[1] - q[3]) * k);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  /** The drawn half of an impact frame: a jagged star of ink and bare paper at the point of contact. */
  private ink(ctx: Ctx, e: Emitter, cam: Cam) {
    const m = project(cam, 1);
    const [x0, y0] = e.pin!;
    const cx = m[0] * x0 + m[2] * y0 + m[4];
    const cy = m[1] * x0 + m[3] * y0 + m[5];
    const k = 1 - e.left / e.total;
    const n = e.cue.amount ?? 1;
    const lean = ((e.cue.angle ?? 0) * Math.PI) / 180;
    const star = (seed: number, points: number, inner: number, outer: number, fill: string) => {
      const r = rng(seed);
      ctx.beginPath();
      for (let i = 0; i < points; i++) {
        const a = (i / points) * TAU + (r() - 0.5) * 0.12;
        // Longest along the line of the blow.
        const along = 0.62 + 0.75 * Math.pow(Math.abs(Math.cos(a - lean)), 3);
        const far = outer * (0.45 + r() * 0.75) * along;
        ctx.lineTo(cx + Math.cos(a) * far, cy + Math.sin(a) * far);
        const b = a + TAU / points / 2;
        const near = inner * (0.75 + r() * 0.5);
        ctx.lineTo(cx + Math.cos(b) * near, cy + Math.sin(b) * near);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    };
    ctx.save();
    ctx.globalAlpha = 1 - k * k;
    const s = n * (1 + k * 0.5) * (0.8 + cam.zoom * 0.2);
    star(e.seed!, 30, 210 * s, 1180 * s, '#040304');
    star(e.seed! + 1, 26, 150 * s, 760 * s, '#fff');
    star(e.seed! + 2, 18, 62 * s, 330 * s, '#040304');
    star(e.seed! + 3, 12, 30 * s, 150 * s, '#fff');
    ctx.restore();
  }

  /** The swing itself: a ribbon between the blade's edge and its middle, hottest where the blade is now. */
  private smear(ctx: Ctx, t: Trail) {
    const c = SMEAR[t.cue.style ?? 'steel'];
    if (t.pts.length < 2) return;
    // The blade turns about the body, so between two frames it is drawn turning, never cutting the corner.
    const pts: Trail['pts'] = [];
    const turnOf = (px: number, py: number, qx: number, qy: number, a: [number, number], b: [number, number], u: number): [number, number] => {
      const [ax, ay, bx, by] = [px - a[0], py - a[1], qx - b[0], qy - b[1]];
      let d = Math.atan2(by, bx) - Math.atan2(ay, ax);
      if (d > Math.PI) d -= TAU; else if (d < -Math.PI) d += TAU;
      const w = Math.atan2(ay, ax) + d * u;
      const r = Math.hypot(ax, ay) * (1 - u) + Math.hypot(bx, by) * u;
      return [a[0] + (b[0] - a[0]) * u + Math.cos(w) * r, a[1] + (b[1] - a[1]) * u + Math.sin(w) * r];
    };
    for (let i = 0; i < t.pts.length - 1; i++) {
      const [b, d] = [t.pts[i], t.pts[i + 1]];
      for (let k = 0; k < 6; k++) {
        const u = k / 6;
        const [x, y] = turnOf(b.x, b.y, d.x, d.y, [b.px, b.py], [d.px, d.py], u);
        const [hx, hy] = turnOf(b.hx, b.hy, d.hx, d.hy, [b.px, b.py], [d.px, d.py], u);
        pts.push({ x, y, hx, hy, px: b.px, py: b.py, age: b.age + (d.age - b.age) * u });
      }
    }
    pts.push(t.pts[t.pts.length - 1]);
    const n = pts.length;
    if (t.cue.style === 'chain') { this.links(ctx, pts.map((q) => [q.x, q.y]), 1); return; }
    const layer = (inner: number, rgb: string, a: number, lit: boolean) => {
      ctx.globalCompositeOperation = lit ? 'lighter' : 'source-over';
      ctx.fillStyle = `rgb(${rgb})`;
      for (let i = 1; i < n; i++) {
        const p = pts[i - 1];
        const q = pts[i];
        const wp = inner * (1 - p.age / TRAIL_MS);
        const wq = inner * (1 - q.age / TRAIL_MS);
        ctx.globalAlpha = a * Math.pow(1 - q.age / TRAIL_MS, 0.7);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.lineTo(q.x + (q.hx - q.x) * wq, q.y + (q.hy - q.y) * wq);
        ctx.lineTo(p.x + (p.hx - p.x) * wp, p.y + (p.hy - p.y) * wp);
        ctx.fill();
      }
    };
    layer(0.86, c.body, c.dark ? 0.85 : 0.55, !c.dark);
    layer(0.46, c.edge, 0.65, true);
    layer(0.14, c.core, 0.95, true);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  /** One cut hanging in the air: it is drawn on, then thins away. */
  private crescent(ctx: Ctx, e: Emitter) {
    const v = e.cue;
    const c = SMEAR[v.style ?? 'steel'];
    const [x, y] = this.at(v);
    const k = 1 - e.left / e.total;
    const len = 520 * (v.amount ?? 1);
    const head = Math.min(1, k * 4);
    const thin = Math.pow(1 - clamp((k - 0.2) / 0.8), 1.4);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(((v.angle ?? 0) * Math.PI) / 180);
    const at = (u: number) => [(-0.5 + u) * len * 2, -Math.sin(u * Math.PI) * len * 0.28];
    const blade = (w: number, rgb: string, lit: boolean, a: number) => {
      ctx.globalCompositeOperation = lit ? 'lighter' : 'source-over';
      ctx.globalAlpha = a;
      ctx.fillStyle = `rgb(${rgb})`;
      ctx.beginPath();
      for (let i = 0; i <= 18; i++) { const u = (i / 18) * head; const [px, py] = at(u); ctx.lineTo(px, py - Math.sin((i / 18) * Math.PI) * w * thin); }
      for (let i = 18; i >= 0; i--) { const u = (i / 18) * head; const [px, py] = at(u); ctx.lineTo(px, py + Math.sin((i / 18) * Math.PI) * w * 0.5 * thin); }
      ctx.fill();
    };
    const s = Math.sqrt(v.amount ?? 1);
    blade(54 * s, c.body, !c.dark, c.dark ? 0.95 : 0.6);
    blade(28 * s, c.edge, true, 0.8);
    blade(9 * s, c.core, true, 1);
    ctx.restore();
  }

  /** Wind you can see: long tapered ribbons along `angle`. */
  private gale(ctx: Ctx, e: Emitter) {
    const v = e.cue;
    const [x, y] = this.at(v);
    const k = 1 - e.left / e.total;
    const n = v.amount ?? 1;
    const r = rng(Math.round(x + (v.angle ?? 0)) + 9);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(((v.angle ?? 0) * Math.PI) / 180);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 15 * Math.sqrt(n); i++) {
      const u = clamp(k * 1.7 - r() * 0.7);
      const y0 = (r() - 0.5) * 300 * n;
      const len = (300 + r() * 420) * n;
      const px = -420 * n + u * 1150 * n;
      const bend = (r() - 0.5) * 130;
      const w = 5 + r() * 12;
      ctx.globalAlpha = Math.sin(u * Math.PI) * 0.6;
      ctx.fillStyle = i % 3 ? `rgb(${v.color ?? '160,246,222'})` : '#fff';
      ctx.beginPath();
      ctx.moveTo(px - len / 2, y0);
      ctx.quadraticCurveTo(px, y0 + bend - w, px + len / 2, y0 + bend * 0.2);
      ctx.quadraticCurveTo(px, y0 + bend + w, px - len / 2, y0);
      ctx.fill();
    }
    ctx.restore();
  }

  /** A ribbon of water that rears up from `at` and falls on `to`. */
  private tide(ctx: Ctx, e: Emitter) {
    const v = e.cue;
    const [x0, y0] = this.at(v);
    const [x1, y1] = v.to ? this.at({ at: v.to }) : [x0 + 600, y0];
    const k = 1 - e.left / e.total;
    const head = clamp(k * 2.4);
    const tail = clamp(k * 2.4 - 1.3);
    const n = v.amount ?? 1;
    const at = (u: number): [number, number] => [x0 + (x1 - x0) * u + Math.sin(u * 9 - k * 14) * 16, y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 230 * n + Math.cos(u * 7 - k * 11) * 18];
    const band = (w: number, fill: string, a: number, lit: boolean) => {
      ctx.globalCompositeOperation = lit ? 'lighter' : 'source-over';
      ctx.globalAlpha = a;
      ctx.fillStyle = fill;
      ctx.beginPath();
      const s = 26;
      for (let i = 0; i <= s; i++) { const u = tail + (head - tail) * (i / s); const [x, y] = at(u); ctx.lineTo(x, y - Math.sin((i / s) * Math.PI) * w * (1 + 0.25 * Math.sin(i * 1.7 + k * 20))); }
      for (let i = s; i >= 0; i--) { const u = tail + (head - tail) * (i / s); const [x, y] = at(u); ctx.lineTo(x, y + Math.sin((i / s) * Math.PI) * w * 0.8); }
      ctx.fill();
    };
    if (head <= tail) return;
    ctx.save();
    band(74 * n, '#1d6b96', 0.85, false);
    band(46 * n, '#58c0e6', 0.8, false);
    band(15 * n, '#eafcff', 0.95, true);
    ctx.restore();
    if (Math.random() < 0.6) { const [x, y] = at(head); this.add('spark', x, y, { vx: rnd(-0.3, 0.3), vy: rnd(-0.5, 0.1), life: rnd(300, 800), size: rnd(2, 6), rgb: '190,240,255', grav: 0.0016 }); }
  }

  /** Arrow or quarrel. It crosses in the first part of its life and its wake hangs after it. */
  private bolt(ctx: Ctx, e: Emitter) {
    const v = e.cue;
    const [x0, y0] = this.at(v);
    const [x1, y1] = this.at({ at: v.to });
    const k = 1 - e.left / e.total;
    const u = clamp(k / 0.72);
    const x = x0 + (x1 - x0) * u;
    const y = y0 + (y1 - y0) * u;
    const rgb = v.color ?? '143,240,220';
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const back = Math.max(0, u - 0.55);
    const g = ctx.createLinearGradient(x0 + (x1 - x0) * back, y0 + (y1 - y0) * back, x, y);
    g.addColorStop(0, `rgba(${rgb},0)`);
    g.addColorStop(1, `rgba(${rgb},.95)`);
    ctx.globalAlpha = 1 - clamp((k - 0.72) / 0.28);
    ctx.strokeStyle = g;
    ctx.lineCap = 'round';
    ctx.lineWidth = 15;
    ctx.beginPath(); ctx.moveTo(x0 + (x1 - x0) * back, y0 + (y1 - y0) * back); ctx.lineTo(x, y); ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    if (u < 1) {
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
      ctx.fillStyle = '#17131a'; ctx.fillRect(-118, -4, 116, 8);
      ctx.fillStyle = '#cfd8e8'; ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-14, -11); ctx.lineTo(-6, 0); ctx.lineTo(-14, 11); ctx.fill();
      ctx.fillStyle = `rgb(${rgb})`; ctx.beginPath(); ctx.moveTo(-92, 0); ctx.lineTo(-128, -16); ctx.lineTo(-120, 0); ctx.lineTo(-128, 16); ctx.fill();
    }
    ctx.restore();
  }

  /** A pinch of eclipse: a black disc that swallows its own light, then rings outward. */
  private gravity(ctx: Ctx, e: Emitter) {
    const [x, y] = this.at(e.cue);
    const k = 1 - e.left / e.total;
    const n = e.cue.amount ?? 1;
    const r = 150 * n * (k < 0.62 ? 0.25 + 0.75 * Math.pow(k / 0.62, 2) : 1 + (k - 0.62) * 0.9);
    const a = clamp(e.left / (e.total * 0.22));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    glow(ctx, x, y, r * 2.7, '255,184,70', a * 0.85);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = a;
    ctx.fillStyle = '#040206';
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.lineWidth = 9 * n; ctx.strokeStyle = '#ffdc8a'; ctx.stroke();
    ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) { const a0 = i * 0.9 + k * 9; ctx.strokeStyle = i % 2 ? '#b07aff' : '#ffcf5a'; ctx.globalAlpha = a * 0.7; ctx.beginPath(); ctx.ellipse(x, y, r * (1.25 + i * 0.22), r * (0.5 + i * 0.1), a0, 0, 2.2); ctx.stroke(); }
    ctx.restore();
  }

  /**
   * Null-Iron chain. The wrist throws a wave down it; once the end has bitten,
   * the links are on their own: they sag, jerk with the arm, coil round a
   * blade, are reeled in, or crack and come apart.
   */
  private swing(e: Emitter, dt: number) {
    const v = e.cue;
    const age = e.total - e.left;
    const hand = this.at(v);
    const c = (e.chain ??= { sim: new ChainSim(34, 10), behind: [], long: 0 });
    const blade = v.wrap ? [this.anchors.get(`${v.wrap}.hand`), this.anchors.get(`${v.wrap}.tip`)] : [];
    const turns = blade[0] && blade[1] ? coil(blade[0], blade[1], 11, 0) : null;
    const end = turns ? turns[0].at : this.at({ at: v.to });
    const fly = Math.min(170, e.total * 0.3);
    const { sim } = c;
    const dist = Math.hypot(end[0] - hand[0], end[1] - hand[1]);
    if (age < fly) {
      // Out of the gauntlet in an S that runs ahead of the hand and straightens as it lands.
      const k = age / fly;
      const reach = 1 - Math.pow(1 - k, 2);
      const nx = -(end[1] - hand[1]) / (dist || 1);
      const ny = (end[0] - hand[0]) / (dist || 1);
      sim.pose((u) => {
        const w = Math.sin(u * Math.PI * 2.6 - k * 7) * 120 * (1 - k * 0.75) * Math.sin(Math.min(1, u * 1.1) * Math.PI);
        return [hand[0] + (end[0] - hand[0]) * u * reach + nx * w, hand[1] + (end[1] - hand[1]) * u * reach + ny * w];
      });
      c.long = dist;
      return;
    }
    const reel = v.hold ? 0 : clamp((age - e.total * 0.72) / (e.total * 0.28));
    // A little more chain than distance while it holds: that is what sags. Pulling the arm back takes it up.
    c.long += (dist * (1.03 + 0.07 * Math.min(1, (age - fly) / 500)) - c.long) * Math.min(1, dt * 0.012);
    const wound = turns ? 11 : 0;
    sim.link = Math.max(1.5, ((c.long * (1 - reel)) + (turns ? 210 : 0)) / sim.n);
    const pins = new Map<number, [number, number]>([[0, hand]]);
    if (turns && !reel) turns.forEach((q, i) => pins.set(sim.n - wound + 1 + i, q.at)); else if (!reel) pins.set(sim.n, end);
    c.behind = turns && !reel ? turns.map((q) => q.behind) : [];
    sim.update(dt, pins, { gravity: 0.0026 * this.weight, floor: Math.max(hand[1], 840) + 10, drag: 0.0026 });
    if (v.breakAt !== undefined && age >= v.breakAt) {
      // Every ring for itself.
      sim.p.forEach(([x, y], i) => {
        const [vx, vy] = sim.speed(i);
        for (let q = 0; q < 2; q++) this.rings3.push({ x: x + rnd(-6, 6), y: y + rnd(-6, 6), vx: vx * 0.3 + rnd(-0.75, 0.75), vy: vy * 0.3 + rnd(-0.95, 0.25), rot: rnd(0, TAU), vr: rnd(-0.016, 0.016), face: rnd(0, TAU), vf: rnd(-0.014, 0.014), age: 0, hot: Math.random(), down: false });
      });
      e.left = 0;
    }
  }
  private whip(ctx: Ctx, e: Emitter) {
    if (!e.chain) return;
    const { sim, behind } = e.chain;
    const age = e.total - e.left;
    const crack = e.cue.crackAt === undefined ? 0 : clamp((age - e.cue.crackAt) / 700);
    // The Architect's own chains: golden, and as thick as a house.
    if ((e.cue.amount ?? 1) >= 2) {
      if (e.cue.breakAt !== undefined && age > e.cue.breakAt) return;
      const a = sim.p[0]; const b = sim.p[sim.p.length - 1];
      greatChain(ctx, [a[0], a[1]], [b[0], b[1]], 24 * (e.cue.amount ?? 1), 0.05, age);
      return;
    }
    // A colour of its own: not iron but water, flame or root, pulled into a line.
    if (e.cue.color) {
      if (e.cue.breakAt !== undefined && age > e.cue.breakAt) return;
      const [r, g, b] = e.cue.color.split(',').map(Number); const root = g > r && g > b; const p = sim.p; const n = p.length; const a = clamp(e.left / 160);
      const trace = (w: number, col: string, off = 0) => { ctx.beginPath(); p.forEach(([x, y], i) => { const [ux, uy] = p[Math.min(n - 1, i + 1)]; const [vx, vy] = p[Math.max(0, i - 1)]; const l = Math.hypot(ux - vx, uy - vy) || 1; const q = off * Math.sin(i * 0.9 - age * 0.012) * Math.sin((i / Math.max(1, n - 1)) * Math.PI); const X = x - ((uy - vy) / l) * q; const Y = y + ((ux - vx) / l) * q; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); };
      ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = ctx.lineCap = 'round';
      trace(30, '#070406'); trace(20, `rgb(${root ? '66,98,40' : e.cue.color})`); trace(8, root ? '#a9c25a' : '#ffffff', root ? 3 : 7);
      if (root) for (let i = 2; i < n - 1; i += 2) { const [x, y] = p[i]; const s = i % 4 ? 1 : -1; poly(ctx, [[x - 9, y], [x + 4, y - 30 * s], [x + 11, y]], '#d6d494'); }
      ctx.globalCompositeOperation = 'lighter'; trace(46, `rgba(${e.cue.color},.22)`); trace(12, `rgba(${e.cue.color},.6)`, 20); trace(7, `rgba(${e.cue.color},.6)`, -26); ctx.restore(); return;
    }
    this.links(ctx, sim.p, e.cue.hold ? 1 : clamp(e.left / 90), behind, crack);
    // A flail: the chain is only there to bring this.
    if (e.cue.radius) {
      const R = e.cue.radius; const [x, y] = sim.p[sim.p.length - 1]; ctx.save(); ctx.globalAlpha = e.cue.hold ? 1 : clamp(e.left / 90); ctx.translate(x, y); ctx.rotate(age * 0.013); ctx.lineJoin = 'round';
      for (let i = 0; i < 9; i++) { ctx.save(); ctx.rotate((i / 9) * TAU); poly(ctx, [[R * 0.7, -R * 0.3], [R * 1.55, 0], [R * 0.7, R * 0.3]], '#dfe7f4'); ctx.strokeStyle = '#070406'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
      ctx.fillStyle = '#4a5164'; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill(); ctx.stroke(); ctx.rotate(-age * 0.013); ctx.fillStyle = '#aab6cc'; ctx.beginPath(); ctx.arc(-R * 0.25, -R * 0.3, R * 0.48, 0, TAU); ctx.fill(); ctx.restore();
    }
  }
  private links(ctx: Ctx, pts: [number, number][], alpha: number, behind: boolean[] = [], crack = 0) {
    let i = 0;
    let carry = 0;
    const first = pts.length - behind.length;
    for (let s = 1; s < pts.length; s++) {
      const [ax, ay] = pts[s - 1];
      const [bx, by] = pts[s];
      const l = Math.hypot(bx - ax, by - ay) || 1e-3;
      const a = Math.atan2(by - ay, bx - ax);
      for (; carry < l; carry += 17) {
        i++;
        // The half of a turn that passes behind the steel.
        if (s >= first && behind[s - first]) continue;
        // It is his hand the cracks start from: the far end of the chain.
        const lit = crack > 0 && 1 - s / pts.length < crack * 1.15;
        this.ring(ctx, ax + Math.cos(a) * carry, ay + Math.sin(a) * carry, a, i % 2 ? 8 : 3, i % 2 === 0, alpha, lit ? 1 : 0);
      }
      carry -= l;
    }
  }
  private ring(ctx: Ctx, x: number, y: number, a: number, wide: number, dull: boolean, alpha: number, hot: number) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, Math.max(1.2, wide), 0, 0, TAU);
    ctx.lineWidth = 8.5; ctx.strokeStyle = '#0a080c'; ctx.stroke();
    ctx.lineWidth = 4.6; ctx.strokeStyle = hot ? '#1b1220' : dull ? '#7d879b' : '#c6d0e2'; ctx.stroke();
    if (hot) {
      ctx.setLineDash([5, 7]); ctx.lineWidth = 3.4; ctx.strokeStyle = '#ffca4a'; ctx.stroke(); ctx.setLineDash([]);
      ctx.globalCompositeOperation = 'lighter'; glow(ctx, 0, 0, 22, '255,180,60', 0.5 * hot * alpha);
    }
    ctx.restore();
  }
  /** Links torn loose, and stones the Seal has let go of (or not yet). */
  private loose(ctx: Ctx) {
    for (const l of this.rings3) this.ring(ctx, l.x, l.y, l.rot, 8 * Math.abs(Math.cos(l.face)), l.face % 2 > 1, clamp((9000 - l.age) / 600), l.hot > 0.35 ? clamp(1 - l.age / 2600) : 0);
    for (const s of this.stones) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.scale(s.size, s.size);
      poly(ctx, s.shape, '#08060a');
      ctx.scale(0.9, 0.9);
      poly(ctx, s.shape, '#1c1826');
      poly(ctx, [s.shape[0], s.shape[1], s.shape[2], [0.1, -0.15], [-0.4, 0.1]], '#4a4462');
      if (this.weight < 0.3) { ctx.strokeStyle = 'rgba(255,206,100,.8)'; ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(-0.4, 0.1); ctx.lineTo(0.1, -0.15); ctx.lineTo(0.3, 0.5); ctx.stroke(); }
      ctx.restore();
    }
  }

  /** Marks that lie on the floor, painted before anybody stands on them. */
  /** Everything on stage that shines, for the bloom sheet and the rim light. */
  lights(): SpellLight[] {
    const out: SpellLight[] = [];
    for (const e of this.emitters) {
      const l = emits(e.cue);
      if (!l || (typeof e.cue.at === 'string' && !this.anchors.has(e.cue.at))) continue;
      const [x, y] = e.pin ?? this.at(e.cue); const age = e.total - e.left; const a = l.a * clamp(age / 90) * clamp(e.left / 240);
      if (a > 0.02) out.push({ x, y, rgb: l.rgb, r: l.r, a });
      if (e.cue.to && a > 0.02) { const [tx, ty] = this.at({ at: e.cue.to }); out.push({ x: tx, y: ty, rgb: l.rgb, r: l.r * 0.8, a: a * 0.8 }); }
      if (out.length > 14) break;
    }
    return out;
  }

  /** Spell-circles behind the bodies: upright ones hang in the air, flat ones lie on the floor. */
  private circles(ctx: Ctx, flat: number, front: boolean) {
    for (const e of this.emitters) {
      if (e.cue.type !== 'mandala' || !!e.cue.front !== front || (typeof e.cue.at === 'string' && !this.anchors.has(e.cue.at))) continue;
      const [x, y] = this.at(e.cue);
      mandalaCue(ctx, x, y, e.cue, e.total - e.left, e.left, e.cue.flat ? flat : 1);
    }
  }

  /** Everything drawn whole from its own age, on the near sheet or behind the bodies. */
  private painted(ctx: Ctx, behind: boolean) {
    for (const e of this.emitters) {
      const paint = PAINTED[e.cue.type]; const v = e.cue;
      if (!paint || !!v.behind !== behind || (typeof v.at === 'string' && !this.anchors.has(v.at)) || (typeof v.to === 'string' && !this.anchors.has(v.to))) continue;
      const [x, y, near = 1] = this.spot(v); const [tx, ty] = v.to ? this.at({ at: v.to }) : [x, y];
      const since = v.since ?? 0; const age = e.total - e.left + since;
      const light = paint({ ctx, x, y, tx, ty, k: age / (e.total + since), age, left: e.left, n: (v.amount ?? 1) * near, v, warp: this.warp, anchors: this.anchors });
      if (light) e.pin = light;
    }
  }

  floor(ctx: Ctx, cam: Cam, flat: number) {
    ctx.save(); ctx.transform(...(project(cam, 1) as Mat)); this.painted(ctx, true); ctx.restore();
    if (this.emitters.some((e) => e.cue.type === 'mandala' && !e.cue.front)) { ctx.save(); ctx.transform(...(project(cam, 1) as Mat)); this.circles(ctx, flat, false); ctx.restore(); }
    const marks = this.emitters.filter((e) => e.cue.type === 'rune' && e.pin);
    if (!marks.length) return;
    ctx.save();
    ctx.transform(...(project(cam, 1) as Mat));
    ctx.globalCompositeOperation = 'lighter';
    for (const e of marks) {
      const age = e.total - e.left;
      const a = clamp(age / 140) * clamp(e.left / 1800);
      const n = e.cue.amount ?? 1;
      const wake = 1 - Math.pow(1 - clamp(age / 420), 3);
      const [x, y] = e.pin!;
      ctx.save();
      ctx.translate(x, y + 6);
      glow(ctx, 0, 0, 210 * n * wake, '150,84,255', 0.75 * a, flat);
      glow(ctx, 0, 0, 96 * n, '255,206,100', 0.95 * a, flat);
      ctx.scale(n * 1.5, n * 1.5 * flat);
      ctx.globalAlpha = a;
      ctx.rotate(((e.seed ?? 0) % 7) * 0.9);
      ctx.lineWidth = 5; ctx.strokeStyle = '#a36bff'; ctx.beginPath(); ctx.arc(0, 0, 62 * wake, 0, TAU); ctx.stroke();
      ctx.lineWidth = 3.4; ctx.strokeStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(0, 0, 50 * wake, 0, TAU); ctx.stroke();
      for (let i = 0; i < 8; i++) { ctx.rotate(TAU / 8); ctx.beginPath(); ctx.moveTo(0, 53 * wake); ctx.lineTo(-6, 72 * wake); ctx.lineTo(8, 88 * wake); ctx.stroke(); }
      ctx.lineWidth = 5; ctx.stroke(RUNE[(e.seed ?? 0) % RUNE.length]);
      ctx.restore();
    }
    ctx.restore();
  }

  private particle(ctx: Ctx, p: P) {
    const k = 1 - p.age / p.life;
    switch (p.kind) {
      case 'spark': {
        ctx.globalAlpha = Math.min(1, k * 1.8);
        ctx.strokeStyle = `rgb(${p.rgb})`;
        ctx.lineWidth = p.size * (0.4 + k * 0.6);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 42, p.y - p.vy * 42);
        ctx.stroke();
        ctx.globalAlpha = 1;
        break;
      }
      case 'shard':
      case 'flake':
      case 'mud': {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, k * 2);
        ctx.fillStyle = `rgb(${p.rgb})`;
        ctx.beginPath();
        if (p.kind === 'shard') { ctx.moveTo(-p.size, 0); ctx.lineTo(-p.size * 0.2, -p.size * 0.3); ctx.lineTo(p.size, p.size * 0.06); ctx.lineTo(-p.size * 0.1, p.size * 0.26); }
        else ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
        break;
      }
      case 'flame': if (p.tongue) { okir(ctx, p.x, p.y, Math.atan2(p.vy, p.vx) + Math.sin(p.age * 0.008 + p.rot) * 0.25, p.size * (0.8 + k * 1.3), p.rot > 3 ? 1 : -1, p.tongue, 2.5, 2 + (p.rot > 4 ? 1 : 0)); break; } glow(ctx, p.x, p.y, p.size * (0.45 + k * 0.9), p.rgb, k * 0.8, 1.35); break;
      case 'frost': glow(ctx, p.x, p.y, p.size * (1.4 - k * 0.5), p.rgb, Math.sin(k * Math.PI) * 0.2); break;
      case 'smoke': glow(ctx, p.x, p.y, p.size * (1.6 - k * 0.7), p.rgb, Math.sin(k * Math.PI) * 0.34); break;
    }
  }

  private screenEffect(ctx: Ctx, e: Emitter, cam: Cam, time: number) {
    const v = e.cue;
    const fade = clamp(e.left / Math.min(240, e.total));
    const seed = Math.floor(time / 45);
    const r = rng(seed * 7919 + 3);
    if (v.type === 'speedlines') {
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.rotate(((v.angle ?? 0) * Math.PI) / 180);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 46; i++) {
        const y = (r() - 0.5) * 1500;
        const x = (r() - 0.5) * 1900;
        const l = 260 + r() * 900;
        ctx.globalAlpha = fade * (0.1 + r() * 0.42);
        ctx.fillStyle = `rgb(${v.color ?? RGB.white})`;
        ctx.fillRect(x - l / 2, y, l, 0.8 + r() * 4.4);
      }
      ctx.restore();
    } else if (v.type === 'focuslines') {
      const m = project(cam, 1);
      const [x0, y0] = this.at(v);
      const cx = m[0] * x0 + m[2] * y0 + m[4];
      const cy = m[1] * x0 + m[3] * y0 + m[5];
      ctx.save();
      ctx.globalAlpha = fade * 0.92;
      ctx.fillStyle = `rgb(${v.color ?? '8,5,8'})`;
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * TAU + r() * 0.07;
        const inner = 330 + r() * 260;
        const w = 0.006 + r() * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner * 0.72);
        ctx.lineTo(cx + Math.cos(a - w) * 2000, cy + Math.sin(a - w) * 2000);
        ctx.lineTo(cx + Math.cos(a + w) * 2000, cy + Math.sin(a + w) * 2000);
        ctx.fill();
      }
      ctx.restore();
    } else if (v.type === 'flare') {
      const [x0, y0] = this.at(v);
      const k = 1 - e.left / e.total;
      const y = y0 + 320 * Math.pow(1 - Math.min(1, k * 3), 2);
      const a = (k < 0.33 ? 0.5 : 1) * fade * (0.8 + r() * 0.2);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      glow(ctx, x0, y, 540, '205,224,255', a * 0.6);
      glow(ctx, x0, y, 110, '255,255,255', a);
      ctx.globalAlpha = a * 0.5;
      ctx.fillStyle = '#eaf2ff';
      ctx.fillRect(x0 - 760, y - 1.2, 1520, 2.4);
      ctx.restore();
    } else if (v.type === 'erode') {
      // amount -1 is the 450 ms glitch: it bites and lets go. Otherwise the picture is eaten and stays eaten.
      const k = 1 - e.left / e.total;
      const glitch = v.amount === -1;
      this.erode(ctx, glitch ? Math.sin(k * Math.PI) * 0.46 : clamp(k * 1.25) * (v.amount ?? 1), time, glitch ? 90 : 0);
    } else if (v.type === 'rocks') {
      this.boulders(ctx, cam, time, fade * clamp((e.total - e.left) / 500));
    }
  }

  /** Black ash spreading through the frame, with a dying ember line where it is still eating. */
  private erode(ctx: Ctx, cover: number, time: number, jump: number) {
    if (cover <= 0) return;
    const { c, x, img, noise } = (ash ??= makeAsh());
    const d = img.data;
    const t = cover * 1.16;
    for (let i = 0; i < noise.length; i++) {
      const e = t - noise[i];
      const o = i * 4;
      const edge = e > 0 && e < 0.045;
      d[o] = edge ? 210 : 7; d[o + 1] = edge ? 92 : 5; d[o + 2] = edge ? 34 : 7;
      d[o + 3] = e <= 0 ? 0 : edge ? 235 : 255;
    }
    x.putImageData(img, 0, 0);
    ctx.save();
    ctx.imageSmoothingQuality = 'high';
    // The glitch flickers between placements; the slow burn holds still.
    const s = jump ? Math.floor(time / jump) % 2 : 0;
    ctx.translate(s ? W : 0, 0); ctx.scale(s ? -1 : 1, 1);
    ctx.drawImage(c, 0, 0, W, H);
    ctx.restore();
    ctx.save();
    for (let i = 0; i < flakes.length * Math.min(1, cover * 1.6); i++) {
      const f = flakes[i];
      const px = mod(f.x + time * 0.05 * f.d + Math.sin(time * 0.002 + f.p) * 34, W + 60) - 30;
      const py = mod(f.y - time * 0.09 * f.d, H + 60) - 30;
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = f.s > 0.9 ? '#c8602a' : '#0b080a';
      ctx.save(); ctx.translate(px, py); ctx.rotate(time * 0.002 * (f.s - 0.5) * 3 + f.p);
      ctx.beginPath(); ctx.moveTo(-9 * f.d, -2); ctx.lineTo(2, -7 * f.d); ctx.lineTo(10 * f.d, 1); ctx.lineTo(-1, 6 * f.d); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }

  private boulders(ctx: Ctx, cam: Cam, time: number, alpha: number) {
    for (const b of boulders) {
      ctx.save();
      ctx.transform(...(project(cam, b.d) as Mat));
      ctx.translate(b.x + Math.sin(time * 0.0003 + b.p) * 14, b.y + Math.sin(time * 0.0006 + b.p) * 22);
      ctx.rotate(Math.sin(time * 0.0002 + b.p) * 0.7);
      ctx.scale(b.s, b.s);
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      b.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = '#17131a';
      ctx.fill();
      ctx.lineWidth = 0.07;
      ctx.strokeStyle = '#a5532a';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(b.pts[0][0], b.pts[0][1]);
      ctx.lineTo(0.05, 0.1);
      ctx.lineTo(b.pts[3][0], b.pts[3][1]);
      ctx.strokeStyle = 'rgba(150,120,130,.35)';
      ctx.stroke();
      ctx.restore();
    }
  }

  private rain(ctx: Ctx, cam: Cam, time: number) {
    ctx.save();
    ctx.strokeStyle = '#c3d6f2';
    ctx.lineCap = 'round';
    for (const f of flakes) {
      const x = mod(f.x - 0.34 * f.d * time - (cam.x - 800) * f.d * 0.8, W + 200) - 100;
      const y = mod(f.y + 1.75 * f.d * time - (cam.y - 450) * f.d * 0.8, H + 160) - 80;
      ctx.globalAlpha = 0.12 + f.s * 0.34;
      ctx.lineWidth = (0.7 + f.s * 1.5) * f.d;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 11 * f.d, y + 56 * f.d); ctx.stroke();
    }
    ctx.restore();
  }

  /** Weather. A pure function of time, so pausing and scrubbing need no bookkeeping. */
  weather(ctx: Ctx, cam: Cam, time: number, kinds: Ambient[]) {
    for (const kind of kinds) {
      if (kind === 'rocks') { this.boulders(ctx, cam, time, 1); continue; }
      if (kind === 'rain') { this.rain(ctx, cam, time); continue; }
      const storm = kind === 'storm';
      const motes = kind === 'motes';
      const ember = kind === 'embers' || motes;
      ctx.save();
      if (ember) ctx.globalCompositeOperation = 'lighter';
      const count = storm ? flakes.length : ember ? 60 : 120;
      for (let i = 0; i < count; i++) {
        const f = flakes[i];
        const vx = storm ? -0.75 : ember ? 0.015 : -0.03;
        const vy = storm ? 0.22 : ember ? -0.06 : 0.045;
        const x = mod(f.x + vx * f.d * time + Math.sin(time * 0.0009 + f.p) * 26 - (cam.x - 800) * f.d * 0.8, W + 80) - 40;
        const y = mod(f.y + vy * f.d * time + Math.sin(time * 0.0007 + f.p * 2) * 12 - (cam.y - 450) * f.d * 0.8, H + 80) - 40;
        const s = (1 + f.s * 2.6) * f.d * (0.8 + (cam.zoom - 1) * 0.25);
        if (ember) glow(ctx, x, y, s * 2.6, motes ? (f.s > 0.5 ? '255,248,222' : RGB.gold) : f.s > 0.6 ? RGB.hot : RGB.ember, 0.35 + 0.55 * Math.abs(Math.sin(time * 0.003 + f.p)));
        else if (storm) {
          ctx.globalAlpha = 0.16 + f.s * 0.4;
          ctx.strokeStyle = f.s > 0.93 ? '#ff9a4a' : '#a79fa3';
          ctx.lineWidth = s * 0.62;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 38 * f.d, y - 11 * f.d);
          ctx.stroke();
        } else {
          ctx.globalAlpha = 0.22 + f.s * 0.5;
          ctx.fillStyle = f.d > 1.2 ? '#0c0a0c' : '#8f878a';
          ctx.beginPath();
          ctx.ellipse(x, y, s, s * 0.55, time * 0.001 * (f.s - 0.5) * 4 + f.p, 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }
}
