import type { CastMember, PerformanceKey, PoseId } from '../types/episode';
import { clamp, lerp, ramp, EASE } from '../engine/math';
import { jumpArc } from './rigging';
import { isAirborne, mirror, poseFor, type Joints } from '../rigs/poses';
import { toJoints } from '../engine/PrecisionMotion';

export * from './quadruped';
export * from './chain';
export * from './rigging';

/**
 * ARTICULATED BODY PHYSICS
 *
 *   root (ground) > pelvis > torso > neck > head
 *                          > torso > shoulder > elbow > wrist > weapon socket
 *                   pelvis > hip > knee > ankle > foot
 *
 * Feet are placed on the ground in WORLD space and stay there while the pelvis
 * travels over them; the knees are solved from hip to ankle. Everything here is
 * a pure function of beat time, so scrubbing lands on the exact frame. The two
 * parts with memory (cloth, hair and chains; the drag of a heavy weapon) live
 * in StrandSim and WeaponInertia at the bottom. Four-legged bodies are solved
 * in quadruped.ts and iron chains in chain.ts.
 *
 * GRAVITY: every shot has a weight of the world (`Beat.gravity`, 1 = normal).
 * Near zero, a body off the ground drifts, cloth and hair rise, and anything
 * thrown hangs where it is until the weight comes back.
 *
 * TITANS: a `heft` of 1 (Daki, Vane) gives a body real mass. It rolls from foot
 * to foot, its trunk trails its own swing, and it takes longer to settle.
 * `falter` is a chest that stops working in the middle of all that; `graft` is a
 * beast's arm hung on a man's shoulder, and `lost` is the balance he has to find
 * again once it is gone.
 *
 * WATER: `current` carries a floating body; `wet` makes hair and cloth heavy.
 */

export const THIGH = 184;
export const SHIN = 172;
export const ANKLE = 26;
/** Hips sit this high above the soles when standing. */
export const HIP = 375;
/** Body art was drawn with hips at y = -345: everything above the legs rides up by the difference. */
export const LIFT = HIP - 345;
/** World gravity, px per ms squared. */
export const GRAVITY = 0.0026;

export type Move = 'walk' | 'dash' | 'skid' | 'hop' | 'glide';
export interface FootState { x: number; y: number; pitch: number }
export interface BodyState {
  x: number; y: number; z: number; scale: number; opacity: number; turn: number; look: number; /** 1 facing the lens, -1 with their back to it. */ front: number;
  /** The surface under the feet, degrees: 0 floor, 90 left wall, 180 ceiling. */
  tilt: number;
  falter: number; graft: number;
  joints: Joints;
  /** Height of the whole body above the ground (jumps), px. */
  air: number;
  /** px per ms along the ground, and up and down. */
  vx: number; vy: number;
  /** 0..1: how much of a walk the arms are in. */
  strolls: number;
  move: Move | null;
  /** World x and lift of each foot (screen-left, screen-right). */
  feet: [FootState, FootState];
  /** Weight of the dash pose, for afterimages. */
  dash: number;
  aim: Aim | null;
}
/** Where the weapon is being put, and how firmly (0..1). */
export interface Aim { x: number; y: number; z: number; deg: number; on: number; w: number }

const JOINTS = Object.keys(poseFor('idle', 0)) as (keyof Joints)[];
const SKID = new Set<PoseId>(['recoil', 'recoilL', 'recoil_skid', 'parryL', 'parryR', 'weapon_lock_brace', 'slide']);
const HOP = new Set<PoseId>(['evadeL', 'evadeR', 'midair_acrobatic']);

/** Where a foot stands relative to the root for a pose, in rig units. */
const stance = (j: Joints, side: -1 | 1) => side * (24 + Math.sin(((side < 0 ? j.legA : j.legB) * Math.PI) / 180) * 300);

function moveOf(k: PerformanceKey, pose: PoseId, dist: number, dur: number): Move {
  if (k.move) return k.move;
  if (isAirborne(pose)) return pose === 'midair_acrobatic' ? 'hop' : 'glide';
  if (SKID.has(pose)) return 'skid';
  if (HOP.has(pose)) return 'hop';
  return pose === 'dash_lean_blur' || Math.abs(dist) / dur > 1.15 ? 'dash' : 'walk';
}

interface Plant { X: number; off: number; lift: number; pitch: number }
/** How many steps a distance takes: at the pace people really walk, unless the legs are too short for it. */
const stepsIn = (move: Move, dist: number, dur: number, scale = 1) => {
  const d = Math.abs(dist) / Math.max(0.3, scale); const run = move === 'dash';
  return Math.max(1, Math.min(Math.ceil(d / (run ? 150 : 90)), Math.max(Math.round(dur / (run ? 270 : 500)), Math.ceil(d / (run ? 400 : 200)))));
};
/** Poses whose arms are free to swing along with the legs. */
const FREE_ARMS = new Set<PoseId>(['walk_stride', 'idle', 'idle_breathe', 'loom', 'step']);
/**
 * Arms on a walk. Each goes with the opposite leg; the elbow only ever bends forward, closes a little
 * as the hand comes up in front and opens as it falls behind. `c` runs -1..1, +1 with arm A in front.
 */
function swingArms(j: Joints, c: number, w: number, faces: number, run: boolean, mass: Mass) {
  const f = faces < 0 ? -1 : 1; const side = clamp((Math.abs(faces) - 0.25) / 0.5);
  const arm = (k: number, much: number): [number, number] => {
    const up = (run ? 6 + k * 36 : 1 + k * (k > 0 ? 15 : 20)) * much;
    const bend = run ? 82 + k * 14 : 13 + Math.max(0, k) * 17 * much + Math.min(0, k) * 6;
    return [up, bend];
  };
  // A heavy thing in the hand keeps that arm nearly still.
  const [au, al] = arm(c, mass === HEAVY ? 0.25 : mass === LIGHT ? 0.6 : 1); const [bu, bl] = arm(-c, 1);
  // Seen from the front the swing is towards us: the arm in front looks shorter and turns in.
  const front = (k: number): [number, number] => [11 + k * 2, run ? -96 - k * 22 : -13 - k * 10];
  const [fa, fb] = [front(c), front(-c)];
  j.aUp = lerp(j.aUp, lerp(fa[0], -f * au, side), w); j.aLo = lerp(j.aLo, lerp(fa[1], -f * al, side), w);
  j.bUp = lerp(j.bUp, lerp(fb[0], f * bu, side), w); j.bLo = lerp(j.bLo, lerp(fb[1], f * bl, side), w);
}
/** One foot through one key: lifted, carried forward and set down, never dragged while it bears weight. */
function stepFoot(p: Plant, X: number, off: number, q: number, raw: number, move: Move, lead: boolean, n = 1): Plant {
  const dist = X - p.X;
  const shift = Math.abs(off - p.off);
  if (Math.abs(dist) < 5) {
    // Shuffling into a new stance: one foot, then the other.
    const w = clamp(lead ? raw * 2 : raw * 2 - 1);
    const e = EASE.inOut(w);
    return { X: lerp(p.X, X, e), off: lerp(p.off, off, e), lift: p.lift * (1 - raw) + Math.sin(w * Math.PI) * Math.min(24, shift * 0.3), pitch: 0 };
  }
  if (move === 'skid') return { X: lerp(p.X, X, q), off: lerp(p.off, off, clamp(raw * 2.5)), lift: 0, pitch: (lead ? -1 : 1) * 7 * Math.sin(raw * Math.PI) };
  if (move === 'hop' || move === 'glide') return { X: lerp(p.X, X, q), off: lerp(p.off, off, q), lift: 0, pitch: move === 'hop' ? 26 * Math.sin(raw * Math.PI) : 0 };
  // One foot passes the other, and the last step only comes up beside it.
  const u = Math.min(q * (n + 1), n + 1 - 1e-6); const k = Math.floor(u); const land = (i: number) => (i < 0 ? 0 : Math.min(1, (i + 1) / n));
  const mine = (k % 2 === 0) === lead;
  const w = mine ? clamp((u - k - 0.08) / 0.84) : 1;
  const e = w * w * (3 - 2 * w);
  const from = land(mine ? k - 2 : k - 1); const reach = q >= 1 ? 1 : mine ? lerp(from, land(k), e) : from;
  const height = (move === 'dash' ? 74 : 34) * Math.min(1, Math.abs(dist) / 120);
  // On the move the feet fall nearly on one line; standing, they come apart again.
  const narrow = n > 1 ? 1 - 0.6 * clamp(Math.min(q, 1 - q) * (n + 1)) : 1;
  return { X: lerp(p.X, X, reach), off: lerp(p.off, off, reach) * narrow, lift: q >= 1 || !mine ? 0 : Math.sin(w * Math.PI) * height, pitch: q >= 1 || !mine ? 0 : Math.sin(w * Math.PI * 2) * (move === 'dash' ? 38 : 22) * Math.sign(dist) };
}

/** Heavy weapons carry the arm past its mark; light ones snap to it. */
export interface Mass { overshoot: number; drag: number; stiffness: number; damping: number }
export const HEAVY: Mass = { overshoot: 0.17, drag: 7, stiffness: 0.00055, damping: 0.017 };
export const LIGHT: Mass = { overshoot: 0.06, drag: 4, stiffness: 0.0026, damping: 0.055 };
export const EMPTY: Mass = { overshoot: 0.1, drag: 0, stiffness: 0.002, damping: 0.05 };

/**
 * SHARP MOTION
 * A body is not a puppet: it uncoils from the ground up. In a blow the hips go
 * first and the blade last, so the blade is at its fastest when it arrives; in
 * ordinary acting each joint simply starts a little after the one that carries
 * it. [when a joint starts, when it is done], as shares of the key.
 */
const WHIP: Record<keyof Joints, [number, number]> = {
  cross: [0, 0.55], heels: [0, 0.55], knee: [0, 0.55], legA: [0, 0.55], legB: [0, 0.55], fA: [0, 0.6], fB: [0, 0.6], dy: [0, 0.6], roll: [0, 0.65], torso: [0, 0.78], head: [0, 0.5],
  aUp: [0.12, 0.9], bUp: [0.05, 0.8], aLo: [0.3, 1], bLo: [0.18, 0.92], aW: [0.42, 1], bW: [0.42, 1],
};
const DRAG: Partial<Record<keyof Joints, number>> = { torso: 0.03, bUp: 0.07, aUp: 0.08, bLo: 0.14, aLo: 0.15, aW: 0.22, bW: 0.22 };
const LATE = 0.22;
/** Poses that are the end of a blow, and poses that are already the start of one. */
const BLOW = new Set<PoseId>(['strikeAcross', 'slashAcross', 'hammerDown', 'slamDown', 'thrustL', 'thrustR', 'sweepL', 'sweepR', 'punchL', 'punchR', 'crossB', 'slash_followthrough', 'kick', 'stomp', 'loose']);
const WOUND = new Set<PoseId>(['coil_anticipation', 'slashUp', 'slashUpL', 'hammerUp', 'slamUp', 'draw', 'midair_acrobatic', 'stance_low_guard']);

/** What a body brings with it from the shot before. */
export interface Carry { joints: Joints; turn: number; look: number }
/** A tray or a child needs both arms, however far it is carried. */
const carryBoth = (c: CastMember) => !!c.reach;
/** How long a carried pose takes to become this shot's own. */
const CARRY_MS = 720;

function posture(c: CastMember, t: number, mass: Mass, carry?: Carry | null) {
  const turn0 = c.turn ?? 0;
  const s = { x: c.x, z: c.z ?? 0, y: c.y ?? 850, scale: c.scale ?? 1, opacity: c.opacity ?? 1, turn: turn0, look: c.look ?? turn0, tilt: c.tilt ?? 0, falter: c.falter ?? 0, graft: c.graft ?? 1, front: c.away ? -1 : 1 };
  let pose: PoseId = c.pose ?? 'idle';
  const joints: Joints = { ...poseFor(pose, turn0) };
  let dash = pose === 'dash_lean_blur' ? 1 : 0;
  const feet: [Plant, Plant] = [
    { X: s.x, off: stance(joints, -1), lift: 0, pitch: 0 },
    { X: s.x, off: stance(joints, 1), lift: 0, pitch: 0 },
  ];
  if (carry && t < CARRY_MS) {
    // The cut comes in the middle of the movement: they start as they were, and one foot after the other finds its new place.
    const raw = t / CARRY_MS;
    const k = EASE.inOut(raw);
    feet[0] = stepFoot({ ...feet[0], off: stance(carry.joints, -1) }, s.x, feet[0].off, k, raw, 'walk', true);
    feet[1] = stepFoot({ ...feet[1], off: stance(carry.joints, 1) }, s.x, feet[1].off, k, raw, 'walk', false);
    for (const j of JOINTS) joints[j] = lerp(carry.joints[j], joints[j], k);
    s.turn = lerp(carry.turn, s.turn, k); s.look = lerp(carry.look, s.look, k);
  }
  let goalX = s.x;
  let faces = turn0;
  let air = 0;
  let move: Move | null = null;
  let bob = 0;
  const swing: Partial<Joints> = {};
  /** Where the arms are in the step being taken. */
  let stride = null as { c: number; w: number; faces: number; run: boolean } | null;
  /** The pose he is making for: a named one, or exact angles. */
  let exact: Joints | null = null;
  let aim = null as Aim | null;
  for (const k of c.keys ?? []) {
    if (t < k.at) break;
    const dur = Math.max(1, k.dur ?? 420);
    const raw = clamp((t - k.at) / dur);
    const blow = !!k.blow || (!!k.pose && BLOW.has(k.pose) && dur <= 200);
    const ring = k.follow ? k.follow / 2.6 : blow ? 115 : 150;
    const quick = dur < 340;
    const p = ramp(t, k.at, dur, k.ease ?? 'inOut');
    /** Progress of one joint through this key. */
    const lead = (j: keyof Joints) => {
      if (blow) { const [a, b] = WHIP[j]; const u = clamp((raw - a) / (b - a)); return j === 'aLo' || j === 'aW' || j === 'bLo' || j === 'bW' ? EASE.strike(u) : EASE.inOut(u); }
      // Even a turn of the head dips back a little before it goes.
      return EASE[k.ease ?? (dur <= 800 ? 'whip' : 'inOut')](clamp((raw - (DRAG[j] ?? 0)) / (1 - LATE)));
    };
    if (k.turn !== undefined) faces = k.turn;
    const wasX = goalX;
    const wasScale = s.scale;
    const deeper = (k.z ?? s.z) - s.z;
    const grow = (k.scale ?? wasScale) - wasScale;
    (['x', 'y', 'z', 'scale', 'opacity', 'turn', 'look', 'tilt', 'falter', 'graft'] as const).forEach((f) => {
      const v = k[f] ?? (f === 'look' ? k.turn : undefined);
      if (v !== undefined) s[f] = lerp(s[f], v, p);
    });
    if (k.away !== undefined) s.front = lerp(s.front, k.away ? -1 : 1, p);
    if (k.x !== undefined) goalX = k.x;
    if (k.pose || k.joints) {
      if (k.pose) pose = k.pose;
      exact = k.joints ? (faces < 0 ? mirror(toJoints(k.joints)) : toJoints(k.joints)) : null;
      const to = exact ?? poseFor(pose, faces);
      const since = t - k.at - dur;
      for (const j of JOINTS) {
        let from = joints[j];
        let goal = to[j];
        if (j === 'aUp') {
          // An arm raised overhead comes down over the top and in front, never back round underneath.
          if (blow && from > 100 && goal < 0) goal += 360;
          else { while (from - goal > 200) from -= 360; while (goal - from > 200) from += 360; }
        }
        joints[j] = lerp(from, goal, lead(j));
        // Follow-through: a fast key rings past its mark and settles.
        if (since > 0 && since < 900 && quick && j !== 'fA' && j !== 'fB') swing[j] = (swing[j] ?? 0) + clamp((goal - from) * (blow ? mass.overshoot + 0.12 : mass.overshoot), -58, 58) * Math.exp(-since / ring) * Math.sin(since * (blow ? 0.02 : 0.0165));
      }
      dash = lerp(dash, pose === 'dash_lean_blur' ? 1 : 0, p);
    }
    if (k.aim) {
      const { at: [ax, ay, az = 0], deg, on = 0.8 } = k.aim;
      if (!aim || aim.w < 0.02) aim = { x: ax, y: ay, z: az, deg, on, w: p };
      else aim = { x: lerp(aim.x, ax, p), y: lerp(aim.y, ay, p), z: lerp(aim.z, az, p), deg: aim.deg + ((((deg - aim.deg) % 360) + 540) % 360 - 180) * p, on: lerp(aim.on, on, p), w: lerp(aim.w, 1, p) };
    } else if (aim && (k.pose || k.joints)) aim = { x: aim.x, y: aim.y, z: aim.z, deg: aim.deg, on: aim.on, w: aim.w * (1 - p) };
    if (k.pose || k.joints || k.x !== undefined) {
      const to = exact ?? poseFor(pose, faces);
      const dist = goalX - feet[0].X;
      const m = moveOf(k, pose, goalX - wasX, dur);
      const right = dist > 0;
      const n = stepsIn(m, goalX - wasX, dur, s.scale);
      feet[0] = stepFoot(feet[0], goalX, stance(to, -1), p, raw, m, !right, n);
      feet[1] = stepFoot(feet[1], goalX, stance(to, 1), p, raw, m, right, n);
      if (raw < 1 && k.x !== undefined && Math.abs(goalX - wasX) > 5) {
        move = m;
        if (m === 'hop' && !k.leap) air = Math.max(air, Math.min(420, 0.5 * GRAVITY * dur * dur * 0.25) * 4 * raw * (1 - raw));
        if (m === 'walk' || m === 'dash') {
          const u = p * (n + 1);
          if (FREE_ARMS.has(pose)) {
            const fade = clamp((Math.min(raw, 1 - raw) * dur) / 260) * clamp(Math.abs(goalX - wasX) / 160);
            // +1 at the moment the foot on arm B's side lands in front, whichever way he is going and facing.
            stride = { c: -Math.cos(u * Math.PI) * (faces < 0 ? -1 : 1), w: fade, faces, run: m === 'dash' };
            swing.roll = (swing.roll ?? 0) + Math.sin(u * Math.PI) * 1.3 * fade;
          }
          // Highest over the standing leg, lowest with both feet down.
          bob = Math.abs(Math.cos(u * Math.PI)) * (m === 'dash' ? 20 : 8) * clamp((Math.min(raw, 1 - raw) * dur) / 200);
        }
      }
    }
    // Walking towards or away from the lens: the same steps, seen end-on.
    const toward = Math.abs(grow) * 1500 + Math.abs(deeper);
    if (toward > 60 && raw < 1 && !k.leap && !isAirborne(pose) && Math.abs(goalX - wasX) < Math.max(200, toward * 0.5)) {
      const n = stepsIn(dur < 700 ? 'dash' : 'walk', Math.hypot(toward, goalX - wasX), dur);
      const phase = p * n * Math.PI;
      feet[0].lift = Math.max(0, Math.sin(phase)) * 34;
      feet[1].lift = Math.max(0, -Math.sin(phase)) * 34;
      bob = Math.abs(Math.sin(phase)) * -7 + 8;
      move = dur < 700 ? 'dash' : 'walk';
      if (FREE_ARMS.has(pose)) stride = { c: Math.cos(phase), w: clamp((Math.min(raw, 1 - raw) * dur) / 260), faces, run: dur < 700 };
    }
    if (k.leap && raw < 1) {
      // Closed form of vy += g * dt from take-off to landing.
      air = Math.max(air, jumpArc(raw, k.leap, k.boost));
    } else if (k.leap && t - k.at - dur < 320) {
      // The ground gives a jump back to the knees.
      const q = t - k.at - dur;
      swing.dy = (swing.dy ?? 0) + Math.min(74, 26 + k.leap * 0.16) * Math.sin(clamp(q / 190) * Math.PI) * (1 - q / 420);
    }
  }
  // Nobody can strike from a standstill: the last tenth of a second goes the wrong way first.
  const next = c.keys?.find((k) => k.at > t && k.pose);
  if (next?.pose && BLOW.has(next.pose) && (next.dur ?? 420) <= 200 && next.at - t < 120 && !WOUND.has(pose)) {
    const w = 0.2 * EASE.out(1 - (next.at - t) / 120);
    const to = poseFor(next.pose, next.turn ?? faces);
    for (const j of JOINTS) if (j !== 'fA' && j !== 'fB' && j !== 'dy') joints[j] -= clamp((to[j] - joints[j]) * w, -24, 24);
    joints.dy += 26 * w * 5;
  }
  for (const j of JOINTS) if (swing[j]) joints[j] += swing[j]!;
  if (stride && !carryBoth(c)) swingArms(joints, stride.c, stride.w, stride.faces, stride.run, mass);
  joints.dy += bob;
  return { s, joints, feet, air, move, dash, aim, strolls: stride?.w ?? 0 };
}

export interface Build {
  /** 0 = ordinary people, 1 = titans. */
  heft?: number;
  /** Carries a grafted beast-arm on screen-left, or has just lost it. */
  claw?: boolean; lost?: boolean;
  /** Strength of the river carrying a floating body. */
  current?: number;
  /** How they were standing when the shot before was cut. */
  carry?: Carry | null;
}
/** Somebody's marks at one moment, without building the body. */
export const poseAt = (c: CastMember, t: number) => posture(c, t, EMPTY);
/** The pose somebody ends a shot in, for the next shot to pick up. */
export function endOf(c: CastMember, t: number): Carry {
  const { s, joints } = posture(c, t, EMPTY);
  return { joints, turn: s.turn, look: s.look };
}

/** The whole body at a moment in the beat. */
export function solveBody(c: CastMember, t: number, mass: Mass, gravity = 1, seed = 0, { heft = 0, claw = false, lost = false, current = 0, carry }: Build = {}): BodyState {
  const now = posture(c, t, mass, carry);
  const dt = 12;
  const t0 = Math.max(0, t - dt);
  const soon = posture(c, t + dt, mass, carry);
  const ago = posture(c, t0, mass, carry);
  const vx = (soon.s.x - ago.s.x) / (t + dt - t0);
  const vy = (soon.s.y - soon.air - ago.s.y + ago.air) / (t + dt - t0);
  const { s, joints: j } = now;
  // The spine follows the feet: into a run, against a skid.
  const lean = clamp(vx * (now.move === 'skid' ? -7 : 8), -13, 13);
  j.torso += lean;
  j.head -= lean * 0.55;
  if (now.move === 'skid') j.dy += Math.min(34, Math.abs(vx) * 34);
  const floats = (j.fA + j.fB) / 2;
  if (heft) {
    // Twin hammers carry on after the hands have stopped, and the trunk goes with them.
    const spin = ((soon.joints.aUp + soon.joints.aLo * 0.5 - soon.joints.bUp - soon.joints.bLo * 0.5) - (ago.joints.aUp + ago.joints.aLo * 0.5 - ago.joints.bUp - ago.joints.bLo * 0.5)) / (t + dt - t0);
    const drive = clamp(spin * 9 * heft, -15, 15) * (1 - floats);
    j.torso += drive; j.roll += drive * 0.24; j.head -= drive * 0.5;
    j.dy += Math.abs(drive) * 1.1;
    if (now.move === 'walk' || now.move === 'dash') {
      // The weight has to be over the standing foot before the other can leave the floor.
      const over = clamp((now.feet[0].lift - now.feet[1].lift) / 34, -1, 1);
      j.roll += over * 3.4 * heft; j.torso += over * 2.2 * heft; j.dy += 13 * heft * (1 - Math.abs(over));
    }
  }
  if (claw && s.graft > 0.02) {
    // The arm weighs as much as he does: the shoulder drops, the far foot goes out and he sways to keep it up.
    const w = s.graft * (1 - floats);
    const heave = Math.sin(t * 0.0021 + seed) * 2.6 + Math.sin(t * 0.0053) * 1.1;
    j.torso -= (8 + heave) * w; j.roll -= (3.2 + heave * 0.4) * w; j.head += (9 + heave * 0.6) * w;
    j.dy += (18 + heave * 2) * w;
    now.feet[1].off += 34 * w; now.feet[0].off -= 12 * w;
  }
  if (lost) {
    // Nothing on that side any more: he keeps overcorrecting, and wedges the shaft against his hip to swing it one-handed.
    const reel = Math.sin(t * 0.0034 + 1) * 3.4 + Math.sin(t * 0.0079) * 1.6;
    j.torso += (10 + reel) * (1 - floats); j.roll += (3.4 + reel * 0.5) * (1 - floats); j.head -= 8 + reel * 0.4;
    j.dy += 20 + Math.abs(reel) * 2.4;
    now.feet[0].off -= 46; now.feet[1].off += 8;
  }
  if (s.falter > 0.01) {
    const k = clamp(s.falter);
    const face = s.turn < 0 ? -1 : 1;
    // Each cough clenches the whole trunk, then lets it sag a little lower.
    const beat = (t % 640) / 640;
    const clench = k * Math.exp(-beat * 5) * Math.sin(Math.min(1, beat * 9) * Math.PI * 0.5);
    j.torso += face * (19 * k + clench * 8); j.head += face * (13 * k + clench * 7); j.roll += face * 3 * k;
    j.dy += (92 * k + clench * 15) * (1 - floats);
    // Hands that were holding hammers up are now only holding on to them.
    j.aUp = lerp(j.aUp, 16, k * 0.72); j.aLo = lerp(j.aLo, -28, k * 0.6); j.aW = lerp(j.aW, 0, k * 0.7);
    j.bUp = lerp(j.bUp, 14, k * 0.72); j.bLo = lerp(j.bLo, -72 - clench * 12, k * 0.6); j.bW = lerp(j.bW, 0, k * 0.7);
    now.feet[0].off -= 22 * k; now.feet[1].off += 22 * k;
  }
  if (current && floats > 0.05) {
    // Rapids: thrown up, dragged under, rolled, and always reaching for air.
    const w = (speed: number, phase: number, size: number) => Math.sin(t * speed + seed * 1.7 + phase) * size * current * floats;
    s.y += w(0.0052, 0, 24) + w(0.0113, 1.4, 9); s.x += w(0.0031, 2, 22);
    j.roll += w(0.0043, 1, 15) + w(0.0097, 3, 5); j.torso += w(0.0058, 2.4, 9); j.head -= w(0.0043, 1, 12);
    j.aUp += w(0.0067, 0.4, 24); j.aLo += w(0.0082, 1.8, 20); j.bUp += w(0.0061, 3.1, 24); j.bLo += w(0.0077, 4.4, 20);
    j.legA += w(0.0088, 5, 17); j.legB += w(0.0088, 5 + Math.PI, 17);
  }
  // Without weight nothing holds a limb where it was put.
  const adrift = (1 - gravity) * floats;
  if (adrift > 0.05) {
    const w = (speed: number, phase: number, size: number) => Math.sin(t * speed + seed * 1.7 + phase) * size * adrift;
    s.y += w(0.0011, 0, 16); s.x += w(0.0007, 2, 10);
    j.roll += w(0.0008, 1, 9); j.torso += w(0.0012, 2.4, 6); j.head += w(0.001, 0.6, 8);
    j.aUp += w(0.0010, 0.4, 15); j.aLo += w(0.0013, 1.8, 18); j.bUp += w(0.0009, 3.1, 15); j.bLo += w(0.0014, 4.4, 18);
    j.legA += w(0.0011, 5, 12); j.legB += w(0.0010, 1.2, 12);
  }
  const foot = (i: 0 | 1): FootState => ({ x: now.feet[i].X, y: now.feet[i].lift, pitch: now.feet[i].pitch });
  const feet: [FootState, FootState] = [foot(0), foot(1)];
  feet[0].x += now.feet[0].off * s.scale;
  feet[1].x += now.feet[1].off * s.scale;
  return { ...s, joints: j, air: now.air, vx, vy, strolls: now.strolls, move: now.move, feet, dash: now.dash, aim: now.aim };
}

export interface LegPose { hip: [number, number]; thigh: number; thighLen: number; knee: [number, number]; shin: number; shinLen: number; ankle: [number, number] }
/**
 * Two-bone leg. `fold` says how much of the knee's bend is seen from the side:
 * +1 bends screen-right, -1 screen-left, 0 bends straight at the viewer, which
 * shows as foreshortening instead.
 */
export function solveLeg(hip: [number, number], ankle: [number, number], fold: number): LegPose {
  let dx = ankle[0] - hip[0];
  let dy = ankle[1] - hip[1];
  let d = Math.hypot(dx, dy) || 1;
  const max = THIGH + SHIN - 1;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const along = (THIGH * THIGH - SHIN * SHIN + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, THIGH * THIGH - along * along));
  const ux = dx / d;
  const uy = dy / d;
  const knee: [number, number] = [hip[0] + ux * along + uy * h * fold, hip[1] + uy * along - ux * h * fold];
  const end: [number, number] = [hip[0] + dx, hip[1] + dy];
  const seg = (a: [number, number], b: [number, number]) => [(Math.atan2(-(b[0] - a[0]), b[1] - a[1]) * 180) / Math.PI, Math.hypot(b[0] - a[0], b[1] - a[1])];
  const [thigh, thighLen] = seg(hip, knee);
  const [shin, shinLen] = seg(knee, end);
  return { hip, thigh, thighLen, knee, shin, shinLen, ankle: end };
}
/** How far the pelvis has to sink so that neither leg is longer than it is. */
export function pelvisDrop(hips: [number, number][], ankles: [number, number][]) {
  const reach = THIGH + SHIN - 1.5;
  return Math.max(0, ...hips.map((h, i) => {
    const dx = Math.min(reach * 0.9, Math.abs(ankles[i][0] - h[0]));
    return ankles[i][1] - Math.sqrt(reach * reach - dx * dx) - h[1];
  }));
}

/** The head of a weapon lags behind the wrist, then swings through. Degrees. */
export class WeaponInertia {
  private last: number | null = null;
  private lag = 0;
  private v = 0;
  update(armAngle: number, dt: number, mass: Mass) {
    if (dt <= 0) return this.lag;
    if (this.last === null) this.last = armAngle;
    const omega = clamp((armAngle - this.last) / dt, -2.4, 2.4);
    this.last = armAngle;
    const goal = -omega * mass.drag;
    for (let left = dt; left > 0; left -= 8) {
      const h = Math.min(8, left);
      this.v += ((goal - this.lag) * mass.stiffness * 4 - this.v * mass.damping) * h;
      this.lag += this.v * h;
    }
    this.lag = clamp(this.lag, -34, 34);
    return this.lag;
  }
}

/** One spring-damped chain of nodes: a lock of hair, a sash, one edge of a coat, a length of iron chain. */
/** Loose things rise a little when nothing pulls them down. */
const BUOYANCY = 0.00042;
export interface StrandPhysics { n: number; len: number; stiffness?: number; damping?: number; gravity?: number; wind?: number }
export class StrandSim {
  readonly p: [number, number][] = [];
  private v: [number, number][] = [];
  constructor(private spec: StrandPhysics, private seed: number) {}
  /** How it hung in the shot before, as offsets from the root in units of its own length. */
  private hung: { p: [number, number][]; v: [number, number][] } | null = null;
  /** Its hang now, for the next shot. */
  shape(size: number) {
    if (!this.p.length) return null;
    const k = this.spec.len * size;
    return { p: this.p.map(([x, y]): [number, number] => [(x - this.p[0][0]) / k, (y - this.p[0][1]) / k]), v: this.v.map(([x, y]): [number, number] => [x / k, y / k]) };
  }
  adopt(q: { p: [number, number][]; v: [number, number][] } | null) { this.hung = q; }

  /** `dir` is the rest direction in radians (0 = screen-right, PI/2 = down). */
  update(ax: number, ay: number, dir: number, size: number, dt: number, time: number, wind: number, floor: number, weight = 1, wet = 0) {
    const { n, len } = this.spec;
    // Water in the fibres: heavier, slower, no spring left in it, and hard for the wind to lift.
    const stiffness = (this.spec.stiffness ?? 0.00016) * (1 - 0.55 * wet);
    const damping = (this.spec.damping ?? 0.0085) * (1 + 2.2 * wet);
    const gravity = (this.spec.gravity ?? 0.0005) * (1 + 1.1 * wet);
    const catches = (this.spec.wind ?? 1) * (1 - 0.75 * wet);
    const seg = (len * size) / n;
    const c = Math.cos(dir);
    const s = Math.sin(dir);
    const first = this.p.length === 0;
    if (first || Math.hypot(ax - this.p[0][0], ay - this.p[0][1]) > 420) {
      this.p.length = 0;
      this.v.length = 0;
      for (let i = 0; i <= n; i++) { this.p.push([ax + c * seg * i, ay + s * seg * i]); this.v.push([0, 0]); }
    }
    const kept = first && this.hung?.p.length === n + 1;
    if (kept) {
      const k = len * size;
      this.hung!.p.forEach(([x, y], i) => { this.p[i] = [ax + x * k, ay + y * k]; this.v[i] = [this.hung!.v[i][0] * k, this.hung!.v[i][1] * k]; });
      this.hung = null;
    }
    const from: [number, number] = [this.p[0][0], this.p[0][1]];
    // A new shot opens on cloth that has already found its hang.
    const span = first && !kept ? 700 : dt;
    const steps = Math.max(1, Math.ceil(span / 8));
    if (span <= 0) return;
    const h = span / steps;
    for (let q = 1; q <= steps; q++) {
      const k = first && !kept ? 1 : q / steps;
      this.p[0][0] = lerp(from[0], ax, k);
      this.p[0][1] = lerp(from[1], ay, k);
      const clock = time + (first && !kept ? (q - steps) * h : 0);
      for (let i = 1; i <= n; i++) {
        const [px, py] = this.p[i - 1];
        const u = i / n;
        const flutter = 0.6 + 0.4 * Math.sin(clock * 0.0043 + this.seed + u * 3.4) + 0.24 * Math.sin(clock * 0.0111 + this.seed * 2 + u * 6);
        const stiff = stiffness * (1.25 - 0.85 * u) * (0.3 + 0.7 * weight);
        const v = this.v[i];
        v[0] += ((px + c * seg - this.p[i][0]) * stiff + wind * catches * flutter * (0.35 + 0.65 * u) - v[0] * damping) * h;
        v[1] += ((py + s * seg - this.p[i][1]) * stiff + (gravity * weight - BUOYANCY * (1 - weight)) * u + wind * catches * 0.16 * Math.sin(clock * 0.0067 + u * 5 + this.seed) - v[1] * damping) * h;
        const ox = this.p[i][0];
        const oy = this.p[i][1];
        let nx = ox + v[0] * h;
        let ny = oy + v[1] * h;
        // Cloth does not stretch.
        const dx = nx - px;
        const dy = ny - py;
        const l = Math.hypot(dx, dy) || 1;
        if (l > seg) { nx = px + (dx / l) * seg; ny = py + (dy / l) * seg; }
        if (ny > floor) { ny = floor; v[0] *= 0.9; }
        this.p[i][0] = nx;
        this.p[i][1] = ny;
        v[0] = (nx - ox) / h;
        v[1] = (ny - oy) / h;
      }
    }
  }
}
