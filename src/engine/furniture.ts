import type { Furniture } from '../types/episode';
import { onStage, type Space } from './CameraStage';
import { TAU, clamp } from './math';
import { glow, poly, type Ctx } from './paint';
import type { Shot } from './scenery';
import { lensOf, lit } from './stagePlaces';

/**
 * FURNITURE
 * Things the story needs in a room that the room itself does not have. Each has
 * a spot on the floor plan like any person, and is drawn upright, facing us, by
 * whatever lens is looking. Units are stage px with the ground at y = 0.
 */
const INK = '#070406';
const line = (c: Ctx, w = 7, col = INK) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.stroke(); };
const shape = (c: Ctx, pts: [number, number][], fill: string | CanvasGradient, w = 7) => { poly(c, pts, fill); if (w) line(c, w); };
const down = (c: Ctx, y0: number, y1: number, stops: [number, string][]) => { const g = c.createLinearGradient(0, y0, 0, y1); for (const [k, v] of stops) g.addColorStop(k, v); return g; };
type Art = (c: Ctx, f: Furniture, t: number, e: number) => void;
const on = (at: number | undefined, e: number, ms = 1400) => (at === undefined ? 0 : at < 0 ? 1 : clamp((e - at) / ms));
/** Somebody turned to stone where they stood. */
const stoneGuard = (c: Ctx, x: number, s: number, tone: [string, string]) => {
  c.save(); c.translate(x, 0); c.scale(s, s);
  shape(c, [[-60, 0], [-74, -300], [-92, -520], [-40, -590], [40, -590], [92, -520], [74, -300], [60, 0]], tone[0]); poly(c, [[14, 0], [18, -590], [40, -590], [92, -520], [74, -300], [60, 0]], tone[1]);
  shape(c, [[-46, -590], [-52, -690], [-26, -748], [0, -776], [26, -748], [52, -690], [46, -590]], tone[0]); poly(c, [[8, -590], [8, -770], [26, -748], [52, -690], [46, -590]], tone[1]);
  c.beginPath(); c.moveTo(-34, -668); c.lineTo(34, -668); line(c, 9);
  // Both hands on a sword that has stood in the floor for four hundred years.
  shape(c, [[-13, 0], [-13, -330], [13, -330], [13, 0]], tone[1]); shape(c, [[-62, -330], [62, -330], [62, -350], [-62, -350]], tone[0]);
  for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * 78, -500); c.quadraticCurveTo(q * 96, -390, q * 18, -366); line(c, 42); c.beginPath(); c.moveTo(q * 78, -500); c.quadraticCurveTo(q * 96, -390, q * 18, -366); line(c, 29, tone[0]); }
  c.beginPath(); c.moveTo(-50, -240); c.lineTo(-20, -170); c.lineTo(-44, -90); c.moveTo(38, -540); c.lineTo(20, -470); line(c, 4); c.restore();
};
const ART: Record<Exclude<Furniture['kind'], 'hatch'>, Art> = {
  /** The Pillar of Resonance: one seamless crystal, and what it has just been told. */
  obelisk(c, f, t) {
    const rgb = f.color ?? '190,214,255'; const a = f.lit ?? 0.12;
    shape(c, [[-250, 0], [-210, -56], [210, -56], [250, 0]], '#e9e2d2'); shape(c, [[-180, -56], [-150, -104], [150, -104], [180, -56]], '#cfc6b6');
    const g = down(c, -1500, -100, [[0, '#cfe0fb'], [0.5, '#8fb0e4'], [1, '#4c69ae']]);
    shape(c, [[-112, -104], [-78, -1360], [0, -1540], [78, -1360], [112, -104]], g, 9); poly(c, [[20, -104], [10, -1500], [78, -1360], [112, -104]], 'rgba(96,120,180,.4)'); poly(c, [[-92, -120], [-64, -1330], [-40, -1370], [-54, -120]], 'rgba(236,244,255,.6)');
    lit(c, () => { c.globalAlpha = a; poly(c, [[-104, -110], [-74, -1350], [0, -1520], [74, -1350], [104, -110]], `rgb(${rgb})`); c.globalAlpha = 1; glow(c, 0, -640, 560 * (0.6 + a), rgb, 0.32 * a + 0.1, 1.7);
      for (let i = 0; i < 6; i++) { const y = -190 - i * 205; const q = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.002 - i * 0.7)); c.globalAlpha = a * q; c.beginPath(); c.arc(0, y, 40, 0, TAU); c.moveTo(24, y); c.arc(0, y, 24, 0, TAU); line(c, 7, '#fff'); } c.globalAlpha = 1; });
  },
  hammock(c, _f, t) {
    const s = Math.sin(t * 0.0012) * 10;
    for (const q of [-1, 1]) { shape(c, [[q * 420 - 18, 0], [q * 420 - 18, -760], [q * 420 + 18, -760], [q * 420 + 18, 0]], '#6d4327'); c.beginPath(); c.moveTo(q * 420, -560); c.lineTo(q * 300 + s, -330); line(c, 16); c.beginPath(); c.moveTo(q * 420, -560); c.lineTo(q * 300 + s, -330); line(c, 8, '#d8b878'); }
    c.beginPath(); c.moveTo(-306 + s, -336); c.quadraticCurveTo(s, -120, 306 + s, -336); c.quadraticCurveTo(s, -34, -306 + s, -336); c.closePath(); c.fillStyle = '#2f8a86'; c.fill(); line(c, 7);
    c.beginPath(); for (let i = -4; i < 5; i++) { c.moveTo(i * 62 + s, -205 + i * i * 7); c.lineTo(i * 58 + s, -140 + i * i * 9); } line(c, 6, '#f0d898');
  },
  /** The black door under the library: six rings, one for each kingdom. `lit`: how many are awake. */
  ringDoor(c, f, t, e) {
    const open = on(f.openAt, e, 3200); const n = f.lit ?? 0; const COL = ['255,96,50', '120,240,220', '232,160,80', '120,230,120', '255,206,110', '110,160,255'];
    shape(c, [[-560, 0], [-560, -760], [-380, -1040], [380, -1040], [560, -760], [560, 0]], down(c, -1040, 0, [[0, '#2a2436'], [1, '#100d18']]), 10);
    c.save(); c.beginPath(); c.arc(0, -450, 412, 0, TAU); c.clip(); c.fillStyle = '#050308'; c.fillRect(-420, -870, 840, 870); if (open) lit(c, () => glow(c, 0, -400, 520, '190,150,255', 0.7 * open, 1.2));
    for (const q of [-1, 1]) { c.save(); c.translate(q * open * 400, 0); c.beginPath(); c.rect(q < 0 ? -420 : 0, -870, 420, 870); c.clip(); c.beginPath(); c.arc(0, -450, 408, 0, TAU); c.fillStyle = down(c, -860, -40, [[0, '#38304a'], [1, '#191426']]); c.fill();
      for (let i = 0; i < 6; i++) { const r = 386 - i * 58; c.beginPath(); c.arc(0, -450, r, 0, TAU); line(c, 15, '#0c0912'); c.beginPath(); c.arc(0, -450, r, 0, TAU); line(c, 6, i < n ? `rgb(${COL[i]})` : '#5a4f72'); if (i < n) lit(c, () => { c.globalAlpha = 0.45 + 0.25 * Math.sin(t * 0.003 + i); c.beginPath(); c.arc(0, -450, r, 0, TAU); line(c, 20, `rgba(${COL[i]},.6)`); c.globalAlpha = 1; });
        for (let k = 0; k < 8; k++) { const b = (k / 8) * TAU + i * 0.4 + (i < n ? t * 0.00025 * (i % 2 ? -1 : 1) : 0); c.beginPath(); c.arc(Math.cos(b) * (r - 26), -450 + Math.sin(b) * (r - 26), 5, 0, TAU); c.fillStyle = i < n ? `rgb(${COL[i]})` : '#6a5f84'; c.fill(); } }
      c.restore(); }
    c.restore(); c.beginPath(); c.arc(0, -450, 412, 0, TAU); line(c, 13);
  },
  /** The last guardians of Karimlan, on their feet, holding a thing shut. */
  guardians(c, f, t) {
    lit(c, () => glow(c, 0, -420, 760, '170,120,255', 0.32 + 0.1 * Math.sin(t * 0.002), 1));
    for (const [x, s] of [[-560, 0.82], [560, 0.82], [-300, 0.95], [300, 0.95]] as const) stoneGuard(c, x, s, ['#6d6678', '#443e52']);
    shape(c, [[-150, 0], [-130, -60], [130, -60], [150, 0]], '#4a4358'); stoneGuard(c, 0, 1.12, ['#857d94', '#544c66']);
    lit(c, () => { for (const x of [-300, 0, 300]) { c.beginPath(); c.arc(x, -520, x ? 14 : 22, 0, TAU); c.fillStyle = 'rgba(255,206,110,.9)'; c.fill(); glow(c, x, -520, 120, '255,206,110', 0.5 * (f.lit ?? 1), 1); } });
  },
  /** The First Sovereign, cut into the stone he ordered. */
  tablet(c, f, t) {
    shape(c, [[-300, 0], [-280, -900], [-150, -1010], [150, -1010], [280, -900], [300, 0]], down(c, -1010, 0, [[0, '#a8a2b4'], [1, '#5d566e']]), 10); poly(c, [[150, 0], [130, -1000], [150, -1010], [280, -900], [300, 0]], 'rgba(20,14,34,.35)');
    c.save(); c.translate(0, -230); c.beginPath(); c.arc(0, -470, 70, 0, TAU); c.moveTo(-90, 60); c.lineTo(-70, -370); c.lineTo(70, -370); c.lineTo(90, 60); c.moveTo(70, -300); c.lineTo(150, -420); c.moveTo(120, -200); c.lineTo(176, -640); c.lineTo(200, -660); c.lineTo(206, -626); c.lineTo(146, -196); c.moveTo(-60, -540); c.lineTo(-40, -600); c.lineTo(-20, -556); c.lineTo(0, -620); c.lineTo(20, -556); c.lineTo(40, -600); c.lineTo(60, -540); line(c, 12, '#2c2638'); c.restore();
    lit(c, () => { c.globalAlpha = (f.lit ?? 0.7) * (0.6 + 0.3 * Math.sin(t * 0.002)); for (let i = 0; i < 6; i++) { c.beginPath(); for (let k = 0; k < 9; k++) { const x = -200 + k * 50; c.moveTo(x, -170 + i * 24); c.lineTo(x + 14 + ((i * 7 + k * 5) % 14), -170 + i * 24 - (k % 2 ? 9 : 0)); } line(c, 5, 'rgb(255,206,110)'); } c.globalAlpha = 1; });
  },
  mapTable(c, _f, t) {
    for (const x of [-250, 220]) shape(c, [[x, 0], [x, -170], [x + 34, -170], [x + 34, 0]], '#5a3822'); shape(c, [[-330, -170], [-280, -262], [280, -262], [330, -170]], '#a9774a'); shape(c, [[-330, -170], [330, -170], [330, -142], [-330, -142]], '#7a4f2e');
    for (const [x, y, s, col] of [[-170, -222, 40, '#7d8f6a'], [-70, -236, 30, '#8fa0b8'], [40, -214, 52, '#6e7f94'], [160, -230, 34, '#a8845a']] as const) { shape(c, [[x - s, y + 16], [x - s * 0.2, y - s], [x + s, y + 16]], col, 4); }
    lit(c, () => glow(c, 60, -260, 150, '120,240,220', 0.3 + 0.1 * Math.sin(t * 0.003), 0.5));
  },
  /** A cell of storm-glass, and the shape of a child in it. */
  cage(c, f, t) {
    const child = f.lit !== 0; lit(c, () => glow(c, 0, -360, 460, '120,180,255', 0.4, 1.1)); shape(c, [[-240, 0], [-200, -50], [200, -50], [240, 0]], '#4a5676');
    if (child) { const w = Math.sin(t * 0.0024) * 5; c.save(); c.globalAlpha = 0.72 + 0.12 * Math.sin(t * 0.005); shape(c, [[-58 + w, -50], [-44, -250], [-30, -300], [30, -300], [44, -250], [58 - w, -50]], '#7fb0ee', 5); shape(c, [[-46, -300], [-60, -400], [-34, -458], [34, -458], [60, -400], [46, -300]], '#eaf3ff', 5); c.beginPath(); c.ellipse(0, -372, 34, 42, 0, 0, TAU); c.fillStyle = '#b8d6f8'; c.fill(); line(c, 4); c.beginPath(); c.moveTo(-20, -372); c.lineTo(-8, -372); c.moveTo(8, -372); c.lineTo(20, -372); line(c, 5); c.restore(); }
    for (let i = 0; i < 7; i++) { const x = -198 + i * 66; c.beginPath(); c.moveTo(x, -50); c.lineTo(x * 0.9, -640); line(c, 15); c.beginPath(); c.moveTo(x, -50); c.lineTo(x * 0.9, -640); line(c, 7, '#bcd4f8'); } shape(c, [[-210, -640], [0, -780], [210, -640]], '#5a6a92'); 
  },
  ballista(c) {
    shape(c, [[-120, 0], [-60, -210], [60, -210], [120, 0]], '#46506a'); shape(c, [[-300, -250], [330, -300], [336, -262], [-296, -206]], '#7b88a8'); c.beginPath(); c.moveTo(210, -520); c.quadraticCurveTo(360, -280, 230, -30); line(c, 34); c.beginPath(); c.moveTo(210, -520); c.quadraticCurveTo(360, -280, 230, -30); line(c, 20, '#c0ccea'); c.beginPath(); c.moveTo(210, -520); c.lineTo(-190, -236); c.lineTo(230, -30); line(c, 6, '#efe6c8'); shape(c, [[330, -310], [430, -280], [334, -252]], '#e8f2ff', 5);
  },
  campfire(c, _f, t) {
    for (const [a, x] of [[-0.3, -20], [0.32, 20]] as const) { c.save(); c.translate(x, -24); c.rotate(a); shape(c, [[-120, -16], [120, -16], [120, 16], [-120, 16]], '#5a3520'); c.restore(); }
    for (let i = 0; i < 9; i++) { const q = (i / 9) * TAU; shape(c, [[Math.cos(q) * 150 - 30, Math.sin(q) * 26 + 6], [Math.cos(q) * 150, Math.sin(q) * 26 - 26], [Math.cos(q) * 150 + 30, Math.sin(q) * 26 + 6]], '#6d6678', 4); }
    for (const [w, h, col] of [[96, 260, '#ff5a1e'], [64, 190, '#ff9a2e'], [34, 120, '#ffe08a']] as const) { const s = Math.sin(t * 0.009 + w) * 16; c.beginPath(); c.moveTo(-w, -30); c.bezierCurveTo(-w * 1.1, -h * 0.5, -w * 0.2 + s, -h * 0.6, s * 1.5, -h); c.bezierCurveTo(w * 0.5 + s, -h * 0.6, w * 1.1, -h * 0.4, w, -30); c.closePath(); c.fillStyle = col; c.fill(); if (w > 90) line(c, 6, '#4a1206'); }
    lit(c, () => glow(c, 0, -120, 620, '255,140,60', 0.42 + 0.06 * Math.sin(t * 0.011), 0.8));
  },
  bed(c) {
    shape(c, [[-330, 0], [-330, -240], [-290, -240], [-290, 0]], '#5a3822'); shape(c, [[-310, -60], [330, -60], [330, -150], [-310, -150]], '#7a4f2e'); shape(c, [[-300, -150], [330, -150], [320, -196], [-290, -196]], '#efe6d2'); shape(c, [[-120, -146], [336, -146], [330, -206], [-110, -210]], '#8c2430'); shape(c, [[-286, -192], [-270, -236], [-160, -236], [-150, -192]], '#fffaf0');
  },
  grave(c, f, t) {
    shape(c, [[-190, 0], [-150, -40], [150, -40], [190, 0]], '#5d566e'); shape(c, [[-110, -40], [-110, -300], [-60, -370], [60, -370], [110, -300], [110, -40]], '#938ca6'); poly(c, [[30, -40], [34, -368], [60, -370], [110, -300], [110, -40]], '#645d7a');
    lit(c, () => { c.globalAlpha = 0.8; c.beginPath(); c.arc(0, -250, 34, 0, TAU); line(c, 8, `rgb(${f.color ?? '255,206,110'})`); glow(c, 0, -250, 130, f.color ?? '255,206,110', 0.3 + 0.1 * Math.sin(t * 0.002), 1); c.globalAlpha = 1; });
  },
  /** The first tree of the new world, at whatever height it has reached. */
  sapling(c, f, t) {
    const s = f.lit ?? 0.3; c.save(); c.scale(s, s); const w = Math.sin(t * 0.001) * 8;
    shape(c, [[-60, 0], [-26, -300], [-34 + w, -620], [34 + w, -620], [26, -300], [60, 0]], '#7a5238', 9); for (const [x, y, r] of [[-220, -640, 170], [210, -660, 180], [0, -800, 240], [-120, -900, 160], [130, -910, 170]] as const) { c.beginPath(); c.arc(x + w, y, r, 0, TAU); c.fillStyle = x > 100 ? '#3f9a5a' : '#5cbf6e'; c.fill(); line(c, 8, '#12301c'); }
    c.restore(); lit(c, () => { glow(c, 0, -700 * s, 620 * s, '255,226,150', 0.4, 1); for (let i = 0; i < 12; i++) { const q = i * 2.4 + t * 0.0004; c.beginPath(); c.arc(Math.cos(q) * 330 * s, (-720 + Math.sin(q * 1.7) * 260) * s, 9 * s + 2, 0, TAU); c.fillStyle = 'rgba(255,240,180,.85)'; c.fill(); } });
  },
  /** An iron-plated crystal cylinder: the thing men build when they are afraid of songs. */
  capsule(c, f, t) {
    shape(c, [[-210, 0], [-180, -90], [180, -90], [210, 0]], '#4a5268'); shape(c, [[-150, -90], [-150, -720], [-90, -790], [90, -790], [150, -720], [150, -90]], 'rgba(150,200,255,.28)', 9); lit(c, () => glow(c, 0, -420, 330, f.color ?? '150,200,255', 0.45 + 0.1 * Math.sin(t * 0.004), 1.5)); for (const y of [-200, -560]) shape(c, [[-166, y], [166, y], [166, y + 34], [-166, y + 34]], '#6a748e', 6); shape(c, [[-160, -740], [-100, -850], [100, -850], [160, -740]], '#6a748e');
  },
  /** The druid's mount: a ray the size of a barge, grown and not born. Its back is the ground line. `lit: 0`: wounded, the light gone out of its veins. */
  manta(c, f, t) {
    const w = Math.sin(t * 0.0026); const tip = 210 * w; const pulse = (f.lit ?? 1) * (0.6 + 0.4 * Math.sin(t * 0.005));
    c.beginPath(); c.moveTo(-560, 50); c.bezierCurveTo(-900, 40 + w * 60, -1150, 190, -1420, 90 - w * 90); line(c, 46); c.beginPath(); c.moveTo(-560, 50); c.bezierCurveTo(-900, 40 + w * 60, -1150, 190, -1420, 90 - w * 90); line(c, 28, '#33502c');
    for (let i = 0; i < 7; i++) { const x = -660 - i * 104; const y = 62 + Math.sin(i * 0.8) * 46; shape(c, [[x - 20, y], [x - 34, y - 66], [x + 22, y - 8]], '#c9d08a', 5); }
    const wing = (q: number, y: number, top: string, under: string) => {
      c.beginPath(); c.moveTo(-560, 40); c.bezierCurveTo(-420, q * 120, -260, q * 330 + tip * 0.4, -40, y + tip); c.bezierCurveTo(60, q * 250 + tip * 0.6, 330, q * 130, 640, 56); c.closePath(); c.fillStyle = q < 0 ? top : under; c.fill(); line(c, 12);
      for (let i = 0; i < 6; i++) { const x = -440 + i * 170; c.beginPath(); c.moveTo(x, 44); c.quadraticCurveTo(x + 10, q * 120, -40 + (i - 2.5) * 46, (y + tip) * 0.72); line(c, 11, '#1d3018'); c.beginPath(); c.moveTo(x, 44); c.quadraticCurveTo(x + 10, q * 120, -40 + (i - 2.5) * 46, (y + tip) * 0.72); line(c, 5, `rgba(226,214,90,${0.25 + 0.6 * pulse})`); }
    };
    wing(-1, -430, '#3f6636', '#2b4526'); wing(1, 520, '#4d7a40', '#35562d');
    // The back they stand on: bark plates over muscle.
    c.beginPath(); c.moveTo(-600, 52); c.bezierCurveTo(-420, -20, 380, -26, 700, 30); c.quadraticCurveTo(820, 60, 760, 110); c.bezierCurveTo(400, 190, -380, 190, -600, 52); c.closePath(); c.fillStyle = down(c, -20, 180, [[0, '#7d9a58'], [0.35, '#47683a'], [1, '#1f331c']]); c.fill(); line(c, 13);
    for (let i = 0; i < 7; i++) { const x = -430 + i * 150; c.beginPath(); c.moveTo(x, 6); c.quadraticCurveTo(x + 40, 60, x + 6, 140); line(c, 7, '#22371d'); }
    for (let i = 0; i < 5; i++) { const x = -520 + i * 74; shape(c, [[x - 26, 34], [x - 60, -78 - i * 9], [x + 30, 18]], '#d6d494', 6); }
    for (const [x, d] of [[770, 1], [716, -1]] as const) { c.beginPath(); c.moveTo(x, 70); c.quadraticCurveTo(x + 150, 60 + d * 10, x + 170, 128 + d * 34); line(c, 40); c.beginPath(); c.moveTo(x, 70); c.quadraticCurveTo(x + 150, 60 + d * 10, x + 170, 128 + d * 34); line(c, 24, '#5a8048'); }
    c.beginPath(); c.ellipse(664, 62, 30, 17, 0.2, 0, TAU); c.fillStyle = '#ffe27a'; c.fill(); line(c, 7); c.beginPath(); c.ellipse(670, 62, 6, 15, 0.2, 0, TAU); c.fillStyle = INK; c.fill();
    lit(c, () => { glow(c, 664, 62, 130, '255,220,90', 0.7 * pulse, 1); glow(c, 0, 60, 700, '170,210,70', 0.16 * pulse, 0.5); });
  },
  /** A Wind-Hunter: black iron, two square sails like knives, a harpoon gun for a nose. */
  corvette(c, f, t) {
    const y = Math.sin(t * 0.0011 + f.at[0]) * 14; c.save(); c.translate(0, y); c.rotate(Math.sin(t * 0.0009) * 0.02);
    for (const [x, h] of [[-250, 660], [110, 760]] as const) { c.fillStyle = INK; c.fillRect(x - 15, -h, 30, h); const s = Math.sin(t * 0.003 + x) * 16; shape(c, [[x + 14, -h + 40], [x + 280 + s, -h + 130], [x + 250 + s, -250], [x + 14, -190]], '#4b566f', 9); poly(c, [[x + 14, -420], [x + 266 + s, -380], [x + 250 + s, -250], [x + 14, -190]], '#2b3246'); c.beginPath(); for (let k = 0; k < 22; k++) { const a = 0.6 + k * 0.36; const r = 58 - k * 2.3; c[k ? 'lineTo' : 'moveTo'](x + 130 + Math.cos(a) * r, -h * 0.62 + Math.sin(a) * r); } line(c, 11, '#9ff0dc'); }
    shape(c, [[-560, -180], [-420, -130], [380, -130], [720, -210], [560, 30], [330, 150], [-350, 150], [-520, 40]], down(c, -200, 150, [[0, '#586480'], [0.4, '#2e364a'], [1, '#121622']]), 13);
    for (let i = 0; i < 7; i++) { const x = -390 + i * 125; c.beginPath(); c.arc(x, -30, 26, 0, TAU); c.fillStyle = '#0b0e16'; c.fill(); line(c, 7, '#8a97b4'); } for (let i = 0; i < 9; i++) { const x = -440 + i * 110; shape(c, [[x, -130], [x + 55, -196], [x + 110, -130]], '#6d7a98', 6); }
    shape(c, [[640, -210], [900, -238], [900, -206], [640, -160]], '#a9b6d2', 8); shape(c, [[900, -262], [1010, -222], [900, -182]], '#e8f2ff', 7);
    lit(c, () => { for (let i = 0; i < 6; i++) glow(c, -340 + i * 140, 160, 120, '90,200,255', 0.6 + 0.2 * Math.sin(t * 0.006 + i), 0.5); const k = f.lit ?? 0.5; glow(c, 960, -222, 260 * k + 40, '130,200,255', 0.9 * k); }); c.restore();
  },
  /** The storm the Wind kings used to pray to. Its claws are the ground line. */
  garuda(c, f, t) {
    const w = Math.sin(t * 0.0022); const k = f.lit ?? 1; lit(c, () => { glow(c, 0, -620, 1300, '110,230,255', 0.3 * k, 0.8); });
    for (const q of [-1, 1]) for (let layer = 2; layer >= 0; layer--) for (let i = 0; i < 7; i++) {
      const a = -0.2 - i * 0.19 - w * 0.2 * (0.6 + i * 0.06); const L = 1150 - i * 70 - layer * 270; const x = q * Math.cos(a) * L; const y = -690 + Math.sin(a) * L; const nx = q * -Math.sin(a) * 46; const ny = Math.cos(a) * 46;
      shape(c, [[q * 90, -690], [x * 0.7 + nx, -690 + (y + 690) * 0.7 + ny], [x, y], [x * 0.72 - nx, -690 + (y + 690) * 0.72 - ny]], [['#eafcff', '#c6eef6', '#9fdce8'], ['#6fb6d6', '#5aa0c6', '#4a8cb6'], ['#2f5f92', '#295486', '#234978']][layer][i % 3], 6); }
    shape(c, [[-60, -170], [-190, 60], [-70, -20], [0, 130], [70, -20], [190, 60], [60, -170]], '#3a6ea2', 8);
    shape(c, [[-150, -760], [-190, -480], [-100, -190], [0, -120], [100, -190], [190, -480], [150, -760], [0, -850]], down(c, -850, -120, [[0, '#f2fdff'], [0.5, '#8cc6de'], [1, '#2c5a8c']]), 11);
    for (let r = 0; r < 5; r++) for (let i = -2; i <= 2; i++) { const x = i * 54 + (r % 2) * 27; const y = -640 + r * 92; c.beginPath(); c.moveTo(x - 24, y); c.quadraticCurveTo(x, y + 52, x + 24, y); line(c, 6, '#2f6a94'); }
    for (const q of [-1, 1]) { shape(c, [[q * 56, -150], [q * 80, -40], [q * 120, 0], [q * 66, -14], [q * 48, 8], [q * 30, -20], [q * 6, 2], [q * 24, -60]], '#e8b84a', 7); }
    shape(c, [[-104, -800], [-128, -960], [-60, -1070], [0, -1100], [60, -1070], [128, -960], [104, -800], [0, -740]], '#f2fdff', 10);
    for (let i = -3; i <= 3; i++) shape(c, [[i * 26 - 16, -1060 + Math.abs(i) * 16], [i * 62, -1270 + Math.abs(i) * 44 + w * 14], [i * 26 + 16, -1056 + Math.abs(i) * 16]], i % 2 ? '#e8b84a' : '#6fd6e8', 6);
    shape(c, [[-50, -920], [0, -960], [50, -920], [22, -830], [0, -760], [-22, -830]], '#e8b84a', 8); c.beginPath(); c.moveTo(-40, -880); c.quadraticCurveTo(0, -850, 40, -880); line(c, 6);
    for (const q of [-1, 1]) { shape(c, [[q * 34, -958], [q * 100, -996], [q * 84, -940]], '#dffcff', 6); lit(c, () => glow(c, q * 74, -962, 100, '130,240,255', 0.9 * k)); }
    lit(c, () => { if (Math.sin(t * 0.011) > 0.3) for (const q of [-1, 1]) { let x = q * 160; let y = -720; c.beginPath(); c.moveTo(x, y); for (let i = 0; i < 6; i++) { x += q * 140; y += ((i * 53 + Math.floor(t / 130) * 37) % 130) - 88; c.lineTo(x, y); } line(c, 13, `rgba(150,240,255,${0.75 * k})`); } });
  },
};
/** Two boards of the floor that lift, and the dark under them. */
const HOLE = { w: 150, d: 95 };
function hatch(sp: Space, f: Furniture, e: number) {
  const [x, z] = f.at; const { w, d } = HOLE; const up = on(f.openAt, e, 420) * (1 - on(f.shutAt, e, 380));
  sp.face([[x - w - 14, 0, z - d - 12], [x + w + 14, 0, z - d - 12], [x + w + 14, 0, z + d + 12], [x - w - 14, 0, z + d + 12]], '#1b110c', 6);
  if (up <= 0.01) { for (const q of [-1, 0, 1]) sp.face([[x + q * 100 - 47, 0, z - d], [x + q * 100 + 47, 0, z - d], [x + q * 100 + 47, 0, z + d], [x + q * 100 - 47, 0, z + d]], q ? '#5b3a26' : '#6b4630', 4); return; }
  sp.face([[x - w, 0, z - d], [x + w, 0, z - d], [x + w, 0, z + d], [x - w, 0, z + d]], '#040305', 5);
  sp.face([[x - w, 0, z + d], [x + w, 0, z + d], [x + w, -70, z + d], [x - w, -70, z + d]], '#3a2417', 4);
  // The lid swings up on its far edge.
  const a = up * 1.75; const h = Math.sin(a) * d * 2; const back = z + d - Math.cos(a) * d * 2;
  sp.face([[x - w, 0, z + d], [x + w, 0, z + d], [x + w, h, back], [x - w, h, back]], '#74503a', 7);
  for (const q of [-50, 50]) sp.face([[x + q - 3, 0, z + d], [x + q + 3, 0, z + d], [x + q + 3, h, back], [x + q - 3, h, back]], '#2a1810');
}
const FLIES = new Set<Furniture['kind']>(['manta', 'corvette', 'garuda']);
/** Whatever this shot was given, from the farthest to the nearest. */
export function furniture(s: Shot, list: Furniture[], elapsed: number) {
  onStage(s.ctx, s.cam, lensOf(s), (sp) => {
    for (const f of [...list].sort((a, b) => sp.v(b.at[0], b.at[1])[1] - sp.v(a.at[0], a.at[1])[1])) {
      if (sp.v(f.at[0], f.at[1])[1] < -sp.lens.D * 0.3) continue;
      if (f.kind === 'hatch') { hatch(sp, f, elapsed); continue; }
      const go = f.fly ? clamp((elapsed - (f.fly.at ?? 0)) / f.fly.dur) : 0; const ez = go * go * (3 - 2 * go); const [tx, tz, tu] = f.fly?.to ?? [f.at[0], f.at[1], f.up ?? 0]; const X = f.at[0] + (tx - f.at[0]) * ez; const Z = f.at[1] + (tz - f.at[1]) * ez; const up = (f.up ?? 0) + (tu - (f.up ?? 0)) * ez;
      const [x, y] = sp.p(X, up, Z); const k = sp.s(Z, X) * (f.size ?? 1); const { ctx } = s;
      ctx.save(); ctx.translate(x, y); if (!FLIES.has(f.kind) && !up) { ctx.fillStyle = 'rgba(10,4,16,.34)'; ctx.beginPath(); ctx.ellipse(0, 0, 230 * k, 26 * k, 0, 0, TAU); ctx.fill(); } ctx.scale(k * (f.flip ? -1 : 1), k); ART[f.kind](ctx, f, s.time, elapsed); ctx.restore();
    }
  }, s.view);
}
