import type { BattleScar, Beat, CameraAngle, CastMember, Cue, PerformanceKey, PoseId, SfxId, TrailStyle, VfxCue } from '../types/episode';
import { lens } from '../data/shots';
import type { JointPose } from './PrecisionMotion';

/**
 * CLEAR FIGHT
 * One idea a shot, always told in the same order, so the eye never has to guess:
 *   1. the threat   he winds up, and holds it long enough to be read
 *   2. the blow     under a tenth of a second
 *   3. the meeting  both weapons are on the same point, and everything stops
 *   4. the result   who gave ground, and how it left them
 * The left fighter stays on the left and the right one on the right, against the
 * same wall. There is always air between the bodies: only the weapons touch.
 */
export interface Side { who: CastMember['who']; props: CastMember['props']; rim: string; trail: TrailStyle; /** From the feet to the contact when a blow lands. */ reach: number }
export type Cut = 'over' | 'across' | 'low' | 'rise';
/** How each blow is wound up and finished, and which way the blade points on contact for somebody facing right. */
const CUTS: Record<Cut, { coil: PoseId; land: PoseId; deg: number }> = {
  over: { coil: 'slashUp', land: 'strikeAcross', deg: -28 },
  across: { coil: 'slashUp', land: 'strikeAcross', deg: -8 },
  low: { coil: 'coil_anticipation', land: 'sweepR', deg: 28 },
  rise: { coil: 'coil_anticipation', land: 'slash_followthrough', deg: -52 },
};
/** Folded right down under a blade: chest over the knee, eyes still on him. */
const DUCK: JointPose = { pelvisOffsetY: 188, torsoDeg: 46, headDeg: -30, rShoulderDeg: 34, rElbowDeg: -30, weaponDeg: 20, lShoulderDeg: 44, lElbowDeg: -70, rHipDeg: -30, rKneeDeg: 40, lHipDeg: 62, lKneeDeg: 60 };
/** One moment of an exchange. The one who answers is often the next to strike, out of the very movement that saved him. */
export interface Blow {
  /** Contact, ms into the take. */
  t: number;
  by: 'L' | 'R';
  /** With the weapon, or with the body. */
  with?: 'weapon' | 'kick' | 'shoulder';
  cut?: Cut; at: [x: number, y: number]; deg?: number;
  /** slip: a step off the line, past the blade. hit: it lands on him. */
  answer: Move['answer'] | 'slip' | 'hit';
  drive?: number; weight?: 'light' | 'heavy'; ends?: PoseId;
  /** He comes through the air: how high, and how long he is up there, ms. */
  leap?: number; air?: number;
  sfx?: SfxId[]; vfx?: VfxCue[]; scar?: BattleScar | BattleScar[];
}
export interface Move {
  /** Where the two stand when the shot opens: left, right. */
  x: [number, number];
  by: 'L' | 'R';
  cut?: Cut;
  /** Moment the blow lands. The wind-up fills the time before it. */
  hit?: number;
  /** Where. For a block this is where the weapons cross. */
  at: [x: number, y: number];
  /** block: the weapons meet. duck, hop, back: he is not there. */
  answer: 'block' | 'duck' | 'hop' | 'back';
  /** px the defender is driven by it. */
  drive?: number;
  weight?: 'light' | 'heavy';
  deg?: number;
  dur?: number;
  /** What the defender is left in. */
  ends?: PoseId;
  angle?: CameraAngle;
  zoom?: number; y?: number; cx?: number;
  sfx?: SfxId[]; vfx?: VfxCue[]; scar?: BattleScar | BattleScar[];
  cues?: Cue[]; extra?: CastMember[]; stage?: Partial<Beat>;
  L?: Partial<CastMember>; R?: Partial<CastMember>;
}

/**
 * Give a shot more time without making anybody slow: whatever is a strike keeps its speed and still
 * lands on its cue. Only the wind-ups, the journeys and what comes after them grow.
 */
export function slower(b: Beat, p: number): Beat {
  if (p === 1) return b;
  const v = (q: VfxCue): VfxCue => (q.dur && q.dur > 400 ? { ...q, dur: q.dur * p } : q);
  return {
    ...b, ...(b.duration && { duration: b.duration * p }), ...(b.camera?.dur && { camera: { ...b.camera, dur: b.camera.dur * p } }),
    ...(typeof b.gravity === 'object' && { gravity: { ...b.gravity, at: b.gravity.at * p } }),
    cast: b.cast?.map((m) => ({ ...m, keys: m.keys?.map((k) => { const d = k.dur ?? 0; return k.blow || d < 100 ? { ...k, at: Math.max(0, (k.at + d) * p - d) } : { ...k, at: k.at * p, ...(k.dur && { dur: d * p }) }; }) })),
    cues: b.cues?.map((c) => ({ ...c, at: c.at * p, ...(c.vfx && { vfx: Array.isArray(c.vfx) ? c.vfx.map(v) : v(c.vfx) }) })),
  };
}

export function clearFight(left: Side, right: Side, view: number) {
  const body = (s: 'L' | 'R', x: number, keys: PerformanceKey[], rest: Partial<CastMember> = {}): CastMember => {
    const f = s === 'L' ? left : right;
    return { who: f.who, props: f.props, rim: f.rim, expression: 'angry', turn: s === 'L' ? 0.85 : -0.85, pose: 'stance_low_guard', x, ...rest, keys: [...keys, ...(rest.keys ?? [])].sort((a, b) => a.at - b.at) };
  };
  /** Frames both fighters, with a slow push that ends on the result. */
  const frame = (xs: number[], o: { angle?: CameraAngle; zoom?: number; y?: number; cx?: number } = {}) => {
    const lo = Math.min(...xs); const hi = Math.max(...xs);
    const zoom = o.zoom ?? Math.min(1.16, 1600 / (hi - lo + 760));
    const x = o.cx ?? (lo + hi) / 2;
    return lens(o.angle ?? 'medium_two_shot', x, { view, y: o.y ?? 440, zoom, rot: 0, to: { x, zoom: zoom * 1.05, rot: 0 } });
  };
  const move = (m: Move): Beat => {
    const hit = m.hit ?? 640;
    const s = m.by === 'L' ? 1 : -1;
    const [me, foe] = m.by === 'L' ? [left, right] : [right, left];
    const mine = m.by === 'L' ? 0 : 1;
    const c = CUTS[m.cut ?? 'over'];
    const heavy = m.weight === 'heavy';
    const block = m.answer === 'block';
    const point = (d: number) => (s > 0 ? d : 180 - d);
    const deg = m.deg ?? c.deg;
    const to = m.at[0] - s * me.reach;
    const SWING = 90;
    const attack: PerformanceKey[] = [
      { at: 0, pose: c.coil, dur: 240, ease: 'out' },
      { at: hit - 300, x: to, dur: 290, move: 'dash', ease: 'inOut' },
      { at: hit - SWING, pose: c.land, aim: { at: m.at, deg: point(deg), on: block ? 0.68 : 0.98 }, expression: 'shout', dur: SWING, ease: 'strike', blow: true, follow: 260 },
      { at: hit + (block ? 420 : 380), pose: 'stance_low_guard', expression: 'angry', dur: 420, ease: 'inOut' },
    ];
    const was = m.x[1 - mine];
    const drive = m.drive ?? (heavy ? 120 : block ? 26 : 0);
    const braced = block ? m.at[0] + s * foe.reach : was;
    const defend: PerformanceKey[] = block
      ? [
        // He has read it: the weapon is already there when the blow arrives.
        { at: hit - 330, pose: 'weapon_lock_brace', x: braced, aim: { at: m.at, deg: s > 0 ? 180 + 58 : -58, on: 0.7 }, dur: 250, ease: 'out', move: 'walk' },
        { at: hit + 20, x: braced + s * drive, dur: heavy ? 380 : 240, ease: 'out', move: 'skid', ...(heavy && { expression: 'pain' as const }) },
        { at: hit + (heavy ? 300 : 460), pose: m.ends ?? 'stance_low_guard', dur: 380, ease: 'inOut' },
      ]
      : m.answer === 'duck' ? [{ at: hit - 230, joints: DUCK, dur: 170, ease: 'out' }, { at: hit + 420, pose: m.ends ?? 'stance_low_guard', dur: 400, ease: 'inOut' }]
        : m.answer === 'hop' ? [{ at: hit - 190, pose: 'midair_acrobatic', leap: 95, x: was + s * drive, dur: 520, ease: 'linear', move: 'hop' }, { at: hit + 330, pose: m.ends ?? 'stance_low_guard', dur: 300, ease: 'out' }]
          : [{ at: hit - 230, pose: foe === left ? 'evadeL' : 'evadeR', x: was + s * (m.drive ?? 130), dur: 250, ease: 'out', move: 'hop' }, { at: hit + 360, pose: m.ends ?? 'stance_low_guard', dur: 380, ease: 'inOut' }];
    const end = block ? braced + s * drive : was + s * (m.answer === 'duck' ? 0 : m.drive ?? (m.answer === 'back' ? 130 : 0));
    const angle = s > 0 ? 0 : 180;
    const cues: Cue[] = [
      { at: 120, sfx: 'glint', gain: 0.45 },
      { at: hit - SWING, sfx: 'slash', vfx: { type: 'smear', at: `${me.who}.chest`, blade: `${me.who}.tip`, style: me.trail, angle, sweep: s * 150, radius: 240, dur: 210 } },
      {
        at: hit, sfx: [...(block ? (['clash'] as const) : (['whoosh'] as const)), ...(heavy ? (['bigHit'] as const) : []), ...(m.sfx ?? [])], shake: heavy ? 'heavy' : 'light',
        ...(block || heavy ? { hitStop: heavy ? 120 : 90 } : {}), kick: { angle, power: heavy ? 0.6 : 0.25 },
        vfx: [...(block ? [{ type: 'sparks' as const, at: m.at, amount: heavy ? 1.3 : 0.8 }, { type: 'flare' as const, at: m.at, dur: 200, amount: heavy ? 0.5 : 0.3 }] : []), ...(m.vfx ?? [])],
        ...(m.scar && { scar: m.scar }),
      },
      ...(m.cues ?? []),
    ];
    const xs = [to, end, ...(mine ? [was] : [])];
    return {
      combat: true, duration: m.dur ?? hit + 960, ...frame(xs, m), ...m.stage,
      cast: [...(m.extra ?? []), ...(mine ? [body('L', m.x[0], defend, m.L), body('R', m.x[1], attack, m.R)] : [body('R', m.x[1], defend, m.R), body('L', m.x[0], attack, m.L)])],
      cues,
    };
  };
  /**
   * An unbroken exchange. Every blow is wound up out of the last movement, every
   * answer leaves its owner somewhere, and the feet carry both of them there.
   */
  const flurry = (o: { x: [number, number]; blows: Blow[]; dur: number; cues?: Cue[]; stage?: Partial<Beat>; L?: Partial<CastMember>; R?: Partial<CastMember> }): Beat => {
    const keys = { L: [] as PerformanceKey[], R: [] as PerformanceKey[] };
    const pos = { L: o.x[0], R: o.x[1] }; const free = { L: 0, R: 0 };
    const cues: Cue[] = [...(o.cues ?? [])];
    o.blows.forEach((b, i) => {
      const s = b.by === 'L' ? 1 : -1; const a = b.by; const d = a === 'L' ? 'R' : 'L';
      const me = a === 'L' ? left : right; const foe = a === 'L' ? right : left;
      const c = CUTS[b.cut ?? 'over']; const arm = (b.with ?? 'weapon') === 'weapon'; const heavy = b.weight === 'heavy'; const block = b.answer === 'block';
      /** Is he busy again before he could stand up? Then he never does. */
      const next = (w: 'L' | 'R') => o.blows.slice(i + 1).some((q) => q.t - b.t < 780 && (q.by === w || q.answer !== 'hit'));
      // Attack.
      const start = Math.max(free[a], b.t - (b.air ?? (heavy ? 860 : 600))); const SWING = 90; const room = b.t - SWING - start;
      const to = arm ? b.at[0] - s * me.reach : pos[d] - s * (b.with === 'kick' ? 290 : 255);
      keys[a].push(
        { at: start, pose: arm ? c.coil : 'coil_anticipation', dur: Math.max(90, Math.min(heavy ? 520 : 330, room * 0.75)), ease: 'out' },
        b.leap ? { at: start + room * 0.12, x: to, dur: room * 0.88 + 60, leap: b.leap, move: 'hop', ease: 'linear' } : { at: start + room * 0.3, x: to, dur: room * 0.7 + 50, move: 'dash', ease: 'inOut' },
        arm
          ? { at: b.t - SWING, pose: c.land, aim: { at: b.at, deg: s > 0 ? b.deg ?? c.deg : 180 - (b.deg ?? c.deg), on: block ? 0.68 : 0.98 }, expression: 'shout', dur: SWING, ease: 'strike', blow: true, follow: 220 }
          : { at: b.t - SWING, pose: b.with === 'kick' ? 'kick' : 'shove', expression: 'shout', dur: SWING, ease: 'strike', blow: true, follow: 220 },
      );
      pos[a] = to; free[a] = b.t + (heavy ? 260 : 150);
      if (!next(a)) keys[a].push({ at: b.t + (heavy ? 420 : 300), pose: 'stance_low_guard', expression: 'angry', dur: 360, ease: 'inOut' });
      // Answer.
      const drive = b.drive ?? (heavy ? 110 : block ? 26 : b.answer === 'hit' ? 160 : 0); const D = keys[d];
      if (block) {
        const braced = b.at[0] + s * foe.reach; const at = Math.max(free[d], b.t - 270);
        D.push({ at, pose: 'weapon_lock_brace', x: braced, aim: { at: b.at, deg: s > 0 ? 238 : -58, on: 0.7 }, dur: Math.max(80, b.t - at - 40), ease: 'out', move: 'walk' }, { at: b.t + 20, x: braced + s * drive, dur: heavy ? 360 : 200, ease: 'out', move: 'skid', ...(heavy && { expression: 'pain' as const }) });
        pos[d] = braced + s * drive; free[d] = b.t + 170;
      } else if (b.answer === 'duck') { D.push({ at: Math.max(free[d], b.t - 230), joints: DUCK, dur: 170, ease: 'out' }); free[d] = b.t + 130; }
      else if (b.answer === 'hop') { D.push({ at: Math.max(free[d], b.t - 200), pose: 'midair_acrobatic', leap: 95, x: pos[d] + s * drive, dur: 480, ease: 'linear', move: 'hop' }); pos[d] += s * drive; free[d] = b.t + 285; }
      else if (b.answer === 'slip') { D.push({ at: Math.max(free[d], b.t - 230), pose: d === 'L' ? 'evadeL' : 'evadeR', z: 95, x: pos[d] + s * drive, dur: 230, ease: 'out', move: 'walk' }, { at: b.t + 240, z: 0, dur: 320 }); pos[d] += s * drive; free[d] = b.t + 110; }
      else if (b.answer === 'back') { D.push({ at: Math.max(free[d], b.t - 230), pose: d === 'L' ? 'evadeL' : 'evadeR', x: pos[d] + s * (b.drive ?? 130), dur: 240, ease: 'out', move: 'hop' }); pos[d] += s * (b.drive ?? 130); free[d] = b.t + 120; }
      else { D.push({ at: b.t, pose: 'recoil_skid', x: pos[d] + s * drive, expression: 'pain', dur: 380, ease: 'out', move: 'skid' }, { at: b.t + 430, expression: 'angry' }); pos[d] += s * drive; free[d] = b.t + 380; }
      if (b.ends || !next(d)) D.push({ at: Math.max(free[d], b.t + (heavy ? 320 : 300)), pose: b.ends ?? 'stance_low_guard', dur: 340, ease: 'inOut' });
      // What it sounds and looks like.
      const angle = s > 0 ? 0 : 180; const met = block || heavy || b.answer === 'hit';
      cues.push(
        { at: b.t - 260, sfx: 'step', gain: 0.45 },
        { at: b.t - SWING, sfx: arm ? 'slash' : 'whoosh', ...(arm && { vfx: { type: 'smear' as const, at: `${me.who}.chest` as const, blade: `${me.who}.tip`, style: me.trail, angle, sweep: s * (b.cut === 'rise' || b.cut === 'low' ? -150 : 150), radius: 240, dur: 210 } }) },
        {
          at: b.t, sfx: [...(block ? (['clash'] as const) : b.answer === 'hit' ? (['punch'] as const) : (['whoosh'] as const)), ...(heavy ? (['bigHit'] as const) : []), ...(b.sfx ?? [])], shake: heavy || b.answer === 'hit' ? 'heavy' : 'light',
          ...(met && { hitStop: heavy ? 120 : b.answer === 'hit' ? 90 : 60 }), kick: { angle, power: heavy ? 0.6 : 0.25 },
          vfx: [...(block ? [{ type: 'sparks' as const, at: b.at, amount: heavy ? 1.3 : 0.8 }, { type: 'flare' as const, at: b.at, dur: 120, amount: heavy ? 0.34 : 0.18 }] : []), ...(b.answer === 'hit' ? [{ type: 'impact' as const, at: b.at, angle, amount: 0.2, dur: 60 }, { type: 'dust' as const, at: [pos[d], 838] as [number, number], amount: 0.7 }] : []), ...(b.vfx ?? [])],
          ...(b.scar && { scar: b.scar }),
        },
      );
    });
    return { combat: true, duration: o.dur, ...o.stage, cast: [body('L', o.x[0], keys.L, o.L), body('R', o.x[1], keys.R, o.R)], cues: cues.sort((p, q) => p.at - q.at) };
  };
  return { move, body, frame, flurry };
}
