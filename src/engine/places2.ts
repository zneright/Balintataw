import type { BackdropId } from '../types/episode';
import { H, TAU, lerp, ramp, rng } from './math';
import { disc, glow, layer, poly, vgrad, withDepth, type Ctx } from './paint';
import { galleon, lighter } from './places';
import { L, R, basalt, clouds, flick, house, type Painter, type Shot } from './scenery';

/** The places of Arc 2: Alapaap, what floats beside it, and what is buried under it. */

const wrap = (v: number, n: number) => ((v % n) + n) % n;
const SPAN = R - L;

// ------------------------------------------------------------------ sky-docks
/** A mountain with nothing under it. */
export function isle(c: Ctx, x: number, y: number, s: number, storm: boolean, seed: number) {
  const r = rng(seed);
  const rock = storm ? ['#2a3040', '#1a1e2b', '#3a4356'] : ['#8d6a62', '#5b4350', '#c99a7c'];
  const top = storm ? '#2e3d3c' : '#7fa05c';
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  const under: number[][] = [[-250, 0]];
  for (let i = 1; i < 9; i++) under.push([-250 + i * 55 + (r() - 0.5) * 26, 90 + Math.sin((i / 9) * Math.PI) * 260 * (0.75 + r() * 0.5)]);
  under.push([250, 0]);
  poly(c, under, rock[0]);
  poly(c, [...under.slice(5), [30, 0]], rock[1]);
  c.strokeStyle = rock[2];
  c.lineWidth = 3;
  for (let i = 0; i < 9; i++) { const px = -200 + i * 44; c.beginPath(); c.moveTo(px, 14); c.lineTo(px + 12 + r() * 14, 60 + r() * 120); c.stroke(); }
  // The peak, terraced for rice.
  poly(c, [[-250, 0], [-170, -60], [-96, -150], [-34, -262], [10, -286], [60, -210], [128, -120], [190, -52], [250, 0]], rock[0]);
  poly(c, [[10, -286], [60, -210], [128, -120], [190, -52], [250, 0], [30, 0], [44, -120]], rock[1]);
  for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? top : storm ? '#3b4d49' : '#a3bd6c'; c.beginPath(); c.ellipse(-20 + i * 6, -14 - i * 27, 214 - i * 38, 13 - i, 0, 0, TAU); c.fill(); }
  [[-150, -20], [-60, -44], [70, -36], [160, -14]].forEach(([hx, hy]) => house(c, hx, hy, 0.62, storm ? '#1c1a22' : '#5a3a30', storm ? '#3a2c36' : '#b1452e', storm ? '#ffcf7a' : '#ffe9b0'));
  c.restore();
}
/** Golden suspension bridge between two islands. */
export function suspension(c: Ctx, x0: number, y0: number, x1: number, y1: number, s: number, storm: boolean) {
  const gold = storm ? '#8a6c34' : '#e9b04c';
  const dark = storm ? '#3e3120' : '#9a6426';
  const at = (k: number) => [lerp(x0, x1, k), lerp(y0, y1, k) + Math.sin(k * Math.PI) * 14 * s];
  const cable = (k: number) => [lerp(x0, x1, k), lerp(y0, y1, k) - 120 * s + Math.sin(k * Math.PI) * 104 * s];
  c.strokeStyle = dark; c.lineWidth = 2 * s;
  for (let i = 1; i < 24; i++) { const a = cable(i / 24); const b = at(i / 24); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
  c.strokeStyle = gold; c.lineWidth = 5 * s;
  c.beginPath(); for (let i = 0; i <= 24; i++) { const [x, y] = cable(i / 24); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
  c.strokeStyle = dark; c.lineWidth = 12 * s;
  c.beginPath(); for (let i = 0; i <= 24; i++) { const [x, y] = at(i / 24); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
  c.strokeStyle = gold; c.lineWidth = 4 * s; c.stroke();
  [[x0, y0], [x1, y1]].forEach(([x, y]) => {
    c.fillStyle = dark; c.fillRect(x - 11 * s, y - 150 * s, 22 * s, 170 * s);
    c.fillStyle = gold; c.fillRect(x - 11 * s, y - 150 * s, 9 * s, 170 * s);
    poly(c, [[x - 24 * s, y - 146 * s], [x, y - 194 * s], [x + 24 * s, y - 146 * s]], gold);
  });
}
/** Water that leaves the island and never reaches the ground. */
export function skyfall(ctx: Ctx, x: number, y: number, w: number, h: number, t: number, storm: boolean) {
  const g = vgrad(ctx, y, y + h, [[0, storm ? 'rgba(150,176,204,.7)' : 'rgba(255,253,240,.92)'], [0.55, storm ? 'rgba(130,150,180,.35)' : 'rgba(255,240,206,.5)'], [1, 'rgba(255,240,206,0)']]);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w * 1.1, y + h); ctx.lineTo(x - w * 1.1, y + h); ctx.fill();
  ctx.strokeStyle = storm ? 'rgba(210,226,244,.35)' : 'rgba(255,255,255,.8)';
  for (let i = 0; i < 7; i++) {
    const k = wrap(t * 0.00035 + i * 0.37, 1);
    ctx.globalAlpha = Math.sin(k * Math.PI) * 0.8;
    ctx.lineWidth = 2;
    const px = x + (i / 6 - 0.5) * w * (1 + k);
    ctx.beginPath(); ctx.moveTo(px, y + k * h * 0.8); ctx.lineTo(px + (i - 3), y + k * h * 0.8 + 46); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) glow(ctx, x + Math.sin(t * 0.0006 + i * 2) * w, y + h * (0.72 + i * 0.09), w * (1.8 + i * 0.5), storm ? '120,140,170' : '255,246,220', 0.4, 0.5);
}
/** Sky-ray: a manta the size of a ship, drifting on slow wings. */
export function skyRay(ctx: Ctx, x: number, y: number, s: number, t: number, tone: [string, string]) {
  const f = Math.sin(t * 0.0013) * 46;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(130, -4);
  ctx.bezierCurveTo(70, -40, 30, -60 - f * 0.5, -40, -120 - f);
  ctx.bezierCurveTo(-40, -70, -60, -30, -100, -6);
  ctx.bezierCurveTo(-60, 26, -46, 60, -52, 112 + f * 0.8);
  ctx.bezierCurveTo(20, 60 + f * 0.4, 70, 34, 130, -4);
  ctx.fillStyle = tone[0];
  ctx.fill();
  ctx.beginPath(); ctx.moveTo(130, -4); ctx.bezierCurveTo(60, 6, -40, 8, -100, -6); ctx.bezierCurveTo(-60, 26, -46, 60, -52, 112 + f * 0.8); ctx.bezierCurveTo(20, 60 + f * 0.4, 70, 34, 130, -4);
  ctx.fillStyle = tone[1]; ctx.fill();
  ctx.strokeStyle = tone[1]; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-98, -6); ctx.quadraticCurveTo(-190, 6 + f * 0.4, -290, -14 - f * 0.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(122, -8); ctx.quadraticCurveTo(154, -26, 160, -6); ctx.moveTo(122, 2); ctx.quadraticCurveTo(152, 12, 158, 14); ctx.stroke();
  ctx.fillStyle = '#ffe9b0'; [40, 8, -24, -54].forEach((k) => { ctx.beginPath(); ctx.arc(k, -6, 4, 0, TAU); ctx.fill(); });
  ctx.restore();
}
/** Pale Scale diplomatic airship: a silver whale with too many windows. */
export function paleShip(ctx: Ctx, x: number, y: number, s: number, t: number) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 0.0008) * 7);
  ctx.scale(s, s);
  poly(ctx, [[-520, -60], [-380, -190], [-60, -240], [300, -210], [520, -90], [560, -20], [420, 60], [-300, 80], [-480, 20]], '#8f9aae');
  poly(ctx, [[-480, 20], [-520, -60], [-200, -40], [560, -20], [420, 60], [-300, 80]], '#4a5366');
  ctx.strokeStyle = '#dfe7f3'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-520, -60); ctx.lineTo(-380, -190); ctx.lineTo(-60, -240); ctx.lineTo(300, -210); ctx.lineTo(520, -90); ctx.stroke();
  ctx.strokeStyle = '#5b6579'; ctx.lineWidth = 3;
  for (let i = -4; i < 6; i++) { ctx.beginPath(); ctx.moveTo(i * 92 - 20, -224 + Math.abs(i) * 7); ctx.quadraticCurveTo(i * 92 + 26, -120, i * 92, 66); ctx.stroke(); }
  poly(ctx, [[-240, 78], [260, 70], [200, 150], [-190, 150]], '#2c3342');
  for (let i = 0; i < 9; i++) { ctx.fillStyle = '#dff0ff'; ctx.fillRect(-180 + i * 42, 96, 22, 26); }
  poly(ctx, [[-470, -120], [-640, -250], [-600, -60], [-650, 60], [-480, 10]], '#6c778c');
  // The white banner of a truce, and the overlapping scales on it.
  ctx.fillStyle = '#eef3fb'; ctx.beginPath(); ctx.moveTo(300, 60); ctx.lineTo(420, 60); ctx.lineTo(414 + Math.sin(t * 0.003) * 10, 250); ctx.lineTo(360, 226); ctx.lineTo(306 + Math.sin(t * 0.003) * 10, 250); ctx.fill();
  ctx.strokeStyle = '#66718a'; ctx.lineWidth = 5;
  [[340, 110], [380, 110], [360, 146]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 18, 0, Math.PI); ctx.stroke(); });
  lighter(ctx, () => { for (let i = 0; i < 9; i++) glow(ctx, -169 + i * 42, 109, 46, '190,224,255', 0.4); glow(ctx, 0, 170, 320, '160,196,255', 0.35, 0.3); });
  ctx.restore();
}

/** Alapaap's banner of the sun over a horned okir arch. */
function grandGate(c: Ctx) {
  const stone = '#efe2cb', shade = '#b99a86', gold = '#e6ac46';
  c.fillStyle = shade; c.fillRect(L, 250, SPAN, 420);
  c.fillStyle = stone; c.fillRect(L, 250, SPAN, 26);
  for (let x = L; x < R; x += 118) { c.fillStyle = '#a28472'; c.beginPath(); c.arc(x + 58, 430, 36, Math.PI, 0); c.rect(x + 22, 430, 72, 240); c.fill(); c.fillStyle = stone; c.fillRect(x, 276, 14, 394); }
  // Two towers and the leaf between them.
  [[470, -1], [1130, 1]].forEach(([x, s]) => {
    c.fillStyle = stone; c.fillRect(x - 92, -40, 184, 720);
    c.fillStyle = shade; c.fillRect(x + (s > 0 ? 10 : 20), -40, 82, 720);
    for (let k = 0; k < 3; k++) { const y = -40 - k * 70; const q = 150 - k * 36; c.fillStyle = k % 2 ? '#a9452e' : gold; c.beginPath(); c.moveTo(x - q, y + 10); c.quadraticCurveTo(x - q * 0.5, y - 6, x - q * 0.36, y - 62); c.lineTo(x + q * 0.36, y - 62); c.quadraticCurveTo(x + q * 0.5, y - 6, x + q, y + 10); c.quadraticCurveTo(x, y + 30, x - q, y + 10); c.fill(); }
    c.fillStyle = '#a4202c'; poly(c, [[x - 44, 60], [x + 44, 60], [x + 44, 340], [x, 372], [x - 44, 340]], '#a4202c');
    c.fillStyle = gold; disc(c, x, 180, 22, gold);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; poly(c, [[x + Math.cos(a - 0.2) * 27, 180 + Math.sin(a - 0.2) * 27], [x + Math.cos(a) * 42, 180 + Math.sin(a) * 42], [x + Math.cos(a + 0.2) * 27, 180 + Math.sin(a + 0.2) * 27]], gold); }
  });
  c.fillStyle = '#5a3324'; c.beginPath(); c.moveTo(562, 680); c.lineTo(562, 330); c.quadraticCurveTo(800, 90, 1038, 330); c.lineTo(1038, 680); c.fill();
  c.strokeStyle = gold; c.lineWidth = 15; c.stroke();
  c.lineWidth = 5; c.strokeStyle = '#c98a34';
  c.beginPath(); c.moveTo(800, 214); c.lineTo(800, 680); c.stroke();
  for (let i = 0; i < 5; i++) [-1, 1].forEach((s) => { const y = 350 + i * 66; c.beginPath(); c.arc(800 + s * 118, y, 34, s > 0 ? 0.4 : 2.7, s > 0 ? 4.6 : 6.9); c.stroke(); });
  // The Water delegation's balcony.
  c.fillStyle = '#6f8fae'; c.fillRect(1290, 330, 520, 30);
  c.fillStyle = '#dfeaf2'; c.fillRect(1290, 322, 520, 10);
  for (let x = 1300; x < 1800; x += 34) { c.fillStyle = '#a9c3d6'; c.fillRect(x, 360, 10, 62); }
  c.fillStyle = '#6f8fae'; c.fillRect(1290, 420, 520, 18);
  poly(c, [[1340, 438], [1430, 438], [1430, 610], [1340, 610]], '#26508a');
  c.strokeStyle = '#d5efff'; c.lineWidth = 6; [500, 530, 560].forEach((y) => { c.beginPath(); c.moveTo(1356, y); c.quadraticCurveTo(1372, y - 18, 1386, y); c.quadraticCurveTo(1400, y + 18, 1416, y); c.stroke(); });
}

const skyDocks: Painter = {
  back({ ctx, cam, time: t, spec }) {
    const storm = !!spec.rain;
    layer(ctx, cam, 0, `dk-sky${storm}`, (c) => {
      c.fillStyle = vgrad(c, -200, 900, storm ? [[0, '#070a13'], [0.5, '#1b2435'], [1, '#3d4a61']] : [[0, '#1b4f92'], [0.42, '#6fb0cf'], [0.72, '#ffe0a0'], [1, '#fff4d2']]);
      c.fillRect(L, -240, SPAN, H + 480);
      clouds(c, 201, -200, 380, storm ? '34,42,60' : '255,244,220', storm ? 0.9 : 0.35, 42);
    });
    if (storm) withDepth(ctx, cam, 0.05, () => lightning(ctx, t, 1180, 360));
    else withDepth(ctx, cam, 0.06, () => lighter(ctx, () => { glow(ctx, 420, 260, 620, '255,226,160', 0.8); glow(ctx, 420, 260, 130, '255,250,226', 1); }));
    if (spec.rigging) return rigging(ctx, cam, t);
    if (spec.gate) {
      layer(ctx, cam, 0.45, 'dk-gate', grandGate);
      layer(ctx, cam, 1, 'dk-plaza', (c) => {
        c.fillStyle = vgrad(c, 660, 1140, [[0, '#d9c2a2'], [0.3, '#b8977b'], [1, '#5d4438']]);
        c.fillRect(L, 664, SPAN, 700);
        c.strokeStyle = 'rgba(98,66,48,.55)'; c.lineWidth = 3;
        for (let i = -12; i < 13; i++) { c.beginPath(); c.moveTo(800 + i * 90, 664); c.lineTo(800 + i * 260, 1140); c.stroke(); }
        [700, 752, 826, 930].forEach((y) => { c.beginPath(); c.moveTo(L, y); c.lineTo(R, y); c.stroke(); });
        c.strokeStyle = '#e0a640'; c.lineWidth = 7;
        [420, 300].forEach((q) => { c.beginPath(); c.ellipse(800, 860, q, q * 0.2, 0, 0, TAU); c.stroke(); });
      });
      return;
    }
    withDepth(ctx, cam, 0.12, () => { for (let i = 0; i < 10; i++) glow(ctx, L + wrap(i * 263 + t * 0.012, SPAN), 640 + (i % 4) * 40, 330, storm ? '58,68,92' : '255,216,140', 0.8, 0.32); });
    layer(ctx, cam, 0.2, `dk-far${storm}`, (c) => {
      isle(c, 120, 420, 0.5, storm, 211); isle(c, 640, 330, 0.42, storm, 212); isle(c, 1130, 400, 0.55, storm, 213); isle(c, 1620, 320, 0.46, storm, 214);
      suspension(c, 240, 410, 540, 330, 0.5, storm); suspension(c, 740, 330, 1000, 396, 0.5, storm); suspension(c, 1264, 396, 1510, 322, 0.5, storm);
    });
    withDepth(ctx, cam, 0.2, () => { skyfall(ctx, 60, 424, 20, 300, t, storm); skyfall(ctx, 700, 334, 16, 330, t + 500, storm); skyfall(ctx, 1210, 404, 24, 320, t + 900, storm); });
    withDepth(ctx, cam, 0.28, () => {
      const tone: [string, string] = storm ? ['#2d3a52', '#1a2234'] : ['#4f7ea6', '#2f547c'];
      skyRay(ctx, L + wrap(300 + t * 0.03, SPAN + 600) - 300, 190 + Math.sin(t * 0.0006) * 26, 0.8, t, tone);
      skyRay(ctx, L + wrap(1500 + t * 0.022, SPAN + 600) - 300, 96, 0.44, t + 900, tone);
    });
    layer(ctx, cam, 0.42, `dk-mid${storm}`, (c) => {
      isle(c, 170, 540, 1.06, storm, 221); isle(c, 1440, 500, 1.2, storm, 222);
      suspension(c, 420, 536, 1160, 498, 1.05, storm);
    });
    withDepth(ctx, cam, 0.42, () => { skyfall(ctx, 40, 548, 52, 420, t, storm); skyfall(ctx, 1590, 506, 64, 440, t + 700, storm); skyfall(ctx, 1300, 506, 30, 400, t + 1300, storm); });
    withDepth(ctx, cam, 0.56, () => {
      if (spec.airship) paleShip(ctx, 1010, 430, 0.86, t);
      else { galleon(ctx, 1080, 610 + Math.sin(t * 0.001) * 8, 0.6, storm, t); galleon(ctx, 470, 700 + Math.sin(t * 0.0012) * 6, 0.32, true, t); }
      for (let i = 0; i < 12; i++) glow(ctx, L + wrap(i * 217 + t * 0.03, SPAN), 790 + (i % 3) * 30, 300, storm ? '50,60,84' : i % 3 ? '255,212,130' : '255,248,224', 0.85, 0.32);
    });
    layer(ctx, cam, 1, `dk-pier${storm}`, (c) => {
      c.fillStyle = vgrad(c, 800, 1120, storm ? [[0, '#4a4f60'], [0.2, '#2b3040'], [1, '#0d1018']] : [[0, '#e3cba6'], [0.2, '#a57f62'], [1, '#3b2520']]);
      c.fillRect(L, 806, SPAN, 500);
      c.strokeStyle = storm ? '#171b27' : '#7a563f'; c.lineWidth = 4;
      for (let i = -13; i < 14; i++) { c.beginPath(); c.moveTo(800 + i * 96, 806); c.lineTo(800 + i * 190, 1140); c.stroke(); }
      [838, 900, 990].forEach((y) => { c.beginPath(); c.moveTo(L, y); c.lineTo(R, y); c.stroke(); });
      c.fillStyle = storm ? '#7a6230' : '#e8ae48'; c.fillRect(L, 802, SPAN, 8);
      [-60, 210, 1390, 1660].forEach((x) => { c.fillStyle = storm ? '#1c2130' : '#8a5a3a'; c.fillRect(x, 664, 34, 150); c.fillStyle = storm ? '#7a6230' : '#e8ae48'; c.fillRect(x - 7, 654, 48, 14); c.beginPath(); c.arc(x + 17, 646, 13, 0, TAU); c.fill(); });
      c.strokeStyle = storm ? '#3b3f4e' : '#c08a4a'; c.lineWidth = 9;
      [[-43, 227], [1407, 1677]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, 700); c.quadraticCurveTo((a + b) / 2, 772, b, 700); c.stroke(); });
    });
    if (storm) withDepth(ctx, cam, 1, () => { ctx.fillStyle = 'rgba(180,206,240,.10)'; for (let i = 0; i < 26; i++) { const k = wrap(t * 0.0016 + i * 0.381, 1); ctx.strokeStyle = `rgba(200,220,250,${0.5 * (1 - k)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(L + wrap(i * 419, SPAN), 830 + (i % 7) * 34, 6 + k * 26, 2 + k * 6, 0, 0, TAU); ctx.stroke(); } });
  },
  front({ ctx, cam, time: t, spec }) {
    if (!spec.rigging) return;
    // Loose lines whip across the lens.
    withDepth(ctx, cam, 1.35, () => {
      ctx.strokeStyle = '#2b1914'; ctx.lineCap = 'round';
      [[150, 14], [1420, 17]].forEach(([x, w], i) => { ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x - 60, -300); ctx.quadraticCurveTo(x + Math.sin(t * 0.002 + i * 2) * 60, 400, x + 40 + Math.sin(t * 0.0016 + i) * 30, 1200); ctx.stroke(); });
    });
  },
};
/** Aloft on the galleon: the spar is the floor, and the floor sways. */
function rigging(ctx: Ctx, cam: Shot['cam'], t: number) {
  withDepth(ctx, cam, 0.18, () => { for (let i = 0; i < 16; i++) glow(ctx, L + wrap(i * 191 - t * 0.16, SPAN), 470 + (i % 5) * 110, 300, i % 3 ? '255,220,150' : '255,250,232', 0.75, 0.3); });
  const sway = Math.sin(t * 0.0011);
  withDepth(ctx, cam, 0.55, () => {
    const sail = (x: number, y: number, w: number, h: number, a: string, b: string, p: number) => {
      const k = Math.sin(t * 0.002 + p) * 34;
      const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, a); g.addColorStop(1, b);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + 20); ctx.quadraticCurveTo(x + w + 60 + k, y + h * 0.5, x + w - 20, y + h); ctx.quadraticCurveTo(x + w * 0.5, y + h - 60 + k * 0.5, x, y + h - 20); ctx.quadraticCurveTo(x + 40 + k, y + h * 0.5, x, y); ctx.fill();
      ctx.strokeStyle = 'rgba(110,50,30,.55)'; ctx.lineWidth = 4; ctx.stroke();
      ctx.lineWidth = 2;
      for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + (w * i) / 5, y + 8); ctx.quadraticCurveTo(x + (w * i) / 5 + 46 + k, y + h * 0.5, x + (w * i) / 5, y + h - 26); ctx.stroke(); }
    };
    ctx.save(); ctx.translate(800, 1200); ctx.rotate(sway * 0.025); ctx.translate(-800, -1200);
    sail(-180, -160, 620, 760, '#ffe6b0', '#d97a40', 0); sail(560, -220, 560, 700, '#f6c98c', '#b9502f', 1.4); sail(1220, -120, 620, 800, '#ffe0a0', '#cf6b36', 2.6);
    ctx.fillStyle = '#4a2a1d'; [470, 1165].forEach((x) => { ctx.fillRect(x, -300, 42, 1700); ctx.fillStyle = '#7b4a30'; ctx.fillRect(x, -300, 12, 1700); ctx.fillStyle = '#4a2a1d'; });
    ctx.restore();
  });
  withDepth(ctx, cam, 1, () => {
    ctx.strokeStyle = '#5c3a26'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const x = L + 80 + i * 380; ctx.beginPath(); ctx.moveTo(x, 860); ctx.quadraticCurveTo(x + 70 + sway * 40, 420, x + 180, -300); ctx.stroke(); }
    ctx.lineWidth = 3;
    for (let k = 0; k < 13; k++) { ctx.beginPath(); ctx.moveTo(-20 + k * 7, 840 - k * 84); ctx.lineTo(360 + k * 7, 840 - k * 84); ctx.stroke(); }
    // The yard they are running on.
    ctx.fillStyle = vgrad(ctx, 838, 912, [[0, '#b0713f'], [0.3, '#7a4a2c'], [1, '#2c1711']]);
    ctx.fillRect(L, 840, SPAN, 70);
    ctx.fillStyle = '#e2a65e'; ctx.fillRect(L, 840, SPAN, 7);
    for (let x = L; x < R; x += 214) { ctx.fillStyle = '#d9c9a4'; ctx.fillRect(x, 834, 26, 82); ctx.fillStyle = '#8c7a5a'; ctx.fillRect(x + 16, 834, 10, 82); }
    const g = vgrad(ctx, 908, 1400, [[0, '#f0c284'], [1, '#a24a2c']]);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(L, 908); ctx.lineTo(R, 908); ctx.lineTo(R, 1400); ctx.quadraticCurveTo(800, 1240 + sway * 60, L, 1400); ctx.fill();
  });
}
/** Distant strikes on an irregular clock. Pure in time, so scrubbing repeats them. */
export function lightning(ctx: Ctx, t: number, x: number, reach: number) {
  const n = Math.floor(t / 2700);
  const k = t - n * 2700 - 900 - ((n * 733) % 1100);
  if (k < 0 || k > 420) return;
  const a = (k < 70 ? 1 : k < 130 ? 0.25 : 1 - (k - 130) / 290);
  lighter(ctx, () => {
    const bx = x + ((n * 577) % 900) - 450;
    glow(ctx, bx, 120, 900, '150,176,240', a * 0.7);
    const r = rng(n + 5);
    ctx.strokeStyle = `rgba(236,244,255,${a})`; ctx.lineWidth = 6; ctx.lineJoin = 'round';
    let px = bx; let py = -240;
    ctx.beginPath(); ctx.moveTo(px, py);
    while (py < reach) { px += (r() - 0.5) * 120; py += 40 + r() * 46; ctx.lineTo(px, py); }
    ctx.stroke();
  });
}

// ---------------------------------------------------------------- moon-cistern
const cistern: Painter = {
  back({ ctx, cam, time: t, elapsed, spec }) {
    layer(ctx, cam, 0.25, 'mc-wall', (c) => {
      c.fillStyle = vgrad(c, -200, 760, [[0, '#050914'], [0.55, '#0f2038'], [1, '#1d4260']]);
      c.fillRect(L, -240, SPAN, H + 480);
      // The vault: rings of cut stone closing on a crescent.
      for (let i = 9; i >= 0; i--) { c.fillStyle = i % 2 ? '#13263f' : '#0d1c31'; c.beginPath(); c.ellipse(800, -20, 170 + i * 128, 62 + i * 52, 0, 0, TAU); c.fill(); c.strokeStyle = '#29486a'; c.lineWidth = 3; c.stroke(); }
      c.save(); c.translate(0, 96);
      disc(c, 800, -10, 124, '#081222');
      c.save(); c.beginPath(); c.arc(800, -10, 112, 0, TAU); c.arc(842, -26, 96, 0, TAU, true); c.fillStyle = '#f2fbff'; c.fill('evenodd'); c.restore();
      c.beginPath(); c.arc(842, -26, 96, 0, TAU); c.fillStyle = '#0a1628'; c.fill();
      c.restore();
    });
    layer(ctx, cam, 0.4, 'mc-pillars', (c) => {
      const r = rng(301);
      for (let i = 0; i < 12; i++) {
        const a = (i / 11) * Math.PI;
        const x = 800 - Math.cos(a) * 1060;
        const y = 560 + Math.sin(a) * 40;
        const w = 60 + Math.abs(Math.cos(a)) * 44;
        c.fillStyle = '#16304d'; c.fillRect(x - w / 2, 60, w, y - 10);
        c.fillStyle = '#2f5a7c'; c.fillRect(x - w / 2, 60, w * 0.22, y - 10);
        c.fillStyle = '#0a1a2e'; c.fillRect(x + w * 0.2, 60, w * 0.3, y - 10);
        c.strokeStyle = '#4d86a6'; c.lineWidth = 3;
        for (let k = 0; k < 4; k++) { const yy = 150 + k * 104 + r() * 16; c.beginPath(); c.arc(x - 6, yy, w * 0.24, 0.5, 5.2); c.stroke(); c.beginPath(); c.moveTo(x - w * 0.42, yy + 44); c.quadraticCurveTo(x, yy + 30, x + w * 0.42, yy + 44); c.stroke(); }
        c.fillStyle = '#3a6888'; c.fillRect(x - w * 0.7, 52, w * 1.4, 20); c.fillRect(x - w * 0.7, y + 40, w * 1.4, 22);
      }
      // Carved ledge where the wall meets the water.
      c.fillStyle = '#0c1c30'; c.fillRect(L, 612, SPAN, 40);
      c.fillStyle = '#4d86a6'; c.fillRect(L, 612, SPAN, 4);
    });
    // Mirror-still water, carrying its own light.
    withDepth(ctx, cam, 0.7, () => {
      ctx.fillStyle = vgrad(ctx, 640, 1100, [[0, '#3f94b0'], [0.18, '#1f6484'], [0.6, '#0d3450'], [1, '#04101f']]);
      ctx.fillRect(L, 642, SPAN, 700);
      lighter(ctx, () => {
        glow(ctx, 800, 700, 760, '120,220,246', 0.5, 0.2);
        // The crescent, lying in the water.
        ctx.save(); ctx.translate(800, 760); ctx.scale(1, 0.3); ctx.fillStyle = 'rgba(226,248,255,.62)'; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.arc(54, 20, 128, 0, TAU, true); ctx.fill('evenodd'); ctx.restore();
        for (let i = 0; i < 6; i++) { const k = wrap(t * 0.00012 + i / 6, 1); ctx.strokeStyle = `rgba(190,240,255,${0.34 * (1 - k)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(800, 800, 90 + k * 1000, 18 + k * 190, 0, 0, TAU); ctx.stroke(); }
      });
    });
    withDepth(ctx, cam, 0.5, () => lighter(ctx, () => { ctx.globalAlpha = 0.15 + 0.03 * Math.sin(t * 0.0007); poly(ctx, [[706, 90], [778, 176], [1070, 820], [500, 820]], '#bfe9ff'); ctx.globalAlpha = 1; for (let i = 0; i < 18; i++) glow(ctx, 560 + wrap(i * 97, 480), wrap(i * 131 - t * 0.014, 760), 9, '210,244,255', 0.5 + 0.4 * Math.sin(t * 0.002 + i)); }));
    if (spec.mirrorAt !== undefined) {
      const k = spec.mirrorAt < 0 ? 1 : ramp(elapsed, spec.mirrorAt, 1300, 'out');
      withDepth(ctx, cam, 0.75, () => tideMirror(ctx, 800, lerp(760, 330, k), 270 * k, t));
    }
    layer(ctx, cam, 1, 'mc-steps', (c) => {
      // A ring of stone just under the surface: they seem to stand on the moon.
      c.fillStyle = 'rgba(12,34,54,.94)'; c.beginPath(); c.ellipse(800, 930, 900, 104, 0, 0, TAU); c.fill();
      c.strokeStyle = '#5fa3c2'; c.lineWidth = 5; c.stroke();
      c.strokeStyle = 'rgba(120,200,226,.6)'; c.lineWidth = 3;
      [680, 470].forEach((q) => { c.beginPath(); c.ellipse(800, 926, q, q * 0.11, 0, 0, TAU); c.stroke(); });
      for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU; c.beginPath(); c.moveTo(800 + Math.cos(a) * 680, 926 + Math.sin(a) * 75); c.lineTo(800 + Math.cos(a) * 890, 930 + Math.sin(a) * 102); c.stroke(); }
    });
  },
};
/** A standing disc of water, holding pictures. */
function tideMirror(ctx: Ctx, x: number, y: number, r: number, t: number) {
  if (r < 4) return;
  const edge = (q: number) => { ctx.beginPath(); for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU; const d = q + Math.sin(a * 5 + t * 0.003) * q * 0.03 + Math.sin(a * 9 - t * 0.004) * q * 0.018; const px = x + Math.cos(a) * d; const py = y + Math.sin(a) * d; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.closePath(); };
  lighter(ctx, () => glow(ctx, x, y, r * 2.1, '110,210,246', 0.6));
  edge(r);
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, 0, x, y, r); g.addColorStop(0, '#d9f7ff'); g.addColorStop(0.4, '#4fa6c8'); g.addColorStop(1, '#0d3e62');
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip();
  // Six crowns, one of them always sliding out of focus.
  for (let i = 0; i < 6; i++) { const px = x + (i - 2.5) * r * 0.3 + Math.sin(t * 0.0012 + i) * 6; const h = r * (i === 5 ? 0.5 : 0.6); ctx.fillStyle = i === 5 ? 'rgba(6,8,18,.85)' : 'rgba(8,38,62,.72)'; ctx.beginPath(); ctx.moveTo(px - r * 0.13, y + r); ctx.lineTo(px - r * 0.1, y + r * 0.2 - h * 0.4); ctx.quadraticCurveTo(px, y - h, px + r * 0.1, y + r * 0.2 - h * 0.4); ctx.lineTo(px + r * 0.13, y + r); ctx.fill(); }
  for (let i = 0; i < 9; i++) { ctx.strokeStyle = 'rgba(226,250,255,.28)'; ctx.lineWidth = 3; ctx.beginPath(); const yy = y - r + (i / 9) * r * 2 + Math.sin(t * 0.001 + i) * 8; ctx.moveTo(x - r, yy); ctx.quadraticCurveTo(x, yy + Math.sin(t * 0.002 + i * 2) * 22, x + r, yy); ctx.stroke(); }
  ctx.restore();
  edge(r); ctx.strokeStyle = '#eafcff'; ctx.lineWidth = 7; ctx.stroke();
  edge(r * 1.12); ctx.strokeStyle = 'rgba(150,226,250,.5)'; ctx.lineWidth = 3; ctx.stroke();
}

// ------------------------------------------------------------------- colosseum
const CROWNS = [
  { cloth: '#b3202a', ink: '#ffcf66', mark: 'fire' }, { cloth: '#234f94', ink: '#cfefff', mark: 'water' }, { cloth: '#dfe9e4', ink: '#2f8f8a', mark: 'wind' },
  { cloth: '#7a5230', ink: '#ffd9a0', mark: 'earth' }, { cloth: '#2f6b3c', ink: '#d6f0a0', mark: 'nature' },
] as const;
function crownMark(c: Ctx, m: string, x: number, y: number, s: number, ink: string) {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = c.strokeStyle = ink; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath();
  if (m === 'fire') { c.moveTo(0, -44); c.bezierCurveTo(40, -4, 34, 34, 0, 44); c.bezierCurveTo(-34, 34, -40, -4, 0, -44); c.fill(); }
  else if (m === 'water') { for (const y0 of [-22, 4, 30]) { c.moveTo(-38, y0); c.quadraticCurveTo(-19, y0 - 24, 0, y0); c.quadraticCurveTo(19, y0 + 24, 38, y0); } c.stroke(); }
  else if (m === 'wind') { c.arc(4, -12, 22, 2.6, 7.4); c.moveTo(-40, 14); c.quadraticCurveTo(0, 2, 40, 18); c.moveTo(-28, 34); c.quadraticCurveTo(4, 24, 30, 36); c.stroke(); }
  else if (m === 'earth') { c.moveTo(-42, 34); c.lineTo(-14, -26); c.lineTo(4, 6); c.lineTo(20, -14); c.lineTo(44, 34); c.closePath(); c.fill(); }
  else { c.moveTo(0, 42); c.lineTo(0, -40); c.moveTo(0, 14); c.quadraticCurveTo(30, 4, 34, -20); c.moveTo(0, 2); c.quadraticCurveTo(-30, -8, -34, -32); c.stroke(); }
  c.restore();
}
/** Raised arms and heads, bouncing in waves. */
function crowd(ctx: Ctx, y: number, n: number, s: number, col: string, t: number, seed: number) {
  ctx.fillStyle = col;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = L + (i / n) * SPAN + ((i * 37 + seed) % 11);
    const j = Math.max(0, Math.sin(t * 0.006 + i * 0.35 + seed)) * 9 * s;
    ctx.moveTo(x + 9 * s, y - j); ctx.arc(x, y - j, 9 * s, 0, TAU);
    ctx.rect(x - 12 * s, y + 7 * s - j, 24 * s, 34 * s);
    if ((i * 7 + seed) % 3 === 0) { ctx.rect(x - 15 * s, y - 24 * s - j, 5 * s, 34 * s); ctx.rect(x + 11 * s, y - 28 * s - j, 5 * s, 38 * s); }
  }
  ctx.fill();
}
const colosseum: Painter = {
  back({ ctx, cam, time: t, elapsed, spec }) {
    layer(ctx, cam, 0, 'co-sky', (c) => { c.fillStyle = vgrad(c, -200, 700, [[0, '#2a72b8'], [0.5, '#94cbe0'], [1, '#fff0c0']]); c.fillRect(L, -240, SPAN, H + 480); clouds(c, 401, -160, 300, '255,255,246', 0.5, 34); });
    withDepth(ctx, cam, 0.05, () => lighter(ctx, () => { glow(ctx, 1160, -40, 760, '255,240,190', 0.9); glow(ctx, 1160, -40, 150, '255,255,240', 1); }));
    if (spec.rampart) {
      // The roofline above the stands: tile, sky, and a very long way down.
      withDepth(ctx, cam, 0.25, () => { for (let i = 0; i < 9; i++) glow(ctx, L + wrap(i * 293 + t * 0.02, SPAN), 620 + (i % 3) * 50, 330, '255,250,230', 0.7, 0.3); });
      layer(ctx, cam, 0.5, 'co-below', (c) => { c.fillStyle = '#c9a57c'; c.beginPath(); c.ellipse(800, 1010, 980, 220, 0, 0, TAU); c.fill(); c.fillStyle = '#ecd3a2'; c.beginPath(); c.ellipse(800, 1010, 620, 128, 0, 0, TAU); c.fill(); c.strokeStyle = '#a4202c'; c.lineWidth = 6; c.stroke(); });
      layer(ctx, cam, 1, 'co-roof', (c) => {
        for (let row = 0; row < 7; row++) for (let i = 0; i < 44; i++) { const x = L + i * 58 + (row % 2) * 29; const y = 816 + row * 50; c.fillStyle = (i + row) % 3 ? '#a8432c' : '#8c3323'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 58, y); c.lineTo(x + 58, y + 40); c.quadraticCurveTo(x + 29, y + 66, x, y + 40); c.fill(); c.strokeStyle = '#4d1912'; c.lineWidth = 3; c.stroke(); }
        c.fillStyle = '#e6ac46'; c.fillRect(L, 802, SPAN, 18);
        [130, 1470].forEach((x) => { c.beginPath(); c.moveTo(x - 60, 806); c.quadraticCurveTo(x - 10, 780, x, 640); c.quadraticCurveTo(x + 40, 760, x + 70, 806); c.fill(); });
      });
      return;
    }
    layer(ctx, cam, 0.3, 'co-far', (c) => {
      // Three tiers, open to the sky.
      for (let k = 0; k < 3; k++) {
        const y = 150 + k * 118;
        c.fillStyle = k % 2 ? '#d2b288' : '#e6cda2'; c.fillRect(L, y, SPAN, 126);
        c.fillStyle = 'rgba(90,56,40,.72)'; for (let x = L; x < R; x += 84) { c.beginPath(); c.arc(x + 42, y + 60, 30, Math.PI, 0); c.rect(x + 12, y + 60, 60, 60); c.fill(); }
        c.fillStyle = '#e8ae48'; c.fillRect(L, y - 5, SPAN, 9);
      }
      for (let x = L; x < R; x += 252) { c.fillStyle = '#f4e4c2'; c.fillRect(x, 70, 26, 440); c.fillStyle = '#b98f6a'; c.fillRect(x + 16, 70, 10, 440); poly(c, [[x - 14, 72], [x + 13, 10], [x + 40, 72]], '#a8432c'); }
    });
    withDepth(ctx, cam, 0.3, () => { crowd(ctx, 236, 92, 0.8, '#5c3a34', t, 3); crowd(ctx, 354, 84, 0.95, '#4a2c2c', t, 9); });
    // Five banners, taller than houses.
    withDepth(ctx, cam, 0.4, () => CROWNS.forEach((b, i) => {
      const x = 120 + i * 340; const s = Math.sin(t * 0.0016 + i) * 16;
      ctx.fillStyle = '#6d4a2c'; ctx.fillRect(x - 84, -70, 168, 12);
      ctx.fillStyle = b.cloth; ctx.beginPath(); ctx.moveTo(x - 72, -60); ctx.lineTo(x + 72, -60); ctx.quadraticCurveTo(x + 72 + s, 150, x + 70 + s * 0.6, 330); ctx.lineTo(x + s * 0.6, 382); ctx.lineTo(x - 74 + s * 0.6, 330); ctx.quadraticCurveTo(x - 72 + s, 150, x - 72, -60); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.17)'; ctx.beginPath(); ctx.moveTo(x + 26, -60); ctx.lineTo(x + 72, -60); ctx.quadraticCurveTo(x + 72 + s, 150, x + 70 + s * 0.6, 330); ctx.lineTo(x + 26 + s * 0.6, 362); ctx.fill();
      ctx.strokeStyle = b.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 58, -44); ctx.quadraticCurveTo(x - 58 + s, 150, x - 60 + s * 0.6, 316); ctx.lineTo(x + s * 0.6, 358); ctx.lineTo(x + 56 + s * 0.6, 316); ctx.quadraticCurveTo(x + 58 + s, 150, x + 58, -44); ctx.stroke();
      crownMark(ctx, b.mark, x + s * 0.7, 140, 1.15, b.ink);
    }));
    if (spec.stands) {
      layer(ctx, cam, 0.7, 'co-box', (c) => {
        c.fillStyle = '#e9d2aa'; c.fillRect(L, 520, SPAN, 700); c.fillStyle = '#b58a62'; for (let y = 600; y < 1100; y += 84) c.fillRect(L, y, SPAN, 12);
        for (let x = L; x < R; x += 320) { c.fillStyle = '#f7e8c8'; c.fillRect(x, 120, 40, 440); c.fillStyle = '#c49a70'; c.fillRect(x + 26, 120, 14, 440); }
        c.fillStyle = '#a4202c'; c.beginPath(); c.moveTo(L, 40); c.lineTo(R, 40); c.lineTo(R, 130); for (let x = R; x > L; x -= 80) c.quadraticCurveTo(x - 40, 190, x - 80, 130); c.fill();
        c.fillStyle = '#e8ae48'; c.fillRect(L, 34, SPAN, 12);
      });
      return;
    }
    layer(ctx, cam, 0.5, 'co-near', (c) => {
      c.fillStyle = '#d9bb8d'; c.fillRect(L, 470, SPAN, 200); c.fillStyle = '#8e6546'; c.fillRect(L, 640, SPAN, 40);
      c.fillStyle = '#e8ae48'; c.fillRect(L, 546, SPAN, 8);
      for (let x = L; x < R; x += 130) { c.fillStyle = '#b08a62'; c.fillRect(x, 560, 100, 72); }
    });
    withDepth(ctx, cam, 0.5, () => crowd(ctx, 506, 70, 1.15, '#35201f', t, 21));
    layer(ctx, cam, 1, 'co-sand', (c) => {
      c.fillStyle = vgrad(c, 660, 1140, [[0, '#f0d9a8'], [0.35, '#d5ab74'], [1, '#7a4e34']]); c.fillRect(L, 664, SPAN, 700);
      c.strokeStyle = '#b3542e'; c.lineWidth = 8; [760, 560].forEach((q) => { c.beginPath(); c.ellipse(800, 850, q, q * 0.19, 0, 0, TAU); c.stroke(); });
      for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU; poly(c, [[800 + Math.cos(a - 0.07) * 590, 850 + Math.sin(a - 0.07) * 112], [800 + Math.cos(a) * 735, 850 + Math.sin(a) * 140], [800 + Math.cos(a + 0.07) * 590, 850 + Math.sin(a + 0.07) * 112]], '#cf8440'); }
      const r = rng(402); for (let i = 0; i < 90; i++) { c.fillStyle = r() > 0.5 ? 'rgba(120,74,46,.4)' : 'rgba(255,240,200,.5)'; c.fillRect(L + r() * SPAN, 690 + r() * 330, 12 + r() * 30, 3); }
    });
    if (spec.crackAt !== undefined) {
      const k = spec.crackAt < 0 ? 1 : ramp(elapsed, spec.crackAt, 900, 'out');
      withDepth(ctx, cam, 1, () => abyss(ctx, k, t));
    }
  },
};
/** The arena floor gives way, and there is no ground under it. */
function abyss(ctx: Ctx, k: number, t: number) {
  if (k <= 0) return;
  const r = rng(410);
  const top: number[][] = []; const low: number[][] = [];
  for (let i = 0; i <= 18; i++) { const x = 800 + (i / 9 - 1) * 900 * k; const w = Math.sin((i / 18) * Math.PI) * 74 * k; const y = 838 + (r() - 0.5) * 50; top.push([x, y - w - r() * 16]); low.unshift([x + 14, y + w * 1.4 + r() * 20]); }
  poly(ctx, [...top, ...low], '#0a0508');
  ctx.save(); ctx.beginPath(); [...top, ...low].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.clip();
  lighter(ctx, () => { glow(ctx, 800, 990, 620, '255,176,60', 0.75 * k * flick(t), 0.4); ctx.strokeStyle = 'rgba(255,206,110,.7)'; ctx.lineWidth = 9; [560, 760, 1010].forEach((x, i) => { ctx.beginPath(); ctx.moveTo(x, 1100); ctx.quadraticCurveTo(x + 60, 900, x + 140 - i * 60, 800); ctx.stroke(); }); });
  ctx.restore();
  ctx.strokeStyle = '#ffe2a8'; ctx.lineWidth = 5; ctx.beginPath(); top.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  ctx.strokeStyle = '#4a2a1c'; ctx.lineWidth = 5;
  for (let i = 0; i < 9; i++) { const [x, y] = top[2 + i * 1.75 | 0]; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 90 * k, y - 34 * k); ctx.lineTo(x + (r() - 0.5) * 190 * k, y - 70 * k); ctx.stroke(); }
}

// ----------------------------------------------------------------- under-roots
/** Every conduit as a path, so the light can be sent along it. */
const CONDUITS = ['M-420,120 C-100,180 60,60 260,220 S560,420 800,400', 'M2020,60 C1720,160 1500,40 1330,230 S1060,430 800,400', 'M-420,560 C-60,520 160,600 330,500 S620,430 800,440', 'M2020,600 C1700,560 1480,620 1290,510 S980,440 800,440', 'M330,-240 C360,-20 520,80 610,190 S740,330 800,360', 'M1320,-240 C1270,-10 1120,60 1010,190 S860,330 800,360'];
let paths: Path2D[] | null = null;
export const ORB = ['255,104,52', '90,190,255', '170,250,214', '214,156,92', '130,226,110', '255,204,84'];
export function root(c: Ctx, x0: number, y0: number, x1: number, y1: number, w: number, seed: number, tone: [string, string, string]) {
  const r = rng(seed);
  const n = 14; const a: number[][] = []; const b: number[][] = []; const m: number[][] = [];
  const nx = -(y1 - y0); const ny = x1 - x0; const l = Math.hypot(nx, ny);
  for (let i = 0; i <= n; i++) { const k = i / n; const j = Math.sin(k * 7 + seed) * w * 0.7; const q = w * (1 - k * 0.72) * (0.86 + r() * 0.28); const x = lerp(x0, x1, k) + (nx / l) * j; const y = lerp(y0, y1, k) + (ny / l) * j; a.push([x + (nx / l) * q, y + (ny / l) * q]); b.unshift([x - (nx / l) * q, y - (ny / l) * q]); m.push([x, y]); }
  poly(c, [...a, ...b], tone[0]);
  poly(c, [...a, ...[...m].reverse()], tone[1]);
  c.strokeStyle = tone[2]; c.lineWidth = 3;
  for (const o of [0.25, 0.6]) { c.beginPath(); m.forEach(([x, y], i) => { const px = lerp(x, a[i][0], o); const py = lerp(y, a[i][1], o); if (i) c.lineTo(px, py); else c.moveTo(px, py); }); c.stroke(); }
}
const underRoots: Painter = {
  back({ ctx, cam, time: t, elapsed, spec }) {
    paths ??= CONDUITS.map((d) => new Path2D(d));
    const live = spec.engine ?? 0.6;
    const open = spec.breachAt === undefined ? 0 : spec.breachAt < 0 ? 1 : ramp(elapsed, spec.breachAt, 900, 'out');
    layer(ctx, cam, 0.12, 'ur-back', (c) => {
      c.fillStyle = vgrad(c, -240, 1140, [[0, '#07050a'], [0.5, '#0c0810'], [1, '#020103']]); c.fillRect(L, -240, SPAN, H + 480);
      for (let i = 0; i < 12; i++) root(c, L + i * 210, -260, L + i * 210 + ((i * 97) % 240) - 120, 260 + ((i * 61) % 200), 44, 500 + i, ['#120d15', '#19121c', '#241a26']);
    });
    withDepth(ctx, cam, 0.35, () => {
      if (open > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(800, -60, 330 * open, 210 * open, 0, 0, TAU); ctx.fillStyle = '#4c5b78'; ctx.fill(); ctx.clip(); lightning(ctx, t, 800, 160); for (let i = 0; i < 40; i++) { ctx.strokeStyle = 'rgba(200,220,250,.5)'; ctx.lineWidth = 2; const x = 470 + wrap(i * 83, 660); const y = wrap(i * 59 + t * 1.1, 420) - 240; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 34); ctx.stroke(); } ctx.restore(); lighter(ctx, () => { ctx.globalAlpha = 0.2 * open; poly(ctx, [[560, -60], [1040, -60], [1300, 900], [300, 900]], '#a9c0ea'); ctx.globalAlpha = 1; }); }
      // Prana, on its way out of the world.
      ctx.lineCap = 'round';
      paths!.forEach((p, i) => {
        ctx.strokeStyle = '#3a2a14'; ctx.lineWidth = 34; ctx.stroke(p);
        ctx.strokeStyle = '#8d6424'; ctx.lineWidth = 26; ctx.stroke(p);
        ctx.strokeStyle = '#2a1a0a'; ctx.lineWidth = 17; ctx.stroke(p);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = `rgba(255,176,60,${0.35 + live * 0.4})`; ctx.lineWidth = 12; ctx.stroke(p);
        ctx.setLineDash([70, 190]); ctx.lineDashOffset = -t * (0.16 + live * 0.24) + i * 77;
        ctx.strokeStyle = `rgba(255,244,200,${0.5 + live * 0.5})`; ctx.lineWidth = 8; ctx.stroke(p);
        ctx.setLineDash([]); ctx.globalCompositeOperation = 'source-over';
        ctx.setLineDash([9, 150]); ctx.strokeStyle = '#d9a248'; ctx.lineWidth = 38; ctx.lineCap = 'butt'; ctx.stroke(p); ctx.setLineDash([]); ctx.lineCap = 'round';
      });
    });
    if (!spec.throne) withDepth(ctx, cam, 0.42, () => harvester(ctx, t, live, spec.engine !== undefined));
    if (spec.eyesAt !== undefined) {
      const k = spec.eyesAt < 0 ? 1 : ramp(elapsed, spec.eyesAt, 900, 'inOut');
      withDepth(ctx, cam, 0.3, () => prismEyes(ctx, 800, 170, 64, k, t));
    }
    layer(ctx, cam, 0.62, 'ur-roots', (c) => {
      const tone: [string, string, string] = ['#1d1620', '#2c212e', '#4c3a48'];
      root(c, -420, -180, 330, 900, 120, 521, tone); root(c, 2020, -180, 1290, 900, 126, 522, tone); root(c, 60, -300, 120, 760, 54, 523, tone); root(c, 1560, -300, 1490, 760, 60, 524, tone);
    });
    if (spec.throne) layer(ctx, cam, 0.9, 'ur-throne', throne);
    if (spec.orbs) withDepth(ctx, cam, 0.8, () => lighter(ctx, () => ORB.forEach((rgb, i) => { const a = Math.PI * (1.06 + (i / 5) * 0.88) + Math.sin(t * 0.0003) * 0.06; const x = 800 + Math.cos(a) * 600; const y = 560 + Math.sin(a) * 440 + Math.sin(t * 0.0013 + i) * 10; glow(ctx, x, y, 130, rgb, 0.7); glow(ctx, x, y, 42, '255,255,255', 0.9); })));
    if (spec.pipes) return pipeway(ctx, cam, t);
    layer(ctx, cam, 1, 'ur-floor', (c) => {
      basalt(c, 531, L, R, (x) => 846 + Math.abs(x - 800) * 0.03, 130, ['#0d0910', '#1b141d', '#2f2430']);
      root(c, -420, 960, 700, 900, 40, 532, ['#1a131b', '#2a1f2a', '#4a3844']); root(c, 2020, 980, 980, 896, 44, 533, ['#1a131b', '#2a1f2a', '#4a3844']);
    });
    withDepth(ctx, cam, 1, () => lighter(ctx, () => glow(ctx, 800, 870, 900, '255,170,60', 0.22 + live * 0.22, 0.2)));
  },
};
/** Six glass hearts around one mouth: the Prana-Harvesting Engine. */
export function harvester(ctx: Ctx, t: number, live: number, full: boolean) {
  const s = full ? 1 : 0.72;
  ctx.save(); ctx.translate(800, 400); ctx.scale(s, s);
  lighter(ctx, () => glow(ctx, 0, 0, 640, '255,170,60', 0.35 + live * 0.4));
  [[300, 18, 1, '#8a5f22'], [236, 12, -1, '#c98f36'], [176, 20, 1, '#6d4819']].forEach(([r, n, d, col], i) => {
    ctx.save(); ctx.rotate(t * 0.0002 * (d as number) * (0.4 + live) * (i + 1));
    ctx.strokeStyle = col as string; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(0, 0, r as number, 0, TAU); ctx.stroke();
    ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, (r as number) + 9, 0, TAU); ctx.stroke();
    for (let k = 0; k < (n as number); k++) { ctx.rotate(TAU / (n as number)); ctx.fillStyle = col as string; ctx.fillRect(-10, -(r as number) - 30, 20, 26); }
    ctx.restore();
  });
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + t * 0.0001; const x = Math.cos(a) * 236; const y = Math.sin(a) * 236; ctx.fillStyle = '#2a1a0a'; ctx.beginPath(); ctx.ellipse(x, y, 40, 54, a + Math.PI / 2, 0, TAU); ctx.fill(); ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 5; ctx.stroke(); lighter(ctx, () => { glow(ctx, x, y, 84, ORB[i], 0.85 * (0.5 + live * 0.5)); }); }
  disc(ctx, 0, 0, 118, '#140b06');
  lighter(ctx, () => { const b = 0.7 + 0.3 * Math.sin(t * 0.004 * (0.5 + live)); glow(ctx, 0, 0, 190 * (0.8 + b * 0.3), '255,206,96', live * b); glow(ctx, 0, 0, 84 * b, '255,255,236', 0.4 + live * 0.6); });
  ctx.restore();
}
/** Two eyes and no face. The colour never settles. */
export function prismEyes(ctx: Ctx, x: number, y: number, gap: number, k: number, t: number) {
  if (k <= 0) return;
  lighter(ctx, () => [-1, 1].forEach((s) => {
    const hue = (t * 0.02 + s * 26 + 360) % 360;
    const g = ctx.createLinearGradient(x + s * gap - 40, y, x + s * gap + 40, y);
    [0, 0.33, 0.66, 1].forEach((o, i) => g.addColorStop(o, `hsl(${(hue + i * 70) % 360} 95% 72%)`));
    glow(ctx, x + s * gap, y, 110, '220,200,255', 0.42 * k, 0.6);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + s * (gap - 34), y + 7); ctx.quadraticCurveTo(x + s * gap, y - 21 * k, x + s * (gap + 38), y - 9); ctx.quadraticCurveTo(x + s * (gap + 6), y + 17 * k, x + s * (gap - 34), y + 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x + s * gap, y - 1, 4, 10 * k, 0, 0, TAU); ctx.fill();
  }));
}
export function throne(c: Ctx) {
  const gold = '#b98a34';
  root(c, 420, 930, 660, 40, 52, 541, ['#19121b', '#2b202c', '#544050']); root(c, 1180, 930, 940, 40, 52, 542, ['#120c14', '#231a25', '#46343f']);
  root(c, 560, 940, 740, -60, 30, 543, ['#19121b', '#2b202c', '#544050']); root(c, 1040, 940, 860, -60, 30, 544, ['#120c14', '#231a25', '#46343f']);
  poly(c, [[620, 900], [640, 240], [700, 130], [800, 80], [900, 130], [960, 240], [980, 900]], '#100b12');
  c.strokeStyle = gold; c.lineWidth = 9; c.beginPath(); c.moveTo(632, 700); c.lineTo(646, 246); c.lineTo(704, 140); c.lineTo(800, 92); c.lineTo(896, 140); c.lineTo(954, 246); c.lineTo(968, 700); c.stroke();
  for (let i = 0; i < 6; i++) { const a = Math.PI * (1.12 + (i / 5) * 0.76); poly(c, [[800 + Math.cos(a - 0.05) * 230, 300 + Math.sin(a - 0.05) * 190], [800 + Math.cos(a) * 330, 300 + Math.sin(a) * 290], [800 + Math.cos(a + 0.05) * 230, 300 + Math.sin(a + 0.05) * 190]], i === 5 ? '#3a3040' : gold); }
  poly(c, [[560, 640], [1040, 640], [1060, 700], [540, 700]], '#2b202c'); c.fillStyle = gold; c.fillRect(556, 636, 488, 8);
  poly(c, [[540, 700], [1060, 700], [1120, 940], [480, 940]], '#15101a');
  for (let i = 0; i < 3; i++) { c.fillStyle = i % 2 ? '#1c151f' : '#241b27'; c.fillRect(430 - i * 80, 850 + i * 34, 740 + i * 160, 36); c.fillStyle = '#6d5122'; c.fillRect(430 - i * 80, 850 + i * 34, 740 + i * 160, 4); }
}
/** Golden pipes for a road, while the road falls down. */
function pipeway(ctx: Ctx, cam: Shot['cam'], t: number) {
  withDepth(ctx, cam, 0.75, () => { for (let i = 0; i < 9; i++) { const y = wrap(i * 173 + t * 0.62, 1500) - 300; const x = L + wrap(i * 331, SPAN); ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.0012 * (i % 2 ? 1 : -1) + i); ctx.fillStyle = '#7a5520'; ctx.fillRect(-90, -17, 180, 34); ctx.fillStyle = '#e0a848'; ctx.fillRect(-90, -17, 180, 9); ctx.fillStyle = '#ffe9ae'; ctx.fillRect(84, -13, 9, 26); ctx.restore(); } });
  withDepth(ctx, cam, 1, () => {
    const j = Math.sin(t * 0.013) * 3;
    ctx.fillStyle = vgrad(ctx, 842, 930, [[0, '#ffdf94'], [0.2, '#c98f36'], [0.7, '#6d4819'], [1, '#2a1a0a']]); ctx.fillRect(L, 844 + j, SPAN, 84);
    for (let x = L; x < R; x += 236) { ctx.fillStyle = '#8a5f22'; ctx.fillRect(x, 834 + j, 34, 104); ctx.fillStyle = '#ffe2a0'; ctx.fillRect(x, 834 + j, 9, 104); }
    lighter(ctx, () => { for (let i = 0; i < 8; i++) glow(ctx, L + wrap(i * 320 + t * 0.7, SPAN), 884, 120, '255,226,140', 0.6, 0.34); });
  });
}

// -------------------------------------------------------------------- flagship
const flagship: Painter = {
  back({ ctx, cam, time: t, spec }) {
    const strike = (() => { const n = Math.floor(t / 2700); const k = t - n * 2700 - 900 - ((n * 733) % 1100); return k < 0 || k > 420 ? 0 : k < 70 ? 1 : k < 130 ? 0.25 : 1 - (k - 130) / 290; })();
    layer(ctx, cam, 0.1, 'fs-out', (c) => { c.fillStyle = vgrad(c, -100, 700, [[0, '#0a0f1c'], [1, '#2c3a55']]); c.fillRect(L, -240, SPAN, H + 480); clouds(c, 601, 0, 700, '70,84,116', 0.8, 60); });
    withDepth(ctx, cam, 0.12, () => lightning(ctx, t, 800, 520));
    layer(ctx, cam, 0.4, 'fs-hull', (c) => {
      // Hull plating with three great portholes cut out of it.
      c.fillStyle = vgrad(c, -240, 760, [[0, '#343d50'], [0.5, '#76839a'], [1, '#424c60']]);
      c.beginPath(); c.rect(L, -240, SPAN, 1000);
      [330, 800, 1270].forEach((x) => { c.moveTo(x + 128, 290); c.arc(x, 290, 128, 0, TAU, true); }); c.fill('evenodd');
      c.strokeStyle = '#3a4356'; c.lineWidth = 5; for (let y = -120; y < 740; y += 104) { c.beginPath(); for (let x = L; x < R; x += 104) { c.moveTo(x + 104, y); c.arc(x + 52, y, 52, 0, Math.PI); } c.globalAlpha = 0.34; c.stroke(); c.globalAlpha = 1; }
      [330, 800, 1270].forEach((x) => { c.strokeStyle = '#d7e0ec'; c.lineWidth = 20; c.beginPath(); c.arc(x, 290, 136, 0, TAU); c.stroke(); c.strokeStyle = '#4a5468'; c.lineWidth = 6; c.beginPath(); c.arc(x, 290, 150, 0, TAU); c.stroke(); c.lineWidth = 11; c.beginPath(); c.moveTo(x - 128, 290); c.lineTo(x + 128, 290); c.moveTo(x, 162); c.lineTo(x, 418); c.stroke(); for (let i = 0; i < 12; i++) disc(c, x + Math.cos((i / 12) * TAU) * 143, 290 + Math.sin((i / 12) * TAU) * 143, 5, '#6b768b'); });
    });
    layer(ctx, cam, 0.65, `fs-ribs${!!spec.lab}`, (c) => {
      [-160, 565, 1035, 1760].forEach((x) => { c.fillStyle = '#c9d2df'; c.beginPath(); c.moveTo(x - 34, 800); c.quadraticCurveTo(x - 20, 100, x - 96, -240); c.lineTo(x + 60, -240); c.quadraticCurveTo(x + 14, 100, x + 34, 800); c.fill(); c.fillStyle = '#7b879c'; c.beginPath(); c.moveTo(x + 8, 800); c.quadraticCurveTo(x + 2, 100, x + 8, -240); c.lineTo(x + 60, -240); c.quadraticCurveTo(x + 14, 100, x + 34, 800); c.fill(); });
      if (spec.lab) {
        // Alchemy: glass, brass, and something violet in the retorts.
        c.fillStyle = '#3a4254'; c.fillRect(120, 620, 420, 26); c.fillStyle = '#262c3a'; c.fillRect(140, 646, 30, 180); c.fillRect(490, 646, 30, 180);
        [[190, 60, '#9a7ae0'], [290, 90, '#c83a4a'], [390, 66, '#7fd0ff'], [470, 48, '#9a7ae0']].forEach(([x, h, col]) => { c.fillStyle = 'rgba(216,232,250,.35)'; c.fillRect((x as number) - 24, 620 - (h as number), 48, h as number); c.fillStyle = col as string; c.fillRect((x as number) - 20, 620 - (h as number) * 0.6, 40, (h as number) * 0.6); c.strokeStyle = '#e6eefa'; c.lineWidth = 3; c.strokeRect((x as number) - 24, 620 - (h as number), 48, h as number); });
        c.strokeStyle = '#b99a58'; c.lineWidth = 7; c.beginPath(); c.moveTo(290, 530); c.bezierCurveTo(300, 440, 380, 440, 390, 554); c.stroke();
      }
    });
    layer(ctx, cam, 1, 'fs-floor', (c) => {
      c.fillStyle = vgrad(c, 760, 1140, [[0, '#7c889d'], [0.25, '#4a5468'], [1, '#171b26']]); c.fillRect(L, 772, SPAN, 600);
      c.strokeStyle = '#323a4b'; c.lineWidth = 4; for (let i = -12; i < 13; i++) { c.beginPath(); c.moveTo(800 + i * 104, 772); c.lineTo(800 + i * 210, 1140); c.stroke(); }
      [822, 900, 1010].forEach((y) => { c.beginPath(); c.moveTo(L, y); c.lineTo(R, y); c.stroke(); }); c.fillStyle = '#d7e0ec'; c.fillRect(L, 768, SPAN, 6);
    });
    withDepth(ctx, cam, 0.7, () => {
      [[200, 60], [800, 20], [1400, 60]].forEach(([x, y], i) => { const s = Math.sin(t * 0.0011 + i) * 14; ctx.strokeStyle = '#2f3646'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, -240); ctx.lineTo(x + s, y); ctx.stroke(); poly(ctx, [[x + s - 26, y], [x + s + 26, y], [x + s + 18, y + 60], [x + s - 18, y + 60]], '#e9f3ff'); lighter(ctx, () => { glow(ctx, x + s, y + 36, 330, '176,214,255', 0.6 * flick(t * 0.4, i)); glow(ctx, x + s, y + 36, 70, '255,255,255', 0.8); }); });
    });
    if (strike) withDepth(ctx, cam, 0.8, () => lighter(ctx, () => { [330, 800, 1270].forEach((x) => { ctx.globalAlpha = strike * 0.2; poly(ctx, [[x - 120, 180], [x + 120, 400], [x + 260, 1100], [x - 260, 1100]], '#cfe0ff'); }); ctx.globalAlpha = 1; }));
  },
  front({ ctx, cam, spec }) {
    if (!spec.bars) return;
    withDepth(ctx, cam, 1.25, () => { for (let x = -200; x < 1900; x += 190) { ctx.fillStyle = '#1b202c'; ctx.fillRect(x, -300, 26, 1600); ctx.fillStyle = '#76839a'; ctx.fillRect(x, -300, 7, 1600); } ctx.fillStyle = '#1b202c'; ctx.fillRect(L, 70, SPAN, 24); ctx.fillRect(L, 830, SPAN, 24); });
  },
};

export const PLACES_ARC2 = {
  alapaap_sky_docks: skyDocks, moon_cistern: cistern, five_crowns_colosseum: colosseum, architect_under_roots: underRoots, pale_scale_flagship: flagship,
} satisfies Partial<Record<BackdropId, Painter>>;
