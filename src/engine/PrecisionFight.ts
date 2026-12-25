import type { Beat, CameraAngle, Cue, PerformanceKey, PoseId, VfxCue } from '../types/episode';
import { lens } from '../data/shots';
import { TIMING, precise } from './PrecisionMotion';

/**
 * PRECISION FIGHT
 * Every fight in the story passes through here. A long take that holds several
 * blows is cut into one shot per blow, each with a lens of its own; every coil,
 * swing and freeze is held to the PrecisionStrike ranges; and each move gets
 * its number. Bodies, blades and flames carry on across a cut on the exact
 * millisecond, because everything is a function of time.
 *
 *   const moves = precisionFight('Kaelen vs. Alab');
 *   export const alabDuel = moves([...]);
 *   moves.atLeast(16);
 */
const LAND = new Set<PoseId>(['strikeAcross', 'slashAcross', 'hammerDown', 'slamDown', 'thrustL', 'thrustR', 'sweepL', 'sweepR', 'punchL', 'punchR', 'crossB', 'slash_followthrough', 'kick']);
const COIL = new Set<PoseId>(['coil_anticipation', 'slashUp', 'slashUpL', 'hammerUp', 'slamUp']);
/** Effects that burn on through a cut, and those that would start over and so forbid one. */
const LASTING = new Set<VfxCue['type']>(['fire', 'blaze', 'grind', 'aura', 'firestorm', 'solar', 'drain', 'trail', 'focuslines', 'rocks', 'choir', 'heatdraw']);
const UNBROKEN = new Set<VfxCue['type']>(['whip', 'gravity', 'tide', 'steamveil', 'rootlash', 'windring']);
const ANGLES: CameraAngle[] = ['low_angle_hero', 'dutch_combat', 'high_angle_overlook', 'whip_pan_dash', 'worm_eye_cathedral'];
const arr = <T,>(v: T | T[] | undefined): T[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

const exactKeys = (keys: PerformanceKey[] | undefined) => keys?.map((k, i): PerformanceKey => {
  const dur = k.dur ?? 420;
  if (k.pose && LAND.has(k.pose) && dur <= 170) return { ...k, dur: precise({ ...TIMING.heavy, smearMs: dur }).smearMs, ease: 'strike', follow: k.follow ?? TIMING.heavy.followThroughMs };
  const next = keys.slice(i + 1).find((q) => q.pose);
  if (k.pose && COIL.has(k.pose) && next?.pose && LAND.has(next.pose) && k.x === undefined) return { ...k, dur: precise({ ...TIMING.heavy, anticipationMs: dur }).anticipationMs, ease: 'burst' };
  return k;
});
const exactCue = (c: Cue): Cue => (c.hitStop ? { ...c, hitStop: precise({ ...TIMING.heavy, hitStopMs: c.hitStop }).hitStopMs, flash: c.flash ?? 'invert' } : c);
const exact = (b: Beat): Beat => ({ ...b, ...(b.cast && { cast: b.cast.map((m) => ({ ...m, keys: exactKeys(m.keys) })) }), ...(b.cues && { cues: b.cues.map(exactCue) }) });

/** When something lands (or just misses) in a shot, and where. */
function contacts(b: Beat): { at: number; x: number }[] {
  const all = (b.cues ?? []).flatMap((c) => {
    const spot = arr(c.vfx).find((v) => Array.isArray(v.at))?.at as [number, number] | undefined;
    if (c.hitStop) return [{ at: c.at, x: spot?.[0] ?? 800 }];
    return arr(c.vfx).some((v) => v.type === 'smear') ? [{ at: c.at + TIMING.heavy.smearMs, x: spot?.[0] ?? 800 }] : [];
  }).sort((p, q) => p.at - q.at);
  return all.filter((c, i) => !i || c.at - all[i - 1].at > 200);
}

function cut(b: Beat): Beat[] {
  const total = b.duration;
  const timed = Object.keys(b.backdrop ?? {}).some((k) => k.endsWith('At'));
  if (!total || b.line || b.insert || timed || typeof b.gravity === 'object' || typeof b.wet === 'object') return [b];
  const hits = contacts(b);
  const busy = (t: number) => (b.cues ?? []).some((c) => arr(c.vfx).some((v) => (UNBROKEN.has(v.type) || v.type === 'smear') && t > c.at && t < c.at + (v.dur ?? (v.type === 'smear' ? 180 : 600))));
  const cuts = [0];
  for (let i = 1; i < hits.length; i++) {
    const t = Math.max(hits[i - 1].at + 170, hits[i].at - 230);
    if (hits[i].at - hits[i - 1].at >= 330 && t - cuts[cuts.length - 1] >= 330 && total - t >= 380 && !busy(t)) cuts.push(t);
  }
  return cuts.map((from, i) => {
    const to = cuts[i + 1] ?? total;
    const hit = hits.find((h) => h.at >= from && h.at < to);
    const first = i === 0;
    const angle = ANGLES[(ANGLES.indexOf(b.cameraAngle ?? 'dutch_combat') + i + ANGLES.length) % ANGLES.length];
    const x = Math.min(980, Math.max(620, hit?.x ?? 800));
    const tip = i % 2 ? -1 : 1;
    const view = first ? {} : lens(angle, x, { view: (b.view ?? 0) + 55 * i * tip, sweep: [-10 * tip, 8 * tip], rot: 5 * tip, to: { x: x + 40 * tip, rot: -4 * tip }, dur: 420, ease: 'burst' });
    const cues = (b.cues ?? []).flatMap((c): Cue[] => {
      if (c.at >= from && c.at < to) return [{ ...c, at: c.at - from }];
      if (c.at >= to) return [];
      const left = arr(c.vfx).filter((v) => LASTING.has(v.type) && v.dur && c.at + v.dur > from + 60).map((v) => ({ ...v, dur: c.at + v.dur! - from }));
      return left.length ? [{ at: 0, vfx: left }] : [];
    });
    // Marks made before the cut are kept by the scene; keys simply start earlier than zero.
    return { ...b, ...view, duration: to - from, cues, cast: b.cast?.map((m) => ({ ...m, keys: m.keys?.map((k) => ({ ...k, at: k.at - from })) })) };
  });
}

/** `whole`: the beats are already one move each. */
export function precisionFight(name: string, { whole = false } = {}) {
  let count = 0;
  const moves = (beats: Beat[]): Beat[] => beats.flatMap((b) => {
    if (!b.combat) return [b];
    return (whole ? [b] : cut(b)).map((m) => ({ ...exact(m), move: `M${String(++count).padStart(2, '0')}` }));
  });
  /** A fight that has lost moves should fail loudly, not run short. */
  const atLeast = (n: number) => { if (count < n) throw new Error(`${name}: ${count} moves, needs ${n}`); return count; };
  return Object.assign(moves, { atLeast });
}
