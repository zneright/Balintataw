import type { Beat, Cue, Furniture, PropId } from '../../types/episode';
import type { Step } from '../tell';

/** What everybody carries in Arc 3. */
export const K: PropId[] = ['wristRibbon', 'bagaBack', 'hiltRing'];
export const ARMED: PropId[] = ['wristRibbon', 'baga', 'hiltRing'];
export const LIT: PropId[] = ['wristRibbon', 'baga', 'hiltRing', 'brandLit'];
export const T: PropId[] = ['chakram', 'uncloaked'];
export const T2: PropId[] = ['chakram', 'chakramA', 'uncloaked'];
export const Z: PropId[] = ['bowBack'];
export const BOW: PropId[] = ['bow'];
export const M: PropId[] = ['tide'];
/** After the Lupa-Tibay raid the ribbon is back in Lira's hair. */
export const K2: PropId[] = ['bagaBack', 'hiltRing'];
export const ARMED2: PropId[] = ['baga', 'hiltRing'];
export const LIT2: PropId[] = ['baga', 'hiltRing', 'brandLit'];
/** The sword as it was always meant to be: Episode 17 on. */
export const WHOLE: PropId[] = ['pandayEklipse', 'hiltRing', 'brandLit'];
export const VIOLET = '#c4a8ff'; export const PINE = '#ffb070'; export const EMERALD = '#8af0c8';
export const garuda = (at: [number, number], up: number, size = 1, lit = 1, fly?: Furniture['fly']): Furniture => ({ kind: 'garuda', at, up, size, lit, ...(fly && { fly }) });
export const ship = (at: [number, number], up: number, size = 1, more: Partial<Furniture> = {}): Furniture => ({ kind: 'corvette', at, up, size, lit: 0.8, ...more });

/** The Garuda alone, all of it, with nobody standing in front. */
export const bird = (ms: number, from: Furniture, cues: Cue[], more: Partial<Beat> = {}): Step => ({ beats: () => [{ duration: ms, cameraAngle: 'low_angle_hero', planned: true, cast: [], backdrop: { things: [from] }, camera: { from: { x: 800, y: 380, zoom: 1 }, to: { zoom: 1.12 }, ease: 'inOut' }, cues, ...more } as Beat] });
