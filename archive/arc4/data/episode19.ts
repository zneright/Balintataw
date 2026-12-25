import type { Beat, Episode } from '../../types/episode';
import { act, cue, hit, move } from '../moves';
import { actor, lens, say, shoulder, staged } from '../shots';
import { FALSE_SUN, HUSH, OCHRE, crowned, fire, houndOf, kaelen, lakan, lira, prismGlass, rubble, smith, soren, water, wind } from './kit';

const GOLD = { light: { rim: OCHRE, side: 1, brightness: 1.04 } } as const satisfies Partial<Beat>;
const VIOLET = { light: { rim: FALSE_SUN, side: 1, brightness: 1 } } as const satisfies Partial<Beat>;
const SIEGE = { backdrop: { siege: true } } as const satisfies Partial<Beat>;
const DECK = { locationId: 'alapaap_golden_clouds', backdrop: { deck: true }, wind: 0.0014 } as const satisfies Partial<Beat>;

export const episode19: Episode = {
  id: 'arc4-ep19',
  number: 19,
  title: { tl: 'Ang Sugat ng Lupa-Bato', en: 'The Wound of Lupa-Bato' },
  synopsis: {
    tl: 'Isang kaharian ng gintong hagdan, at usok sa bawat baitang. Sa harap ng Pintuang-Lupa, may magkapatid na magkaharap, at isang koronang hindi sa kanya ang boses.',
    en: 'A kingdom of golden stairs, with smoke on every step. Before the Earth-Vault, a sister faces her brother, and a crown that speaks with a voice not his own.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Ang Korona ng Huwad na Araw', en: 'The Crown of the False Sun', baybayin: 'ᜃᜓᜇᜓᜈ' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'mga-gintong-hagdan',
      title: { tl: 'Ang mga Gintong Hagdan', en: 'The Golden Terraces' },
      card: { tl: 'Lupa-Bato, Kaharian ng Lupa', en: 'Lupa-Bato, Kingdom of Earth', baybayin: 'ᜎᜓᜉᜊᜆᜓ' },
      backdrop: { id: 'lupa_bato_golden_terraces' },
      ambience: 'sky',
      ambient: ['motes'],
      light: { rim: OCHRE, side: 1, brightness: 1.04 },
      rays: { kind: 'gold', power: 1.1 },
      beats: staged('lupa_bato_golden_terraces', [
        // 1. Before the smoke: what there was to lose.
        {
          duration: 9000, ...lens('wide_establishing', 800, { view: -40, y: 330, zoom: 1.2, to: { y: 450, zoom: 1.0 }, ease: 'inOut', sweep: [-26, 14] }),
          line: say('a4e19_s01_narrator_01', null, 'open_sky', 'The elder, unhurried, describing something beautiful in the past tense.', 'Isang libong taon nilang inukit ang bundok, upang maabot ng tubig ang bawat palad.', 'For a thousand years they carved the mountain, so that water might reach every open palm.', { at: 1300 }),
          cues: [cue(300, 'kulintang', undefined, { gain: 0.6 }), cue(4200, 'splash', undefined, { gain: 0.3 })],
        },
        // 2. Water falling through light.
        {
          duration: 6000, ...lens('worm_eye_cathedral', 800, { view: 60, y: 420, zoom: 1.0, to: { y: 360, zoom: 1.1 }, ease: 'inOut' }),
          cues: [cue(200, 'splash', { type: 'petals', at: [800, 460], dur: 5800, color: '255,222,150', amount: 0.6 }, { gain: 0.35 }), cue(3200, 'bell', undefined, { gain: 0.35 })],
        },
        // 3. And then the wind turns, and it smells of burning.
        {
          duration: 6200, ...SIEGE, ambience: 'dread', ...lens('high_angle_overlook', 800, { view: 24, y: 470, zoom: 1.16, to: { zoom: 1.0 }, ease: 'inOut', sweep: [12, -10] }),
          cues: [cue(300, ['rumble', 'bigHit'], undefined, { shake: 'heavy', flash: 'ember' }), cue(2100, 'bell'), cue(3300, 'bell'), cue(3900, 'bigHit', undefined, { shake: 'light', gain: 0.7 }), cue(4500, 'bell')],
        },
        // 4. A stolen skiff comes round the shoulder of the canyon.
        {
          duration: 7200, ...DECK, ...lens('medium_two_shot', 760, { view: 150, y: 420, zoom: 1.28, to: { zoom: 1.4 } }),
          cast: [wind(520, { props: ['bowBack'], pose: 'reachUp', expression: 'neutral', turn: 0.6 }), fire(960, { props: ['chakram'], pose: 'rest', expression: 'shock', turn: 0.4, keys: [{ at: 1600, pose: 'step', dur: 500 }] })],
          line: say('a4e19_s01_tala_01', 'tala', 'open_sky', 'Reading smoke the way her nurse taught her. The last words arrive before she can stop them.', 'Pulang apoy na may lila sa gilid. Apoy ng Apoy-Bayan iyan. Apoy ng... pamilya ko.', 'Red flame, violet at the edge. That is the fire of Apoy-Bayan. The fire of... my family.', { at: 700 }),
          cues: [cue(200, 'gale', undefined, { gain: 0.5 })],
        },
        // 5. Soren counts banners, because somebody should.
        {
          duration: 6600, ...DECK, ...lens('over_shoulder_right', 780, { view: 150, y: 360, zoom: 1.24 }),
          cast: [soren(640, { props: ['bandaged'], expression: 'cold', turn: 0.6, pose: 'point' }), shoulder('kaelen', 'right', { props: ['brand', 'bagaBack'] })],
          line: say('a4e19_s01_soren_01', 'soren', 'open_sky', 'A field report from a man with three cracked ribs. No fear, only arithmetic.', 'Walang hukbo. Isang tao lang ang gumawa ng lahat ng ito.', 'There is no army. One man did all of this.', { at: 700 }),
        },
        // 6. Down through the falls.
        {
          duration: 3600, combat: true, ...DECK, ambience: 'sky', ...lens('z_depth_rush', 800, { view: 160, y: 430, zoom: 1.04, rot: -7, to: { zoom: 1.12, rot: 6 }, ease: 'whip' }), wet: { from: 0, to: 0.6, at: 1500, dur: 600 },
          cast: [wind(560, { props: ['bowBack'], pose: 'reachUp', expression: 'shout', turn: 0.3 }), lira(800, { pose: 'crouch', expression: 'shock' }), kaelen(1010, { pose: 'reach', expression: 'angry', turn: -0.2 }), water(1240, { props: [], pose: 'channel', expression: 'neutral', turn: -0.5 })],
          cues: [cue(0, ['gale', 'whoosh'], { type: 'speedlines', dur: 3400, angle: -70, color: '255,240,210' }, { tremor: { dur: 3400, power: 0.5 } }), cue(1500, 'splash', [{ type: 'splash', at: [420, 860], amount: 1.4 }, { type: 'splash', at: [1240, 860], amount: 1.2 }], { shake: 'heavy' })],
        },
        // 7. The Gate. Sixty feet of promise.
        {
          duration: 6400, ...SIEGE, ...HUSH, ...lens('worm_eye_cathedral', 800, { view: 0, y: 460, zoom: 1.12, to: { y: 380, zoom: 1.0 }, ease: 'inOut' }),
          cast: [lakan(800, { scale: 0.36, y: 850, silhouette: true, pose: 'stance_low_guard', turn: 0.3 })],
          cues: [cue(500, 'hum', undefined, { gain: 0.5 }), cue(3300, 'heartbeat')],
        },
        // 8. The last man standing in front of it.
        {
          duration: 7600, ...SIEGE, ...HUSH, ...lens('low_angle_hero', 800, { view: 0, y: 385, zoom: 1.12, to: { zoom: 1.2 } }),
          cast: [lakan(800, { pose: 'kneel_exhausted', expression: 'pain', turn: 0.4, tremble: 1.4, keys: [{ at: 2600, pose: 'idle_breathe', expression: 'angry', dur: 1200 }] })],
          line: say('a4e19_s01_lakan_01', 'lakan', 'open_sky', 'Bass, out of breath, speaking to the men lying behind him. He is keeping a roll call.', 'Magpahinga na kayo, mga kapatid. Ako na ang tatayo para sa inyong lahat.', 'Rest now, my brothers. I will stand for all of you.', { at: 900 }),
          cues: [cue(2700, 'rumble', { type: 'dust', at: [800, 850], amount: 0.8, color: '230,190,120' }, { gain: 0.5 }), cue(3900, 'step', undefined, { shake: 'light' })],
        },
        // 9. The fallen, and their spears still upright.
        {
          duration: 5400, ...SIEGE, ...HUSH, grade: 'gold', ...lens('macro_footwork', 800, { view: -30, y: 700, zoom: 1.7, to: { x: 860, zoom: 1.8 }, ease: 'linear' }),
          cast: [lakan(1050, { pose: 'rest', turn: -0.5 }), actor('envoyEarth', 560, { y: 920, pose: 'fallen', expression: 'closed', turn: 0.3 })],
          cues: [cue(600, null, { type: 'dust', at: [600, 850], amount: 0.5, color: '230,190,120' }), cue(2300, 'drip'), cue(3600, 'heartbeat', undefined, { gain: 0.6 })],
        },
        // 10. And the thing he has been standing against.
        {
          duration: 6800, ...SIEGE, ...VIOLET, ambience: 'dread', ...lens('low_angle_hero', 860, { view: 176, y: 400, zoom: 1.06, to: { y: 370, zoom: 1.24 }, ease: 'inOut' }),
          cast: [crowned(860, { pose: 'idle_breathe', expression: 'cold', turn: -0.2, keys: [{ at: 0, x: 820, dur: 5200, ease: 'linear', move: 'walk' }] })],
          cues: [cue(200, 'crackle', [{ type: 'mandala', at: [840, 330], kingdom: 'falseSun', dur: 6600, amount: 0.7 }]), ...[900, 2300, 3700].map((at) => cue(at, 'step', { type: 'fire', at: 'dayaw.feet', angle: -90, dur: 700, amount: 1.4 }, { shake: 0.2 })), cue(4800, 'ignite')],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'ang-magkapatid',
      title: { tl: 'Ang Magkapatid', en: 'Brother and Sister' },
      card: { tl: 'Dugo ng Araw', en: 'Blood of the Sun', baybayin: 'ᜀᜇᜏ᜔' },
      backdrop: { id: 'lupa_bato_golden_terraces', siege: true },
      ambience: 'silence',
      ambient: ['embers', 'motes'],
      light: { rim: OCHRE, side: 1, brightness: 1 },
      beats: staged('lupa_bato_golden_terraces', [
        // 1. She does not wait for the ship to land.
        {
          duration: 2600, combat: true, ...lens('low_angle_hero', 800, { view: 10, y: 380, zoom: 1.0, to: { y: 450, zoom: 1.2 }, dur: 1100, ease: 'burst' }),
          cast: [crowned(1360, { scale: 0.92, pose: 'idle_breathe' }), lakan(300, { pose: 'stance_low_guard', expression: 'shock' }), fire(620, { y: -160, scale: 0.9, pose: 'midair_acrobatic', keys: [{ at: 0, x: 780, y: 850, dur: 620, ease: 'linear' }, { at: 620, pose: 'crouch', scale: 1, dur: 100 }, { at: 1500, pose: 'guard', dur: 400 }] })],
          cues: [cue(0, 'whoosh', { type: 'speedlines', dur: 600, angle: 70, color: '255,190,120' }), cue(620, ['bigHit', 'ignite'], [rubble(780, 846, 1.4), { type: 'wave', at: [780, 836], dur: 500, amount: 0.8 }], { shake: 'heavy', scar: { type: 'crater', at: [780, 20], size: 0.9 } })],
        },
        // 2
        {
          duration: 6200, ...lens('over_shoulder_left', 860, { view: 0, y: 360, zoom: 1.24 }),
          cast: [shoulder('tala', 'left'), crowned(980, { pose: 'rest', expression: 'smirk', turn: -0.5 })],
          line: say('a4e19_s02_dayaw_01', 'dayaw', 'open_sky', 'Delighted, brittle, too bright. He has been rehearsing this meeting with the voice in the crown.', 'Bunso. Naglakbay ka nang ganito kalayo para lang tumayo sa maling panig.', 'Little sister. You have come so far, only to stand on the wrong side.', { at: 700 }),
          cues: [cue(4200, 'crackle', undefined, { gain: 0.4 })],
        },
        // 3
        {
          duration: 5800, ...GOLD, ...lens('extreme_closeup', 800, { view: 170, zoom: 1.95 }),
          cast: [fire(800, { turn: 0.5, expression: 'shock', pose: 'idle_breathe', keys: [{ at: 2300, expression: 'sad' }] })],
          line: say('a4e19_s02_tala_01', 'tala', 'open_sky', 'Looking at the thing on his head, not at him. Soft, horrified.', 'Kuya Dayaw... ano iyang nasa noo mo? Sino ang naglagay niyan?', 'Brother Dayaw... what is that upon your brow? Who put it there?', { at: 700 }),
        },
        // 4
        {
          duration: 8600, ...VIOLET, ...lens('extreme_closeup', 800, { view: 0, y: 235, zoom: 1.75, to: { zoom: 1.95 } }),
          cast: [crowned(800, { pose: 'idle_breathe', expression: 'cold', turn: -0.4, keys: [{ at: 4600, expression: 'angry', look: 0.5 }] })],
          line: say('a4e19_s02_dayaw_02', 'dayaw', 'open_sky', 'Listing charges, each one a little louder. He believes every word.', 'Tinalikuran mo ang trono para sa dugo ng Ikaanim. At kasama mo pa ang isang asong nagtaksil sa sarili niyang amo.', 'You turned from the throne for the blood of the Sixth. And you bring a dog that betrayed its own master.', { at: 600 }),
          cues: [cue(5400, 'crackle', prismGlass(800, 120, 0.3))],
        },
        // 5. The dog has heard worse from people he respected more.
        {
          duration: 5000, ...lens('medium_two_shot', 420, { view: -60, y: 400, zoom: 1.24 }),
          cast: [soren(330, { props: ['bandaged'], turn: 0.7, expression: 'cold', pose: 'rest', keys: [{ at: 1900, expression: 'closed' }, { at: 2700, expression: 'neutral' }] }), lira(560, { turn: -0.6, expression: 'sad', pose: 'reach' })],
          cues: [cue(1900, 'heartbeat', undefined, { gain: 0.6 })],
        },
        // 6
        {
          duration: 7600, ...lens('over_shoulder_right', 760, { view: 174, y: 370, zoom: 1.26 }),
          cast: [fire(640, { turn: 0.7, expression: 'sad', pose: 'offer' }), shoulder('dayaw', 'right', { props: ['falseCirclet'], y: 1390 })],
          line: say('a4e19_s02_tala_02', 'tala', 'open_sky', 'Palms open. She is trying to talk to him as she did when they were nine and thirteen.', 'Pinaglalaruan niya tayong lahat, Kuya. Ang Apoy-Bayan. Ang Maputlang Kaliskis. Iisa ang kamay sa likod ng digmaan.', 'He is playing all of us, Brother. Apoy-Bayan. The Pale Scale. One hand is behind both sides of the war.', { at: 700 }),
        },
        // 7. The nursery wound.
        {
          duration: 9200, ...VIOLET, ...lens('low_angle_hero', 860, { view: 6, y: 350, zoom: 1.24, to: { zoom: 1.36 } }),
          cast: [crowned(860, { pose: 'loom', turn: -0.6, expression: 'angry', keys: [{ at: 4800, expression: 'pain' }] })],
          line: say('a4e19_s02_dayaw_03', 'dayaw', 'open_sky', 'It starts as contempt and turns, against his will, into a boy outside a closed door.', 'Alam mo ba kung ilang gabi akong nakinig sa labas ng silid ni Ama? Ikaw ang laging binabanggit niya. Ikaw. Hindi ako.', 'Do you know how many nights I listened outside Father\'s door? It was always your name he spoke. Yours. Never mine.', { at: 700 }),
          cues: [cue(4800, 'heartbeat')],
        },
        // 8. She did not know. It shows.
        {
          duration: 5200, ...GOLD, ...lens('extreme_closeup', 800, { view: 170, zoom: 2.05 }),
          cast: [fire(800, { turn: 0.4, expression: 'shock', pose: 'idle_breathe', keys: [{ at: 1800, expression: 'sad' }, { at: 3400, look: -0.6 }] })],
          cues: [cue(900, 'heartbeat', undefined, { gain: 0.6 }), cue(3300, 'drip', undefined, { gain: 0.4 })],
        },
        // 9. What the crown has been telling him, in the crown's own voice.
        {
          duration: 8200, ...VIOLET, grade: 'dim', ambience: 'dread', ...lens('dutch_combat', 800, { view: 0, y: 330, zoom: 1.5, rot: 7, to: { zoom: 1.66, rot: -3 } }),
          cast: [actor('arkitekto', 1010, { silhouette: true, props: ['rings'], pose: 'loom', turn: -0.7, eyeGlow: '#f0d8ff', opacity: 0, scale: 1.1, y: 960, keys: [{ at: 700, opacity: 0.5, dur: 900 }, { at: 6900, opacity: 0, dur: 700 }] }), crowned(740, { pose: 'idle_breathe', expression: 'closed', turn: 0.2 })],
          line: say('a4e19_s02_arkitekto_01', 'arkitekto', 'whisper_mind', 'Inside his skull. Courteous, warm, genderless and very old. A lullaby made of doubt.', 'Siya ang paborito, munting araw. Ngunit ako... ikaw lamang ang pinili ko.', 'She is the favorite, little sun. But I... I chose only you.', { at: 1100 }),
          cues: [cue(300, 'choir', undefined, { gain: 0.4 }), cue(6900, 'glint')],
        },
        // 10
        {
          duration: 8000, ...lens('medium_two_shot', 820, { view: 20, y: 385, zoom: 1.16, to: { zoom: 1.24 } }),
          cast: [fire(600, { turn: 0.8, expression: 'sad', pose: 'reach', keys: [{ at: 900, x: 700, dur: 2200, ease: 'inOut', move: 'walk' }] }), crowned(1100, { pose: 'idle_breathe', expression: 'cold', turn: -0.7, keys: [{ at: 4200, expression: 'shock' }] })],
          line: say('a4e19_s02_tala_03', 'tala', 'open_sky', 'Walking towards the sword while she speaks. The last sentence is the truest thing she owns.', 'Binabanggit ako ni Ama dahil natatakot siya para sa akin. Ikaw ang ipinagmamalaki niya, Kuya. Ikaw, noon pa.', 'Father spoke of me because he feared for me. You are the one he was proud of, Brother. You, always.', { at: 700 }),
          cues: [cue(1200, 'step'), cue(2300, 'step')],
        },
        // 11. For one second he is twenty-one and nobody's weapon.
        {
          duration: 6600, ...GOLD, ...lens('extreme_closeup', 800, { view: 0, y: 235, zoom: 1.9, to: { zoom: 2.05 } }),
          cast: [crowned(800, { pose: 'idle_breathe', expression: 'shock', turn: -0.4, eyeGlow: undefined, keys: [{ at: 1500, expression: 'sad' }] })],
          line: say('a4e19_s02_dayaw_04', 'dayaw', 'open_sky', 'The brightness gone out of the voice. Small. One word, almost a question.', 'T-Tala...?', 'T-Tala...?', { at: 2300 }),
          cues: [cue(1500, 'lullaby', undefined, { gain: 0.3 }), cue(5200, 'crackle', prismGlass(800, 120, 0.4))],
        },
        // 12. The crown closes its hand.
        {
          duration: 4200, combat: true, ...VIOLET, backdrop: { siege: true, falseSun: true }, ambience: 'dread', ...lens('worm_eye_cathedral', 860, { view: 0, y: 330, zoom: 1.02, to: { zoom: 0.94 }, dur: 1200, ease: 'burst' }),
          cast: [crowned(860, { pose: 'recoil', expression: 'pain', turn: -0.3, tremble: 6, keys: [{ at: 2300, pose: 'loom', expression: 'cold', dur: 300 }] })],
          cues: [cue(100, ['glass', 'crackle', 'roar'], [{ type: 'mandala', at: [860, 260], kingdom: 'falseSun', dur: 4000, amount: 1.1 }, { type: 'aura', at: 'dayaw.head', dur: 2200, color: '230,120,255', amount: 1 }], { shake: 'cataclysm', flash: 'white', tremor: { dur: 2300, power: 0.7 } }), cue(2300, 'gong')],
        },
        // 13. So she is not standing there alone.
        {
          duration: 7200, ...lens('low_angle_hero', 640, { view: -150, y: 420, zoom: 1.1, to: { zoom: 1.2 }, sweep: [-8, 8] }),
          cast: [smith(300, { pose: 'walk_stride', expression: 'cold', keys: [{ at: 0, x: 440, dur: 1400, ease: 'linear', move: 'walk' }, { at: 1500, pose: 'stance_low_guard', dur: 260, ease: 'burst' }] }), fire(700, { pose: 'idle_breathe', expression: 'sad', keys: [{ at: 3000, pose: 'guard', expression: 'angry', dur: 500 }] }), lakan(1020, { pose: 'stance_low_guard' })],
          line: say('a4e19_s02_kaelen_01', 'kaelen', 'open_sky', 'To her, not to the enemy. Level and kind. He has lost a memory; he will not let her lose a brother.', 'Hindi mo siya kailangang labanan nang mag-isa, Tala.', 'You do not have to fight him alone, Tala.', { at: 1700 }),
          cues: [cue(500, 'step'), cue(1200, 'step'), cue(1560, 'glint')],
        },
        // 14. Two strangers agree about a wall.
        {
          duration: 7400, ...lens('over_shoulder_left', 860, { view: 40, y: 360, zoom: 1.24 }),
          cast: [shoulder('kaelen', 'left', { props: ['brand', 'baga'] }), lakan(960, { pose: 'idle_breathe', expression: 'neutral', turn: -0.6, keys: [{ at: 4300, turn: 0.7, expression: 'angry' }] })],
          line: say('a4e19_s02_lakan_01', 'lakan', 'open_sky', 'Sizing him up. Grudging, dry, deep as a well. Then the decision.', 'Dugo ng Ikaanim, sa hagdan ng aking mga ninuno. Sige. Huhusgahan kita pagkatapos ng laban.', 'Blood of the Sixth, on the steps of my ancestors. Very well. I will judge you after the battle.', { at: 700 }),
        },
        // 15. Static, and under it a sister's voice, and then only static.
        {
          duration: 5000, ...VIOLET, backdrop: { siege: true, falseSun: true }, ambience: 'dread', ...lens('extreme_closeup', 800, { view: 0, y: 225, zoom: 1.9, to: { zoom: 2.2 } }),
          cast: [crowned(800, { pose: 'idle_breathe', expression: 'cold', turn: -0.4, tremble: 2 })],
          line: say('a4e19_s02_tala_04', 'tala', 'whisper_mind', 'Shouted from very far away, through glass. We hear it as he does.', 'Kuya, pakinggan mo ako! Kuya!', 'Brother, listen to me! Brother!', { at: 500 }),
          cues: [cue(400, 'crackle'), cue(1500, 'crackle', prismGlass(800, 120, 0.5)), cue(2500, ['crackle', 'hum'], undefined, { erosion: 450 })],
        },
        // 16.
        {
          duration: 7600, ...VIOLET, backdrop: { siege: true, falseSun: true }, ambience: 'dread', ...lens('low_angle_hero', 860, { view: 0, y: 380, zoom: 1.24, to: { zoom: 1.02 }, ease: 'inOut' }),
          cast: [crowned(860, { pose: 'idle_breathe', expression: 'shout', turn: -0.3, keys: [{ at: 1400, pose: 'reachUp', dur: 500 }] })],
          line: say('a4e19_s02_dayaw_05', 'dayaw', 'open_sky', 'Full voice, cracked down the middle, two people shouting out of one throat.', 'Kung apoy ang wawasak sa nakaraan, susunugin ko ang buong bundok na ito!', 'If fire is what breaks the past, then I will burn this whole mountain down!', { at: 500 }),
          cues: [cue(1500, ['ignite', 'flare'], [{ type: 'blaze', at: 'dayaw.tip', dur: 5600, amount: 1 }, { type: 'mandala', at: [860, 300], kingdom: 'falseSun', dur: 5900, amount: 1.2 }], { shake: 'heavy', flash: 'ember', tremor: { dur: 5000, power: 0.4 } })],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'pagputok-ng-bundok',
      title: { tl: 'Ang Pagputok ng Bundok', en: 'The Mountain Breaks' },
      backdrop: { id: 'lupa_bato_golden_terraces', siege: true, falseSun: true },
      ambience: 'dread',
      ambient: ['embers'],
      light: { rim: FALSE_SUN, side: 1, brightness: 1 },
      beats: staged('lupa_bato_golden_terraces', [
        // 1. The sword goes into the kingdom.
        move('dutch_combat', 1500, { x: 860, view: 0, y: 410 }, [act(crowned(860, { expression: 'shout', turn: -0.3 }), 'slamUp', [260, 'slamDown', null, 80], [900, 'crouch', null, 200])],
          [hit(340, [800, 830], 90, { stop: 110, blade: 'dayaw.tip', style: 'solar', sfx: ['ignite', 'shatter'], mark: 'crater', markAt: 800, size: 2, vfx: [rubble(800, 820, 2.4), { type: 'wave', at: [800, 830], dur: 900, amount: 1.6 }] })]),
        // 2. A mandala the width of the cliff.
        {
          duration: 3600, ...lens('high_angle_overlook', 800, { view: 0, y: 480, zoom: 1.2, to: { zoom: 1.0 }, dur: 2400, ease: 'burst' }),
          cast: [crowned(800, { scale: 0.62, y: 760, pose: 'crouch', turn: 0 })],
          cues: [cue(0, ['gong', 'hum'], [{ type: 'mandala', at: [800, 780], kingdom: 'falseSun', flat: true, front: false, dur: 3500, amount: 2.4 }], { shake: 'heavy', tremor: { dur: 3500, power: 0.6 } }), cue(1500, 'crackle', rubble(420, 800, 1.4)), cue(2300, ['crackle', 'rumble'], rubble(1190, 800, 1.6), { scar: [{ type: 'crater', at: [420, 120], size: 1.2 }, { type: 'crater', at: [1190, 120], size: 1.2 }] })],
        },
        // 3. Out of the golden rock, one after another.
        {
          duration: 3300, combat: true, ...lens('wide_establishing', 800, { view: 0, y: 460, zoom: 1.06, to: { zoom: 1.0 }, dur: 1600 }),
          cast: [360, 820, 1270].map((x, i) => houndOf(x, i + 1, { scale: 0.62, y: 1200, beast: 'rear_up', turn: i === 0 ? 0.6 : -0.6, keys: [{ at: 200 + i * 560, y: 850, dur: 260, ease: 'burst' }, { at: 700 + i * 560, beast: 'gape', dur: 260 }, { at: 1500 + i * 400, beast: 'stalk', dur: 400 }] })),
          cues: [0, 1, 2].map((i) => cue(200 + i * 560, ['shatter', 'roar'], [rubble([360, 820, 1270][i], 830, 2.6), { type: 'fire', at: [[360, 820, 1270][i], 840], angle: -90, dur: 700, amount: 3 }, { type: 'dust', at: [[360, 820, 1270][i], 850], amount: 1.8, color: '230,190,120' }], { shake: 'heavy', scar: { type: 'crater', at: [[360, 820, 1270][i], 30], size: 1.3 } })),
        },
        // 4. Five people and three open mouths.
        {
          duration: 4600, ...lens('low_angle_hero', 800, { view: -170, y: 430, zoom: 1.0, to: { zoom: 1.12 }, sweep: [-6, 8] }),
          cast: [houndOf(1420, 1, { silhouette: true, beast: 'gape', scale: 0.9, y: 880, blur: 3 }), soren(210, { pose: 'idle_breathe', keys: [{ at: 700, pose: 'stance_low_guard', dur: 220, ease: 'burst' }] }), smith(470, { pose: 'idle_breathe', keys: [{ at: 850, pose: 'stance_low_guard', dur: 220, ease: 'burst' }] }), fire(740, { pose: 'idle_breathe', expression: 'sad', keys: [{ at: 1800, pose: 'guard', expression: 'angry', dur: 300 }] }), lakan(1030, { pose: 'idle_breathe', keys: [{ at: 1000, pose: 'stance_low_guard', dur: 220, ease: 'burst' }] })],
          cues: [cue(200, 'roar', undefined, { shake: 'light' }), cue(760, 'chain'), cue(910, 'glint'), cue(1060, 'step', undefined, { shake: 'light' }), cue(1860, 'ignite', { type: 'mandala', at: [740, 420], kingdom: 'fire', dur: 2700, amount: 0.5 }), cue(3600, 'heartbeat')],
        },
      ]),
    },
  ],
};
