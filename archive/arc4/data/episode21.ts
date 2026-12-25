import type { Beat, Episode } from '../../types/episode';
import { cue } from '../moves';
import { actor, lens, say, shoulder, staged } from '../shots';
import { EMERALD, HUSH, PRISM, bark, chrome, fire, hiraya, kaelen, lakan, lira, reaper, soren, water, wind } from './kit';

const ROOT = { ...HUSH, light: { rim: EMERALD, side: 1, brightness: 1.02 } } as const satisfies Partial<Beat>;
const elder = (x: number, rest: Parameters<typeof actor>[2] = {}) => actor('amihan', x, { props: ['moonStaff'], pose: 'rest', expression: 'cold', turn: -0.6, ...rest });
/** Sword in the moss, hand on the root. */
const sworn = (x: number, rest: Parameters<typeof actor>[2] = {}) => kaelen(x, { props: ['brandLit', 'hiltRing'], pose: 'kneel', ...rest });

export const episode21: Episode = {
  id: 'arc4-ep21',
  number: 21,
  title: { tl: 'Ang Puso ng Gubat-Diwa', en: 'The Heart of Gubat-Diwa' },
  synopsis: {
    tl: 'Sa gubat na nakaaalala ng lahat, walang silbi ang pagdadahilan. Kailangang ilapag ang sandata, yumuko, at hayaang ang ugat mismo ang bumasa sa puso.',
    en: 'In a forest that remembers everything, excuses are worthless. One must lay down the blade, bow, and let the root itself read the heart.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Mga Salamin ng Silangan', en: 'Mirrors of the East', baybayin: 'ᜐᜎᜋᜒᜈ᜔' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'ang-buhay-na-gubat',
      title: { tl: 'Ang Buháy na Gubat', en: 'The Living Forest' },
      card: { tl: 'Gubat-Diwa, Kaharian ng Kalikasan', en: 'Gubat-Diwa, Kingdom of Nature', baybayin: 'ᜄᜓᜊᜆ᜔' },
      backdrop: { id: 'gubat_diwa_bioluminescent_canopy' },
      ambience: 'silence',
      ambient: ['motes'],
      light: { rim: EMERALD, side: 1, brightness: 1.04 },
      rays: { kind: 'emerald', power: 1.1 },
      beats: staged('gubat_diwa_bioluminescent_canopy', [
        // 1. Down out of the mist.
        {
          duration: 8600, ...lens('wide_establishing', 800, { view: -30, y: 320, zoom: 1.16, to: { y: 450, zoom: 1.0 }, ease: 'inOut', sweep: [-22, 14] }),
          line: say('a4e21_s01_narrator_01', null, 'open_sky', 'The elder, hushed, as one speaks inside a church.', 'May gubat na mas matanda sa salitang gubat. Hindi ito lumilimot. Hindi rin ito nagsisinungaling.', 'There is a forest older than the word for forest. It does not forget. Neither does it lie.', { at: 1200 }),
          cues: [cue(300, 'choir', { type: 'petals', at: [800, 460], dur: 8200, color: '255,224,130', amount: 0.8 }, { gain: 0.35 })],
        },
        // 2. Up: six hundred feet of green light.
        {
          duration: 5800, ...lens('worm_eye_cathedral', 800, { view: 30, y: 440, zoom: 1.08, to: { y: 380, zoom: 1.0 }, ease: 'inOut' }),
          cues: [cue(500, 'drip', undefined, { gain: 0.5 }), cue(2700, 'bell', undefined, { gain: 0.25 }), cue(4300, 'drip', undefined, { gain: 0.4 })],
        },
        // 3. Seven people being very quiet on a bridge.
        {
          duration: 7000, ...lens('high_angle_overlook', 800, { view: 10, y: 480, zoom: 1.16, to: { zoom: 1.06 }, sweep: [10, -8] }),
          cast: [wind(300, { props: ['bowBack'], pose: 'rest', expression: 'shock', turn: 0.4, scale: 0.62, keys: [{ at: 0, x: 380, dur: 6800, ease: 'linear', move: 'walk' }] }), water(470, { props: [], pose: 'rest', expression: 'neutral', scale: 0.62, keys: [{ at: 0, x: 550, dur: 6800, ease: 'linear', move: 'walk' }] }), fire(630, { props: ['chakram'], pose: 'rest', expression: 'neutral', scale: 0.62, keys: [{ at: 0, x: 710, dur: 6800, ease: 'linear', move: 'walk' }] }), lakan(800, { pose: 'rest', expression: 'neutral', scale: 0.64, y: 860, keys: [{ at: 0, x: 880, dur: 6800, ease: 'linear', move: 'walk' }] }), kaelen(980, { pose: 'rest', expression: 'neutral', turn: 0.7, scale: 0.62, keys: [{ at: 0, x: 1060, dur: 6800, ease: 'linear', move: 'walk' }] }), lira(1110, { pose: 'rest', expression: 'warm', turn: 0.7, scale: 0.62, keys: [{ at: 0, x: 1190, dur: 6800, ease: 'linear', move: 'walk' }] })],
          line: say('a4e21_s01_zephyr_01', 'zephyr', 'open_sky', 'Whispering. The forest has made him behave, and he resents it slightly.', 'Ako lang ba, o tinitingnan tayo ng mga puno?', 'Is it just me, or are the trees looking at us?', { at: 1200 }),
          cues: [900, 2100, 3300, 4500, 5700].map((at) => cue(at, 'step', undefined, { gain: 0.35 })),
        },
        // 4. A firefly chooses her.
        {
          duration: 6600, ...lens('extreme_closeup', 800, { view: 50, y: 440, zoom: 1.7, to: { zoom: 1.86 } }),
          cast: [lira(800, { turn: 0.4, look: 0.4, expression: 'neutral', pose: 'offer', keys: [{ at: 1700, expression: 'warm' }] })],
          line: say('a4e21_s01_lira_01', 'lira', 'open_sky', 'Listening, head a little to one side. Delighted, not afraid.', 'Kuya, may pulso ang lupa. Kasabay ng sa akin.', 'Brother, the ground has a heartbeat. It keeps time with mine.', { at: 1300 }),
          cues: [cue(400, 'glint', { type: 'petals', at: [800, 420], dur: 5800, color: '255,226,130', amount: 0.5 }), cue(1300, 'heartbeat', undefined, { gain: 0.4 }), cue(3500, 'heartbeat', undefined, { gain: 0.4 })],
        },
        // 5. Roots, opening like a pair of doors.
        {
          duration: 6200, ...lens('low_angle_hero', 800, { view: 0, y: 440, zoom: 1.12, to: { zoom: 1.0 }, ease: 'inOut' }),
          cast: [kaelen(700, { silhouette: true, pose: 'rest', scale: 0.56, turn: 0.2 }), lira(820, { silhouette: true, pose: 'rest', scale: 0.56, turn: -0.2 })],
          cues: [cue(400, 'rumble', [{ type: 'rootlash', at: [660, 860], to: [260, 420], dur: 5200, amount: 1.6 }, { type: 'rootlash', at: [940, 860], to: [1340, 420], dur: 5200, amount: 1.6 }], { gain: 0.7, tremor: { dur: 3000, power: 0.25 } }), cue(3400, 'choir', undefined, { gain: 0.35 })],
        },
        // 6. They are being let in. That is not the same as being welcome.
        {
          duration: 6600, ...lens('medium_two_shot', 800, { view: -40, y: 370, zoom: 1.14 }),
          cast: [soren(590, { props: ['bandaged'], pose: 'rest', turn: 0.5, look: -0.6 }), lakan(960, { pose: 'rest', expression: 'neutral', turn: -0.4 })],
          line: say('a4e21_s01_lakan_01', 'lakan', 'open_sky', 'Low, respectful. A neighbour who knows the rules of this house.', 'Huwag kayong hahawak ng sandata rito. Dito, ang gubat ang unang humahatol.', 'Touch no weapon here. In this place, the forest is the first to judge.', { at: 800 }),
          cues: [cue(5400, 'crackle', undefined, { gain: 0.25 })],
        },
        // 7. HIRAYA. No sound until the spear.
        {
          duration: 2600, combat: true, ...lens('worm_eye_cathedral', 820, { view: 20, y: 330, zoom: 1.0, to: { y: 440, zoom: 1.14 }, dur: 900, ease: 'burst' }),
          cast: [kaelen(470, { pose: 'idle_breathe', expression: 'shock', turn: 0.7, keys: [{ at: 640, pose: 'evadeL', dur: 120, ease: 'burst' }] }), hiraya(1050, { y: -200, turn: -0.7, expression: 'cold', pose: 'midair_acrobatic', keys: [{ at: 0, x: 980, y: 850, dur: 600, ease: 'linear' }, { at: 600, pose: 'crouch', dur: 80 }, { at: 1050, pose: 'stance_low_guard', dur: 170, ease: 'burst' }] })],
          cues: [cue(600, 'step', [{ type: 'petals', at: [980, 700], dur: 1900, color: '138,255,180', amount: 1.4 }], { gain: 0.6, shake: 'light' }), cue(1080, ['whoosh', 'glint'], { type: 'mandala', at: [1000, 460], kingdom: 'nature', dur: 1500, amount: 0.8 })],
        },
        // 8
        {
          duration: 6600, ...lens('over_shoulder_left', 840, { view: 20, y: 360, zoom: 1.24 }),
          cast: [shoulder('kaelen', 'left', { props: ['brand', 'bagaBack'] }), hiraya(960, { pose: 'stance_low_guard', expression: 'angry', turn: -0.6 })],
          line: say('a4e21_s01_hiraya_01', 'hiraya', 'open_sky', 'Low, clear, no wasted breath. A sentry who has already picked the place she will hit.', 'Isang hakbang pa, at magiging pataba kayo ng mga ugat na ito. Sino ang nagdala ng bakal sa aking gubat?', 'One step more and you will feed these roots. Who brings iron into my forest?', { at: 500 }),
        },
        // 9. A child walks past the sword and hums.
        {
          duration: 7800, ...lens('medium_two_shot', 800, { view: -10, y: 440, zoom: 1.24, to: { zoom: 1.4 } }),
          cast: [hiraya(1050, { pose: 'stance_low_guard', expression: 'cold', turn: -0.7, keys: [{ at: 3400, pose: 'idle_breathe', expression: 'shock', dur: 1100, ease: 'inOut' }] }), lira(480, { turn: 0.7, pose: 'rest', expression: 'neutral', keys: [{ at: 300, x: 750, dur: 2300, ease: 'inOut', move: 'walk' }, { at: 2700, pose: 'sing', expression: 'closed', dur: 600 }] })],
          cues: [cue(700, 'step', undefined, { gain: 0.3 }), cue(1700, 'step', undefined, { gain: 0.3 }), cue(2800, 'lullaby', [{ type: 'ripple', at: [750, 850], dur: 4600, amount: 1 }, { type: 'petals', at: [860, 460], dur: 4800, color: '220,236,255', amount: 0.8 }]), cue(4600, 'heartbeat', undefined, { gain: 0.6 })],
        },
        // 10
        {
          duration: 7000, ...lens('extreme_closeup', 800, { view: 20, zoom: 1.9, to: { zoom: 2.05 } }),
          cast: [hiraya(800, { pose: 'idle_breathe', expression: 'shock', turn: -0.4, keys: [{ at: 3000, expression: 'neutral' }] })],
          line: say('a4e21_s01_hiraya_02', 'hiraya', 'open_sky', 'The spear forgotten in her hand. Awe, then duty closing over it.', 'Ang tinig na iyan... kinakantahan ka pabalik ng mga ugat. Halikayo. Naghihintay ang Kapulungan.', 'That voice... the roots are singing back to you. Come. The Council is waiting.', { at: 600 }),
          cues: [cue(300, 'lullaby', undefined, { gain: 0.3 })],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'ang-kapulungan',
      title: { tl: 'Ang Kapulungan ng mga Ugat', en: 'The Council of Roots' },
      card: { tl: 'Ang Kapulungan', en: 'The Council', baybayin: 'ᜂᜄᜆ᜔' },
      backdrop: { id: 'emerald_council_hollow' },
      ambience: 'silence',
      ambient: ['motes'],
      light: { rim: EMERALD, side: 1, brightness: 1.02 },
      rays: { kind: 'emerald', power: 0.9 },
      beats: staged('emerald_council_hollow', [
        // 1
        {
          duration: 7600, ...lens('wide_establishing', 800, { view: 0, y: 420, zoom: 1.14, to: { zoom: 1.0 }, ease: 'inOut' }),
          cast: [elder(1080, { scale: 0.66 }), actor('envoyNature', 1260, { scale: 0.62, pose: 'crossed', expression: 'cold', turn: -0.6 }), hiraya(930, { scale: 0.62, pose: 'rest', expression: 'neutral', turn: -0.4 }), soren(240, { props: ['bandaged'], scale: 0.62, pose: 'rest' }), fire(370, { props: ['chakram'], scale: 0.62, pose: 'rest', expression: 'neutral' }), water(490, { props: [], scale: 0.62, pose: 'rest', expression: 'neutral' }), kaelen(630, { scale: 0.62, pose: 'rest', expression: 'neutral', turn: 0.7 })],
          line: say('a4e21_s02_amihan_01', 'amihan', 'cavern', 'Very old, dry as bark, in no hurry whatsoever. Each word placed like a stone.', 'Apat na raang taon nang walang dayuhang tumapak dito. May dahilan iyon.', 'No stranger has stood here for four hundred years. There is a reason for that.', { at: 1300 }),
          cues: [cue(400, 'bell', undefined, { gain: 0.4 })],
        },
        // 2. Fire and Water, called by name.
        {
          duration: 7800, ...ROOT, ...lens('over_shoulder_right', 780, { view: 170, y: 370, zoom: 1.2 }),
          cast: [fire(560, { props: ['chakram'], pose: 'rest', expression: 'neutral', turn: 0.6 }), water(790, { props: [], pose: 'rest', expression: 'sad', turn: 0.6 }), shoulder('amihan', 'right')],
          line: say('a4e21_s02_amihan_02', 'amihan', 'cavern', 'Not raising her voice. She was told this by someone who was told by someone who saw it.', 'Apoy at Tubig. Kayo ang humawak sa mga kamay ng Panginoong Karimlan habang siya ay tinutusok ng sibat.', 'Fire and Water. It was you who held Lord Karimlan\'s hands while the spear went in.', { at: 700 }),
        },
        // 3. The two of them bow. No "but".
        {
          duration: 8200, ...ROOT, ...lens('medium_two_shot', 780, { view: 160, y: 480, zoom: 1.24, to: { zoom: 1.36 } }),
          cast: [fire(620, { props: ['chakram'], pose: 'rest', expression: 'sad', turn: 0.5, keys: [{ at: 1000, pose: 'kneel', expression: 'closed', dur: 900, ease: 'inOut' }] }), water(940, { props: [], pose: 'rest', expression: 'sad', turn: 0.4, keys: [{ at: 1500, pose: 'kneel', expression: 'closed', dur: 900, ease: 'inOut' }] })],
          line: say('a4e21_s02_tala_01', 'tala', 'cavern', 'From her knees, clearly. She has decided not to defend anybody.', 'Totoo po. Wala kaming idadahilan. Ginawa iyon ng aming mga ninuno, at kami ang nakinabang.', 'It is true. We offer no excuse. Our ancestors did it, and we are the ones who profited.', { at: 2600 }),
          cues: [cue(1900, 'step', undefined, { gain: 0.3 }), cue(2400, 'step', undefined, { gain: 0.3 })],
        },
        // 4
        {
          duration: 5600, ...ROOT, ...lens('extreme_closeup', 800, { view: 150, y: 420, zoom: 1.8 }),
          cast: [water(800, { props: [], pose: 'kneel', expression: 'closed', turn: 0.3, keys: [{ at: 2600, expression: 'sad' }] })],
          line: say('a4e21_s02_mayari_01', 'mayari', 'cavern', 'Barely above the sound of water. She knows exactly how long the ledger is.', 'Hindi kami humihingi ng kapatawaran. Humihingi kami ng pagkakataong magbayad.', 'We do not ask for forgiveness. We ask for the chance to repay.', { at: 500 }),
          cues: [cue(400, 'drip', undefined, { gain: 0.5 })],
        },
        // 5. The Elder turns to the white coat.
        {
          duration: 7200, ...ROOT, ...lens('low_angle_hero', 900, { view: 0, y: 380, zoom: 1.2, to: { zoom: 1.32 } }),
          cast: [elder(900, { pose: 'point', expression: 'angry', turn: -0.6 })],
          line: say('a4e21_s02_amihan_03', 'amihan', 'cavern', 'The first crack of anger. She buried those children herself.', 'At iyan. Ang amerikana ng Maputlang Kaliskis. Ilang batang babae ng gubat ang isinakay ninyo sa mga barko?', 'And that one. The coat of the Pale Scale. How many daughters of this forest did you load onto your ships?', { at: 600 }),
        },
        // 6. He knows the number. He says it.
        {
          duration: 7400, ...ROOT, ...lens('extreme_closeup', 800, { view: 170, zoom: 1.9, to: { zoom: 2.05 } }),
          cast: [soren(800, { props: ['bandaged'], pose: 'rest', expression: 'cold', turn: 0.4, keys: [{ at: 1500, expression: 'closed' }, { at: 2500, expression: 'sad' }] })],
          line: say('a4e21_s02_soren_01', 'soren', 'cavern', 'A figure he has never been able to put down. Flat, because if it is not flat it will not come out.', 'Labing-isa. Alam ko ang pangalan ng bawat isa.', 'Eleven. I know every one of their names.', { at: 2300 }),
          cues: [cue(900, 'heartbeat', undefined, { gain: 0.6 })],
        },
        // 7. The chains, on the moss.
        {
          duration: 6200, ...ROOT, ...lens('macro_footwork', 800, { view: 170, y: 620, zoom: 1.5, to: { zoom: 1.6 } }),
          cast: [soren(800, { props: ['bandaged'], pose: 'rest', turn: 0.4, expression: 'closed', keys: [{ at: 500, pose: 'kneel', dur: 900, ease: 'inOut' }, { at: 2399, opacity: 0, dur: 1 }] }), soren(800, { key: 'sorenBare', props: ['bandaged', 'noChains'], pose: 'kneel', turn: 0.4, expression: 'closed', opacity: 0, keys: [{ at: 2398, opacity: 1, dur: 1 }] })],
          cues: [cue(1300, 'chain', undefined, { gain: 0.6 }), cue(2400, ['chain', 'step'], { type: 'dust', at: [860, 850], amount: 0.4, color: '150,210,160' })],
        },
        // 8. And then somebody sees the arm.
        {
          duration: 3400, ambience: 'dread', light: { rim: '#ffcf6a', side: 1, brightness: 0.94 }, ...lens('dutch_combat', 900, { view: 0, y: 400, zoom: 1.16, rot: 8, to: { zoom: 1.24 }, dur: 900, ease: 'burst' }),
          cast: [actor('envoyNature', 1160, { pose: 'evadeR', expression: 'shock', turn: -0.6 }), elder(880, { pose: 'rest', expression: 'cold', keys: [{ at: 350, pose: 'recoil', expression: 'shock', dur: 170, ease: 'burst' }] })],
          cues: [cue(350, ['gong', 'crackle'], undefined, { shake: 'light', gain: 0.8 }), cue(1500, 'heartbeat')],
        },
        // 9
        {
          duration: 7000, ...ROOT, ambience: 'dread', ...lens('over_shoulder_right', 780, { view: 170, y: 380, zoom: 1.24, to: { zoom: 1.36 } }),
          cast: [sworn(700, { pose: 'idle_breathe', props: ['brandLit', 'bagaBack', 'hiltRing'], expression: 'neutral', turn: 0.6 }), shoulder('hiraya', 'right')],
          line: say('a4e21_s02_amihan_04', 'amihan', 'cavern', 'A whisper of real fear. The bedtime story has walked in.', 'Ang Marka ng Eklipse. Dinala ninyo ang anino mismo sa paanan ng Punong-Mundo!', 'The Brand of the Eclipse. You have brought the shadow itself to the foot of the World-Tree!', { at: 500 }),
          cues: [cue(300, 'crackle', { type: 'aura', at: 'kaelen.handB', dur: 6200, color: '255,206,100', amount: 0.4 })],
        },
        // 10. Lakan said not to touch a weapon. He draws it to give it away.
        {
          duration: 6600, ...ROOT, ...lens('low_angle_hero', 780, { view: 160, y: 440, zoom: 1.1, to: { zoom: 1.24 } }),
          cast: [kaelen(780, { props: ['brandLit', 'baga'], pose: 'idle_breathe', expression: 'closed', turn: 0.3, keys: [{ at: 700, pose: 'slamUp', dur: 1100, ease: 'inOut' }, { at: 2300, pose: 'slamDown', dur: 110, ease: 'burst' }, { at: 3600, pose: 'kneel', dur: 900, ease: 'inOut' }] })],
          line: say('a4e21_s02_kaelen_01', 'kaelen', 'cavern', 'Clear and quite calm. He is not pleading; he is offering to be opened.', 'Huwag ninyong paniwalaan ang salita ko. Ang gubat ang magpasya.', 'Do not take my word for it. Let the forest decide.', { at: 3300 }),
          cues: [cue(900, 'glint'), cue(2400, ['anvil', 'gong'], [{ type: 'ripple', at: [740, 850], dur: 3600, amount: 1.4 }], { shake: 'heavy', scar: { type: 'slice', at: [740, 20], size: 0.8 } })],
        },
        // 11. The root reads him. This is what is in there.
        {
          duration: 7600, ...ROOT, ...lens('extreme_closeup', 800, { view: 0, y: 440, zoom: 1.6, to: { zoom: 1.8 }, ease: 'inOut' }),
          cast: [sworn(800, { turn: 0.2, expression: 'closed' })],
          cues: [cue(300, 'hum', [{ type: 'mandala', at: [800, 520], kingdom: 'nature', dur: 7200, amount: 0.9 }, { type: 'drain', at: [800, 840], dur: 6800, color: '138,255,180', amount: 0.8 }], { gain: 0.5 }), cue(1500, 'heartbeat'), cue(3000, 'heartbeat'), cue(4500, 'heartbeat')],
        },
        // 12. A forge. An old man. A burnt thumb. A laugh.
        {
          duration: 7400, locationId: 'black_cinder_forge', ambience: 'memory', grade: 'gold', light: { rim: '#ffc27a', side: 1, brightness: 1.06 }, rays: null, ...lens('medium_two_shot', 800, { view: 50, y: 430, zoom: 1.16, to: { zoom: 1.28 }, ease: 'inOut' }),
          cast: [actor('daki', 960, { props: ['hammer'], pose: 'laugh', expression: 'warm', turn: -0.5 }), kaelen(560, { props: [], pose: 'offer', expression: 'warm', turn: 0.6 }), lira(740, { pose: 'laugh', expression: 'warm', turn: 0.3 })],
          line: say('a4e21_s02_daki_01', 'daki', 'whisper_mind', 'Remembered, close, laughing at nothing important. The best afternoon of an ordinary year.', 'Kapag mainit ang bakal, anak, huwag kang magmadali. Hayaan mong sabihin niya kung ano siya.', 'When the iron is hot, child, do not hurry it. Let it tell you what it is.', { at: 900 }),
          cues: [cue(200, 'lullaby', undefined, { gain: 0.4 }), cue(5600, 'anvil', undefined, { gain: 0.3 })],
        },
        // 13. A hum joins the heartbeat, and the sword flowers.
        {
          duration: 9000, ...ROOT, rays: { kind: 'emerald', power: 1.6 }, ...lens('low_angle_hero', 800, { view: 0, y: 490, zoom: 1.3, to: { zoom: 1.14 }, ease: 'inOut' }),
          cast: [sworn(740, { turn: 0.3, expression: 'closed', keys: [{ at: 5200, expression: 'shock' }] }), lira(960, { pose: 'kneel', turn: -0.5, expression: 'closed', keys: [{ at: 500, pose: 'sing', dur: 700 }] })],
          cues: [cue(600, 'lullaby', { type: 'ripple', at: [860, 850], dur: 7800, amount: 1.3 }), cue(3200, ['choir', 'glint'], [{ type: 'rootlash', at: [560, 870], to: [650, 600], dur: 5600, amount: 0.8 }, { type: 'rootlash', at: [1120, 870], to: [1060, 600], dur: 5600, amount: 0.8 }, { type: 'petals', at: [800, 560], dur: 5600, color: '138,255,180', amount: 1.8 }]), cue(5200, 'bell', undefined, { gain: 0.6 })],
        },
        // 14. A very old woman puts down a very old anger.
        {
          duration: 9600, ...ROOT, ...lens('extreme_closeup', 860, { view: 0, y: 260, zoom: 1.6, to: { zoom: 1.76 } }),
          cast: [elder(860, { expression: 'shock', turn: -0.4, keys: [{ at: 1500, expression: 'sad' }, { at: 5200, expression: 'warm' }] })],
          line: say('a4e21_s02_amihan_05', 'amihan', 'cavern', 'The voice breaks once, in the middle, and is allowed to. Then she is an Elder again, and kinder.', 'Apat na siglo kaming natakot sa isang halimaw. At ang dumating ay isang batang nangungulila. Buksan ang daan.', 'Four centuries we feared a monster. And what has come to us is a grieving boy. Open the way.', { at: 1200 }),
          cues: [cue(500, 'heartbeat', undefined, { gain: 0.5 }), cue(7600, 'rumble', undefined, { gain: 0.4 })],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'ang-basag-na-kisame',
      title: { tl: 'Ang Basag na Kisame', en: 'The Shattered Canopy' },
      backdrop: { id: 'gubat_diwa_bioluminescent_canopy', hushed: true },
      ambience: 'silence',
      light: { rim: PRISM, side: 1, brightness: 0.96 },
      beats: staged('gubat_diwa_bioluminescent_canopy', [
        // 1. Every firefly, at once.
        {
          duration: 4600, rays: null, ...lens('high_angle_overlook', 800, { view: 10, y: 470, zoom: 1.0, to: { zoom: 1.06 } }),
          cast: [hiraya(800, { scale: 0.6, pose: 'rest', expression: 'shock', turn: 0, keys: [{ at: 1800, look: 1, pose: 'stance_low_guard', dur: 300, ease: 'burst' }] })],
          cues: [cue(300, 'freeze', undefined, { gain: 0.6 }), cue(2900, 'heartbeat')],
        },
        // 2. She has never heard it quiet before.
        {
          duration: 5200, rays: null, ...lens('extreme_closeup', 800, { view: 20, zoom: 2.0, to: { zoom: 2.15 } }),
          cast: [hiraya(800, { pose: 'idle_breathe', expression: 'shock', turn: 0.3, look: 0.6 })],
          line: say('a4e21_s03_hiraya_01', 'hiraya', 'open_sky', 'Barely breathing. Nineteen years, and never once this silence.', 'Tumahimik ang gubat. Hindi pa ito tumatahimik kailanman.', 'The forest has gone silent. It has never been silent.', { at: 900 }),
        },
        // 3. The green sky breaks like a window.
        {
          duration: 3200, combat: true, ambience: 'dread', backdrop: { hushed: true, skylightAt: 700 }, rays: { kind: 'prism', power: 1.6 }, ...lens('worm_eye_cathedral', 800, { view: 0, y: 400, zoom: 1.12, to: { zoom: 0.98 }, dur: 1100, ease: 'burst' }),
          cues: [cue(100, 'crackle'), cue(420, 'crackle'), cue(700, ['glass', 'shatter', 'bigHit'], [...chrome(800, 160, 3), ...bark(620, 200, 1.6), ...bark(1000, 200, 1.6)], { shake: 'cataclysm', flash: 'white', tremor: { dur: 2000, power: 0.5 } })],
        },
        // 4. Three of them, coming down the light, and not one has a face.
        {
          duration: 4600, combat: true, ambience: 'dread', backdrop: { hushed: true, skylightAt: -9999 }, rays: { kind: 'prism', power: 1.8 }, ...lens('worm_eye_cathedral', 800, { view: 0, y: 420, zoom: 1.0, to: { zoom: 1.14 }, ease: 'inOut' }),
          cast: ([[430, 2, 160], [1170, 3, 320], [800, 1, 0]] as const).map(([x, n, late]) => reaper(x, n, { y: -240, scale: 0.66, pose: 'freefall', turn: 0, keys: [{ at: 200 + late, y: n === 1 ? 800 : 690, dur: 1300, ease: 'out' }, { at: 1500 + late, pose: 'rest', dur: 400 }, { at: 2900, pose: 'stance_low_guard', dur: 160, ease: 'burst' }] })),
          cues: [cue(100, ['beam', 'choir'], ([430, 800, 1170] as const).map((x) => ({ type: 'beam' as const, at: [x, -100] as [number, number], to: [x, 860] as [number, number], dur: 1700, amount: 0.9 }))), cue(2920, ['glint', 'gong'], undefined, { shake: 'heavy' })],
        },
      ]),
    },
  ],
};
