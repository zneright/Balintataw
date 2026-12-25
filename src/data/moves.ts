import { TIMING, groundMark, precise, type GroundMark, type PresetName } from '../engine/PrecisionMotion';
import type { Beat, CameraAngle, CastMember, Cue, PerformanceKey, PoseId, SfxId, TrailStyle, VfxCue } from '../types/episode';
import { smear } from '../engine/SakugaCombatEngine';
import { lens } from './shots';

/**
 * MOVES
 * Shorthand for numbered choreography. One call is one move and one shot:
 *
 *   move('dutch_combat', 1100, { x: 760, view: 40 },
 *     [act(kaelen(480), 'COIL_WINDUP', [300, 'SLASH_EXTEND', 720])],
 *     hit(370, [900, 430], 10, { blade: 'kaelen.tip', style: 'frost', stop: 95, mark: 'frost_crack' }))
 */
const STANCE: Record<PresetName, PoseId> = {
  GUARD_LOW: 'stance_low_guard', COIL_WINDUP: 'coil_anticipation', DASH_LUNGE: 'dash_lean_blur', SLASH_EXTEND: 'slash_followthrough',
  CLASH_BRACE: 'weapon_lock_brace', AIR_VAULT: 'midair_acrobatic', SKID_RECOIL: 'recoil_skid', KNEEL_BROKEN: 'kneel_exhausted',
};
const isPreset = (p: string): p is PresetName => p in STANCE;
export type Stance = PoseId | PresetName;
export const stance = (p: Stance): PoseId => (isPreset(p) ? STANCE[p] : p);

const BLOWS = new Set<PoseId>(['strikeAcross', 'slashAcross', 'hammerDown', 'slamDown', 'thrustL', 'thrustR', 'sweepL', 'sweepR', 'punchL', 'punchR', 'crossB', 'slash_followthrough', 'kick', 'loose']);
/** [when, pose, where he is by the end of it, how long it takes, anything else] */
export type Step = [at: number, pose: Stance | null, x?: number | null, dur?: number, more?: Partial<PerformanceKey>];

/** A performer, the stance they open in, and what they do. Blows snap in 70 ms; everything else bursts. */
export function act(m: CastMember, open: Stance, ...steps: Step[]): CastMember {
  return {
    ...m, pose: stance(open),
    keys: steps.map(([at, pose, x, dur, more]): PerformanceKey => {
      const id = pose ? stance(pose) : undefined;
      const blow = !!id && BLOWS.has(id) && (dur === undefined || dur <= 90);
      return {
        at, ...(id && { pose: id }), ...(x !== undefined && x !== null && { x }),
        dur: dur ?? (blow ? TIMING.heavy.smearMs : x !== undefined && x !== null ? 260 : 150), ease: blow ? 'strike' : id === 'midair_acrobatic' ? 'linear' : 'burst',
        ...(id === 'recoil_skid' && x !== undefined && { move: 'skid' as const }), ...(id === 'dash_lean_blur' && { move: 'dash' as const }), ...more,
      };
    }),
  };
}

export interface Hit {
  /** Freeze, ms. */
  stop?: number;
  blade?: `${string}.${'tip' | 'tipB'}` | false;
  style?: TrailStyle;
  mark?: GroundMark; markAt?: number; size?: number;
  sfx?: SfxId | SfxId[]; vfx?: VfxCue | VfxCue[];
  sweep?: number;
  /** Camera kick in px. */
  amp?: number;
  /** The ink star of an impact frame. On from 90 ms up. */
  star?: boolean;
}
const arr = <T,>(v: T | T[] | undefined): T[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

/** The four beats of one blow, as cues. `angle` is the way it travels. */
export function hit(at: number, where: [number, number], angle: number, o: Hit = {}): Cue[] {
  const t = precise({ ...TIMING.heavy, hitStopMs: o.stop ?? TIMING.heavy.hitStopMs });
  const right = Math.cos((angle * Math.PI) / 180) >= 0 ? 1 : -1;
  const heavy = t.hitStopMs >= 90;
  const amp = o.amp ?? (t.hitStopMs >= 110 ? 120 : heavy ? 80 : 46);
  return [
    { at: Math.max(0, at - t.smearMs - t.anticipationMs), sfx: 'glint', gain: 0.45, punch: { by: 0.07, dur: t.anticipationMs + t.smearMs } },
    ...(o.blade === false || !o.blade ? [{ at: at - t.smearMs, sfx: 'whoosh' as const }] : [{ ...smear(at - t.smearMs, `${o.blade.split('.')[0]}.chest`, angle, o.style ?? 'steel', { sweep: right * Math.abs(o.sweep ?? 200), blade: o.blade }), sfx: 'slash' as const }]),
    {
      at, sfx: ['clash', ...(heavy ? ['bigHit' as const] : []), ...arr(o.sfx)], flash: 'invert', hitStop: t.hitStopMs, shake: t.hitStopMs >= 110 ? 'cataclysm' : heavy ? 'heavy' : 'light',
      kick: { angle, power: amp / 74, decay: t.followThroughMs },
      vfx: [
        ...(o.star ?? heavy ? [{ type: 'impact' as const, at: where, angle, amount: 0.5 + amp / 170, dur: t.hitStopMs }] : []),
        { type: 'sparks', at: where, amount: heavy ? 1.4 : 0.9, angle: angle + 180 },
        ...(heavy ? [{ type: 'ring' as const, at: where, amount: 0.7 + amp / 200, color: '255,232,196' }, { type: 'debris' as const, at: [where[0], 835] as [number, number], amount: 0.7 }] : []),
        ...arr(o.vfx),
      ],
      ...(o.mark && { scar: groundMark(o.mark, o.markAt ?? where[0], 30, o.size ?? 1) }),
    },
  ];
}
/** One plain cue. */
export const cue = (at: number, sfx: SfxId | SfxId[] | null, vfx?: VfxCue | VfxCue[], more: Partial<Cue> = {}): Cue => ({ at, ...(sfx && { sfx }), ...(vfx && { vfx }), ...more });
/** Speed lines and the sound that goes with them. */
export const rush = (at = 0, angle = 0, color?: string, dur = 320): Cue => ({ at, sfx: 'whoosh', gain: 0.7, vfx: { type: 'speedlines', dur, angle, ...(color && { color }) } });
/** Dark afterimages standing in the line of a dash, oldest furthest back. */
export const echoes = (m: CastMember, n: number, gap: number, late = 34): CastMember[] =>
  Array.from({ length: n }, (_, i) => n - i).map((i) => ({ ...m, key: `${m.key ?? m.who}Echo${i}`, silhouette: true, opacity: 0.58 - i * 0.08, x: m.x - i * gap, keys: m.keys?.map((k) => ({ ...k, at: k.at + i * late, ...(k.x !== undefined && { x: k.x - i * gap * 0.45 }) })) }));

interface Shot { x?: number; y?: number; zoom?: number; rot?: number; view?: number; toX?: number; dur?: number }
let turn = 1;
/** One move, one shot. The lens leans in from alternate sides and is never still. */
export function move(angle: CameraAngle, duration: number, shot: Shot, cast: (CastMember | CastMember[])[], cues: (Cue | Cue[])[] = [], rest: Partial<Beat> = {}): Beat {
  turn = -turn;
  const s = turn;
  const x = shot.x ?? 800;
  const close = angle === 'extreme_closeup' || angle === 'manga_eye_cutin';
  const whip = angle === 'whip_pan_dash';
  const rot = shot.rot ?? (close ? 1.5 : angle === 'dutch_combat' ? 11 : 4) * s;
  return {
    combat: true, duration,
    ...lens(angle, whip ? x - s * 420 : x - s * (close ? 14 : 60), {
      ...(shot.y !== undefined && { y: shot.y }), ...(shot.zoom && { zoom: shot.zoom }), view: shot.view ?? 0, rot, sweep: close ? undefined : [-9 * s, 9 * s],
      to: { x: shot.toX ?? x, rot: -rot * 0.45, ...(shot.zoom ? { zoom: shot.zoom * 1.05 } : {}) }, dur: shot.dur ?? (whip ? 260 : close ? duration : 460), ease: close ? 'linear' : 'burst',
    }),
    cast: cast.flat(), cues: cues.flat(), ...rest,
  };
}
