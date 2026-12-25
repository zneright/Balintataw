/**
 * ANATOMY
 * An arm or a leg is one piece of flesh over two bones, not two pieces pinned
 * together. The outline is worked out afresh every frame from where the joints
 * are: it swells where the muscle is, narrows at the joint, turns the corner of
 * a bent elbow and creases on the inside of it. A limb pointing at the lens gets
 * shorter but not thinner, which is what makes a folded leg look folded.
 */
export type P = [number, number];
/** Half-widths [left, right] of the limb at places along it: 0 the root, 1 the joint, 2 the end. */
export type Build = [at: number, left: number, right: number][];

const at = (b: Build, u: number, side: 1 | 2) => {
  let i = 0;
  while (i < b.length - 2 && b[i + 1][0] < u) i++;
  const [a, c] = [b[i], b[i + 1]];
  const k = Math.min(1, Math.max(0, (u - a[0]) / (c[0] - a[0] || 1)));
  return a[side] + (c[side] - a[side]) * k * k * (3 - 2 * k);
};
export const armBuild = (u0: number, u1: number, bu: number, f0: number, f1: number, bf: number): Build => [
  [0, u0 * 1.02, u0 * 0.96], [0.2, u0 * 1.1 + bu * 0.35, u0 * 0.98], [0.5, u0 * 0.92 + bu * 0.55, u0 * 0.96 + bu * 0.7], [0.82, u1 * 0.96, u1 * 0.96],
  [1, (u1 + f0) / 2, (u1 + f0) / 2], [1.24, f0 + bf * 0.95 + 1, f0 + bf * 0.7], [1.62, (f0 + f1) / 2 + bf * 0.2, (f0 + f1) / 2], [2, f1, f1],
];
export const legBuild = (w: number): Build => [
  [0, w * 1.12, w * 1.12], [0.3, w * 1.14, w * 1.1], [0.72, w * 0.84, w * 0.82], [1, w * 0.72, w * 0.72], [1.12, w * 0.68, w * 0.68], [1.36, w * 0.86, w * 0.88], [1.7, w * 0.6, w * 0.6], [2, w * 0.52, w * 0.52],
];
/** A boot over the lower leg, from `top` (1..2) down. */
export const bootBuild = (w: number, top: number): Build => [[top, w * 0.92, w * 0.92], [top + (2 - top) * 0.45, w * 0.8, w * 0.8], [2, w * 0.68, w * 0.68]];

const f = (v: number) => v.toFixed(1);
/** A smooth line through every point. */
const through = (p: P[], move = true) => {
  let d = move ? `M${f(p[0][0])},${f(p[0][1])}` : `L${f(p[0][0])},${f(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)]; const b = p[i]; const c = p[i + 1]; const e = p[Math.min(p.length - 1, i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)},${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)},${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])},${f(c[1])}`;
  }
  return d;
};
export interface Flesh { body: string; shade: string; light: string; ink: string }
export interface Cut { from?: number; to?: number; /** Where the outline starts on each side: a shoulder is part of the chest until the armpit. */ inkL?: number; inkR?: number; cap?: boolean }

const STEPS = 7;
export function flesh(A: P, J: P, B: P, build: Build, { from = 0, to = 2, inkL = from, inkR = from, cap = true }: Cut = {}): Flesh {
  const l1 = Math.hypot(J[0] - A[0], J[1] - A[1]) || 1; const l2 = Math.hypot(B[0] - J[0], B[1] - J[1]) || 1;
  const d1: P = [(J[0] - A[0]) / l1, (J[1] - A[1]) / l1]; const d2: P = [(B[0] - J[0]) / l2, (B[1] - J[1]) / l2];
  const turn = d1[0] * d2[1] - d1[1] * d2[0];
  const cos = d1[0] * d2[0] + d1[1] * d2[1];
  const bend = Math.min(1, Math.max(0, (1 - cos) / 1.5));
  // Inside of the bend: + turns clockwise on screen, which closes the left side of it.
  const inner = turn > 0 ? 1 : 2;
  const r = 0.2;
  const spine = (u: number): { p: P; t: P } => {
    if (u <= 1 - r) return { p: [A[0] + (J[0] - A[0]) * u, A[1] + (J[1] - A[1]) * u], t: d1 };
    if (u >= 1 + r) return { p: [J[0] + (B[0] - J[0]) * (u - 1), J[1] + (B[1] - J[1]) * (u - 1)], t: d2 };
    const k = (u - 1 + r) / (2 * r);
    const a: P = [J[0] - d1[0] * l1 * r, J[1] - d1[1] * l1 * r]; const b: P = [J[0] + d2[0] * l2 * r, J[1] + d2[1] * l2 * r];
    const q = (i: 0 | 1) => (1 - k) * (1 - k) * a[i] + 2 * k * (1 - k) * J[i] + k * k * b[i];
    const t: P = [d1[0] + (d2[0] - d1[0]) * k, d1[1] + (d2[1] - d1[1]) * k];
    const m = Math.hypot(t[0], t[1]);
    // Folded flat on itself there is no direction to take from the middle: go round the outside.
    return { p: [q(0), q(1)], t: m > 0.12 ? [t[0] / m, t[1] / m] : [-d1[1] * Math.sign(turn || 1), d1[0] * Math.sign(turn || 1)] };
  };
  const us: number[] = [];
  for (let i = 0; i <= STEPS * 2; i++) us.push(from + ((to - from) * i) / (STEPS * 2));
  const edge = (side: 1 | 2, share: number, list = us) => list.map((u): P => {
    const { p, t } = spine(u);
    const near = Math.max(0, 1 - Math.abs(u - 1) / 0.42);
    let w = at(build, u, side) * share;
    if (side === inner) w *= 1 - 0.5 * bend * near; else w *= 1 + 0.24 * bend * near;
    const s = side === 1 ? 1 : -1;
    return [p[0] - t[1] * w * s, p[1] + t[0] * w * s];
  });
  const L = edge(1, 1); const R = edge(2, 1);
  const w0 = (at(build, from, 1) + at(build, from, 2)) / 2;
  const top: P[] = cap && from === 0 ? [[0.75, 0.62], [0, 0.94], [-0.75, 0.62]].map(([x, y]): P => [A[0] - d1[0] * w0 * y + d1[1] * w0 * x, A[1] - d1[1] * w0 * y - d1[0] * w0 * x]) : [];
  const w2 = at(build, to, 1);
  const e = spine(to);
  const tail: P = [e.p[0] + e.t[0] * w2 * 0.55, e.p[1] + e.t[1] * w2 * 0.55];
  // Down the left, round the end, up the right, over the cap.
  const ring = through([...L, tail, ...[...R].reverse(), ...top, L[0]]) + 'Z';
  const dark = through(edge(2, 0.22)) + through([...R].reverse(), false) + 'Z';
  const some = us.filter((u) => u > from + (to - from) * 0.1 && u < from + (to - from) * 0.9);
  const light = through(edge(1, 0.5, some));
  const line = (side: 1 | 2, start: number) => {
    const list = us.filter((u) => u >= start); const pts = edge(side, 1, list);
    if (side !== inner || bend < 0.16) return through(pts);
    // The crease: each half stops where it meets the other.
    const cut = list.findIndex((u) => u > 1);
    return cut < 2 || cut > pts.length - 2 ? through(pts) : through(pts.slice(0, cut)) + through(pts.slice(cut));
  };
  return { body: ring, shade: dark, light, ink: line(1, inkL) + line(2, inkR) };
}

/** Two bones reaching for a point. Returns the two angles, as the rig counts them. Elbows hang down and away from the body. */
export function reachFor(S: P, T: P, a: number, b: number, out: -1 | 1): { upper: number; fore: number } {
  const d = Math.min(a + b - 0.5, Math.max(Math.abs(a - b) + 0.5, Math.hypot(T[0] - S[0], T[1] - S[1])));
  const dir = Math.atan2(T[1] - S[1], T[0] - S[0]);
  const k = Math.acos(Math.min(1, Math.max(-1, (a * a + d * d - b * b) / (2 * a * d))));
  const elbow = (s: number): P => [S[0] + Math.cos(dir + s * k) * a, S[1] + Math.sin(dir + s * k) * a];
  const E = [elbow(1), elbow(-1)].sort((p, q) => q[1] + q[0] * out * 0.6 - (p[1] + p[0] * out * 0.6))[0];
  const end: P = [S[0] + Math.cos(dir) * d, S[1] + Math.sin(dir) * d];
  const deg = (p: P, q: P) => (Math.atan2(-(q[0] - p[0]), q[1] - p[1]) * 180) / Math.PI;
  return { upper: deg(S, E), fore: deg(E, end) };
}
