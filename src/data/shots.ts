import { FLOOR, LENSES, framing, feetAt } from '../engine/CameraStage';
import { LEVELS } from '../engine/stagePlaces';
import { jumpArc } from '../physics/rigging';
import type { Beat, CameraAngle, CameraMove, CastMember, Cue, Line, PerformanceKey, VfxCue } from '../types/episode';

/** Reusable camera set-ups and cue bundles, shared by every episode. */

/** Slow push from one framing to a slightly tighter one. */
export const push = (x: number, y: number, zoom: number, by = 0.14): CameraMove => ({ from: { x, y, zoom }, to: { zoom: zoom + by }, ease: 'linear' });
/** Face close-up on a standing adult at stage position x. */
export const closeUp = (x: number, headY = 215, rot = 0): CameraMove => ({ from: { x, y: headY + 62, zoom: 2.25, rot }, to: { zoom: 2.45 }, ease: 'linear' });
/** Waist-up on a standing adult. */
export const medium = (x: number, y = 350): CameraMove => push(x, y, 1.55, 0.1);
/** Fast crash zoom that lands and holds. */
export const crash = (x: number, y: number, from: number, to: number, dur = 260): CameraMove => ({ from: { x: 800, y: 450, zoom: from }, to: { x, y, zoom: to }, dur, ease: 'snap' });

/** One full hammer blow: invert frame, hit-stop, sparks, shake. */
export const blow = (at: number, where: VfxCue['at'], power = 1): Cue => ({
  at, sfx: power > 1.2 ? ['anvil', 'bigHit'] : 'anvil', flash: 'invert', hitStop: 80, shake: 0.42 * power,
  vfx: [{ type: 'sparks', at: where, amount: power }],
});
/** Hammer animation keys that land on each of the given times. */
export const hammering = (strikes: number[]): PerformanceKey[] =>
  strikes.flatMap((s) => [
    { at: Math.max(0, s - 520), pose: 'hammerUp' as const, dur: 330 },
    { at: s - 130, pose: 'hammerDown' as const, dur: 130, ease: 'linear' as const },
  ]);
export const actor = (who: CastMember['who'], x: number, rest: Partial<CastMember> = {}): CastMember => ({ who, x, ...rest });

/** A voiced line: id, who, room, acting cue, Tagalog, English. `who` is null for the narrator. */
export const say = (
  lineId: string, speaker: Line['speaker'] | null, acousticEnv: Line['acousticEnv'], vaDirection: string, tl: string, en: string, rest: Partial<Line> = {},
): Line => ({ lineId, ...(speaker && { speaker }), acousticEnv, vaDirection, tl, en, ...rest });
/** Two people in frame. */
export const two = (x = 800, y = 400, zoom = 1.14): CameraMove => push(x, y, zoom, 0.08);

/**
 * Pick an angle and get its lens and its framing together: `...lens('low_angle_hero', 800)`.
 * `o` nudges the framing; `to` and `dur` turn it into a move. `view` turns the lens to face
 * another side of the place, `sweep` carries it around the actors while the shot runs.
 */
export const lens = (cameraAngle: CameraAngle, x = 800, o: { y?: number; zoom?: number; rot?: number; to?: CameraMove['to']; dur?: number; ease?: CameraMove['ease']; view?: number; sweep?: CameraMove['sweep'] } = {}): Pick<Beat, 'cameraAngle' | 'camera' | 'view'> => {
  const base = framing(cameraAngle, x)!;
  const from = { ...base.from, ...(o.y !== undefined && { y: o.y }), ...(o.zoom && { zoom: o.zoom }), ...(o.rot !== undefined && { rot: o.rot }) };
  return { cameraAngle, ...(o.view !== undefined && { view: o.view }), camera: { ...(o.sweep && { sweep: o.sweep }), from, to: o.to ?? { zoom: from.zoom! + LENSES[cameraAngle].shot.by, rot: (from.rot ?? 0) * 0.86 }, ease: o.ease ?? 'linear', ...(o.dur && { dur: o.dur }) } };
};
/** Stand somebody further from (or nearer to) the lens: their size and their feet both follow the perspective. */
export const deep = (a: CameraAngle, scale: number) => ({ scale, y: feetAt(a, scale) });
/** The near shoulder in an over-the-shoulder shot: big, dark, out of focus and seen past. */
export const shoulder = (who: CastMember['who'], side: 'left' | 'right', rest: Partial<CastMember> = {}): CastMember => ({
  who, key: `${who}Near`, x: side === 'left' ? 330 : 1270, y: FLOOR + 470, scale: 1.62, turn: side === 'left' ? 0.9 : -0.9, silhouette: true, blur: 5, depth: 1.15, ...rest,
});
/** Floors of the cut-open house, for `split_level_vertical`. */
export const level = (where: keyof typeof LEVELS, scale = 0.4) => ({ y: LEVELS[where], scale });
/** Every beat names its place and its lens. Inserts are full-frame pictures, so they count as close-ups. */
export const staged = (locationId: NonNullable<Beat['locationId']>, beats: Beat[]): Beat[] =>
  beats.map((b) => (b.card ? b : { ...b, locationId: b.locationId ?? locationId, cameraAngle: b.cameraAngle ?? 'extreme_closeup' }));

/**
 * Two parabolas in one leap: off the ground, and then off a ring of wind.
 * Returns the jumper's keys and the cues that go with them.
 */
export function galeLeap(o: { at: number; dur: number; from: number; to: number; leap?: number; up?: number; boostAt?: number; y?: number; land?: PerformanceKey['pose']; color?: string }): { keys: PerformanceKey[]; cues: Cue[] } {
  const { at, dur, from, to, leap = 210, up = 330, boostAt = 0.44, y = FLOOR, land = 'crouch', color = '92,240,218' } = o;
  const boost = { at: boostAt, up };
  const ring: [number, number] = [from + (to - from) * boostAt, y - jumpArc(boostAt, leap, boost) + 10];
  const on = at + dur * boostAt; const down = at + dur; const away = Math.sign(to - from) || 1;
  return {
    keys: [
      { at: Math.max(0, at - 170), pose: 'coil_anticipation', dur: 170, ease: 'out' },
      { at, x: to, leap, boost, dur, ease: 'linear', pose: 'midair_acrobatic' },
      { at: on, pose: 'dive', dur: 200, ease: 'out' },
      { at: down - 60, pose: land, dur: 150, ease: 'out' },
    ],
    cues: [
      { at, sfx: 'whoosh', vfx: { type: 'dust', at: [from, y], amount: 0.4 } },
      { at: on, sfx: ['whoosh', 'glint'], shake: 'light', punch: { by: 0.08, dur: 260 }, vfx: [
        { type: 'ring', at: ring, amount: 0.34, color, dur: 460 }, { type: 'ring', at: [ring[0], ring[1] + 34], amount: 0.2, color, dur: 620 },
        { type: 'gale', at: ring, angle: away > 0 ? -28 : 208, amount: 0.7, dur: 520 },
      ] },
      { at: down, sfx: 'step', shake: 'light', vfx: { type: 'dust', at: [to, y], amount: 0.5 } },
    ],
  };
}
