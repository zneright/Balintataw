import type { Beat, Episode } from '../../types/episode';
import { cue } from '../moves';
import { lens, say, shoulder, staged } from '../shots';
import { armada } from './fights/armada';
import { BLOOD, HUSH, emperor, fire, hiraya, kaelen, lakan, lira, penitent, soren, water, wind } from './kit';

const DOCK = { backdrop: { serpent: true }, light: { rim: BLOOD, side: 1, brightness: 0.98 } } as const satisfies Partial<Beat>;
const PROW = { backdrop: { serpent: false, fleet: true, shipDeck: true }, light: { rim: '#ffb060', side: 1, brightness: 1.02 } } as const satisfies Partial<Beat>;

export const episode25: Episode = {
  id: 'arc4-ep25',
  number: 25,
  title: { tl: 'Ang Pagsasanib ng Limang Watawat', en: 'The Union of Five Banners' },
  synopsis: {
    tl: 'Sa ilalim ng itim na araw, limang plota ang dumating sa iisang langit. At sa harap ng lahat, isang emperador ang yuyuko sa anak ng isang panday.',
    en: 'Beneath a black sun, five fleets arrive in one sky. And before all of them, an emperor will bow his head to a blacksmith\'s son.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Pag-akyat sa Likod ng Halimaw', en: 'Ascent on the Monster\'s Back', baybayin: 'ᜀᜃ᜔ᜌᜆ᜔' },
  scenes: [
    {
      id: 'limang-watawat',
      title: { tl: 'Limang Watawat', en: 'Five Banners' },
      card: { tl: 'Sa Ilalim ng Itim na Araw', en: 'Beneath the Black Sun', baybayin: 'ᜀᜇᜏ᜔' },
      backdrop: { id: 'blood_eclipse_armada_sky' },
      ambience: 'dread',
      ambient: ['embers'],
      light: { rim: BLOOD, side: 1, brightness: 0.98 },
      rays: { kind: 'eclipse', power: 0.9 },
      beats: staged('blood_eclipse_armada_sky', [
        // 1
        {
          duration: 8200, ...DOCK, ...lens('wide_establishing', 800, { view: 0, y: 460, zoom: 1.1, to: { zoom: 1.0 }, ease: 'inOut', sweep: [-8, 8] }),
          cast: [soren(380, { silhouette: true, scale: 0.4, pose: 'rest' }), lakan(500, { silhouette: true, scale: 0.42, y: 852, pose: 'rest' }), hiraya(610, { silhouette: true, scale: 0.4, pose: 'rest' }), kaelen(730, { silhouette: true, scale: 0.42, pose: 'rest' }), lira(810, { silhouette: true, scale: 0.4, pose: 'rest' }), fire(910, { silhouette: true, scale: 0.4, pose: 'rest', props: ['chakram'] }), water(1020, { silhouette: true, scale: 0.4, pose: 'rest', props: [] }), wind(1130, { silhouette: true, scale: 0.4, pose: 'rest', props: ['bowBack'] })],
          line: say('a4e25_s01_narrator_01', null, 'open_sky', 'The elder, very quiet. Counting them.', 'Walong tao sa gilid ng mundo, at isang halimaw na kasinlaki ng gabi.', 'Eight people at the edge of the world, and a monster as large as the night.', { at: 1600 }),
          cues: [cue(300, 'rumble', undefined, { tremor: { dur: 7600, power: 0.2 } }), cue(5600, 'chain')],
        },
        // 2. Alapaap is being pulled down by its own pipes.
        {
          duration: 7200, ...DOCK, ...lens('medium_two_shot', 800, { view: 150, y: 400, zoom: 1.2, to: { zoom: 1.3 } }),
          cast: [water(600, { props: [], pose: 'reach', expression: 'shock', turn: 0.4 }), wind(980, { props: ['bowBack'], pose: 'rest', expression: 'sad', turn: -0.5 })],
          line: say('a4e25_s01_mayari_01', 'mayari', 'open_sky', 'Watching a city tilt. Precise because she is frightened.', 'Hinihila ng mga kadena ang Alapaap. Kapag bumagsak ang lungsod, kasama ang lahat ng nakatira rito.', 'The chains are dragging Alapaap down. If the city falls, everyone in it falls too.', { at: 700 }),
          cues: [cue(400, 'chain'), cue(5400, 'rumble', undefined, { shake: 'light' })],
        },
        // 3
        {
          duration: 6600, ...DOCK, ...HUSH, ...lens('extreme_closeup', 800, { view: 160, zoom: 1.85, to: { zoom: 2.0 } }),
          cast: [kaelen(800, { pose: 'idle_breathe', expression: 'cold', turn: 0.4, look: 0.4 })],
          line: say('a4e25_s01_kaelen_01', 'kaelen', 'open_sky', 'Honest arithmetic. Not despair. He is already looking for the first handhold.', 'Walo lang tayo. Pero aakyatin ko pa rin iyan.', 'There are only eight of us. I am still going to climb it.', { at: 900 }),
        },
        // 4. War-horns.
        {
          duration: 4600, ...DOCK, ...lens('low_angle_hero', 800, { view: 170, y: 410, zoom: 1.04, to: { zoom: 1.14 } }),
          cast: [lakan(420, { pose: 'rest', expression: 'neutral', turn: 0.2, keys: [{ at: 900, look: 1, turn: 0.7, expression: 'shock' }] }), fire(760, { props: ['chakram'], pose: 'rest', expression: 'neutral', turn: 0.1, keys: [{ at: 700, look: 1, turn: 0.8, expression: 'shock' }] }), hiraya(1100, { pose: 'rest', turn: 0, keys: [{ at: 1100, look: 1, turn: 0.7, expression: 'shock' }] })],
          cues: [cue(500, ['gong', 'roar'], undefined, { gain: 0.8 }), cue(1900, 'gong'), cue(3100, 'gong')],
        },
        // 5. They came.
        {
          duration: 8200, ...PROW, backdrop: { serpent: false, fleet: true, aloft: true }, ambience: 'sky', ...lens('wide_establishing', 800, { view: 0, y: 420, zoom: 1.16, to: { zoom: 1.0 }, ease: 'inOut', sweep: [16, -12] }),
          line: say('a4e25_s01_tala_01', 'tala', 'open_sky', 'Breath gone. She recognises the flagship by its mended sail.', 'Ang Armada... lahat sila. Tumupad si Kuya!', 'The Armada... all of them. My brother kept his word!', { at: 1500 }),
          cues: [cue(200, ['kulintang', 'gong']), cue(4600, 'crowd', undefined, { gain: 0.7 })],
        },
        // 6. At the prow.
        {
          duration: 6800, ...PROW, ...lens('low_angle_hero', 820, { view: 12, y: 390, zoom: 1.08, to: { zoom: 1.2 } }),
          cast: [emperor(980, { pose: 'rest', turn: -0.5, y: 880, scale: 0.94 }), penitent(660, { pose: 'point', expression: 'shout', turn: -0.6 })],
          line: say('a4e25_s01_dayaw_01', 'dayaw', 'open_sky', 'A herald\'s voice, without the herald\'s vanity.', 'Apoy-Bayan! Lulan-Tubig! Lupa-Bato! Gubat-Diwa! Mga malayang hangin! Narito kaming lahat!', 'Apoy-Bayan! Lulan-Tubig! Lupa-Bato! Gubat-Diwa! Free winds of the sky! We are all here!', { at: 500 }),
          cues: [cue(300, 'gale', undefined, { gain: 0.5 })],
        },
        // 7. The Emperor walks down his own gangplank, slowly.
        {
          duration: 7400, ...PROW, ...HUSH, ...lens('over_shoulder_right', 780, { view: 10, y: 370, zoom: 1.2, to: { zoom: 1.32 } }),
          cast: [kaelen(620, { props: ['brand', 'baga'], pose: 'rest', expression: 'cold', turn: 0.6 }), shoulder('magiting', 'right', { y: 1400 })],
          line: say('a4e25_s01_magiting_01', 'magiting', 'open_sky', 'A voice built for throne rooms, brought down to the size of one boy. He has seen the ring.', 'Ang singsing na iyan. Isa lang ang taong binigyan ko niyan. Dakila. Ang pinakamatapat kong heneral.', 'That ring. I gave it to one man only. Dakila. The truest general I ever had.', { at: 900 }),
          cues: [cue(400, 'step'), cue(5200, 'glint')],
        },
        // 8. It is not easy for him to say, and he says it to everyone.
        {
          duration: 9800, ...PROW, ...HUSH, ...lens('low_angle_hero', 800, { view: 6, y: 350, zoom: 1.2, to: { zoom: 1.32 } }),
          cast: [emperor(800, { y: 900, expression: 'cold', turn: -0.4, keys: [{ at: 4600, expression: 'sad' }] })],
          line: say('a4e25_s01_magiting_02', 'magiting', 'open_sky', 'Pitched so five fleets can hear. Every phrase costs something, and he pays.', 'Pinabayaan ko siya. Pinabayaan namin ang inyong lahi. Sa harap ng limang plota, kinikilala ko ang Ikaanim na Kaharian.', 'I abandoned him. We abandoned your people. Before five fleets, I recognize the Sixth Kingdom.', { at: 700 }),
        },
        // 9. And the crown goes down.
        {
          duration: 7200, ...PROW, ...HUSH, ...lens('medium_two_shot', 800, { view: 6, y: 440, zoom: 1.1, to: { zoom: 1.22 } }),
          cast: [kaelen(520, { props: ['brand', 'baga'], pose: 'rest', expression: 'shock', turn: 0.7, keys: [{ at: 4300, expression: 'closed' }] }), emperor(1040, { turn: -0.7, y: 870, scale: 0.94, keys: [{ at: 700, pose: 'kneel', expression: 'closed', dur: 1500, ease: 'inOut' }] }), penitent(1330, { pose: 'rest', expression: 'closed', turn: -0.7, scale: 0.92, keys: [{ at: 1500, pose: 'kneel', dur: 1200, ease: 'inOut' }] })],
          cues: [cue(2100, 'step', undefined, { gain: 0.6 }), cue(2900, 'lullaby', undefined, { gain: 0.4 }), cue(4300, 'anvil', undefined, { gain: 0.35 })],
        },
        // 10. A smith's answer.
        {
          duration: 8200, ...PROW, ...lens('extreme_closeup', 800, { view: 176, zoom: 1.85, to: { zoom: 2.05 } }),
          cast: [kaelen(800, { props: ['brand', 'baga'], pose: 'idle_breathe', expression: 'sad', turn: 0.4, keys: [{ at: 3800, expression: 'cold' }] })],
          line: say('a4e25_s01_kaelen_02', 'kaelen', 'open_sky', 'Moved, then practical. The last sentence gathers everybody up.', 'Tumayo po kayo, Mahal na Emperador. Hindi korona ang kailangan ko. Kailangan ko ng daan paakyat.', 'Please stand, Your Majesty. I do not need a crown. I need a way up.', { at: 900 }),
          cues: [cue(6900, 'gong')],
        },
        ...armada,
      ]),
    },
  ],
};
