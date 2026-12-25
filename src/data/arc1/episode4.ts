import type { Beat, Episode } from '../../types/episode';
import { kinetic } from '../combat';
import { actor, deep, lens, say, shoulder, staged } from '../shots';
import { breach, catchAndBreak, overwhelmed, rivalDuel, slamOf } from './fights/soren';

const GOLD = '#ffcf6a';
const MOON = '#b9a8ff';
const ALYA = { as: { tl: '"Alya"', en: '"Alya"' } };
const AWAKE = { props: ['bagaEclipse', 'brand', 'halo'] as ('bagaEclipse' | 'brand' | 'halo')[], eyeGlow: '#ffcf5a' };
const RUNES = { runeSteps: true, runes: 0.3 } as const satisfies Beat['backdrop'];

export const episode4: Episode = {
  id: 'arc1-ep4',
  number: 4,
  title: { tl: 'Ang Dambana ng Anim na Korona', en: 'The Shrine of Six Crowns' },
  synopsis: {
    tl: 'Anim ang mga Haring-Langit, hindi lima. At ang ikaanim ay may hawak na talim na kilalang-kilala ni Kaelen.',
    en: 'There were six Sovereigns, not five. And the sixth holds a blade that Kaelen knows by heart.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 5', en: 'To be continued in Episode 5:' }, tl: 'Ang Heneral ng Patay na Pandayan', en: 'The General of the Dead Forge', baybayin: 'ᜑᜒᜈᜒᜇᜎ᜔' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'ang-binurang-mukha',
      title: { tl: 'Ang Binurang Mukha', en: 'The Erased Face' },
      card: { tl: 'Ang Binurang Mukha', en: 'The Erased Face', baybayin: 'ᜋᜓᜃ' },
      backdrop: { id: 'eclipse_shrine_hall', runes: 0.12 },
      ambience: 'shrine',
      ambient: ['motes'],
      light: { rim: GOLD, side: 1, brightness: 0.84 },
      beats: staged('eclipse_shrine_hall', [
        {
          duration: 7000, backdrop: { runeSteps: true },
          ...lens('worm_eye_cathedral', 800, { sweep: [-34, 10], y: 240, zoom: 1.06, to: { y: 390, zoom: 1 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1010, { props: ['flame'], expression: 'shock', turn: -0.2, ...deep('worm_eye_cathedral', 0.66) }),
            actor('kaelen', 800, { props: ['bagaBack'], expression: 'neutral', turn: 0, ...deep('worm_eye_cathedral', 0.66) }),
            actor('lira', 650, { expression: 'shock', turn: 0.2, ...deep('worm_eye_cathedral', 0.66) }),
          ],
          line: say('a1e3_s01_lira_01', 'lira', 'cavern', 'Whispering because the room seems to be listening.', 'Bakit nasa kisame ang mga hagdan?', 'Why are the stairs on the ceiling?', { at: 2600 }),
          cues: [{ at: 300, sfx: 'gong', gain: 0.5 }, { at: 1700, sfx: 'drip' }, { at: 5200, sfx: 'drip' }],
        },
        {
          // Violet, then gold, under one pair of boots.
          duration: 5400, backdrop: RUNES, ambience: 'silence',
          ...lens('extreme_closeup', 520, { y: 742, zoom: 1.7, to: { x: 1010, zoom: 1.62 }, ease: 'inOut' }),
          cast: [
            actor('tala', 250, { pose: 'walk_stride', turn: 0.7, y: 838, scale: 0.95, keys: [{ at: 300, x: 640, dur: 4200, ease: 'linear', move: 'walk' }] }),
            actor('kaelen', 440, { props: ['bagaBack'], pose: 'walk_stride', turn: 0.7, keys: [{ at: 300, x: 1080, dur: 4200, ease: 'linear', move: 'walk' }, { at: 4500, pose: 'idle_breathe', dur: 400 }] }),
          ],
          cues: [600, 1450, 2300, 3150, 4000].map((at) => ({ at, sfx: ['step' as const, 'glint' as const], gain: 0.7 })),
        },
        {
          backdrop: { runes: 0.55, runeSteps: true }, ...lens('high_angle_overlook', 800, { sweep: [-14, 6], y: 470, zoom: 1.16 }),
          cast: [
            actor('tala', 1020, { expression: 'cold', turn: -0.8, look: -0.6 }),
            actor('kaelen', 600, { props: ['bagaBack'], expression: 'neutral', turn: 0.4, keys: [{ at: 1200, x: 650, dur: 700, move: 'walk' }] }),
          ],
          line: say('a1e3_s01_tala_01', 'tala', 'cavern', 'Testing a fear aloud. Slow on the second sentence.', 'Tumapak din ako sa batong ’yan. Sa iyo lang nagliliwanag ang dambana.', 'I stepped on that very same stone. The shrine lights only for you.', ALYA),
        },
        {
          duration: 8600, backdrop: { runes: 0.55 }, ...lens('wide_establishing', 420, { y: 400, zoom: 1.2, to: { x: 1130, y: 400, zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            actor('tala', 760, { props: ['flame'], pose: 'walk_stride', expression: 'cold', turn: 0.6, look: 0.2, ...deep('wide_establishing', 0.62), keys: [{ at: 0, x: 1080, dur: 6200, ease: 'linear', move: 'walk' }, { at: 6200, pose: 'idle_breathe', expression: 'shock', dur: 400 }] }),
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'walk_stride', turn: 0.6, ...deep('wide_establishing', 0.62), keys: [{ at: 0, x: 960, dur: 6200, ease: 'linear', move: 'walk' }, { at: 6200, pose: 'idle_breathe', dur: 400 }] }),
          ],
          line: say('a1e3_s01_tala_02', 'tala', 'cavern', 'Reciting a schoolroom rhyme, then the lesson falls apart under her.', 'Apoy, Tubig, Punla, Hangin, Lupa. Lima ang Haring-Langit. Lima lang ang itinuro sa amin...', 'Fire, Water, Seed, Wind, Earth. Five Sovereigns. They only ever taught us five...', { ...ALYA, at: 700 }),
          cues: [{ at: 200, sfx: 'hum', gain: 0.6 }, { at: 6300, sfx: 'gong' }],
        },
        {
          // Blade against painted blade: the same notch, the same curve.
          duration: 6000, backdrop: { runes: 0.7 }, ...lens('over_shoulder_left', 1240, { y: 330, zoom: 1.24, to: { x: 1280, zoom: 1.4 } }),
          cast: [actor('kaelen', 1010, { props: ['baga'], pose: 'offer', expression: 'shock', turn: 0.8, look: 0.5, keys: [{ at: 700, pose: 'parryR', dur: 1200 }] })],
          line: say('a1e3_s01_kaelen_01', 'kaelen', 'cavern', 'Recognition with no memory behind it. Quietly afraid.', 'Anim sila. At ang hawak ng ikaanim... ang Baga-Talim.', 'There are six. And what the sixth is holding... is Baga-Talim.', { at: 600 }),
          cues: [{ at: 0, sfx: 'heartbeat' }, { at: 1500, sfx: 'hum', vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 3600, amount: 0.5 } }, { at: 2600, sfx: 'heartbeat' }],
        },
        {
          duration: 8200, insert: { id: 'mural', sixth: true },
          line: say('a1e3_s01_tala_03', 'tala', 'cavern', 'Working it out as she speaks. Horror arrives on "magkaaway".', 'Binura ang mukha niya. Sinunog muna, saka inanod ng tubig. Magkaaway ang Apoy at Tubig, pero dito, nagkasundo sila.', 'They erased the face. Burned it first, then washed it away. Fire and Water are sworn enemies, but on this, they agreed.', ALYA),
          cues: [{ at: 1500, sfx: 'crackle', gain: 0.5 }, { at: 3200, sfx: 'drip' }],
        },
        {
          backdrop: { runes: 0.55 }, ...lens('medium_two_shot', 730, { view: 40, y: 440, sweep: [6, -4] }),
          cast: [
            actor('lira', 580, { expression: 'sad', turn: 0.7 }),
            actor('kaelen', 800, { props: ['bagaBack'], expression: 'sad', turn: 0.1, look: 0.4 }),
          ],
          line: say('a1e3_s01_lira_02', 'lira', 'cavern', 'Simple, tender. She is the only one looking at him and not at the wall.', 'Kuya... mukha siyang malungkot. Kahit wala siyang mukha.', 'Brother... they look sad. Even without a face.'),
          cues: [{ at: 2600, sfx: 'glint', gain: 0.5 }],
        },
        {
          // Trust, tested at the length of a sun-blade.
          backdrop: { runes: 0.6 }, ...lens('dutch_combat', 820, { view: 90, sweep: [-12, 6], y: 400, zoom: 1.22, rot: -8, to: { zoom: 1.32, rot: -3 } }),
          cast: [
            actor('kaelen', 610, { props: ['bagaBack'], pose: 'recoil', expression: 'shock', turn: 0.8 }),
            actor('tala', 1040, { props: ['chakram', 'chakramA'], pose: 'coil_anticipation', expression: 'cold', turn: -0.8, tremble: 0.8, keys: [{ at: 260, pose: 'thrustL', dur: 130, ease: 'snap' }] }),
          ],
          line: say('a1e3_s01_tala_10', 'tala', 'cavern', 'A lesson recited with a shaking hand. She does not want it to be true.', 'Itinuro nila sa akin: kapag nagbalik ang ikaanim, patayin bago magising.', 'They taught me this: if the sixth returns, kill him before he wakes.', { ...ALYA, at: 700 }),
          cues: [{ at: 300, sfx: ['slash', 'ignite'], shake: 'light', vfx: [{ type: 'trail', at: 'tala.hand', style: 'crimson', dur: 300 }, { type: 'fire', at: 'tala.hand', dur: 5200, amount: 0.7 }] }],
        },
        {
          backdrop: { runes: 0.6 }, ...lens('low_angle_hero', 800, { view: 100, sweep: [4, -6], y: 425, zoom: 1.2 }),
          cast: [
            actor('kaelen', 560, { props: ['bagaBack'], pose: 'reach', expression: 'shock', turn: 0.8 }),
            actor('tala', 1080, { props: ['chakram', 'chakramA'], pose: 'thrustL', expression: 'shock', turn: -0.8 }),
            actor('lira', 660, { pose: 'step', expression: 'cold', turn: 0.8, keys: [{ at: 150, x: 800, dur: 460, move: 'walk' }, { at: 600, pose: 'sing', dur: 300 }] }),
          ],
          line: say('a1e3_s01_lira_10', 'lira', 'cavern', 'A small girl in front of a burning blade. Her voice does not shake at all.', 'Kung siya ang halimaw, Ate... bakit ikaw ang may hawak na talim?', 'If he is the monster, big sister... why are you the one holding the blade?', { at: 900 }),
          cues: [{ at: 300, sfx: 'step' }, { at: 500, sfx: 'step' }, { at: 3200, sfx: 'heartbeat' }],
        },
        {
          backdrop: { runes: 0.5 }, ...lens('extreme_closeup', 1040, { view: 130, y: 290, zoom: 2 }),
          cast: [actor('tala', 1040, { props: ['chakram'], expression: 'sad', turn: -0.7, keys: [{ at: 1500, expression: 'closed' }, { at: 2300, expression: 'neutral' }] })],
          line: say('a1e3_s01_tala_11', 'tala', 'cavern', 'The fire goes out before the first word. Rueful, honest.', 'Talim lang ang ibinababa ko. Hindi pa ang pagbabantay.', 'I am only lowering the blade. Not my guard. Not yet.', { ...ALYA, at: 700 }),
          cues: [{ at: 200, sfx: 'quench', gain: 0.4 }],
        },
        {
          backdrop: { runes: 0.5 }, ...lens('medium_two_shot', 800, { view: 158, sweep: [-6, 4] }),
          cast: [
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'neutral', turn: 0.7, keys: [{ at: 1200, expression: 'warm' }] }),
            actor('lira', 800, { pose: 'idle_breathe', expression: 'warm', turn: -0.4 }),
            actor('tala', 980, { props: ['chakram'], pose: 'idle_breathe', expression: 'neutral', turn: -0.7 }),
          ],
          line: say('a1e3_s01_kaelen_10', 'kaelen', 'cavern', 'Meant. He would have done the same.', 'Sapat na ’yon. Magbantay ka. Baka ako mismo ang kailanganin mong bantayan.', 'That is enough. Keep watching. It may be me you have to watch.'),
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'ang-bitak-ni-soren',
      title: { tl: 'Ang Bitak ni Soren', en: 'Soren\'s Fracture' },
      card: { tl: 'Ang Batong Umiiyak', en: 'The Weeping Stone', baybayin: 'ᜊᜆᜓ' },
      backdrop: { id: 'eclipse_altar_sanctum', runes: 0.4 },
      ambience: 'dread',
      ambient: ['motes'],
      light: { rim: MOON, side: 1, brightness: 0.92 },
      beats: staged('eclipse_altar_sanctum', [
        {
          duration: 7400, ambience: 'shrine', ...lens('wide_establishing', 800, { sweep: [-60, 0], y: 340, zoom: 1.1, to: { y: 440, zoom: 1 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1010, { props: ['chakram'], pose: 'idle_breathe', expression: 'shock', turn: -0.3, scale: 0.8, y: 850 }),
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'idle_breathe', turn: 0.3, scale: 0.8, y: 850 }),
            actor('lira', 760, { pose: 'idle_breathe', expression: 'shock', turn: 0.2, scale: 0.8, y: 850, keys: [{ at: 2600, pose: 'walk_stride', x: 830, dur: 1600, move: 'walk' }, { at: 4200, pose: 'reach', dur: 900 }] }),
          ],
          line: say('a1e3_s02_lira_10', 'lira', 'cavern', 'Head tilted, listening to something under the silence.', 'May umiiyak. Hindi tao. ’Yung bato... pagod na pagod na siya.', 'Someone is crying. It is not a person. The stone... it is so very tired.', { at: 2900 }),
          cues: [{ at: 300, sfx: 'choir', gain: 0.35 }, { at: 1600, sfx: 'hum', gain: 0.7 }, { at: 4300, sfx: 'glint', vfx: { type: 'ring', at: 'lira.handB', amount: 0.6, color: '222,236,255' } }],
        },
        kinetic({
          duration: 2300, ...lens('high_angle_overlook', 800, { view: 14, sweep: [14, -10], y: 440, zoom: 1.04, to: { zoom: 1.16 } }),
          cast: [
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'guard', expression: 'shock', turn: 0.6, keys: [{ at: 620, pose: 'evadeL', x: 540, dur: 240, ease: 'out' }] }),
            actor('lira', 800, { pose: 'recoil', expression: 'shock', turn: -0.5, keys: [{ at: 500, x: 700, pose: 'crouch', dur: 260 }] }),
            actor('tala', 1030, { props: ['chakram'], pose: 'guard', expression: 'angry', turn: -0.6, keys: [{ at: 960, pose: 'evadeR', x: 1130, dur: 240, ease: 'out' }] }),
          ],
          cues: [{ at: 0, sfx: 'rumble' }, ...slamOf(840, 420), ...slamOf(1010, 820), ...slamOf(420, 1160), ...slamOf(1290, 1400)],
        }),
        {
          duration: 4300, ...lens('low_angle_hero', 900, { view: 30, sweep: [-12, 8], y: 300, zoom: 1.12, to: { y: 420, zoom: 1.2 }, dur: 1500, ease: 'snap' }),
          cast: [
            actor('hound', 1310, { pose: 'freefall', ...deep('low_angle_hero', 0.84), keys: [{ at: 0, dur: 1120, leap: 1 }, { at: 1120, pose: 'loom', dur: 300 }] }),
            actor('hound', 560, { key: 'houndB', pose: 'loom', turn: 0.6, ...deep('low_angle_hero', 0.84) }),
            actor('soren', 930, { props: ['chains'], y: -120, pose: 'freefall', expression: 'cold', turn: -0.6, keys: [{ at: 300, y: 850, dur: 600, ease: 'linear' }, { at: 900, pose: 'crouch', dur: 60 }, { at: 1900, pose: 'loom', dur: 700 }] }),
          ],
          cues: [
            { at: 60, sfx: ['whoosh', 'chain'], shake: 0.4 },
            { at: 900, sfx: ['bigHit', 'chain'], shake: 'heavy', kick: { angle: 90, power: 0.8 }, vfx: [{ type: 'dust', at: [930, 850], amount: 1.8 }, { type: 'kickup', at: [930, 850], amount: 2.4 }, { type: 'ring', at: [930, 840], amount: 1.2, color: '190,212,255' }], scar: { type: 'crater', at: [930, 0], size: 1.1 } },
            { at: 2100, sfx: 'chain', gain: 0.6 },
          ],
        },
        {
          ...lens('over_shoulder_left', 960, { view: 44 }),
          cast: [actor('soren', 980, { props: ['chains'], expression: 'cold', turn: -0.7 }), shoulder('kaelen', 'left', { props: ['bagaBack'] })],
          line: say('a1e3_s02_soren_01', 'soren', 'cavern', 'Tired disappointment. He truly hoped they would be gone.', 'Binigyan kita ng hanggang bukang-liwayway. Bakit dito ka pa tumakbo?', 'I gave you until dawn. Why, of all places, did you run here?'),
        },
        ...rivalDuel,
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'ang-paggising',
      title: { tl: 'Ang Paggising', en: 'The Awakening' },
      card: { tl: 'Ang Paggising', en: 'The Awakening', baybayin: 'ᜄᜒᜐᜒᜅ᜔' },
      backdrop: { id: 'eclipse_altar_sanctum', runes: 0.5 },
      ambience: 'dread',
      ambient: ['motes'],
      light: { rim: MOON, side: 1, brightness: 0.92 },
      beats: staged('eclipse_altar_sanctum', [
        ...overwhelmed,
        {
          duration: 4700, ambience: 'silence', insert: { id: 'eclipse-shard' },
          cues: [{ at: 300, sfx: 'drip' }, { at: 1000, sfx: 'drip' }, { at: 2200, sfx: ['hum', 'glint'] }, { at: 2900, sfx: ['gong', 'rumble'], shake: 0.6, tremor: { dur: 1400, power: 0.4 } }, { at: 4100, sfx: 'whoosh', gain: 0.6 }],
        },
        {
          duration: 2600, backdrop: { blackoutAt: -1 }, ambience: 'silence', ambient: [], cameraAngle: 'wide_establishing', camera: { from: { x: 800, y: 450, zoom: 1 } },
          line: say('a1e3_s03_haligi_01', 'haligi', 'whisper_mind', 'Ageless, neither man nor woman, very close to the ear. Not cruel.', 'Alaala ang kabayaran.', 'The price is memory.', { at: 700 }),
          cues: [{ at: 200, sfx: 'heartbeat' }, { at: 1500, sfx: 'heartbeat' }],
        },
        {
          duration: 6000, ambience: 'silence', insert: { id: 'memory' },
          line: say('a1e3_s03_ina_01', 'ina', 'whisper_mind', 'Half sung, half breathed over a sleeping child. Do not play the tragedy; she does not know.', 'Tulog na, munting tala. Binabantayan ka ng dilim...', 'Sleep now, little star. The dark is watching over you...', { at: 150 }),
          cues: [{ at: 0, sfx: 'lullaby' }, { at: 1500, sfx: 'glint', gain: 0.5 }, { at: 2500, sfx: 'shatter', shake: 0.3 }, { at: 3400, sfx: 'crackle', gain: 0.6 }],
        },
        {
          duration: 7200, backdrop: { blackoutAt: -1 }, ambience: 'silence', ambient: ['motes'], gravity: 0.05, light: { rim: '#ffcf5a', side: 1, brightness: 0.82 },
          ...lens('low_angle_hero', 800, { y: 260, zoom: 2, to: { y: 390, zoom: 1.06 }, ease: 'inOut' }),
          cast: [actor('kaelen', 800, { ...AWAKE, pose: 'loom', expression: 'closed', turn: 0, opacity: 0, keys: [{ at: 500, opacity: 1, dur: 1500 }, { at: 1800, y: 800, dur: 4500 }, { at: 3300, expression: 'cold' }] })],
          line: say('a1e3_s03_kaelen_01', 'kaelen', 'whisper_mind', 'Two voices on one breath: his, and something older. Utterly calm.', 'Tapos na ang araw.', 'The day is over.', { at: 4000 }),
          cues: [
            { at: 500, sfx: 'hum', vfx: { type: 'rubble', at: [800, 520], amount: 0.9 } }, { at: 1800, sfx: ['gong', 'choir'] },
            { at: 3300, sfx: ['flare', 'bigHit'], flash: 'invert', hitStop: 200, shake: 0.6, vfx: [{ type: 'ring', at: 'kaelen.head', color: '255,206,100', amount: 2.4, dur: 1600 }, { type: 'aura', at: 'kaelen.feet', dur: 3800, amount: 0.7, color: '255,190,70' }] },
          ],
        },
        ...catchAndBreak,
        {
          backdrop: { runes: 0.9 }, light: { rim: '#ffcf5a', side: -1, brightness: 0.94 }, ...lens('medium_two_shot', 800, { view: -50, sweep: [-6, 6] }),
          cast: [
            actor('tala', 1080, { props: ['chakram'], pose: 'kneel', expression: 'shock', turn: -0.8 }),
            actor('lira', 840, { expression: 'shock', turn: -0.8, keys: [{ at: 1200, expression: 'sad' }] }),
            actor('kaelen', 560, { ...AWAKE, pose: 'loom', expression: 'cold', turn: 0.6 }),
          ],
          line: say('a1e3_s03_lira_01', 'lira', 'cavern', 'She is not afraid of the light. She is afraid he will not answer.', 'Kuya? Kuya, tingnan mo ako. Ako ito.', 'Brother? Brother, look at me. It\'s me.'),
        },
        {
          // Straight through the southern stair.
          duration: 4600, backdrop: { runes: 0.8, breachAt: 720 }, ...lens('low_angle_hero', 800, { view: 180, sweep: [-8, 6], y: 380, zoom: 1.02, to: { y: 390, zoom: 1.16 }, dur: 2200, ease: 'inOut' }),
          cast: [actor('vane', 800, { props: ['halberd'], pose: 'slamUp', expression: 'angry', turn: -0.2, y: -160, keys: [{ at: 200, y: 925, dur: 520, ease: 'linear' }, { at: 660, pose: 'slamDown', dur: 60, ease: 'linear' }, { at: 2000, pose: 'command', expression: 'cold', dur: 700 }] })],
          line: say('a1e3_s03_vane_01', 'vane', 'cavern', 'Pleased. A collector finding the piece he crossed the world for.', 'Ang Ikaanim. Sa wakas, may maiuuwi ako sa Arkitekto.', 'The Sixth. At last, something worth bringing home to the Architect.', { at: 1500 }),
          cues: [{ at: 100, sfx: 'whoosh' }, breach],
        },
        {
          backdrop: { runes: 0.8, breachAt: -1 }, grade: 'crimson', ...lens('worm_eye_cathedral', 760, { view: 200, y: 330, zoom: 1.3, to: { zoom: 1.2 }, ease: 'inOut' }),
          cast: [actor('vane', 780, { props: ['halberd'], expression: 'cold', pose: 'loom', turn: -0.4, y: 925, keys: [{ at: 900, pose: 'thrustL', expression: 'smirk', dur: 500, ease: 'snap' }] })],
          line: say('a1e3_s03_vane_02', 'vane', 'cavern', 'Almost gentle. The way one speaks to an animal before the cut.', 'Lumuhod ka na, bata. Mas madali kapag nakaluhod.', 'Kneel now, boy. It is easier on your knees.', { at: 700 }),
          cues: [{ at: 200, sfx: 'heartbeat' }, { at: 900, sfx: ['whoosh', 'chain'], shake: 'light', vfx: { type: 'trail', at: 'vane.tip', style: 'soul', dur: 420 } }, { at: 1700, sfx: 'heartbeat' }],
        },
        {
          duration: 2800, ambience: 'silence', backdrop: { runes: 0.6 }, ...lens('extreme_closeup', 560, { view: 10, y: 330, zoom: 1.7 }),
          cast: [actor('kaelen', 560, { props: ['baga', 'brand'], pose: 'guard', expression: 'shock', turn: 0.8, tremble: 2 })],
          cues: [{ at: 200, sfx: 'whoosh', gain: 0.6, vfx: { type: 'ashBurst', at: 'kaelen.head', amount: 1 } }, { at: 1000, sfx: 'heartbeat' }, { at: 1900, sfx: 'roar' }],
        },
      ]),
    },
  ],
};
