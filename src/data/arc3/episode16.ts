import type { Episode } from '../../types/episode';
import { cue } from '../moves';
import { lens, say, shoulder, staged } from '../shots';
import { vaneOne } from './fights/vane1';
import { CORRUPT, ICE, VIOLET, kaelen, lira, soren, vane } from './kit';

export const episode16: Episode = {
  id: 'arc3-ep16',
  number: 16,
  title: { tl: 'Ang Halimaw na May Pakpak na Pilak', en: 'The Beast with Silver Wings' },
  synopsis: {
    tl: 'Isang tulay ng yelo sa ibabaw ng bagyo. Isang bisig na ninakaw sa awit ng bata. At isang lalaking sampung taon nang may utang na buhay.',
    en: 'A bridge of ice above a blizzard. An arm stolen out of a child\'s song. And a man who has owed a life for ten years.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Huling Ningas ng Karimlan', en: 'The Last Ember of the Dark', baybayin: 'ᜃᜇᜒᜋ᜔ᜎᜈ᜔' },
  scenes: [
    {
      id: 'tulay-ng-yelo',
      title: { tl: 'Ang Tulay ng Yelo', en: 'The Causeway of Ice' },
      card: { tl: 'Ang Daan sa Ibabaw ng Bagyo', en: 'The Road Above the Storm', baybayin: 'ᜊᜄ᜔ᜌᜓ' },
      backdrop: { id: 'spire_glacier_causeway' },
      ambience: 'storm',
      ambient: ['motes'],
      light: { rim: ICE, side: 1, brightness: 0.92 },
      beats: staged('spire_glacier_causeway', [
        // 1. Three small people on a very long bridge, and one large one.
        {
          duration: 5600, wind: 0.002, ...lens('wide_establishing', 800, { view: 0, y: 470, zoom: 1.16, to: { y: 440, zoom: 1.0 }, ease: 'inOut', sweep: [-16, 8] }),
          cast: [lira(250, { scale: 0.42, y: 842, turn: 0.7, pose: 'recoil', expression: 'shock' }), kaelen(390, { scale: 0.5, y: 850, pose: 'stance_low_guard' }), soren(520, { scale: 0.52, y: 846, pose: 'stance_low_guard' }), vane(1330, { scale: 0.6, y: 860, pose: 'idle_breathe', expression: 'cold', keys: [{ at: 600, x: 1140, dur: 4600, ease: 'linear', move: 'walk' }] })],
          cues: [cue(300, 'thunder', undefined, { flash: 'white', gain: 0.8 }), ...[1500, 2600, 3700, 4800].map((at) => cue(at, 'step', undefined, { gain: 0.6, shake: 0.12 }))],
        },
        // 2. Treason, spoken of the way one speaks of a stain.
        {
          duration: 7400, wind: 0.002, ...lens('over_shoulder_left', 900, { view: 14, y: 350, zoom: 1.12, to: { zoom: 1.24 } }),
          cast: [shoulder('soren', 'left'), vane(1010, { pose: 'crossB', expression: 'smirk', turn: -0.6 })],
          line: say('a3e16_s01_vane_01', 'vane', 'open_sky', 'Amused. A master naming the price he paid for a dog that bit him.', 'Soren. Pinulot kita sa abo, binihisan ng puti, at ito ang isinukli mo sa Orden?', 'Soren. I lifted you out of the ash and dressed you in white, and this is how you repay the Order?', { at: 700 }),
          cues: [cue(400, 'thunder', undefined, { gain: 0.5 })],
        },
        // 3. He shows them the arm. Even his glaive leans towards it.
        {
          duration: 8200, wind: 0.0016, ambience: 'dread', ...lens('low_angle_hero', 860, { view: -8, y: 380, zoom: 1.06, to: { y: 350, zoom: 1.3 }, ease: 'inOut' }), light: { rim: VIOLET, side: 1, brightness: 0.96 },
          cast: [vane(860, { pose: 'idle_breathe', expression: 'cold', turn: -0.3, keys: [{ at: 900, pose: 'reachUp', dur: 900, ease: 'inOut' }, { at: 2600, expression: 'smirk', graft: 1.12, dur: 500, ease: 'over' }, { at: 3600, graft: 0.95, dur: 700 }] })],
          line: say('a3e16_s01_vane_02', 'vane', 'open_sky', 'Raising it into the lightning like a chalice. He is moved by his own arm.', 'Masdan ninyo. Isang patak lamang ng Koro niya, at yumuyuko na ang bakal at ang laman ng halimaw sa aking kalooban.', 'Behold. A single drop of her Choir, and steel and beast-flesh alike bow to my will.', { at: 1900 }),
          cues: [cue(1500, ['choir', 'hum'], [{ type: 'drain', at: 'vane.hand', dur: 6000, color: CORRUPT, amount: 0.9 }]), cue(2600, 'crackle', { type: 'shards', at: [860, 260], amount: 0.7, color: '226,236,255' }, { shake: 'light' }), cue(5200, 'thunder', undefined, { flash: 'white', gain: 0.8 })],
        },
        // 4. Behind the ice. He does not look at her, because then he would not be able to turn round.
        {
          duration: 6800, wind: 0.0014, ...lens('medium_two_shot', 760, { view: 70, y: 430, zoom: 1.34, to: { zoom: 1.46 } }),
          cast: [lira(620, { turn: 0.7, expression: 'shock', pose: 'recoil', keys: [{ at: 0, x: 560, dur: 700, ease: 'out' }, { at: 1500, pose: 'reach', expression: 'sad', dur: 600 }] }), kaelen(850, { turn: -0.7, pose: 'reach', expression: 'cold', keys: [{ at: 3800, turn: 0.8, pose: 'stance_low_guard', expression: 'angry', dur: 500 }] })],
          line: say('a3e16_s01_kaelen_01', 'kaelen', 'open_sky', 'An older brother\'s order, low and quick and clear. The second sentence is softer than he meant it to be.', 'Dito ka lang, Lira. Ngayong gabi, ako naman ang magiging pader.', 'Stay here, Lira. Tonight, let me be the wall.', { at: 700 }),
          cues: [cue(300, 'step', { type: 'dust', at: [600, 850], amount: 0.5, color: '232,240,255' }), cue(3800, 'step')],
        },
        // 5. The same stance, learned at the same anvil.
        {
          duration: 4800, wind: 0.0022, ...lens('low_angle_hero', 760, { view: -170, y: 420, zoom: 1.24, to: { zoom: 1.1 }, dur: 3400, ease: 'inOut', sweep: [-10, 8] }),
          cast: [kaelen(560, { pose: 'idle_breathe', keys: [{ at: 1100, pose: 'stance_low_guard', dur: 260, ease: 'burst' }] }), soren(980, { pose: 'idle_breathe', keys: [{ at: 1160, pose: 'stance_low_guard', dur: 260, ease: 'burst' }] })],
          cues: [cue(1120, ['step', 'chain', 'glint'], [{ type: 'kickup', at: [560, 850], amount: 1.2, angle: 180 }, { type: 'kickup', at: [980, 850], amount: 1.2, angle: 180 }], { shake: 'light' }), cue(2600, 'heartbeat'), cue(3900, 'thunder', undefined, { gain: 0.7 })],
        },
        ...vaneOne,
      ]),
    },
  ],
};
