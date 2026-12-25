import type { PoseId } from '../types/episode';
import { PRESETS, toJoints } from '../engine/PrecisionMotion';

/**
 * Joint angles in degrees. Arm A is on screen-left (the character's right hand,
 * which holds the weapon); arm B is on screen-right. Positive raises an arm
 * outward and negative swings it across the body, on both sides.
 */
export interface Joints {
  roll: number; dy: number; torso: number; head: number;
  aUp: number; aLo: number; aW: number;
  bUp: number; bLo: number; bW: number;
  /** Spread of each foot from the hips. */
  legA: number; legB: number;
  /** 0 = that foot is locked to the ground, 1 = it hangs free from the hip. */
  fA: number; fB: number;
  /** On the floor, 0..1: legs crossed, sitting back on the heels, or down on one knee. */
  cross: number; heels: number; knee: number;
}
const base: Joints = { roll: 0, dy: 0, torso: 0, head: 0, aUp: 9, aLo: -10, aW: 0, bUp: 9, bLo: -10, bW: 0, legA: 3, legB: 3, fA: 0, fB: 0, cross: 0, heels: 0, knee: 0 };
const p = (j: Partial<Joints>): Joints => ({ ...base, ...j });
const free = { fA: 1, fB: 1 };

export const POSES: Record<PoseId, Joints> = {
  idle: p({}),
  guard: p({ torso: 3, aUp: 34, aLo: -88, aW: 200, bUp: 28, bLo: -76, legA: 22, legB: 20, dy: 14 }),
  crossed: p({ aUp: 20, aLo: -112, bUp: 20, bLo: -106, head: 2 }),
  hammerUp: p({ torso: -17, head: 10, aUp: 142, aLo: 38, aW: 40, bUp: 40, bLo: -58, legA: 27, legB: 20, dy: 4 }),
  hammerDown: p({ torso: 27, head: -4, aUp: -8, aLo: -36, aW: -44, bUp: 40, bLo: -40, legA: 32, legB: 30, dy: 52 }),
  strikeAcross: p({ torso: 33, head: -13, aUp: -58, aLo: -22, aW: -14, bUp: 38, bLo: -128, legA: 41, legB: 40, dy: 24 }),
  slashUp: p({ torso: -21, head: 13, aUp: 152, aLo: 36, aW: 44, bUp: 34, bLo: -132, legA: 36, legB: 20, dy: 34 }),
  /** The same wind-up for a body facing screen-left: it leans away from the blow, blade behind the head. */
  slashUpL: p({ torso: 21, head: -13, aUp: 124, aLo: 64, aW: 66, bUp: 28, bLo: -78, legA: 20, legB: 36, dy: 34 }),
  slashAcross: p({ torso: -33, head: 13, aUp: 88, aLo: 6, aW: -4, bUp: 36, bLo: -126, legA: 42, legB: 38, dy: 24 }),
  point: p({ torso: -4, head: -3, aUp: 82, aLo: 6, bUp: 12, bLo: -40 }),
  offer: p({ torso: 3, head: 3, aUp: 32, aLo: -88, bUp: 28, bLo: -84 }),
  cough: p({ torso: 13, head: 15, aUp: 24, aLo: -146, bUp: 14, bLo: -62, dy: 12 }),
  /** One hand flat over the heart, the other arm hanging. */
  clutch: p({ torso: 9, head: 12, aUp: 22, aLo: -138, bUp: 10, bLo: -26, legB: 6, dy: 8 }),
  jeer: p({ torso: -5, head: -7, aUp: 52, aLo: 74, bUp: 42, bLo: -112 }),
  laugh: p({ torso: 8, head: -11, aUp: 24, aLo: -92, bUp: 46, bLo: -106 }),
  recoil: p({ torso: 27, head: 19, aUp: 70, aLo: 44, aW: -30, bUp: 82, bLo: 34, legA: 20, legB: 34, dy: 22 }),
  fallen: p({ ...free, roll: 78, torso: 9, head: -14, aUp: 58, aLo: -30, bUp: 34, bLo: -58, legA: 6, legB: 15, dy: 26 }),
  command: p({ head: 2, aUp: 7, aLo: -4, aW: 178, bUp: 72, bLo: 12 }),
  stomp: p({ fA: 1, torso: 4, head: 10, aUp: 24, aLo: -20, aW: 190, bUp: 24, bLo: -24, legA: 27, legB: 4 }),
  kick: p({ fA: 1, torso: 21, head: -12, aUp: 48, aLo: -40, bUp: 74, bLo: -20, legA: 80, legB: 4, dy: 10 }),
  reach: p({ torso: 6, aUp: 12, aLo: -14, bUp: 84, bLo: 4 }),
  reachUp: p({ torso: -3, aUp: 20, aLo: -34, bUp: 148, bLo: -64 }),
  channel: p({ torso: 3, head: 6, aUp: 40, aLo: -84, bUp: 40, bLo: -84, dy: 5 }),
  tray: p({ head: -2, aUp: 16, aLo: -96, bUp: 16, bLo: -96 }),
  loom: p({ torso: 3, head: 7, aUp: 21, aLo: -12, bUp: 21, bLo: -12, legA: 7, legB: 7 }),
  kneel: p({ torso: 8, head: 10, aUp: 16, aLo: -34, bUp: 22, bLo: -40, knee: 1, dy: 178 }),
  fall: p({ ...free, roll: -14, torso: -10, head: -8, aUp: 118, aLo: 26, bUp: 108, bLo: 34, legA: 24, legB: 32 }),
  crouch: p({ torso: 14, head: 4, aUp: 30, aLo: -56, bUp: 34, bLo: -60, legA: 40, legB: 38, dy: 90 }),
  lounge: p({ ...free, roll: -74, torso: -8, head: 20, aUp: 128, aLo: -118, bUp: 10, bLo: -34, legA: -4, legB: 26 }),
  slamUp: p({ torso: -15, head: -4, aUp: 150, aLo: 24, aW: 30, bUp: 150, bLo: 24, bW: 30, legA: 25, legB: 24 }),
  slamDown: p({ torso: 27, head: -2, aUp: 14, aLo: -36, aW: -44, bUp: 14, bLo: -36, bW: -44, legA: 34, legB: 32, dy: 44 }),
  sing: p({ torso: -5, head: -9, aUp: 58, aLo: 20, bUp: 58, bLo: 20 }),
  lunge: p({ ...free, torso: 10, head: 14, dy: -24, legA: 24, legB: 20 }),
  // A hand laid on somebody close by.
  touch: p({ torso: 5, head: 6, aUp: 10, aLo: -28, bUp: 34, bLo: 34 }),
  // On the floor, at ease: straight back, hands in the lap.
  sit: p({ torso: 5, head: 4, aUp: 27, aLo: -16, bUp: 25, bLo: -13, cross: 1, dy: 316 }),
  // Weight on the heels, hands together in the lap.
  heels: p({ torso: 3, head: 4, aUp: 14, aLo: -38, bUp: 13, bLo: -36, heels: 1, dy: 276 }),
  heelsOffer: p({ torso: 7, head: 5, aUp: 30, aLo: -84, bUp: 26, bLo: -76, heels: 1, dy: 276 }),
  sitOffer: p({ torso: 8, head: 5, aUp: 34, aLo: -92, bUp: 26, bLo: -14, cross: 1, dy: 316 }),
  sitCough: p({ torso: 15, head: 14, aUp: 26, aLo: -146, bUp: 28, bLo: -20, cross: 1, dy: 318 }),
  // Round a low table. Where the wrists end up is in `hands.ts`.
  sitTable: p({ torso: 7, head: 3, aUp: 24, aLo: -60, bUp: 24, bLo: -60, cross: 1, dy: 316 }),
  sitCup: p({ torso: 6, head: 6, aUp: 24, aLo: -110, bUp: 24, bLo: -106, cross: 1, dy: 316 }),
  sitDrink: p({ torso: 1, head: -4, aUp: 40, aLo: -140, bUp: 34, bLo: -130, cross: 1, dy: 316 }),
  sitBreak: p({ torso: 9, head: 9, aUp: 26, aLo: -100, bUp: 26, bLo: -100, cross: 1, dy: 316 }),
  heelsTable: p({ torso: 5, head: 3, aUp: 20, aLo: -60, bUp: 20, bLo: -60, heels: 1, dy: 276 }),
  heelsCup: p({ torso: 4, head: 5, aUp: 24, aLo: -110, bUp: 24, bLo: -106, heels: 1, dy: 276 }),
  heelsEat: p({ torso: 4, head: 3, aUp: 34, aLo: -140, bUp: 18, bLo: -60, heels: 1, dy: 276 }),
  // The left hand goes for something on a bench, winds it back over the shoulder, and lets it fly.
  reachLow: p({ torso: 20, head: -4, aUp: 34, aLo: -50, aW: 40, bUp: 77, bLo: -6, legA: 36, legB: 34, dy: 92 }),
  throwUp: p({ torso: -24, head: 14, aUp: 40, aLo: -70, aW: 60, bUp: 150, bLo: 58, legA: 24, legB: 40, dy: 44 }),
  throwOut: p({ torso: 32, head: -16, aUp: 62, aLo: -40, aW: 60, bUp: 76, bLo: 2, legA: 40, legB: 38, dy: 60 }),
  bow_down: p({ torso: 24, head: 14, aUp: 16, aLo: -24, bUp: 8, bLo: -26, legA: 8, legB: 8, dy: 34 }),
  akimbo: p({ torso: -2, head: -2, aUp: 48, aLo: -84, bUp: 48, bLo: -84, legA: 8, legB: 8 }),
  rest: p({ torso: 5, head: 9, aUp: 6, aLo: -30, bUp: 6, bLo: -30 }),
  parryR: p({ torso: 14, head: -7, aUp: -30, aLo: -78, aW: -34, bUp: 58, bLo: -90, legA: 37, legB: 20, dy: 32 }),
  parryL: p({ torso: -14, head: 7, aUp: 46, aLo: -100, aW: 186, bUp: 38, bLo: -80, legA: 20, legB: 37, dy: 32 }),
  thrustR: p({ torso: 31, head: -17, aUp: -82, aLo: -24, aW: -14, bUp: 32, bLo: -134, legA: 46, legB: 38, dy: 40 }),
  thrustL: p({ torso: -31, head: 17, aUp: 108, aLo: 10, aW: 4, bUp: 62, bLo: -18, legA: 38, legB: 46, dy: 40 }),
  sweepR: p({ torso: 34, head: -14, aUp: -28, aLo: -24, aW: -30, bUp: 44, bLo: -112, legA: 54, legB: 36, dy: 92 }),
  sweepL: p({ torso: -30, head: 13, aUp: 50, aLo: 10, aW: 20, bUp: 38, bLo: -122, legA: 36, legB: 54, dy: 92 }),
  punchR: p({ torso: 29, head: -15, aUp: 34, aLo: -112, aW: 130, bUp: 98, bLo: -8, legA: 42, legB: 32, dy: 28 }),
  punchL: p({ torso: -29, head: 15, aUp: 112, aLo: 6, bUp: 34, bLo: -112, legA: 32, legB: 42, dy: 28 }),
  evadeL: p({ roll: -8, torso: -35, head: 21, aUp: 66, aLo: -44, aW: 120, bUp: 48, bLo: -104, legA: 14, legB: 47, dy: 48 }),
  evadeR: p({ roll: 8, torso: 35, head: -21, aUp: 92, aLo: -14, aW: 60, bUp: 66, bLo: -44, legA: 47, legB: 14, dy: 48 }),
  recoilL: p({ torso: -28, head: -19, aUp: 84, aLo: 32, aW: -20, bUp: 70, bLo: 46, legA: 34, legB: 20, dy: 22 }),
  crossB: p({ torso: -29, head: 13, aUp: 76, aLo: 24, bUp: -54, bLo: -26, bW: -16, legA: 36, legB: 38, dy: 26 }),
  slide: p({ torso: 24, head: -14, aUp: 58, aLo: 30, aW: -10, bUp: 20, bLo: -60, legA: 46, legB: 34, dy: 104 }),
  grab: p({ torso: 4, head: 2, aUp: 30, aLo: -52, bUp: 80, bLo: -8, legA: 12, legB: 12, dy: 10 }),
  // Archery and crossbows: arm B holds, arm A draws. Aims screen-right.
  draw: p({ torso: -6, head: -2, aUp: 74, aLo: -146, bUp: 88, bLo: 2, legA: 15, legB: 15, dy: 12 }),
  loose: p({ torso: -9, head: -4, aUp: 96, aLo: -96, bUp: 90, bLo: 0, legA: 16, legB: 16, dy: 14 }),
  aimDown: p({ torso: 16, head: 14, aUp: 40, aLo: -112, bUp: 62, bLo: 4, legA: 38, legB: 34, dy: 82 }),
  // Weight on a throne.
  throne: p({ torso: 2, head: 5, aUp: 36, aLo: -56, bUp: 36, bLo: -56 }),
  // Swinging from a line held high in hand A.
  swing: p({ ...free, roll: 16, torso: 8, head: -10, aUp: 168, aLo: 4, bUp: 60, bLo: 24, legA: 6, legB: 44 }),
  dive: p({ ...free, roll: 62, torso: 8, head: -22, aUp: 128, aLo: 20, bUp: 40, bLo: 10, legA: 8, legB: 16 }),
  step: p({ torso: 3, head: 2, aUp: 15, aLo: -14, bUp: 5, bLo: -16, legA: 5, legB: 9 }),
  // --- Acting and combat poses, written facing screen-right. poseFor() mirrors them.
  idle_breathe: p({ torso: 1, head: 1, aUp: 12, aLo: -17, bUp: 11, bLo: -15, legA: 5, legB: 4, dy: 3 }),
  walk_stride: p({ torso: 4, head: -1, aUp: 4, aLo: -17, bUp: 4, bLo: 13, legA: 4, legB: 4, dy: 5 }),
  stance_low_guard: toJoints(PRESETS.GUARD_LOW),
  coil_anticipation: toJoints(PRESETS.COIL_WINDUP),
  dash_lean_blur: toJoints(PRESETS.DASH_LUNGE),
  slash_followthrough: toJoints(PRESETS.SLASH_EXTEND),
  weapon_lock_brace: toJoints(PRESETS.CLASH_BRACE),
  midair_acrobatic: { ...toJoints(PRESETS.AIR_VAULT), roll: 10 },
  recoil_skid: toJoints(PRESETS.SKID_RECOIL),
  // Off the ground.
  freefall: p({ ...free, roll: -10, torso: -14, head: -12, aUp: 142, aLo: 18, bUp: 128, bLo: 30, legA: 30, legB: 40 }),
  zero_g: p({ ...free, roll: 7, torso: -7, head: -13, aUp: 82, aLo: 34, bUp: 98, bLo: 26, legA: 10, legB: 27 }),
  cradle: p({ ...free, torso: 17, head: 19, aUp: -24, aLo: -78, bUp: -14, bLo: -88, legA: 19, legB: 30, roll: 9 }),
  curled: p({ ...free, torso: 21, head: 19, aUp: 12, aLo: -122, bUp: 14, bLo: -118, legA: 27, legB: 31, roll: -8 }),
  bestow: p({ torso: 7, head: 2, aUp: -66, aLo: -10, bUp: 82, bLo: 6, legA: 15, legB: 9, dy: 6 }),
  bestowKneel: p({ torso: 9, head: 4, aUp: -64, aLo: -8, bUp: 80, bLo: 6, knee: 1, dy: 178 }),
  shove: p({ torso: 24, head: -10, aUp: -72, aLo: -14, bUp: 84, bLo: 2, legA: 37, legB: 21, dy: 58 }),
  kneel_exhausted: { ...toJoints(PRESETS.KNEEL_BROKEN), dy: 180, knee: 1, fA: 0, fB: 0 },
};

const SIDED = new Set<PoseId>(['cradle', 'curled', 'bestow', 'bestowKneel', 'shove', 'zero_g', 'freefall', 'kneel', 'touch', 'reachLow', 'throwUp', 'throwOut', 'bow_down', 'sit', 'sitTable', 'sitCup', 'sitDrink', 'sitBreak', 'heelsTable', 'heelsCup', 'heelsEat', 'sitOffer', 'sitCough', 'heels', 'heelsOffer', 'walk_stride', 'stance_low_guard', 'coil_anticipation', 'dash_lean_blur', 'slash_followthrough', 'weapon_lock_brace', 'midair_acrobatic', 'recoil_skid', 'kneel_exhausted']);
export const mirror = (j: Joints): Joints => ({ ...j, roll: -j.roll, torso: -j.torso, head: -j.head, aUp: -j.aUp, aLo: -j.aLo, aW: -j.aW, bUp: -j.bUp, bLo: -j.bLo, bW: -j.bW, legA: j.legB, legB: j.legA, fA: j.fB, fB: j.fA });
const LEFT = Object.fromEntries([...SIDED].map((id) => [id, mirror(POSES[id])])) as Partial<Record<PoseId, Joints>>;
/** A pose for a body facing `turn`. The weapon stays in the same hand: only the direction changes. */
const PAIRS: [right: PoseId, left: PoseId][] = [['slashUp', 'slashUpL'], ['strikeAcross', 'slashAcross'], ['thrustR', 'thrustL'], ['sweepR', 'sweepL'], ['parryR', 'parryL'], ['punchR', 'punchL']];
const TO_LEFT = Object.fromEntries(PAIRS) as Partial<Record<PoseId, PoseId>>;
const TO_RIGHT = Object.fromEntries(PAIRS.map(([r, l]) => [l, r])) as Partial<Record<PoseId, PoseId>>;
/** An arm held out goes towards whoever is being faced. These are drawn to one side only. */
const HELD_OUT: Partial<Record<PoseId, { side: 1 | -1; other: Joints }>> = {
  reach: { side: 1, other: mirror(POSES.reach) }, grab: { side: 1, other: mirror(POSES.grab) }, point: { side: -1, other: mirror(POSES.point) },
};
export const poseFor = (id: PoseId, turn: number): Joints => {
  const out = HELD_OUT[id];
  if (out && turn * out.side < -0.15) return out.other;
  // A blow goes the way its owner is facing, whichever of the pair was asked for.
  const own = turn < -0.3 ? TO_LEFT[id] : turn > 0.3 ? TO_RIGHT[id] : undefined;
  return (turn < 0 && LEFT[id]) || POSES[own ?? id];
};
export const isAirborne = (id: PoseId) => POSES[id].fA + POSES[id].fB > 1;
