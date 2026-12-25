import type { ReactElement } from 'react';
import type { InsertId, InsertSpec } from '../types/episode';
import { clamp, ramp, rng } from '../engine/math';
import { BurnScar, EclipseBrand } from '../rigs/marks';
import { BagaTalim, Chakram } from '../rigs/props';
import { Draw, Frame16x9, G, flicker } from './insertKit';

/** Close-ups for Episodes 2 to 4. */
const K = '#0a0607';
const ray = (r0: number, r1: number, w: number) => `M${-w},${-r0} L0,${-r1} L${w},${-r0}Z`;
const Sun = ({ r = 100 }: { r?: number }) => (
  <g transform={`scale(${r / 100})`}>
    {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d={ray(108, i % 2 ? 142 : 172, 11)} fill="#ffcf5a" />)}
    <circle r={100} fill="#050305" stroke="#ffcf5a" strokeWidth={10} />
  </g>
);

/** Lira under the floor: two hazel eyes, slats of light, a boot overhead. */
function Floorboards() {
  const step = (t: number) => ramp(t, 350, 380, 'inOut') + ramp(t, 1650, 380, 'inOut');
  const xs = [-40, 210, 460, 710, 960, 1210, 1460];
  return (
    <Frame16x9 bg="#030205">
      <G tf={(t, time) => `translate(800 450) scale(${1.02 + t * 0.00002}) translate(${-800 + Math.sin(time * 0.0016) * 5} -450)`}>
        {/* From where she lies: the underside of the floor, and the lamp above it. */}
        <rect y={-60} width={1700} x={-60} height={1020} fill="#ffb560" />
        {xs.map((x, i) => <g key={x}><path d={`M${x},-60 L${x + 226},-60 L${x + 226 + (x - 700) * 0.1},960 L${x + (x - 800) * 0.1},960Z`} fill={i % 2 ? '#2b1912' : '#331f16'} stroke={K} strokeWidth={9} /><path d={`M${x + 40},60 q30,180 -6,360 M${x + 130},120 q-24,240 16,500 M${x + 180},420 q16,200 -4,400`} stroke="#170c08" strokeWidth={6} fill="none" /></g>)}
        <rect y={250} x={-60} width={1720} height={70} fill="#150b08" stroke={K} strokeWidth={9} /><rect y={690} x={-60} width={1720} height={76} fill="#150b08" stroke={K} strokeWidth={9} />
        {/* Two soles come across the cracks and stop: where they stand there is no light. */}
        {[0, 1].map((i) => <G key={i} tf={(t) => `translate(${-420 + (step(Math.max(0, t - i * 190)) * 640) + i * 60} ${330 + i * 215})`}><path d="M-130,-52 Q-150,0 -130,52 L60,60 Q250,62 262,0 Q250,-62 60,-60Z" fill="#050306" opacity={0.93} /></G>)}
      </G>
      {xs.map((x, i) => <G key={x} blend o={(t, time) => 0.2 * flicker(time, i) * (Math.abs(-240 + step(t) * 640 - x) < 260 ? 0.25 : 1)}><path d={`M${x + 224},0 L${x + 236},0 L${x + 330},900 L${x + 150},900Z`} fill="#ffb060" /></G>)}
      {/* What the boot shakes loose falls on whoever is under it. */}
      {Array.from({ length: 16 }, (_, i) => <G key={i} tf={(t) => { const u = clamp((t - 760 - (i % 2) * 1300 - i * 26) / 1500); return `translate(${430 + (i % 2) * 520 + ((i * 67) % 260)} ${330 + u * u * 640})`; }} o={(t) => { const u = clamp((t - 760 - (i % 2) * 1300 - i * 26) / 1500); return u > 0 && u < 1 ? 1 - u : 0; }}><circle r={3 + (i % 3) * 2} fill="#e0b184" /></G>)}
      <radialGradient id="cellar-dark"><stop offset=".45" stopColor="#030205" stopOpacity={0} /><stop offset="1" stopColor="#030205" stopOpacity={0.9} /></radialGradient>
      <rect width={1600} height={900} fill="url(#cellar-dark)" />
    </Frame16x9>
  );
}

/** One crate, two masters. */
function CrateStamps() {
  return (
    <Frame16x9 bg="#0a0c11">
      <G tf={(t) => `translate(800 450) scale(${1 + t * 0.00003}) translate(-800 -450)`}>
        {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={-60} y={i * 190 - 20} width={1720} height={184} fill={i % 2 ? '#3a2a20' : '#443227'} stroke={K} strokeWidth={8} /><path d={`M40,${i * 190 + 50} q300,-24 600,6 t800,-10 M220,${i * 190 + 116} q360,20 700,-4`} stroke="#241812" strokeWidth={6} fill="none" /></g>)}
        <path d="M0,0 L1600,0 L1600,74 L0,74Z M0,826 L1600,826 L1600,900 L0,900Z" fill="#555e6e" stroke={K} strokeWidth={9} />
        {/* Imperial sun, burned in. */}
        <G o={(t) => ramp(t, 250, 500)}>
          <g transform="translate(500 450)"><circle r={92} fill="none" stroke="#1a0b06" strokeWidth={34} /><circle r={92} fill="none" stroke="#d9762a" strokeWidth={16} />{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d={ray(124, 214, 30)} fill="#d9762a" stroke="#1a0b06" strokeWidth={9} />)}</g>
        </G>
        {/* Pale Scale, stamped over the same plank. */}
        <G tf={(t) => { const k = ramp(t, 1500, 130, 'snap'); return `translate(1090 430) scale(${2 - k})`; }} o={(t) => ramp(t, 1500, 70)}>
          {[0, 1, 2, 3].flatMap((a) => Array.from({ length: 4 - (a % 2) }, (_, b) => <path key={`${a}${b}`} transform={`translate(${(b - 1.5 + (a % 2) * 0.5) * 108} ${(a - 1.4) * 84})`} d="M-54,-20 Q-54,46 0,60 Q54,46 54,-20" fill="#c9d3e4" stroke="#1a1e28" strokeWidth={11} />))}
        </G>
        {/* A bar of Bakal-Patay drinks the lamplight. */}
        <path d="M-20,640 L1180,700 L1190,772 L-20,716Z" fill="#23262f" stroke={K} strokeWidth={8} /><path d="M-20,640 L1180,700 L1182,716 L-20,658Z" fill="#a1abbe" />
      </G>
      <G tf={(t) => `translate(${400 + Math.min(900, t * 0.2)} 420)`} blend><circle r={560} fill="url(#i-gold)" opacity={0.26} /></G>
    </Frame16x9>
  );
}

const Forearm = ({ wrapped }: { wrapped?: boolean }) => (
  <>
    <path d="M-60,640 C300,560 900,540 1240,500 C1400,470 1560,440 1700,450 L1700,240 C1500,240 1340,280 1200,290 C800,300 300,230 -60,170Z" fill="#b07850" stroke={K} strokeWidth={10} />
    <path d="M-60,640 C300,560 900,540 1240,500 C1400,470 1560,440 1700,450 L1700,390 C1400,400 900,460 -60,500Z" fill="#6f4430" />
    {wrapped && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${80 + i * 116},${212 + i * 9} L${206 + i * 116},${226 + i * 7} L${170 + i * 116},${594 - i * 10} L${36 + i * 116},${612 - i * 9}Z`} fill={i % 2 ? '#d9ccb4' : '#c4b597'} stroke={K} strokeWidth={6} />)}
  </>
);
/** The chain slits the linen; the Brand is under it. */
function Brand() {
  const at = 900;
  return (
    <Frame16x9 bg="#08060b">
      <G o={(_, time) => 0.4 * flicker(time)}><ellipse cx={800} cy={420} rx={1000} ry={520} fill="url(#i-gold)" /></G>
      <Forearm />
      {/* The old burn, along the arm, with the Brand nested in it. */}
      <g transform="translate(1160 372) rotate(94) scale(11.5 11)"><BurnScar /></g>
      <g transform="translate(700 402) scale(9.6)"><EclipseBrand w={0.42} /></g>
      <G o={(t) => ramp(t, at + 1000, 700) * (0.72 + 0.28 * Math.sin(t * 0.006))}><g transform="translate(700 402) scale(9.6)"><EclipseBrand lit w={0.36} /></g></G>
      <G o={(t) => 0.34 * ramp(t, at + 1000, 900)} blend><circle cx={700} cy={402} r={460} fill="url(#i-gold)" /></G>
      {[0, 1].map((i) => <G key={i} tf={(t) => { const k = ramp(t, at + 60, 1500); return `translate(${(i ? 1 : -1) * k * 300} ${k * (i ? 700 : 560)}) rotate(${(i ? 1 : -1) * k * 36} 700 400)`; }} o={(t) => 1 - ramp(t, at + 900, 700)}><clipPath id={`wrap-${i}`}><path d={i ? 'M760,0 L1700,0 L1700,900 L640,900Z' : 'M-100,0 L760,0 L640,900 L-100,900Z'} /></clipPath><g clipPath={`url(#wrap-${i})`}>{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${80 + k * 116},${212 + k * 9} L${206 + k * 116},${226 + k * 7} L${170 + k * 116},${594 - k * 10} L${36 + k * 116},${612 - k * 9}Z`} fill={k % 2 ? '#d9ccb4' : '#c4b597'} stroke={K} strokeWidth={6} />)}</g></G>)}
      <G o={(t) => (t > at - 90 ? 1 - ramp(t, at + 40, 220) : 0)} blend><path d="M820,-40 L780,-40 L590,940 L604,940Z" fill="#eaf4ff" stroke="#9fd0ff" strokeWidth={9} /></G>
      <G tf={(t) => { const k = clamp((t - at + 330) / 520); return `translate(${1000 - k * 620} ${-260 + k * 1500}) rotate(12)`; }}>{Array.from({ length: 7 }, (_, i) => <ellipse key={i} cy={-i * 66} rx={i % 2 ? 11 : 27} ry={40} fill="none" stroke={i % 2 ? '#6d7688' : '#c3cddd'} strokeWidth={13} />)}</G>
    </Frame16x9>
  );
}

/** Selyo ng Oras: the clockwork of the Brand, already running out. */
function TimeSeal() {
  return (
    <Frame16x9 bg="#06050b">
      <G o={(t) => 0.7 * ramp(t, 300, 900)}><circle cx={800} cy={450} r={820} fill="url(#i-gold)" /></G>
      {[[390, '70 18', 9, 1], [320, '8 26', 26, -1], [236, '180 40', 7, 1]].map(([r, dash, w, dir], i) => (
        <G key={i} tf={(t) => `translate(800 450) rotate(${(dir as number) * (t * 0.09 * Math.exp(-t / 2600) + t * 0.006)}) scale(${0.3 + 0.7 * ramp(t, 250 + i * 130, 420, 'snap')})`} o={(t) => ramp(t, 250 + i * 130, 200) * 0.9}>
          <circle r={r as number} fill="none" stroke="#ffd36a" strokeWidth={w as number} strokeDasharray={dash as string} />
        </G>
      ))}
      <G tf={(t) => `translate(800 450) scale(${ramp(t, 250, 260, 'snap')})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-9,-430 L9,-430 L4,-396 L-4,-396Z" fill="#fff0c0" />)}</G>
      {/* The hands stop dead, then slip: the seal is decaying. */}
      <G tf={(t) => `translate(800 450) rotate(${t < 900 ? t * 1.6 : 1440 + Math.floor((t - 900) / 420) * 6})`}><path d="M-11,40 L0,-300 L11,40Z" fill="#fff6da" stroke="#7a4a10" strokeWidth={5} /></G>
      <G tf={(t) => `translate(800 450) rotate(${t < 900 ? t * 0.34 : 306})`}><path d="M-15,40 L0,-190 L15,40Z" fill="#ffcf5a" stroke="#7a4a10" strokeWidth={5} /></G>
      <g transform="translate(800 450)"><Sun r={56} /></g>
      {Array.from({ length: 9 }, (_, i) => <Draw key={i} at={1700 + i * 170} dur={500} stroke="#0a0508" strokeWidth={7} d={`M${800 + Math.cos(i * 0.7) * 410},${450 + Math.sin(i * 0.7) * 410} l${Math.cos(i * 2.2) * -60},${Math.sin(i * 0.9) * -70} l${Math.cos(i * 0.7) * -80},${Math.sin(i * 0.7) * -40} l${Math.cos(i) * -30},50`} />)}
    </Frame16x9>
  );
}

/** The floor knows only one pair of boots. */
function RuneSteps() {
  const steps = [500, 1500, 2500];
  const boot = (x: number, y: number, col: string, dark: string) => <g transform={`translate(${x} ${y})`}><path d="M-52,-260 L52,-260 L56,-60 Q132,-50 150,0 L150,24 L-64,24 L-60,-40Z" fill={col} stroke={K} strokeWidth={8} /><path d="M10,-260 L52,-260 L56,-60 Q132,-50 150,0 L30,0Z" fill={dark} /><path d="M-64,24 L150,24 L150,2 L-62,2Z" fill="#0c0809" /></g>;
  return (
    <Frame16x9 bg="#0a0810">
      <path d="M0,360 L1600,360 L1600,900 L0,900Z" fill="#171222" />
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${800 + i * 150},360 L${800 + i * 420},900`} stroke="#2e263f" strokeWidth={5} />)}
      <path d="M0,470 L1600,470 M0,640 L1600,640" stroke="#2e263f" strokeWidth={5} />
      {steps.map((s, i) => (
        <g key={s} transform={`translate(${330 + i * 340} ${760 - i * 90}) scale(1 .42)`}>
          <G o={(t) => ramp(t, s, 260)}><circle r={190} fill="none" stroke="#ffcf5a" strokeWidth={13} strokeDasharray="60 20" /><circle r={140} fill="none" stroke="#ffcf5a" strokeWidth={6} /><path d="M-60,-50 L60,-50 L0,10 L60,70 L-60,70 M-150,0 L-100,0 M100,0 L150,0" stroke="#fff0c0" strokeWidth={13} fill="none" /></G>
          <G o={(t) => ramp(t, s, 150) * (0.6 + 0.4 * Math.exp(-(t - s) / 500))} blend><circle r={430} fill="url(#i-gold)" /></G>
        </g>
      ))}
      <path d="M940,452 L1190,452" stroke="#2e263f" strokeWidth={0} />
      {/* Tala's boot crosses the same stones, and nothing answers. */}
      <G tf={(t) => `translate(${-120 + ramp(t, 900, 2700, 'inOut') * 330} 0)`}><g transform="scale(.72)">{boot(330, 670, '#5b2126', '#33101a')}</g></G>
      <G tf={(t) => { const n = steps.filter((s) => t >= s - 420).length; const s = steps[Math.max(0, n - 1)]; const k = ramp(t, s - 420, 420, 'inOut'); const i = Math.max(0, n - 1); return `translate(${330 + (i - 1 + k) * 340} ${740 - (i - 1 + k) * 90 - Math.sin(k * Math.PI) * 90})`; }}>{boot(0, 0, '#3d3437', '#201a1d')}</G>
    </Frame16x9>
  );
}

const SIX = [
  { c: '#c9622c', a: 'M0,-250 C46,-206 40,-176 0,-150 C-40,-176 -46,-206 0,-250Z' },
  { c: '#4f94b8', a: 'M-50,-210 q25,-36 50,0 t50,0 M-50,-176 q25,-36 50,0 t50,0' },
  { c: '#6a9a62', a: 'M0,-250 L0,-150 M0,-226 L40,-250 M0,-226 L-40,-250 M0,-190 L46,-216 M0,-190 L-46,-216' },
  { c: '#a9a6b8', a: 'M-54,-190 Q0,-260 54,-190 M-40,-168 Q0,-220 40,-168' },
  { c: '#9a7448', a: 'M-50,-156 L-26,-230 L0,-184 L26,-244 L50,-156Z' },
];
function Sovereign({ i }: { i: number }) {
  const sixth = i === 5;
  const s = SIX[i];
  return (
    <g transform={`translate(${160 + i * 256} 800)`}>
      <path d="M-104,40 L-104,-560 Q0,-690 104,-560 L104,40Z" fill={sixth ? '#0b080f' : '#1f1a29'} stroke={sixth ? '#8a6a2c' : '#3d3450'} strokeWidth={8} />
      <path d="M-66,20 L-84,-240 L-60,-360 L-28,-392 L28,-392 L60,-360 L84,-240 L66,20Z" fill={sixth ? '#332a3d' : '#3a3249'} stroke="#0c0911" strokeWidth={6} />
      <path d="M10,20 L20,-392 L28,-392 L60,-360 L84,-240 L66,20Z" fill="#221c2e" />
      <path d="M-34,-396 C-46,-470 -22,-496 0,-498 C22,-496 46,-470 34,-396 Q0,-374 -34,-396Z" fill="#4a405c" stroke="#0c0911" strokeWidth={6} />
      <path d="M-46,-474 L-54,-540 L-22,-508 L0,-564 L22,-508 L54,-540 L46,-474Z" fill={sixth ? '#b88a34' : '#6a5c80'} stroke="#0c0911" strokeWidth={5} />
      {s ? <><path d="M-20,-444 l14,4 M20,-444 l-14,4 M-10,-414 L10,-414" stroke="#0c0911" strokeWidth={6} /><path d={s.a} fill="none" stroke={s.c} strokeWidth={11} strokeLinecap="round" /></> : (
        <>
          {/* Its face: scorched black, then worn smooth by water. Someone did this twice. */}
          <path d="M-40,-478 L30,-486 L44,-430 L20,-392 L-30,-388 L-46,-432Z" fill="#050305" />
          <path d="M-46,-486 q-26,-40 -8,-86 q12,30 22,24 q-4,-40 22,-66 q4,42 30,50 q14,-16 8,-34 q34,44 14,104Z" fill="#070405" opacity={0.85} />
          <path d="M-30,-400 q-10,80 -4,170 M-6,-392 q8,90 0,220 M20,-398 q12,70 6,150" stroke="#5fa9c4" strokeWidth={8} fill="none" opacity={0.75} strokeLinecap="round" />
          <g transform="translate(0 -300) scale(.82)"><BagaTalim eclipse /></g>
        </>
      )}
    </g>
  );
}
/** Bas-relief of the Six. The light travels, and stops at the one who was erased. */
function Mural({ spec }: { spec: InsertSpec }) {
  return (
    <Frame16x9 bg="#0d0a13">
      <G tf={(t) => {
        const k = spec.sixth ? 1 : ramp(t, 3000, 2600, 'inOut');
        const z = spec.sixth ? 1.32 + t * 0.00003 : 1 + k * 0.32;
        const x = spec.sixth ? 1330 : 800 + k * 420;
        const y = spec.sixth ? 528 : 450;
        return `translate(800 450) scale(${z}) translate(${-x} ${-y})`;
      }}>
        <rect x={-200} y={-200} width={2200} height={1300} fill="#17121f" />
        <path d="M-200,110 L2000,110 M-200,846 L2000,846" stroke="#4a3d28" strokeWidth={12} />
        {Array.from({ length: 24 }, (_, i) => <path key={i} transform={`translate(${-100 + i * 80} 66)`} d="M-26,22 q0,-40 26,-40 t22,30 q-6,16 -18,8" fill="none" stroke="#5c4c30" strokeWidth={6} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <Sovereign key={i} i={i} />)}
        <G o={(_, time) => 0.35 * flicker(time)} blend><ellipse cx={1440} cy={480} rx={330} ry={520} fill="url(#i-gold)" /></G>
      </G>
      {!spec.sixth && <G tf={(t) => `translate(${100 + ramp(t, 200, 5200, 'inOut') * 1100} 450)`} blend o={() => 0.5}><ellipse rx={420} ry={620} fill="url(#i-amber)" /></G>}
    </Frame16x9>
  );
}

/** Blood on the altar. The Shard wakes, and takes every light in the room. */
/** Where the blood lands, and the way it finds down the carving to the foot of the shard. x, y, size, and when it gets there. */
const SPILL = (() => {
  const r = rng(41);
  const pool = Array.from({ length: 17 }, (_, i) => { const a = i * 2.4; const d = Math.sqrt(i / 17); return [1096 + Math.cos(a) * d * 150, 736 + Math.sin(a) * d * 50, 74 - d * 26 + r() * 16, 330 + d * 1500] as const; });
  const run = Array.from({ length: 34 }, (_, i) => { const u = i / 33; return [990 - u * 186 + Math.sin(u * 9) * 9, 722 - u * 78 + Math.sin(u * 7 + 1) * 11, 25 - u * 9 + r() * 9, 1050 + u * 1250] as const; });
  const flung = Array.from({ length: 22 }, () => { const a = r() * 6.28; const d = 190 + r() * 210; return [1096 + Math.cos(a) * d, 736 + Math.sin(a) * d * 0.36, 4 + r() * 11, r() < 0.5 ? 330 : 1000] as const; });
  return { pool, run, all: [...pool, ...run, ...flung] };
})();
const DROPS = [120, 760, 1420, 2050];
function EclipseShard() {
  const wet = (t: number, at: number) => ramp(t, at, 620, 'out');
  return (
    <Frame16x9 bg="#06040a">
      <G o={(t) => 1 - ramp(t, 3000, 700)}>
        {/* The altar he was thrown on to: cracked where he hit it. */}
        <path d="M-60,960 L170,520 L1430,520 L1660,960Z" fill="#241d31" stroke={K} strokeWidth={10} /><path d="M170,520 L1430,520 L1440,540 L158,540Z" fill="#54466c" />
        <path d="M250,560 L1350,560 L1478,850 L122,850Z" fill="none" stroke="#6d5526" strokeWidth={6} />
        <path d="M1096,736 L1240,664 L1300,600 M1096,736 L1210,812 L1262,900 M1096,736 L960,800 L880,900 M1096,736 L1120,640 L1090,560" stroke="#08060c" strokeWidth={9} fill="none" strokeLinejoin="bevel" />
        <path d="M1002,722 C940,700 900,690 800,642" stroke="#0a070e" strokeWidth={34} fill="none" strokeLinecap="round" />
        {([[1.13, '#1d0206', 5], [1, '#6d0710', 0], [0.66, '#960f19', -3]] as const).map(([k, fill, dy]) => SPILL.all.map(([x, y, q, at], i) => (k === 0.66 && q < 14 ? null : <G key={`${fill}${i}`} tf={(t) => `translate(${x} ${y + dy}) scale(${wet(t, at)})`}><ellipse rx={q * k} ry={q * k * 0.42} fill={fill} /></G>)))}
        {/* It is wet: the light lies on top of it. */}
        {[[1030, 712, 58], [1130, 742, 40], [1168, 716, 22], [930, 696, 26], [868, 668, 18]].map(([x, y, w], i) => <G key={i} o={(t, time) => ramp(t, 900 + i * 260, 500) * (0.62 + 0.2 * Math.sin(time * 0.004 + i))}><path d={`M${x - w},${y} Q${x},${y - w * 0.26} ${x + w},${y - 2} Q${x},${y - w * 0.1} ${x - w},${y}Z`} fill="#ffb9a8" /></G>)}
        {DROPS.map((at, i) => <G key={`ring${i}`} o={(t) => (t > at + 210 ? 0.8 * (1 - ramp(t, at + 210, 520)) : 0)} tf={(t) => `translate(1096 734) scale(${0.3 + ramp(t, at + 210, 520, 'out')})`}><ellipse rx={78} ry={29} fill="none" stroke="#e8706a" strokeWidth={5} /></G>)}
        {DROPS.map((at) => [-1, -0.4, 0.5, 1].map((v) => <G key={`${at}${v}`} o={(t) => (t > at + 210 && t < at + 560 ? 1 : 0)} tf={(t) => { const u = Math.max(0, t - at - 210) / 350; return `translate(${1096 + v * 96 * u} ${730 - 92 * u * (1 - u) * 4 * (1.2 - Math.abs(v) * 0.5)})`; }}><ellipse rx={7} ry={9} fill="#8f0d17" stroke="#1d0206" strokeWidth={3} /></G>))}
        {DROPS.map((at, i) => <G key={`drop${i}`} o={(t) => (t > at - 420 && t < at + 212 ? 1 : 0)} tf={(t) => { const u = Math.max(0, t - at) / 210; const swell = ramp(t, at - 420, 420); return `translate(1096 ${548 + u * u * 184}) scale(${0.3 + swell * 0.7} ${(0.3 + swell * 0.7) * (1 + u * 0.7)})`; }}><path d="M0,-26 C5,-8 14,-2 14,9 A14,14 0 0 1 -14,9 C-14,-2 -5,-8 0,-26Z" fill="#8f0d17" stroke="#1d0206" strokeWidth={4} /><ellipse cx={-5} cy={8} rx={3} ry={5} fill="#ffb9a8" /></G>)}
        {/* His arm, over the edge of nothing, and all of it coming off the end of one finger. */}
        <G tf={(_, time) => `rotate(${Math.sin(time * 0.0016) * 0.7} 1640 120)`}>
          <path d="M1700,20 L1420,150 C1330,196 1270,226 1222,268 L1290,372 C1360,330 1440,310 1700,270Z" fill="#b8754a" stroke={K} strokeWidth={11} strokeLinejoin="round" /><path d="M1700,200 L1440,262 C1370,284 1320,316 1284,360 L1290,372 C1360,330 1440,310 1700,270Z" fill="#7d482d" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1312 + i * 62},${206 - i * 31} L${1376 + i * 62},${172 - i * 31} L${1424 + i * 62},${306 - i * 15} L${1366 + i * 62},${330 - i * 15}Z`} fill={i % 2 ? '#cfc3a4' : '#b5a988'} stroke={K} strokeWidth={6} strokeLinejoin="round" />)}
          <path d="M1240,250 C1180,270 1120,318 1094,372 C1082,410 1080,440 1084,470 L1092,534 Q1102,552 1112,534 L1122,462 L1136,430 L1130,500 Q1142,520 1154,500 L1172,424 L1180,486 Q1192,502 1204,484 L1216,414 L1236,450 Q1252,460 1258,440 L1262,396 L1296,366Z" fill="#c4804f" stroke={K} strokeWidth={11} strokeLinejoin="round" />
          <path d="M1122,462 L1136,430 M1172,424 L1176,398 M1216,414 L1220,390" stroke={K} strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d="M1398,196 L1352,300 C1300,322 1250,334 1206,340 C1160,360 1128,400 1116,446 L1110,520 Q1102,548 1094,522 L1092,456 C1096,400 1130,340 1186,314 C1240,296 1290,286 1318,262Z" fill="#7d0912" stroke="#1d0206" strokeWidth={5} strokeLinejoin="round" /><path d="M1310,284 C1260,304 1220,316 1190,328 C1146,350 1116,396 1104,452" stroke="#ff9c8c" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.75} />
        </G>
      </G>
      <Draw at={2300} dur={900} stroke="#ffcf5a" strokeWidth={9} d="M800,640 L800,560 L700,600 L560,560 M800,560 L920,604 L1060,560 M560,560 L420,620 M1060,560 L1200,620" />
      {/* The gold comes back up the way the blood came down. */}
      <Draw at={2300} dur={500} stroke="#ffcf5a" strokeWidth={7} d="M800,642 C900,690 940,700 1002,722" />
      <G o={(t) => ramp(t, 2600, 1300)} blend><circle cx={800} cy={380} r={760} fill="url(#i-gold)" /></G>
      <G tf={(t, time) => `translate(800 ${470 - ramp(t, 2300, 1700, 'inOut') * 110 + Math.sin(time * 0.003) * 6})`}>
        <G o={(t) => ramp(t, 2900, 500)} tf={(t) => `rotate(${t * 0.012})`}>{Array.from({ length: 24 }, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={ray(196, i % 2 ? 250 : 330, 9)} fill="#ffcf5a" />)}<circle r={186} fill="none" stroke="#ffcf5a" strokeWidth={9} /></G>
        <path d="M0,-170 L60,-60 L44,70 L0,160 L-50,60 L-64,-50Z" fill="#08050a" stroke="#ffcf5a" strokeWidth={8} strokeLinejoin="round" />
        <path d="M0,-170 L60,-60 L10,-20Z M10,-20 L44,70 L0,160Z" fill="#2a1f12" /><path d="M0,-170 L10,-20 L0,160 M10,-20 L60,-60 M10,-20 L-64,-50" stroke="#ffe9a8" strokeWidth={4} fill="none" />
      </G>
      <G o={(t) => ramp(t, 4100, 380)}><rect width={1600} height={900} fill="#000" /></G>
    </Frame16x9>
  );
}

const SHARDS = (() => {
  const r = rng(77);
  return Array.from({ length: 28 }, (_, i) => {
    const cx = (i % 7) * 230 + 110; const cy = Math.floor(i / 7) * 226 + 110;
    return { cx, cy, vx: (cx - 800) * (0.5 + r()), vy: (cy - 450) * (0.5 + r()), a: (r() - 0.5) * 260, d: r() * 260, pts: [[-118, -116], [116 - r() * 60, -116], [118, 20 + r() * 60], [20 + r() * 60, 116], [-118, 90]].map(([x, y]) => `${(cx + x).toFixed(0)},${(cy + y).toFixed(0)}`).join(' ') };
  });
})();
const Mother = () => (
  <>
    <rect width={1600} height={900} fill="#e8b878" /><circle cx={1120} cy={270} r={420} fill="#fff0c8" opacity={0.8} />
    <path d="M1040,120 L1240,120 L1240,420 L1040,420Z" fill="#fff8e0" stroke="#a8683a" strokeWidth={16} /><path d="M1140,120 L1140,420 M1040,270 L1240,270" stroke="#a8683a" strokeWidth={10} />
    {/* A mother, her face turned down to the child in her arms. */}
    <path d="M430,900 C420,640 520,510 700,480 C900,500 1010,650 1030,900Z" fill="#a8452f" stroke="#4a2114" strokeWidth={8} />
    <path d="M560,470 C500,300 590,190 720,186 C850,190 900,300 850,440 C900,560 880,700 930,800 L820,760 C800,640 800,560 780,500 L640,500 C600,560 600,660 540,730 C520,640 560,560 560,470Z" fill="#231316" stroke="#4a2114" strokeWidth={6} />
    <path d="M632,350 C628,280 670,250 722,252 C780,256 806,300 796,362 C788,430 750,474 712,472 C668,466 638,420 632,350Z" fill="#c98f62" stroke="#4a2114" strokeWidth={6} />
    <path d="M656,372 q20,14 40,2 M734,378 q20,12 38,-2 M690,436 q22,16 44,-2" stroke="#4a2114" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M632,350 C640,280 700,240 790,300 C740,290 680,300 632,350Z" fill="#231316" />
    <path d="M600,700 C620,620 720,590 810,620 C900,660 900,790 820,830 C720,860 610,800 600,700Z" fill="#e9d5b0" stroke="#4a2114" strokeWidth={7} />
    <circle cx={690} cy={668} r={62} fill="#b07850" stroke="#4a2114" strokeWidth={6} /><path d="M634,650 C640,600 700,590 744,630 C710,630 670,630 634,650Z" fill="#17141b" /><path d="M640,640 L664,604 L668,646Z" fill="#fff" /><path d="M664,682 q12,8 22,0 M704,682 q12,8 20,-2" stroke="#4a2114" strokeWidth={5} fill="none" />
    <path d="M500,820 C560,720 700,770 850,740 C900,730 900,790 860,800 C720,830 600,860 540,900Z" fill="#c98f62" stroke="#4a2114" strokeWidth={6} />
  </>
);
/** First price: a lullaby, held in glass, turning to black ash. */
function Memory() {
  const at = 2500;
  return (
    <Frame16x9 bg="#000">
      <defs>{SHARDS.map((s, i) => <clipPath key={i} id={`mem-${i}`}><polygon points={s.pts} /></clipPath>)}<g id="mem-art"><Mother /></g></defs>
      <G o={(t) => (t < at ? 1 : 0)}><use href="#mem-art" /></G>
      {SHARDS.map((s, i) => (
        <G key={i} o={(t) => (t < at ? 0 : 1 - ramp(t, at + 1900 + s.d * 3, 800))} tf={(t) => { const k = Math.max(0, t - at) / 2300; return `translate(${s.vx * k} ${s.vy * k + 260 * k * k}) rotate(${s.a * k} ${s.cx} ${s.cy}) translate(${s.cx} ${s.cy}) scale(${1 - k * 0.45}) translate(${-s.cx} ${-s.cy})`; }}>
          <use href="#mem-art" clipPath={`url(#mem-${i})`} />
          {/* Each piece chars as it falls. */}
          <G o={(t) => ramp(t, at + 600 + s.d * 3, 1100)}><polygon points={s.pts} fill="#050305" /></G>
          <polygon points={s.pts} fill="none" stroke="#fff4d8" strokeWidth={3.4} />
        </G>
      ))}
      <G o={(t) => (t < at ? 1 : 0)}>{[0, 1, 2, 3, 4, 5].map((i) => <Draw key={i} at={1500 + i * 130} dur={420} stroke="#fff" strokeWidth={4} d={`M760,420 L${760 + Math.cos(i * 1.05) * 260},${420 + Math.sin(i * 1.05) * 200} L${760 + Math.cos(i * 1.05 + 0.2) * 620},${420 + Math.sin(i * 1.05 + 0.2) * 460} L${760 + Math.cos(i * 1.05) * 1100},${420 + Math.sin(i * 1.05) * 760}`} />)}</G>
      {Array.from({ length: 44 }, (_, i) => <G key={`a${i}`} o={(t) => ramp(t, at + 700, 600) * (1 - ramp(t, at + 2400, 900))} tf={(t) => `translate(${(i * 367) % 1600} ${((i * 211) % 900) + Math.max(0, t - at) * 0.09}) rotate(${i * 40 + t * 0.05})`}><path d="M-12,-3 L2,-10 L13,1 L-1,9Z" fill="#26201f" stroke="#ff7a2a" strokeWidth={i % 5 ? 0 : 2} /></G>)}
    </Frame16x9>
  );
}

/** Daki, alone in the mine, feels the tremor and pulls the lever. */
function BlastShaft() {
  return (
    <Frame16x9 bg="#0b0708">
      <path d="M0,0 L520,0 L440,900 L0,900Z M1600,0 L1130,0 L1200,900 L1600,900Z" fill="#231714" stroke={K} strokeWidth={10} />
      <path d="M520,0 L1130,0 L1200,900 L440,900Z" fill="#0f0a0b" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${500 - i * 18},${120 + i * 220} L${1146 + i * 16},${120 + i * 220}`} stroke="#3b2620" strokeWidth={22} />)}
      <G o={(t) => ramp(t, 1500, 200)} blend><path d="M640,-60 L1010,-60 L1130,960 L510,960Z" fill="#ffcf7a" opacity={0.75} /><circle cx={820} cy={140} r={900} fill="url(#i-gold)" /></G>
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${620 + i * 130} 640)`}><rect x={-44} y={-150} width={88} height={190} rx={12} fill="#7d2a1c" stroke={K} strokeWidth={8} /><path d="M-44,-100 L44,-100 M-44,-20 L44,-20" stroke="#c98a3a" strokeWidth={11} /></g>)}
      <Draw at={700} dur={750} stroke="#ffe08a" strokeWidth={10} d="M300,560 C420,480 500,520 560,500 S700,420 750,490 S900,420 1010,490" />
      <g transform="translate(250 760)">
        <rect x={-120} y={-30} width={300} height={190} fill="#4a4048" stroke={K} strokeWidth={9} />
        <G tf={(t) => `rotate(${-52 + 96 * ramp(t, 380, 260, 'snap')})`}>
          <path d="M-15,0 L15,0 L12,-330 L-12,-330Z" fill="#8a7a72" stroke={K} strokeWidth={8} />
          {/* His fist, already burning white-gold. */}
          <g transform="translate(0 -318)"><circle r={150} fill="url(#i-gold)" /><path d="M-86,-40 C-70,-86 70,-90 90,-40 C104,10 90,60 40,70 L-50,70 C-92,60 -100,10 -86,-40Z" fill="#a26d4a" stroke={K} strokeWidth={9} /><path d="M-44,-70 L-40,20 M2,-78 L4,24 M46,-70 L46,20" stroke="#5b3722" strokeWidth={8} /><path d="M40,64 L-50,68 L-190,300 L-60,340Z" fill="#8a5a3c" stroke={K} strokeWidth={9} /></g>
        </G>
      </g>
    </Frame16x9>
  );
}

/** She unties it herself. */
function Ribbon() {
  return (
    <Frame16x9 bg="#0b0911">
      <G o={() => 0.4}><ellipse cx={420} cy={820} rx={700} ry={420} fill="url(#i-gold)" /></G>
      <G o={() => 0.5}><ellipse cx={1240} cy={160} rx={700} ry={420} fill="url(#i-cold)" /></G>
      <G tf={(t) => `translate(${1010 + ramp(t, 1500, 900, 'inOut') * 60} ${170 - ramp(t, 1500, 900, 'inOut') * 50})`}>
        <path d="M700,-240 L330,-60 C240,-20 160,0 90,20 C40,40 40,90 90,96 C130,96 170,84 200,80 C140,110 100,130 90,160 C90,190 130,196 170,170 C220,140 280,120 330,130 C420,130 560,60 760,40Z" fill="#c99573" stroke={K} strokeWidth={9} />
        <path d="M700,-60 C560,20 420,60 330,70 C280,70 230,90 170,130 C220,140 280,120 330,130 C420,130 560,60 760,40Z" fill="#8a5c44" />
        <path d="M430,-120 L520,96" stroke="#33363f" strokeWidth={56} /><path d="M424,-126 L512,88" stroke="#a4aec0" strokeWidth={12} /><path d="M446,-60 l22,-8 M462,-16 l22,-8" stroke="#9fd0ff" strokeWidth={9} />
      </G>
      <G tf={(t, time) => { const k = Math.max(0, t - 1350) / 2600; return `translate(${1090 - k * 640 + Math.sin(time * 0.0032) * 34 * Math.min(1, k * 3)} ${290 + k * k * 420 + k * 130}) rotate(${-k * 70 + Math.sin(time * 0.004) * 9})`; }}>
        <path d="M0,0 C-60,50 40,110 -20,180 C-80,250 50,300 -10,390 L30,366 L64,404 C110,310 -10,260 50,190 C100,120 0,60 50,6 C40,-12 14,-14 0,0Z" fill="#7f9c74" stroke={K} strokeWidth={7} />
        <path d="M50,6 C0,60 100,120 50,190 C-10,260 110,310 64,404 L48,386 C80,310 -30,260 26,190 C70,120 -20,60 28,2Z" fill="#58714f" /><path d="M-2,60 l30,14 M-14,180 l38,16 M10,300 l32,10" stroke="#b7cba9" strokeWidth={4} />
      </G>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <G key={i} blend tf={(t) => `translate(${240 + i * 190} ${900 - ((t * 0.06 + i * 170) % 900)})`}><circle r={16} fill="url(#i-gold)" /></G>)}
    </Frame16x9>
  );
}

/** The signet, pressed into a younger hand. */
function RingPalm() {
  return (
    <Frame16x9 bg="#0a0608">
      <G o={(_, time) => 0.6 * flicker(time)}><ellipse cx={1200} cy={300} rx={1000} ry={620} fill="url(#i-gold)" /></G>
      <path d="M-40,760 C200,640 360,560 560,540 C760,520 980,540 1120,600 C1200,640 1190,700 1120,700 L900,690 C1000,740 1000,800 920,810 C760,840 600,860 460,930 L-40,960Z" fill="#b07850" stroke={K} strokeWidth={10} />
      <path d="M-40,860 C240,760 500,780 900,690 C1000,740 1000,800 920,810 C760,840 600,860 460,930 L-40,960Z" fill="#6f4430" />
      <path d="M560,600 q120,60 260,40 M480,660 q160,70 330,60" stroke="#6f4430" strokeWidth={8} fill="none" />
      <G tf={(t) => `translate(${720 + (1 - ramp(t, 300, 900, 'inOut')) * 260} ${604 - (1 - ramp(t, 300, 900, 'inOut')) * 330}) rotate(-8)`}>
        <ellipse rx={84} ry={42} cy={14} fill="none" stroke="#3b2208" strokeWidth={34} /><ellipse rx={84} ry={42} cy={14} fill="none" stroke="#c18d34" strokeWidth={22} />
        <path d="M-70,-44 L-46,-86 L46,-86 L70,-44 L44,-6 L-44,-6Z" fill="#a8741f" stroke="#2a1606" strokeWidth={6} /><path d="M-52,-46 L-36,-76 L36,-76 L52,-46 L34,-16 L-34,-16Z" fill="#6d1018" stroke="#ffd680" strokeWidth={4} /><path d="M-20,-30 L-24,-54 L-10,-64 L0,-68 L10,-64 L24,-54 L20,-30 L0,-20Z" fill="#e8b34a" /><path d="M-44,-20 L44,-74" stroke="#1a0a06" strokeWidth={7} />
        <G blend o={(t) => 0.35 + 0.65 * Math.exp(-Math.abs(t - 1250) / 260)}><circle r={260} cy={-40} fill="url(#i-gold)" /></G>
      </G>
      {/* Daki's hand, ash-black to the wrist, closes the boy's fingers. */}
      <G tf={(t) => { const k = ramp(t, 300, 900, 'inOut'); const c = ramp(t, 1700, 700, 'inOut'); return `translate(${240 - k * 240 + c * -60} ${-330 + k * 230 + c * 160})`; }}>
        <path d="M1700,120 L1300,170 C1140,190 1010,260 900,360 C850,410 880,460 940,440 C880,500 860,540 900,570 C940,590 990,560 1030,530 C1010,580 1020,620 1060,620 C1130,600 1210,540 1290,470 C1420,440 1560,430 1700,420Z" fill="#8a5a3c" stroke={K} strokeWidth={10} />
        <path d="M1700,300 C1500,330 1300,360 1180,470 C1120,530 1060,580 1060,620 C1130,600 1210,540 1290,470 C1420,440 1560,430 1700,420Z" fill="#4b2d1e" />
        <path d="M900,360 C850,410 880,460 940,440 C880,500 860,540 900,570 C940,590 990,560 1030,530 L1000,470 L980,400Z" fill="#1b1416" opacity={0.88} /><path d="M940,440 L1040,370 M1030,530 L1110,450" stroke="#2f1c13" strokeWidth={9} />
      </G>
    </Frame16x9>
  );
}

/** Baga-Talim and the twin suns, crossed at dawn. */
function BladeOath() {
  return (
    <Frame16x9 bg="#51303e">
      <rect width={1600} height={900} fill="#e3854a" opacity={0.55} />
      <G o={() => 1}><circle cx={800} cy={560} r={900} fill="url(#i-gold)" /></G>
      <path d="M0,760 Q400,690 800,740 T1600,720 L1600,900 L0,900Z" fill="#2a1722" />
      <G tf={(t) => `translate(${330 + ramp(t, 300, 520, 'inOut') * 230} ${900 - ramp(t, 300, 520, 'inOut') * 190}) rotate(${-142 + (1 - ramp(t, 300, 520, 'inOut')) * -24}) scale(2.1)`}><BagaTalim /></G>
      <G tf={(t) => `translate(${1290 - ramp(t, 300, 520, 'inOut') * 330} ${720 - ramp(t, 300, 520, 'inOut') * 330}) rotate(${t * 0.02}) scale(4.4)`}><Chakram notched={false} /></G>
      <G blend o={(t) => Math.exp(-Math.abs(t - 860) / 420)}><circle cx={800} cy={420} r={700} fill="url(#i-gold)" /><path d="M800,40 L814,406 L1240,420 L814,434 L800,800 L786,434 L360,420 L786,406Z" fill="#fffbe8" /></G>
    </Frame16x9>
  );
}

/** The breathing lesson: her prana draws the road, his fire learns to walk it inward. */
const FOLDS = [330, 262, 198, 138, 84];
const fold = (r: number, turn: number) => `M${800 + Math.cos(turn) * r},${372 + Math.sin(turn) * r} A${r},${r} 0 1 1 ${800 + Math.cos(turn - 0.5) * r},${372 + Math.sin(turn - 0.5) * r} Q${800 + Math.cos(turn - 0.2) * r * 0.86},${372 + Math.sin(turn - 0.2) * r * 0.86} ${800 + Math.cos(turn + 0.6) * r * 0.79},${372 + Math.sin(turn + 0.6) * r * 0.79}`;
function SoulCradle() {
  const breath = (t: number) => Math.sin(t * 0.0021 - 1.57) * 0.5 + 0.5;
  return (
    <Frame16x9 bg="#12080f">
      <G o={(_, time) => 0.35 + 0.1 * flicker(time)}><ellipse cx={800} cy={420} rx={1000} ry={640} fill="url(#i-red)" /></G>
      {/* The wheel of the diagram: eight houses of the breath, brushed in gold. */}
      <G tf={(t) => `rotate(${t * 0.004} 800 372)`} o={(t) => ramp(t, 0, 900)}>
        <circle cx={800} cy={372} r={402} fill="none" stroke="#c79a4a" strokeWidth={4} /><circle cx={800} cy={372} r={378} fill="none" stroke="#c79a4a" strokeWidth={1.6} strokeDasharray="4 14" />
        {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45} 800 372)`}><path d="M800,-52 q24,22 0,46 q-24,-24 0,-46Z M784,8 q16,-14 32,0" fill={i % 2 ? '#c79a4a' : 'none'} stroke="#ffe0a0" strokeWidth={3} /></g>)}
      </G>
      {/* Two figures seated knee to knee, seen as silhouettes against the wheel. */}
      <path d="M548,900 C520,840 470,820 440,850 C400,890 420,900 420,900Z M430,900 C430,780 470,690 540,660 C520,640 508,604 520,570 C536,528 604,526 624,566 C636,596 626,634 604,654 C670,676 700,740 712,800 L760,812 L754,846 L672,846 L700,900Z" fill="#070406" stroke="#8a5cff" strokeWidth={4} />
      <path d="M1170,900 C1172,780 1130,690 1060,660 C1080,640 1092,604 1080,570 C1100,540 1130,520 1176,530 C1140,512 1090,512 1062,528 C1030,528 990,538 976,566 C964,596 974,634 996,654 C930,676 900,740 888,800 L840,812 L846,846 L928,846 L900,900Z" fill="#070406" stroke="#ff5a4a" strokeWidth={4} />
      {/* Wild first: spikes in every direction. Then folded, layer over layer, toward the middle. */}
      <G o={(t) => 1 - ramp(t, 1500, 1500)} tf={(t) => `translate(800 372) rotate(${Math.sin(t * 0.011) * 5}) scale(${1 + 0.12 * Math.sin(t * 0.019)})`}>
        {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * 25.7})`} d={`M-22,-60 L${i % 2 ? 8 : -10},${-230 - (i % 4) * 40} L22,-60Z`} fill={i % 2 ? '#1a0a2c' : '#0b0512'} stroke="#8a5cff" strokeWidth={4} />)}
      </G>
      {FOLDS.map((r, i) => <g key={r}><Draw d={fold(r, i * 1.1)} at={900 + i * 620} dur={900} stroke="#ff4a3e" strokeWidth={13 - i} /><Draw d={fold(r - 6, i * 1.1)} at={1250 + i * 620} dur={900} stroke="#160822" strokeWidth={22 - i * 2} /><Draw d={fold(r - 6, i * 1.1)} at={1250 + i * 620} dur={900} stroke="#a47aff" strokeWidth={4} /></g>)}
      <G blend o={(t) => ramp(t, 3600, 900)} tf={(t) => `translate(800 372) scale(${0.8 + 0.35 * breath(t)})`}><circle r={150} fill="url(#i-crimson)" /></G>
      <G o={(t) => ramp(t, 3600, 900)} tf={(t) => `translate(800 372) scale(${0.9 + 0.12 * breath(t)})`}><circle r={44} fill="#070406" stroke="#ffe0a0" strokeWidth={6} /><path d="M-20,8 Q0,-30 20,8 Q0,24 -20,8Z" fill="#ffb04a" /></G>
      {/* Breath, in and out, from her hands to his. */}
      {[0, 1, 2, 3].map((i) => <G key={i} blend o={(t) => ramp(t, 500, 700) * Math.sin((((t * 0.0004 + i / 4) % 1)) * Math.PI)} tf={(t) => { const k = (t * 0.0004 + i / 4) % 1; return `translate(${860 - k * 120} ${806 - Math.sin(k * Math.PI) * 380})`; }}><circle r={54} fill="url(#i-crimson)" /></G>)}
    </Frame16x9>
  );
}

type StoryId = Extract<InsertId, 'floorboards' | 'crate-stamps' | 'brand' | 'time-seal' | 'rune-steps' | 'mural' | 'eclipse-shard' | 'memory' | 'blast-shaft' | 'ribbon' | 'ring-palm' | 'blade-oath' | 'soul-cradle'>;
export const storyInsert = (spec: InsertSpec): Record<StoryId, ReactElement> => ({
  floorboards: <Floorboards />, 'crate-stamps': <CrateStamps />, brand: <Brand />, 'time-seal': <TimeSeal />, 'rune-steps': <RuneSteps />, mural: <Mural spec={spec} />,
  'eclipse-shard': <EclipseShard />, memory: <Memory />, 'blast-shaft': <BlastShaft />, ribbon: <Ribbon />, 'ring-palm': <RingPalm />, 'blade-oath': <BladeOath />, 'soul-cradle': <SoulCradle />,
});
