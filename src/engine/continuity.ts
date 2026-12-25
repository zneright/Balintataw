import { endOf, type Carry } from '../physics/ArticulatedBodyPhysicsEngine';
import type { AmbienceId, CastMember, Join, Line, ThemeId } from '../types/episode';
import { PICTURE } from './CinematographyEngine';
import type { FlatBeat } from './PlaybackEngine';

/**
 * CONTINUITY
 * What one shot hands to the next: how they are joined, the pose people are
 * still in, a line that has not finished, and the music.
 */
export const placeOf = (b: FlatBeat) => b.locationId ?? b.backdrop?.id ?? b.scene.backdrop.id;

export function joinOf(beats: FlatBeat[], i: number): Join {
  const b = beats[i]; const a = beats[i - 1];
  if (b.join) return b.join;
  if (b.transitionIn && b.transitionIn !== 'j_cut' && b.transitionIn !== 'l_cut') return PICTURE[b.transitionIn];
  if (!a) return 'cut';
  if (b.card || b.combat) return b.card ? 'dissolve' : 'cut';
  return a.card || a.sceneIndex !== b.sceneIndex ? 'black' : 'cut';
}

/** The pose somebody was cut in, when the next shot shows the same person in the same place a moment later. */
export function carryOf(beats: FlatBeat[], i: number, m: CastMember): Carry | null {
  const b = beats[i]; const a = beats[i - 1];
  if (!a || b.carry === false || b.combat || a.combat || a.sceneIndex !== b.sceneIndex || placeOf(a) !== placeOf(b)) return null;
  const join = joinOf(beats, i);
  if (join !== 'cut' && join !== 'match') return null;
  const was = a.cast?.find((q) => (q.key ?? q.who) === (m.key ?? m.who));
  if (!was || a.insert) return null;
  const end = endOf(was, a.duration);
  // Seen from the other side everything about them is turned round: then the new shot starts on its own mark.
  return Math.sign(end.turn || m.turn || 1) === Math.sign(m.turn || end.turn || 1) ? end : null;
}

/** The line heard in a shot: its own, or the end of the one before. */
export function lineOf(beats: FlatBeat[], i: number): { line: Line | undefined; carried: boolean } {
  const own = beats[i].line;
  if (own) return { line: own, carried: false };
  const before = beats[i - 1]?.line;
  return before?.over ? { line: before, carried: true } : { line: undefined, carried: false };
}

const MOOD: Record<AmbienceId, ThemeId | null> = {
  cliff: 'ash', forge: 'cinder', storm: 'pale', plaza: 'pale', dread: 'dread', memory: 'farewell', silence: null, cavern: 'dread', shrine: 'eclipse', river: 'water',
  dawn: 'hearth', sky: 'sky', undercloud: 'dread', arena: 'battle', cistern: 'water', engine: 'dread', brig: 'pale', rainstorm: 'pale',
};
const LAND: [RegExp, ThemeId][] = [[/lupa_bato/, 'earth'], [/gubat|emerald|world_tree/, 'forest'], [/eclipse|bakunawa|chrono/, 'eclipse'], [/cistern/, 'water'], [/alapaap/, 'sky']];
/** The theme playing in a shot: the last one asked for in this scene, or one that suits the place. */
export function themeOf(beats: FlatBeat[], i: number): ThemeId | null {
  const b = beats[i];
  for (let k = i; k >= 0 && beats[k].sceneIndex === b.sceneIndex; k--) if (beats[k].score !== undefined) return beats[k].score!;
  if (b.scene.score !== undefined) return b.scene.score;
  if (b.combat) return 'battle';
  return LAND.find(([r]) => r.test(placeOf(b)))?.[1] ?? MOOD[b.scene.ambience];
}

