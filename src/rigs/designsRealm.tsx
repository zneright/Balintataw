import { tone as t, type Design } from './kit';
import { robed } from './designsCourt';
import { rays, ruler } from './designsMyth';
import { INK } from './parts';

/** The crowns of the five kingdoms and the people who serve them, each in the colours of home. */
const beads = (a: string, b: string) => <g>{Array.from({ length: 9 }, (_, i) => { const q = Math.PI * (0.12 + i * 0.095); return <circle key={i} cx={-Math.cos(q) * 50} cy={-572 + Math.sin(q) * 46} r={9} fill={i % 2 ? a : b} stroke={INK} strokeWidth={2.4} />; })}</g>;
/** The heir of the Earth: a smith's shoulders under a noblewoman's bronze. */
export const bato = (): Design => robed({ who: 'bato', skin: t('#a96a44', '#74442c'), robe: t('#b4622c', '#6e3516'), under: t('#f0dfb8', '#b09866'), trim: '#ffb84e', build: 54, scale: 0.97, head: 0.98, over: beads('#3f8a86', '#e8a94e') });
/** He keeps the peace of five kingdoms, and the ledger of it. */
export const alonzo = (): Design => robed({ who: 'alonzo', skin: t('#b98464', '#855743'), robe: t('#dfe5f0', '#9aa5bc'), under: t('#3a4a78', '#222e52'), trim: '#e0b85a', build: 66, scale: 1.03, head: 0.93, over: <path d="M-44,-580 Q0,-520 44,-580 M-30,-560 L0,-486 L30,-560" stroke="#e0b85a" strokeWidth={8} fill="none" /> });
/** An old hawk of the sky-clans. */
export const lawin = (): Design => robed({ who: 'lawin', skin: t('#b4734a', '#7c4a2f'), robe: t('#4e8c84', '#295650'), under: t('#e8e2d0', '#a8a08a'), trim: '#f0e4c0', build: 70, scale: 1.0, head: 0.93, over: <g fill="#f4f6f8" stroke={INK} strokeWidth={2.2}>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}>{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${30 + i * 14} ${-578 + i * 10}) rotate(${150 - i * 18})`} d="M0,0 Q14,-26 0,-62 Q-14,-26 0,0Z" />)}</g>)}</g> });
/** What the forest sent to court, and what looks out through him. */
export const gubat = (): Design => robed({ who: 'gubat', skin: t('#a78a5e', '#6f5c40'), robe: t('#2f5a3c', '#173423'), under: t('#6a5a34', '#40361e'), trim: '#d8b43a', build: 62, scale: 1.04, head: 0.93, over: <path d="M-56,-580 C-30,-520 20,-560 48,-500 M56,-580 C30,-530 -10,-540 -46,-470" stroke="#d8b43a" strokeWidth={6} fill="none" /> });
/** The Iron Storm: the usurper's champion. */
export const malakor = (): Design => ruler({ who: 'malakor', skin: t('#b98a68', '#7a5540'), plate: t('#4a5674', '#262e46'), robe: t('#2c3a6a', '#141c3c'), trim: '#9ab8ff', build: 86, scale: 1.16, mark: <path d="M8,-34 L-16,4 L-2,4 L-10,34 L18,-6 L4,-6 L16,-34Z" fill="#cfe0ff" stroke={INK} strokeWidth={3} /> });
/** He took a throne and has been afraid of the wind ever since. */
export const bagwis = (): Design => ruler({ who: 'bagwis', skin: t('#bb8a68', '#7f5a44'), plate: t('#c8d2e8', '#8390b0'), robe: t('#5a78a8', '#30466e'), trim: '#eef4ff', build: 74, scale: 1.1, mark: <>{rays(36, 8, '#8fd8e8')}<circle r={18} fill="#e8fbff" stroke={INK} strokeWidth={3} /></> });
/** Mayari's mother. The sea does what she tells it. */
export const reyna = (): Design => ruler({ who: 'reyna', skin: t('#c99a7c', '#8f6552'), plate: t('#8fa8d8', '#4c639c'), robe: t('#2f56a8', '#16306a'), trim: '#e4eeff', build: 58, scale: 1.02, mark: <><circle r={24} fill="#e8f2ff" stroke={INK} strokeWidth={3} /><circle cx={8} r={20} fill="#2f56a8" /></> });
/** Karimlan's princess, dressed to go to sea and not to rule. */
export const dalaya = (): Design => robed({ who: 'dalaya', skin: t('#b07a54', '#734a34'), robe: t('#5a2f3c', '#331a26'), under: t('#2c2933', '#121017'), trim: '#e6b44e', build: 52, scale: 0.99, head: 0.97, over: beads('#ffcf5a', '#2c2933') });
/** A free captain with a crown's prices. */
export const kapitan = (): Design => ruler({ who: 'kapitan', skin: t('#b4734a', '#7c4a2f'), plate: t('#6a4a32', '#3a261a'), robe: t('#4a3a3a', '#281e20'), trim: '#c98a4a', build: 80, scale: 1.05, mark: <circle r={22} fill="none" stroke="#c98a4a" strokeWidth={9} /> });
