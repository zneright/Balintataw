import type { Beat, Episode } from '../../types/episode';
import { actor, deep, lens, say, shoulder, staged } from '../shots';
import { DAWN, dayaw, glitch, kaelen, lostMemory, tala } from './kit';

const FORGE = '#ffd08a';
/** The iron light of the flagship. */
const STEEL = '#c9d8f0';
const LANTERN = '#ffb868';
const DREAM = { locationId: 'black_cinder_forge', ambience: 'memory', grade: 'sepia', ambient: ['embers'], light: { rim: FORGE, side: 1, brightness: 1.05 } } satisfies Partial<Beat>;
const BAY = { backdrop: { bay: true } } satisfies Partial<Beat>;
/** Before the linen: the burn and the Brand are bare. */
const BARE = ['brand', 'wristRibbon'] as const;
const WRAPPED = ['notes', 'wristRibbon'] as const;
const boy = (x: number, rest: Parameters<typeof kaelen>[1] = {}) => actor('kaelen', x, { props: [...BARE], ...rest });
const soren = (x: number, rest: Parameters<typeof kaelen>[1] = {}) => actor('soren', x, { props: ['noChains'], ...rest });
const vane = (x: number, rest: Parameters<typeof kaelen>[1] = {}) => actor('vane', x, { props: ['severed', 'vial'], y: 925, scale: 0.94, ...rest });
/** Lira on the table: out cold, one arm over the edge. */
const asleep = (x: number, rest: Parameters<typeof kaelen>[1] = {}) => actor('lira', x, { props: ['cuffs', 'noRibbon'], pose: 'fallen', expression: 'closed', y: 690, scale: 0.9, ...rest });
const paces = (...at: number[]) => at.map((q) => ({ at: q, sfx: 'step' as const, gain: 0.7 }));

export const episode8: Episode = {
  id: 'arc2-ep8',
  number: 8,
  title: { tl: 'Mga Guhit sa Telang Puti', en: 'Lines on White Linen' },
  synopsis: {
    tl: 'Nawawala ang boses ng isang ama, kaya isinusulat ng anak ang natitira. At sa puting barko, may nakikitang hindi na kayang ipikit ni Soren.',
    en: 'A father\'s voice slips away, so the son writes down what is left. And aboard the white ship, Soren sees something he can no longer close his eyes to.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 9', en: 'To be continued in Episode 9:' }, tl: 'Tubig na Hindi Nakakalimot', en: 'The Water That Never Forgets', baybayin: 'ᜆᜓᜊᜒᜄ᜔' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'walang-boses',
      title: { tl: 'Ang Panaginip na Walang Boses', en: 'The Dream Without a Voice' },
      backdrop: { id: 'black_cinder_forge', anvil: true },
      ambience: 'memory',
      ambient: ['embers'],
      light: { rim: FORGE, side: 1, brightness: 1.05 },
      beats: staged('black_cinder_forge', [
        {
          ...DREAM, duration: 6400, ...lens('wide_establishing', 800, { view: -14, zoom: 1.06, to: { zoom: 1.18, y: 420 } }),
          cast: [
            actor('daki', 1000, { props: ['hammer'], expression: 'warm', turn: -0.6, keys: [{ at: 1500, pose: 'hammerUp', dur: 600 }, { at: 2500, pose: 'hammerDown', dur: 140, ease: 'linear' }, { at: 3800, pose: 'rest', dur: 600 }] }),
            actor('kaelen', 580, { expression: 'warm', turn: 0.6 }),
          ],
          line: say('a2e6_s01_daki_01', 'daki', 'forge', 'Warm, patient, a lesson given a hundred times. This is the voice we are about to lose; make it dear.', 'Maso muna, anak, bago salita. Pakinggan mo ang bakal. Hindi iyan nagsisinungaling.', 'Hammer first, son, then words. Listen to the iron. It does not lie.', { at: 500 }),
          cues: [{ at: 2620, sfx: 'anvil', gain: 0.8, vfx: { type: 'sparks', at: [800, 610], amount: 0.8 } }],
        },
        {
          ...DREAM, ...lens('over_shoulder_right', 790, { view: 22 }),
          cast: [actor('kaelen', 690, { expression: 'warm', turn: 0.5, keys: [{ at: 1900, expression: 'neutral' }] }), shoulder('daki', 'right')],
          line: say('a2e6_s01_kaelen_01', 'kaelen', 'forge', 'Smiling, a little sleepy. A small request, asked without fear yet.', 'Ulitin mo nga, Tay. Hindi ko narinig.', 'Say that again, Father. I didn\'t catch it.', { at: 400 }),
        },
        // His mouth still moves. The lesson is all there. The sound is not.
        lostMemory({
          backdrop: { id: 'black_cinder_forge', anvil: false }, camera: lens('extreme_closeup', 800, { y: 225 }).camera, hold: 1700, burn: 2300, stage: { locationId: 'black_cinder_forge', cameraAngle: 'extreme_closeup', view: -14 },
          cast: [actor('daki', 800, { expression: 'warm', turn: -0.2, pose: 'idle', keys: [{ at: 350, expression: 'shout', dur: 120 }, { at: 620, expression: 'warm', dur: 120 }, { at: 900, expression: 'shout', dur: 120 }, { at: 1200, expression: 'warm', dur: 120 }, { at: 2300, expression: 'shout', dur: 120 }, { at: 2700, expression: 'warm', dur: 200 }] })],
        }),
        // Only his hands, now. They at least are perfectly clear.
        {
          ...DREAM, ambience: 'silence', duration: 3600, ...lens('macro_footwork', 960, { view: -14, y: 560, zoom: 2.1 }),
          cast: [actor('daki', 1000, { props: ['hammer'], turn: -0.6, keys: [{ at: 300, pose: 'hammerUp', dur: 700 }, { at: 1500, pose: 'hammerDown', dur: 150, ease: 'linear' }] })],
          cues: [glitch(1640), { at: 1650, vfx: { type: 'sparks', at: [800, 610], amount: 1 } }, { at: 2200, vfx: { type: 'erode', dur: 1700 } }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'mga-tala-sa-braso',
      title: { tl: 'Mga Tala sa Braso', en: 'Notes on an Arm' },
      card: { tl: 'Silid ni Tala, Bukang-liwayway', en: 'Tala\'s Quarters, Dawn', baybayin: 'ᜆᜎ' },
      backdrop: { id: 'tala_forge_quarters' },
      ambience: 'silence',
      ambient: ['motes'],
      light: { rim: DAWN, side: 1, brightness: 0.96 },
      beats: staged('tala_forge_quarters', [
        {
          duration: 4200, ...lens('medium_two_shot', 800, { view: 8, y: 400, zoom: 1.1, to: { y: 330, zoom: 1.6 }, dur: 420, ease: 'snap' }),
          cast: [boy(800, { expression: 'shock', pose: 'recoil', turn: 0.2, tremble: 2.2, keys: [{ at: 1300, pose: 'rest', dur: 900 }, { at: 2300, expression: 'pain' }] })],
          line: say('a2e6_s01_kaelen_02', 'kaelen', 'cavern', 'Woken mid-gasp. The word is a question to an empty room.', 'Tay?', 'Father?', { at: 900 }),
          cues: [{ at: 0, sfx: ['whoosh', 'heartbeat'], shake: 'light' }, { at: 2100, sfx: 'heartbeat' }],
        },
        // The room is beautiful, and there is nobody in it who sounds like home.
        {
          duration: 5200, ...lens('wide_establishing', 800, { view: 34, zoom: 1.0, to: { zoom: 1.1 }, sweep: [6, -6] }),
          cast: [boy(760, { ...deep('wide_establishing', 0.82), pose: 'kneel', expression: 'sad', turn: 0.3, look: 0.5 })],
          cues: [{ at: 900, sfx: 'gale', gain: 0.25 }, { at: 3300, sfx: 'kulintang', gain: 0.2 }],
        },
        {
          duration: 7600, ...lens('extreme_closeup', 800, { view: -12, y: 280, zoom: 2.0 }),
          cast: [boy(800, { expression: 'sad', turn: -0.2, look: -0.4 })],
          line: say('a2e6_s02_kaelen_01', 'kaelen', 'whisper_mind', 'Testing the loss like a tongue against a broken tooth. Terrible calm.', 'Naaalala ko ang bawat salita. Ang init, ang amoy ng uling. Pero ang boses niya... parang nabasa ko lang.', 'I remember every word. The heat, the smell of charcoal. But his voice... it is as if I had only read it.', { style: 'thought', at: 500 }),
        },
        // Ink, a charcoal reed, and a strip of clean linen.
        {
          duration: 4200, ...lens('high_angle_overlook', 1060, { view: -10, y: 430, zoom: 1.2, to: { zoom: 1.34 } }),
          cast: [boy(1150, { pose: 'kneel', expression: 'cold', turn: 0.4, look: 0.4, keys: [{ at: 900, pose: 'reach', dur: 600 }, { at: 2300, pose: 'channel', dur: 700 }] })],
          cues: [{ at: 1300, sfx: 'drip', gain: 0.7 }, { at: 2500, sfx: 'scribble', gain: 0.6 }],
        },
        {
          duration: 5200, insert: { id: 'memory-notes', page: 0 },
          line: say('a2e6_s02_kaelen_05', 'kaelen', 'whisper_mind', 'Reading each word aloud in his head as he writes it, steady as a man counting coins.', 'Tandang Daki. Ama. Mainit na tawa.', 'Old Daki. Father. A warm laugh.', { style: 'thought', at: 600 }),
          cues: [{ at: 500, sfx: 'scribble' }, { at: 1900, sfx: 'scribble' }],
        },
        {
          duration: 4800, insert: { id: 'memory-notes', page: 1 },
          line: say('a2e6_s02_kaelen_06', 'kaelen', 'whisper_mind', 'Softer on her name. This one is still whole.', 'Lira. Berdeng laso.', 'Lira. Green ribbon.', { style: 'thought', at: 700 }),
          cues: [{ at: 500, sfx: 'scribble' }, { at: 1900, sfx: 'scribble' }],
        },
        {
          duration: 5400, ...lens('extreme_closeup', 800, { view: 24 }),
          cast: [boy(800, { props: [...WRAPPED], expression: 'warm', turn: 0.3, look: -0.4, keys: [{ at: 3600, expression: 'sad' }] })],
          line: say('a2e6_s02_kaelen_02', 'kaelen', 'whisper_mind', 'Reading slowly as he writes, keeping his hand steady.', 'Kumukunot ang ilong ni Lira kapag tumatawa.', 'Lira\'s nose wrinkles when she laughs.', { style: 'thought', at: 500 }),
        },
        {
          duration: 5000, insert: { id: 'memory-notes', page: 2 },
          line: say('a2e6_s02_kaelen_03', 'kaelen', 'whisper_mind', 'Writing down a thing that is already gone. The voice thins on the last two words.', 'Huwag kalimutan ang boses niya.', 'Do not forget his voice.', { style: 'thought', at: 500 }),
          cues: [{ at: 500, sfx: 'scribble' }, { at: 1900, sfx: 'scribble' }, glitch(3300)],
        },
        {
          ...lens('over_shoulder_left', 820, { view: 48 }),
          cast: [tala(930, { props: [], expression: 'sad', turn: -0.6, keys: [{ at: 0, x: 900, move: 'walk', dur: 900 }] }), shoulder('kaelen', 'left')],
          line: say('a2e6_s02_tala_01', 'tala', 'cavern', 'From the doorway. She has been standing there for some time.', 'Ilan na ang nawala sa iyo?', 'How many have you lost?', { at: 500 }),
        },
        {
          ...lens('extreme_closeup', 740, { view: -20 }),
          cast: [boy(740, { props: [...WRAPPED], expression: 'sad', turn: 0.4, keys: [{ at: 2300, look: -0.5 }] })],
          line: say('a2e6_s02_kaelen_04', 'kaelen', 'cavern', 'An honest answer, almost a laugh. It frightens both of them.', 'Hindi ko alam. Iyon ang nakakatakot, Tala. Hindi ko alam kung ano ang hindi ko na alam.', 'I don\'t know. That is the frightening part, Tala. I don\'t know what I no longer know.', { at: 400 }),
        },
        {
          ...lens('medium_two_shot', 830, { view: 10 }),
          cast: [tala(980, { props: [], pose: 'offer', expression: 'warm', turn: -0.6 }), boy(660, { props: [...WRAPPED], expression: 'sad', turn: 0.6, keys: [{ at: 3400, expression: 'warm' }] })],
          line: say('a2e6_s02_tala_02', 'tala', 'cavern', 'Practical tenderness. Making an oath sound like a chore.', 'Kung gayon, ako ang magiging alaala mo. Ikuwento mo sa akin ang lahat. Simulan mo sa tawa.', 'Then I will be your memory. Tell me everything. Start with the laugh.', { at: 400 }),
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'ang-piging',
      title: { tl: 'Ang Piging ng Limang Taon', en: 'The Five-Year Banquet' },
      card: { tl: 'Ang Piging', en: 'The Banquet', baybayin: 'ᜉᜒᜄᜒᜅ᜔' },
      backdrop: { id: 'alapaap_grand_gate', banquet: true },
      ambience: 'plaza',
      ambient: ['motes'],
      light: { rim: LANTERN, side: 1, brightness: 0.98 },
      beats: staged('alapaap_grand_gate', [
        {
          duration: 6200, ...lens('wide_establishing', 800, { view: 26, y: 300, zoom: 1.24, to: { y: 440, zoom: 1.0 }, ease: 'inOut', sweep: [12, -8] }),
          cast: [dayaw(1120, { ...deep('wide_establishing', 0.62), pose: 'jeer', expression: 'smirk', turn: -0.5 }), tala(520, { ...deep('wide_establishing', 0.62), props: ['uncloaked'], turn: 0.4 }), kaelen(390, { ...deep('wide_establishing', 0.62), props: [...WRAPPED], turn: 0.4 })],
          cues: [{ at: 100, sfx: 'kulintang' }, { at: 1200, sfx: 'crowd', gain: 0.4 }],
        },
        {
          duration: 6400, ...lens('medium_two_shot', 800, { view: -22 }),
          cast: [actor('envoyEarth', 620, { turn: 0.6, expression: 'cold' }), actor('envoyNature', 960, { turn: -0.6, expression: 'neutral' })],
          line: say('a2e6_s05_envoyEarth_01', 'envoyEarth', 'open_sky', 'Low, over the rim of a cup. A man who has done the sums and dislikes them.', 'Tatlong nayon na sa hangganan ang naabo. At puting layag daw ang nakita ng mga karabana.', 'Three villages on the border are ash. And the caravans say the sails were white.', { at: 500 }),
        },
        {
          duration: 7600, ...lens('over_shoulder_left', 820, { view: -40 }),
          cast: [actor('envoyNature', 930, { turn: -0.5, expression: 'cold', keys: [{ at: 3600, look: 0.7, turn: 0.2 }] }), shoulder('envoyEarth', 'left')],
          line: say('a2e6_s05_envoyNature_01', 'envoyNature', 'open_sky', 'Dry and precise. She has already guessed the answer and wants to hear him say it.', 'Apatnapung kahon ng Bakal-Patay ang nawala sa daan. Walang nagnanakaw ng ganoon, maliban kung may balak siyang gapusin.', 'Forty crates of Null-Iron have vanished on the road. No one steals that unless they have someone in mind to chain.', { at: 400 }),
        },
        {
          duration: 5400, ...lens('extreme_closeup', 800, { view: 10 }),
          cast: [actor('envoyEarth', 800, { turn: 0.4, expression: 'neutral', keys: [{ at: 900, look: 0.7 }, { at: 2000, look: -0.6 }] })],
          line: say('a2e6_s05_envoyEarth_02', 'envoyEarth', 'open_sky', 'Barely moving his lips. Frightened of the walls.', 'Hinaan mo ang boses mo. Narito ang limang korona. Isa sa kanila ang bumili.', 'Lower your voice. All five crowns are here tonight. One of them was the buyer.', { at: 600 }),
        },
        // Two tables away, somebody is good at listening to metal.
        {
          duration: 5600, ...lens('low_angle_hero', 760, { view: 30, y: 350, zoom: 1.34 }),
          cast: [kaelen(760, { props: [...WRAPPED], expression: 'cold', turn: -0.5, look: -0.6 })],
          line: say('a2e6_s05_kaelen_01', 'kaelen', 'whisper_mind', 'Arithmetic turning into horror on the last word.', 'Apatnapung kahon. Ilang bata ang kasya roon?', 'Forty crates. How many children fit inside that?', { style: 'thought', at: 900 }),
          cues: [{ at: 3600, sfx: 'heartbeat' }],
        },
        {
          duration: 4600, ...lens('medium_two_shot', 790, { view: 34 }),
          cast: [tala(950, { props: ['uncloaked'], expression: 'warm', turn: -0.4, look: 0.6 }), kaelen(630, { props: [...WRAPPED], expression: 'cold', turn: 0.5 })],
          line: say('a2e6_s05_tala_01', 'tala', 'open_sky', 'Through a perfect court smile, teeth not moving.', 'Ngumiti ka. Pinapanood tayo ni Dayaw.', 'Smile. Dayaw is watching us.', { at: 400 }),
        },
        {
          duration: 3800, ...lens('extreme_closeup', 740, { view: 20 }),
          cast: [kaelen(740, { props: [...WRAPPED], expression: 'cold', turn: 0.3 })],
          line: say('a2e6_s05_kaelen_02', 'kaelen', 'open_sky', 'Completely sincere. His face has not changed at all.', 'Nakangiti na ako.', 'I am smiling.', { at: 700 }),
        },
        {
          duration: 3000, ...lens('low_angle_hero', 860, { view: -6, y: 390, zoom: 1.08 }),
          cast: [dayaw(860, { pose: 'crossed', expression: 'smirk', turn: -0.5, keys: [{ at: 1300, pose: 'offer', dur: 500 }] })],
          cues: [{ at: 1400, sfx: 'glint', gain: 0.4 }, { at: 1700, sfx: 'crowd', gain: 0.3 }],
        },
        // A small girl with a tray walks past, and leaves something behind.
        {
          duration: 4600, ...lens('whip_pan_dash', 640, { view: -14, y: 430, zoom: 1.2, to: { x: 860, zoom: 1.34 }, ease: 'inOut' }),
          cast: [
            tala(880, { props: ['uncloaked'], expression: 'neutral', turn: 0.6, keys: [{ at: 2300, turn: -0.5, expression: 'shock', dur: 200 }] }),
            actor('attendant', 420, { pose: 'step', expression: 'neutral', turn: 0.7, keys: [{ at: 0, x: 760, move: 'walk', dur: 1900, ease: 'linear' }, { at: 1850, pose: 'reach', dur: 160 }, { at: 2250, pose: 'step', x: 1330, move: 'walk', dur: 2300, ease: 'linear' }] }),
          ],
          cues: [{ at: 2000, sfx: 'drip', gain: 0.6 }, ...paces(500, 1000, 1500, 2700, 3200)],
        },
        {
          duration: 5200, ...lens('extreme_closeup', 800, { view: 14 }),
          cast: [tala(800, { props: ['uncloaked'], expression: 'shock', turn: -0.2, look: -0.5, keys: [{ at: 2600, expression: 'cold', look: 0.4 }] })],
          line: say('a2e6_s05_tala_02', 'tala', 'open_sky', 'Under her breath, feeling the wax with her thumb inside her sleeve.', 'Selyong perlas. Hindi sumusulat ang Bahay ng Tubig. Kahit kailan.', 'A pearl seal. The House of Water does not write letters. Ever.', { at: 600 }),
        },
        // An invitation, by water.
        {
          duration: 5800, ambience: 'silence', ...lens('over_shoulder_right', 780, { view: 52 }),
          light: { rim: '#bfe6ff', side: 1, brightness: 1 },
          cast: [kaelen(670, { props: [...WRAPPED], expression: 'shock', turn: 0.6 }), shoulder('tala', 'right')],
          line: say('a2e6_s02_mayari_01', 'mayari', 'cavern', 'Carried in a drop of water. Formal, hushed, breaking her own law by speaking.', 'Dalhin mo ang espada sa Balon ng Buwan. Bago maghatinggabi.', 'Bring the sword to the Moon-Cistern. Before midnight.', { at: 1000 }),
          cues: [{ at: 300, sfx: 'drip', vfx: { type: 'ring', at: [960, 470], amount: 0.3, color: '190,236,255' } }, { at: 600, vfx: { type: 'aura', at: [960, 520], dur: 4400, amount: 0.3, color: '120,200,255' } }, { at: 4600, sfx: 'splash', gain: 0.5, vfx: { type: 'ring', at: [960, 470], amount: 0.6, color: '190,236,255' } }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'dugo-ng-koro',
      title: { tl: 'Dugo ng Koro', en: 'Blood of the Choir' },
      card: { tl: 'Ang Punong-Barko', en: 'The Pale Scale Flagship', baybayin: 'ᜇᜓᜄᜓ' },
      backdrop: { id: 'pale_scale_flagship_brig' },
      ambience: 'brig',
      light: { rim: STEEL, side: 1, brightness: 0.92 },
      beats: staged('pale_scale_flagship_brig', [
        {
          duration: 5200, ...lens('wide_establishing', 700, { view: 70, zoom: 1.06, to: { x: 860, zoom: 1.14 } }),
          cast: [soren(480, { expression: 'cold', turn: 0.5, pose: 'step', keys: [{ at: 0, x: 900, move: 'walk', dur: 3900, ease: 'linear' }, { at: 4000, pose: 'idle', expression: 'shock', turn: 0.9 }] })],
          cues: [...paces(650, 1300, 1950, 2600, 3250), { at: 1700, sfx: 'thunder', gain: 0.6 }, { at: 4000, sfx: 'lullaby', gain: 0.35 }],
        },
        {
          duration: 5800, backdrop: { bars: true }, ...lens('high_angle_overlook', 800, { view: -16, y: 560, zoom: 1.3, to: { zoom: 1.5 } }),
          cast: [actor('lira', 800, { props: ['cuffs', 'noRibbon'], pose: 'kneel', expression: 'closed', turn: -0.2, keys: [{ at: 2600, expression: 'sad', turn: 0.4 }] })],
          line: say('a2e6_s04_lira_01', 'lira', 'cavern', 'Singing to herself has become talking to herself. Weak, but stubborn.', 'Isa pang kanta, para hindi ako makatulog. Isa pa, Kuya.', 'One more song, so I do not fall asleep. One more, Brother.', { at: 800 }),
        },
        // The lock is the Captain's own. He opens it anyway.
        {
          duration: 3200, ...lens('over_shoulder_left', 780, { view: 88, to: { zoom: 1.5 }, ease: 'inOut' }),
          cast: [shoulder('soren', 'left', { props: ['noChains'] })],
          cues: [{ at: 700, sfx: 'chain' }, { at: 1700, sfx: 'freeze', gain: 0.6 }, { at: 2300, sfx: 'door' }],
        },
        {
          duration: 5200, insert: { id: 'choir-vial' }, ambience: 'silence',
          cues: [{ at: 300, sfx: 'drip' }, { at: 1100, sfx: 'choir', gain: 0.35 }, { at: 2000, sfx: 'drip' }, { at: 3400, sfx: 'drip' }, { at: 4300, sfx: 'heartbeat' }],
        },
        {
          duration: 6400, ...BAY, ...lens('low_angle_hero', 900, { view: 0, y: 420, zoom: 1.02, to: { zoom: 1.14 } }),
          light: { rim: '#b46bff', side: 1, brightness: 0.9 },
          cast: [asleep(1010), vane(720, { expression: 'smirk', pose: 'offer', turn: 0.4 })],
          line: say('a2e6_s04_vane_01', 'vane', 'cavern', 'Murmured to the glass, a gourmet over a rare bottle.', 'Ilang patak pa ng kanta mo, bata, at tutubo na ulit ang braso ko.', 'A few more drops of your song, child, and my arm will grow again.', { at: 700 }),
          cues: [{ at: 1200, sfx: 'thunder', gain: 0.7 }, { at: 3900, sfx: 'hum', gain: 0.6, vfx: { type: 'aura', at: 'vane.chest', dur: 2200, amount: 0.7, color: '118,72,190' } }],
        },
        {
          duration: 5600, ...BAY, ...lens('over_shoulder_right', 780, { view: -34 }),
          cast: [soren(640, { expression: 'shock', turn: 0.8, keys: [{ at: 1500, expression: 'angry', x: 700, move: 'walk', dur: 400 }] }), shoulder('vane', 'right', { props: ['severed'] })],
          line: say('a2e6_s04_soren_01', 'soren', 'cavern', 'The ice voice, with something moving beneath it.', 'Kapitan. Ang utos ng Orden, panatilihin siyang buhay. Hindi patuyuin.', 'Captain. The Order\'s command was to keep her alive. Not to drain her.', { at: 700 }),
          cues: [{ at: 100, sfx: 'door' }],
        },
        {
          ...BAY, ...lens('low_angle_hero', 860, { view: 22, y: 340, zoom: 1.3 }), grade: 'crimson',
          cast: [vane(860, { expression: 'smirk', pose: 'loom', turn: -0.7 })],
          line: say('a2e6_s04_vane_02', 'vane', 'cavern', 'Kindly, which is obscene. He is telling a secret he has saved for years.', 'Akala mo ba iba ka sa kanya? Kanino sa palagay mo galing ang dugong bumuhay sa iyo noong bata ka?', 'Do you think you are different from her? Whose blood do you suppose kept you alive as a boy?', { at: 400 }),
          cues: [{ at: 1400, sfx: 'thunder', flash: 'white', gain: 0.8 }, { at: 3300, sfx: 'heartbeat' }],
        },
        {
          duration: 3600, ambience: 'silence', insert: { id: 'eyes', who: 'soren', look: [0.4, -0.5], snapAt: 1000, twitch: true },
          cues: [{ at: 1000, sfx: ['glass', 'heartbeat'], flash: 'invert', hitStop: 90 }, { at: 2400, sfx: 'heartbeat' }],
        },
        // She says it in her sleep.
        {
          duration: 5600, ...BAY, ...lens('high_angle_overlook', 1250, { view: 0, y: 610, zoom: 1.6, to: { x: 1290, zoom: 1.8 } }),
          cast: [asleep(1090, { eyeGlow: '#e8f2ff' })],
          line: say('a2e6_s04_lira_02', 'lira', 'cavern', 'She hears the dead and the lost. She says it gently, because he is the one bleeding.', 'Naririnig ko siya, Tenyente. Ang batang ikinulong mo sa loob. Umiiyak siya.', 'I can hear him, Lieutenant. The boy you locked inside. He is crying.', { at: 500 }),
          cues: [{ at: 300, sfx: 'choir', gain: 0.3 }],
        },
        // The scar tightens. Nothing else on his face is allowed to.
        {
          duration: 4600, ambience: 'silence', ...BAY, ...lens('extreme_closeup', 800, { view: -26, y: 230, zoom: 2.9, to: { zoom: 3.15 } }),
          cast: [soren(800, { expression: 'cold', turn: 0.25, tremble: 1.1, keys: [{ at: 1500, expression: 'pain', dur: 500 }, { at: 3000, expression: 'cold' }] })],
          line: say('a2e6_s04_soren_02', 'soren', 'cavern', 'A salute with nothing left behind it. Obedience has just died, and he hides the body.', 'Naiintindihan ko, Kapitan.', 'I understand, Captain.', { at: 2100 }),
          cues: [{ at: 300, sfx: 'chain', gain: 0.6 }, { at: 1500, sfx: 'thunder', gain: 0.7 }, { at: 1600, sfx: 'chain', gain: 0.4 }],
        },
        {
          duration: 7000, ...lens('medium_two_shot', 800, { view: 14, y: 400, zoom: 1.25, to: { y: 320, zoom: 1.8 }, ease: 'inOut' }),
          cast: [soren(800, { expression: 'sad', turn: -0.3, keys: [{ at: 1200, pose: 'channel', dur: 800 }, { at: 4200, expression: 'cold', turn: 0.2 }] })],
          line: say('a2e6_s04_soren_03', 'soren', 'whisper_mind', 'An oath unmade, one word at a time.', 'Siyam na taon akong naglingkod sa isang kasinungalingan. Isang gabi lang ang kailangan ko para tapusin ito.', 'Nine years I served a lie. I need only one night to end it.', { style: 'thought', at: 1000 }),
          cues: [{ at: 4300, sfx: ['glint', 'thunder'], gain: 0.6, flash: 'white' }],
        },
      ]),
    },
  ],
};
