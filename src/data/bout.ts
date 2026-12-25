import { clearFight, type Blow, type Cut, type Side } from '../engine/ClearFight';
import { fightCamera } from '../engine/FightCamera';
import { precisionFight } from '../engine/PrecisionFight';
import type { Beat, CastMember, CharacterId, Cue, Line, PerformanceKey, PoseId, VfxCue } from '../types/episode';
import { power } from './tell';

/**
 * BOUT
 * Two people, a floor, and a reason. Each round is blocked once and shot from
 * several sides: the room, then the exchange, then the face it leaves behind.
 * Blows are told as [who, how, answer]: the feet, the contact points, the timing
 * and the cuts are worked out, so that nobody is ever hurried or teleported.
 */
type Told = [by: 'L' | 'R', how: Cut | 'kick' | 'shoulder' | 'leap', answer: Blow['answer'], heavy?: 'heavy'];
type Power = Parameters<typeof power>[1];
interface More { line?: Line; cues?: Cue[]; stage?: Partial<Beat>; L?: Partial<CastMember>; R?: Partial<CastMember>; vfx?: VfxCue[] }
const TINT: Record<Power, string> = { fire: '255,110,50', water: '110,170,255', ice: '180,226,255', wind: '120,240,220', eclipse: '255,206,110', rot: '130,210,60', sun: '255,214,120', seal: '190,140,255' };
const HEIGHT: Record<Cut, number> = { over: 400, across: 460, low: 700, rise: 430 };
/** Where the lens goes next. No two neighbours alike, and contact is always seen from the side. */
const RIG = [
  { yaw: -26, lens: 'wide_establishing', size: 'wide', push: 0.05 }, { yaw: 4, lens: 'medium_two_shot', size: 'full', push: 0.08 }, { yaw: 38, lens: 'over_shoulder_left', size: 'full', push: 0.08 },
  { yaw: -6, lens: 'low_angle_hero', size: 'wide', push: 0.06 }, { yaw: -40, lens: 'over_shoulder_right', size: 'full', push: 0.08 }, { yaw: 0, lens: 'worm_eye_cathedral', size: 'wide', push: 0.05 },
  { yaw: 32, lens: 'high_angle_overlook', size: 'wide', push: 0.07 }, { yaw: -4, lens: 'dutch_combat', size: 'full', push: 0.06 },
] as const;

export function bout(name: string, left: Side, right: Side, o: { x?: [number, number]; watch?: CastMember[]; stage?: Partial<Beat>; view?: number } = {}) {
  const view = o.view ?? 0; const f = clearFight(left, right, view); const { shoot } = fightCamera(name, [left.who, right.who], o.watch ?? [], view);
  const pos = { L: o.x?.[0] ?? 420, R: o.x?.[1] ?? 1180 }; let cam = 0; const both: CharacterId[] = [left.who, right.who];
  const side = (s: 'L' | 'R') => (s === 'L' ? left : right); const other = (s: 'L' | 'R') => (s === 'L' ? 'R' : 'L');
  /** Between two exchanges they circle back toward the middle of the floor, and out of each other's reach. */
  const breathe = () => {
    const gap = Math.max(610, pos.R - pos.L); let mid = (pos.L + pos.R) / 2; mid += Math.max(-420, Math.min(420, 800 - mid)) * (Math.abs(800 - mid) > 260 ? 1 : 0);
    pos.L = mid - Math.min(1000, gap) / 2; pos.R = mid + Math.min(1000, gap) / 2;
  };
  const stage = (m: More): Partial<Beat> => ({ ...o.stage, ...m.stage, ...(m.line && { line: m.line }) });
  const talk = (l: Line | undefined, min: number) => (l ? Math.max(min, (l.at ?? 0) + 1300 + l.tl.length * 62) : min);

  /** They look at each other across the ground that is about to matter. */
  const face = (m: More & { ms?: number; on?: 'L' | 'R' } = {}): Beat[] => {
    breathe();
    const ms = talk(m.line, m.ms ?? 5200); const who = m.on ? side(m.on).who : null; if (!who && cam % RIG.length === 1) cam++;
    return shoot({ duration: ms, ...stage(m), cast: [f.body('R', pos.R, [], m.R), f.body('L', pos.L, [], m.L)], cues: [{ at: 0, sfx: 'whoosh', gain: 0.2 }, { at: ms * 0.6, sfx: 'heartbeat', gain: 0.5 }, ...(m.cues ?? [])] },
      who ? [{ yaw: m.on === 'L' ? 26 : -26, lens: 'low_angle_hero', on: who, size: 'waist', push: 0.08 }] : [{ yaw: -18, lens: 'wide_establishing', on: both, size: 'vast', dy: -120, push: 0.08 }, { at: ms * 0.52, yaw: 30, lens: 'medium_two_shot', on: both, size: 'full', push: 0.1 }]);
  };

  /** An exchange. Each blow is finished before the next is begun. */
  const round = (told: Told[], m: More & { beat?: number } = {}): Beat[] => {
    breathe(); let t = 1050; const blows: Blow[] = []; const ends: number[] = []; const x: [number, number] = [pos.L, pos.R];
    told.forEach(([by, how, answer, weight], i) => {
      const s = by === 'L' ? 1 : -1; const d = other(by); const cut: Cut = how === 'kick' || how === 'shoulder' ? 'over' : how === 'leap' ? 'over' : how; const heavy = weight === 'heavy';
      if (i) t += heavy ? 1350 : answer === 'hit' ? 1250 : 1080;
      const at: [number, number] = answer === 'block' ? [pos[d] - s * side(d).reach, HEIGHT[cut]] : [pos[d] - s * 30, HEIGHT[cut]];
      const drive = heavy ? 130 : answer === 'block' ? 34 : answer === 'hit' ? 170 : answer === 'back' ? 140 : answer === 'slip' ? 40 : 0;
      blows.push({ t, by, cut, at, answer, drive, ...(how === 'kick' || how === 'shoulder' ? { with: how } : {}), ...(how === 'leap' && { leap: 250, air: 900 }), ...(heavy && { weight: 'heavy' as const }), ...(heavy && { vfx: [{ type: 'debris' as const, at: [at[0], 838] as [number, number], amount: 1 }, { type: 'ring' as const, at: [at[0], 838] as [number, number], amount: 0.8 }], scar: { type: 'crater' as const, at: [at[0], 0] as [number, number], size: 0.6 } }), ...(i === told.length - 1 && m.vfx && { vfx: m.vfx }) });
      const to = how === 'kick' || how === 'shoulder' ? pos[d] - s * 270 : at[0] - s * side(by).reach; pos[by] = to; pos[d] += s * drive; ends.push(t + (heavy ? 640 : 460));
      // Nobody is ever fought off the edge of the world.
      const mid = (pos.L + pos.R) / 2; if (mid > 2100 || mid < -500) throw new Error(`${name}: they have left the ground (${mid})`);
    });
    const dur = talk(m.line, t + 1500); const cuts = ends.slice(0, -1).filter((_, i) => i % 2 === 0 || told.length < 4);
    const take = f.flurry({ x, blows, dur, cues: m.cues, stage: stage(m), L: m.L, R: m.R });
    return shoot(take, [0, ...cuts].map((at) => ({ at, on: both, ...RIG[cam++ % RIG.length] })), true);
  };

  /** Somebody lets go of what they are. The other one has to live through it. */
  const surge = (by: 'L' | 'R', p: Power, m: More & { stands?: true } = {}): Beat[] => {
    breathe(); const me = side(by); const d = other(by); const foe = side(d); const s = by === 'L' ? 1 : -1; const rel = Math.max(2700, m.line ? (m.line.at ?? 0) + 700 + m.line.tl.length * 52 : 0); const dur = rel + 2500; const was = pos[d]; const gone = m.stands ? 60 : 210;
    const mine: PerformanceKey[] = [{ at: 0, pose: 'channel', dur: 900, ease: 'out' }, { at: rel - 700, pose: 'slashUp', expression: 'shout', dur: 420, ease: 'out' }, { at: rel - 90, pose: 'strikeAcross', dur: 90, ease: 'strike', blow: true, follow: 420 }, { at: rel + 900, pose: 'stance_low_guard', dur: 700, ease: 'inOut' }];
    const theirs: PerformanceKey[] = [{ at: 900, expression: 'shock', dur: 200 }, { at: rel - 60, pose: 'weapon_lock_brace', dur: 220, ease: 'out' }, { at: rel + 330, x: was + s * gone, expression: 'pain', dur: 820, ease: 'out', move: 'skid' }, { at: rel + 1500, pose: 'stance_low_guard', expression: 'angry', dur: 600 }];
    pos[d] += s * gone; const c = TINT[p]; if (cam % RIG.length === 0) cam++;
    return shoot({
      duration: dur, score: 'rise', ...stage(m), cast: [f.body(d, was, theirs, m[d]), f.body(by, pos[by], mine, { ...m[by] })],
      cues: [
        { at: 0, sfx: 'swell' }, ...power(me.who, p, 200, rel), { at: 700, sfx: 'rumble', tremor: { dur: rel - 700, power: 0.18 } },
        { at: rel - 90, sfx: ['slash', 'sting'], vfx: { type: 'smear', at: `${me.who}.chest`, blade: `${me.who}.tip`, style: me.trail, angle: s > 0 ? 0 : 180, sweep: s * 150, radius: 300, dur: 260 } },
        { at: rel, sfx: ['bigHit', p === 'wind' ? 'gale' : p === 'water' || p === 'ice' ? 'splash' : 'ignite'], shake: 'heavy', vfx: [{ type: 'wave', at: [pos[by] + s * 150, 830], angle: s > 0 ? 0 : 180, dur: 900, amount: 1.6, color: c }, { type: 'ring', at: [pos[by] + s * 120, 838], amount: 1.4, color: c }] },
        { at: rel + 330, sfx: ['clash', 'roar'], hitStop: 110, shake: 'cataclysm', kick: { angle: s > 0 ? 0 : 180, power: 0.8 }, vfx: [{ type: 'flare', at: `${foe.who}.chest`, dur: 260, amount: 0.5, color: c }, { type: 'debris', at: [was, 838], amount: 1.4 }, { type: 'dust', at: [was + s * gone, 840], amount: 1.2 }], scar: { type: 'crater', at: [was, 0], size: 0.9 } },
        ...(m.cues ?? []),
      ],
    }, [
      { yaw: s * 24, lens: 'low_angle_hero', on: me.who, size: 'waist', push: 0.12 },
      { at: Math.min(rel - 900, Math.max(1500, rel * 0.55)), yaw: -s * 10, lens: 'worm_eye_cathedral', on: both, size: 'vast', dy: -180, push: 0.08 },
      { at: rel - 200, yaw: -s * 34, lens: 'wide_establishing', on: both, size: 'wide', push: 0.06 },
    ]);
  };

  /** No sound, no colour, one step, one blow. Then everything at once. */
  const finish = (by: 'L' | 'R', m: More & { ends?: PoseId; cut?: Cut; tint?: Power; props?: CastMember['props'] } = {}): Beat[] => {
    breathe(); const me = side(by); const d = other(by); const s = by === 'L' ? 1 : -1; const was = pos[d]; const at: [number, number] = [was - s * 40, 440]; const to = at[0] - s * me.reach; const c = TINT[m.tint ?? 'eclipse']; const from = pos[by];
    pos[by] = to; pos[d] = was + s * 330; const quiet = m.line ? Math.max(2600, (m.line.at ?? 0) + 900 + m.line.tl.length * 56) : 2600;
    return [
      ...shoot({ duration: quiet, ambience: 'silence', score: null, drain: 0.9, ...stage(m), cast: [f.body(d, was, [], { pose: 'slashUp', expression: 'shout', ...m[d] }), f.body(by, from, [{ at: 0, pose: 'coil_anticipation', dur: 900, ease: 'out' }], { expression: 'cold', ...m[by] })], cues: [{ at: 200, sfx: 'hum', gain: 0.4, vfx: { type: 'bluevein', at: `${me.who}.chest`, dur: quiet, amount: 1 } }, { at: 700, sfx: 'heartbeat' }, { at: quiet - 500, sfx: 'heartbeat' }] },
        [{ yaw: s * 30, lens: 'extreme_closeup', on: me.who, size: 'bust', alone: true, push: 0.14 }]),
      ...shoot({
        duration: 6200, score: 'rise', ...o.stage, ...m.stage,
        cast: [
          f.body(d, was, [{ at: 640, pose: 'recoil_skid', expression: 'shock', x: was + s * 330, dur: 900, ease: 'out', move: 'skid' }, { at: 1700, pose: m.ends ?? 'kneel_exhausted', expression: 'pain', dur: 700, ease: 'inOut' }], { pose: 'slashUp', expression: 'shout', ...m[d] }),
          f.body(by, from, [{ at: 80, x: to, move: 'dash', dur: 430, ease: 'inOut' }, { at: 520, pose: m.cut === 'over' ? 'strikeAcross' : 'slash_followthrough', aim: { at, deg: s > 0 ? -30 : 210, on: 0.95 }, dur: 90, ease: 'strike', blow: true, follow: 420 }, { at: 2300, pose: 'idle_breathe', expression: 'cold', dur: 1200, ease: 'inOut' }], { pose: 'coil_anticipation', expression: 'shout', ...m[by] }),
        ],
        cues: [
          { at: 80, sfx: ['step', 'whoosh'], vfx: { type: 'kickup', at: `${me.who}.feet`, amount: 1.4, color: c } },
          { at: 520, sfx: 'slash', vfx: { type: 'smear', at: `${me.who}.chest`, blade: `${me.who}.tip`, style: me.trail, angle: s > 0 ? 0 : 180, sweep: -s * 160, radius: 300, dur: 280 } },
          { at: 612, sfx: ['clash', 'bigHit', 'shatter', 'sting'], flash: 'invert', hitStop: 130, shake: 'cataclysm', kick: { angle: s > 0 ? -10 : 190, power: 1 }, vfx: [{ type: 'impact', at, angle: s > 0 ? -10 : 190, amount: 0.7, dur: 95 }, { type: 'shards', at, amount: 1.5 }, { type: 'goldSparks', at, amount: 1.3 }, { type: 'ring', at: [at[0], 838], amount: 1.6, color: c }], scar: { type: 'crater', at: [was, 0], size: 1.1 } },
          { at: 1600, sfx: 'whoosh', gain: 0.6, vfx: { type: 'dust', at: [was + s * 330, 840], amount: 1.4 } }, { at: 3600, sfx: 'glint', gain: 0.4 }, ...(m.cues ?? []),
        ],
      }, [
        { yaw: 0, lens: 'medium_two_shot', on: both, size: 'full', push: 0.06 }, { at: 1350, yaw: -s * 34, lens: 'low_angle_hero', on: both, size: 'wide', push: 0.05 }, { at: 3300, yaw: s * 14, lens: 'high_angle_overlook', on: both, size: 'wide', push: 0.05 },
      ]),
    ];
  };
  const wrap = precisionFight(name, { whole: true, pace: 1, room: false });
  /** Where they are standing now, for whoever tells what comes after. */
  const at = (s: 'L' | 'R') => pos[s];
  return { face, round, surge, finish, wrap, at };
}
