/**
 * CHAIN PHYSICS
 * A chain is a row of Verlet nodes held a link apart. It is driven only by its
 * ends: the wrist that swings it and, once it has bitten, whatever it holds.
 */
export type Node = [x: number, y: number];
export class ChainSim {
  readonly p: Node[] = [];
  private q: Node[] = [];
  constructor(readonly n: number, public link: number) {}

  /** Lay the chain along a curve. Called every frame of a throw, so that it lets go with the speed it was thrown at. */
  pose(at: (u: number) => Node) {
    for (let i = 0; i <= this.n; i++) {
      const v = at(i / this.n);
      this.q[i] = this.p[i] ?? [v[0], v[1]];
      this.p[i] = v;
    }
  }
  /** `pins` hold nodes in place: 0 is the wrist. */
  update(dt: number, pins: Map<number, Node>, o: { gravity: number; floor: number; drag?: number; wind?: number }) {
    const { p, q, n } = this;
    const start = pins.get(0) ?? p[0] ?? [0, 0];
    if (!p.length || Math.hypot(p[0][0] - start[0], p[0][1] - start[1]) > 460) this.reset(start);
    const steps = Math.max(1, Math.ceil(dt / 8));
    const h = dt / steps;
    if (h <= 0) return;
    const from = [...pins].map(([i]) => [...p[i]] as Node);
    const keep = Math.exp(-(o.drag ?? 0.0022) * h);
    for (let s = 1; s <= steps; s++) {
      for (let i = 0; i <= n; i++) {
        const [x, y] = p[i];
        const vx = (x - q[i][0]) * keep + (o.wind ?? 0) * h * h;
        const vy = (y - q[i][1]) * keep + o.gravity * h * h;
        q[i] = [x, y];
        p[i] = [x + vx, y + vy];
      }
      let k = 0;
      const hold = () => { k = 0; for (const [i, [x, y]] of pins) { const a = from[k++]; const u = s / steps; p[i] = [a[0] + (x - a[0]) * u, a[1] + (y - a[1]) * u]; } };
      for (let r = 0; r < 9; r++) {
        hold();
        for (let i = 1; i <= n; i++) {
          const a = p[i - 1];
          const b = p[i];
          const dx = b[0] - a[0];
          const dy = b[1] - a[1];
          const l = Math.hypot(dx, dy) || 1e-3;
          // Links pull but never push: a loose chain may bunch up.
          if (l <= this.link) continue;
          const e = ((l - this.link) / l) * 0.5;
          a[0] += dx * e; a[1] += dy * e; b[0] -= dx * e; b[1] -= dy * e;
        }
      }
      hold();
      for (let i = 1; i <= n; i++) if (p[i][1] > o.floor) { p[i][1] = o.floor; q[i][0] = p[i][0] - (p[i][0] - q[i][0]) * 0.5; q[i][1] = o.floor; }
    }
  }
  private reset([x, y]: Node) {
    this.p.length = this.q.length = 0;
    for (let i = 0; i <= this.n; i++) { this.p.push([x, y + i * this.link]); this.q.push([x, y + i * this.link]); }
  }
  /** Velocity of a node, px per ms, given the last frame's length. */
  speed(i: number): Node { const h = 8; return [(this.p[i][0] - this.q[i][0]) / h, (this.p[i][1] - this.q[i][1]) / h]; }
}

/** One link torn loose: a rigid ring with its own spin. */
export interface LooseLink { x: number; y: number; vx: number; vy: number; rot: number; vr: number; face: number; vf: number; age: number; hot: number; down: boolean }
/** Tumbles, hangs when there is no weight, and rings off the floor when it returns. Returns true the moment it lands. */
export function tumble(l: LooseLink, dt: number, gravity: number, floor: number) {
  l.age += dt;
  if (l.down) return false;
  const still = gravity < 0.3 ? Math.exp(-0.0042 * dt) : 1;
  l.vx *= still; l.vy = l.vy * still + 0.0026 * gravity * dt;
  l.x += l.vx * dt; l.y += l.vy * dt;
  const spin = gravity < 0.3 ? 0.18 : 1;
  l.rot += l.vr * dt * spin; l.face += l.vf * dt * spin;
  if (l.y < floor || l.vy <= 0) return false;
  l.y = floor;
  if (l.vy < 0.3) { l.down = true; l.vx = 0; return false; }
  l.vy *= -0.34; l.vx *= 0.6; l.vr *= -0.6;
  return true;
}
/** Nodes coiled round a blade that runs from `grip` to `tip`. `behind` marks the half of each turn the steel hides. */
export function coil(grip: Node, tip: Node, count: number, slide: number): { at: Node; behind: boolean }[] {
  const dx = tip[0] - grip[0];
  const dy = tip[1] - grip[1];
  const l = Math.hypot(dx, dy) || 1;
  return Array.from({ length: count }, (_, i) => {
    const u = 0.34 + slide + (i / Math.max(1, count - 1)) * 0.4;
    const a = i * 1.32;
    const w = Math.sin(a) * 22;
    return { at: [grip[0] + dx * u - (dy / l) * w, grip[1] + dy * u + (dx / l) * w], behind: Math.cos(a) < -0.15 };
  });
}
