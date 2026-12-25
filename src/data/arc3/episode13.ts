import type { Beat, Episode } from '../../types/episode';
import { act, cue } from '../moves';
import { lens, say, shoulder, staged } from '../shots';
import { skiffFight } from './fights/skiff';
import { ICE, VIOLET, kaelen, mayari, soren, tala, zephyr } from './kit';

const HUSH = { ambience: 'silence', wet: 1 } satisfies Partial<Beat>;
const WET = { wet: 1 } satisfies Partial<Beat>;
const thunder = (at: number, gain = 0.7) => cue(at, 'thunder', undefined, { flash: 'white', gain });
/** Before tonight: the collar is still on, and nobody was ever meant to see it. */
const bound = (x: number, rest: Parameters<typeof soren>[1] = {}) => ({ ...soren(x, rest), props: ['noChains', 'collar', ...(rest.props ?? [])] as NonNullable<ReturnType<typeof soren>['props']> });

export const episode13: Episode = {
  id: 'arc3-ep13',
  number: 13,
  title: { tl: 'Kasunduan ng mga Sugatan', en: 'A Pact of the Wounded' },
  synopsis: {
    tl: 'Sa ilalim ng ulan, isang talim sa lalamunan at isang liham na nanginginig ang sulat. Pagkatapos, isang ninakaw na bangkang-langit, at tatlong pares ng pakpak na pilak sa dilim.',
    en: 'In the rain, a blade at a throat and a letter in a shaking hand. Then a stolen skiff, and three pairs of silver wings in the dark.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Ang Kuta ng Yelo at Bakal', en: 'The Fortress of Ice and Iron', baybayin: 'ᜌᜒᜎᜓ' },
  scenes: [
    {
      id: 'kasunduan-sa-ulan',
      title: { tl: 'Kasunduan sa Ulan', en: 'A Truce in the Rain' },
      card: { tl: 'Kasunduan ng mga Sugatan', en: 'A Pact of the Wounded', baybayin: 'ᜐᜓᜄᜆ᜔' },
      backdrop: { id: 'alapaap_storm_docks', flagship: true, rampAt: -9999 },
      ambience: 'rainstorm',
      ambient: ['rain'],
      light: { rim: '#a9c2ea', side: 1, brightness: 0.9 },
      beats: staged('alapaap_storm_docks', [
        // 1. The word "truce" has been said. One person on the pier did not agree to it.
        {
          duration: 5200, ...WET, ...lens('low_angle_hero', 850, { view: 8, y: 410, zoom: 1.0, to: { y: 390, zoom: 1.12 }, ease: 'inOut', sweep: [-12, 6] }),
          cast: [kaelen(430, { props: ['notes', 'bagaBack', 'letter'], expression: 'cold', pose: 'rest', turn: 0.7 }), bound(1060, { turn: -0.7, pose: 'rest', expression: 'cold' }), act(tala(1560, { props: ['chakram', 'chakramA'], turn: -0.8 }), 'DASH_LUNGE', [500, null, 1400, 260], [780, 'point', 1380, 80, { ease: 'strike' }])],
          cues: [thunder(200), cue(560, 'step'), cue(860, ['slash', 'ignite', 'glint'], [{ type: 'blaze', at: 'tala.tip', dur: 4300, amount: 0.7 }, { type: 'goldSparks', at: [1120, 330], amount: 0.8 }], { shake: 'light', punch: { by: 0.06, dur: 300 } }), cue(2400, 'steam', { type: 'steam', at: [1120, 320], amount: 0.6 }), cue(3600, 'heartbeat')],
        },
        // 2. The rain goes to steam before it reaches the edge.
        {
          duration: 6400, ...WET, ...lens('extreme_closeup', 960, { view: -34, y: 285, zoom: 1.9, to: { zoom: 2.05 } }), light: { rim: '#ff7a5a', side: 1, brightness: 0.96 },
          cast: [tala(960, { turn: -0.6, expression: 'angry', pose: 'guard' })],
          line: say('a3e13_s01_tala_01', 'tala', 'open_sky', 'Low and level, a blade at his throat. She has buried friends who trusted white coats.', 'Isang maling hininga lang, Tenyente, at mauuna pang bumagsak ang ulo mo kaysa sa ulan.', 'One wrong breath, Lieutenant, and your head will reach the ground before the rain does.', { at: 600 }),
          cues: [cue(300, 'crackle', { type: 'blaze', at: [760, 480], dur: 5800, amount: 0.6 }), thunder(4700, 0.5)],
        },
        // 3. Green wax.
        { duration: 6000, ...HUSH, insert: { id: 'wax-seal' }, cues: [cue(300, 'drip'), cue(900, ['click', 'glint'], undefined, { shake: 'light' }), cue(1300, 'scribble', undefined, { gain: 0.5 }), cue(1700, 'lullaby', undefined, { gain: 0.4 }), cue(3700, 'heartbeat')] },
        // 4. Her voice, off the paper.
        {
          duration: 9000, ...HUSH, ...lens('extreme_closeup', 700, { view: 30, zoom: 1.96, to: { zoom: 2.2 } }), light: { rim: '#ffd8a0', side: -1, brightness: 1 },
          cast: [kaelen(700, { props: ['notes', 'letter'], turn: 0.3, look: 0.3, expression: 'shock', pose: 'rest', keys: [{ at: 3600, expression: 'pain', look: -0.3 }, { at: 7000, expression: 'closed' }] })],
          line: say('a3e13_s01_lira_01', 'lira', 'whisper_mind', 'A letter read aloud by the one who wrote it, in the dark, with a shaking hand. She is trying to sound braver than her spelling.', 'Kuya, huwag kang magagalit kay Soren. Siya ang nagdadala ng kumot tuwing gabi. Kapag narinig mo akong kumanta, huwag kang makinig. Tumakbo ka papalayo.', 'Brother, do not be angry with Soren. He is the one who brings the blanket at night. If you hear me singing, do not listen. Run the other way.', { style: 'thought', at: 500 }),
          cues: [cue(200, 'lullaby', undefined, { gain: 0.4 }), cue(7000, 'heartbeat')],
        },
        // 5. He is not going to run the other way.
        {
          duration: 6200, ...WET, ...lens('medium_two_shot', 780, { view: 18, y: 390, zoom: 1.2, to: { zoom: 1.32 } }),
          cast: [kaelen(560, { props: ['notes', 'bagaBack', 'letter'], turn: 0.8, expression: 'pain', pose: 'rest', keys: [{ at: 1400, expression: 'angry', pose: 'loom', dur: 500 }] }), bound(1010, { turn: -0.8, pose: 'rest', expression: 'sad' })],
          line: say('a3e13_s01_kaelen_01', 'kaelen', 'open_sky', 'Full voice, rough with held-back anger. The question is a fair one and he hates that it is.', 'Kumot? Isang taon mo siyang nasa kamay, at kumot lang ang naibigay mo?', 'A blanket? You held her life in your hands for a year, and all you gave her was a blanket?', { at: 900 }),
          cues: [thunder(3900, 0.6)],
        },
        // 6. No defence. He opens his coat instead.
        {
          duration: 8200, ...HUSH, ...lens('low_angle_hero', 880, { view: 4, y: 270, zoom: 1.42, to: { zoom: 1.6 } }), light: { rim: '#8fd0ff', side: 1, brightness: 0.98 },
          cast: [bound(880, { turn: -0.35, pose: 'rest', expression: 'cold', keys: [{ at: 1500, pose: 'offer', dur: 600 }, { at: 3200, look: -0.5, expression: 'sad' }] })],
          line: say('a3e13_s01_soren_01', 'soren', 'open_sky', 'Not an excuse. He states what the thing on his neck does, the way one gives a weight or a length.', 'Kwelyo ng Orden. Humihigpit tuwing sumusuway ako. Labimpitong ulit akong nagtangkang ilabas siya.', 'The Order\'s collar. It tightens each time I disobey. Seventeen times I tried to take her out.', { at: 1300 }),
          cues: [cue(1200, ['hum', 'glint'], { type: 'flare', at: [880, 300], dur: 900, amount: 0.7 }), cue(4600, 'heartbeat')],
        },
        // 7. The eighteenth.
        { duration: 4200, ...HUSH, insert: { id: 'collar-rip' }, cues: [cue(260, 'click'), cue(620, ['click', 'hum']), cue(1000, 'heartbeat'), cue(1500, ['shatter', 'bigHit', 'crackle'], undefined, { shake: 'heavy', flash: 'white', hitStop: 90 }), cue(1700, 'steam'), cue(2900, 'drip')] },
        // 8. He breathes in, all the way, as if he had forgotten how far it went.
        {
          duration: 9200, ...WET, ...lens('over_shoulder_left', 900, { view: -14, y: 340, zoom: 1.3, to: { zoom: 1.44 } }),
          cast: [shoulder('kaelen', 'left'), soren(980, { props: ['noChains', 'brokenCollar', 'cipherKeys'], turn: -0.7, pose: 'cough', expression: 'pain', keys: [{ at: 700, pose: 'rest', dur: 700, expression: 'cold' }, { at: 2000, pose: 'offer', dur: 600 }] })],
          line: say('a3e13_s01_soren_02', 'soren', 'open_sky', 'Hoarse from the burn, quite steady. A man putting down his own weapon and handing over the map.', 'Mga susing-sipher ng Hilagang Kuta. Wala na akong kwelyo, wala nang Orden. Kayo na ang bahalang humatol.', 'The cipher-keys of the Northern Fortress. I have no collar now, and no Order. The judgement is yours.', { at: 1500 }),
          cues: [cue(500, 'chain', { type: 'debris', at: [900, 820], amount: 0.5, color: '210,224,246' }), cue(700, 'steam', { type: 'steam', at: [960, 290], amount: 0.5 }), cue(2100, 'glint')],
        },
        // 9. She lowers it. She does not put it away.
        {
          duration: 7600, ...WET, ...lens('dutch_combat', 820, { view: -20, y: 380, zoom: 1.22, rot: -5, to: { rot: -1, zoom: 1.3 }, ease: 'inOut' }),
          cast: [act(tala(640, { turn: 0.7 }), 'thrustR', [700, 'rest', null, 900, { ease: 'inOut', expression: 'cold' }]), mayari(960, { turn: -0.6, pose: 'rest', expression: 'sad' }), zephyr(1180, { props: ['bowBack'], turn: -0.6, pose: 'crossed', expression: 'smirk' })],
          line: say('a3e13_s01_tala_02', 'tala', 'open_sky', 'A verdict with a condition. The anger has gone somewhere useful.', 'Kung gayon, sumama kang sugatan, gaya naming lahat. Pero ako ang nasa likod mo, Soren.', 'Then come with us wounded, like the rest of us. But I will be the one walking behind you, Soren.', { at: 1300 }),
          cues: [cue(700, 'quench', { type: 'steam', at: [780, 420], amount: 0.6 }), thunder(5600, 0.5)],
        },
        // 10. Nobody told the Pale Scale that its courier was leaving.
        {
          duration: 7400, wet: 0.7, wind: -0.0016, ambience: 'storm', locationId: 'storm_skiff_clouds', backdrop: { aloft: true, rampAt: undefined, flagship: false }, light: { rim: VIOLET, side: 1, brightness: 1 },
          ...lens('wide_establishing', 800, { view: 0, y: 430, zoom: 1.34, to: { y: 470, zoom: 1.0 }, dur: 6400, ease: 'inOut', sweep: [-10, 8] }),
          cast: [],
          line: say('a3e13_s01_zephyr_01', 'zephyr', 'open_sky', 'Shouting happily over a gale from the helm of something he has stolen.', 'Kapit nang mabuti, mga kamahalan! Hindi ko pa nabasa kung paano ito pinahihinto!', 'Hold on tight, Your Highnesses! I haven\'t read the part about how it stops!', { at: 1500 }),
          cues: [cue(100, ['gale', 'whoosh'], { type: 'speedlines', dur: 1400, angle: 180, color: '200,180,255' }), thunder(700, 0.9), cue(3800, 'rumble', undefined, { shake: 'light' }), thunder(5600, 0.6)],
        },
      ]),
    },
    {
      id: 'bangkang-langit',
      title: { tl: 'Ang Ninakaw na Bangkang-Langit', en: 'The Stolen Skiff' },
      backdrop: { id: 'storm_skiff_clouds' },
      ambience: 'storm',
      light: { rim: ICE, side: 1, brightness: 0.96 },
      beats: staged('storm_skiff_clouds', skiffFight),
    },
  ],
};
