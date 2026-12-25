import type { ReactNode } from 'react';
import type { PropId } from '../types/episode';
import { INK } from './parts';

/** Hand props. Drawn from the grip at 0,0 pointing down (+y); the wrist joint aims them. */
export interface PropArt { slot: 'handA' | 'handB' | 'back' | 'body'; tip?: number; art: ReactNode }

/** Baga-Talim: wide, obsidian grey, hollow core, cold runes. Grip at 0,0, blade toward +y. */
export function BagaTalim({ eclipse }: { eclipse?: boolean } = {}) {
  const lit = eclipse ? '#ffcf5a' : '#a9dcff';
  const rune = (y: number, i: number) => (
    <path key={y} data-rune={i} transform={`translate(0 ${y})`} d={['M-6,-7 L6,-7 M0,-7 L0,8 M-6,3 L6,8', 'M-6,-8 Q8,-6 0,0 Q-8,6 6,8', 'M-7,0 L0,-8 L7,0 L0,8Z'][i % 3]} fill="none" stroke={lit} strokeWidth={eclipse ? 3.4 : 2.4} strokeLinecap="round" />
  );
  return (
    <g>
      {eclipse && <path data-rune="0" d="M-40,20 L-42,254 L-32,318 L4,362 L42,300 L40,20Z" fill="#ffb52e" opacity={0.5} />}
      <path d="M-5,-62 L5,-62 L6,14 L-6,14Z" fill="#3a2420" stroke={INK} strokeWidth={2.4} />
      <path d="M-5,-50 L5,-42 M-5,-32 L5,-24 M-5,-14 L5,-6" stroke="#8c2430" strokeWidth={4} />
      <path d="M0,-78 L9,-66 L0,-56 L-9,-66Z" fill="#565b68" stroke={INK} strokeWidth={2.2} />
      <path d="M-34,12 L-20,6 L20,6 L34,12 L26,26 L-26,26Z" fill="#454955" stroke={INK} strokeWidth={2.6} />
      <path fillRule="evenodd" d="M-24,26 L-27,250 L-20,300 L4,336 L27,290 L25,26Z M-6,52 L6,52 L8,236 L0,262 L-8,236Z" fill={eclipse ? '#0b080c' : '#3c404b'} stroke={eclipse ? '#ffcf5a' : INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M8,26 L25,26 L27,290 L4,336 L0,300 L14,270Z" fill={eclipse ? '#1c1408' : '#23252d'} />
      <path d="M-24,30 L-27,250 L-20,300 L4,334" fill="none" stroke="#97a2b5" strokeWidth={2.6} />
      <path d="M-6,52 L-8,236 L0,262 L8,236 L6,52" fill="none" stroke={eclipse ? '#ffe9a8' : '#7cc4ff'} strokeWidth={eclipse ? 4 : 1.8} opacity={0.85} />
      {[86, 128, 170, 212].map((y, i) => <g key={y} transform="translate(-16 0) scale(.72 1)">{rune(y, i)}</g>)}
    </g>
  );
}

const Hammer = (
  <g>
    <path d="M-5,-26 L5,-26 L6,112 L-6,112Z" fill="#5a3a26" stroke={INK} strokeWidth={2.4} />
    <path d="M-34,96 L30,94 L36,102 L36,132 L-32,136 L-38,126Z" fill="#54525c" stroke={INK} strokeWidth={3} />
    <path d="M-32,116 L36,114 L36,132 L-32,136Z" fill="#2c2b33" />
    <path d="M-34,97 L30,95" stroke="#c9b9b2" strokeWidth={2.4} />
  </g>
);
const hilt = (
  <g>
    <path d="M-5,-24 L5,-24 L5,14 L-5,14Z" fill="#4b1016" stroke={INK} strokeWidth={2.2} />
    <path d="M-20,12 Q0,4 20,12 Q22,-16 9,-26" fill="none" stroke="#c98a34" strokeWidth={6} strokeLinecap="round" />
    <path d="M-20,12 Q0,4 20,12 L16,20 L-16,20Z" fill="#c98a34" stroke={INK} strokeWidth={2} />
  </g>
);
const Saber = (
  <g>
    <path d="M-7,18 C-12,90 -18,150 -42,226 C-8,186 10,110 8,18Z" fill="#ffb04a" stroke="#5a1408" strokeWidth={2.4} />
    <path d="M-3,20 C-6,90 -12,150 -40,222 C-18,180 -2,110 1,20Z" fill="#fff0bd" />
    {hilt}
  </g>
);
const BrokenHilt = <g><path d="M-7,18 L-9,48 L-2,38 L2,56 L7,18Z" fill="#8a7a78" stroke={INK} strokeWidth={2} />{hilt}</g>;

/** Royal sun-chakram with a deep notch in the rim. */
export function Chakram({ notched = true }: { notched?: boolean }) {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 30 + 15})`} d="M-7,-46 Q4,-58 10,-70 Q8,-54 7,-45Z" fill="#e6a93c" stroke="#3d1d08" strokeWidth={1.8} />
      ))}
      <circle r={42} fill="none" stroke="#3d1d08" strokeWidth={17} />
      <circle r={42} fill="none" stroke="#e6a93c" strokeWidth={12.5} />
      <circle r={45} fill="none" stroke="#fff0b8" strokeWidth={2.2} />
      <circle r={37} fill="none" stroke="#9c5a16" strokeWidth={2.4} strokeDasharray="6 5" />
      <path d="M-34,0 L34,0" stroke="#3d1d08" strokeWidth={9} />
      <path d="M-34,0 L34,0" stroke="#8c2430" strokeWidth={5.5} />
      {notched && <path d="M22,-56 L31,-24 L42,-46Z" fill="#0b0708" stroke="#ff7a2e" strokeWidth={1.8} />}
    </g>
  );
}

/** Hammer of Solar Ash: white-gold, still burning. */
const SolarHammer = (
  <g>
    <path data-rune="0" d="M-60,84 L58,82 L66,96 L64,166 L-58,170 L-70,152Z" fill="#ffd77a" opacity={0.55} />
    <path d="M-6,-40 L6,-40 L8,112 L-8,112Z" fill="#8a6a34" stroke={INK} strokeWidth={2.6} />
    <path d="M-6,-24 L6,-16 M-6,-6 L6,2 M-6,12 L6,20" stroke="#fff1c4" strokeWidth={3.4} />
    <path d="M-50,96 L46,94 L54,106 L54,154 L-48,158 L-56,142Z" fill="#fff3cf" stroke="#7a4a10" strokeWidth={3.4} />
    <path d="M14,95 L46,94 L54,106 L54,154 L14,156Z" fill="#e9b24a" />
    <path d="M-34,108 L-20,144 L-6,108 L8,144 L22,108" stroke="#c97a16" strokeWidth={4} fill="none" />
    <circle cx={-2} cy={126} r={7} fill="#fff" stroke="#c97a16" strokeWidth={2.4} />
  </g>
);

/** Panday-Kidlat: an axe forged from light and nothing else. */
const LightAxe = (
  <g>
    <path data-rune="0" d="M-10,60 C60,40 118,78 122,150 C96,120 60,128 44,196 L-12,190Z M-10,70 C-52,66 -74,96 -74,136 C-56,122 -34,128 -10,164Z" fill="#ffe39a" opacity={0.6} />
    <path d="M-4,-50 L4,-50 L5,200 L-5,200Z" fill="#fffbe6" stroke="#ffb52e" strokeWidth={3} />
    <path d="M4,78 C52,60 98,88 108,138 C82,118 54,124 40,174 L4,168Z M-4,84 C-34,80 -54,98 -58,124 C-42,116 -22,122 -4,146Z" fill="#fffdf2" stroke="#ffb52e" strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M12,92 L40,104 L26,118 L58,126 M-12,96 L-32,106" fill="none" stroke="#8fd8ff" strokeWidth={3} data-rune="1" />
  </g>
);

const Halberd = (
  <g>
    <path d="M-5,-250 L5,-250 L5,330 L-5,330Z" fill="#3b3f4b" stroke={INK} strokeWidth={2.6} />
    <path d="M-6,-70 L6,-60 M-6,-40 L6,-30 M-6,10 L6,20 M-6,40 L6,50" stroke="#b08a3c" strokeWidth={4} />
    <path d="M4,232 C52,216 90,226 108,258 C92,254 84,272 88,296 C104,300 100,322 88,336 C58,326 34,306 4,310Z" fill="#7d8494" stroke={INK} strokeWidth={3} />
    <path d="M40,226 C70,222 96,234 108,258 C92,254 84,272 88,296 C104,300 100,322 88,336 C74,300 66,260 40,226Z" fill="#d7dfee" />
    <path d="M-4,246 L-50,268 L-4,290Z" fill="#5a606e" stroke={INK} strokeWidth={2.6} />
    <path d="M-12,322 L12,322 L0,408Z" fill="#c6cfdf" stroke={INK} strokeWidth={2.6} />
    <path d="M20,256 L62,266 M20,276 L58,290" stroke="#40306a" strokeWidth={3} />
  </g>
);

/** Imperial fire-lance: the head never stops burning, unless someone takes its heat away. */
const Lance = ({ frozen }: { frozen?: boolean }) => (
  <g>
    <path d="M-6,-260 L6,-260 L6,236 L-6,236Z" fill="#5a2e1c" stroke={INK} strokeWidth={2.6} /><path d="M-7,-120 L7,-120 M-7,-60 L7,-60 M-7,0 L7,0 M-7,60 L7,60 M-7,120 L7,120" stroke="#d99a34" strokeWidth={7} />
    {!frozen && <g data-flame="1" transform="translate(0 20)"><path d="M0,190 C-46,220 -40,290 -8,360 C-14,320 6,316 4,352 C40,300 44,226 0,190Z" fill="#ff7a22" opacity={0.85} /></g>}
    <path d="M-26,214 L26,214 L34,246 L14,262 L0,346 L-14,262 L-34,246Z" fill={frozen ? '#cfeeff' : '#ffb347'} stroke={frozen ? '#5f97ba' : '#5a1408'} strokeWidth={3} strokeLinejoin="round" /><path d="M-6,230 L6,230 L0,330Z" fill={frozen ? '#fff' : '#fff3c0'} />
    {frozen && <path d="M-30,196 L-46,160 L-22,176 L-24,120 L-8,164 L6,110 L12,166 L34,128 L26,176 L48,168 L30,200Z" fill="#d9f4ff" stroke="#6fa9cc" strokeWidth={2} strokeLinejoin="round" />}
  </g>
);
/** Storm-drake bone recurve. Grip at 0,0, limbs along x, arrow along +y. */
const StormBow = ({ drawn }: { drawn?: boolean }) => (
  <g>
    <path d={drawn ? 'M-146,-6 L0,-96 L146,-6' : 'M-150,-14 L150,-14'} stroke="#dff6ff" strokeWidth={2.4} fill="none" />
    <path d="M-150,-18 C-166,-30 -176,-10 -160,2 C-126,34 -70,30 -20,16 L20,16 C70,30 126,34 160,2 C176,-10 166,-30 150,-18 C140,4 96,14 60,6 C40,0 20,-4 0,-4 C-20,-4 -40,0 -60,6 C-96,14 -140,4 -150,-18Z" fill="#e6dfcc" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M20,16 C70,30 126,34 160,2 C140,14 96,20 60,12Z M-20,16 C-70,30 -126,34 -160,2 C-140,14 -96,20 -60,12Z" fill="#a39a82" />
    <path d="M-120,12 l-8,16 l14,-8Z M-86,18 l-6,16 l14,-10Z M120,12 l8,16 l-14,-8Z M86,18 l6,16 l-14,-10Z" fill="#c9bfa4" stroke={INK} strokeWidth={1.6} />
    <path d="M-20,-6 L20,-6 L18,18 L-18,18Z" fill="#2f7f86" stroke={INK} strokeWidth={2.2} /><path d="M-10,-6 L-8,18 M4,-6 L6,18" stroke="#8ff0dc" strokeWidth={2.2} />
    {drawn && <g><path d="M0,-96 L0,96" stroke="#5c3b28" strokeWidth={4.4} /><path d="M-9,88 L0,122 L9,88Z" fill="#8ff0dc" stroke={INK} strokeWidth={2} /><path d="M-8,-92 L0,-74 L8,-92 M-8,-80 L0,-62 L8,-80" stroke="#e6f7ff" strokeWidth={2.8} fill="none" /></g>}
  </g>
);

/** Run through and cauterised: charred edges, torn leather, white-gold embers. No blood. */
export const ChestWound = () => (
  <g>
    <path d="M-40,-10 L-30,-22 L-33,-34 L-17,-27 L-8,-41 L-1,-27 L13,-36 L15,-22 L32,-24 L27,-9 L42,2 L27,9 L31,24 L15,20 L9,36 L-2,24 L-15,34 L-17,20 L-34,22 L-28,8Z" fill="#140c0a" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    <path d="M-28,-8 L-20,-18 L-6,-19 L6,-23 L18,-14 L22,0 L16,13 L4,18 L-10,18 L-22,11Z" fill="#2a120b" />
    <path d="M-28,-8 L-20,-18 L-6,-19 L6,-23 L18,-14 L22,0 M16,13 L4,18 L-10,18 L-22,11" fill="none" stroke="#ffb347" strokeWidth={1.5} strokeLinejoin="round" data-rune="0" />
    <path d="M-14,-6 L-5,-11 L4,-8 M8,2 L2,9 L-8,7" fill="none" stroke="#fff3cf" strokeWidth={1.1} data-rune="1" />
    <path d="M-44,-14 l-9,-5 M-38,26 l-7,7 M36,-28 l8,-7 M44,6 l9,3 M10,40 l2,9 M-10,-44 l-3,-9" stroke="#1a0f0b" strokeWidth={1.6} strokeLinecap="round" />
    {[[-20, 0], [-6, 2], [9, 0], [20, 3], [1, 5]].map(([x, i]) => <g key={x} transform={`translate(${x} ${-16 + i * 4})`}><g data-steam="1"><path d="M0,-2 L2,0 L0,2 L-2,0Z" fill={i % 2 ? '#fff6da' : '#ffcf6a'} /></g></g>)}
  </g>
);

/** Daki's other hammers, from before the forge: black iron, wide as an anvil. */
const WarHammer = (
  <g>
    <path d="M-7,-46 L7,-46 L9,150 L-9,150Z" fill="#4a2f20" stroke={INK} strokeWidth={2.8} />
    <path d="M-7,-30 L7,-20 M-7,-10 L7,0 M-7,10 L7,20 M-7,60 L7,60 M-7,72 L7,72" stroke="#a8874a" strokeWidth={4} />
    <path d="M-64,118 L-52,106 L50,104 L64,116 L66,184 L52,196 L-52,198 L-66,186Z" fill="#4b4a54" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M12,104 L50,104 L64,116 L66,184 L52,196 L8,197Z" fill="#2a2932" />
    <path d="M-40,106 L-42,197 M38,105 L40,196" stroke="#a8874a" strokeWidth={7} />
    <path d="M-62,120 L-52,108 L48,106" stroke="#aaa6b2" strokeWidth={3} fill="none" />
    <path data-rune="0" d="M-18,136 L0,122 L18,136 L10,168 L-10,168Z M0,122 L0,168" fill="none" stroke="#ff9a3c" strokeWidth={3.4} />
  </g>
);

/* ---- Arcs 3 and 4 --- */
/** Panday-Eklipse: starlight poured into the hollow, silver fire along the edge, nothing at all in the middle. */
const PandayEklipse = (
  <g>
    <path data-rune="1" d="M-46,18 L-50,254 L-38,326 L5,378 L50,304 L46,18Z" fill="#dfe9ff" opacity={0.42} />
    <BagaTalim eclipse />
    <path d="M-25,28 L-29,250 L-21,302 L4,340 L28,292 L27,28" fill="none" stroke="#f4f8ff" strokeWidth={5.4} strokeLinejoin="round" />
    {[60, 108, 156, 204, 252].map((y, i) => <path key={y} data-rune={i % 3} d={`M-28,${y} q-16,-10 -13,-30 q8,9 14,8Z M27,${y + 18} q16,-10 13,-30 q-8,9 -14,8Z`} fill="#fff" stroke="#a8bfe6" strokeWidth={1.6} />)}
    {[[0, 80, 2.4], [-3, 118, 1.8], [3, 150, 2.6], [-1, 190, 2], [2, 226, 1.7]].map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} fill="#fff6d0" />)}
  </g>
);
const Cleaver = <g><path d="M-6,-54 L6,-54 L7,34 L-7,34Z" fill="#2a2430" stroke={INK} strokeWidth={2.6} /><path d="M-10,30 L18,30 C66,90 84,170 60,262 C34,238 6,232 -26,238 C-8,170 -6,90 -10,30Z" fill="#79839a" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" /><path d="M18,30 C66,90 84,170 60,262 C52,190 40,100 4,40Z" fill="#e2eaf6" /><path d="M2,80 l14,10 l-14,12 M4,130 l16,10 l-16,14" stroke="#7a4ac0" strokeWidth={3.4} fill="none" /></g>;
const HookPole = <g><path d="M-6,-240 L6,-240 L6,250 L-6,250Z" fill="#2e2a36" stroke={INK} strokeWidth={2.8} /><path d="M-6,240 C40,232 78,262 74,320 C58,286 34,282 6,296 L4,350 L-12,300Z" fill="#aeb9cc" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" /><path d="M-8,-140 h16 M-8,-60 h16 M-8,40 h16 M-8,120 h16" stroke="#8a94a8" strokeWidth={6} /></g>;
/** Two heads, one shaft, and no safe end. */
const TwinGlaive = <g><path d="M-7,-250 L7,-250 L7,250 L-7,250Z" fill="#33303f" stroke={INK} strokeWidth={3} /><path d="M-8,-150 h16 M-8,-90 h16 M-8,-30 h16 M-8,30 h16 M-8,90 h16 M-8,150 h16" stroke="#c89b3f" strokeWidth={6} />{[1, -1].map((s) => <g key={s} transform={`scale(${s} ${s})`}><path d="M-9,236 C52,236 92,280 84,372 C72,340 50,326 22,330 C32,366 24,398 2,426 C-6,360 -14,300 -22,262Z" fill="#8d97ab" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" /><path d="M30,240 C74,258 92,300 84,372 C74,322 56,280 10,262Z" fill="#f0f5fd" /><path d="M-9,250 L-42,270 L-14,292Z" fill="#5a6072" stroke={INK} strokeWidth={3} /><path data-rune="0" d="M0,270 L6,310 L2,390" stroke="#b07aff" strokeWidth={4} fill="none" /></g>)}</g>;
/** A colossal blade with a sun set in its guard. */
const greatsword = (a: string, b: string, core: string, edge: string) => <g><path data-rune="0" d="M-52,30 L-62,360 L0,470 L62,360 L52,30Z" fill={b} opacity={0.4} /><path d="M-7,-92 L7,-92 L8,20 L-8,20Z" fill="#4a1a14" stroke={INK} strokeWidth={3} /><path d="M-7,-76 l14,10 M-7,-50 l14,10 M-7,-24 l14,10" stroke="#e6ac3e" strokeWidth={4} /><circle cy={-100} r={13} fill="#e6ac3e" stroke={INK} strokeWidth={3} /><path d="M-32,34 L-42,340 L0,436 L42,340 L32,34Z" fill={a} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M4,34 L32,34 L42,340 L0,436 L10,300Z" fill={b} /><path d="M-9,50 L-10,320 L0,380 L10,320 L9,50Z" fill={core} /><path d="M-32,34 L-42,340 L0,436" stroke={edge} strokeWidth={5} fill="none" /><path d="M-78,16 Q-40,-2 0,8 Q40,-2 78,16 L62,42 Q30,28 0,38 Q-30,28 -62,42Z" fill="#e6ac3e" stroke={INK} strokeWidth={3.4} />{Array.from({ length: 10 }, (_, i) => <path key={i} transform={`translate(0 24) rotate(${i * 36})`} d="M-5,-20 L0,-38 L5,-20Z" fill="#ffe08a" stroke={INK} strokeWidth={1.6} />)}<circle cy={24} r={20} fill={core} stroke={INK} strokeWidth={3} /></g>;
const VineSpear = <g><path d="M-4,-250 C6,-160 -8,-60 4,20 C10,100 -6,170 2,250" stroke={INK} strokeWidth={17} fill="none" /><path d="M-4,-250 C6,-160 -8,-60 4,20 C10,100 -6,170 2,250" stroke="#6a4a2a" strokeWidth={11} fill="none" /><path d="M-10,-230 C14,-180 -14,-130 10,-80 C16,-30 -14,10 10,60 C16,110 -12,150 8,220" stroke="#4fae5a" strokeWidth={5} fill="none" /><path d="M2,232 C34,262 34,322 0,386 C-34,322 -30,262 2,232Z" fill="#3fbf6a" stroke={INK} strokeWidth={3.4} /><path d="M2,232 C34,262 34,322 0,386Z" fill="#1f7a44" /><path data-rune="0" d="M1,250 L0,372" stroke="#d8ffb0" strokeWidth={5} />{[[-200, 1], [-120, -1], [-20, 1], [70, -1], [150, 1], [210, -1]].map(([y, s]) => <path key={y} transform={`translate(0 ${y}) scale(${s} 1)`} d="M4,0 Q26,-20 40,2 Q22,14 4,8Z M4,18 L20,26 L4,28Z" fill="#7ad06a" stroke={INK} strokeWidth={2.4} />)}{[0, 72, 144, 216, 288].map((r) => <path key={r} transform={`translate(0 228) rotate(${r})`} d="M0,-4 Q16,-18 0,-38 Q-16,-18 0,-4Z" fill="#ffd45e" stroke={INK} strokeWidth={2} />)}</g>;
const Scythe = <g><path d="M-6,-120 L6,-120 L7,190 L-7,190Z" fill="#5a6d86" stroke={INK} strokeWidth={2.8} /><path d="M-10,176 C60,150 142,190 164,290 C122,232 62,218 -8,222Z" fill="#dcebf8" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" /><path d="M20,180 C90,180 140,216 164,290 C118,222 70,204 10,206Z" fill="url(#prism)" /><circle cy={196} r={13} fill="url(#prism)" stroke={INK} strokeWidth={3} /></g>;
const TideHalberd = <g><path d="M-7,-270 L7,-270 L7,300 L-7,300Z" fill="#3a5a94" stroke={INK} strokeWidth={3} /><path d="M-7,250 C60,214 128,244 142,320 C108,300 84,316 88,356 C60,336 30,320 6,326Z" fill="#a8d8f6" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" /><path d="M20,240 C90,226 132,262 142,320 C104,280 60,262 10,268Z" fill="#f4fbff" /><path d="M-7,262 C-46,262 -70,292 -66,332 C-46,306 -26,302 -7,310Z M-14,296 L0,432 L14,296Z" fill="#dff4ff" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" /><path data-rune="1" d="M0,-200 L0,240" stroke="#a8e4ff" strokeWidth={3.4} strokeDasharray="22 16" /></g>;
/** Light, woven tight enough to be a spear. */
const Greatspear = <g><path data-rune="0" d="M-26,-330 L26,-330 L30,300 L0,470 L-30,300Z" fill="url(#prism)" opacity={0.42} /><path d="M-8,-330 L8,-330 L9,250 L-9,250Z" fill="#fffbe8" stroke="#8a6a3a" strokeWidth={3} /><path d="M-8,-270 l16,30 M-8,-200 l16,30 M-8,-130 l16,30 M-8,-60 l16,30 M-8,60 l16,30 M-8,130 l16,30" stroke="url(#prism)" strokeWidth={6} /><path d="M-9,240 L-52,290 L-22,300 L0,460 L22,300 L52,290 L9,240Z" fill="#fff" stroke="#8a6a3a" strokeWidth={3.6} strokeLinejoin="round" /><path d="M0,250 L0,460 L22,300 L52,290 L9,240Z" fill="url(#prism)" /></g>;
const heldShard = (a: string, b: string, hi: string) => <g transform="translate(0 34)"><g data-rune="0"><circle r={52} fill={a} opacity={0.4} /></g><path d="M0,-46 L24,-6 L0,46 L-24,-6Z" fill={a} stroke={INK} strokeWidth={3} /><path d="M0,-46 L24,-6 L0,46Z" fill={b} /><path d="M0,-46 L6,-6 L0,46 L-9,-6Z" fill={hi} /></g>;
/** The cut that was meant for Lira: shoulder to hip, through the coat. */
const SlashWound = <g><path d="M-52,-556 L-34,-566 C-10,-520 22,-458 54,-398 L46,-372 C10,-430 -26,-490 -52,-556Z" fill="#1c0a0e" stroke={INK} strokeWidth={2.4} /><path d="M-46,-556 C-20,-506 14,-444 48,-386" stroke="#b3202c" strokeWidth={10} fill="none" /><path d="M-40,-540 L-46,-486 M-22,-506 L-26,-430 M0,-470 L-3,-380 M22,-430 L20,-350 M40,-402 L42,-346" stroke="#b3202c" strokeWidth={5.4} strokeLinecap="round" fill="none" /><path d="M-58,-500 q10,22 2,46 M10,-420 q-16,22 -8,50" stroke="#7c1522" strokeWidth={9} opacity={0.6} fill="none" /></g>;
const ChestLinen = <g><path d="M-60,-546 L-34,-572 L58,-410 L40,-376Z" fill="#efe6d2" stroke={INK} strokeWidth={2.8} /><path d="M58,-556 L40,-572 L-50,-420 L-38,-386Z" fill="#d8ccb0" stroke={INK} strokeWidth={2.8} /><path d="M-48,-444 Q0,-424 50,-444 L50,-412 Q0,-392 -48,-412Z" fill="#efe6d2" stroke={INK} strokeWidth={2.8} /><path d="M-26,-524 L20,-440" stroke="#b34450" strokeWidth={11} opacity={0.6} strokeLinecap="round" /></g>;

/** Sky-Harpy lance: a silver head with barbs that only go in. */
const BarbedLance = <g><path d="M-5,-230 L5,-230 L6,270 L-6,270Z" fill="#39404f" stroke={INK} strokeWidth={2.8} /><path d="M-7,-150 h14 M-7,-70 h14 M-7,60 h14 M-7,150 h14" stroke="#aebbd2" strokeWidth={6} /><path d="M-7,256 L-40,232 L-26,276 L-44,268 L-18,316 L0,404 L18,316 L44,268 L26,276 L40,232 L7,256Z" fill="#aab8d0" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" /><path d="M0,262 L0,404 L18,316 L44,268 L26,276 L40,232 L7,256Z" fill="#eef4fd" /></g>;
/** Three feet of chain and a ball that has been to a great many doors. */
const ChainFlail = <g><path d="M-9,-46 L9,-46 L10,66 L-10,66Z" fill="#2a2730" stroke={INK} strokeWidth={3} /><path d="M-10,-26 h20 M-10,0 h20 M-10,26 h20" stroke="#cfd9ea" strokeWidth={6} />{[78, 100, 122, 144, 166].map((y, i) => <ellipse key={y} cy={y} rx={i % 2 ? 5 : 11} ry={14} fill="none" stroke="#9aa6bc" strokeWidth={6} />)}<g transform="translate(0 214)">{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M-11,-32 L0,-62 L11,-32Z" fill="#e6edf8" stroke={INK} strokeWidth={3} />)}<circle r={38} fill="#4a5164" stroke={INK} strokeWidth={4} /><circle cx={-10} cy={-12} r={17} fill="#a4b0c6" /></g></g>;

export const PROPS: Record<PropId, PropArt | null> = {
  pandayEklipse: { slot: 'handA', tip: 340, art: PandayEklipse },
  cleaver: { slot: 'handA', tip: 236, art: Cleaver }, hookPole: { slot: 'handA', tip: 330, art: HookPole }, twinGlaive: { slot: 'handB', tip: 400, art: TwinGlaive },
  slashed: { slot: 'body', art: SlashWound }, bandaged: { slot: 'body', art: ChestLinen },
  choirCuffs: { slot: 'body', art: <g>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 34} -424)`}><circle r={22} fill="none" stroke={INK} strokeWidth={13} /><circle r={22} fill="none" stroke="#e6eefc" strokeWidth={8} /><path data-rune="0" d="M0,-22 L0,-160 M-12,-18 L-30,-130 M12,-18 L30,-130" stroke="#dbe8ff" strokeWidth={2.6} /></g>)}</g> },
  ledger: { slot: 'handA', tip: 30, art: <g transform="translate(0 22)"><path d="M-42,-26 L42,-26 L42,34 L-42,34Z" fill="#1c1a26" stroke={INK} strokeWidth={3.4} /><path d="M-36,-20 L-3,-14 L-3,30 L-36,26Z M36,-20 L3,-14 L3,30 L36,26Z" fill="#3a3650" stroke={INK} strokeWidth={2} /><path data-rune="0" d="M-30,-10 l20,3 M-30,0 l20,3 M-30,10 l20,3 M10,-7 l20,-3 M10,3 l20,-3 M10,13 l20,-3" stroke="#c9a8ff" strokeWidth={2.6} /></g> },
  solarGreatsword: { slot: 'handA', tip: 420, art: greatsword('#ffb04a', '#d8483a', '#fff6cf', '#fff0b8') }, sunSword: { slot: 'handA', tip: 420, art: greatsword('#3a2024', '#1a0c10', '#ffcf5a', '#ff8a3a') },
  vineSpear: { slot: 'handA', tip: 380, art: VineSpear }, scythes: { slot: 'handA', tip: 260, art: Scythe }, tideHalberd: { slot: 'handA', tip: 420, art: TideHalberd }, greatspear: { slot: 'handA', tip: 450, art: Greatspear },
  moonStaff: { slot: 'handA', tip: 250, art: <g><path d="M-3,-300 C8,-180 -8,-60 3,300" stroke={INK} strokeWidth={17} fill="none" /><path d="M-3,-300 C8,-180 -8,-60 3,300" stroke="#8a6a42" strokeWidth={11} fill="none" /><g transform="translate(-3 -312)"><path d="M-34,16 C-44,-34 -14,-62 0,-66 C14,-62 44,-34 34,16 C22,-14 -22,-14 -34,16Z" fill="#4f8a52" stroke={INK} strokeWidth={3} /><circle cy={-14} r={20} fill="#9affc4" stroke={INK} strokeWidth={3} data-rune="0" /></g></g> },
  shardEarth: { slot: 'handB', tip: 34, art: heldShard('#ffa63a', '#a8541a', '#fff0b8') }, shardNature: { slot: 'handB', tip: 34, art: heldShard('#3fe07a', '#0f7a44', '#e0ffd0') },
  bleeding: { slot: 'body', art: <g><path d="M-52,-540 L44,-420" stroke={INK} strokeWidth={17} /><path data-rune="0" d="M-52,-540 L44,-420" stroke="url(#prism)" strokeWidth={10} /><path d="M-30,-512 L-32,-430 M-8,-484 L-10,-376 M16,-454 L15,-370 M34,-432 L36,-388" stroke="#ffdc7a" strokeWidth={7} strokeLinecap="round" /></g> },
  barbedLance: { slot: 'handA', tip: 400, art: BarbedLance }, chainFlail: { slot: 'handA', tip: 214, art: ChainFlail },
  brokenCollar: { slot: 'handA', tip: 30, art: <g transform="translate(0 30)"><path d="M-24,-22 A32,30 0 1 0 22,-24" fill="none" stroke={INK} strokeWidth={19} /><path d="M-24,-22 A32,30 0 1 0 22,-24" fill="none" stroke="#dfe8f6" strokeWidth={12} /><path data-rune="0" d="M-24,-10 A28,26 0 0 0 10,26" fill="none" stroke="#7fc4ff" strokeWidth={4} /></g> },
  cipherKeys: { slot: 'handB', tip: 40, art: <g><circle cy={18} r={15} fill="none" stroke={INK} strokeWidth={9} /><circle cy={18} r={15} fill="none" stroke="#cfd9ea" strokeWidth={5} />{[-24, 0, 24].map((r, i) => <g key={r} transform={`translate(0 30) rotate(${r})`}><path d="M-4,0 L4,0 L4,40 L14,40 L14,48 L4,48 L4,54 L12,54 L12,62 L-4,62Z" fill={i === 1 ? '#f1f6ff' : '#9fb0cc'} stroke={INK} strokeWidth={2.4} /><circle data-rune={i} cy={12} r={4} fill="#7fc4ff" /></g>)}</g> },
  collar: null, collarScar: null, wingShield: null, wingCut: null, unharnessed: null, towerShield: null, shieldRoof: null, blackPlate: null, overheated: null, shattered: null,
  choirArm: null, torn: null, wingSpines: null, falseCirclet: null, penitent: null, living: null, rings: null, halos: null, porcelain: null, keeper: null, avatar: null,
  hammer: { slot: 'handA', tip: 116, art: Hammer },
  warHammer: { slot: 'handA', tip: 154, art: WarHammer },
  warHammerB: { slot: 'handB', tip: 154, art: WarHammer },
  baga: { slot: 'handA', tip: 300, art: <BagaTalim /> },
  bagaBack: { slot: 'back', art: <g transform="translate(-84 -618) rotate(-31) scale(.92)"><BagaTalim /></g> },
  saber: { slot: 'handA', tip: 212, art: Saber },
  hilt: { slot: 'handA', tip: 44, art: BrokenHilt },
  chakram: { slot: 'handB', tip: 0, art: <g transform="translate(0 28)"><Chakram /></g> },
  halberd: { slot: 'handA', tip: 330, art: Halberd },
  torch: {
    slot: 'handA', tip: 22,
    art: <g><path d="M-9,-62 L9,-62 L6,96 L-6,96Z" fill="#5a3820" stroke="#1c0f08" strokeWidth={4} /><path d="M-15,-92 L15,-92 L11,-52 L-11,-52Z" fill="#8a6a3c" stroke="#1c0f08" strokeWidth={4} /><g data-flame="1" transform="translate(0 -92) scale(1.5 -1.5)"><path d="M0,-6 C-26,10 -20,40 0,62 C20,40 26,10 0,-6Z" fill="#ff7a22" opacity={0.9} /><path d="M0,0 C-13,12 -10,30 0,42 C10,30 13,12 0,0Z" fill="#ffe39a" /></g></g>,
  },
  flame: {
    slot: 'handA', tip: 22,
    art: <g data-flame="1" transform="translate(0 20)"><path d="M0,-6 C-26,10 -20,40 0,62 C20,40 26,10 0,-6Z" fill="#ff7a22" opacity={0.9} /><path d="M0,0 C-13,12 -10,30 0,42 C10,30 13,12 0,0Z" fill="#ffe39a" /></g>,
  },
  tray: {
    slot: 'body',
    art: (
      <g transform="translate(0 -436)">
        <path d="M-78,0 L78,0 L68,15 L-68,15Z" fill="#6b4228" stroke={INK} strokeWidth={2.8} />
        <path d="M-76,1 L76,1" stroke="#b27a48" strokeWidth={3} />
        {[-42, 0, 42].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M-15,-25 L15,-25 Q15,-2 8,0 L-8,0 Q-15,-2 -15,-25Z" fill="#c9b08a" stroke={INK} strokeWidth={2.2} />
            <ellipse cy={-25} rx={15} ry={4} fill="#5d8f3e" stroke={INK} strokeWidth={1.6} />
            <path data-steam="1" d="M-5,-32 Q-11,-46 -3,-56 M5,-32 Q-1,-48 7,-62" fill="none" stroke="#efe6d8" strokeWidth={2.4} opacity={0.5} strokeLinecap="round" />
          </g>
        ))}
      </g>
    ),
  },
  pouch: { slot: 'handB', tip: 24, art: <g transform="translate(0 16)"><path d="M-9,0 L9,0 Q28,26 17,48 Q0,58 -17,48 Q-28,26 -9,0Z" fill="#6d4a30" stroke={INK} strokeWidth={2.6} /><path d="M-11,3 L11,3" stroke="#d6dce8" strokeWidth={4} /><circle cx={-4} cy={-3} r={6} fill="#dde4f0" stroke={INK} strokeWidth={1.6} /><circle cx={6} cy={-4} r={5.5} fill="#aeb8ca" stroke={INK} strokeWidth={1.6} /></g> },
  halberdB: { slot: 'handB', tip: 330, art: Halberd },
  // Melted through: the last glowing foot of the shaft.
  halberdStump: { slot: 'handB', tip: 70, art: <g><path d="M-5,-250 L5,-250 L7,52 L2,70 L-4,56 L-8,64Z" fill="#3b3f4b" stroke={INK} strokeWidth={2.6} /><path data-rune="0" d="M-5,20 L6,20 L7,52 L2,70 L-4,56 L-8,64Z" fill="#ffcf6a" /></g> },
  lightAxe: { slot: 'handA', tip: 176, art: LightAxe },
  lightAxeB: { slot: 'handB', tip: 176, art: LightAxe },
  chakramA: { slot: 'handA', tip: 0, art: <g transform="translate(0 28)"><Chakram notched={false} /></g> },
  bagaEclipse: { slot: 'handA', tip: 300, art: <BagaTalim eclipse /> },
  solarHammer: { slot: 'handA', tip: 128, art: SolarHammer },
  solarHammerB: { slot: 'handB', tip: 128, art: SolarHammer },
  // The sipit: long iron tongs, held by the reins.
  tongs: { slot: 'handB', tip: 190, art: <g transform="translate(0 6)"><path d="M-9,-66 L6,60 L-16,124 Q-22,170 -3,182 L-1,170 Q-10,150 -4,130 L14,64 L0,-66Z" fill="#8b93a4" stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d="M9,-66 L-6,60 L16,124 Q22,170 3,182 L1,170 Q10,150 4,130 L-14,64 L0,-66Z" fill="#5d6474" stroke={INK} strokeWidth={3} strokeLinejoin="round" /><circle cy={62} r={8} fill="#d9c08a" stroke={INK} strokeWidth={2.6} /></g> },
  // Salabat in a coconut-shell cup, and a round bun.
  cup: { slot: 'handA', tip: 0, art: <g transform="translate(12 16) scale(1.3)"><path d="M-19,-32 L19,-32 Q19,-4 9,0 L-9,0 Q-19,-4 -19,-32Z" fill="#c9b08a" stroke={INK} strokeWidth={2.4} /><path d="M5,-31 L18,-31 Q18,-5 8,-1Z" fill="#92794f" /><ellipse cy={-32} rx={19} ry={5} fill="#d98a2c" stroke={INK} strokeWidth={2} /><path data-steam="1" d="M-6,-40 Q-12,-54 -4,-64 M6,-40 Q0,-56 8,-70" fill="none" stroke="#fff4e2" strokeWidth={2.6} opacity={0.5} strokeLinecap="round" /></g> },
  bread: { slot: 'handA', tip: 0, art: <g transform="translate(4 -2) scale(1.35)"><ellipse rx={25} ry={17} fill="#c87a34" stroke={INK} strokeWidth={2.6} /><ellipse cx={-3} cy={-5} rx={15} ry={7} fill="#f0b562" /><path d="M-11,-2 Q0,-11 12,-3" fill="none" stroke="#8a4a1c" strokeWidth={2.2} /></g> },
  breadB: { slot: 'handB', tip: 0, art: <g transform="translate(4 -2) scale(1.35)"><ellipse rx={25} ry={17} fill="#c87a34" stroke={INK} strokeWidth={2.6} /><ellipse cx={-3} cy={-5} rx={15} ry={7} fill="#f0b562" /><path d="M-11,-2 Q0,-11 12,-3" fill="none" stroke="#8a4a1c" strokeWidth={2.2} /></g> },
  rag: {
    slot: 'handA', tip: 24,
    art: <g transform="translate(0 12)"><path d="M-14,-6 Q-30,14 -22,40 Q-10,30 0,48 Q10,32 24,38 Q28,14 13,-6 Q0,-14 -14,-6Z" fill="#cdbfa6" stroke={INK} strokeWidth={2.4} /><path d="M4,-10 Q8,16 2,46 Q12,32 24,38 Q28,14 13,-6Z" fill="#8d8069" /><path d="M-10,8 q8,-8 16,0 q4,10 -6,13 q-12,0 -10,-13Z" fill="#0c0709" /><path d="M-8,9 q6,-5 11,0" stroke="#ff6a2a" strokeWidth={1.8} fill="none" /></g>,
  },
  link: { slot: 'handA', tip: 30, art: <g transform="translate(0 20)"><path d="M-9,-6 a11,15 0 1 0 17,-1" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M-9,-6 a11,15 0 1 0 17,-1" fill="none" stroke="#c3cddd" strokeWidth={5} strokeLinecap="round" /><path d="M-9,-6 l-4,-5 M8,-7 l3,-6" stroke="#ffcf5a" strokeWidth={2.4} strokeLinecap="round" /></g> },
  ribbon: { slot: 'handA', tip: 40, art: <g transform="translate(0 16)"><path d="M-4,-4 Q-26,22 -10,42 Q4,60 -10,86 L0,80 L8,90 Q18,60 6,40 Q-6,20 6,-2Z" fill="#7f9c74" stroke={INK} strokeWidth={2.2} /></g> },
  net: {
    slot: 'body',
    art: (
      <g>
        {[-100, -60, -20, 20, 60, 100].map((x) => <path key={x} d={`M${x * 0.4},-730 Q${x * 1.5},-540 ${x * 1.7},-250`} stroke="#0a0708" strokeWidth={9} fill="none" />)}
        {[-690, -630, -560, -480, -400, -320].map((y, i) => <path key={y} d={`M${-50 - i * 22},${y} Q0,${y + 46} ${50 + i * 22},${y}`} stroke="#0a0708" strokeWidth={9} fill="none" />)}
        {[-100, -60, -20, 20, 60, 100].map((x) => <path key={x} d={`M${x * 0.4},-730 Q${x * 1.5},-540 ${x * 1.7},-250`} stroke="#8e97aa" strokeWidth={4.5} strokeDasharray="13 5" fill="none" />)}
        {[-690, -630, -560, -480, -400, -320].map((y, i) => <path key={y} d={`M${-50 - i * 22},${y} Q0,${y + 46} ${50 + i * 22},${y}`} stroke="#737c90" strokeWidth={4.5} strokeDasharray="13 5" fill="none" />)}
        {[[-168, -250], [-102, -244], [-34, -240], [34, -240], [102, -244], [168, -250]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={13} fill="#4b505e" stroke={INK} strokeWidth={3} />)}
      </g>
    ),
  },
  cuffs: {
    slot: 'body',
    art: <g><path d="M-58,-432 Q0,-410 58,-432 L56,-404 Q0,-382 -56,-404Z" fill="#33363f" stroke={INK} strokeWidth={3} /><path d="M-50,-421 Q0,-400 50,-421" stroke="#a4aec0" strokeWidth={4} fill="none" /><path data-rune="0" d="M-26,-408 l10,-8 l10,8 M6,-406 l10,-8 l10,8" stroke="#9fd0ff" strokeWidth={3} fill="none" /></g>,
  },
  wound: { slot: 'body', art: <g transform="translate(10 -462)"><ChestWound /></g> },
  // Vane's halberd, run through from the front.
  impaled: {
    slot: 'body',
    art: <g transform="translate(10 -462) rotate(76)"><path d="M-6,-330 L6,-330 L7,-8 L-7,-8Z" fill="#3b3f4b" stroke={INK} strokeWidth={3} /><path d="M-6,-230 L6,-220 M-6,-200 L6,-190 M-6,-150 L6,-140" stroke="#b08a3c" strokeWidth={4} /><g transform="rotate(-76)"><ChestWound /></g><path d="M-6,-90 L6,-90 L7,-4 L-7,-4Z" fill="#3b3f4b" stroke={INK} strokeWidth={3} /></g>,
  },
  // --- Arc 2
  bagaFrost: {
    slot: 'handA', tip: 300,
    art: (
      <g>
        <BagaTalim />
        {/* Fire went in. This is what came out. */}
        <path d="M-27,70 L-40,96 L-28,112 L-46,150 L-29,164 L-42,206 L-27,222 L-34,262 L-20,300 L4,336 L27,290 L38,250 L27,232 L42,190 L27,172 L40,130 L26,110 L36,76 L24,60 L8,84 L-6,62Z" fill="#c9efff" opacity={0.72} stroke="#f2fcff" strokeWidth={2} strokeLinejoin="round" />
        <path d="M-16,96 L6,120 L-10,150 L10,184 L-6,226 M14,100 L2,132 M16,204 L0,246" stroke="#fff" strokeWidth={2.4} fill="none" data-rune="0" />
      </g>
    ),
  },
  bagaHot: { slot: 'handA', tip: 300, art: <g><BagaTalim /><path data-rune="0" d="M-6,52 L6,52 L8,236 L0,262 L-8,236Z" fill="#ffb347" stroke="#fff3c0" strokeWidth={3} /><path d="M-22,60 L-24,240 M22,60 L24,240" stroke="#ff7a24" strokeWidth={5} opacity={0.8} /></g> },
  lance: { slot: 'handA', tip: 330, art: <g><Lance /></g> },
  lanceFrozen: { slot: 'handA', tip: 330, art: <g><Lance frozen /></g> },
  lanceBroken: { slot: 'handA', tip: 60, art: <g><path d="M-6,-260 L6,-260 L7,40 L1,62 L-3,44 L-8,56Z" fill="#5a2e1c" stroke={INK} strokeWidth={2.6} /><path d="M-8,-60 L8,-60 M-8,-20 L8,-20" stroke="#d99a34" strokeWidth={6} /><path d="M-8,8 L-14,30 L-4,26 L0,48 L6,24 L14,30 L8,6Z" fill="#d9f4ff" stroke="#6fa9cc" strokeWidth={1.8} /></g> },
  // Storm-drake bone. The bow is drawn across the hand, so a raised arm holds it upright.
  bow: { slot: 'handB', tip: 60, art: <g><StormBow /></g> },
  bowDrawn: { slot: 'handB', tip: 120, art: <g><StormBow drawn /></g> },
  bowBack: { slot: 'back', art: <g transform="translate(6 -480) rotate(58) scale(.98)"><StormBow /></g> },
  crossbow: {
    slot: 'handB', tip: 130,
    art: <g><path d="M-8,-60 L8,-60 L9,96 L-9,96Z" fill="#3a2a24" stroke={INK} strokeWidth={2.6} /><path d="M-92,44 Q-50,84 0,84 Q50,84 92,44 L86,38 Q46,66 0,68 Q-46,66 -86,38Z" fill="#59616f" stroke={INK} strokeWidth={2.6} /><path d="M-90,42 L0,-10 L90,42" stroke="#cfd6e2" strokeWidth={2} fill="none" /><path d="M-3,-10 L3,-10 L3,112 L-3,112Z" fill="#aeb8ca" /><path d="M-9,104 L0,142 L9,104Z" fill="#6d7688" stroke={INK} strokeWidth={2} /></g>,
  },
  letter: { slot: 'handA', tip: 30, art: <g transform="translate(0 20)"><path d="M-30,-14 L30,-14 L30,30 L-30,30Z" fill="#f1e6cc" stroke={INK} strokeWidth={2.4} /><path d="M-30,-14 L0,12 L30,-14" stroke="#9c8a68" strokeWidth={2.2} fill="none" /><circle cy={10} r={7.5} fill="#6f9a5c" stroke={INK} strokeWidth={1.8} /></g> },
  vial: { slot: 'handA', tip: 34, art: <g transform="translate(0 16)"><path d="M-7,-10 L7,-10 L8,34 Q0,44 -8,34Z" fill="rgba(226,240,255,.55)" stroke={INK} strokeWidth={2} /><path d="M-7,8 L7,8 L8,34 Q0,44 -8,34Z" fill="#c8303f" /><path data-rune="0" d="M-3,14 L4,20 L-2,28" stroke="#ffe0b0" strokeWidth={2.4} fill="none" /><path d="M-8,-16 L8,-16 L8,-9 L-8,-9Z" fill="#b99a58" stroke={INK} strokeWidth={1.8} /></g> },
  quill: { slot: 'handA', tip: 40, art: <g><path d="M0,44 C-6,20 -22,-20 -16,-66 C4,-44 10,0 3,30Z" fill="#dfe6f2" stroke={INK} strokeWidth={2} /><path d="M0,46 L-8,-40" stroke="#7a80a8" strokeWidth={1.8} /></g> },
  notes: null, hiltRing: null, tide: null, ringStolen: null, chainsOut: null, cracked: null, frosted: null,
  // Costume and body states, read by the character designs.
  brand: null, brandLit: null, halo: null, general: null, drakeArm: null, severed: null, wristRibbon: null, uncloaked: null, noRibbon: null, noChains: null,
  hood: null,
  chains: null, seated: null, hollow: null,
};
