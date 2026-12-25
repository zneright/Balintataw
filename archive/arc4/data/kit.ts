import type { Beat, CastMember, VfxCue } from '../../types/episode';
import { mayari, tala, zephyr } from '../arc2/kit';
import type { Hit } from '../moves';
import { actor } from '../shots';

/** Staging shared by Episodes 19 to 26. */
export const OCHRE = '#ffc45e';
export const FALSE_SUN = '#ff7ad8';
export const EMERALD = '#8affb4';
export const BLOOD = '#ff6a4a';
export const PRISM = '#f0dcff';

type Rest = Partial<CastMember>;
export const kaelen = (x: number, rest: Rest = {}) => actor('kaelen', x, { props: ['brand', 'bagaBack', 'hiltRing'], ...rest });
export const smith = (x: number, rest: Rest = {}) => actor('kaelen', x, { props: ['brand', 'baga'], expression: 'angry', turn: 0.8, ...rest });
/** Panday-Eklipse, lit. */
export const eclipse = (x: number, rest: Rest = {}) => smith(x, { props: ['brandLit', 'pandayEklipse'], eyeGlow: '#ffc83e', ...rest });
export const soren = (x: number, rest: Rest = {}) => actor('soren', x, { expression: 'cold', turn: 0.8, ...rest, props: ['collarScar', ...(rest.props ?? [])] });
export const lira = (x: number, rest: Rest = {}) => actor('lira', x, rest);
export const fire = (x: number, rest: Rest = {}) => tala(x, { props: ['chakram', 'chakramA'], expression: 'angry', turn: 0.8, ...rest });
export const water = (x: number, rest: Rest = {}) => mayari(x, { props: ['tide'], expression: 'angry', turn: 0.8, ...rest });
export const wind = (x: number, rest: Rest = {}) => zephyr(x, { props: ['bowDrawn'], expression: 'angry', turn: 0.8, ...rest });
export const lakan = (x: number, rest: Rest = {}) => actor('lakan', x, { y: 890, expression: 'angry', turn: 0.8, ...rest });
export const hiraya = (x: number, rest: Rest = {}) => actor('hiraya', x, { props: ['vineSpear'], turn: 0.8, ...rest });
export const crowned = (x: number, rest: Rest = {}) => actor('dayaw', x, { props: ['falseCirclet', 'solarGreatsword'], expression: 'angry', turn: -0.8, eyeGlow: '#ffb04a', ...rest });
export const architect = (x: number, rest: Rest = {}) => actor('arkitekto', x, { props: ['rings'], pose: 'rest', expression: 'cold', turn: -0.4, eyeGlow: '#f0d8ff', ...rest });
export const houndOf = (x: number, n: number, rest: Rest = {}) => actor('siegeHound', x, { key: `hound${n}`, beast: 'stalk', turn: -0.8, scale: 0.72, ...rest });

export const cut = (stop: number, more: Hit = {}): Hit => ({ blade: 'kaelen.tip', style: 'eclipse', stop, ...more });
export const frost = (stop: number, more: Hit = {}): Hit => ({ blade: 'kaelen.tip', style: 'frost', stop, ...more });
export const spray = (x: number, angle = -90, amount = 1.6): VfxCue => ({ type: 'kickup', at: [x, 850], amount, angle });
export const rubble = (x: number, y = 760, amount = 1.6, color = '200,140,70'): VfxCue => ({ type: 'debris', at: [x, y], amount, color });
export const prismGlass = (x: number, y = 420, amount = 1.6): VfxCue[] => [{ type: 'shards', at: [x, y], amount, color: '240,214,255' }, { type: 'shards', at: [x, y], amount: amount * 0.6, color: '190,255,236' }];
export const HUSH = { ambience: 'silence' } as const satisfies Partial<Beat>;
/** Alpha, Beta, Gamma: nothing in the face but you. */
export const reaper = (x: number, n: 1 | 2 | 3, rest: Rest = {}) => actor('reaper', x, { key: `reaper${n}`, props: ['scythes'], turn: -0.8, ...rest });
/** Mirror-armour coming off in pieces. */
export const chrome = (x: number, y = 420, amount = 1.8): VfxCue[] => [{ type: 'shards', at: [x, y], amount, color: '226,234,246' }, { type: 'shards', at: [x, y], amount: amount * 0.5, color: '255,190,240' }];
/** Splinters, bark and leaves. */
export const bark = (x: number, y = 760, amount = 1.6): VfxCue[] => [{ type: 'debris', at: [x, y], amount, color: '92,70,44' }, { type: 'debris', at: [x, y], amount: amount * 0.6, color: '80,170,110' }];
/** Scale-Wraiths: magma, bone and wings. */
export const wraith = (x: number, n: number, rest: Rest = {}) => actor('wraith', x, { key: `wraith${n}`, beast: 'gape', turn: -0.8, scale: 0.6, ...rest });
/** Ten feet of remembered murder. */
export const ghostKing = (x: number, rest: Rest = {}) => actor('fireKing', x, { props: ['sunSword'], turn: -0.7, scale: 0.7, y: 856, ...rest });
export const ghostQueen = (x: number, rest: Rest = {}) => actor('waterQueen', x, { props: ['tideHalberd'], turn: -0.7, scale: 0.7, y: 856, ...rest });
export const penitent = (x: number, rest: Rest = {}) => actor('dayaw', x, { props: ['penitent'], expression: 'angry', turn: 0.8, ...rest });
export const emperor = (x: number, rest: Rest = {}) => actor('magiting', x, { pose: 'rest', expression: 'cold', turn: -0.6, ...rest });
