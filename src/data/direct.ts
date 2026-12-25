import { TALL } from './plan';
import { FLOOR, LENSES, PIVOT, circled, framing } from '../engine/CameraStage';
import type { Beat, CameraMove, CastMember, PerformanceKey, Scene } from '../types/episode';

/**
 * DIRECT
 * The last pass over every episode, after the shots are written:
 *
 * 1. Heading. Nobody walks backwards. Whoever goes somewhere turns that way first, shows their back
 *    when they go away from us, and turns back to what they were looking at when they arrive.
 * 2. Camera. The lens goes with people instead of watching them pass: beside them, behind them, or
 *    all the way round. It never does the same thing twice running.
 */
const STEPS = new Set(['walk_stride', 'dash_lean_blur']);
interface Going { i: number; dx: number; dz: number; from: number; to: number }
/** Every stretch of ground somebody covers on foot in this shot. */
function journeys(m: CastMember, combat: boolean): Going[] {
  if (m.tilt || m.beast) return [];
  let x = m.x; let z = m.z ?? 0; let pose = m.pose ?? 'idle'; const out: Going[] = [];
  (m.keys ?? []).forEach((k, i) => {
    if (k.pose) pose = k.pose;
    const dx = (k.x ?? x) - x; const dz = (k.z ?? z) - z; x += dx; z += dz;
    if (k.leap || k.tilt || k.y !== undefined || Math.hypot(dx, dz) < 110) return;
    // Giving ground with the guard up is footwork. Only a stride has to face where it is going.
    const strides = STEPS.has(pose) && k.move !== 'skid' && k.move !== 'hop' && k.move !== 'glide';
    if (!strides && ((k.move !== 'walk' && k.move !== 'dash') || (combat && Math.hypot(dx, dz) < 240))) return;
    out.push({ i, dx, dz, from: k.at, to: k.at + (k.dur ?? 420) });
  });
  return out;
}
const facing = (g: Going) => { const l = Math.hypot(g.dx, g.dz) || 1; const across = g.dx / l; return { turn: Math.sign(across || 1) * Math.min(0.92, Math.max(0.24, Math.abs(across))), away: g.dz / l > 0.5 }; };

function face(m: CastMember, combat: boolean): CastMember {
  const list = journeys(m, combat); if (!list.length) return m;
  const keys: PerformanceKey[] = []; let turn = m.turn ?? 0; let away = !!m.away; let first = { turn: m.turn, away: m.away };
  (m.keys ?? []).forEach((k, i) => {
    const n = list.findIndex((g) => g.i === i);
    if (n < 0) { if (k.turn !== undefined) { turn = k.turn; if (away && k.away === undefined) { away = !!m.away && !list.some((g) => g.i < i); keys.push({ ...k, away }); return; } } keys.push(k); return; }
    const g = list[n]; const f = facing(g); const rest = k.turn ?? turn; const { turn: _t, look, ...step } = k; void _t;
    if (g.from <= 320 && n === 0) first = { turn: f.turn, away: f.away }; else keys.push({ at: Math.max(0, k.at - 60), turn: f.turn, away: f.away, dur: 300 });
    keys.push({ ...step, ...(look !== undefined && Math.sign(look) === Math.sign(f.turn) && { look }) });
    turn = rest; away = f.away;
    // Arrived: back to whoever they had come to look at, unless they are already off again.
    const next = list[n + 1]; const said = (m.keys ?? []).slice(i + 1).find((q) => q.turn !== undefined);
    if (!(next && next.from - g.to < 700) && !(said && said.at - g.to < 500)) { keys.push({ at: g.to - 40, turn: Math.sign(rest || f.turn) * Math.max(0.25, Math.abs(rest)), away: false, dur: 420 }); away = false; }
  });
  return { ...m, ...first, keys: keys.map((k, i) => [k, i] as const).sort((a, b) => a[0].at - b[0].at || a[1] - b[1]).map(([k]) => k) };
}

/** Half the height that is left between the black bars. */
const HALF = 400;
interface Seen { top: number; foot: number; near: number; /** The furthest anybody stands from the middle, sideways. */ side: number }
/** Everybody's crown and soles as this lens has them, in stage units around the lens's own middle. */
function seen(b: Beat, c: CameraMove, at: 0 | 1): Seen {
  const angle = b.cameraAngle!; const l = LENSES[angle]; const orbit = c.sweep?.[at] ?? 0; const a = (orbit / 180) * Math.PI;
  const spot = (m: CastMember) => { let x = m.x; let z = m.z ?? 0; if (at) for (const k of m.keys ?? []) { x = k.x ?? x; z = k.z ?? z; } return { x, z }; };
  const who = typeof c.round === 'string' ? b.cast!.find((m) => m.who === c.round) : undefined;
  const y0 = (at ? c.to?.y : undefined) ?? c.from.y ?? 450; let y = y0; let mul = 1;
  if (c.round) {
    const s = who ? spot(who) : { x: c.round[0] as number, z: c.round[1] as number }; const start = who ? { x: who.x, z: who.z ?? 0 } : s;
    const Z = (s.x - PIVOT) * Math.sin(a) + s.z * Math.cos(a); const k0 = l.D / Math.max(l.D * 0.3, l.D + start.z); const k = l.D / Math.max(l.D * 0.3, l.D + Z);
    y = l.hy + (FLOOR - l.hy) * k - ((l.hy + (FLOOR - l.hy) * k0 - y0) / k0) * k; mul = k0 / k;
  }
  let [top, foot, near, side] = [1e9, -1e9, 0, 0]; const mid = c.round ? (who ? spot(who) : { x: c.round[0] as number, z: c.round[1] as number }) : undefined;
  const midX = mid ? circled({ x: PIVOT, y, zoom: 1, rot: 0, orbit }, l, mid.x, FLOOR, mid.z)[0] : PIVOT;
  for (const m of b.cast!) {
    if (m.beast || m.tilt || m.y !== undefined) continue;
    const q = spot(m); const [fx, fy, k] = circled({ x: PIVOT, y, zoom: 1, rot: 0, orbit }, l, q.x, FLOOR, q.z);
    const size = k * (m.scale ?? 1) * l.squash; const low = /^(sit|heels|kneel|lounge|curled)/.test(m.pose ?? '') ? 260 : 0;
    top = Math.min(top, (fy - (820 * (TALL[m.who] ?? 1) - low) * size - y) * mul); foot = Math.max(foot, (fy + 24 - y) * mul); near = Math.max(near, k * mul); side = Math.max(side, Math.abs(fx - midX) * mul + 120 * size * mul);
  }
  return { top, foot, near, side };
}
/** The same move, drawn back and tilted until nobody loses their head or their feet. Nothing, if that would take us too far away. */
function fit(b: Beat, c: CameraMove, least = 0.8): CameraMove | undefined {
  const z0 = c.from.zoom ?? 1; const ends = [z0, c.to?.zoom ?? z0].map((zoom, i) => {
    const y = (i ? c.to?.y : undefined) ?? c.from.y ?? 450; const q = seen(b, c, i as 0 | 1);
    const z = Math.min(zoom, (HALF * 1.93) / (q.foot - q.top)); const half = HALF / z;
    // Move the lens only as far as it has to go.
    const dy = q.foot > half * 0.97 ? Math.max(0, q.foot - half * 0.97) : q.top < -half ? Math.min(0, q.top + half * 0.97) : 0;
    return { zoom: z, y: y + dy, near: q.near };
  });
  if (ends.some((e) => !(e.zoom >= least) || e.near > 2.1)) return undefined;
  return { ...c, from: { ...c.from, zoom: ends[0].zoom, y: ends[0].y }, to: { ...c.to, zoom: ends[1].zoom, y: ends[1].y } };
}
/** A walk is only a walk if we can see what it is on. */
function ground(b: Beat): Beat {
  const c = b.camera ?? framing(b.cameraAngle); if (!c || !b.cast?.length || !b.cameraAngle || b.cast.some((m) => m.y !== undefined || m.pit)) return b;
  if ((c.from.zoom ?? 1) > 1.45) return b;
  const camera = fit(b, c); return camera ? { ...b, camera } : b;
}

/** Places painted from one side only. Everywhere else the lens may go all the way round. */
const FLAT = new Set<string>(['burning-village', 'architect_under_roots_tease', 'blood_eclipse_armada_sky', 'underground_river_waterfall', 'undercloud', 'void', 'tunnel', 'chasm', 'shrine', 'river', 'ridge', 'skyport', 'alapaap', 'bakunawa_living_spine', 'glacier_collapse_inferno']);
const WIDE = new Set<string>(['wide_establishing', 'medium_two_shot', 'low_angle_hero', 'high_angle_overlook']);

/** Great halls: people stand like people in a great hall, and the lens stays far enough back to see how great it is. */
const VAST = new Set<string>(['eclipse_altar_sanctum']);
function air(b: Beat, place: string): Beat {
  if (!VAST.has(place) || !b.cast?.length || !b.cameraAngle || /closeup|cutin|over_shoulder|macro/.test(b.cameraAngle)) return b;
  const c = b.camera ?? framing(b.cameraAngle)!; const k = b.combat ? 0.88 : 0.9;
  const camera = { ...c, from: { ...c.from, zoom: Math.max(0.94, (c.from.zoom ?? 1) * k) }, ...(c.to && { to: { ...c.to, ...(c.to.zoom && { zoom: Math.max(0.94, c.to.zoom * k) }) } }) };
  const still = b.cast.filter((m) => !m.tilt && !m.scale);
  if (b.combat || still.length < 2) return { ...b, camera };
  const mid = still.reduce((a, m) => a + m.x, 0) / still.length; const wide = Math.max(...still.map((m) => m.x)) - Math.min(...still.map((m) => m.x));
  const q = Math.min(1.45, Math.max(1, (still.length > 2 ? 900 : 620) / Math.max(1, wide)));
  const off = (x: number) => mid + (x - mid) * q;
  return { ...b, camera, cast: b.cast.map((m) => (m.tilt || m.scale ? m : { ...m, x: off(m.x), ...(m.keys && { keys: m.keys.map((p) => (p.x === undefined ? p : { ...p, x: off(p.x) })) }) })) };
}

/** The middle of everybody in the shot, if the lens can walk round them without walking into them. */
function around(b: Beat, c: CameraMove, angle: NonNullable<Beat['cameraAngle']>, sweep: [number, number], least = 0.66): CameraMove | undefined {
  if (!b.cast?.length || b.cast.some((m) => m.beast || m.tilt || m.y !== undefined || m.jambs || m.pit)) return undefined;
  const focus = b.cast.reduce((a, m) => [a[0] + m.x / b.cast!.length, a[1] + (m.z ?? 0) / b.cast!.length], [0, 0]) as [number, number]; const D = LENSES[angle].D;
  if (b.cast.some((m) => Math.hypot(m.x - focus[0], (m.z ?? 0) - focus[1]) > D * 0.44)) return undefined;
  const { x: _x, ...to } = c.to ?? {}; void _x; const wide = { ...c, from: { ...c.from, x: 800, zoom: Math.min(c.from.zoom ?? 1, 1.12) }, to: { ...to, zoom: Math.min(c.to?.zoom ?? 1.05, 1.18) }, sweep, round: focus, ease: 'inOut' as const, dur: undefined };
  // Halfway round somebody is always nearer to us than at either end: one framing that holds everybody all the way.
  let [top, foot, near, side] = [1e9, -1e9, 0, 0];
  for (let n = 0; n <= 12; n++) {
    const at = sweep[0] + ((sweep[1] - sweep[0]) * n) / 12; const y = wide.from.y ?? 450;
    for (const end of [0, 1] as const) { const q = seen(b, { ...wide, from: { ...wide.from, y }, to: { ...wide.to, y }, sweep: [at, at] }, end); top = Math.min(top, q.top); foot = Math.max(foot, q.foot); near = Math.max(near, q.near); side = Math.max(side, q.side); }
  }
  const y0 = wide.from.y ?? 450; const zoom = Math.min(wide.from.zoom, wide.to.zoom, (HALF * 1.9) / (foot - top), 780 / side); if (!(zoom >= least * 0.86) || near > 2.6) return undefined;
  const half = HALF / zoom; const y = y0 + (foot > half * 0.96 ? foot - half * 0.96 : top < -half ? Math.min(0, top + half * 0.96) : 0);
  return { ...wide, from: { ...wide.from, zoom, y }, to: { ...wide.to, zoom, y } };
}

/** Once or twice an episode the lens goes the whole way round: the place, and everybody in it, from the front, the side and the back. */
export function circle(scenes: Scene[]): Scene[] {
  const found: { i: number; j: number; score: number; camera: CameraMove; ms: number }[] = [];
  scenes.forEach((s, i) => s.beats.forEach((b, j) => {
    const place = b.locationId ?? s.backdrop.id; const angle = b.cameraAngle;
    if (!angle || !WIDE.has(angle) || FLAT.has(place) || b.combat || b.steady || b.insert || b.card || b.wet || b.backdrop?.slabAt || !b.cast?.length) return;
    if (b.cast.some((m) => m.away || m.silhouette || journeys(m, false).length)) return;
    const length = b.duration ?? 1300 + (b.line ? (b.line.at ?? 0) + b.line.tl.length * 62 : 2000); const ms = Math.max(9200, length);
    if (length < 3400) return; const camera = around(b, b.camera ?? framing(angle)!, angle, i % 2 ? [180, -180] : [-180, 180], 0.6); if (!camera) return;
    // Best over a silence or the storyteller, with a few people in it, and best of all where something is shining.
    const glow = (b.cues ?? []).some((q) => q.vfx); found.push({ i, j, camera, ms, score: (b.line ? (b.line.speaker ? 0 : 3) : 4) + Math.min(3, b.cast.length) + (glow ? 1.5 : 0) + length / 4000 });
  }));
  found.sort((a, b) => b.score - a.score); const took: typeof found = [];
  for (const q of found) if (took.length < 3 && took.every((o) => Math.abs(o.i - q.i) > Math.max(1, scenes.length / 6))) took.push(q);
  return scenes.map((s, i) => { const q = took.find((o) => o.i === i); return q ? { ...s, beats: s.beats.map((b, j) => (j === q.j ? { ...b, camera: q.camera, duration: q.ms } : b)) } : s; });
}

export function direct(scene: Scene, seed: number): Scene {
  let n = seed; let since = 2; let toured = false;
  const beats = scene.beats.map((q): Beat => {
    const b = air(q, q.locationId ?? scene.backdrop.id);
    if (b.card || b.insert || !b.cast?.length) { since++; return b; }
    const cast = b.cast.map((m) => face(m, !!b.combat)); const out: Beat = { ...b, cast };
    const place = b.locationId ?? scene.backdrop.id; const angle = b.cameraAngle ?? 'extreme_closeup'; since++;
    if (b.combat || !WIDE.has(angle)) return out;
    const goes = b.cast.map((m) => ({ m, list: journeys(m, false) })).filter((q) => q.list.length && !q.m.jambs && !q.m.pit);
    const span = (q: (typeof goes)[number]) => q.list.reduce((a, g) => a + Math.hypot(g.dx, g.dz), 0);
    const lead = goes.sort((a, b2) => span(b2) - span(a))[0]; const c = b.camera ?? framing(angle)!; const free = !b.steady && !FLAT.has(place) && !c.sweep?.some((v) => Math.abs(v) > 20) && !b.wet && !b.backdrop?.slabAt;
    // Somebody crosses the place: go with them.
    if (lead && span(lead) > 420 && free && since > 1) {
      const dir = Math.sign(lead.list[0].dx || 1); const way = n % 3; const zoom = Math.max(1.02, Math.min(1.16, c.from.zoom ?? 1));
      const sweep: [number, number] = way === 0 ? [-dir * 64, -dir * 30] : way === 1 ? [dir * 34, dir * 6] : [-dir * 70, dir * 24];
      const camera = fit(out, { ...c, sweep, round: lead.m.who, from: { ...c.from, zoom }, to: { ...c.to, zoom: zoom * 1.06 } });
      if (camera) { since = 0; n++; return { ...out, camera }; }
    }
    const grounded = goes.length ? ground(out) : out;
    // The first look at a place takes in more than one wall of it.
    if (free && !toured && !goes.some((q) => span(q) > 260) && (b.duration ?? 0) >= 3000 && /wide|high/.test(angle)) {
      const s = n % 2 ? 1 : -1; const long = Math.min(150, (b.duration ?? 4000) * 0.02); const camera = around(grounded, c, angle, [s * long, s * 6]);
      if (camera) { toured = true; since = 0; n++; return { ...grounded, camera }; }
    }
    // A long speech between two people: the lens walks round them while they talk, once in a while.
    const still = !goes.length && !b.cast.some((m) => m.away || m.key || m.silhouette || m.tilt || (m.scale ?? 1) !== 1);
    if (still && free && since > 2 && (b.duration ?? 0) + (b.line ? 2600 + b.line.tl.length * 40 : 0) > 5600 && (c.to?.x === undefined || Math.abs((c.to.x ?? 0) - (c.from.x ?? 800)) < 60)) {
      const s = n % 2 ? 1 : -1; const lift = b.cues?.some((q) => q.vfx && !Array.isArray(q.vfx) ? /mandala|aura|solar/.test(q.vfx.type) : false);
      const focus = b.cast.reduce((a, m) => [a[0] + m.x / b.cast!.length, a[1] + (m.z ?? 0) / b.cast!.length], [0, 0]) as [number, number];
      const D = LENSES[angle].D; if (b.cast.some((m) => Math.hypot(m.x - focus[0], (m.z ?? 0) - focus[1]) > D * 0.42)) return grounded;
      const camera = fit(grounded, { ...c, sweep: lift ? [s * 180, s * -180] : [s * 74, s * -46], round: focus }, 0.7);
      if (camera) { since = 0; n++; return { ...grounded, camera }; }
    }
    return grounded;
  });
  return { ...scene, beats };
}
