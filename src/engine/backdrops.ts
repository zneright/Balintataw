import { furniture } from './furniture';
import type { BackdropSpec } from '../types/episode';
import type { BackdropId } from '../types/episode';
import { MYTH_PLACES } from './mythPlaces';
import { NORTH_PLACES } from './northPlaces';
import { H, TAU, W, ramp, rng } from './math';
import { artwork, claimLayers, disc, drawCover, glow, layer, poly, vgrad, withDepth, type Ctx } from './paint';
import { PLACES } from './places';
import { PLACES_ARC2 } from './places2';
import { UNDER_PLACES } from './underPlaces';
import { kitchenPlace } from './kitchenPlace';
import { STAGE_PLACES, paintAnvil, useMatte } from './stagePlaces';
import { L, R, basalt, clouds, coralBridge, flick, house, invertedTemple, smokePlume, type Painter, type Shot } from './scenery';

export type { Shot } from './scenery';
import { COURT_PLACES } from './courtPlaces';
import { DAWN_PLACES, portPlace } from './dawnPlaces';
import { SKY_PLACES } from './skyPlaces';

const bantayBato: Painter = {
  back({ ctx, cam, time: t, spec }) {
    const night = !!spec.night;
    const k = night ? 'n' : 'd';
    layer(ctx, cam, 0, `sky${k}`, (c) => {
      c.fillStyle = vgrad(c, -200, 820, night
        ? [[0, '#040407'], [0.45, '#0d0b12'], [0.8, '#231318'], [1, '#3a1812']]
        : [[0, '#08060b'], [0.35, '#1f1015'], [0.66, '#6a2414'], [0.85, '#c9541d'], [1, '#e8893a']]);
      c.fillRect(L, -240, R - L, H + 480);
      clouds(c, 5, -160, 330, night ? '6,6,10' : '16,9,13', 0.95, 60);
      clouds(c, 9, 330, 560, night ? '70,30,28' : '190,74,30', 0.3, 26);
    });
    // The eclipse: black sun, gold corona.
    withDepth(ctx, cam, 0.05, () => {
      ctx.globalCompositeOperation = 'lighter';
      const p = 0.9 + 0.1 * Math.sin(t * 0.0011);
      glow(ctx, 1130, 190, 330 * p, '224,130,40', night ? 0.24 : 0.75);
      glow(ctx, 1130, 190, 130, '255,214,130', night ? 0.42 : 1);
      ctx.globalCompositeOperation = 'source-over';
      disc(ctx, 1130, 190, 58, '#060407');
      ctx.strokeStyle = 'rgba(255,214,130,.85)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(1130, 190, 59, 0, TAU); ctx.stroke();
    });
    layer(ctx, { ...cam, y: cam.y + Math.sin(t * 0.0003) * 45 }, 0.13, `temples${k}`, (c) => {
      const a = night ? '#0b090e' : '#1d1015';
      const e = night ? '#2a2029' : '#7c3520';
      invertedTemple(c, 470, -70, 1.25, a, e);
      invertedTemple(c, 850, -40, 0.62, a, e);
      invertedTemple(c, 1490, -60, 0.95, a, e);
      invertedTemple(c, 60, -50, 0.7, a, e);
      clouds(c, 21, -130, 20, night ? '10,9,14' : '34,17,19', 1, 34);
    });
    layer(ctx, cam, 0.2, `volcano${k}`, (c) => {
      poly(c, [[-60, 1200], [180, 760], [430, 470], [560, 330], [610, 316], [690, 318], [730, 340], [900, 520], [1180, 760], [1420, 1200]], night ? '#120c11' : '#34161a');
      poly(c, [[690, 318], [730, 340], [900, 520], [1180, 760], [1420, 1200], [860, 1200], [740, 520]], night ? '#0b080c' : '#230f14');
    });
    withDepth(ctx, cam, 0.2, () => {
      ctx.globalCompositeOperation = 'lighter';
      const f = flick(t);
      glow(ctx, 650, 310, 240 * f, '255,96,28', 0.85);
      ctx.lineCap = 'round';
      [[[650, 320], [640, 400], [676, 470], [648, 560], [690, 700]], [[668, 322], [716, 420], [750, 520], [812, 640]]].forEach((l, i) => {
        [[13, 'rgba(255,70,20,.34)'], [4.5, '#ff9a3d'], [1.6, '#ffe6ad']].forEach(([w, col]) => {
          ctx.strokeStyle = col as string;
          ctx.lineWidth = (w as number) * (0.85 + 0.2 * Math.sin(t * 0.002 + i));
          ctx.beginPath();
          l.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.stroke();
        });
      });
      ctx.globalCompositeOperation = 'source-over';
      smokePlume(ctx, 650, 300, t, 1.5, night ? '24,18,24' : '58,28,28', 0.8, 0.3);
    });
    layer(ctx, cam, 0.42, `far${k}`, (c) => {
      const tone: [string, string, string] = night ? ['#141017', '#1d161e', '#2a1f28'] : ['#331a1d', '#4d2420', '#7d3822'];
      basalt(c, 31, L, 620, (x) => 590 - Math.max(0, 420 - x) * 0.34, 34, tone);
      basalt(c, 32, 1010, R, (x) => 600 - Math.max(0, x - 1150) * 0.4, 34, tone);
      const r = rng(4);
      for (let i = 0; i < 9; i++) { const x = i < 5 ? -40 + i * 125 : 1130 + (i - 5) * 125; const y = i < 5 ? 575 - Math.max(0, 420 - x) * 0.34 : 585 - Math.max(0, x - 1150) * 0.4; house(c, x, y, 0.5 + r() * 0.15, night ? '#0f0b10' : '#241115', night ? '#0a070b' : '#170a0e', '#ffb054'); }
    });
    withDepth(ctx, cam, 0.42, () => {
      for (let i = 0; i < 7; i++) glow(ctx, 640 + ((i * 190 + t * 0.012) % 900) - 160, 690 + (i % 3) * 46, 330, night ? '46,36,48' : '186,88,52', 0.34, 0.32);
    });
    layer(ctx, cam, 0.74, `main${k}`, (c) => {
      const tone: [string, string, string] = night ? ['#0f0c11', '#19131a', '#2b2029'] : ['#1b1115', '#2d1819', '#6b2f1f'];
      coralBridge(c, 470, 560, 1130, 520, 64, 25, night ? '#4c434a' : '#97806f', night ? '#857a84' : '#e4c9a7', 8);
      coralBridge(c, 380, 760, 1240, 706, 40, 18, night ? '#332c33' : '#6b554c', night ? '#5a505a' : '#a98a72', 18);
      const lt = (x: number) => 545 - Math.max(0, 330 - x) * 0.42 + Math.max(0, x - 420) * 3.6;
      const rt = (x: number) => 505 - Math.max(0, x - 1270) * 0.4 + Math.max(0, 1180 - x) * 3.6;
      basalt(c, 41, L, 520, lt, 54, tone);
      basalt(c, 42, 1080, R, rt, 54, tone);
      const b = night ? '#0a080b' : '#120a0d';
      const lit = '#ffbd62';
      [[430, 540, 0.95], [292, 520, 1.15], [130, 452, 1.05], [-30, 390, 1.2], [1190, 500, 0.95], [1330, 474, 1.2], [1500, 408, 1.1], [1640, 350, 1.25]].forEach(([x, y, s]) => house(c, x, y, s, b, '#0c0709', lit));
      // Forge chimneys.
      [[214, 470], [1412, 420], [32, 410]].forEach(([x, y]) => {
        poly(c, [[x - 25, y + 60], [x - 16, y - 170], [x + 16, y - 170], [x + 25, y + 60]], b);
        c.fillStyle = tone[2];
        c.fillRect(x - 22, y - 180, 44, 12);
        c.fillRect(x - 16, y - 168, 4, 210);
      });
    });
    withDepth(ctx, cam, 0.74, () => {
      [[214, 290], [1412, 240], [32, 230]].forEach(([x, y], i) => {
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, x, y - 8, 74 * flick(t, i * 2), '255,130,40', 0.85);
        ctx.globalCompositeOperation = 'source-over';
        smokePlume(ctx, x, y - 12, t, 0.95, night ? '20,16,20' : '42,24,25', 0.92, i * 0.37);
      });
      ctx.globalCompositeOperation = 'lighter';
      [[292, 490], [130, 422], [1330, 446], [1500, 380], [430, 512], [1190, 474]].forEach(([x, y], i) => glow(ctx, x, y, 88, '255,160,66', 0.27 * flick(t, i)));
      ctx.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 6; i++) glow(ctx, 560 + ((i * 210 + t * 0.022) % 860) - 130, 840 + (i % 2) * 40, 330, night ? '34,28,38' : '122,58,42', 0.5, 0.36);
    });
    layer(ctx, cam, 1.35, `near${k}`, (c) => {
      basalt(c, 51, L, 260, (x) => 780 + Math.max(0, x) * 0.5, 84, ['#060507', '#0b080b', '#1c1216']);
      basalt(c, 52, 1370, R, (x) => 850 - Math.max(0, x - 1420) * 0.35, 84, ['#060507', '#0b080b', '#1c1216']);
    });
  },
};

function forgeRoom(c: Ctx, night: boolean) {
  c.fillStyle = '#0d090b';
  c.fillRect(L, -240, R - L, H + 480);
  const r = rng(66);
  for (let y = -230; y < 690; y += 62) {
    for (let x = L - (((y + 230) / 62) % 2) * 60; x < R; ) {
      const w = 90 + r() * 74;
      const v = 17 + r() * 13;
      c.fillStyle = night ? `rgb(${v},${v * 0.86},${v * 0.98})` : `rgb(${v * 1.45},${v},${v * 0.92})`;
      c.fillRect(x + 2, y + 2, w - 4, 58);
      c.fillStyle = 'rgba(255,180,120,.045)';
      c.fillRect(x + 2, y + 2, w - 4, 4);
      x += w;
    }
  }
  c.fillStyle = vgrad(c, 690, H + 200, [[0, '#1c1213'], [1, '#070506']]);
  c.fillRect(L, 690, R - L, H);
  for (let i = 0; i < 32; i++) { c.fillStyle = 'rgba(0,0,0,.36)'; c.fillRect(L + r() * (R - L), 700 + r() * 330, 80 + r() * 260, 2 + r() * 3); }
  c.fillStyle = '#0a0607';
  c.fillRect(L, -60, R - L, 62);
  for (let x = -330; x < R; x += 310) {
    c.fillStyle = '#0a0607';
    c.fillRect(x, -240, 46, 940);
    c.fillStyle = 'rgba(255,150,80,.07)';
    c.fillRect(x + 38, -240, 8, 940);
    poly(c, [[x + 46, 0], [x + 130, 0], [x + 46, 96]], '#0a0607');
  }
}

const furnace = { x: 1200, y: 560 };
const forge: Painter = {
  back({ ctx, cam, time: t, spec }) {
    const night = !!spec.night;
    layer(ctx, cam, 0.55, `room${night}`, (c) => {
      forgeRoom(c, night);
      // Shuttered window.
      c.fillStyle = '#080506';
      c.fillRect(226, 178, 246, 236);
      c.fillStyle = night ? '#1d2333' : '#7b3218';
      c.fillRect(242, 194, 214, 204);
      for (let i = 0; i < 6; i++) { c.fillStyle = '#120b0b'; c.fillRect(238, 200 + i * 35, 222, 20); }
      c.fillStyle = '#0c0708';
      c.fillRect(344, 184, 12, 224);
      // Tool rack.
      c.fillStyle = '#070405';
      c.fillRect(560, 214, 350, 13);
      const tools = [0, 1, 2, 3, 4, 5, 6];
      tools.forEach((i) => {
        const x = 590 + i * 48;
        c.fillStyle = '#0a0708';
        c.fillRect(x, 222, 7, 104 + (i % 3) * 26);
        c.fillStyle = '#2a2225';
        if (i % 3 === 0) c.fillRect(x - 17, 318, 41, 24);
        else if (i % 3 === 1) poly(c, [[x - 6, 346], [x + 13, 346], [x + 9, 420], [x - 2, 420]], '#2a2225');
        else { c.strokeStyle = '#2a2225'; c.lineWidth = 6; c.beginPath(); c.arc(x + 3, 386, 15, 0.6, 5.6); c.stroke(); }
      });
      // Furnace.
      const { x, y } = furnace;
      poly(c, [[x - 250, 760], [x - 220, 280], [x - 130, 120], [x - 110, -240], [x + 130, -240], [x + 150, 120], [x + 240, 280], [x + 270, 760]], '#150e10');
      poly(c, [[x - 250, 760], [x - 220, 280], [x - 130, 120], [x - 110, -240], [x - 84, -240], [x - 100, 130], [x - 186, 290], [x - 214, 760]], '#2f1b18');
      c.fillStyle = '#050303';
      c.beginPath(); c.moveTo(x - 150, y + 90); c.lineTo(x - 150, y - 60); c.quadraticCurveTo(x, y - 240, x + 160, y - 60); c.lineTo(x + 160, y + 90); c.closePath(); c.fill();
      c.strokeStyle = '#46271d';
      c.lineWidth = 13;
      c.stroke();
      // Bellows.
      poly(c, [[1450, 560], [1660, 470], [1680, 740], [1450, 630]], '#22130f');
      for (let i = 0; i < 5; i++) { c.strokeStyle = '#0a0505'; c.lineWidth = 5; c.beginPath(); c.moveTo(1480 + i * 40, 552 - i * 16); c.lineTo(1480 + i * 40, 642 + i * 21); c.stroke(); }
    });
    withDepth(ctx, cam, 0.55, () => {
      const { x, y } = furnace;
      const f = flick(t);
      ctx.save();
      ctx.beginPath(); ctx.moveTo(x - 143, y + 88); ctx.lineTo(x - 143, y - 56); ctx.quadraticCurveTo(x, y - 228, x + 153, y - 56); ctx.lineTo(x + 153, y + 88); ctx.closePath(); ctx.clip();
      ctx.globalCompositeOperation = 'lighter';
      glow(ctx, x, y + 60, 250, '255,84,20', 0.95 * f);
      for (let i = 0; i < 20; i++) {
        const k = ((t * 0.0011 + i * 0.137) % 1 + 1) % 1;
        glow(ctx, x - 130 + ((i * 53) % 265) + Math.sin(t * 0.004 + i) * 9, y + 70 - k * 190, 52 * (1 - k * 0.7), i % 3 ? '255,120,30' : '255,206,110', 0.62 * (1 - k), 1.6);
      }
      ctx.globalCompositeOperation = 'source-over';
      const r = rng(3);
      for (let i = 0; i < 44; i++) {
        const cx = x - 145 + r() * 300;
        const cy = y + 56 + r() * 36;
        const heat = 0.5 + 0.5 * Math.sin(t * 0.002 + i * 1.7);
        disc(ctx, cx, cy, 9 + r() * 10, `rgb(${120 + 135 * heat},${22 + 98 * heat},${12 + 18 * heat})`);
        disc(ctx, cx + 3, cy + 4, 6 + r() * 5, '#170a0a');
      }
      ctx.restore();
      ctx.globalCompositeOperation = 'lighter';
      glow(ctx, x, y, 780 * f, '255,96,28', night ? 0.4 : 0.52);
      glow(ctx, x - 60, 770, 720, '255,90,30', 0.3 * f, 0.22);
      if (night) glow(ctx, 350, 296, 250, '120,150,220', 0.24);
      else glow(ctx, 350, 296, 300, '255,130,60', 0.28);
      ctx.globalCompositeOperation = 'source-over';
    });
  },
  front({ ctx, cam, spec, time }) {
    if (spec.rafters) withDepth(ctx, cam, 1, () => {
      ctx.fillStyle = '#0a0607';
      ctx.fillRect(L, 698, R - L, 74);
      ctx.fillStyle = '#6a3a1e';
      ctx.fillRect(L, 698, R - L, 7);
      [250, 1330].forEach((x) => poly(ctx, [[x, -300], [x + 60, -300], [x + 60, 1300], [x, 1300]], '#080506'));
      ctx.globalCompositeOperation = 'lighter';
      glow(ctx, 800, 1060, 900, '255,110,40', 0.42 * flick(time), 0.3);
      ctx.globalCompositeOperation = 'source-over';
    });
    if (!spec.anvil) return;
    paintAnvil(ctx, cam, time);
  },
};

const forgeDoor: Painter = {
  back({ ctx, cam, time: t, elapsed, spec }) {
    const night = !!spec.night;
    const open = spec.doorsOpenAt === undefined ? 0 : spec.doorsOpenAt < 0 ? 1 : ramp(elapsed, spec.doorsOpenAt, night ? 900 : 200, 'out');
    const jolt = spec.doorsOpenAt !== undefined && spec.doorsOpenAt >= 0 ? Math.exp(-Math.max(0, elapsed - spec.doorsOpenAt) / 160) * open * 14 : 0;
    // Outside, seen through the doorway.
    withDepth(ctx, cam, 0.35, () => {
      ctx.fillStyle = vgrad(ctx, 120, 760, night ? [[0, '#0a0d16'], [1, '#2a2c38']] : [[0, '#6b2412'], [0.6, '#e0732c'], [1, '#ffd391']]);
      ctx.fillRect(380, 40, 840, 760);
      if (night) for (let i = 0; i < 60; i++) {
        const x = 1220 - ((i * 97 + t * (0.7 + (i % 5) * 0.1)) % 840);
        ctx.fillStyle = `rgba(190,186,194,${0.12 + (i % 4) * 0.08})`;
        ctx.fillRect(x, 60 + ((i * 149) % 700), 44, 2.4);
      } else glow(ctx, 800, 520, 520, '255,226,170', 0.7);
    });
    layer(ctx, cam, 0.6, `door${night}`, (c) => {
      forgeRoom(c, night);
      c.globalCompositeOperation = 'destination-out';
      c.fillRect(580, 170, 440, 522);
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = '#080506';
      c.fillRect(548, 134, 504, 40);
      c.fillRect(548, 134, 34, 560);
      c.fillRect(1018, 134, 34, 560);
      // Okir scrolls on the lintel.
      c.strokeStyle = '#5a3018';
      c.lineWidth = 3;
      for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(588 + i * 60, 154, 10, 0, 4.6); c.quadraticCurveTo(606 + i * 60, 146, 622 + i * 60, 160); c.stroke(); }
    });
    withDepth(ctx, cam, 0.6, () => {
      [-1, 1].forEach((side) => {
        const hinge = side < 0 ? 582 : 1018;
        const w = 218 * (1 - open * 0.84) + jolt;
        const skew = open * 56;
        const x1 = hinge - side * w;
        poly(ctx, [[hinge, 174], [x1, 174 + skew * 0.35], [x1, 692 + skew], [hinge, 692]], open > 0.5 ? '#1b0f0c' : '#24140f');
        ctx.strokeStyle = '#0c0605';
        ctx.lineWidth = 4;
        for (let i = 1; i < 5; i++) { const x = hinge - (side * w * i) / 5; ctx.beginPath(); ctx.moveTo(x, 174 + (skew * 0.35 * i) / 5); ctx.lineTo(x, 692 + (skew * i) / 5); ctx.stroke(); }
        ctx.strokeStyle = '#4a4046';
        ctx.lineWidth = 13;
        [262, 590].forEach((y) => { ctx.beginPath(); ctx.moveTo(hinge, y); ctx.lineTo(x1, y + skew * 0.5); ctx.stroke(); });
      });
      if (open > 0) {
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, 800, 470, 520, night ? '110,130,180' : '255,160,80', open * 0.5);
        const g = vgrad(ctx, 690, 1050, [[0, night ? `rgba(130,150,200,${0.2 * open})` : `rgba(255,150,70,${0.46 * open})`], [1, 'rgba(0,0,0,0)']]);
        poly(ctx, [[584, 692], [1016, 692], [1240, 1060], [360, 1060]], g);
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.globalCompositeOperation = 'lighter';
      glow(ctx, 1560, 640, 760, '255,96,28', 0.44 * flick(t));
      glow(ctx, 40, 700, 520, '255,96,28', 0.15 * flick(t, 2));
      ctx.globalCompositeOperation = 'source-over';
    });
  },
};

const plaza: Painter = {
  back({ ctx, cam, time: t, spec }) {
    layer(ctx, cam, 0, 'psky', (c) => {
      c.fillStyle = vgrad(c, -200, 720, [[0, '#05060b'], [0.55, '#131722'], [1, '#39404f']]);
      c.fillRect(L, -240, R - L, H + 480);
      clouds(c, 15, -160, 420, '30,34,46', 0.8, 50);
    });
    withDepth(ctx, cam, 0.1, () => {
      ctx.globalCompositeOperation = 'lighter';
      [[330, 170, 0], [820, 90, 2.4], [1290, 190, 4.1]].forEach(([x, y, p]) => {
        const f = 0.78 + 0.22 * Math.sin(t * 0.013 + p) * Math.sin(t * 0.0071 + p);
        const yy = y + ((t * 0.004 + p * 20) % 60);
        glow(ctx, x, yy, 430, '190,212,255', 0.62 * f);
        glow(ctx, x, yy, 60, '255,255,255', f);
      });
      ctx.globalCompositeOperation = 'source-over';
    });
    layer(ctx, cam, 0.35, 'phouses', (c) => {
      const r = rng(19);
      for (let i = 0; i < 13; i++) house(c, L + 60 + i * 190, 600 + r() * 24, 1.5 + r() * 0.7, '#0d0f16', '#090a10', i % 3 === 1 ? '#c98a4c' : null);
      poly(c, [[1100, 620], [1115, 210], [1165, 210], [1180, 620]], '#0b0c13');
      poly(c, [[1060, 214], [1140, 110], [1220, 214]], '#08090e');
      c.fillStyle = '#39404f';
      c.fillRect(1124, 236, 32, 46);
    });
    withDepth(ctx, cam, 0.35, () => {
      // The alarm bell, swinging.
      ctx.save();
      ctx.translate(1140, 236);
      ctx.rotate(Math.sin(t * 0.0078) * 0.5);
      poly(ctx, [[-5, 0], [5, 0], [15, 38], [-15, 38]], '#c79a4a');
      ctx.restore();
    });
    layer(ctx, cam, 0.6, 'pground', (c) => {
      c.fillStyle = vgrad(c, 610, H + 200, [[0, '#2b2f3a'], [0.4, '#171820'], [1, '#08080c']]);
      c.fillRect(L, 612, R - L, 700);
      const r = rng(8);
      for (let i = 0; i < 70; i++) { c.fillStyle = r() > 0.5 ? 'rgba(200,216,250,.1)' : 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(L + r() * (R - L), 640 + Math.pow(r(), 1.6) * 460, 40 + r() * 170, 3 + r() * 11, 0, 0, TAU); c.fill(); }
      if (spec.soldiers !== false) {
        for (let row = 0; row < 2; row++) for (let i = 0; i < 17; i++) {
          const x = L + 40 + i * 148 + row * 70;
          if (Math.abs(x - 800) < 170) continue;
          const y = 664 + row * 32;
          const s = 0.9 + row * 0.24;
          c.save();
          c.translate(x, y);
          c.scale(s, s);
          poly(c, [[-26, 0], [-31, -100], [-20, -128], [20, -128], [31, -100], [26, 0]], row ? '#474d5c' : '#2c303b');
          poly(c, [[2, 0], [2, -128], [20, -128], [31, -100], [26, 0]], row ? '#2f3440' : '#1f222b');
          disc(c, 0, -144, 17, row ? '#a9b2c4' : '#6d7484');
          c.fillStyle = '#0a0b10';
          c.fillRect(-10, -148, 20, 5);
          c.fillStyle = '#12131a';
          c.fillRect(33, -236, 4, 236);
          poly(c, [[27, -230], [35, -276], [43, -230]], '#cbd4e6');
          c.restore();
        }
        [260, 1360].forEach((x) => {
          c.fillStyle = '#0c0d13';
          c.fillRect(x, 250, 8, 420);
          poly(c, [[x + 8, 262], [x + 128, 272], [x + 118, 470], [x + 68, 440], [x + 8, 476]], '#c9d0de');
          // Order of the Pale Scale: overlapping scales.
          c.strokeStyle = '#5c6679';
          c.lineWidth = 3.5;
          for (let a = 0; a < 3; a++) for (let b = 0; b < 3 - (a % 2); b++) { c.beginPath(); c.arc(x + 40 + b * 27 + (a % 2) * 13, 316 + a * 24, 14, 0, Math.PI); c.stroke(); }
        });
      }
    });
  },
  front({ ctx, cam, spec }) {
    if (!spec.shutters) return;
    withDepth(ctx, cam, 0.25, () => {
      const gap = [190, 672];
      ctx.fillStyle = '#060405';
      ctx.fillRect(L, -300, R - L, gap[0] + 300);
      ctx.fillRect(L, gap[1], R - L, 700);
      for (let y = -240; y < 1140; y += 74) {
        if (y + 58 > gap[0] && y < gap[1]) continue;
        ctx.fillStyle = '#150d0c';
        ctx.fillRect(L, y, R - L, 58);
        ctx.fillStyle = 'rgba(190,206,240,.13)';
        ctx.fillRect(L, y + 55, R - L, 3);
      }
      ctx.fillStyle = 'rgba(205,220,255,.42)';
      ctx.fillRect(L, gap[1], R - L, 4);
      ctx.fillStyle = '#080506';
      [-20, 1580].forEach((x) => ctx.fillRect(x, -300, 60, 1600));
    });
  },
};

const village: Painter = {
  back({ ctx, cam, time: t }) {
    layer(ctx, cam, 0, 'vsky', (c) => {
      c.fillStyle = vgrad(c, -200, 760, [[0, '#1a0d08'], [0.6, '#8a3d14'], [1, '#ffb45a']]);
      c.fillRect(L, -240, R - L, H + 480);
      clouds(c, 44, -120, 380, '24,12,8', 0.8, 46);
    });
    layer(ctx, cam, 0.45, 'vhuts', (c) => {
      [[120, 640, 2], [450, 620, 1.6], [830, 606, 1.3], [1180, 624, 1.7], [1530, 642, 2.1]].forEach(([x, y, s]) => house(c, x, y, s, '#1c0c07', '#120704', '#ffd98a'));
      c.fillStyle = vgrad(c, 650, 1100, [[0, '#3a1b0d'], [1, '#0c0503']]);
      c.fillRect(L, 652, R - L, 600);
    });
    withDepth(ctx, cam, 0.45, () => {
      ctx.globalCompositeOperation = 'lighter';
      [120, 450, 830, 1180, 1530].forEach((x, h) => {
        for (let i = 0; i < 16; i++) {
          const k = ((t * 0.0009 + i * 0.13 + h * 0.31) % 1 + 1) % 1;
          glow(ctx, x - 90 + ((i * 47) % 180) + Math.sin(t * 0.005 + i) * 14, 560 - k * 290, 86 * (1 - k * 0.75), i % 3 ? '255,120,34' : '255,214,120', 0.55 * (1 - k), 1.5);
        }
      });
      ctx.globalCompositeOperation = 'source-over';
    });
  },
};

const voidPainter: Painter = {
  back({ ctx, time: t, spec }) {
    const rgb = spec.color ?? '150,34,26';
    ctx.fillStyle = '#060407';
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * TAU + t * 0.00006;
      const w = 0.03 + 0.045 * Math.abs(Math.sin(i * 2.7));
      ctx.fillStyle = `rgba(${rgb},${0.06 + 0.1 * Math.abs(Math.sin(i * 1.9 + t * 0.0006))})`;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a - w) * 1300, Math.sin(a - w) * 1300); ctx.lineTo(Math.cos(a + w) * 1300, Math.sin(a + w) * 1300); ctx.fill();
    }
    ctx.restore();
    ctx.globalCompositeOperation = 'lighter';
    glow(ctx, W / 2, H / 2, 640, rgb, 0.5);
    ctx.globalCompositeOperation = 'source-over';
  },
};

useMatte(bantayBato);
const PAINTERS: Record<BackdropId, Painter> = {
  forge_kusina: kitchenPlace, ...STAGE_PLACES, ...UNDER_PLACES, ...DAWN_PLACES, ...SKY_PLACES,
  'bantay-bato': bantayBato, forge, 'forge-door': forgeDoor, plaza, 'burning-village': village, void: voidPainter, ...PLACES, ...PLACES_ARC2, ...COURT_PLACES, ...MYTH_PLACES, ...NORTH_PLACES,
  // Built all the way round, so the lens can go all the way round.
  alapaap_sky_docks: portPlace, pale_scale_flagship: SKY_PLACES.pale_scale_flagship_brig,
};

/** Places that were painted for one hour of the day, or one country, and are visited at another. The people are drawn after, so only the room changes. */
function gradeRoom({ ctx, spec }: Shot) {
  const night = spec.night && (spec.id === 'coral_bridge_and_pasig_ulap' || spec.id === 'five_crowns_colosseum' || spec.id === 'alapaap_sky_galleon_deck'); const marble = spec.marble && spec.id === 'purge_catacombs';
  const last = spec.empty && !spec.cleared && spec.id === 'five_crowns_colosseum';
  if (!night && !marble && !last) return;
  const { width: w, height: h } = ctx.canvas; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const wash = (op: GlobalCompositeOperation, fill: string | CanvasGradient) => { ctx.globalCompositeOperation = op; ctx.fillStyle = fill; ctx.fillRect(0, 0, w, h); };
  if (last) {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffffff'); g.addColorStop(0.42, '#d88a8a'); g.addColorStop(0.7, '#8a5470'); g.addColorStop(1, '#4e3558'); wash('multiply', g);
  } else if (night) {
    wash('saturation', 'rgba(70,80,120,.45)'); const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#182454'); g.addColorStop(0.55, '#33477f'); g.addColorStop(1, '#3a4672'); wash('multiply', g);
    const m = ctx.createRadialGradient(w * 0.74, h * 0.14, 0, w * 0.74, h * 0.14, w * 0.5); m.addColorStop(0, 'rgba(170,200,255,.34)'); m.addColorStop(1, 'rgba(170,200,255,0)'); wash('screen', m);
  } else {
    wash('color', 'rgba(214,150,86,.82)'); wash('multiply', '#ffe6c4');
    const l = ctx.createRadialGradient(w * 0.5, h * 0.52, 0, w * 0.5, h * 0.52, w * 0.6); l.addColorStop(0, 'rgba(255,170,80,.26)'); l.addColorStop(1, 'rgba(255,170,80,0)'); wash('screen', l);
  }
  ctx.restore();
}
export function paintBackdrop(s: Shot) {
  claimLayers(s.spec.id);
  const img = s.spec.imageUrl ? artwork(s.spec.imageUrl) : null;
  if (img) drawCover(s.ctx, img, s.cam);
  else PAINTERS[s.spec.id].back(s);
  gradeRoom(s);
  if (s.spec.things) furniture(s, s.spec.things, s.elapsed);
  if (s.spec.pillar) paintPillar(s, s.spec.pillar);
}
function paintPillar({ ctx, cam, elapsed }: Shot, p: NonNullable<BackdropSpec['pillar']>) {
  const tone = p.tone === 'obsidian' ? ['#17131f', '#2b2438', '#5d5478', '#0c0912'] : ['#2a2023', '#3b2d30', '#7a5a4e', '#140e10'];
  const cut = p.cutY ?? 330;
  const k = p.breakAt === undefined ? 0 : Math.max(0, elapsed - p.breakAt);
  const block = (y0: number, y1: number, slope: number) => {
    poly(ctx, [[-88, y0 + slope], [88, y0 - slope], [96, y1], [-96, y1]], tone[0]);
    poly(ctx, [[-88, y0 + slope], [-20, y0 + slope * 0.2], [-26, y1], [-96, y1]], tone[1]);
    poly(ctx, [[52, y0 - slope * 0.6], [88, y0 - slope], [96, y1], [58, y1]], tone[3]);
    ctx.strokeStyle = tone[3];
    ctx.lineWidth = 5;
    for (let y = Math.ceil(y0 / 130) * 130; y < y1; y += 130) { ctx.beginPath(); ctx.moveTo(-94, y + 6); ctx.lineTo(94, y - 6); ctx.stroke(); }
    ctx.strokeStyle = tone[2];
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-88, y0 + slope); ctx.lineTo(-96, y1); ctx.stroke();
  };
  withDepth(ctx, cam, 1, () => {
    ctx.save();
    ctx.translate(p.x, 0);
    if (!k) block(-420, 860, 0);
    else {
      block(cut, 860, 34);
      // The cut face glows for a moment, and the upper half slides off it.
      ctx.strokeStyle = `rgba(255,190,90,${Math.exp(-k / 500)})`;
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(-88, cut + 34); ctx.lineTo(88, cut - 34); ctx.stroke();
      const s = k / 1000;
      ctx.translate(-120 * s - 170 * s * s, 40 * s + 620 * s * s);
      ctx.rotate(-0.5 * s);
      poly(ctx, [[-88, -520], [88, -520], [88, cut - 44], [-88, cut + 24]], tone[0]);
      poly(ctx, [[-88, -520], [-20, -520], [-20, cut], [-88, cut + 24]], tone[1]);
    }
    ctx.restore();
  });
}

/** Scenery that sits in front of the actors: the anvil, the window shutters. */
export function paintForeground(s: Shot) {
  PAINTERS[s.spec.id].front?.(s);
}
