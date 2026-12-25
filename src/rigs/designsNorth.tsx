import type { ReactNode } from 'react';
import type { PropId } from '../types/episode';
import { tone as t, type Design } from './kit';
import { Fist, INK, Limb, Torso } from './parts';

/** What guards the road north: scouts with silver wings, and two men who have been turned into a wall. */
type Two = [ReactNode, ReactNode];
const both = (fn: (k: 0 | 1) => ReactNode) => [fn(0), fn(1)] as Two;
const sides = (fn: (s: -1 | 1) => ReactNode) => ([-1, 1] as const).map((s) => <g key={s} transform={`scale(${s} 1)`}>{fn(s)}</g>);

/** One glider wing: a spar, six blades and the wires between them. Drawn to screen-right of the shoulder. */
const Wing = ({ dark }: { dark?: boolean }) => (
  <g strokeLinejoin="round" stroke={INK}>
    {([[96, -40, 460, 20], [84, -60, 520, -70], [70, -84, 540, -170], [54, -104, 520, -270], [40, -120, 460, -366]] as const).map(([x, y, tx, ty], i) => (
      <g key={i}><path d={`M${x - 40},${y + 60} L${x},${y} L${tx},${ty} L${tx - 60},${ty + 66}Z`} fill={(i + (dark ? 1 : 0)) % 2 ? '#aebbd2' : '#d5dfee'} strokeWidth={4} /><path d={`M${x - 40},${y + 60} L${tx - 60},${ty + 66} L${(x + tx) / 2 - 18},${(y + ty) / 2 + 30}Z`} fill="#6c7890" strokeWidth={0} /></g>
    ))}
    <path d="M0,0 L70,-150 L330,-430 L352,-404 L112,-120 L44,40Z" fill={dark ? '#7e8aa2' : '#eef4fd'} strokeWidth={5} /><path d="M330,-430 L384,-476 L372,-402Z" fill="#fff" strokeWidth={4} />
    <path d="M70,-120 L320,-408" stroke="#7fc4ff" strokeWidth={5} data-rune="0" /><circle cx={66} cy={-116} r={15} fill="#3a4254" strokeWidth={4} />
  </g>
);

/** Sky-Harpy: half scout, half kite, and no face to speak of. */
export const harpy = (props: Set<PropId>): Design => {
  const plate = t('#d6dfed', '#77839b'); const cloth = t('#3a4056', '#1e2232');
  const gone = props.has('unharnessed'); const cut = props.has('wingCut') || gone;
  return {
    scale: 1.0, shoulder: 54, neckW: 12,
    capes: [{ from: 'pelvis', layer: 'back', n: 5, stiffness: 0.00005, fill: '#4a5270', shade: '#2a3048', hem: '#c8d4ea', cols: [{ at: [-34, -390], dir: 98, len: 250 }, { at: [0, -390], dir: 90, len: 270 }, { at: [34, -390], dir: 82, len: 250 }] }],
    legs: [{ x: -22, w: 19, tone: cloth, boot: plate, bootTop: -200 }, { x: 22, w: 19, tone: cloth, boot: plate, bootTop: -200 }],
    back: <g transform="translate(0 -530)">{!cut && <g transform="scale(-1 1)"><Wing /></g>}{cut && <path d="M-6,0 L-70,-120 L-104,-96 L-88,-60 L-40,44Z" fill="#8793ab" stroke={INK} strokeWidth={5} />}{!gone && <Wing dark />}{gone && <path d="M6,0 L62,-96 L92,-70 L40,44Z" fill="#6c7890" stroke={INK} strokeWidth={5} />}</g>,
    torso: <Torso S={54} wa={33} hip={41} tone={plate}><path d="M-48,-548 L0,-500 L48,-548 M-44,-470 L0,-438 L44,-470 M-40,-410 L0,-384 L40,-410" stroke="#3a4254" strokeWidth={4} fill="none" />{gone ? <path d="M-50,-560 L-14,-506 M50,-420 L18,-466" stroke="#23202a" strokeWidth={15} /> : <><path d="M-50,-560 L44,-400 M50,-560 L-44,-400" stroke="#23202a" strokeWidth={15} /><circle cy={-480} r={17} fill="#7fc4ff" stroke={INK} strokeWidth={4} data-rune="1" /></>}</Torso>,
    skirt: <>{sides((s) => <path d="M4,-386 L42,-396 L62,-270 L34,-230 L8,-280Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3} />)}<path d="M-40,-406 Q0,-394 40,-406 L42,-378 Q0,-364 -42,-378Z" fill="#23202a" stroke={INK} strokeWidth={3} /></>,
    upper: both((k) => <Limb key={k} w0={15} w1={12} len={105} tone={cloth} bulge={2} />),
    fore: both((k) => <g key={k}><Limb w0={13} w1={9} len={92} tone={cloth} /><path d="M-17,4 L17,4 L26,-20 L18,46 L12,86 L-12,86Z" fill={k ? plate.shade : plate.base} stroke={INK} strokeWidth={2.8} /><g transform="translate(0 90)"><Fist tone={t('#5a6378', '#2c3244')} s={0.94} /></g></g>),
    over: <>
      {sides((s) => <path d="M22,-588 L78,-606 L96,-548 L70,-520 L38,-528Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3} />)}
      {/* One wing brought round in front, edge to edge, like a hand over a candle. */}
      {props.has('wingShield') && <g strokeLinejoin="round" stroke={INK}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-206 + i * 52},${-690 + Math.abs(i - 2) * 34} L${-154 + i * 52},${-706 + Math.abs(i - 1.5) * 30} L${-150 + i * 50},${-250 - Math.abs(i - 2) * 30} L${-180 + i * 50},${-190 - Math.abs(i - 2) * 34} L${-204 + i * 50},${-262 - Math.abs(i - 2) * 30}Z`} fill={i % 2 ? '#aebbd2' : '#eaf1fb'} strokeWidth={5} />)}<path d="M-206,-520 L52,-548 L50,-508 L-204,-480Z" fill="#4a5468" strokeWidth={5} /><path data-rune="0" d="M-196,-500 L44,-528" stroke="#7fc4ff" strokeWidth={6} /></g>}
    </>,
    helm: <>
      <path d="M-42,-590 L-50,-670 Q-42,-732 0,-738 Q42,-732 50,-670 L42,-590 L0,-552Z" fill={plate.base} stroke={INK} strokeWidth={3.2} /><path d="M4,-737 Q42,-732 50,-670 L42,-590 L0,-552Z" fill={plate.shade} />
      <path d="M-40,-676 L-6,-648 L0,-600 L6,-648 L40,-676 L34,-640 L8,-616 L0,-560 L-8,-616 L-34,-640Z" fill="#0b0910" /><path d="M-34,-664 L-12,-646 M34,-664 L12,-646" stroke="#b98aff" strokeWidth={6} data-rune="0" />
      {sides(() => <path d="M40,-700 L96,-764 L78,-690 L104,-706 L52,-640Z" fill="#eef4fd" stroke={INK} strokeWidth={3} />)}
    </>,
  };
};

/** Seven feet of Bakal-Patay with a lock down each side: put two together and there is no gap to put a hope in. */
const TowerShield = ({ hot, black }: { hot?: boolean; black?: boolean }) => (
  <g strokeLinejoin="round" stroke={INK}>
    <path d="M-150,-300 L-116,-330 L0,-350 L116,-330 L150,-300 L150,-170 L176,-150 L176,-70 L150,-50 L150,60 L176,80 L176,160 L150,180 L150,236 L0,330 L-150,236 L-150,180 L-124,160 L-124,80 L-150,60 L-150,-50 L-124,-70 L-124,-150 L-150,-170Z" fill={black ? '#5a6078' : '#f2f6fd'} strokeWidth={8} />
    <path d="M0,-350 L116,-330 L150,-300 L150,-170 L176,-150 L176,-70 L150,-50 L150,60 L176,80 L176,160 L150,180 L150,236 L0,330Z" fill={black ? '#363a4c' : '#a3b0c8'} strokeWidth={0} />
    <path d="M-104,-276 L0,-300 L104,-276 L104,210 L0,280 L-104,210Z" fill={black ? '#23232e' : '#c3cde0'} strokeWidth={6} /><path d="M0,-300 L104,-276 L104,210 L0,280Z" fill={black ? '#15141c' : '#8f9cb8'} strokeWidth={0} />
    <path d="M0,-250 L0,236 M-84,-90 L84,-90 M-84,90 L84,90" stroke={black ? '#cfd9ea' : '#23232e'} strokeWidth={14} /><path d="M0,-74 L62,0 L0,74 L-62,0Z" fill="#dfe7f4" strokeWidth={6} /><path d="M-28,-24 L28,24 M28,-24 L-28,24" stroke="#23232e" strokeWidth={12} />
    <path data-rune="0" d="M-86,-250 L-60,-170 L-88,-120 M86,-240 L58,-160 L88,-110 M-86,120 L-58,170 L-80,206 M84,116 L60,160 L82,204" stroke={hot ? '#ff7a2a' : black ? '#c9b4ff' : '#5a3fae'} strokeWidth={6} fill="none" />
    {[-1, 1].map((s) => [-250, -20, 200].map((y) => <circle key={`${s}${y}`} cx={s * 126} cy={y} r={10} fill="#5a6478" strokeWidth={4} />))}
  </g>
);

/** Warden Kaelo in white, Warden Vesper in black. Nobody has ever seen one without the other. */
export const warden = (props: Set<PropId>): Design => {
  const black = props.has('blackPlate'); const hot = props.has('overheated'); const broken = props.has('shattered');
  const main = black ? t('#3b3d4c', '#1a1a24') : t('#e4eaf4', '#8c98b0'); const trim = black ? t('#dfe6f2', '#97a3ba') : t('#34343f', '#17171f'); const under = t('#1d1b24', '#0e0d12');
  const seam = hot ? '#ff7a2a' : '#c9b4ff';
  return {
    scale: 1.25, shoulder: 98, neckW: 26, headScale: 0.84, heft: 1,
    legs: [{ x: -40, w: 40, tone: under, boot: broken ? under : main, bootTop: -230 }, { x: 40, w: 40, tone: under, boot: broken ? under : main, bootTop: -230 }],
    torso: <Torso S={98} wa={74} hip={76} tone={main}><path d="M-86,-548 Q0,-484 86,-548 L74,-478 Q0,-424 -74,-478Z" fill={trim.base} stroke={INK} strokeWidth={4} /><path d="M-72,-440 Q0,-400 72,-440 M-70,-396 Q0,-356 70,-396" stroke={INK} strokeWidth={6} fill="none" /><path d="M0,-470 L30,-430 L0,-386 L-30,-430Z" fill={trim.base} stroke={INK} strokeWidth={4} /><path data-rune="0" d="M-60,-420 L-34,-396 L-54,-366 M60,-420 L34,-396 L54,-366" stroke={seam} strokeWidth={hot ? 9 : 4} fill="none" />{broken && <path d="M-70,-540 L-26,-486 L-48,-430 L4,-396 M66,-520 L24,-470 L46,-410" stroke="#050305" strokeWidth={10} fill="none" />}</Torso>,
    skirt: <><path d="M-72,-376 L-96,-190 L-40,-166 L0,-196 L40,-166 L96,-190 L72,-376Z" fill={under.base} stroke={INK} strokeWidth={4} />{sides((s) => <><path d="M6,-374 L80,-384 L108,-232 L60,-196 L12,-240Z" fill={s < 0 ? main.base : main.shade} stroke={INK} strokeWidth={4} /><path d="M14,-254 L58,-214 L102,-244" stroke={trim.base} strokeWidth={9} fill="none" /></>)}<path d="M-74,-416 Q0,-394 74,-416 L78,-366 Q0,-340 -78,-366Z" fill={trim.base} stroke={INK} strokeWidth={4} />
      {/* Where the plates end and the steam comes out. */}
      {broken ? <path d="M-62,-206 L-36,-176 L-58,-150 M58,-210 L36,-180 L62,-146" stroke="#ff9a4a" strokeWidth={10} fill="none" data-rune="1" /> : sides(() => <g><circle cx={42} cy={-186} r={25} fill={trim.base} stroke={INK} strokeWidth={4} /><circle data-rune="1" cx={42} cy={-186} r={9} fill={hot ? '#ffb35a' : '#cfeaff'} /></g>)}</>,
    upper: both((k) => <Limb key={k} w0={34} w1={27} len={107} tone={k ? t(main.shade, under.base) : main} bulge={6} />),
    fore: both((k) => <g key={k}><Limb w0={27} w1={21} len={94} tone={under} /><path d="M-38,-4 L38,-4 L32,86 L-32,86Z" fill={k ? main.shade : main.base} stroke={INK} strokeWidth={4} /><path d="M-36,20 L36,20 M-33,60 L33,60" stroke={trim.base} strokeWidth={9} /><g transform="translate(0 92)"><Fist tone={t('#5a6072', '#2a2d38')} s={1.6} /></g></g>),
    over: <>
      {sides((s) => <><path d="M28,-596 Q120,-636 168,-552 L154,-468 Q98,-512 52,-512Z" fill={s < 0 ? main.base : main.shade} stroke={INK} strokeWidth={4.4} /><path d="M44,-568 Q112,-598 152,-530" stroke={trim.base} strokeWidth={10} fill="none" />{hot && <path data-rune="0" d="M60,-540 Q112,-560 146,-500" stroke="#ff7a2a" strokeWidth={9} fill="none" />}</>)}
      {props.has('towerShield') && <g transform="translate(-14 -306)"><TowerShield hot={hot} black={black} /></g>}
      {props.has('shieldRoof') && <g transform="translate(-20 -792) scale(1.15 .3) rotate(90)"><TowerShield hot={hot} black={black} /></g>}
    </>,
    helm: <>
      <path d="M-58,-574 L-64,-680 Q-54,-756 0,-762 Q54,-756 64,-680 L58,-574 L24,-544 L-24,-544Z" fill={trim.base} stroke={INK} strokeWidth={4} />
      {/* The visor is one plate of polished silver. There is a slit in it, and no one has thought to put anything else. */}
      <path d="M-44,-590 L-50,-680 Q-42,-734 0,-740 Q42,-734 50,-680 L44,-590 L0,-558Z" fill="#dbe4f2" stroke={INK} strokeWidth={4} /><path d="M6,-739 Q42,-734 50,-680 L44,-590 L6,-561Z" fill="#8b98b0" /><path d="M-32,-716 Q-40,-690 -36,-620" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M-42,-664 L42,-664 L38,-648 L-38,-648Z" fill="#050406" /><path data-rune="0" d="M-24,-656 L24,-656" stroke={hot ? '#ff9a4a' : '#d8c4ff'} strokeWidth={5} />
      <path d="M0,-762 L-14,-800 L0,-850 L14,-800Z" fill={main.base} stroke={INK} strokeWidth={4} />
    </>,
  };
};
