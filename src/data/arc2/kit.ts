import type { Beat, CastMember, Cue, Line } from '../../types/episode';
import { actor } from '../shots';

/** Staging shared by Episodes 7 to 12. */
export const GOLD = '#ffcf6a';
export const MOON = '#9fb8ea';
export const DAWN = '#ffb070';
export const NOON = '#fff0cc';
export const STORM = '#a9c2ea';

type Rest = Partial<CastMember>;
/** Kaelen after the shrine: scar, Brand, memory wraps. The blade rides on his back unless he has drawn it. */
export const kaelen = (x: number, rest: Rest = {}) => actor('kaelen', x, { props: ['notes', 'bagaBack', 'hiltRing'], ...rest });
/** Kaelen in Episode 7, before the linen: a burn, a hairline Brand, her ribbon on his wrist and his father's ring on the hilt. */
export const freshly = (x: number, rest: Rest = {}) => actor('kaelen', x, { props: ['brand', 'wristRibbon', 'bagaBack', 'hiltRing'], ...rest });
export const armed = (x: number, rest: Rest = {}) => actor('kaelen', x, { props: ['notes', 'baga'], expression: 'angry', ...rest });
export const tala = (x: number, rest: Rest = {}) => actor('tala', x, { props: ['chakram'], ...rest });
export const mayari = (x: number, rest: Rest = {}) => actor('mayari', x, rest);
export const zephyr = (x: number, rest: Rest = {}) => actor('zephyr', x, { props: ['bowBack'], ...rest });
export const dayaw = (x: number, rest: Rest = {}) => actor('dayaw', x, rest);

/** MEMORY EROSION GLITCH: 450 ms with no colour and no air, black ash at the edges. */
export const glitch = (at: number, extra: Partial<Cue> = {}): Cue => ({ at, erosion: 450, sfx: 'freeze', gain: 0.45, shake: 'light', ...extra });

/**
 * A memory, warm, and then going. The face stays kind while the glitch takes
 * the sound out of it; what is left burns away to black ash.
 */
export const lostMemory = (o: { cast: CastMember[]; backdrop?: Beat['backdrop']; camera: Beat['camera']; line?: Line; hold?: number; burn?: number; stage?: Partial<Beat> }): Beat => {
  const hold = o.hold ?? 1500;
  const burn = o.burn ?? 1700;
  return {
    duration: hold + 450 + burn,
    ambience: 'silence', grade: 'sepia', ambient: ['embers'],
    backdrop: o.backdrop ?? { id: 'forge' },
    light: { rim: '#ffd08a', side: 1, brightness: 1.05 },
    camera: o.camera, cast: o.cast,
    ...(o.line && { line: o.line }),
    cues: [
      { at: 0, flash: 'white', sfx: 'glint', gain: 0.4 },
      glitch(hold),
      { at: hold + 450, sfx: 'crackle', gain: 0.6, vfx: { type: 'erode', dur: burn + 200 } },
      { at: hold + 700, sfx: 'heartbeat', gain: 0.8 },
    ],
    ...o.stage,
  };
};
