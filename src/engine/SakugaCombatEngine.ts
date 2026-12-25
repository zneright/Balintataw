import type { At, BattleScar, Cue, PerformanceKey, PoseId, SfxId, TrailStyle, VfxCue } from '../types/episode';
import { TIMING } from './PrecisionMotion';

/**
 * SAKUGA COMBAT ENGINE
 * Every blow runs through the same four beats:
 *   1. anticipation  100-150 ms  coil, a small push-in, a glint on the edge
 *   2. smear          55-85 ms   one tapered ribbon through 140-220 degrees
 *   3. impact         75-120 ms  everything stops on a frame of raw ink
 *   4. follow-through 220-360 ms the body overshoots, the camera is knocked
 *                                along the blow, and stone keeps falling
 * strike() returns the attacker's keys and the cues; combat.ts uses it for
 * whole exchanges and episodes call it directly for a single blow.
 */
export const TEMPO = { coil: TIMING.heavy.anticipationMs, smear: TIMING.heavy.smearMs, stop: { light: TIMING.light.hitStopMs, heavy: TIMING.heavy.hitStopMs, final: TIMING.final.hitStopMs }, settle: TIMING.heavy.followThroughMs };

export type Weight = keyof typeof TEMPO.stop;
export interface Strike {
  /** Moment of contact, ms. */
  at: number;
  /** Point of contact on the stage. */
  where: [x: number, y: number];
  /** Way the blow travels, degrees: 0 screen-right, 180 screen-left, 90 down. */
  angle: number;
  weight?: Weight;
  style?: TrailStyle;
  /** The shoulder the swing turns around. Defaults to a point behind the contact. */
  pivot?: At;
  sweep?: number;
  radius?: number;
  poses?: { coil?: PoseId; land?: PoseId; settle?: PoseId };
  /** Where the attacker is standing when the blow lands. */
  x?: number;
  sfx?: SfxId[];
  vfx?: VfxCue[];
  /** Broken floor. Heavy blows leave a crater under the contact unless told not to. */
  scar?: BattleScar | BattleScar[] | false;
  /** Point the eye or blade glints from. */
  glint?: At;
}
const list = <T,>(v: T | T[] | undefined | false): T[] => (!v ? [] : Array.isArray(v) ? v : [v]);

export function smear(at: number, pivot: At, angle: number, style: TrailStyle, o: { sweep?: number; radius?: number; dur?: number; blade?: VfxCue['blade'] } = {}): Cue {
  const sweep = o.sweep ?? 190;
  // The ribbon ends pointing along the blow.
  return { at, vfx: { type: 'smear', at: pivot, style, sweep, radius: o.radius ?? 330, angle: angle - sweep * 0.82, dur: Math.min(o.dur ?? 270, 300), ...(o.blade && { blade: o.blade }) } };
}

export function impactFrame(at: number, where: [number, number], angle: number, weight: Weight = 'heavy', o: Pick<Strike, 'sfx' | 'vfx' | 'scar'> = {}): Cue {
  const power = { light: 0.5, heavy: 1, final: 1.6 }[weight];
  const back = angle + 180;
  const scar = o.scar === false ? undefined : o.scar ?? (weight === 'light' ? undefined : { type: 'crater' as const, at: [where[0], 30] as [number, number], size: weight === 'final' ? 1.25 : 0.7 });
  return {
    at,
    sfx: [...(weight === 'light' ? ['clash' as const] : ['clash' as const, 'bigHit' as const]), ...list(o.sfx)],
    flash: 'invert',
    hitStop: TEMPO.stop[weight],
    shake: weight === 'light' ? 'light' : 'heavy',
    kick: { angle, power },
    vfx: [
      ...(weight === 'light' ? [] : [{ type: 'impact' as const, at: where, angle, amount: 0.55 + power * 0.35, dur: 95 }]),
      { type: 'sparks', at: where, amount: 0.7 + power * 0.7, angle: weight === 'final' ? undefined : back - Math.sign(Math.cos((angle * Math.PI) / 180)) * -28 },
      ...(weight === 'light' ? [] : [{ type: 'debris' as const, at: [where[0], 835] as [number, number], amount: 0.6 * power }, { type: 'ring' as const, at: where, amount: 0.7 * power, color: '255,226,180' }]),
      ...list(o.vfx),
    ],
    scar,
  };
}

export function strike(s: Strike): { keys: PerformanceKey[]; cues: Cue[] } {
  const right = Math.cos((s.angle * Math.PI) / 180) >= 0;
  const tm = TIMING[s.weight ?? 'heavy'];
  const coil = Math.max(0, s.at - tm.smearMs - tm.anticipationMs);
  const pivot = s.pivot ?? [s.where[0] - (right ? 1 : -1) * 190, s.where[1] + 20];
  return {
    keys: [
      { at: coil, pose: s.poses?.coil ?? 'coil_anticipation', dur: tm.anticipationMs, ease: 'burst' },
      { at: s.at - tm.smearMs, blow: true, follow: tm.followThroughMs, pose: s.poses?.land ?? 'slash_followthrough', ...(s.x !== undefined && { x: s.x, move: 'dash' as const }), dur: tm.smearMs, ease: 'strike' },
      ...(s.poses?.settle ? [{ at: s.at + 40, pose: s.poses.settle, dur: tm.followThroughMs, ease: 'over' as const }] : []),
    ],
    cues: [
      { at: coil, sfx: 'glint', gain: 0.55, punch: { by: 0.07, dur: s.at - coil + 40 }, ...(s.glint && { vfx: { type: 'flare', at: s.glint, dur: 260 } }) },
      { ...smear(s.at - tm.smearMs, pivot, s.angle, s.style ?? 'steel', { sweep: (right ? 1 : -1) * Math.abs(s.sweep ?? 190), radius: s.radius }), sfx: 'slash' },
      impactFrame(s.at, s.where, s.angle, s.weight ?? 'heavy', s),
    ],
  };
}
