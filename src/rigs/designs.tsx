import type { ReactNode } from 'react';
import type { CharacterId, PropId } from '../types/episode';
import { BurnScar, EclipseBrand, Hatch, NoteInk, ScarDefs, SoulVeins, sliver } from './marks';
import { alonzo, bagwis, bato, dalaya, gubat, kapitan, lawin, malakor, reyna } from './designsRealm';
import { attendant, envoyEarth, envoyNature, guard } from './designsCourt';
import { arkitekto, assassin, champion, dayaw, golem, mayari, zephyr } from './designsArc2';
import { harpy, warden } from './designsNorth';
import { amihan, bathala, executioner, fireKing, hiraya, karimlan, lakan, magiting, reaper, waterQueen } from './designsMyth';
import { Lock, tone as t, type Design } from './kit';
import { HAIR_INK, portraitOf } from './portraits';
import { Fist, INK, Limb, Torso, torsoPath } from './parts';


const kaelenSkin = t('#b87f56', '#7f5038', '#dba67a');
const kaelen = (props: Set<PropId>): Design => ({
  scale: 1, shoulder: 64, neckW: 18, headScale: 0.97,
  strands: [
    { from: 'head', at: [-34, -690], dir: 206, yaw: 10, shift: -6, len: 58, n: 3, w: [4, 0.5], belly: 8, ink: HAIR_INK.kaelen, fill: '#1a171e', light: '#3a3541', layer: 'back', stiffness: 0.0007 },
    { from: 'head', at: [34, -692], dir: -28, yaw: 10, shift: -6, len: 56, n: 3, w: [4, 0.5], belly: 8, ink: HAIR_INK.kaelen, fill: '#1a171e', light: '#3a3541', layer: 'back', stiffness: 0.0007 },
    { from: 'head', at: [-30, -640], dir: 146, yaw: 16, shift: -10, len: 54, n: 3, w: [4, 0.5], belly: 7, ink: HAIR_INK.kaelen, fill: '#1a171e', light: '#3a3541', layer: 'back', stiffness: 0.0006 },
    { from: 'head', at: [30, -640], dir: 34, yaw: 16, shift: -10, len: 54, n: 3, w: [4, 0.5], belly: 7, ink: HAIR_INK.kaelen, fill: '#1a171e', light: '#3a3541', layer: 'back', stiffness: 0.0006 },
    { from: 'head', at: [4, -712], dir: -106, yaw: -30, len: 46, n: 3, w: [3, 0.4], belly: 5, ink: HAIR_INK.kaelen, fill: '#2a2630', light: '#77707f', layer: 'front', stiffness: 0.0008 },
    // The white streak has its own weight.
    { from: 'head', at: [-30, -690], dir: 116, shift: 3, len: 62, n: 5, w: [1, 0.3], belly: 3.2, ink: ['#6d7488', 1], fill: '#f2f3f7', light: '#fff', layer: 'front', stiffness: 0.0007 },
    { from: 'pelvis', at: [-32, -376], dir: 98, hang: true, len: 172, n: 6, w: [11, 14], fill: '#b8283a', light: '#7c1522', kind: 'ribbon', layer: 'mid', stiffness: 0.00007, wind: 1.3 },
    { from: 'pelvis', at: [-22, -374], dir: 90, hang: true, len: 126, n: 5, w: [10, 13], fill: '#8f1b2a', light: '#5a0c16', kind: 'ribbon', layer: 'mid', stiffness: 0.00008, wind: 1.3 },
    // His sister's ribbon, knotted over the linen of his left wrist.
    ...(props.has('wristRibbon') ? [0, 1].map((i) => ({ from: 'foreB' as const, at: [i ? 7 : -6, 78] as [number, number], dir: 100 - i * 24, hang: true, len: 96 - i * 22, n: 6, w: [5, 7.5] as [number, number], fill: i ? '#66825d' : '#8fb084', light: '#b9d2ab', kind: 'ribbon' as const, layer: 'front' as const, stiffness: 0.00005, gravity: 0.00036, wind: 1.6 })) : []),
  ],
  face: { skin: kaelenSkin, iris: ['#8a4a08', '#ffc23d'], brow: '#17131a', browW: 5, eye: [14, 9.6], shape: [43, 25, 0], lash: 3.6 },
  portrait: portraitOf('kaelen').portrait,
  legs: [
    { x: -27, w: 25, tone: t('#2b272c', '#18151a'), boot: t('#3a2a22', '#221712', '#6b4c38') },
    { x: 27, w: 25, tone: t('#2b272c', '#18151a'), boot: t('#3a2a22', '#221712', '#6b4c38') },
  ],
  torso: (
    <Torso S={63} wa={41} hip={47} tone={t('#46434b', '#29272e')}>
      <path d="M-22,-580 L0,-522 L22,-580 Q0,-564 -22,-580Z" fill={kaelenSkin.base} stroke={INK} strokeWidth={2.4} />
      <path d="M2,-568 L0,-522 L22,-580Z" fill={kaelenSkin.shade} />
      <path d="M-22,-580 L0,-522 L22,-580" fill="none" stroke="#77717c" strokeWidth={3} />
      <path d="M-44,-520 Q-22,-504 0,-512 Q22,-504 44,-520 M0,-512 L0,-420 M-28,-478 L-22,-440 M28,-478 L22,-440" fill="none" stroke={INK} strokeWidth={1.8} opacity={0.55} />
      <path d="M58,-556 L-46,-424 L-40,-412 L66,-542Z" fill="#4a2f21" stroke={INK} strokeWidth={2.2} />
      {props.has('bagaBack') && <circle cx={6} cy={-484} r={8} fill="#8b93a4" stroke={INK} strokeWidth={2} />}
    </Torso>
  ),
  skirt: (
    <>
      <path d="M-46,-346 L-54,-262 L-20,-250 L0,-268 L22,-248 L54,-264 L46,-346Z" fill="#3b383f" stroke={INK} strokeWidth={2.6} />
      <path d="M10,-346 L12,-256 L22,-248 L54,-264 L46,-346Z" fill="#242227" />
      <path d="M-44,-416 Q0,-404 44,-416 L50,-366 Q0,-352 -50,-366Z" fill="#a51f2c" stroke={INK} strokeWidth={2.8} />
      <path d="M12,-409 L44,-416 L50,-366 L14,-358Z" fill="#6d101c" />
      <path d="M-46,-398 Q0,-386 46,-398 M-48,-382 Q0,-370 48,-382" stroke="#5a0c16" strokeWidth={2} fill="none" />
      <circle cx={-26} cy={-374} r={11} fill="#a51f2c" stroke={INK} strokeWidth={2.2} />
    </>
  ),
  upper: [<Limb key="a" w0={19} w1={14} len={105} tone={kaelenSkin} bulge={5} />, <Limb key="b" w0={19} w1={14} len={105} tone={kaelenSkin} bulge={5} />],
  fore: [
    <g key="a"><Limb w0={14} w1={9.5} len={92} tone={kaelenSkin} bulge={4} /><path d="M-12,72 L12,70 L11,90 L-10,92Z" fill="#4a2f21" stroke={INK} strokeWidth={2} /><g transform="translate(0 90)"><Fist tone={kaelenSkin} /></g></g>,
    <g key="b">
      <Limb w0={14} w1={9.5} len={92} tone={kaelenSkin} bulge={4} />
      {props.has('notes') ? (
        <>
          {/* The burn and the Brand still show between the strips. The strips remember what he may not. */}
          <BurnScar />
          <g transform="translate(0 46) scale(.86 1)"><EclipseBrand lit={props.has('brandLit') || props.has('halo')} /></g>
          {[[6, 22, 7], [29, 21, 13], [59, 20, 19], [80, 13, 23]].map(([y, h, seed], i) => (
            <g key={y}>
              <path d={`M${-17 + i * 1.4},${y + 3} Q0,${y + 8} ${17 - i * 1.4},${y} L${16.4 - i * 1.5},${y + h - 3} Q0,${y + h + 4} ${-16.4 + i * 1.5},${y + h}Z`} fill="#efe6d2" stroke={INK} strokeWidth={1.7} />
              <path d={`M5,${y + 5} L${17 - i * 1.4},${y} L${16.4 - i * 1.5},${y + h - 3} L5,${y + h}Z`} fill="#c2b493" opacity={0.75} />
              <NoteInk x={-12 + i} y={y + 8} w={24 - i * 2} rows={h > 15 ? 3 : 1} seed={seed} />
            </g>
          ))}
          <path d="M-13,84 Q-26,96 -22,120 Q-15,104 -7,92Z" fill="#efe6d2" stroke={INK} strokeWidth={1.6} /><path d="M12,82 Q22,96 17,112 Q12,102 6,92Z" fill="#c2b493" stroke={INK} strokeWidth={1.4} />
        </>
      ) : props.has('brand') ? (
        <>
          {/* The burn he took for Soren, and the Brand of the Eclipse inside it. */}
          <BurnScar />
          <g transform="translate(0 46) scale(.86 1)"><EclipseBrand lit={props.has('brandLit') || props.has('halo')} /></g>
          <path d="M-13,82 Q-23,94 -20,114 Q-14,102 -8,90Z" fill="#d9ccb4" stroke={INK} strokeWidth={1.4} />
        </>
      ) : <>
      {/* Linen wrap over the Eclipse Brand. */}
      <path d="M-17,14 Q0,20 17,12 L12,90 Q0,96 -11,90Z" fill="#d9ccb4" stroke={INK} strokeWidth={2.4} />
      <path d="M4,17 L17,12 L12,90 L3,93Z" fill="#a3937b" />
      <path d="M-17,28 L16,18 M-16,42 L16,31 M-15,56 L15,45 M-14,70 L14,59 M-13,83 L13,73" stroke="#7d6e58" strokeWidth={2} />
      <path d="M10,76 Q28,88 20,112 Q14,100 6,88Z" fill="#d9ccb4" stroke={INK} strokeWidth={1.8} />
      </>}
      {props.has('wristRibbon') && <g><path d="M-14.5,72 Q0,78 14,70 L13,84 Q0,91 -13.4,85Z" fill="#8fb084" stroke={INK} strokeWidth={2} /><path d="M3,75.6 L14,70 L13,84 L3,87.6Z" fill="#5f7a56" /><path d="M-9,72 q-9,-9 -14,0 q3,9 14,5 M-6,72 q8,-10 14,-1 q-3,8 -13,5" fill="#8fb084" stroke={INK} strokeWidth={1.7} /></g>}
      <g transform="translate(0 90)"><Fist tone={kaelenSkin} /></g>
    </g>,
  ],
  over: (
    <g>
      {/* His father's signet and his sister's ribbon, tied to the hilt. */}
      {props.has('hiltRing') && (
        <g transform="translate(-116 -664)">
          <path d="M-8,-4 Q-24,16 -12,34 Q-2,50 -12,70 L-4,66 L4,74 Q12,48 0,32 Q-10,18 4,-2Z" fill="#7f9c74" stroke={INK} strokeWidth={1.8} />
          <path d="M6,0 L16,26" stroke="#4a2f21" strokeWidth={2.4} /><circle cx={18} cy={36} r={10} fill="none" stroke={INK} strokeWidth={7.5} /><circle cx={18} cy={36} r={10} fill="none" stroke="#e8b34a" strokeWidth={4.6} /><rect x={11} y={22} width={14} height={10} rx={2.4} fill="#8f1a24" stroke={INK} strokeWidth={1.4} />
        </g>
      )}
      <path d="M32,-586 Q76,-598 92,-548 Q92,-522 82,-508 Q62,-522 44,-520 Q36,-552 32,-586Z" fill="#6b4329" stroke={INK} strokeWidth={3} />
      <path d="M66,-588 Q86,-580 92,-548 Q92,-522 82,-508 Q72,-516 64,-518 Q76,-550 66,-588Z" fill="#412616" />
      <path d="M36,-562 Q66,-568 90,-546 M40,-540 Q64,-544 88,-524" fill="none" stroke="#b07a4d" strokeWidth={2.4} />
      {[[44, -572], [70, -574], [50, -530], [76, -530]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} fill="#c9b9a0" stroke={INK} strokeWidth={1} />)}
    </g>
  ),
  back: props.has('halo') && (
    <g transform="translate(0 -640)">
      <circle r={232} fill="url(#halo-gold)" />
      {Array.from({ length: 24 }, (_, i) => <path key={i} data-rune={i} transform={`rotate(${i * 15})`} d={`M-5,-150 L0,${i % 2 ? -186 : -224} L5,-150Z`} fill="#ffcf5a" />)}
      <circle r={146} fill="#050305" stroke="#ffcf5a" strokeWidth={9} />
      <circle r={134} fill="none" stroke="#8a5a12" strokeWidth={2.4} strokeDasharray="16 9" />
    </g>
  ),
  hairBack: portraitOf('kaelen').back,
  hairFront: portraitOf('kaelen').front,
});

const dakiSkin = t('#a26d4a', '#6c432e', '#cf9a72');
const daki = (props: Set<PropId>): Design => ({
  scale: 1.07, shoulder: 88, neckW: 27, headScale: 0.98, heft: 1,
  strands: [
    { from: 'pelvis', at: [58, -372], dir: 84, hang: true, len: 120, n: 4, w: [5, 5], fill: '#5a3a26', light: '#8a6244', kind: 'ribbon', layer: 'mid', stiffness: 0.00008 },
    { from: 'pelvis', at: [66, -370], dir: 78, hang: true, len: 92, n: 4, w: [5, 4], fill: '#3b2519', light: '#6b4c38', kind: 'ribbon', layer: 'mid', stiffness: 0.00008 },
  ],
  capes: props.has('general') ? [{ from: 'torso', layer: 'back', n: 5, stiffness: 0.00005, fill: '#7a5a24', shade: '#523a12', hem: '#ffe2a0', cols: [{ at: [-80, -572], dir: 100, len: 480 }, { at: [0, -580], dir: 90, len: 470 }, { at: [80, -572], dir: 80, len: 480 }] }] : undefined,
  face: { skin: dakiSkin, iris: ['#38271c', '#8d6a42'], brow: '#8f8a88', browW: 8, eye: [11, 6], shape: [44, 32, 4], lash: 2.8, aged: true, ears: [true, false] },
  portrait: portraitOf('daki').portrait,
  legs: [
    { x: -36, w: 32, tone: t('#3b3029', '#231b17'), boot: t('#2f221c', '#1a120f', '#5d4434') },
    { x: 36, w: 32, tone: t('#3b3029', '#231b17'), boot: t('#2f221c', '#1a120f', '#5d4434') },
  ],
  torso: (
    <Torso S={88} wa={67} hip={66} tone={dakiSkin}>
      <path d="M-60,-524 Q-30,-500 0,-514 Q30,-500 60,-524" fill="none" stroke={dakiSkin.shade} strokeWidth={4} />
      <Hatch x={-78} y={-540} n={5} rot={24} len={13} /><Hatch x={62} y={-544} n={4} rot={-18} len={12} color="#3a1f14" />
      <path d={sliver(-76, -508, -50, -528, 1.1, 2)} fill="#dcae88" opacity={0.6} />
      <path d="M-46,-582 L-52,-512 L-70,-404 L-66,-338 L66,-338 L70,-404 L52,-512 L46,-582 L34,-580 L32,-522 L-32,-522 L-34,-580Z" fill="#573422" stroke={INK} strokeWidth={3} />
      <path d="M20,-522 L32,-522 L34,-580 L46,-582 L52,-512 L70,-404 L66,-338 L18,-338Z" fill="#331c12" />
      <path d="M-44,-480 q14,-10 24,4 t-6,22 q-16,2 -18,-26Z M18,-440 q18,-8 22,10 q-8,16 -22,8Z M-30,-400 q10,-8 18,2 q-4,14 -18,6Z" fill="#1b0f0a" opacity={0.75} />
    </Torso>
  ),
  skirt: (
    <>
      <path d="M-68,-350 L-74,-180 Q-34,-164 0,-172 Q34,-164 74,-180 L68,-350Z" fill="#4e2e1e" stroke={INK} strokeWidth={3} />
      <path d="M16,-350 L20,-170 Q48,-168 74,-180 L68,-350Z" fill="#2d1910" />
      <path d="M-40,-240 q16,-12 26,4 q-6,18 -26,8Z M30,-280 q14,-6 16,10 q-8,8 -18,2Z" fill="#170c08" opacity={0.8} />
      <path d="M-70,-386 Q0,-370 70,-386 L70,-356 Q0,-340 -70,-356Z" fill="#241712" stroke={INK} strokeWidth={2.6} />
      <rect x={-14} y={-380} width={28} height={28} rx={3} fill="#9a7a42" stroke={INK} strokeWidth={2.4} />
    </>
  ),
  upper: [<Limb key="a" w0={29} w1={21} len={108} tone={dakiSkin} bulge={8} />, <Limb key="b" w0={29} w1={21} len={108} tone={dakiSkin} bulge={8} />],
  fore: [0, 1].map((k) => (
    <g key={k}><Limb w0={21} w1={14} len={94} tone={dakiSkin} bulge={6} /><path d="M-19,44 Q0,50 19,44 L15,88 Q0,94 -15,88Z" fill="#3b2519" stroke={INK} strokeWidth={2.4} /><path d="M-18,58 L18,58 M-16,74 L16,74" stroke="#7a5338" strokeWidth={2.4} /><g transform="translate(0 92)"><Fist tone={dakiSkin} s={1.3} /><Hatch x={-10} y={1} n={3} len={8} gap={2.6} rot={-12} /><Hatch x={3} y={2} n={3} len={7} gap={2.6} rot={10} color="#3a1f14" /></g></g>
  )) as [ReactNode, ReactNode],
  hairFront: (
    <>
      {/* The left ear is gone: a low healed nub, folded once, set into the line of the skull. */}
      <path d="M39.5,-642 C44,-643 45.5,-637 43.5,-632 C45,-628 43,-622 38.5,-620 L37,-631Z" fill={dakiSkin.shade} stroke="#24120d" strokeWidth={1.3} strokeLinejoin="round" />
      <path d="M39.6,-637 Q42.4,-633 39.4,-626" stroke="#4a2a1c" strokeWidth={0.9} fill="none" strokeLinecap="round" />
      <Hatch x={32} y={-644} n={3} len={6} gap={2.2} rot={14} o={0.45} />
    </>
  ),
  // Grand General Dakila: a mantle of Solar Ash over the scorched apron.
  over: props.has('general') && (
    <>
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <path d="M34,-590 Q100,-612 132,-548 L120,-486 Q84,-516 52,-518Z" fill={s < 0 ? '#fff0c4' : '#d9a548'} stroke="#6a4210" strokeWidth={3.2} />
          <path d="M42,-566 Q90,-582 128,-532 M50,-542 Q86,-552 122,-508" stroke="#b5761c" strokeWidth={4} fill="none" />
          <path d="M96,-598 L120,-634 L126,-580Z M66,-604 L80,-646 L96,-600Z" fill="#fff6da" stroke="#6a4210" strokeWidth={2.6} />
        </g>
      ))}
      {/* The lion crest of the old throne. */}
      <g transform="translate(34 -500)"><circle r={20} fill="#ffd77a" stroke="#6a4210" strokeWidth={3} /><path d="M-9,6 L-11,-6 L-5,-11 L0,-13 L5,-11 L11,-6 L9,6 L0,12Z" fill="#7d1520" /></g>
    </>
  ),
});

const liraSkin = t('#bd845a', '#89573c', '#e2ad82');
const lira = (props: Set<PropId>): Design => ({
  scale: 0.84, shoulder: 46, neckW: 13, headScale: 1.1,
  strands: [
    ...[-46, -30, 30, 46].map((x, i) => ({ from: 'head' as const, at: [x, -606] as [number, number], dir: 90 + (x < 0 ? 12 : -12), yaw: 14, shift: -8, len: 92 - (i % 2) * 12, n: 4, w: [5, 0.6] as [number, number], belly: 8, ink: HAIR_INK.lira, fill: i % 2 ? '#4a2718' : '#5b3220', light: '#7a4529', layer: 'back' as const, stiffness: 0.0002 })),
    ...(props.has('noRibbon') ? [] : [0, 1].map((i) => ({ from: 'head' as const, at: [40, -692] as [number, number], dir: 62 + i * 30, yaw: 18, len: 78 - i * 14, n: 5, w: [6, 8] as [number, number], fill: i ? '#66825d' : '#7f9c74', light: '#a4be99', kind: 'ribbon' as const, layer: 'front' as const, stiffness: 0.0001, wind: 1.6 }))),
  ],
  face: { skin: liraSkin, iris: ['#5d4514', '#c9a24a'], brow: '#3d2115', browW: 3.4, eye: [14, 11.4], shape: [41, 21, 0], lash: 3.6, lip: '#a85848' },
  portrait: portraitOf('lira').portrait,
  legs: [
    { x: -20, w: 17, tone: liraSkin, boot: t('#5a3b28', '#38241a', '#8a6244'), bootTop: -70 },
    { x: 20, w: 17, tone: liraSkin, boot: t('#5a3b28', '#38241a', '#8a6244'), bootTop: -70 },
  ],
  torso: (
    <Torso S={46} wa={34} hip={42} tone={t('#e4d6b8', '#a8977a')}>
      <path d="M-20,-580 Q0,-556 20,-580" fill={liraSkin.base} stroke={INK} strokeWidth={2.4} />
      <path d="M-26,-574 Q0,-544 26,-574" fill="none" stroke="#a63a2c" strokeWidth={4.5} strokeDasharray="7 4" />
      <path d="M-30,-516 L30,-516 L38,-338 L-38,-338Z" fill="#6f492e" stroke={INK} strokeWidth={2.6} />
      <path d="M8,-516 L30,-516 L38,-338 L10,-338Z" fill="#472c1b" />
      <path d="M-28,-516 L-32,-574 M28,-516 L32,-574" stroke="#6f492e" strokeWidth={8} />
    </Torso>
  ),
  skirt: (
    <>
      <path d="M-42,-352 L-68,-176 Q-34,-162 0,-168 Q34,-162 68,-176 L42,-352Z" fill="#d9c9a8" stroke={INK} strokeWidth={2.8} />
      <path d="M14,-352 L22,-166 Q46,-166 68,-176 L42,-352Z" fill="#9d8b6d" />
      <path d="M-66,-194 Q0,-176 66,-194" stroke="#a63a2c" strokeWidth={6} fill="none" strokeDasharray="10 6" />
      <path d="M-38,-360 L-46,-216 Q0,-202 46,-216 L38,-360Z" fill="#6f492e" stroke={INK} strokeWidth={2.6} />
      <path d="M10,-360 L14,-206 Q32,-208 46,-216 L38,-360Z" fill="#472c1b" />
      <path d="M-36,-318 L-6,-318 L-8,-276 L-32,-276Z" fill="#5c3b25" stroke={INK} strokeWidth={2} />
      <path d="M-28,-318 Q-34,-340 -24,-346 M-20,-318 Q-18,-342 -10,-346 M-14,-318 Q-6,-332 -2,-336" stroke="#6f9a48" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      <path d="M-40,-374 Q0,-360 40,-374 L40,-356 Q0,-344 -40,-356Z" fill="#54341f" stroke={INK} strokeWidth={2.2} />
    </>
  ),
  upper: [0, 1].map((k) => <g key={k}><Limb w0={12} w1={9.5} len={100} tone={liraSkin} bulge={1} /><path d="M-16,-12 Q0,-18 16,-12 L18,56 Q0,64 -18,56Z" fill="#e4d6b8" stroke={INK} strokeWidth={2.4} /><path d="M3,-14 L16,-12 L18,56 L4,60Z" fill="#a8977a" /><path d="M-18,48 Q0,56 18,48" stroke="#a63a2c" strokeWidth={4} fill="none" /></g>) as [ReactNode, ReactNode],
  fore: [0, 1].map((k) => <g key={k}><Limb w0={9.5} w1={7} len={88} tone={liraSkin} bulge={1} /><g transform="translate(0 86)"><Fist tone={liraSkin} s={0.78} /></g></g>) as [ReactNode, ReactNode],
  hairBack: portraitOf('lira').back,
  hairFront: (
    <>
      {portraitOf('lira').front}
      {/* Faded green ribbon. */}
      {!props.has('noRibbon') && <g transform="translate(40 -694) rotate(24)">
        <path d="M0,0 Q-26,-22 -28,2 Q-22,14 0,3Z M0,0 Q26,-22 28,2 Q22,14 0,3Z" fill="#7f9c74" stroke="#26331f" strokeWidth={1.5} />
        <path d="M-4,1 Q-16,-8 -24,0 M4,1 Q16,-8 24,0" stroke="#b9d2ab" strokeWidth={1.6} fill="none" />
        <circle r={5.5} cy={2} fill="#93b087" stroke="#26331f" strokeWidth={1.4} />
      </g>}
    </>
  ),
});

const talaSkin = t('#c58f66', '#8b5a40', '#e9bd94');
const tala = (props: Set<PropId>): Design => {
  const hood = props.has('hood');
  const coat = t('#9e1a28', '#5e0d19');
  const cloak = t('#25212a', '#141218');
  return {
    scale: 1.01, shoulder: 57, neckW: 15, headScale: 0.98,
    capes: props.has('uncloaked') ? undefined : [{ from: 'torso', layer: 'back', n: 6, stiffness: 0.00005, wind: 1.1, fill: cloak.base, shade: cloak.shade, cols: [{ at: [-50, -568], dir: 98, len: 480 }, { at: [0, -574], dir: 90, len: 486 }, { at: [50, -568], dir: 82, len: 480 }] }],
    strands: hood ? [
      { from: 'head', at: [-38, -590], dir: 96, len: 92, n: 4, w: [11, 0.6], ink: HAIR_INK.tala, fill: '#4a0f1b', light: '#8c1a2c', layer: 'front', stiffness: 0.00022 },
      { from: 'head', at: [38, -590], dir: 84, len: 84, n: 4, w: [10, 0.6], ink: HAIR_INK.tala, fill: '#4a0f1b', light: '#8c1a2c', layer: 'front', stiffness: 0.00022 },
    ] : [
      { from: 'head', at: [20, -718], dir: 86, yaw: 40, shift: -26, len: 300, n: 8, w: [13, 1.2], belly: 13, ink: HAIR_INK.tala, fill: '#3c0c16', light: '#7c1a2a', layer: 'back', stiffness: 0.0001, damping: 0.0062 },
      { from: 'head', at: [28, -722], dir: 68, yaw: 40, shift: -26, len: 280, n: 8, w: [12, 1.2], belly: 12, ink: HAIR_INK.tala, fill: '#3c0c16', light: '#8c1a2c', layer: 'back', stiffness: 0.0001, damping: 0.0062 },
      { from: 'head', at: [22, -724], dir: 78, yaw: 40, shift: -26, len: 316, n: 8, w: [13, 1.2], belly: 12, ink: HAIR_INK.tala, fill: '#4d101d', light: '#a52338', layer: 'back', stiffness: 0.00011, damping: 0.0062 },
      { from: 'head', at: [30, -724], dir: 60, yaw: 40, shift: -26, len: 226, n: 8, w: [10, 1.2], belly: 9, ink: HAIR_INK.tala, fill: '#5a1220', light: '#a52338', layer: 'back', stiffness: 0.00013, damping: 0.0062 },
      { from: 'head', at: [16, -720], dir: 96, yaw: 40, shift: -26, len: 220, n: 8, w: [9, 1.2], belly: 8, ink: HAIR_INK.tala, fill: '#5a1220', light: '#a52338', layer: 'back', stiffness: 0.00014, damping: 0.0062 },
      { from: 'head', at: [-34, -676], dir: 101, shift: 3, len: 126, n: 6, w: [1.4, 0.4], belly: 4.6, ink: HAIR_INK.tala, fill: '#4a0f1b', light: '#8c1a2c', layer: 'front', stiffness: 0.00026 },
    ],
    face: { skin: talaSkin, iris: ['#6d0713', '#ff4a55'], brow: '#2a0c12', browW: 3.6, eye: [15, 9], shape: [41, 20, 1], lash: 4.2, lip: '#a63a3e' },
    portrait: portraitOf('tala').portrait,
    legs: [
      { x: -24, w: 22, tone: t('#231e25', '#131016'), boot: t('#3a1c20', '#220f13', '#d59b3a'), bootTop: -170 },
      { x: 24, w: 22, tone: t('#231e25', '#131016'), boot: t('#3a1c20', '#220f13', '#d59b3a'), bootTop: -170 },
    ],
    torso: (
      <Torso S={56} wa={35} hip={43} tone={coat}>
        <path d="M-24,-580 L-10,-470 L-26,-338 L26,-338 L10,-470 L24,-580Z" fill="url(#scale-black)" stroke={INK} strokeWidth={2.6} />
        <path d="M-24,-580 L-10,-470 L-26,-338 M24,-580 L10,-470 L26,-338" fill="none" stroke="#e0a83e" strokeWidth={4} />
        <path d="M-46,-512 Q-30,-500 -18,-506 M46,-512 Q30,-500 18,-506" stroke={INK} strokeWidth={1.8} fill="none" opacity={0.6} />
        <path d="M-26,-586 L-16,-602 L0,-582 L16,-602 L26,-586 L12,-566 L-12,-566Z" fill={coat.shade} stroke="#e0a83e" strokeWidth={2.6} />
      </Torso>
    ),
    skirt: (
      <>
        <path d="M-42,-372 L-72,-150 L-30,-168 L-12,-352Z" fill={coat.base} stroke={INK} strokeWidth={2.8} />
        <path d="M42,-372 L72,-150 L30,-168 L12,-352Z" fill={coat.shade} stroke={INK} strokeWidth={2.8} />
        <path d="M-70,-160 L-31,-178 M70,-160 L31,-178" stroke="#e0a83e" strokeWidth={5} />
        <path d="M-40,-408 Q0,-396 40,-408 L44,-374 Q0,-360 -44,-374Z" fill="#1c171c" stroke={INK} strokeWidth={2.6} />
        <g data-face="front" transform="translate(0 -384)"><circle r={13} fill="#e0a83e" stroke={INK} strokeWidth={2.2} /><circle r={6} fill="#a01624" /></g>
      </>
    ),
    upper: [0, 1].map((k) => <g key={k}><Limb w0={16} w1={12} len={104} tone={coat} bulge={2} /><path d="M-15,60 Q0,66 14,60 M-14,68 Q0,74 13,68" stroke="#e0a83e" strokeWidth={2.4} fill="none" /></g>) as [ReactNode, ReactNode],
    fore: [0, 1].map((k) => <g key={k}><Limb w0={12} w1={8} len={92} tone={t('#241f26', '#131016')} bulge={2} /><path d="M-15,8 Q0,14 15,8 L11,78 Q0,84 -11,78Z" fill="url(#scale-black)" stroke="#e0a83e" strokeWidth={2.2} /><g transform="translate(0 90)"><Fist tone={talaSkin} s={0.86} /></g></g>) as [ReactNode, ReactNode],
    over: props.has('uncloaked') ? (
      <>
        {/* No cloak and no alias: the collar of House Solis, a five-rayed sun, and the scale mail of its daughters. */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`}>
            <path d="M20,-582 Q60,-592 84,-556 L78,-508 Q60,-530 40,-532 Q28,-552 20,-582Z" fill={s < 0 ? '#c8202f' : '#7c1020'} stroke={INK} strokeWidth={2.8} />
            <path d="M30,-566 Q58,-572 80,-544 M38,-548 Q58,-552 77,-526" stroke="#ffcf5a" strokeWidth={3.2} fill="none" />
            <path d="M58,-584 L74,-606 L78,-572Z M40,-588 L50,-612 L58,-586Z" fill="#ffcf5a" stroke={INK} strokeWidth={2} />
          </g>
        ))}
        <path d="M-30,-580 Q0,-548 30,-580 L26,-566 Q0,-530 -26,-566Z" fill="#ffcf5a" stroke={INK} strokeWidth={2.4} />
        <g transform="translate(0 -536)">
          {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`rotate(${i * 72})`} d="M-5,-12 L0,-27 L5,-12Z" fill="#ffdf83" stroke={INK} strokeWidth={1.6} />)}
          <circle r={13} fill="#ffcf5a" stroke={INK} strokeWidth={2.2} /><circle r={6.5} fill="#a01624" stroke={INK} strokeWidth={1.4} />
        </g>
      </>
    ) : (
      <>
        <path d="M-20,-578 Q-74,-574 -80,-512 Q-54,-482 -34,-500 Q-40,-540 -8,-562 L0,-556 L8,-562 Q40,-540 34,-500 Q54,-482 80,-512 Q74,-574 20,-578 Q0,-560 -20,-578Z" fill={cloak.base} stroke={INK} strokeWidth={2.8} />
        <path d="M20,-578 Q74,-574 80,-512 Q54,-482 34,-500 Q40,-540 8,-562Z" fill={cloak.shade} />
        <circle cx={0} cy={-557} r={9} fill="#e0a83e" stroke={INK} strokeWidth={2.2} />
      </>
    ),
    hairBack: hood ? (
      <path d="M-58,-566 C-84,-650 -60,-746 0,-752 C60,-746 84,-650 58,-566 Q0,-540 -58,-566Z" fill={cloak.shade} stroke={INK} strokeWidth={3} />
    ) : (
      portraitOf('tala').back
    ),
    hairFront: (
      <>
        {portraitOf('tala').front}
        {!hood && [-1, 1].map((s) => (
          <g key={s} transform={`translate(${12 + s * 13} -716) rotate(${s * 26})`}>
            <path d="M0,26 L0,-12" stroke="#c98a2c" strokeWidth={4} />
            {Array.from({ length: 8 }, (_, i) => <path key={i} transform={`translate(0 -18) rotate(${i * 45})`} d="M-2.6,-8 L0,-18 L2.6,-8Z" fill="#ffd05c" stroke={INK} strokeWidth={0.9} />)}
            <circle cy={-18} r={8} fill="#ffcf5a" stroke={INK} strokeWidth={1.8} />
          </g>
        ))}
        {hood && (
          <>
            <path fillRule="evenodd" d="M-60,-562 C-86,-650 -62,-752 0,-756 C62,-752 86,-650 60,-562 Q44,-556 36,-574 C58,-630 46,-706 0,-712 C-46,-706 -58,-630 -36,-574 Q-44,-556 -60,-562Z" fill={cloak.base} stroke={INK} strokeWidth={3} />
            <path d="M0,-712 C-46,-706 -58,-630 -36,-574 C-34,-630 -30,-664 0,-678 C30,-664 34,-630 36,-574 C58,-630 46,-706 0,-712Z" fill="#050406" opacity={0.55} />
            <path d="M-50,-690 Q-30,-742 6,-744" stroke="#5a5262" strokeWidth={3} fill="none" />
          </>
        )}
      </>
    ),
  };
};

const alabSkin = t('#c08a62', '#89583d', '#e6b78c');
const alab = (): Design => {
  const bronze = '#b9752e';
  return {
    scale: 1.04, shoulder: 67, neckW: 18, headScale: 0.96,
    capes: [{ from: 'torso', layer: 'back', n: 6, stiffness: 0.00005, fill: '#611018', shade: '#3a080e', hem: '#b9752e', cols: [{ at: [-54, -566], dir: 97, len: 440 }, { at: [0, -570], dir: 90, len: 440 }, { at: [54, -566], dir: 83, len: 440 }] }],
    strands: [{ from: 'head', at: [2, -738], dir: -60, yaw: -70, len: 84, n: 5, w: [7, 0.5], belly: 4, ink: HAIR_INK.alab, fill: '#1c1212', light: '#5a3a34', layer: 'back', stiffness: 0.00016 }],
    face: { skin: alabSkin, iris: ['#4a1f0a', '#c06a24'], brow: '#1b0f0d', browW: 4, eye: [12, 6.6], shape: [41, 23, 4], lash: 3 },
    portrait: portraitOf('alab').portrait,
    legs: [
      { x: -28, w: 25, tone: t('#5e1219', '#380a0f'), boot: t('#8a5522', '#573213', '#e2a552'), bootTop: -170 },
      { x: 28, w: 25, tone: t('#5e1219', '#380a0f'), boot: t('#8a5522', '#573213', '#e2a552'), bootTop: -170 },
    ],
    torso: (
      <Torso S={66} wa={43} hip={50} tone={t('#8d1a22', '#520d13')}>
        <path d={torsoPath(60, 40, 46)} fill="url(#scale-crimson)" />
        <path d="M14,-572 L62,-556 L46,-346 L16,-346Z" fill="#2a0508" opacity={0.42} />
        <path d="M-34,-580 Q0,-544 34,-580 L30,-590 Q0,-566 -30,-590Z" fill={bronze} stroke={INK} strokeWidth={2.6} />
        {/* Imperial flame crest. */}
        <path d="M0,-532 C-22,-508 -20,-484 0,-468 C20,-484 22,-508 0,-532Z M0,-512 C-8,-502 -8,-490 0,-484 C8,-490 8,-502 0,-512Z" fillRule="evenodd" fill="#ffc45a" stroke={INK} strokeWidth={2} />
      </Torso>
    ),
    skirt: (
      <>
        {[-40, -14, 14, 40].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 15},-366 L${x * 1.25 - 17},-252 L${x * 1.25},-238 L${x * 1.25 + 17},-252 L${x + 15},-366Z`} fill={i > 1 ? '#5a0e15' : '#8d1a22'} stroke={INK} strokeWidth={2.6} />
            <path d={`M${x * 1.25 - 16},-258 L${x * 1.25},-245 L${x * 1.25 + 16},-258`} stroke={bronze} strokeWidth={4.5} fill="none" />
          </g>
        ))}
        <path d="M-48,-408 Q0,-394 48,-408 L52,-366 Q0,-350 -52,-366Z" fill={bronze} stroke={INK} strokeWidth={2.8} />
        <path d="M14,-400 L48,-408 L52,-366 L16,-356Z" fill="#74431a" />
      </>
    ),
    upper: [0, 1].map((k) => <Limb key={k} w0={19} w1={14} len={106} tone={t('#6c141b', '#3e0a0f')} bulge={3} />) as [ReactNode, ReactNode],
    fore: [0, 1].map((k) => <g key={k}><Limb w0={14} w1={10} len={92} tone={t('#6c141b', '#3e0a0f')} /><path d="M-19,6 Q0,14 19,6 L13,82 Q0,88 -13,82Z" fill={bronze} stroke={INK} strokeWidth={2.6} /><path d="M4,11 L19,6 L13,82 L4,85Z" fill="#74431a" /><path d="M-10,20 L-7,72" stroke="#ffd08a" strokeWidth={2.6} /><g transform="translate(0 90)"><Fist tone={t('#3b1a16', '#210d0b')} /></g></g>) as [ReactNode, ReactNode],
    over: (
      <>
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`}>
            <path d="M30,-590 Q82,-606 104,-556 L92,-508 Q64,-530 42,-526Z" fill={s < 0 ? bronze : '#8e5620'} stroke={INK} strokeWidth={3} />
            <path d="M36,-568 Q72,-576 100,-544 M40,-546 Q68,-552 95,-524" stroke="#ffd08a" strokeWidth={2.6} fill="none" opacity={s < 0 ? 0.9 : 0.4} />
            <path d="M80,-594 L112,-616 L103,-568Z" fill={bronze} stroke={INK} strokeWidth={2.4} />
          </g>
        ))}
      </>
    ),
    hairBack: portraitOf('alab').back,
    hairFront: portraitOf('alab').front,
  };
};

const sorenSkin = t('#efd3c1', '#bb9390', '#fff6ee');
const soren = (props: Set<PropId>): Design => {
  const coat = t('#e6e9f0', '#9099ac');
  return {
    scale: 1.06, shoulder: 63, neckW: 16, headScale: 0.98,
    capes: [
      { from: 'pelvis', layer: 'back', n: 5, stiffness: 0.00006, fill: '#6d7689', shade: '#4d5567', cols: [{ at: [-44, -400], dir: 100, len: 330 }, { at: [0, -400], dir: 90, len: 320 }, { at: [44, -400], dir: 80, len: 330 }] },
      { from: 'pelvis', layer: 'mid', n: 5, stiffness: 0.00007, fill: coat.base, shade: '#c3cad8', hem: '#6b7488', cols: [{ at: [-44, -374], dir: 99, len: 276 }, { at: [-24, -366], dir: 95, len: 280 }, { at: [-5, -358], dir: 93, len: 268 }] },
      { from: 'pelvis', layer: 'mid', n: 5, stiffness: 0.00007, fill: coat.shade, shade: '#727b90', hem: '#6b7488', cols: [{ at: [5, -358], dir: 87, len: 268 }, { at: [24, -366], dir: 85, len: 280 }, { at: [44, -374], dir: 81, len: 276 }] },
    ],
    strands: [
      // Long pieces that move: two down the back, two beside the jaw, one stray across the face.
      ...([[-36, -606, 102], [-20, -596, 96], [22, -596, 84], [37, -606, 78]] as const).map(([x, y, dir], k) => ({ from: 'head' as const, at: [x, y] as [number, number], dir, yaw: 12, shift: -5, len: k % 3 ? 58 : 72, n: 5, w: [8, 0.6] as [number, number], fill: k % 2 ? '#8b96ae' : '#9da8be', light: '#d3dbe8', ink: HAIR_INK.soren, layer: 'back' as const, stiffness: 0.00032 })),
      { from: 'head', at: [-31, -678], dir: 101, shift: 3, len: 108, n: 7, w: [1.2, 0.3], belly: 4.4, fill: '#e4eaf4', light: '#fff', ink: HAIR_INK.soren, layer: 'front', stiffness: 0.0003 },
      { from: 'head', at: [32, -678], dir: 80, shift: 3, len: 114, n: 7, w: [1.2, 0.3], belly: 4.4, fill: '#c9d2e1', light: '#f4f8ff', ink: HAIR_INK.soren, layer: 'front', stiffness: 0.0003 },
      { from: 'head', at: [4, -690], dir: 116, shift: 4, len: 50, n: 5, w: [2, 0.3], fill: '#f3f6fb', light: '#fff', ink: ['#4a546e', 0.9], layer: 'front', stiffness: 0.0005 },
      ...(props.has('noChains') ? [] : (['foreA', 'foreB'] as const).flatMap((from, i) => [
      { from, at: [i ? 15 : -15, 88] as [number, number], dir: 90, hang: true, len: 178, n: 8, w: [7, 7] as [number, number], fill: '#a4aec0', kind: 'chain' as const, layer: 'front' as const, stiffness: 0.00002, damping: 0.005, gravity: 0.0011, wind: 0.35 },
    ])),
    ],
    face: { skin: sorenSkin, iris: ['#24406f', '#c9ecff'], brow: '#717d97', eye: [12, 6], shape: [39, 20, 6] },
    portrait: portraitOf('soren').portrait,
    legs: [
      { x: -24, w: 22, tone: t('#2b2e39', '#191b23'), boot: t('#1b1c23', '#0f1014', '#8b94a8'), bootTop: -190 },
      { x: 24, w: 22, tone: t('#2b2e39', '#191b23'), boot: t('#1b1c23', '#0f1014', '#8b94a8'), bootTop: -190 },
    ],
    torso: (
      <Torso S={63} wa={37} hip={45} tone={coat}>
        {/* The coat hangs open at the throat over black. */}
        <path d="M-26,-580 L-5,-500 L5,-500 L26,-580 Q0,-566 -26,-580Z" fill="#1d1f29" stroke={INK} strokeWidth={2.4} />
        <path d="M-15,-572 L0,-536 L15,-572 Q0,-562 -15,-572Z" fill={sorenSkin.base} stroke={INK} strokeWidth={1.8} /><path d="M2,-566 L0,-536 L15,-572Z" fill={sorenSkin.shade} />
        {/* The Order's collar, and later the ring of seared skin where it used to be. */}
        {props.has('collar') && <g><path d="M-19,-583 Q0,-568 19,-583 L18,-567 Q0,-551 -18,-567Z" fill="#dfe8f6" stroke={INK} strokeWidth={2.4} /><path data-rune="0" d="M-15,-574 Q0,-560 15,-574" stroke="#7fc4ff" strokeWidth={4} fill="none" /></g>}
        {props.has('collarScar') && <g><path d="M-16,-577 Q0,-563 16,-577" stroke="#a8505a" strokeWidth={4.2} fill="none" strokeLinecap="round" /><path d="M-13,-573 Q0,-560 13,-573" stroke="#f3b9b0" strokeWidth={1.4} fill="none" /></g>}
        <path d="M-17,-566 Q0,-520 17,-566" stroke="#dfe6f2" strokeWidth={1.8} fill="none" /><path d="M-3.4,-541 L0,-549 L3.4,-541 L0,-530Z" fill="#8fc4ff" stroke={INK} strokeWidth={1.2} />
        <path d="M0,-500 L0,-338" stroke={INK} strokeWidth={2.4} />
        <path d="M-50,-544 L-6,-520 L-6,-338 M50,-544 L6,-520 L6,-338" stroke="#b9c1d1" strokeWidth={4} fill="none" />
        {[-500, -466, -432].map((y) => <g key={y}><path d={`M-20,${y} L20,${y}`} stroke="#5f687b" strokeWidth={4} /><circle cx={-20} cy={y} r={4.5} fill="#f8fbff" stroke={INK} strokeWidth={1.6} /><circle cx={20} cy={y} r={4.5} fill="#c4ccda" stroke={INK} strokeWidth={1.6} /></g>)}
        <path d="M-46,-508 a9,9 0 0 0 18,0 M-55,-522 a9,9 0 0 0 18,0 M-37,-522 a9,9 0 0 0 18,0" stroke="#6b7488" strokeWidth={2.4} fill="none" />
      </Torso>
    ),
    skirt: (
      <>
        <path d="M-42,-406 Q0,-394 42,-406 L46,-374 Q0,-360 -46,-374Z" fill="#2b2e39" stroke={INK} strokeWidth={2.6} />
        <rect x={-13} y={-396} width={26} height={24} fill="#cdd5e2" stroke={INK} strokeWidth={2.2} />
      </>
    ),
    upper: [0, 1].map((k) => <Limb key={k} w0={18} w1={14} len={105} tone={coat} bulge={2} />) as [ReactNode, ReactNode],
    fore: [0, 1].map((k) => (
      <g key={k}>
        <Limb w0={15} w1={12} len={88} tone={coat} />
        {/* Null-Iron gauntlet and its chain. */}
        <path d="M-22,20 L22,20 L18,92 L-18,92Z" fill="#33363f" stroke={INK} strokeWidth={2.8} />
        <path d="M4,20 L22,20 L18,92 L4,92Z" fill="#1b1d24" />
        <path d="M-20,34 L20,34 M-19,56 L19,56 M-18,76 L18,76" stroke="#7f8899" strokeWidth={3} />
        <g transform="translate(0 92)"><Fist tone={t('#3d414c', '#20222a')} s={1.22} /></g>
      </g>
    )) as [ReactNode, ReactNode],
    over: (
      <>
        {/* A short standing collar, open well below the jaw, and slim shoulder guards. */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`} strokeLinejoin="round">
            <path d="M19,-582 C24,-586 28,-589 33,-590 L40,-574 L24,-538 L6,-504 C13,-532 18,-558 19,-582Z" fill={s < 0 ? coat.base : coat.shade} stroke={INK} strokeWidth={2} />
            <path d="M32,-584 L36,-573 L21,-539 L10,-517" stroke="#8ea0c0" strokeWidth={1.8} fill="none" />
            <path d="M40,-571 C58,-578 74,-569 80,-548 L75,-530 C64,-542 52,-546 42,-546Z" fill={s < 0 ? '#d3dae7' : '#8b96ab'} stroke={INK} strokeWidth={2} />
            <path d="M46,-565 C60,-569 70,-562 76,-546" stroke="#f3f7ff" strokeWidth={1.8} fill="none" opacity={0.85} />
          </g>
        ))}
        <path d="M-71,-534 Q-52,-506 -26,-508 M-72,-527 Q-50,-494 -22,-496" stroke="#dfe6f2" strokeWidth={2} fill="none" />
      </>
    ),
    hairBack: portraitOf('soren').back,
    hairFront: portraitOf('soren').front,
  };
};

const vaneSkin = t('#cdbfae', '#82766e', '#eadfce');
const vane = (props: Set<PropId>): Design => {
  const choir = props.has('choirArm'); const torn = props.has('torn'); const spines = props.has('wingSpines');
  const claw = props.has('drakeArm') || choir;
  const stump = props.has('severed');
  const plate = t('#dfe3ea', '#8790a2');
  const gold = '#c89b3f';
  return {
    scale: 1.2, shoulder: 84, neckW: 20, headScale: 0.96, heft: 1,
    capes: [{ from: 'torso', layer: 'back', n: 6, stiffness: 0.00004, fill: '#3a3353', shade: '#221d34', hem: gold, cols: [{ at: [-72, -566], dir: 98, len: 510 }, { at: [0, -572], dir: 90, len: 520 }, { at: [72, -566], dir: 82, len: 510 }] }],
    face: { skin: vaneSkin, iris: ['#7d6206', '#f0cf2e'], brow: '#8f8478', browW: 3, eye: [11, 5.6], shape: [38, 20, 9], lash: 3, tired: true, aged: true },
    portrait: portraitOf('vane').portrait,
    legs: [
      { x: -32, w: 28, tone: plate, boot: t('#c8ceda', '#717a8c', gold), bootTop: -180 },
      { x: 32, w: 28, tone: plate, boot: t('#c8ceda', '#717a8c', gold), bootTop: -180 },
    ],
    torso: (
      <Torso S={82} wa={52} hip={58} tone={torn ? vaneSkin : plate}>
        {torn && <><path d="M-58,-536 Q-30,-500 0,-512 Q30,-500 58,-536 M-34,-470 h68 M-32,-440 h64 M-30,-410 h60 M0,-512 L0,-400" stroke={vaneSkin.shade} strokeWidth={5} fill="none" /><SoulVeins glow="#c08aff" paths={[['M-60,-548 C-30,-520 -44,-480 -14,-462 C6,-446 -12,-410 4,-380', 2.2], ['M-44,-500 C-20,-496 0,-520 24,-500 C40,-486 36,-456 54,-440', 1.8], ['M-14,-462 C-34,-440 -28,-410 -44,-390', 1.4], ['M24,-500 C30,-530 48,-540 60,-556', 1.4]]} ticks={[[-40, -516, 20], [-10, -452, -14], [30, -494, 8]]} /><path d="M-82,-540 L-56,-560 L-46,-500 L-66,-470Z M82,-540 L60,-560 L44,-520 L62,-480Z M-52,-372 L-20,-396 L-6,-352 L-50,-344Z" fill={plate.base} stroke={INK} strokeWidth={3} strokeLinejoin="round" /></>}
        <g opacity={torn ? 0 : 1}>
        <path d="M-66,-548 Q-34,-490 0,-486 Q34,-490 66,-548 M-54,-470 Q0,-446 54,-470 M-50,-440 Q0,-416 50,-440" stroke={INK} strokeWidth={2.4} fill="none" />
        <path d="M-68,-544 Q-34,-484 0,-480 Q34,-484 68,-544" stroke={gold} strokeWidth={4.5} fill="none" />
        <path d="M0,-560 L0,-486" stroke={INK} strokeWidth={2} />
        <path d="M0,-548 L16,-526 L0,-500 L-16,-526Z" fill={gold} stroke={INK} strokeWidth={2.4} />
        <path d="M-9,-524 a9,9 0 0 0 18,0" stroke={INK} strokeWidth={2.4} fill="none" />
        {props.has('cracked') && <path d="M0,-500 L-26,-478 L-14,-452 L-44,-428 M0,-500 L22,-470 L8,-440 L36,-412 M0,-500 L10,-540 L40,-552 M0,-500 L-20,-530 L-48,-534" stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round" />}
        </g>
      </Torso>
    ),
    skirt: (
      <>
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M6,-364 L62,-370 L84,-236 L46,-206 L10,-240Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3} /><path d="M12,-248 L46,-216 L82,-244" stroke={gold} strokeWidth={5} fill="none" /><path d="M10,-320 L70,-326" stroke={INK} strokeWidth={2} /></g>)}
        <path d="M-56,-410 Q0,-394 56,-410 L60,-366 Q0,-348 -60,-366Z" fill={gold} stroke={INK} strokeWidth={2.8} />
        <path d="M16,-402 L56,-410 L60,-366 L18,-354Z" fill="#7d5c1f" />
      </>
    ),
    upper: [0, 1].map((k) => (k === 0 && (claw || stump) ? (
      <g key={k}>
        <path d="M-40,-8 C-62,30 -56,80 -40,112 L38,114 C52,76 52,24 34,-10 Q0,-34 -40,-8Z" fill={choir || (stump && torn) ? '#c3cddd' : '#5a4a44'} stroke={INK} strokeWidth={3.4} />
        <path d="M8,-20 L34,-10 C52,24 52,76 38,114 L6,114Z" fill={choir || (stump && torn) ? '#6d7890' : '#352a2a'} />
        <SoulVeins glow="#c08aff" paths={[['M-30,-4 C-14,16 -30,34 -18,56 C-8,74 -20,88 -12,110', 1.7], ['M-22,28 C-8,32 -4,46 8,50', 1.1], ['M-17,60 C-32,66 -34,80 -42,86', 1], ['M12,-12 C22,14 10,34 20,60 C26,78 14,92 20,110', 1.6], ['M16,40 C28,42 32,54 42,56', 1], ['M20,72 C10,76 8,88 0,92', 0.9]]} ticks={[[-24, 18, 24], [-16, 66, -14], [18, 24, 10], [22, 84, 28]]} />
        {stump && <><path d="M-42,96 L-30,132 L-16,110 L-2,140 L14,108 L28,134 L40,98Z" fill="#2a1420" stroke={INK} strokeWidth={3} /><ellipse data-rune="0" cy={108} rx={30} ry={13} fill="#c98aff" /></>}
      </g>
    ) : (
      <g key={k}>
        <Limb w0={23} w1={17} len={108} tone={plate} bulge={3} />
        {/* The graft shows through the joints of his left arm. */}
        {k === 1 && <SoulVeins paths={[['M-14,30 C-8,44 -16,56 -8,70 C-3,80 -10,92 -6,104', 1], ['M-11,52 C-4,54 -2,62 4,64', 0.7], ['M-7,76 C-13,80 -13,88 -17,92', 0.6]]} ticks={[[-12, 42, 16], [-6, 84, -10]]} />}
      </g>
    ))) as [ReactNode, ReactNode],
    fore: [0, 1].map((k) => (k === 0 && stump ? null : k === 0 && claw ? (
      <g key={k} data-claw="0 0">
        {/* Earth-Drake claw: too large, still growing. */}
        <path d="M-42,-8 C-74,40 -76,110 -58,166 L56,168 C78,104 64,36 40,-8 Q0,-26 -42,-8Z" fill={choir ? '#d8e1ee' : '#6a564c'} stroke={INK} strokeWidth={3.8} />
        <path d="M10,-16 L40,-8 C64,36 78,104 56,168 L8,168Z" fill={choir ? '#76829c' : '#3a2d2b'} />
        {choir && <>{[14, 44, 74, 104, 134].map((y, i) => <path key={y} d={`M-46,${y} q11,14 22,0 q11,14 22,0 q11,14 22,0 q11,14 22,0`} stroke={i % 2 ? '#8b98b4' : '#fff'} strokeWidth={3} fill="none" />)}<path d="M-50,24 L48,40 M-58,96 L56,82" stroke="#4a2370" strokeWidth={5} strokeDasharray="9 7" /><path data-rune="0" d="M-10,-6 C6,40 -20,80 2,120 L-4,160" stroke="#f4faff" strokeWidth={6} fill="none" /></>}
        {spines && [[-60, 6, -66, 1.5], [-72, 52, -76, 1.9], [-70, 104, -92, 1.6], [58, 20, 62, 1.2], [70, 74, 74, 1.4]].map(([x, y, r, k]) => <path key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} d="M-12,6 L-7,-40 L4,-92 L10,-38 L13,6Z" fill="#cfdcf0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />)}
        <path d="M-60,40 L-96,24 L-66,68Z M-68,86 L-106,80 L-66,116Z M52,50 L86,38 L64,80Z" fill={choir ? '#eef4fd' : '#8c8078'} stroke={INK} strokeWidth={3} />
        <SoulVeins glow="#c08aff" paths={[['M-34,-4 C-14,30 -42,54 -26,86 C-14,112 -36,130 -30,160', 2], ['M-30,58 C-10,62 -8,80 6,84', 1.2], ['M-26,92 C-46,100 -46,116 -58,122', 1.2], ['M14,-10 C32,24 8,52 24,90 C34,116 18,134 26,162', 2], ['M20,40 C36,42 40,58 52,62', 1.2], ['M26,104 C12,110 10,124 -2,130', 1.1]]} ticks={[[-24, 26, 20], [-28, 80, -12], [22, 22, 12], [28, 100, 24], [24, 140, -8]]} />
        {[[-60, 14], [-22, 5], [18, -3], [54, -12]].map(([x, r]) => <g key={x} data-claw={`${x} 158`}><g transform={`translate(${x} 158) rotate(${r})`}><path d="M-19,-8 Q-24,40 -10,66 L12,66 Q24,38 18,-8Z" fill={choir ? '#c3cddd' : '#57453f'} stroke={INK} strokeWidth={3} /><path d="M-13,58 Q-16,104 4,134 Q18,100 14,58Z" fill="#e9dfcd" stroke={INK} strokeWidth={3} /></g></g>)}
        {/* Bare bone splitting out along the ridge as the arm outgrows its hide. */}
        {[[-52, 30, -58], [-66, 70, -70], [-64, 112, -84]].map(([x, y, r]) => <g key={y} data-claw={`${x} ${y}`}><path transform={`translate(${x} ${y}) rotate(${r})`} d="M-9,4 Q-6,-26 2,-44 Q9,-22 10,4 Q0,10 -9,4Z" fill="#e9dfcd" stroke={INK} strokeWidth={2.6} /></g>)}
      </g>
    ) : <g key={k}><Limb w0={18} w1={14} len={92} tone={plate} /><path d="M-24,6 Q0,-8 24,6 L18,84 Q0,92 -18,84Z" fill={plate.base} stroke={INK} strokeWidth={2.8} /><path d="M5,0 L24,6 L18,84 L5,88Z" fill={plate.shade} /><path d="M-22,14 Q0,2 22,14 M-18,78 Q0,86 18,78" stroke={gold} strokeWidth={4} fill="none" /><g transform="translate(0 91)"><Fist tone={t('#aab2c2', '#626b7d')} s={1.28} /></g></g>)) as [ReactNode, ReactNode],
    over: (
      <>
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`}>
            <path d="M30,-584 Q92,-616 126,-556 L114,-492 Q76,-520 46,-516Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3.2} />
            <path d="M38,-560 Q84,-582 122,-540 M44,-536 Q80,-548 117,-514" stroke={gold} strokeWidth={4.4} fill="none" />
            <path d="M34,-582 L46,-618 L62,-598Z" fill={gold} stroke={INK} strokeWidth={2.4} />
          </g>
        ))}
      </>
    ),
    hairFront: (
      <>
        {/* Soul-Grafting veins climb the left side of his neck and into the jaw. */}
        <SoulVeins
          paths={[['M17,-562 C14,-574 20,-582 17,-592 C15,-601 22,-607 25,-618 C26,-626 31,-631 33,-641', 1], ['M17,-592 C11,-597 12,-604 8,-609', 0.7], ['M18,-580 C24,-585 22,-592 27,-597 C30,-601 29,-606 33,-611', 0.8], ['M25,-618 C20,-622 21,-628 17,-632', 0.6], ['M16,-570 C10,-574 11,-581 6,-585', 0.7], ['M29,-629 C34,-627 35,-622 37,-619', 0.6]]}
          ticks={[[17, -586, 12], [21, -606, -20], [26, -624, 8], [24, -592, 30]]}
        />
      </>
    ),
  };
};

const miner = (variant: 0 | 1) => (): Design => {
  const skin = variant ? t('#8f5f42', '#5b3827', '#bb8661') : t('#aa7450', '#6f4631', '#d29c74');
  const cloth = variant ? t('#54473a', '#322a22') : t('#6a4433', '#40271d');
  return {
    scale: variant ? 1.02 : 0.98, shoulder: variant ? 74 : 65, neckW: 20,
    face: { skin, iris: ['#3a2010', '#8a5522'], brow: '#1c1210', browW: 6, eye: [11, 6], shape: [42, variant ? 31 : 25, 2], lash: 2.8, aged: !!variant },
    legs: [{ x: -30, w: 26, tone: t('#3a302b', '#231c19'), boot: t('#2b211c', '#191310') }, { x: 30, w: 26, tone: t('#3a302b', '#231c19'), boot: t('#2b211c', '#191310') }],
    torso: (
      <Torso S={variant ? 73 : 64} wa={variant ? 58 : 45} hip={52} tone={cloth}>
        <path d="M-20,-580 L0,-536 L20,-580Z" fill={skin.base} stroke={INK} strokeWidth={2.4} />
        <path d="M-40,-500 q12,20 0,40 M24,-470 l18,12 M-20,-420 q10,8 24,2" stroke={INK} strokeWidth={2} fill="none" opacity={0.5} />
      </Torso>
    ),
    skirt: <><path d="M-54,-350 L-60,-270 Q0,-250 60,-270 L54,-350Z" fill={cloth.base} stroke={INK} strokeWidth={2.6} /><path d="M12,-350 L14,-256 Q40,-258 60,-270 L54,-350Z" fill={cloth.shade} /><path d="M-54,-400 Q0,-386 54,-400 L54,-376 Q0,-362 -54,-376Z" fill="#241a15" stroke={INK} strokeWidth={2.4} /></>,
    upper: [0, 1].map((k) => <Limb key={k} w0={20} w1={15} len={105} tone={skin} bulge={5} />) as [ReactNode, ReactNode],
    fore: [0, 1].map((k) => <g key={k}><Limb w0={15} w1={11} len={92} tone={skin} bulge={4} /><path d="M-13,58 Q0,64 13,58 L11,88 L-11,88Z" fill="#4f4338" stroke={INK} strokeWidth={2} /><g transform="translate(0 90)"><Fist tone={skin} s={1.1} /></g></g>) as [ReactNode, ReactNode],
    hairFront: variant ? (
      <><path d="M-47,-664 Q-46,-716 0,-718 Q46,-716 47,-664 Q0,-684 -47,-664Z" fill="#77402a" stroke={INK} strokeWidth={2.8} /><path d="M12,-716 Q46,-712 47,-664 Q30,-676 12,-678Z" fill="#48241a" /><path d="M42,-672 L70,-648 L54,-640 L44,-660Z" fill="#77402a" stroke={INK} strokeWidth={2.2} /></>
    ) : (
      <Lock fill="#1e1614" pts={[[-46, -640], [-52, -676], [-36, -708], [-16, -704], [0, -722], [18, -706], [40, -708], [52, -676], [46, -640], [38, -668], [20, -684], [2, -670], [-18, -686], [-36, -666]]} />
    ),
    marks: variant
      ? <path d="M-34,-620 Q-28,-588 0,-580 Q28,-588 34,-620 Q18,-612 12,-616 Q0,-622 -12,-616 Q-18,-612 -34,-620Z" fill="#1c1210" stroke={INK} strokeWidth={2} />
      : <path d="M-26,-618 q8,-3 12,4 M16,-672 q12,-2 16,6" stroke="#2a1a14" strokeWidth={6} opacity={0.45} strokeLinecap="round" fill="none" />,
  };
};

const hound = (): Design => {
  const plate = t('#b9c0ce', '#626a7c');
  return {
    scale: 1.02, shoulder: 70, neckW: 18,
    capes: [{ from: 'torso', layer: 'back', n: 4, stiffness: 0.00005, fill: '#8b93a4', shade: '#626a7c', cols: [{ at: [-56, -560], dir: 97, len: 440 }, { at: [0, -566], dir: 90, len: 450 }, { at: [56, -560], dir: 83, len: 440 }] }],
    legs: [{ x: -28, w: 25, tone: t('#3a3f4c', '#22252e'), boot: plate, bootTop: -160 }, { x: 28, w: 25, tone: t('#3a3f4c', '#22252e'), boot: plate, bootTop: -160 }],
    torso: <Torso S={69} wa={46} hip={52} tone={plate}><path d={torsoPath(62, 42, 48)} fill="url(#scale-pale)" /><path d="M14,-572 L66,-556 L50,-346 L16,-346Z" fill="#1c2030" opacity={0.4} /></Torso>,
    skirt: <><path d="M-52,-370 L-68,-220 L0,-200 L68,-220 L52,-370Z" fill="#d3d9e4" stroke={INK} strokeWidth={2.8} /><path d="M10,-366 L12,-204 L68,-220 L52,-370Z" fill="#878fa1" /><path d="M-48,-404 Q0,-392 48,-404 L50,-370 Q0,-356 -50,-370Z" fill="#2c303b" stroke={INK} strokeWidth={2.4} /></>,
    upper: [0, 1].map((k) => <Limb key={k} w0={20} w1={15} len={105} tone={t('#454b59', '#272b35')} />) as [ReactNode, ReactNode],
    fore: [0, 1].map((k) => <g key={k}><Limb w0={16} w1={13} len={92} tone={plate} /><g transform="translate(0 90)"><Fist tone={t('#3d424f', '#21242d')} s={1.1} /></g></g>) as [ReactNode, ReactNode],
    over: <>{[-1, 1].map((s) => <path key={s} transform={`scale(${s} 1)`} d="M28,-586 Q80,-602 98,-554 L86,-508 Q62,-524 42,-522Z" fill={s < 0 ? plate.base : plate.shade} stroke={INK} strokeWidth={3} />)}</>,
    // A snarling hound's mask.
    helm: (
      <>
        <path d="M-20,-600 L-24,-566 L24,-566 L20,-600Z" fill="#2c303b" stroke={INK} strokeWidth={2.4} />
        <path d="M-50,-650 L-56,-732 L-26,-700 Q0,-712 26,-700 L56,-732 L50,-650 Q50,-620 26,-604 L16,-580 L-16,-580 L-26,-604 Q-50,-620 -50,-650Z" fill="#d7dde8" stroke={INK} strokeWidth={3} />
        <path d="M8,-706 L26,-700 L56,-732 L50,-650 Q50,-620 26,-604 L16,-580 L4,-580Z" fill="#8790a3" />
        <path d="M-36,-654 L-10,-640 L-14,-632 L-34,-640Z M36,-654 L10,-640 L14,-632 L34,-640Z" fill="#07070b" />
        <path d="M0,-690 L0,-622 M-14,-606 L0,-622 L14,-606 M-12,-598 L-8,-588 L-4,-598 L0,-588 L4,-598 L8,-588 L12,-598" stroke={INK} strokeWidth={2.6} fill="none" />
      </>
    ),
  };
};

const kid = (which: 'k' | 's') => (): Design => {
  const skin = which === 'k' ? kaelenSkin : t('#e4cdbd', '#a68c82', '#fff');
  const cloth = which === 'k' ? t('#6a5140', '#41302a') : t('#8b7f6c', '#574e42');
  const head = portraitOf(which === 'k' ? 'kaelenKid' : 'sorenKid');
  return {
    scale: 0.66, shoulder: 46, neckW: 12, headScale: 1.5,
    face: { skin, iris: which === 'k' ? ['#8a4a08', '#ffc23d'] : ['#4d5668', '#c3cedd'], brow: which === 'k' ? '#17131a' : '#8b8f9a', browW: 4, eye: [14, 11.5], shape: [41, 21, -2], lash: 3.4 },
    legs: [{ x: -20, w: 18, tone: cloth, boot: skin, bootTop: -60 }, { x: 20, w: 18, tone: cloth, boot: skin, bootTop: -60 }],
    torso: <Torso S={46} wa={38} hip={42} tone={cloth}><path d="M-16,-580 L0,-550 L16,-580Z" fill={skin.base} stroke={INK} strokeWidth={2.4} /></Torso>,
    skirt: <><path d="M-42,-352 L-52,-250 L0,-240 L52,-250 L42,-352Z" fill={cloth.base} stroke={INK} strokeWidth={2.6} /><path d="M-40,-390 Q0,-380 40,-390 L42,-368 Q0,-356 -42,-368Z" fill={which === 'k' ? '#a51f2c' : '#3b4658'} stroke={INK} strokeWidth={2.4} /></>,
    upper: [0, 1].map((k) => <Limb key={k} w0={13} w1={10} len={102} tone={skin} bulge={1} />) as [ReactNode, ReactNode],
    fore: [0, 1].map((k) => <g key={k}><Limb w0={10} w1={8} len={90} tone={skin} bulge={1} /><g transform="translate(0 88)"><Fist tone={skin} s={0.95} /></g></g>) as [ReactNode, ReactNode],
    portrait: head.portrait, hairBack: head.back, hairFront: head.front,
  };
};

/** Four-legged: drawn by BeastRig, so there is no costume here. */
const drake = (): Design => ({ scale: 1, shoulder: 60, legs: [null, null], torso: null, upper: [null, null], fore: [null, null] });

export const DESIGNS: Record<CharacterId, (props: Set<PropId>) => Design> = {
  kaelen, daki, lira, tala, alab, soren, vane,
  miner: miner(0), minerB: miner(1), hound, kaelenKid: kid('k'), sorenKid: kid('s'), zephyr, arkitekto, drake, drakeB: drake,
  mayari, dayaw, champion, assassin, golem, envoyEarth, envoyNature, attendant, guard,
  bato, alonzo, lawin, malakor, bagwis, reyna, gubat, kapitan, dalaya,
  harpy, warden, executioner, lakan, hiraya, amihan, reaper, siegeHound: drake, wraith: drake, panther: drake, fireKing, waterQueen, magiting, karimlan, bathala,
};

/** Shared armour textures, mounted once by the stage. */
export function RigDefs() {
  const scale = (id: string, a: string, b: string, line: string) => (
    <pattern id={id} width={20} height={18} patternUnits="userSpaceOnUse">
      <rect width={20} height={18} fill={b} />
      {[[0, 0], [20, 0], [10, 9], [0, 18], [20, 18], [10, -9]].map(([x, y]) => <path key={`${x},${y}`} d={`M${x - 10},${y} Q${x - 9},${y + 11} ${x},${y + 13} Q${x + 9},${y + 11} ${x + 10},${y}Z`} fill={a} stroke={line} strokeWidth={1.5} />)}
    </pattern>
  );
  return (
    <svg width={0} height={0} style={{ position: 'absolute' }} aria-hidden>
      <defs>
        <ScarDefs />
        <linearGradient id="prism"><stop offset="0" stopColor="#5fe0ff" /><stop offset=".35" stopColor="#ff7ad0" /><stop offset=".65" stopColor="#ffe066" /><stop offset="1" stopColor="#7dffb0" /></linearGradient>
        <radialGradient id="halo-gold"><stop offset=".5" stopColor="#ffb52e" stopOpacity=".95" /><stop offset="1" stopColor="#ff8a1e" stopOpacity="0" /></radialGradient>
        {scale('scale-black', '#2b2731', '#0d0b0f', '#6b5a3c')}
        {scale('scale-crimson', '#9c1f28', '#4a0c12', '#d08a3c')}
        {scale('scale-pale', '#c8cfdc', '#5b6375', '#454c5c')}
      </defs>
    </svg>
  );
}
