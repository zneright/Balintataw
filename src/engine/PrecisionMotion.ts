import type { At, BattleScar, Beat, CastMember, Cue, PerformanceKey, SfxId, TrailStyle, VfxCue } from '../types/episode';
import type { Joints } from '../rigs/poses';

/**
 * PRECISION MOTION
 * Exact choreography: joint angles in degrees, distances in pixels, times in
 * milliseconds. Everything compiles down to the keys and cues the stage already
 * plays, and those are pure functions of beat time: the same millisecond always
 * gives the same drawing, on a 60 Hz screen or any other.
 *
 * Angles are written for a body facing screen-right and mirrored for one facing
 * left. `r` is the character's right side (the weapon hand, screen-left).
 */
export interface JointPose {
  /** px: + crouches, - leaves the ground. */
  pelvisOffsetY: number;
  /** Lean of the spine, -45 (back) to +50 (forward). */
  torsoDeg: number;
  headDeg: number;
  lShoulderDeg: number; lElbowDeg: number;
  rShoulderDeg: number; rElbowDeg: number;
  /** Hip: + swings the thigh forward. Knee: + folds it. */
  lHipDeg: number; lKneeDeg: number;
  rHipDeg: number; rKneeDeg: number;
  weaponDeg: number;
}

export type GroundMark = 'crater' | 'scorch' | 'frost_crack' | 'sliced_stone' | 'chain_shards';
export interface PrecisionStrike {
  /** Snap coil, 100-150. */
  anticipationMs: number;
  /** High-speed arc, 55-85. */
  smearMs: number;
  /** Nothing moves, and the frame turns to ink, 75-120. */
  hitStopMs: number;
  /** Overshoot and exponential settle, 220-360. */
  followThroughMs: number;
  smearArc: { startDeg: number; endDeg: number; radiusPx: number; coreColor: string; edgeColor: string };
  cameraKick: { ampPx: number; vectorDeg: number; decayMs: number };
  persistGroundMark?: GroundMark;
}

/** The swing itself stays sharp. The wind-up may be held for as long as it takes to be read. */
const LIMITS = { anticipationMs: [100, 420], smearMs: [55, 100], hitStopMs: [75, 125], followThroughMs: [220, 360] } as const;
type Timed = keyof typeof LIMITS;
const hold = (k: Timed, v: number) => Math.min(LIMITS[k][1], Math.max(LIMITS[k][0], v));

/** The three weights of blow every fight is built from. */
export const TIMING = {
  light: { anticipationMs: 110, smearMs: 60, hitStopMs: 75, followThroughMs: 240 },
  heavy: { anticipationMs: 130, smearMs: 70, hitStopMs: 95, followThroughMs: 300 },
  final: { anticipationMs: 150, smearMs: 80, hitStopMs: 115, followThroughMs: 360 },
} satisfies Record<string, Pick<PrecisionStrike, Timed>>;

/** No blow leaves the ranges above, whoever writes it. */
export const precise = <T extends Pick<PrecisionStrike, Timed>>(s: T): T => ({
  ...s,
  anticipationMs: hold('anticipationMs', s.anticipationMs), smearMs: hold('smearMs', s.smearMs),
  hitStopMs: hold('hitStopMs', s.hitStopMs), followThroughMs: hold('followThroughMs', s.followThroughMs),
});

const RAD = Math.PI / 180;
/** Hip and knee angles become a place for the foot; the leg solver finds the rest and keeps the sole planted. */
export function toJoints(p: JointPose): Joints {
  const torso = Math.min(50, Math.max(-45, p.torsoDeg));
  const leg = (hip: number, knee: number) => ({ x: Math.sin(hip * RAD) * 184 + Math.sin((hip - knee) * RAD) * 172, y: Math.cos(hip * RAD) * 184 + Math.cos((hip - knee) * RAD) * 172 });
  const a = leg(p.rHipDeg, p.rKneeDeg);
  const b = leg(p.lHipDeg, p.lKneeDeg);
  const spread = (out: number) => Math.asin(Math.min(0.98, Math.max(-0.98, (out - 24) / 300))) / RAD;
  const air = p.pelvisOffsetY < -30 ? 1 : 0;
  const raised = (me: number, other: number) => Math.max(air, Math.min(1, Math.max(0, other - me - 90) / 90));
  return {
    roll: 0, dy: p.pelvisOffsetY, torso, head: p.headDeg,
    aUp: p.rShoulderDeg, aLo: p.rElbowDeg, aW: p.weaponDeg, bUp: p.lShoulderDeg, bLo: p.lElbowDeg, bW: 0,
    legA: spread(-a.x), legB: spread(b.x), fA: raised(a.y, b.y), fB: raised(b.y, a.y), cross: 0, heels: 0, knee: 0,
  };
}

/** The eight stances every fight is written in. */
export const PRESETS = {
  GUARD_LOW: { pelvisOffsetY: 72, torsoDeg: 17, headDeg: -9, rShoulderDeg: -12, rElbowDeg: -58, weaponDeg: -50, lShoulderDeg: 38, lElbowDeg: -124, rHipDeg: -25, rKneeDeg: 35, lHipDeg: 60, lKneeDeg: 50 },
  COIL_WINDUP: { pelvisOffsetY: 84, torsoDeg: -29, headDeg: 19, rShoulderDeg: 72, rElbowDeg: 58, weaponDeg: 46, lShoulderDeg: 34, lElbowDeg: -128, rHipDeg: -25, rKneeDeg: 35, lHipDeg: 45, lKneeDeg: 45 },
  DASH_LUNGE: { pelvisOffsetY: 58, torsoDeg: 41, headDeg: -27, rShoulderDeg: 82, rElbowDeg: 20, weaponDeg: 12, lShoulderDeg: 34, lElbowDeg: -130, rHipDeg: -20, rKneeDeg: 30, lHipDeg: 50, lKneeDeg: 45 },
  SLASH_EXTEND: { pelvisOffsetY: 70, torsoDeg: 36, headDeg: -16, rShoulderDeg: -62, rElbowDeg: -18, weaponDeg: 6, lShoulderDeg: 36, lElbowDeg: -128, rHipDeg: -33, rKneeDeg: 22, lHipDeg: 62, lKneeDeg: 48 },
  CLASH_BRACE: { pelvisOffsetY: 56, torsoDeg: 21, headDeg: -11, rShoulderDeg: -30, rElbowDeg: -74, weaponDeg: -48, lShoulderDeg: 8, lElbowDeg: -106, rHipDeg: -26, rKneeDeg: 34, lHipDeg: 44, lKneeDeg: 46 },
  AIR_VAULT: { pelvisOffsetY: -34, torsoDeg: 26, headDeg: -10, rShoulderDeg: 138, rElbowDeg: 26, weaponDeg: 26, lShoulderDeg: 66, lElbowDeg: -20, rHipDeg: 26, rKneeDeg: 82, lHipDeg: 80, lKneeDeg: 58 },
  SKID_RECOIL: { pelvisOffsetY: 88, torsoDeg: 27, headDeg: -13, rShoulderDeg: 50, rElbowDeg: -46, weaponDeg: 118, lShoulderDeg: 66, lElbowDeg: -26, rHipDeg: -34, rKneeDeg: 28, lHipDeg: 58, lKneeDeg: 44 },
  KNEEL_BROKEN: { pelvisOffsetY: 156, torsoDeg: 25, headDeg: 19, rShoulderDeg: -16, rElbowDeg: -12, weaponDeg: 4, lShoulderDeg: 12, lElbowDeg: -52, rHipDeg: -8, rKneeDeg: 40, lHipDeg: 28, lKneeDeg: 45 },
} satisfies Record<string, JointPose>;
export type PresetName = keyof typeof PRESETS;

const MARKS: Record<GroundMark, BattleScar['type']> = { crater: 'crater', scorch: 'scorch', frost_crack: 'frost', sliced_stone: 'slice', chain_shards: 'shards' };
export const groundMark = (m: GroundMark, x: number, z = 30, size = 1): BattleScar => ({ type: MARKS[m], at: [x, z], size });

export interface PrecisionActor extends Omit<CastMember, 'keys' | 'pose'> {
  /** Poses and positions outside the blows themselves. */
  track?: { atMs: number; durMs: number; pose?: JointPose; x?: number; leapPx?: number; ease?: PerformanceKey['ease']; expression?: CastMember['expression'] }[];
}
export interface PrecisionBlow extends PrecisionStrike {
  /** Moment of contact. */
  atMs: number;
  by: string;
  on?: string;
  contact: [x: number, y: number];
  coil: JointPose; land: JointPose; settle?: JointPose;
  /** Where the attacker stands when it lands, and how far the target is driven. */
  x?: number; drivePx?: number;
  hurt?: JointPose;
  style?: TrailStyle;
  sfx?: SfxId[]; vfx?: VfxCue[];
}
export interface PrecisionBeat {
  durationMs: number;
  actors: PrecisionActor[];
  strikes: PrecisionBlow[];
}

/** The cues of one exact blow: the arc, the frozen inverted frame, the kick, the mark it leaves. */
export function strikeCues(at: number, s: PrecisionStrike, contact: [number, number], pivot: At, o: { style?: TrailStyle; sfx?: SfxId[]; vfx?: VfxCue[] } = {}): Cue[] {
  const { smearArc: a, cameraKick: k } = s;
  return [
    { at: Math.max(0, at - s.smearMs - s.anticipationMs), sfx: 'glint', gain: 0.5, punch: { by: 0.07, dur: s.anticipationMs + s.smearMs } },
    { at: at - s.smearMs, sfx: 'slash', vfx: { type: 'smear', at: pivot, style: o.style ?? 'steel', angle: a.startDeg, sweep: a.endDeg - a.startDeg, radius: a.radiusPx, ink: { core: a.coreColor, edge: a.edgeColor }, dur: s.smearMs + s.followThroughMs } },
    {
      at, sfx: ['clash', 'bigHit', ...(o.sfx ?? [])], flash: 'invert', hitStop: s.hitStopMs, shake: s.hitStopMs > 90 ? 'heavy' : 'light',
      kick: { angle: k.vectorDeg, power: k.ampPx / 74, decay: k.decayMs },
      vfx: [{ type: 'impact', at: contact, angle: k.vectorDeg, amount: 0.6 + k.ampPx / 200, dur: s.hitStopMs }, { type: 'sparks', at: contact, amount: 1.2, angle: k.vectorDeg + 180 }, { type: 'debris', at: [contact[0], 835], amount: 0.7 }, ...(o.vfx ?? [])],
      ...(s.persistGroundMark && { scar: groundMark(s.persistGroundMark, contact[0]) }),
    },
  ];
}

/** Compile exact choreography into an ordinary beat. */
export function precisionBeat(p: PrecisionBeat, stage: Partial<Beat> = {}): Beat {
  const keys = new Map<string, PerformanceKey[]>();
  const cues: Cue[] = [...(stage.cues ?? [])];
  const idOf = (a: PrecisionActor) => a.key ?? a.who;
  const place = new Map(p.actors.map((a) => [idOf(a), a.x]));
  for (const a of p.actors) keys.set(idOf(a), (a.track ?? []).map((k) => ({ at: k.atMs, dur: k.durMs, ease: k.ease ?? 'burst', ...(k.pose && { joints: k.pose }), ...(k.x !== undefined && { x: k.x }), ...(k.leapPx && { leap: k.leapPx }), ...(k.expression && { expression: k.expression }) })));
  for (const raw of [...p.strikes].sort((a, b) => a.atMs - b.atMs)) {
    const s = precise(raw);
    const mine = keys.get(s.by);
    if (!mine) throw new Error(`precisionBeat: no actor "${s.by}"`);
    mine.push(
      { at: Math.max(0, s.atMs - s.smearMs - s.anticipationMs), joints: s.coil, dur: s.anticipationMs, ease: 'burst' },
      { at: s.atMs - s.smearMs, joints: s.land, blow: true, follow: s.followThroughMs, dur: s.smearMs, ease: 'strike', expression: 'shout', ...(s.x !== undefined && { x: s.x, move: 'dash' as const }) },
      ...(s.settle ? [{ at: s.atMs + 60, joints: s.settle, dur: s.followThroughMs, ease: 'over' as const }] : []),
    );
    if (s.x !== undefined) place.set(s.by, s.x);
    const theirs = s.on ? keys.get(s.on) : undefined;
    if (theirs && s.on) {
      const x = (place.get(s.on) ?? s.contact[0]) + Math.sign(Math.cos(s.cameraKick.vectorDeg * RAD) || 1) * (s.drivePx ?? 60);
      place.set(s.on, x);
      theirs.push({ at: s.atMs, x, dur: s.followThroughMs, ease: 'burst', move: 'skid', ...(s.hurt ? { joints: s.hurt } : { pose: 'recoil_skid' as const }), expression: 'pain' });
    }
    cues.push(...strikeCues(s.atMs, s, s.contact, `${s.by}.chest`, s));
  }
  return {
    combat: true, duration: p.durationMs, ...stage, cues,
    cast: p.actors.map(({ track: _t, ...a }) => ({ ...a, pose: 'guard' as const, keys: keys.get(idOf(a as PrecisionActor))!.sort((x, y) => x.at - y.at) })),
  };
}
