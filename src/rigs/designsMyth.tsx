import type { ReactNode } from 'react';
import type { PropId } from '../types/episode';
import { tone as t, type Design } from './kit';
import { portraitOf } from './portraits';
import { Fist, INK, Limb, Torso } from './parts';

/** The people of Arcs 3 and 4: executioners, heirs, elders, mirrors and kings. */
type Two = [ReactNode, ReactNode];
type Tone = ReturnType<typeof t>;
const both = (fn: (k: 0 | 1) => ReactNode) => [fn(0), fn(1)] as Two;
const sides = (fn: (s: -1 | 1) => ReactNode) => ([-1, 1] as const).map((s) => <g key={s} transform={`scale(${s} 1)`}>{fn(s)}</g>);

/** Null-Iron Executioner: a door with a man behind it. */
export const executioner = (): Design => {
  const iron = t('#4a5062', '#22252f'); const cloth = t('#23202a', '#121016'); const pale = '#cfd9ea';
  return {
    scale: 1.14, shoulder: 80, neckW: 22,
    capes: [{ from: 'torso', layer: 'back', n: 5, stiffness: 0.00006, fill: '#2b2832', shade: '#17151c', hem: '#8a94a8', cols: [{ at: [-66, -560], dir: 97, len: 470 }, { at: [0, -568], dir: 90, len: 480 }, { at: [66, -560], dir: 83, len: 470 }] }],
    legs: [{ x: -32, w: 29, tone: cloth, boot: iron, bootTop: -190 }, { x: 32, w: 29, tone: cloth, boot: iron, bootTop: -190 }],
    torso: <Torso S={80} wa={56} hip={60} tone={iron}><path d="M-64,-546 Q0,-506 64,-546 M-60,-490 Q0,-456 60,-490 M-54,-430 Q0,-400 54,-430" stroke={INK} strokeWidth={5} fill="none" /><path d="M0,-560 L0,-350" stroke={INK} strokeWidth={5} /><path d="M-20,-516 L0,-536 L20,-516 L12,-470 L0,-456 L-12,-470Z" fill={pale} stroke={INK} strokeWidth={3} /><path d="M-7,-508 L7,-484 M7,-508 L-7,-484" stroke={INK} strokeWidth={4} /></Torso>,
    skirt: <><path d="M-60,-372 L-76,-150 L-30,-122 L0,-146 L30,-120 L76,-150 L60,-372Z" fill={cloth.base} stroke={INK} strokeWidth={3} /><path d="M10,-372 L14,-138 L30,-120 L76,-150 L60,-372Z" fill={cloth.shade} />{sides((s) => <path d="M12,-368 L64,-374 L82,-246 L44,-222 L14,-250Z" fill={s < 0 ? iron.base : iron.shade} stroke={INK} strokeWidth={3} />)}<path d="M-58,-408 Q0,-392 58,-408 L60,-368 Q0,-350 -60,-368Z" fill="#14121a" stroke={INK} strokeWidth={3} /><path d="M-50,-392 Q0,-376 50,-392" stroke={pale} strokeWidth={7} strokeDasharray="10 8" fill="none" /></>,
    upper: both((k) => <Limb key={k} w0={25} w1={19} len={106} tone={cloth} bulge={5} />),
    fore: both((k) => <g key={k}><Limb w0={19} w1={15} len={92} tone={iron} /><path d="M-26,4 L26,4 L20,84 L-20,84Z" fill={k ? iron.shade : iron.base} stroke={INK} strokeWidth={3} /><path d="M-24,26 L24,26 M-22,50 L22,50" stroke={pale} strokeWidth={4} /><g transform="translate(0 90)"><Fist tone={t('#5a6072', '#2a2d38')} s={1.3} /></g></g>),
    over: <>{sides((s) => <><path d="M28,-592 Q96,-618 128,-552 L118,-484 Q78,-516 44,-516Z" fill={s < 0 ? iron.base : iron.shade} stroke={INK} strokeWidth={3.4} /><path d="M40,-566 Q88,-582 122,-534" stroke={pale} strokeWidth={4} fill="none" /></>)}</>,
    helm: <>
      <path d="M-66,-568 C-84,-664 -58,-748 0,-756 C58,-748 84,-664 66,-568 Q0,-548 -66,-568Z" fill="#23202a" stroke={INK} strokeWidth={3.2} /><path d="M18,-752 C68,-732 82,-660 66,-568 Q44,-560 20,-558Z" fill="#121016" />
      <path d="M-44,-582 L-50,-672 Q-46,-720 0,-726 Q46,-720 50,-672 L44,-582 L16,-560 L-16,-560Z" fill="#7a8296" stroke={INK} strokeWidth={3.2} /><path d="M6,-725 Q46,-720 50,-672 L44,-582 L16,-560 L6,-560Z" fill="#3c4152" />
      <path d="M-40,-664 L40,-664 L36,-646 L-36,-646Z" fill="#050406" /><path d="M-26,-655 L-10,-655 M10,-655 L26,-655" stroke="#c98aff" strokeWidth={5} data-rune="0" /><path d="M0,-722 L0,-566 M-22,-620 v36 M-11,-620 v44 M11,-620 v44 M22,-620 v36" stroke={INK} strokeWidth={4} />
    </>,
  };
};

const lakanSkin = t('#a8683e', '#6c3f27', '#dda06a');
/** Datu Lakan: eight heads of mountain, and paint that glows when the mountain answers. */
export const lakan = (): Design => {
  const clay = t('#b4592c', '#6c2f18'); const rock = t('#3f3a3c', '#211d20'); const gold = '#eab048';
  const paint = (d: string, i = 0) => <><path d={d} stroke="#7a3a0c" strokeWidth={11} fill="none" strokeLinecap="round" /><path data-rune={i} d={d} stroke="#ffbe4e" strokeWidth={6} fill="none" strokeLinecap="round" /></>;
  return {
    scale: 1.17, shoulder: 88, neckW: 28, headScale: 0.9, heft: 0.7,
    portrait: portraitOf('lakan').portrait, hairBack: portraitOf('lakan').back, hairFront: portraitOf('lakan').front,
    face: { skin: lakanSkin, iris: ['#6a3208', '#ffb03c'], brow: '#1a0f0c', browW: 6, eye: [13, 8], shape: [44, 32, 0], lash: 3 },
    strands: [
      ...[-14, 14].map((x) => ({ from: 'head' as const, at: [x, -650] as [number, number], dir: 90 - x * 0.4, len: 190, n: 6, w: [13, 6] as [number, number], belly: 3, ink: ['#0c0606', 1.4] as [string, number], fill: '#231515', light: '#74524a', layer: 'back' as const, stiffness: 0.0002 })),
      ...[-1, 1].map((k) => ({ from: 'pelvis' as const, at: [k * 34, -372] as [number, number], dir: 90 + k * 8, hang: true, len: 210, n: 6, w: [20, 25] as [number, number], kind: 'ribbon' as const, fill: k < 0 ? '#d08a3c' : '#8c4a22', light: gold, layer: 'mid' as const, stiffness: 0.00008 })),
    ],
    legs: [{ x: -34, w: 34, tone: t('#5a2c1a', '#33180f'), boot: t('#4a4346', '#262124', gold), bootTop: -170 }, { x: 34, w: 34, tone: t('#5a2c1a', '#33180f'), boot: t('#4a4346', '#262124', gold), bootTop: -170 }],
    torso: (
      <Torso S={88} wa={60} hip={62} tone={lakanSkin}>
        <path d="M-72,-560 L-30,-582 L-14,-470 L0,-450 L14,-470 L30,-582 L72,-560 L62,-430 L58,-338 L-58,-338 L-62,-430Z" fill={clay.base} stroke={INK} strokeWidth={3} /><path d="M14,-470 L30,-582 L72,-560 L62,-430 L58,-338 L10,-338Z" fill={clay.shade} />
        <path d="M-30,-582 L-14,-470 L0,-450 L14,-470 L30,-582" stroke={gold} strokeWidth={7} fill="none" /><path d="M-56,-520 q18,24 34,4 M56,-520 q-18,24 -34,4 M-52,-420 q26,-22 52,0 q26,-22 52,0 M-50,-380 q26,20 50,0 q26,20 50,0" stroke={gold} strokeWidth={4.6} fill="none" />
        <path d="M0,-446 L20,-420 L0,-392 L-20,-420Z" fill="#ffbe4e" stroke={INK} strokeWidth={3} data-rune="1" />{paint('M-8,-560 L0,-520 L8,-560', 2)}
      </Torso>
    ),
    skirt: <><path d="M-62,-368 L-84,-200 L-34,-176 L0,-204 L34,-174 L84,-200 L62,-368Z" fill={clay.base} stroke={INK} strokeWidth={3} /><path d="M10,-368 L12,-196 L34,-174 L84,-200 L62,-368Z" fill={clay.shade} /><path d="M-80,-218 L-34,-196 L0,-222 L34,-194 L80,-218" stroke={gold} strokeWidth={6} fill="none" /><path d="M-64,-408 Q0,-388 64,-408 L66,-362 Q0,-342 -66,-362Z" fill={rock.base} stroke={INK} strokeWidth={3} />{[-46, -23, 0, 23, 46].map((x, i) => <circle key={x} cx={x} cy={-378 + Math.cos(x / 40) * 6} r={9} fill={i % 2 ? '#3f8a86' : gold} stroke={INK} strokeWidth={2.4} />)}</>,
    upper: both((k) => <g key={k}><Limb w0={31} w1={24} len={108} tone={lakanSkin} bulge={11} />{paint('M-22,40 L0,58 L22,40 M-20,66 L0,84 L20,66', k)}</g>),
    // Obsidian Tectonic Cestus: each one is a boulder that has agreed to be a glove.
    fore: both((k) => <g key={k}><Limb w0={24} w1={18} len={94} tone={lakanSkin} bulge={7} /><path d="M-36,10 L-26,-6 L26,-6 L38,10 L46,86 L40,136 L16,150 L-18,150 L-42,134 L-46,86Z" fill={k ? rock.shade : rock.base} stroke={INK} strokeWidth={3.6} strokeLinejoin="round" /><path d="M8,-6 L26,-6 L38,10 L46,86 L40,136 L16,150 L4,150Z" fill="#17131a" /><path d="M-30,16 L30,16 M-40,84 L40,84" stroke={gold} strokeWidth={7} /><path d="M-32,96 l14,30 M-10,96 l2,44 M12,96 l-2,44 M34,96 l-14,30" stroke={INK} strokeWidth={4} /><path data-rune={k} d="M-22,34 L-4,50 L-20,68 M20,30 L6,48 L24,66 M-4,50 L6,48 M-34,112 L-20,104 L-2,118 L18,104 L36,114" stroke="#ff9a2e" strokeWidth={5} fill="none" /></g>),
    over: <>{sides((s) => <><path d="M34,-586 Q92,-612 126,-552 L112,-500 Q80,-524 52,-524Z" fill={s < 0 ? rock.base : rock.shade} stroke={INK} strokeWidth={3.4} /><path d="M44,-564 q18,-18 34,0 q16,-14 32,14" stroke={gold} strokeWidth={5} fill="none" /></>)}{Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.1 + i * 0.1); return <circle key={i} cx={-Math.cos(a) * 46} cy={-574 + Math.sin(a) * 38} r={8.4} fill={['#c96a35', '#3f8a86', '#e8c98a'][i % 3]} stroke={INK} strokeWidth={2.2} />; })}</>,
  };
};

const hirayaSkin = t('#bd8258', '#80523a', '#eab88a');
/** Diwata Hiraya: the forest, standing on two feet and suspicious of you. */
export const hiraya = (): Design => {
  const leaf = t('#3f8a4a', '#1d4a2e'); const silk = t('#1f5a4c', '#10332e'); const lime = '#c6f07a';
  const frond = (x: number, y: number, r: number, k = 1, i = 0) => <g key={`${x},${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}><path d="M0,-6 Q26,26 0,84 Q-26,26 0,-6Z" fill={i % 2 ? leaf.base : '#5fae4e'} stroke={INK} strokeWidth={2.6} /><path d="M0,0 L0,72 M0,20 L10,30 M0,20 L-10,30 M0,40 L9,49 M0,40 L-9,49" stroke={lime} strokeWidth={2.2} opacity={0.8} /></g>;
  return {
    scale: 1.0, shoulder: 53, neckW: 13.5, headScale: 0.96,
    portrait: portraitOf('hiraya').portrait, hairBack: portraitOf('hiraya').back, hairFront: portraitOf('hiraya').front,
    face: { skin: hirayaSkin, iris: ['#4a5a0c', '#d8e04a'], brow: '#123324', browW: 2.8, eye: [13.6, 9.2], shape: [40, 18, 3], lash: 3.2 },
    strands: [
      ...[-26, 0, 26].map((x, i) => ({ from: 'head' as const, at: [x, -616] as [number, number], dir: 92 - x * 0.5, yaw: 10, shift: -6, len: 270 - Math.abs(x), n: 8, w: [13, 4] as [number, number], belly: 5, ink: ['#04140e', 1.2] as [string, number], fill: i % 2 ? '#1a5a40' : '#12432f', light: '#58c48a', layer: 'back' as const, stiffness: 0.00016 })),
      ...[-1, 1].map((k) => ({ from: 'torso' as const, at: [k * 40, -560] as [number, number], dir: 90 - k * 12, len: 260, n: 8, w: [8, 20] as [number, number], kind: 'ribbon' as const, fill: '#2f8a6a', light: lime, layer: 'back' as const, stiffness: 0.00005 })),
    ],
    legs: [{ x: -23, w: 20, tone: hirayaSkin, boot: t('#4a3422', '#2a1c12', '#7ab04a'), bootTop: -150 }, { x: 23, w: 20, tone: hirayaSkin, boot: t('#4a3422', '#2a1c12', '#7ab04a'), bootTop: -150 }],
    torso: <Torso S={52} wa={33} hip={42} tone={silk}><path d="M-20,-580 Q0,-548 20,-580Z" fill={hirayaSkin.base} stroke={INK} strokeWidth={2.2} />{[[-34, -556, -22], [34, -556, 22], [-16, -536, -8], [16, -536, 8], [0, -520, 0], [-26, -478, -10], [26, -478, 10], [0, -462, 0]].map(([x, y, r], i) => frond(x, y, r, 0.72, i))}<circle cy={-520} r={10} fill="#ffd45e" stroke={INK} strokeWidth={2.4} data-rune="0" /></Torso>,
    skirt: <><path d="M-42,-372 Q-66,-250 -84,-150 L-40,-176 L-14,-130 L10,-172 L40,-132 L84,-150 Q66,-250 42,-372Z" fill={silk.base} stroke={INK} strokeWidth={2.8} /><path d="M8,-372 L10,-172 L40,-132 L84,-150 Q66,-250 42,-372Z" fill={silk.shade} />{[-40, -20, 0, 20, 40].map((x, i) => frond(x, -378 + Math.abs(x) * 0.1, -x * 0.45, 1.35, i))}<path d="M-44,-406 Q0,-392 44,-406 L46,-372 Q0,-356 -46,-372Z" fill="#6a4a2a" stroke={INK} strokeWidth={2.6} /><path d="M-40,-392 q10,-10 20,0 t20,0 t20,0 t20,0" stroke="#ffd45e" strokeWidth={3.6} fill="none" /></>,
    upper: both((k) => <g key={k}><Limb w0={14} w1={11} len={104} tone={hirayaSkin} bulge={3} /><path d="M-14,54 q14,10 27,-2 M-13,66 q13,10 25,-2" stroke="#4f9a4a" strokeWidth={5} fill="none" /></g>),
    fore: both((k) => <g key={k}><Limb w0={11} w1={8.5} len={90} tone={hirayaSkin} bulge={3} /><path d="M-16,14 Q0,4 16,14 L12,78 Q0,86 -12,78Z" fill={k ? leaf.shade : leaf.base} stroke={INK} strokeWidth={2.4} /><path d="M-14,26 L12,38 M-13,44 L11,56 M-12,60 L10,70" stroke={lime} strokeWidth={2.6} /><g transform="translate(0 88)"><Fist tone={hirayaSkin} s={0.86} /></g></g>),
    over: <>{sides((s) => <>{[0, 1, 2].map((i) => frond(38 + i * 13, -578 + i * 12, -58 + i * 22, 0.74, i + (s < 0 ? 1 : 0)))}</>)}</>,
  };
};

/** Punong Babaylan Amihan: older than the argument. */
export const amihan = (): Design => {
  const skin = t('#a8765a', '#6d4839'); const moss = t('#4d7a4a', '#2a4a30'); const gold = '#e2b84e';
  return {
    scale: 0.98, shoulder: 54, neckW: 13, headScale: 0.96,
    portrait: portraitOf('amihan').portrait, hairBack: portraitOf('amihan').back, hairFront: portraitOf('amihan').front,
    face: { skin, iris: ['#1c4a2c', '#9af0a8'], brow: '#dfe4e0', browW: 3, eye: [12, 7], shape: [40, 22, 1], lash: 2.6 },
    legs: [null, null],
    back: <><g transform="translate(0 -520)">{[0, 1, 2, 3].map((i) => <g key={i} data-orbit={i % 2 ? -1 : 1}><g transform={`rotate(${i * 90}) translate(${178 + i * 14} 0)`}><circle r={26} fill="#3fe08a" opacity={0.4} /><circle r={15} fill="#b8ffd0" stroke="#1f7a4a" strokeWidth={3} /></g></g>)}</g><path d="M-48,-572 Q-120,-300 -150,2 Q0,34 150,2 Q120,-300 48,-572Z" fill={moss.shade} stroke={INK} strokeWidth={3} /></>,
    torso: <Torso S={53} wa={40} hip={48} tone={moss}><path d="M-22,-582 L0,-500 L22,-582Z" fill="#efe6cc" stroke={INK} strokeWidth={2.4} /><path d="M-26,-582 L-8,-338 M26,-582 L8,-338" stroke={gold} strokeWidth={8} /><circle cy={-478} r={18} fill={gold} stroke={INK} strokeWidth={2.6} /><circle cy={-478} r={9} fill="#7affb4" data-rune="0" /></Torso>,
    skirt: <><path d="M-48,-400 Q-80,-190 -118,4 Q-60,20 0,8 Q60,20 118,4 Q80,-190 48,-400Z" fill={moss.base} stroke={INK} strokeWidth={3} /><path d="M12,-400 Q30,-190 34,12 Q80,16 118,4 Q80,-190 48,-400Z" fill={moss.shade} /><path d="M-22,-400 L-30,6 L30,6 L22,-400Z" fill="#efe6cc" stroke={INK} strokeWidth={2.6} /><path d="M-18,-330 q18,20 36,0 M-20,-260 q20,22 40,0 M-22,-190 q22,24 44,0 M-24,-120 q24,26 48,0 M-26,-50 q26,28 52,0" stroke={gold} strokeWidth={6} fill="none" /><path d="M-108,-40 Q0,-10 108,-40" stroke={gold} strokeWidth={6} strokeDasharray="20 9" fill="none" /></>,
    upper: both((k) => <Limb key={k} w0={18} w1={18} len={104} tone={moss} bulge={3} />),
    fore: both((k) => <g key={k}><path d="M-18,-8 L-42,104 Q-16,128 4,112 Q24,128 42,102 L18,-8Z" fill={k ? moss.shade : moss.base} stroke={INK} strokeWidth={2.6} /><path d="M-40,92 Q-14,116 4,102 Q24,116 40,92" stroke={gold} strokeWidth={5} fill="none" /><g transform="translate(0 92)"><Fist tone={skin} s={0.82} /></g></g>),
    over: <path d="M-36,-590 C-84,-580 -96,-540 -92,-500 Q-60,-520 -40,-496 Q-18,-520 0,-494 Q18,-520 40,-496 Q60,-520 92,-500 C96,-540 84,-580 36,-590 Q0,-562 -36,-590Z" fill="#6a9a5a" stroke={INK} strokeWidth={3} />,
  };
};

/** Prism-Reaper: the only thing in its face is you. */
export const reaper = (props: Set<PropId>): Design => {
  const chrome = t('#c9dbea', '#64788f', '#fff'); const dark = t('#5a6d86', '#2b3850'); const broken = props.has('cracked');
  const shard = (x: number, y: number, r: number, k: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}><path d="M0,-70 L28,0 L6,120 L-24,10Z" fill="url(#prism)" stroke={INK} strokeWidth={3} opacity={0.86} /><path d="M0,-70 L6,120 L-24,10Z" fill="#fff" opacity={0.5} /></g>;
  return {
    scale: 1.06, shoulder: 60, neckW: 12,
    legs: [{ x: -25, w: 22, tone: dark, boot: chrome, bootTop: -210 }, { x: 25, w: 22, tone: dark, boot: chrome, bootTop: -210 }],
    // The cape does not touch it. It follows.
    back: <g>{[[-118, -520, 24, 1.1], [118, -520, -24, 1.1], [-158, -370, 16, 1.3], [158, -370, -16, 1.3], [-120, -210, 10, 1.4], [120, -210, -10, 1.4], [-52, -190, 3, 1.2], [52, -190, -3, 1.2]].filter((_, i) => !broken || i % 3).map(([x, y, r, k]) => shard(x, y, r, k))}</g>,
    torso: <Torso S={60} wa={34} hip={44} tone={chrome}><path d="M-52,-552 L-8,-480 L-40,-420Z" fill="#fff" /><path d="M0,-572 L0,-342 M-50,-500 L0,-470 L50,-500 M-38,-420 L0,-398 L38,-420" stroke="#3a4a62" strokeWidth={3.4} fill="none" /><path d="M0,-530 L17,-500 L0,-462 L-17,-500Z" fill="url(#prism)" stroke={INK} strokeWidth={3} />{broken && <path d="M-44,-540 L-14,-506 L-30,-470 L6,-450 L-10,-400 M46,-548 L18,-512 L36,-476 L14,-430 M-14,-506 L18,-512" stroke={INK} strokeWidth={5} fill="none" />}</Torso>,
    skirt: <>{sides((s) => <path d="M4,-388 L44,-396 L70,-240 L38,-178 L8,-250Z" fill={s < 0 ? chrome.base : chrome.shade} stroke={INK} strokeWidth={3} />)}<path d="M-14,-396 L14,-396 L8,-200 L0,-170 L-8,-200Z" fill="url(#prism)" stroke={INK} strokeWidth={3} /></>,
    upper: both((k) => <Limb key={k} w0={16} w1={12} len={105} tone={dark} bulge={2} />),
    fore: both((k) => <g key={k}><Limb w0={13} w1={9} len={92} tone={chrome} /><path d="M-16,4 L16,4 L30,-26 L20,40 L11,86 L-11,86Z" fill={k ? chrome.shade : chrome.base} stroke={INK} strokeWidth={2.6} /><path d="M-10,10 L-6,80" stroke="#fff" strokeWidth={5} /><g transform="translate(0 90)"><Fist tone={dark} s={0.92} /></g></g>),
    over: <>{sides((s) => <path d="M26,-586 L72,-624 L110,-548 L78,-512 L44,-524Z" fill={s < 0 ? chrome.base : chrome.shade} stroke={INK} strokeWidth={3} />)}</>,
    helm: <><path d="M0,-772 L44,-716 L50,-640 L22,-572 L0,-556 L-22,-572 L-50,-640 L-44,-716Z" fill={chrome.base} stroke={INK} strokeWidth={3.4} /><path d="M0,-772 L44,-716 L50,-640 L22,-572 L0,-556 L8,-650Z" fill={chrome.shade} /><path d="M0,-740 L-32,-704 L-36,-644 L-16,-592 L-6,-650Z" fill="#fff" /><path d="M-34,-668 L34,-684" stroke="url(#prism)" strokeWidth={9} />{broken && <path d="M-40,-700 L-10,-676 L-24,-636 L10,-610 M36,-714 L6,-690 L24,-650" stroke={INK} strokeWidth={6} fill="none" />}</>,
  };
};

/** The two who signed Karimlan away, in bronze and glass; living kings in the vision, echoes on the serpent. */
const sovereign = (o: { plate: Tone; glass: Tone; trim: string; glow: string; sea: boolean; ghost: boolean }): Design => {
  const { plate, glass, trim, glow } = o; const p = o.ghost ? 0.9 : 1; const w = o.sea ? 72 : 86;
  return {
    scale: o.ghost ? 1.5 : 1.12, shoulder: w, neckW: 22, heft: o.ghost ? 1 : 0,
    capes: [{ from: 'torso', layer: 'back', n: 6, stiffness: 0.00005, fill: glass.base, shade: glass.shade, hem: trim, cols: [-1, -0.5, 0, 0.5, 1].map((k) => ({ at: [k * w * 0.86, -578] as [number, number], dir: 90 - k * 13, len: 545 })) }],
    legs: o.sea ? [null, null] : [{ x: -34, w: 31, tone: glass, boot: plate, bootTop: -200 }, { x: 34, w: 31, tone: glass, boot: plate, bootTop: -200 }],
    torso: <Torso S={w} wa={w * 0.64} hip={w * 0.72} tone={plate}><path d={`M${-w * 0.7},-548 Q0,-480 ${w * 0.7},-548 M${-w * 0.62},-452 Q0,-416 ${w * 0.62},-452 M${-w * 0.6},-406 Q0,-370 ${w * 0.6},-406`} stroke={trim} strokeWidth={6} fill="none" /><circle cy={-506} r={30} fill={glass.base} stroke={INK} strokeWidth={4} opacity={p} />{o.sea ? <path data-rune="0" d="M8,-530 a25,25 0 1 0 14,40 a20,20 0 1 1 -14,-40Z" fill={glow} /> : <g data-rune="0">{Array.from({ length: 10 }, (_, i) => <path key={i} transform={`translate(0 -506) rotate(${i * 36})`} d="M-4,-12 L0,-26 L4,-12Z" fill={glow} />)}<circle cy={-506} r={11} fill={glow} /></g>}{o.ghost && <path d="M-60,-540 L-30,-470 L-46,-420 M54,-530 L34,-480 L50,-440 L30,-400" stroke={glow} strokeWidth={5} fill="none" data-rune="1" />}</Torso>,
    skirt: o.sea
      ? <><path d="M-56,-400 Q-92,-180 -140,8 Q-70,26 0,10 Q70,26 140,8 Q92,-180 56,-400Z" fill={glass.base} stroke={INK} strokeWidth={3.4} /><path d="M12,-400 Q34,-190 40,14 Q92,20 140,8 Q92,-180 56,-400Z" fill={glass.shade} /><path d="M-126,-40 q21,-24 42,0 t42,0 t42,0 t42,0 t42,0 t42,0" stroke={trim} strokeWidth={6} fill="none" />{sides((s) => <path d="M6,-384 L56,-394 L84,-250 L50,-206 L12,-256Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3} />)}</>
      : <>{sides((s) => <><path d="M4,-376 L70,-386 L98,-222 L54,-184 L8,-232Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3.4} /><path d="M12,-242 L54,-198 L94,-230" stroke={trim} strokeWidth={6} fill="none" /></>)}<path d="M-62,-416 Q0,-396 62,-416 L66,-366 Q0,-344 -66,-366Z" fill={trim} stroke={INK} strokeWidth={3} /></>,
    upper: both((k) => <Limb key={k} w0={o.sea ? 21 : 28} w1={o.sea ? 17 : 22} len={107} tone={glass} bulge={5} />),
    fore: both((k) => <g key={k}><Limb w0={20} w1={15} len={93} tone={glass} /><path d="M-30,2 Q0,-12 30,2 L22,86 Q0,96 -22,86Z" fill={k ? plate.shade : plate.base} stroke={INK} strokeWidth={3} /><path d="M-28,14 Q0,0 28,14 M-21,76 Q0,86 21,76" stroke={trim} strokeWidth={5} fill="none" /><g transform="translate(0 92)"><Fist tone={plate} s={1.25} /></g></g>),
    over: <>{sides((s) => <><path d={o.sea ? 'M26,-588 Q84,-640 132,-590 Q104,-572 116,-520 Q76,-534 44,-520Z' : 'M30,-590 Q98,-632 144,-556 L128,-486 Q86,-522 48,-520Z'} fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3.6} /><path d="M40,-566 Q90,-592 126,-546" stroke={trim} strokeWidth={6} fill="none" /></>)}</>,
    helm: <>
      <path d="M-46,-584 L-52,-676 Q-46,-730 0,-736 Q46,-730 52,-676 L46,-584 L18,-556 L-18,-556Z" fill={plate.base} stroke={INK} strokeWidth={3.4} /><path d="M6,-735 Q46,-730 52,-676 L46,-584 L18,-556 L6,-556Z" fill={plate.shade} />
      <path d="M-38,-662 L-8,-646 L-10,-632 L-34,-640Z M38,-662 L8,-646 L10,-632 L34,-640Z" fill={glow} data-rune="0" /><path d="M0,-690 L0,-600 M-20,-598 Q0,-588 20,-598" stroke={INK} strokeWidth={4} fill="none" />
      {o.sea ? <><path d="M-58,-704 Q-66,-770 -30,-800 Q-34,-760 -14,-742 Q-16,-800 0,-838 Q16,-800 14,-742 Q34,-760 30,-800 Q66,-770 58,-704 Q0,-736 -58,-704Z" fill={trim} stroke={INK} strokeWidth={3.4} /><circle cy={-748} r={11} fill={glow} stroke={INK} strokeWidth={3} /></> : <>{[-52, -34, -17, 0, 17, 34, 52].map((x, i) => <path key={x} d={`M${x - 9},-706 L${x * 1.22},${i === 3 ? -838 : i % 2 ? -776 : -804} L${x + 9},-706Z`} fill={trim} stroke={INK} strokeWidth={3} />)}<path d="M-58,-716 Q0,-744 58,-716 L56,-694 Q0,-722 -56,-694Z" fill={trim} stroke={INK} strokeWidth={3} /><circle cy={-718} r={10} fill={glow} stroke={INK} strokeWidth={3} /></>}
    </>,
  };
};
export const fireKing = (props: Set<PropId>): Design => sovereign({ plate: t('#a86a2c', '#5a3214'), glass: t('#a3222c', '#4c0c16'), trim: '#ffc45a', glow: '#ffd45e', sea: false, ghost: !props.has('living') });
export const waterQueen = (props: Set<PropId>): Design => sovereign({ plate: t('#8a97b8', '#465272'), glass: t('#2f4fa0', '#142a5c'), trim: '#dfeaff', glow: '#a8e4ff', sea: true, ghost: !props.has('living') });

/** A living ruler: portrait, mantle, breastplate. */
export const ruler = (o: { who: Parameters<typeof portraitOf>[0]; skin: Tone; plate: Tone; robe: Tone; trim: string; mark: ReactNode; build: number; scale: number; back?: ReactNode }): Design => {
  const p = portraitOf(o.who); const S = o.build; const { plate, robe, trim } = o;
  return {
    scale: o.scale, shoulder: S, neckW: 21, headScale: 0.92,
    portrait: p.portrait, hairBack: p.back, hairFront: p.front,
    face: { skin: o.skin, iris: ['#5a2a08', '#ffb84a'], brow: '#2a1a18', browW: 5, eye: [12, 7], shape: [42, 26, 2], lash: 3 },
    capes: [{ from: 'torso', layer: 'back', n: 6, stiffness: 0.00005, fill: robe.base, shade: robe.shade, hem: trim, cols: [-1, -0.6, -0.2, 0.2, 0.6, 1].map((k) => ({ at: [k * S * 0.98, -584] as [number, number], dir: 90 - k * 14, len: 560 })) }],
    ...(o.back && { back: o.back }),
    legs: [{ x: -30, w: 28, tone: robe, boot: plate, bootTop: -190 }, { x: 30, w: 28, tone: robe, boot: plate, bootTop: -190 }],
    torso: <Torso S={S} wa={S * 0.66} hip={S * 0.74} tone={plate}><path d={`M${-S * 0.76},-552 Q0,-484 ${S * 0.76},-552 M${-S * 0.64},-462 Q0,-432 ${S * 0.64},-462 M${-S * 0.62},-424 Q0,-394 ${S * 0.62},-424`} stroke={trim} strokeWidth={5.4} fill="none" /><g transform="translate(0 -506)">{o.mark}</g></Torso>,
    skirt: <><path d="M-52,-372 L-88,-92 L-34,-66 L0,-92 L34,-64 L88,-92 L52,-372Z" fill={robe.base} stroke={INK} strokeWidth={3} /><path d="M10,-372 L14,-82 L34,-64 L88,-92 L52,-372Z" fill={robe.shade} /><path d="M-84,-114 L-34,-88 L0,-114 L34,-86 L84,-114" stroke={trim} strokeWidth={6} fill="none" />{sides((s) => <path d="M12,-372 L60,-378 L78,-244 L42,-214 L14,-246Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3} />)}<path d="M-54,-410 Q0,-394 54,-410 L57,-368 Q0,-350 -57,-368Z" fill={trim} stroke={INK} strokeWidth={2.8} /></>,
    upper: both((k) => <Limb key={k} w0={24} w1={18} len={106} tone={robe} bulge={5} />),
    fore: both((k) => <g key={k}><Limb w0={17} w1={12} len={92} tone={robe} /><path d="M-25,6 Q0,-8 25,6 L18,84 Q0,92 -18,84Z" fill={k ? plate.shade : plate.base} stroke={INK} strokeWidth={2.8} /><path d="M-23,16 Q0,2 23,16 M-17,76 Q0,85 17,76" stroke={trim} strokeWidth={4.4} fill="none" /><g transform="translate(0 90)"><Fist tone={o.skin} s={1.1} /></g></g>),
    over: <>{sides((s) => <><path d="M28,-590 Q92,-622 126,-552 L112,-490 Q76,-518 44,-518Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3.2} /><path d="M38,-566 Q84,-588 119,-538 M46,-542 Q80,-552 112,-512" stroke={trim} strokeWidth={4.8} fill="none" /></>)}<path d="M-38,-586 Q0,-562 38,-586" stroke={trim} strokeWidth={8} fill="none" /></>,
  };
};
export const rays = (r: number, n: number, col: string) => Array.from({ length: n }, (_, i) => <path key={i} transform={`rotate(${(i / n) * 360})`} d={`M-5,${-r * 0.62} L0,${-r} L5,${-r * 0.62}Z`} fill={col} />);
export const magiting = (): Design => ruler({ who: 'magiting', skin: t('#a86c48', '#6d412c'), plate: t('#8c1420', '#4a0810'), robe: t('#c8303a', '#6c0f1a'), trim: '#f0b84a', build: 80, scale: 1.12, mark: <>{rays(38, 14, '#f0b84a')}<circle r={21} fill="#f0b84a" stroke={INK} strokeWidth={3} /><circle r={11} fill="#fff2c0" /></> });
/** The Sixth Sovereign: a black crown, and a sword you have already met. */
export const karimlan = (): Design => ruler({ who: 'karimlan', skin: t('#b07a54', '#734a34'), plate: t('#2c2933', '#121017'), robe: t('#3a3350', '#1a1628'), trim: '#e6b44e', build: 76, scale: 1.08, mark: <><circle r={25} fill="#ffcf5a" stroke={INK} strokeWidth={3} /><circle cx={5} r={21} fill="#08060a" /></> });
export const bathala = (): Design => ruler({
  who: 'bathala', skin: t('#f0c88a', '#b98444', '#fff2c8'), plate: t('#f6e6b4', '#c49a4e'), robe: t('#fff4d8', '#d8b26a'), trim: '#ffd25e', build: 82, scale: 1.34, mark: <>{rays(42, 12, '#ff9a3e')}<circle r={22} fill="#fffbe0" stroke={INK} strokeWidth={3} /></>,
  back: <g transform="translate(0 -650)">{[0, 1].map((i) => <g key={i} data-orbit={i ? -1 : 1}>{Array.from({ length: 12 }, (_, k) => <path key={k} transform={`rotate(${k * 30 + i * 15})`} d={i ? 'M-8,-150 L0,-190 L8,-150Z' : 'M-14,-152 L0,-256 L14,-152Z'} fill={i ? '#fff2b8' : '#ffc24a'} stroke="#8a5a14" strokeWidth={3} />)}</g>)}<circle r={146} fill="none" stroke="#8a5a14" strokeWidth={18} /><circle r={146} fill="none" stroke="#ffe08a" strokeWidth={11} /></g>,
});

/** What the Architect wears over the robe, one layer for every mask that comes off. */
export function architectBack(props: Set<PropId>): ReactNode {
  const ring = (r: number, w: number, n: number, dir: 1 | -1, squash = 1) => <g transform={`scale(1 ${squash})`}><g data-orbit={dir}><circle r={r} fill="none" stroke={INK} strokeWidth={w + 8} /><circle r={r} fill="none" stroke="#d6a240" strokeWidth={w} /><circle r={r + w * 0.26} fill="none" stroke="#fff0bc" strokeWidth={2.6} />{Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(i / n) * 360}) translate(0 ${-r})`}><path d="M-9,-16 L0,-34 L9,-16 L0,12Z" fill={i % 3 ? '#d6a240' : '#fff0bc'} stroke={INK} strokeWidth={3} /></g>)}</g></g>;
  const HALO: [string, string, string][] = [['#ff5a2e', '#ffd06a', '#7a140c'], ['#e08a34', '#ffd89a', '#6a3a12'], ['#4a78ff', '#c4dcff', '#16286a'], ['#3fd8c0', '#d4fff4', '#0f5a54']];
  const WING = ['#ff6a4a', '#5a9cff', '#5fe8cc', '#e89a4a', '#5fdc7a', '#ffdc6a'];
  return (
    <>
      {props.has('avatar') && <g transform="translate(0 -470)">{[-1, 1].map((s) => [0, 1, 2].map((i) => { const k = (s < 0 ? 0 : 3) + i; return <g key={k} transform={`scale(${s} 1) rotate(${-52 + i * 40}) translate(70 0)`}><path d="M0,-10 L150,-86 L470,-60 L330,0 L440,44 L140,52Z" fill={WING[k]} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path data-rune={k % 3} d="M150,-86 L470,-60 L330,0Z" fill={WING[(k + 2) % 6]} /><path d="M0,-10 L150,-86 L200,-14 L140,52Z M200,-14 L470,-60 L330,0Z" fill="#fff" opacity={0.5} /><path d="M150,-86 L200,-14 L140,52 M200,-14 L470,-60 M200,-14 L440,44" stroke={INK} strokeWidth={3.4} fill="none" /></g>; }))}</g>}
      {props.has('rings') && <g transform="translate(0 -480)">{ring(262, 13, 12, 1)}{ring(204, 9, 8, -1, 0.62)}{ring(312, 7, 6, -1, 0.86)}</g>}
      {props.has('halos') && <g transform="translate(0 -470)">{HALO.map(([a, b, c], i) => { const q = -152 + i * 41.3; return <g key={a} transform={`rotate(${q}) translate(330 0) rotate(${-q})`}><g data-orbit={i % 2 ? -1 : 1}><circle r={76} fill={c} opacity={0.5} /><circle r={76} fill="none" stroke={INK} strokeWidth={18} /><circle r={76} fill="none" stroke={a} strokeWidth={11} /><circle r={54} fill="none" stroke={b} strokeWidth={4} strokeDasharray="18 9" />{[0, 60, 120, 180, 240, 300].map((r) => <path key={r} transform={`rotate(${r})`} d="M-9,-78 L0,-110 L9,-78Z M0,-52 Q18,-30 0,-10 Q-18,-30 0,-52Z" fill={b} stroke={INK} strokeWidth={2.4} />)}</g></g>; })}</g>}
    </>
  );
}
/** Under the hood after four hundred years: porcelain, and the light it was poured to hold. */
export const Porcelain = ({ bare }: { bare?: boolean }) => (
  <g>
    {bare && <path d="M-46,-650 C-52,-726 -30,-764 0,-766 C30,-764 52,-726 46,-650 C44,-610 22,-574 0,-564 C-22,-574 -44,-610 -46,-650Z" fill="#f4ead8" stroke={INK} strokeWidth={3} />}
    <path d={bare ? 'M6,-766 C34,-762 52,-726 46,-650 C44,-610 22,-574 0,-564 C18,-620 22,-700 6,-766Z' : 'M-4,-716 C32,-716 54,-660 44,-600 C38,-580 20,-566 4,-562 C14,-610 10,-660 -4,-716Z'} fill={bare ? '#c9b69a' : '#e9dcc6'} stroke={bare ? 'none' : INK} strokeWidth={2.4} />
    <path d="M8,-706 L18,-676 L10,-654 L28,-630 L18,-604 M18,-676 L38,-664 M28,-630 L42,-634 M10,-654 L0,-640" stroke="#6a4a2a" strokeWidth={3.4} fill="none" /><path data-rune="0" d="M8,-706 L18,-676 L10,-654 L28,-630 L18,-604" stroke="#ffe08a" strokeWidth={1.8} fill="none" />
    {bare && <><path d="M-34,-716 L-24,-680 L-38,-650 M-30,-610 L-14,-592 M0,-766 L-8,-730 L4,-712" stroke="#6a4a2a" strokeWidth={3.4} fill="none" /><path d="M-8,-600 Q0,-596 8,-600" stroke="#6a4a2a" strokeWidth={3} fill="none" /></>}
  </g>
);
