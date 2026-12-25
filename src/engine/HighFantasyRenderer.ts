import type { BackdropId, CastMember, RaySpec, VfxCue, VfxId } from '../types/episode';
import { KINGDOMS } from './MagicCircleRenderer';
import type { Frame } from './PlaybackEngine';
import { H, TAU, W, clamp, project, rng, type Mat } from './math';
import { glow, type Ctx } from './paint';

/**
 * HIGH FANTASY RENDERER
 * The light on top of the picture. It is painted at a quarter of the size and
 * stretched, which is the bloom: soft by nature and almost free. Everything on
 * this sheet is added to what is under it, never laid over it.
 */
export interface SpellLight { x: number; y: number; rgb: string; r: number; a: number }
export const BLOOM_W = 480;
export const BLOOM_H = 270;

/** What each effect gives off. */
const EMITS: Partial<Record<VfxId, { rgb: string; r: number; a: number }>> = {
  fire: { rgb: '255,130,50', r: 300, a: 0.5 }, blaze: { rgb: '255,120,44', r: 520, a: 0.45 }, wave: { rgb: '255,120,44', r: 560, a: 0.5 }, firestorm: { rgb: '255,90,34', r: 900, a: 0.4 },
  tide: { rgb: '110,170,255', r: 420, a: 0.45 }, gale: { rgb: '92,240,218', r: 380, a: 0.35 }, windring: { rgb: '92,240,218', r: 330, a: 0.5 }, bolt: { rgb: '190,255,240', r: 260, a: 0.4 },
  aura: { rgb: '255,204,110', r: 420, a: 0.42 }, solar: { rgb: '255,214,120', r: 480, a: 0.5 }, choir: { rgb: '216,230,255', r: 640, a: 0.42 }, drain: { rgb: '255,196,90', r: 360, a: 0.4 },
  flare: { rgb: '255,244,214', r: 620, a: 0.6 }, impact: { rgb: '255,240,214', r: 420, a: 0.7 }, heatdraw: { rgb: '255,150,60', r: 360, a: 0.5 }, frostcreep: { rgb: '150,214,255', r: 340, a: 0.45 }, gravity: { rgb: '150,110,255', r: 460, a: 0.4 },
  bestow: { rgb: '255,96,60', r: 460, a: 0.5 },
  beam: { rgb: '255,240,255', r: 460, a: 0.6 }, sun: { rgb: '255,120,130', r: 760, a: 0.7 }, rune: { rgb: '255,190,90', r: 200, a: 0.3 },
  serpent: { rgb: '255,120,40', r: 760, a: 0.62 }, colossus: { rgb: '255,84,30', r: 1000, a: 0.62 }, siphon: { rgb: '80,150,255', r: 420, a: 0.45 }, bluevein: { rgb: '90,165,255', r: 460, a: 0.6 },
};
export function emits(v: VfxCue): { rgb: string; r: number; a: number } | null {
  if (v.type === 'mandala') return { rgb: KINGDOMS[v.kingdom ?? 'eclipse'].main, r: 420 * (v.amount ?? 1), a: 0.5 };
  if (v.type === 'smear' || v.type === 'slash' || v.type === 'trail') { const rgb = { fire: '255,130,50', crimson: '255,70,54', solar: '255,214,120', plasma: '130,190,255', soul: '170,100,255', eclipse: '255,200,90', frost: '130,200,255', steel: '', chain: '' }[v.style ?? 'steel']; return rgb ? { rgb, r: 330, a: 0.42 } : null; }
  const e = EMITS[v.type];
  return e ? { ...e, ...(v.color && { rgb: v.color }), r: e.r * Math.min(1.6, 0.6 + 0.4 * (v.amount ?? 1)) } : null;
}

const RAYS: Record<RaySpec['kind'], { rgb: string[]; mote: string; from: [number, number]; lean: number; sway: number }> = {
  gold: { rgb: ['255,226,150', '255,206,110'], mote: '255,232,170', from: [260, -260], lean: 0.42, sway: 0.03 },
  emerald: { rgb: ['150,255,190', '214,255,170'], mote: '226,255,150', from: [980, -300], lean: -0.12, sway: 0.045 },
  eclipse: { rgb: ['255,70,50', '255,130,70'], mote: '255,120,80', from: [820, -200], lean: 0, sway: 0.07 },
  prism: { rgb: ['255,150,170', '255,226,140', '150,255,200', '140,190,255', '214,150,255'], mote: '255,246,255', from: [800, -320], lean: 0, sway: 0.05 },
  moon: { rgb: ['170,196,255', '210,226,255'], mote: '214,230,255', from: [1180, -260], lean: -0.36, sway: 0.03 },
};
/** Places that are never seen without their light. */
const LIT: Partial<Record<BackdropId, RaySpec>> = {
  lupa_bato_golden_terraces: { kind: 'gold' }, gubat_diwa_bioluminescent_canopy: { kind: 'emerald' }, emerald_council_hollow: { kind: 'emerald', power: 0.7 }, world_tree_sanctum: { kind: 'emerald', power: 0.9 },
  mythic_first_age_vision: { kind: 'gold', power: 0.9 }, blood_eclipse_armada_sky: { kind: 'eclipse' }, bakunawa_living_spine: { kind: 'eclipse', power: 0.8 },
};

/** One shaft: bright at the source, frayed at the edges, gone before it reaches the floor. */
const shafts = new Map<string, HTMLCanvasElement>();
function shaft(rgb: string) {
  let s = shafts.get(rgb);
  if (!s) {
    s = document.createElement('canvas'); s.width = 64; s.height = 256;
    const c = s.getContext('2d')!; const r = rng(9);
    for (let i = 0; i < 64; i++) { const e = Math.sin((i / 63) * Math.PI); const g = c.createLinearGradient(0, 0, 0, 256); const a = Math.pow(e, 1.4) * (0.65 + r() * 0.35); g.addColorStop(0, `rgba(${rgb},${a * 0.9})`); g.addColorStop(0.45, `rgba(${rgb},${a * 0.5})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(i, 0, 1.4, 256); }
    shafts.set(rgb, s);
  }
  return s;
}
const mod = (v: number, m: number) => ((v % m) + m) % m;
const DUST = (() => { const r = rng(404); return Array.from({ length: 54 }, (_, i) => ({ x: r() * W, y: r() * H, z: [0.35, 0.9, 1.6][i % 3], p: r() * TAU, s: r() })); })();

export class HighFantasyRenderer {
  /** The strongest spell on screen, eased, for the rim light on every body. */
  private spell: SpellLight | null = null;

  paint(ctx: Ctx, f: Frame, place: BackdropId, lights: SpellLight[], anchors: Map<string, [number, number]>, covered: boolean) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, BLOOM_W, BLOOM_H);
    if (covered) return;
    ctx.setTransform(BLOOM_W / W, 0, 0, BLOOM_H / H, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    const rays = f.beat.rays === null ? undefined : f.beat.rays ?? f.beat.scene.rays ?? LIT[place];
    if (rays) this.rays(ctx, f, rays);
    ctx.save();
    ctx.transform(...(project(f.cam, 1) as Mat));
    for (const l of lights) glow(ctx, l.x, l.y, l.r, l.rgb, l.a);
    if (rays || lights.length) for (const m of f.beat.cast ?? []) if (!m.silhouette) this.arms(ctx, m, f.time, anchors);
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  private rays(ctx: Ctx, f: Frame, spec: RaySpec) {
    const k = RAYS[spec.kind]; const power = spec.power ?? 1; const t = f.time; const n = spec.kind === 'prism' ? 10 : 8;
    const [sx, sy] = spec.from ?? k.from;
    const ox = sx - (f.cam.x - 800) * 0.22 - (f.cam.orbit ?? 0) * 6; const oy = sy - (f.cam.y - 450) * 0.16;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1) - 0.5;
      const a = k.lean + u * (spec.kind === 'prism' ? 0.75 : 1.5) + Math.sin(t * 0.00021 + i * 2.1) * k.sway;
      const w = (90 + ((i * 67) % 130)) * (spec.kind === 'prism' ? 0.8 : 1.25);
      const breathe = 0.55 + 0.45 * Math.sin(t * 0.00047 * (1 + (i % 3) * 0.3) + i * 1.7);
      ctx.save(); ctx.translate(ox + u * 520, oy); ctx.rotate(-a);
      ctx.globalAlpha = clamp(0.3 * power * breathe);
      ctx.drawImage(shaft(k.rgb[i % k.rgb.length]), -w / 2, 0, w, 1500);
      ctx.restore();
    }
    glow(ctx, ox, oy + 60, 620, k.rgb[0], 0.34 * power);
    // Dust and pollen at three depths, lit only where a shaft is passing.
    for (const d of DUST) {
      const x = mod(d.x + t * 0.012 * d.z - (f.cam.x - 800) * d.z, W + 80) - 40; const y = mod(d.y - t * 0.009 * d.z + Math.sin(t * 0.0006 + d.p) * 26 - (f.cam.y - 450) * d.z, H + 80) - 40;
      const lit = 0.5 + 0.5 * Math.sin((x - ox) * 0.011 + (y - oy) * k.lean * 0.01 + t * 0.0004);
      glow(ctx, x, y, (5 + d.s * 9) * d.z + 4, k.mote, power * lit * (0.5 + 0.4 * Math.sin(t * 0.002 + d.p)));
    }
  }

  /** Every named weapon has weather of its own. */
  private arms(ctx: Ctx, m: CastMember, t: number, anchors: Map<string, [number, number]>) {
    const id = m.key ?? m.who; const at = (k: string) => anchors.get(`${id}.${k}`); const s = m.scale ?? 1;
    const hand = at('hand'); const other = at('handB'); const tip = at('tip');
    if (!hand || !other || !tip) return;
    const has = (p: string) => m.props?.some((q) => q.startsWith(p));
    if (m.who === 'kaelen' && (has('baga') || has('pandayEklipse')) && !has('bagaBack')) {
      for (let i = 0; i < 9; i++) { const u = mod(i * 0.37 + t * 0.00028, 1); const life = mod(t * 0.0011 + i * 0.29, 1); const x = hand[0] + (tip[0] - hand[0]) * u + Math.sin(i * 5 + t * 0.002) * 22; const y = hand[1] + (tip[1] - hand[1]) * u + life * 46; glow(ctx, x, y, (i % 3 ? 7 : 11) * s, i % 3 ? '176,224,255' : '255,206,96', 0.85 * (1 - life)); }
      glow(ctx, (hand[0] + tip[0]) / 2, (hand[1] + tip[1]) / 2, 120 * s, '120,180,255', 0.16);
    } else if (m.who === 'tala' && has('chakram')) {
      for (const [k, h] of [hand, other].entries()) { if (!k && !has('chakramA')) continue; for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + t * 0.006 * (k ? 1 : -1); glow(ctx, h[0] + Math.cos(a) * 78 * s, h[1] + Math.sin(a) * 30 * s, 10 * s, i % 2 ? '255,150,60' : '255,220,130', 0.7); } }
    } else if (m.who === 'mayari') {
      for (const h of [hand, other]) for (let i = 0; i < 6; i++) { const a = t * 0.0016 + i * 1.1; glow(ctx, h[0] + Math.sin(a * 1.7 + i) * 34 * s, h[1] - 40 * s + Math.cos(a + i * 2) * 52 * s, 13 * s, '150,206,255', 0.34 + 0.3 * Math.sin(a * 3)); }
    } else if (m.who === 'lakan') {
      const p = 0.55 + 0.3 * Math.sin(t * 0.004); for (const h of [hand, other]) { glow(ctx, h[0], h[1] + 10, 150 * s, '255,150,50', p * 0.7); glow(ctx, h[0], h[1] + 10, 58 * s, '255,226,150', p); }
    } else if (m.who === 'hiraya') {
      for (let i = 0; i < 12; i++) { const u = mod(i * 0.31 + t * 0.00022, 1); const a = t * 0.0014 + i * 2.2; glow(ctx, hand[0] + (tip[0] - hand[0]) * u + Math.cos(a) * 40 * u, hand[1] + (tip[1] - hand[1]) * u + Math.sin(a) * 34 * u, (i % 3 ? 7 : 11) * s, i % 3 ? '120,255,160' : '255,230,120', 0.75); }
    } else if (m.who === 'dayaw' && has('solarGreatsword')) {
      glow(ctx, (hand[0] + tip[0]) / 2, (hand[1] + tip[1]) / 2, 260 * s, has('falseCirclet') ? '210,70,255' : '255,170,70', 0.4 + 0.16 * Math.sin(t * 0.011));
    }
  }

  /** Colour and direction of the strongest spell, seen from a body at x, y. Null when the scene's own light is enough. */
  dominant(lights: SpellLight[]): SpellLight | null {
    let best: SpellLight | null = null; let most = 0.2;
    for (const l of lights) { const p = l.a * Math.min(1.4, l.r / 420); if (p > most) { most = p; best = l; } }
    this.spell = best;
    return this.spell;
  }
}
