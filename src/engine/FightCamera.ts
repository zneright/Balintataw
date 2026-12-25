import { FLOOR, LENSES, PIVOT } from './CameraStage';
import type { At, BattleScar, Beat, CameraAngle, CameraMove, CastMember, CharacterId, Cue, PerformanceKey, VfxCue } from '../types/episode';

/**
 * FIGHT CAMERA
 * The fight is blocked once, on a floor plan, as seen from the side: `u` runs
 * left to right along the line between the two fighters, `w` runs away from the
 * lens, and heights are stage heights. A take is one stretch of that action.
 * It can then be shot from anywhere: each cut names a yaw around the pair, a
 * lens and a subject, and where everybody stands, how big they are and whether
 * they have their back to us is worked out. The action runs on under the cut to
 * the exact millisecond.
 *
 * Two rules are enforced, not hoped for:
 *   sides    the left fighter stays on the left of the frame
 *   variety  two neighbouring shots differ in size, or by thirty degrees
 */
type P2 = [u: number, w: number];
export type Size = 'eyes' | 'face' | 'bust' | 'waist' | 'full' | 'wide' | 'vast';
const SPAN: Record<Size, [height: number, centre: number]> = { eyes: [220, 640], face: [345, 606], bust: [470, 560], waist: [690, 500], full: [1130, 420], wide: [1500, 450], vast: [2150, 560] };
export interface Setup {
  /** Moment of the take at which this shot begins. */
  at?: number;
  /** Degrees round the pair. 0: square on. Positive looks over the left fighter's shoulder, negative over the right one's. */
  yaw?: number;
  lens?: CameraAngle;
  /** Who it is about, or a point [u, height, w]. */
  on: CharacterId | CharacterId[] | [number, number, number];
  size: Size;
  /** Ends on this instead. */
  to?: { on?: Setup['on']; size?: Size; dx?: number; dy?: number };
  ease?: CameraMove['ease']; dur?: number;
  sweep?: [number, number]; push?: number; rot?: number; roll?: number; dx?: number; dy?: number;
  /** Close on one person, on purpose. */
  alone?: true;
  /** The same shot carrying on: exempt from the variety rule. */
  flow?: true;
  beat?: Partial<Beat>;
}
const LASTING = new Set<VfxCue['type']>(['fire', 'blaze', 'grind', 'aura', 'firestorm', 'solar', 'drain', 'focuslines', 'rocks', 'thrown', 'serpent', 'colossus', 'siphon', 'bluevein']);
const arr = <T,>(v: T | T[] | undefined): T[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const MOVES = new Set<VfxCue['type']>(['smear', 'grind', 'serpent', 'colossus', 'bluevein']);

export function fightCamera(name: string, sides: [CharacterId, CharacterId], bystanders: CastMember[], VIEW = 180) {
  let last: { yaw: number; size: Size; lens: CameraAngle; on: string } | null = null;
  const spin = (yaw: number, [u, w]: P2): P2 => { const a = (yaw / 180) * Math.PI; return [PIVOT + (u - PIVOT) * Math.cos(a) - w * Math.sin(a), (u - PIVOT) * Math.sin(a) + w * Math.cos(a)]; };
  /** Where somebody is at a moment of the take. */
  const placeAt = (m: CastMember, t: number): P2 => {
    let p: P2 = [m.x, m.z ?? 0];
    for (const k of m.keys ?? []) {
      if ((k.x === undefined && k.z === undefined) || t <= k.at) continue;
      const e = Math.min(1, (t - k.at) / (k.dur ?? 420));
      p = [p[0] + ((k.x ?? p[0]) - p[0]) * e, p[1] + ((k.z ?? p[1]) - p[1]) * e];
    }
    return p;
  };

  const shoot = (b: Beat, setups: Setup[], exchange = false): Beat[] => {
    const total = b.duration!;
    const all = [...bystanders.filter((q) => !b.cast?.some((m) => m.who === q.who)), ...(b.cast ?? [])];
    const find = (w: CharacterId) => { const m = all.find((q) => q.who === w); if (!m) throw new Error(`${name}: ${w} is not in this take`); return m; };
    let struck = false;
    return setups.map((c, i): Beat => {
      const from = c.at ?? 0; const to = setups[i + 1]?.at ?? total; const dur = to - from;
      const yaw = c.yaw ?? 0; const angle = c.lens ?? 'medium_two_shot'; const { hy, D } = LENSES[angle];
      const seen = JSON.stringify(c.on);
      if (last && !c.flow && Math.abs(last.yaw - yaw) < 30 && last.size === c.size && last.on === seen) throw new Error(`${name}: two shots alike at ${from} ms (${angle}, ${c.size}, ${yaw})`);
      last = { yaw: c.sweep ? yaw + c.sweep[1] : yaw, size: c.to?.size ?? c.size, lens: angle, on: seen };

      const frame = (on: Setup['on'], size: Size, t: number) => {
        const [span, centre] = SPAN[size];
        if (typeof on !== 'string' && typeof on[0] === 'number') {
          const [u, h, w] = on as [number, number, number]; const [x, z] = spin(yaw, [u, w]); const k = D / Math.max(D * 0.3, D + z);
          return { x, y: hy + (h - hy) * k, zoom: 900 / (span * k) };
        }
        const list = (Array.isArray(on) ? on : [on]).map((w) => { const [x, z] = spin(yaw, placeAt(find(w as CharacterId), t)); return { x, k: D / Math.max(D * 0.3, D + z) }; });
        const sum = list.reduce((a, q) => a + q.k, 0); const x = list.reduce((a, q) => a + q.x * q.k, 0) / sum;
        const wide = Math.max(...list.map((q) => Math.abs((q.x - x) * q.k)));
        const zoom = Math.min(...list.map((q) => 900 / (span * q.k)), list.length > 1 ? 800 / (wide + 320) : 9);
        return { x, y: list.reduce((a, q) => a + hy + (FLOOR - hy) * q.k - centre * q.k, 0) / list.length, zoom: Math.max(0.42, zoom) };
      };
      const a = frame(c.on, c.size, from); const z = frame(c.to?.on ?? c.on, c.to?.size ?? c.size, to);
      const more = c.to ? 1 : 1 + (c.push ?? 0.06);
      const camera: CameraMove = {
        locked: true, ...(c.sweep && { sweep: c.sweep }), ease: c.ease ?? (c.to ? 'inOut' : 'linear'), ...(c.dur && { dur: c.dur }),
        from: { x: a.x + (c.dx ?? 0), y: a.y + (c.dy ?? 0), zoom: a.zoom, rot: c.rot ?? 0 },
        to: { x: z.x + (c.to?.dx ?? c.dx ?? 0), y: z.y + (c.to?.dy ?? c.dy ?? 0), zoom: z.zoom * more, rot: c.roll ?? c.rot ?? 0 },
      };

      const [xl] = spin(yaw, placeAt(find(sides[0]), from)); const [xr] = spin(yaw, placeAt(find(sides[1]), from));
      if (xl >= xr) throw new Error(`${name}: sides cross at ${from} ms (yaw ${yaw})`);

      const rad = (yaw / 180) * Math.PI;
      const only = c.alone ? arr(c.on as CharacterId | CharacterId[]) : null;
      /** Facing along the line, seen from here. */
      const turned = (turn: number) => ({ turn: Math.sign(turn || 1) * Math.min(0.92, Math.max(0.3, Math.abs(turn) * Math.cos(rad) + 0.08)), away: Math.sin(rad) * Math.sign(turn) > 0.55 });
      /** Whoever is only watching never stands behind, between or against the two of them: from this side, they are found further along the wall. */
      const aside = (m: CastMember): number => {
        if (sides.includes(m.who) || arr(c.on as CharacterId).includes(m.who)) return 0;
        const seen2 = ([u, w]: P2) => { const [x, d] = spin(yaw, [u, w]); return (x - a.x) * (D / Math.max(D * 0.3, D + d)); };
        const lead = Math.min(...[from, (from + to) / 2, to].flatMap((t) => sides.map((q) => seen2(placeAt(find(q), t)))));
        const rank = bystanders.filter((q) => !arr(c.on as CharacterId).includes(q.who)).reverse().findIndex((q) => q.who === m.who);
        // One beside the other, never one behind the other.
        const beside = Math.min(lead - 270, ...bystanders.filter((q) => q.who !== m.who && bystanders.indexOf(q) > bystanders.findIndex((v) => v.who === m.who)).map((q) => seen2(placeAt(find(q.who), from)) ));
        const here = placeAt(m, from); const k = D / Math.max(D * 0.3, D + spin(yaw, here)[1]);
        return Math.min(0, (beside - 190 * Math.max(0, rank) - seen2(here)) / k);
      };
      const cast = all.flatMap((m): CastMember[] => {
        if (only && !only.includes(m.who)) return [];
        const here = placeAt(m, from); const [x0, z0] = spin(yaw, [m.x, m.z ?? 0]);
        // Behind the lens. Everybody else is drawn, always.
        if (spin(yaw, here)[1] < -D * 0.5) return [];
        let p: P2 = [m.x, m.z ?? 0]; const off = aside(m);
        const keys = m.keys?.map((k): PerformanceKey => {
          const q: PerformanceKey = { ...k, at: k.at - from };
          if (k.x !== undefined || k.z !== undefined) { p = [k.x ?? p[0], k.z ?? p[1]]; [q.x, q.z] = spin(yaw, p); q.x += off; }
          if (k.turn !== undefined) q.turn = turned(k.turn).turn;
          if (k.aim) { const [ax, az] = spin(yaw, [k.aim.at[0], k.aim.at[2] ?? 0]); q.aim = { ...k.aim, at: [ax, k.aim.at[1], az] }; }
          return q;
        });
        const f = turned(m.turn ?? 0.6);
        return [{ ...m, x: x0 + off, z: z0, turn: f.turn, ...(f.away && { away: true }), keys }];
      });
      cast.sort((p, q) => (q.z ?? 0) - (p.z ?? 0));

      const point = (q: At | undefined) => (Array.isArray(q) ? ((): At => { const [x, d] = spin(yaw, [q[0], q[2] ?? 0]); return [x, q[1], d]; })() : q);
      const seenFrom = (v: VfxCue): VfxCue => ({ ...v, ...(v.at && { at: point(v.at) }), ...(v.to && { to: point(v.to) }), ...(v.way && { way: v.way.map(([x, y, w]) => { const [q, d] = spin(yaw, [x, w]); return [q, y, d]; }) }) });
      const scar = (s: BattleScar): BattleScar => ({ ...s, at: spin(yaw, s.at) });
      const cues = (b.cues ?? []).flatMap((q): Cue[] => {
        if (q.at >= from && q.at < to) return [{ ...q, at: q.at - from, ...(q.vfx && { vfx: arr(q.vfx).map(seenFrom) }), ...(q.scar && { scar: arr(q.scar).map(scar) }) }];
        if (q.at >= to) return [];
        const left = arr(q.vfx).filter((v) => LASTING.has(v.type) && v.dur && q.at + v.dur > from + 60).map((v) => seenFrom({ ...v, since: from - q.at, dur: q.at + v.dur! - from }));
        return left.length ? [{ at: 0, vfx: left }] : [];
      });
      // A move is something done to the other man: a blow, a lock, or a power let loose.
      const lands = cues.some((q) => q.hitStop || arr(q.vfx).some((v) => MOVES.has(v.type)));
      const counts = lands && (exchange || !struck); struck ||= lands;
      const { line, ...rest } = b;
      return { combat: true, room: 0.94, ...rest, ...(i === 0 && line && { line }), view: VIEW + yaw, cameraAngle: angle, duration: dur, camera, cast, cues, ...(!counts && { move: '' }), ...c.beat };
    });
  };
  return { shoot };
}
