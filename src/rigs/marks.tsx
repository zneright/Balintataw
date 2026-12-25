import type { ReactNode } from 'react';

/**
 * Scars, brands and tattoos. They are drawn as skin, not as stickers: thin
 * tapered shapes, broken edges and manga hatching, blended by the shared
 * filters in ScarDefs.
 */
export const ScarDefs = () => (
  <>
    {/* Feathers the edge of a mark into the skin beneath it. */}
    <filter id="scarSoften" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.9" /></filter>
    {/* White-hot line, gold bloom, violet outer haze. */}
    <filter id="eclipseCoreGlow" x="-150%" y="-150%" width="400%" height="400%" colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="far" /><feFlood floodColor="#8a4dff" /><feComposite in2="far" operator="in" result="violet" />
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.8" result="near" /><feFlood floodColor="#ffbe3c" /><feComposite in2="near" operator="in" result="gold" />
      <feMerge><feMergeNode in="violet" /><feMergeNode in="violet" /><feMergeNode in="gold" /><feMergeNode in="gold" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    {/* A faint light under the skin, along the vein. */}
    <filter id="veinPulse" x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </>
);

/** Sliver that is `w` wide in the middle and nothing at both ends. */
export const sliver = (x0: number, y0: number, x1: number, y1: number, w: number, bow = 0) => {
  const l = Math.hypot(x1 - x0, y1 - y0) || 1;
  const nx = -(y1 - y0) / l;
  const ny = (x1 - x0) / l;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  const q = (o: number) => `${(mx + nx * o).toFixed(2)},${(my + ny * o).toFixed(2)}`;
  return `M${x0},${y0} Q${q(bow + w)} ${x1},${y1} Q${q(bow - w)} ${x0},${y0}Z`;
};

/** The Brand of the Eclipse, 12 units in radius: hairline rings, tattoo teeth and a small black sun. */
export function EclipseBrand({ lit, w = 0.8 }: { lit?: boolean; w?: number }) {
  const line = lit ? '#fffdf4' : '#120d16';
  return (
    <g opacity={lit ? 1 : 0.45} filter={lit ? 'url(#eclipseCoreGlow)' : undefined} fill="none" stroke={line} strokeWidth={w}>
      <circle r={12} /><circle r={10.7} strokeWidth={w * 0.6} /><circle r={7.1} strokeWidth={w * 0.75} /><circle r={5.6} strokeWidth={w * 0.6} strokeDasharray="1.6 1.1" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d={i % 2 ? 'M-1.5,-7.4 L0,-10.4 L1.5,-7.4' : 'M0,-7.6 L0,-10.4'} strokeWidth={w * 0.7} />)}
      {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M0,-12 L0,-15.4 M-1.4,-13.6 L0,-15.4 L1.4,-13.6" strokeWidth={w * 0.75} />)}
      <circle r={3.5} fill={lit ? '#060308' : line} /><path d="M-2.4,-2.6 A3.5,3.5 0 0 1 2.4,-2.6" strokeWidth={w * 0.8} />
    </g>
  );
}

/** The old burn, following the forearm: a shade darker than the skin, ragged at the edge, then hatched. */
export const BurnScar = ({ skin = '#6b4031' }: { skin?: string }) => (
  <g>
    <path d="M-9.5,9 C-6,5 -1,9 3,6 C7,8 11,13 10,21 C12,28 8,34 10.5,42 C8,50 10.5,57 7.5,64 C8,72 3,74 1,82 C-1,78 -4,79 -5,71 C-9,66 -6.5,59 -10,53 C-8,45 -12,38 -9.5,31 C-12,24 -8,17 -9.5,9Z" fill={skin} opacity={0.36} filter="url(#scarSoften)" />
    <path d="M-6,15 C-2,13 1,16 5,14 M-8,29 C-5,27 -3,29 -1,28 M4,33 C6,32 7,34 9,33 M-7,62 C-3,60 0,63 5,61 M-3,72 C-1,71 1,73 3,72" fill="none" stroke="#e2b18c" strokeWidth={0.7} opacity={0.4} strokeLinecap="round" />
    <path d="M-8,13 l5,5 M-6,11 l6,6 M3,10 l4,5 M5,17 l4,5 M-9,24 l4,4 M6,26 l3,4 M-8,58 l5,5 M-5,57 l6,6 M2,64 l4,-5 M4,67 l3,-4 M-4,66 l4,4 M-2,75 l3,-5" fill="none" stroke="#4c2a20" strokeWidth={0.6} opacity={0.5} strokeLinecap="round" />
  </g>
);

/** Short parallel pen strokes, thinning at both ends. */
export const Hatch = ({ x, y, n = 4, len = 9, gap = 3.2, rot = 0, color = '#4a2a1c', o = 0.6 }: { x: number; y: number; n?: number; len?: number; gap?: number; rot?: number; color?: string; o?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} fill={color} opacity={o}>
    {Array.from({ length: n }, (_, i) => <path key={i} d={sliver(i * gap, (i % 2) * 1.6, i * gap + 1.6, len - (i % 3) * 1.8, 0.75, 0.6)} />)}
  </g>
);

/** Soul-Grafting: capillaries branching under the skin, held by tiny metal sutures. */
export function SoulVeins({ paths, ticks = [], glow = '#a873f0' }: { paths: [d: string, w: number][]; ticks?: [x: number, y: number, rot: number][]; glow?: string }): ReactNode {
  return (
    <g fill="none" strokeLinecap="round">
      {paths.map(([d, w]) => <path key={d} d={d} stroke="#4d2c74" strokeWidth={w} opacity={0.7} />)}
      <g data-vein="1" opacity={0.25} filter="url(#veinPulse)">{paths.map(([d, w]) => <path key={d} d={d} stroke={glow} strokeWidth={w * 0.6} />)}</g>
      {ticks.map(([x, y, r]) => <path key={`${x},${y}`} transform={`translate(${x} ${y}) rotate(${r})`} d="M-2.2,0 L2.2,0 M-2.2,-0.9 L-2.2,0.9 M2.2,-0.9 L2.2,0.9" stroke="#c3cad6" strokeWidth={0.7} />)}
    </g>
  );
}

/** Handwriting too small to read from here: rows of quick pen strokes. The words are legible in the 'memory-notes' insert. */
export function NoteInk({ x, y, w, rows, seed }: { x: number; y: number; w: number; rows: number; seed: number }) {
  return (
    <g fill="none" stroke="#2a1c1e" strokeWidth={0.75} strokeLinecap="round" opacity={0.85}>
      {Array.from({ length: rows }, (_, i) => {
        let d = `M${x},${y + i * 4.2}`;
        for (let k = 1; k * 1.7 < w - ((seed * (i + 3)) % 7); k++) d += (k * seed + i) % 6 === 0 ? ` m1.7,0` : ` l.85,${-1.3 - ((k * seed) % 3) * 0.4} l.85,${1.3 + ((k * seed) % 3) * 0.4}`;
        return <path key={i} d={d} />;
      })}
    </g>
  );
}
