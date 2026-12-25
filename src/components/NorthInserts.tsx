import type { ReactElement } from 'react';
import type { InsertId } from '../types/episode';
import { ramp } from '../engine/math';
import { Draw, Frame16x9, G } from './insertKit';

/** Close-ups of Episode 13: a letter being opened, and a man taking off the thing that made him obey. */
const K = '#0a0607';
const rain = Array.from({ length: 26 }, (_, i) => ({ x: (i * 211) % 1700, y: (i * 137) % 900, l: 60 + (i % 4) * 34, v: 1.5 + (i % 3) * 0.4 }));
const Rain = () => <>{rain.map((r, i) => <G key={i} tf={(_, time) => { const y = (r.y + time * r.v) % 1100; return `translate(${(r.x - y * 0.2).toFixed(1)} ${(y - 120).toFixed(1)})`; }}><path d={`M0,0 L${-r.l * 0.2},${r.l}`} stroke="#d5e4ff" strokeWidth={4} opacity={0.5} strokeLinecap="round" /></G>)}</>;

/** Green wax, his sister's thumbprint in it, and a hand that has to try twice. */
const BREAK = 900;
const LINES = ['M470,330 q30,-26 58,0 t58,0 t58,0 q20,-10 46,0 M740,330 q26,-30 52,0 t52,0 t52,0 M940,330 q30,-24 60,0 t60,0', 'M480,408 q34,-28 64,0 t64,0 M650,408 q28,-24 54,0 t54,0 t54,0 M856,408 q30,-28 58,0 t58,0 t58,0', 'M474,486 q26,-24 50,0 t50,0 t50,0 M668,486 q34,-28 64,0 t64,0 M842,486 q26,-24 50,0 t50,0', 'M486,564 q30,-26 58,0 t58,0 M650,564 q30,-26 60,0 t60,0 t60,0'];
function WaxSeal() {
  const half = (s: number) => (
    <G tf={(t) => { const k = ramp(t, BREAK, 420, 'out'); return `translate(${800 + s * k * 210} ${500 + k * k * 620}) rotate(${s * k * 120})`; }}>
      <path d={s < 0 ? 'M0,-88 C-60,-104 -104,-54 -98,0 C-108,58 -52,104 0,90 L-14,40 L12,10 L-16,-34Z' : 'M0,-88 C58,-108 108,-50 98,4 C106,62 50,100 0,90 L-14,40 L12,10 L-16,-34Z'} fill={s < 0 ? '#6fa860' : '#467a44'} stroke={K} strokeWidth={8} strokeLinejoin="round" />
      <path d={s < 0 ? 'M-20,-54 C-58,-44 -62,30 -22,54 M-34,-26 C-44,-6 -42,14 -32,30' : 'M22,-54 C62,-40 60,34 24,54 M36,-24 C46,-4 42,16 34,30'} stroke="#cfeebc" strokeWidth={7} fill="none" strokeLinecap="round" />
    </G>
  );
  return (
    <Frame16x9 bg="#121a2c">
      <ellipse cx={400} cy={80} rx={1000} ry={520} fill="url(#i-cold)" opacity={0.4} />
      <G tf={(t) => `translate(${Math.sin(t * 0.03) * (t < BREAK + 200 ? 3.4 : 1.6)} ${Math.sin(t * 0.041) * 2.4})`}>
        {/* The sheet, opened. */}
        <G o={(t) => ramp(t, BREAK + 220, 260)} tf={(t) => `translate(0 ${((1 - ramp(t, BREAK + 220, 520, 'out')) * 120).toFixed(1)})`}>
          <path d="M392,120 L1210,96 L1236,742 L1000,766 L410,760Z" fill="#f3e8cd" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M396,330 L1220,316 M402,548 L1230,536" stroke="#c9b68c" strokeWidth={5} /><path d="M1000,766 L1236,742 L1180,650Z" fill="#cdbb92" />
          <path d="M500,212 q24,-34 52,-4 q-30,40 -52,4 M590,206 l0,44 M590,214 q44,-22 40,34 M676,222 q26,-18 44,10 q-24,28 -44,-10" stroke="#3c5a34" strokeWidth={9} fill="none" strokeLinecap="round" />
          {LINES.map((d, i) => <Draw key={i} d={d} at={BREAK + 480 + i * 420} dur={520} stroke="#2b2430" strokeWidth={8} />)}
          <Draw d="M960,640 c30,-60 70,-50 60,0 c30,-50 70,-40 60,10 c20,-20 40,-20 60,-4" at={BREAK + 2300} dur={500} stroke="#3c5a34" strokeWidth={9} />
          {[[640, 440, 46], [930, 540, 34], [1090, 250, 28]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.8} fill="#8a9a9c" opacity={0.42} />)}
        </G>
        {/* The packet, still shut. */}
        <G o={(t) => 1 - ramp(t, BREAK + 160, 220)}><path d="M330,210 L1270,190 L1290,760 L320,776Z" fill="#e6d8b6" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M330,210 L800,520 L1270,190" fill="#f5ebd2" stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M320,776 L690,452 M1290,760 L912,444" stroke="#a8956a" strokeWidth={6} /></G>
        {half(-1)}{half(1)}
        {/* His thumbs: linen, ink, and a smith's nails. */}
        {[-1, 1].map((s) => <G key={s} tf={(t) => `translate(${800 + s * (250 - 96 * ramp(t, 200, 500, 'inOut') + 150 * ramp(t, BREAK, 460, 'out'))} 640) scale(${s} 1)`}><path d="M-120,60 C-150,-20 -90,-60 -30,-30 C60,0 180,30 420,120 L460,420 L60,420 C10,260 -80,170 -120,60Z" fill="#b57a56" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M-112,42 C-124,0 -84,-34 -48,-18 C-60,14 -80,34 -112,42Z" fill="#e2b48e" stroke={K} strokeWidth={5} /><path d="M150,40 L240,420 L330,420 L250,60Z" fill="#e9dfca" stroke={K} strokeWidth={7} /><path d="M176,140 l90,20 M200,230 l90,16" stroke="#5a4a40" strokeWidth={7} /></G>)}
      </G>
      <Rain />
    </Frame16x9>
  );
}

/** A key, half a turn, and five hundred nights of being told. */
const SNAP = 1500;
function CollarRip() {
  const tear = (t: number) => ramp(t, SNAP, 210, 'out');
  return (
    <Frame16x9 bg="#0b1020">
      <ellipse cx={1200} cy={160} rx={1000} ry={620} fill="url(#i-cold)" opacity={0.5} />
      <G tf={(t) => `translate(0 ${(Math.sin(t * 0.004) * 5).toFixed(1)})`}>
        {/* Jaw, throat, and the coat dragged open. */}
        <path d="M430,-20 C450,150 600,250 800,262 C1000,250 1150,150 1170,-20Z" fill="#e9cbb8" stroke={K} strokeWidth={10} /><path d="M820,262 C1000,250 1150,150 1170,-20 L1010,-20 C1000,110 930,200 820,262Z" fill="#b58c86" />
        <path d="M560,196 C590,420 560,600 470,760 L1130,760 C1040,600 1010,420 1040,196 C930,262 670,262 560,196Z" fill="#efd3c1" stroke={K} strokeWidth={10} /><path d="M860,250 C930,250 1000,226 1040,196 C1010,420 1040,600 1130,760 L920,760 C850,580 850,420 860,250Z" fill="#bb9390" /><path d="M760,520 L800,690 L842,520" stroke="#a87c78" strokeWidth={8} fill="none" />
        {/* What it leaves. */}
        <G o={(t) => tear(t)}><path d="M574,436 C660,500 940,500 1026,436 L1024,476 C940,540 660,540 576,476Z" fill="#a03a44" stroke="#5a1a24" strokeWidth={5} /><path d="M584,452 C668,512 932,512 1016,452" stroke="#ffb9a0" strokeWidth={7} fill="none" /></G>
        <G o={(t) => tear(t) * (1 - ramp(t, SNAP + 500, 1500))} blend><ellipse cx={800} cy={480} rx={330} ry={90} fill="url(#i-heat)" /></G>
        {[640, 760, 880, 980].map((x, i) => <G key={x} o={(t) => tear(t) * Math.max(0, 1 - ((t - SNAP - i * 90) % 1400) / 1400) * 0.6} tf={(t) => `translate(${x} ${(430 - (((t - SNAP - i * 90) % 1400) * 0.13)).toFixed(1)})`}><path d="M0,0 C-20,-30 20,-60 0,-96 C-16,-120 14,-140 4,-160" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} /></G>)}
        <path d="M-40,960 L250,400 L520,560 L600,960Z" fill="#dfe4ee" stroke={K} strokeWidth={11} /><path d="M1640,960 L1350,400 L1080,560 L1000,960Z" fill="#96a0b6" stroke={K} strokeWidth={11} />
        {/* The collar, in two halves, going opposite ways. */}
        {[-1, 1].map((s) => (
          <G key={s} tf={(t) => { const k = tear(t); const fight = t > 700 && t < SNAP ? Math.sin(t * 0.09) * 5 : 0; return `translate(${(800 + s * k * 470 + fight).toFixed(1)} ${(440 + k * 120).toFixed(1)}) rotate(${(s * k * 46).toFixed(1)}) scale(${s} 1)`; }}>
            <path d="M0,34 C120,34 210,10 262,-40 L270,34 C214,92 110,116 0,116Z" fill={s < 0 ? '#eef4fd' : '#aab6cc'} stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M14,76 C120,74 206,50 256,4" stroke="#7fc4ff" strokeWidth={12} fill="none" /><path d="M14,76 C120,74 206,50 256,4" stroke="#fff" strokeWidth={4} fill="none" />
            {[60, 130, 200].map((x) => <circle key={x} cx={x} cy={64 - x * 0.12} r={9} fill="#dff2ff" stroke={K} strokeWidth={4} />)}
          </G>
        ))}
        <G o={(t) => 1 - tear(t)} tf={(t) => `translate(800 512) rotate(${(ramp(t, 260, 360, 'inOut') * 180).toFixed(1)})`}><path d="M-12,0 L12,0 L12,96 L34,96 L34,112 L12,112 L12,140 L-12,140Z" fill="#dfe8f6" stroke={K} strokeWidth={7} /><circle cy={-20} r={30} fill="none" stroke={K} strokeWidth={24} /><circle cy={-20} r={30} fill="none" stroke="#dfe8f6" strokeWidth={13} /></G>
        {/* His own gauntlets. Nobody else is touching him. */}
        {[-1, 1].map((s) => <G key={s} tf={(t) => { const k = tear(t); return `translate(${(800 + s * (212 + k * 470)).toFixed(1)} ${(470 + k * 130).toFixed(1)}) scale(${s} 1)`; }}><path d="M-70,-54 C-20,-84 60,-70 110,-30 L300,190 L230,420 L40,300 L-50,110Z" fill="#363a46" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M-62,-20 L60,6 M-56,24 L52,56 M-48,68 L48,106" stroke={K} strokeWidth={9} /><path d="M100,60 L250,250 M66,120 L214,306" stroke="#8b95a8" strokeWidth={14} /></G>)}
        <G o={(t) => (t < SNAP ? 0 : 1 - ramp(t, SNAP, 420))} blend><ellipse cx={800} cy={490} rx={760} ry={420} fill="url(#i-cold)" /></G>
      </G>
      <Rain />
    </Frame16x9>
  );
}

export const northInsert = (): Record<Extract<InsertId, 'wax-seal' | 'collar-rip'>, ReactElement> => ({ 'wax-seal': <WaxSeal />, 'collar-rip': <CollarRip /> });
