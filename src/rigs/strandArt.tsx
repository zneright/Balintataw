import { INK, type Pt } from './parts';
import { ChainSim, StrandSim } from '../physics/ArticulatedBodyPhysicsEngine';
import type { Cape, Design, Strand } from './kit';

/** Turns simulated nodes into ink-lined Bezier shapes. Called every frame, so it writes straight to the DOM. */
type P = readonly [number, number];
const f = (v: number) => v.toFixed(1);
/** Smooth open curve through the midpoints of `pts`. */
const curve = (pts: P[], start = 'M') => {
  let d = `${start}${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) d += ` Q${f(pts[i][0])},${f(pts[i][1])} ${f((pts[i][0] + pts[i + 1][0]) / 2)},${f((pts[i][1] + pts[i + 1][1]) / 2)}`;
  const l = pts[pts.length - 1];
  return `${d} L${f(l[0])},${f(l[1])}`;
};

/** Rings strung along a chain: every other one is seen edge-on. */
function linkPaths(pts: P[], r: number): [string, string] {
  const out: [string, string] = ['', ''];
  const gap = r * 2.3;
  let carry = 0;
  let k = 0;
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i - 1], pts[i]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    for (; carry < l; carry += gap) {
      const [x, y] = [a[0] + ux * carry, a[1] + uy * carry];
      const long = r * 1.5;
      const deg = f((Math.atan2(uy, ux) * 180) / Math.PI);
      out[k % 2] += `M${f(x - ux * long)},${f(y - uy * long)}a${f(long)},${f(k % 2 ? r * 0.3 : r)} ${deg} 1 0 ${f(ux * long * 2)},${f(uy * long * 2)}a${f(long)},${f(k % 2 ? r * 0.3 : r)} ${deg} 1 0 ${f(-ux * long * 2)},${f(-uy * long * 2)}`;
      k++;
    }
    carry -= l;
  }
  return out;
}

export interface Bone { at: (p: Pt) => P; tilt: number }
interface Live { sims: StrandSim[]; iron?: ChainSim; paths: SVGPathElement[]; dirs: number[] }

export class StrandSet {
  private strands: Live[];
  private capes: Live[];
  constructor(private d: Design, seed: number) {
    this.strands = (d.strands ?? []).map((s, i) => ({ sims: [new StrandSim(s, seed + i * 1.7)], iron: s.kind === 'chain' ? new ChainSim(s.n, 1) : undefined, paths: [], dirs: [] }));
    this.capes = (d.capes ?? []).map((c, i) => ({ sims: c.cols.map((k, q) => new StrandSim({ ...c, len: k.len }, seed + i * 2.1 + q * 0.5)), paths: [], dirs: [] }));
  }
  bind(kind: 'strand' | 'cape', i: number, slot: number) {
    return (el: SVGPathElement | null) => { if (el) (kind === 'strand' ? this.strands : this.capes)[i].paths[slot] = el; };
  }

  /** Hair and cloth as they hang now, and picking them up again in the next shot. */
  hang(size: number) { return [...this.strands, ...this.capes].map((l) => l.sims.map((q) => q.shape(size))); }
  adopt(h: ReturnType<StrandSet['hang']> | undefined) { if (h) [...this.strands, ...this.capes].forEach((l, i) => l.sims.forEach((q, k) => q.adopt(h[i]?.[k] ?? null))); }

  /** Turned round: what hung on one side now hangs on the other, and has already settled there. */
  rehang() { for (const l of [...this.strands, ...this.capes]) l.sims.forEach((q) => { q.p.length = 0; }); }
  /** `bone` gives world positions; `local` maps world back to the group the paths are drawn in. */
  update(bone: (b: Strand['from']) => Bone, local: (p: P) => P, o: { size: number; turn: number; dt: number; time: number; wind: number; floor: number; weight: number; wet: number }) {
    this.d.strands?.forEach((s, i) => {
      const b = bone(s.from);
      const [ax, ay] = b.at([s.at[0] + (s.shift ?? 0) * o.turn, s.at[1]]);
      const dir = ((s.dir + (s.yaw ?? 0) * o.turn + (s.hang ? 0 : b.tilt)) * Math.PI) / 180;
      const { sims: [sim], iron, paths } = this.strands[i];
      if (iron) {
        // Loose iron: nothing but its own weight and the wrist it hangs from.
        iron.link = (s.len * o.size) / s.n;
        iron.update(o.dt || (iron.p.length ? 0 : 400), new Map([[0, [ax, ay]]]), { gravity: 0.0026 * o.weight - 0.00012 * (1 - o.weight), floor: o.floor, drag: 0.0014, wind: o.wind * 0.5 });
        const [flat, edge] = linkPaths(iron.p.map((p) => local(p)), s.w[0]);
        paths[0]?.setAttribute('d', flat + edge); paths[1]?.setAttribute('d', flat); paths[2]?.setAttribute('d', edge);
        return;
      }
      sim.update(ax, ay, dir, o.size, o.dt, o.time, o.wind, o.floor, o.weight, o.wet);
      const pts = sim.p.map((p) => local(p));
      const left: P[] = [];
      const right: P[] = [];
      const n = pts.length - 1;
      pts.forEach((p, k) => {
        const a = pts[Math.max(0, k - 1)];
        const c = pts[Math.min(n, k + 1)];
        const l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1;
        const u = k / n;
        const w = (s.w[0] + (s.w[1] - s.w[0]) * u + (s.belly ?? 0) * Math.sin(u * Math.PI)) * (s.kind === 'ribbon' ? 1 : 1 + 0.32 * Math.sin(u * Math.PI)) * (k ? 1 : 0.8) * (1 - 0.3 * o.wet * u);
        const nx = (-(c[1] - a[1]) / l) * w;
        const ny = ((c[0] - a[0]) / l) * w;
        left.push([p[0] + nx, p[1] + ny]);
        right.push([p[0] - nx, p[1] - ny]);
      });
      // A ribbon ends in a swallowtail, a lock in a point.
      const tip: P[] = s.kind === 'ribbon' ? [[(pts[n][0] * 3 + pts[n - 1][0]) / 4, (pts[n][1] * 3 + pts[n - 1][1]) / 4]] : [];
      paths[0]?.setAttribute('d', `${curve(left)}${tip.map((q) => ` L${f(q[0])},${f(q[1])}`).join('')} ${curve(right.reverse(), 'L')}Z`);
      paths[1]?.setAttribute('d', curve(pts.slice(0, n).map((p, k): P => [(p[0] + left[k][0]) / 2, (p[1] + left[k][1]) / 2])));
    });
    this.d.capes?.forEach((c, i) => {
      const b = bone(c.from);
      const { sims, paths } = this.capes[i];
      const cols = c.cols.map((k, q) => {
        const [ax, ay] = b.at(k.at);
        sims[q].update(ax, ay, (k.dir * Math.PI) / 180, o.size, o.dt, o.time, o.wind, o.floor, o.weight, o.wet);
        return sims[q].p.map((p) => local(p));
      });
      const [l, m, r] = [cols[0], cols[1], cols[cols.length - 1]];
      const e = l.length - 1;
      const mid = (a: P, z: P, drop: number): P => [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2 + drop];
      const hem = `Q${mid(l[e], m[e], 16).map(f)} ${m[e].map(f)} Q${mid(m[e], r[e], 16).map(f)} ${r[e].map(f)}`;
      paths[0]?.setAttribute('d', `${curve(l)} ${hem} ${curve([...r].reverse(), 'L')}Z`);
      paths[1]?.setAttribute('d', `${curve(m)} Q${mid(m[e], r[e], 16).map(f)} ${r[e].map(f)} ${curve([...r].reverse(), 'L')}Z`);
      const between = (a: P[], z: P[], u: number) => a.map((p, k): P => [p[0] + (z[k][0] - p[0]) * u, p[1] + (z[k][1] - p[1]) * u]).slice(1);
      paths[2]?.setAttribute('d', `${curve(between(l, m, 0.5))} ${curve(between(m, r, 0.5))}`);
      paths[3]?.setAttribute('d', `M${l[e].map(f)} ${hem}`);
    });
  }
}

/** `bare`: the back of this head has hair of its own, so the locks round the face stay on the other side of it. */
export function StrandPaths({ d, set, layer, bare, id }: { d: Design; set: StrandSet; layer: Strand['layer']; bare?: boolean; /** Names the cloth, so it can be drawn again over the back of whoever has turned away. */ id?: string }) {
  return (
    <>
      {d.capes?.map((c: Cape, i) => c.layer === layer && (
        <g key={`c${i}`} id={id && `${id}-${i}`} strokeLinejoin="round">
          <path ref={set.bind('cape', i, 0)} fill={c.fill} stroke={c.ink ?? INK} strokeWidth={c.ink ? 1.7 : 3} />
          <path ref={set.bind('cape', i, 1)} fill={c.shade} />
          <path ref={set.bind('cape', i, 2)} fill="none" stroke={c.ink ?? INK} strokeWidth={c.ink ? 1.4 : 2} opacity={0.45} />
          <path ref={set.bind('cape', i, 3)} fill="none" stroke={c.hem ?? c.ink ?? INK} strokeWidth={c.hem ? 4 : c.ink ? 1.6 : 2.6} />
        </g>
      ))}
      {d.strands?.map((s, i) => s.layer === layer && (s.kind === 'chain' ? (
        <g key={i} fill="none" strokeLinecap="round">
          <path ref={set.bind('strand', i, 0)} stroke={INK} strokeWidth={8} />
          <path ref={set.bind('strand', i, 1)} stroke={s.fill} strokeWidth={4} />
          <path ref={set.bind('strand', i, 2)} stroke="#6d7689" strokeWidth={4} />
        </g>
      ) : (
        <g key={i} data-face={bare && s.from === 'head' ? 'front' : undefined} strokeLinejoin="round" strokeLinecap="round">
          <path ref={set.bind('strand', i, 0)} fill={s.fill} stroke={s.ink?.[0] ?? INK} strokeWidth={s.ink?.[1] ?? 2.3} />
          <path ref={set.bind('strand', i, 1)} fill="none" stroke={s.light ?? 'none'} strokeWidth={2.4} opacity={0.8} />
        </g>
      )))}
    </>
  );
}
