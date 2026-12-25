import type { Beat, Episode } from '../../types/episode';
import { dayaw } from '../arc2/kit';
import { cue } from '../moves';
import { lens, say, shoulder, staged } from '../shots';
import { falseSun } from './fights/falseSun';
import { EMERALD, FALSE_SUN, OCHRE, fire, kaelen, lakan, lira, soren, water, wind } from './kit';

const AFTER = { backdrop: { siege: true, aqueductBroken: true, vaultAt: -9999 }, ambience: 'silence', light: { rim: '#ffd890', side: 1, brightness: 1.02 } } as const satisfies Partial<Beat>;

export const episode20: Episode = {
  id: 'arc4-ep20',
  number: 20,
  title: { tl: 'Ang Korona ng Huwad na Araw', en: 'The Crown of the False Sun' },
  synopsis: {
    tl: 'Hindi niya kayang patayin ang kapatid niya, kaya ang korona ang puputulin niya. Ngunit habang nagliliyab ang bundok, may kumakatok na sa loob ng tarangkahan.',
    en: 'She cannot kill her brother, so she will cut the crown instead. But while the mountain burns, somebody is already knocking from inside the gate.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Ang Puso ng Gubat-Diwa', en: 'The Heart of Gubat-Diwa', baybayin: 'ᜉᜓᜐᜓ' },
  scenes: [
    {
      id: 'huwad-na-tanghali',
      title: { tl: 'Huwad na Tanghaling-Tapat', en: 'False High Noon' },
      card: { tl: 'Huwad na Araw', en: 'The False Sun', baybayin: 'ᜀᜇᜏ᜔' },
      backdrop: { id: 'lupa_bato_golden_terraces', siege: true, falseSun: true },
      ambience: 'dread',
      ambient: ['embers'],
      light: { rim: FALSE_SUN, side: 1, brightness: 1 },
      beats: staged('lupa_bato_golden_terraces', falseSun),
    },
    {
      id: 'ang-panata-ni-dayaw',
      title: { tl: 'Ang Panata ni Dayaw', en: 'Dayaw\'s Vow' },
      backdrop: { id: 'lupa_bato_golden_terraces', siege: true, aqueductBroken: true, vaultAt: -9999 },
      ambience: 'silence',
      ambient: ['motes'],
      light: { rim: OCHRE, side: 1, brightness: 1 },
      beats: staged('lupa_bato_golden_terraces', [
        // Kneeling, for the first time without an audience.
        {
          duration: 9000, ...AFTER, ...lens('over_shoulder_right', 820, { view: 174, y: 400, zoom: 1.24, to: { zoom: 1.36 } }),
          cast: [dayaw(700, { props: ['penitent'], pose: 'kneel', expression: 'sad', turn: 0.6, y: 770 }), shoulder('lakan', 'right', { y: 1400 })],
          line: say('a4e20_s02_dayaw_01', 'dayaw', 'open_sky', 'No performance left. He offers his neck and then, because nobody takes it, his hands.', 'Datu Lakan. Hindi ako hihingi ng tawad na hindi ko pa nababayaran. Ibibigay ko sa iyo ang buong Armada ni Ama.', 'Datu Lakan. I will not ask a pardon I have not earned. I will bring you my father\'s whole Armada.', { at: 700 }),
          cues: [cue(300, 'step')],
        },
        {
          duration: 7000, ...AFTER, ...lens('low_angle_hero', 820, { view: 0, y: 370, zoom: 1.16, to: { zoom: 1.24 } }),
          cast: [lakan(820, { expression: 'cold', turn: -0.5, pose: 'idle_breathe', keys: [{ at: 3600, expression: 'neutral', pose: 'offer', dur: 700 }] })],
          line: say('a4e20_s02_lakan_01', 'lakan', 'open_sky', 'A long time deciding. Heavy, fair, final.', 'Marami kang ililibing bago ka lumipad. Tutulungan kita. Pagkatapos, bayaran mo.', 'You have many to bury before you fly. I will help you. And after that, you will pay.', { at: 900 }),
          cues: [cue(3700, 'step')],
        },
        {
          duration: 6600, ...AFTER, ...lens('medium_two_shot', 800, { view: 24, y: 385, zoom: 1.24, to: { zoom: 1.34 } }),
          cast: [dayaw(680, { props: ['penitent'], pose: 'idle_breathe', expression: 'sad', turn: 0.7 }), fire(930, { props: ['chakram'], pose: 'reach', expression: 'warm', turn: -0.8, keys: [{ at: 900, x: 850, dur: 800, ease: 'inOut' }] })],
          line: say('a4e20_s02_tala_01', 'tala', 'open_sky', 'Forehead almost against his. Wet and fierce and seventeen.', 'Umuwi ka nang buhay, Kuya. Iyan ang utos ng prinsesa mo.', 'Come home alive, Brother. That is an order from your princess.', { at: 1100 }),
          cues: [cue(900, 'lullaby', undefined, { gain: 0.3 })],
        },
        // Seven of them now.
        {
          duration: 7600, locationId: 'alapaap_golden_clouds', backdrop: { deck: true }, ambience: 'sky', wind: 0.0013, light: { rim: EMERALD, side: 1, brightness: 1 }, ...lens('wide_establishing', 800, { view: 156, y: 440, zoom: 1.12, to: { zoom: 1.0 }, ease: 'inOut' }),
          cast: [soren(330, { props: ['bandaged'], scale: 0.7, turn: 0.4, pose: 'rest' }), lira(470, { scale: 0.7, turn: 0.5, pose: 'rest' }), kaelen(610, { scale: 0.7, turn: 0.6, pose: 'rest', expression: 'cold' }), fire(770, { props: ['chakram'], scale: 0.7, turn: 0.5, pose: 'rest' }), lakan(960, { scale: 0.72, y: 870, turn: 0.5, pose: 'crossed' }), water(1130, { props: [], scale: 0.7, turn: 0.3, expression: 'neutral', pose: 'rest' }), wind(1280, { props: ['bowBack'], scale: 0.7, turn: 0.4, expression: 'smirk', pose: 'reachUp' })],
          line: say('a4e20_s02_zephyr_01', 'zephyr', 'open_sky', 'At the helm, eyeing the size of the new passenger. Light, to give everyone something to breathe with.', 'Silangan, patungong Gubat-Diwa. Datu, sa gitna ka lang tumayo ha? Baka tumaob tayo.', 'East, to Gubat-Diwa. Datu, do stay in the middle, will you? We might tip over.', { at: 1100 }),
          cues: [cue(300, 'gale', undefined, { gain: 0.5 })],
        },
      ]),
    },
  ],
};
