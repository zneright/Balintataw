import { circle, direct } from './direct';
import { FLOOR, LENSES, PIVOT, framing } from '../engine/CameraStage';
import type { AcousticEnv, Beat, CastMember, CharacterId, Episode, Expression, PoseId, Scene } from '../types/episode';
import { POSES } from '../rigs/poses';
import { TALL, scenePlan, type Spot } from './plan';

/**
 * WEAVE
 * Two things done to every episode as it is loaded, so the shots read as one place and one evening:
 *
 * 1. Room memory. Somebody the lens can see is in the picture. A person who was standing in the room
 *    one shot ago is drawn where they were left, until they walk out, a fight starts or the place changes.
 * 2. Moments. Extra conversations, written in `moments.ts` as lines only. They are staged from where
 *    everyone really is at that point of the scene, so nobody changes sides to have them.
 */

/** Monsters, squads and the court come in numbers, and are placed by hand. */
const PEOPLE = new Set<CharacterId>(['kaelen', 'daki', 'lira', 'tala', 'alab', 'soren', 'vane', 'kaelenKid', 'sorenKid', 'zephyr', 'arkitekto', 'mayari', 'dayaw', 'lakan', 'hiraya', 'amihan', 'magiting', 'bato', 'alonzo', 'lawin', 'malakor', 'bagwis', 'reyna', 'gubat', 'kapitan']);
/** Lenses that are about one thing. Whoever else is there is outside the frame on purpose. */
const CLOSE = new Set<string>(['extreme_closeup', 'macro_footwork', 'manga_eye_cutin', 'clash_lock_closeup', 'over_shoulder_left', 'over_shoulder_right', 'split_level_vertical', 'whip_pan_dash', 'z_depth_rush']);

interface Left { spot: Spot; was: CastMember }
type Room = Map<CharacterId, Left>;
const turned = ([x, z]: Spot, deg: number): Spot => { const a = (deg / 180) * Math.PI; return [PIVOT + (x - PIVOT) * Math.cos(a) - z * Math.sin(a), (x - PIVOT) * Math.sin(a) + z * Math.cos(a)]; };
const camOf = (b: Beat, end: boolean) => { const c = b.camera ?? framing(b.cameraAngle)!; const from = { x: 800, y: 450, zoom: 1, ...c.from }; return end ? { ...from, ...c.to } : from; };
const lensOf = (b: Beat) => LENSES[b.cameraAngle ?? 'medium_two_shot'];

/** Where each person stands once the shot is over, in the room's own directions. */
function leave(room: Room, b: Beat) {
  const { D } = lensOf(b); const cam = camOf(b, true);
  for (const m of b.cast ?? []) {
    if (!PEOPLE.has(m.who) || m.key) continue;
    const now = (m.keys ?? []).reduce<CastMember>((q, k) => ({ ...q, ...(k.x !== undefined && { x: k.x }), ...(k.z !== undefined && { z: k.z }), ...(k.y !== undefined && { y: k.y }), ...(k.scale !== undefined && { scale: k.scale }), ...(k.opacity !== undefined && { opacity: k.opacity }), ...(k.pose && { pose: k.pose }), ...(k.expression && { expression: k.expression }) }), m);
    const k = now.scale ?? 1;
    const z = now.z ?? (k < 1 ? D / Math.max(0.3, k) - D : 0);
    const x = now.z === undefined && k < 1 ? cam.x + (now.x - cam.x) / k : now.x;
    const off = Math.abs((x - cam.x) * (D / (D + z)) * cam.zoom) > 860;
    if (now.opacity === 0 || off || m.silhouette || m.blur || m.stands === false || (now.y ?? FLOOR) < 500) { room.delete(m.who); continue; }
    room.set(m.who, { spot: turned([x, z], -(b.view ?? 0)), was: now });
  }
}

const place = (s: Scene, b: Beat) => b.locationId ?? s.backdrop.id;
/** What somebody settles into when the lens has moved on from them. */
const settled = (p?: PoseId): PoseId => (p && /^sit./.test(p) ? 'sitTable' : p && /^heels./.test(p) ? 'heelsTable' : p && ['kneel', 'kneel_exhausted', 'sit', 'heels', 'rest', 'crouch', 'fallen', 'curled', 'crossed', 'command', 'loom', 'lounge', 'throne', 'sitTable', 'heelsTable'].includes(p) ? p : 'idle_breathe');
const quiet = ({ who, props, pose, expression, eyeGlow, rim }: CastMember): Omit<CastMember, 'x'> => ({ who, ...(props && { props }), ...(eyeGlow && { eyeGlow }), ...(rim && { rim }), pose: settled(pose), expression: expression === 'shout' ? 'angry' : expression });

function remember(scene: Scene): Beat[] {
  let room: Room = new Map(); let key = '';
  return scene.beats.map((b): Beat => {
    if (b.card || b.insert || !b.cast?.length) return b;
    if (place(scene, b) !== key) { room = new Map(); key = place(scene, b); }
    if (b.combat) { room = new Map(); return b; }
    let out = b;
    const cam = camOf(b, false);
    if (!b.planned && !CLOSE.has(b.cameraAngle ?? 'extreme_closeup') && (b.cast.length > 1 || cam.zoom < 1.35)) {
      const { D } = lensOf(b); const more: CastMember[] = [];
      for (const [who, { spot, was }] of room) {
        if (b.cast.some((m) => m.who === who)) continue;
        const [x, z0] = turned(spot, b.view ?? 0);
        if (z0 < -D * 0.08) continue;
        // Nobody who was not written into the shot stands in front of it.
        const z = Math.max(90, z0); const k = D / (D + z);
        const px = (x - cam.x) * k * cam.zoom;
        if (Math.abs(px) > 700 || b.cast.some((m) => Math.abs((m.x - cam.x) * cam.zoom - px) < 150)) continue;
        const face = b.cast[0];
        more.push({ ...quiet(was), x, z, turn: Math.sign(face.x - x || 1) * 0.6 });
      }
      if (more.length) out = { ...b, cast: [...more, ...b.cast] };
    }
    leave(room, out);
    return out;
  });
}

/** One line of a moment: who, to whom, how it is played, what is said, and the note for the voice. */
export type Said = [who: CharacterId, to: CharacterId, face: Expression, pose: PoseId, tl: string, en: string, note: string];
export interface Moment {
  /** The line it follows; `before:` and the line it leads up to; or `open:`, `start:` or `end:` and the id of a scene. `open:` comes before anything has happened there. */
  after: string;
  said: Said[];
  /** A silent last look, on this person. */
  hold?: [who: CharacterId, face: Expression, ms?: number];
  as?: Partial<Record<CharacterId, { tl: string; en: string }>>;
  score?: Beat['score'];
  /** `open:` only: where they are found, left to right. */
  stand?: Partial<Record<CharacterId, Spot>>;
  /** Back where the scene itself is, when the shot before was a memory or somewhere else. */
  home?: true;
  /** What they are wearing or carrying by now, when the shot before does not show it. */
  wear?: Partial<Record<CharacterId, CastMember['props']>>;
  /** What has changed in the place since the shot it is staged from. */
  set?: Beat['backdrop'];
  /** `open:` only: which way the lens looks. */
  view?: number;
  /** Sounds and light under the first shot of it. */
  cues?: Beat['cues'];
}
const ENV: Partial<Record<string, AcousticEnv>> = { black_cinder_forge: 'forge', tala_forge_quarters: 'forge', basalt_quartz_mines: 'cavern', chrono_seal_abyss: 'cavern', eclipse_shrine_hall: 'cavern', eclipse_altar_sanctum: 'cavern', collapsing_shrine_inferno: 'cavern', purge_catacombs: 'cavern', silver_blood_loom_chamber: 'cavern', moon_cistern_sanctuary: 'cavern', architect_under_roots: 'cavern', pale_scale_flagship_brig: 'cavern', emerald_council_hollow: 'cavern', world_tree_sanctum: 'cavern' };
/** A door that swung open in the last shot is open in this one. */
const done = (d: Beat['backdrop']): Beat['backdrop'] => d && Object.fromEntries(Object.entries(d).map(([k, v]) => [k, /At$/.test(k) && typeof v === 'number' && v > 0 ? -1 : v]));

function stageMoment(ep: string, n: number, m: Moment, scene: Scene, before: Beat[]): Beat[] {
  const names = [...new Set(m.said.flatMap(([who, to]) => [who, to]))];
  const seen = [...before].reverse().filter((b) => b.cast?.length && !b.insert && !b.card && (!m.home || place(scene, b) === scene.backdrop.id));
  const near = seen.find((b) => names.some((w) => b.cast!.some((c) => c.who === w))) ?? seen[0];
  if (!near && !m.stand) throw new Error(`${ep} moment ${n + 1} (${m.after}): nobody is there yet`);
  const here = near ? place(scene, near) : scene.backdrop.id; const view = near?.view ?? m.view ?? 0;
  const room: Room = new Map();
  for (const b of before) if (b.cast?.length && !b.insert && !b.card && place(scene, b) === here) leave(room, b);
  // Nobody has been seen yet: they are found where the moment says, carrying what they will be carrying.
  for (const [w, spot] of Object.entries(near ? {} : m.stand ?? {}) as [CharacterId, Spot][]) {
    const later = scene.beats.flatMap((b) => b.cast ?? []).find((c) => c.who === w);
    room.set(w, { spot, was: { who: w, x: spot[0], ...(later?.props && { props: later.props }) } });
  }
  // Seen from this side of the room, left to right, with room to breathe between them.
  const at = names.map((w, i) => { const r = room.get(w); const [x, z] = r ? turned(r.spot, view) : [560 + i * 420, 60]; return { w, x: Math.min(1500, Math.max(100, x)), z: Math.min(260, Math.max(0, z)) }; }).sort((a, b) => a.x - b.x);
  for (let i = 1; i < at.length; i++) at[i].x = Math.min(at[i - 1].x + 560, Math.max(at[i].x, at[i - 1].x + 380));
  const mid = at.reduce((a, q) => a + q.x, 0) / at.length; for (const q of at) q.x += 800 - mid;
  const plan = scenePlan(Object.fromEntries(at.map((q) => [q.w, turned([q.x, q.z], -view)])));
  const part = (w: CharacterId) => { const was = room.get(w)?.was; const props = m.wear?.[w] ?? was?.props; return { ...(props && { props }), ...(was?.eyeGlow && { eyeGlow: was.eyeGlow }) }; };
  const base: Partial<Beat> = !near ? { locationId: here } : { locationId: here, backdrop: { ...done(near.backdrop), ...m.set } as Beat['backdrop'], light: near.light, grade: near.grade, ambient: near.ambient, ambience: near.ambience, ...(typeof near.wet === 'number' && { wet: near.wet }), ...(near.wind && { wind: near.wind }) };
  /** Whoever is sitting or down on one knee talks from there. */
  const LOW = /^(sit|heels|kneel|lounge|fallen|crouch)/;
  // And whoever goes down on a knee for one line of it is there for all of it: nobody bobs up and down between shots.
  const down = new Map(names.map((w) => { const p = settled(room.get(w)?.was.pose); const q = LOW.test(p) ? p : m.said.find((l) => l[0] === w && LOW.test(l[3]))?.[3]; return [w, q === 'fallen' ? 'kneel_exhausted' : q] as const; }));
  const env = ENV[here] ?? 'open_sky';
  const face = new Map<CharacterId, Expression>(names.map((w) => [w, 'neutral']));
  const side = (w: CharacterId) => (at.findIndex((q) => q.w === w) < at.length / 2 ? 1 : -1);
  const out = m.said.map(([who, to, mood, pose, tl, en, note], i): Beat => {
    const both = i % 3 === 0 && to !== who; const listening = names.filter((w) => w !== who);
    /** A note that opens with THOUGHT is heard inside the head: nobody's mouth moves. */
    const inner = note.startsWith('THOUGHT');
    const line = { lineId: `${ep}_x${String(n + 1).padStart(2, '0')}_${who}_${String(i + 1).padStart(2, '0')}`, speaker: who, acousticEnv: inner ? ('whisper_mind' as const) : env, vaDirection: note.replace(/^THOUGHT\.? ?/, ''), ...(inner && { style: 'thought' as const }), tl, en, at: i ? 550 : 1000, ...(m.as?.[who] && { as: m.as[who] }) };
    const cast = {
      [who]: { ...part(who), pose: down.get(who) ?? ('idle_breathe' as PoseId), expression: face.get(who), ...(to === who ? { turn: side(who) * 0.35 } : { looks: to }), keys: [{ at: 350, expression: mood, ...(!down.get(who) && { pose }), dur: 700 }] },
      ...(both && Object.fromEntries(listening.map((w) => [w, { ...part(w), pose: down.get(w) ?? ('idle_breathe' as PoseId), expression: face.get(w), looks: who }]))),
    };
    face.set(who, mood);
    return plan.shot(both ? 'medium_two_shot' : 'extreme_closeup', view + (both ? (i % 2 ? -14 : 12) : side(who) * (i % 2 ? 24 : 34)), both ? [who, to] : who, both ? (names.length > 2 || i ? 'full' : 'waist') : 'bust', cast, {
      ...base, line, duration: (i ? 550 : 1000) + 1500 + tl.length * 66, push: both ? 0.06 : 0.09, ...(i === 0 && m.score !== undefined && { score: m.score }), ...(i === 0 && m.cues && { cues: m.cues }),
    });
  });
  // First the place, and how small they are in it.
  if (!near) out.unshift(plan.shot('wide_establishing', view, names, 'wide', Object.fromEntries(names.map((w) => [w, { ...part(w), pose: 'idle_breathe' as PoseId, expression: 'neutral' as Expression, turn: side(w) * 0.5 }])), { ...base, duration: 4600, push: 0.1, ...(m.score !== undefined && { score: m.score }) }));
  if (m.hold) {
    const [who, mood, ms = 3800] = m.hold;
    out.push(plan.shot('extreme_closeup', view - side(who) * 12, who, 'bust', { [who]: { ...part(who), pose: down.get(who) ?? 'idle_breathe', expression: face.get(who) ?? 'neutral', turn: side(who) * 0.4, keys: [{ at: 1100, expression: mood, look: side(who) * 0.4, dur: 800 }] } }, { ...base, duration: ms, push: 0.12 }));
  }
  return out;
}

/** Nobody who is standing in a talking shot has the top of their head cut away by the frame: the lens rises just enough. */
function headroom(b: Beat): Beat {
  if (b.combat || b.planned || !b.camera || !b.cast?.length) return b;
  const { from, to } = b.camera; const a = { x: 800, y: 450, zoom: 1, ...from }; const z = { ...a, ...to };
  const rise = (c: typeof a) => {
    let up = 0;
    for (const m of b.cast!) {
      const k = m.scale ?? 1; const x = m.x ?? 800;
      if (k > 1.3 || m.away || m.tilt || m.beast || /^(lounge|fall|freefall|zero_g|fallen|midair|dive|swing|curled|slide)/.test(m.pose ?? '') || Math.abs(x - c.x) * c.zoom > 740 || (m.keys ?? []).some((q) => q.leap || q.y !== undefined || q.z !== undefined)) continue;
      const poses = [m.pose ?? 'idle', ...(m.keys ?? []).flatMap((q) => (q.pose ? [q.pose] : []))] as PoseId[];
      const low = Math.min(...poses.map((p) => POSES[p].dy));
      const top = (m.y ?? 850) - 806 * (TALL[m.who] ?? 1) * k + low * k;
      up = Math.min(up, top - (c.y - 450 / c.zoom));
    }
    return up < -14 ? Math.max(-170, up) : 0;
  };
  const first = rise(a); const last = rise(z);
  return first || last ? { ...b, camera: { ...b.camera, from: { ...from, y: a.y + first }, to: { ...to, y: z.y + last } } } : b;
}

export function weave(id: string, episode: Episode, moments: Moment[] = []): Episode {
  const scenes = episode.scenes.map((s) => ({ ...s, beats: s.beats }));
  moments.forEach((m, n) => {
    const [when, name] = m.after.includes(':') ? m.after.split(':') : ['line', m.after];
    const scene = scenes.find((s) => (when === 'line' || when === 'before' ? s.beats.some((b) => b.line?.lineId === name) : s.id === name));
    if (!scene) throw new Error(`${id}: no place for the moment after ${m.after}`);
    const said = scene.beats.findIndex((b) => b.line?.lineId === name);
    const i = when === 'line' ? said + 1 : when === 'before' ? said : when === 'end' ? scene.beats.length : when === 'open' ? 0 : 1;
    scene.beats = [...scene.beats.slice(0, i), ...stageMoment(id, n, m, scene, scene.beats.slice(0, i)), ...scene.beats.slice(i)];
  });
  return { ...episode, scenes: circle(scenes.map((s, i) => direct({ ...s, beats: remember(s).map(headroom) }, i + id.charCodeAt(3)))) };
}
