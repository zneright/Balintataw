import type { Episode } from '../../types/episode';
import { cue } from '../moves';
import { lens, staged } from '../shots';
import { sanctum } from './fights/sanctum';
import { HUSH, PRISM, architect, eclipse, lira } from './kit';

export const episode24: Episode = {
  id: 'arc4-ep24',
  number: 24,
  title: { tl: 'Digmaan sa Loob ng Punong-Mundo', en: 'War Inside the World-Tree' },
  synopsis: {
    tl: 'Pitong mandirigma laban sa isang kamay na hindi pa napapagod sa loob ng apat na siglo. Masusugatan nila siya. At dahil doon, gigisingin niya ang dagat.',
    en: 'Seven warriors against one hand that has not tired in four centuries. They will make him bleed. And because of it, he will wake the sea.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Ang Pagsasanib ng Limang Watawat', en: 'The Union of Five Banners', baybayin: 'ᜊᜃᜓᜈᜏ' },
  scenes: [
    {
      id: 'digmaan-sa-puno',
      title: { tl: 'Digmaan sa Punong-Mundo', en: 'War in the World-Tree' },
      card: { tl: 'Apat na Sinag', en: 'Four Halos', baybayin: 'ᜀᜉᜆ᜔' },
      backdrop: { id: 'world_tree_sanctum', skylightAt: -9999 },
      ambience: 'dread',
      ambient: ['motes'],
      light: { rim: PRISM, side: 1, brightness: 1.02 },
      beats: staged('world_tree_sanctum', [
        {
          duration: 5200, ...HUSH, ...lens('medium_two_shot', 700, { view: 172, y: 420, zoom: 1.24, to: { zoom: 1.36 } }),
          cast: [eclipse(660, { pose: 'idle_breathe', expression: 'cold', turn: 0.6, keys: [{ at: 3200, pose: 'stance_low_guard', dur: 180, ease: 'burst' }] }), lira(420, { pose: 'reach', expression: 'closed', turn: 0.7, keys: [{ at: 700, pose: 'sing', dur: 500 }] })],
          cues: [cue(700, 'lullaby', { type: 'petals', at: [560, 480], dur: 4300, color: '232,240,255', amount: 1 }), cue(3260, 'glint')],
        },
        {
          duration: 3000, ...HUSH, ...lens('extreme_closeup', 800, { view: 0, y: 240, zoom: 1.7, to: { zoom: 1.84 } }),
          cast: [architect(800, { props: ['halos'], y: 1000, turn: -0.2 })], cues: [cue(900, 'heartbeat')],
        },
        ...sanctum,
      ]),
    },
  ],
};
