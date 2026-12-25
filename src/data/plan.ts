import { FLOOR, LENSES, PIVOT, framing } from '../engine/CameraStage';
import { POSES } from '../rigs/poses';
import type { Beat, CameraAngle, CastMember, CharacterId, PerformanceKey, PoseId } from '../types/episode';

/**
 * SCENE PLAN
 * Everyone is given one spot on the floor of the place, once. A shot then only
 * says where the lens looks and who it is about: where each person appears, how
 * big, which way they face, and the framing are all worked out from the plan.
 * People keep their places and their sides from shot to shot, and somebody who
 * walks is found where they stopped.
 *
 *   const forge = scenePlan({ kaelen: [980, 0], daki: [560, 60] });
 *   forge.shot('medium_two_shot', 20, ['kaelen', 'daki'], 'waist', { kaelen: { looks: 'daki' }, daki: { pose: 'crossed' } })
 */
export type Spot = [X: number, Z: number];
type Look = CharacterId | Spot | 'lens';
type Loose<T> = Omit<T, 'x' | 'z' | 'keys' | 'who' | 'turn'>;
interface Move extends Loose<PerformanceKey> { to?: Spot; looks?: Look; turn?: number }
interface Part extends Loose<CastMember> { /** The doorway they go through: from X to X, in a wall at Z. With 'side', from Z to Z in a wall at X. Screen-left first. */ door?: [from: number, to: number, wall: number, side?: 'side']; /** They walk out of the scene in this shot. */ leaves?: true; at?: Spot; looks?: Look; turn?: number; keys?: Move[] }
/** How much of a standing body fills the frame. */
export type Size = 'face' | 'bust' | 'waist' | 'full' | 'wide';
const SPAN: Record<Size, [height: number, centre: number]> = { face: [345, 606], bust: [470, 560], waist: [668, 506], full: [960, 386], wide: [1180, 400] };
/** How much lower than standing somebody's head and chest are. */
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const LOW: Partial<Record<PoseId, number>> = { sitTable: 305, sitCup: 305, sitDrink: 305, sitBreak: 305, heelsTable: 265, heelsCup: 265, heelsEat: 265, sit: 305, sitOffer: 305, sitCough: 305, heels: 265, heelsOffer: 265, kneel: 168, kneel_exhausted: 172, crouch: 84, lounge: 560, fallen: 560 };
/** What a movement settles into, for somebody the lens has moved on from. */
const REST: Partial<Record<PoseId, PoseId>> = { sitDrink: 'sitCup', sitBreak: 'sitTable', heelsEat: 'heelsTable', walk_stride: 'idle_breathe', dash_lean_blur: 'idle_breathe', cough: 'rest', sitCough: 'sit', sitOffer: 'sit', heelsOffer: 'heels', offer: 'idle_breathe', point: 'loom', touch: 'idle_breathe', grab: 'idle_breathe', reach: 'idle_breathe', laugh: 'idle_breathe', jeer: 'loom', kick: 'loom', slashUp: 'loom', recoil: 'idle_breathe' };
/** Height of each build against an ordinary adult, for the framing. */
export const TALL: Partial<Record<CharacterId, number>> = { lira: 0.84, malakor: 1.16, bagwis: 1.1, reyna: 1.02, alonzo: 1.03, kapitan: 1.06, daki: 1.07, alab: 1.04, soren: 1.06, vane: 1.2, dayaw: 1.05, champion: 1.2, lakan: 1.17, magiting: 1.12, karimlan: 1.08, bathala: 1.34, arkitekto: 1.38, executioner: 1.14, warden: 1.32, minerB: 1.02, miner: 0.98, kaelenKid: 0.66, sorenKid: 0.7 };

export interface ShotRest extends Omit<Beat, 'cameraAngle' | 'camera' | 'view' | 'cast'> {
  /** Slow push (or pull, when negative) over the shot, as a share of the zoom. */
  push?: number;
  /** Where the lens ends up instead: who it is on by then, and how close. */
  to?: { on: CharacterId | CharacterId[]; size: Size; dur?: number; dx?: number };
  sweep?: [number, number];
  /** Nobody but the people named, although others are in the room. */
  alone?: true;
  /** Tilt of the horizon. */
  rot?: number;
  /** Nudges of the framing, in stage px. */
  dx?: number; dy?: number; zoom?: number;
}

/** `present`: whoever is already in the room when the first shot opens, and how. */
export function scenePlan(start: Partial<Record<CharacterId, Spot>>, present: Partial<Record<CharacterId, Part>> = {}) {
  const marks = new Map<CharacterId, Spot>(Object.entries(start) as [CharacterId, Spot][]);
  /** Whoever has been seen in this scene and has not left it, as they were last seen. */
  const here0 = new Map<CharacterId, Part>(Object.entries(present) as [CharacterId, Part][]);
  const spin = (view: number, [X, Z]: Spot): Spot => { const a = (view / 180) * Math.PI; return [PIVOT + (X - PIVOT) * Math.cos(a) - Z * Math.sin(a), (X - PIVOT) * Math.sin(a) + Z * Math.cos(a)]; };
  const spotOf = (l: Look): Spot | null => (l === 'lens' ? null : Array.isArray(l) ? l : marks.get(l) ?? null);
  const spare = (w: CharacterId) => { const m = marks.get(w); if (!m) throw new Error(`${w} has no mark in this plan`); return m; };
  /** -1..1 across the frame, and whether they have their back to us. */
  const facing = (view: number, from: Spot, look: Look): { turn: number; away: boolean } => {
    const goal = spotOf(look);
    if (!goal) return { turn: 0, away: false };
    const [ax, az] = spin(view, from); const [bx, bz] = spin(view, goal);
    const l = Math.hypot(bx - ax, bz - az) || 1;
    const across = (bx - ax) / l;
    const away = (bz - az) / l > 0.62;
    // Nobody is drawn dead side-on: a cheek is always given to the lens.
    return { turn: Math.sign(across || 1) * Math.min(0.92, Math.max(0.28, Math.abs(across))), away };
  };
  let sized: Partial<Record<CharacterId, Part>> = {};
  const tallOf = (w: CharacterId) => (TALL[w] ?? 1) * (sized[w]?.scale ?? here0.get(w)?.scale ?? 1);
  const frame = (angle: CameraAngle, view: number, on: CharacterId | CharacterId[], size: Size, low: (w: CharacterId) => number, up: (w: CharacterId) => number = () => 0) => {
    const { hy, D } = LENSES[angle];
    const list = (Array.isArray(on) ? on : [on]).map((w) => { const [x, z] = spin(view, spare(w)); return { x, k: D / Math.max(D * 0.3, D + z), tall: tallOf(w), low: low(w) * (size === 'full' || size === 'wide' ? 0.5 : 1), up: up(w) / tallOf(w) }; });
    const sum = list.reduce((a, q) => a + q.k, 0);
    const x = list.reduce((a, q) => a + q.x * q.k, 0) / sum;
    const [span, centre] = SPAN[size];
    const wide = Math.max(...list.map((q) => Math.abs((q.x - x) * q.k)));
    const zoom = Math.min(...list.map((q) => 900 / (span * q.tall * q.k)), list.length > 1 ? 800 / (wide + 170) : 9);
    const mean = list.reduce((a, q) => a + hy + (FLOOR - hy) * q.k - (centre - q.low + q.up) * q.tall * q.k, 0) / list.length;
    // The tallest of them keeps their head: the lens rises until it is in.
    const y = list.length > 1 ? Math.min(mean, ...list.map((q) => hy + (FLOOR - hy) * q.k - (822 - q.low * 0.9 + q.up) * q.tall * q.k + 450 / Math.max(0.94, zoom))) : mean;
    // Never lower than the floor will fill the bottom of the frame.
    return { x, y, zoom: Math.max(0.94, zoom) };
  };

  const shot = (angle: CameraAngle, view: number, on: CharacterId | CharacterId[], size: Size, cast: Partial<Record<CharacterId, Part>>, rest: ShotRest = {}): Beat => {
    sized = cast; const { push = 0.05, alone, to, sweep, rot, dx = 0, dy = 0, zoom = 1, ...beat } = rest;
    const how = (p?: PoseId) => (p ? LOW[p] ?? Math.max(0, POSES[p].dy - 12) * 0.94 : 0);
    const low = (w: CharacterId) => { const m = cast[w]; const all = [m?.pose ?? here0.get(w)?.pose, ...(m?.keys ?? []).map((q) => q.pose)].filter((q) => q); return how(all[0]) * 0.15 + how(all[all.length - 1]) * 0.85; };
    // Somebody lying down is as long as they are tall: no close-up holds them.
    const flat = (Array.isArray(on) ? on : [on]).some((w) => /^(lounge|fallen)$/.test([cast[w]?.pose, ...(cast[w]?.keys ?? []).map((q) => q.pose)].filter(Boolean).pop() ?? '')); if (flat && (size === 'bust' || size === 'face')) { size = 'waist'; view = clamp(view, -8, 8); }
    // Whoever is off the ground takes the lens up with them.
    const aloft = (which: 0 | 1) => (w: CharacterId) => { const m = cast[w]; const y0 = m?.y ?? (m ? undefined : here0.get(w)?.y); const ys = [y0, ...(m?.keys ?? []).map((q) => q.y)].filter((q): q is number => q !== undefined); return ys.length ? FLOOR - (which ? ys[ys.length - 1] : ys[0]) : 0; };
    const from = frame(angle, view, on, size, low, aloft(0)); const flies = (Array.isArray(on) ? on : [on]).some((w) => aloft(0)(w) !== aloft(1)(w)); const land = flies && !to ? frame(angle, view, on, size, low, aloft(1)) : null;
    const members = (Object.entries(cast) as [CharacterId, Part][]).map(([who, part]): CastMember => {
      const { at, looks, keys, turn, leaves, door, ...play } = part;
      const last = (keys ?? []).reduce<Part>((q, k) => ({ ...q, ...(k.pose && { pose: REST[k.pose] ?? k.pose }), ...(k.expression && { expression: k.expression }), ...(k.looks && { looks: k.looks }) }), { pose: play.pose && (REST[play.pose] ?? play.pose), expression: play.expression, looks, turn, props: play.props, scale: play.scale, y: [play.y, ...(keys ?? []).map((k) => k.y)].filter((v) => v !== undefined).pop() });
      if (leaves) here0.delete(who); else here0.set(who, last);
      if (at) marks.set(who, at);
      let here = spare(who);
      const [x, z] = spin(view, here);
      const face = looks ? facing(view, here, looks) : { turn: turn ?? 0, away: false };
      const near = z < -LENSES[angle].D * 0.12;
      const out: CastMember = {
        who, x, z, turn: turn ?? face.turn, ...play,
        ...(door && { jambs: ([-1, 1] as const).map((side) => { const [jx, jz] = spin(view, door[3] ? [door[2], door[side < 0 ? 0 : 1]] : [door[side < 0 ? 0 : 1], door[2]]); return { x: jx, z: jz, side }; }) }),
        // Somebody close to the lens with their back to it is a dark shape to look past.
        ...(face.away && near && { away: true }),
        keys: keys?.map(({ to: goal, looks: l, ...k }): PerformanceKey => {
          const q: PerformanceKey = { ...k };
          if (goal) { here = goal; [q.x, q.z] = spin(view, goal); }
          if (l) q.turn = k.turn ?? facing(view, here, l).turn;
          return q;
        }),
      };
      marks.set(who, here);
      return out;
    });
    // Everyone else in the room is where they were left. If the lens can see that spot, they are in the picture.
    const { D } = LENSES[angle];
    let lift = 0; let dodge = 0;
    // A face is a face: one person, nobody drifting in and out behind them.
    const goal = to ? frame(angle, view, to.on, to.size, low) : from;
    if (!alone && size !== 'face' && size !== 'bust') for (const [who, was] of [...here0]) {
      if (cast[who]) continue;
      const [x, z] = spin(view, spare(who));
      if (z < -D * 0.1) continue;
      const k = D / (D + z);
      const seen = (x + 0 - from.x - dx) * k * from.zoom * zoom;
      const then = (x - goal.x - dx) * k * goal.zoom * zoom;
      if (Math.abs(seen) > 800 + 130 * k * from.zoom && Math.abs(then) > 800 + 130 * k * goal.zoom) continue;
      // Half hidden behind the one who matters is still there. Only the lens itself moves aside, and only a little.
      for (const m of members) { const gap = (x - m.x) * k; if (Math.abs(gap) < 150 && (m.z ?? 0) < z) dodge += Math.sign(gap || 1) * 26; }
      // Nobody loses their head to the edge of the frame.
      {
        const top = LENSES[angle].hy + (FLOOR - LENSES[angle].hy) * k - (800 * tallOf(who) - 0.9 * ((was.pose && LOW[was.pose]) ?? 0)) * k;
        lift = Math.min(lift, Math.max(-110, top - (from.y + dy - 400 / (from.zoom * zoom))));
      }
      const focus = (Array.isArray(on) ? on : [on])[0];
      members.push({ who, x, z, ...(was.scale && { scale: was.scale }), ...(was.y !== undefined && was.y !== FLOOR && { y: was.y }), props: was.props, pose: was.pose ?? 'idle_breathe', expression: was.expression, turn: facing(view, spare(who), focus).turn });
    }
    members.sort((a, b) => (b.z ?? 0) - (a.z ?? 0));
    const end = to ? frame(angle, view, to.on, to.size, low) : null;
    const base = framing(angle)!.from!;
    const tilt = rot ?? base.rot ?? 0;
    return {
      cameraAngle: angle, view, planned: true, ...beat, cast: members,
      camera: {
        ...(sweep && { sweep }), ease: end || land ? 'inOut' : 'linear', ...(to?.dur && { dur: to.dur }),
        from: { x: from.x + dx + dodge, y: from.y + dy + lift, zoom: from.zoom * zoom, rot: tilt },
        to: end ? { x: end.x + (to?.dx ?? dx) + dodge, y: end.y + dy + lift, zoom: end.zoom * zoom } : { ...(land && { x: land.x + dx, y: land.y + dy + lift }), zoom: from.zoom * zoom * (1 + push), rot: tilt * 0.86 },
      },
    };
  };
  /** Move somebody between shots: they came in unseen. */
  const put = (who: CharacterId, at: Spot) => { marks.set(who, at); };
  return { shot, put };
}
