import type { Episode } from '../../types/episode';
import { cue } from '../moves';
import { lens, say, shoulder, staged } from '../shots';
import { mirrors } from './fights/mirrors';
import { EMERALD, HUSH, PRISM, hiraya, kaelen, lira, reaper, smith } from './kit';

export const episode22: Episode = {
  id: 'arc4-ep22',
  number: 22,
  title: { tl: 'Mga Salamin ng Silangan', en: 'Mirrors of the East' },
  synopsis: {
    tl: 'Tatlong mamamatay-taong walang mukha, at bawat mahikang ihagis sa kanila ay bumabalik nang doble. Kaya ititigil nila ang mahika, at lalaban nang kamay, bato, at bigat.',
    en: 'Three assassins without faces, and every spell thrown at them comes back doubled. So the heroes stop casting, and fight with hands, stone, and weight.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Ang Kasalanan ni Bathala-Ulan', en: 'The Sin of Bathala-Ulan', baybayin: 'ᜂᜎᜈ᜔' },
  scenes: [
    {
      id: 'mga-salamin',
      title: { tl: 'Mga Salamin ng Silangan', en: 'Mirrors of the East' },
      card: { tl: 'Walang Mukha', en: 'Faceless', baybayin: 'ᜋᜓᜃ' },
      backdrop: { id: 'gubat_diwa_bioluminescent_canopy', skylightAt: -9999 },
      ambience: 'dread',
      ambient: ['motes'],
      light: { rim: PRISM, side: 1, brightness: 1.02 },
      beats: staged('gubat_diwa_bioluminescent_canopy', [
        {
          duration: 5600, ...HUSH, ...lens('over_shoulder_right', 780, { view: 170, y: 370, zoom: 1.24, to: { zoom: 1.34 } }),
          cast: [smith(640, { expression: 'cold', pose: 'stance_low_guard' }), shoulder('reaper', 'right')],
          line: say('a4e22_s01_kaelen_01', 'kaelen', 'open_sky', 'Under his breath but clear. Seeing his own face where theirs should be.', 'Walang mukha. Sarili ko lang ang nakikita ko.', 'No face. All I can see is my own.', { at: 700 }), cues: [cue(300, 'hum', undefined, { gain: 0.4 })],
        },
        {
          duration: 6200, ...HUSH, ...lens('low_angle_hero', 800, { view: 20, y: 410, zoom: 1.14, to: { zoom: 1.24 } }),
          cast: [reaper(1290, 1, { blur: 5, silhouette: true, scale: 1.1, y: 900 }), lira(480, { pose: 'recoil', expression: 'shock', turn: 0.7 }), hiraya(760, { pose: 'idle_breathe', expression: 'angry', turn: 0.8, keys: [{ at: 3300, pose: 'stance_low_guard', dur: 170, ease: 'burst' }] })],
          line: say('a4e22_s01_hiraya_01', 'hiraya', 'open_sky', 'Quiet fury. Somebody has broken a window six thousand years old.', 'Binasag ninyo ang langit ng aking mga ninuno. Walang uuwi sa inyo.', 'You broke the sky of my ancestors. Not one of you goes home.', { at: 500 }), cues: [cue(3340, 'glint')],
        },
        ...mirrors,
        {
          duration: 7600, ...HUSH, locationId: 'world_tree_sanctum', light: { rim: EMERALD, side: 1, brightness: 1.06 }, rays: { kind: 'emerald', power: 1.5 }, ...lens('extreme_closeup', 800, { view: 0, y: 380, zoom: 1.32, to: { zoom: 1.44 } }),
          cast: [kaelen(690, { pose: 'reach', expression: 'shock', turn: 0.5 }), lira(890, { pose: 'reach', expression: 'closed', turn: 0.4, keys: [{ at: 4200, expression: 'shock' }] })],
          line: say('a4e22_s02_lira_01', 'lira', 'cavern', 'Half somewhere else already. Someone is calling through her.', 'May naghihintay sa kabila, Kuya. Apat na raang taon na siyang naghihintay.', 'Someone is waiting on the other side, Brother. He has been waiting four hundred years.', { at: 900 }), cues: [cue(300, 'lullaby', undefined, { gain: 0.4 }), cue(4200, 'heartbeat')],
        },
      ]),
    },
  ],
};
