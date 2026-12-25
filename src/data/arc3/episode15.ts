import type { Beat, Episode } from '../../types/episode';
import { glitch } from '../arc2/kit';
import { cue } from '../moves';
import { lens, say, shoulder, staged } from '../shots';
import { loomFight } from './fights/loom';
import { executioner, kaelen, lira, silverGlass, soren } from './kit';

const hung = (rest = {}) => lira(800, { props: ['choirCuffs'], pose: 'zero_g', expression: 'closed', turn: 0, y: 560, scale: 0.5, depth: 0.7, ...rest });
const HUSH = { ambience: 'silence' } satisfies Partial<Beat>;

export const episode15: Episode = {
  id: 'arc3-ep15',
  number: 15,
  title: { tl: 'Ang Tinig sa Loob ng Kulungan', en: 'The Voice Inside the Cage' },
  synopsis: {
    tl: 'Sa pusod ng Kuta ng Puting Kaliskis, may batang nakabitin sa gitna ng mga gulong na kristal. Dalawang magkapatid sa palihan ang sumipa sa pinto.',
    en: 'At the heart of the Fortress of the Pale Scale, a girl hangs between wheels of crystal. Two brothers of one anvil kick in the door.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Ang Halimaw na May Pakpak na Pilak', en: 'The Beast with Silver Wings', baybayin: 'ᜉᜃ᜔ᜉᜃ᜔' },
  scenes: [
    {
      id: 'ang-habihan-ng-dugo',
      title: { tl: 'Ang Habihan ng Dugo', en: 'The Blood-Loom' },
      card: { tl: 'Ang Habihan ng Dugong-Pilak', en: 'The Silver Blood-Loom', baybayin: 'ᜇᜓᜄᜓ' },
      backdrop: { id: 'silver_blood_loom_chamber' },
      ambience: 'shrine',
      ambient: ['motes'],
      light: { rim: '#dfeaff', side: 1, brightness: 0.92 },
      beats: staged('silver_blood_loom_chamber', [
        // 1. The door goes.
        {
          duration: 4200, combat: true, ...lens('worm_eye_cathedral', 800, { view: 0, y: 470, zoom: 1.0, to: { y: 380, zoom: 1.16 }, dur: 3600, ease: 'inOut', sweep: [-10, 6] }),
          cast: [hung(), kaelen(560, { pose: 'kick', turn: 0.3, y: 990, scale: 0.8, keys: [{ at: 420, pose: 'dash_lean_blur', y: 900, dur: 380 }, { at: 1000, pose: 'idle_breathe', expression: 'shock', look: 0.6, dur: 500 }] }), soren(1040, { pose: 'kick', turn: -0.3, y: 990, scale: 0.8, keys: [{ at: 420, pose: 'dash_lean_blur', y: 900, dur: 420 }, { at: 1100, pose: 'stance_low_guard', dur: 500 }] })],
          cues: [cue(120, ['door', 'bigHit'], [{ type: 'dust', at: [800, 850], amount: 2 }, { type: 'debris', at: [800, 780], amount: 1.4 }], { shake: 'heavy', flash: 'white' }), cue(1500, 'hum'), cue(2500, 'choir', undefined, { gain: 0.5 })],
        },
        // 2. What the threads are made of.
        {
          duration: 5200, ...HUSH, ...lens('low_angle_hero', 800, { view: 0, y: 300, zoom: 1.5, to: { y: 330, zoom: 1.8 }, ease: 'inOut' }),
          cast: [hung({ scale: 0.72, y: 640 })],
          line: say('a3e15_s01_soren_01', 'soren', 'cavern', 'A report, because a report is all he can manage. The last three words cost him.', 'Hinahabi nila ang tinig niya. Hibla sa hibla, habang natutulog siya.', 'They are weaving her voice. Thread by thread, while she sleeps.', { at: 900 }),
          cues: [cue(300, 'choir', { type: 'choir', at: [800, 420], dur: 4600, amount: 0.7 }, { gain: 0.4 })],
        },
        // 3. He knows her face. He reaches for the laugh and there is nothing in the drawer.
        {
          duration: 6400, ...HUSH, ...lens('extreme_closeup', 800, { view: 170, zoom: 2.0 }),
          cast: [kaelen(800, { pose: 'idle_breathe', turn: 0.3, look: 0.4, expression: 'shock', keys: [{ at: 2300, expression: 'cold' }] })],
          line: say('a3e15_s01_kaelen_01', 'kaelen', 'whisper_mind', 'Clear, level, appalled at how level it is. He is reporting a hole in himself.', 'Kapatid ko siya. Nakasulat sa braso ko. Bakit wala akong maramdaman?', 'She is my sister. It is written on my arm. Why do I feel nothing?', { style: 'thought', at: 1300 }),
          cues: [glitch(500), cue(3600, 'heartbeat')],
        },
        // 4. Through the glass.
        {
          duration: 6000, ...HUSH, ...lens('extreme_closeup', 800, { view: 0, y: 340, zoom: 1.7, to: { zoom: 2.0 } }), light: { rim: '#eaf2ff', side: 1, brightness: 1.02 },
          cast: [lira(800, { props: ['choirCuffs'], pose: 'zero_g', expression: 'closed', turn: 0, tremble: 0.6, keys: [{ at: 1500, expression: 'sad', dur: 900 }, { at: 2300, look: -0.4, dur: 700 }] })],
          line: say('a3e15_s01_lira_01', 'lira', 'cavern', 'Surfacing. She has dreamed this so often that she says it like a question she already knows the answer to.', 'K-Kuya Kaelen...?', 'B-Brother Kaelen...?', { at: 2700 }),
          cues: [cue(300, 'drip'), cue(1500, 'glint', undefined, { gain: 0.4 }), cue(2700, 'lullaby', { type: 'choir', at: [800, 420], dur: 2800, amount: 0.6 }, { gain: 0.5 })],
        },
        // 5. A voice is a thing you can be hit with.
        {
          duration: 6600, ...HUSH, ...lens('extreme_closeup', 800, { view: 176, zoom: 2.05, to: { zoom: 2.3 } }), light: { rim: '#ffcf6a', side: -1, brightness: 1.04 },
          cast: [kaelen(800, { pose: 'idle_breathe', turn: 0.2, look: 0.4, expression: 'cold', keys: [{ at: 700, expression: 'shock', dur: 200 }, { at: 2400, expression: 'pain' }, { at: 4500, expression: 'angry', dur: 300 }] })],
          line: say('a3e15_s01_kaelen_02', 'kaelen', 'cavern', 'First two words barely hold. Then the chest opens and the third is a promise, full voice.', 'Narito ako, Lira. Narito na ako!', 'I\'m here, Lira. I\'m here now!', { at: 2600 }),
          cues: [cue(300, 'lullaby', undefined, { gain: 0.5 }), cue(700, 'heartbeat', { type: 'flare', at: [800, 520], dur: 1600, amount: 0.8 }), cue(1900, 'heartbeat'), cue(4500, 'ignite', undefined, { shake: 'light' })],
        },
        // 6. The rafters have been listening.
        {
          duration: 2900, combat: true, ambience: 'dread', ...lens('worm_eye_cathedral', 800, { view: 6, y: 330, zoom: 1.12, to: { y: 380, zoom: 1.0 }, dur: 1600, ease: 'burst' }),
          cast: [shoulder('soren', 'right', { y: 1420 }), ...[330, 620, 980, 1270].map((x, i) => executioner(x, i + 1, { scale: 0.5, y: 440 + (i % 2) * 60, silhouette: true, eyeGlow: '#c08aff', pose: 'crouch', turn: x < 800 ? 0.7 : -0.7, keys: [{ at: 1900 + i * 70, pose: 'freefall', y: 1060, dur: 520, ease: 'linear' }] }))],
          line: say('a3e15_s01_soren_02', 'soren', 'cavern', 'Sharp, already moving.', 'Sa itaas!', 'Above us!', { at: 900 }),
          cues: [cue(200, 'chain'), cue(700, ['chain', 'glint'], silverGlass(800, 160, 0.6)), cue(1500, ['chain', 'whoosh'], [{ type: 'whip', at: [120, 40], to: [500, 700], dur: 700 }, { type: 'whip', at: [1480, 40], to: [1100, 700], dur: 700 }], { shake: 'heavy' })],
        },
        ...loomFight,
      ]),
    },
  ],
};
