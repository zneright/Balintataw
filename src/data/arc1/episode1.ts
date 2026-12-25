import type { Episode } from '../../types/episode';
import { smear } from '../../engine/SakugaCombatEngine';
import { actor, blow, deep, hammering, lens, say, shoulder, staged } from '../shots';
import { alabDuel } from './fights/alab';

const EMBER = '#ff8a3c';
const FROST = '#a9dcff';
const MOON = '#9fb8ea';
const forgeStrikes = [1100, 2100, 3100, 4100, 5000, 5900, 7000];
/** A hammer blow seen from the side: arc, sparks, and the anvil's answer. */
const swing = (t: number, power = 0.8) => [
  { at: t - 60, vfx: smear(t, [800, 470], 95, 'steel', { sweep: 150, radius: 250, dur: 170 }).vfx },
  { at: t, sfx: 'anvil' as const, gain: 0.85, shake: 0.24 * power, hitStop: 40, kick: { angle: 90, power: 0.2 * power }, vfx: { type: 'sparks' as const, at: [800, 560] as [number, number], amount: power } },
];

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
      beats: staged('bantay_bato_cliff', [
        {
          duration: 9200,
          ...lens('wide_establishing', 1060, { sweep: [-14, 10], y: 210, zoom: 1.7, to: { x: 860, y: 430, zoom: 1.04 }, ease: 'inOut' }),
          line: say('a1e1_s01_narrator_01', null, 'open_sky', 'An elder by a dying fire. Slow, grave, no hurry at all.', 'Noong basagin ng mga diyos ang langit, hindi ulan ang bumuhos sa lupa, kundi abo.', 'When the gods shattered the heavens, it was not rain that fell upon the earth, but ash.', { at: 900 }),
          cues: [{ at: 100, sfx: 'rumble' }, { at: 300, vfx: { type: 'rocks', dur: 8800 } }],
        },
        {
          card: { variant: 'series', kicker: { tl: 'Arc 1, Episode 1', en: 'Arc 1, Episode 1' }, tl: 'Ang Pandayang Walang Ningas', en: 'The Flameless Forge', baybayin: 'ᜈᜒᜅᜐ᜔' },
          cues: [{ at: 200, sfx: 'gong' }, { at: 1500, sfx: ['bigHit', 'shatter'], shake: 0.6 }, { at: 2300, sfx: 'kulintang' }],
        },
        {
          // The road along the edge. Ordinary people, going to work under a black sun.
          duration: 7800, backdrop: { ledge: true },
          ...lens('medium_two_shot', 700, { view: 80, y: 430, zoom: 1.1, to: { x: 930, y: 430, zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            actor('minerB', 160, { pose: 'walk_stride', turn: 0.9, keys: [{ at: 0, x: 1180, dur: 7700, ease: 'linear' }] }),
            actor('miner', 420, { pose: 'walk_stride', turn: 0.9, keys: [{ at: 0, x: 1400, dur: 7700, ease: 'linear' }] }),
          ],
          line: say('a1e1_s01_narrator_02', null, 'open_sky', 'The same elder, colder. State it as law, not as sorrow.', 'Mula noon, sa dugo sinusukat ang tao, at sa apoy sinusukat ang dugo.', 'Since then, blood has been the measure of a man, and flame the measure of blood.', { at: 500 }),
          cues: [0.6, 1.5, 2.4, 3.3, 4.2, 5.1].map((s) => ({ at: s * 1000, sfx: 'step' as const, gain: 0.3 })),
        },
        {
          duration: 6400,
          ...lens('worm_eye_cathedral', 820, { view: -35, y: 300, zoom: 1.24, rot: -2, to: { x: 1000, y: 210, zoom: 1.5, rot: 1 }, ease: 'inOut' }),
          line: say('a1e1_s01_narrator_05', null, 'open_sky', 'Looking up as he says it. Awe that has long since turned to bitterness.', 'Sa itaas, nakabaligtad ang mga templong hindi na sumasagot sa dasal.', 'Above them hang the upturned temples, which no longer answer prayer.', { at: 700 }),
          cues: [{ at: 400, sfx: 'choir', gain: 0.35 }],
        },
        {
          duration: 6000, backdrop: { ledge: true },
          ...lens('high_angle_overlook', 760, { y: 470, zoom: 1.02, rot: -1.4, to: { x: 860, y: 500, zoom: 1.16, rot: 0.8 } }),
          cast: [actor('minerB', 980, { pose: 'rest', turn: -0.5, tremble: 0.4 }), actor('miner', 560, { pose: 'kneel', turn: 0.6, keys: [{ at: 2700, pose: 'idle_breathe', dur: 1000 }] })],
          line: say('a1e1_s01_narrator_03', null, 'open_sky', 'Two short verdicts. Leave a full breath between them.', 'Ang may ningas ay naghahari. Ang may baga ay naglilingkod.', 'Those with flame rule. Those with embers serve.'),
          cues: [{ at: 1500, sfx: 'rumble', gain: 0.6, tremor: { dur: 1300, power: 0.18 } }],
        },
        {
          duration: 7600,
          ...lens('wide_establishing', 800, { sweep: [8, -4], y: 440, zoom: 1.08, to: { x: 1320, y: 420, zoom: 2.2 }, ease: 'inOut' }),
          line: say('a1e1_s01_narrator_04', null, 'open_sky', 'Lean in. Let warmth and a little wonder enter on "isinilang".', 'At dito sa Bantay-Bato, sa gilid ng bangin ng mundo, may isinilang na batang wala kahit katiting na ningas.', 'And here in Bantay-Bato, on the lip of the world\'s abyss, a child was born without so much as a spark.'),
          cues: [{ at: 4600, sfx: 'anvil', gain: 0.35 }, { at: 5600, sfx: 'anvil', gain: 0.5 }, { at: 6600, sfx: 'anvil', gain: 0.75 }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'itim-na-baga',
      title: { tl: 'Ang Itim na Baga', en: 'The Black Cinder Forge' },
      card: { tl: 'Ang Itim na Baga', en: 'The Black Cinder Forge', baybayin: 'ᜊᜄ' },
      backdrop: { id: 'black_cinder_forge' },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: EMBER, side: 1 },
      beats: staged('black_cinder_forge', [
        {
          duration: 5600, backdrop: { anvil: true },
          ...lens('low_angle_hero', 660, { view: 180, sweep: [-18, 14], y: 440, zoom: 1.02, to: { x: 820, y: 452, zoom: 1.2 }, ease: 'inOut' }),
          cast: [actor('kaelen', 800, { y: 915, props: ['hammer'], turn: 0.15, look: 0, pose: 'hammerUp', keys: hammering([900, 2050, 3200, 4350]) })],
          cues: [900, 2050, 3200, 4350].flatMap((t) => swing(t)),
        },
        {
          duration: 3000, backdrop: { anvil: true },
          ...lens('macro_footwork', 800, { view: 180, y: 700, zoom: 1.9, to: { zoom: 2.05 } }),
          cast: [actor('kaelen', 800, { y: 915, props: ['hammer'], turn: 0.15, pose: 'hammerUp', keys: hammering([800, 2050]) })],
          cues: [800, 2050].flatMap((t) => [...swing(t, 0.9), { at: t + 20, vfx: { type: 'kickup' as const, at: [690, 912] as [number, number], amount: 0.8, angle: -120 } }]),
        },
        {
          ...lens('medium_two_shot', 400, { view: -40, y: 400, zoom: 1.4 }),
          cast: [
            actor('minerB', 540, { pose: 'laugh', expression: 'warm', turn: 0.8 }),
            actor('miner', 280, { props: ['flame'], pose: 'idle_breathe', expression: 'smirk', turn: 1, keys: [{ at: 300, pose: 'jeer', dur: 420, ease: 'over' }] }),
          ],
          line: say('a1e1_s02_miner_01', 'miner', 'forge', 'Loud, playing to his friend. Enjoys his own joke.', 'Hoy, Walang-Ningas! Gusto mong pahiramin kita ng apoy? Baka manigas ka sa sarili mong pandayan!', 'Hey, Flameless! Want me to lend you some fire? You might freeze in your own forge!'),
          cues: [{ at: 350, sfx: 'ignite', gain: 0.4 }, { at: 400, vfx: { type: 'fire', at: 'miner.tip', dur: 5200, amount: 0.35 } }],
        },
        {
          ...lens('over_shoulder_right', 640, { view: -60, y: 370, zoom: 1.35 }),
          cast: [
            actor('miner', 330, { props: ['flame'], pose: 'jeer', expression: 'smirk', turn: 0.9 }),
            actor('minerB', 610, { pose: 'laugh', expression: 'shout', turn: 0.7 }),
            shoulder('kaelen', 'right'),
          ],
          line: say('a1e1_s02_minerB_01', 'minerB', 'forge', 'Wheezing with laughter. Pushes the insult too far.', 'Panday na walang apoy! Para kang ibong walang pakpak. Pati uod, pagtatawanan ka!', 'A smith with no fire! You\'re a bird with no wings. Even the worms will laugh at you!'),
          cues: [{ at: 0, vfx: { type: 'fire', at: 'miner.tip', dur: 5600, amount: 0.3 } }],
        },
        {
          duration: 4200,
          ...lens('extreme_closeup', 800, { view: 180 }),
          cast: [actor('kaelen', 800, { expression: 'neutral', look: -0.6, turn: -0.4, keys: [{ at: 1500, expression: 'cold', turn: 0.1, look: 0, dur: 420 }] })],
          line: { ...say('a1e1_s02_kaelen_01', 'kaelen', 'forge', 'Low and level, hiding rage beneath respect. Do not raise the voice.', 'Hindi apoy ang humuhubog sa bakal.', 'It isn\'t fire that shapes steel.', { at: 1000 }), at: 1300 },
        },
        {
          duration: 2900, backdrop: { anvil: true },
          ...lens('low_angle_hero', 800, { view: 135, sweep: [-12, 14], y: 440, zoom: 1.2, to: { y: 446, zoom: 1.36 }, dur: 1500, ease: 'inOut' }),
          cast: [actor('kaelen', 800, { y: 915, props: ['hammer'], expression: 'angry', eyeGlow: '#ffb52e', pose: 'idle_breathe', turn: 0.15, keys: [{ at: 300, pose: 'hammerUp', dur: 900, ease: 'out' }, { at: 1420, pose: 'hammerDown', dur: 80, ease: 'linear' }, { at: 1420, expression: 'shout' }] })],
          line: say('a1e1_s02_kaelen_02', 'kaelen', 'forge', 'Barely a whisper, on the in-breath before the swing.', 'Kundi ang palo.', 'The blow does.', { at: 250 }),
          cues: [
            { at: 1150, sfx: 'whoosh', punch: { by: 0.08, dur: 380 } }, { at: 1000, vfx: { type: 'speedlines', dur: 480, angle: 90, color: '255,190,110' } }, { at: 1420, vfx: smear(1420, [800, 450], 95, 'fire', { sweep: 200, radius: 300 }).vfx },
            { ...blow(1500, [800, 560], 1.7), kick: { angle: 90, power: 0.8 } }, { at: 1590, vfx: { type: 'focuslines', at: [800, 520], dur: 800 } },
          ],
        },
        { duration: 8600, insert: { id: 'forging', strikes: forgeStrikes }, cues: forgeStrikes.map((t, i) => blow(t, [800, 520], i === forgeStrikes.length - 1 ? 2 : 1.05)) },
        {
          duration: 5200,
          insert: { id: 'eyes', who: 'kaelen', look: [0.15, 0], snapAt: 1500 },
          line: say('a1e1_s02_kaelen_03', 'kaelen', 'whisper_mind', 'Tender, private. Speaking to the sword as to a stray dog.', 'Tinanggihan ka ng lahat ng apoy. Kaya ikaw ang pinili ko, Baga-Talim.', 'Every fire refused you. That is why I chose you, Baga-Talim.', { style: 'thought' }),
          cues: [{ at: 1500, sfx: 'glint', gain: 0.6 }],
        },
        {
          duration: 7600, insert: { id: 'quench' },
          line: { lineId: 'a1e1_s02_sound_01', acousticEnv: 'forge', vaDirection: 'Caption only. Not voiced.', style: 'sound', tl: 'Walang singaw. Yelo.', en: 'No steam. Frost.', at: 3600 },
          cues: [
            { at: 420, sfx: 'whoosh' }, { at: 1050, sfx: 'quench', shake: 0.3, vfx: { type: 'sparks', at: [800, 550], amount: 0.5 } }, { at: 2400, sfx: 'frost' },
            { at: 2500, vfx: { type: 'frostMist', at: [800, 520], dur: 4600, amount: 1.4 } }, { at: 4300, sfx: 'frost', gain: 0.7 },
          ],
        },
        {
          // The barrel. The cold climbs out of the oil and starts across the floor.
          duration: 4800, ambience: 'dread', light: { rim: FROST, side: 1 },
          backdrop: { frost: 0.95, frostAt: 200 },
          cameraAngle: 'wide_establishing', camera: { from: { x: 470, y: 690, zoom: 2.8 }, to: { x: 560, y: 660, zoom: 1.9 }, ease: 'inOut' },
          cues: [{ at: 200, sfx: 'frost' }, { at: 1700, sfx: 'frost', gain: 0.7 }, { at: 300, vfx: { type: 'frostMist', at: [460, 760], dur: 4300, amount: 1.2 } }],
        },
        {
          duration: 4800, backdrop: { frost: 0.85 }, light: { rim: FROST, side: 1 },
          ...lens('medium_two_shot', 440, { y: 400, zoom: 1.3, to: { zoom: 1.42 }, dur: 900, ease: 'out' }),
          cast: [
            actor('minerB', 560, { pose: 'recoil', expression: 'shock', turn: 0.8, tremble: 2, keys: [{ at: 3000, turn: -1, pose: 'dash_lean_blur', dur: 200 }, { at: 3150, x: -360, dur: 1000, ease: 'inOut', move: 'dash' }] }),
            actor('miner', 300, { pose: 'recoil', expression: 'shock', turn: 1, tremble: 2.5, keys: [{ at: 2800, turn: -1, pose: 'dash_lean_blur', dur: 200 }, { at: 2950, x: -520, dur: 950, ease: 'inOut', move: 'dash' }] }),
          ],
          line: say('a1e1_s02_miner_02', 'miner', 'forge', 'Voice cracking upward. The joke has died in his throat.', 'Bakit... bakit nagyeyelo ang langis?!', 'Why... why is the oil freezing?!'),
          cues: [{ at: 0, vfx: { type: 'frostMist', at: [700, 800], dur: 4600, amount: 1.6 } }, { at: 3000, sfx: 'step' }, { at: 3220, sfx: 'step' }, { at: 3440, sfx: 'step' }],
        },
        {
          // Alone with it. His breath shows.
          duration: 5200, backdrop: { frost: 0.9 }, light: { rim: FROST, side: 1 }, ambience: 'dread',
          ...lens('low_angle_hero', 800, { view: 50, sweep: [-22, 18], y: 392, zoom: 1.08, to: { zoom: 1.2, y: 372 }, ease: 'inOut' }),
          cast: [actor('kaelen', 800, { props: ['baga'], pose: 'rest', expression: 'neutral', turn: 0.3, keys: [{ at: 1100, pose: 'guard', dur: 1500 }, { at: 2700, expression: 'warm', look: -0.4, turn: -0.2, dur: 600 }] })],
          cues: [{ at: 0, sfx: 'hum', gain: 0.5, vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 5000, amount: 0.8 } }, { at: 900, vfx: { type: 'frostMist', at: 'kaelen.head', dur: 500, amount: 0.7 } }, { at: 3000, sfx: 'heartbeat', gain: 0.6, vfx: { type: 'frostMist', at: 'kaelen.head', dur: 500, amount: 0.7 } }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'dugong-abo',
      title: { tl: 'Dugong Abo', en: 'Ash-Blood' },
      card: { tl: 'Dugong Abo', en: 'Ash-Blood', baybayin: 'ᜀᜊᜓ' },
      backdrop: { id: 'black_cinder_forge' },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: EMBER, side: 1 },
      beats: staged('black_cinder_forge', [
        {
          backdrop: { frost: 0.35 },
          ...lens('medium_two_shot', 760, { view: 20, sweep: [-8, 8], y: 410, zoom: 1.12 }),
          cast: [
            actor('kaelen', 1010, { props: ['baga'], pose: 'guard', turn: -0.6 }),
            actor('daki', 300, { pose: 'walk_stride', expression: 'neutral', turn: 0.8, keys: [{ at: 0, x: 540, dur: 1300, ease: 'inOut' }, { at: 1400, pose: 'crossed', dur: 500 }] }),
          ],
          line: { ...say('a1e1_s03_daki_01', 'daki', 'forge', 'Quiet command from a man who never repeats himself.', 'Kaelen. Ilayo mo sa liwanag ang talim na ’yan.', 'Kaelen. Keep that blade out of the light.'), at: 900 },
          cues: [{ at: 0, vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 5400, amount: 0.4 } }, { at: 400, sfx: 'step', gain: 0.6 }, { at: 1000, sfx: 'step', gain: 0.6 }],
        },
        {
          ...lens('extreme_closeup', 540, { view: -90, y: 222, zoom: 2.05 }),
          cast: [actor('daki', 540, { pose: 'crossed', expression: 'cold', turn: 0.6 })],
          line: say('a1e1_s03_daki_02', 'daki', 'forge', 'Dry and heavy. Each clause lands like a hammer; fear sits underneath.', 'Galing ’yan sa pusod ng minahan. Kapag naamoy ’yan ng Imperyo, hindi buwis ang sisingilin nila. Ulo.', 'That came from the navel of the mine. If the Empire catches its scent, it won\'t be taxes they collect. It will be heads.'),
        },
        {
          ...lens('over_shoulder_left', 900, { view: 55, y: 370, zoom: 1.34 }),
          cast: [actor('kaelen', 1000, { props: ['bagaBack'], expression: 'smirk', turn: -0.5, pose: 'idle_breathe' }), shoulder('daki', 'left')],
          line: say('a1e1_s03_kaelen_01', 'kaelen', 'forge', 'Half a smile. Knows he is testing his patience.', 'Bakal lang ito, Amang Daki.', 'It\'s only steel, Father Daki.'),
        },
        {
          duration: 5800,
          ...lens('medium_two_shot', 560, { view: -75, y: 350, zoom: 1.5, to: { x: 540, zoom: 1.7 } }),
          cast: [actor('daki', 520, { props: ['rag'], expression: 'neutral', turn: 0.4, keys: [{ at: 2300, pose: 'cough', expression: 'pain', turn: -0.6, dur: 320 }, { at: 4500, expression: 'closed' }], tremble: 1.2 })],
          line: say('a1e1_s03_daki_03', 'daki', 'forge', 'Gruff and fatherly, then the cough seizes him before the last word can finish.', 'Walang "bakal lang" sa mundong ito, an...', 'Nothing in this world is "only steel", s...'),
          cues: [{ at: 2400, sfx: 'cough', shake: 0.24, vfx: { type: 'ashBurst', at: 'daki.head', amount: 0.3 } }, { at: 3500, sfx: 'cough', gain: 0.8, shake: 0.2 }],
        },
        { duration: 4300, insert: { id: 'ash-blood' }, ambience: 'dread', cues: [{ at: 150, sfx: 'heartbeat' }, { at: 1700, sfx: 'heartbeat' }, { at: 2500, sfx: 'whoosh', gain: 0.35 }] },
        {
          // He hears her step, and the rag is gone before the door moves.
          duration: 3800, ambience: 'dread',
          ...lens('extreme_closeup', 520, { view: -100, y: 330, zoom: 1.5, to: { x: 530, y: 330, zoom: 1.66 } }),
          cast: [
            actor('daki', 520, { props: ['rag'], pose: 'cough', expression: 'pain', turn: -0.4, tremble: 1, keys: [{ at: 700, turn: 0.9, look: 1, expression: 'shock', dur: 160 }, { at: 1000, pose: 'offer', dur: 260 }, { at: 1300, pose: 'crossed', expression: 'neutral', dur: 380 }, { at: 1690, opacity: 0, dur: 1 }] }),
            actor('daki', 520, { key: 'dakiHid', pose: 'crossed', expression: 'neutral', turn: 0.9, look: 1, opacity: 0, keys: [{ at: 1690, opacity: 1, dur: 1 }, { at: 2500, expression: 'closed' }, { at: 3000, expression: 'neutral', turn: 0.5, dur: 300 }] }),
          ],
          cues: [{ at: 550, sfx: 'step', gain: 0.45 }, { at: 1000, sfx: 'whoosh', gain: 0.4 }, { at: 1500, sfx: 'step', gain: 0.55 }, { at: 2300, sfx: 'step', gain: 0.65 }, { at: 3300, sfx: 'door', gain: 0.3 }],
        },
        {
          backdrop: { doorsOpenAt: -1 },
          ...lens('wide_establishing', 770, { y: 500, zoom: 1.5, to: { x: 800, y: 430, zoom: 1.24 }, dur: 2300, ease: 'inOut' }),
          cast: [actor('lira', 770, { props: ['tray'], pose: 'tray', expression: 'warm', turn: 0, ...deep('wide_establishing', 0.62), keys: [{ at: 60, x: 800, ...deep('wide_establishing', 1), dur: 1900, ease: 'inOut', move: 'walk' }, { at: 2200, turn: -0.4, dur: 400 }] })],
          line: { ...say('a1e1_s03_lira_01', 'lira', 'forge', 'Bright and bossy, a little out of breath. The only sunlight in the house.', 'Tama na ang pukpok! Mainit pa ang salaginto. Inumin ninyo bago lumamig!', 'Enough hammering! The salaginto tea is still hot. Drink it before it cools!', { at: 500 }), at: 700 },
          cues: [{ at: 0, sfx: 'door', gain: 0.35 }, ...[300, 700, 1100, 1500, 1900].map((at) => ({ at, sfx: 'step' as const, gain: 0.4 }))],
        },
        {
          // Soot on his nose. The only quarrel in the house.
          ...lens('medium_two_shot', 830, { view: 30, y: 420, zoom: 1.3 }),
          cast: [
            actor('kaelen', 960, { props: ['bagaBack'], pose: 'rest', expression: 'neutral', turn: -0.7, keys: [{ at: 1500, expression: 'closed' }, { at: 2500, expression: 'smirk' }] }),
            actor('lira', 700, { pose: 'idle_breathe', expression: 'smirk', turn: 0.8, keys: [{ at: 900, pose: 'reach', x: 740, dur: 520, ease: 'over' }, { at: 2700, pose: 'idle_breathe', expression: 'warm', dur: 500 }] }),
          ],
          line: say('a1e1_s03_lira_03', 'lira', 'forge', 'Bossy little sister, trying not to giggle. Pure affection.', 'Kuya, lagi ka na lang may uling sa ilong. Yumuko ka nga!', 'Brother, there is always soot on your nose. Bend down!', { at: 400 }),
          cues: [{ at: 1400, sfx: 'whoosh', gain: 0.2 }],
        },
        {
          ...lens('extreme_closeup', 960, { view: 90, y: 270, zoom: 2.05 }),
          cast: [actor('kaelen', 960, { props: ['bagaBack'], expression: 'smirk', turn: -0.6, look: -0.5 })],
          line: say('a1e1_s03_kaelen_02', 'kaelen', 'forge', 'Mock dignity. The only time all day he sounds seventeen.', 'Hindi uling ’yan. Palamuti ng panday.', 'That is not soot. That is a smith\'s finery.'),
        },
        {
          ...lens('low_angle_hero', 800, { view: -45, sweep: [-14, -2], y: 420, zoom: 1.06 }),
          cast: [
            actor('kaelen', 1150, { props: ['bagaBack'], pose: 'rest', expression: 'warm', turn: -0.6 }),
            actor('daki', 480, { pose: 'idle_breathe', expression: 'warm', turn: 0.7, keys: [{ at: 1400, pose: 'offer', dur: 900 }] }),
            actor('lira', 830, { pose: 'idle_breathe', expression: 'warm', turn: -0.7 }),
          ],
          line: say('a1e1_s03_daki_05', 'daki', 'forge', 'A bedtime story told to children too old for it. He means every word.', 'Sabi ng matatandang panday, may ningas na hindi nakikita hangga\'t hindi kailangan. Abong-Araw ang tawag nila roon.', 'The old smiths say there is a flame no one can see until the hour it is needed. They called it Solar Ash.'),
          cues: [{ at: 600, sfx: 'crackle', gain: 0.6 }, { at: 3200, vfx: { type: 'solar', at: 'daki.handB', dur: 2600, amount: 0.4 } }],
        },
        {
          ...lens('medium_two_shot', 800, { view: -60, y: 425, zoom: 1.06 }),
          cast: [
            actor('kaelen', 1150, { props: ['bagaBack'], expression: 'warm', turn: -0.6, pose: 'rest' }),
            actor('daki', 480, { pose: 'idle_breathe', expression: 'warm', turn: 0.7, keys: [{ at: 1700, turn: 0, expression: 'sad' }] }),
            actor('lira', 800, { props: ['tray'], pose: 'tray', expression: 'neutral', turn: -0.8, keys: [{ at: 500, expression: 'sad' }, { at: 700, x: 730, dur: 600 }] }),
          ],
          line: say('a1e1_s03_lira_02', 'lira', 'forge', 'The brightness drops out. Small, careful, already afraid of the answer.', 'Amang Daki? Bakit ang putla ninyo?', 'Father Daki? Why are you so pale?'),
        },
        {
          ...lens('extreme_closeup', 480, { view: -95, y: 222, zoom: 2.05 }),
          cast: [actor('daki', 480, { expression: 'warm', turn: 0.6, keys: [{ at: 2200, expression: 'sad', look: 0.9, turn: 0.9, dur: 600 }] })],
          line: say('a1e1_s03_daki_04', 'daki', 'forge', 'Gentle lie. Smile through a throat full of ash.', 'Usok lang, anak. Usok lang.', 'Only smoke, child. Only smoke.'),
        },
        {
          duration: 5400, insert: { id: 'signet-ring' },
          line: say('a1e1_s03_narrator_01', null, 'whisper_mind', 'Hushed. Let the listener feel they were not meant to see this.', 'May mga lihim na mas mabigat pa sa bakal.', 'Some secrets weigh more than steel.', { at: 1300 }),
          cues: [{ at: 900, sfx: 'glint' }, { at: 1000, sfx: 'gong', gain: 0.4 }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'buwis-ng-apoy',
      title: { tl: 'Ang Buwis ng Apoy', en: 'The Tax of Fire' },
      card: { tl: 'Ang Buwis ng Apoy', en: 'The Tax of Fire', baybayin: 'ᜀᜉᜓᜌ᜔' },
      backdrop: { id: 'black_cinder_forge', doorsOpenAt: -1 },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: '#ffb066', side: -1 },
      beats: staged('black_cinder_forge', [
        {
          duration: 4600, backdrop: { doorsOpenAt: undefined }, light: { rim: EMBER, side: 1 },
          ...lens('dutch_combat', 800, { view: 30, y: 440, zoom: 1.1, rot: -5, to: { zoom: 1.22, rot: 4 } }),
          cast: [
            actor('kaelen', 980, { props: ['bagaBack'], pose: 'stance_low_guard', expression: 'shock', turn: -0.3, look: 0, tremble: 2, keys: [{ at: 900, look: -0.6 }] }),
            actor('lira', 620, { pose: 'recoil', expression: 'shock', turn: 0.6, tremble: 2.5, keys: [{ at: 700, pose: 'crouch', dur: 500 }] }),
          ],
          line: say('a1e1_s04_kaelen_01', 'kaelen', 'forge', 'Steadying himself. Listening more than speaking.', 'Ang lindol... galing sa ilalim.', 'That tremor... it came from below.', { at: 1100 }),
          cues: [{ at: 80, sfx: 'rumble', gain: 1.2, tremor: { dur: 3900, power: 0.75 } }, { at: 350, vfx: [{ type: 'dust', at: [500, 90] }, { type: 'dust', at: [1150, 60] }] }, { at: 1500, vfx: { type: 'dust', at: [820, 40] } }],
        },
        {
          // One palm on the floor, listening.
          backdrop: { doorsOpenAt: undefined }, light: { rim: EMBER, side: 1 }, ambience: 'dread',
          ...lens('medium_two_shot', 640, { view: -60, y: 520, zoom: 1.5 }),
          cast: [actor('daki', 620, { pose: 'kneel', expression: 'cold', turn: 0.6, look: 0.2, keys: [{ at: 2300, look: 0.8, expression: 'shock' }] })],
          line: say('a1e1_s04_daki_04', 'daki', 'forge', 'Under his breath, to nobody. He has felt this once before.', 'Hindi ’yan lindol. May gumalaw sa ilalim.', 'That was no earthquake. Something moved down there.', { at: 600 }),
          cues: [{ at: 0, sfx: 'rumble', gain: 0.5, tremor: { dur: 2600, power: 0.16 } }, { at: 500, sfx: 'heartbeat' }, { at: 1900, sfx: 'heartbeat' }],
        },
        {
          duration: 3600, backdrop: { doorsOpenAt: 650 },
          ...lens('wide_establishing', 770, { y: 540, zoom: 1.7, to: { y: 500, zoom: 1.3 }, dur: 800, ease: 'snap' }),
          cast: [actor('alab', 760, { props: ['hilt'], silhouette: true, eyeGlow: '#ff7a2e', ...deep('wide_establishing', 0.6), opacity: 0, keys: [{ at: 650, opacity: 1, pose: 'kick', dur: 60 }, { at: 1250, pose: 'loom', dur: 500 }, { at: 1800, ...deep('wide_establishing', 0.74), dur: 1500, ease: 'linear' }] })],
          cues: [
            { at: 650, sfx: 'door', flash: 'ember', shake: 0.85, kick: { angle: 90, power: 0.6 }, vfx: [{ type: 'dust', at: [770, 700], amount: 1.8 }, { type: 'sparks', at: [770, 560], amount: 0.6 }] },
            { at: 1900, sfx: 'step' }, { at: 2500, sfx: 'step' }, { at: 3100, sfx: 'step' },
          ],
        },
        {
          ...lens('low_angle_hero', 800, { view: 0, sweep: [-14, 14], y: 345, zoom: 1.26 }),
          cast: [actor('alab', 800, { expression: 'smirk', pose: 'loom', turn: 0.2, keys: [{ at: 700, pose: 'offer', dur: 600, ease: 'over' }] })],
          line: say('a1e1_s04_alab_01', 'alab', 'forge', 'Theatrical, nasal, bored of his own authority. Rolls the word "Imperyo".', 'Sa ngalan ng Imperyo ng Apoy-Bayan, oras na ng singilan!', 'In the name of the Empire of Apoy-Bayan, it is time to collect!'),
        },
        {
          ...lens('over_shoulder_left', 900, { view: 35, y: 365, zoom: 1.32 }),
          cast: [actor('alab', 1000, { expression: 'smirk', turn: -0.8, keys: [{ at: 350, pose: 'point', dur: 320, ease: 'over' }] }), shoulder('kaelen', 'left', { props: ['bagaBack'] })],
          line: say('a1e1_s04_alab_02', 'alab', 'forge', 'Soft greed. He has already decided it is his.', 'Ang espadang ’yan. ’Yan ang buwis ninyo.', 'That sword. That is your tax.'),
        },
        {
          ...lens('extreme_closeup', 480, { view: 150 }),
          cast: [actor('kaelen', 480, { props: ['bagaBack'], expression: 'cold', turn: 0.6 })],
          line: say('a1e1_s04_kaelen_02', 'kaelen', 'forge', 'Polite on the surface, immovable underneath. Second sentence is steel.', 'Hindi ito ipinagbibili. At lalong hindi ito ipinamimigay.', 'It\'s not for sale. And it is certainly not for giving away.'),
        },
        {
          // Nobody moves. The old man's hand closes over the girl's shoulder.
          duration: 2800, ambience: 'silence',
          ...lens('medium_two_shot', 520, { view: -70, y: 385, zoom: 1.24 }),
          cast: [
            actor('daki', 420, { pose: 'idle_breathe', expression: 'cold', turn: 0.8, keys: [{ at: 500, pose: 'reach', dur: 700 }] }),
            actor('lira', 650, { pose: 'rest', expression: 'shock', turn: 0.8, tremble: 1.2, keys: [{ at: 1100, x: 590, dur: 700 }] }),
          ],
          cues: [{ at: 300, sfx: 'heartbeat' }, { at: 1500, sfx: 'heartbeat' }],
        },
        {
          duration: 5600, grade: 'crimson', light: { rim: '#ffcf6a', side: -1, brightness: 1.08 },
          ...lens('worm_eye_cathedral', 1060, { y: 380, zoom: 1.34, to: { x: 1040, y: 400, zoom: 1.12 }, dur: 1700, ease: 'inOut' }),
          cast: [actor('alab', 1060, { props: ['saber'], expression: 'shout', turn: -0.6, pose: 'loom', keys: [{ at: 700, pose: 'coil_anticipation', dur: 260, ease: 'out' }, { at: 980, pose: 'slashUp', dur: 200, ease: 'over' }] })],
          line: say('a1e1_s04_alab_03', 'alab', 'forge', 'Explodes. Delighted to have an excuse for violence.', 'May dila pala ang Walang-Ningas! Tingnan natin kung marunong ka ring masunog!', 'So the Flameless has a tongue! Let us see if you know how to burn, too!'),
          cues: [
            { at: 1000, sfx: 'ignite', flash: 'ember', shake: 0.45, vfx: [{ type: 'fire', at: 'alab.tip', dur: 4600, amount: 1.9 }, { type: 'ring', at: 'alab.hand', color: '255,140,50', amount: 0.8 }, (smear(980, [1050, 380], -80, 'fire', { sweep: 200, radius: 330 }).vfx as never)] },
            { at: 3000, sfx: 'ignite', gain: 0.6 },
          ],
        },
        ...alabDuel,
        {
          ...lens('extreme_closeup', 690, { view: 180 }),
          cast: [actor('kaelen', 690, { expression: 'cold', turn: 0.6 })],
          line: say('a1e1_s04_kaelen_04', 'kaelen', 'forge', 'No triumph. A smith judging bad work.', 'Apoy ang pinanday mo. Nakalimutan mo ang bakal.', 'You forged the fire. You forgot the steel.'),
          cues: [{ at: 0, vfx: { type: 'ashBurst', at: [760, 200], amount: 0.6 } }],
        },
        {
          ...lens('high_angle_overlook', 1090, { view: 90, y: 560, zoom: 1.5, to: { y: 480, zoom: 1.6 }, ease: 'inOut' }),
          cast: [actor('alab', 1110, { props: ['hilt'], pose: 'kneel_exhausted', expression: 'shock', turn: -0.5, tremble: 3, keys: [{ at: 1700, pose: 'recoil', expression: 'shout', dur: 420, ease: 'over' }] })],
          line: say('a1e1_s04_alab_04', 'alab', 'forge', 'Disbelief first, then a shrill, humiliated scream.', 'Ang... ang sandata ko! Susunugin ko ang buong bayang ’to!', 'My... my weapon! I\'ll burn this whole town!'),
        },
        {
          duration: 5000, ambience: 'dread', grade: 'dim', light: { rim: '#ffc24a', side: -1, brightness: 1.45 }, ambient: ['embers', 'rocks'],
          ...lens('worm_eye_cathedral', 800, { view: -90, sweep: [-18, 18], y: 560, zoom: 1.3, rot: -2, to: { y: 330, zoom: 1.0, rot: 0 }, dur: 2600, ease: 'out' }),
          cast: [actor('daki', 800, { ...deep('worm_eye_cathedral', 0.82), pose: 'loom', expression: 'cold', eyeGlow: '#ffb52e', keys: [{ at: 300, scale: 1.02, y: 850, dur: 1700, ease: 'linear', move: 'walk' }] })],
          line: { ...say('a1e1_s04_daki_01', 'daki', 'forge', 'Two words, very low. The room should go cold.', 'Tama na.', 'Enough.', { at: 1300 }), at: 1900 },
          cues: [
            { at: 100, sfx: 'rumble', gain: 1.1, tremor: { dur: 4500, power: 0.4 } }, { at: 200, vfx: [{ type: 'aura', at: 'daki.feet', dur: 4700, amount: 3, color: '255,176,50' }, { type: 'aura', at: [610, 860], dur: 4700, amount: 2.4, color: '255,140,40' }, { type: 'aura', at: [990, 860], dur: 4700, amount: 2.4, color: '255,140,40' }] }, { at: 700, sfx: 'step', shake: 'light' }, { at: 1300, sfx: 'step', shake: 'light' },
            { at: 1900, sfx: ['gong', 'bigHit'], shake: 0.6, vfx: { type: 'ring', at: 'daki.chest', color: '255,200,90', amount: 1.5, dur: 900 }, scar: { type: 'crater', at: [800, 0], size: 0.55 } },
          ],
        },
        {
          ...lens('medium_two_shot', 810, { view: -30, y: 405, zoom: 1.14 }),
          cast: [
            actor('alab', 1090, { props: ['hilt'], pose: 'recoil', expression: 'shock', turn: -0.8, tremble: 2, keys: [{ at: 900, pose: 'idle', dur: 900 }] }),
            actor('daki', 560, { props: ['pouch'], pose: 'loom', expression: 'cold', turn: 0.8, keys: [{ at: 400, pose: 'reach', dur: 700 }] }),
          ],
          line: say('a1e1_s04_daki_02', 'daki', 'forge', 'Flat and businesslike. The threat is in the word "makalimot".', 'Pilak. Sapat para sa bagong sandata. At para makalimot ka.', 'Silver. Enough for a new weapon. And enough for you to forget.'),
          cues: [{ at: 900, sfx: 'coins' }],
        },
        {
          ...lens('extreme_closeup', 560, { view: -100, y: 222, zoom: 2.05, rot: 1 }),
          cast: [actor('daki', 560, { expression: 'cold', turn: 0.8, pose: 'loom' })],
          line: say('a1e1_s04_daki_03', 'daki', 'forge', 'Almost kind. He explains the trap as he closes it.', 'Kapag may hukbong ipinadala rito, Opisyal, itatanong nila kung sinong batang walang ningas ang tumalo sa ’yo.', 'If an army is sent here, Officer, they will ask which flameless boy it was that beat you.'),
          cues: [{ at: 400, sfx: 'heartbeat', gain: 0.6 }],
        },
        {
          duration: 4600,
          ...lens('over_shoulder_left', 920, { view: 40, y: 370, zoom: 1.3 }),
          cast: [
            actor('alab', 1040, { props: ['pouch'], expression: 'angry', turn: -0.6, pose: 'offer', tremble: 1.4, keys: [{ at: 2500, turn: 0.9, pose: 'walk_stride', dur: 260 }, { at: 2700, x: 1560, dur: 1800, ease: 'inOut' }] }),
            shoulder('daki', 'left'),
          ],
          line: say('a1e1_s04_alab_05', 'alab', 'forge', 'Through his teeth, already backing away.', 'Hindi pa ito tapos, mga daga.', 'This isn\'t over, rats.'),
          cues: [{ at: 200, sfx: 'coins' }, { at: 2900, sfx: 'step' }, { at: 3400, sfx: 'step' }, { at: 3900, sfx: 'step', gain: 0.6 }],
        },
        {
          // What is left when he has gone.
          duration: 4800, ambience: 'silence',
          ...lens('wide_establishing', 800, { view: 165, sweep: [-12, 12], y: 480, zoom: 1.2, to: { y: 440, zoom: 1.02 }, ease: 'inOut' }),
          cast: [
            actor('daki', 520, { pose: 'idle_breathe', expression: 'cold', turn: 0.6, keys: [{ at: 1500, pose: 'cough', expression: 'pain', dur: 300 }, { at: 3000, pose: 'rest', expression: 'closed', dur: 700 }] }),
            actor('kaelen', 900, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'neutral', turn: -0.6, keys: [{ at: 1650, x: 720, pose: 'walk_stride', expression: 'shock', dur: 600, move: 'walk' }, { at: 2300, pose: 'reach', dur: 400 }] }),
          ],
          cues: [{ at: 1550, sfx: 'cough', vfx: { type: 'ashBurst', at: 'daki.head', amount: 0.25 } }, { at: 3300, sfx: 'crackle', gain: 0.6 }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 5
    {
      id: 'batingaw-ng-dapithapon',
      title: { tl: 'Batingaw ng Dapithapon', en: 'The Evening Bell' },
      backdrop: { id: 'bantay_bato_cliff', night: true, ledge: true, torches: true },
      ambience: 'cliff',
      ambient: ['ash'],
      light: { rim: MOON, side: 1, brightness: 0.86 },
      beats: staged('bantay_bato_cliff', [
        {
          duration: 6800,
          ...lens('wide_establishing', 720, { sweep: [-10, 8], y: 420, zoom: 1.02, to: { x: 1010, y: 430, zoom: 1.36 }, ease: 'inOut' }),
          line: say('a1e1_s05_narrator_02', null, 'open_sky', 'Slow, with the bell between the phrases. Something old has been woken.', 'Sa pagkagat ng dilim, tumunog ang batingaw na pitong taon nang tahimik.', 'As the dark closed its teeth, a bell that had been silent for seven years began to ring.', { at: 1100 }),
          cues: [{ at: 300, sfx: 'bell' }, { at: 2500, sfx: 'bell' }, { at: 4700, sfx: 'bell' }],
        },
        {
          duration: 5200,
          ...lens('low_angle_hero', 760, { view: 180, sweep: [-14, 14], y: 430, zoom: 1.12 }),
          cast: [
            actor('lira', 560, { pose: 'rest', expression: 'shock', turn: 0.8, keys: [{ at: 2300, x: 640, pose: 'grab', dur: 500 }] }),
            actor('kaelen', 880, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'neutral', turn: 0.8, keys: [{ at: 1600, expression: 'cold' }] }),
          ],
          line: say('a1e1_s05_lira_02', 'lira', 'open_sky', 'Small, and trying to make it a happy question.', 'Kuya, pista ba ’yon? Bakit puti ang mga sulo?', 'Brother, is it a festival? Why are the torches white?', { at: 700 }),
          cues: [{ at: 0, sfx: 'bell', gain: 0.8 }, { at: 3600, sfx: 'bell', gain: 0.8 }],
        },
        {
          duration: 6600,
          ...lens('high_angle_overlook', 900, { y: 330, zoom: 1.1, to: { x: 820, y: 470, zoom: 1.04 }, ease: 'inOut' }),
          cast: [
            actor('lira', 700, { pose: 'grab', expression: 'shock', turn: 0.6 }),
            actor('kaelen', 880, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'cold', turn: 0.4 }),
          ],
          line: say('a1e1_s05_narrator_03', null, 'open_sky', 'No melodrama. A plain fact, spoken over the bell.', 'Hindi pista ang bumababa sa bundok. Mga aso.', 'It was no festival coming down the mountain. It was hounds.', { at: 1500 }),
          cues: [{ at: 300, sfx: 'bell', gain: 0.9 }, { at: 2600, sfx: 'bell' }, { at: 4900, sfx: ['bell', 'rumble'], gain: 0.9 }],
        },
        {
          duration: 3800, ambience: 'silence',
          insert: { id: 'eyes', who: 'kaelen', look: [0.5, 0], snapAt: 1300 },
          cues: [{ at: 300, sfx: 'heartbeat' }, { at: 1300, sfx: ['bell', 'glint'] }, { at: 2300, sfx: 'heartbeat' }],
        },
      ]),
    },
  ],
};
