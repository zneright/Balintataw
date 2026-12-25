import type { AcousticEnv, Beat, Bilingual, CastMember, CharacterId, Cue, Episode, Expression, InsertSpec, Line, PoseId, PropId, Scene, SpeakerId, VfxCue } from '../types/episode';
import { scenePlan, type ShotRest, type Size, type Spot } from './plan';

/**
 * TELL
 * Turns pages of the script into shots. A scene says where everybody stands and
 * what the light is; a line says who feels what. The lens is chosen from that:
 * who is speaking to whom, how strongly, and what the last shots were, so no two
 * neighbours frame the same thing the same way and nobody ever changes sides.
 */
type Script = Record<string, [who: string, tl: string, thought?: 1]>;
type Part = NonNullable<Parameters<ReturnType<typeof scenePlan>['shot']>[4][CharacterId]>;
export type Look = 'wide' | 'group' | 'two' | 'over' | 'bust' | 'face' | 'low' | 'high';
export interface Standing { at: Spot; props?: PropId[]; pose?: PoseId; face?: Expression; looks?: CharacterId; eyeGlow?: string; /** Height of the feet, for somebody off the ground. Forgotten when they next move. */ y?: number; /** A child, or a giant. */ scale?: number; /** An echo: half there. */ opacity?: number; /** At the table, or on their heels beside it: they do not get up to talk. */ seat?: 'sit' | 'heels' }
type Power = 'fire' | 'water' | 'ice' | 'wind' | 'eclipse' | 'rot' | 'sun' | 'seal';
export interface LineOpts {
  to?: CharacterId; look?: Look; power?: Power; cues?: Cue[]; ms?: number; at?: number; view?: number;
  /** Anything else about this shot. */
  rest?: ShotRest; cast?: Partial<Record<CharacterId, Part>>;
  /** Heard over a picture instead of a person. */
  insert?: InsertSpec; tl?: string; who?: string; id?: string; push?: number;
}
export type Step = { beats: (s: Stage) => Beat[] };
interface Stage { shot: ReturnType<typeof scenePlan>['shot']; put: (w: CharacterId, at: Spot) => void; where: Map<CharacterId, Spot>; o: SceneOpts; last: Look[]; spoke?: CharacterId; ep: string; feel: Map<CharacterId, Expression>; pose: Map<CharacterId, PoseId>; n: number }
export interface SceneOpts {
  id: string; title: Bilingual; card?: Scene['card']; backdrop: Scene['backdrop']; ambience: Scene['ambience']; ambient?: Scene['ambient']; light: Scene['light']; grade?: Beat['grade'];
  stand: Partial<Record<CharacterId, Standing>>; view?: number; env?: AcousticEnv; score?: Beat['score']; wind?: number;
  /** The scene opens on a line of its own; no look at the room first. */
  cold?: true;
}

/** Whose body and voice each name in the script has. */
export type Names = Record<string, [who: SpeakerId | null, as?: Bilingual]>;

const RGB: Record<Power, string> = { fire: '255,90,50', water: '110,170,255', ice: '180,226,255', wind: '92,240,218', eclipse: '255,206,110', rot: '120,210,60', sun: '255,214,120', seal: '190,140,255' };
/** What somebody's power does to the air around them while they speak. */
export const power = (w: CharacterId, p: Power, at = 300, dur = 3600): Cue[] => {
  const feet = `${w}.feet` as const; const hand = `${w}.hand` as const;
  const v: Record<Power, VfxCue[]> = {
    fire: [{ type: 'aura', at: feet, dur, amount: 0.7, color: RGB.fire }, { type: 'fire', at: hand, dur, amount: 0.5 }],
    water: [{ type: 'tide', at: feet, dur, amount: 0.8 }, { type: 'ripple', at: feet, dur: 1600, amount: 1 }],
    ice: [{ type: 'frostMist', at: feet, dur, amount: 1 }, { type: 'ripple', at: feet, dur: 1600, amount: 1, color: RGB.ice }],
    wind: [{ type: 'windring', at: feet, dur, amount: 0.9 }, { type: 'gale', dur, amount: 0.6 }],
    eclipse: [{ type: 'aura', at: feet, dur, amount: 0.7, color: RGB.eclipse }, { type: 'shadowSparks', at: hand, amount: 1.4 }, { type: 'mandala', at: feet, kingdom: 'eclipse', dur, amount: 0.7 }],
    rot: [{ type: 'aura', at: feet, dur, amount: 0.9, color: RGB.rot }, { type: 'fire', at: hand, dur, amount: 0.7, color: '110,190,50' }],
    sun: [{ type: 'solar', at: feet, dur, amount: 1 }, { type: 'goldSparks', at: hand, amount: 1 }],
    seal: [{ type: 'mandala', at: feet, kingdom: 'eclipse', dur, amount: 1 }, { type: 'rune', at: feet, dur, amount: 1 }],
  };
  return [{ at, sfx: p === 'fire' || p === 'rot' || p === 'sun' ? 'ignite' : p === 'wind' ? 'gale' : p === 'eclipse' || p === 'seal' ? 'hum' : 'freeze', gain: 0.55, vfx: v[p] }];
};

/** What somebody at table does instead of standing up to do it. */
const seated = (pose: PoseId | undefined, seat: 'sit' | 'heels'): PoseId => {
  if (pose && /^(sit|heels)/.test(pose)) return pose;
  const gives = /^(offer|reach|point|touch|command)/.test(pose ?? ''); return seat === 'sit' ? (gives ? 'sitOffer' : 'sitTable') : gives ? 'heelsOffer' : 'heelsTable';
};
const LOW = /^(sit|heels|kneel|bestowKneel|lounge|fallen|crouch)/;
const STRONG = new Set<Expression>(['shout', 'angry']);
const clampView = (v: number) => Math.max(-64, Math.min(64, v));

export function teller(ep: string, script: Script, names: Names) {
  const say = (s: Stage, key: string, en: string, note: string, o: LineOpts) => {
    const row = script[key]; if (!row && !o.tl) throw new Error(`${ep}: no line ${key} in the script`);
    const name = o.who ?? row[0]; const cast = names[name]; if (!cast) throw new Error(`${ep}: nobody plays ${name}`);
    const [who, as] = cast; const inner = !!row?.[2] && !o.tl; const tl = o.tl ?? row[1];
    const [p, l] = key.split('.');
    return { who, tl, inner, line: { lineId: o.id ?? `${ep}_p${p}_${(l ?? '1').padStart(2, '0')}_${who ?? 'narrator'}`, ...(who && { speaker: who }), ...(as && { as }), acousticEnv: inner ? ('whisper_mind' as const) : who ? s.o.env ?? 'open_sky' : ('open_sky' as const), vaDirection: note, ...(inner && { style: 'thought' as const }), tl, en, at: o.at ?? 550 as const } };
  };
  const long = (tl: string, at: number) => at + 1500 + tl.length * 64;
  /** Everybody the shot is about, as they are now. */
  const part = (s: Stage, w: CharacterId, extra: Part = {}): Part => { const st = s.o.stand[w]; return { ...(st?.props && { props: st.props }), ...(st?.eyeGlow && { eyeGlow: st.eyeGlow }), ...(st?.opacity !== undefined && { opacity: st.opacity }), ...(st?.y !== undefined && { y: st.y }), ...(st?.scale && { scale: st.scale }), pose: s.pose.get(w) ?? 'idle_breathe', expression: s.feel.get(w) ?? 'neutral', ...extra }; };
  const people = (s: Stage) => [...s.where.keys()];
  const centre = (s: Stage) => people(s).reduce((a, w) => a + s.where.get(w)![0], 0) / Math.max(1, people(s).length);

  /** Turn until the listener is near the lens with their back to it, and the speaker is past their shoulder. */
  const past = (s: Stage, who: CharacterId, to: CharacterId, base: number) => {
    const [ax, az] = s.where.get(who)!; const [bx, bz] = s.where.get(to)!; const dx = ax - bx; const dz = az - bz; const L = Math.hypot(dx, dz) || 1;
    const side = (v: number) => { const a = (v / 180) * Math.PI; return [(dx * Math.cos(a) - dz * Math.sin(a)) / L, (dx * Math.sin(a) + dz * Math.cos(a)) / L]; };
    const [sx] = side(base); let best = base; let score = 9;
    for (let v = -64; v <= 64; v += 4) { const [x, z] = side(v); if (x * sx <= 0.35) continue; const q = Math.abs(z - 0.66); if (q < score) { score = q; best = v; } }
    return best;
  };

  const line = (key: string, face: Expression, pose: PoseId, en: string, note: string, o: LineOpts = {}): Step => ({ beats: (s) => {
    const { who, tl, inner, line: spoken } = say(s, key, en, note, o); const at = spoken.at; const duration = o.ms ?? long(tl, at); const base = s.o.view ?? 0; const cues = o.cues ?? [];
    if (o.insert) return [{ duration, insert: o.insert, line: spoken, cues }];
    const seen = who && s.where.has(who as CharacterId) ? (who as CharacterId) : null;
    if (!seen) {
      // A voice from above it all: the place, slowly.
      const all = people(s); s.last.push('wide');
      if (!all.length) return [{ duration, cameraAngle: 'wide_establishing', view: base, line: spoken, cues, camera: { from: { x: 800, y: 360, zoom: 1.24 }, to: { y: 440, zoom: 1.02 }, ease: 'inOut' }, ...o.rest } as Beat];
      const k = s.n++ % 2;
      return [s.shot(k ? 'high_angle_overlook' : 'wide_establishing', base + (k ? -18 : 10), o.to ?? all, 'wide', { ...Object.fromEntries(all.map((w) => [w, part(s, w)])), ...o.cast }, { line: spoken, duration, cues, push: o.push ?? 0.14, sweep: [-4, 4], ...o.rest })];
    }
    const to = o.to ?? (s.spoke && s.spoke !== seen && s.where.has(s.spoke) ? s.spoke : people(s).filter((w) => w !== seen).sort((a, b) => Math.abs(s.where.get(a)![0] - s.where.get(seen)![0]) - Math.abs(s.where.get(b)![0] - s.where.get(seen)![0]))[0]);
    // How it is seen.
    const before = s.last[s.last.length - 1]; const again = s.spoke === seen; const near = to && Math.hypot(s.where.get(to)![0] - s.where.get(seen)![0], s.where.get(to)![1] - s.where.get(seen)![1]) < 900;
    const order: Look[] = inner ? ['face', 'bust'] : STRONG.has(face) ? ['low', 'over', 'bust', 'two'] : again ? ['bust', 'high', 'two', 'over'] : [['over', 'two', 'bust', 'over', 'low', 'group'], ['two', 'bust', 'over', 'group', 'bust', 'over']][s.n % 2] as Look[];
    let look = o.look ?? order.find((q, i) => q !== before && i >= (s.n % 3 === 2 ? 1 : 0) && q !== s.last[s.last.length - 2] && (to && near ? true : !['over', 'two'].includes(q))) ?? (before === 'bust' ? 'low' : 'bust');
    if (look === 'group' && people(s).length < 3) look = 'two'; if ((look === 'two' || look === 'over') && !to) look = 'bust';
    const down = LOW.test(s.pose.get(seen) ?? ''); const act: PoseId = down && !LOW.test(pose) ? s.pose.get(seen)! : pose;
    if (look === 'low' && down) look = 'bust';
    const sgn = to ? Math.sign(s.where.get(to)![0] - s.where.get(seen)![0]) || 1 : s.n % 2 ? 1 : -1;
    const solo = look === 'bust' || look === 'face';
    const me = part(s, seen, { ...(to && !solo ? { looks: to } : to ? { turn: sgn * 0.5 } : { turn: sgn * 0.35 }), keys: [{ at: Math.max(150, at - 250), expression: face, pose: act, dur: 650 }] });
    const them = to ? part(s, to, { looks: seen }) : undefined; const swing = (s.n % 2 ? 1 : -1) * 22;
    const V: Record<Look, [Parameters<Stage['shot']>[0], number, CharacterId | CharacterId[], Size]> = {
      wide: ['wide_establishing', base, people(s), 'wide'], group: ['medium_two_shot', base + swing * 0.6, people(s), 'full'], two: ['medium_two_shot', base + swing, to ? [seen, to] : seen, s.n % 3 ? 'waist' : 'full'],
      over: [sgn > 0 ? 'over_shoulder_right' : 'over_shoulder_left', to ? past(s, seen, to, base) : base, seen, 'waist'], bust: ['extreme_closeup', base + sgn * (s.n % 2 ? 42 : 24), seen, 'bust'], face: ['extreme_closeup', base + sgn * 10, seen, 'face'],
      low: ['low_angle_hero', base + sgn * 26, seen, 'waist'], high: ['high_angle_overlook', base - sgn * 20, to ? [seen, to] : seen, 'full'],
    };
    const [angle, v, on, size] = V[look]; const alone = look === 'bust' || look === 'face';
    const cast: Partial<Record<CharacterId, Part>> = { [seen]: me, ...(!alone && to && { [to]: them }), ...(look === 'group' && Object.fromEntries(people(s).filter((w) => w !== seen && w !== to).map((w) => [w, part(s, w, { looks: seen })]))) };
    for (const [w, extra] of Object.entries(o.cast ?? {}) as [CharacterId, Part][]) cast[w] = { ...(cast[w] ?? part(s, w)), ...extra };
    s.feel.set(seen, face); s.last.push(look); s.spoke = seen; s.n++;
    return [s.shot(angle, clampView(o.view ?? v), on, size, cast, { line: spoken, duration, push: o.push ?? (alone ? 0.09 : 0.06), ...(look === 'bust' && { zoom: 0.86, dy: -34 }), ...(look === 'low' && { zoom: 0.94, dy: -16 }), cues: [...(o.power ? power(seen, o.power, at) : []), ...cues], ...(look === 'low' && { sweep: [-5, 5] as [number, number] }), ...o.rest })];
  } });

  /** Something done, not said. `cast` moves people: `to` walks them, and they stay where they stop. */
  const act = (ms: number, on: CharacterId | CharacterId[], size: Size, angle: Parameters<Stage['shot']>[0], cast: Partial<Record<CharacterId, Part>>, o: ShotRest & { view?: number } = {}): Step => ({ beats: (s) => {
    const { view, ...rest } = o; const all: typeof cast = {};
    for (const [w, p] of Object.entries(cast) as [CharacterId, Part][]) {
      if (!s.where.has(w) && !p.at) throw new Error(`${ep} ${s.o.id}: ${w} is not here`);
      if (p.at) { s.where.set(w, p.at); s.put(w, p.at); }
      if (p.props && s.o.stand[w]) s.o.stand[w] = { ...s.o.stand[w]!, props: p.props as PropId[] }; else if (!s.o.stand[w]) s.o.stand[w] = { at: p.at!, props: p.props as PropId[] };
      all[w] = part(s, w, p);
    }
    const high = Math.max(0, ...Object.values(cast).flatMap((p) => (p?.keys ?? []).map((k) => k.leap ?? 0)));
    const b = s.shot(angle, (s.o.view ?? 0) + (view ?? 0), on, size, all, { duration: ms, ...(rest.combat && rest.room === undefined && { room: 0.84 }), ...(high > 0 ? { ...rest, zoom: (rest.zoom ?? 1) * 0.86, dy: (rest.dy ?? 0) - high * 0.4 } : rest) });
    for (const [w, p] of Object.entries(cast) as [CharacterId, Part][]) {
      for (const k of p.keys ?? []) { if (k.to) s.where.set(w, k.to); if (k.expression) s.feel.set(w, k.expression); if (k.pose) { if (LOW.test(k.pose)) s.pose.set(w, k.pose); else s.pose.delete(w); } }
      if (p.pose && LOW.test(p.pose) && !(p.keys ?? []).some((k) => k.pose)) s.pose.set(w, p.pose);
      if ((p.keys ?? []).some((k) => k.y !== undefined) && s.o.stand[w]) delete s.o.stand[w]!.y;
      if (p.leaves) s.where.delete(w);
    }
    s.last.push('group'); s.n++;
    return [b];
  } });
  const see = (insert: InsertSpec, ms: number, cues: Cue[] = [], rest: Partial<Beat> = {}): Step => ({ beats: () => [{ duration: ms, insert, cues, ...rest }] });
  const run = (beats: Beat[]): Step => ({ beats: (s) => { s.last.push('group'); s.spoke = undefined; return beats; } });
  /** They are somewhere else now, or wearing something else: after a fight. */
  const now = (who: CharacterId, st: Partial<Standing>): Step => ({ beats: (s) => { s.o.stand[who] = { ...(s.o.stand[who] ?? { at: st.at! }), ...st } as Standing; if (st.at) { s.where.set(who, st.at); s.put(who, st.at); } if (st.pose) s.pose.set(who, st.pose); else s.pose.delete(who); if (st.face) s.feel.set(who, st.face); return []; } });

  const scene = (o0: SceneOpts, steps: Step[]): Scene => {
    const o = { ...o0, stand: { ...o0.stand } }; const crew = Object.entries(o.stand) as [CharacterId, Standing][];
    const present = Object.fromEntries(crew.map(([w, st]) => [w, { props: st.props, ...(st.y !== undefined && { y: st.y }), ...(st.scale && { scale: st.scale }), pose: st.seat ? seated(st.pose, st.seat) : st.pose ?? 'idle_breathe', expression: st.face ?? 'neutral' }]));
    const plan = scenePlan(Object.fromEntries(crew.map(([w, st]) => [w, st.at])), present);
    // Whoever has a seat is filmed at the height they sit at.
    const shot: typeof plan.shot = (angle, view, on, size, cast, rest) => plan.shot(angle, view, on, size, Object.fromEntries((Object.entries(cast) as [CharacterId, Part][]).map(([w, m]) => {
      const seat = o.stand[w]?.seat; return [w, seat ? { ...m, pose: seated(m.pose, seat), ...(m.keys && { keys: m.keys.map((k) => (k.pose ? { ...k, pose: seated(k.pose, seat) } : k)) }) } : m];
    })), rest);
    const s: Stage = { shot, put: plan.put, where: new Map(crew.map(([w, st]) => [w, st.at])), o, last: [], ep, feel: new Map(crew.map(([w, st]) => [w, st.face ?? 'neutral'])), pose: new Map(crew.flatMap(([w, st]) => (st.pose ? [[w, st.pose] as const] : []))), n: o.id.length };
    const mid = centre(s);
    const open: Beat[] = o.cold || !crew.length ? [] : [shot('wide_establishing', (o.view ?? 0) + (s.n % 2 ? 12 : -12), crew.map(([w]) => w), 'wide', Object.fromEntries(crew.map(([w, st]) => [w, part(s, w, st.looks ? { looks: st.looks } : { turn: st.at[0] < mid ? 0.4 : -0.4 })])), { duration: 4200, push: 0.12, dy: -20 })];
    const beats = [...open, ...steps.flatMap((q) => q.beats(s))].map((b): Beat => (b.card || b.insert ? b : { ...b, ...(o.grade && b.grade === undefined && { grade: o.grade }), ...(o.wind && b.wind === undefined && { wind: o.wind }) }));
    for (const b of beats) for (const m of b.cast ?? []) {
      const st = o.stand[m.who]; if (st?.opacity !== undefined && m.opacity === undefined) m.opacity = st.opacity;
      if (m.scale !== undefined && st?.scale && !m.beast) m.small = true;
      const seat = st?.seat; if (!seat) continue;
      m.pose = seated(m.pose, seat); m.keys = m.keys?.map((k) => (k.pose ? { ...k, pose: seated(k.pose, seat) } : k));
    }
    const first = beats.findIndex((b) => !b.card);
    if (o.score !== undefined && first >= 0) beats[first] = { ...beats[first], score: o.score };
    return { id: o.id, title: o.title, ...(o.card && { card: o.card }), backdrop: o.backdrop, ambience: o.ambience, ...(o.ambient && { ambient: o.ambient }), light: o.light, beats: beats.map((b) => ({ ...b, locationId: b.locationId ?? o.backdrop.id, cameraAngle: b.cameraAngle ?? 'extreme_closeup' })) };
  };
  /** The words alone, for a fight to carry. */
  const words = (key: string, en: string, note: string, at = 500, env: AcousticEnv = 'open_sky'): Line => {
    const row = script[key]; if (!row) throw new Error(`${ep}: no line ${key}`); const [who, as] = names[row[0]]; const [p, l] = key.split('.');
    return { lineId: `${ep}_p${p}_${l.padStart(2, '0')}_${who ?? 'narrator'}`, ...(who && { speaker: who }), ...(as && { as }), acousticEnv: row[2] ? 'whisper_mind' : env, vaDirection: note, ...(row[2] && { style: 'thought' as const }), tl: row[1], en, at };
  };
  /**
   * A page written the short way, one line to a line:
   *   112.3 angry/point >dayaw @low !fire | What it means in English. | How it is said.
   * Face first; pose, listener, look, power and the note only where they matter.
   */
  const HOW: Record<Expression, [PoseId, string][]> = {
    neutral: [['idle_breathe', 'Even, clear, nothing hidden in it.'], ['offer', 'Laying it out for the others.']], cold: [['idle_breathe', 'Low and certain. No wasted breath.'], ['crossed', 'Flat, measuring every word.']],
    angry: [['point', 'Anger held just under the voice.'], ['idle_breathe', 'Through the teeth.']], shout: [['command', 'At full voice, from the chest.'], ['point', 'Shouted over everything else.']], shock: [['idle_breathe', 'The breath goes in before the words.'], ['recoil', 'Caught completely off guard.']],
    sad: [['clutch', 'Quiet. It costs something to say.'], ['idle_breathe', 'The strength has gone out of it.']], warm: [['idle_breathe', 'Gentle, and meant.'], ['offer', 'With half a smile in the voice.']], smirk: [['crossed', 'Amused, a little dangerous.'], ['idle_breathe', 'Bright and quick.']],
    pain: [['clutch', 'Forced out past the pain.'], ['kneel_exhausted', 'Barely any air left.']], closed: [['idle_breathe', 'Eyes shut, listening inward.'], ['clutch', 'Almost a prayer.']],
  };
  let told = 0;
  const pages = (text: string, all: LineOpts = {}): Step[] => text.split('\n').map((q) => q.trim()).filter(Boolean).map((q) => {
    // `+216.51 Kaelen warm/kneel >lira @two | Tagalog | English | note`: a line of our own, between the ones in the script.
    const own = q[0] === '+'; const cells = q.split('|').map((v) => v.trim()); const own0 = own ? cells[0].slice(1).split(/\s+/) : [];
    const [head, en, note] = own ? [[own0[0], ...own0.slice(2)].join(' '), cells[2], cells[3]] : cells; const [key, how, ...marks] = head.split(/\s+/); const [face, pose] = how.split('/') as [Expression, PoseId | undefined];
    if (!HOW[face]) throw new Error(`${ep} ${key}: no face called ${how}`); if (!en) throw new Error(`${ep} ${key}: nothing in English`);
    const [act0, note0] = HOW[face][told++ % 2]; const o: LineOpts = { ...all, ...(own && { who: own0[1], tl: cells[1] }) };
    for (const m of marks) { if (m[0] === '>') o.to = m.slice(1) as CharacterId; else if (m[0] === '@') o.look = m.slice(1) as Look; else if (m[0] === '!') o.power = m.slice(1) as Power; else throw new Error(`${ep} ${key}: what is ${m}?`); }
    return line(key, face, pose ?? act0, en, note || note0, o);
  });
  /** In the middle of a fight: somebody who is only watching. */
  const aside = (key: string, who: CharacterId, face: Expression, en: string, note: string, props: PropId[] = [], rest: Partial<Beat> = {}): Beat[] => { const l = words(key, en, note, 400); return [{ cameraAngle: 'extreme_closeup', duration: long(l.tl, 400), camera: { from: { x: 800, y: 330, zoom: 1.62 }, to: { zoom: 1.78 }, ease: 'linear' }, cast: [{ who, x: 800, props, pose: 'idle_breathe', expression: face, turn: 0.35 }], line: l, ...rest }]; };
  return { line, act, see, run, now, scene, words, pages, aside };
}
export type Member = CastMember; export type Told = Episode;
