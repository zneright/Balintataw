import type { BackdropId } from '../types/episode';
import { H, TAU, W, lerp, ramp, rng } from './math';
import { disc, glow, layer, poly, vgrad, withDepth, type Ctx } from './paint';
import { L, R, basalt, clouds, coralBridge, flick, house, invertedTemple, type Painter } from './scenery';

/** The places of Episodes 2 to 4. */

export const lighter = (ctx: Ctx, fn: () => void) => { ctx.globalCompositeOperation = 'lighter'; fn(); ctx.globalCompositeOperation = 'source-over'; };

/** Basalt columns hanging from a ceiling. */
export function hanging(c: Ctx, seed: number, bottom: (x: number) => number, w: number, tone: [string, string, string]) {
  const r = rng(seed);
  for (let x = L; x < R; ) {
    const cw = w * (0.7 + r() * 0.6);
    const y = bottom(x + cw / 2) + (r() - 0.5) * w * 1.7;
    c.fillStyle = tone[0];
    c.fillRect(x, -240, cw + 1, y + 240);
    c.fillStyle = tone[1];
    c.fillRect(x, -240, cw * 0.28, y + 240);
    poly(c, [[x, y], [x + cw, y], [x + cw * 0.7, y + cw * 0.32], [x + cw * 0.28, y + cw * 0.32]], tone[2]);
    x += cw;
  }
}

/** The Empire's sun, and the Order's overlapping scales. */
function sunCrest(c: Ctx, x: number, y: number, r: number, col: string) {
  c.strokeStyle = c.fillStyle = col;
  c.lineWidth = r * 0.14;
  c.beginPath(); c.arc(x, y, r * 0.5, 0, TAU); c.stroke();
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; const p = (d: number, o: number) => [x + Math.cos(a + o) * d, y + Math.sin(a + o) * d]; poly(c, [p(r * 0.66, -0.2), p(r, 0), p(r * 0.66, 0.2)], col); }
}
function scaleCrest(c: Ctx, x: number, y: number, r: number, col: string) {
  c.strokeStyle = col;
  c.lineWidth = r * 0.15;
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3 - (a % 2); b++) { c.beginPath(); c.arc(x + (b - 1 + (a % 2) * 0.5) * r * 0.62, y + (a - 1.3) * r * 0.52, r * 0.32, 0, Math.PI); c.stroke(); }
}

function crate(c: Ctx, x: number, y: number, s: number, front: string, side: string, mark: 0 | 1 | 2) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  poly(c, [[0, 0], [180, 0], [180, -130], [0, -130]], front);
  poly(c, [[180, 0], [222, -26], [222, -152], [180, -130]], side);
  poly(c, [[0, -130], [180, -130], [222, -152], [44, -152]], '#4d3a2e');
  c.strokeStyle = '#0c0809';
  c.lineWidth = 5;
  c.strokeRect(0, -130, 180, 130);
  c.strokeRect(12, -118, 156, 106);
  c.fillStyle = '#5c6373';
  [[0, -130], [156, -130], [0, -24], [156, -24]].forEach(([a, b]) => c.fillRect(a, b, 24, 24));
  if (mark !== 1) sunCrest(c, mark === 2 ? 58 : 90, -66, 32, '#c9772c');
  if (mark !== 0) scaleCrest(c, mark === 2 ? 124 : 90, -62, 34, '#b9c4d8');
  c.restore();
}

const tunnel: Painter = {
  back({ ctx, cam, time: t, spec }) {
    layer(ctx, cam, 0.2, 'tdeep', (c) => {
      c.fillStyle = '#050609';
      c.fillRect(L, -240, R - L, H + 480);
      // The bore recedes in rings of basalt.
      for (let i = 0; i < 7; i++) {
        const k = 1 - i / 7;
        const v = 8 + (1 - k) * 15;
        c.fillStyle = `rgb(${v * 0.9},${v},${v * 1.35})`;
        c.beginPath();
        c.ellipse(860, 470, 130 + 900 * k * k, 90 + 560 * k * k, 0, 0, TAU);
        c.fill();
      }
    });
    withDepth(ctx, cam, 0.2, () => lighter(ctx, () => { glow(ctx, 860, 480, 420, '70,140,170', 0.42 + 0.06 * Math.sin(t * 0.0012)); glow(ctx, 860, 500, 130, '150,220,230', 0.4); }));
    layer(ctx, cam, 0.5, 'twalls', (c) => {
      basalt(c, 71, L, 470, (x) => 330 + Math.max(0, x + 100) * 0.62, 66, ['#11131b', '#1c212d', '#2b3340']);
      basalt(c, 72, 1240, R, (x) => 690 - Math.max(0, x - 1240) * 0.62, 66, ['#11131b', '#181c27', '#262d39']);
      hanging(c, 73, (x) => 190 - Math.pow((x - 860) / 700, 2) * -110, 60, ['#0c0e14', '#171b25', '#242b37']);
      c.fillStyle = vgrad(c, 690, H + 220, [[0, '#1a1e28'], [1, '#07080c']]);
      c.fillRect(L, 696, R - L, 640);
      // Rails for the smugglers' carts.
      c.strokeStyle = '#39414f';
      c.lineWidth = 8;
      [[800, 696, 420, 1140], [900, 696, 1200, 1140]].forEach(([a, b, x, y]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); });
      for (let i = 0; i < 9; i++) { const k = Math.pow(i / 8, 1.8); c.fillStyle = '#1f1714'; c.fillRect(lerp(785, 400, k), 700 + k * 420, lerp(130, 830, k), 6 + k * 26); }
      const r = rng(5);
      for (let i = 0; i < 40; i++) { c.fillStyle = r() > 0.6 ? 'rgba(140,190,210,.1)' : 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(L + r() * (R - L), 720 + r() * 380, 30 + r() * 110, 3 + r() * 9, 0, 0, TAU); c.fill(); }
      // Pit props.
      [[250, 130], [1400, 130]].forEach(([x, y]) => { c.fillStyle = '#1b120f'; c.fillRect(x, y, 34, 620); c.fillStyle = '#33231b'; c.fillRect(x, y, 9, 620); });
      c.fillStyle = '#1b120f'; c.fillRect(190, 118, 1300, 34);
      c.fillStyle = '#33231b'; c.fillRect(190, 118, 1300, 8);
    });
    withDepth(ctx, cam, 0.5, () => {
      // Glowing lichen, and one guttering lamp.
      lighter(ctx, () => {
        const r = rng(12);
        for (let i = 0; i < 26; i++) { const x = L + r() * (R - L); const y = 90 + r() * 560; if (x > 480 && x < 1230) continue; glow(ctx, x, y, 16 + r() * 34, '90,220,210', 0.3 + 0.25 * Math.sin(t * 0.0016 + i)); }
        const f = flick(t);
        glow(ctx, 560, 250, 330, '255,150,60', 0.42 * f);
        glow(ctx, 560, 250, 34, '255,226,160', f);
      });
      ctx.fillStyle = '#0b0709';
      ctx.fillRect(557, 150, 5, 78);
      poly(ctx, [[544, 228], [576, 228], [582, 240], [538, 240]], '#0b0709');
    });
    if (spec.crates) layer(ctx, cam, 0.78, 'tcrates', (c) => {
      crate(c, 60, 800, 1.35, '#33261f', '#1d1512', 2);
      crate(c, 330, 806, 1.15, '#2c211c', '#19120f', 0);
      crate(c, 130, 624, 1.1, '#382a22', '#1f1713', 1);
      crate(c, 1220, 806, 1.3, '#33261f', '#1d1512', 1);
      crate(c, 1250, 636, 1.15, '#2c211c', '#19120f', 2);
      crate(c, 1500, 812, 1.2, '#2c211c', '#19120f', 0);
    });
    layer(ctx, cam, 1.3, 'tnear', (c) => {
      basalt(c, 75, L, 130, (x) => 560 + Math.max(0, x + 200) * 1.1, 92, ['#040508', '#080a0f', '#11151d']);
      basalt(c, 76, 1500, R, (x) => 880 - Math.max(0, x - 1480) * 0.8, 92, ['#040508', '#080a0f', '#11151d']);
    });
  },
};

/** The Sixth Eclipse's shrine: an obsidian temple built upside down, lit by its own cracks. */
function shrineExterior(c: Ctx, y: number) {
  [-1, 1].forEach((s) => { invertedTemple(c, 800 + s * 620, y - 10, 0.8, '#15111f', '#6b5128'); invertedTemple(c, 800 + s * 400, y, 1.15, '#17121f', '#8a6830'); });
  c.fillStyle = '#17121f';
  c.fillRect(130, y - 60, 1340, 62);
  c.fillStyle = '#b8883a';
  c.fillRect(130, y - 2, 1340, 4);
  invertedTemple(c, 800, y, 2, '#1a1424', '#e0a844');
  disc(c, 800, y + 96, 44, '#e0a844');
  disc(c, 800, y + 96, 37, '#050307');
}
const boulderAt = (i: number) => { const r = rng(400 + i); return { x: 90 + r() * 1420, y: -40 + r() * 900, s: 24 + r() * 74, a: r() * 6, v: 0.5 + r(), d: 0.5 + r() * 0.75 }; };
const chasm: Painter = {
  back({ ctx, cam, time: t, elapsed, spec }) {
    const [from, to] = spec.approach ?? [0.4, 0.4];
    const near = lerp(from, to, ramp(elapsed, 0, 7000, 'inOut'));
    layer(ctx, cam, 0, 'csky', (c) => {
      c.fillStyle = vgrad(c, -200, 1000, [[0, '#030308'], [0.5, '#0a0a16'], [1, '#1b1322']]);
      c.fillRect(L, -240, R - L, H + 480);
      clouds(c, 81, 500, 960, '64,44,84', 0.4, 30);
    });
    const zoomed = { ...cam, zoom: cam.zoom * (0.75 + near * 0.75) };
    withDepth(ctx, zoomed, 0.4, () => lighter(ctx, () => { glow(ctx, 800, 380, 760, '210,130,44', 0.4 + near * 0.45); glow(ctx, 800, 690, 260, '255,196,90', (0.4 + near * 0.4) * flick(t)); }));
    layer(ctx, zoomed, 0.42, 'cshrine', (c) => shrineExterior(c, 110));
    withDepth(ctx, zoomed, 0.42, () => lighter(ctx, () => {
      // Gold light leaking from the seams.
      glow(ctx, 800, 206, 150, '255,190,80', 0.45 + 0.15 * Math.sin(t * 0.002));
    }));
    layer(ctx, cam, 0.6, 'cwalls', (c) => {
      basalt(c, 83, L, 250, (x) => -100 + Math.max(0, x) * 1.6, 70, ['#0d0c14', '#191825', '#28263a']);
      basalt(c, 84, 1350, R, (x) => 300 - Math.max(0, x - 1350) * 1.8, 70, ['#0d0c14', '#15141f', '#232131']);
    });
    withDepth(ctx, cam, 0.8, () => {
      // Boulders: in free fall, or hung in the Seal of Hours and sinking like feathers.
      for (let i = 0; i < 22; i++) {
        const b = boulderAt(i);
        const y = spec.frozen ? b.y + t * 0.006 * b.v : ((b.y + t * 1.5 * b.v + 300) % 1500) - 300;
        const spin = b.a + t * (spec.frozen ? 0.00004 : 0.004) * b.v;
        ctx.save();
        ctx.translate(b.x, spec.frozen ? ((y + 200) % 1300) - 200 : y);
        ctx.rotate(spin);
        ctx.scale(b.s, b.s);
        if (!spec.frozen) { ctx.globalAlpha = 0.25; ctx.rotate(-spin); ctx.fillStyle = '#4a4660'; ctx.fillRect(-0.6, -5, 1.2, 5); ctx.rotate(spin); ctx.globalAlpha = 1; }
        poly(ctx, [[-1, -0.2], [-0.5, -0.9], [0.4, -0.8], [1, -0.1], [0.7, 0.7], [-0.2, 0.95], [-0.9, 0.5]], '#191722');
        poly(ctx, [[-1, -0.2], [-0.5, -0.9], [0.4, -0.8], [0.1, -0.2], [-0.5, 0.1]], '#3a374c');
        if (spec.frozen) { ctx.strokeStyle = 'rgba(255,206,100,.75)'; ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(-0.5, 0.1); ctx.lineTo(0.1, -0.2); ctx.lineTo(0.4, 0.5); ctx.stroke(); }
        ctx.restore();
        if (spec.frozen && i % 3 === 0) { ctx.strokeStyle = 'rgba(255,206,100,.3)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(b.x, ((y + 200) % 1300) - 200, b.s * 1.5, t * 0.0006 + i, t * 0.0006 + i + 4.2); ctx.stroke(); }
      }
    });
    if (spec.frozen) withDepth(ctx, cam, 0.5, () => {
      // The Seal of Hours, ticking down behind everyone.
      ctx.save();
      ctx.translate(800, 440);
      ctx.strokeStyle = 'rgba(255,206,100,.3)';
      [330, 390, 470].forEach((r, i) => {
        ctx.save();
        ctx.rotate(t * 0.00016 * (i % 2 ? -1 : 1));
        ctx.lineWidth = 3 + i;
        ctx.setLineDash([[44, 12], [4, 26], [120, 30]][i]);
        ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
        ctx.restore();
      });
      ctx.setLineDash([]);
      ctx.restore();
    });
  },
};

const RUNES = ['M-9,-14 L9,-14 L0,0 L9,14 L-9,14', 'M-9,14 L0,-14 L9,14 M-5,4 L5,4', 'M-9,-10 Q0,12 9,-10 M0,2 L0,14', 'M-8,-14 L-8,14 M-8,0 L9,-12 M-8,0 L9,12'];
function statue(c: Ctx, x: number, y: number, s: number, seed: number, faceless: boolean) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  poly(c, [[-92, 0], [-80, -60], [80, -60], [92, 0]], '#15111b');
  poly(c, [[-62, -60], [-78, -260], [-96, -400], [-60, -468], [60, -468], [96, -400], [78, -260], [62, -60]], '#1d1826');
  poly(c, [[14, -60], [20, -468], [60, -468], [96, -400], [78, -260], [62, -60]], '#100d16');
  poly(c, [[-30, -466], [-36, -530], [-16, -566], [16, -566], [36, -530], [30, -466]], '#241d2f');
  poly(c, [[6, -466], [8, -566], [16, -566], [36, -530], [30, -466]], '#120f19');
  const r = rng(seed);
  if (faceless) poly(c, [[-22, -544], [18, -550], [24, -496], [-16, -482]], '#070509');
  else { c.fillStyle = '#060409'; c.fillRect(-18, -526, 13, 5); c.fillRect(6, -526, 13, 5); }
  for (let i = 0; i < 5; i++) { const a = -40 + i * 20; poly(c, [[a - 8, -560], [a + (r() - 0.5) * 8, -610 - (i === 2 ? 34 : 0)], [a + 8, -560]], '#241d2f'); }
  c.strokeStyle = '#3a3048';
  c.lineWidth = 3;
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-70 + i * 6, -400 + i * 74); c.quadraticCurveTo(0, -360 + i * 74, 70 - i * 6, -400 + i * 74); c.stroke(); }
  c.fillStyle = '#2b2436';
  c.fillRect(-10, -440, 20, 300);
  c.restore();
}

const shrine: Painter = {
  back({ ctx, cam, time: t, elapsed, spec }) {
    const dark = spec.blackoutAt === undefined ? 0 : spec.blackoutAt < 0 ? 1 : ramp(elapsed, spec.blackoutAt, 700, 'inOut');
    const lit = spec.runes ?? 0.35;
    layer(ctx, cam, 0.35, `shall${!!spec.breach}`, (c) => {
      c.fillStyle = vgrad(c, -200, 900, [[0, '#060409'], [0.6, '#130f1c'], [1, '#0a0810']]);
      c.fillRect(L, -240, R - L, H + 480);
      // Stairs on the ceiling: the hall was built for people who walked upside down.
      for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#1a1424' : '#120e1a'; c.fillRect(L + i * 64, -240, R - L - i * 128, 320 - i * 26); }
      // The altar niche, crowned by a black sun.
      poly(c, [[560, 720], [590, 250], [680, 130], [920, 130], [1010, 250], [1040, 720]], '#08060d');
      c.strokeStyle = '#4a3a20';
      c.lineWidth = 7;
      c.beginPath(); c.moveTo(560, 720); c.lineTo(590, 250); c.lineTo(680, 130); c.lineTo(920, 130); c.lineTo(1010, 250); c.lineTo(1040, 720); c.stroke();
      disc(c, 800, 300, 92, '#5d4722');
      disc(c, 800, 300, 80, '#040306');
      for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; poly(c, [[800 + Math.cos(a - 0.07) * 100, 300 + Math.sin(a - 0.07) * 100], [800 + Math.cos(a) * 138, 300 + Math.sin(a) * 138], [800 + Math.cos(a + 0.07) * 100, 300 + Math.sin(a + 0.07) * 100]], '#5d4722'); }
      if (spec.breach) { poly(c, [[1130, -240], [1100, -40], [1170, 60], [1260, 20], [1330, 90], [1420, -20], [1400, -240]], '#39414f'); poly(c, [[1160, -240], [1140, -50], [1190, 30], [1262, -10], [1330, 56], [1390, -30], [1370, -240]], '#7c89a2'); }
    });
    layer(ctx, cam, 0.55, 'spillars', (c) => {
      [[130, 760, 1.15, 1], [400, 730, 0.92, 2], [1200, 730, 0.92, 3], [1470, 760, 1.15, 4]].forEach(([x, y, s, n]) => statue(c, x, y, s, n, false));
      c.fillStyle = vgrad(c, 700, H + 200, [[0, '#1d1728'], [0.4, '#110d18'], [1, '#060409']]);
      c.fillRect(L, 712, R - L, 640);
      c.strokeStyle = '#2c2439';
      c.lineWidth = 3;
      for (let i = -9; i < 10; i++) { c.beginPath(); c.moveTo(800 + i * 90, 712); c.lineTo(800 + i * 300, 1200); c.stroke(); }
      [748, 800, 880, 1000].forEach((y) => { c.beginPath(); c.moveTo(L, y); c.lineTo(R, y); c.stroke(); });
      // Altar.
      poly(c, [[640, 760], [660, 640], [940, 640], [960, 760]], '#0c0912');
      poly(c, [[630, 640], [646, 618], [954, 618], [970, 640]], '#33293f');
      c.fillStyle = '#6a5126'; c.fillRect(630, 640, 340, 5);
    });
    withDepth(ctx, cam, 0.55, () => lighter(ctx, () => {
      glow(ctx, 800, 300, 330, '255,180,70', 0.18 + lit * 0.4);
      ctx.strokeStyle = `rgba(255,200,96,${lit * (0.75 + 0.25 * Math.sin(t * 0.003))})`;
      ctx.lineWidth = 4;
      for (let i = 0; i < 22; i++) {
        const x = 130 + (i % 11) * 134;
        const y = i < 11 ? 742 : 834;
        ctx.save();
        ctx.translate(x + (i < 11 ? 0 : 66), y);
        ctx.scale(1.3, 0.55);
        ctx.stroke(new Path2D(RUNES[i % 4]));
        ctx.restore();
      }
      glow(ctx, 800, 800, 900, '255,170,60', lit * 0.35, 0.26);
      if (spec.breach) { ctx.globalAlpha = 0.2; poly(ctx, [[1140, -200], [1390, -200], [1500, 900], [820, 900]], 'rgb(150,170,210)'); ctx.globalAlpha = 1; }
    }));
    if (dark > 0) { ctx.globalAlpha = dark; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  },
  front({ ctx, cam, time: t, elapsed, spec }) {
    if (spec.statueAt !== undefined) {
      const k = spec.statueAt < 0 ? 1 : ramp(elapsed, spec.statueAt, 750, 'inOut');
      withDepth(ctx, cam, 1.05, () => {
        ctx.save();
        ctx.translate(800, 900);
        // It topples along the hall and lies as a wall of broken stone.
        if (k < 1) { ctx.translate(0, -1100 * (1 - k * k)); ctx.rotate(0.5 * (1 - k)); }
        poly(ctx, [[-120, 130], [-150, -40], [-104, -230], [-130, -400], [-40, -520], [54, -470], [108, -330], [82, -190], [142, -60], [124, 130]], '#17121f');
        poly(ctx, [[-130, -400], [-40, -520], [54, -470], [16, -350], [-30, -200], [-60, -40], [-150, -40], [-104, -230]], '#2f273c');
        poly(ctx, [[-60, -430], [-14, -448], [2, -392], [-46, -376]], '#050308');
        ctx.strokeStyle = '#08060c'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(-104, -230); ctx.lineTo(-20, -200); ctx.lineTo(82, -190); ctx.moveTo(-20, -200); ctx.lineTo(8, -40); ctx.lineTo(-30, 120); ctx.stroke();
        [[-210, 60, 70], [190, 70, 80], [-290, 110, 46], [280, 116, 52]].forEach(([x, y, s]) => { poly(ctx, [[x - s, y], [x - s * 0.5, y - s], [x + s * 0.5, y - s * 0.8], [x + s, y], [x, y + s * 0.6]], '#1b1524'); poly(ctx, [[x - s, y], [x - s * 0.5, y - s], [x + s * 0.5, y - s * 0.8], [x, y - s * 0.2]], '#332a42'); });
        ctx.restore();
      });
    }
    if (spec.glassAt !== undefined) {
      const k = spec.glassAt < 0 ? 1 : ramp(elapsed, spec.glassAt, 1500, 'out');
      if (k <= 0) return;
      withDepth(ctx, cam, 1, () => {
        const top = lerp(1000, -160, k);
        const r = rng(55);
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = vgrad(ctx, top, 1000, [[0, 'rgba(255,250,226,.95)'], [0.25, 'rgba(255,206,110,.5)'], [1, 'rgba(255,160,50,.72)']]);
        ctx.fillRect(L, top, R - L, 1200);
        ctx.globalAlpha = 1;
        for (let i = 0; i < 26; i++) {
          const x = L + i * 96 + r() * 40;
          const w = 34 + r() * 70;
          const y = top + r() * 240 - 60;
          poly(ctx, [[x, 1100], [x + w * 0.2, y + 80], [x + w * 0.5, y], [x + w, 1100]], `rgba(255,${226 + r() * 26},${150 + r() * 90},${0.1 + r() * 0.16})`);
          ctx.strokeStyle = `rgba(255,252,230,${0.35 + 0.25 * Math.sin(t * 0.002 + i)})`;
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(x, 1100); ctx.lineTo(x + w * 0.2, y + 80); ctx.lineTo(x + w * 0.5, y); ctx.stroke();
        }
      });
    }
  },
};

const river: Painter = {
  back({ ctx, cam, time: t }) {
    layer(ctx, cam, 0.2, 'rback', (c) => {
      c.fillStyle = vgrad(c, -200, 900, [[0, '#04060c'], [1, '#0f2430']]);
      c.fillRect(L, -240, R - L, H + 480);
      hanging(c, 91, () => 250, 70, ['#0a0e16', '#131b27', '#1f2c3a']);
      disc(c, 1080, 430, 118, '#9fc6cf');
    });
    withDepth(ctx, cam, 0.2, () => lighter(ctx, () => { glow(ctx, 1080, 430, 560, '150,214,226', 0.65); glow(ctx, 1080, 430, 200, '255,244,214', 0.7); }));
    layer(ctx, cam, 0.5, 'rbanks', (c) => {
      basalt(c, 92, L, 340, (x) => 380 + Math.max(0, x) * 0.7, 60, ['#090d14', '#121a26', '#1d2937']);
      basalt(c, 93, 1290, R, (x) => 620 - Math.max(0, x - 1290) * 0.7, 60, ['#090d14', '#101723', '#1a2432']);
    });
    withDepth(ctx, cam, 0.7, () => {
      ctx.fillStyle = vgrad(ctx, 600, 1000, [[0, '#2d6470'], [0.3, '#16404e'], [1, '#07141d']]);
      ctx.fillRect(L, 610, R - L, 700);
      ctx.lineCap = 'round';
      for (let i = 0; i < 70; i++) {
        const k = i / 70;
        const y = 622 + k * k * 420;
        const x = L + (((i * 397 + t * (0.28 + k * 0.75)) % (R - L)) + R - L) % (R - L);
        ctx.strokeStyle = `rgba(${i % 4 ? '150,214,222' : '240,252,250'},${0.2 + k * 0.4})`;
        ctx.lineWidth = 2 + k * 5;
        ctx.beginPath(); ctx.moveTo(x, y + Math.sin(t * 0.004 + i) * 6); ctx.quadraticCurveTo(x + 60 + k * 70, y - 14 - k * 12, x + 130 + k * 150, y + Math.sin(t * 0.005 + i) * 6); ctx.stroke();
      }
    });
  },
  front({ ctx, cam, time: t }) {
    // The current runs in front of the swimmers too.
    withDepth(ctx, cam, 1.05, () => {
      ctx.beginPath();
      ctx.moveTo(L, 1300);
      for (let x = L; x <= R; x += 40) ctx.lineTo(x, 690 + Math.sin(x * 0.011 - t * 0.006) * 17 + Math.sin(x * 0.027 - t * 0.009) * 9);
      ctx.lineTo(R, 1300);
      ctx.fillStyle = vgrad(ctx, 670, 960, [[0, 'rgba(130,206,214,.82)'], [0.16, 'rgba(28,84,98,.9)'], [1, 'rgba(6,18,26,.97)']]);
      ctx.fill();
      ctx.strokeStyle = 'rgba(236,252,250,.7)'; ctx.lineWidth = 4; ctx.stroke();
    });
  },
};

function dawnSky(c: Ctx, gold = false) {
  c.fillStyle = vgrad(c, -200, 760, gold ? [[0, '#28456f'], [0.45, '#c98a5c'], [0.8, '#ffd483'], [1, '#fff0c4']] : [[0, '#16203c'], [0.45, '#6a4256'], [0.78, '#e3854a'], [1, '#ffd48a']]);
  c.fillRect(L, -240, R - L, H + 480);
}
const ridge: Painter = {
  back({ ctx, cam, time: t }) {
    layer(ctx, cam, 0, 'dsky', (c) => { dawnSky(c); clouds(c, 101, -100, 380, '92,54,70', 0.55, 36); clouds(c, 102, 380, 620, '255,186,120', 0.5, 30); });
    withDepth(ctx, cam, 0.06, () => { lighter(ctx, () => { glow(ctx, 1080, 560, 560, '255,190,100', 0.8); glow(ctx, 1080, 560, 150, '255,244,210', 1); }); disc(ctx, 1080, 560, 50, '#fff6dc'); });
    layer(ctx, cam, 0.18, 'dfar', (c) => {
      invertedTemple(c, 420, -80, 1, '#4b3850', '#a9677a');
      invertedTemple(c, 1380, -90, 1.2, '#4b3850', '#a9677a');
      // Bantay-Bato, still smoking behind them.
      poly(c, [[L, 1200], [L, 660], [-60, 610], [180, 560], [300, 420], [370, 414], [470, 560], [700, 660], [900, 700], [1240, 660], [1600, 700], [R, 640], [R, 1200]], '#4a2f44');
    });
    withDepth(ctx, cam, 0.18, () => { for (let i = 0; i < 9; i++) { const k = ((t * 0.00008 + i / 9) % 1); glow(ctx, 335 - k * 210, 410 - k * 300, 40 + k * 130, '50,32,44', 0.75 * Math.sin(k * Math.PI)); } });
    layer(ctx, cam, 0.45, 'dmid', (c) => { basalt(c, 104, L, R, (x) => 700 - Math.sin(x * 0.0032) * 46, 40, ['#33202f', '#6d3b3a', '#b3603f']); clouds(c, 105, 690, 860, '255,190,140', 0.4, 26); });
    layer(ctx, cam, 1, 'dridge', (c) => {
      basalt(c, 106, L, R, (x) => 846 + Math.pow((x - 800) / 900, 2) * 50, 96, ['#150e16', '#2a1920', '#a2603f']);
      const r = rng(107);
      c.lineCap = 'round';
      for (let i = 0; i < 90; i++) { const x = L + r() * (R - L); const y = 852 + Math.pow((x - 800) / 900, 2) * 50; c.strokeStyle = r() > 0.5 ? '#c57a48' : '#4a2c2b'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y - 22, x + 18 + r() * 14, y - 26 - r() * 30); c.stroke(); }
    });
  },
};

/** Sky-galleon: a karakoa hull with outriggers, wing-sails and a coral keel. */
export function galleon(c: Ctx, x: number, y: number, s: number, dark: boolean, t: number) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.rotate(Math.sin(t * 0.0008) * 0.016);
  const hull = dark ? '#2a1720' : '#4c2a22';
  const sail = (pts: number[][], a: string, b: string) => { const g = c.createLinearGradient(0, -420, 0, 0); g.addColorStop(0, a); g.addColorStop(1, b); poly(c, pts, g); c.strokeStyle = 'rgba(60,20,16,.7)'; c.lineWidth = 3; c.stroke(); };
  c.fillStyle = '#1d1013';
  c.fillRect(-7, -460, 13, 460); c.fillRect(-187, -350, 10, 350); c.fillRect(172, -330, 10, 330);
  const w = Math.sin(t * 0.0013) * 12;
  sail([[0, -440], [150 + w, -330], [166 + w, -120], [0, -90]], '#ffe0a0', '#d96a34');
  sail([[-6, -440], [-120 + w, -300], [-130 + w, -110], [-6, -90]], '#f0b878', '#a8402c');
  sail([[-182, -340], [-66, -240], [-70, -90], [-182, -70]], '#ffd28c', '#c65a30');
  sail([[177, -320], [286 + w, -220], [290 + w, -90], [177, -66]], '#ffd28c', '#c65a30');
  poly(c, [[-330, -86], [-296, -40], [300, -40], [352, -120], [330, 6], [220, 74], [-210, 74], [-300, 12]], hull);
  poly(c, [[-296, -40], [300, -40], [320, -10], [-292, -10]], '#b4763c');
  c.strokeStyle = '#ffca70'; c.lineWidth = 3;
  for (let i = -260; i < 280; i += 60) { c.beginPath(); c.arc(i, 14, 13, 0, 4.4); c.stroke(); }
  // Naga prow.
  c.strokeStyle = hull; c.lineWidth = 26; c.lineCap = 'round';
  c.beginPath(); c.moveTo(326, -60); c.quadraticCurveTo(400, -120, 372, -190); c.quadraticCurveTo(360, -222, 408, -226); c.stroke();
  poly(c, [[398, -246], [458, -226], [402, -208]], '#ffca70');
  // Wind-stones under the keel.
  c.globalCompositeOperation = 'lighter';
  [-190, 0, 190].forEach((k, i) => glow(c, k, 92, 100, '110,235,220', 0.6 + 0.2 * Math.sin(t * 0.003 + i), 0.6));
  c.globalCompositeOperation = 'source-over';
  c.restore();
}
const skyport: Painter = {
  back({ ctx, cam, time: t, spec }) {
    layer(ctx, cam, 0, 'ksky', (c) => { dawnSky(c, true); clouds(c, 111, 60, 420, '255,226,180', 0.42, 34); });
    withDepth(ctx, cam, 0.08, () => lighter(ctx, () => glow(ctx, 520, 470, 620, '255,226,160', 0.75)));
    if (spec.deck) {
      layer(ctx, cam, 0.15, 'kcloud', (c) => clouds(c, 112, 500, 820, '255,222,180', 0.9, 60));
      withDepth(ctx, cam, 0.22, () => { for (let i = 0; i < 10; i++) glow(ctx, L + ((((i * 311 - t * 0.09) % (R - L)) + R - L) % (R - L)), 560 + (i % 4) * 60, 240, '255,240,214', 0.6, 0.26); });
      layer(ctx, cam, 1, 'kdeck', (c) => {
        c.fillStyle = vgrad(c, 780, 1100, [[0, '#9c6234'], [1, '#3a1f16']]);
        c.fillRect(L, 800, R - L, 500);
        c.strokeStyle = '#4a2a1a'; c.lineWidth = 4;
        for (let i = -14; i < 15; i++) { c.beginPath(); c.moveTo(800 + i * 86, 800); c.lineTo(800 + i * 150, 1140); c.stroke(); }
        c.fillStyle = '#5b3220'; c.fillRect(L, 610, R - L, 24);
        c.fillStyle = '#ffca70'; c.fillRect(L, 610, R - L, 4);
        for (let x = L; x < R; x += 92) { c.fillStyle = '#6d3f28'; c.fillRect(x, 632, 16, 172); }
        // The mast and its spar.
        c.fillStyle = '#3d2219'; c.fillRect(1160, -240, 64, 1060);
        c.fillStyle = '#7a4a2e'; c.fillRect(1160, -240, 16, 1060);
        c.fillStyle = '#4c2c1f'; c.fillRect(900, 452, 640, 30);
        c.fillStyle = '#8a5634'; c.fillRect(900, 452, 640, 8);
      });
      return;
    }
    layer(ctx, cam, 0.3, 'kisles', (c) => {
      clouds(c, 113, 560, 800, '255,220,176', 0.9, 50);
      [[180, 520, 1], [1430, 440, 1.2], [700, 400, 0.55]].forEach(([x, y, s]) => {
        poly(c, [[x - 190 * s, y], [x + 190 * s, y], [x + 110 * s, y + 120 * s], [x + 20 * s, y + 270 * s], [x - 90 * s, y + 130 * s]], '#7a4a4a');
        poly(c, [[x + 20 * s, y], [x + 190 * s, y], [x + 110 * s, y + 120 * s], [x + 20 * s, y + 270 * s]], '#5a3440');
        for (let i = -1; i < 2; i++) house(c, x + i * 116 * s, y - 24 * s, 0.95 * s, '#4a2a2a', '#8a3b2a', '#ffe0a0');
      });
      coralBridge(c, 330, 520, 1230, 446, 90, 15, '#a35a50', '#ffcf9c', 9);
    });
    withDepth(ctx, cam, 0.5, () => { galleon(ctx, 830, 520 + Math.sin(t * 0.0011) * 9, 0.92, false, t); galleon(ctx, 230, 270 + Math.sin(t * 0.0009) * 6, 0.3, true, t); galleon(ctx, 1420, 220 + Math.sin(t * 0.0012) * 6, 0.24, true, t); });
    layer(ctx, cam, 1, 'kpier', (c) => {
      clouds(c, 115, 720, 900, '255,214,164', 0.75, 30);
      c.fillStyle = vgrad(c, 800, 1100, [[0, '#8a5230'], [1, '#2c1612']]);
      c.fillRect(L, 822, R - L, 500);
      c.strokeStyle = '#3f2218'; c.lineWidth = 5;
      for (let x = L; x < R; x += 78) { c.beginPath(); c.moveTo(x, 822); c.lineTo(x + (x - 800) * 0.4, 1140); c.stroke(); }
      [120, 1500].forEach((x) => { c.fillStyle = '#3f2218'; c.fillRect(x, 640, 26, 200); c.fillStyle = '#ffca70'; c.fillRect(x - 5, 634, 36, 10); });
    });
  },
};

const ORBS = [['255,110,50', 210, 330], ['110,210,255', 440, 236], ['120,230,150', 700, 190], ['240,240,255', 980, 200], ['210,150,90', 1210, 260]] as const;
const undercloud: Painter = {
  back({ ctx, cam, time: t, elapsed, spec }) {
    const six = spec.orbAt === undefined ? 0 : ramp(elapsed, spec.orbAt, 1300, 'out');
    layer(ctx, cam, 0.1, 'ubg', (c) => {
      c.fillStyle = vgrad(c, -200, 1000, [[0, '#1c1a2c'], [0.4, '#0a0912'], [1, '#030206']]);
      c.fillRect(L, -240, R - L, H + 480);
      clouds(c, 121, -240, 60, '58,54,84', 0.9, 60);
      // Roots of the sky-cities, drinking from below.
      const r = rng(122);
      c.lineCap = 'round';
      for (let i = 0; i < 26; i++) { let x = L + r() * (R - L); let y = -120; c.strokeStyle = '#171423'; for (let k = 0; k < 7; k++) { c.lineWidth = 20 - k * 2.6; c.beginPath(); c.moveTo(x, y); x += (r() - 0.5) * 66; y += 40 + r() * 34; c.lineTo(x, y); c.stroke(); } }
    });
    withDepth(ctx, cam, 0.4, () => {
      // Orrery rings.
      ctx.strokeStyle = 'rgba(200,162,74,.42)';
      [330, 450, 590].forEach((r, i) => { ctx.lineWidth = 5 - i; ctx.beginPath(); ctx.ellipse(800, 420, r * 1.35, r * 0.56, Math.sin(t * 0.0002 + i) * 0.14, 0, TAU); ctx.stroke(); });
      lighter(ctx, () => ORBS.forEach(([rgb, x, y], i) => { const b = 0.8 + 0.2 * Math.sin(t * 0.0018 + i); const yy = y + Math.sin(t * 0.001 + i) * 9; glow(ctx, x, yy, 130, rgb, 0.55 * b); glow(ctx, x, yy, 40, '255,255,255', b); }));
      const y = 330 + Math.sin(t * 0.001 + 5) * 9;
      lighter(ctx, () => { glow(ctx, 1400, y, 420 * six, '255,184,60', six * 0.9); });
      disc(ctx, 1400, y, 34, '#0b0910');
      ctx.strokeStyle = six > 0 ? `rgba(255,214,120,${six})` : 'rgba(90,80,110,.8)';
      ctx.lineWidth = 3 + six * 5;
      ctx.beginPath(); ctx.arc(1400, y, 36, 0, TAU); ctx.stroke();
    });
    layer(ctx, cam, 0.8, 'ufloor', (c) => {
      c.fillStyle = vgrad(c, 760, 1100, [[0, '#1a1626'], [1, '#040308']]);
      c.beginPath(); c.ellipse(800, 1010, 1000, 220, 0, 0, TAU); c.fill();
      c.strokeStyle = '#6a5526'; c.lineWidth = 5;
      [1000, 760, 500].forEach((r) => { c.beginPath(); c.ellipse(800, 1010, r, r * 0.22, 0, 0, TAU); c.stroke(); });
    });
  },
};

const alapaap: Painter = {
  back({ ctx, cam, time: t }) {
    layer(ctx, cam, 0, 'asky', (c) => {
      c.fillStyle = vgrad(c, -200, 820, [[0, '#1d3a72'], [0.4, '#7b7fa8'], [0.72, '#ffcf86'], [1, '#fff2c8']]);
      c.fillRect(L, -240, R - L, H + 480);
      clouds(c, 131, 80, 420, '255,236,206', 0.4, 26);
    });
    withDepth(ctx, cam, 0.08, () => lighter(ctx, () => {
      glow(ctx, 800, 330, 800, '255,214,130', 0.75);
      ctx.save();
      ctx.translate(800, 330);
      for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + t * 0.00004; ctx.fillStyle = `rgba(255,232,170,${0.05 + 0.04 * Math.sin(i * 2.1 + t * 0.0008)})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a - 0.05) * 1400, Math.sin(a - 0.05) * 1400); ctx.lineTo(Math.cos(a + 0.05) * 1400, Math.sin(a + 0.05) * 1400); ctx.fill(); }
      ctx.restore();
    }));
    layer(ctx, { ...cam, y: cam.y + Math.sin(t * 0.0005) * 14 }, 0.4, 'acity', (c) => {
      const white = '#f4e8d2', shade = '#b98f78', gold = '#e8ad48';
      // Floating rock.
      poly(c, [[330, 560], [1270, 560], [1130, 660], [980, 700], [860, 860], [800, 960], [730, 850], [600, 700], [450, 650]], '#8a5a52');
      poly(c, [[820, 560], [1270, 560], [1130, 660], [980, 700], [860, 860], [800, 960]], '#5d3a44');
      const tower = (x: number, base: number, w: number, h: number) => {
        c.fillStyle = white; c.fillRect(x - w / 2, base - h, w, h);
        c.fillStyle = shade; c.fillRect(x + w * 0.1, base - h, w * 0.4, h);
        for (let k = 0; k < 3; k++) { // Tiered, horned okir roofs.
          const y = base - h - k * w * 0.42; const q = w * (0.95 - k * 0.24);
          c.fillStyle = k % 2 ? '#a8432c' : gold;
          c.beginPath(); c.moveTo(x - q, y + 6); c.quadraticCurveTo(x - q * 0.5, y - 4, x - q * 0.34, y - w * 0.42); c.lineTo(x + q * 0.34, y - w * 0.42); c.quadraticCurveTo(x + q * 0.5, y - 4, x + q, y + 6); c.quadraticCurveTo(x, y + 18, x - q, y + 6); c.fill();
        }
        const tip = base - h - w * 1.26;
        poly(c, [[x - w * 0.1, tip], [x, tip - w * 0.8], [x + w * 0.1, tip]], gold);
        c.fillStyle = '#5a7fb0';
        for (let y = base - h + 18; y < base - 14; y += 30) c.fillRect(x - w * 0.24, y, w * 0.16, 15);
      };
      [[400, 562, 50, 90], [1200, 562, 50, 90], [480, 562, 62, 150], [1120, 562, 62, 150], [580, 562, 74, 216], [1020, 562, 74, 216], [690, 562, 88, 290], [910, 562, 88, 290], [800, 562, 116, 330]].forEach(([x, b, w, h]) => tower(x, b, w, h));
      c.fillStyle = white; c.fillRect(330, 520, 940, 44);
      c.fillStyle = gold; c.fillRect(330, 516, 940, 7);
      for (let x = 350; x < 1260; x += 44) { c.fillStyle = '#8d6a62'; c.beginPath(); c.arc(x + 10, 548, 11, Math.PI, 0); c.fillRect(x - 1, 548, 22, 16); c.fill(); }
      coralBridge(c, 1260, 560, 1760, 470, 60, 13, '#b06a58', '#ffdca8', 14);
      coralBridge(c, 340, 560, -170, 500, 60, 13, '#b06a58', '#ffdca8', 15);
    });
    withDepth(ctx, cam, 0.42, () => { ctx.fillStyle = 'rgba(255,250,232,.75)'; [[470, 640], [1080, 664]].forEach(([x, y], i) => { ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x + 9, y); ctx.lineTo(x + 26 + Math.sin(t * 0.003 + i) * 5, y + 300); ctx.lineTo(x - 26, y + 300); ctx.fill(); }); });
    withDepth(ctx, cam, 0.6, () => {
      galleon(ctx, 220, 420 + Math.sin(t * 0.001) * 8, 0.3, false, t);
      for (let i = 0; i < 16; i++) glow(ctx, L + ((((i * 233 + t * 0.02) % (R - L)) + R - L) % (R - L)), 800 + (i % 4) * 34, 330, i % 3 ? '255,216,140' : '255,246,220', 0.85, 0.36);
    });
    layer(ctx, cam, 1.1, 'afront', (c) => clouds(c, 137, 880, 1080, '255,206,120', 1, 60));
  },
};

export const PLACES = { tunnel, chasm, shrine, river, ridge, skyport, undercloud, alapaap } satisfies Partial<Record<BackdropId, Painter>>;
