import type { Episode } from '../../types/episode';
import { cue } from '../moves';
import { lens, staged } from '../shots';
import { ascent } from './fights/ascent';
import { BLOOD, HUSH, eclipse, fire, ghostKing, ghostQueen, water } from './kit';

export const episode26: Episode = {
  id: 'arc4-ep26',
  number: 26,
  title: { tl: 'Pag-akyat sa Likod ng Halimaw', en: 'Ascent on the Monster\'s Back' },
  synopsis: {
    tl: 'Dalawang prinsesa ang magbabayad ng utang na apat na siglo ang tanda. At sa noo ng Bakunawa, may tronong naghihintay sa huling aakyat.',
    en: 'Two princesses settle a debt four centuries old. And on the Bakunawa\'s brow, a throne waits for the last one climbing.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Ang Huling Labanan', en: 'The Final Battle', baybayin: 'ᜎᜊᜈ᜔' },
  scenes: [
    {
      id: 'mga-multo-ng-korona',
      title: { tl: 'Mga Multo ng Korona', en: 'Ghosts of the Crown' },
      card: { tl: 'Araw at Buwan', en: 'Sun and Moon', baybayin: 'ᜊᜓᜏᜈ᜔' },
      backdrop: { id: 'bakunawa_living_spine', pitch: 10, freed: true },
      ambience: 'dread',
      ambient: ['embers'],
      light: { rim: BLOOD, side: 1, brightness: 1 },
      rays: { kind: 'eclipse', power: 0.8 },
      beats: staged('bakunawa_living_spine', [
        {
          duration: 5200, ...HUSH, ...lens('low_angle_hero', 800, { view: 0, y: 420, zoom: 1.0, to: { zoom: 1.1 } }),
          cast: [ghostKing(1050, { pose: 'rest', keys: [{ at: 3300, pose: 'stance_low_guard', dur: 260 }] }), ghostQueen(1390, { pose: 'rest', keys: [{ at: 3600, pose: 'stance_low_guard', dur: 260 }] }), fire(260, { pose: 'stance_low_guard' }), water(500, { pose: 'stance_low_guard' })],
          cues: [cue(300, 'gale', undefined, { gain: 0.6 }), cue(1400, 'heartbeat'), cue(3400, 'anvil', undefined, { shake: 'light' })],
        },
        {
          duration: 3000, ...HUSH, ...lens('extreme_closeup', 800, { view: 0, zoom: 1.9, to: { zoom: 2.05 } }),
          cast: [eclipse(800, { pose: 'idle_breathe', expression: 'sad', turn: -0.5, look: -0.6, keys: [{ at: 1500, turn: 0.6, look: 0.4, expression: 'cold', dur: 300 }] })], cues: [cue(700, 'heartbeat')],
        },
        ...ascent,
      ]),
    },
  ],
};
