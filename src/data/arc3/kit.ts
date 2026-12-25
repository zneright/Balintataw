import type { CastMember, Cue, VfxCue } from '../../types/episode';
import { cue } from '../moves';
import { actor } from '../shots';

/** Staging shared by Episodes 15 to 18. */
export const ICE = '#bcd4ff';
export const VIOLET = '#b98aff';
export const SILVER = '232,240,255';
export const CORRUPT = '196,130,255';

type Rest = Partial<CastMember>;
export const kaelen = (x: number, rest: Rest = {}) => actor('kaelen', x, { props: ['notes', 'baga'], expression: 'angry', turn: 0.8, ...rest });
/** With Lira's song in the blade. */
export const eclipse = (x: number, rest: Rest = {}) => kaelen(x, { props: ['notes', 'pandayEklipse', 'brandLit'], eyeGlow: '#ffc83e', ...rest });
export const soren = (x: number, rest: Rest = {}) => actor('soren', x, { expression: 'cold', turn: 0.8, ...rest, props: ['collarScar', ...(rest.props ?? [])] });
/** Bleeding, and still in the way. */
export const wounded = (x: number, rest: Rest = {}) => soren(x, { props: ['slashed'], expression: 'pain', ...rest });
/** Her ribbon is on the hilt of his sword until Episode 18. */
export const lira = (x: number, rest: Rest = {}) => actor('lira', x, { expression: 'neutral', turn: -0.6, ...rest, props: ['noRibbon', ...(rest.props ?? [])] });
const ARMED: CastMember['props'] = ['choirArm', 'twinGlaive'];
export const vane = (x: number, rest: Rest = {}) => actor('vane', x, { props: ARMED, graft: 0.95, expression: 'angry', turn: -0.8, y: 925, eyeGlow: '#ffe04a', ...rest });
export const cracked = (x: number, rest: Rest = {}) => vane(x, { props: ['choirArm', 'twinGlaive', 'cracked'], ...rest });
/** What is under the white plate. */
export const monster = (x: number, rest: Rest = {}) => vane(x, { props: ['choirArm', 'twinGlaive', 'torn', 'wingSpines'], graft: 1.2, eyeGlow: '#d8a8ff', ...rest });
export const executioner = (x: number, n: number, rest: Rest = {}) => actor('executioner', x, { key: `ex${n}`, props: ['cleaver'], expression: 'angry', turn: -0.8, y: 880, ...rest });

/** BLIZZARD-SPLIT: the snow about the blade stops for 90 ms and then goes the way the blade went. */
export const blizzardSplit = (at: number, where: [number, number], angle: number, amount = 1): Cue => cue(at, 'gale', { type: 'snowsplit', at: where, angle, amount, dur: 1100 }, { gain: 0.8 });
export const choirBurst = (at: [number, number], amount = 1): VfxCue[] => [{ type: 'ring', at, amount: amount * 1.3, color: SILVER }, { type: 'ring', at, amount: amount * 0.8, color: CORRUPT, dur: 620 }, { type: 'choir', at, dur: 700, amount }];
export const silverGlass = (x: number, y = 420, amount = 1.4): VfxCue[] => [{ type: 'shards', at: [x, y], amount, color: '222,236,255' }, { type: 'sparks', at: [x, y], amount: amount * 0.7 }];

/* ---- The road north: Episodes 13 and 14. */
export const LUNAR = '#9fb4ff';
export const tala = (x: number, rest: Rest = {}) => actor('tala', x, { props: ['chakram', 'chakramA'], expression: 'angry', turn: 0.8, ...rest });
export const mayari = (x: number, rest: Rest = {}) => actor('mayari', x, { props: ['tide'], expression: 'angry', turn: 0.8, ...rest });
export const zephyr = (x: number, rest: Rest = {}) => actor('zephyr', x, { props: ['bowDrawn'], expression: 'angry', turn: 0.8, ...rest });
export const harpy = (x: number, n: 1 | 2 | 3, rest: Rest = {}) => actor('harpy', x, { key: `harpy${n}`, props: ['barbedLance'], turn: -0.8, scale: 0.9, ...rest });
/** Warden Kaelo, white. */
export const kaelo = (x: number, rest: Rest = {}) => actor('warden', x, { key: 'kaelo', turn: -0.5, scale: 0.8, y: 880, ...rest, props: rest.props ?? ['towerShield', 'chainFlail'] });
/** Warden Vesper, black. */
export const vesper = (x: number, rest: Rest = {}) => actor('warden', x, { key: 'vesper', turn: -0.5, scale: 0.8, y: 880, ...rest, props: ['blackPlate', ...(rest.props ?? ['towerShield', 'chainFlail'])] });
/** The same body wearing something else from `at` on: a wing gone, a plate broken, a shield raised. */
export const swap = (m: CastMember, at: number, props: NonNullable<CastMember['props']>): CastMember[] => {
  const cut = (opacity: number) => [...(m.keys ?? []), { at, opacity, dur: 16 }].sort((a, b) => a.at - b.at);
  return [{ ...m, keys: cut(0) }, { ...m, key: `${m.key ?? m.who}After`, props, opacity: 0, keys: cut(1) }];
};
export const feathers = (x: number, y = 400, amount = 1.6): VfxCue[] => [{ type: 'shards', at: [x, y], amount, color: '222,232,248' }, { type: 'sparks', at: [x, y], amount: amount * 0.8 }];
export const sleet = (x: number, angle = 180, amount = 1.6): VfxCue => ({ type: 'kickup', at: [x, 850], amount, angle });
/** Bakal-Patay eating a flame: what is left is smoke, and it is black. */
export const snuffed = (x: number, y = 420, amount = 1.6): VfxCue[] => [{ type: 'ashBurst', at: [x, y], amount }, { type: 'dust', at: [x, y], amount: amount * 1.2, color: '18,14,22' }];
