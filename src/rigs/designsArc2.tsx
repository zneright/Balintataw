import type { ReactNode } from 'react';
import type { PropId } from '../types/episode';
import { RootGolem } from './creatures';
import { tone as t, type Design } from './kit';
import { HAIR_INK, portraitOf } from './portraits';
import { Porcelain, architectBack } from './designsMyth';
import { Fist, INK, Limb, Torso } from './parts';

/** The people of Arc 2. */
type Two = [ReactNode, ReactNode];
const both = (fn: (k: 0 | 1) => ReactNode) => [fn(0), fn(1)] as Two;

const zephyrSkin = t('#d3a27c', '#96694e', '#f2c8a4');
/** Zephyr Vayu: a sky-pirate who has never once stood up straight. */
export const zephyr = (props: Set<PropId>): Design => {
  const navy = t('#26375e', '#141d38');
  return {
    scale: 1.01, shoulder: 57, neckW: 15, headScale: 0.95,
    // His left eye is the sky, his right eye is what lies under it.
    face: { skin: zephyrSkin, iris: ['#0b5a34', '#3fe08a'], irisLeft: ['#1d5f9c', '#8fdcff'], brow: '#a88c4a', browW: 3.6, eye: [14.5, 8.6], shape: [41, 21, 1], lash: 3.4 },
    legs: [
      { x: -24, w: 23, tone: t('#cdbb94', '#8d7a58'), boot: t('#5a3a28', '#331f17', '#c9964a'), bootTop: -190 },
      { x: 24, w: 23, tone: t('#cdbb94', '#8d7a58'), boot: t('#5a3a28', '#331f17', '#c9964a'), bootTop: -190 },
    ],
    capes: [{
      from: 'torso', layer: 'back', fill: navy.base, shade: navy.shade, n: 7, stiffness: 0.00006, damping: 0.0034,
      // Tattered hem: no two strips the same length.
      cols: [-52, -34, -17, 0, 17, 34, 52].map((x, i) => ({ at: [x, -574] as [number, number], dir: 90 - x * 0.3, len: [402, 470, 418, 486, 430, 478, 396][i] })),
    }],
    strands: [
      ...[-1, 1].map((k) => ({ from: 'torso' as const, at: [k * 30, -560] as [number, number], dir: 90 - k * 14, len: k < 0 ? 210 : 176, n: 7, w: [12, 15] as [number, number], kind: 'ribbon' as const, fill: '#2f7f86', light: '#7fd0d2', layer: 'back' as const, stiffness: 0.00005, damping: 0.003 })),
      ...([[-36, -650, 172, 66], [-38, -622, 156, 58], [34, -690, -24, 52], [36, -640, 26, 48], [-14, -718, -128, 50]] as const).map(([x, y, dir, len], i) => ({ from: 'head' as const, at: [x, y] as [number, number], dir, yaw: 12, shift: -6, len, n: 5, w: [5, 0.5] as [number, number], belly: 7, ink: HAIR_INK.zephyr, fill: i % 2 ? '#ead596' : '#c9aa62', light: '#fff6d2', layer: (i === 4 ? 'front' : 'back') as 'front' | 'back', stiffness: 0.00022, damping: 0.0036 })),
    ],
    portrait: portraitOf('zephyr').portrait,
    torso: (
      <Torso S={56} wa={36} hip={43} tone={t('#e6dcc6', '#a99b80')}>
        <path d="M-18,-580 L0,-500 L18,-580Z" fill={zephyrSkin.base} stroke={INK} strokeWidth={2.2} /><path d="M3,-566 L0,-500 L18,-580Z" fill={zephyrSkin.shade} />
        <path d="M-56,-544 L-26,-580 L-14,-470 L-24,-338 L-44,-338 L-38,-410Z" fill="#5c3b28" stroke={INK} strokeWidth={2.6} /><path d="M56,-544 L26,-580 L14,-470 L24,-338 L44,-338 L38,-410Z" fill="#3a2419" stroke={INK} strokeWidth={2.6} />
        <path d="M-44,-470 L46,-430 L44,-416 L-44,-456Z" fill="#2b1b14" stroke={INK} strokeWidth={2} />
        {[-26, -4, 20].map((x) => <path key={x} d={`M${x},${-456 + (x + 26) * 0.44} l10,4 l-2,14 l-10,-4Z`} fill="#c9964a" stroke={INK} strokeWidth={1.4} />)}
      </Torso>
    ),
    skirt: (
      <>
        <path d="M-43,-372 L-58,-262 L-34,-276 L-14,-248 L6,-270 L30,-246 L58,-268 L43,-372Z" fill="#e6dcc6" stroke={INK} strokeWidth={2.6} /><path d="M10,-372 L6,-270 L30,-246 L58,-268 L43,-372Z" fill="#a99b80" />
        <path d="M-44,-408 Q0,-394 44,-408 L47,-364 Q0,-350 -47,-364Z" fill="#2f7f86" stroke={INK} strokeWidth={2.6} /><path d="M30,-368 L52,-268 L36,-282 L26,-262 L16,-362Z" fill="#2f7f86" stroke={INK} strokeWidth={2.2} />
        <circle cx={-18} cy={-384} r={10} fill="#c9964a" stroke={INK} strokeWidth={2} /><path d="M-23,-384 L-18,-391 L-13,-384 L-18,-377Z" fill="#5a3410" />
      </>
    ),
    upper: both((k) => <g key={k}><Limb w0={16} w1={12} len={104} tone={zephyrSkin} bulge={3} /><path d="M-22,-14 Q0,-26 22,-14 L20,44 L8,34 L0,52 L-9,36 L-20,46Z" fill="#e6dcc6" stroke={INK} strokeWidth={2.4} /><path d="M4,-20 L22,-14 L20,44 L8,34 L4,42Z" fill="#a99b80" /></g>),
    fore: both((k) => <g key={k}><Limb w0={12} w1={8.5} len={92} tone={zephyrSkin} bulge={2} /><path d="M-15,26 L15,26 L12,84 L-12,84Z" fill="#5c3b28" stroke={INK} strokeWidth={2.2} /><path d="M-15,40 L15,40 M-13,56 L13,56 M-13,72 L12,72" stroke="#c9964a" strokeWidth={2.4} /><g transform="translate(0 90)"><Fist tone={zephyrSkin} s={0.92} /></g></g>),
    hairBack: portraitOf('zephyr').back,
    hairFront: portraitOf('zephyr').front,
    over: (
      <>
        <path d="M-62,-558 Q-40,-598 0,-586 Q40,-598 62,-558 Q40,-538 14,-552 Q0,-560 -14,-552 Q-40,-538 -62,-558Z" fill={navy.base} stroke={INK} strokeWidth={2.8} /><path d="M10,-586 Q42,-596 62,-558 Q40,-538 14,-552Z" fill={navy.shade} />
        {/* Brass wind-goggles, always round the neck and never on the eyes. */}
        <path d="M-34,-572 Q0,-558 34,-572" stroke="#3a2419" strokeWidth={7} fill="none" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 17} -560)`}><circle r={13.5} fill="#c9964a" stroke={INK} strokeWidth={2.2} /><circle r={8.6} fill="#1d3a4c" stroke="#6d4a1c" strokeWidth={1.8} /><path d="M-5,-3 Q-2,-7 3,-6" stroke="#c6f4ff" strokeWidth={2.2} fill="none" strokeLinecap="round" /></g>)}
        <path d="M-4,-560 L4,-560" stroke="#8a5f22" strokeWidth={4} />
        {props.has('ringStolen') && <g transform="translate(0 -500)"><path d="M-20,-46 Q-6,-10 0,0 Q6,-10 20,-46" stroke="#c9964a" strokeWidth={1.8} fill="none" /><circle cy={6} r={7} fill="none" stroke="#e8b34a" strokeWidth={4} /><rect x={-5} y={-5} width={10} height={8} rx={2} fill="#8f1a24" stroke={INK} strokeWidth={1.2} /></g>}
      </>
    ),
  };
};

const mayariSkin = t('#d9ac8a', '#a07560', '#f6d6b8');
/** Prinsesa Mayari: stillness as a discipline. */
export const mayari = (props: Set<PropId>): Design => {
  const silk = t('#2b2f78', '#171a48', '#6f7ad6');
  const pearl = t('#eef0f6', '#a9aec8');
  const tide = props.has('tide');
  return {
    scale: 1, shoulder: 52, neckW: 13.5, headScale: 0.96,
    portrait: portraitOf('mayari').portrait,
    strands: [
      ...[-44, -28, -10, 10, 28, 44].map((x, i) => ({ from: 'head' as const, at: [x, -604] as [number, number], dir: 90 - x * 0.16, yaw: 10, shift: -6, len: 226 - Math.abs(x) * 1.1, n: 7, w: [11, 0.8] as [number, number], belly: 4, ink: HAIR_INK.mayari, fill: i % 2 ? '#1c2358' : '#161b48', light: '#4c60b8', layer: 'back' as const, stiffness: 0.00012, damping: 0.0056 })),
      ...[-1, 1].map((k) => ({ from: 'torso' as const, at: [k * 46, -560] as [number, number], dir: 90 - k * 10, len: 300, n: 8, w: [9, 16] as [number, number], kind: 'ribbon' as const, fill: '#dfe4fb', light: '#fff', layer: 'back' as const, stiffness: 0.00004, damping: 0.0036 })),
    ],
    face: { skin: mayariSkin, iris: ['#3b3a78', '#c3c8f2'], brow: '#1b2048', browW: 2.4, eye: [13.4, 9], shape: [40, 18, 2], lash: 3, lip: '#a9596a' },
    legs: [null, null],
    back: (
      <>
        {tide && (
          <g transform="translate(0 -560)">
            {[0, 1, 2].map((i) => <g key={i} data-orbit={i % 2 ? -1 : 1}><path transform={`rotate(${i * 120})`} d="M-190,0 C-190,-120 -90,-196 20,-188 C-70,-172 -150,-104 -160,4 C-166,40 -186,40 -190,0Z" fill="#8fe2ff" opacity={0.7} stroke="#e6fbff" strokeWidth={2.4} /></g>)}
            <circle r={176} fill="none" stroke="#c9f3ff" strokeWidth={2.4} strokeDasharray="4 22" opacity={0.9} />
          </g>
        )}
        <g data-gown=""><path d="M-46,-570 Q-104,-330 -128,-6 L-40,10 L0,-14 L44,10 L128,-6 Q104,-330 46,-570Z" fill={silk.shade} stroke={INK} strokeWidth={3} />
        <path d="M-120,-60 Q0,-20 120,-60" stroke="#8f98ea" strokeWidth={3} fill="none" strokeDasharray="2 12" strokeLinecap="round" /></g>
      </>
    ),
    torso: (
      <Torso S={51} wa={33} hip={42} tone={silk}>
        <path d="M-20,-580 Q0,-552 20,-580Z" fill={mayariSkin.base} stroke={INK} strokeWidth={2.2} />
        <path d="M-51,-540 L-18,-580 L12,-420 L-12,-338 L-42,-338 L-34,-410Z" fill={pearl.base} stroke={INK} strokeWidth={2.6} /><path d="M-2,-500 L12,-420 L-12,-338 L-24,-338Z" fill={pearl.shade} />
        <path d="M18,-580 L-18,-430" stroke="#c9d2ff" strokeWidth={4} fill="none" />
        {[-560, -534, -508, -482].map((y, i) => <circle key={y} cx={15 - i * 6.4} cy={y} r={3.6} fill="#fbfbff" stroke="#7a80a8" strokeWidth={1} />)}
      </Torso>
    ),
    skirt: (
      <>
        <path d="M-42,-380 Q-70,-190 -92,-2 Q-46,14 0,4 Q46,14 92,-2 Q70,-190 42,-380Z" fill={silk.base} stroke={INK} strokeWidth={3} /><path d="M10,-380 Q26,-190 30,8 Q62,12 92,-2 Q70,-190 42,-380Z" fill={silk.shade} />
        <path d="M-34,-380 Q-34,-190 -54,8 Q-28,12 -8,4 Q4,-190 -2,-380Z" fill={pearl.base} stroke={INK} strokeWidth={2.4} /><path d="M-10,-380 Q-8,-190 -20,8 L-8,4 Q4,-190 -2,-380Z" fill={pearl.shade} />
        {/* Sea-silk: tide lines woven into the hem. */}
        <path d="M-84,-50 q12,-14 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t22,0 M-80,-84 q12,-12 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t18,0" stroke="#9fb0ff" strokeWidth={3} fill="none" opacity={0.85} />
        <path d="M-42,-408 Q0,-394 42,-408 L45,-372 Q0,-356 -45,-372Z" fill="#dfe4fb" stroke={INK} strokeWidth={2.6} /><path d="M14,-400 L42,-408 L45,-372 L16,-361Z" fill="#9aa1cc" />
        <path d="M0,-394 a13,13 0 1 0 9,22 a10,10 0 1 1 -9,-22Z" fill="#f7f9ff" stroke="#6b72a8" strokeWidth={1.8} />
      </>
    ),
    upper: both((k) => <g key={k}><Limb w0={13} w1={12} len={104} tone={silk} bulge={3} /></g>),
    // Long sleeves that pour from the wrist.
    fore: both((k) => <g key={k}><path d="M-15,-8 L-40,110 Q-20,134 2,118 Q20,134 38,108 L15,-8Z" fill={k ? silk.base : pearl.base} stroke={INK} strokeWidth={2.6} /><path d="M4,-8 L6,119 Q22,132 38,108 L15,-8Z" fill={k ? silk.shade : pearl.shade} /><path d="M-38,102 Q-18,126 2,110 Q20,126 36,100" stroke={k ? '#c9d2ff' : '#6f7ad6'} strokeWidth={3.4} fill="none" /><g transform="translate(0 92)"><Fist tone={mayariSkin} s={0.78} /></g></g>),
    hairBack: portraitOf('mayari').back,
    hairFront: portraitOf('mayari').front,
  };
};

const dayawSkin = t('#c98f64', '#8c5a3e', '#ecbc92');
/** Prinsipe Dayaw Solis: wears the sun as though he lit it. */
export const dayaw = (props: Set<PropId>): Design => {
  const humbled = props.has('penitent'); const crowned = props.has('falseCirclet');
  const plate = humbled ? t('#7c2a2c', '#46151a') : t('#a51b27', '#5f0c16');
  const gold = '#e6ac3e';
  return {
    scale: 1.05, shoulder: 70, neckW: 18, headScale: 0.93,
    portrait: portraitOf('dayaw').portrait,
    capes: [{ from: 'torso', layer: 'back', fill: '#c22433', shade: '#6f0f1b', hem: gold, n: 6, stiffness: 0.00005, damping: 0.0042, cols: [-72, -48, -24, 0, 24, 48, 72].map((x) => ({ at: [x, -582] as [number, number], dir: 90 - x * 0.24, len: 558 })) }],
    face: { skin: dayawSkin, iris: ['#8f1a08', '#ffab2e'], brow: '#2a0c10', browW: 4.6, eye: [14, 7.2], shape: [41, 23, 4], lash: 3.6 },
    legs: [
      { x: -28, w: 26, tone: t('#3a1218', '#200a0e'), boot: t('#8c1a24', '#4d0c14', gold), bootTop: -200 },
      { x: 28, w: 26, tone: t('#3a1218', '#200a0e'), boot: t('#8c1a24', '#4d0c14', gold), bootTop: -200 },
    ],
    torso: (
      <Torso S={69} wa={43} hip={50} tone={plate}>
        <path d="M-56,-552 Q-28,-496 0,-492 Q28,-496 56,-552 M-46,-470 Q0,-450 46,-470 M-44,-438 Q0,-418 44,-438" stroke="#3d0810" strokeWidth={3} fill="none" />
        <path d="M-60,-548 Q-30,-486 0,-482 Q30,-486 60,-548" stroke={gold} strokeWidth={5} fill="none" />
        <g transform="translate(0 -508)">{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-4,-18 L0,-31 L4,-18Z" fill={gold} />)}<circle r={18} fill={gold} stroke={INK} strokeWidth={2.4} /><circle r={10} fill="#fff0b8" /></g>
      </Torso>
    ),
    skirt: (
      <>
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M4,-366 L54,-372 L74,-226 L42,-202 L8,-232Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3} /><path d="M10,-240 L42,-212 L72,-234 M8,-300 L64,-306" stroke={gold} strokeWidth={4.4} fill="none" /></g>)}
        <path d="M-48,-408 Q0,-392 48,-408 L52,-366 Q0,-350 -52,-366Z" fill={gold} stroke={INK} strokeWidth={2.8} /><path d="M16,-400 L48,-408 L52,-366 L18,-355Z" fill="#9a6a1c" />
      </>
    ),
    upper: both((k) => <Limb key={k} w0={20} w1={15} len={106} tone={t('#5b1119', '#32080d')} bulge={4} />),
    fore: both((k) => <g key={k}><Limb w0={15} w1={11} len={92} tone={plate} /><path d="M-22,8 Q0,-6 22,8 L16,86 Q0,94 -16,86Z" fill={plate.base} stroke={INK} strokeWidth={2.8} /><path d="M4,0 L22,8 L16,86 L4,90Z" fill={plate.shade} /><path d="M-20,18 Q0,4 20,18 M-16,78 Q0,86 16,78" stroke={gold} strokeWidth={4} fill="none" /><g transform="translate(0 90)"><Fist tone={dayawSkin} s={1.05} /></g></g>),
    hairBack: portraitOf('dayaw').back,
    hairFront: <>{portraitOf('dayaw').front}{crowned && <g transform="translate(0 -738)"><ellipse rx={104} ry={34} fill="none" stroke="#c05aff" strokeWidth={26} opacity={0.35} data-rune="0" /><path d="M-92,4 L-104,-44 L-66,-14 L-58,-74 L-30,-18 L0,-104 L26,-20 L62,-70 L64,-12 L106,-50 L92,4 Q0,40 -92,4Z" fill="url(#prism)" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M-92,4 L-66,-14 L-30,-18 L0,-104 L4,24 Q-54,20 -92,4Z" fill="#fff" opacity={0.45} /><path data-rune="1" d="M-84,-4 L-50,10 L-20,2 L8,16 L44,4 L86,-2" stroke="#ff3a6a" strokeWidth={4} fill="none" /></g>}</>,
    over: (
      <>
        {humbled && <path d="M-40,-520 L-14,-470 L-26,-430 M30,-540 L16,-500 L36,-462 M-30,-400 l26,16" stroke="#1c0608" strokeWidth={5} fill="none" />}
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`}>
            <path d="M28,-588 Q88,-616 118,-552 L104,-492 Q72,-520 42,-520Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3.2} /><path d="M36,-564 Q80,-584 114,-536 M44,-542 Q76,-552 108,-512" stroke={gold} strokeWidth={4.4} fill="none" />
            <path d="M62,-600 L74,-640 L86,-594Z M88,-590 L112,-618 L106,-572Z" fill={gold} stroke={INK} strokeWidth={2.2} />
          </g>
        ))}
        <path d="M-34,-580 Q0,-560 34,-580" stroke={gold} strokeWidth={6} fill="none" />
      </>
    ),
  };
};

/** Lakan Bagsik, the Imperial Champion: a lion's mask, and iron up his sleeves. */
export const champion = (props: Set<PropId>): Design => {
  const plate = t('#7c3a22', '#43190f');
  const gold = '#d99a34';
  const skin = t('#8f5a3a', '#5a3322', '#bb8258');
  const chain = props.has('chainsOut');
  return {
    scale: 1.2, shoulder: 88, neckW: 26,
    legs: [
      { x: -34, w: 32, tone: t('#3b1c15', '#200e0a'), boot: t('#7c3a22', '#43190f', gold), bootTop: -190 },
      { x: 34, w: 32, tone: t('#3b1c15', '#200e0a'), boot: t('#7c3a22', '#43190f', gold), bootTop: -190 },
    ],
    torso: (
      <Torso S={88} wa={62} hip={64} tone={skin}>
        <path d="M-40,-540 Q-22,-500 0,-510 Q22,-500 40,-540 M-26,-470 L-22,-420 M26,-470 L22,-420 M0,-506 L0,-420" stroke={skin.shade} strokeWidth={4} fill="none" />
        <path d="M-88,-540 L-40,-580 L52,-400 L64,-338 L10,-338Z" fill={plate.base} stroke={INK} strokeWidth={3} /><path d="M-40,-580 L-22,-580 L66,-408 L64,-338 L52,-400Z" fill={gold} stroke={INK} strokeWidth={2} />
        <path d="M-68,-520 L6,-380" stroke={gold} strokeWidth={4} />
      </Torso>
    ),
    skirt: (
      <>
        <path d="M-64,-360 L-82,-200 L-44,-214 L-14,-186 L16,-212 L48,-188 L82,-206 L64,-360Z" fill={plate.base} stroke={INK} strokeWidth={3} /><path d="M14,-360 L16,-212 L48,-188 L82,-206 L64,-360Z" fill={plate.shade} />
        <path d="M-66,-400 Q0,-380 66,-400 L68,-356 Q0,-336 -68,-356Z" fill="#3b1c15" stroke={INK} strokeWidth={2.8} /><circle cy={-370} r={19} fill={gold} stroke={INK} strokeWidth={2.6} /><path d="M-8,-364 L-10,-376 L0,-383 L10,-376 L8,-364 L0,-358Z" fill="#5a1410" />
      </>
    ),
    upper: both((k) => <Limb key={k} w0={30} w1={23} len={108} tone={skin} bulge={9} />),
    // Under the wrappings: Bakal-Patay, coiled tight, until it is not.
    fore: both((k) => (
      <g key={k}>
        <Limb w0={23} w1={16} len={94} tone={skin} bulge={6} />
        {chain
          ? [10, 28, 46, 64].map((y, i) => <g key={y}><ellipse cy={y} rx={24 - i * 1.6} ry={7.5} fill="none" stroke={INK} strokeWidth={9} /><ellipse cy={y} rx={24 - i * 1.6} ry={7.5} fill="none" stroke={i % 2 ? '#6d7688' : '#aeb8ca'} strokeWidth={5} /></g>)
          : <><path d="M-26,8 Q0,18 26,8 L20,82 Q0,92 -20,82Z" fill="#c9a878" stroke={INK} strokeWidth={2.6} /><path d="M6,14 L26,8 L20,82 L6,87Z" fill="#8c6d48" /><path d="M-24,24 L23,32 M-22,44 L22,50 M-21,62 L20,68" stroke="#6a4c30" strokeWidth={2.4} /></>}
        <g transform="translate(0 92)"><Fist tone={skin} s={1.4} /></g>
      </g>
    )),
    helm: (
      <>
        {/* Lion mask of the arena; the mane is beaten gold. */}
        {Array.from({ length: 13 }, (_, i) => <path key={i} transform={`translate(0 -640) rotate(${-120 + i * 20})`} d={`M-14,-42 L0,${i % 2 ? -78 : -96} L14,-42Z`} fill={i % 2 ? '#a86a1e' : gold} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />)}
        <path d="M-46,-668 C-46,-706 46,-706 46,-668 C50,-636 40,-606 24,-590 L0,-578 L-24,-590 C-40,-606 -50,-636 -46,-668Z" fill={gold} stroke={INK} strokeWidth={3} /><path d="M14,-694 C38,-694 46,-684 46,-668 C50,-636 40,-606 24,-590 L0,-578 Q22,-630 14,-694Z" fill="#96601a" />
        <path d="M-34,-652 L-8,-642 L-12,-634 L-32,-640Z M34,-652 L8,-642 L12,-634 L32,-640Z" fill="#0a0506" /><path data-rune="0" d="M-26,-645 l12,4 M26,-645 l-12,4" stroke="#ff7a2e" strokeWidth={3.4} strokeLinecap="round" />
        <path d="M-8,-626 L8,-626 L0,-614Z" fill="#3b1408" stroke={INK} strokeWidth={1.8} /><path d="M0,-614 L0,-606 M-24,-604 Q-12,-612 0,-606 Q12,-612 24,-604 L18,-592 Q0,-600 -18,-592Z" fill="#1c0906" stroke={INK} strokeWidth={2} /><path d="M-18,-604 l4,10 l4,-9 M18,-604 l-4,10 l-4,-9" fill="#f3e6c8" stroke={INK} strokeWidth={1.2} />
      </>
    ),
    over: <>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M36,-586 Q104,-612 142,-542 L126,-476 Q92,-510 54,-514Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3.4} /><path d="M46,-560 Q98,-578 136,-524 M56,-536 Q94,-546 130,-498" stroke={gold} strokeWidth={5} fill="none" /></g>)}</>,
  };
};

/** The one on the roof. No crest, no name, nothing to trace. */
export const assassin = (): Design => {
  const cloth = t('#2b2a33', '#15141b');
  const skin = t('#a87a5c', '#6e4a38');
  return {
    scale: 0.99, shoulder: 54, neckW: 15,
    face: { skin, iris: ['#2d3a30', '#a5c48c'], brow: '#17141a', browW: 4, eye: [13, 6.4], shape: [40, 21, 0], lash: 3 },
    legs: [{ x: -24, w: 22, tone: cloth, boot: t('#1c1a22', '#0c0b10', '#4a4656') }, { x: 24, w: 22, tone: cloth, boot: t('#1c1a22', '#0c0b10', '#4a4656') }],
    back: <path d="M-46,-566 Q-96,-400 -112,-200 L-72,-232 L-46,-180 L-8,-226 L28,-178 L66,-230 L110,-196 Q94,-400 46,-566Z" fill="#1b1a22" stroke={INK} strokeWidth={3} />,
    torso: <Torso S={54} wa={35} hip={42} tone={cloth}><path d="M-50,-540 L36,-400 M50,-540 L-36,-400 M-40,-450 Q0,-436 40,-450" stroke="#4a4656" strokeWidth={6} fill="none" /></Torso>,
    skirt: <><path d="M-42,-370 L-52,-270 L0,-250 L52,-270 L42,-370Z" fill={cloth.base} stroke={INK} strokeWidth={2.6} /><path d="M-43,-402 Q0,-390 43,-402 L45,-366 Q0,-352 -45,-366Z" fill="#4a4656" stroke={INK} strokeWidth={2.4} /></>,
    upper: both((k) => <Limb key={k} w0={17} w1={13} len={105} tone={cloth} />),
    fore: both((k) => <g key={k}><Limb w0={13} w1={9} len={92} tone={cloth} /><path d="M-14,20 L14,26 M-13,40 L13,46 M-12,60 L11,66" stroke="#4a4656" strokeWidth={4} /><g transform="translate(0 90)"><Fist tone={t('#3a3844', '#1f1e26')} s={0.95} /></g></g>),
    marks: <path d="M-42,-628 Q0,-616 42,-628 C42,-606 28,-590 0,-582 C-28,-590 -42,-606 -42,-628Z" fill={cloth.base} stroke={INK} strokeWidth={2.4} />,
    hairFront: <><path d="M-54,-600 C-66,-690 -40,-732 0,-736 C40,-732 66,-690 54,-600 C52,-650 40,-676 0,-680 C-40,-676 -52,-650 -54,-600Z" fill="#1b1a22" stroke={INK} strokeWidth={3} /><path d="M20,-730 C48,-716 62,-680 54,-600 C52,-650 42,-672 20,-678Z" fill="#0c0b10" /></>,
  };
};

/** The Undying Architect: ceremonial gold gone to ash, nobody's face, and two eyes that never settle on a colour. */
export const arkitekto = (props: Set<PropId>): Design => {
  const keeper = props.has('keeper'); const avatar = props.has('avatar');
  const robe = avatar ? t('#fff4d8', '#dba85a') : keeper ? t('#efe4c8', '#b39a6c') : t('#5b5157', '#2a242b');
  const ash = avatar ? t('#ffe9b8', '#e0a040') : keeper ? t('#fffaf0', '#cdb88c') : t('#8d8287', '#514850');
  const gold = '#d6a240'; const old = '#8a6222';
  const seated = props.has('seated');
  /** Tattered ribbon with the seal of a kingdom that signed. */
  const seal = (x: number, y: number, h: number, r: number) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M-13,0 L13,0 L11,${h - 14} L4,${h - 4} L-3,${h - 18} L-11,${h}Z`} fill={gold} stroke={INK} strokeWidth={2.6} /><path d={`M3,0 L13,0 L11,${h - 14} L4,${h - 4}Z`} fill={old} /><path d={`M-7,${h * 0.3} h14 M-7,${h * 0.45} h9 M-7,${h * 0.6} h13`} stroke="#4a3010" strokeWidth={2.4} /></g>;
  return {
    scale: 1.3, shoulder: 70, neckW: 13,
    legs: [null, null],
    back: (
      <>
        {architectBack(props)}
        <g transform="translate(0 -650)">
          {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d={i % 2 ? 'M-7,-108 L0,-150 L7,-108Z' : 'M-10,-106 L-4,-182 L0,-196 L4,-182 L10,-106Z'} fill={i % 7 === 3 ? 'none' : i % 2 ? old : gold} stroke={INK} strokeWidth={2.4} />)}
          <circle r={106} fill="none" stroke={INK} strokeWidth={20} /><path d="M-106,0 A106,106 0 1 1 64,85" fill="none" stroke={gold} strokeWidth={13} /><path d="M-106,0 A106,106 0 1 1 64,85" fill="none" stroke="#fff0bc" strokeWidth={3} strokeDasharray="22 14" />
        </g>
        <path d={seated ? 'M-70,-574 Q-150,-420 -220,-190 L-196,-206 L-184,-160 L-150,-196 L-120,-150 L120,-150 L150,-194 L186,-158 L200,-206 L222,-190 Q150,-420 70,-574Z' : 'M-66,-574 Q-150,-300 -224,10 L-186,-26 L-162,30 L-122,-16 L-88,32 L-42,-10 L0,30 L46,-12 L90,32 L118,-18 L164,28 L188,-24 L224,10 Q150,-300 66,-574Z'} fill={avatar ? '#ffcf7a' : keeper ? '#d8c08a' : '#1b161d'} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      </>
    ),
    torso: (
      <Torso S={70} wa={48} hip={60} tone={robe}>
        <path d="M-34,-584 L0,-404 L34,-584Z" fill="#0a070b" stroke={gold} strokeWidth={5} /><path d="M-58,-548 L-22,-344 M58,-548 L22,-344" stroke={gold} strokeWidth={12} /><path d="M-58,-548 L-22,-344 M58,-548 L22,-344" stroke={old} strokeWidth={5} strokeDasharray="4 13" />
        <path d="M-54,-424 Q0,-404 54,-424 L56,-396 Q0,-374 -56,-396Z" fill={gold} stroke={INK} strokeWidth={2.6} /><path d="M10,-411 Q38,-414 54,-424 L56,-396 Q36,-386 12,-382Z" fill={old} />
      </Torso>
    ),
    skirt: seated ? (
      <>
        {/* Seated: the lap comes at you, the robe falls from the knees and pools on the steps. */}
        <path d="M-116,-352 Q-168,-180 -196,8 L-168,-16 L-146,26 L-112,-8 L-80,28 L-40,-6 L0,26 L42,-8 L82,28 L114,-10 L148,24 L170,-16 L196,8 Q168,-180 116,-352Z" fill={robe.shade} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
        <path d="M-112,-350 Q-146,-180 -160,-10 L-146,26 L-112,-8 L-80,28 L-46,0 Q-30,-190 -26,-340Z" fill={robe.base} /><path d="M26,-340 Q34,-190 52,0 L82,28 L114,-10 L120,0 Q110,-190 92,-346Z" fill={robe.base} opacity={0.75} />
        <path d="M-62,-420 C-124,-424 -146,-372 -122,-330 Q-72,-300 -18,-326 L0,-350 L18,-326 Q72,-300 122,-330 C146,-372 124,-424 62,-420 Q0,-396 -62,-420Z" fill={ash.base} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" /><path d="M18,-326 Q72,-300 122,-330 C146,-372 124,-424 62,-420 Q50,-360 18,-326Z M-122,-330 Q-72,-300 -18,-326 L-12,-334 Q-70,-322 -124,-346Z" fill={ash.shade} />
        <path d="M-130,-372 Q-72,-352 -20,-372 M20,-372 Q72,-352 130,-372" stroke={gold} strokeWidth={6} fill="none" />
        <path d="M-28,-392 L28,-392 L34,-60 L20,-24 L6,-52 L-10,-14 L-34,-56Z" fill={gold} stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d="M8,-392 L28,-392 L34,-60 L20,-24 L10,-46Z" fill={old} /><path d="M-14,-340 h28 M-14,-300 h28 M-14,-260 h28 M-14,-220 h28 M-16,-180 h32" stroke="#4a3010" strokeWidth={5} strokeDasharray="8 5" />
        <path d="M-186,-34 Q0,14 186,-34" stroke={gold} strokeWidth={6} fill="none" strokeDasharray="34 9 8 9" />{seal(-92, -318, 128, 6)}{seal(94, -316, 104, -7)}{seal(-140, -290, 92, 11)}
      </>
    ) : (
      <>
        <path d="M-56,-412 Q-84,-160 -148,6 L-120,-20 L-96,24 L-62,-12 L-34,24 L0,-8 L34,24 L64,-14 L98,24 L120,-20 L148,6 Q84,-160 56,-412Z" fill={robe.base} stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d="M14,-400 Q30,-160 34,24 L64,-14 L98,24 L120,-20 L148,6 Q84,-160 56,-412Z" fill={robe.shade} />
        <path d="M-60,-410 Q-96,-220 -126,-60 L-92,-86 L-74,-44 Q-52,-220 -30,-404Z M60,-410 Q96,-220 126,-60 L96,-84 L78,-48 Q52,-220 30,-404Z" fill={ash.base} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" /><path d="M60,-410 Q96,-220 126,-60 L96,-84 L88,-68 Q70,-240 44,-406Z" fill={ash.shade} />
        <path d="M-24,-396 L24,-396 L32,-70 L18,-30 L4,-60 L-12,-22 L-32,-64Z" fill={gold} stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d="M6,-396 L24,-396 L32,-70 L18,-30 L8,-52Z" fill={old} /><path d="M-13,-344 h26 M-13,-300 h26 M-14,-256 h28 M-14,-212 h28 M-16,-168 h32 M-16,-124 h32" stroke="#4a3010" strokeWidth={5} strokeDasharray="8 5" />
        <path d="M-138,-26 Q0,8 138,-26" stroke={gold} strokeWidth={6} fill="none" strokeDasharray="34 9 8 9" />{seal(-66, -372, 150, 9)}{seal(70, -372, 124, -10)}
      </>
    ),
    upper: both((k) => <g key={k}><Limb w0={30} w1={30} len={106} tone={robe} bulge={5} /><path d="M-26,58 L26,58 M-26,74 L26,74" stroke={gold} strokeWidth={5} /></g>),
    fore: both((k) => <g key={k}><path d="M-30,-6 L-60,108 L-42,96 L-32,134 L-12,104 L6,138 L24,102 L44,128 L58,104 L30,-6Z" fill={robe.base} stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d="M6,-6 L8,132 L24,102 L44,128 L58,104 L30,-6Z" fill={robe.shade} /><path d="M-50,76 Q0,98 50,78" stroke={gold} strokeWidth={9} fill="none" /><path d="M-50,76 Q0,98 50,78" stroke={old} strokeWidth={3} strokeDasharray="5 7" fill="none" /><g transform="translate(0 110)"><Fist tone={t('#a2949a', '#574d53')} s={0.98} /></g></g>),
    over: (
      <>
        {/* The mantle: gold leaf over cloth, a third of it already flaked away. */}
        <path d="M-32,-596 C-90,-590 -118,-560 -124,-500 L-98,-520 L-84,-478 L-60,-512 L-38,-466 L-16,-506 L0,-470 L16,-506 L38,-466 L60,-512 L84,-478 L98,-520 L124,-500 C118,-560 90,-590 32,-596 Q0,-572 -32,-596Z" fill={ash.base} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" /><path d="M32,-596 C90,-590 118,-560 124,-500 L98,-520 L84,-478 L60,-512 L46,-484 Q52,-560 14,-582Z" fill={ash.shade} />
        <path d="M-34,-592 C-84,-586 -108,-560 -114,-522 L-92,-540 L-70,-512 L-46,-538 L-24,-508 L0,-534 L24,-508 L46,-538 L70,-512 L92,-540 L114,-522 C108,-560 84,-586 34,-592 Q0,-566 -34,-592Z" fill={gold} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" /><path d="M34,-592 C84,-586 108,-560 114,-522 L92,-540 L70,-512 L56,-528 Q50,-572 18,-580Z M-96,-560 l12,-8 l9,10 l-10,9Z M-52,-572 l14,-3 l2,12 l-13,3Z" fill={old} />
      </>
    ),
    helm: avatar ? <><Porcelain bare /><g data-prism="1">{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 20} -656) scale(${s} 1)`}><ellipse rx={36} ry={20} fill="#fff2c0" opacity={0.6} /><path d="M-16,4 Q0,-14 19,-6 Q6,11 -16,4Z" fill="url(#prism)" stroke={INK} strokeWidth={2} /></g>)}</g><g transform="translate(0 -660)"><g data-orbit={1}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${(i / 14) * 360})`} d={`M-9,-124 L0,${i % 2 ? -168 : -206} L9,-124Z`} fill="url(#prism)" stroke={INK} strokeWidth={3} />)}</g></g></> : (
      <>
        <path d="M-70,-556 C-96,-664 -62,-756 0,-766 C62,-756 96,-664 70,-556 Q0,-532 -70,-556Z" fill={robe.base} stroke={INK} strokeWidth={3.2} /><path d="M20,-762 C72,-740 94,-660 70,-556 Q42,-544 16,-541Z" fill={robe.shade} />
        <path d="M-62,-562 C-84,-660 -54,-742 0,-750 C54,-742 84,-660 62,-562" stroke={gold} strokeWidth={8} fill="none" /><path d="M-62,-562 C-84,-660 -54,-742 0,-750 C54,-742 84,-660 62,-562" stroke={old} strokeWidth={3} strokeDasharray="6 9" fill="none" />
        <path d="M0,-776 L12,-748 L0,-722 L-12,-748Z" fill={gold} stroke={INK} strokeWidth={2.4} />
        {/* No face: only the dark, and what looks out of it. */}
        <path d="M-44,-570 C-62,-650 -38,-716 0,-720 C38,-716 62,-650 44,-570 Q0,-552 -44,-570Z" fill="#030204" />
        {props.has('porcelain') && <Porcelain />}
        <g data-prism="1">
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 20} -644) scale(${s} 1)`}><ellipse rx={30} ry={16} fill="#a87aff" opacity={0.3} /><path d="M-15,3 Q0,-11 17,-4 Q5,9 -15,3Z" fill="url(#prism)" /><ellipse cy={-1} rx={1.9} ry={6} fill="#fff" /></g>)}
        </g>
      </>
    ),
  };
};

export const golem = (props: Set<PropId>): Design => ({
  scale: 1.14, shoulder: 190, legs: [null, null], torso: null, upper: [null, null], fore: [null, null],
  beast: <RootGolem cracked={props.has('cracked')} frozen={props.has('frosted')} hollow={props.has('hollow')} />,
});
