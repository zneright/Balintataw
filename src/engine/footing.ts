import type { BackdropId } from '../types/episode';
import { floorTilt, type Lens } from './CameraStage';
import { project, type Cam, type Mat } from './math';
import type { Ctx } from './paint';
import type { Footing } from './PlaybackEngine';

/**
 * FOOTING
 * What makes a body stand on a floor instead of in front of it: a dark seam
 * under each sole that opens as the foot lifts, the soft weight of the body
 * between them, and the long shadow the light throws across the ground.
 */
let blot: HTMLCanvasElement | null = null;
function soft() {
  if (!blot) {
    blot = document.createElement('canvas'); blot.width = blot.height = 128;
    const c = blot.getContext('2d')!; const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(8,3,12,1)'); g.addColorStop(0.45, 'rgba(8,3,12,.72)'); g.addColorStop(0.75, 'rgba(8,3,12,.24)'); g.addColorStop(1, 'rgba(8,3,12,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  }
  return blot;
}
export function paintFooting(ctx: Ctx, cam: Cam, l: Lens, list: Footing[]) {
  if (!list.length) return;
  ctx.save();
  ctx.transform(...(project(cam, 1) as Mat));
  const dab = (x: number, y: number, rx: number, ry: number, a: number) => { if (a <= 0.01) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(soft(), x - rx, y - ry, rx * 2, ry * 2); };
  for (const q of list) {
    if (q.weight <= 0.02) continue;
    const flat = floorTilt(l, q.size);
    const [a, b] = q.feet; const lift = Math.min(a.lift, b.lift);
    const cx = (a.x + b.x) / 2; const cy = Math.max(a.y, b.y);
    const up = 1 / (1 + lift / (90 * q.size));
    // Thrown shadow: two legs that run into a trunk and a head, laid down away from the light and a little towards us.
    const len = 560 * q.size * (1 + (1 - up) * 0.4);
    const [dx, dy] = [-q.side * len * 0.86, len * 0.52 * flat];
    for (const f of [a, b]) for (let i = 0; i < 5; i++) { const u = 0.03 + i * 0.075; dab(f.x + (cx - f.x) * u * 1.6 + dx * u, f.y + dy * u, 40 * q.size, Math.max(3, 34 * q.size * flat), 0.34 * q.strong * up * q.weight); }
    for (let i = 0; i < 6; i++) { const u = 0.4 + i * 0.1; dab(cx + dx * u, cy + dy * u, (78 - i * 5) * q.size, Math.max(4, 70 * q.size * flat), 0.3 * q.strong * up * q.weight * (1 - u * 0.55)); }
    // Weight, then the seam under each sole.
    dab(cx, cy, (Math.abs(b.x - a.x) / 2 + 92 * q.size), Math.max(6, 74 * q.size * flat), 0.5 * up * q.weight);
    for (const f of [a, b]) { const k = 1 / (1 + f.lift / (22 * q.size)); dab(f.x, f.y + 1, 50 * q.size * (0.8 + 0.2 * k), Math.max(5, 24 * q.size * flat + 3), 0.95 * k * q.weight); }
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}
/** What a step throws up here. */
export const underfoot = (p: BackdropId) => (/glacier|pine|snow/.test(p) ? { color: '226,236,250', amount: 0.55 } : /river|cistern|storm/.test(p) ? { color: '170,200,230', amount: 0.4 } : /lupa_bato|cliff|plaza|colosseum|ridge/.test(p) ? { color: '150,112,92', amount: 0.3 } : { color: '120,96,88', amount: 0.16 });
