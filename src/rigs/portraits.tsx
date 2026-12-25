import type { ReactNode } from 'react';
import type { Expression } from '../types/episode';

/**
 * PORTRAITS
 * The leads' heads, drawn with a finer pen than their armour: planes of shade
 * instead of outlines, eyes with a wet light in them, hair laid down lock by
 * lock. One way of drawing, ten different people. Local units: 0,0 is the
 * bridge of the nose, a face is about 170 wide and a chin sits near y = 130.
 */
const SCALE = 0.415;
const Head = ({ children }: { children: ReactNode }) => <g transform={`translate(0 -636) scale(${SCALE})`} strokeLinecap="round" strokeLinejoin="round">{children}</g>;

type Pt = [number, number];
type Spine = [Pt, Pt, Pt, Pt];
/** One lock of hair: a cubic spine, swelling from the root and drawn out to a point. */
function lock([a, b, c, d]: Spine, w: number, root = 0.45): { shape: string; shine: string; dark: string } {
  const n = 16; const left: string[] = []; const right: string[] = []; const mid: string[] = []; const low: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n; const u = 1 - t;
    const at = (k: 0 | 1) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
    const go = (k: 0 | 1) => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]);
    const l = Math.hypot(go(0), go(1)) || 1; const nx = -go(1) / l; const ny = go(0) / l;
    const q = w * (t < 0.35 ? root + (1 - root) * Math.sin((t / 0.35) * Math.PI * 0.5) : Math.pow(1 - (t - 0.35) / 0.65, 0.85));
    const p = (k: number) => `${(at(0) + nx * q * k).toFixed(1)},${(at(1) + ny * q * k).toFixed(1)}`;
    left.push(p(1)); right.unshift(p(-1));
    if (t > 0.12 && t < 0.62) mid.push(p(0.36));
    low.push(p(-0.34));
  }
  return { shape: `M${left.join('L')}L${right.join('L')}Z`, shine: `M${mid.join('L')}`, dark: `M${low.join('L')}L${right.join('L')}Z` };
}
/** Tones run from the light to the dark; the last is the white streak, a grey, a dyed end. */
export interface HairTone { pen: string; shine: string; tones: [light: string, dark: string][] }
type LockSpec = [spine: Spine, width: number, tone: number, root?: number];
const Locks = ({ of, hair }: { of: LockSpec[]; hair: HairTone }) => (
  <>
    {of.map(([spine, w, k, root], i) => {
      const { shape, shine, dark } = lock(spine, w, root);
      return <g key={i}><path d={shape} fill={hair.tones[k][0]} stroke={hair.pen} strokeWidth={2.6} /><path d={dark} fill={hair.tones[k][1]} opacity={0.75} />{k !== 2 && <path d={shine} stroke={hair.shine} strokeWidth={w * 0.2} fill="none" opacity={0.85} />}</g>;
    })}
  </>
);
const flip = (of: LockSpec[]): LockSpec[] => of.map(([s, w, k, r]) => [s.map(([x, y]) => [-x, y]) as Spine, w, k, r]);
const both = (of: LockSpec[]): LockSpec[] => [...of, ...flip(of)];

/* ---------------------------------------------------------------- the face --- */
interface Look { /** 1 = open, 0.6 = heavy lids. */ lid: number; /** Inner and outer ends of the brow, down is positive. */ brow: [number, number]; mouth: string; gape?: string; shut?: boolean }
const GAPES = {
  shock: 'M-10,75 Q0,69 10,75 Q10,89 0,90 Q-10,89 -10,75Z',
  pain: 'M-15,76 Q0,72 15,76 L12,86 Q0,88 -12,86Z',
  shout: 'M-16,73 Q0,66 16,73 Q15,97 0,99 Q-15,97 -16,73Z',
};
const LOOKS: Record<Expression, Look> = {
  neutral: { lid: 0.92, brow: [2, 1], mouth: 'M-15,77 C-6,78 -3,76 0,77 C4,76 8,78 15,77' },
  cold: { lid: 0.68, brow: [10, 0], mouth: 'M-15,78 C-6,77 -3,76 0,77 C4,76 8,77 15,79' },
  angry: { lid: 0.8, brow: [18, -6], mouth: 'M-16,81 C-7,76 -3,75 0,76 C4,75 8,76 16,82' },
  smirk: { lid: 0.76, brow: [6, -6], mouth: 'M-14,77 C-5,80 5,80 11,76 Q16,72 19,67' },
  warm: { lid: 0.82, brow: [-5, 1], mouth: 'M-17,73 C-9,82 9,82 17,73' },
  sad: { lid: 0.74, brow: [-13, 7], mouth: 'M-14,80 C-6,76 6,76 14,81' },
  closed: { lid: 0.5, brow: [0, 2], mouth: 'M-13,77 C-5,78 5,78 13,77', shut: true },
  shock: { lid: 1.24, brow: [-12, -10], mouth: 'M-9,77 Q0,74 9,77', gape: GAPES.shock },
  pain: { lid: 0.52, brow: [12, 5], mouth: 'M-15,80 Q0,74 15,80', gape: GAPES.pain },
  shout: { lid: 0.96, brow: [16, -8], mouth: 'M-16,76 Q0,70 16,76', gape: GAPES.shout },
};
/** Soren gives very little away. */
const ICE: Record<Expression, Look> = {
  neutral: { lid: 0.62, brow: [7, 2], mouth: LOOKS.neutral.mouth },
  cold: { lid: 0.5, brow: [13, 1], mouth: LOOKS.cold.mouth },
  angry: { lid: 0.62, brow: [19, -4], mouth: 'M-16,80 C-7,76 -3,75 0,76 C4,75 8,76 16,81' },
  smirk: { lid: 0.52, brow: [11, 0], mouth: 'M-14,78 C-5,79 3,79 9,76 Q15,73 18,69' },
  warm: { lid: 0.6, brow: [2, 4], mouth: 'M-15,75 C-8,79 8,79 15,74' },
  sad: { lid: 0.54, brow: [-2, 7], mouth: 'M-14,79 C-6,77 6,77 14,80' },
  closed: LOOKS.closed,
  shock: { lid: 1.12, brow: [-10, -9], mouth: LOOKS.shock.mouth, gape: GAPES.shock },
  pain: { lid: 0.48, brow: [10, 4], mouth: LOOKS.pain.mouth, gape: GAPES.pain },
  shout: { lid: 0.9, brow: [13, -9], mouth: LOOKS.shout.mouth, gape: GAPES.shout },
};

/** Cut of the eye: height near the nose, height toward the temple, and where the outer corner sits. */
const EYES = { blade: [-15, -22, -6], round: [-27, -25, 1], bold: [-18, -28, -4], cat: [-9, -25, -12], droop: [-21, -18, 4], hooded: [-12, -14, -3], sunk: [-20, -14, -2], almond: [-21, -27, -4] } as const;
/** Noses: shade on the far side, nostrils and tip, light on the ridge. */
const NOSES = {
  straight: ['M5,-14 C7,8 9,28 12,46 C9,52 5,54 2,55 C5,40 3,10 5,-14Z', 'M10,41 Q13,49 6,53 M-7,52 Q-3,55 1,54', 'M-1,18 L0,42'],
  broad: ['M7,-4 C9,14 11,30 19,42 C20,52 10,55 2,55 C6,42 5,16 7,-4Z', 'M15,38 Q23,48 13,52 M-15,38 Q-22,47 -13,52 M-7,54 Q0,58 7,54', 'M-2,24 Q-3,36 0,45'],
  button: ['M5,26 C8,34 11,40 12,45 C9,51 5,52 1,52 C5,44 5,36 5,26Z', 'M-7,49 Q-4,52 -1,50 M4,50 Q8,51 9,47', 'M-2,38 Q0,34 3,38'],
  fine: ['M4,0 C6,18 7,32 9,44 C7,49 4,51 1,51 C4,38 3,18 4,0Z', 'M8,42 Q10,48 5,50 M-5,49 Q-2,52 1,50', 'M-1,12 L0,40'],
  roman: ['M5,-22 C13,-6 15,16 15,46 C12,55 6,60 1,61 C5,46 7,12 5,-22Z', 'M14,44 Q18,53 9,57 M-11,46 Q-15,54 -8,57 M-4,60 Q0,63 4,60', 'M1,-6 Q6,8 2,48'],
  hook: ['M4,-20 C16,-4 15,22 11,42 C11,54 6,66 0,68 C5,50 7,12 4,-20Z', 'M12,44 Q17,52 9,56 M-11,46 Q-15,53 -8,57 M-6,60 Q0,72 6,60', 'M2,-8 Q9,8 2,46'],
} as const;
/** Brows, from the nose outward: how high the arch climbs, and whether it is brushed, bushy or drawn. */
interface Skin { base: string; shade: string; hollow: string; light: string; pen: string; line: string; lip: [upper: string, lower: string] }
interface Person {
  id: string;
  skin: Skin;
  /** Half-width at the cheekbones and at the corner of the jaw, height of that corner, half-width and height of the chin. */
  shape: [cheek: number, jaw: number, jawY: number, chin: number, chinY: number];
  neck: number;
  eye: { x: number; w: number; h: number; iris: [rim: string, mid: string, glow: string]; /** The eye on screen-right, when the two do not match. */ other?: [rim: string, mid: string, glow: string]; size?: number; lashes?: boolean; lash?: string; /** Outer corner lifted, in degrees. */ tilt?: number; tired?: boolean; cut?: keyof typeof EYES };
  brow: { fill: string; line: string; weight: number; drop?: number; /** Inner end raised (negative) for a gentler resting face. */ soft?: number; arch?: number; long?: number };
  mouth: { y: number; w: number; full: number };
  nose?: number;
  noseCut?: keyof typeof NOSES;
  looks?: Record<Expression, Look>;
  ears?: [boolean, boolean];
  /** Everything that belongs to this face alone, in head units: scars, creases, beard. */
  under?: ReactNode; over?: ReactNode;
}
function facePath([c, j, jy, k, cy]: Person['shape']) {
  const half = (s: 1 | -1) => ({ c: s * c, top: s * (c + 3), low: s * (c - 2), a: s * (c - 5), b: s * (j + 8), j: s * j, d: s * (j - 14), e: s * (k + 15), k: s * k, r: s * (c - 4) });
  const l = half(-1); const r = half(1);
  return `M${l.c},-60 C${l.top},-24 ${l.top},2 ${l.low},22 C${l.a},44 ${l.b},${jy - 16} ${l.j},${jy} C${l.d},${jy + 20} ${l.e},${cy - 14} ${l.k},${cy} Q0,${cy + 9} ${r.k},${cy} C${r.e},${cy - 14} ${r.d},${jy + 20} ${r.j},${jy} C${r.b},${jy - 16} ${r.a},44 ${r.low},22 C${r.top},2 ${r.top},-24 ${r.c},-60 C${r.r},-126 ${l.r},-126 ${l.c},-60Z`;
}
function shadePath([c, j, jy, k, cy]: Person['shape']) {
  const q = c / 84;
  return `M${c},-60 C${c + 3},-24 ${c + 3},2 ${c - 2},22 C${c - 5},44 ${j + 8},${jy - 16} ${j},${jy} C${j - 14},${jy + 20} ${k + 15},${cy - 14} ${k},${cy} Q8,${cy + 6} 0,${cy + 5} C16,${cy - 8} ${32 * q},${cy - 30} ${42 * q},${jy + 4} C${46 * q},70 ${44 * q},58 ${50 * q},46 C${62 * q},32 ${68 * q},14 ${69 * q},-6 C${70 * q},-34 ${68 * q},-60 ${64 * q},-80 C${76 * q},-82 ${83 * q},-74 ${c},-60Z`;
}
const Skull = ({ p }: { p: Person }) => {
  const { skin: s, shape, neck: n } = p;
  const [c, j, jy, , cy] = shape;
  const ny = cy + 24;
  const ears = p.ears ?? [true, true];
  return (
    <Head>
      <path d={`M${-n},70 C${-n},116 ${-n - 4},${ny - 20} ${-n - 17},${ny} Q0,${ny + 28} ${n + 17},${ny} C${n + 4},${ny - 20} ${n},116 ${n},70Z`} fill={s.base} stroke={s.pen} strokeWidth={3.2} />
      <path d={`M${-n},${cy - 38} C${-n * 0.6},${cy - 10} -14,${cy + 12} 0,${cy + 13} C14,${cy + 12} ${n * 0.7},${cy - 12} ${n},${cy - 38} L${n + 1},${cy - 10} C${n + 4},${ny - 18} ${n + 9},${ny - 8} ${n + 17},${ny} C${n - 5},${ny + 10} 22,${ny + 14} 8,${ny + 14} C16,${ny + 2} -24,${ny - 8} ${-n - 1},${cy - 16}Z`} fill={s.shade} />
      <path d={`M${-n * 0.7},${ny - 22} L-9,${ny + 10} M${n * 0.72},${ny - 24} L11,${ny + 10}`} stroke={s.line} strokeWidth={2} fill="none" opacity={0.7} />
      {([-1, 1] as const).map((k, i) => ears[i] && <g key={k} transform={`translate(${k * (c - 1)} 16) scale(${k} 1)`}><path d="M-3,-22 C16,-30 18,-6 11,14 C7,26 0,28 -5,22Z" fill={k < 0 ? s.base : s.shade} stroke={s.pen} strokeWidth={2.8} /><path d="M2,-14 C10,-16 9,0 4,10" stroke={s.line} strokeWidth={2} fill="none" /></g>)}
      <path d={facePath(shape)} fill={s.base} stroke={s.pen} strokeWidth={3.2} />
      {/* Light comes from screen-left: the far cheek and the underside of the jaw turn away from it. */}
      <path d={shadePath(shape)} fill={s.shade} opacity={0.85} />
      <path d={`M${-c + 4},30 C${-c + 14},44 ${-c + 26},54 ${-c + 40},58 C${-c + 30},64 ${-j + 4},72 ${-j + 1},${jy} C${-j - 7},62 ${-c + 7},46 ${-c + 4},30Z`} fill={s.hollow} opacity={0.7} />
      <path d={`M${-c + 13},14 C${-c + 24},22 ${-c + 36},24 ${-c + 46},22`} stroke={s.light} strokeWidth={6} fill="none" opacity={0.5} />
      {p.under}
    </Head>
  );
};

function Eye({ p, side, look, id }: { p: Person; side: -1 | 1; look: Look; id: string }) {
  const { eye, brow, skin } = p;
  const inner = look.brow[0] + (brow.soft ?? 0); const ba = brow.arch ?? 0; const bl = brow.long ?? 44;
  const o = look.lid; const [rim, mid, glow] = side > 0 && eye.other ? eye.other : eye.iris; const ink = eye.lash ?? '#1c1018'; const z = eye.size ?? 1;
  // Local x runs from the nose outward on both sides.
  const [ea, eb, ec] = EYES[eye.cut ?? 'blade'];
  const upper = `C-15,${ea * o} 7,${eb * o} 30,${ec}`; const q = ec + 6;
  const low = eye.cut === 'round' ? 6 : eye.cut === 'droop' ? 3 : 0;
  const almond = `M-26,6 ${upper} C20,${9 + low} -6,${13 + low} -26,6Z`;
  return (
    <g transform={`translate(${side * eye.x} 6) scale(${side * eye.w} ${eye.h}) rotate(${-(eye.tilt ?? 0)})`}>
      {eye.tired && <path d="M-22,13 C-8,24 14,24 30,8 C18,18 -4,20 -22,13Z" fill={skin.line} opacity={0.6} />}
      <g data-eye={look.shut ? 0.05 : 1}>
        <clipPath id={id}><path d={almond} /></clipPath>
        <path d={almond} fill="#fbf7f3" />
        <g clipPath={`url(#${id})`}>
          <g data-iris={side} >
            <g transform={`translate(2 -3) scale(${z / eye.w * 1.04} ${z / eye.h * 0.98})`}>
              <ellipse rx={12.6} ry={14.5} fill={rim} /><ellipse cy={1.5} rx={10.8} ry={12} fill={mid} />
              <path d="M-10.4,4 A10.6,11.4 0 0 0 10.4,4 Q0,9 -10.4,4Z" fill={glow} />
              <path d="M-6,6 L-9,11 M-2,7 L-3,13.5 M2,7 L3,13.5 M6,6 L9,11" stroke="#fff" strokeWidth={1} opacity={0.7} />
              <ellipse cy={-0.4} rx={4} ry={5.4} fill="#0c0810" />
              <ellipse cx={-side * 5} cy={-5} rx={3.6} ry={4} fill="#fff" /><circle cx={side * 5} cy={7} r={1.8} fill="#fff" />
            </g>
          </g>
          <path d={`M-26,6 ${upper} L30,${ec + 8 - 4 * o} C10,${(eb + 9) * o} -12,${(ea + 8) * o} -26,12Z`} fill="#4c3644" opacity={0.42} />
        </g>
        {/* Upper lashes: one tapered stroke that lifts away at the corner. */}
        <path d={`M-28,8 C-17,${(ea - 3) * o} 7,${(eb - 5) * o} 31,${ec - 4} C35,${q - 12} 40,${q - 15} 46,${q - 19} C43,${q - 11} 38,${q - 5} 31,${q - 3} C27,${q - 5} 24,${q - 7} 20,${(eb + 9) * o + q * 0.4} C4,${(eb + 4) * o} -14,${(ea + 5) * o} -28,8Z`} fill={ink} />
        <path d={`M26,${q - 8} L37,${q - 21} L31,${q - 7}Z`} fill={ink} />
        {eye.lashes && <><path d={`M14,${-16 * o} Q22,${-22 * o - 2} 25,${-27 * o - 3} Q24,${-18 * o} 21,${-13 * o}Z`} fill={ink} /><path d="M23,5.4 l5,4.6 M16,8.6 l3,5" stroke={ink} strokeWidth={1.6} /></>}
        <path d={`M30,${ec + 2} C24,${6 + low} 14,${10 + low} 2,${11.4 + low}`} stroke={skin.line} strokeWidth={2} fill="none" />
      </g>
      <path d={`M-20,${-9 + (ea + 6) * o} C-6,${-13 + eb * 0.9 * o} 12,${-12 + eb * 0.9 * o} 29,${ec - 7 - 5 * o}`} stroke={skin.line} strokeWidth={2} fill="none" />
      <g transform={`translate(0 ${brow.drop ?? 0})`}><path d={`M-27,${-24 + inner} C-8,${-33 + inner * 0.4} 16,${-41 - ba + look.brow[1] * 0.7} ${bl},${-32 + look.brow[1]} C18,${-41 - ba + 8 * brow.weight + look.brow[1] * 0.7} -6,${-33 + 10 * brow.weight + inner * 0.4} -28,${-24 + 10 * brow.weight + inner}Z`} fill={brow.fill} stroke={brow.line} strokeWidth={1.2} /></g>
    </g>
  );
}
const Features = ({ p, expression }: { p: Person; expression: Expression }) => {
  const look = (p.looks ?? LOOKS)[expression];
  const { skin: s, mouth: m } = p; const n = p.nose ?? 1; const [ns, nl, nh] = NOSES[p.noseCut ?? 'straight']; const my = m.y; const f = m.full;
  const talk = -636 + (78 + my) * SCALE;
  return (
    <>
      <Head>
        <Eye p={p} side={-1} look={look} id={`pt-l-${p.id}-${expression}`} />
        <Eye p={p} side={1} look={look} id={`pt-r-${p.id}-${expression}`} />
        {/* Nose: a plane of shade, a light on the ridge and the least line that will do. */}
        <g transform={`translate(0 -6) scale(${n} 1) translate(0 6)`}>
          <path d={ns} fill={s.shade} opacity={0.8} /><path d={nl} stroke={s.line} strokeWidth={2.6} fill="none" /><path d={nh} stroke={s.light} strokeWidth={3.4} fill="none" opacity={0.8} />
        </g>
        {p.over}
        <g data-mouth="rest" transform={`translate(0 ${my}) scale(${m.w} 1)`}>
          {look.gape ? <><path d={look.gape} fill="#4e1620" stroke={s.pen} strokeWidth={2.4} /><path d="M-9,75 Q0,71 9,75 L8,78 Q0,76 -8,78Z" fill="#fff6f0" /></> : (
            <>
              <path d={`M-12,76 C-6,${74 - 2 * f} -3,${74 - 2 * f} 0,${75 - f} C3,${74 - 2 * f} 6,${74 - 2 * f} 12,76 C5,77 -5,77 -12,76Z`} fill={s.lip[0]} opacity={0.85} />
              <path d={`M-10,79 Q0,${82 + 4 * f} 10,79 Q0,81 -10,79Z`} fill={s.lip[1]} />
              <path d={look.mouth} stroke={s.pen} strokeWidth={2.5} fill="none" />
              <path d={`M-7,${88 + 4 * f} Q0,${90 + 4 * f} 7,${88 + 4 * f}`} stroke={s.line} strokeWidth={2} fill="none" opacity={0.7} />
            </>
          )}
        </g>
      </Head>
      <g data-mouth="talk" style={{ display: 'none' }}><path d={`M-6.2,${talk - 4} Q0,${talk - 5.8} 6.2,${talk - 4} Q5.4,${talk + 3.8} 0,${talk + 4.2} Q-5.4,${talk + 3.8} -6.2,${talk - 4}Z`} fill="#4e1620" stroke={s.pen} strokeWidth={1.2} /><path d={`M-4.8,${talk - 4} Q0,${talk - 5} 4.8,${talk - 4} L4.2,${talk - 2.4} L-4.2,${talk - 2.4}Z`} fill="#fff6f0" /></g>
    </>
  );
};

/* ------------------------------------------------------------------- people --- */
const skins = {
  pale: { base: '#f6e3d7', shade: '#d9b3ab', hollow: '#e3c2b8', light: '#fffaf5', pen: '#3a2a3a', line: '#a87f84', lip: ['#c98f8d', '#dba5a0'] },
  kaelen: { base: '#c98d62', shade: '#95603f', hollow: '#ac7450', light: '#ecc096', pen: '#2f1712', line: '#784530', lip: ['#a0604a', '#b87358'] },
  tala: { base: '#dca67c', shade: '#ad7354', hollow: '#c68c68', light: '#f8d6b0', pen: '#371620', line: '#8c4c42', lip: ['#b0574f', '#cf7f72'] },
  lira: { base: '#d6a077', shade: '#a77050', hollow: '#cb9068', light: '#f3cfa6', pen: '#3a1c14', line: '#8a5340', lip: ['#b86555', '#cf8270'] },
  daki: { base: '#a8724d', shade: '#714732', hollow: '#875a3e', light: '#d6a27a', pen: '#24120d', line: '#51301f', lip: ['#7c4a38', '#8f5b46'] },
  vane: { base: '#d6cabb', shade: '#9a8b84', hollow: '#ab9d95', light: '#f4ecdf', pen: '#2c2430', line: '#75665f', lip: ['#9a7f7c', '#a98f8a'] },
  zephyr: { base: '#d9a67c', shade: '#aa7250', hollow: '#c48e67', light: '#f7d3ac', pen: '#33201a', line: '#8a5540', lip: ['#b0705a', '#c4866c'] },
  mayari: { base: '#e2b596', shade: '#b0806e', hollow: '#cf9f84', light: '#fbe2ca', pen: '#262348', line: '#8b5f66', lip: ['#a04f68', '#c0728a'] },
  dayaw: { base: '#cf9668', shade: '#965d3f', hollow: '#b57d54', light: '#f2c898', pen: '#30100f', line: '#7d4430', lip: ['#a35843', '#b96f56'] },
  alab: { base: '#cb946a', shade: '#935f43', hollow: '#ae7a56', light: '#efc49a', pen: '#2b1411', line: '#784631', lip: ['#9c5c48', '#b06f56'] },
} satisfies Record<string, Skin>;

const SOREN: Person = {
  id: 'so', skin: skins.pale as Skin, shape: [84, 66, 78, 19, 134], neck: 49, looks: ICE,
  eye: { x: 43, w: 1.04, h: 0.96, iris: ['#24406f', '#4f86bf', '#c9ecff'], lash: '#221a2a' }, brow: { fill: '#717d97', line: '#59647d', weight: 1 }, mouth: { y: 6, w: 1.14, full: 0.8 },
  // The pale cut across the bridge that Kaelen will know him by.
  over: <path d="M22,-8 C10,4 -4,14 -24,22 C-8,12 6,2 18,-12Z" fill="#fffdfb" stroke="#b67f80" strokeWidth={1.3} />,
};
const KAELEN: Person = {
  id: 'ka', skin: skins.kaelen as Skin, shape: [92, 74, 70, 17, 122], neck: 47, noseCut: 'broad', nose: 0.86,
  eye: { x: 46, w: 1.12, h: 1.2, cut: 'bold', iris: ['#7a3c06', '#e08a1c', '#ffe08a'], size: 1.06, tilt: 3 }, brow: { fill: '#1d1820', line: '#120e14', weight: 1.75, arch: -4, long: 40, drop: -2 }, mouth: { y: -2, w: 1.34, full: 0.7 },
  // Soot he never quite gets off, and a nick from the forge.
  over: <><path d="M40,46 L56,40 M44,52 L58,47" stroke="#6b3d2a" strokeWidth={3} opacity={0.5} /><path d="M-60,50 L-48,42" stroke="#f0c8a2" strokeWidth={3} /></>,
};
const LIRA: Person = {
  id: 'li', skin: skins.lira as Skin, shape: [92, 68, 62, 15, 106], neck: 32, noseCut: 'button',
  eye: { x: 47, w: 1.1, h: 1.44, cut: 'round', iris: ['#4e3608', '#a87a24', '#ffe39a'], size: 1.26, lashes: true, lash: '#2c1410' }, brow: { fill: '#5b3220', line: '#3d2115', weight: 0.6, drop: -12, soft: -9, arch: 3, long: 34 }, mouth: { y: -10, w: 0.78, full: 1.1 },
  over: <g opacity={0.55}><path d="M-66,34 l10,-5 M-60,42 l12,-6 M48,36 l10,5 M46,29 l12,6" stroke="#c9654e" strokeWidth={3.4} /><ellipse cx={-54} cy={38} rx={17} ry={8} fill="#e07a5c" opacity={0.5} /><ellipse cx={54} cy={38} rx={17} ry={8} fill="#c8603f" opacity={0.5} /></g>,
};
const TALA: Person = {
  id: 'ta', skin: skins.tala as Skin, shape: [90, 70, 66, 19, 112], neck: 34, noseCut: 'button', nose: 0.86,
  looks: { ...LOOKS, neutral: { lid: 0.82, brow: [-2, 1], mouth: 'M-14,77 C-6,79 6,79 14,76' }, cold: { ...LOOKS.cold, lid: 0.7, brow: [5, 0] }, angry: { ...LOOKS.angry, lid: 0.76, brow: [12, -3] }, warm: { ...LOOKS.warm, lid: 0.72 }, smirk: { lid: 0.72, brow: [2, -5], mouth: 'M-14,76 C-5,81 5,81 12,76 Q15,73 17,69' } },
  eye: { x: 46, w: 1.12, h: 1.3, cut: 'almond', iris: ['#3e0a12', '#8f1f2b', '#e8705c'], size: 1.2, lashes: true, lash: '#2c0d14', tilt: 3 }, brow: { fill: '#5c2630', line: '#48171f', weight: 0.62, drop: -9, soft: -4, arch: 1, long: 35 }, mouth: { y: -8, w: 0.86, full: 0.9 },
  // A little colour in the cheeks, and the mole she was teased for.
  over: <><ellipse cx={-55} cy={38} rx={17} ry={8} fill="#e2705c" opacity={0.3} /><ellipse cx={55} cy={38} rx={17} ry={8} fill="#cc5c4c" opacity={0.3} /><circle cx={52} cy={42} r={2.4} fill="#5a2a24" /></>,
};
/** The boys they were: rounder, softer, all eyes. */
const KAELEN_KID: Person = { ...KAELEN, id: 'kk', shape: [90, 64, 66, 15, 110], neck: 34, noseCut: 'button', eye: { ...KAELEN.eye, cut: 'round', w: 1.1, h: 1.46, size: 1.26, tilt: 0 }, brow: { ...KAELEN.brow, weight: 1, drop: -8, soft: -9 }, mouth: { y: -8, w: 0.95, full: 0.6 } };
const SOREN_KID: Person = { ...SOREN, id: 'sk', looks: LOOKS, shape: [88, 60, 66, 14, 110], neck: 32, noseCut: 'button', eye: { ...SOREN.eye, cut: 'bold', w: 1.12, h: 1.42, size: 1.24 }, brow: { ...SOREN.brow, weight: 0.8, drop: -8, soft: -12 }, mouth: { y: -8, w: 0.9, full: 0.7 }, over: undefined };
const ALAB: Person = {
  id: 'al', skin: skins.alab as Skin, shape: [82, 78, 88, 30, 140], neck: 56, noseCut: 'roman',
  eye: { x: 42, w: 1.02, h: 1.06, cut: 'hooded', iris: ['#4a1f0a', '#a8541a', '#ffb868'], tilt: 3 }, brow: { fill: '#1b0f0d', line: '#100807', weight: 1.45, arch: 6, long: 47 }, mouth: { y: 10, w: 1.34, full: 0.9 },
  over: <><path d="M-24,66 C-12,60 -5,61 0,64 C5,61 12,60 24,66 C12,68 -12,68 -24,66Z" transform="translate(0 6)" fill="#1d1213" /><path d="M-13,106 Q0,102 13,106 L8,134 L0,152 L-8,134Z" fill="#1d1213" stroke="#120b0c" strokeWidth={2} /><path d="M-3,112 L-1,142" stroke="#5a3a34" strokeWidth={2.4} /></>,
};
/** Fox-faced, freckled, and never entirely serious: one eye the forest, one the sky. */
const ZEPHYR: Person = {
  id: 'ze', skin: skins.zephyr as Skin, shape: [88, 60, 72, 11, 126], neck: 44, noseCut: 'button', nose: 1.12,
  looks: { ...LOOKS, neutral: { lid: 0.84, brow: [-1, -5], mouth: 'M-14,77 C-5,79 5,79 11,76 Q15,74 17,71' }, smirk: { lid: 0.7, brow: [4, -13], mouth: 'M-16,75 C-6,82 7,83 14,76 Q20,70 23,62' }, warm: { lid: 0.76, brow: [-6, -4], mouth: 'M-20,71 C-10,84 10,84 20,70' } },
  eye: { x: 46, w: 1.16, h: 1.1, cut: 'cat', iris: ['#0c4f30', '#2fae6c', '#b8ffcf'], other: ['#1b5590', '#56aee8', '#dcf6ff'], size: 1.04, tilt: 4, lash: '#4a3420' }, brow: { fill: '#b8934a', line: '#7d602a', weight: 1.05, drop: -7, arch: 5, long: 42 }, mouth: { y: 0, w: 1.3, full: 0.6 },
  over: <><path d="M-58,30 l1,1 M-48,36 l1,1 M-38,31 l1,1 M-52,43 l1,1 M36,31 l1,1 M46,37 l1,1 M56,30 l1,1 M50,43 l1,1 M-6,30 l1,1 M7,33 l1,1" stroke="#a4643f" strokeWidth={5} /><path d="M52,60 L38,74" stroke="#f7dcc0" strokeWidth={3.4} /></>,
};
/** An oval as smooth as a moon, wide-set eyes, a mouth that says only what it must. */
const MAYARI: Person = {
  id: 'ma', skin: skins.mayari as Skin, shape: [86, 64, 72, 16, 122], neck: 34, noseCut: 'fine', nose: 0.92,
  looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.8, brow: [-4, 3] }, cold: { ...LOOKS.cold, lid: 0.7, brow: [2, 2] }, sad: { ...LOOKS.sad, lid: 0.68 } },
  eye: { x: 48, w: 1.16, h: 1.2, cut: 'droop', iris: ['#322f78', '#7f86d2', '#eef0ff'], size: 1.12, lashes: true, lash: '#161437', tilt: 2 }, brow: { fill: '#232a5e', line: '#151a42', weight: 0.5, drop: -13, soft: -3, arch: 1, long: 40 }, mouth: { y: -3, w: 0.8, full: 1.7 },
  // A pearl dot under each eye: the mark of the keepers of the water.
  over: <g fill="#f6f8ff" stroke="#8a8fc0" strokeWidth={1.2}><circle cx={-50} cy={36} r={3.4} /><circle cx={50} cy={36} r={3.4} /><circle cx={0} cy={-44} r={4.4} /></g>,
};
/** Long, proud and polished; looks down his nose because it is long enough to. */
const DAYAW: Person = {
  id: 'dy', skin: skins.dayaw as Skin, shape: [84, 72, 90, 19, 142], neck: 51, noseCut: 'roman', nose: 0.9,
  looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.7, brow: [4, -6] }, cold: { ...LOOKS.cold, lid: 0.58 }, smirk: { lid: 0.62, brow: [7, -14], mouth: 'M-17,79 C-8,81 4,80 12,74 Q17,69 20,60' } },
  eye: { x: 42, w: 1.1, h: 0.98, cut: 'hooded', iris: ['#8a1606', '#ec7a1c', '#ffe48a'], tilt: 7, lashes: true, lash: '#2a0a0c' }, brow: { fill: '#35090f', line: '#1f0508', weight: 0.95, drop: -2, arch: 12, long: 49 }, mouth: { y: 8, w: 1.2, full: 1.3 },
  over: <><path d="M-46,30 L-58,37 M46,30 L58,37" stroke="#e6ac3e" strokeWidth={4.4} /><path d="M-93,36 L-93,44" stroke="#e6ac3e" strokeWidth={4} /><path d="M-99,48 L-93,43 L-87,48 L-93,70Z" fill="#e6ac3e" stroke="#30100f" strokeWidth={2} /></>,
};
/** An old trader of the Earth Kingdom: heavy jaw, tired lids, a beard kept short for the dust. */
const ENVOY_EARTH: Person = {
  id: 'ee', skin: { base: '#96644a', shade: '#65412e', hollow: '#7a4f39', light: '#c4906c', pen: '#22120c', line: '#4a2c1e', lip: ['#6f4234', '#855343'] }, shape: [94, 88, 80, 32, 130], neck: 62, noseCut: 'broad', nose: 1.16,
  eye: { x: 45, w: 0.96, h: 0.92, cut: 'droop', iris: ['#2a1608', '#6a4320', '#c99558'], tired: true, lash: '#1a0f0c' }, brow: { fill: '#6c625c', line: '#48403c', weight: 1.7, drop: 1 }, mouth: { y: 2, w: 1.16, full: 0.5 },
  over: <path d="M-88,30 C-90,86 -60,146 0,150 C60,146 90,86 88,30 C80,66 60,84 34,76 C18,60 -18,60 -34,76 C-60,84 -80,66 -88,30Z M-24,92 Q0,104 24,92 Q0,86 -24,92Z" fillRule="evenodd" fill="#776c66" stroke="#48403c" strokeWidth={2} />,
};
/** A forest envoy: long face, high arched brows, green paint on the chin. */
const ENVOY_NATURE: Person = {
  id: 'en', skin: { base: '#bd8259', shade: '#865539', hollow: '#a06b48', light: '#e6b48a', pen: '#2a1710', line: '#6e4430', lip: ['#8d4a3c', '#a5604e'] }, shape: [84, 62, 78, 14, 134], neck: 38, noseCut: 'roman', nose: 0.8,
  eye: { x: 43, w: 1.06, h: 0.98, cut: 'hooded', iris: ['#17381c', '#4f8a3e', '#cdeb9a'], lashes: true, lash: '#1c120c', tilt: 4 }, brow: { fill: '#3a2417', line: '#24150d', weight: 0.7, drop: -8, arch: 10, long: 44 }, mouth: { y: 5, w: 1.0, full: 1.2 },
  over: <path d="M0,112 L0,130 M-9,114 L-9,125 M9,114 L9,125" stroke="#4f8a4a" strokeWidth={4.6} />,
};
/** Twelve years old, and trusted with other people's secrets. */
const ATTENDANT: Person = {
  id: 'at', skin: { base: '#deb08b', shade: '#ab7a5e', hollow: '#cb9a78', light: '#f8dcc0', pen: '#2c1c26', line: '#8b5f52', lip: ['#b9675c', '#cd8376'] }, shape: [90, 64, 60, 15, 104], neck: 30, noseCut: 'button',
  eye: { x: 46, w: 1.06, h: 1.36, cut: 'round', iris: ['#1c3350', '#4c7fae', '#d6efff'], size: 1.22, lash: '#1e1620' }, brow: { fill: '#2b2230', line: '#1c1620', weight: 0.7, drop: -10, soft: -8, long: 34 }, mouth: { y: -10, w: 0.76, full: 0.8 },
};
const GREY: HairTone = { pen: '#3a3536', shine: '#e2dedb', tones: [['#aaa4a1', '#7b7575'], ['#8f8986', '#625c5d'], ['#6d6768', '#4a4546']] };
const DAKI: Person = {
  id: 'da', skin: skins.daki as Skin, shape: [98, 92, 84, 38, 136], neck: 74, noseCut: 'broad', nose: 1.3, ears: [true, false],
  eye: { x: 47, w: 0.92, h: 0.9, cut: 'droop', iris: ['#2c1a10', '#7a5530', '#d8a868'], tired: true, lash: '#1a0f0c' }, brow: { fill: '#8f8986', line: '#5b5556', weight: 2.1, drop: 3 }, mouth: { y: 4, w: 1.1, full: 0.6 },
  under: (
    <>
      <path d="M-56,-84 C-30,-94 20,-94 52,-82 M-50,-68 C-24,-77 18,-77 46,-66 M-40,-52 C-20,-58 14,-58 36,-51" stroke="#51301f" strokeWidth={2.6} fill="none" opacity={0.7} />
      <path d="M-70,-96 C-50,-112 -14,-116 10,-112" stroke="#d6a27a" strokeWidth={9} fill="none" opacity={0.55} />
    </>
  ),
  over: (
    <>
      <path d="M-6,-24 L-8,-10 M7,-26 L8,-11 M-82,4 l-10,-6 M-82,12 l-11,3 M82,4 l8,-5 M-30,44 C-44,56 -50,66 -52,78 M30,44 C44,56 50,66 52,78" stroke="#51301f" strokeWidth={2.8} fill="none" />
      {/* Beard in two weights, then the braid that reaches his chest. */}
      <Locks hair={GREY} of={[
        ...both([[[[-90, 30], [-100, 90], [-78, 150], [-56, 196]], 22, 2], [[[-76, 60], [-84, 110], [-62, 164], [-40, 206]], 21, 1], [[[-54, 74], [-62, 120], [-44, 176], [-26, 214]], 20, 1], [[[-32, 92], [-38, 130], [-26, 180], [-12, 216]], 18, 0]]),
        [[[0, 96], [-4, 130], [0, 180], [0, 218]], 18, 0],
        ...both([[[[-2, 62], [-22, 56], [-42, 66], [-62, 98]], 11, 0]]),
      ]} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(0 ${212 + i * 42}) scale(${1 - i * 0.13})`}><path d="M-34,-8 C-18,-22 6,-10 4,16 C-6,34 -30,24 -34,-8Z" fill="#aaa4a1" stroke="#3a3536" strokeWidth={3} /><path d="M34,-8 C18,-22 -6,-10 -4,16 C6,34 30,24 34,-8Z" fill="#8f8986" stroke="#3a3536" strokeWidth={3} /><path d="M-26,-4 Q-10,-6 -2,14 M26,-4 Q12,-4 6,12" stroke="#e2dedb" strokeWidth={2.6} fill="none" /></g>)}
      <rect x={-20} y={394} width={40} height={20} rx={4} fill="#c79a4a" stroke="#3a1f0c" strokeWidth={4} /><path d="M-14,414 L0,470 L14,414Z" fill="#8f8986" stroke="#3a3536" strokeWidth={3} />
    </>
  ),
};
const VANE: Person = {
  id: 'va', skin: skins.vane as Skin, shape: [84, 50, 86, 12, 150], neck: 50, noseCut: 'hook', looks: { ...LOOKS, neutral: { ...ICE.neutral }, cold: { ...ICE.cold }, smirk: { ...LOOKS.smirk, lid: 0.6, brow: [12, -4] }, angry: { ...LOOKS.angry, lid: 0.66 } },
  eye: { x: 41, w: 0.94, h: 0.94, cut: 'sunk', iris: ['#6b5204', '#d8b41c', '#fff29a'], size: 0.92, tired: true, lash: '#2a2028' }, brow: { fill: '#83766c', line: '#5d524b', weight: 0.55, drop: 0, arch: 12, long: 40 }, mouth: { y: 17, w: 1.5, full: 0.2 },
  under: (
    <>
      {/* Shaved skull, sunken eyes and cheeks. */}
      <path d="M-82,-52 C-78,-122 78,-122 82,-52 C60,-84 -60,-84 -82,-52Z" fill="#a0948b" opacity={0.6} /><path d="M-56,-96 C-34,-112 -6,-114 14,-110" stroke="#f9f2e6" strokeWidth={9} fill="none" opacity={0.7} />
      <path d="M-76,-12 C-60,-22 -30,-22 -14,-4 C-12,16 -26,28 -46,28 C-66,28 -78,12 -76,-12Z M76,-12 C60,-22 30,-22 14,-4 C12,16 26,28 46,28 C66,28 78,12 76,-12Z" fill="#8c7c7a" opacity={0.55} />
      <path d="M-72,38 C-56,58 -46,78 -42,104 C-54,94 -62,84 -66,72Z M72,38 C56,58 46,78 42,104 C54,94 62,84 66,72Z" fill="#857772" opacity={0.75} />
    </>
  ),
  over: <path d="M-24,46 C-32,58 -36,70 -36,84 M24,46 C32,58 36,70 36,84 M-5,-22 L-6,-9 M6,-23 L6,-10" stroke="#75665f" strokeWidth={2.6} fill="none" />,
};

/* --------------------------------------------------------------------- hair --- */
const SILVER: HairTone = { pen: '#4a546e', shine: '#fff', tones: [['#eef2f9', '#c5cede'], ['#d6dde9', '#a6b1c7'], ['#a9b4c9', '#7f8ba5']] };
const COAL: HairTone = { pen: '#0b090d', shine: '#77707f', tones: [['#37323e', '#1f1b25'], ['#2a2630', '#17141b'], ['#1a171e', '#0f0d12'], ['#f5f6fa', '#c3c9d8']] };
const BROWN: HairTone = { pen: '#341a10', shine: '#d08a58', tones: [['#8a5232', '#5f341f'], ['#744228', '#4c2918'], ['#573020', '#381d13']] };
const WINE: HairTone = { pen: '#22060d', shine: '#c93c50', tones: [['#641728', '#3a0b16'], ['#4d101d', '#2d0810'], ['#370a14', '#1e050b']] };
const RAVEN: HairTone = { pen: '#0b0606', shine: '#74524a', tones: [['#2e1d1c', '#190f0f'], ['#231515', '#120a0a'], ['#170d0d', '#0c0606']] };
const WHEAT: HairTone = { pen: '#5f4820', shine: '#fffdf0', tones: [['#f7eabb', '#dcc27c'], ['#ead596', '#c5a55c'], ['#c9aa62', '#9c7e40']] };
const MIDNIGHT: HairTone = { pen: '#0a0c26', shine: '#6f86e4', tones: [['#2a3574', '#171d4a'], ['#202962', '#121740'], ['#161b48', '#0b0e2c']] };
const EMBER: HairTone = { pen: '#1c0508', shine: '#b03a44', tones: [['#521019', '#2e080e'], ['#3e0c14', '#22060a'], ['#2b080e', '#150305']] };
/** The mass of hair over the skull, with one band of light. */
const Crown = ({ hair, lit }: { hair: HairTone; lit?: number }) => (
  <>
    <path d="M-92,-20 C-112,-88 -84,-146 -30,-160 C28,-174 90,-148 100,-84 C106,-54 100,-32 94,-14 C92,-54 78,-82 40,-104 L18,-110 C-30,-100 -76,-70 -92,-20Z" fill={hair.tones[1][0]} stroke={hair.pen} strokeWidth={2.8} />
    <path d="M52,-152 C88,-136 104,-98 100,-58 C98,-40 96,-26 94,-14 C92,-54 80,-80 46,-102 C66,-112 66,-134 52,-152Z" fill={hair.tones[2][0]} opacity={0.8} />
    {lit !== undefined && <path d="M-74,-104 C-62,-122 -48,-132 -34,-138 M-22,-141 L-8,-144 M44,-146 C58,-140 70,-130 78,-116" stroke={hair.shine} strokeWidth={lit} fill="none" />}
  </>
);
const Shine = ({ hair, w = 8 }: { hair: HairTone; w?: number }) => <path d="M-74,-100 C-62,-118 -48,-128 -34,-134 M-22,-137 L-8,-140 M44,-142 C58,-136 70,-126 78,-112" stroke={hair.shine} strokeWidth={w} fill="none" />;

const sorenBack = (
  <Head>
    <path d="M-86,-96 C-128,-40 -118,60 -108,120 C-100,160 100,160 108,120 C118,60 128,-40 86,-96Z" fill="#76829c" stroke={SILVER.pen} strokeWidth={2.6} />
    <Locks hair={SILVER} of={both([[[[-88, -40], [-124, 40], [-112, 120], [-134, 196]], 24, 2], [[[-76, 20], [-96, 90], [-84, 140], [-98, 214]], 22, 2], [[[-50, 60], [-62, 120], [-52, 160], [-62, 220]], 20, 2]])} />
  </Head>
);
const sorenFront = (
  <Head>
    <Crown hair={{ ...SILVER, tones: [SILVER.tones[0], ['#e2e8f2', '#a9b5cb'], SILVER.tones[2]] }} />
    <Locks hair={SILVER} of={[
      [[[-10, -150], [-92, -132], [-122, -60], [-108, 34]], 19, 1], [[[-22, -146], [-86, -118], [-112, -30], [-96, 74]], 17, 0],
      [[[36, -150], [104, -128], [122, -60], [108, 40]], 18, 1], [[[30, -146], [92, -118], [112, -34], [98, 84]], 16, 1],
      // The side swept back from his left temple.
      [[[18, -134], [60, -124], [92, -86], [92, -8]], 15, 0], [[[20, -128], [50, -112], [72, -80], [84, -34]], 13, 0], [[[20, -126], [40, -108], [52, -84], [62, -50]], 9, 1],
      // The fringe that falls over his right eye.
      [[[14, -140], [-46, -136], [-88, -80], [-86, 20]], 17, 1], [[[16, -138], [-34, -126], [-72, -74], [-66, 38]], 17, 0], [[[18, -136], [-18, -118], [-48, -70], [-42, 24]], 15, 0],
      [[[20, -132], [0, -112], [-22, -72], [-20, -2]], 12, 0], [[[20, -130], [10, -108], [4, -76], [2, -30]], 8, 1],
    ]} />
    <path d="M-40,-150 C-84,-110 -98,-50 -90,10 M-6,-152 C-50,-130 -76,-84 -78,-20 M46,-150 C84,-116 100,-64 100,-10 M18,-134 C4,-104 -8,-70 -10,-34 M28,-134 C52,-112 70,-84 76,-52" stroke="#7d8aa5" strokeWidth={1.6} fill="none" opacity={0.8} />
    <Shine hair={SILVER} />
    {/* A crystal drop from his right ear, half hidden. */}
    <path d="M-93,44 L-93,60" stroke="#eef3fb" strokeWidth={3} /><path d="M-99,66 L-93,56 L-87,66 L-93,96Z" fill="#9fd0f6" stroke="#3a2a3a" strokeWidth={2.2} /><path d="M-93,60 L-93,90" stroke="#fff" strokeWidth={1.6} />
  </Head>
);
const sorenKidFront = (
  <Head>
    <Crown hair={{ ...SILVER, tones: [SILVER.tones[0], ['#e2e8f2', '#a9b5cb'], SILVER.tones[2]] }} />
    <Locks hair={SILVER} of={[
      ...both([[[[-20, -150], [-98, -130], [-118, -50], [-100, 46]], 18, 1]]),
      [[[8, -152], [-58, -136], [-92, -84], [-82, 0]], 19, 0], [[[10, -152], [-34, -128], [-62, -80], [-54, -8]], 18, 0], [[[14, -152], [68, -134], [96, -88], [84, -4]], 19, 1],
      [[[14, -152], [48, -128], [64, -84], [58, -14]], 17, 0], [[[12, -152], [-10, -122], [-28, -78], [-22, -14]], 16, 0], [[[14, -152], [24, -122], [28, -80], [20, -22]], 15, 0],
    ]} />
    <Shine hair={SILVER} />
  </Head>
);
/** Charcoal, cut with a forge knife, going every way at once. */
const kaelenBack = (
  <Head>
    <path d="M-84,-110 C-112,-40 -104,40 -78,84 L78,84 C104,40 112,-40 84,-110Z" fill="#141117" />
    <Locks hair={COAL} of={[...both([
      [[[-50, -120], [-104, -140], [-134, -120], [-166, -128]], 24, 2], [[[-60, -76], [-112, -78], [-140, -44], [-172, -44]], 25, 2], [[[-64, -20], [-108, 0], [-122, 34], [-148, 40]], 23, 2], [[[-56, 30], [-90, 60], [-94, 90], [-120, 104]], 20, 2], [[[-30, 60], [-52, 90], [-50, 116], [-66, 134]], 18, 2],
    ]), [[[-30, -130], [-62, -172], [-58, -196], [-86, -214]], 22, 1], [[[0, -130], [-16, -180], [12, -206], [28, -228]], 23, 1], [[[40, -130], [72, -166], [80, -188], [112, -200]], 22, 1]]} />
  </Head>
);
const kaelenFront = (
  <Head>
    <Crown hair={COAL} />
    <Locks hair={COAL} of={[
      [[[-20, -150], [-90, -140], [-118, -80], [-128, -34]], 20, 1], [[[-24, -144], [-88, -112], [-104, -40], [-92, 34]], 17, 0],
      [[[36, -150], [104, -136], [122, -84], [136, -44]], 20, 1], [[[34, -146], [90, -114], [108, -40], [94, 40]], 17, 1],
      [[[24, -150], [74, -132], [92, -78], [78, -2]], 18, 0], [[[14, -152], [52, -122], [62, -76], [46, -12]], 18, 0], [[[6, -152], [26, -120], [22, -70], [36, -30]], 14, 1],
      [[[0, -152], [-46, -134], [-80, -76], [-70, 6]], 18, 1], [[[4, -152], [-22, -122], [-48, -72], [-36, -4]], 17, 0], [[[10, -152], [2, -118], [-16, -70], [-2, -14]], 16, 0], [[[14, -150], [14, -118], [6, -84], [16, -42]], 10, 1],
      // The one white streak, over his right temple.
      [[[-22, -156], [-84, -146], [-108, -76], [-82, 34]], 15, 3], [[[-26, -152], [-72, -130], [-86, -70], [-62, -14]], 7, 3],
      [[[2, -150], [-10, -172], [-34, -180], [-52, -200]], 14, 0], [[[20, -150], [30, -178], [54, -184], [62, -206]], 14, 0],
    ]} />
    <Shine hair={COAL} w={7} />
  </Head>
);
const liraBack = (
  <Head>
    <path d="M-90,-100 C-132,-30 -122,80 -112,150 C-104,206 104,206 112,150 C122,80 132,-30 90,-100Z" fill="#4c2918" stroke={BROWN.pen} strokeWidth={2.6} />
    <Locks hair={BROWN} of={both([[[[-92, -30], [-128, 60], [-108, 150], [-136, 226]], 25, 2], [[[-76, 40], [-100, 110], [-82, 170], [-100, 244]], 23, 1], [[[-46, 70], [-60, 130], [-48, 180], [-58, 246]], 22, 2]])} />
  </Head>
);
const liraFront = (
  <Head>
    <Crown hair={BROWN} />
    <Locks hair={BROWN} of={[
      ...both([[[[-20, -150], [-98, -130], [-122, -40], [-104, 90]], 19, 1], [[[-22, -146], [-90, -110], [-106, -20], [-86, 60]], 16, 0]]),
      // A straight, soft fringe that stops at her brows.
      [[[-6, -152], [-62, -134], [-88, -88], [-78, -12]], 19, 0], [[[14, -152], [68, -134], [92, -88], [80, -10]], 19, 1], [[[-2, -152], [-42, -128], [-62, -86], [-52, -20]], 18, 0], [[[10, -152], [48, -128], [64, -86], [54, -20]], 18, 0],
      [[[0, -152], [-20, -124], [-32, -82], [-24, -26]], 17, 0], [[[8, -152], [28, -124], [36, -82], [28, -28]], 16, 0], [[[4, -152], [2, -122], [0, -84], [4, -34]], 15, 0],
    ]} />
    <Shine hair={BROWN} w={9} />
  </Head>
);
const TALA_FRONT: LockSpec[] = [
  ...both([[[[-10, -150], [-96, -136], [-122, -44], [-98, 66]], 20, 1], [[[-16, -148], [-88, -112], [-110, -6], [-86, 96]], 16, 0]]),
  // A soft, full fringe swept to one side, long enough at the edges to frame the cheeks.
  [[[26, -152], [-34, -146], [-92, -96], [-84, 2]], 22, 1], [[[28, -152], [-18, -138], [-70, -94], [-66, -22]], 22, 0], [[[30, -152], [-2, -132], [-46, -92], [-42, -30]], 21, 0], [[[32, -152], [14, -128], [-20, -92], [-14, -34]], 19, 0], [[[34, -152], [28, -126], [10, -92], [14, -38]], 17, 1],
  [[[32, -152], [74, -142], [100, -88], [86, 2]], 20, 1], [[[32, -150], [58, -130], [76, -88], [70, -20]], 19, 0], [[[33, -150], [44, -126], [48, -90], [42, -36]], 16, 0],
];
const talaBack = <Head><path d="M-84,-100 C-104,-40 -98,30 -78,84 L78,84 C98,30 104,-40 84,-100Z" fill="#26070e" stroke={WINE.pen} strokeWidth={2.6} /></Head>;
const talaFront = (
  <Head>
    <Crown hair={WINE} /><Locks hair={WINE} of={TALA_FRONT} />
    <path d="M-10,-152 C-50,-150 -84,-120 -96,-72 M10,-154 C52,-150 88,-118 100,-66" stroke={WINE.pen} strokeWidth={1.8} fill="none" opacity={0.7} />
    <Shine hair={WINE} w={9} />
  </Head>
);
const alabBack = <Head><path d="M-82,-100 C-98,-40 -90,20 -76,56 L76,56 C90,20 98,-40 82,-100Z" fill="#120b0c" stroke={RAVEN.pen} strokeWidth={2.6} /></Head>;
const alabFront = (
  <Head>
    {/* Swept back hard and bound: an officer's knot in an imperial cuff. */}
    <Locks hair={RAVEN} of={[[[[-20, -150], [-40, -190], [-20, -226], [6, -232]], 22, 1], [[[20, -150], [44, -190], [30, -226], [0, -234]], 22, 0]]} />
    <path d="M-88,0 C-104,-80 -78,-150 0,-162 C78,-150 104,-80 88,0 C84,-40 72,-72 50,-88 C26,-104 -26,-104 -50,-88 C-72,-72 -84,-40 -88,0Z" fill={RAVEN.tones[1][0]} stroke={RAVEN.pen} strokeWidth={2.8} />
    <Locks hair={RAVEN} of={both([[[[-86, 6], [-96, -60], [-70, -124], [-12, -160]], 12, 0, 0.1], [[[-74, -56], [-66, -96], [-40, -130], [-6, -160]], 13, 1, 0.1], [[[-44, -86], [-36, -110], [-20, -134], [-2, -160]], 13, 0, 0.1]])} />
    <Locks hair={RAVEN} of={[[[[-50, -96], [-76, -84], [-74, -46], [-84, -16]], 6, 0]]} />
    <rect x={-34} y={-182} width={68} height={24} rx={6} fill="#b9752e" stroke="#2b1411" strokeWidth={4} /><path d="M-28,-176 L18,-176" stroke="#ffd08a" strokeWidth={4} />
  </Head>
);

/** Blown forward and sideways by a wind that never quite leaves him. */
const zephyrBack = (
  <Head>
    <path d="M-86,-104 C-110,-40 -100,40 -80,78 L80,78 C100,40 110,-40 86,-104Z" fill={WHEAT.tones[2][1]} stroke={WHEAT.pen} strokeWidth={2.6} />
    <Locks hair={WHEAT} of={[
      ...both([[[[-60, -40], [-104, -20], [-116, 26], [-150, 40]], 20, 2], [[[-56, 20], [-88, 50], [-92, 84], [-122, 104]], 18, 2]]),
      [[[-40, -120], [-100, -150], [-130, -130], [-164, -150]], 22, 2], [[[-56, -90], [-116, -96], [-136, -70], [-176, -80]], 22, 1], [[[50, -110], [100, -140], [116, -120], [140, -136]], 20, 2],
    ]} />
  </Head>
);
const zephyrFront = (
  <Head>
    <Crown hair={WHEAT} />
    <Locks hair={WHEAT} of={[
      [[[20, -152], [-70, -160], [-118, -96], [-116, -20]], 20, 1], [[[24, -148], [-60, -140], [-100, -60], [-92, 40]], 16, 0],
      [[[24, -150], [98, -146], [118, -80], [104, 0]], 19, 1], [[[22, -146], [84, -124], [104, -50], [88, 44]], 15, 0],
      [[[34, -152], [-26, -150], [-80, -100], [-84, -16]], 19, 0], [[[36, -150], [-8, -136], [-54, -92], [-58, -14]], 18, 0], [[[36, -148], [6, -128], [-26, -88], [-22, -22]], 16, 1],
      [[[36, -148], [28, -122], [14, -86], [20, -34]], 14, 0], [[[34, -150], [62, -130], [70, -84], [54, -22]], 16, 0],
      // Two tufts that no comb has ever beaten.
      [[[14, -148], [-4, -186], [-44, -196], [-74, -222]], 17, 0], [[[34, -148], [40, -184], [18, -206], [10, -232]], 14, 1], [[[46, -146], [82, -176], [104, -178], [126, -196]], 14, 1],
    ]} />
    <Shine hair={WHEAT} w={9} />
  </Head>
);
/** Straight as falling water, parted in the middle, with pearls on silver pins. */
const mayariBack = (
  <Head>
    <path d="M-88,-104 C-126,-30 -112,90 -104,180 C-96,214 96,214 104,180 C112,90 126,-30 88,-104Z" fill={MIDNIGHT.tones[2][1]} stroke={MIDNIGHT.pen} strokeWidth={2.6} />
    <Locks hair={MIDNIGHT} of={both([[[[-92, -40], [-118, 50], [-104, 140], [-114, 250]], 22, 2], [[[-74, 30], [-92, 100], [-80, 170], [-88, 256]], 21, 1], [[[-48, 70], [-58, 130], [-50, 190], [-54, 256]], 20, 2]])} />
  </Head>
);
const PIN = ({ x, y, r, w = 1 }: { x: number; y: number; r: number; w?: number }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${w})`}><path d="M0,24 L0,-20" stroke="#e8eef8" strokeWidth={6} /><path d="M2,24 L2,-20" stroke="#8d97b4" strokeWidth={2} /><circle cy={-30} r={12} fill="#f4f5fc" stroke="#6d7398" strokeWidth={2.6} /><path d="M4,-22 A10,10 0 0 0 9,-32" stroke="#b9bedd" strokeWidth={3} fill="none" /><circle cx={-4} cy={-34} r={3.4} fill="#fff" /></g>;
const mayariFront = (
  <Head>
    <Crown hair={MIDNIGHT} />
    <Locks hair={MIDNIGHT} of={[
      ...both([[[[-2, -152], [-88, -146], [-116, -50], [-98, 110]], 17, 1], [[[-2, -148], [-78, -128], [-104, -30], [-84, 90]], 14, 0], [[[0, -150], [-56, -140], [-92, -92], [-88, -8]], 15, 0], [[[0, -148], [-40, -132], [-72, -98], [-80, -46]], 10, 0]]),
    ]} />
    <path d="M0,-152 L0,-112" stroke={MIDNIGHT.pen} strokeWidth={2.4} />
    <Shine hair={MIDNIGHT} w={10} />
    {/* A crescent on a fine silver chain lies along the parting. */}
    <path d="M-82,-84 C-56,-104 -28,-104 0,-84 C28,-104 56,-104 82,-84" stroke="#dfe6f4" strokeWidth={3.4} fill="none" /><path d="M-13,-84 A14,14 0 1 0 13,-84 A11,9 0 1 1 -13,-84Z" fill="#f2f5ff" stroke="#6d7398" strokeWidth={2.2} />
    {[-56, -28, 28, 56].map((x) => <circle key={x} cx={x} cy={-99} r={4.4} fill="#fbfbff" stroke="#6d7398" strokeWidth={1.6} />)}
    <PIN x={-92} y={-112} r={-48} /><PIN x={-70} y={-140} r={-30} w={0.8} /><PIN x={92} y={-110} r={50} /><PIN x={72} y={-138} r={32} w={0.8} />
  </Head>
);
const dayawBack = <Head><path d="M-82,-104 C-104,-30 -100,60 -92,120 C-60,146 60,146 92,120 C100,60 104,-30 82,-104Z" fill={EMBER.tones[2][1]} stroke={EMBER.pen} strokeWidth={2.6} /><Locks hair={EMBER} of={both([[[[-80, -10], [-104, 50], [-96, 96], [-112, 144]], 17, 2], [[[-58, 40], [-70, 90], [-62, 126], [-72, 158]], 16, 1]])} /></Head>;
const dayawFront = (
  <Head>
    <path d="M-88,2 C-106,-80 -80,-154 0,-168 C80,-154 106,-80 88,2 C86,-40 74,-74 52,-92 C26,-108 -26,-108 -52,-92 C-74,-74 -86,-40 -88,2Z" fill={EMBER.tones[1][0]} stroke={EMBER.pen} strokeWidth={2.8} />
    {/* Slicked straight back: nothing about him is out of place by accident. */}
    <Locks hair={EMBER} of={both([[[[-86, 20], [-100, -56], [-72, -126], [-14, -166]], 12, 0, 0.1], [[[-78, -46], [-72, -96], [-44, -134], [-8, -166]], 14, 1, 0.1], [[[-52, -86], [-42, -114], [-24, -140], [-3, -166]], 13, 0, 0.1], [[[-24, -98], [-18, -122], [-10, -146], [-1, -166]], 10, 1, 0.1]])} />
    <Locks hair={EMBER} of={[[[[34, -100], [66, -92], [72, -54], [58, -22]], 6, 0]]} />
    {/* The solar circlet. */}
    {[-90, -60, -30, 0, 30, 60, 90].map((x, i) => <path key={x} transform={`translate(${x} ${-104 - 22 * Math.cos(x / 62)}) rotate(${x * 0.42})`} d={`M-10,8 L0,${i % 2 ? -44 : i === 3 ? -96 : -72} L10,8Z`} fill={i % 2 ? '#c4822a' : '#eab54a'} stroke="#30100f" strokeWidth={3} />)}
    {[-60, 0, 60].map((x) => <path key={x} transform={`translate(${x} ${-104 - 22 * Math.cos(x / 62)}) rotate(${x * 0.42})`} d={`M-3,2 L0,${x ? -56 : -78} L0,2Z`} fill="#fff0b0" />)}
    <path d="M-100,-84 C-60,-132 60,-132 100,-84 L97,-62 C58,-110 -58,-110 -97,-62Z" fill="#eab54a" stroke="#30100f" strokeWidth={3} /><path d="M-92,-82 C-56,-122 30,-124 60,-108" stroke="#fff3c4" strokeWidth={4} fill="none" /><path d="M0,-134 L13,-113 L0,-88 L-13,-113Z" fill="#ff5230" stroke="#30100f" strokeWidth={3} /><path d="M-5,-116 L0,-126" stroke="#ffd0b0" strokeWidth={3} />
  </Head>
);

const turban = (
  <Head>
    <path d="M-100,-44 C-124,-120 -84,-186 0,-192 C84,-186 124,-120 100,-44 C60,-78 -60,-78 -100,-44Z" fill="#c98a3c" stroke="#22120c" strokeWidth={3.4} /><path d="M30,-188 C96,-168 122,-110 100,-44 C82,-62 62,-70 44,-72 C70,-108 66,-156 30,-188Z" fill="#855321" />
    <path d="M-102,-70 C-60,-130 40,-146 104,-96 M-88,-124 C-40,-170 40,-176 88,-140 M-60,-66 C-10,-104 60,-108 102,-66" stroke="#6b3f18" strokeWidth={5} fill="none" /><circle cy={-88} r={15} fill="#3f8a86" stroke="#22120c" strokeWidth={4} />
  </Head>
);
const bobBack = <Head><path d="M-86,-100 C-110,-40 -104,40 -86,86 L86,86 C104,40 110,-40 86,-100Z" fill="#11163a" stroke="#0a0c26" strokeWidth={2.6} /></Head>;
const natureFront = (
  <Head>
    <Crown hair={BROWN} lit={6} />
    <Locks hair={BROWN} of={both([[[[-8, -152], [-84, -138], [-108, -50], [-92, 96]], 17, 1], [[[-6, -150], [-60, -128], [-88, -70], [-84, 14]], 15, 0], [[[-4, -148], [-34, -124], [-60, -84], [-66, -34]], 11, 1]])} />
    {[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${i * 30} ${-128 + i * i * 6}) rotate(${i * 17})`} d="M0,12 Q22,-20 0,-58 Q-22,-20 0,12Z" fill={i % 2 ? '#5d9148' : '#93c468'} stroke="#17281a" strokeWidth={3} />)}
  </Head>
);
const attendantFront = (
  <Head>
    <Crown hair={MIDNIGHT} />
    <Locks hair={MIDNIGHT} of={[...both([[[[-14, -150], [-96, -130], [-118, -50], [-100, 36]], 18, 1], [[[-4, -152], [-60, -136], [-90, -90], [-82, -14]], 18, 0]]), [[[0, -152], [-30, -126], [-44, -84], [-36, -26]], 18, 0], [[[4, -152], [26, -126], [40, -84], [34, -28]], 18, 0], [[[2, -152], [0, -122], [-4, -84], [0, -34]], 15, 1]]} />
    <path d="M-96,-70 Q0,-126 98,-70" stroke="#e6f2ff" strokeWidth={11} fill="none" /><path d="M-96,-70 Q0,-126 98,-70" stroke="#5f86c4" strokeWidth={4} fill="none" />
  </Head>
);
/* ---- Arcs 3 and 4 --- */
const LAKAN: Person = {
  id: 'lk', skin: { base: '#b4734a', shade: '#7c4a2f', hollow: '#955c3b', light: '#e6ad7c', pen: '#2a130c', line: '#5e3520', lip: ['#8a4f3a', '#a26149'] }, shape: [98, 88, 80, 34, 134], neck: 72, noseCut: 'broad', nose: 1.16,
  looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.8, brow: [8, -2] }, cold: { ...LOOKS.cold, lid: 0.66, brow: [14, -2] } },
  eye: { x: 47, w: 1.02, h: 1, cut: 'blade', iris: ['#6a2f06', '#e88a1c', '#ffe08a'], tilt: 2, lash: '#1c0e0a' }, brow: { fill: '#1f1412', line: '#120a09', weight: 1.9, arch: 2, long: 46, drop: 1 }, mouth: { y: 3, w: 1.32, full: 1 },
  // War-paint of ochre: two bars and a mountain.
  over: <g fill="none"><path d="M-84,26 L-34,34 M-80,44 L-40,50 M84,26 L34,34 M80,44 L40,50" stroke="#8a3f0c" strokeWidth={10} /><path d="M-84,26 L-34,34 M-80,44 L-40,50 M84,26 L34,34 M80,44 L40,50" stroke="#ffb544" strokeWidth={5.5} /><path d="M-16,-62 L0,-86 L16,-62 M0,104 L0,128" stroke="#ffb544" strokeWidth={6} /><path d="M-60,-34 L-52,-8" stroke="#e6ad7c" strokeWidth={4} /></g>,
};
const HIRAYA: Person = {
  id: 'hi', skin: { base: '#c98e62', shade: '#935d41', hollow: '#b17850', light: '#f0c699', pen: '#1d1a10', line: '#6f4630', lip: ['#9a4a44', '#bb6a5c'] }, shape: [87, 62, 72, 14, 122], neck: 34, noseCut: 'fine', nose: 0.94,
  looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.86, brow: [7, -6] }, cold: { ...LOOKS.cold, lid: 0.7, brow: [13, -7] } },
  eye: { x: 46, w: 1.16, h: 1.24, cut: 'cat', iris: ['#3f5a08', '#b6b81e', '#fff08a'], size: 1.14, lashes: true, lash: '#0e2418', tilt: 6 }, brow: { fill: '#1d4a34', line: '#0f2c1e', weight: 0.8, drop: -8, arch: 8, long: 41 }, mouth: { y: 0, w: 0.92, full: 1.4 },
  over: <g fill="none" stroke="#7be08a"><path d="M-62,30 q10,12 24,6 M-58,42 q8,8 18,4 M62,30 q-10,12 -24,6 M58,42 q-8,8 -18,4" strokeWidth={4} /><path d="M0,-70 q9,12 0,26 q-9,-14 0,-26Z" fill="#d8f07a" strokeWidth={2} /></g>,
};
const AMIHAN: Person = {
  id: 'am', skin: { base: '#b98464', shade: '#855743', hollow: '#9a6a51', light: '#dfb28e', pen: '#2a1a16', line: '#6b4536', lip: ['#8c5a50', '#a06f62'] }, shape: [86, 70, 80, 20, 128], neck: 34, noseCut: 'broad', nose: 0.94,
  eye: { x: 45, w: 0.98, h: 0.9, cut: 'droop', iris: ['#174a2c', '#56b878', '#d8ffe0'], tired: true, lash: '#2a1f1c' }, brow: { fill: '#e6ebe6', line: '#a9b4ac', weight: 1, drop: -3, soft: -4, long: 44 }, mouth: { y: 4, w: 1, full: 0.6 },
  under: <path d="M-50,-76 C-24,-88 20,-88 48,-74 M-46,-62 C-22,-72 18,-72 42,-60 M-36,-48 C-16,-54 14,-54 32,-47" stroke="#6b4536" strokeWidth={2.4} fill="none" opacity={0.7} />,
  over: <><path d="M-78,6 l-9,-6 M-78,14 l-10,2 M78,6 l9,-6 M78,14 l10,2 M-28,46 C-40,58 -46,70 -46,82 M28,46 C40,58 46,70 46,82 M-20,96 l4,10 M20,96 l-4,10" stroke="#6b4536" strokeWidth={2.6} fill="none" /><path d="M-60,28 l22,8 M60,28 l-22,8 M0,-44 L0,-20" stroke="#4fae6a" strokeWidth={4.4} /></>,
};
const MAGITING: Person = {
  id: 'mg', skin: { base: '#bb7f58', shade: '#855238', hollow: '#9c6748', light: '#e4b088', pen: '#2c100d', line: '#6c3d2b', lip: ['#8d4d3d', '#a1614e'] }, shape: [92, 82, 88, 28, 140], neck: 62, noseCut: 'roman', nose: 1.06,
  looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.74, brow: [6, -3] } },
  eye: { x: 44, w: 1.02, h: 0.94, cut: 'hooded', iris: ['#7a1a08', '#e0781c', '#ffdc8a'], tired: true, lash: '#25100d', tilt: 2 }, brow: { fill: '#5e4440', line: '#3d2a28', weight: 1.6, arch: 6, long: 47 }, mouth: { y: 6, w: 1.1, full: 0.7 },
  under: <path d="M-52,-76 C-26,-88 20,-88 50,-74 M-44,-60 C-22,-70 18,-70 40,-58" stroke="#6c3d2b" strokeWidth={2.6} fill="none" opacity={0.6} />,
  over: <><path d="M-92,30 C-94,96 -62,158 0,176 C62,158 94,96 92,30 C84,70 62,86 36,74 C18,58 -18,58 -36,74 C-62,86 -84,70 -92,30Z M-25,88 Q0,100 25,88 Q0,82 -25,88Z" fillRule="evenodd" fill="#4a3432" stroke="#25100d" strokeWidth={2.4} /><path d="M-74,74 C-62,120 -36,150 -10,164 M74,74 C62,120 36,150 10,164 M-20,110 L-10,160 M20,110 L10,160" stroke="#a08a84" strokeWidth={5} fill="none" /></>,
};
/** The Sixth King. Put this face next to Kaelen's and the argument is over. */
const KARIMLAN: Person = {
  ...KAELEN, id: 'kr', shape: [92, 80, 80, 24, 134], neck: 58, looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.78, brow: [6, -2] } },
  eye: { ...KAELEN.eye, h: 1.02, size: 1, cut: 'blade' }, mouth: { y: 5, w: 1.2, full: 0.8 },
  over: <path d="M-26,92 C-30,112 -20,140 0,146 C20,140 30,112 26,92 Q0,108 -26,92Z M-24,66 Q0,54 24,66 Q12,64 0,68 Q-12,64 -24,66Z" fill="#26222b" stroke="#120e14" strokeWidth={2} />,
};
const BATHALA: Person = {
  id: 'ba', skin: { base: '#ffdca0', shade: '#dba858', hollow: '#eec27a', light: '#fffbe6', pen: '#7a4a14', line: '#b8833a', lip: ['#c98a44', '#e0a860'] }, shape: [88, 72, 86, 22, 136], neck: 52, noseCut: 'straight', nose: 1,
  looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.66, brow: [-3, 1] } },
  eye: { x: 45, w: 1.12, h: 1, cut: 'almond', iris: ['#ffb84a', '#fff0b0', '#ffffff'], lashes: true, lash: '#8a5a1c' }, brow: { fill: '#fff6d8', line: '#d8a850', weight: 0.9, arch: 8, long: 46 }, mouth: { y: 4, w: 0.96, full: 1.1 },
  over: <g fill="#fffbe0" stroke="#d8963a" strokeWidth={2}><circle cy={-52} r={11} /><circle cx={-54} cy={36} r={4} /><circle cx={54} cy={36} r={4} /></g>,
};
const FOREST: HairTone = { pen: '#04140e', shine: '#5fd092', tones: [['#1f6a4a', '#0f3f2c'], ['#185539', '#0b3122'], ['#103f2b', '#07241a']] };
const DAWNWHITE: HairTone = { pen: '#b8842e', shine: '#fff', tones: [['#fffdf0', '#ffe0a0'], ['#fff0c4', '#f0c878'], ['#f6d898', '#d8a850']] };
const long = (hair: HairTone, fill: string) => <Head><path d="M-90,-100 C-132,-30 -122,80 -112,150 C-104,206 104,206 112,150 C122,80 132,-30 90,-100Z" fill={fill} stroke={hair.pen} strokeWidth={2.6} /><Locks hair={hair} of={both([[[[-92, -30], [-128, 60], [-108, 150], [-136, 226]], 25, 2], [[[-76, 40], [-100, 110], [-82, 170], [-100, 244]], 23, 1], [[[-46, 70], [-60, 130], [-48, 180], [-58, 246]], 22, 2]])} /></Head>;
/** Hair combed back off the brow, from the temples to the crown. */
const swept = (hair: HairTone, extra?: ReactNode) => <Head><path d="M-90,4 C-108,-80 -82,-156 0,-170 C82,-156 108,-80 90,4 C88,-40 76,-76 52,-94 C26,-110 -26,-110 -52,-94 C-76,-76 -88,-40 -90,4Z" fill={hair.tones[1][0]} stroke={hair.pen} strokeWidth={2.8} /><Locks hair={hair} of={both([[[[-88, 24], [-104, -56], [-74, -128], [-14, -170]], 14, 0, 0.1], [[[-78, -46], [-72, -98], [-44, -136], [-8, -170]], 15, 1, 0.1], [[[-52, -88], [-42, -116], [-24, -142], [-3, -170]], 14, 0, 0.1], [[[-24, -100], [-18, -124], [-10, -148], [-1, -170]], 11, 1, 0.1]])} />{extra}</Head>;
const spikes = (n: number, h: number, a: string, b: string, pen: string) => <>{Array.from({ length: n }, (_, i) => { const x = -84 + (168 * i) / (n - 1); return <path key={i} transform={`translate(${x} ${-104 - 24 * Math.cos(x / 60)}) rotate(${x * 0.38})`} d={`M-11,8 L0,${i === (n - 1) / 2 ? -h * 1.4 : i % 2 ? -h * 0.62 : -h} L11,8Z`} fill={i % 2 ? b : a} stroke={pen} strokeWidth={3.4} />; })}<path d="M-100,-82 C-60,-132 60,-132 100,-82 L97,-58 C58,-108 -58,-108 -97,-58Z" fill={a} stroke={pen} strokeWidth={3.4} /></>;
const lakanFront = swept(RAVEN, <>
  <Locks hair={RAVEN} of={[[[[-10, -166], [-46, -214], [-18, -250], [26, -262]], 26, 0, 0.4], [[[10, -166], [40, -206], [30, -240], [58, -248]], 22, 1, 0.4], [[[0, -168], [-4, -206], [14, -232], [-14, -262]], 20, 1, 0.4]]} />
  <path d="M-98,-72 C-60,-122 60,-122 98,-72" stroke="#22120c" strokeWidth={26} fill="none" />{Array.from({ length: 9 }, (_, i) => { const x = -88 + i * 22; return <circle key={i} cx={x} cy={-76 - 32 * Math.cos(x / 62)} r={11} fill={['#d8a24a', '#3f8a86', '#c96a35'][i % 3]} stroke="#22120c" strokeWidth={3} />; })}<path d="M0,-132 L16,-108 L0,-82 L-16,-108Z" fill="#ffbe4e" stroke="#22120c" strokeWidth={3.4} />
</>);
const blossom = (x: number, y: number, k: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${k})`}><circle r={24} fill="#ffe07a" opacity={0.35} />{[0, 72, 144, 216, 288].map((r) => <path key={r} transform={`rotate(${r})`} d="M0,-2 Q11,-12 0,-24 Q-11,-12 0,-2Z" fill="#fff0a8" stroke="#8a6a14" strokeWidth={2} />)}<circle r={5.6} fill="#ff9a2e" /></g>;
const hirayaFront = (
  <Head>
    <Crown hair={FOREST} lit={6} />
    <Locks hair={FOREST} of={[...both([[[[-10, -152], [-92, -140], [-116, -48], [-100, 104]], 17, 1], [[[-10, -150], [-74, -126], [-100, -50], [-84, 40]], 14, 0]]), [[[20, -152], [-30, -140], [-78, -92], [-74, -22]], 17, 0], [[[24, -152], [-6, -130], [-44, -90], [-46, -34]], 14, 1], [[[24, -152], [70, -130], [94, -84], [82, -6]], 17, 0]]} />
    {/* A braid worn as a crown, with the fireflies' own flowers in it. */}
    {[-84, -62, -38, -12, 14, 40, 64, 86].map((x, i) => <ellipse key={x} transform={`translate(${x} ${-104 - 30 * Math.cos(x / 62)}) rotate(${x * 0.5 + (i % 2 ? 24 : -24)})`} rx={18} ry={11} fill={i % 2 ? '#1f6a4a' : '#2f8a60'} stroke="#04140e" strokeWidth={3} />)}
    {blossom(-66, -122, 1)}{blossom(-20, -142, 0.72)}{blossom(74, -112, 0.86)}
  </Head>
);
const amihanFront = swept(SILVER, <>{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${i * 28} ${-128 + i * i * 6}) rotate(${i * 16})`} d="M0,10 Q20,-26 0,-74 Q-20,-26 0,10Z" fill={i % 2 ? '#4f8a52' : '#7fb86a'} stroke="#17281a" strokeWidth={3} />)}<path d="M-98,-78 C-60,-126 60,-126 98,-78" stroke="#e2b84e" strokeWidth={11} fill="none" /><circle cy={-112} r={12} fill="#7affb4" stroke="#17281a" strokeWidth={3.4} /></>);
const IRONGREY: HairTone = { pen: '#25100d', shine: '#c8b4ae', tones: [['#6a4c48', '#432c2a'], ['#543a37', '#36221f'], ['#40292a', '#28171a']] };
const magitingFront = swept(IRONGREY, <>{spikes(9, 62, '#f0b84a', '#b8761e', '#30100f')}<path d="M0,-150 L16,-122 L0,-90 L-16,-122Z" fill="#ff4a2e" stroke="#30100f" strokeWidth={3.4} /></>);
const karimlanFront = swept(COAL, <><Locks hair={COAL} of={[[[[-26, -100], [-40, -120], [-48, -140], [-20, -168]], 11, 3, 0.3], [[[-86, 14], [-100, -40], [-84, -110], [-30, -160]], 9, 3, 0.2]]} />{spikes(7, 66, '#25212c', '#0f0d13', '#e6b44e')}<circle cy={-120} r={14} fill="#ffcf5a" /><circle cx={3} cy={-120} r={11.4} fill="#08060a" /></>);
const bathalaFront = swept(DAWNWHITE, <>{spikes(11, 88, '#ffd25e', '#fff2b8', '#8a5a14')}<circle cy={-122} r={17} fill="#fffbe0" stroke="#8a5a14" strokeWidth={3.4} /></>);
/* ---- The crowns of the five kingdoms, and who serves them ---- */
const STORMGREY: HairTone = { pen: '#1a2034', shine: '#c4d2f0', tones: [['#5a6684', '#3c4662'], ['#475270', '#2e3750'], ['#343d58', '#1f263a']] };
const BRONZE: HairTone = { pen: '#2a1208', shine: '#f0b070', tones: [['#8a4a24', '#5c2e16'], ['#6f3a1c', '#482310'], ['#522a14', '#331809']] };
const BEARD = (col: string, pen: string, long: number) => <><path d={`M-86,34 C-88,92 -66,146 -34,${150 + long * 0.6} Q0,${176 + long} 34,${150 + long * 0.6} C66,146 88,92 86,34 C78,70 60,84 36,74 C18,60 -18,60 -36,74 C-60,84 -78,70 -86,34Z M-24,88 Q0,100 24,88 Q0,82 -24,88Z`} fillRule="evenodd" fill={col} stroke={pen} strokeWidth={2.4} /><path d={`M-60,84 C-50,118 -34,142 -16,${156 + long * 0.7} M60,84 C50,118 34,142 16,${156 + long * 0.7} M0,112 L0,${160 + long * 0.8}`} stroke={pen} strokeWidth={2.2} fill="none" opacity={0.6} /></>;
const BATO: Person = {
  ...HIRAYA, id: 'bt', skin: { base: '#a96a44', shade: '#74442c', hollow: '#8d5637', light: '#dc9c6c', pen: '#24100a', line: '#57301f', lip: ['#8a3f30', '#b05c46'] }, shape: [90, 70, 76, 20, 124],
  eye: { x: 46, w: 1.14, h: 1.2, cut: 'almond', iris: ['#6a3a08', '#d8952a', '#ffe29a'], size: 1.1, lashes: true, lash: '#1c0c08', tilt: 4 }, brow: { fill: '#3a1c0e', line: '#241008', weight: 1.05, drop: -6, arch: 7, long: 42 }, mouth: { y: 1, w: 1, full: 1.3 },
  over: <path d="M0,-74 L9,-60 L0,-46 L-9,-60Z M-70,38 L-52,44 M70,38 L52,44" fill="#ffb84e" stroke="#ffb84e" strokeWidth={4} />,
};
const ALONZO: Person = { ...MAGITING, id: 'al', skin: { ...AMIHAN.skin }, looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.8, brow: [2, 1] } }, eye: { ...MAGITING.eye, iris: ['#2a3a5a', '#8aa4d0', '#e8f2ff'] }, brow: { ...MAGITING.brow, fill: '#e4e8f0', line: '#a4adbf' }, over: BEARD('#e9edf5', '#8d97ae', 34) };
const LAWIN: Person = { ...LAKAN, id: 'lw', looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.78, brow: [0, 1] } }, under: MAGITING.under, eye: { ...LAKAN.eye, iris: ['#1c4a44', '#58c0ac', '#e0fff6'], tired: true }, brow: { ...LAKAN.brow, fill: '#eef0f2', line: '#a8b0b8' }, over: <>{BEARD('#f2f3f5', '#98a2ae', 12)}<path d="M-82,8 L-40,18 M82,8 L40,18" stroke="#58c0ac" strokeWidth={6} /></> };
const MALAKOR: Person = { ...VANE, id: 'mk', skin: { ...KAELEN.skin }, eye: { ...VANE.eye, iris: ['#1a2a80', '#6a94ff', '#f0f6ff'] }, brow: { ...VANE.brow, fill: '#2a3248', line: '#161c2c' }, over: <><path d="M-58,-30 L-30,8 L-46,14 L-22,62" stroke="#c8dcff" strokeWidth={5} fill="none" /><path d="M-24,92 C-28,112 -18,136 0,142 C18,136 28,112 24,92 Q0,106 -24,92Z" fill="#2a3248" stroke="#12182a" strokeWidth={2} /></> };
const BAGWIS: Person = { ...MAGITING, id: 'bg', shape: [88, 66, 84, 18, 138], looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.62, brow: [10, -4] } }, eye: { ...MAGITING.eye, iris: ['#2a4a5a', '#8ad0dc', '#f0ffff'], cut: 'blade' }, brow: { ...MAGITING.brow, fill: '#8f9ab4', line: '#5a6580' }, over: <path d="M-30,64 Q0,50 30,64 Q14,64 0,70 Q-14,64 -30,64Z M-12,100 L0,156 L12,100Z" fill="#8f9ab4" stroke="#444e68" strokeWidth={2} /> };
const REYNA: Person = { ...MAYARI, id: 'ry', shape: [86, 60, 74, 14, 126], looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.68, brow: [8, -3] } }, eye: { ...MAYARI.eye, cut: 'cat', iris: ['#1a2a7a', '#6a8cf0', '#e8f0ff'] } };
const GUBAT: Person = { ...KARIMLAN, id: 'gb', skin: { ...AMIHAN.skin, base: '#a78a5e', shade: '#6f5c40', hollow: '#877050', light: '#d0b684' }, looks: { ...LOOKS, neutral: { ...LOOKS.neutral, lid: 0.6, brow: [9, -5] } }, eye: { ...KAELEN.eye, cut: 'hooded', h: 0.92, iris: ['#6a5a08', '#e8c83a', '#fff6b0'] }, over: <path d="M-88,18 C-70,-2 -66,30 -48,38 M88,18 C70,-2 66,30 48,38 M-70,62 C-56,54 -52,78 -40,80 M70,62 C56,54 52,78 40,80 M-14,-70 Q0,-40 14,-70" stroke="#d8b43a" strokeWidth={4.6} fill="none" /> };
const KAPITAN: Person = { ...MAGITING, id: 'kp', skin: { ...LAKAN.skin }, eye: { ...MAGITING.eye, iris: ['#4a2a10', '#b87a3a', '#ffe0b0'] }, brow: { ...MAGITING.brow, fill: '#2a1a16', line: '#160c0a' }, over: <>{BEARD('#33211c', '#140a08', 2)}<path d="M36,-60 L52,-8 M58,18 L64,44" stroke="#e8b898" strokeWidth={5} /></> };
/** The king's sister, who took the ships over the sea: the same white streak that Kaelen has. */
const DALAYA: Person = { ...MAYARI, id: 'dl', skin: { ...KAELEN.skin }, shape: [88, 64, 74, 16, 126], eye: { ...MAYARI.eye, iris: ['#6a3a08', '#e8a42a', '#fff0b0'], tilt: 4 }, brow: { ...MAYARI.brow, fill: '#1c181f', line: '#0e0b10' } };
const dalayaFront = <Head><Crown hair={COAL} lit={6} /><Locks hair={COAL} of={[...both([[[[-10, -152], [-92, -140], [-114, -48], [-98, 116]], 18, 1], [[[-10, -150], [-74, -126], [-100, -50], [-84, 44]], 14, 0]]), [[[20, -152], [-30, -140], [-78, -92], [-74, -14]], 17, 3], [[[24, -152], [70, -132], [88, -84], [80, -12]], 15, 1]]} /><path d="M-92,-84 C-56,-126 56,-126 92,-84" stroke="#e6b44e" strokeWidth={9} fill="none" /><circle cy={-114} r={13} fill="#ffcf5a" stroke="#120e14" strokeWidth={3} /><circle cx={3} cy={-114} r={9.6} fill="#08060a" /></Head>;
const batoFront = <Head><Crown hair={BRONZE} lit={6} /><Locks hair={BRONZE} of={[...both([[[[-10, -152], [-92, -140], [-114, -48], [-96, 100]], 18, 1], [[[-10, -150], [-74, -126], [-100, -50], [-84, 34]], 14, 0]]), [[[20, -152], [-30, -140], [-78, -92], [-74, -22]], 17, 0], [[[24, -152], [70, -132], [88, -84], [80, -20]], 15, 1]]} /><path d="M-98,-76 C-60,-126 60,-126 98,-76 L94,-54 C58,-104 -58,-104 -94,-54Z" fill="#c98436" stroke="#24100a" strokeWidth={3} />{[-60, -30, 0, 30, 60].map((x, i) => <path key={x} transform={`translate(${x} ${-98 - 22 * Math.cos(x / 62)}) rotate(${x * 0.4})`} d={`M-12,0 L-6,${i === 2 ? -52 : -30} L6,${i === 2 ? -52 : -30} L12,0Z`} fill={i % 2 ? '#3f8a86' : '#e8a94e'} stroke="#24100a" strokeWidth={2.6} />)}</Head>;
const plume = (a: string, b: string, pen: string) => <>{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${i * 27} ${-126 + i * i * 6}) rotate(${i * 19})`} d="M0,10 C18,-30 14,-70 0,-96 C-14,-70 -18,-30 0,10Z M0,4 L0,-80" fill={i % 2 ? a : b} stroke={pen} strokeWidth={2.8} />)}<path d="M-98,-74 C-60,-122 60,-122 98,-74" stroke={pen} strokeWidth={20} fill="none" /><path d="M-98,-74 C-60,-122 60,-122 98,-74" stroke={b} strokeWidth={12} fill="none" /></>;
const reynaFront = <>{mayariFront}<Head>{spikes(9, 70, '#dfe8fa', '#6d8fd8', '#1a2450')}<circle cy={-124} r={15} fill="#8fd0ff" stroke="#1a2450" strokeWidth={3} /></Head></>;
const PEOPLE = { bato: BATO, alonzo: ALONZO, lawin: LAWIN, malakor: MALAKOR, bagwis: BAGWIS, reyna: REYNA, dalaya: DALAYA, gubat: GUBAT, kapitan: KAPITAN, lakan: LAKAN, hiraya: HIRAYA, amihan: AMIHAN, magiting: MAGITING, karimlan: KARIMLAN, bathala: BATHALA,  envoyEarth: ENVOY_EARTH, envoyNature: ENVOY_NATURE, attendant: ATTENDANT, zephyr: ZEPHYR, mayari: MAYARI, dayaw: DAYAW, soren: SOREN, kaelen: KAELEN, lira: LIRA, tala: TALA, alab: ALAB, daki: DAKI, vane: VANE, kaelenKid: KAELEN_KID, sorenKid: SOREN_KID };
const HAIR: Record<keyof typeof PEOPLE, [back: ReactNode, front: ReactNode]> = {
  lakan: [null, lakanFront], hiraya: [long(FOREST, '#0b3122'), hirayaFront], amihan: [long(SILVER, '#8b96ae'), amihanFront], magiting: [null, magitingFront], karimlan: [long(COAL, '#0f0d12'), karimlanFront], bathala: [long(DAWNWHITE, '#f0c878'), bathalaFront],
  bato: [long(BRONZE, '#482310'), batoFront], alonzo: [long(SILVER, '#a6b1c7'), swept(SILVER, <path d="M-98,-74 C-60,-122 60,-122 98,-74 L94,-56 C58,-102 -58,-102 -94,-56Z M0,-150 L16,-116 L0,-86 L-16,-116Z" fill="#e0b85a" stroke="#4a3410" strokeWidth={3} />)],
  lawin: [null, swept(SILVER, plume('#f4f6f8', '#58b0a0', '#16302c'))], malakor: [null, swept(STORMGREY)], bagwis: [long(STORMGREY, '#2e3750'), swept(STORMGREY, plume('#dfe8fa', '#8a9cc8', '#1a2034'))],
  dalaya: [long(COAL, '#0f0d12'), dalayaFront], reyna: [mayariBack, reynaFront], gubat: [long(BROWN, '#381d13'), natureFront], kapitan: [null, swept(RAVEN)],
  envoyEarth: [null, turban], envoyNature: [liraBack, natureFront], attendant: [bobBack, attendantFront],
  zephyr: [zephyrBack, zephyrFront], mayari: [mayariBack, mayariFront], dayaw: [dayawBack, dayawFront],
  soren: [sorenBack, sorenFront], kaelen: [kaelenBack, kaelenFront], lira: [liraBack, liraFront], tala: [talaBack, talaFront], alab: [alabBack, alabFront], daki: [null, null], vane: [null, null],
  kaelenKid: [kaelenBack, kaelenFront],
  sorenKid: [<Head key="b"><path d="M-84,-100 C-110,-40 -104,40 -84,92 L84,92 C104,40 110,-40 84,-100Z" fill="#8b96ae" stroke={SILVER.pen} strokeWidth={2.6} /></Head>, sorenKidFront],
};
/** Everybody's hair, for the back of the head. */
export const HAIR_TONES = { SILVER, COAL, BROWN, WINE, RAVEN, WHEAT, MIDNIGHT, EMBER, FOREST, DAWNWHITE, IRONGREY, STORMGREY, BRONZE, GREY };
/** What a design needs to wear one of these heads. */
export const portraitOf = (who: keyof typeof PEOPLE) => ({
  portrait: { skull: <Skull p={PEOPLE[who]} />, features: (e: Expression) => <Features p={PEOPLE[who]} expression={e} /> },
  back: HAIR[who][0], front: HAIR[who][1],
});
/** Pen for simulated locks that grow out of a portrait. */
export const HAIR_INK: Record<'soren' | 'kaelen' | 'lira' | 'tala' | 'alab' | 'zephyr' | 'mayari' | 'dayaw', [string, number]> = { zephyr: [WHEAT.pen, 1.1], mayari: [MIDNIGHT.pen, 1.1], dayaw: [EMBER.pen, 1.1], soren: [SILVER.pen, 1.1], kaelen: [COAL.pen, 1.2], lira: [BROWN.pen, 1.1], tala: [WINE.pen, 1.1], alab: [RAVEN.pen, 1.1] };
