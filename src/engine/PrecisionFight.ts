import { slower } from './ClearFight';
import type { At, Beat, CameraAngle, CharacterId, Cue, PerformanceKey, PoseId, VfxCue } from '../types/episode';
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
const ANGLES: CameraAngle[] = ['low_angle_hero', 'medium_two_shot', 'dutch_combat', 'wide_establishing'];
const arr = <T,>(v: T | T[] | undefined): T[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

const exactKeys = (keys: PerformanceKey[] | undefined) => keys?.map((k, i): PerformanceKey => {
  const dur = k.dur ?? 420;
  if (k.pose && LAND.has(k.pose) && dur <= 170) return { ...k, dur: precise({ ...TIMING.heavy, smearMs: dur }).smearMs, ease: 'strike', follow: k.follow ?? TIMING.heavy.followThroughMs };
  const next = keys.slice(i + 1).find((q) => q.pose);
  if (k.pose && COIL.has(k.pose) && next?.pose && LAND.has(next.pose) && k.x === undefined) return { ...k, dur: precise({ ...TIMING.heavy, anticipationMs: dur }).anticipationMs, ease: 'burst' };
  return k;
});
const exactCue = (c: Cue): Cue => (c.hitStop ? { ...c, hitStop: precise({ ...TIMING.heavy, hitStopMs: c.hitStop }).hitStopMs } : c);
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
    const angle = ANGLES[(Math.max(0, ANGLES.indexOf(b.cameraAngle ?? 'dutch_combat')) + i) % ANGLES.length];
    const x = Math.min(980, Math.max(620, hit?.x ?? 800));
    const tip = i % 2 ? -1 : 1;
    // The lens comes closer or lower, but never round to another wall: left stays left.
    const view = first ? {} : lens(angle, x, { view: b.view ?? 0, rot: 2 * tip, to: { x: x + 24 * tip, rot: -1.5 * tip }, dur: 700, ease: 'out' });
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

/** People holding, carrying or pinned by each other are exactly as far apart as they were put. */
const TOUCHING = new Set<PoseId>(['cradle', 'curled', 'shove', 'grab', 'touch']);
/** How far bodies are pulled apart, from the middle of the fight. The weapons meet; the people do not. */
const AIR = 1.24;
function airy(b: Beat): Beat {
  const folk = (b.cast ?? []).filter((m) => !m.blur && !m.silhouette);
  if (folk.length < 2 || b.insert || b.backdrop?.pillar || folk.some((m) => [m.pose, ...(m.keys ?? []).map((k) => k.pose)].some((q) => q && TOUCHING.has(q)))) return b;
  const cx = b.camera?.from?.x ?? 800;
  const wide = (x: number) => cx + (x - cx) * AIR;
  const spot = (q: At | undefined): At | undefined => (Array.isArray(q) ? ([wide(q[0]), ...q.slice(1)] as At) : q);
  const seen = (v: VfxCue): VfxCue => ({ ...v, ...(v.at && { at: spot(v.at) }), ...(v.to && { to: spot(v.to) }), ...(v.way && { way: v.way.map(([x, y, z]) => [wide(x), y, z] as [number, number, number]) }) });
  return {
    ...b,
    cast: b.cast?.map((m) => ({ ...m, x: wide(m.x), keys: m.keys?.map((k) => ({ ...k, ...(k.x !== undefined && { x: wide(k.x) }), ...(k.aim && { aim: { ...k.aim, at: [wide(k.aim.at[0]), ...k.aim.at.slice(1)] as typeof k.aim.at } }) })) })),
    cues: b.cues?.map((c) => ({ ...c, ...(c.vfx && { vfx: Array.isArray(c.vfx) ? c.vfx.map(seen) : seen(c.vfx) }), ...(c.scar && { scar: arr(c.scar).map((q) => ({ ...q, at: [wide(q.at[0]), q.at[1]] as [number, number] })) }) })),
  };
}

/** Shots that are about a face, a hand or a pair of eyes. Every other shot of a fight shows whole people. */
const NEAR = new Set<CameraAngle>(['extreme_closeup', 'manga_eye_cutin', 'clash_lock_closeup', 'over_shoulder_left', 'over_shoulder_right', 'split_level_vertical']);
/** Half width and height of anybody who is not built like an adult. */
const BUILD: Partial<Record<CharacterId, [half: number, height: number]>> = { drake: [420, 470], drakeB: [420, 470], siegeHound: [430, 480], panther: [430, 480], golem: [420, 1000], lira: [130, 660], kaelenKid: [120, 530], sorenKid: [120, 560], vane: [230, 900], champion: [220, 880], warden: [270, 1130], executioner: [200, 900], harpy: [340, 900], wraith: [420, 480], fireKing: [220, 880], karimlan: [230, 900], bathala: [240, 920] };
/** From the crown of the head to the soles of the feet, whoever is fighting is in the picture. */
function fitted(b: Beat): Beat {
  const folk = (b.cast ?? []).filter((m) => !m.blur && !m.away && (m.opacity ?? 1) > 0);
  // On a wall or a ceiling, up is somewhere else: those are framed by hand.
  if (folk.some((m) => m.tilt || m.keys?.some((k) => k.tilt))) return b;
  if (b.insert || !folk.length || !b.camera || (b.cameraAngle && NEAR.has(b.cameraAngle)) || (folk.length === 1 && (b.camera.from?.zoom ?? 1) > 1.5 && b.cameraAngle !== 'macro_footwork')) return b;
  const total = b.duration ?? 1500;
  const box = (from: number, to: number) => {
    let [l, r, t, d] = [1e4, -1e4, 1e4, -1e4];
    for (const m of folk) {
      const [half, tall] = BUILD[m.who] ?? [170, 800];
      for (const at of [from, (from + to) / 2, to]) {
        let { x, y = 850, scale = 1 } = m; let up = 0;
        for (const k of m.keys ?? []) {
          if (k.at > at) continue;
          const e = Math.min(1, (at - k.at) / Math.max(1, k.dur ?? 420));
          if (k.x !== undefined) x += (k.x - x) * e; if (k.y !== undefined) y += (k.y - y) * e; if (k.scale !== undefined) scale += (k.scale - scale) * e;
          if (k.leap && e < 1) up = k.leap * 4 * e * (1 - e);
        }
        if (x < -250 || x > 1850) continue;
        l = Math.min(l, x - half * scale); r = Math.max(r, x + half * scale); t = Math.min(t, y - up - tall * scale); d = Math.max(d, y - up * 0.5 + 26);
      }
    }
    return l > r ? null : { l, r, t, d };
  };
  const put = (c: { x?: number; y?: number; zoom?: number; rot?: number }, q: NonNullable<ReturnType<typeof box>>) => {
    const most = Math.max(0.6, Math.min(1500 / (q.r - q.l), 850 / (q.d - q.t)));
    const zoom = Math.min(c.zoom ?? 1, most); const w = 760 / zoom; const h = 425 / zoom;
    const between = (v: number, lo: number, hi: number) => (lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));
    return { ...c, zoom, x: between(c.x ?? 800, q.r - w, q.l + w), y: between(c.y ?? 450, q.d - h, q.t + h) };
  };
  const from = { x: 800, y: 450, zoom: 1, ...b.camera.from }; const to = { ...from, ...b.camera.to };
  const first = box(0, total * 0.45); const then = box(total * 0.45, total);
  if (!first && !then) return b;
  return { ...b, ...(b.cameraAngle === 'macro_footwork' && { cameraAngle: 'low_angle_hero' as const }), camera: { ...b.camera, locked: true, from: put(from, (first ?? then)!), to: put(to, (then ?? first)!) } };
}

/** `whole`: the beats are already one move each. */
/** `pace`: how much longer than written each shot runs. Strikes keep their speed; everything around them gets time to be felt. */
export function precisionFight(name: string, { whole = false, pace = 1.3, room = true } = {}) {
  let count = 0;
  const moves = (beats: Beat[]): Beat[] => beats.flatMap((b) => {
    if (!b.combat) return [b];
    // Two pairs of boots tell nobody who is winning.
    if (room && b.insert?.id === 'footwork') return [];
    const slow = slower(room ? airy(b) : b, pace);
    return (whole ? [slow] : cut(slow)).map(room ? fitted : (m) => m).map((m) => ({ ...exact(m), ...(m.move === '' ? { move: undefined } : { move: `M${String(++count).padStart(2, '0')}` }) }));
  });
  /** A fight that has lost moves should fail loudly, not run short. */
  const atLeast = (n: number) => { if (count < n) throw new Error(`${name}: ${count} moves, needs ${n}`); return count; };
  return Object.assign(moves, { atLeast });
}
