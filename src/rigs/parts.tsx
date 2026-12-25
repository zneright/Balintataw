import type { ReactNode } from 'react';
import type { Expression } from '../types/episode';

export const INK = '#0a0708';
export type Pt = [number, number];

/** Closed path whose edges bow outward: turns a zig-zag of points into hair locks and cloth. */
export function curvy(pts: Pt[], bow = 0.14) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[(i + 1) % pts.length];
    d += ` Q${((x0 + x1) / 2 + (y1 - y0) * bow).toFixed(1)},${((y0 + y1) / 2 - (x1 - x0) * bow).toFixed(1)} ${x1},${y1}`;
  }
  return d + 'Z';
}

export interface Tone { base: string; shade: string; light?: string }

/** Arm or leg segment drawn from the joint at 0,0 down to 0,len: ink line, base tone, cel shadow, muscle light. */
export function Limb({ w0, w1, len, tone, bulge = 3 }: { w0: number; w1: number; len: number; tone: Tone; bulge?: number }) {
  // Forearms leave the elbow uninked so the arm reads as one form.
  const open = len < 96;
  const m = len * 0.38;
  const d = `M${-w0},0 C${-w0 - bulge},${m} ${-w1 - bulge},${len * 0.6} ${-w1},${len} Q0,${len + w1 * 0.9} ${w1},${len} C${w1 + bulge},${len * 0.6} ${w0 + bulge},${m} ${w0},0 Q0,${-w0 * 1.1} ${-w0},0Z`;
  const s = `M${w0 * 0.25},${-w0 * 0.4} C${w0 * 0.1},${m} ${w1 * 0.5},${len * 0.6} ${w1 * 0.2},${len + w1 * 0.4} Q${w1 * 0.8},${len + w1 * 0.3} ${w1},${len} C${w1 + bulge},${len * 0.6} ${w0 + bulge},${m} ${w0},0 Q${w0 * 0.7},${-w0 * 0.4} ${w0 * 0.25},${-w0 * 0.4}Z`;
  return (
    <>
      <path d={d} fill={tone.base} stroke={open ? 'none' : INK} strokeWidth={2.6} strokeLinejoin="round" />
      {open && <path d={d.slice(0, d.lastIndexOf(' Q'))} fill="none" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />}
      <path d={s} fill={tone.shade} />
      {tone.light && <path d={`M${-w0 * 0.55},${len * 0.1} Q${-w0 * 0.8 - bulge},${m} ${-w1 * 0.6},${len * 0.72}`} fill="none" stroke={tone.light} strokeWidth={2.6} strokeLinecap="round" opacity={0.65} />}
    </>
  );
}

/** Every hand a body needs, one shown at a time: hanging, held out, or closed round something. The thumb is at +x. */
export type HandShape = 'rest' | 'open' | 'fist';
export function Fist({ tone, y = 0, s = 1 }: { tone: Tone; y?: number; s?: number }) {
  const line = { stroke: INK, strokeWidth: 1.3, opacity: 0.6, fill: 'none', strokeLinecap: 'round' as const };
  return (
    <g transform={`translate(0 ${y}) scale(${s})`}>
      <g data-hand="rest">
        <path d="M-8,-8 C-12,2 -13,10 -11,18 C-11,27 -10,35 -6,38 C-3,40 -1,39 0,36 C3,39 6,36 6,32 C9,32 10,27 10,22 C12,12 10,2 8,-8Z" fill={tone.base} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
        <path d="M3,-6 C6,6 6,20 2,36 C5,38 6,35 6,32 C9,32 10,27 10,22 C12,12 10,2 8,-8Z" fill={tone.shade} />
        <path d="M-6,21 C-7,28 -6,33 -5,37 M0,21 C0,27 0,32 0,36 M5,20 C6,25 6,29 6,32" {...line} />
        <path d="M8,-1 C14,4 16,12 14,21 C13,26 9,26 9,21 C9,15 8,11 4,8Z" fill={tone.base} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      </g>
      <g data-hand="open">
        <path d="M-8,-8 C-12,2 -13,9 -12,16 L-18,32 C-19,37 -14,38 -13,34 L-8,22 L-9,41 C-9,46 -3,46 -3,41 L-1,23 L2,43 C3,48 8,47 8,42 L5,22 L12,37 C14,41 18,39 17,35 L11,17 C11,8 10,0 8,-8Z" fill={tone.base} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
        <path d="M9,0 C16,3 22,8 26,15 C28,20 23,22 20,18 C16,14 12,13 8,13Z" fill={tone.base} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <path d="M-7,12 C-3,16 3,16 8,11" {...line} />
      </g>
      <g data-hand="fist">
        <path d="M-9,-7 C-14,2 -14,12 -11,19 C-7,25 6,26 11,20 C15,12 14,2 9,-7Z" fill={tone.base} stroke={INK} strokeWidth={2.3} strokeLinejoin="round" />
        <path d="M4,-6 C8,6 8,16 4,23 C8,23 10,21 11,20 C15,12 14,2 9,-7Z" fill={tone.shade} />
        <path d="M-6,8 C-7,14 -7,18 -6,22 M-1,8 C-1,14 -1,19 0,24 M5,8 C6,13 6,18 5,22 M-11,8 C-4,5 4,5 11,8" {...line} />
        <path d="M11,0 C15,5 14,12 8,15 C3,17 -2,16 -3,13 C-3,10 3,11 5,8 C6,5 6,3 5,1Z" fill={tone.base} stroke={INK} strokeWidth={1.9} strokeLinejoin="round" />
      </g>
    </g>
  );
}

export function torsoPath(S: number, wa: number, hip: number) {
  return `M${-S * 0.3},-584 C${-S * 0.46},-570 ${-S * 0.7},-566 ${-S * 0.88},-557 C${-S * 1.04},-547 ${-S * 1.02},-526 ${-S * 0.95},-508 C${-S * 0.88},-478 ${-wa * 1.02},-448 ${-wa},-416 C${-wa * 1.02},-388 ${-hip * 1.04},-366 ${-hip},-338 L${hip},-338 C${hip * 1.04},-366 ${wa * 1.02},-388 ${wa},-416 C${wa * 1.02},-448 ${S * 0.88},-478 ${S * 0.95},-508 C${S * 1.02},-526 ${S * 1.04},-547 ${S * 0.88},-557 C${S * 0.7},-566 ${S * 0.46},-570 ${S * 0.3},-584Z`;
}
export function torsoShade(S: number, wa: number, hip: number) {
  return `M${S * 0.3},-579 C${S * 0.62},-520 ${S * 0.42},-470 ${wa * 0.34},-410 L${hip * 0.24},-338 L${hip},-338 C${hip * 1.04},-366 ${wa * 1.02},-388 ${wa},-416 C${wa * 1.02},-448 ${S * 0.88},-478 ${S * 0.95},-508 C${S * 1.02},-526 ${S * 1.04},-547 ${S * 0.88},-557 C${S * 0.7},-566 ${S * 0.46},-570 ${S * 0.3},-579Z`;
}
export function Torso({ S, wa, hip, tone, children }: { S: number; wa: number; hip: number; tone: Tone; children?: ReactNode }) {
  return (
    <>
      <path d={torsoPath(S, wa, hip)} fill={tone.base} stroke={INK} strokeWidth={3} />
      <path d={torsoShade(S, wa, hip)} fill={tone.shade} />
      <g data-face="front">{children}</g>
      {/* From behind: a seam down the spine, the shoulder blades, the small of the back. */}
      <path data-face="back" style={{ display: 'none' }} d={`M0,-582 Q5,-480 0,-372 M${-S * 0.62},-548 Q${-S * 0.2},-520 ${-S * 0.24},-478 M${S * 0.62},-548 Q${S * 0.2},-520 ${S * 0.24},-478 M${-wa * 0.7},-420 Q0,-404 ${wa * 0.7},-420`} stroke={INK} strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.6} />
    </>
  );
}

/** A leg is described once and drawn as three jointed parts: thigh, shin and foot. */
export interface LegSpec { x: number; w: number; tone: Tone; boot: Tone; bootTop?: number }

/** Drawn from the hip at 0,0 to the knee at 0,184. */
export function Thigh({ w, tone }: LegSpec) {
  const k = w * 0.68;
  return (
    <>
      <path d={`M${-w},-10 C${-w - 5},50 ${-w * 0.92},120 ${-k},184 Q0,${184 + k * 1.2} ${k},184 C${w * 0.86},120 ${w + 3},50 ${w},-10 Q0,-34 ${-w},-10Z`} fill={tone.base} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
      <path d={`M${w * 0.22},-20 C${w * 0.1},60 ${w * 0.36},120 ${k * 0.2},${184 + k * 0.6} Q${k * 0.8},${184 + k * 0.5} ${k},184 C${w * 0.86},120 ${w + 3},50 ${w},-10 Q${w * 0.6},-22 ${w * 0.22},-20Z`} fill={tone.shade} />
      <path d={`M${-w * 0.7},24 Q${-w * 0.2},36 ${w * 0.3},26 M${-w * 0.62},150 Q0,164 ${w * 0.5},150`} stroke={INK} strokeWidth={1.6} fill="none" opacity={0.45} />
    </>
  );
}
/** Drawn from the knee at 0,0 to the ankle at 0,172. The calf swells behind, then the boot takes over. */
export function Shin({ w, tone, boot, bootTop = -140 }: LegSpec) {
  const k = w * 0.7;
  const a = w * 0.52;
  const top = 198 + bootTop;
  const body = `M${-k},-2 C${-k - 6},40 ${-k - 3},74 ${-a},172 L${a},172 C${k},84 ${k + 5},44 ${k},-2 Q0,${-k * 1.1} ${-k},-2Z`;
  const half = lerpW(k + 4, a + 4, top / 172);
  return (
    <>
      <path d={body} fill={tone.base} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <path d={`M${k * 0.2},-6 C${k * 0.1},60 ${a * 0.4},110 ${a * 0.2},172 L${a},172 C${k},84 ${k + 5},44 ${k},-2 Q${k * 0.6},${-k * 0.5} ${k * 0.2},-6Z`} fill={tone.shade} />
      <path d={`M${-half},${top} Q0,${top + 11} ${half},${top} C${half + 1},${lerpW(top, 172, 0.5)} ${a + 5},150 ${a + 4},180 L${-a - 4},180 C${-a - 5},150 ${-half - 1},${lerpW(top, 172, 0.5)} ${-half},${top}Z`} fill={boot.base} stroke={INK} strokeWidth={2.7} strokeLinejoin="round" />
      <path d={`M${half * 0.2},${top + 8} Q${half * 0.7},${top + 7} ${half},${top} C${half + 1},${lerpW(top, 172, 0.5)} ${a + 5},150 ${a + 4},180 L${a * 0.2},180Z`} fill={boot.shade} />
      <path d={`M${-half + 1},${top + 17} Q0,${top + 27} ${half - 1},${top + 17} M${-a - 4},${lerpW(top, 172, 0.72)} Q0,${lerpW(top, 172, 0.72) + 8} ${a + 4},${lerpW(top, 172, 0.72)}`} stroke={boot.light ?? INK} strokeWidth={3} opacity={0.7} fill="none" />
    </>
  );
}
const lerpW = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));
/** Ankle at 0,0, sole at y=26. Drawn in profile, toe at +x; the rig squeezes it to face the viewer. */
export function Foot({ w, boot }: LegSpec) {
  const a = w * 0.56 + 3;
  const toe = w * 2.5;
  return (
    <>
      <path d={`M${-a},-8 L${a},-8 Q${a + 4},4 ${toe * 0.62},9 Q${toe},13 ${toe},26 L${-a - 5},26 Q${-a - 7},8 ${-a},-8Z`} fill={boot.base} stroke={INK} strokeWidth={2.7} strokeLinejoin="round" />
      <path d={`M${a * 0.2},2 Q${a + 6},12 ${toe * 0.6},15 Q${toe * 0.9},17 ${toe},26 L${-a - 5},26 L${-a - 5},19 Q0,22 ${a * 0.2},2Z`} fill={boot.shade} />
      <path d={`M${-a - 5},25 L${toe},25`} stroke={INK} strokeWidth={4} />
    </>
  );
}

// --- faces -----------------------------------------------------------------
export interface FaceSpec {
  skin: Tone;
  iris: [dark: string, light: string];
  /** The character's own left eye, when it differs. */
  irisLeft?: [dark: string, light: string];
  brow: string;
  browW?: number;
  /** Half-width and half-height of an open eye. */
  eye: [number, number];
  /** Face half-width, jaw half-width and chin drop. */
  shape: [number, number, number];
  lash?: number;
  tired?: boolean;
  aged?: boolean;
  ears?: [boolean, boolean];
  lip?: string;
}
interface Mood { tilt: number; brow: number; open: number; mouth: string; gape?: string }
/** Mouths are drawn around 0,-607; brow tilt is positive when angry. */
const MOODS: Record<Expression, Mood> = {
  neutral: { tilt: 3, brow: 0, open: 1, mouth: 'M-9,-607 Q0,-605 9,-607' },
  angry: { tilt: 17, brow: 4, open: 0.8, mouth: 'M-11,-604 Q0,-610 11,-604' },
  smirk: { tilt: 9, brow: 1, open: 0.76, mouth: 'M-10,-605 Q2,-602 13,-612' },
  shock: { tilt: -9, brow: -7, open: 1.2, mouth: 'M-7,-608 Q0,-611 7,-608', gape: 'M-7,-609 Q0,-615 7,-609 Q8,-597 0,-596 Q-8,-597 -7,-609Z' },
  warm: { tilt: -6, brow: -2, open: 0.88, mouth: 'M-12,-609 Q0,-600 12,-609' },
  pain: { tilt: -14, brow: 3, open: 0.42, mouth: 'M-11,-603 Q-4,-609 0,-605 Q5,-609 11,-603', gape: 'M-11,-607 Q0,-611 11,-607 L9,-600 Q0,-598 -9,-600Z' },
  shout: { tilt: 18, brow: 3, open: 1.02, mouth: 'M-12,-610 Q0,-614 12,-610', gape: 'M-13,-611 Q0,-617 13,-611 Q12,-594 0,-593 Q-12,-594 -13,-611Z' },
  closed: { tilt: 0, brow: 1, open: 0.05, mouth: 'M-8,-607 Q0,-605 8,-607' },
  cold: { tilt: 8, brow: 2, open: 0.66, mouth: 'M-9,-606 L9,-606' },
  sad: { tilt: -13, brow: -1, open: 0.78, mouth: 'M-9,-604 Q0,-609 9,-604' },
};
const TALK = 'M-8,-610 Q0,-612 8,-610 Q8,-600 0,-599 Q-8,-600 -8,-610Z';

function Eye({ side, f, m }: { side: -1 | 1; f: FaceSpec; m: Mood }) {
  const [w, h] = f.eye;
  const iris = side > 0 && f.irisLeft ? f.irisLeft : f.iris;
  const almond = `M${-w},2 Q${-w * 0.45},${-h * 1.2} ${w * 0.3},${-h * 1.05} Q${w * 0.9},${-h * 0.7} ${w * 1.02},-1 Q${w * 0.5},${h} ${-w * 0.2},${h * 0.86} Q${-w * 0.8},${h * 0.6} ${-w},2Z`;
  return (
    <g transform={`translate(${side * f.shape[0] * 0.46} -638) scale(${side} 1)`}>
      {f.tired && <path d={`M${-w * 1.2},${-h * 0.6} Q0,${-h * 2} ${w * 1.4},${-h * 0.6} Q${w * 1.3},${h * 2.2} 0,${h * 2.1} Q${-w * 1.2},${h * 1.7} ${-w * 1.2},${-h * 0.6}Z`} fill="#3b2f3a" opacity={0.5} />}
      {/* The rig scales this group for blinks. */}
      <g data-eye={m.open}>
        <path d={almond} fill="#f3ece6" />
        <path d={`M${-w},2 Q${-w * 0.45},${-h * 1.2} ${w * 0.3},${-h * 1.05} Q${w * 0.9},${-h * 0.7} ${w * 1.02},-1 Q${w * 0.3},${-h * 0.5} ${-w},2Z`} fill="#9c8f9b" opacity={0.65} />
        <g data-iris={side}>
          <ellipse rx={h * 0.8} ry={h * 0.95} cy={-0.4} fill={iris[0]} />
          <ellipse rx={h * 0.6} ry={h * 0.55} cy={h * 0.3} fill={iris[1]} />
          <ellipse rx={h * 0.3} ry={h * 0.42} cy={-0.6} fill="#090507" />
          <ellipse cx={-side * h * 0.32} cy={-h * 0.42} rx={h * 0.24} ry={h * 0.28} fill="#fff" />
          <circle cx={side * h * 0.3} cy={h * 0.42} r={h * 0.11} fill="#fff" opacity={0.85} />
        </g>
        <path d={`M${-w * 1.05},3 Q${-w * 0.45},${-h * 1.32} ${w * 0.3},${-h * 1.16} Q${w * 0.95},${-h * 0.82} ${w * 1.24},${-h * 0.36}`} fill="none" stroke={INK} strokeWidth={f.lash ?? 3.2} strokeLinecap="round" />
        <path d={`M${-w * 0.2},${h * 0.92} Q${w * 0.5},${h * 1.02} ${w * 0.95},${h * 0.2}`} fill="none" stroke={INK} strokeWidth={1.1} />
      </g>
      <path d={`M${-w * 0.6},${-h * 1.5} Q${w * 0.2},${-h * 1.95} ${w * 0.95},${-h * 1.2}`} fill="none" stroke={f.skin.shade} strokeWidth={1.5} />
      <g transform={`translate(${w * 0.05} ${-h - 9 + m.brow}) rotate(${-m.tilt})`}>
        <path d={`M${-w * 1.02},1 Q0,-7 ${w * 1.15},-1 Q0,-2 ${-w * 1.02},${(f.browW ?? 4) + 1}Z`} fill={f.brow} stroke={f.brow} strokeWidth={(f.browW ?? 4) * 0.45} strokeLinejoin="round" />
      </g>
    </g>
  );
}

export function headPath([w, j, c]: [number, number, number]) {
  return `M${-w},-656 C${-w - 2},-634 ${-w + 3},-618 ${-j},-604 Q${-j * 0.45},${-592 + c} 0,${-588 + c} Q${j * 0.45},${-592 + c} ${j},-604 C${w - 3},-618 ${w + 2},-634 ${w},-656 C${w + 1},-718 ${-w - 1},-718 ${-w},-656Z`;
}

export function headShade([w, j, c]: [number, number, number]) {
  return `M${w * 0.49},-697 C${w * 0.86},-656 ${w * 0.76},-624 ${j * 0.2},${-589 + c} Q${j * 0.5},${-592 + c} ${j},-604 C${w - 3},-618 ${w + 2},-634 ${w},-656 C${w},-676 ${w * 0.78},-690 ${w * 0.49},-697Z`;
}

/** Skull, ears and neck. Stays still while the features slide across it, which reads as a head turn. */
export function Skull({ f, neckW = 17 }: { f: FaceSpec; neckW?: number }) {
  const [w] = f.shape;
  const ears = f.ears ?? [true, true];
  const ear = (s: number) => (
    <g transform={`translate(${s * (w + 1)} -634) scale(${s} 1)`}>
      <path d="M-4,-10 Q10,-16 10,-2 Q9,10 -2,14Z" fill={f.skin.base} stroke={INK} strokeWidth={2.2} />
      <path d="M1,-6 Q6,-7 5,2" stroke={f.skin.shade} strokeWidth={2} fill="none" />
    </g>
  );
  return (
    <>
      <path d={`M${-neckW},-612 L${-neckW - 3},-574 Q0,-558 ${neckW + 3},-574 L${neckW},-612Z`} fill={f.skin.base} stroke={INK} strokeWidth={2.4} />
      <path d={`M${-neckW},-604 Q0,-574 ${neckW},-592 L${neckW + 3},-574 Q${neckW * 0.4},-564 ${neckW * 0.1},-566 Q${-neckW * 0.4},-586 ${-neckW},-590Z`} fill={f.skin.shade} />
      {ears[0] && ear(-1)}
      {ears[1] && ear(1)}
      <path data-jaw="head" d={headPath(f.shape)} fill={f.skin.base} stroke={INK} strokeWidth={2.8} />
      <path data-jaw="shade" d={headShade(f.shape)} fill={f.skin.shade} opacity={0.75} />
    </>
  );
}

export function Features({ f, expression, children }: { f: FaceSpec; expression: Expression; children?: ReactNode }) {
  const m = MOODS[expression];
  return (
    <>
      <Eye side={-1} f={f} m={m} />
      <Eye side={1} f={f} m={m} />
      {expression === 'angry' || expression === 'shout' ? <path d="M-4,-655 L-2,-646 M4,-655 L2,-646" stroke={f.skin.shade} strokeWidth={2} /> : null}
      <path d="M2,-633 Q5,-624 3,-620 L-3,-619" fill="none" stroke={f.aged ? INK : f.skin.shade} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M-3,-619 L4,-620 L1,-617Z" fill={f.skin.shade} />
      {f.aged && <path d="M-15,-620 Q-21,-612 -20,-604 M15,-620 Q21,-612 20,-604 M-14,-670 Q0,-674 14,-670 M-11,-678 Q0,-681 11,-678" fill="none" stroke={f.skin.shade} strokeWidth={2} />}
      {/* Beards and scars sit under the mouth, so bearded characters still visibly speak. */}
      {children}
      <g data-mouth="rest">
        {m.gape ? <><path d={m.gape} fill="#3a0f12" stroke={INK} strokeWidth={2} /><path d="M-8,-610 Q0,-613 8,-610 L7,-607 Q0,-609 -7,-607Z" fill="#efe6df" /></> : <path d={m.mouth} fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />}
        {f.lip && !m.gape && <path d="M-6,-604 Q0,-599 6,-604 Q0,-602 -6,-604Z" fill={f.lip} />}
      </g>
      <g data-mouth="talk" style={{ display: 'none' }}><path d={TALK} fill="#3a0f12" stroke={INK} strokeWidth={2.2} /><path d="M-6,-610 Q0,-611 6,-610 L5,-607.5 L-5,-607.5Z" fill="#efe6df" /></g>
    </>
  );
}
