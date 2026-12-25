import { TEMPO, impactFrame, smear } from '../engine/SakugaCombatEngine';
import type { Beat, CameraMove, CastMember, Cue, Line, PerformanceKey, PoseId, SfxId, TrailStyle, VfxCue } from '../types/episode';

/**
 * COMBAT CHOREOGRAPHY
 * Write a fight as a list of blows and get finished beats back: wind-ups,
 * footwork, contact points, weapon trails, sparks, hit-stop, shake and a
 * whip-pan camera are all worked out from who strikes whom, and when. Each
 * blow goes through the four beats of SakugaCombatEngine.
 *
 *   const f = duel({ who: 'kaelen', props: ['hammer'] }, { who: 'alab', props: ['saber'], trail: 'fire' });
 *   f.exchange({ x: [520, 1040], blows: [{ at: 420, by: 'R', how: 'miss' }, { at: 900, by: 'L' }] })
 */
export interface Fighter extends Partial<Omit<CastMember, 'who' | 'x' | 'keys' | 'pose'>> {
  who: CastMember['who'];
  /** What the weapon leaves in the air. */
  trail?: TrailStyle;
  /** Hand that carries the weapon: A (screen-left) unless said otherwise, or both. */
  hand?: 'A' | 'B' | 'both';
}
type Side = 'L' | 'R';
export type Swing = 'high' | 'cross' | 'thrust' | 'low' | 'fist' | 'claw';
export interface Blow {
  /** Moment of contact, in ms. */
  at: number;
  by: Side;
  /** clash: weapons meet. parry: turned aside. heavy: a clash that moves both. hit: it lands. miss: evaded. */
  how?: 'clash' | 'parry' | 'heavy' | 'hit' | 'miss';
  swing?: Swing;
  /** How far the defender is driven back. */
  drive?: number;
  sfx?: SfxId | SfxId[];
  vfx?: VfxCue | VfxCue[];
}
export interface Exchange {
  /** Starting positions: left fighter, right fighter. */
  x: [number, number];
  blows: Blow[];
  /** Defaults to the last blow plus a short follow-through. */
  dur?: number;
  /** Camera enters from this side with a whip-pan. 0 for a plain push. */
  whip?: -1 | 0 | 1;
  zoom?: number;
  y?: number;
  line?: Line;
  /** Extra performers, cues or staging for the beat. */
  extra?: CastMember[];
  cues?: Cue[];
  stage?: Partial<Beat>;
  L?: Partial<Fighter>;
  R?: Partial<Fighter>;
}

const WIND: Record<Side, Record<Swing, PoseId>> = {
  L: { high: 'slashUp', cross: 'coil_anticipation', thrust: 'guard', low: 'crouch', fist: 'guard', claw: 'slashUp' },
  R: { high: 'slashUpL', cross: 'coil_anticipation', thrust: 'guard', low: 'crouch', fist: 'guard', claw: 'slashUpL' },
};
const LAND: Record<Side, Record<Swing, PoseId>> = {
  L: { high: 'strikeAcross', cross: 'strikeAcross', thrust: 'thrustR', low: 'sweepR', fist: 'punchR', claw: 'strikeAcross' },
  R: { high: 'slashAcross', cross: 'slashAcross', thrust: 'thrustL', low: 'sweepL', fist: 'punchL', claw: 'slashAcross' },
};
const CONTACT_Y: Record<Swing, number> = { high: 390, cross: 440, thrust: 450, low: 640, fist: 400, claw: 430 };
/** Distance between the two when a blow lands. */
const REACH: Record<Swing, number> = { high: 370, cross: 380, thrust: 420, low: 380, fist: 325, claw: 360 };
const arr = <T,>(v: T | T[] | undefined): T[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

/** Snap in from one side, land, then drift. */
export const whipPan = (x: number, y: number, zoom: number, dir: -1 | 0 | 1 = 1): CameraMove =>
  dir === 0 ? { from: { x, y, zoom }, to: { zoom: zoom + 0.09 }, ease: 'linear' } : { from: { x: x - dir * 90, y: y + 14, zoom: zoom * 0.94, rot: dir * 3 }, to: { x, y, zoom, rot: -dir * 1.5 }, dur: 420, ease: 'out' };

function impact(b: Blow, x: number, y: number, grounded: boolean): Cue {
  const dir = b.by === 'L' ? 8 : 172;
  const how = b.how ?? 'clash';
  const at: [number, number] = [x, y];
  const fx: Record<NonNullable<Blow['how']>, Omit<Cue, 'at'>> = {
    clash: { sfx: 'clash', shake: 'light', hitStop: TEMPO.stop.light, kick: { angle: dir, power: 0.6 }, vfx: [{ type: 'sparks', at, amount: 0.9 }] },
    parry: { sfx: ['clash', 'glint'], gain: 0.8, shake: 'light', hitStop: TEMPO.stop.light, kick: { angle: dir - 30, power: 0.4 }, vfx: [{ type: 'sparks', at, amount: 0.6, angle: b.by === 'L' ? -40 : -140 }] },
    heavy: impactFrame(b.at, at, dir, 'heavy', { scar: grounded ? undefined : false }),
    hit: { sfx: ['punch', 'bigHit'], flash: 'invert', shake: 'heavy', hitStop: TEMPO.stop.heavy, kick: { angle: dir, power: 1 }, vfx: [{ type: 'impact', at, angle: dir, amount: 0.8 }, { type: 'ring', at, amount: 0.7 }, { type: 'dust', at: [x, 780], amount: 0.7 }, { type: 'focuslines', at, dur: 260 }] },
    miss: { sfx: 'whoosh', gain: 0.7, vfx: [{ type: 'dust', at: [x, 840], amount: 0.35 }] },
  };
  const base = fx[how];
  return { at: b.at, ...base, sfx: [...arr(base.sfx), ...arr(b.sfx)], vfx: [...arr(base.vfx), ...arr(b.vfx)] };
}

export function duel(left: Fighter, right: Fighter) {
  const exchange = (e: Exchange): Beat => {
    const who = { L: { ...left, ...e.L }, R: { ...right, ...e.R } };
    const pos = { L: e.x[0], R: e.x[1] };
    const keys: Record<Side, PerformanceKey[]> = { L: [], R: [] };
    const cues: Cue[] = [...(e.cues ?? [])];
    let prev = 0;
    for (const b of e.blows) {
      const swing = b.swing ?? 'high';
      const how = b.how ?? 'clash';
      const foe: Side = b.by === 'L' ? 'R' : 'L';
      const s = b.by === 'L' ? 1 : -1;
      const f = who[b.by];
      const free = b.at - prev;
      const wind = Math.max(Math.min(100, free * 0.5), Math.min(TEMPO.coil + 20, free * 0.45));
      const both = f.hand === 'both' && swing === 'high';
      const offhand = f.hand === 'B' && swing !== 'claw' && swing !== 'fist';
      // The attacker closes the distance; the defender gives ground.
      // Two giants need more floor than two boys.
      const reach = REACH[swing] + (how === 'miss' ? 40 : 0) + (Math.max(who.L.y ?? 0, who.R.y ?? 0) > 900 ? 80 : 0);
      const step = pos[foe] - s * reach;
      const back = b.drive ?? { clash: 24, parry: 14, heavy: 80, hit: 130, miss: 90 }[how];
      keys[b.by].push(
        { at: Math.max(prev, b.at - TEMPO.smear - wind), pose: both || offhand ? 'slamUp' : WIND[b.by][swing], dur: wind, ease: 'burst' },
        { at: Math.max(prev, b.at - 230), x: step, dur: 230, ease: 'burst' },
        { at: b.at - TEMPO.smear, pose: both ? 'slamDown' : offhand ? 'crossB' : LAND[b.by][swing], expression: 'shout', dur: TEMPO.smear, ease: 'strike', follow: TEMPO.settle },
      );
      cues.push({ at: Math.max(prev, b.at - TEMPO.smear - wind), sfx: how === 'heavy' || how === 'hit' ? 'glint' : undefined, gain: 0.4, punch: { by: 0.05, dur: wind + TEMPO.smear + 30 } });
      pos[b.by] = step;
      const guard: PoseId = { clash: foe === 'L' ? 'parryR' : 'parryL', parry: foe === 'L' ? 'parryR' : 'parryL', heavy: foe === 'L' ? 'parryR' : 'parryL', hit: foe === 'L' ? 'recoilL' : 'recoil', miss: foe === 'L' ? 'evadeL' : 'evadeR' }[how] as PoseId;
      const thrown = how === 'heavy' || how === 'hit';
      const early = how === 'hit' ? 0 : how === 'miss' ? 170 : 110;
      keys[foe].push({ at: Math.max(prev, b.at - early), pose: guard, dur: how === 'hit' ? 60 : early, ease: 'burst', ...(how === 'hit' && { expression: 'pain' as const }) });
      pos[foe] += s * back;
      keys[foe].push({ at: how === 'miss' ? Math.max(prev, b.at - 170) : b.at + 5, x: pos[foe], ...(thrown && back > 60 && { pose: 'recoil_skid' as const, move: 'skid' as const }), dur: thrown ? 340 : 260, ease: 'burst' });
      if (swing !== 'fist' && swing !== 'claw') {
        const point = `${f.key ?? f.who}.${f.hand === 'B' ? 'tipB' : 'tip'}` as const;
        cues.push({ at: Math.max(0, b.at - 130), sfx: 'slash', gain: 0.8, ...((how === 'parry' || !!e.stage?.insert) && { vfx: { type: 'trail' as const, at: point, style: f.trail ?? 'steel', dur: 200 } }) });
        if (how !== 'parry' && !e.stage?.insert) cues.push(smear(b.at - TEMPO.smear, [pos[foe] - (how === 'miss' ? 0 : s * back) - s * reach * 0.86, CONTACT_Y[swing] + 10], b.by === 'L' ? 20 : 160, f.trail ?? 'steel', { blade: point, sweep: s * (swing === 'thrust' ? 60 : swing === 'low' ? 150 : 195), radius: 300 * (f.scale ?? 1) }));
      } else cues.push({ at: Math.max(0, b.at - 130), sfx: 'whoosh', gain: 0.7, vfx: { type: 'trail', at: `${f.key ?? f.who}.${b.by === 'L' ? 'handB' : 'hand'}`, style: swing === 'claw' ? 'soul' : f.trail ?? 'steel', dur: 240 } });
      cues.push(impact(b, pos[foe] - s * back - s * reach * 0.45, CONTACT_Y[swing], (who.L.y ?? 850) > 780));
      prev = b.at + 60;
    }
    const last = e.blows[e.blows.length - 1]?.at ?? 900;
    const mid = (Math.min(e.x[0], pos.L) + Math.max(e.x[1], pos.R)) / 2;
    const whip = e.whip ?? 1;
    const flying = cues.some((c) => arr(c.vfx).some((v) => v.type === 'speedlines'));
    if (whip && !flying) cues.push({ at: 0, sfx: 'whoosh', gain: 0.5, vfx: { type: 'speedlines', dur: 240, angle: whip * 3 } });
    const cast = (['L', 'R'] as const).map((k): CastMember => {
      const { trail: _t, hand: _h, ...m } = who[k];
      return { expression: 'angry', turn: k === 'L' ? 0.85 : -0.85, ...m, x: e.x[k === 'L' ? 0 : 1], pose: 'guard', keys: keys[k].sort((a, b) => a.at - b.at) };
    });
    return {
      combat: true,
      duration: e.dur ?? last + 560,
      camera: whipPan(Math.min(900, Math.max(700, mid)), e.y ?? 405, e.zoom ?? 1.14, whip),
      cast: [...(e.extra ?? []), ...cast],
      ...(e.line && { line: e.line }),
      cues,
      ...e.stage,
    };
  };

  /** Weapons locked, faces close, sparks grinding: room for one bitter line. */
  const lock = (o: { x?: number; dur?: number; line?: Line; vfx?: VfxCue[]; stage?: Partial<Beat>; L?: Partial<Fighter>; R?: Partial<Fighter> } = {}): Beat => {
    const x = o.x ?? 800;
    const dur = o.dur ?? 1700;
    const strip = ({ trail: _t, hand: _h, ...m }: Fighter) => m;
    return {
      combat: true,
      duration: dur,
      camera: { from: { x, y: 330, zoom: 1.5, rot: -2 }, to: { x, y: 320, zoom: 1.72, rot: 2 }, ease: 'linear' },
      cast: [
        { expression: 'angry', turn: 0.9, tremble: 2.4, ...strip({ ...left, ...o.L }), x: x - 160, pose: 'weapon_lock_brace', keys: [{ at: 0, x: x - 145, dur }] },
        { expression: 'angry', turn: -0.9, tremble: 2.4, ...strip({ ...right, ...o.R }), x: x + 160, pose: 'weapon_lock_brace', keys: [{ at: 0, x: x + 145, dur }] },
      ],
      ...(o.line && { line: o.line }),
      cues: [
        { at: 0, sfx: 'clash', flash: 'invert', hitStop: 80, shake: 'heavy', vfx: [{ type: 'impact', at: [x, 400], amount: 0.7 }, { type: 'sparks', at: [x, 400], amount: 1.2 }, { type: 'grind', at: [x, 400], dur }, ...(o.vfx ?? [])] },
        { at: 420, sfx: 'crackle', gain: 0.8, tremor: { dur: dur - 420, power: 0.18 } }, { at: Math.max(500, dur - 500), sfx: 'crackle', gain: 0.8 },
      ],
      ...o.stage,
    };
  };
  return { exchange, lock };
}

/** Split-screen eyes: two people deciding. */
export const standoff = (a: CastMember['who'], b: CastMember['who'], dur = 1500, stage: Partial<Beat> = {}): Beat => ({
  combat: true, duration: dur, ambience: 'silence',
  insert: { id: 'standoff', who: a, rival: b, look: [0.1, 0.5], snapAt: dur * 0.45 },
  cues: [{ at: 0, sfx: 'slash', gain: 0.7 }, { at: dur * 0.2, sfx: 'heartbeat', gain: 0.8 }, { at: dur * 0.45, sfx: 'glint', gain: 0.7 }],
  ...stage,
});
/** Manga eye cut-in: both pairs of eyes slam across the live fight. */
export const eyeCut = (a: CastMember['who'], b: CastMember['who'], under: Partial<Beat>, dur = 1150): Beat => ({
  combat: true, duration: dur, ambience: 'silence', ...under, cameraAngle: 'manga_eye_cutin',
  insert: { id: 'eye-cutin', who: a, rival: b, look: [0.1, 0.45], snapAt: dur * 0.5 },
  cues: [{ at: 0, sfx: 'slash', gain: 0.8, shake: 'light' }, { at: 110, sfx: ['slash', 'punch'], shake: 'light' }, { at: dur * 0.5, sfx: 'glint', gain: 0.8 }, ...(under.cues ?? [])],
});
/** Boots, a planted heel, the turn that puts him inside the arc. */
export const footwork = (who: CastMember['who'], dur = 950, stage: Partial<Beat> = {}): Beat => ({
  combat: true, duration: dur,
  insert: { id: 'footwork', who, snapAt: dur * 0.4 },
  cues: [{ at: dur * 0.4, sfx: ['step', 'whoosh'], shake: 'light', vfx: { type: 'speedlines', dur: 300 } }],
  ...stage,
});
/** Any hand-made beat that should run at fight tempo. */
export const kinetic = (b: Beat): Beat => ({ combat: true, ...b });
