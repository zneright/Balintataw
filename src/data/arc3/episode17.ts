import type { Beat, Episode } from '../../types/episode';
import { cue } from '../moves';
import { actor, lens, say, staged } from '../shots';
import { vaneTwo } from './fights/vane2';
import { ICE, SILVER, eclipse, kaelen, lira } from './kit';

const HUSH = { ambience: 'silence', wind: 0.0002, backdrop: { spanBroken: true }, light: { rim: '#f2f6ff', side: -1, brightness: 1.04 } } as const satisfies Partial<Beat>;

export const episode17: Episode = {
  id: 'arc3-ep17',
  number: 17,
  title: { tl: 'Huling Ningas ng Karimlan', en: 'The Last Ember of the Dark' },
  synopsis: {
    tl: 'Isang awit ang humawak sa mga alaalang ninanakaw ng dilim. Sa unang pagkakataon, buo ang panday habang hawak ang eklipse.',
    en: 'A song takes hold of the memories the dark has been stealing. For the first time, the smith is whole while he holds the eclipse.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Ang Aklat na Binura ng Langit', en: 'The Book Heaven Erased', baybayin: 'ᜀᜃ᜔ᜎᜆ᜔' },
  scenes: [
    {
      id: 'kasunduan-ng-koro',
      title: { tl: 'Ang Kasunduan ng Koro at Eklipse', en: 'The Choir-Eclipse Pact' },
      card: { tl: 'Panday-Eklipse', en: 'The Eclipse Forging', baybayin: 'ᜉᜈ᜔ᜇᜌ᜔' },
      backdrop: { id: 'spire_glacier_causeway' },
      ambience: 'storm',
      ambient: ['motes'],
      light: { rim: ICE, side: 1, brightness: 0.96 },
      beats: staged('spire_glacier_causeway', [
        // 1. Both palms, flat.
        {
          duration: 6400, ...HUSH, ...lens('over_shoulder_right', 820, { view: 170, y: 420, zoom: 1.4, to: { zoom: 1.56 } }),
          cast: [kaelen(700, { props: ['notes', 'baga', 'brandLit'], pose: 'stance_low_guard', expression: 'pain', turn: -0.4, tremble: 3 }), lira(930, { pose: 'reach', expression: 'sad', turn: -0.8, y: 836, keys: [{ at: 1500, pose: 'sing', expression: 'closed', dur: 700 }] })],
          line: say('a3e17_s01_lira_01', 'lira', 'open_sky', 'Before the song, spoken into his back. Steady as a hand on a frightened animal.', 'Ibigay mo sa akin ang mga hindi mo kayang hawakan, Kuya.', 'Give me the ones you cannot hold, Brother.', { at: 500 }),
          cues: [cue(300, 'heartbeat'), cue(2600, ['lullaby', 'choir'], [{ type: 'mandala', at: [800, 420], kingdom: 'prism', dur: 3700, amount: 0.7 }, { type: 'choir', at: 'lira.chest', dur: 3600, amount: 0.6 }])],
        },
        // 2. The void comes for its supper, and is turned away at the door.
        {
          duration: 6200, ...HUSH, grade: 'cold', ...lens('extreme_closeup', 800, { view: 0, zoom: 1.95, to: { zoom: 2.2 } }),
          cast: [kaelen(800, { props: ['notes', 'baga', 'brandLit'], pose: 'idle_breathe', expression: 'pain', turn: -0.2, keys: [{ at: 1700, expression: 'shock', dur: 200 }] })],
          line: say('a3e17_s01_kaelen_01', 'kaelen', 'whisper_mind', 'He is braced for the glass to break. It does not. Wonder, spoken clearly, afraid to scare it off.', 'Tumigil. Ang pagbasag... tumigil.', 'It stopped. The breaking... it stopped.', { style: 'thought', at: 2100 }),
          cues: [cue(500, 'freeze', undefined, { erosion: 450, shake: 'light' }), cue(1500, ['glass', 'choir'], [{ type: 'ring', at: [800, 380], amount: 1.4, color: SILVER }], { flash: 'white' }), cue(3400, 'heartbeat')],
        },
        // 3. Daki, with his face on. And underneath, the tune.
        {
          duration: 7600, ambience: 'memory', grade: 'sepia', ambient: ['embers'], wind: 0, locationId: 'black_cinder_forge', light: { rim: '#ffd9a0', side: 1, brightness: 1.06 }, ...lens('medium_two_shot', 800, { view: 50, y: 420, zoom: 1.34, to: { zoom: 1.5 } }),
          cast: [actor('daki', 940, { props: ['hammer'], pose: 'rest', expression: 'warm', turn: -0.6, keys: [{ at: 3600, pose: 'offer', dur: 900 }] }), { who: 'kaelenKid', x: 640, y: 850, pose: 'idle', expression: 'warm', turn: 0.7 }],
          line: say('a3e17_s01_daki_01', 'daki', 'forge', 'Remembered perfectly: gravel, coal dust, and a smile he would deny. Slow.', 'Huwag kang matakot sa dilim, anak. Diyan natin nakikita ang kulay ng apoy.', 'Do not fear the dark, son. That is where we see the color of the fire.', { at: 1300 }),
          cues: [cue(0, 'lullaby', undefined, { flash: 'white', gain: 0.6 }), cue(700, 'crackle', { type: 'choir', at: [800, 420], dur: 6400, amount: 0.35 })],
        },
        // 4. The blade rings.
        {
          duration: 6400, ...lens('low_angle_hero', 800, { view: 0, y: 440, zoom: 1.2, to: { y: 400, zoom: 1.04 }, ease: 'inOut' }), wind: 0.0008, light: { rim: '#ffe2a0', side: 1, brightness: 1.06 }, backdrop: { spanBroken: true, haloAt: 2400 },
          cast: [
            kaelen(800, { key: 'old', props: ['notes', 'baga', 'brandLit'], pose: 'stance_low_guard', expression: 'closed', turn: 0.2, keys: [{ at: 1500, pose: 'slashUp', dur: 700, ease: 'inOut' }, { at: 2399, opacity: 0, dur: 1 }] }),
            eclipse(800, { pose: 'slashUp', expression: 'cold', turn: 0.2, opacity: 0, keys: [{ at: 2398, opacity: 1, dur: 1 }, { at: 4300, pose: 'stance_low_guard', dur: 260, ease: 'burst', expression: 'angry' }] }),
          ],
          line: say('a3e17_s01_kaelen_02', 'kaelen', 'open_sky', 'Not a shout. A maker naming a finished thing.', 'Panday-Eklipse.', 'Eclipse Forging.', { at: 3200 }),
          cues: [cue(300, 'hum', { type: 'drain', at: 'old.tip', dur: 2000, color: SILVER, amount: 1.6 }), cue(2400, ['bell', 'gong', 'ignite'], [{ type: 'flare', at: [800, 260], dur: 700 }, { type: 'ring', at: [800, 380], amount: 2.2, color: '255,220,140' }, { type: 'goldSparks', at: 'kaelen.tip', amount: 2.4 }], { flash: 'white', shake: 'heavy' }), cue(4300, ['bell', 'step'], undefined, { shake: 'light' })],
        },
        ...vaneTwo,
      ]),
    },
  ],
};
