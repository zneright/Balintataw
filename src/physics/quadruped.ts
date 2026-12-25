import type { BeastPoseId, CastMember } from '../types/episode';
import { EASE, clamp, lerp, ramp } from '../engine/math';

/**
 * QUADRUPED BODY PHYSICS
 *
 *   pelvis > spine (arches and stretches) > shoulders > neck > skull > jaw
 *   pelvis > thigh > shank > paw      shoulders > upper arm > forearm > paw
 *
 * Works in the beast's own frame: `f` runs forward, `h` away from whatever it
 * is standing on. `tilt` turns that surface, so the same gait climbs a wall
 * (90), hangs from a roof (180) and drops back to the floor (0). Paws are
 * locked to the stone while they bear weight. A pure function of beat time.
 */
export type Vec = [f: number, h: number];
export interface BeastJoints {
  /** Height of pelvis and shoulders over the surface. */
  hip: number; sh: number;
  /** Distance between them along the ground. */
  len: number;
  /** Rise (or sag) of the middle of the spine. */
  arch: number;
  /** Neck: degrees above straight ahead, and how far it is thrown out. */
  neck: number; reach: number;
  /** Skull pitch (positive = nose down) and gape, degrees. */
  head: number; jaw: number;
  tail: number;
  /** How far the paws stand ahead of their joints. */
  fore: number; hind: number;
  /** One raised forepaw: 0 on the ground, 1 at full reach for a strike. */
  claw: number;
  /** 1 = all four legs are off the surface. */
  free: number;
  roll: number;
}
const base: BeastJoints = { hip: 238, sh: 232, len: 300, arch: 26, neck: 24, reach: 1, head: 6, jaw: 5, tail: -4, fore: 6, hind: 4, claw: 0, free: 0, roll: 0 };
const p = (j: Partial<BeastJoints>): BeastJoints => ({ ...base, ...j });
export const BEAST_POSES: Record<BeastPoseId, BeastJoints> = {
  stand: p({}),
  /** Belly low, shoulders rolling, head under the line of the back. */
  stalk: p({ hip: 206, sh: 178, len: 326, arch: 44, neck: -4, reach: 1.08, head: 10, jaw: 8, tail: 8, fore: 20 }),
  listen: p({ hip: 214, sh: 214, neck: 46, reach: 0.96, head: 22, jaw: 3, tail: -12 }),
  /** Haunches folded under, chest on the floor, everything wound. */
  haunch_coil: p({ hip: 142, sh: 128, len: 226, arch: 88, neck: 10, reach: 0.72, head: 2, jaw: 16, tail: 30, fore: 44, hind: 66 }),
  pounce: p({ hip: 236, sh: 262, len: 396, arch: -26, neck: 10, reach: 1.22, head: -12, jaw: 44, tail: 6, fore: 170, hind: -170, free: 1 }),
  bite_snap: p({ hip: 224, sh: 176, len: 330, arch: 12, neck: -2, reach: 1.42, head: 4, jaw: 2, tail: 20, fore: 40, hind: -28 }),
  gape: p({ hip: 214, sh: 196, len: 304, arch: 30, neck: 34, reach: 0.9, head: -14, jaw: 50, tail: 24, fore: 26 }),
  claw_slam: p({ hip: 204, sh: 186, len: 330, arch: 20, neck: 20, reach: 0.94, head: 12, jaw: 36, tail: 22, fore: 34, hind: -20, claw: 1 }),
  wall_crawl: p({ hip: 158, sh: 150, len: 340, arch: 20, neck: 12, reach: 1.06, head: 2, jaw: 14, tail: 4, fore: 34, hind: 18 }),
  rear_up: p({ hip: 210, sh: 420, len: 196, arch: 30, neck: 58, reach: 1, head: 34, jaw: 40, tail: -10, fore: 90, hind: 60, claw: 0.7 }),
  reel: p({ hip: 186, sh: 238, len: 262, arch: 62, neck: 66, reach: 0.82, head: -26, jaw: 38, tail: 34, fore: 70, hind: 50 }),
  slain: p({ hip: 74, sh: 70, len: 330, arch: 10, neck: -12, reach: 1.1, head: 16, jaw: 20, tail: -12, fore: 96, hind: 70 }),
};
const KEYS = Object.keys(base) as (keyof BeastJoints)[];

export interface BeastLeg { root: Vec; knee: Vec; paw: Vec; toe: Vec; far: boolean; fore: boolean; lift: number }
export interface BeastState {
  x: number; y: number; scale: number; opacity: number; turn: number; tilt: number; air: number;
  joints: BeastJoints;
  /** Pelvis, three spine nodes, shoulders, two neck nodes, base of the skull. */
  spine: Vec[];
  legs: BeastLeg[];
  skull: number;
  /** When the last landing happened (beat time), if one has. */
  landed: number | null;
}

/** Stride length on the ground, and the share of it a paw spends bearing weight. */
const STRIDE = 330;
const DUTY = 0.66;
const FORE: [number, number] = [132, 128];
const HIND: [number, number] = [150, 140];

/** Two bones of any length. `bend` +1 folds the joint forward, -1 backward. */
export function twoBone([ax, ah]: Vec, [bx, bh]: Vec, [l1, l2]: [number, number], bend: 1 | -1): { joint: Vec; end: Vec } {
  let dx = bx - ax;
  let dh = bh - ah;
  let d = Math.hypot(dx, dh) || 1;
  const max = l1 + l2 - 2;
  if (d > max) { dx *= max / d; dh *= max / d; d = max; }
  const along = clamp((l1 * l1 - l2 * l2 + d * d) / (2 * d), -l1, l1);
  const off = Math.sqrt(Math.max(0, l1 * l1 - along * along)) * bend;
  return { joint: [ax + (dx / d) * along - (dh / d) * off, ah + (dh / d) * along + (dx / d) * off], end: [ax + dx, ah + dh] };
}

export function solveBeast(c: CastMember, t: number, clock: number, seed: number): BeastState {
  const s = { x: c.x, y: c.y ?? 850, scale: c.scale ?? 1, opacity: c.opacity ?? 1, turn: c.turn ?? -1, tilt: c.tilt ?? 0 };
  const j: BeastJoints = { ...BEAST_POSES[c.beast ?? 'stand'] };
  const ring: Partial<BeastJoints> = {};
  let air = 0;
  let pitch = 0;
  let walked = 0;
  let pace = 0;
  let landed: number | null = null;
  for (const k of c.keys ?? []) {
    if (t < k.at) break;
    const dur = Math.max(1, k.dur ?? 420);
    const raw = clamp((t - k.at) / dur);
    const q = ramp(t, k.at, dur, k.ease ?? 'inOut');
    const was = { x: s.x, y: s.y };
    const a = ((k.tilt !== undefined ? (s.tilt + k.tilt) / 2 : s.tilt) * Math.PI) / 180;
    (['x', 'y', 'scale', 'opacity', 'turn', 'tilt'] as const).forEach((f) => { if (k[f] !== undefined) s[f] = lerp(s[f], k[f]!, q); });
    if (k.x !== undefined || k.y !== undefined) {
      const along = ((k.x ?? was.x) - was.x) * Math.cos(a) + ((k.y ?? was.y) - was.y) * Math.sin(a);
      const way = Math.sign(k.turn ?? s.turn) || 1;
      if (!k.leap) walked += (along * q * way) / s.scale;
      if (raw < 1) pace = Math.min(1, Math.abs(along) / dur / 0.12);
      if (k.leap && raw < 1) {
        air = 4 * k.leap * raw * (1 - raw);
        // It leads with the jaws on the way up and with the claws on the way down.
        pitch = clamp((Math.atan2(4 * k.leap * (1 - 2 * raw) - ((k.y ?? was.y) - was.y), Math.abs((k.x ?? was.x) - was.x) + 120) * 180) / Math.PI, -38, 38) * 0.7;
      } else if (k.leap) landed = k.at + dur;
    }
    if (k.beast) {
      const to = BEAST_POSES[k.beast];
      const since = t - k.at - dur;
      for (const f of KEYS) {
        const from = j[f];
        j[f] = lerp(from, to[f], q);
        if (since > 0 && since < 1100 && dur < 340 && f !== 'free' && f !== 'claw') ring[f] = (ring[f] ?? 0) + (to[f] - from) * 0.2 * Math.exp(-since / 170) * Math.sin(since * 0.0145);
      }
    }
  }
  for (const f of KEYS) if (ring[f]) j[f] += ring[f]!;
  if (landed !== null) {
    // A ton of hide and iron arrives: the legs take it, then push it back.
    const since = t - landed;
    const w = Math.exp(-since / 190) * Math.cos(since * 0.0125);
    j.hip -= 92 * w; j.sh -= 104 * w; j.arch += 40 * w; j.neck -= 26 * w; j.len += 34 * w;
  }
  const breath = Math.sin(clock * 0.0021 + seed);
  j.sh += breath * 4;
  j.neck += Math.sin(clock * 0.0013 + seed) * 3;
  j.head += Math.sin(clock * 0.0017 + seed * 2) * 3;

  // Gait: near hind, near fore, far hind, far fore.
  const phase = walked / STRIDE;
  const roll = Math.sin(phase * Math.PI * 2);
  const hip: Vec = [-j.len / 2, j.hip + roll * 12 * pace];
  const sh: Vec = [j.len / 2, j.sh - roll * 14 * pace];
  const legs = ([[0, false, false], [0.25, true, false], [0.5, false, true], [0.75, true, true]] as const).map(([off, fore, far]): BeastLeg => {
    const root: Vec = fore ? [sh[0] - 8 + (far ? 26 : 0), sh[1] - 14] : [hip[0] + 6 + (far ? 26 : 0), hip[1] - 4];
    const u = (((phase + off) % 1) + 1) % 1;
    const stand = root[0] + (fore ? j.fore : j.hind) + (far ? 22 : -10);
    let f: number;
    let lift = 0;
    if (u < DUTY) f = STRIDE * DUTY * (0.5 - u / DUTY);
    else { const w = (u - DUTY) / (1 - DUTY); f = STRIDE * DUTY * (EASE.inOut(w) - 0.5); lift = Math.sin(w * Math.PI) * 58; }
    // At rest it settles back under its own weight.
    const moving = Math.max(pace, 0.35 * Math.min(1, Math.abs(walked) / 80));
    let paw: Vec = [stand + f * moving, 30 + lift * pace];
    if (fore && !far && j.claw > 0) {
      const strike: Vec = [root[0] + 190, root[1] + 60];
      paw = [lerp(paw[0], strike[0], j.claw), lerp(paw[1], strike[1], j.claw)];
    }
    if (j.free > 0) {
      const hang: Vec = [root[0] + (fore ? 1 : -1) * (190 - (far ? 40 : 0)), root[1] - (fore ? 92 : 96) + (far ? 34 : 0)];
      paw = [lerp(paw[0], hang[0], j.free), lerp(paw[1], hang[1], j.free)];
    }
    const k = twoBone(root, paw, fore ? FORE : HIND, fore ? -1 : 1);
    const flat = 1 - Math.max(j.free, fore && !far ? j.claw : 0);
    return { root, knee: k.joint, paw: k.end, toe: [k.end[0] + lerp(58, 46, flat), k.end[1] - lerp(8, 22, flat)], far, fore, lift };
  });
  // The spine bows up when it is wound and flattens at full stretch.
  const spine: Vec[] = [hip];
  for (const u of [0.28, 0.54, 0.8]) spine.push([lerp(hip[0], sh[0], u), lerp(hip[1], sh[1], u) + Math.sin(u * Math.PI) * j.arch]);
  spine.push(sh);
  const n = ((j.neck + (sh[1] - hip[1]) * 0.03) * Math.PI) / 180;
  const reach = 168 * j.reach;
  spine.push([sh[0] + Math.cos(n * 0.5) * reach * 0.48, sh[1] + 10 + Math.sin(n * 0.5) * reach * 0.48 + 14]);
  spine.push([sh[0] + Math.cos(n * 0.5) * reach * 0.48 + Math.cos(n) * reach * 0.52, sh[1] + 20 + Math.sin(n * 0.5) * reach * 0.48 + Math.sin(n) * reach * 0.52]);
  return { ...s, tilt: s.tilt, air, joints: { ...j, roll: j.roll + pitch }, spine, legs, skull: j.head - j.neck * 0.25, landed };
}
