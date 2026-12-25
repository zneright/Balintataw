import { useRef, type ReactElement, type ReactNode } from 'react';
import type { InsertId, InsertSpec } from '../types/episode';
import { useFrame } from '../engine/context';
import { clamp, ramp, rng } from '../engine/math';
import { BurnScar, EclipseBrand } from '../rigs/marks';
import { BagaTalim, PROPS } from '../rigs/props';
import { Draw, Frame16x9, G, flicker } from './insertKit';

/** Close-ups for Episodes 5 to 8. */
const K = '#0a0607';
const HAND = '"Segoe Print", "Bradley Hand", "Ink Free", "Comic Sans MS", cursive';

/** Handwriting that appears as the pen moves across it. */
function Written({ id, x, y, size, at, dur, rot = 0, children }: { id: string; x: number; y: number; size: number; at: number; dur: number; rot?: number; children: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <clipPath id={id}><RevealBox at={at} dur={dur} w={children.length * size * 0.66 + 80} h={size * 1.9} /></clipPath>
      <text clipPath={`url(#${id})`} fontFamily={HAND} fontSize={size} fill="#24171b">{children}</text>
    </g>
  );
}
const RevealBox = ({ at, dur, w, h }: { at: number; dur: number; w: number; h: number }) => {
  // A clipPath may only hold shapes, so the wipe is a rect that slides in.
  return <SlideRect tf={(t) => `translate(${-w - 40 + ramp(t, at, dur, 'linear') * (w + 40)} ${-h * 0.72})`} w={w} h={h} />;
};
function SlideRect({ tf, w, h }: { tf: (t: number) => string; w: number; h: number }) {
  const ref = useRef<SVGRectElement>(null);
  useFrame((f) => ref.current?.setAttribute('transform', tf(f.elapsed)));
  return <rect ref={ref} width={w} height={h} x={-20} />;
}

const NOTES = [
  ['Tandang Daki — Ama —', 'Mainit na tawa'],
  ['Lira —', 'Berdeng laso'],
  ['HUWAG KALIMUTAN', 'ang boses niya.'],
];
/** Fresh linen, small handwriting: what he can no longer trust himself to keep. */
function MemoryNotes({ spec }: { spec: InsertSpec }) {
  const page = spec.page ?? 0;
  const strip = (i: number, x: number) => (
    <g key={i}>
      <path d={`M${x},${196 + i * 14} Q${x + 190},${170 + i * 14} ${x + 392},${212 + i * 10} L${x + 370},${668 - i * 12} Q${x + 170},${700 - i * 10} ${x - 20},${662 - i * 8}Z`} fill="#efe6d2" stroke={K} strokeWidth={8} />
      <path d={`M${x - 14},${560 - i * 8} Q${x + 170},${600 - i * 10} ${x + 376},${566 - i * 10} L${x + 370},${668 - i * 12} Q${x + 170},${700 - i * 10} ${x - 20},${662 - i * 8}Z`} fill="#bfb08d" opacity={0.8} />
      <path d={`M${x + 30},${230 + i * 12} q150,-14 320,16 M${x + 10},${628 - i * 10} q160,28 330,4`} stroke="#a59775" strokeWidth={3} strokeDasharray="14 9" fill="none" />
    </g>
  );
  return (
    <Frame16x9 bg="#0b0a12">
      <G o={(_, time) => 0.5 * flicker(time)}><ellipse cx={420} cy={220} rx={900} ry={520} fill="url(#i-amber)" /></G>
      <G tf={(t, time) => `translate(${[640, -440, -1160, 90][page] + Math.sin(time * 0.0016) * 5 - t * 0.006} ${(page < 3 ? -220 : 0) + Math.sin(time * 0.0021) * 4}) scale(${page < 3 ? 1.5 : 1})`}>
        <path d="M-300,706 C300,680 900,660 1300,610 C1460,590 1600,560 1860,560 L1860,180 C1600,190 1440,210 1300,220 C860,210 320,180 -300,140Z" fill="#b87f56" stroke={K} strokeWidth={10} />
        <path d="M-300,706 C300,680 900,660 1300,610 C1460,590 1600,560 1860,560 L1860,480 C1400,510 860,580 -300,596Z" fill="#7f5038" />
        {/* Skin between the strips: the burn, and the hairline Brand. */}
        <g transform="translate(1010 420) rotate(94) scale(9 10)"><BurnScar /></g>
        <g transform="translate(538 420) scale(8.4)"><EclipseBrand /></g>
        {[-70, 610, 1090].map((x, i) => strip(i, x))}
        {NOTES.map((n, i) => {
          const x = [-46, 634, 1112][i];
          const now = i === page;
          const at = i < page ? -9000 : now ? 500 : 99999;
          return <g key={i}><Written id={`note-${page}-${i}-a`} x={x} y={360 + i * 6} size={i === 1 ? 34 : 26} at={at} dur={1500} rot={2}>{n[0]}</Written><Written id={`note-${page}-${i}-b`} x={x + 8} y={420 + i * 6} size={38} at={at + 1500} dur={1000} rot={2}>{n[1]}</Written></g>;
        })}
        {/* The pen hand follows the line it is making. Page 3 only reads them back. */}
        {page < 3 && <G tf={(t) => { const a = ramp(t, 500, 1500, 'linear'); const b = ramp(t, 2000, 1000, 'linear'); const x0 = [-46, 634, 1112][page]; const x = b > 0 ? x0 + 20 + b * 300 : x0 + a * 390; const off = ramp(t, 3050, 500, 'inOut'); return `translate(${x + off * 160} ${(b > 0 ? 432 : 372) + page * 6 + Math.sin(t * 0.05) * (off > 0 ? 0 : 5) + off * 420})`; }}>
          <path d="M0,0 L40,-34 L330,300 L292,330Z" fill="#6b4329" stroke={K} strokeWidth={6} /><path d="M0,0 L40,-34 L52,-20 L14,14Z" fill="#17131a" />
          <path d="M96,120 C70,90 110,52 150,70 L260,150 C330,190 420,260 520,420 L380,560 C300,500 210,420 170,330 C120,300 90,250 110,220 C80,200 70,150 96,120Z" fill="#b87f56" stroke={K} strokeWidth={8} /><path d="M170,330 C210,420 300,500 380,560 L520,420 C460,330 420,290 380,250 C360,340 260,360 170,330Z" fill="#7f5038" /><path d="M110,220 Q160,210 200,250 M96,120 Q150,120 190,170" stroke="#5d3526" strokeWidth={6} fill="none" />
        </G>}
      </G>
    </Frame16x9>
  );
}

const Signet = () => (
  <g>
    <ellipse rx={56} ry={46} cy={12} fill="none" stroke="#3b2208" strokeWidth={24} /><ellipse rx={56} ry={46} cy={12} fill="none" stroke="#c18d34" strokeWidth={16} />
    <path d="M-46,-38 L-30,-70 L30,-70 L46,-38 L28,-8 L-28,-8Z" fill="#a8741f" stroke="#2a1606" strokeWidth={5} /><path d="M-32,-39 L-22,-62 L22,-62 L32,-39 L20,-17 L-20,-17Z" fill="#6d1018" stroke="#ffd680" strokeWidth={3} /><path d="M-12,-28 L-14,-46 L0,-55 L14,-46 L12,-28 L0,-20Z" fill="#e8b34a" />
  </g>
);
/** Two fingers, one knot, and no weight left on the hilt. */
function RingSnatch() {
  const at = 620;
  return (
    <Frame16x9 bg="#7fb6cc">
      <rect width={1600} height={900} fill="#ffdf9e" opacity={0.6} /><circle cx={1180} cy={240} r={620} fill="url(#i-gold)" />
      <G tf={(t) => `translate(${-ramp(t, at, 500, 'snap') * 60} 0)`}>
        <g transform="translate(560 40) rotate(-24) scale(3.6)"><path d="M-9,40 L9,40 L10,260 L-10,260Z" fill="#3a2420" stroke={K} strokeWidth={3} /><path d="M-9,64 L9,80 M-9,104 L9,120 M-9,144 L9,160 M-9,184 L9,200" stroke="#8c2430" strokeWidth={7} /><path d="M0,6 L17,30 L0,50 L-17,30Z" fill="#565b68" stroke={K} strokeWidth={3} /><path d="M-60,256 L-34,244 L34,244 L60,256 L46,282 L-46,282Z" fill="#454955" stroke={K} strokeWidth={3.4} /></g>
        <path d="M600,330 C640,380 610,440 660,500 C690,560 640,600 670,680 L720,660 L750,700 C770,600 700,560 720,480 C700,420 700,380 650,320Z" fill="#7f9c74" stroke={K} strokeWidth={7} />
        <G o={(t) => (t < at ? 1 : 0)}><path d="M650,330 Q740,370 790,440" stroke="#4a2f21" strokeWidth={9} fill="none" /></G>
        <G o={(t) => (t < at ? 0 : 1)}><path d="M650,330 Q690,352 700,392 M700,392 l-14,16 M700,392 l16,12" stroke="#4a2f21" strokeWidth={9} fill="none" /></G>
      </G>
      <G tf={(t) => { const k = ramp(t, at + 60, 520, 'inOut'); return `translate(${800 + k * 900} ${500 - k * 420}) rotate(${Math.sin(t * 0.008) * 12 * (1 - k) + k * 80}) scale(1.7)`; }}><Signet /></G>
      <G tf={(t) => { const a = ramp(t, 60, at - 60, 'inOut'); const k = ramp(t, at + 60, 520, 'inOut'); return `translate(${900 + (1 - a) * 900 + k * 900} ${470 - (1 - a) * 320 - k * 420})`; }}>
        <path d="M-60,40 C-40,6 40,-8 120,-16 L330,-120 C520,-190 700,-230 900,-260 L900,40 C700,60 520,110 380,170 C300,210 200,200 130,150 L20,96 C-20,90 -70,80 -60,40Z" fill="#d3a27c" stroke={K} strokeWidth={9} /><path d="M20,96 L130,150 C200,200 300,210 380,170 C520,110 700,60 900,40 L900,-60 C680,-20 460,60 330,110 C240,130 120,110 20,96Z" fill="#96694e" />
        <path d="M-50,-20 C-30,-60 60,-60 130,-50 L240,-70 M-60,40 Q20,50 96,30" stroke={K} strokeWidth={8} fill="none" /><path d="M420,-160 L470,140 L640,90 L580,-206Z" fill="#5c3b28" stroke={K} strokeWidth={8} /><path d="M452,-60 L604,-104 M464,20 L622,-26" stroke="#c9964a" strokeWidth={9} />
      </G>
      <G o={(t) => Math.exp(-Math.abs(t - at) / 90)} blend><circle cx={760} cy={430} r={380} fill="url(#i-gold)" /></G>
    </Frame16x9>
  );
}

const BLADE_PATH = 'M-24,26 L-27,250 L-20,300 L4,336 L27,290 L25,26Z M-6,52 L6,52 L8,236 L0,262 L-8,236Z';
/** The Prince's fire goes into the hollow core, and nothing comes out but cold. */
function FlameDrink() {
  const at = 500;
  const drink = 1900;
  return (
    <Frame16x9 bg="#120608">
      <G o={(t) => 0.95 * (1 - ramp(t, drink, 1300))}><ellipse cx={1350} cy={400} rx={1300} ry={800} fill="url(#i-heat)" /></G>
      <G o={(t) => 0.85 * ramp(t, drink + 200, 1400)}><ellipse cx={760} cy={450} rx={1200} ry={760} fill="url(#i-cold)" /></G>
      {/* Tongues of royal fire, bending toward one slot in the steel. */}
      {Array.from({ length: 16 }, (_, i) => {
        const y = 60 + i * 52;
        const w = 26 + (i % 4) * 12;
        return (
          <G key={i} o={(t) => ramp(t, at + i * 18, 200) * (1 - ramp(t, drink + i * 50, 420))} tf={(t, time) => { const k = ramp(t, drink + i * 40, 560, 'inOut'); return `translate(${-k * 520} ${Math.sin(time * 0.02 + i) * 9 + (450 - y) * k * 0.7}) scale(${1 - k * 0.4} ${1 - k * 0.8})`; }}>
            <path d={`M1700,${y - w} C1300,${y - w * 2} 1060,${y + (450 - y) * 0.6 - w} 800,${450 + (i - 8) * 13} C1060,${y + (450 - y) * 0.6 + w} 1300,${y + w * 1.4} 1700,${y + w}Z`} fill={['#c8241a', '#ff6a1e', '#ffb347'][i % 3]} opacity={0.82} />
            <path d={`M1700,${y - w * 0.3} C1300,${y - w * 0.6} 1060,${y + (450 - y) * 0.6} 800,${450 + (i - 8) * 13} C1060,${y + (450 - y) * 0.6 + 6} 1300,${y + 8} 1700,${y + w * 0.3}Z`} fill="#fff0b8" opacity={0.85} />
          </G>
        );
      })}
      <G tf={(t, time) => `translate(${760 + (t < drink ? Math.sin(time * 0.07) * 4 : 0)} ${-80}) scale(3.25)`}>
        <BagaTalim />
        <G o={(t) => ramp(t, at + 200, 700) * (1 - ramp(t, drink + 700, 900))}><path d="M-6,52 L6,52 L8,236 L0,262 L-8,236Z" fill="#ffd676" /><path d="M-3,60 L3,60 L4,232 L0,250 L-4,232Z" fill="#fff" /></G>
        <G o={(t) => ramp(t, drink + 500, 900)}><path d="M-6,52 L6,52 L8,236 L0,262 L-8,236Z" fill="#bfe9ff" /></G>
        {/* Frost walks out of the runes, in branches. */}
        {['M-8,90 L-22,76 L-20,60 M-22,76 L-27,88', 'M8,120 L20,104 L18,84 M20,104 L27,112', 'M-8,150 L-20,138 L-27,146 M-20,138 L-18,120', 'M8,180 L22,166 L20,146 M22,166 L27,176', 'M-8,214 L-20,200 L-27,210 M-20,200 L-19,182', 'M4,250 L16,238 L26,246 M16,238 L18,218', 'M0,262 L-10,284 L-18,292 M-10,284 L4,316'].map((d, i) => <Draw key={d} at={drink + 420 + i * 130} dur={620} stroke="#f2fcff" strokeWidth={3.2} d={d} />)}
        <G o={(t) => 0.4 * ramp(t, drink + 1000, 900)}><path fillRule="evenodd" d={BLADE_PATH} fill="#d9f4ff" /></G>
      </G>
      {Array.from({ length: 22 }, (_, i) => <G key={i} o={(t) => ramp(t, drink + 900 + i * 40, 300) * (1 - ramp(t, drink + 2300, 600))} tf={(t) => { const k = Math.max(0, t - drink - 800) / 2600; return `translate(${660 + ((i * 83) % 260) + Math.sin(i + k * 6) * 40} ${200 + ((i * 137) % 560) + k * 260}) rotate(${i * 50 + k * 200})`; }}><path d="M0,-13 L3,-3 L13,0 L3,3 L0,13 L-3,3 L-13,0 L-3,-3Z" fill="#f2fcff" /></G>)}
    </Frame16x9>
  );
}

const Crowned = ({ x, y, s, robe, dark, ink, mark, flip }: { x: number; y: number; s: number; robe: string; dark: string; ink: string; mark: ReactNode; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-120,420 C-120,180 -90,20 -56,-60 L56,-60 C90,20 110,180 120,420Z" fill={robe} stroke="#062538" strokeWidth={6} /><path d="M10,420 C30,200 30,40 20,-60 L56,-60 C90,20 110,180 120,420Z" fill={dark} />
    <path d="M40,-20 C100,-10 170,20 232,44 L224,90 C150,80 80,70 30,50Z" fill={robe} stroke="#062538" strokeWidth={6} />
    <path d="M-34,-60 C-46,-130 -30,-160 0,-162 C30,-160 46,-130 34,-60Z" fill="#c9dfe8" stroke="#062538" strokeWidth={5} />
    <path d="M-44,-140 L-52,-210 L-22,-176 L0,-226 L22,-176 L52,-210 L44,-140Z" fill={ink} stroke="#062538" strokeWidth={5} />
    <g transform="translate(-10 150)" stroke={ink} fill="none" strokeWidth={9} strokeLinecap="round">{mark}</g>
  </g>
);
const Ripple = () => <G o={() => 0.5}>{Array.from({ length: 9 }, (_, i) => <G key={i} tf={(_, time) => `translate(${Math.sin(time * 0.0014 + i) * 30} 0)`}><path d={`M-60,${60 + i * 98} q200,-34 400,0 t400,0 t400,0 t400,0 t400,0`} stroke="#d9f7ff" strokeWidth={4} fill="none" opacity={0.36} /></G>)}</G>;
/** Four hundred years, poured upright. Page 0: the pact. Page 1: what the iron is made of. */
function TideMirror({ spec }: { spec: InsertSpec }) {
  const bones = spec.page === 1;
  return (
    <Frame16x9 bg="#0a2c44">
      <circle cx={800} cy={420} r={980} fill="url(#i-cold)" opacity={0.65} />
      {!bones ? (
        <>
          {/* The Sixth Kingdom: a city under a black sun. */}
          <G o={(t) => 1 - 0.75 * ramp(t, 3600, 2200)} tf={(t) => `translate(0 ${ramp(t, 3000, 3600, 'inOut') * 180})`}>
            <circle cx={800} cy={210} r={92} fill="#04060c" stroke="#ffcf5a" strokeWidth={9} />
            {[[520, 260], [620, 340], [720, 420], [880, 420], [980, 340], [1080, 260]].map(([x, h], i) => <g key={x}><path d={`M${x - 46},620 L${x - 40},${620 - h + 60} L${x},${620 - h} L${x + 40},${620 - h + 60} L${x + 46},620Z`} fill="#0d1c30" stroke="#ffcf5a" strokeWidth={4} /><rect x={x - 8} y={560 - h * 0.4} width={16} height={26} fill="#ffcf5a" opacity={i % 2 ? 0.9 : 0.6} /></g>)}
          </G>
          <G tf={(t) => `translate(${-420 + ramp(t, 400, 1700, 'inOut') * 420} 0)`}><Crowned x={420} y={450} s={1.12} robe="#c2362a" dark="#7a1a1c" ink="#ffcf66" mark={<path d="M0,-44 C40,-4 34,34 0,44 C-34,34 -40,-4 0,-44Z" />} /></G>
          <G tf={(t) => `translate(${420 - ramp(t, 400, 1700, 'inOut') * 420} 0)`}><Crowned x={1180} y={450} s={1.12} flip robe="#2f6bb8" dark="#173e7a" ink="#d5f3ff" mark={<path d="M-38,-14 q19,-24 38,0 t38,0 M-38,16 q19,-24 38,0 t38,0" />} /></G>
          {/* The hands meet, and it is decided. */}
          <G o={(t) => Math.exp(-Math.abs(t - 2200) / 420)} blend><circle cx={800} cy={530} r={420} fill="url(#i-gold)" /></G>
          <G o={(t) => ramp(t, 2500, 900)}>{Array.from({ length: 9 }, (_, i) => <G key={i} tf={(_, time) => `translate(${470 + i * 84} ${640 + Math.sin(time * 0.006 + i) * 12}) scale(${1 + 0.16 * Math.sin(time * 0.011 + i * 2)} ${1.3 + 0.3 * Math.sin(time * 0.009 + i)})`}><path d="M0,0 C-46,-50 -20,-110 0,-170 C20,-110 46,-50 0,0Z" fill={i % 2 ? '#ff7a24' : '#ffb347'} opacity={0.85} /></G>)}</G>
          <G tf={(t) => `translate(0 ${520 - ramp(t, 3200, 2800, 'inOut') * 560})`}><path d="M-100,560 Q160,480 420,560 T940,560 T1460,560 T1980,560 L1980,1500 L-100,1500Z" fill="#1c5e88" opacity={0.86} /><path d="M-100,560 Q160,480 420,560 T940,560 T1460,560 T1980,560" stroke="#eafcff" strokeWidth={11} fill="none" /></G>
        </>
      ) : (
        <>
          <G tf={(t) => `translate(${-t * 0.02} 0)`}>
            {/* A battlefield of the calcified dead, light still in the ribs. */}
            <path d="M-100,900 L-100,640 Q300,560 700,620 T1500,600 T2000,640 L2000,900Z" fill="#0b2438" />
            {[[250, 640, 1.2], [560, 690, 0.9], [890, 650, 1.1]].map(([x, y, s], n) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#e9f4f2" strokeWidth={13} strokeLinecap="round"><path d="M-150,40 Q0,0 150,40" />{[-100, -60, -20, 20, 60].map((r) => <path key={r} d={`M${r},22 C${r - 30},-50 ${r + 10},-110 ${r + 50},-96`} />)}<circle cx={196} cy={14} r={36} fill="#e9f4f2" stroke="#0b2438" strokeWidth={6} /><path d="M184,8 l10,10 M206,6 l8,12" stroke="#0b2438" strokeWidth={9} /><G o={(_, time) => 0.4 + 0.4 * Math.sin(time * 0.004 + n)}><circle cx={0} cy={-24} r={30} fill="url(#i-gold)" stroke="none" /></G></g>)}
          </G>
          {/* Bone into the crucible; grey iron out of it. */}
          <G o={(t) => ramp(t, 1500, 700)}>
            <path d="M1010,330 L1410,330 L1370,560 Q1210,620 1050,560Z" fill="#131a26" stroke="#e8b04c" strokeWidth={9} />
            <G o={(_, time) => 0.7 * flicker(time)} blend><ellipse cx={1210} cy={330} rx={300} ry={150} fill="url(#i-ember)" /></G>
            {[0, 1, 2, 3, 4].map((i) => <G key={i} tf={(t) => { const k = ((t * 0.0006 + i / 5) % 1); return `translate(${1090 + i * 58} ${-40 + k * 350}) rotate(${i * 60 + k * 240}) scale(${1 - k * 0.3})`; }}><path d="M-44,-10 a14,14 0 1 1 14,-12 L30,-10 a14,14 0 1 1 16,12 a14,14 0 1 1 -16,12 L-30,12 a14,14 0 1 1 -14,-22Z" fill="#e9f4f2" stroke="#0b2438" strokeWidth={5} /></G>)}
          </G>
          <G o={(t) => ramp(t, 3200, 600)} tf={(t) => `translate(0 ${(1 - ramp(t, 3200, 900)) * -90})`}>
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1060 + i * 118} ${660 - (i % 2) * 26})`}><path d="M-52,0 L-36,-40 L52,-40 L64,0 L48,30 L-52,30Z" fill="#3b4250" stroke={K} strokeWidth={6} /><path d="M-52,0 L-36,-40 L52,-40 L64,0Z" fill="#8f9bb0" /><path d="M-24,-20 l16,-8 l12,10 l18,-10" stroke="#e9f4f2" strokeWidth={5} fill="none" /></g>)}
            <G o={(_, time) => 0.35 + 0.3 * Math.sin(time * 0.005)} blend><ellipse cx={1180} cy={640} rx={320} ry={120} fill="url(#i-cold)" /></G>
          </G>
        </>
      )}
      <Ripple />
      <path fillRule="evenodd" d="M-10,-10 H1610 V910 H-10Z M800,30 C1260,20 1530,220 1524,450 C1530,690 1240,880 800,872 C350,884 70,680 78,450 C66,230 350,34 800,30Z" fill="#041423" opacity={0.92} />
      <path d="M800,30 C1260,20 1530,220 1524,450 C1530,690 1240,880 800,872 C350,884 70,680 78,450 C66,230 350,34 800,30Z" fill="none" stroke="#dffaff" strokeWidth={12} opacity={0.85} />
    </Frame16x9>
  );
}

/** Someone else's song, drawn off a thread at a time. */
function ChoirVial() {
  return (
    <Frame16x9 bg="#0a0e18">
      <ellipse cx={500} cy={200} rx={1000} ry={620} fill="url(#i-cold)" opacity={0.42} />
      <path d="M-20,690 L1620,650 L1620,900 L-20,900Z" fill="#59657a" stroke={K} strokeWidth={8} /><path d="M-20,690 L1620,650 L1620,680 L-20,720Z" fill="#b9c5d6" />
      <G tf={(_, time) => `translate(${Math.sin(time * 0.05) * 1.6} 0)`}>
        <path d="M660,210 L940,210 L948,600 Q800,690 652,600Z" fill="#1a2436" stroke="#dfeaf8" strokeWidth={9} opacity={0.92} />
        <clipPath id="vial"><path d="M668,214 L932,214 L940,596 Q800,680 660,596Z" /></clipPath>
        <g clipPath="url(#vial)">
          <G tf={(t) => `translate(0 ${300 - ramp(t, 300, 4200, 'linear') * 300})`}><path d="M600,310 Q800,280 1000,310 L1000,1000 L600,1000Z" fill="#8fa6c8" /><path d="M600,310 Q800,280 1000,310 L1000,340 Q800,312 600,340Z" fill="#f4fbff" /></G>
          <G blend o={(_, time) => 0.55 + 0.2 * Math.sin(time * 0.004)}><ellipse cx={800} cy={520} rx={260} ry={240} fill="url(#i-cold)" /></G>
          {/* Silver, not red: it hums, in five gold threads. */}
          {[0, 1, 2, 3, 4].map((i) => <G key={i} blend o={(t, time) => ramp(t, 1000 + i * 200, 700) * (0.55 + 0.45 * Math.sin(time * 0.006 + i * 1.3))}><path d={`M${690 + i * 54},640 C${650 + i * 60},540 ${760 + i * 36},470 ${700 + i * 50},350`} stroke="#ffe6a6" strokeWidth={7} fill="none" /></G>)}
        </g>
        <path d="M640,186 L960,186 L960,232 L640,232Z" fill="#b99a58" stroke={K} strokeWidth={8} /><path d="M692,270 L704,560" stroke="#fff" strokeWidth={13} opacity={0.4} strokeLinecap="round" />
        <path d="M700,470 L900,470 L900,560 L700,560Z" fill="#eef2f8" stroke={K} strokeWidth={6} /><text x={800} y={532} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#1c2436">LIRA</text>
        {/* The line comes down from out of frame. */}
        <path d="M800,190 C800,60 1040,120 1180,-30" stroke="#dfeaf8" strokeWidth={22} fill="none" opacity={0.6} /><path d="M800,190 C800,60 1040,120 1180,-30" stroke="#c9dcf6" strokeWidth={11} fill="none" />
        <G tf={(t) => { const k = (t * 0.0011) % 1; return `translate(${1180 - k * 380} ${-30 + k * 170 + Math.sin(k * Math.PI) * 50})`; }} blend><circle r={52} fill="url(#i-gold)" /></G>
      </G>
      {/* The ribbon she still ties her hair with, on the steel beside it. */}
      <path d="M210,760 C250,700 330,720 350,770 C420,700 480,730 470,790 C430,820 380,800 350,776 C320,820 240,830 210,760Z" fill="#7f9c74" stroke={K} strokeWidth={7} />
    </Frame16x9>
  );
}

/** LAMIG-SALAG: the heat is taken out of the spear, and the spear forgets how to be steel. */
function ThermalShock() {
  const drink = 260;
  const hit = 1500;
  const shards = Array.from({ length: 26 }, (_, i) => { const r = rng(700 + i); return { x: 520 + r() * 620, y: 330 + r() * 210, vx: (r() - 0.35) * 900, vy: (r() - 0.55) * 900, a: (r() - 0.5) * 700, s: 0.6 + r() * 1.6 }; });
  return (
    <Frame16x9 bg="#0b0713">
      <G o={(t) => 0.9 * (1 - ramp(t, drink + 300, 700))}><ellipse cx={1200} cy={420} rx={1100} ry={620} fill="url(#i-heat)" /></G>
      <G o={(t) => 0.9 * ramp(t, drink + 300, 700)}><ellipse cx={700} cy={450} rx={1100} ry={640} fill="url(#i-cold)" /></G>
      <G o={(t) => (t < hit ? 1 : 0)} tf={(t) => `translate(${t < hit ? Math.sin(t * 0.13) * 3 : 0} 0)`}>
        <path d="M1700,380 L1180,392 L1180,498 L1700,510Z" fill="#5a2e1c" stroke={K} strokeWidth={10} /><path d="M1180,340 L1120,300 L1040,330 L1000,390 L420,445 L1000,500 L1040,560 L1120,590 L1180,550Z" fill="#6b7080" stroke={K} strokeWidth={11} strokeLinejoin="round" />
        <G o={(t) => 1 - ramp(t, drink, 900)}><path d="M1180,340 L1120,300 L1040,330 L1000,390 L420,445 L1000,500 L1040,560 L1120,590 L1180,550Z" fill="#ff8a2c" /><path d="M1140,400 L1000,420 L520,445 L1000,470 L1140,490Z" fill="#fff0b8" /></G>
        <G o={(t) => ramp(t, drink + 500, 600)}><path d="M1180,340 L1120,300 L1040,330 L1000,390 L420,445 L1000,500 L1040,560 L1120,590 L1180,550Z" fill="#cfeeff" /><path d="M1100,330 L1060,420 L980,400 L900,450 L800,430 L700,452 M1060,420 L1090,520 M900,450 L940,488" stroke="#fff" strokeWidth={6} fill="none" /></G>
        {/* A smith's eye: where the hot and the cold disagree. */}
        <G tf={(t) => { const k = ramp(t, 900, 420, 'snap'); return `translate(960 445) scale(${2.6 - k * 1.6}) rotate(${(1 - k) * 90})`; }} o={(t) => ramp(t, 900, 160)}><circle r={82} fill="none" stroke="#ffc83e" strokeWidth={7} strokeDasharray="74 55" /><path d="M0,-122 L0,-90 M0,122 L0,90 M-122,0 L-90,0 M122,0 L90,0" stroke="#ffc83e" strokeWidth={8} /></G>
        <G o={(_, time) => 0.6 + 0.4 * Math.sin(time * 0.03)} blend><circle cx={960} cy={445} r={90} fill="url(#i-ember)" /></G>
      </G>
      {/* Heat, leaving, into the hollow of the blade. */}
      {[0, 1, 2, 3, 4, 5].map((i) => <G key={i} blend o={(t) => (t < drink ? 0 : 1 - ramp(t, drink + 800, 400))}><G tf={(t) => `translate(${-((t * 0.9 + i * 130) % 620)} ${(i - 2.5) * 22})`}><path d="M1040,445 q-60,-30 -130,0 q70,30 130,0Z" fill="#ffb347" /></G></G>)}
      <G tf={(t) => { const k = ramp(t, hit - 150, 150, 'snap'); return `translate(${360 + k * 420} ${1010 - k * 360}) rotate(${-206 + k * 22}) scale(2.5)`; }}><BagaTalim /><G o={(t) => ramp(t, drink, 400) * (1 - ramp(t, drink + 700, 500))}><path d="M-6,52 L6,52 L8,236 L0,262 L-8,236Z" fill="#ffd676" /></G><G o={(t) => 0.5 * ramp(t, drink + 700, 500)}><path fillRule="evenodd" d={BLADE_PATH} fill="#d9f4ff" /></G></G>
      {shards.map((s, i) => <G key={i} o={(t) => (t < hit ? 0 : 1 - ramp(t, hit + 1300, 500))} tf={(t) => { const k = Math.max(0, t - hit) / 1300; return `translate(${s.x + s.vx * k} ${s.y + s.vy * k + 420 * k * k}) rotate(${s.a * k}) scale(${s.s})`; }}><path d="M-46,-14 L6,-32 L52,-4 L14,26 L-30,20Z" fill={i % 3 ? '#cfeeff' : '#8f9bb0'} stroke="#5f97ba" strokeWidth={4} /><path d="M-46,-14 L6,-32 L12,-4Z" fill="#fff" /></G>)}
      <G o={(t) => (t < hit ? 0 : 1 - ramp(t, hit, 420))} blend><circle cx={930} cy={445} r={780} fill="url(#i-cold)" /><path d="M930,-60 L952,423 L1500,445 L952,467 L930,960 L908,467 L360,445 L908,423Z" fill="#f2fcff" /></G>
      <G o={(t) => (t > hit + 200 && t < hit + 1500 ? 1 : 0)}><G tf={(t) => { const k = ramp(t, hit + 200, 900); return `translate(930 445) scale(${0.3 + k * 1.7})`; }} o={(t) => 1 - ramp(t, hit + 300, 900)}><circle r={420} fill="none" stroke="#dff6ff" strokeWidth={9} /></G></G>
    </Frame16x9>
  );
}

/** Down the length of a Bakal-Patay quarrel, at somebody's daughter. */
function BoltSight() {
  return (
    <Frame16x9 bg="#ecd3a2">
      <G tf={(t, time) => `translate(${Math.sin(time * 0.0017) * 16} ${Math.sin(time * 0.0023) * 11}) translate(800 420) scale(${1 + ramp(t, 200, 1600, 'inOut') * 0.24}) translate(-800 -420)`}>
        <rect x={-200} y={-200} width={2000} height={1300} fill="#e6cda2" />
        <path d="M-200,-200 L1800,-200 L1800,60 Q1700,150 1600,60 Q1500,150 1400,60 Q1300,150 1200,60 Q1100,150 1000,60 Q900,150 800,60 Q700,150 600,60 Q500,150 400,60 Q300,150 200,60 Q100,150 0,60 Q-100,150 -200,60Z" fill="#a4202c" stroke="#5f0c16" strokeWidth={6} />
        {[200, 1360].map((x) => <path key={x} d={`M${x - 34},60 L${x + 34},60 L${x + 34},700 L${x - 34},700Z`} fill="#f7e8c8" stroke="#b98f6a" strokeWidth={6} />)}
        <path d="M-200,640 L1800,640 L1800,1100 L-200,1100Z" fill="#c9a57c" stroke="#8e6546" strokeWidth={8} />
        {/* Mayari, looking the other way. */}
        <g transform="translate(800 420)"><path d="M-120,230 C-110,110 -70,60 -40,40 L40,40 C70,60 110,110 120,230Z" fill="#2b2f78" stroke={K} strokeWidth={6} /><path d="M-66,60 C-90,-60 -60,-130 0,-134 C60,-130 90,-60 66,60 L84,190 L40,120 L-40,120 L-84,190Z" fill="#1f2862" stroke={K} strokeWidth={6} /><path d="M-52,-46 C-54,-104 54,-104 52,-46 C50,8 26,40 4,48 C-22,42 -50,8 -52,-46Z" fill="#d9ac8a" stroke={K} strokeWidth={5} /><path d="M20,-90 C62,-70 54,16 4,48 C26,40 50,8 52,-46Z" fill="#a87c62" /><path d="M-44,-26 q13,-11 27,-1 M10,-27 q14,-10 27,1" stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={-30} cy={-17} rx={7} ry={9} fill="#6d70a8" /><ellipse cx={24} cy={-17} rx={7} ry={9} fill="#6d70a8" /><path d="M-3,-4 l-5,13 l7,2 M-12,25 q12,6 24,-1" stroke="#7a4a3c" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M-58,-20 C-66,-120 64,-122 58,-20 C50,-54 34,-68 12,-74 C2,-56 -26,-50 -44,-50 C-52,-42 -56,-32 -58,-20Z" fill="#1f2862" stroke={K} strokeWidth={5} /><path d="M36,-120 a22,22 0 1 0 20,34 a26,26 0 0 1 -20,-34Z" fill="#dfe6f2" stroke={K} strokeWidth={3} /></g>
      </G>
      {/* The weapon, soft-edged and too close. */}
      <path d="M720,900 L770,560 L830,560 L880,900Z" fill="#2a1f1c" stroke={K} strokeWidth={8} /><path d="M786,900 L794,470 L806,470 L814,900Z" fill="#aeb8ca" /><path d="M772,500 L800,404 L828,500 L800,484Z" fill="#59616f" stroke={K} strokeWidth={6} />
      <path d="M-40,760 Q400,620 760,640 L760,684 Q400,680 -40,830Z M1640,760 Q1200,620 840,640 L840,684 Q1200,680 1640,830Z" fill="#59616f" stroke={K} strokeWidth={9} />
      <G o={(t) => ramp(t, 500, 300) * 0.9}><circle cx={800} cy={404} r={44} fill="none" stroke="#c4231f" strokeWidth={5} strokeDasharray="30 16" /></G>
      <path fillRule="evenodd" d="M-10,-10 H1610 V910 H-10Z M800,-60 C1240,-60 1500,180 1500,450 C1500,740 1240,960 800,960 C360,960 100,740 100,450 C100,180 360,-60 800,-60Z" fill="#0a0709" opacity={0.86} />
    </Frame16x9>
  );
}

/** One arrow, meeting another, over forty thousand people. */
function BoltSplit() {
  const at = 760;
  const lines = Array.from({ length: 44 }, (_, i) => { const r = rng(810 + i); return { y: r() * 900, l: 300 + r() * 900, x: r() * 1600, w: 2 + r() * 5 }; });
  return (
    <Frame16x9 bg="#4d9ac4">
      <circle cx={1180} cy={160} r={900} fill="url(#i-gold)" opacity={0.85} />
      <G tf={(t) => `translate(${-(t * 1.4) % 700} 0)`}>{lines.map((l, i) => <rect key={i} x={l.x} y={l.y} width={l.l} height={l.w} fill="#fff" opacity={0.4} />)}</G>
      <G tf={(t) => { const k = ramp(t, 0, at, 'linear'); const d = Math.max(0, t - at); return `translate(${1500 - k * 640 + d * 0.16} ${250 + k * 190 + d * 0.62}) rotate(${163.5 + d * 0.21})`; }}>
        <path d="M-520,-17 L-10,-17 L-10,17 L-520,17Z" fill="#59616f" stroke={K} strokeWidth={8} /><path d="M-520,-17 L-10,-17 L-10,-6 L-520,-6Z" fill="#aeb8ca" /><path d="M-20,-46 L110,0 L-20,46 L6,0Z" fill="#8f9bb0" stroke={K} strokeWidth={8} /><path d="M-500,0 L-600,-60 L-560,0 L-600,60Z" fill="#2c313c" stroke={K} strokeWidth={7} />
      </G>
      <G o={(t) => (t < at + 30 ? 1 : 0)} tf={(t) => { const k = ramp(t, 0, at, 'linear'); return `translate(${-420 + k * 1210} ${760 - k * 300}) rotate(-13.9)`; }}>
        <path d="M-560,-10 L0,-10 L0,10 L-560,10Z" fill="#5c3b28" stroke={K} strokeWidth={6} /><path d="M-14,-36 L96,0 L-14,36 L12,0Z" fill="#8ff0dc" stroke={K} strokeWidth={7} /><path d="M-540,0 L-650,-56 L-600,0 L-650,56Z" fill="#e6f7ff" stroke={K} strokeWidth={6} />
        <G blend o={(_, time) => 0.6 + 0.3 * Math.sin(time * 0.02)}><path d="M80,0 C-60,-90 -300,-110 -760,-60 C-420,-40 -420,40 -760,60 C-300,110 -60,90 80,0Z" fill="#8ff0dc" opacity={0.6} /></G>
      </G>
      <G o={(t) => (t < at ? 0 : 1 - ramp(t, at + 60, 480))} blend><circle cx={856} cy={440} r={760} fill="url(#i-gold)" /><path d="M856,-80 L880,414 L1500,440 L880,466 L856,960 L832,466 L200,440 L832,414Z" fill="#fff" /></G>
      {Array.from({ length: 24 }, (_, i) => { const a = i * 2.39; return <G key={i} o={(t) => (t < at ? 0 : 1 - ramp(t, at + 500, 500))} tf={(t) => { const k = Math.max(0, t - at) / 900; return `translate(${856 + Math.cos(a) * k * (380 + (i % 5) * 110)} ${440 + Math.sin(a) * k * (260 + (i % 4) * 90) + k * k * 240}) rotate(${a * 57 + k * 500})`; }}><path d={i % 2 ? 'M-46,-5 L40,-8 L46,3 L-40,8Z' : 'M-16,-12 L14,-16 L22,8 L-8,14Z'} fill={i % 2 ? '#5c3b28' : '#aeb8ca'} stroke={K} strokeWidth={4} /></G>; })}
    </Frame16x9>
  );
}

/** Fire, water, wind and the dark between them, on one point. */
function FourWay() {
  const at = 1900;
  const beam = (i: number, x: number, y: number, body: string, core: string) => {
    const d = `M${x},${y} Q${(x + 800) / 2 + (y > 450 ? -70 : 70)},${(y + 450) / 2 + (x > 800 ? 60 : -60)} 800,450`;
    return <g key={i}><Draw at={160 + i * 330} dur={360} stroke={body} strokeWidth={120} d={d} /><Draw at={190 + i * 330} dur={360} stroke={core} strokeWidth={44} d={d} /><Draw at={210 + i * 330} dur={360} stroke="#fff" strokeWidth={13} d={d} /></g>;
  };
  return (
    <Frame16x9 bg="#0a0608">
      <circle cx={800} cy={450} r={900} fill="url(#i-gold)" opacity={0.36} />
      {Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2; return <path key={i} d={`M${800 + Math.cos(a) * 330},${450 + Math.sin(a) * 300} L${800 + Math.cos(a + 0.12) * 1200},${450 + Math.sin(a + 0.12) * 1100} L${800 + Math.cos(a + 0.3) * 1200},${450 + Math.sin(a + 0.3) * 1100}Z`} fill={i % 2 ? '#2e2429' : '#46383c'} stroke={K} strokeWidth={8} />; })}
      <G tf={(t) => `translate(800 450) scale(${1 + 0.04 * Math.sin(t * 0.02) + ramp(t, 1400, 500, 'inOut') * 0.12}) translate(-800 -450)`} o={(t) => (t < at ? 1 : 0)}>
        <circle cx={800} cy={450} r={300} fill="#1a0d08" stroke="#8a5f22" strokeWidth={48} /><circle cx={800} cy={450} r={322} fill="none" stroke="#e0a848" strokeWidth={11} /><circle cx={800} cy={450} r={238} fill="#ffc24a" /><circle cx={800} cy={450} r={160} fill="#fff3c0" />
      </G>
      <G o={(t) => (t < at + 80 ? 1 : 1 - ramp(t, at + 80, 260))}>{beam(0, -80, 120, '#c8241a', '#ff9a3c')}{beam(1, 1680, 120, '#1d6bb0', '#8fe2ff')}{beam(2, 1680, 820, '#2f9a86', '#a9ffe6')}</G>
      {/* The last stroke has no light of its own. */}
      <G o={(t) => ramp(t, 1240, 80) * (1 - ramp(t, at + 400, 400))} tf={(t) => { const k = ramp(t, 1240, 640, 'snap'); return `translate(${260 + k * 470} ${1120 - k * 540}) rotate(${-140 + k * 2}) scale(2.3)`; }}>{PROPS.bagaEclipse?.art}</G>
      {['M800,450 L700,330 L720,230 L640,130', 'M800,450 L930,350 L1010,360 L1090,240', 'M800,450 L900,560 L880,660 L960,770', 'M800,450 L660,520 L600,630 L500,650', 'M800,450 L800,300 L850,200'].map((d, i) => <g key={d}><Draw at={1560 + i * 40} dur={260} stroke="#1a0d08" strokeWidth={24} d={d} /><Draw at={1560 + i * 40} dur={260} stroke="#fff" strokeWidth={9} d={d} /></g>)}
      {Array.from({ length: 30 }, (_, i) => { const r = rng(900 + i); const a = r() * 6.28; const d = 500 + r() * 900; return <G key={i} o={(t) => (t < at ? 0 : 1)} tf={(t) => { const k = Math.max(0, t - at) / 1200; return `translate(${800 + Math.cos(a) * (120 + d * k)} ${450 + Math.sin(a) * (100 + d * k) + 200 * k * k}) rotate(${a * 57 + k * 400}) scale(${0.8 + r() * 1.4})`; }}><path d="M-46,-18 L10,-38 L54,0 L8,30 L-34,24Z" fill={i % 3 ? '#4a3a3e' : '#ffd676'} stroke={K} strokeWidth={5} /></G>; })}
      <G o={(t) => (t < at ? 0 : 1 - ramp(t, at + 260, 800))} blend><circle cx={800} cy={450} r={1100} fill="url(#i-gold)" /><circle cx={800} cy={450} r={700} fill="url(#i-gold)" /></G>
    </Frame16x9>
  );
}

/** Her handwriting, rain on the paper, and a seal the green of her ribbon. */
function LiraLetter() {
  return (
    <Frame16x9 bg="#0c121e">
      <ellipse cx={1100} cy={160} rx={1100} ry={620} fill="url(#i-cold)" opacity={0.5} />
      <G tf={(t, time) => `translate(${Math.sin(time * 0.0014) * 6} ${Math.sin(time * 0.002) * 5}) translate(800 450) scale(${1 + t * 0.000022}) rotate(-5) translate(-800 -450)`}>
        <path d="M360,200 L1240,200 L1240,700 L360,700Z" fill="#efe4ca" stroke={K} strokeWidth={9} /><path d="M360,200 L800,470 L1240,200" fill="#e2d4b2" stroke="#a89670" strokeWidth={6} /><path d="M360,700 L700,410 M1240,700 L900,410" stroke="#c9b88f" strokeWidth={5} />
        <Written id="letter-a" x={520} y={610} size={62} at={500} dur={1500} rot={-1}>Para kay Kuya</Written>
        {/* The wax is green, and the thumbprint in it is small. */}
        <path d="M724,420 C716,360 780,340 812,350 C870,340 900,390 884,432 C896,480 840,512 800,498 C750,512 712,470 724,420Z" fill="#4f7a48" stroke={K} strokeWidth={7} /><path d="M770,430 q30,-46 62,0 M762,446 q38,-62 78,0 M780,452 q20,-28 42,0" stroke="#a9cf9c" strokeWidth={5} fill="none" />
        {[[430, 260], [1130, 330], [480, 520], [1160, 610], [980, 250]].map(([x, y], i) => <G key={x} o={(t) => ramp(t, 400 + i * 620, 200) * 0.7}><ellipse cx={x} cy={y} rx={26} ry={21} fill="#c4b48c" /><path d={`M${x - 12},${y - 8} q8,-8 18,-4`} stroke="#fff" strokeWidth={4} fill="none" /></G>)}
      </G>
      {/* A white glove holds it out. There is a scar where the glove ends. */}
      <path d="M1700,560 L1330,560 C1240,540 1160,560 1130,600 C1110,640 1160,660 1230,650 C1180,690 1190,730 1250,730 C1290,790 1400,800 1700,790Z" fill="#dfe5ef" stroke={K} strokeWidth={10} /><path d="M1250,730 C1290,790 1400,800 1700,790 L1700,700 C1500,720 1360,720 1250,730Z" fill="#8f9bb0" /><path d="M1230,650 Q1300,640 1350,610 M1250,730 Q1310,714 1360,680" stroke={K} strokeWidth={7} fill="none" />
      {Array.from({ length: 26 }, (_, i) => <G key={i} tf={(_, time) => { const k = ((time * 0.0013 + i * 0.137) % 1); return `translate(${((i * 173) % 1700) - k * 120} ${-120 + k * 1140})`; }}><path d="M0,0 L-12,92" stroke="#c9dcf6" strokeWidth={3} opacity={0.5} /></G>)}
      <G o={(t) => clamp(1 - Math.abs(t - 2600) / 120) * 0.5}><rect width={1600} height={900} fill="#dfeaff" /></G>
    </Frame16x9>
  );
}

/** Stolen from the architects' tower: the city everybody knows, and the half of it nobody draws. */
function Blueprint() {
  const pipes = ['M560,372 C520,520 610,560 730,600', 'M690,372 C670,470 700,520 760,566', 'M800,372 L800,540', 'M910,372 C930,470 900,520 840,566', 'M1040,372 C1080,520 990,560 870,600'];
  const deep = ['M800,740 L800,1010', 'M690,700 C600,800 540,860 440,1010', 'M910,700 C1000,800 1060,860 1160,1010', 'M660,650 C520,690 400,760 220,1010', 'M940,650 C1080,690 1200,760 1380,1010'];
  return (
    <Frame16x9 bg="#0a1d30">
      <circle cx={800} cy={300} r={1000} fill="url(#i-cold)" opacity={0.6} />
      <G tf={(t, time) => `translate(${Math.sin(time * 0.0013) * 5} ${Math.sin(time * 0.0019) * 4 - ramp(t, 2300, 2200, 'inOut') * 190}) translate(800 450) scale(${1.02 + ramp(t, 2300, 2200, 'inOut') * 0.2}) rotate(-1.6) translate(-800 -450)`}>
        <path d="M150,20 L1440,-10 L1476,930 L1500,1180 L110,1190 L128,560Z" fill="#e8d7ae" stroke={K} strokeWidth={10} />
        <path d="M150,20 L1440,-10 L1446,40 L156,72Z M128,560 L1470,540 L1470,562 L128,584Z" fill="#c9b583" opacity={0.7} />
        <path d="M1300,-6 L1440,-10 L1452,150Z" fill="#fbf0cf" stroke={K} strokeWidth={6} />
        {/* Above the line: spires, for visitors. */}
        <g fill="#f3e6c2" stroke="#2b3a5c" strokeWidth={6} strokeLinejoin="round"><path d="M430,340 L470,340 L470,230 L500,170 L530,230 L530,340 L600,340 L600,180 L640,96 L680,180 L680,340 L740,340 L740,130 L800,36 L860,130 L860,340 L920,340 L920,180 L960,96 L1000,180 L1000,340 L1070,340 L1070,230 L1100,170 L1130,230 L1130,340 L1180,340" /><path d="M380,340 L1220,340 C1180,420 1060,440 980,470 L620,470 C540,440 420,420 380,340Z" fill="#dcc896" /></g>
        <path d="M320,340 H1290" stroke="#2b3a5c" strokeWidth={4} strokeDasharray="26 12" />
        {/* Below it: what the towers are actually standing on. */}
        {pipes.map((d, i) => <Draw key={d} at={900 + i * 130} dur={700} stroke="#a8321f" strokeWidth={12} d={d} />)}
        <G o={(t) => ramp(t, 1700, 600)} tf={(t) => `rotate(${t * 0.004} 800 650)`}>
          <circle cx={800} cy={650} r={132} fill="none" stroke="#2b3a5c" strokeWidth={9} /><circle cx={800} cy={650} r={96} fill="none" stroke="#2b3a5c" strokeWidth={5} strokeDasharray="18 9" /><circle cx={800} cy={650} r={34} fill="#a8321f" stroke="#2b3a5c" strokeWidth={6} />
          {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; const x = 800 + Math.cos(a) * 114; const y = 650 + Math.sin(a) * 114; return <circle key={i} cx={x} cy={y} r={25} fill={i === 0 ? '#e8d7ae' : '#2b3a5c'} stroke="#2b3a5c" strokeWidth={6} strokeDasharray={i === 0 ? '9 7' : undefined} />; })}
        </G>
        {deep.map((d, i) => <Draw key={d} at={2700 + i * 160} dur={1100} stroke="#a8321f" strokeWidth={16} d={d} />)}
        <G blend o={(t, time) => ramp(t, 3400, 800) * (0.5 + 0.2 * Math.sin(time * 0.005))}><circle cx={800} cy={650} r={330} fill="url(#i-ember)" /></G>
        <Written id="bp-a" x={960} y={560} size={34} at={4200} dur={900} rot={-3}>Ika-anim: wala pa</Written>
        <Written id="bp-b" x={250} y={690} size={38} at={5200} dur={900} rot={2}>Saan napupunta?</Written>
      </G>
      {/* Drops off his hair, on somebody's life's work. */}
      {[[420, 250], [1180, 420], [620, 610]].map(([x, y], i) => <G key={x} o={(t) => ramp(t, 600 + i * 900, 160) * 0.55}><ellipse cx={x} cy={y} rx={34} ry={27} fill="#b9a470" /><path d={`M${x - 14},${y - 10} q10,-9 22,-4`} stroke="#fff" strokeWidth={4} fill="none" /></G>)}
      <path d="M-40,960 C120,760 220,700 330,720 C380,730 380,780 320,800 C400,790 420,840 350,860 C390,870 390,920 330,960Z" fill="#c08a62" stroke={K} strokeWidth={9} /><path d="M1640,960 C1500,760 1400,690 1290,716 C1240,730 1244,780 1300,796 C1220,790 1206,840 1276,860 C1236,870 1240,920 1300,960Z" fill="#c08a62" stroke={K} strokeWidth={9} />
    </Frame16x9>
  );
}

type Arc2Id = Extract<InsertId, 'blueprint' | 'memory-notes' | 'ring-snatch' | 'flame-drink' | 'tide-mirror' | 'choir-vial' | 'thermal-shock' | 'bolt-sight' | 'bolt-split' | 'four-way' | 'lira-letter'>;
export const arc2Insert = (spec: InsertSpec): Record<Arc2Id, ReactElement> => ({
  blueprint: <Blueprint />, 'memory-notes': <MemoryNotes spec={spec} />, 'ring-snatch': <RingSnatch />, 'flame-drink': <FlameDrink />, 'tide-mirror': <TideMirror spec={spec} />, 'choir-vial': <ChoirVial />,
  'thermal-shock': <ThermalShock />, 'bolt-sight': <BoltSight />, 'bolt-split': <BoltSplit />, 'four-way': <FourWay />, 'lira-letter': <LiraLetter />,
});
