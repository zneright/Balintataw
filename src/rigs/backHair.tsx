import type { ReactNode } from 'react';
import type { CharacterId } from '../types/episode';
import { HAIR_TONES, type HairTone } from './portraits';

/**
 * THE BACK OF THE HEAD
 * Seen whenever the lens walks round somebody. Hair falls from the crown in
 * locks, one over another, and ends in points of its own; nobody wears a hood.
 */
type Cut = 'short' | 'shaggy' | 'long' | 'tail' | 'swept';
interface Worn { hair: HairTone; cut: Cut; /** Lowest point of the hair. */ to?: number; crown?: [light: string, dark: string, tall?: number]; streak?: number; extra?: ReactNode }
const { SILVER, COAL, BROWN, WINE, RAVEN, WHEAT, MIDNIGHT, EMBER, FOREST, DAWNWHITE, IRONGREY, STORMGREY, BRONZE } = HAIR_TONES;
const PIN = (x: number, r: number) => <g key={x} transform={`translate(${x} -722) rotate(${r})`}><path d="M0,20 L0,-10" stroke="#c98a2c" strokeWidth={4} />{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`translate(0 -16) rotate(${i * 45})`} d="M-2.6,-8 L0,-18 L2.6,-8Z" fill="#ffd05c" />)}<circle cy={-16} r={8} fill="#ffcf5a" stroke="#22060d" strokeWidth={2} /></g>;
const BOW = <g transform="translate(-46 -716) rotate(-14)" fill="#93b087" stroke="#26331f" strokeWidth={2}><path d="M0,0 C-20,-20 -40,-14 -34,4 C-28,14 -10,8 0,0Z M0,0 C16,-24 40,-22 36,-2 C30,12 10,8 0,0Z" /><path d="M-3,2 L-18,40 L-4,34 Z M3,2 L16,42 L4,36Z" fill="#7a9a6e" /><circle r={6} /></g>;
const WORN: Partial<Record<CharacterId, Worn>> = {
  kaelen: { hair: COAL, cut: 'shaggy', to: -556, streak: 6 }, kaelenKid: { hair: COAL, cut: 'shaggy', to: -560, streak: 6 }, sorenKid: { hair: SILVER, cut: 'short', to: -566 },
  tala: { hair: WINE, cut: 'tail', to: -430, extra: <>{PIN(4, -24)}{PIN(30, 26)}</> }, lira: { hair: BROWN, cut: 'long', to: -478, extra: BOW }, zephyr: { hair: WHEAT, cut: 'shaggy', to: -560 },
  mayari: { hair: MIDNIGHT, cut: 'long', to: -400 }, reyna: { hair: MIDNIGHT, cut: 'long', to: -410, crown: ['#dfe8fa', '#6d8fd8'] }, waterQueen: { hair: MIDNIGHT, cut: 'long', to: -410, crown: ['#dfeaff', '#8a97b8'] },
  soren: { hair: SILVER, cut: 'long', to: -430 }, alab: { hair: RAVEN, cut: 'swept', to: -582 }, vane: { hair: SILVER, cut: 'swept', to: -588 }, dayaw: { hair: EMBER, cut: 'swept', to: -540, crown: ['#ffcf5a', '#b8761e', 0.7] },
  magiting: { hair: IRONGREY, cut: 'swept', to: -552, crown: ['#f0b84a', '#b8761e'] }, karimlan: { hair: COAL, cut: 'long', to: -470, streak: 3, crown: ['#e6b44e', '#25212c'] }, dalaya: { hair: COAL, cut: 'long', to: -440, streak: 4 },
  bathala: { hair: DAWNWHITE, cut: 'long', to: -400, crown: ['#ffd25e', '#fff2b8'] }, amihan: { hair: SILVER, cut: 'long', to: -430, crown: ['#7fb86a', '#4f8a52', 0.8] }, hiraya: { hair: FOREST, cut: 'long', to: -440 },
  bato: { hair: BRONZE, cut: 'long', to: -470, crown: ['#e8a94e', '#b4622c', 0.5] }, alonzo: { hair: SILVER, cut: 'long', to: -500 }, lawin: { hair: SILVER, cut: 'swept', to: -570, crown: ['#f4f6f8', '#58b0a0'] },
  malakor: { hair: STORMGREY, cut: 'swept', to: -566 }, bagwis: { hair: STORMGREY, cut: 'long', to: -500, crown: ['#dfe8fa', '#8a9cc8'] }, gubat: { hair: BROWN, cut: 'long', to: -480 }, kapitan: { hair: RAVEN, cut: 'swept', to: -570 }, lakan: { hair: RAVEN, cut: 'swept', to: -556 },
  envoyNature: { hair: BROWN, cut: 'long', to: -500 }, attendant: { hair: BROWN, cut: 'short', to: -566 }, miner: { hair: RAVEN, cut: 'short', to: -590 }, fireKing: { hair: EMBER, cut: 'swept', to: -560, crown: ['#ffcf5a', '#a86a2c'] },
};
/** One lock, from the crown to its tip: thin, wide, and thin again. */
const lock = (x0: number, y0: number, x1: number, y1: number, w: number, bow: number) => {
  const mx = x0 + (x1 - x0) * 0.62 + bow; const my = y0 + (y1 - y0) * 0.5;
  return `M${x0},${y0} C${x0 + (mx - x0) * 0.7 - w * 0.5},${y0 + (my - y0) * 0.35} ${mx - w},${my} ${x1},${y1} C${mx + w * 0.7},${my + (y1 - my) * 0.4} ${mx + w},${my - (my - y0) * 0.3} ${x0 + w * 0.3},${y0}Z`;
};
export const hasBack = (who: CharacterId) => who in WORN;
export function BackHair({ who }: { who: CharacterId }) {
  const q = WORN[who]; if (!q) return null; const { hair, cut } = q; const to = q.to ?? -560; const long = cut === 'long'; const tail = cut === 'tail';
  const edge = tail ? -596 : to; const flare = long ? 1.12 : 0.92; const n = long ? 9 : cut === 'shaggy' ? 9 : 7;
  const deep = hair.tones[2][1];
  const at = (i: number, m: number) => -1 + (2 * i) / (m - 1);
  // Back row first, lying a little lower and darker; the front row over it.
  const row = (m: number, drop: number, dark: boolean, seed: number) => Array.from({ length: m }, (_, i) => i).sort((a, b) => Math.abs(at(b, m)) - Math.abs(at(a, m))).map((i) => {
    const u = at(i, m); const rough = Math.sin(i * 2.7 + seed) ; const x1 = u * 62 * flare + rough * (cut === 'shaggy' ? 9 : 4);
    const y1 = edge + drop + rough * (long ? 16 : 10) - Math.abs(u) ** 2.4 * (long ? 26 : 34); const t = hair.tones[(i + seed) % 3 === 0 ? 0 : dark ? 2 : 1];
    return <path key={`${seed}${i}`} d={lock(u * 20, -738 + Math.abs(u) * 8, x1, y1, long ? 15 : 14, u * 24)} fill={dark ? t[1] : t[0]} stroke={hair.pen} strokeWidth={1.9} strokeLinejoin="round" />;
  });
  return (
    <g>
      <path d={`M-60,-640 C-72,-762 72,-762 60,-640 C${64 * flare},${-600} ${60 * flare},${edge - 40} ${50 * flare},${edge - 16} L${-50 * flare},${edge - 16} C${-60 * flare},${edge - 40} ${-64 * flare},-600 -60,-640Z`} fill={deep} stroke={hair.pen} strokeWidth={3.4} strokeLinejoin="round" />
      {tail ? (
        <>
          {/* Combed up off the neck to the tie. */}
          {Array.from({ length: 9 }, (_, i) => { const u = at(i, 9); return <path key={i} d={lock(u * 50, -600 + Math.abs(u) * -34, 16 + u * 10, -724, 13, u * 26)} fill={hair.tones[i % 3 === 1 ? 0 : 1][i % 2]} stroke={hair.pen} strokeWidth={1.8} />; })}
          {[[-20, 0, 13], [24, 14, 14], [-7, 32, 17], [13, 4, 15], [3, 60, 11]].map(([x, d, w], i) => <path key={`t${i}`} d={`M8,-728 C${x * 1.5 - w},-690 ${x - w * 1.1},-560 ${x + 6},${to + d} C${x + w * 0.9},-540 ${x * 1.4 + w},-670 26,-726Z`} fill={hair.tones[i % 2][i % 2]} stroke={hair.pen} strokeWidth={2} strokeLinejoin="round" />)}
          <path d="M-2,-734 Q16,-744 36,-732 L33,-712 Q16,-720 1,-714Z" fill="#e0a83e" stroke={hair.pen} strokeWidth={2.4} />
        </>
      ) : <>{row(n + 1, 12, true, 1)}{row(n, -6, false, 2)}</>}
      {q.streak !== undefined && <path d={lock(10, -736, 24 + q.streak, edge - 34, 7, 16)} fill="#f5f6fa" stroke={hair.pen} strokeWidth={1.6} />}
      {cut === 'shaggy' && [[-58, -700, -96, -716], [-60, -668, -92, -654], [58, -700, 94, -720], [60, -666, 90, -650]].map(([x, y, X, Y], i) => <path key={`s${i}`} d={`M${x},${y - 14} Q${(x + X) / 2},${(y + Y) / 2 - 12} ${X},${Y} Q${(x + X) / 2},${(y + Y) / 2 + 10} ${x * 0.8},${y + 14}Z`} fill={hair.tones[1][i % 2]} stroke={hair.pen} strokeWidth={2} strokeLinejoin="round" />)}
      <path d="M-40,-706 Q-30,-722 -12,-728 M34,-716 Q44,-706 49,-690" stroke={hair.shine} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.75} />
      <path d="M-46,-690 Q0,-668 46,-690" stroke={hair.shine} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.28} strokeDasharray="16 9 26 12" />
      {q.crown && <g stroke={hair.pen} strokeWidth={2.4} strokeLinejoin="round">{Array.from({ length: 7 }, (_, i) => { const x = -48 + i * 16; const k = (i % 2 ? 24 : 36) * (q.crown![2] ?? 1); return <path key={i} d={`M${x - 8},${-706 - 14 * Math.cos(x / 34)} L${x * 1.1},${-712 - 14 * Math.cos(x / 34) - k} L${x + 8},${-706 - 14 * Math.cos(x / 34)}Z`} fill={i % 2 ? q.crown![1] : q.crown![0]} />; })}<path d="M-62,-690 Q0,-726 62,-690 L60,-676 Q0,-710 -60,-676Z" fill={q.crown[0]} /></g>}
      {q.extra}
    </g>
  );
}
