import type { Beat, CastMember, Episode } from '../../types/episode';
import { impactFrame, smear, strike } from '../../engine/SakugaCombatEngine';
import { actor, deep, hammering, lens, level, say, shoulder, staged } from '../shots';

const EMBER = '#ff8a3c';
const MOON = '#9fb8ea';
const WHITE = '#dfeaff';
const ALYA = { as: { tl: '"Alya"', en: '"Alya"' } };
const duetStrikes = [1500, 2700, 3900, 5100, 6100, 7100, 8000, 9100];
const steps = (gain: number, ...at: number[]) => at.map((t) => ({ at: t, sfx: 'step' as const, gain }));
/** Boots and Null-Iron: how Soren sounds before he is seen. */
const tread = (gain: number, ...at: number[]) => at.map((t) => ({ at: t, sfx: ['step', 'chain'] as ('step' | 'chain')[], gain }));
const memory = {
  locationId: 'burning-village', ambience: 'memory', ambient: ['ash', 'embers'], grade: 'sepia', light: { rim: '#ffd08a', side: 1, brightness: 1 },
} as const satisfies Partial<Beat>;
/** Everyone in the house, on their own floor. Nobody but us can see all three. */
const house = (o: { soren?: Partial<CastMember> } = {}) => [
  actor('soren', 940, { ...level('floor'), props: ['chains'], pose: 'loom', expression: 'cold', turn: -0.7, ...o.soren }),
  actor('kaelen', 700, { ...level('floor'), props: ['bagaBack'], pose: 'rest', expression: 'cold', turn: 0.7 }),
  actor('daki', 580, { ...level('floor'), pose: 'crossed', expression: 'neutral', turn: 0.8 }),
  actor('lira', 760, { ...level('cellar'), pose: 'crouch', expression: 'shock', turn: 0.4, tremble: 0.8 }),
  actor('tala', 800, { ...level('rafters'), props: ['chakram'], pose: 'crouch', expression: 'angry', turn: 0.4, eyeGlow: '#ff3a48' }),
];

/** One boot between the shoulder blades. */
const stomp = strike({
  at: 1500, where: [800, 650], angle: 80, weight: 'final', style: 'steel', pivot: [860, 430], radius: 10, sweep: 1, x: 850,
  poses: { coil: 'stomp', land: 'loom', settle: 'command' }, sfx: ['bigHit', 'step'],
  vfx: [{ type: 'mud', at: [800, 720], amount: 2 }], scar: [{ type: 'crater', at: [760, 10], size: 1.2 }],
});

export const episode2: Episode = {
  id: 'arc1-ep2',
  number: 2,
  title: { tl: 'Ang Nakakubling Baga at ang Puting Aso', en: 'The Hidden Ember and the White Hound' },
  synopsis: {
    tl: 'Isang dayo ang dinala ng unos. Isang aso ng Imperyo ang nakakilala sa mukhang matagal na niyang inilibing.',
    en: 'The storm delivers a stranger. And a hound of the Empire recognizes a face he buried long ago.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 3', en: 'To be continued in Episode 3:' }, tl: 'Sa Ilalim ng Ugat ng Basalto', en: 'Beneath the Basalt Root', baybayin: 'ᜎᜓᜅ᜔ᜄ' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'dayo-sa-unos',
      title: { tl: 'Ang Dayo sa Unos', en: 'The Ash-Storm Stranger' },
      card: { tl: 'Ang Dayo sa Unos', en: 'The Ash-Storm Stranger', baybayin: 'ᜂᜈᜓᜐ᜔' },
      backdrop: { id: 'black_cinder_forge', night: true, doorsOpenAt: -1 },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: MOON, side: -1, brightness: 0.86 },
      beats: staged('black_cinder_forge', [
        {
          duration: 7200, locationId: 'bantay_bato_cliff', ambient: ['ash', 'storm'], ambience: 'storm',
          ...lens('wide_establishing', 640, { sweep: [-8, 8], y: 400, zoom: 1.06, rot: 1, to: { x: 1000, y: 430, zoom: 1.5, rot: -0.5 }, ease: 'inOut' }),
          line: say('a1e1_s05_narrator_01', null, 'open_sky', 'Lower the voice as the storm rises. End on "dayo" like a door closing.', 'Nang gabing iyon, bumagsak ang unos ng abo. At bago pa dumating ang mga puting watawat, may dala na itong dayo.', 'That night the ash-storm came down. And before the white banners ever came, it delivered a stranger.', { at: 500 }),
          cues: [{ at: 200, sfx: 'whoosh', gain: 0.7 }, { at: 2600, sfx: 'whoosh', gain: 0.6 }, { at: 5000, sfx: 'whoosh', gain: 0.6 }],
        },
        {
          // One figure, walking into the wind that everyone else has run from.
          duration: 5600, locationId: 'bantay_bato_cliff', backdrop: { ledge: true }, ambient: ['ash', 'storm'], ambience: 'storm',
          ...lens('low_angle_hero', 620, { view: 85, sweep: [-12, 8], y: 420, zoom: 1.04, rot: -2, to: { x: 860, y: 400, zoom: 1.12, rot: 1 } }),
          cast: [actor('tala', 330, { props: ['hood'], silhouette: true, eyeGlow: '#ff3a48', pose: 'walk_stride', turn: 0.8, keys: [{ at: 0, x: 1000, dur: 5500, ease: 'linear' }] })],
          cues: [{ at: 300, sfx: 'whoosh', gain: 0.8 }, { at: 2400, sfx: 'whoosh', vfx: { type: 'gale', dur: 1500, amount: 0.8, angle: 180 } }, ...steps(0.5, 500, 1200, 1900, 2600, 3300, 4000, 4700)],
        },
        {
          duration: 2700, locationId: 'bantay_bato_cliff', backdrop: { ledge: true }, ambient: ['ash', 'storm'], ambience: 'storm',
          ...lens('macro_footwork', 760, { view: -30, y: 742, zoom: 2.1 }),
          cast: [actor('tala', 560, { props: ['hood'], pose: 'walk_stride', turn: 0.8, keys: [{ at: 0, x: 900, dur: 2600, ease: 'linear' }] })],
          cues: [500, 1200, 1900].map((at) => ({ at, sfx: 'step' as const, gain: 0.8, vfx: { type: 'kickup' as const, at: [600 + at * 0.13, 848] as [number, number], amount: 0.7, angle: 190 } })),
        },
        {
          // Three knocks. No one knocks in this weather.
          duration: 4600, backdrop: { doorsOpenAt: undefined, anvil: true }, light: { rim: EMBER, side: 1, brightness: 0.9 },
          ...lens('medium_two_shot', 800, { view: 180, sweep: [-14, 10], y: 420, zoom: 1.2, to: { zoom: 1.32 } }),
          cast: [actor('kaelen', 800, { y: 915, props: ['hammer'], pose: 'hammerDown', expression: 'neutral', turn: 0.1, keys: [{ at: 1500, pose: 'idle_breathe', turn: -0.7, look: -1, dur: 300 }, { at: 3300, expression: 'cold' }] })],
          cues: [{ at: 1300, sfx: 'door', gain: 0.45 }, { at: 1800, sfx: 'door', gain: 0.45 }, { at: 2300, sfx: 'door', gain: 0.55 }, { at: 3200, sfx: 'heartbeat', gain: 0.6 }],
        },
        {
          duration: 5200, ambience: 'storm', ambient: ['storm'], backdrop: { doorsOpenAt: 500 },
          ...lens('wide_establishing', 770, { y: 510, zoom: 1.34, to: { y: 450, zoom: 1.2 }, ease: 'inOut' }),
          cast: [actor('tala', 760, { props: ['hood'], silhouette: true, eyeGlow: '#ff3a48', ...deep('wide_establishing', 0.6), opacity: 0, keys: [{ at: 560, opacity: 1, dur: 300 }, { at: 1700, ...deep('wide_establishing', 0.9), dur: 2700, ease: 'inOut', move: 'walk' }] })],
          cues: [{ at: 480, sfx: 'door', gain: 0.7, shake: 0.35, vfx: [{ type: 'ashBurst', at: [770, 560], amount: 1.6 }, { type: 'gale', dur: 1300, amount: 0.7 }] }, ...steps(0.7, 2000, 2700, 3400, 4100)],
        },
        {
          ...lens('low_angle_hero', 800, { sweep: [-14, 14], y: 372, zoom: 1.26 }),
          cast: [actor('tala', 800, { props: ['hood'], expression: 'cold', turn: -0.4, pose: 'idle_breathe' })],
          line: say('a1e1_s05_tala_01', 'tala', 'forge', 'Cool and contained. Tired from the road and refusing to show it.', 'Bukas pa ba ang pandayan?', 'Is the forge still open?', { as: { tl: 'Dayo', en: 'Stranger' } }),
          cues: [{ at: 0, sfx: 'whoosh', gain: 0.3 }],
        },
        {
          ...lens('over_shoulder_right', 620, { view: -55, y: 370, zoom: 1.32 }),
          cast: [actor('kaelen', 560, { props: ['bagaBack'], pose: 'crossed', expression: 'neutral', turn: 0.8 }), shoulder('tala', 'right', { props: ['hood'] })],
          line: say('a1e1_s05_kaelen_01', 'kaelen', 'forge', 'Wary, blocking the way without moving.', 'Walang naglalakbay sa gitna ng unos. Sino ka?', 'No one travels through an ash-storm. Who are you?'),
        },
        {
          ...lens('medium_two_shot', 1000, { view: 25, y: 390, zoom: 1.34 }),
          cast: [
            actor('tala', 1080, { props: ['hood', 'chakram'], expression: 'neutral', turn: -0.6, keys: [{ at: 900, pose: 'reach', dur: 700 }] }),
            actor('kaelen', 700, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'neutral', turn: 0.8, keys: [{ at: 1900, look: 1, expression: 'shock' }] }),
          ],
          line: say('a1e1_s05_tala_02', 'tala', 'forge', 'Smooth lie, a half-beat too quick on the name. Then plain urgency.', 'Alya. Manlalakbay. Kailangan ko itong maayos bago sumikat ang araw.', 'Alya. A traveler. I need this mended before the sun rises.', { as: { tl: '"Alya"', en: '"Alya"' } }),
          cues: [{ at: 1500, sfx: 'glint', vfx: { type: 'goldSparks', at: 'tala.handB', amount: 0.2 } }],
        },
        {
          ...lens('extreme_closeup', 500, { view: -110 }),
          cast: [actor('kaelen', 500, { props: ['bagaBack'], expression: 'neutral', turn: 0.6, look: 0.9, keys: [{ at: 1200, expression: 'cold' }] })],
          line: say('a1e1_s05_kaelen_02', 'kaelen', 'forge', 'Quietly impressed, quietly suspicious.', 'Gintong-araw. Hindi ito gamit ng karaniwang manlalakbay.', 'Sun-gold. This is no ordinary traveler\'s tool.'),
        },
        {
          ...lens('extreme_closeup', 1080, { view: 20, y: 268, zoom: 2.2 }),
          cast: [actor('tala', 1080, { props: ['hood'], expression: 'smirk', turn: -0.5 })],
          line: say('a1e1_s05_tala_03', 'tala', 'forge', 'Amused. She enjoys being seen through, a little.', 'At hindi ka mukhang pandayang mahilig magtanong.', 'And you don\'t look like a smith who asks many questions.', { as: { tl: '"Alya"', en: '"Alya"' } }),
        },
        {
          // The hood comes down.
          backdrop: { doorsOpenAt: undefined, anvil: true }, light: { rim: EMBER, side: 1 },
          ...lens('medium_two_shot', 810, { view: 180, y: 430, zoom: 1.12 }),
          cast: [
            actor('kaelen', 600, { y: 905, props: ['hammer'], pose: 'idle_breathe', expression: 'neutral', turn: 0.6 }),
            actor('tala', 1020, { y: 900, pose: 'idle_breathe', expression: 'neutral', turn: -0.6 }),
          ],
          line: say('a1e1_s05_kaelen_03', 'kaelen', 'forge', 'Matter-of-fact, a craftsman stating what the work needs.', 'Panday-Kidlat lang ang makakaayos nito. Wala akong apoy. Kakailanganin ko ang sa ’yo.', 'Only Plasma Forging can mend this. I have no fire. I\'ll need yours.'),
        },
        { duration: 3300, insert: { id: 'eyes', who: 'tala', look: [0.4, -0.2], snapAt: 900 }, line: say('a1e1_s05_tala_04', 'tala', 'forge', 'A dare, spoken softly and straight into his eyes.', 'Kung gayon, sabayan mo ako.', 'Then keep time with me.', { as: { tl: '"Alya"', en: '"Alya"' } }), cues: [{ at: 900, sfx: 'glint', gain: 0.6 }] },
        {
          // Past his shoulder: she lights the blade, he answers with iron.
          duration: 6200, backdrop: { doorsOpenAt: undefined, anvil: true }, grade: 'crimson', light: { rim: '#ff5a48', side: 1, brightness: 1.05 },
          ...lens('over_shoulder_left', 900, { view: 60, y: 400, zoom: 1.24, to: { x: 930, zoom: 1.34 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1010, { y: 900, pose: 'idle_breathe', expression: 'cold', turn: -0.7, keys: [{ at: 500, pose: 'channel', dur: 600, ease: 'over' }] }),
            shoulder('kaelen', 'left', { props: ['hammer'], pose: 'hammerUp', keys: hammering([2300, 3500, 4700]) }),
          ],
          cues: [
            { at: 900, sfx: 'beam', vfx: { type: 'fire', at: 'tala.hand', dur: 5200, angle: 172, amount: 1, color: '255,50,40' } }, { at: 1000, vfx: { type: 'gale', dur: 1200, amount: 0.35, angle: 0 } },
            ...[2300, 3500, 4700].map((t) => ({ at: t, sfx: 'anvil' as const, shake: 0.3, hitStop: 50, kick: { angle: 90, power: 0.25 }, vfx: [{ type: 'goldSparks' as const, at: [720, 560] as [number, number], amount: 1.2 }, { type: 'shadowSparks' as const, at: [720, 560] as [number, number], amount: 1.2 }] })),
          ],
        },
        {
          duration: 10400, insert: { id: 'duet', strikes: duetStrikes },
          cues: [
            { at: 300, sfx: 'beam' }, { at: 2400, sfx: 'beam', gain: 0.7 }, { at: 4600, sfx: 'beam', gain: 0.8 }, { at: 6800, sfx: 'beam' },
            { at: 1500, sfx: 'kulintang', gain: 0.8 }, { at: 5100, sfx: 'kulintang' },
            ...duetStrikes.map((t, i) => ({
              at: t, sfx: 'anvil' as const, hitStop: 80, shake: i === 7 ? 0.8 : 0.32, flash: i === 7 ? ('invert' as const) : undefined,
              vfx: [{ type: 'goldSparks' as const, at: [884, 424] as [number, number], amount: i === 7 ? 2.4 : 1 }, { type: 'shadowSparks' as const, at: [884, 424] as [number, number], amount: i === 7 ? 2.4 : 1.1 }],
            })),
          ],
        },
        {
          duration: 3400, backdrop: { doorsOpenAt: undefined, anvil: true }, grade: 'crimson', light: { rim: '#ffb04a', side: 1, brightness: 1.05 },
          ...lens('extreme_closeup', 640, { view: 180, y: 300, zoom: 1.9 }),
          cast: [actor('kaelen', 640, { props: ['hammer'], expression: 'angry', turn: 0.5, eyeGlow: '#ffb52e', pose: 'hammerUp', keys: hammering([900, 2200]) })],
          cues: [900, 2200].map((t) => ({ at: t, sfx: 'anvil' as const, shake: 0.35, hitStop: 60, vfx: [{ type: 'goldSparks' as const, at: [700, 470] as [number, number], amount: 1.3 }, { type: 'gale' as const, dur: 700, amount: 0.3, angle: 180 }] })),
        },
        {
          duration: 5400, backdrop: { doorsOpenAt: undefined, anvil: true }, grade: 'crimson', light: { rim: '#ff5a48', side: 1, brightness: 1 },
          ...lens('dutch_combat', 780, { view: 120, sweep: [-26, 24], y: 420, zoom: 1.16, rot: -6, to: { x: 840, y: 415, zoom: 1.24, rot: 5 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1010, { y: 900, pose: 'channel', expression: 'cold', turn: -0.7, eyeGlow: '#ff3a48' }),
            actor('kaelen', 640, { y: 915, props: ['hammer'], expression: 'angry', turn: 0.4, eyeGlow: '#ffb52e', pose: 'hammerUp', keys: hammering([900, 1900, 2900, 3900]) }),
          ],
          line: say('a1e1_s05_tala_05', 'tala', 'whisper_mind', 'Awe she would never say aloud.', 'Wala siyang ningas, pero sinusunod siya ng apoy.', 'Flameless, and yet the fire obeys him.', { style: 'thought', as: { tl: '"Alya"', en: '"Alya"' } }),
          cues: [
            { at: 0, sfx: 'beam', gain: 0.7, vfx: [{ type: 'fire', at: 'tala.hand', dur: 5000, angle: 172, amount: 0.8, color: '255,50,40' }, { type: 'gale', dur: 5000, amount: 0.25, angle: 180 }] },
            ...[900, 1900, 2900, 3900].map((t) => ({ at: t, sfx: 'anvil' as const, shake: 0.25, hitStop: 50, vfx: [smear(t, [640, 470], 80, 'fire', { sweep: 130, radius: 240, dur: 140 }).vfx as never, { type: 'goldSparks' as const, at: [740, 556] as [number, number] }, { type: 'shadowSparks' as const, at: [740, 556] as [number, number] }] })),
          ],
        },
        {
          // Afterwards. Neither of them wants to be the first to speak.
          duration: 6600, backdrop: { doorsOpenAt: undefined, anvil: true }, light: { rim: EMBER, side: 1 },
          ...lens('medium_two_shot', 810, { view: 150, sweep: [-10, 10], y: 430, zoom: 1.12, to: { zoom: 1.22 }, ease: 'inOut' }),
          cast: [
            actor('kaelen', 640, { y: 905, props: ['hammer'], pose: 'kneel_exhausted', expression: 'closed', turn: 0.4, keys: [{ at: 1700, pose: 'idle_breathe', expression: 'neutral', dur: 1000 }, { at: 4300, expression: 'smirk' }] }),
            actor('tala', 1000, { y: 900, props: ['chakram'], pose: 'rest', expression: 'neutral', turn: -0.5, keys: [{ at: 2600, look: -0.6 }, { at: 3800, expression: 'warm' }] }),
          ],
          line: say('a1e2_s00_kaelen_01', 'kaelen', 'forge', 'Winded, and pleased with the work before he is pleased with himself.', 'Hindi ko pa narinig umawit nang ganoon ang bakal.', 'I have never heard steel sing like that.', { at: 2700 }),
          cues: [{ at: 900, sfx: 'crackle', gain: 0.6 }, { at: 1900, sfx: 'glint', gain: 0.4 }],
        },
        {
          backdrop: { doorsOpenAt: undefined }, light: { rim: EMBER, side: 1 },
          ...lens('extreme_closeup', 1000, { view: 90, y: 258, zoom: 2.15 }),
          cast: [actor('tala', 1000, { expression: 'warm', turn: -0.5, keys: [{ at: 1900, expression: 'sad', look: 0.6 }] })],
          line: say('a1e2_s00_tala_01', 'tala', 'forge', 'A truth slips out before she can stop it. She hears it too late.', 'Sa amin, ang apoy ay para lang sa pagsunog. Ngayon ko lang nakitang bumuo ito.', 'Where I come from, fire is only for burning. I had never seen it mend.', ALYA),
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'mga-puting-aso',
      title: { tl: 'Ang mga Puting Aso', en: 'The White Hounds' },
      card: { tl: 'Ang mga Puting Aso', en: 'The White Hounds', baybayin: 'ᜀᜐᜓ' },
      backdrop: { id: 'bantay_bato_plaza_storm', soldiers: true },
      ambience: 'plaza',
      ambient: ['storm'],
      light: { rim: WHITE, side: 1, brightness: 0.92 },
      beats: staged('bantay_bato_plaza_storm', [
        {
          duration: 4600, locationId: 'black_cinder_forge', insert: { id: 'blade-hum' }, ambience: 'dread',
          line: { ...say('a1e1_s06_kaelen_01', 'kaelen', 'forge', 'Uneasy whisper to the sword. The hum frightens him.', 'Baga-Talim? Bakit ka nanginginig?', 'Baga-Talim? Why are you trembling?', { at: 1300 }), at: 1300 },
          cues: [{ at: 50, sfx: 'hum', tremor: { dur: 4400, power: 0.45 } }, { at: 2300, sfx: 'hum', gain: 1.1 }],
        },
        {
          // It drags at his arms like a dog on a leash, towards the door.
          duration: 3800, locationId: 'black_cinder_forge', backdrop: { night: true, frost: 0.7, frostAt: 300 }, ambient: ['embers'], ambience: 'dread', light: { rim: '#a9dcff', side: 1, brightness: 0.95 },
          ...lens('dutch_combat', 800, { view: 45, sweep: [-22, 22], y: 420, zoom: 1.2, rot: -7, to: { zoom: 1.32, rot: -3 } }),
          cast: [actor('kaelen', 760, { props: ['baga'], pose: 'stance_low_guard', expression: 'shock', turn: 0.6, tremble: 5, keys: [{ at: 900, x: 840, dur: 420, ease: 'out', move: 'skid' }, { at: 1000, expression: 'pain' }, { at: 2400, pose: 'weapon_lock_brace', dur: 420 }] })],
          cues: [
            { at: 0, sfx: 'hum', gain: 1.2, tremor: { dur: 3600, power: 0.5 }, vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 3700, amount: 1.2 } },
            { at: 900, sfx: ['whoosh', 'frost'], vfx: { type: 'kickup', at: [820, 850], amount: 1.2, angle: 200 } }, { at: 2000, sfx: 'frost', gain: 0.7 }, { at: 3000, sfx: 'bell', gain: 0.7 },
          ],
        },
        {
          duration: 5200, locationId: 'black_cinder_forge', backdrop: { night: true, soldiers: false }, ambient: ['embers'], light: { rim: EMBER, side: 1, brightness: 0.92 },
          ...lens('wide_establishing', 780, { view: -90, y: 440, zoom: 1.1, to: { x: 810, zoom: 1.18 }, dur: 1500, ease: 'out' }),
          cast: [
            actor('tala', 1120, { expression: 'neutral', turn: 0, keys: [{ at: 900, expression: 'angry', turn: -0.8, pose: 'stance_low_guard', dur: 260 }] }),
            actor('kaelen', 850, { props: ['bagaBack'], expression: 'shock', turn: -0.6 }),
            actor('lira', 330, { expression: 'shock', turn: 0.8, pose: 'dash_lean_blur', tremble: 1.5, keys: [{ at: 0, x: 580, dur: 620, ease: 'out', move: 'dash' }, { at: 640, pose: 'recoil', dur: 260 }] }),
          ],
          line: say('a1e1_s06_lira_01', 'lira', 'forge', 'Bursting in, breathless, trying not to cry.', 'Ang mga batingaw! Kuya, may mga puting ilaw sa liwasan!', 'The bells! Brother, there are white lights in the square!', { at: 700 }),
          cues: [{ at: 0, sfx: 'bell', gain: 1.2 }, { at: 1000, sfx: 'flare', flash: 'white', vfx: { type: 'flare', at: [560, 330], dur: 3800 } }, { at: 2000, sfx: 'bell' }, { at: 4000, sfx: 'bell' }],
        },
        {
          duration: 6200, backdrop: { shutters: true },
          ...lens('high_angle_overlook', 800, { y: 420, zoom: 1.0, to: { y: 405, zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            actor('alab', 640, { props: ['hilt'], pose: 'recoil', expression: 'shout', ...deep('high_angle_overlook', 0.64), turn: 0.9, tremble: 1.5, keys: [{ at: 4300, pose: 'recoil_skid', dur: 260 }] }),
            actor('vane', 1090, { props: ['halberd'], pose: 'command', expression: 'cold', turn: -0.7, ...deep('high_angle_overlook', 0.66), keys: [{ at: 1800, x: 880, dur: 2400, ease: 'linear', move: 'walk' }] }),
          ],
          line: say('a1e1_s06_alab_01', 'alab', 'open_sky', 'Shrill panic wrapped in rank. Cut off mid-word by the kick.', 'Opisyal ako ng Imperyo! Hindi ninyo ako maaaring...', 'I am an officer of the Empire! You cannot...'),
          cues: [{ at: 300, sfx: 'flare', vfx: { type: 'flare', at: [1180, 180], dur: 5600 } }, ...steps(1, 2100, 2900, 3700)],
        },
        {
          duration: 3800,
          ...lens('high_angle_overlook', 800, { y: 455, zoom: 1.0, to: { x: 810, y: 455, zoom: 1.08 }, dur: 1500, ease: 'inOut' }),
          cast: [
            actor('alab', 720, { props: ['hilt'], pose: 'kneel_exhausted', expression: 'shout', turn: 0.9, tremble: 2, keys: [{ at: 1500, pose: 'fallen', expression: 'pain', dur: 70, ease: 'linear' }] }),
            actor('vane', 920, { props: ['halberd'], pose: 'command', expression: 'cold', turn: -0.6, keys: stomp.keys }),
          ],
          cues: [...stomp.cues.filter((c) => !JSON.stringify(c.vfx ?? '').includes('smear')), { at: 2700, sfx: 'chain', gain: 0.3 }],
        },
        {
          ...lens('low_angle_hero', 800, { sweep: [-14, 14], y: 345, zoom: 0.96, rot: 2, to: { zoom: 1.03, rot: 0.5, y: 310 } }),
          cast: [
            actor('hound', 330, { props: ['halberd'], pose: 'idle', ...deep('low_angle_hero', 0.8), depth: 0.85 }),
            actor('hound', 1270, { key: 'hound2', props: ['halberd'], pose: 'idle', ...deep('low_angle_hero', 0.8), depth: 0.85 }),
            actor('vane', 800, { props: ['halberd'], pose: 'command', expression: 'cold', eyeGlow: '#f0cf2e' }),
          ],
          line: say('a1e1_s06_vane_01', 'vane', 'open_sky', 'Cavernous, unhurried. A sermon, not a shout.', 'Mula ngayon, hawak na ng Orden ng Maputlang Kaliskis ang bayang ito.', 'From this hour, the Order of the Pale Scale holds this town.'),
          cues: [{ at: 200, sfx: 'gong', gain: 0.8 }, { at: 300, vfx: { type: 'flare', at: [480, 120], dur: 5000 } }],
        },
        {
          ...lens('extreme_closeup', 800, { view: 60, y: 165, zoom: 1.9 }),
          cast: [actor('vane', 800, { props: ['halberd'], pose: 'command', expression: 'angry', turn: 0.2 })],
          line: say('a1e1_s06_vane_02', 'vane', 'open_sky', 'Clipped orders. "Lilinisin" is said tenderly, which makes it worse.', 'Isara ang mga tarangkahan. Walang lalabas, walang papasok. Ang tatakbo, lilinisin.', 'Seal the gates. None leave, none enter. Those who run will be cleansed.'),
        },
        {
          duration: 5600, locationId: 'black_cinder_forge', backdrop: { night: true, soldiers: false }, ambience: 'dread', ambient: ['embers'], light: { rim: EMBER, side: 1, brightness: 0.88 },
          ...lens('medium_two_shot', 800, { view: 180, y: 410, zoom: 1.14 }),
          cast: [
            actor('tala', 1000, { expression: 'angry', turn: 0, pose: 'idle_breathe', keys: [{ at: 1700, turn: -0.8, expression: 'cold', dur: 500 }] }),
            actor('kaelen', 600, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'neutral', turn: 0.7 }),
          ],
          line: say('a1e1_s06_tala_01', 'tala', 'forge', 'Tight and controlled. She is counting exits as she speaks.', 'Isinara nila ang bayan. Nakulong ako rito, kasama ka.', 'They have sealed the town. I am trapped in here, with you.', { as: { tl: '"Alya"', en: '"Alya"' }, at: 1700 }),
          cues: [{ at: 500, sfx: ['door', 'chain'], shake: 0.4, vfx: { type: 'dust', at: [800, 180], amount: 0.8 } }, { at: 1100, sfx: 'bell', gain: 0.6 }],
        },
        {
          locationId: 'black_cinder_forge', backdrop: { night: true, soldiers: false }, ambience: 'dread', ambient: ['embers'], light: { rim: EMBER, side: 1, brightness: 0.88 },
          ...lens('extreme_closeup', 600, { view: -90 }),
          cast: [actor('kaelen', 600, { props: ['bagaBack'], expression: 'cold', turn: 0.6 })],
          line: say('a1e1_s06_kaelen_02', 'kaelen', 'forge', 'Dry, almost a smile. An accepted fate, and an offer of trust.', 'Kung gayon, iisa na ang bubong ng mga lihim natin.', 'Then our secrets share one roof now.'),
        },
        {
          duration: 6200,
          ...lens('worm_eye_cathedral', 760, { view: 150, sweep: [-10, 12], y: 420, zoom: 1.0, to: { x: 700, y: 345, zoom: 1.06 }, ease: 'inOut' }),
          cast: [
            actor('vane', 1040, { props: ['halberd'], pose: 'command', expression: 'cold', turn: -0.6, ...deep('worm_eye_cathedral', 0.9) }),
            actor('soren', 860, { props: ['chains'], expression: 'closed', turn: -0.3, ...deep('worm_eye_cathedral', 0.7), keys: [{ at: 700, x: 560, ...deep('worm_eye_cathedral', 1), dur: 2900, ease: 'inOut', move: 'walk' }, { at: 4000, expression: 'cold' }] }),
          ],
          line: say('a1e1_s06_vane_03', 'vane', 'open_sky', 'An owner calling a dog to heel.', 'Tenyente Soren. Ihanda ang Bakal-Patay. Hanapin ang may tatak.', 'Lieutenant Soren. Ready the Null-Iron. Find the one who bears the Brand.'),
          cues: [...tread(0.7, 900, 1650, 2400, 3150), { at: 3700, vfx: { type: 'dust', at: [560, 850], amount: 0.5 } }],
        },
        {
          // The scar over the nose, pale as thread.
          duration: 3600, ambience: 'silence',
          ...lens('extreme_closeup', 560, { view: -70, y: 252, zoom: 2.2, to: { y: 232, zoom: 3.1 }, ease: 'inOut' }),
          cast: [actor('soren', 560, { props: ['chains'], pose: 'loom', expression: 'closed', turn: -0.35, keys: [{ at: 1500, expression: 'cold', turn: 0.1, dur: 220, ease: 'snap' }] })],
          cues: [{ at: 400, sfx: 'heartbeat', gain: 0.7 }, { at: 1500, sfx: 'glint', vfx: { type: 'flare', at: [566, 205], dur: 800, color: '240,244,255' } }, { at: 2400, sfx: 'heartbeat' }],
        },
        {
          duration: 3000, locationId: 'black_cinder_forge', ambience: 'dread', insert: { id: 'eyes', who: 'kaelen', look: [0.5, 0], snapAt: 700 },
          line: say('a1e1_s06_kaelen_03', 'kaelen', 'whisper_mind', 'One breath. A name he has not spoken in seven years.', 'Soren...?', 'Soren...?', { at: 1000 }),
          cues: [{ at: 0, sfx: 'heartbeat' }, { at: 700, sfx: 'glint', gain: 0.5 }, { at: 1500, sfx: 'heartbeat' }],
        },
        {
          // Before the fire. Two boys on a wall.
          duration: 6200, ...memory,
          ...lens('wide_establishing', 810, { y: 520, zoom: 1.2, to: { y: 500, zoom: 1.36 }, ease: 'inOut' }),
          cast: [
            actor('kaelenKid', 720, { pose: 'rest', expression: 'warm', turn: 0.7, keys: [{ at: 3300, turn: 0, expression: 'shock', dur: 300 }] }),
            actor('sorenKid', 910, { pose: 'offer', expression: 'warm', turn: -0.7, keys: [{ at: 1700, pose: 'reach', dur: 500 }, { at: 3300, turn: 0.6, expression: 'shock', dur: 300 }] }),
          ],
          line: say('a1e2_s00_sorenKid_01', 'sorenKid', 'open_sky', 'An older boy making the only promise he has. Said lightly, as children do.', 'Kahit saan tayo dalhin, hahanapin kita. Pangako.', 'Wherever they take us, I will find you. I promise.', { at: 500 }),
          cues: [{ at: 0, flash: 'white', sfx: 'lullaby', gain: 0.5 }, { at: 3300, sfx: 'rumble', gain: 0.6, tremor: { dur: 2600, power: 0.2 } }, { at: 4200, sfx: 'ignite', gain: 0.6 }],
        },
        {
          duration: 4600, ...memory,
          ...lens('dutch_combat', 800, { y: 520, zoom: 1.34, rot: -4, to: { y: 490, zoom: 1.5, rot: 4 } }),
          cast: [
            actor('kaelenKid', 680, { pose: 'reach', expression: 'shout', turn: 0.8, tremble: 2 }),
            actor('sorenKid', 930, { pose: 'point', expression: 'shout', turn: -0.8, tremble: 2 }),
          ],
          line: say('a1e1_s06_sorenKid_01', 'sorenKid', 'open_sky', 'A ten-year-old screaming over fire. Raw, full voice.', 'Kaelen! Huwag mong bitawan ang kamay ko!', 'Kaelen! Don\'t let go of my hand!'),
          cues: [{ at: 0, sfx: 'ignite', gain: 0.6 }],
        },
        {
          duration: 3800, ...memory,
          ...lens('worm_eye_cathedral', 800, { y: 540, zoom: 1.6, rot: 2, to: { x: 800, y: 470, zoom: 1.06, rot: 0 }, dur: 2100, ease: 'out' }),
          cast: [
            actor('hound', 1170, { silhouette: true, eyeGlow: '#ffffff', pose: 'loom', scale: 1.08, y: 870, keys: [{ at: 200, x: 1360, dur: 2900, move: 'walk' }] }),
            actor('kaelenKid', 680, { pose: 'reach', expression: 'shout', turn: 0.8, tremble: 3, keys: [{ at: 200, x: 520, dur: 2200, move: 'skid' }, { at: 2600, pose: 'kneel', dur: 500 }] }),
            actor('sorenKid', 930, { pose: 'reach', expression: 'pain', turn: -0.8, tremble: 3, keys: [{ at: 200, x: 1160, dur: 2800, move: 'skid' }] }),
          ],
          line: say('a1e1_s06_kaelenKid_01', 'kaelenKid', 'open_sky', 'A child\'s whole world being pulled away. Let it tear.', 'SOREN!', 'SOREN!'),
          cues: [{ at: 150, sfx: 'bigHit', shake: 0.7, vfx: { type: 'speedlines', dur: 900, color: '255,214,150' } }, { at: 3450, flash: 'white' }],
        },
        {
          duration: 3300, insert: { id: 'chains' }, ambience: 'dread',
          cues: [{ at: 850, sfx: 'chain', shake: 0.2 }, { at: 1400, sfx: 'chain', gain: 0.8 }, { at: 1900, sfx: 'hum', gain: 0.7 }],
        },
        {
          // Every link leans the same way.
          duration: 4200, ambience: 'dread',
          ...lens('low_angle_hero', 620, { view: 35, sweep: [-20, -2], y: 385, zoom: 1.12, to: { x: 560, y: 350, zoom: 1.28 }, ease: 'inOut' }),
          cast: [actor('soren', 600, { props: ['chains'], expression: 'closed', turn: 0.4, pose: 'loom', keys: [{ at: 900, expression: 'cold', turn: -0.8, dur: 180, ease: 'snap' }, { at: 1900, pose: 'reach', dur: 700 }] })],
          cues: [{ at: 0, sfx: 'chain', gain: 0.6 }, { at: 900, sfx: ['heartbeat', 'chain'] }, { at: 1000, vfx: { type: 'gale', dur: 2600, amount: 0.5, angle: 180 } }, { at: 2300, sfx: 'hum', gain: 0.7 }],
        },
        {
          duration: 3400, ambience: 'silence', insert: { id: 'eyes', who: 'soren', look: [-0.85, 0], snapAt: 1100 },
          cues: [{ at: 1100, sfx: ['bigHit', 'glint'], flash: 'invert', hitStop: 140, shake: 0.6 }, { at: 1240, vfx: { type: 'focuslines', dur: 2000 } }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'pagsisiyasat',
      title: { tl: 'Ang Pagsisiyasat', en: 'The Interrogation' },
      card: { tl: 'Ang Pagsisiyasat', en: 'The Interrogation', baybayin: 'ᜐᜒᜌᜐᜆ᜔' },
      backdrop: { id: 'black_cinder_forge', night: true, trough: true },
      ambience: 'dread',
      ambient: ['embers'],
      light: { rim: EMBER, side: 1, brightness: 0.88 },
      beats: staged('black_cinder_forge', [
        {
          locationId: 'bantay_bato_plaza_storm', backdrop: { soldiers: true }, ambience: 'plaza', ambient: ['ash'], grade: 'cold',
          ...lens('wide_establishing', 880, { view: 180, y: 430, zoom: 1.3, to: { x: 800, y: 440, zoom: 1.02 }, ease: 'out' }),
          line: say('a1e2_s01_narrator_01', null, 'open_sky', 'Hushed and close, as if soldiers might hear. Land hard on the last word.', 'Bahay-bahay ang siyasat ng Maputlang Kaliskis. Bawat pinto, may tanong. Bawat maling sagot, may libingan.', 'House by house the Pale Scale searched. At every door, a question. For every wrong answer, a grave.', { at: 400 }),
          cues: [{ at: 300, sfx: 'bell', gain: 0.6 }, ...steps(0.9, 1600, 2300, 3000)],
        },
        {
          ...lens('medium_two_shot', 790, { view: -50, y: 430, zoom: 1.12 }),
          cast: [
            actor('daki', 500, { pose: 'reach', expression: 'cold', turn: 0.8 }),
            actor('lira', 820, { expression: 'shock', turn: -0.6, tremble: 1.4, keys: [{ at: 2000, expression: 'sad' }] }),
            actor('kaelen', 1080, { props: ['bagaBack'], expression: 'angry', turn: -0.6 }),
          ],
          line: say('a1e2_s01_daki_01', 'daki', 'forge', 'Fast, low, military. An old general surfacing in a tired smith.', 'Lira, sa ilalim ng sahig. Huwag kang hihinga hangga\'t hindi ko sinasabi.', 'Lira, under the floor. Do not so much as breathe until I say so.'),
          cues: steps(0.8, 200, 900),
        },
        {
          ...lens('low_angle_hero', 800, { view: 90, y: 440, zoom: 1.1, to: { y: 250, zoom: 1.16 }, dur: 4300, ease: 'whip' }),
          cast: [actor('tala', 800, { expression: 'neutral', turn: 0.3, look: 0, keys: [{ at: 700, look: -0.8, dur: 300 }, { at: 3300, pose: 'coil_anticipation', dur: 320 }, { at: 3750, pose: 'reachUp', y: -80, dur: 460, ease: 'out' }] })],
          line: say('a1e2_s01_tala_01', 'tala', 'forge', 'Crisp whisper, already moving. A flash of wry humor.', 'Doon ako sa mga biga. Kahit anong mangyari, huwag kayong titingala.', 'I will take the rafters. Whatever you do, don\'t look up.', { as: { tl: '"Alya"', en: '"Alya"' } }),
          cues: [{ at: 3740, sfx: 'whoosh', vfx: { type: 'kickup', at: [800, 850], amount: 1.4 } }],
        },
        {
          duration: 4600, backdrop: { doorsOpenAt: 500 }, light: { rim: MOON, side: -1, brightness: 0.88 },
          ...lens('wide_establishing', 770, { y: 500, zoom: 1.4, to: { y: 450, zoom: 1.16 }, ease: 'out' }),
          cast: [
            actor('hound', 640, { silhouette: true, ...deep('wide_establishing', 0.62), depth: 0.75, opacity: 0, eyeGlow: '#dfe9ff', keys: [{ at: 560, opacity: 1, dur: 200 }, { at: 1700, x: 470, dur: 1300, move: 'walk' }] }),
            actor('hound', 900, { key: 'houndB', silhouette: true, ...deep('wide_establishing', 0.62), depth: 0.75, opacity: 0, eyeGlow: '#dfe9ff', keys: [{ at: 560, opacity: 1, dur: 200 }, { at: 1700, x: 1070, dur: 1300, move: 'walk' }] }),
            actor('soren', 770, { props: ['chains'], expression: 'cold', ...deep('wide_establishing', 0.6), opacity: 0, keys: [{ at: 1000, opacity: 1, dur: 400 }, { at: 1500, ...deep('wide_establishing', 0.96), dur: 2300, ease: 'inOut', move: 'walk' }, { at: 3900, pose: 'loom', dur: 500 }] }),
          ],
          cues: [{ at: 480, sfx: ['door', 'bigHit'], shake: 0.7, vfx: { type: 'dust', at: [770, 640], amount: 1.4 } }, ...tread(0.9, 1700, 2400, 3100, 3800)],
        },
        {
          light: { rim: MOON, side: -1, brightness: 0.9 },
          ...lens('over_shoulder_left', 900, { view: 25, y: 372, zoom: 1.3 }),
          cast: [actor('soren', 1010, { props: ['chains'], pose: 'loom', expression: 'cold', turn: -0.7 }), shoulder('daki', 'left')],
          line: say('a1e2_s01_soren_01', 'soren', 'forge', 'Soft, exact, without malice. The quiet is the threat.', 'Tenyente Soren, ng Maputlang Kaliskis. Ilan kayong humihinga sa ilalim ng bubong na ito?', 'Lieutenant Soren, of the Pale Scale. How many of you draw breath beneath this roof?'),
          cues: [{ at: 0, sfx: 'chain', gain: 0.5 }],
        },
        {
          // The whole house at once: the question upstairs, the answer under it, and the knife above.
          duration: 6800,
          ...lens('split_level_vertical', 800, { y: 465, zoom: 1.02, to: { y: 700, zoom: 1.9, x: 790 }, ease: 'inOut' }),
          cast: house(),
          line: say('a1e2_s01_daki_02', 'daki', 'forge', 'Bored old man. The lie must sound like the hundredth time he has said it.', 'Dalawa. Isang matanda, at isang batang walang ningas.', 'Two. One old man, and one boy with no flame.'),
          cues: [{ at: 500, sfx: 'heartbeat', gain: 0.5 }, ...tread(0.6, 4300, 5100), { at: 5150, vfx: { type: 'dust', at: [900, 650], amount: 0.5 } }],
        },
        {
          duration: 4600, insert: { id: 'floorboards' },
          line: say('a1e2_s01_lira_01', 'lira', 'whisper_mind', 'Pure breath, a child counting to keep from crying.', 'Tatlo kami. Tatlo. Huwag kang iiyak, Lira.', 'There are three of us. Three. Don\'t you cry, Lira.', { style: 'thought', at: 1300 }),
          cues: [{ at: 700, sfx: 'step', shake: 0.15 }, { at: 1900, sfx: 'step', shake: 0.2 }, { at: 2600, sfx: 'heartbeat' }, { at: 3500, sfx: 'heartbeat' }],
        },
        {
          duration: 5200, light: { rim: EMBER, side: 1, brightness: 0.86 },
          ...lens('split_level_vertical', 800, { y: 590, zoom: 1.6, to: { y: 235, zoom: 1.62, x: 800 }, dur: 2200, ease: 'inOut' }),
          cast: house({ soren: { keys: [{ at: 300, x: 860, dur: 1700, ease: 'linear', move: 'walk' }] } }),
          line: { ...say('a1e2_s01_tala_02', 'tala', 'whisper_mind', 'Cold arithmetic. She is deciding who dies first.', 'Tatlong leeg. Isang hagis. Kung kakailanganin.', 'Three throats. One throw. If it comes to that.', { style: 'thought' }), at: 1500 },
          cues: [...tread(0.5, 500, 1300), { at: 2900, sfx: 'glint', gain: 0.6, vfx: { type: 'flare', at: 'tala.handB', dur: 700, color: '255,214,120' } }],
        },
        { duration: 2600, insert: { id: 'chains' }, cues: [{ at: 850, sfx: 'chain', shake: 0.25 }, { at: 1500, sfx: ['chain', 'hum'], gain: 0.8 }] },
        {
          ...lens('medium_two_shot', 800, { view: 45, sweep: [-8, 8], y: 405, zoom: 1.14 }),
          cast: [
            actor('soren', 1050, { props: ['chains'], pose: 'point', expression: 'cold', turn: -0.8 }),
            actor('kaelen', 540, { props: ['bagaBack'], pose: 'stance_low_guard', expression: 'cold', turn: 0.8 }),
          ],
          line: say('a1e2_s01_soren_02', 'soren', 'forge', 'Curious rather than accusing. Let "gutom" hang in the air.', 'Hinihila ng pandayang ito ang Bakal-Patay ko. Ano ang itinatago ninyo na mas gutom pa sa mga kadena ko?', 'This forge is pulling at my Null-Iron. What are you hiding that is hungrier than my chains?'),
          cues: [{ at: 600, sfx: 'chain', gain: 0.7 }],
        },
        {
          // He walks right up to the boy, and stops looking at the sword.
          duration: 4400, ambience: 'silence',
          ...lens('high_angle_overlook', 790, { view: 45, y: 460, zoom: 1.12, to: { y: 440, zoom: 1.24 }, ease: 'inOut' }),
          cast: [
            actor('soren', 1050, { props: ['chains'], pose: 'idle_breathe', expression: 'cold', turn: -0.8, keys: [{ at: 400, x: 840, dur: 2300, ease: 'inOut', move: 'walk' }, { at: 2800, pose: 'loom', dur: 700 }] }),
            actor('kaelen', 560, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'cold', turn: 0.8 }),
          ],
          cues: [...tread(0.6, 600, 1300, 2000), { at: 3000, sfx: 'heartbeat' }],
        },
        {
          duration: 2800, ambience: 'silence',
          ...lens('extreme_closeup', 540, { view: -100, y: 262, zoom: 1.9, to: { x: 525, y: 226, zoom: 3 }, ease: 'inOut' }),
          cast: [actor('kaelen', 540, { expression: 'cold', turn: 0.7 })],
          cues: [{ at: 900, sfx: 'glint', gain: 0.5, vfx: { type: 'flare', at: [512, 190], dur: 800, color: '240,244,255' } }, { at: 1500, sfx: 'heartbeat' }],
        },
        {
          duration: 4200, ambience: 'silence', insert: { id: 'eyes', who: 'soren', look: [-0.7, -0.15], snapAt: 700, twitch: true },
          cues: [{ at: 700, sfx: 'heartbeat' }, { at: 860, sfx: 'glint', gain: 0.35 }, { at: 1700, sfx: 'heartbeat' }, { at: 2700, sfx: 'heartbeat' }],
        },
        {
          duration: 1700, ...memory,
          ...lens('medium_two_shot', 690, { y: 480, zoom: 1.75, to: { zoom: 1.9 } }),
          cast: [actor('kaelenKid', 690, { expression: 'warm', turn: 0.5 })],
          cues: [{ at: 0, flash: 'white' }, { at: 1600, flash: 'white' }],
        },
        {
          ...lens('extreme_closeup', 1050, { view: 90 }),
          cast: [actor('soren', 1050, { props: ['chains'], expression: 'cold', turn: -0.6, keys: [{ at: 1700, look: -0.9 }] })],
          line: say('a1e2_s01_soren_03', 'soren', 'forge', 'One hairline crack in the ice. He covers it at once.', 'Ang puti sa buhok mo. Ipinanganak ka bang may ganyan?', 'That white in your hair. Were you born with it?'),
        },
        {
          ...lens('extreme_closeup', 540, { view: -110 }),
          cast: [actor('kaelen', 540, { expression: 'neutral', turn: 0.7, keys: [{ at: 1400, expression: 'cold' }] })],
          line: say('a1e2_s01_kaelen_01', 'kaelen', 'forge', 'Flat. He is asking a question with his eyes, not his voice.', 'Abo lang po, Ginoo. May abong hindi na nahuhugasan.', 'Only ash, my lord. Some ash never washes out.'),
        },
        {
          ...lens('medium_two_shot', 800, { view: -45, y: 402, zoom: 1.14 }),
          cast: [
            actor('soren', 1080, { props: ['chains'], pose: 'loom', expression: 'cold', turn: -0.7 }),
            actor('daki', 560, { pose: 'offer', expression: 'neutral', turn: 0.8 }),
          ],
          line: say('a1e2_s01_daki_03', 'daki', 'forge', 'Helpful, a little dim. A master strategist playing a fool.', 'Batong-balani ’yan, Tenyente. Puno nito ang bundok. Pati mga pako ko, gumagapang sa gabi.', 'Lodestone, Lieutenant. The mountain is thick with it. Even my nails go crawling at night.'),
        },
        {
          // One breath in which he could still say the other thing.
          duration: 3800, ambience: 'silence',
          ...lens('split_level_vertical', 830, { y: 540, zoom: 1.5, to: { zoom: 1.7, x: 880, y: 520 } }),
          cast: house({ soren: { x: 900, expression: 'closed', turn: -0.4, keys: [{ at: 2300, expression: 'cold', turn: 0.4, dur: 300 }] } }),
          cues: [{ at: 500, sfx: 'heartbeat' }, { at: 1500, sfx: 'heartbeat' }, { at: 2500, sfx: 'chain', gain: 0.4 }],
        },
        {
          light: { rim: MOON, side: -1, brightness: 0.9 },
          ...lens('medium_two_shot', 960, { view: 30, y: 402, zoom: 1.16 }),
          cast: [actor('hound', 1220, { pose: 'loom', turn: -0.6 }), actor('soren', 800, { props: ['chains'], expression: 'cold', turn: 0.4 })],
          line: say('a1e2_s01_soren_04', 'soren', 'forge', 'Official, final. Every word chosen to buy them one night.', 'Batong-balani. Isulat ninyo. Babalikan natin ang pandayang ito sa bukang-liwayway.', 'Lodestone. Write it down. We return to this forge at dawn.'),
        },
        {
          light: { rim: MOON, side: -1, brightness: 0.9 },
          ...lens('over_shoulder_left', 920, { view: 35, y: 372, zoom: 1.28 }),
          cast: [actor('hound', 1060, { pose: 'point', turn: -0.7 }), shoulder('soren', 'left', { props: ['chains'] })],
          line: say('a1e2_s01_hound_01', 'hound', 'forge', 'Muffled by a helm. Confused, then nervous at his own boldness.', 'Ngunit, Tenyente, ang utos ni Kapitan Vane ay walang ititirang...', 'But, Lieutenant, Captain Vane\'s orders were to leave no...'),
        },
        {
          ...lens('extreme_closeup', 720, { view: 80, y: 330, zoom: 1.4, to: { y: 252, zoom: 2.4 }, dur: 300, ease: 'snap' }),
          cast: [actor('soren', 720, { props: ['chains'], expression: 'angry', turn: 0.7 })],
          line: say('a1e2_s01_soren_05', 'soren', 'forge', 'Do not raise the volume. Lower it.', 'Sa bukang-liwayway.', 'At dawn.', { at: 400 }),
          cues: [{ at: 0, sfx: ['chain', 'whoosh'], shake: 0.3 }],
        },
        {
          duration: 5800, backdrop: { doorsOpenAt: -1 }, light: { rim: MOON, side: 1, brightness: 0.88 },
          ...lens('medium_two_shot', 760, { view: -12, y: 402, zoom: 1.24 }),
          cast: [
            actor('kaelen', 560, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'cold', turn: 0.6, keys: [{ at: 3300, expression: 'shock' }] }),
            actor('soren', 700, { props: ['chains'], expression: 'closed', turn: 0.8, keys: [{ at: 0, x: 860, dur: 1400, move: 'walk' }, { at: 3700, x: 1330, dur: 2000, move: 'walk' }] }),
          ],
          line: say('a1e2_s01_soren_06', 'soren', 'whisper_mind', 'Meant for one pair of ears. A warning that sounds like contempt.', 'Takpan mo ang buhok na iyan, panday.', 'Cover that hair, smith.', { at: 1500 }),
          cues: [...steps(0.6, 300, 1000), ...tread(0.6, 3900, 4600, 5300)],
        },
      ]),
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'lihim-na-lagusan',
      title: { tl: 'Ang Lihim na Lagusan', en: 'The Smugglers\' Way' },
      backdrop: { id: 'black_cinder_forge', night: true, trough: true },
      ambience: 'dread',
      ambient: ['embers'],
      light: { rim: EMBER, side: 1, brightness: 0.9 },
      beats: staged('black_cinder_forge', [
        {
          ...lens('wide_establishing', 800, { view: 180, sweep: [-10, 10], y: 440, zoom: 1.12 }),
          cast: [
            actor('tala', 1100, { y: 430, pose: 'midair_acrobatic', expression: 'neutral', turn: -0.7, keys: [{ at: 0, y: 850, dur: 260, ease: 'linear' }, { at: 260, pose: 'crouch', dur: 80 }, { at: 620, pose: 'idle_breathe', dur: 500 }] }),
            actor('kaelen', 780, { props: ['bagaBack'], expression: 'shock', turn: 0.7, keys: [{ at: 1500, expression: 'neutral' }] }),
            actor('lira', 520, { expression: 'sad', turn: 0.6 }),
          ],
          line: { ...say('a1e2_s02_tala_01', 'tala', 'forge', 'Suspicious and precise. She does not believe in mercy from that uniform.', 'Nakita niya. Alam niyang nagsisinungaling tayo, pero umalis pa rin siya. Bakit?', 'He saw. He knew we were lying, and still he left. Why?', { as: { tl: '"Alya"', en: '"Alya"' }, at: 500 }), at: 800 },
          cues: [{ at: 270, sfx: 'step', shake: 0.15, vfx: { type: 'kickup', at: [1100, 850], amount: 1.2 } }],
        },
        {
          // He knows. He says only half of it.
          ...lens('extreme_closeup', 780, { view: 150 }),
          cast: [actor('kaelen', 780, { props: ['bagaBack'], expression: 'sad', turn: 0.4, look: 0.7, keys: [{ at: 1900, expression: 'closed' }] })],
          line: say('a1e2_s02_kaelen_02', 'kaelen', 'forge', 'Barely there. He is telling himself more than her.', 'Dahil minsan, may ipinangako siya sa akin.', 'Because once, he made me a promise.'),
        },
        {
          // Iron under stone, and an old man's whole back behind it.
          duration: 6400, backdrop: { tunnelAt: 2300 },
          ...lens('wide_establishing', 300, { y: 450, zoom: 1.06, to: { x: 210, y: 470, zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            actor('daki', 420, { props: ['warHammer'], pose: 'idle_breathe', expression: 'cold', turn: -0.8, keys: [{ at: 700, pose: 'coil_anticipation', dur: 700 }, { at: 1500, pose: 'weapon_lock_brace', expression: 'pain', dur: 500 }, { at: 2300, x: 330, dur: 1600, ease: 'inOut', move: 'skid' }, { at: 4300, pose: 'cough', dur: 400 }] }),
            actor('lira', 700, { pose: 'rest', expression: 'shock', turn: -0.8 }),
          ],
          line: say('a1e2_s02_daki_04', 'daki', 'forge', 'Through his teeth as the stone moves. Orders, but each one costs him.', 'May lagusan sa likod ng labangan. Daan ng mga puslitero. Sundan n’yo ang hangin hanggang sa ilog.', 'There is a tunnel behind the water trough. A smugglers\' road. Follow the draft until you reach the river.', { at: 2000 }),
          cues: [{ at: 1500, sfx: 'chain', gain: 0.4 }, { at: 2300, sfx: ['rumble', 'door'], tremor: { dur: 1800, power: 0.35 }, vfx: [{ type: 'dust', at: [260, 700], amount: 1.4 }, { type: 'kickup', at: [420, 850], amount: 1.2 }] }, { at: 4100, vfx: { type: 'gale', dur: 1800, amount: 0.4, angle: 0 } }, { at: 4400, sfx: 'cough' }],
        },
        {
          backdrop: { tunnelAt: -1 },
          ...lens('extreme_closeup', 1000),
          cast: [actor('kaelen', 1000, { expression: 'pain', turn: -0.7 })],
          line: say('a1e2_s02_kaelen_01', 'kaelen', 'forge', 'Stubborn, frightened, trying to sound like a man.', 'Hindi ko kayo iiwan dito, Ama.', 'I won\'t leave you here, Father.'),
        },
        {
          backdrop: { tunnelAt: -1 },
          ...lens('medium_two_shot', 780, { view: -35, y: 405, zoom: 1.2, to: { zoom: 1.34 } }),
          cast: [
            actor('daki', 620, { pose: 'reach', expression: 'warm', turn: 0.8 }),
            actor('kaelen', 900, { props: ['bagaBack'], pose: 'rest', expression: 'sad', turn: -0.7 }),
          ],
          line: say('a1e2_s02_daki_02', 'daki', 'forge', 'Gentle at last. He knows this may be the final lesson.', 'Hindi mo ako iniiwan, anak. Dala mo ang pinakamahalaga sa buhay ko. Bantayan mo si Lira.', 'You are not leaving me, son. You are carrying what I hold most dear. Watch over Lira.'),
        },
        {
          // She holds on until she cannot.
          duration: 5800, backdrop: { tunnelAt: -1 },
          ...lens('high_angle_overlook', 460, { y: 470, zoom: 1.2, to: { x: 380, y: 480, zoom: 1.3 }, ease: 'inOut' }),
          cast: [
            actor('daki', 700, { pose: 'idle_breathe', expression: 'warm', turn: -0.8 }),
            actor('lira', 610, { pose: 'grab', expression: 'sad', turn: 0.7, keys: [{ at: 2200, turn: -0.7, pose: 'walk_stride', dur: 400 }, { at: 2500, x: 250, dur: 2400, move: 'walk' }] }),
            actor('kaelen', 420, { props: ['bagaBack'], pose: 'reach', expression: 'sad', turn: 0.7, keys: [{ at: 2500, turn: -0.6, pose: 'walk_stride', x: 130, dur: 2600, move: 'walk' }] }),
          ],
          line: say('a1e2_s02_lira_01', 'lira', 'forge', 'Holding the crying in with both hands. It leaks out on the last word.', 'Amang Daki, huwag kang magpapagabi, ha?', 'Father Daki, don\'t you stay out too late, all right?', { at: 400 }),
          cues: steps(0.4, 2700, 3300, 3900, 4500),
        },
        {
          // The hole closes. What he lifts next has not left the wall in twenty years.
          duration: 6600, backdrop: { trough: true }, ambience: 'silence', light: { rim: '#ffc24a', side: 1, brightness: 0.95 },
          ...lens('low_angle_hero', 800, { view: -20, sweep: [-8, 8], y: 520, zoom: 1.25, to: { y: 372, zoom: 1.06 }, ease: 'inOut' }),
          cast: [actor('daki', 800, { props: ['warHammer', 'warHammerB'], pose: 'kneel', expression: 'closed', turn: 0.2, keys: [{ at: 1500, pose: 'coil_anticipation', dur: 900 }, { at: 2700, pose: 'loom', expression: 'cold', dur: 900, ease: 'over' }] })],
          line: say('a1e2_s02_daki_05', 'daki', 'forge', 'To the two hammers, as to old soldiers. No self-pity.', 'Isang gabi pa, mga kaibigan. Isa na lang.', 'One more night, old friends. Only one.', { at: 3300 }),
          cues: [{ at: 300, sfx: 'rumble', gain: 0.4 }, { at: 1600, sfx: 'chain', gain: 0.5 }, { at: 2700, sfx: ['toll', 'step'], shake: 0.35, vfx: [{ type: 'kickup', at: [800, 850], amount: 1.8 }, { type: 'goldSparks', at: 'daki.tip', amount: 0.5 }], scar: { type: 'crater', at: [800, 0], size: 0.6 } }],
        },
        {
          duration: 5600, backdrop: { doorsOpenAt: 700 }, light: { rim: MOON, side: 1, brightness: 0.88 },
          ...lens('wide_establishing', 760, { y: 425, zoom: 1.04, to: { y: 385, zoom: 1.02 } }),
          cast: [
            actor('vane', 790, { props: ['halberd'], pose: 'command', expression: 'cold', turn: -0.5, eyeGlow: '#f0cf2e', ...deep('wide_establishing', 0.7), opacity: 0, keys: [{ at: 760, opacity: 1, dur: 200 }, { at: 1500, x: 960, ...deep('wide_establishing', 0.95), dur: 2600, ease: 'linear', move: 'walk' }] }),
            actor('daki', 480, { props: ['warHammer', 'warHammerB'], pose: 'stance_low_guard', expression: 'cold', turn: 0.8 }),
          ],
          line: { ...say('a1e2_s02_vane_01', 'vane', 'forge', 'A huge man speaking softly in a small room.', 'Matanda. Umalis ang aso ko nang walang kagat. Nasaan ang bata?', 'Old man. My dog left without a bite. Where is the boy?', { at: 1300 }), at: 1500 },
          cues: [{ ...impactFrame(700, [780, 560], 90, 'heavy', { sfx: ['door', 'bigHit'], scar: { type: 'crater', at: [780, 260], size: 0.9 } }) }, { at: 760, vfx: { type: 'rocks', dur: 1200 } }, ...steps(1, 1900, 2700, 3500)],
        },
        {
          ...lens('extreme_closeup', 520, { view: -100, y: 230, zoom: 1.9 }),
          cast: [actor('daki', 520, { props: ['warHammer', 'warHammerB'], pose: 'stance_low_guard', expression: 'smirk', turn: 0.7 })],
          line: say('a1e2_s02_daki_03', 'daki', 'forge', 'Dry as slag. He has stalled better men than this.', 'Maupo ka muna, Kapitan. Mahaba pa ang gabi, at mabagal na akong maglakad.', 'Sit a while, Captain. The night is long, and I walk slowly these days.'),
          cues: [{ at: 200, sfx: 'crackle' }],
        },
        {
          // Two hammers, one halberd, one door.
          duration: 4600, backdrop: { doorsOpenAt: -1 }, ambience: 'silence', light: { rim: '#ffc24a', side: -1, brightness: 1 },
          ...lens('worm_eye_cathedral', 780, { sweep: [-12, 10], y: 370, zoom: 0.96, to: { zoom: 1.04, y: 335 }, ease: 'inOut' }),
          cast: [
            actor('daki', 480, { props: ['warHammer', 'warHammerB'], pose: 'stance_low_guard', expression: 'cold', turn: 0.8, eyeGlow: '#ffb52e', keys: [{ at: 1500, pose: 'coil_anticipation', dur: 900 }] }),
            actor('vane', 1080, { props: ['halberd'], pose: 'command', expression: 'cold', turn: -0.8, eyeGlow: '#f0cf2e', keys: [{ at: 1900, pose: 'coil_anticipation', dur: 900 }] }),
          ],
          cues: [{ at: 300, sfx: 'heartbeat' }, { at: 1500, sfx: 'rumble', tremor: { dur: 2900, power: 0.35 }, vfx: { type: 'aura', at: 'daki.feet', dur: 3000, amount: 2, color: '255,176,50' } }, { at: 3300, sfx: 'gong' }, { at: 4350, sfx: 'clash', flash: 'white' }],
        },
      ]),
    },
  ],
};
