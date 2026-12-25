import type { CastMember, PoseId } from '../types/episode';
import type { P } from './anatomy';

/**
 * WHERE THE HANDS GO
 * A pose says how the arms swing; this says what the hands come to rest on, so
 * they lie on a knee, close round a cup or meet over the belt on every build.
 * Points are the wrists, in the space of the chest (shoulders at -543, hips at
 * -372), for somebody facing screen-right. null leaves that arm to the pose.
 */
type Wrists = [a: P | null, b: P | null];
const TABLE = 44;
const AT: Partial<Record<PoseId, (S: number, yaw: number) => Wrists>> = {
  // Hands folded at the belt, one over the other.
  rest: () => [[-32, -424], [34, -416]],
  crossed: (S) => [[S * 0.4, -468], [-S * 0.42, -452]],
  akimbo: (S) => [[-S * 0.86, -412], [S * 0.86, -412]],
  laugh: () => [[-26, -436], null],
  // One hand to the mouth, the other pressed to the ribs.
  cough: () => [[-26, -582], [30, -452]],
  kneel: () => [[-52, -366], [104, -398]],
  sit: () => [[-100, -398], [100, -398]],
  sitCough: () => [[-26, -582], [96, -398]],
  sitTable: (_, y) => [[-46 + y * TABLE, -438], [52 + y * TABLE, -438]],
  sitCup: (_, y) => [[-18 + y * 20, -478], [36 + y * 20, -462]],
  sitDrink: (_, y) => [[-20 + y * 16, -566], [32 + y * 16, -548]],
  sitBreak: (_, y) => [[-34 + y * TABLE, -478], [36 + y * TABLE, -478]],
  sitOffer: (S, y) => [[-46 + y * TABLE, -436], [S + 104, -486]],
  heels: () => [[-38, -372], [38, -372]],
  heelsTable: () => [[-40, -404], [44, -404]],
  heelsCup: () => [[-30, -442], [34, -430]],
  heelsEat: () => [[-18, -552], [44, -404]],
  heelsOffer: (S) => [[-40, -404], [S + 88, -462]],
};
/** The right hand does this one whichever way they face. */
const ONE_WAY = new Set<PoseId>(['cough', 'clutch', 'sitCough', 'sitCup', 'sitDrink', 'sitBreak', 'heelsCup', 'heelsEat', 'laugh']);

export function wristsFor(pose: PoseId, S: number, yaw: number): Wrists {
  const at = AT[pose];
  if (!at) return [null, null];
  if (ONE_WAY.has(pose)) return at(S, yaw);
  if (yaw >= 0) return at(S, yaw);
  const [a, b] = at(S, -yaw);
  const flip = (p: P | null): P | null => p && [-p[0], p[1]];
  return [flip(b), flip(a)];
}
/** Whom they are touching now. A new pose lets go, unless it says otherwise. */
export function reachAt(m: CastMember, t: number): string | undefined {
  let r: string | undefined = m.reach;
  for (const k of m.keys ?? []) if (k.at <= t && (k.pose || k.reach)) r = k.reach;
  return r;
}
/** Poses whose hands are out in front, between the body and the lens. */
export const ONWARD = new Set<PoseId>(['rest', 'sit', 'sitTable', 'sitCup', 'sitBreak', 'heels', 'heelsTable', 'heelsCup', 'kneel']);
/** Carried upright however the arm is turned, and tipped only to drink. */
export const LEVEL = new Set(['cup', 'bread', 'breadB']);
export const tipOf = (pose: PoseId) => (pose === 'sitDrink' ? 24 : 0);
