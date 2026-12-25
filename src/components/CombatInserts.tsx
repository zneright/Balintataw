import { useRef, type ReactElement } from 'react';
import type { CharacterId, InsertId, InsertSpec } from '../types/episode';
import { useFrame } from '../engine/context';
import { ramp, rng } from '../engine/math';
import { sliver } from '../rigs/marks';
import { Draw, Frame16x9, G, flicker } from './insertKit';

/** Close-ups that belong to the fights. */
const K = '#0a0607';
const BOOTS: Partial<Record<CharacterId, { leather: string; dark: string; wrap: string; light: string }>> = {
  kaelen: { leather: '#3d3437', dark: '#201a1d', wrap: '#8c2430', light: '#a9dcff' },
  soren: { leather: '#c3cddd', dark: '#7a879c', wrap: '#59616f', light: '#cfe4ff' },
};

/** The heel plants, the ankle turns, and the floor remembers it as an arc. */
function Footwork({ spec }: { spec: InsertSpec }) {
  const c = BOOTS[spec.who ?? 'kaelen'] ?? BOOTS.kaelen!;
  const at = spec.snapAt ?? 400;
  const boot = (
    <g>
      <path d="M-86,-560 L84,-560 L78,-210 Q170,-190 290,-110 Q330,-70 322,-20 L-96,-20 Q-112,-120 -84,-230Z" fill={c.leather} stroke={K} strokeWidth={11} strokeLinejoin="round" />
      <path d="M20,-560 L84,-560 L78,-210 Q170,-190 290,-110 Q330,-70 322,-20 L120,-20 Q60,-150 20,-240Z" fill={c.dark} />
      <path d="M-98,-20 L324,-20 L326,14 L-100,14Z" fill="#0c0809" stroke={K} strokeWidth={7} />
      {[-500, -430, -360, -290].map((y) => <path key={y} d={`M-88,${y} L84,${y + 34} L82,${y + 62} L-88,${y + 28}Z`} fill={c.wrap} stroke={K} strokeWidth={6} />)}
      <path d="M-76,-200 Q60,-170 190,-150 M-84,-120 Q80,-96 250,-88" stroke={K} strokeWidth={5} fill="none" opacity={0.6} />
    </g>
  );
  return (
    <Frame16x9 bg="#0b0910">
      <path d="M0,500 L1600,440 L1600,900 L0,900Z" fill="#1c1720" />
      <path d="M0,620 L1600,560 M0,780 L1600,730 M260,490 L60,900 M700,474 L640,900 M1130,458 L1240,900" stroke="#0a080c" strokeWidth={8} />
      <G o={(_, t) => 0.5 * flicker(t)} blend><ellipse cx={1500} cy={300} rx={900} ry={600} fill="url(#i-heat)" /></G>
      <g transform="translate(120 -40) scale(.88)">
      {/* Back foot drags. */}
      <G tf={(t) => `translate(${1180 - ramp(t, at - 120, 320, 'snap') * 120} 760) rotate(${-12 - ramp(t, at, 200) * 8})`}><g transform="scale(-.82 .82)">{boot}</g></G>
      {/* The turn, drawn on the stone. */}
      <G o={(t) => ramp(t, at, 90) * (1 - ramp(t, at + 260, 420) * 0.6)} blend>
        <path d="M250,830 C420,940 900,940 1080,790 C900,880 460,890 250,830Z" fill={c.light} opacity={0.9} />
        <path d="M330,860 C520,930 860,925 1010,830" fill="none" stroke="#fff" strokeWidth={5} />
      </G>
      <G tf={(t) => { const k = ramp(t, at, 200, 'snap'); const drop = 1 - ramp(t, 0, at * 0.8, 'inOut'); return `translate(${560 + k * 110} ${800 - drop * 190}) rotate(${-14 * drop + k * 16}) scale(${1 + k * 0.05} 1)`; }}>{boot}</G>
      {Array.from({ length: 12 }, (_, i) => <G key={i} tf={(t) => { const k = ramp(t, at, 520); return `translate(${470 + i * 44 + k * (i - 6) * 46} ${830 - Math.sin(k * Math.PI) * (50 + (i % 4) * 34)}) rotate(${i * 40 + k * 260})`; }} o={(t) => (t > at ? 1 - ramp(t, at + 260, 300) : 0)}><path d="M-13,-7 L11,-9 L15,6 L-7,11Z" fill="#6d626c" stroke={K} strokeWidth={3} /></G>)}
      </g>
    </Frame16x9>
  );
}

/** Cold iron meets a burning edge, and the edge rings wrong. */
function Tongs() {
  const at = 520;
  return (
    <Frame16x9 bg="#150708">
      <G o={(_, t) => 0.8 * flicker(t)}><ellipse cx={1250} cy={420} rx={1000} ry={640} fill="url(#i-heat)" /></G>
      <G tf={(t) => { const k = ramp(t, at, 260, 'snap'); return `translate(${1700 - ramp(t, 0, at, 'inOut') * 620 + k * 90} ${120 + ramp(t, 0, at, 'inOut') * 250 - k * 150}) rotate(${28 - ramp(t, 0, at) * 10 + k * 34})`; }}>
        <path d="M-760,120 C-420,90 60,-20 460,-60 L460,70 C60,130 -420,170 -760,120Z" fill="#c4361a" stroke="#4a0d06" strokeWidth={14} /><path d="M-740,120 C-420,102 60,20 460,-20 L460,40 C60,96 -420,150 -740,120Z" fill="#ffb347" /><path d="M-700,120 C-420,112 60,46 460,8" stroke="#fff4c4" strokeWidth={16} fill="none" />
        {/* The flaw answers, near the guard. */}
        <G o={(t) => ramp(t, at, 60) * (0.55 + 0.45 * Math.sin(t * 0.06))}><path d="M330,-40 L346,-6 L330,20 L352,54 L340,82" fill="none" stroke="#fff" strokeWidth={9} /><path d="M330,-40 L346,-6 L330,20 L352,54 L340,82" fill="none" stroke="#ff7a1e" strokeWidth={3} /></G>
        <path d="M455,-150 L520,-150 L520,170 L455,170Z" fill="#c98a34" stroke={K} strokeWidth={11} />
      </G>
      <G tf={(t) => { const a = ramp(t, 0, at, 'linear'); const k = ramp(t, at, 700, 'out'); return `translate(${-260 + a * 960 - k * 260} ${760 - a * 300 - k * 260}) rotate(${a * 700 - k * 500})`; }}>
        <g stroke={K} strokeWidth={9} strokeLinejoin="round"><path d="M-300,-34 L40,-8 L150,-46 Q210,-60 226,-16 L190,-12 Q170,-28 150,-14 L44,26 L-300,6Z" fill="#6b7080" /><path d="M-300,34 L40,8 L150,46 Q210,60 226,16 L190,12 Q170,28 150,14 L44,-26 L-300,-6Z" fill="#434753" /><circle cx={42} r={19} fill="#9aa2b4" /></g>
      </G>
      <G o={(t) => (t >= at ? 1 - ramp(t, at + 80, 420) : 0)} blend><circle cx={770} cy={440} r={560} fill="url(#i-gold)" /><path d="M770,40 L792,418 L1230,440 L792,462 L770,840 L748,462 L310,440 L748,418Z" fill="#ffe2a0" /></G>
      {Array.from({ length: 26 }, (_, i) => { const a = i * 2.4; return <G key={i} tf={(t) => { const k = ramp(t, at, 620); return `translate(${770 + Math.cos(a) * k * (220 + (i % 5) * 110)} ${440 + Math.sin(a) * k * (170 + (i % 4) * 90) + k * k * 130}) rotate(${(a * 180) / Math.PI})`; }} o={(t) => (t > at ? 1 - ramp(t, at + 250, 420) : 0)}><path d="M-34,0 L20,-4 L34,0 L20,4Z" fill={i % 3 ? '#ffb347' : '#fff3c0'} /></G>; })}
    </Frame16x9>
  );
}

/** Two cuts cross the whole screen: one of fire, one with no light in it at all. */
function XCleave() {
  const cut = (id: string, at: number, x0: number, y0: number, x1: number, y1: number, body: string, edge: string, core: string) => (
    <g>
      <clipPath id={id}><G2 at={at} dir={x1 > x0 ? 1 : -1} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={sliver(x0, y0, x1, y1, 150, 60)} fill={body} /><path d={sliver(x0, y0, x1, y1, 84, 60)} fill={edge} /><path d={sliver(x0, y0, x1, y1, 26, 60)} fill={core} />
      </g>
    </g>
  );
  return (
    <Frame16x9 bg="#050406">
      <G o={(t) => 0.8 * ramp(t, 120, 200)}><ellipse cx={1000} cy={450} rx={900} ry={600} fill="url(#i-heat)" /></G>
      <G o={(t) => 0.7 * ramp(t, 420, 200)}><ellipse cx={520} cy={500} rx={760} ry={520} fill="url(#i-cold)" opacity={0.5} /></G>
      {/* The beasts, seen only as shapes the light goes around. */}
      <G tf={(t) => `translate(${-ramp(t, 760, 900) * 60} ${ramp(t, 760, 900) * 40})`}><path d="M-60,900 L-20,560 C120,420 260,430 360,520 L520,500 L430,590 L560,640 L400,680 L470,900Z" fill="#08070a" stroke="#223" strokeWidth={5} /></G>
      <G tf={(t) => `translate(${ramp(t, 760, 900) * 60} ${ramp(t, 760, 900) * 40})`}><path d="M1660,900 L1630,520 C1480,370 1330,400 1240,500 L1070,470 L1160,570 L1030,620 L1200,670 L1130,900Z" fill="#08070a" stroke="#322" strokeWidth={5} /></G>
      {cut('xc-fire', 90, -80, 40, 1690, 870, '#b3121a', '#ff6a2a', '#fff2c4')}
      {cut('xc-frost', 400, 1700, -10, -90, 900, '#1a1626', '#050308', '#bfe6ff')}
      <G o={(t) => (t > 700 ? 1 - ramp(t, 760, 700) : 0)} blend><circle cx={800} cy={450} r={760} fill="url(#i-gold)" /><circle cx={800} cy={450} r={300} fill="#fff" opacity={0.8} /></G>
      {Array.from({ length: 34 }, (_, i) => { const r = rng(90 + i); const a = r() * 6.28; const d = 260 + r() * 760; const s = 0.5 + r() * 1.4; return <G key={i} tf={(t) => { const k = ramp(t, 700, 1000); return `translate(${800 + Math.cos(a) * d * k} ${450 + Math.sin(a) * d * 0.7 * k + k * k * 60}) rotate(${a * 57 + k * 200}) scale(${s})`; }} o={(t) => (t > 700 ? 1 : 0)}><path d="M-24,-8 L8,-16 L28,4 L2,14Z" fill={i % 2 ? '#2b2733' : '#ff8a3c'} stroke={K} strokeWidth={3} /></G>; })}
    </Frame16x9>
  );
}
/** Wipe used to draw a cut on along its length. */
const G2 = ({ at, dir }: { at: number; dir: number }) => (
  <Wipe tf={(t) => { const k = ramp(t, at, 170, 'out'); return dir > 0 ? `translate(${-1900 + k * 1900} 0)` : `translate(${1900 - k * 1900} 0)`; }} />
);
function Wipe({ tf }: { tf: (t: number) => string }) {
  const ref = useRef<SVGRectElement>(null);
  useFrame((f) => ref.current?.setAttribute('transform', tf(f.elapsed)));
  return <rect ref={ref} x={-150} y={-150} width={1900} height={1200} />;
}

/** An open hand, a stopped chain, and iron that has never cracked before. */
function ChainCrack() {
  const at = 700;
  const link = (i: number) => <g key={i} transform={`translate(${900 + i * 152} ${418 - i * 26}) rotate(-10)`}><ellipse rx={i % 2 ? 92 : 98} ry={i % 2 ? 20 : 60} fill="none" stroke={K} strokeWidth={48} /><ellipse rx={i % 2 ? 92 : 98} ry={i % 2 ? 20 : 60} fill="none" stroke={i % 2 ? '#6d7688' : '#aab4c6'} strokeWidth={32} /><path d={`M-80,${i % 2 ? -18 : -48} Q0,${i % 2 ? -30 : -78} 80,${i % 2 ? -18 : -48}`} fill="none" stroke="#eef3fb" strokeWidth={6} /></g>;
  return (
    <Frame16x9 bg="#040305">
      <G o={(t) => 0.35 + 0.5 * ramp(t, at, 500)}><circle cx={640} cy={440} r={760} fill="url(#i-gold)" /></G>
      <G tf={(t) => `translate(${t > at ? Math.sin(t * 0.12) * 4 : 0} 0)`}>
        {[5, 4, 3, 2, 1, 0].map(link)}
        {/* Forearm and closed fist, no weapon in it. */}
        <path d="M-60,760 C140,690 300,610 420,540 L560,640 C420,760 180,860 -60,980Z" fill="#b07850" stroke={K} strokeWidth={11} /><path d="M-60,980 C180,860 420,760 560,640 L520,612 C360,740 160,820 -60,890Z" fill="#6f4430" />
        <path d="M400,560 C380,460 440,360 560,330 C700,300 860,330 900,400 C920,470 900,560 820,600 C720,650 520,680 400,560Z" fill="#b07850" stroke={K} strokeWidth={11} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${600 + i * 76},${326 + i * 8} C${590 + i * 78},${250 + i * 12} ${676 + i * 76},${250 + i * 14} ${684 + i * 72},${340 + i * 12} C${694 + i * 66},${430 + i * 10} ${670 + i * 64},${500} ${620 + i * 62},${510} C${590 + i * 62},${500} ${600 + i * 70},${420} ${600 + i * 76},${326 + i * 8}Z`} fill={i % 2 ? '#a56e48' : '#b07850'} stroke={K} strokeWidth={9} />)}
        <path d="M440,540 C520,470 640,500 740,560 C760,600 700,640 640,630 C560,620 480,610 440,540Z" fill="#a56e48" stroke={K} strokeWidth={9} />
      </G>
      {[['M900,360 L940,404 L916,440 L966,486', 0], ['M1010,340 L1040,392 L1084,378 L1100,440', 220], ['M1180,330 L1200,380 L1262,372 L1284,420', 420], ['M1330,280 L1372,330 L1420,316', 600], ['M960,470 L1030,452 L1060,494', 340]].map(([d, o]) => <g key={d as string}><Draw at={at + (o as number)} dur={200} stroke="#fff" strokeWidth={13} d={d as string} /><Draw at={at + (o as number)} dur={200} stroke="#ffb52e" strokeWidth={5} d={d as string} /></g>)}
      <G o={(t) => ramp(t, at, 80) * (0.5 + 0.3 * Math.sin(t * 0.03))} blend><circle cx={930} cy={410} r={330} fill="url(#i-gold)" /></G>
    </Frame16x9>
  );
}

/** Pitch dark, a click, and then nothing in the picture but teeth. */
function DrakeMaw() {
  const at = 560;
  const lunge = (t: number) => ramp(t, at, 420, 'snap');
  const gape = (t: number) => ramp(t, at - 60, 300, 'over');
  const hide = '#6f635e';
  const shade = '#3a312f';
  const bone = '#efe6d6';
  const teeth = (y: number, dir: 1 | -1) => [-300, -230, -160, -92, -30, 30, 92, 160, 230, 300].map((x, i) => {
    const long = (i === 1 || i === 8 ? 176 : 92 + (i % 3) * 18) * dir;
    const up = y + Math.abs(x) * 0.16 * -dir;
    return <path key={x} d={`M${x - 30},${up} Q${x - 6},${up + long * 0.6} ${x * 0.97},${up + long} Q${x + 12},${up + long * 0.5} ${x + 30},${up}Z`} fill={bone} stroke={K} strokeWidth={9} strokeLinejoin="round" />;
  });
  const claw = (s: 1 | -1) => (
    <G tf={(t) => { const k = lunge(t); return `translate(${800 + s * (1240 - 640 * k)} ${900 - 420 * k}) rotate(${s * (40 - 58 * k)}) scale(${s * (0.6 + k * 0.75)} ${0.6 + k * 0.75})`; }}>
      <path d="M-60,560 C-90,300 -80,140 -130,20 C-60,-60 90,-70 150,10 C130,160 150,320 170,560Z" fill={hide} stroke={K} strokeWidth={12} /><path d="M60,560 C60,320 60,180 90,-40 C130,-20 146,-4 150,10 C130,160 150,320 170,560Z" fill={shade} />
      {[-120, -40, 44, 124].map((x, i) => <path key={x} d={`M${x - 34},${10 - (i % 3 ? 34 : 0)} C${x - 60},-110 ${x - 80},-210 ${x - 128},-270 C${x - 40},-240 ${x + 20},-140 ${x + 38},${-(i % 3 ? 34 : 0)}Z`} fill={bone} stroke={K} strokeWidth={9} strokeLinejoin="round" />)}
    </G>
  );
  return (
    <Frame16x9 bg="#030305">
      <G o={(t) => 0.25 + 0.5 * lunge(t)}><ellipse cx={800} cy={450} rx={1000} ry={640} fill="url(#i-cold)" opacity={0.5} /></G>
      {/* First only the heat pits. */}
      <G o={(t) => ramp(t, 60, 200) * (1 - ramp(t, at, 120))}>{[-1, 1].flatMap((s) => [0, 1, 2].map((i) => <ellipse key={`${s}${i}`} cx={800 + s * (54 + i * 24)} cy={452 - i * 11} rx={6} ry={9} fill="#8fe6ff" />))}</G>
      <G tf={(t, time) => { const k = lunge(t); const s = 0.3 + k * 0.86 + Math.max(0, t - at - 420) * 0.0002; return `translate(${800 + Math.sin(time * 0.06) * 5 * k} ${470 + Math.cos(time * 0.071) * 5 * k}) scale(${s})`; }} o={(t) => 0.12 + 0.88 * ramp(t, at - 40, 110)}>
        {/* Frill, neck and the iron on its shoulders behind the skull. */}
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M150,-220 C260,-400 420,-470 600,-500 C520,-400 500,-280 330,-120Z M220,-120 C400,-260 540,-280 700,-270 C580,-180 500,-60 320,0Z" fill="#4a4450" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d="M190,-220 C320,-370 430,-420 540,-450 M270,-110 C420,-200 540,-220 640,-226" stroke="#8fe6ff" strokeWidth={6} fill="none" opacity={0.5} /><path d="M330,60 L560,-30 L640,120 L420,240Z" fill="#4d5463" stroke={K} strokeWidth={12} /><path d="M330,60 L560,-30 L576,0 L346,94Z" fill="#9aa5b9" /></g>)}
        <path d="M-360,-20 C-380,220 -260,420 0,430 C260,420 380,220 360,-20Z" fill={shade} stroke={K} strokeWidth={12} />
        <path d="M-300,-60 C-320,160 -220,330 0,340 C220,330 320,160 300,-60 C200,-160 -200,-160 -300,-60Z" fill="#12060a" />
        <path d="M-210,20 C-190,190 -110,260 0,262 C110,260 190,190 210,20 C120,-60 -120,-60 -210,20Z" fill="#5c1420" /><path d="M-104,80 C-90,190 -40,222 0,222 C40,222 90,190 104,80 C50,30 -50,30 -104,80Z" fill="#1a0509" />
        <G tf={(_, time) => `translate(0 ${Math.sin(time * 0.03) * 8})`}><path d="M-120,330 C-130,210 -60,140 0,136 C60,140 130,210 120,330Z" fill="#b5404a" stroke={K} strokeWidth={8} /><path d="M0,150 L0,320" stroke="#6a1822" strokeWidth={8} /></G>
        <G tf={(t) => `translate(0 ${-250 + gape(t) * 250})`}>
          <path d="M-350,150 C-340,330 -220,470 0,480 C220,470 340,330 350,150 C260,300 130,350 0,350 C-130,350 -260,300 -350,150Z" fill={hide} stroke={K} strokeWidth={12} />
          {teeth(338, -1)}
        </G>
        <G tf={(t) => `translate(0 ${60 - gape(t) * 110})`}>
          <path d="M-370,-10 C-400,-190 -250,-350 -120,-370 C-60,-400 60,-400 120,-370 C250,-350 400,-190 370,-10 C280,-110 140,-130 0,-130 C-140,-130 -280,-110 -370,-10Z" fill={hide} stroke={K} strokeWidth={12} strokeLinejoin="round" />
          <path d="M120,-370 C250,-350 400,-190 370,-10 C320,-66 250,-98 190,-114 C260,-200 220,-300 120,-370Z" fill={shade} />
          <path d="M-250,-240 q60,-50 120,-10 q-30,44 -112,40Z M250,-240 q-60,-50 -120,-10 q30,44 112,40Z" fill={shade} stroke={K} strokeWidth={8} /><path d="M-236,-226 l88,-10 M236,-226 l-88,-10" stroke={K} strokeWidth={6} />
          <path d="M-60,-360 L-30,-190 M60,-360 L30,-190 M-34,-168 q14,-20 28,0 M34,-168 q-14,-20 -28,0" stroke={K} strokeWidth={8} fill="none" />
          {[-1, 1].flatMap((s) => [0, 1, 2].map((i) => <ellipse key={`${s}${i}`} cx={s * (74 + i * 34)} cy={-196 - i * 14} rx={9} ry={14} fill="#8fe6ff" stroke={K} strokeWidth={4} />))}
          {teeth(-116, 1)}
        </G>
        {[-250, 236].map((x, i) => <G key={x} o={(t) => ramp(t, at + 120, 100)}><path d={`M${x},-60 C${x + 10},60 ${x - 12},160 ${x + 6},${250 + i * 40}`} stroke="#cfe6ee" strokeWidth={7} fill="none" opacity={0.7} /></G>)}
      </G>
      {claw(-1)}{claw(1)}
    </Frame16x9>
  );
}

type CombatId = Extract<InsertId, 'footwork' | 'tongs' | 'xcleave' | 'chain-crack' | 'drake-maw'>;
export const combatInsert = (spec: InsertSpec): Record<CombatId, ReactElement> => ({
  footwork: <Footwork spec={spec} />, tongs: <Tongs />, xcleave: <XCleave />, 'chain-crack': <ChainCrack />, 'drake-maw': <DrakeMaw />,
});
