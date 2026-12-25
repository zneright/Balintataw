import type { ReactNode } from 'react';
import type { PropId } from '../types/episode';
import { tone as t, type Design } from './kit';
import { portraitOf } from './portraits';
import { Fist, INK, Limb, Torso } from './parts';

/** Alapaap's court: the envoys who whisper, the girl who carries messages, and the spears around them. */
type Two = [ReactNode, ReactNode];
const both = (fn: (k: 0 | 1) => ReactNode) => [fn(0), fn(1)] as Two;
type Tone = ReturnType<typeof t>;

/** Long robes over a sash; everything about them but the cut of the collar comes from their kingdom. */
const robed = (o: { who: 'envoyEarth' | 'envoyNature' | 'attendant'; skin: Tone; robe: Tone; under: Tone; trim: string; build: number; scale: number; head: number; over: ReactNode }): Design => {
  const p = portraitOf(o.who); const S = o.build;
  return {
    scale: o.scale, shoulder: S, neckW: S > 62 ? 18 : 14, headScale: o.head,
    face: { skin: o.skin, iris: ['#2a1c12', '#8a6a40'], brow: '#2a2020', browW: 4, eye: [13, 9], shape: [41, 22, 0], lash: 3 },
    legs: [{ x: -22, w: 21, tone: o.under, boot: t('#4a3026', '#2a1a15', o.trim) }, { x: 22, w: 21, tone: o.under, boot: t('#4a3026', '#2a1a15', o.trim) }],
    capes: [{ from: 'torso', layer: 'back', n: 5, stiffness: 0.00007, wind: 0.8, fill: o.robe.shade, shade: o.robe.shade, cols: [{ at: [-S + 8, -560], dir: 95, len: 430 }, { at: [0, -568], dir: 90, len: 440 }, { at: [S - 8, -560], dir: 85, len: 430 }] }],
    torso: (
      <Torso S={S} wa={S * 0.72} hip={S * 0.82} tone={o.robe}>
        <path d="M-24,-582 L4,-404 L30,-404 L24,-582Z" fill={o.under.base} stroke={INK} strokeWidth={2.4} />
        <path d="M-24,-582 L8,-400 M24,-582 L-2,-520" stroke={o.trim} strokeWidth={6} fill="none" />
      </Torso>
    ),
    skirt: (
      <>
        <path d={`M${-S * 0.76},-400 L${-S * 1.12},-34 Q0,-6 ${S * 1.12},-34 L${S * 0.76},-400Z`} fill={o.robe.base} stroke={INK} strokeWidth={2.8} />
        <path d={`M12,-396 L20,-14 Q${S * 0.8},-18 ${S * 1.12},-34 L${S * 0.76},-400Z`} fill={o.robe.shade} />
        <path d={`M${-S * 1.08},-70 Q0,-42 ${S * 1.08},-70 M${-S * 1.04},-96 Q0,-70 ${S * 1.04},-96`} stroke={o.trim} strokeWidth={5} fill="none" />
        <path d={`M${-S * 0.78},-420 Q0,-404 ${S * 0.78},-420 L${S * 0.8},-374 Q0,-356 ${-S * 0.8},-374Z`} fill={o.under.shade} stroke={INK} strokeWidth={2.6} /><path d="M-14,-404 L-22,-230 L-2,-242 L10,-226 L14,-404Z" fill={o.trim} stroke={INK} strokeWidth={2.2} />
      </>
    ),
    upper: both((k) => <Limb key={k} w0={20} w1={21} len={105} tone={o.robe} bulge={3} />),
    fore: both((k) => <g key={k}><Limb w0={11} w1={8} len={92} tone={o.skin} /><path d="M-23,-8 L-34,54 Q0,70 34,54 L23,-8 Q0,-20 -23,-8Z" fill={o.robe.base} stroke={INK} strokeWidth={2.6} /><path d="M6,-14 L8,63 Q24,60 34,54 L23,-8Z" fill={o.robe.shade} /><path d="M-33,46 Q0,61 33,46" stroke={o.trim} strokeWidth={5} fill="none" /><g transform="translate(0 90)"><Fist tone={o.skin} s={0.88} /></g></g>),
    over: o.over, portrait: p.portrait, hairBack: p.back, hairFront: p.front,
  };
};

export const envoyEarth = (): Design => robed({
  who: 'envoyEarth', skin: t('#8f5f42', '#5c3a29'), robe: t('#a8703a', '#66401f'), under: t('#ead7ae', '#a98d5e'), trim: '#e6b45a', build: 70, scale: 1.0, head: 0.92,
  over: <g>{Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.12 + i * 0.095); return <circle key={i} cx={-Math.cos(a) * 50} cy={-572 + Math.sin(a) * 46} r={9} fill={i % 2 ? '#c96a35' : '#3f8a86'} stroke={INK} strokeWidth={2.4} />; })}</g>,
});
export const envoyNature = (): Design => robed({
  who: 'envoyNature', skin: t('#b27a52', '#784b33'), robe: t('#3d7f4c', '#1f4a30'), under: t('#dfe6bc', '#93a072'), trim: '#d6e07a', build: 55, scale: 0.98, head: 0.95,
  over: <g fill="#7fb25a" stroke={INK} strokeWidth={2.2}>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}>{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${34 + i * 12} ${-574 + i * 14}) rotate(${40 + i * 22})`} d="M0,0 Q14,-18 0,-46 Q-14,-18 0,0Z" fill={i % 2 ? '#5d9148' : '#93c468'} />)}</g>)}</g>,
});
export const attendant = (): Design => robed({
  who: 'attendant', skin: t('#d9a883', '#9c6f56'), robe: t('#5f86c4', '#33508a'), under: t('#eef4fb', '#a9bcd6'), trim: '#e6f2ff', build: 48, scale: 0.9, head: 1.02,
  over: <path d="M-34,-566 Q0,-530 34,-566" stroke="#e6f2ff" strokeWidth={6} strokeDasharray="1 11" strokeLinecap="round" fill="none" />,
});

/** An Imperial guard: crimson plate, a closed helm with the sun on it, and a spear. */
export const guard = (props: Set<PropId>): Design => {
  const plate = t('#a3222c', '#5a0f19'); const cloth = t('#33222a', '#1b1118'); const gold = '#e0a83e';
  return {
    scale: 1.02, shoulder: 68, neckW: 18,
    capes: [{ from: 'torso', layer: 'back', n: 5, stiffness: 0.00006, fill: '#7a1622', shade: '#470b14', cols: [{ at: [-54, -560], dir: 96, len: 420 }, { at: [0, -566], dir: 90, len: 430 }, { at: [54, -560], dir: 84, len: 420 }] }],
    legs: [{ x: -28, w: 24, tone: cloth, boot: plate, bootTop: -170 }, { x: 28, w: 24, tone: cloth, boot: plate, bootTop: -170 }],
    torso: <Torso S={67} wa={45} hip={51} tone={plate}><path d="M-48,-520 Q0,-492 48,-520 M-46,-470 Q0,-444 46,-470 M-44,-420 Q0,-396 44,-420" stroke={gold} strokeWidth={5} fill="none" /><circle cy={-536} r={13} fill={gold} stroke={INK} strokeWidth={2.4} /></Torso>,
    skirt: <><path d="M-52,-372 L-66,-226 L-24,-212 L0,-226 L24,-212 L66,-226 L52,-372Z" fill={plate.base} stroke={INK} strokeWidth={2.8} /><path d="M8,-368 L10,-222 L24,-212 L66,-226 L52,-372Z" fill={plate.shade} /><path d="M-64,-240 L-24,-226 L0,-240 L24,-226 L64,-240" stroke={gold} strokeWidth={5} fill="none" /><path d="M-48,-404 Q0,-392 48,-404 L50,-368 Q0,-354 -50,-368Z" fill={cloth.base} stroke={INK} strokeWidth={2.4} /></>,
    upper: both((k) => <Limb key={k} w0={19} w1={15} len={105} tone={cloth} />),
    fore: both((k) => <g key={k}><Limb w0={16} w1={12} len={92} tone={plate} />{k === 0 && !props.has('hood') && <g transform="translate(0 90) rotate(90)"><path d="M-300,0 L300,0" stroke={INK} strokeWidth={15} /><path d="M-300,0 L300,0" stroke="#7a4a2e" strokeWidth={9} /><path d="M296,-20 L390,0 L296,20 L310,0Z" fill="#dfe5ee" stroke={INK} strokeWidth={3} /><path d="M286,-16 L300,-16 L300,16 L286,16Z" fill={gold} stroke={INK} strokeWidth={2} /></g>}<g transform="translate(0 90)"><Fist tone={cloth} s={1.05} /></g></g>),
    over: <>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M26,-586 Q82,-606 102,-552 L88,-506 Q62,-526 40,-522Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3} /><path d="M34,-568 Q76,-582 96,-546" stroke={gold} strokeWidth={5} fill="none" /></g>)}</>,
    helm: (
      <>
        <path d="M-50,-590 C-62,-680 -46,-738 0,-744 C46,-738 62,-680 50,-590 L26,-572 L0,-584 L-26,-572Z" fill={plate.base} stroke={INK} strokeWidth={3} /><path d="M10,-743 C48,-736 62,-680 50,-590 L26,-572 L8,-580Z" fill={plate.shade} />
        <path d="M-38,-652 L-7,-642 L-9,-632 L-38,-640Z M38,-652 L7,-642 L9,-632 L38,-640Z" fill="#0a0508" /><path d="M0,-744 L0,-592" stroke={gold} strokeWidth={7} /><path d="M-52,-664 Q0,-690 52,-664" stroke={gold} strokeWidth={7} fill="none" />
        {[-2, -1, 0, 1, 2].map((i) => <path key={i} transform={`translate(0 -716) rotate(${i * 26})`} d="M-7,-24 L0,-64 L7,-24Z" fill={gold} stroke={INK} strokeWidth={2} />)}
      </>
    ),
  };
};
