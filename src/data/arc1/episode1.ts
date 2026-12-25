import type { Beat, CastMember, Episode } from '../../types/episode';
import { smear } from '../../engine/SakugaCombatEngine';
import { scenePlan } from '../plan';
import { actor, blow, hammering, lens, say, staged } from '../shots';
import { alabDuel } from './fights/alab';
import { kalahatingTinapay } from './more';

const EMBER = '#ff8a3c';
const FROST = '#a9dcff';
const MOON = '#9fb8ea';
const forgeStrikes = [1100, 2100, 3100, 4100, 5000, 5900, 7000];
/** A hammer blow seen from the side: arc, sparks, and the anvil's answer. */
const swing = (t: number, power = 0.8) => [
  { at: t - 60, vfx: smear(t, [800, 470], 95, 'steel', { sweep: 150, radius: 250, dur: 170 }).vfx },
  { at: t, sfx: 'anvil' as const, gain: 0.85, shake: 0.24 * power, hitStop: 40, kick: { angle: 90, power: 0.2 * power }, vfx: { type: 'sparks' as const, at: [800, 560] as [number, number], amount: power } },
];

/** Where everyone stands, scene by scene. See `scenePlan`. */
const road = scenePlan({ miner: [420, -40], minerB: [180, 40] });
const forge = scenePlan({ kaelen: [800, 0], miner: [690, 760], minerB: [860, 820] });
const home = scenePlan({ kaelen: [980, 40], daki: [330, 200], lira: [750, 640], alab: [750, 700] });
/** Three places round the hapag: Daki at one end, Lira behind it, Kaelen at the other. */
const kusina = scenePlan({ daki: [120, 815], lira: [800, 215], kaelen: [120, 815] });
/** The one doorway between the two rooms, as each of them has it: from, to, and the wall it is in. */
const TO_KUSINA: [number, number, number, 'side'] = [-459, -743, 1920, 'side'];
const TO_FORGE: [number, number, number] = [168, 452, 640];
const path = scenePlan({ alab: [1150, -260] });
/** As the duel left them: Kaelen screen-left, Alab screen-right, the family behind Kaelen. */
const after = scenePlan({ kaelen: [1000, 0], alab: [340, 0], daki: [1650, -600], lira: [1900, -700], guard: [150, 420] }, {
  kaelen: { props: ['bagaBack', 'hammer'], pose: 'idle_breathe', expression: 'cold', looks: 'alab' }, alab: { props: ['hilt'], pose: 'kneel_exhausted', expression: 'shock', looks: 'kaelen' },
  daki: { pose: 'loom', expression: 'cold', looks: 'alab' }, lira: { pose: 'rest', expression: 'shock', looks: 'alab' },
});
/** The night everybody arrives: she on the ridge, he at the gate, and the boy they are all coming for. */
const ridge = scenePlan({ tala: [860, 0] });
const gate = scenePlan({ soren: [800, 0], hound: [430, 210], guard: [1190, 230] });
const pulse = scenePlan({ kaelen: [800, 40], lira: [1180, 120], daki: [420, 90] });
/** Kaelen at the anvil. It stands in front of him, so his boots are never in the picture and his height is set by the block. */
const smith = (rest: Partial<CastMember>) => actor('kaelen', 800, { y: 915, stands: false, props: ['hammer'], ...rest });

export const episode1: Episode = {
  id: 'arc1-ep1',
  number: 1,
  title: { tl: 'Ang Pandayang Walang Ningas', en: 'The Flameless Forge' },
  synopsis: {
    tl: 'Sa daigdig na ang dugo ay sinusukat sa apoy, isang batang panday na walang ningas ang humubog ng talim na lumalamon ng init.',
    en: 'In a world where blood is measured by flame, a young smith with no fire forges a blade that devours heat.',
  },
  endCard: {
    kicker: { tl: 'Itutuloy sa Episode 2', en: 'To be continued in Episode 2:' },
    tl: 'Ang Nakakubling Baga at ang Puting Aso', en: 'The Hidden Ember and the White Hound', baybayin: 'ᜊᜄ',
  },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'bantay-bato',
      title: { tl: 'Bantay-Bato', en: 'Bantay-Bato' },
      backdrop: { id: 'bantay_bato_cliff' },
      ambience: 'cliff',
      ambient: ['ash', 'embers'],
      light: { rim: EMBER, side: 1 },
      score: 'ash',
      beats: staged('bantay_bato_cliff', [
        {
          duration: 10400,
          ...lens('wide_establishing', 1060, { sweep: [-14, 10], y: 210, zoom: 1.7, to: { x: 860, y: 430, zoom: 1.04 }, ease: 'inOut' }),
          line: say('a1e1_s01_narrator_01', null, 'open_sky', 'An elder by a dying fire. Slow, grave, no hurry at all.', 'Sa dulo ng Imperyo ng Apoy-Bayan, nakatindig ang bayan ng Bantay-Bato sa bingit ng nagbabagang bangin.', 'At the far edge of the Empire of Apoy-Bayan, the town of Bantay-Bato stands on the brink of a burning abyss.', { at: 900 }),
          cues: [{ at: 100, sfx: 'rumble' }, { at: 7600, sfx: 'swell' }, { at: 300, vfx: { type: 'rocks', dur: 9800 } }],
        },
        {
          card: { variant: 'series', kicker: { tl: 'Arc 1, Episode 1', en: 'Arc 1, Episode 1' }, tl: 'Ang Pandayang Walang Ningas', en: 'The Flameless Forge', baybayin: 'ᜈᜒᜅᜐ᜔' },
          cues: [{ at: 200, sfx: 'gong' }, { at: 1500, sfx: ['bigHit', 'shatter', 'sting'], shake: 0.6 }, { at: 2300, sfx: 'kulintang' }],
        },
        // The road along the edge. Ordinary people, going to work under a black sun.
        road.shot('medium_two_shot', 24, ['miner', 'minerB'], 'full', {
          minerB: { pose: 'walk_stride', turn: 0.8, keys: [{ at: 0, to: [560, 40], dur: 8600, ease: 'linear' }] },
          miner: { pose: 'walk_stride', turn: 0.8, keys: [{ at: 0, to: [820, -30], dur: 8600, ease: 'linear' }] },
        }, {
          duration: 8800, backdrop: { ledge: true }, to: { on: ['miner', 'minerB'], size: 'full' }, transitionIn: 'visual_match_cut', echo: { at: [0.5, 0.46], color: '255,138,60' }, spatialAnchor: 'The ember behind the title becomes the black sun over the ledge road',
          line: say('a1e1_s01_narrator_02', null, 'open_sky', 'The same elder, colder. State it as law, not as sorrow.', 'Dito, ang halaga ng isang tao ay sinusukat sa ningas ng kanyang dugo.', 'Here, a person\'s worth is measured by the flame in their blood.', { at: 500 }),
          cues: [0.6, 1.5, 2.4, 3.3, 4.2, 5.1, 6, 6.9, 7.8].map((s) => ({ at: s * 1000, sfx: 'step' as const, gain: 0.26 })),
        }),
        {
          duration: 9000, join: 'dissolve',
          ...lens('wide_establishing', 800, { sweep: [8, -4], y: 440, zoom: 1.08, to: { x: 1320, y: 420, zoom: 2.2 }, ease: 'inOut' }),
          
          cues: [{ at: 5400, sfx: 'anvil', gain: 0.3 }, { at: 6500, sfx: 'anvil', gain: 0.45 }, { at: 7600, sfx: 'anvil', gain: 0.65 }],
          spatialAnchor: 'The one lit window at the end of the ledge: the forge',
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'itim-na-baga',
      title: { tl: 'Ang Itim na Baga', en: 'The Black Cinder Forge' },
      backdrop: { id: 'black_cinder_forge' },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: EMBER, side: 1 },
      score: 'cinder',
      beats: staged('black_cinder_forge', [
        {
          duration: 7600, backdrop: { anvil: true }, transitionIn: 'visual_match_cut', echo: { at: [0.5, 0.5], color: '255,150,70' }, spatialAnchor: 'The lit window grows until it is the hearth behind the anvil',
          ...lens('medium_two_shot', 640, { view: 180, sweep: [-18, 10], y: 380, zoom: 1.12, to: { x: 800, y: 392, zoom: 1.3 }, ease: 'inOut' }),
          cast: [smith({ turn: 0.15, look: 0, pose: 'hammerUp', keys: hammering([1500, 2850, 4200, 5550]) })],
          cues: [1500, 2850, 4200, 5550].flatMap((t) => swing(t)),
        },
        {
          duration: 3400, backdrop: { anvil: true }, join: 'match',
          ...lens('macro_footwork', 800, { view: 180, y: 540, zoom: 1.9, to: { zoom: 2.05 } }),
          cast: [smith({ turn: 0.15, pose: 'hammerUp', keys: hammering([1000, 2300]) })],
          cues: [1000, 2300].flatMap((t) => swing(t, 0.9)),
        },
        // The doors. Work has come to look for him, and it has brought a joke.
        forge.shot('wide_establishing', 14, ['miner', 'minerB'], 'full', {
          kaelen: { props: ['hammer'], pose: 'idle_breathe', expression: 'neutral', turn: 0.3 },
          miner: { props: ['flame'], pose: 'walk_stride', looks: 'kaelen', expression: 'smirk', keys: [{ at: 0, to: [540, 250], dur: 2700, ease: 'out', move: 'walk' }, { at: 2700, pose: 'idle_breathe', dur: 500 }] },
          minerB: { pose: 'walk_stride', looks: 'kaelen', expression: 'warm', keys: [{ at: 0, to: [700, 310], dur: 2900, ease: 'out', move: 'walk' }, { at: 2900, pose: 'rest', dur: 500 }] },
        }, {
          duration: 3600, dy: -50, transitionIn: 'dissolve', early: { sfx: 'door', ms: 700, gain: 0.35 }, spatialAnchor: 'From the anvil across the hearth to the doors he works with his back to', backdrop: { doorsOpenAt: -1 }, to: { on: ['miner', 'minerB'], size: 'full', dur: 3200 },
          cues: [{ at: 0, sfx: 'door', gain: 0.4, vfx: { type: 'fire', at: 'miner.tip', dur: 3600, amount: 0.35 } }, ...[500, 1000, 1500, 2000, 2500].map((at) => ({ at, sfx: 'step' as const, gain: 0.4 }))],
        }),
        forge.shot('medium_two_shot', 8, ['miner', 'minerB'], 'waist', {
          kaelen: { props: ['hammer'], pose: 'idle_breathe', expression: 'cold', turn: 0.3 },
          minerB: { pose: 'laugh', expression: 'warm', looks: 'kaelen' },
          miner: { props: ['flame'], pose: 'idle_breathe', expression: 'smirk', looks: 'kaelen', keys: [{ at: 300, pose: 'jeer', dur: 620, ease: 'over' }] },
        }, {
          line: say('a1e1_s02_miner_01', 'miner', 'forge', 'Loud, playing to his friend. Enjoys his own joke.', 'Tingnan ninyo ang ampon ni Tandang Daki. Halos mapatid na ang litid kakapukpok ng bakal!', 'Look at Old Daki\'s foundling. He is about to snap a tendon, hammering away at that iron!', {}), backdrop: { doorsOpenAt: -1 },
          cues: [{ at: 350, sfx: 'ignite', gain: 0.4 }, { at: 0, vfx: { type: 'fire', at: 'miner.tip', dur: 7200, amount: 0.35 } }],
        }),
        forge.shot('over_shoulder_right', 38, ['miner', 'minerB'], 'waist', {
          miner: { props: ['flame'], pose: 'jeer', expression: 'smirk', looks: 'kaelen' },
          minerB: { pose: 'laugh', expression: 'shout', looks: 'kaelen' },
          kaelen: { props: ['hammer'], pose: 'idle_breathe', looks: 'miner', away: true },
        }, {
          line: say('a1e1_s02_minerB_01', 'minerB', 'forge', 'Wheezing with laughter. Pushes the insult too far.', 'Walang-Ningas naman! Ni tanso, hindi niya mapaliyab gamit ang sariling hininga!', 'A lowly Flameless! He cannot even light copper with his own breath!', {}), backdrop: { doorsOpenAt: -1 },
          cues: [{ at: 0, vfx: { type: 'fire', at: 'miner.tip', dur: 7200, amount: 0.3 } }],
        }),
        {
          duration: 5400, backdrop: { anvil: true },
          ...lens('extreme_closeup', 800, { view: 180, y: 330, zoom: 2.0, to: { zoom: 2.2 } }),
          cast: [smith({ expression: 'neutral', look: 0.5, turn: 0.3, pose: 'idle_breathe', keys: [{ at: 1700, expression: 'cold', turn: 0.1, look: 0, dur: 620 }] })],
          line: say('a1e1_s02_kaelen_01', 'kaelen', 'whisper_mind', 'Inside his own head. Calm, proud, not hurt by them any more.', 'Hindi ko kailangan ng hininga ng apoy...', 'I do not need the breath of fire...', { at: 1000, style: 'thought' }),
        },
        {
          duration: 3300, backdrop: { anvil: true }, join: 'match',
          ...lens('low_angle_hero', 800, { view: 150, sweep: [-12, 14], y: 400, zoom: 1.24, to: { y: 410, zoom: 1.4 }, dur: 1900, ease: 'inOut' }),
          cast: [smith({ expression: 'angry', eyeGlow: '#ffb52e', pose: 'idle_breathe', turn: 0.15, keys: [{ at: 700, pose: 'hammerUp', dur: 900, ease: 'out' }, { at: 1820, pose: 'hammerDown', dur: 80, ease: 'linear' }, { at: 1820, expression: 'shout' }] })],
          
          cues: [
            { at: 1550, sfx: 'whoosh', punch: { by: 0.08, dur: 380 } }, { at: 1820, vfx: smear(1820, [800, 450], 95, 'fire', { sweep: 200, radius: 300 }).vfx },
            { ...blow(1900, [800, 560], 1.7), kick: { angle: 90, power: 0.8 } },
          ],
        },
        { duration: 8600, insert: { id: 'forging', strikes: forgeStrikes }, cues: forgeStrikes.map((t, i) => (i === forgeStrikes.length - 1 ? blow(t, [800, 520], 2) : { ...blow(t, [800, 520], 1.05), flash: undefined })) },
        {
          duration: 6200, join: 'dissolve',
          insert: { id: 'eyes', who: 'kaelen', look: [0.15, 0], snapAt: 1500 },
          line: say('a1e1_s02_kaelen_03', 'kaelen', 'whisper_mind', 'Finishing the thought between two hammer blows. Quiet certainty.', '...kung ang mismong bakal ang nakikinig sa bawat tibok ng pulso ko.', '...when the steel itself listens to every beat of my pulse.', { at: 500, style: 'thought' }),
          cues: [{ at: 1500, sfx: 'glint', gain: 0.6 }],
        },
        {
          duration: 7600, insert: { id: 'quench' }, early: { sfx: 'crackle', ms: 900, gain: 0.8 }, spatialAnchor: 'The oil is heard spitting while he still looks at the blade',
          line: { lineId: 'a1e1_s02_sound_01', acousticEnv: 'forge', vaDirection: 'Caption only. Not voiced.', style: 'sound', tl: 'Walang singaw. Yelo.', en: 'No steam. Frost.', at: 3600 },
          cues: [
            { at: 420, sfx: 'whoosh' }, { at: 1050, sfx: 'quench', shake: 0.3, vfx: { type: 'sparks', at: [800, 550], amount: 0.5 } }, { at: 2400, sfx: 'frost' },
            { at: 2500, vfx: { type: 'frostMist', at: [800, 520], dur: 4600, amount: 1.4 } }, { at: 4300, sfx: 'frost', gain: 0.7 },
          ],
        },
        {
          // The barrel. The cold climbs out of the oil and starts across the floor.
          duration: 5200, ambience: 'dread', light: { rim: FROST, side: 1 }, join: 'dissolve', score: 'dread',
          backdrop: { frost: 0.95, frostAt: 200 },
          cameraAngle: 'wide_establishing', camera: { from: { x: 470, y: 690, zoom: 2.8 }, to: { x: 560, y: 660, zoom: 1.9 }, ease: 'inOut' },
          cues: [{ at: 200, sfx: 'frost' }, { at: 1700, sfx: 'frost', gain: 0.7 }, { at: 300, vfx: { type: 'frostMist', at: [460, 760], dur: 4700, amount: 1.2 } }],
        },
        forge.shot('medium_two_shot', -20, ['miner', 'minerB'], 'waist', {
          minerB: { pose: 'recoil', expression: 'shock', looks: [440, 270], tremble: 2, keys: [{ at: 3600, to: [820, 1100], dur: 1500, ease: 'inOut', move: 'dash' }], leaves: true },
          miner: { pose: 'recoil', expression: 'shock', looks: [440, 270], tremble: 2.5, keys: [{ at: 3300, to: [680, 1100], dur: 1500, ease: 'inOut', move: 'dash' }], leaves: true },
        }, {
          duration: 5400, transitionIn: 'dissolve', spatialAnchor: 'The frost runs across the floor, and the lens runs with it to their boots', backdrop: { frost: 0.85, doorsOpenAt: -1 }, light: { rim: FROST, side: 1 },
          
          cues: [{ at: 0, vfx: { type: 'frostMist', at: [700, 800], dur: 5200, amount: 1.6 } }, { at: 3400, sfx: 'step' }, { at: 3620, sfx: 'step' }, { at: 3840, sfx: 'step' }, { at: 4300, sfx: 'step', gain: 0.6 }],
        }),
        // Alone with it. His breath shows.
        forge.shot('medium_two_shot', 176, 'kaelen', 'full', {
          kaelen: { props: ['baga'], pose: 'rest', expression: 'neutral', turn: 0.3, keys: [{ at: 1300, pose: 'guard', dur: 1700 }, { at: 3200, expression: 'warm', look: -0.4, turn: 0.2, dur: 700 }] },
        }, {
          duration: 5400, backdrop: { frost: 0.9 }, light: { rim: FROST, side: 1 }, ambience: 'dread', sweep: [-16, 10], to: { on: 'kaelen', size: 'waist' },
          cues: [{ at: 0, sfx: 'hum', gain: 0.5, vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 5200, amount: 0.8 } }, { at: 900, vfx: { type: 'frostMist', at: 'kaelen.head', dur: 500, amount: 0.7 } }, { at: 3000, sfx: 'heartbeat', gain: 0.6, vfx: { type: 'frostMist', at: 'kaelen.head', dur: 500, amount: 0.7 } }],
        }),
        forge.shot('extreme_closeup', 172, 'kaelen', 'face', {
          kaelen: { props: ['baga'], pose: 'guard', expression: 'warm', turn: 0.2, look: -0.3, keys: [{ at: 4200, expression: 'neutral', turn: 0.45, look: 0.7, dur: 500 }] },
        }, {
          duration: 6700, backdrop: { frost: 0.9 }, light: { rim: FROST, side: 1 }, ambience: 'dread', join: 'match', push: 0.1,
          line: say('a1e1_s02_kaelen_06', 'kaelen', 'forge', 'Awe, a smith seeing something new.', 'Kakaibang bakal ito... hindi nagbabaga. Kinakain pa nito ang init ng pugon.', 'Extraordinary steel... instead of glowing, it devours the heat of the furnace.', { at: 700 }),
          cues: [{ at: 600, vfx: { type: 'frostMist', at: 'kaelen.head', dur: 700, amount: 0.6 } }, { at: 4200, sfx: 'step', gain: 0.4 }],
        }),
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'dugong-abo',
      title: { tl: 'Dugong Abo', en: 'Ash-Blood' },
      backdrop: { id: 'black_cinder_forge' },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: EMBER, side: 1 },
      score: 'hearth',
      beats: staged('black_cinder_forge', [
        home.shot('medium_two_shot', 18, ['kaelen', 'daki'], 'full', {
          kaelen: { props: ['baga'], pose: 'guard', looks: 'daki' },
          daki: { pose: 'walk_stride', expression: 'neutral', looks: 'kaelen', keys: [{ at: 0, to: [560, 60], dur: 2100, ease: 'out', move: 'walk' }, { at: 2100, pose: 'crossed', dur: 700 }] },
        }, {
          duration: 7500, transitionIn: 'action_match', spatialAnchor: 'The step he heard is Daki\'s: Kaelen, the blade and the frost are where they were', backdrop: { frost: 0.35 }, sweep: [-8, 6], to: { on: ['kaelen', 'daki'], size: 'waist' },
          line: say('a1e1_s03_daki_01', 'daki', 'forge', 'Quiet warning from a man who never repeats himself.', 'Galing iyan sa pinakailalim ng lumang minahan, Kaelen.', 'That steel was dug from the very depths of the old mine, Kaelen.', { at: 1900 }),
          cues: [{ at: 0, vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 6000, amount: 0.4 } }, ...[500, 1050, 1600, 2100].map((at) => ({ at, sfx: 'step' as const, gain: 0.55 }))],
        }),
        home.shot('extreme_closeup', -52, 'daki', 'bust', { daki: { pose: 'crossed', expression: 'cold', looks: 'kaelen' } }, {
          alone: true,
          line: say('a1e1_s03_daki_02', 'daki', 'forge', 'Heavy, slow. Fear sits underneath.', 'Huwag na huwag mong hahayaang mahawakan iyan ng mga kawal ng Imperyo.', 'Never, ever let the Empire\'s soldiers lay a hand on it.', {}),
        }),
        home.shot('over_shoulder_left', 62, 'kaelen', 'bust', {
          kaelen: { props: ['bagaBack'], expression: 'smirk', looks: 'daki', pose: 'idle_breathe' },
          daki: { pose: 'crossed', looks: 'kaelen' },
        }, { line: say('a1e1_s03_kaelen_01', 'kaelen', 'forge', 'Curious and respectful.', 'Bakit po, Ama? Dahil ba malamig siya?', 'Why, Father? Because of that strange cold in it?', { at: 120, lead: 350 }) }),
        home.shot('medium_two_shot', -48, 'daki', 'waist', {
          daki: { props: ['rag'], expression: 'neutral', pose: 'idle_breathe', looks: 'kaelen', keys: [{ at: 6300, pose: 'cough', expression: 'pain', turn: -0.4, dur: 420 }, { at: 8400, expression: 'closed' }], tremble: 1.2 },
        }, {
          duration: 6800,
          line: say('a1e1_s03_daki_03', 'daki', 'forge', 'Grave, then the cough seizes him on the last words.', 'Mapanganib ang bagay na hindi kayang ipaliwanag ng limang kaharian... argh...', 'Things the five kingdoms cannot explain are always dangerous... argh...', {}),
          cues: [{ at: 6400, sfx: 'cough', shake: 0.2, vfx: { type: 'ashBurst', at: 'daki.head', amount: 0.3 } }, { at: 7600, sfx: 'cough', gain: 0.8, shake: 0.16 }],
        }),
        { duration: 4700, insert: { id: 'ash-blood' }, ambience: 'dread', transitionIn: 'action_match', spatialAnchor: 'The rag at his mouth, opened in his hand', cues: [{ at: 150, sfx: 'heartbeat' }, { at: 1900, sfx: 'heartbeat' }] },
        // He hears her step, and the rag is gone before the door moves.
        home.shot('extreme_closeup', -52, 'daki', 'bust', {
          daki: { props: ['rag'], pose: 'cough', expression: 'pain', turn: -0.3, tremble: 1, keys: [{ at: 900, turn: 0.8, look: 1, expression: 'shock', dur: 260 }, { at: 1300, pose: 'offer', dur: 420 }, { at: 1800, pose: 'crossed', expression: 'neutral', dur: 600 }, { at: 3100, expression: 'closed', dur: 300 }, { at: 3700, expression: 'neutral', turn: 0.5, dur: 500 }] },
        }, {
          duration: 4600, ambience: 'dread',
          cues: [{ at: 700, sfx: 'step', gain: 0.4 }, { at: 1300, sfx: 'whoosh', gain: 0.3 }, { at: 1700, sfx: 'step', gain: 0.5 }, { at: 2700, sfx: 'step', gain: 0.6 }, { at: 3800, sfx: 'door', gain: 0.3 }],
        }),
        home.shot('wide_establishing', 0, ['lira', 'daki', 'kaelen'], 'full', {
          lira: { pose: 'walk_stride', expression: 'warm', turn: 0, keys: [{ at: 60, to: [770, -20], dur: 3000, ease: 'out', move: 'walk' }, { at: 3100, pose: 'akimbo', looks: 'daki', dur: 600 }] },
          daki: { pose: 'crossed', expression: 'neutral', looks: 'lira', keys: [{ at: 1500, expression: 'warm' }] },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'warm', looks: 'lira' },
        }, {
          duration: 8000, transitionIn: 'dissolve', spatialAnchor: 'From the hand that hides the rag to the door it was hidden from', backdrop: { doorsOpenAt: -1 }, to: { on: ['lira', 'daki', 'kaelen'], size: 'full', dur: 3200 },
          line: say('a1e1_s03_lira_01', 'lira', 'forge', 'Bright, a little out of breath. The only sunlight in the house.', 'Tandang Daki! Kuya Kaelen! Heto na po ang gamot ninyo sa ubo, pinakuluang ugat ng salaginto!', 'Old Daki! Brother Kaelen! I brought the boiled salaginto root for your cough!', { at: 900 }),
          cues: [{ at: 0, sfx: 'door', gain: 0.35 }, ...[400, 850, 1300, 1750, 2200, 2700].map((at) => ({ at, sfx: 'step' as const, gain: 0.35 }))],
        }),
        // Across the hall to the little bamboo house against the far wall, one after the other, seen from the side: Lira, her brother, the old man last.
        home.shot('medium_two_shot', 46, ['lira', 'kaelen'], 'full', {
          lira: { at: [1379, -220], door: TO_KUSINA, pose: 'walk_stride', expression: 'warm', turn: 0.85, keys: [{ at: 0, to: [2182, -784], dur: 2050, ease: 'linear', move: 'walk' }], leaves: true },
          kaelen: { at: [1059, 4], door: TO_KUSINA, props: ['bagaBack'], pose: 'walk_stride', expression: 'warm', turn: 0.85, keys: [{ at: 0, to: [2182, -784], dur: 2900, ease: 'linear', move: 'walk' }], leaves: true },
          daki: { at: [740, 228], door: TO_KUSINA, pose: 'walk_stride', expression: 'warm', turn: 0.85, keys: [{ at: 0, to: [2051, -692], dur: 3800, ease: 'linear', move: 'walk' }], leaves: true },
        }, {
          duration: 3900, to: { on: 'daki', size: 'full', dur: 2600, dx: -330 }, zoom: 0.88, dx: 50, spatialAnchor: 'From his grin to the three of them, going to the lit bamboo doorway across the hall',
          line: say('a1e1_s03_lira_06', 'lira', 'forge', 'Already walking, calling it over her shoulder.', 'Tara na sa kusina!', 'Come on, to the kitchen!', { at: 150 }),
          cues: [300, 700, 1100, 1500, 1950, 2400, 2850, 3300].map((at) => ({ at, sfx: 'step' as const, gain: 0.35 })),
        }),
        // The kusina. Everything that is good in this house is on this table.
        { duration: 3300, insert: { id: 'salabat' }, join: 'match', locationId: 'forge_kusina', cues: [{ at: 260, sfx: 'splash', gain: 0.22 }, { at: 700, sfx: 'steam', gain: 0.18 }, { at: 1300, sfx: 'drip', gain: 0.4 }, { at: 2300, sfx: 'drip', gain: 0.5 }], spatialAnchor: 'She kneels, and the first thing her hands do is pour' },
        kusina.shot('wide_establishing', 34, ['lira', 'kaelen'], 'full', {
          lira: { at: [800, 215], pose: 'heelsTable', expression: 'warm', turn: -0.5, keys: [{ at: 900, pose: 'heelsOffer', dur: 700 }, { at: 3300, pose: 'heelsTable', looks: 'daki', dur: 700 }] },
          // In by the same doorway, one and then the other, and each to his own side of the table.
          kaelen: { at: [120, 815], door: TO_FORGE, props: ['bagaBack'], pose: 'walk_stride', expression: 'warm', turn: 0.85, keys: [{ at: 0, to: [700, 330], dur: 1600, ease: 'linear', move: 'walk' }, { at: 1600, to: [1150, 50], dur: 1200, ease: 'out', move: 'walk' }, { at: 3000, pose: 'sitTable', looks: 'lira', dur: 1300 }] },
          daki: { at: [120, 815], door: TO_FORGE, pose: 'walk_stride', expression: 'warm', turn: 0.8, keys: [{ at: 1300, to: [310, 640], dur: 600, ease: 'linear', move: 'walk' }, { at: 1900, to: [445, 50], dur: 1450, ease: 'out', move: 'walk' }, { at: 3500, pose: 'sitTable', looks: 'lira', dur: 1500 }] },
        }, {
          locationId: 'forge_kusina', duration: 9800, zoom: 0.84, dy: -50, to: { on: ['kaelen', 'daki', 'lira'], size: 'full', dur: 3200 }, spatialAnchor: 'She looks up from the cup, to the doorway they are coming in by',
          line: say('a1e1_s03_lira_04', 'lira', 'forge', 'Bossy with love.', 'Inumin ninyo habang mainit pa, Tandang Daki. Kapag hindi pa kayo nagpahinga, isusumbong ko kayo sa mga hilot sa bayan!', 'Drink this while it is still hot, Old Daki. If you do not rest, I will report you to the healers in town!', { at: 900 }),
          cues: [...[250, 650, 1050, 1450, 1900, 2350, 2800].map((at) => ({ at, sfx: 'step' as const, gain: 0.3 })), { at: 3300, sfx: 'crackle', gain: 0.6 }],
        }),
        kusina.shot('medium_two_shot', -8, ['daki', 'lira', 'kaelen'], 'waist', {
          // He breaks the bun in two and holds half of it out.
          daki: { props: ['bread', 'breadB'], pose: 'sitBreak', expression: 'warm', looks: 'kaelen', keys: [{ at: 1500, pose: 'sitOffer', dur: 900 }] },
          lira: { pose: 'heelsTable', expression: 'warm', looks: 'daki' },
          kaelen: { props: ['bagaBack'], pose: 'sitTable', expression: 'warm', looks: 'daki' },
        }, {
          locationId: 'forge_kusina', duration: 5200, backdrop: { meal: { bread: 3 } },
          line: say('a1e1_s03_daki_06', 'daki', 'forge', 'A real laugh, deep in the chest.', 'Haha! Mas mabagsik ka pa pala sa apoy ng pugon ko, Lira.', 'Haha! You are fiercer than the fire in my furnace, Lira.', { at: 120, lead: 350 }),
        }),
        kusina.shot('wide_establishing', 10, ['kaelen', 'daki', 'lira'], 'full', {
          kaelen: { props: ['bagaBack', 'cup'], pose: 'sitCup', expression: 'warm', looks: 'daki', keys: [{ at: 900, pose: 'sitDrink', dur: 800 }, { at: 2700, pose: 'sitCup', dur: 800 }] },
          lira: { props: ['bread'], pose: 'heelsEat', expression: 'warm', looks: 'daki', keys: [{ at: 1700, pose: 'heelsCup', dur: 800 }, { at: 5600, pose: 'heelsEat', dur: 700 }] },
          daki: { pose: 'sitTable', expression: 'warm', looks: 'kaelen', keys: [{ at: 1600, pose: 'sitOffer', dur: 1100 }, { at: 7200, pose: 'sitTable', dur: 900 }] },
        }, { duration: 3600,
          locationId: 'forge_kusina', join: 'dissolve', backdrop: { meal: { cups: ['daki', 'lira'], bread: 3 } }, sweep: [-7, 7],
          
          cues: [{ at: 600, sfx: 'crackle', gain: 0.6 }, { at: 2200, sfx: 'glint', gain: 0.25 }],
        }),
        // Up from the table. The day is not finished with them.
        kusina.shot('wide_establishing', 6, ['kaelen', 'daki', 'lira'], 'full', {
          daki: { pose: 'sitTable', expression: 'neutral', looks: 'kaelen', keys: [{ at: 500, pose: 'idle_breathe', dur: 1100 }] },
          kaelen: { props: ['bagaBack'], pose: 'sitTable', expression: 'warm', looks: 'daki', keys: [{ at: 1300, pose: 'idle_breathe', dur: 1000 }] },
          lira: { pose: 'heelsTable', expression: 'warm', looks: 'daki', keys: [{ at: 1700, pose: 'idle_breathe', dur: 900 }] },
        }, {
          locationId: 'forge_kusina', duration: 3100, zoom: 0.86, dy: -70, backdrop: { meal: { bread: 2 } },
          line: say('a1e1_s03_daki_08', 'daki', 'forge', 'Easy, a hand already on his knee to push himself up.', 'Tara. Naghihintay ang pugon.', 'Come. The furnace is waiting.', { at: 300 }),
        }),
        // Out by the way they came in, one behind the other. The lens stays with the cups they leave steaming.
        kusina.shot('wide_establishing', 34, ['daki', 'lira'], 'full', {
          daki: { door: TO_FORGE, pose: 'walk_stride', expression: 'neutral', turn: -0.8, keys: [{ at: 0, to: [310, 640], dur: 1350, ease: 'linear', move: 'walk' }, { at: 1350, to: [100, 830], dur: 700, ease: 'linear', move: 'walk' }], leaves: true },
          lira: { door: TO_FORGE, pose: 'idle_breathe', expression: 'warm', turn: -0.85, keys: [{ at: 700, pose: 'walk_stride', to: [100, 830], dur: 2050, ease: 'linear', move: 'walk' }], leaves: true },
          kaelen: { door: TO_FORGE, props: ['bagaBack'], pose: 'idle_breathe', expression: 'warm', turn: -0.85, keys: [{ at: 700, pose: 'walk_stride', to: [700, 330], dur: 1150, ease: 'linear', move: 'walk' }, { at: 1850, to: [100, 830], dur: 1650, ease: 'linear', move: 'walk' }], leaves: true },
        }, {
          locationId: 'forge_kusina', duration: 4500, join: 'match', zoom: 0.92, backdrop: { meal: { bread: 2 } }, spatialAnchor: 'On their feet, and going to the doorway they came in by',
          cues: [250, 650, 1050, 1450, 1850, 2250, 2650, 3050].map((at) => ({ at, sfx: 'step' as const, gain: 0.32 })),
        }),
        home.shot('medium_two_shot', 46, 'daki', 'full', {
          daki: { at: [1980, -642], door: TO_KUSINA, pose: 'walk_stride', expression: 'neutral', turn: -0.85, keys: [{ at: 0, to: [940, 88], dur: 2900, ease: 'linear', move: 'walk' }] },
          lira: { at: [2182, -784], door: TO_KUSINA, pose: 'walk_stride', expression: 'warm', turn: -0.85, keys: [{ at: 500, to: [1382, -222], dur: 2200, ease: 'linear', move: 'walk' }] },
          kaelen: { at: [2182, -784], door: TO_KUSINA, props: ['bagaBack'], pose: 'walk_stride', expression: 'warm', turn: -0.85, keys: [{ at: 1300, to: [1738, -472], dur: 1500, ease: 'linear', move: 'walk' }] },
        }, {
          duration: 2900, to: { on: ['daki', 'lira'], size: 'full', dur: 2700, dx: -120 }, zoom: 0.9, dx: -340, spatialAnchor: 'Out through the cloth, and back among the iron',
          cues: [...[200, 600, 1000, 1400, 1800, 2200, 2600].map((at) => ({ at, sfx: 'step' as const, gain: 0.35 })), { at: 0, sfx: 'crackle', gain: 0.6 }],
        }),
        // He goes on alone to the bellows, looks back once, and lays his palm on the hide.
        home.shot('medium_two_shot', 74, 'daki', 'waist', {
          daki: { at: [1500, 40], pose: 'idle_breathe', expression: 'warm', looks: 'kaelen', keys: [{ at: 1100, turn: 0.5, look: 0.6, expression: 'sad', dur: 600 }, { at: 1500, pose: 'touch', dur: 700 }] },
        }, {
          alone: true, duration: 4000, score: 'dread', push: 0.12, spatialAnchor: 'The old man has gone ahead of them, to the one place he always checks',
          cues: [{ at: 1900, sfx: 'chain', gain: 0.3 }, { at: 2600, sfx: 'heartbeat', gain: 0.6 }],
        }),
        {
          duration: 9400, insert: { id: 'signet-ring' }, transitionIn: 'visual_match_cut', echo: { at: [0.5, 0.52], color: '255,196,96' }, spatialAnchor: 'Under his palm, inside the bellows', score: 'dread',
          line: say('a1e1_s03_daki_09', 'daki', 'whisper_mind', 'Inside his own head. Old fear, and a tenderness he never shows.', 'Labinlimang taon ko siyang itinago sa abo... pero mukhang tadhana na mismo ang gumigising sa dugo niya.', 'Fifteen years I hid him in the ash... but it seems fate itself is waking his blood.', { at: 1300, style: 'thought' }),
          cues: [{ at: 900, sfx: 'glint' }, { at: 1000, sfx: 'gong', gain: 0.4 }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'buwis-ng-apoy',
      title: { tl: 'Ang Buwis ng Apoy', en: 'The Tax of Fire' },
      backdrop: { id: 'black_cinder_forge', doorsOpenAt: -1, anvilAt: [-350, -330], dusk: 0.15 },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: '#ffb066', side: -1 },
      score: 'dread',
      beats: staged('black_cinder_forge', [
        home.shot('dutch_combat', 26, ['kaelen', 'lira'], 'full', {
          kaelen: { at: [1250, 10], props: ['bagaBack'], pose: 'stance_low_guard', expression: 'shock', turn: -0.3, look: 0, tremble: 2, keys: [{ at: 900, look: -0.6 }] },
          daki: { at: [520, 20], pose: 'crouch', expression: 'shock', looks: 'kaelen' },
          lira: { at: [1120, 50], pose: 'recoil', expression: 'shock', looks: 'kaelen', tremble: 2.5, keys: [{ at: 700, pose: 'kneel', dur: 600 }] },
        }, {
          duration: 5400, rot: -4, early: { sfx: 'rumble', ms: 1200, gain: 0.9 }, spatialAnchor: 'The tremor starts under the officer\'s boots and arrives under theirs', backdrop: { doorsOpenAt: undefined }, light: { rim: EMBER, side: 1 },
          line: say('a1e1_s04_lira_03', 'lira', 'forge', 'Frightened, high, holding on to the bench.', 'A-Ano iyon?! Gumuguho ba ang bundok?!', 'W-What was that?! Is the mountain collapsing?!', { at: 1100 }),
          cues: [{ at: 80, sfx: 'rumble', gain: 1.2, tremor: { dur: 3900, power: 0.75 } }, { at: 350, vfx: [{ type: 'dust', at: [500, 90] }, { type: 'dust', at: [1150, 60] }] }, { at: 1500, vfx: { type: 'dust', at: [820, 40] } }],
        }),
        // One palm on the floor, listening.
        home.shot('medium_two_shot', -40, 'daki', 'waist', {
          daki: { pose: 'kneel', expression: 'cold', looks: 'kaelen', keys: [{ at: 2700, look: 0.8, expression: 'shock' }] },
        }, {
          duration: 7300, backdrop: { doorsOpenAt: undefined }, light: { rim: EMBER, side: 1 }, ambience: 'dread',
          line: say('a1e1_s04_kaelen_13', 'kaelen', 'forge', 'Listening more than speaking. He feels it in his own chest.', 'Hindi ito karaniwang lindol... galing sa ilalim ng minahan ang tibok!', 'This is no ordinary quake... that pulse is coming from under the deep mine!', { at: 600 }),
          cues: [{ at: 0, sfx: 'rumble', gain: 0.5, tremor: { dur: 2600, power: 0.16 } }, { at: 500, sfx: 'heartbeat' }, { at: 1900, sfx: 'heartbeat' }],
        }),
        // The whole town hears them before it sees them.
        path.shot('wide_establishing', 176, 'alab', 'full', {
          alab: { props: ['hilt'], pose: 'walk_stride', expression: 'smirk', turn: 0.6, keys: [{ at: 0, to: [700, -140], dur: 6000, ease: 'out', move: 'walk' }, { at: 6000, pose: 'idle_breathe', dur: 700 }] },
        }, {
          duration: 7400, join: 'dissolve', early: { sfx: ['step', 'rumble'], ms: 1300, gain: 0.5 }, spatialAnchor: 'From the floor that shook, to the road the shaking emptied', locationId: 'bantay_bato_cliff', backdrop: { ledge: true }, ambience: 'cliff', ambient: ['ash', 'embers'], light: { rim: EMBER, side: 1 }, to: { on: 'alab', size: 'waist' },
          line: say('a1e1_s04_miner_01', 'miner', 'open_sky', 'Shouted down a panicking street, out of breath.', 'Mga maniningil ng buwis mula sa Kabisera! Nandito na ang mga tauhan ni Opisyal Alab!', 'The tax collectors from the Capital! Officer Alab\'s troops are here!', { at: 300, as: { tl: 'Taong-bayan', en: 'Townsperson' } }),
          cues: [600, 1200, 1800, 2450, 3200, 4000, 4900, 5800].map((at) => ({ at, sfx: 'step' as const, gain: 0.5 })),
        }),
        home.shot('wide_establishing', 0, 'alab', 'full', {
          alab: { props: ['hilt'], silhouette: true, eyeGlow: '#ff7a2e', opacity: 0, turn: 0, keys: [{ at: 650, opacity: 1, pose: 'kick', dur: 60 }, { at: 1250, pose: 'loom', dur: 600 }, { at: 1900, to: [780, 430], dur: 2400, ease: 'linear', move: 'walk' }] },
          // He gets up, and puts himself in front of them.
          daki: { pose: 'kneel', expression: 'shock', looks: 'alab', keys: [{ at: 1300, to: [930, -60], pose: 'walk_stride', expression: 'cold', dur: 1900, move: 'walk' }, { at: 3200, pose: 'loom', dur: 500 }] },
        }, {
          duration: 4500, early: { sfx: 'step', ms: 1000, gain: 0.6 }, spatialAnchor: 'The doors Lira came in by', backdrop: { doorsOpenAt: 650 }, zoom: 0.8,
          cues: [
            { at: 650, sfx: ['door', 'sting'], flash: 'ember', shake: 0.85, kick: { angle: 90, power: 0.6 }, vfx: [{ type: 'dust', at: [770, 700], amount: 1.8 }, { type: 'sparks', at: [770, 560], amount: 0.6 }] },
            { at: 2100, sfx: 'step' }, { at: 2900, sfx: 'step' }, { at: 3700, sfx: 'step' },
          ],
        }),
        home.shot('low_angle_hero', -8, 'alab', 'bust', {
          alab: { at: [800, 240], props: ['hilt'], expression: 'smirk', pose: 'loom', turn: 0.2, keys: [{ at: 700, pose: 'offer', dur: 700, ease: 'over' }] },
        }, { sweep: [-10, 10], dy: -80, zoom: 0.94, line: say('a1e1_s04_alab_01', 'alab', 'forge', 'Theatrical, bored of his own authority. Rolls the word "Emperador".', 'Magbigay-pugay kayo sa Sugo ng Apoy-Bayan! Sa ngalan ni Emperador Magiting, kinukuha namin ang lahat ng magandang bakal sa pandayang ito!', 'Pay your respects to the Envoy of Apoy-Bayan! In the name of Emperor Magiting, we confiscate all high-grade steel in this forge!', {}) }),
        // The lens crosses to the far wall and stays on that side until he leaves: Alab on the right, the family on the left.
        home.shot('wide_establishing', 180, ['alab', 'daki', 'lira', 'kaelen'], 'full', {
          alab: { at: [240, 60], props: ['hilt'], pose: 'walk_stride', expression: 'smirk', looks: 'daki', keys: [{ at: 0, to: [430, 40], dur: 1700, ease: 'out', move: 'walk' }, { at: 1700, pose: 'loom', dur: 500 }] },
          daki: { pose: 'idle_breathe', expression: 'cold', looks: 'alab', keys: [{ at: 1500, pose: 'crossed', dur: 700 }] },
          lira: { at: [1100, -120], pose: 'rest', expression: 'shock', looks: 'alab', tremble: 1 },
          kaelen: { at: [1290, -60], props: ['bagaBack', 'hammer'], pose: 'idle_breathe', expression: 'cold', looks: 'alab' },
        }, {
          duration: 3000, transitionIn: 'dissolve', spatialAnchor: 'With the officer into the room, until everybody he has come for is in the picture', push: 0.06,
          cues: [{ at: 500, sfx: 'step', gain: 0.6 }, { at: 1050, sfx: 'step', gain: 0.6 }, { at: 1600, sfx: 'step', gain: 0.6 }],
        }),
        home.shot('medium_two_shot', 186, ['daki', 'lira'], 'waist', {
          daki: { pose: 'crossed', expression: 'cold', looks: 'alab' },
          lira: { pose: 'rest', expression: 'shock', looks: 'alab', tremble: 1 },
        }, {
          duration: 8800, spatialAnchor: 'In from the whole room to the old man who answers for it',
          line: say('a1e1_s04_daki_08', 'daki', 'forge', 'Bent, courteous, careful. He has rehearsed this for years.', 'Kamahalan, kakaunti pa lang po ang nagagawa namin ngayong buwan. Kulang pa po ang kita namin para...', 'My lord, we have finished so little this month. We have not yet earned enough to...', { at: 1100 }),
        }),
        home.shot('medium_two_shot', 166, ['alab', 'daki'], 'waist', {
          daki: { pose: 'crossed', expression: 'cold', looks: 'alab' },
          alab: { props: ['hilt'], expression: 'smirk', looks: 'daki', pose: 'loom', keys: [{ at: 0, to: [560, 30], pose: 'walk_stride', dur: 1500, move: 'walk', ease: 'out' }, { at: 1500, pose: 'offer', dur: 700 }, { at: 5200, pose: 'loom', expression: 'cold', dur: 600 }] },
        }, {
          duration: 9000,
          line: say('a1e1_s04_alab_09', 'alab', 'forge', 'Cuts him off. Does not even look at him.', 'Manahimik ka, matandang pilay!', 'Silence, you crippled old man!', { at: 900 }),
          cues: [{ at: 350, sfx: 'step', gain: 0.5 }, { at: 900, sfx: 'step', gain: 0.5 }, { at: 1450, sfx: 'step', gain: 0.5 }],
        }),
        home.shot('low_angle_hero', 160, 'alab', 'bust', {
          alab: { props: ['hilt'], expression: 'smirk', looks: 'daki', pose: 'loom', keys: [{ at: 2300, look: 0.7, expression: 'cold', dur: 900 }, { at: 3700, looks: 'kaelen', expression: 'smirk', dur: 700 }] },
        }, {
          duration: 7000, push: 0.06, dy: -70, spatialAnchor: 'His eyes leave the old man, go along the racks, and stop on the wrapped blade',
          line: say('a1e1_s04_alab_10', 'alab', 'forge', 'Greed, slowing him down. His eyes stop on the blade.', 'Ang espadang iyan sa likod ng binata... kakaiba ang kinang ng talim.', 'That sword on the boy\'s back... the blade has a strange shine.', { at: 500 }),
        }),
        home.shot('over_shoulder_left', 228, 'alab', 'bust', {
          alab: { props: ['hilt'], expression: 'smirk', looks: 'kaelen', pose: 'loom', keys: [{ at: 350, pose: 'point', dur: 420, ease: 'over' }] },
          kaelen: { props: ['bagaBack', 'hammer'], pose: 'idle_breathe', looks: 'alab', away: true },
        }, { focus: { from: 'kaelen', to: 'alab', at: 200, dur: 1000 }, spatialAnchor: 'From the hilt on Kaelen\'s back to the man who has just noticed it', line: say('a1e1_s04_alab_02', 'alab', 'forge', 'Soft greed. He has already decided it is his.', 'Kunin iyan bilang karagdagang buwis!', 'Take it, as an additional tax!', {}) }),
        home.shot('extreme_closeup', 196, 'kaelen', 'bust', { kaelen: { props: ['bagaBack', 'hammer'], pose: 'idle_breathe', expression: 'cold', looks: 'alab' } }, {
          line: say('a1e1_s04_kaelen_02', 'kaelen', 'forge', 'Polite on the surface, immovable underneath. The second half is steel.', 'Kunin na ninyo ang mga sibat sa sulok... pero walang hahawak sa espadang iyan.', 'You may take the ordinary spears in the corner... but no one lays a hand on that blade.', {}),
        }),
        // Nobody speaks. The old man walks in between the boy and the saber.
        home.shot('medium_two_shot', 176, ['daki', 'kaelen'], 'waist', {
          daki: { pose: 'crossed', expression: 'cold', looks: 'alab', keys: [{ at: 300, to: [740, 95], pose: 'walk_stride', dur: 1300, move: 'walk', ease: 'out' }, { at: 1600, pose: 'loom', dur: 600 }] },
          lira: { pose: 'rest', expression: 'shock', looks: 'alab', tremble: 1.2 },
        }, { duration: 3400, ambience: 'silence', score: null, cues: [{ at: 300, sfx: 'heartbeat' }, { at: 1500, sfx: 'heartbeat' }] }),
        home.shot('worm_eye_cathedral', 185, 'alab', 'waist', {
          alab: { at: [450, 30], props: ['saber'], expression: 'shout', looks: 'kaelen', pose: 'loom', keys: [{ at: 700, pose: 'coil_anticipation', dur: 260, ease: 'out' }, { at: 980, pose: 'slashUp', dur: 200, ease: 'over' }, { at: 3300, to: [310, 0], dur: 2000, move: 'walk' }] },
          // The fire makes the room for them: everybody gives ground.
          daki: { pose: 'loom', expression: 'shock', looks: 'alab', keys: [{ at: 900, to: [1650, -600], dur: 2600, ease: 'out', move: 'walk' }, { at: 2600, expression: 'cold' }] },
          lira: { pose: 'recoil', expression: 'shock', looks: 'alab', tremble: 1, keys: [{ at: 900, to: [1900, -700], dur: 2500, ease: 'out', move: 'walk' }, { at: 2600, pose: 'rest', dur: 500 }] },
          kaelen: { props: ['bagaBack', 'hammer'], pose: 'stance_low_guard', expression: 'cold', looks: 'alab', keys: [{ at: 1000, to: [1080, 0], dur: 1500, ease: 'out', move: 'walk' }] },
        }, {
          duration: 9200, light: { rim: '#ffcf6a', side: -1, brightness: 1.0 }, score: 'battle', to: { on: 'alab', size: 'full', dur: 1700 },
          line: say('a1e1_s04_alab_03', 'alab', 'forge', 'Laughs first, then explodes. Delighted to have an excuse for violence.', 'Matalas ang dila mo para sa isang hampaslupang Walang-Ningas! Alam mo bang isang kumpas ko lang, abo ka na?!', 'You have a sharp tongue for a Flameless wretch! Don\'t you know I can turn you to ash with one wave of my hand?!', {}),
          cues: [
            { at: 1000, sfx: 'ignite', flash: 'ember', shake: 0.45, vfx: [{ type: 'fire', at: 'alab.tip', dur: 4600, amount: 1.9 }, { type: 'ring', at: 'alab.hand', color: '255,140,50', amount: 0.8 }] },
            { at: 3000, sfx: 'ignite', gain: 0.6 },
          ],
        }),
        // Not with them behind him. He sends them to the kusina steps, and takes the fight down the empty end of the hall.
        home.shot('extreme_closeup', 200, 'kaelen', 'bust', {
          kaelen: { props: ['bagaBack', 'hammer'], pose: 'stance_low_guard', expression: 'cold', looks: 'alab', keys: [{ at: 1500, look: -0.6, dur: 350 }, { at: 2300, look: 0.8, dur: 350 }] },
        }, {
          duration: 5400, score: null, ambience: 'silence', push: 0.1, spatialAnchor: 'From the fire in the officer\'s hand to the boy who has just looked at his sister',
          line: say('a1e1_s04_lira_04', 'lira', 'forge', 'Crying out across the forge. Pure fear for him.', 'Kuya Kaelen, umiwas ka! Mag-iingat ka sa apoy niya!', 'Brother Kaelen, stay clear of him! Watch out for his fire!', { at: 800 }),
          cues: [{ at: 1500, sfx: 'heartbeat', gain: 0.6 }],
        }),
        ...alabDuel,
        ...([
        after.shot('high_angle_overlook', 150, 'alab', 'full', {
          alab: { props: ['hilt'], pose: 'kneel_exhausted', expression: 'shock', looks: 'kaelen', tremble: 3, keys: [{ at: 2300, pose: 'recoil', expression: 'shout', dur: 620, ease: 'over' }] },
        }, { line: say('a1e1_s04_alab_04', 'alab', 'forge', 'Disbelief first, then a shrill, humiliated cry.', 'A-ANO?! Ang espada ko... nabasag ng isang hamak na martilyo?!', 'W-WHAT?! My war sword... shattered by a common hammer?!', {}) }),
        // One of his own men, at the doors.
        after.shot('medium_two_shot', 150, 'guard', 'waist', {
          guard: { pose: 'idle_breathe', expression: 'shock', looks: 'kaelen', keys: [{ at: 500, pose: 'guard', dur: 400 }, { at: 3600, pose: 'idle_breathe', dur: 800 }], leaves: true },
        }, {
          alone: true, spatialAnchor: 'From the man on his knees to the men who were sure he could not lose',
          line: say('a1e1_s04_guard_01', 'guard', 'forge', 'A trained soldier, shaken out of his training.', 'Imposible! Paano nabasag ng isang Walang-Ningas ang bakal na binasbasan ng apoy?!', 'Impossible! How could a Flameless shatter steel that was blessed by fire?!', { at: 300 }),
        }),
        after.shot('extreme_closeup', 195, 'kaelen', 'bust', { kaelen: { props: ['bagaBack', 'hammer'], expression: 'cold', looks: 'alab', pose: 'idle_breathe', keys: [{ at: 1200, look: -0.5, dur: 500 }] } }, {
          score: null, ambience: 'silence', duration: 7600,
          line: say('a1e1_s04_kaelen_14', 'kaelen', 'forge', 'No triumph. A smith judging bad work.', 'Ang apoy na walang disiplina, sariling talim ang sinusunog.', 'Fire without discipline can do nothing but consume its own blade.', { at: 900 }),
        }),
        after.shot('low_angle_hero', 170, 'alab', 'waist', {
          alab: { props: ['hilt'], pose: 'recoil', expression: 'shout', looks: 'kaelen', tremble: 2, keys: [{ at: 1500, pose: 'point', dur: 400, ease: 'over' }] },
        }, {
          score: 'dread', cues: [{ at: 1400, sfx: 'ignite', gain: 0.8, vfx: { type: 'fire', at: 'alab.handB', dur: 7000, amount: 0.9 } }],
          line: say('a1e1_s04_alab_13', 'alab', 'forge', 'Humiliated and furious. The order at the end is a shriek.', 'Lapastangan! Buhay mo ang ibabayad mo rito! Mga kawal, sunugin ang pandayang ito at dakpin ang batang iyan!', 'Insolence! You will pay for this with your life! Soldiers, burn this whole forge and seize that boy!', { at: 200 }),
        }),
        // His hand goes to the hilt behind his shoulder. She sees it.
        after.shot('medium_two_shot', 190, 'kaelen', 'waist', {
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'angry', looks: 'alab', keys: [{ at: 500, pose: 'reachUp', dur: 900 }] },
        }, {
          alone: true, duration: 4000, ambience: 'silence', light: { rim: '#8fd0ff', side: 1, brightness: 0.95 },
          line: say('a1e1_s04_lira_05', 'lira', 'forge', 'From across the room. Begging.', 'Huwag, Kuya!', 'Don\'t, Brother!', { at: 1800 }),
          cues: [{ at: 900, sfx: 'hum', gain: 0.6, vfx: { type: 'frostMist', at: 'kaelen.hand', dur: 3000, amount: 0.7 } }],
        }),
        after.shot('low_angle_hero', 182, 'daki', 'full', {
          daki: { at: [1400, -400], props: ['pouch'], pose: 'loom', expression: 'cold', turn: 0.1, eyeGlow: '#ffb52e', keys: [{ at: 300, to: [720, -70], dur: 2400, ease: 'linear', move: 'walk' }] },
        }, {
          duration: 10800, ambience: 'dread', light: { rim: '#ffc24a', side: -1, brightness: 1.05 }, ambient: ['embers', 'rocks'], score: 'dread', to: { on: 'daki', size: 'waist', dur: 3000 },
          line: say('a1e1_s04_daki_01', 'daki', 'forge', 'Low, calm, filling the whole room. The words are humble. The voice is not.', 'Huminahon po kayo, Panginoong Alab! Patawarin ninyo ang anak ko. Bata pa siya, hindi pa niya alam ang batas ng Imperyo.', 'Calm yourself, Lord Alab! Forgive the rashness of my son, who knows nothing of the Empire\'s laws.', { at: 2700 }),
          cues: [
            { at: 100, sfx: 'rumble', gain: 1.1, tremor: { dur: 4900, power: 0.3 } }, { at: 200, vfx: { type: 'aura', at: 'daki.feet', dur: 5200, amount: 2.4, color: '255,176,50' } }, { at: 900, sfx: 'step', shake: 'light' }, { at: 1650, sfx: 'step', shake: 'light' }, { at: 2400, sfx: 'step', shake: 'light' },
            { at: 1100, sfx: 'swell' }, { at: 2700, sfx: ['gong', 'bigHit', 'sting'], shake: 0.5, vfx: { type: 'ring', at: 'daki.chest', color: '255,200,90', amount: 1.3, dur: 900 } },
          ],
        }),
        after.shot('medium_two_shot', 168, ['alab', 'daki'], 'waist', {
          alab: { props: ['hilt'], pose: 'recoil', expression: 'shock', looks: 'daki', tremble: 2, keys: [{ at: 1100, pose: 'idle_breathe', dur: 1000 }] },
          daki: { props: ['pouch'], pose: 'loom', expression: 'cold', looks: 'alab', keys: [{ at: 600, pose: 'offer', dur: 900 }] },
        }, { line: say('a1e1_s04_daki_02', 'daki', 'forge', 'Flat and businesslike.', 'Heto po ang tatlong buwang ipon namin. Pilak, at purong asero.', 'Here is three months\' worth of silver and pure steel.', {}), cues: [{ at: 1200, sfx: 'coins' }] }),
        after.shot('extreme_closeup', 216, 'daki', 'bust', { daki: { props: ['pouch'], expression: 'cold', looks: 'alab', pose: 'loom' } }, {
          push: 0.1, line: say('a1e1_s04_daki_03', 'daki', 'forge', 'Almost kind. The threat is in the last words.', 'Sapat na po siguro ito para palitan ang nasira ninyong espada... at para makalimutan ang nangyari ngayon.', 'Perhaps it is enough to replace your broken weapon... and to forget what happened today.', {}), cues: [{ at: 400, sfx: 'heartbeat', gain: 0.6 }],
        }),
        after.shot('wide_establishing', 182, ['alab', 'daki', 'kaelen'], 'full', {
          alab: { props: ['pouch'], expression: 'angry', looks: 'daki', pose: 'offer', tremble: 1.4, keys: [{ at: 2700, pose: 'walk_stride', looks: [-600, 60], dur: 400 }, { at: 2900, to: [-560, 80], dur: 3300, ease: 'inOut', move: 'walk' }], leaves: true },
          daki: { looks: 'alab', pose: 'loom', expression: 'cold' },
          kaelen: { props: ['bagaBack'], looks: 'alab', pose: 'idle_breathe', expression: 'cold' },
        }, {
          duration: 8700,
          line: say('a1e1_s04_alab_05', 'alab', 'forge', 'Through his teeth, already backing away.', 'Hmp! Pasalamat ka sa matandang ito, hampaslupa! Sa susunod na magkita tayo, abo na lang ang matitira sa iyo!', 'Hmph! Be grateful to this old man, wretch! The next time our paths cross, only ash will be left of you!', {}),
          cues: [{ at: 200, sfx: 'coins' }, { at: 3400, sfx: 'step' }, { at: 4000, sfx: 'step' }, { at: 4600, sfx: 'step', gain: 0.6 }, { at: 5200, sfx: 'step', gain: 0.4 }],
        }),
        // What is left when he has gone.
        after.shot('wide_establishing', 192, ['daki', 'kaelen'], 'full', {
          daki: { pose: 'idle_breathe', expression: 'cold', turn: 0.3, keys: [{ at: 1900, pose: 'cough', expression: 'pain', dur: 400 }, { at: 3700, pose: 'rest', expression: 'closed', dur: 900 }] },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'neutral', looks: 'daki', keys: [{ at: 2200, to: [925, -60], pose: 'walk_stride', expression: 'shock', dur: 900, move: 'walk' }, { at: 3100, pose: 'touch', reach: 'daki.shoulder', dur: 600 }] },
          lira: { at: [1130, -150], pose: 'rest', expression: 'sad', looks: 'daki' },
        }, { duration: 5600, ambience: 'silence', sweep: [-9, 9], cues: [{ at: 1950, sfx: 'cough', vfx: { type: 'ashBurst', at: 'daki.head', amount: 0.25 } }, { at: 4000, sfx: 'crackle', gain: 0.6 }] }),
        after.shot('medium_two_shot', 184, ['kaelen', 'daki'], 'waist', {
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'angry', looks: 'daki', keys: [{ at: 2600, pose: 'offer', dur: 700 }] },
          daki: { pose: 'rest', expression: 'cold', looks: 'kaelen' },
        }, {
          duration: 9500,
          line: say('a1e1_s04_kaelen_07', 'kaelen', 'forge', 'The first time he has raised his voice to this man. Hurt more than anger.', 'Ama! Bakit ninyo ibinigay ang lahat ng ipon natin sa mga ganid na iyon?! Kaya ko silang patumbahin bago pa sila makalabas ng pinto!', 'Father! Why did you give all our savings to those greedy men?! I could have dropped them before they reached the door!', { at: 120, lead: 300 }),
        }),
        after.shot('extreme_closeup', 170, 'daki', 'bust', {
          daki: { pose: 'crossed', expression: 'shout', looks: 'kaelen', keys: [{ at: 1900, expression: 'pain' }, { at: 4300, expression: 'sad' }] },
        }, {
          duration: 11000, push: 0.1,
          line: say('a1e1_s04_daki_06', 'daki', 'forge', 'It breaks out of him. Then slower, and heavier.', 'At pagkatapos mong patumbahin ang anim na iyon, Kaelen? Isang buong batalyon ang bababa mula sa Kabisera para sunugin ang Bantay-Bato!', 'And after you drop six soldiers, Kaelen? A whole battalion of Apoy-Bayan will come down from the Capital to burn Bantay-Bato!', { at: 400 }),
        }),
        after.shot('extreme_closeup', 210, 'kaelen', 'face', {
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'shock', looks: 'daki', keys: [{ at: 1500, expression: 'sad' }] },
        }, { duration: 3400, join: 'match' }),
        // The bandage. It is what this quarrel has been about from the first word.
        after.shot('medium_two_shot', 178, ['kaelen', 'daki'], 'waist', {
          daki: { pose: 'rest', expression: 'cold', looks: 'kaelen', keys: [{ at: 500, to: [735, -70], pose: 'walk_stride', dur: 1100, move: 'walk', ease: 'out' }, { at: 1600, pose: 'touch', reach: 'kaelen.forearm', dur: 700 }] },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'sad', looks: 'daki', keys: [{ at: 2100, expression: 'shock' }] },
        }, {
          duration: 6900, spatialAnchor: 'The old man crosses to him and takes hold of the bandaged arm',
          line: say('a1e1_s04_daki_11', 'daki', 'forge', 'Low and urgent, close to him.', 'Makinig kang mabuti sa akin. Ang pilak ay madaling kitain...', 'Listen to me carefully. Silver is easily earned...', { at: 1900 }),
          cues: [{ at: 800, sfx: 'step', gain: 0.4 }, { at: 1350, sfx: 'step', gain: 0.4 }],
        }),
        // Under the linen, something answers.
        after.shot('extreme_closeup', 178, 'kaelen', 'bust', {
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'shock', looks: 'daki', tremble: 1.4 },
        }, {
          duration: 3000, dx: 60, dy: 185, zoom: 1.45, light: { rim: '#b48cff', side: 1, brightness: 0.92 }, ambience: 'silence', spatialAnchor: 'The bandage he is holding, and what stirs beneath it',
          cues: [{ at: 300, sfx: 'heartbeat' }, { at: 800, sfx: 'hum', gain: 0.35 }, { at: 1500, sfx: 'heartbeat', gain: 0.8 }],
        }),
        after.shot('extreme_closeup', 170, 'daki', 'bust', {
          daki: { pose: 'rest', expression: 'cold', looks: 'kaelen', keys: [{ at: 3500, expression: 'sad' }] },
        }, {
          duration: 10300, push: 0.08,
          line: say('a1e1_s04_daki_12', 'daki', 'forge', 'Lower still. This is the thing he is truly afraid of.', 'Pero kapag nalaman ng Imperyo o ng Orden ng Puting Kaliskis kung ano ang dumadaloy sa ugat mo, walang matitirang buhay sa bayang ito.', 'But if the Empire or the Order of the Pale Scale learns what flows in your veins, no one in this town will be left alive.', { at: 600 }),
        }),
        after.shot('extreme_closeup', 210, 'kaelen', 'face', {
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'shock', looks: 'daki', keys: [{ at: 1500, expression: 'neutral' }, { at: 3800, expression: 'sad' }] },
        }, {
          duration: 14400, push: 0.1,
          line: say('a1e1_s04_kaelen_11', 'kaelen', 'forge', 'He has carried the question for years.', 'Itong pilat ko... galing ito sa sunog, sampung taon na ang nakalipas, noong nawala si Soren. Pero hindi dapat nanlalamig ang paso, Ama. Ano po ba talaga ang itinatago ninyo sa akin?', 'This scar... I got it in the fire ten years ago, when we lost Soren. But a burn should not run cold, Father. What are you really hiding from me?', { at: 1500 }),
        }),
        // He opens his mouth to tell him. The fire settles. He does not.
        after.shot('extreme_closeup', 170, 'daki', 'face', {
          daki: { pose: 'rest', expression: 'shock', looks: 'kaelen', keys: [{ at: 1300, expression: 'closed', dur: 500 }, { at: 2500, expression: 'sad', dur: 500 }] },
        }, { duration: 3800, ambience: 'silence', cameraMove: 'static_ma_pause', push: 0.02, cues: [{ at: 500, sfx: 'heartbeat', gain: 0.6 }, { at: 1700, sfx: 'crackle', gain: 0.6 }] }),
        after.shot('extreme_closeup', 172, 'lira', 'bust', { lira: { pose: 'clutch', expression: 'shock', looks: [750, 980], keys: [{ at: 2600, looks: 'daki', dur: 500 }] } }, {
          early: { sfx: 'bell', ms: 1500, gain: 0.8 }, spatialAnchor: 'The answer is on his lips when the mine answers first',
          line: say('a1e1_s04_lira_07', 'lira', 'forge', 'Recognising the sound, and going cold.', 'Ang kampana sa minahan! Tumutunog lang iyan kapag may gumuho sa ilalim!', 'The bell of the deep mine! They only ring it when something has caved in underground!', { at: 700 }),
          cues: [{ at: 0, sfx: ['rumble', 'bell'], tremor: { dur: 2600, power: 0.4 } }, { at: 2500, sfx: 'bell' }, { at: 5000, sfx: 'bell', gain: 0.8 }],
        }),
        after.shot('extreme_closeup', 170, 'daki', 'bust', {
          daki: { pose: 'rest', expression: 'sad', looks: 'kaelen', keys: [{ at: 700, expression: 'warm' }] },
        }, {
          duration: 6600, join: 'match',
          line: say('a1e1_s04_daki_13', 'daki', 'forge', 'Under his breath, staring at the floor. The thing he has waited for all these years.', 'Hindi pagguho ang dahilan niyan... nagsisimula na ang kinatatakutan ko.', 'It is no cave-in... What I have feared has begun.', { at: 700 }),
        }),
        // He looks at the boy, then at the hand that wears no ring, and decides.
        after.shot('wide_establishing', 176, ['kaelen', 'daki', 'lira'], 'full', {
          daki: { pose: 'rest', expression: 'sad', looks: 'kaelen', keys: [{ at: 1200, to: [745, -80], pose: 'walk_stride', dur: 1500, move: 'walk' }, { at: 2700, pose: 'touch', reach: 'kaelen.shoulder', dur: 900 }] },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'sad', looks: 'daki' },
          lira: { at: [1065, -150], pose: 'rest', expression: 'sad', looks: 'kaelen' },
        }, {
          duration: 9600, to: { on: ['kaelen', 'daki'], size: 'waist' },
          line: say('a1e1_s04_daki_07', 'daki', 'forge', 'An order, quiet and quick. A general who has packed in the night before.', 'Lira, ihanda mo ang mga gamot mo, at magbalot ka ng pagkain para sa tatlong araw. Ngayon na.', 'Lira, ready your medicines and pack food for three days. Right now.', { at: 2400 }),
          cues: [{ at: 1500, sfx: 'step', gain: 0.4 }, { at: 2100, sfx: 'step', gain: 0.4 }],
        }),
        after.shot('extreme_closeup', 170, 'lira', 'bust', { lira: { pose: 'rest', expression: 'shock', looks: 'daki' } }, {
          line: say('a1e1_s04_lira_06', 'lira', 'forge', 'Small and stunned.', 'Po?! Aalis po tayo sa bayan?!', 'What?! We are leaving town?!', { at: 400 }),
        }),
        // He ties the old leather round it himself, and puts the strap over the boy's shoulder.
        after.shot('medium_two_shot', 178, ['kaelen', 'daki'], 'waist', {
          daki: { pose: 'rest', expression: 'cold', looks: 'kaelen', keys: [{ at: 700, pose: 'touch', reach: 'kaelen.shoulder', dur: 700 }] },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'neutral', looks: 'daki' },
        }, {
          push: 0.1, cues: [{ at: 900, sfx: 'hum', gain: 0.35, vfx: { type: 'frostMist', at: 'kaelen.chest', dur: 2600, amount: 0.4 } }],
          line: say('a1e1_s04_daki_15', 'daki', 'forge', 'Each word pressed into him like a seal.', 'Ikabit mo ito sa likod mo, Kaelen, at huwag na huwag mong bibitiwan kahit sa pagtulog mo.', 'Strap this to your back, Kaelen, and never let it go, not even in your sleep.', { at: 500 }),
        }),
        // What he tells them next, he learned from walls nobody else was allowed to read.
        {
          insert: { id: 'mural' }, join: 'dissolve', ambience: 'shrine', score: 'pale', spatialAnchor: 'From the leather in his hands to the story it was cut to hide',
          line: say('a1e1_s04_daki_16', 'daki', 'whisper_mind', 'A legend told by a man who knows it is a lie.', 'Apat na raang taon nang itinuturo sa atin na lima lang ang Veritas Shard na nilikha ni Bathala-Ulan para ikulong ang Bakunawa.', 'For four hundred years, history has taught that Bathala-Ulan made only five Veritas Shards to seal away the Bakunawa.', { at: 700 }),
          cues: [{ at: 200, sfx: 'choir', gain: 0.4 }, { at: 3000, sfx: 'glint', gain: 0.4 }, { at: 5200, sfx: 'gong', gain: 0.35 }],
        },
        {
          insert: { id: 'mural', sixth: true }, join: 'match', ambience: 'shrine',
          line: say('a1e1_s04_daki_17', 'daki', 'whisper_mind', 'Slower. The part nobody is supposed to know.', 'Pero ang nagpabitak sa lupa kanina... isang sinaunang selyo. Apat na raang taon na itong nakabaon, at kinalimutan na ng lahat.', 'But the earth that cracked today... it came from an ancient seal, buried and forgotten for four hundred years.', { at: 500 }),
          cues: [{ at: 1500, sfx: ['hum', 'heartbeat'], gain: 0.7 }, { at: 3800, sfx: 'heartbeat' }, { at: 5600, sfx: 'rumble', gain: 0.5, tremor: { dur: 1800, power: 0.15 } }],
        },
        after.shot('extreme_closeup', 210, 'kaelen', 'bust', {
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'cold', looks: 'daki' },
        }, {
          join: 'dissolve', push: 0.1,
          line: say('a1e1_s04_kaelen_15', 'kaelen', 'forge', 'Working it out aloud. Resolute.', 'Kung may gumigising sa ilalim ng minahan, siguradong magpapadala ng mga Inkisisyon ang Orden ng Puting Kaliskis.', 'If something is waking under the mine, the Order of the Pale Scale is sure to send its Inquisitors.', { at: 500 }),
        }),
        // Through the slats: the pass, and a thread of white lights coming down it.
        {
          duration: 7000, locationId: 'bantay_bato_cliff', backdrop: { night: true, ledge: true, torches: true }, ambience: 'cliff', ambient: ['ash', 'motes'], light: { rim: MOON, side: 1, brightness: 0.86 }, join: 'dissolve', score: 'pale', spatialAnchor: 'Where the old man is looking: the mountain pass, and what is coming down it',
          ...lens('wide_establishing', 720, { sweep: [-10, 8], y: 420, zoom: 1.02, to: { x: 1010, y: 430, zoom: 1.5 }, ease: 'inOut' }),
          line: say('a1e1_s04_daki_18', 'daki', 'forge', 'Flat. He is already counting them.', 'Hindi lang sila magpapadala, Kaelen... narito na ang kanilang mga asong pangaso.', 'They will do more than send them, Kaelen... their hunting hounds are already here.', { at: 1100 }),
          cues: [{ at: 300, sfx: 'bell' }, { at: 3200, sfx: 'bell', gain: 0.8 }, { at: 5600, sfx: 'bell', gain: 0.7 }],
        },
        ] as Beat[]).map((b): Beat => ({ ...b, backdrop: { ...b.backdrop, dusk: 1, tongs: false, down: 1350 } })),
      ]),
    },
    kalahatingTinapay,
    // ------------------------------------------------------------------ 5
    {
      id: 'batingaw-ng-dapithapon',
      title: { tl: 'Batingaw ng Dapithapon', en: 'The Evening Bell' },
      backdrop: { id: 'bantay_bato_cliff', night: true, ledge: true, torches: true },
      ambience: 'cliff',
      ambient: ['ash'],
      light: { rim: MOON, side: 1, brightness: 0.86 },
      score: 'pale',
      beats: staged('bantay_bato_cliff', [
        // Three people come to Bantay-Bato on the same night. She is the first.
        ridge.shot('wide_establishing', 186, 'tala', 'wide', {
          tala: { props: ['hood'], pose: 'idle_breathe', turn: -0.3, silhouette: true, eyeGlow: '#ff3a48' },
        }, { duration: 4800, transitionIn: 'visual_match_cut', echo: { at: [0.62, 0.4], color: '159,184,234' }, spatialAnchor: 'The white lights he counted, seen from the ridge above them', ambient: ['ash', 'motes'], sweep: [-8, 6], cues: [{ at: 600, sfx: 'whoosh', gain: 0.4, vfx: { type: 'gale', dur: 3000, amount: 0.4, angle: 180 } }, { at: 3200, sfx: 'bell', gain: 0.5 }] }),
        ridge.shot('extreme_closeup', 160, 'tala', 'bust', {
          tala: { props: ['hood'], pose: 'idle_breathe', expression: 'cold', turn: -0.4, eyeGlow: '#ff3a48', keys: [{ at: 3600, look: 0.5, expression: 'sad', dur: 700 }] },
        }, {
          push: 0.12, ambient: ['ash', 'motes'], join: 'match',
          line: say('a1e1_s05_tala_10', 'tala', 'whisper_mind', 'Cool on top. The word "ama" costs her something.', 'Palihim na nagpadala ng Null-Iron sa bayang ito ang mga kawal ng ama ko... kailangan kong malaman kung bakit, bago sumiklab ang digmaan.', 'My father\'s garrison sent a secret cargo of Null-Iron to this town... I must learn the truth before war breaks out.', { style: 'thought', at: 700 }),
          cues: [{ at: 1200, vfx: { type: 'fire', at: 'tala.chest', dur: 900, amount: 0.15, color: '255,60,60' } }],
        }),
        // The lower gate. White, silver, and not one of them out of step.
        gate.shot('worm_eye_cathedral', 0, ['soren'], 'full', {
          hound: { props: ['halberd'], pose: 'idle' }, guard: { pose: 'idle' },
          soren: { props: ['chains'], pose: 'walk_stride', expression: 'cold', turn: 0, silhouette: true, eyeGlow: '#dfeaff', keys: [{ at: 0, to: [800, -60], dur: 3400, ease: 'linear', move: 'walk' }, { at: 3400, pose: 'loom', dur: 600 }] },
        }, {
          duration: 5200, locationId: 'bantay_bato_plaza_storm', backdrop: { soldiers: true }, ambience: 'plaza', ambient: ['ash'], light: { rim: '#dfeaff', side: 1, brightness: 0.86 }, grade: 'cold', join: 'dissolve', early: { sfx: 'chain', ms: 900, gain: 0.5 }, spatialAnchor: 'Down from the ridge to the gate the torches have reached',
          cues: [500, 1250, 2000, 2750].map((at) => ({ at, sfx: ['step' as const, 'chain' as const], gain: 0.7 })),
        }),
        gate.shot('extreme_closeup', 14, 'soren', 'bust', {
          soren: { props: ['chains'], pose: 'loom', expression: 'closed', turn: -0.2, keys: [{ at: 700, expression: 'cold', dur: 260 }] },
        }, {
          locationId: 'bantay_bato_plaza_storm', backdrop: { soldiers: true }, ambience: 'plaza', ambient: ['ash'], light: { rim: '#dfeaff', side: 1, brightness: 0.95 }, grade: 'cold', push: 0.1,
          line: say('a1e1_s05_soren_01', 'soren', 'open_sky', 'No heat in it at all. An order read off ice.', 'Isara ang lahat ng daan palabas ng Bantay-Bato. Walang lalabas hangga\'t hindi nasusuri ang dugo.', 'Seal every way out of Bantay-Bato. No one leaves without passing the test of blood.', { at: 1000 }),
          cues: [{ at: 700, sfx: 'glint', gain: 0.5 }, { at: 5000, sfx: 'chain', gain: 0.4 }],
        }),
        // And miles under all of them, something opens its eye.
        {
          duration: 5600, insert: { id: 'eclipse-shard' }, ambience: 'silence', score: null, join: 'dissolve', spatialAnchor: 'Straight down, through the street, the mine and the dark',
          cues: [{ at: 300, sfx: 'drip' }, { at: 1500, sfx: ['hum', 'heartbeat'] }, { at: 2900, sfx: ['gong', 'heartbeat'], tremor: { dur: 1800, power: 0.3 } }, { at: 4300, sfx: 'heartbeat' }],
        },
        pulse.shot('medium_two_shot', 18, 'kaelen', 'waist', {
          kaelen: { props: ['bagaBack', 'brandLit'], pose: 'idle_breathe', expression: 'neutral', turn: 0.2, tremble: 1, keys: [{ at: 350, pose: 'clutch', expression: 'pain', dur: 260 }, { at: 3800, expression: 'shock', look: 0, dur: 500 }] },
          lira: { pose: 'rest', expression: 'shock', looks: 'kaelen' }, daki: { pose: 'rest', expression: 'cold', looks: 'kaelen' },
        }, {
          locationId: 'black_cinder_forge', backdrop: { night: true, frost: 0.25 }, ambience: 'dread', ambient: ['embers', 'motes'], light: { rim: '#b48cff', side: 1, brightness: 0.92 }, join: 'match', push: 0.14, spatialAnchor: 'The same beat, in the boy\'s chest',
          line: say('a1e1_s05_kaelen_10', 'kaelen', 'forge', 'The breath knocked out of him. Listening.', 'Ang tibok na iyon sa ilalim ng lupa...', 'That heartbeat beneath the earth...', { at: 1400 }),
          cues: [{ at: 300, sfx: 'heartbeat', shake: 0.25, vfx: { type: 'ring', at: 'kaelen.chest', color: '180,140,255', amount: 0.9, dur: 900 } }, { at: 1500, sfx: 'heartbeat', vfx: { type: 'bluevein', at: 'kaelen.handB', to: 'kaelen.chest', dur: 3000 } as never }, { at: 2700, sfx: 'heartbeat' }],
        }),
        pulse.shot('extreme_closeup', 4, 'kaelen', 'face', {
          kaelen: { props: ['bagaBack'], pose: 'clutch', expression: 'shock', turn: 0.1, tremble: 0.8, eyeGlow: '#ffb52e' },
        }, {
          duration: 5400, locationId: 'black_cinder_forge', backdrop: { night: true, frost: 0.25 }, ambience: 'silence', light: { rim: '#b48cff', side: 1, brightness: 1 }, push: 0.2,
          line: say('a1e1_s05_kaelen_11', 'kaelen', 'forge', 'Wonder and terror in one breath.', '...tinatawag nito ang pangalan ko!', '...it is calling my name!', { at: 500 }),
          cues: [{ at: 0, sfx: 'heartbeat' }, { at: 900, sfx: 'swell' }, { at: 3200, sfx: ['gong', 'sting'], shake: 0.4 }],
        }),
      ]),
    },
  ],
};
