import type { Beat, CastMember, Cue } from '../../../types/episode';
import { impactFrame, strike } from '../../../engine/SakugaCombatEngine';
import { duel, eyeCut, footwork, kinetic } from '../../combat';
import { actor, deep, lens, say } from '../../shots';
import { precisionFight } from '../../../engine/PrecisionFight';

/**
 * THE RIVAL DUEL
 * Phase 1: two boys who learned one set of steps from the same yard.
 * Phase 2: a bandage, a burn, and the lie he has told the Order.
 * Phase 3: taken apart, piece by piece, by someone who hates doing it.
 * Phase 4: an open hand, a cracked chain, and a silence before the sound.
 * His chains are simulated link by link (physics/chain.ts), so they are cues, not pictures.
 */
const ALYA = { tl: '"Alya"', en: '"Alya"' };
const f = duel({ who: 'kaelen', props: ['baga'], trail: 'frost' }, { who: 'soren', props: ['chains'], trail: 'chain' });
/** After the blade is lost: hands only. */
const fists = duel({ who: 'kaelen', props: ['brand'], trail: 'steel' }, { who: 'soren', props: ['chains'], trail: 'chain' });
const soren = (x: number, rest: Partial<CastMember> = {}) => actor('soren', x, { props: ['chains'], expression: 'angry', turn: -0.8, ...rest });
const kaelen = (x: number, rest: Partial<CastMember> = {}) => actor('kaelen', x, { props: ['baga'], expression: 'angry', turn: 0.8, ...rest });
const VILLAGE = { locationId: 'burning-village', ambience: 'memory', ambient: ['ash', 'embers'], grade: 'sepia', light: { rim: '#ffd08a', side: 1, brightness: 0.95 } } as const satisfies Partial<Beat>;

/** Phases 1 and 2: the mirror, and the fracture. */
const moves = precisionFight('Kaelen vs. Soren');
export const rivalDuel = moves([
  // ------------------------------------------------------------- phase 1 ---
  f.exchange({
    x: [470, 1130], dur: 1550, stage: lens('whip_pan_dash', 900, { view: -24, sweep: [18, -4], y: 440, zoom: 1.1, rot: 4, to: { x: 740, zoom: 1.16, rot: -2 }, dur: 520, ease: 'snap' }),
    cues: [{ at: 170, sfx: 'chain', vfx: { type: 'whip', at: 'soren.hand', to: [560, 400], dur: 700 } }],
    blows: [{ at: 400, by: 'R', how: 'miss', swing: 'thrust' }, { at: 1040, by: 'L', how: 'clash', swing: 'high', sfx: 'chain' }],
  }),
  f.exchange({
    x: [600, 960], dur: 1700, stage: lens('dutch_combat', 780, { view: 40, sweep: [-26, 18], y: 400, zoom: 1.26, rot: -8, to: { zoom: 1.34, rot: 6 } }),
    blows: [{ at: 330, by: 'R', how: 'parry', swing: 'fist' }, { at: 640, by: 'R', how: 'parry', swing: 'fist' }, { at: 960, by: 'L', how: 'clash', swing: 'cross' }, { at: 1300, by: 'R', how: 'heavy', swing: 'fist', sfx: 'chain' }],
  }),
  footwork('kaelen', 850, { cameraAngle: 'macro_footwork' }),
  footwork('soren', 850, { cameraAngle: 'macro_footwork' }),
  f.exchange({
    x: [540, 1060], dur: 1550, stage: lens('low_angle_hero', 790, { view: 96, sweep: [12, -14], y: 440, zoom: 1.12, to: { zoom: 1.24 } }),
    blows: [{ at: 420, by: 'L', how: 'miss', swing: 'low' }, { at: 800, by: 'L', how: 'parry', swing: 'high' }, { at: 1140, by: 'R', how: 'hit', swing: 'fist', drive: 70 }],
  }),
  {
    ...lens('extreme_closeup', 1000, { view: 60, rot: 1 }), cast: [soren(1000, { pose: 'guard', expression: 'cold', turn: -0.7 })],
    line: say('a1e3_s02_soren_06', 'soren', 'cavern', 'Relentless, and something under it that hurts.', 'Bakit ka pa lumalaban, Kaelen?! Isa kang Walang-Ningas! Alam mo kung gaano kalupit ang mundong ito sa mga taong tulad natin!', 'Why do you keep fighting, Kaelen?! You are a Flameless! You know how cruel this world is to people like us!', { at: 200 }),
    cues: [{ at: 1800, sfx: 'heartbeat', gain: 0.7 }],
  },
  {
    ...lens('extreme_closeup', 560, { view: -60 }), cast: [kaelen(560, { expression: 'cold', turn: 0.7 })],
    line: say('a1e3_s02_kaelen_02', 'kaelen', 'cavern', 'Breathless, and still holding out a hand.', 'Malupit ang mundo, Soren. Pero hindi ibig sabihin noon na tayo na ang magiging halimaw na kinatatakutan natin dati!', 'The world is cruel, Soren. But that does not mean we must become the monsters we once feared!', { at: 200 }),
  },
  // Chain high, chain low: he goes under the first and over the second. The floor takes both.
  kinetic({
    duration: 1900, ...lens('wide_establishing', 800, { view: -40, sweep: [-18, 16], y: 440, zoom: 1.08, rot: 3, to: { zoom: 1.16, rot: -3 } }),
    cast: [
      soren(1190, { expression: 'shout', pose: 'slashUp', keys: [{ at: 120, pose: 'slash_followthrough', dur: 110, ease: 'linear' }, { at: 700, pose: 'coil_anticipation', dur: 180 }, { at: 950, pose: 'thrustL', dur: 110, ease: 'linear' }] }),
      kaelen(480, { pose: 'stance_low_guard', keys: [{ at: 150, pose: 'crouch', x: 540, dur: 150, ease: 'snap' }, { at: 900, pose: 'midair_acrobatic', x: 720, dur: 520, leap: 190, ease: 'linear', move: 'hop' }, { at: 1420, pose: 'stance_low_guard', dur: 200, ease: 'over' }] }),
    ],
    cues: [
      { at: 150, sfx: ['whoosh', 'chain'], vfx: { type: 'whip', at: 'soren.hand', to: [360, 330], dur: 640 } },
      { at: 340, sfx: 'punch', shake: 'light', vfx: { type: 'debris', at: [360, 360], amount: 1 } },
      { at: 940, sfx: ['whoosh', 'chain'], vfx: { type: 'whip', at: 'soren.hand', to: [500, 835], dur: 700 } },
      { at: 1130, sfx: 'punch', shake: 'heavy', vfx: { type: 'debris', at: [500, 830], amount: 1.6 }, scar: { type: 'crater', at: [500, 10], size: 1 } },
    ],
  }),
  f.lock({ stage: lens('clash_lock_closeup', 800, { view: 20, sweep: [-14, 14], y: 325, zoom: 1.54, rot: -2, to: { zoom: 1.76, rot: 2 } }), line: say('a1e3_s02_soren_07', 'soren', 'cavern', 'Nose to nose. Ten years of it, at last, out loud.', 'Sinabi mo kanina ang pangalan ko... bakit ngayon ka lang dumating, Kaelen? Sampung taon akong nakakulong sa bakal!', 'You said my name before... why did you only come now, Kaelen? Ten years in a cage of iron!', { at: 150 }) }),
  f.exchange({
    x: [650, 950], whip: 0, dur: 1350, stage: lens('worm_eye_cathedral', 800, { view: 10, sweep: [-20, 20], y: 420, zoom: 1.08, to: { zoom: 1.18 } }),
    blows: [{ at: 320, by: 'L', how: 'heavy', swing: 'cross' }, { at: 940, by: 'R', how: 'parry', swing: 'high', sfx: 'chain' }],
  }),
  eyeCut('kaelen', 'soren', { grade: 'cold', cast: [kaelen(620, { pose: 'coil_anticipation' }), soren(1000, { pose: 'coil_anticipation' })] }, 1300),
  // ------------------------------------------------------------- phase 2 ---
  kinetic({
    duration: 1150, ...lens('z_depth_rush', 860, { view: 70, sweep: [10, -10], y: 400, zoom: 1.16, rot: -4, to: { x: 690, zoom: 1.36, rot: 3 }, dur: 620, ease: 'snap' }),
    cast: [soren(1080, { expression: 'shout', pose: 'slashUp', keys: [{ at: 180, pose: 'thrustL', x: 1020, dur: 130, ease: 'linear' }] }), kaelen(560, { pose: 'guard', keys: [{ at: 440, pose: 'recoilL', x: 520, expression: 'pain', dur: 220 }] })],
    cues: [{ at: 200, sfx: ['whoosh', 'chain'], vfx: [{ type: 'whip', at: 'soren.hand', to: 'kaelen.handB', dur: 900 }, { type: 'speedlines', dur: 400, color: '190,212,255' }] }, { at: 440, sfx: ['clash', 'shatter'], hitStop: 80, shake: 'heavy', flash: 'invert', vfx: { type: 'shards', at: 'kaelen.handB', amount: 0.6, color: '220,206,180' } }],
  }),
  {
    duration: 4200, ambience: 'silence', insert: { id: 'brand' },
    cues: [{ at: 780, sfx: ['whoosh', 'chain'] }, { at: 900, sfx: 'shatter', flash: 'invert', hitStop: 130, shake: 0.6 }, { at: 2000, sfx: 'hum' }, { at: 2400, sfx: 'heartbeat' }, { at: 3300, sfx: 'heartbeat' }],
  },
  {
    ...lens('medium_two_shot', 800, { view: -96, sweep: [-5, 5] }),
    cast: [
      actor('tala', 1040, { props: ['chakram'], pose: 'recoil', expression: 'shock', turn: -0.8 }),
      actor('lira', 760, { expression: 'shock', turn: -0.6 }),
      kaelen(540, { props: ['baga', 'brand', 'brandLit'], pose: 'offer', expression: 'shock', turn: 0.3, tremble: 1.2 }),
    ],
    line: say('a1e3_s02_tala_01', 'tala', 'cavern', 'The iron is still warm in her hand. She cannot look away from the mark.', 'Ang marka sa braso niya... ang Tatak ng Eklipse!', 'The mark on his arm... the Brand of the Eclipse!', { as: ALYA }),
  },
  // But Soren is not looking at the Brand. He is looking at the burn around it.
  {
    duration: 2800, ambience: 'silence', cameraAngle: 'manga_eye_cutin',
    insert: { id: 'eyes', who: 'soren', look: [-0.5, 0], snapAt: 600, twitch: true },
    cues: [{ at: 600, sfx: 'shatter', gain: 0.6 }, { at: 1500, sfx: 'heartbeat' }],
  },
  kinetic({
    duration: 2600, ...VILLAGE, cameraAngle: 'dutch_combat',
    camera: { from: { x: 780, y: 560, zoom: 1.5, rot: -6 }, to: { x: 800, y: 560, zoom: 1.75, rot: 4 }, ease: 'linear' },
    cast: [
      actor('sorenKid', 890, { pose: 'crouch', expression: 'shock', turn: -0.6, tremble: 2 }),
      // His left arm goes up over them both, and takes the fire.
      actor('kaelenKid', 600, { pose: 'step', expression: 'shout', turn: 0.8, keys: [{ at: 200, x: 780, dur: 380, ease: 'snap' }, { at: 420, pose: 'reachUp', dur: 200 }, { at: 1000, expression: 'pain' }] }),
    ],
    line: say('a1e3_s02_kaelenKid_01', 'kaelenKid', 'whisper_mind', 'A small boy being braver than he is.', 'Soren, yuko!', 'Soren, get down!', { at: 150 }),
    cues: [{ at: 0, flash: 'white', sfx: 'ignite', gain: 0.6 }, { at: 950, sfx: ['bigHit', 'crackle'], flash: 'ember', shake: 'heavy', vfx: [{ type: 'slash', at: [800, 470], style: 'fire', angle: -12, dur: 1200, amount: 0.8 }, { type: 'debris', at: [800, 520], amount: 1, color: '90,40,20' }, { type: 'fire', at: 'kaelenKid.handB', dur: 1500, amount: 1.3 }] }],
  }),
  {
    ...lens('extreme_closeup', 1000, { view: 30, rot: -1 }),
    cast: [soren(1000, { expression: 'pain', turn: -0.6, tremble: 1.6 })],
    line: say('a1e3_s02_soren_02', 'soren', 'whisper_mind', 'The mask slips. For one breath he is ten years old.', 'Argh...! Ang pilat sa braso niya... nakuha niya iyon nang saluhin niya ang nagbabagang kahoy para sa akin...', 'Argh...! The scar on his arm... he got it when he caught the burning beam for me...', { at: 700, style: 'thought' }),
    cues: [{ at: 200, sfx: 'chain', gain: 0.5 }],
  },
  {
    ...lens('extreme_closeup', 540, { view: -30 }),
    cast: [kaelen(540, { expression: 'sad', turn: 0.7 })],
    line: say('a1e3_s02_kaelen_01', 'kaelen', 'cavern', 'Hope he has been afraid to touch for ten years.', 'Huk... akala ko ba... wala kang kilalang Kaelen, Soren?', 'Hah... I thought... you knew no Kaelen, Soren?', {}),
  },
  {
    ...lens('low_angle_hero', 1000, { view: 80, sweep: [-4, 8], y: 325, zoom: 1.42 }),
    cast: [soren(1000, { pose: 'loom', expression: 'pain', turn: -0.6, tremble: 1, keys: [{ at: 2600, expression: 'cold' }] })],
    line: say('a1e3_s02_soren_03', 'soren', 'cavern', 'A confession that he calls mercy. Shame gets through on "mahina".', 'Pinatay ko na ang batang mahina noon. Ang ginagawa ko ngayon ay awa, Kaelen. Kapag tinatakan ko ng Null-Iron ang puso ni Lira, mawawala ang sumpa ng mahika sa kanya, at hindi siya susunugin ni Kapitan Vane.', 'I killed that weak boy long ago. What I do now is mercy, Kaelen. When I seal Lira\'s heart with Null-Iron, the curse of magic will leave her, and Captain Vane will not burn her.', {}),
  },
  {
    duration: 11000, ...VILLAGE, cameraAngle: 'wide_establishing',
    camera: { from: { x: 820, y: 600, zoom: 1.9, rot: 1 }, to: { x: 800, y: 540, zoom: 1.3, rot: 0 }, ease: 'inOut' },
    cast: [
      actor('sorenKid', 820, { pose: 'kneel', expression: 'sad', turn: 0.4 }),
      actor('hound', 1090, { silhouette: true, eyeGlow: '#ffffff', pose: 'offer', scale: 1.05, y: 880, opacity: 0, keys: [{ at: 1800, opacity: 1, dur: 1400 }] }),
    ],
    line: say('a1e3_s02_soren_04', 'soren', 'cavern', 'Older voice over the boy he was. He has told himself this every night.', 'Ang apoy ng mga maharlika ang sumunog sa nayon natin sampung taon na ang nakalilipas! Ang mahika ang sakit ng Kalayaan, at ang Orden lang ang gamot!', 'The fire of the nobles burned our village ten years ago! Magic is the sickness of Kalayaan, and the Order is the only cure!', { at: 500 }),
    cues: [{ at: 0, flash: 'white', sfx: 'ignite', gain: 0.6 }],
  },
        {
    ...lens('extreme_closeup', 540, { view: -30 }),
    cast: [kaelen(540, { expression: 'angry', turn: 0.7 })],
    line: say('a1e4_s02_kaelen_05', 'kaelen', 'cavern', 'Not shouted. That is what gets through.', 'At para gamutin ang sakit, papatayin mo ang mga walang muwang na bata tulad ni Lira?!', 'And to cure the sickness, you will kill innocent children like Lira?!', { at: 200 }),
  },
  // Gauntlet against gauntlet, until the memory breaks.
  kinetic({
    duration: 1300, ambience: 'silence', ...lens('low_angle_hero', 1000, { view: 0, y: 380, zoom: 1.3, to: { y: 370, zoom: 1.56 }, dur: 700, ease: 'snap' }),
    cast: [soren(1000, { pose: 'sing', expression: 'closed', turn: -0.2, tremble: 3, keys: [{ at: 420, pose: 'channel', expression: 'shout', dur: 90, ease: 'linear' }] })],
    cues: [{ at: 510, sfx: ['clash', 'bigHit', 'chain'], flash: 'invert', hitStop: 130, shake: 'cataclysm', vfx: [{ type: 'sparks', at: 'soren.chest', amount: 2 }, { type: 'ring', at: 'soren.chest', amount: 1.8, color: '190,212,255' }, { type: 'shards', at: 'soren.chest', amount: 1, color: '214,170,110' }], scar: { type: 'crater', at: [1000, 0], size: 1.1 } }],
  }),
  {
    ...lens('extreme_closeup', 1000, { view: 110, zoom: 1.6, to: { zoom: 2.3 }, dur: 300, ease: 'snap' }),
    cast: [soren(1000, { expression: 'shout', turn: -0.6, tremble: 1.6 })],
    line: say('a1e3_s02_soren_05', 'soren', 'cavern', 'It tears out of him. Doctrine over grief.', 'Patayin ang lalaking iyan at ang babaeng kasama niya! Kunin nang buhay ang bata!', 'Kill that man and the woman with him! Take the child alive!', { at: 250 }),
    cues: [{ at: 0, sfx: ['chain', 'whoosh'], shake: 0.5 }],
  },
]);

/** Full weight, into the sternum. */
const sternum = strike({
  at: 760, where: [650, 410], angle: 180, weight: 'final', style: 'chain', pivot: [860, 420], radius: 220, sweep: 160, x: 850,
  poses: { coil: 'coil_anticipation', land: 'punchL' }, sfx: ['punch', 'shatter'], vfx: [{ type: 'ring', at: [650, 400], amount: 1.8, color: '220,232,255' }, { type: 'focuslines', at: [650, 400], dur: 420 }], scar: { type: 'crater', at: [840, 0], size: 1.3 },
});

/** Phase 3: overwhelmed. */
export const overwhelmed = moves([
  kinetic({
    duration: 6500, backdrop: { pillar: { x: 640, tone: 'obsidian' } }, ...lens('dutch_combat', 900, { view: 130, sweep: [-14, 10], y: 420, zoom: 1.12, rot: 6, to: { x: 820, y: 460, zoom: 1.26, rot: -3 }, dur: 1700, ease: 'out' }),
    cast: [
      actor('tala', 880, { props: ['chakramA'], pose: 'slashUp', expression: 'angry', turn: -0.6, keys: [{ at: 700, opacity: 0, dur: 1 }] }),
      actor('tala', 880, { key: 'talaNet', props: ['net'], pose: 'recoil', expression: 'pain', turn: -0.4, opacity: 0, tremble: 2, keys: [{ at: 700, opacity: 1, dur: 1 }, { at: 710, x: 760, dur: 260, ease: 'out' }, { at: 1000, pose: 'kneel', dur: 600 }] }),
      actor('hound', 1230, { pose: 'thrustL', turn: -0.8 }),
    ],
    line: say('a1e3_s03_tala_01', 'tala', 'cavern', 'Strangled effort. The iron is eating her fire as she speaks.', 'Argh! Ang mga kadenang ito... hinihigop ang lakas ng dibdib ko!', 'Argh! These chains... they are draining the strength from my chest!', { as: ALYA, at: 1100 }),
    cues: [{ at: 480, sfx: ['whoosh', 'chain'], vfx: { type: 'whip', at: 'hound.hand', to: 'talaNet.chest', dur: 3200, hold: true } }, { at: 680, sfx: ['chain', 'bigHit'], flash: 'invert', hitStop: 100, shake: 0.7, vfx: { type: 'shadowSparks', at: [880, 480], amount: 1.4 } }, { at: 970, sfx: 'punch', shake: 'heavy', vfx: { type: 'debris', at: [700, 520], amount: 1.2 } }, { at: 1500, sfx: 'chain' }],
  }),
  f.exchange({
    x: [560, 1080], whip: -1, dur: 1400, L: { props: ['baga', 'brand'] }, stage: lens('whip_pan_dash', 620, { view: -60, sweep: [-16, 12], y: 440, zoom: 1.12, rot: -3, to: { x: 800, zoom: 1.18, rot: 3 }, dur: 460, ease: 'snap' }),
    blows: [{ at: 360, by: 'R', how: 'heavy', swing: 'high', sfx: 'chain' }, { at: 820, by: 'L', how: 'parry', swing: 'cross' }, { at: 1100, by: 'R', how: 'clash', swing: 'fist' }],
  }),
  // The chain takes the blade by the throat and nails it to the floor.
  kinetic({
    duration: 2100, ...lens('low_angle_hero', 780, { view: 40, sweep: [-14, 10], y: 410, zoom: 1.1, rot: 3, to: { y: 425, zoom: 1.2, rot: -4 }, dur: 1300, ease: 'inOut' }),
    cast: [
      kaelen(560, { props: ['baga', 'brand'], pose: 'parryR', tremble: 1.6, keys: [{ at: 520, x: 600, dur: 420, move: 'skid' }, { at: 1040, pose: 'hammerDown', x: 640, expression: 'shock', dur: 150, ease: 'linear' }] }),
      soren(1120, { expression: 'shout', pose: 'slashUp', keys: [{ at: 120, pose: 'thrustL', dur: 110, ease: 'linear' }, { at: 480, pose: 'coil_anticipation', x: 1170, dur: 420 }, { at: 1020, pose: 'sweepL', x: 1210, dur: 170, ease: 'snap' }] }),
    ],
    cues: [
      { at: 130, sfx: ['whoosh', 'chain'], vfx: { type: 'whip', at: 'soren.hand', wrap: 'kaelen', dur: 1970, hold: true } },
      { at: 330, sfx: 'clash', shake: 'light', vfx: { type: 'sparks', at: 'kaelen.tip', amount: 1 } }, { at: 560, sfx: 'chain', vfx: { type: 'grind', at: 'kaelen.tip', dur: 420 } },
      { at: 1190, sfx: ['bigHit', 'shatter', 'chain'], flash: 'invert', hitStop: 110, shake: 'heavy', kick: { angle: 90, power: 1 }, vfx: [{ type: 'debris', at: [760, 826], amount: 1.8 }, { type: 'sparks', at: 'kaelen.tip', amount: 1.4 }], scar: [{ type: 'crater', at: [780, 0], size: 1.3 }, { type: 'shards', at: [820, 50], from: [780, 800], count: 14, size: 1 }] },
    ],
  }),
  {
    ...lens('over_shoulder_left', 1040, { view: 16, y: 345, zoom: 1.5 }),
    cast: [soren(1040, { pose: 'loom', expression: 'cold' })],
    line: say('a1e3_s03_soren_01', 'soren', 'cavern', 'Quiet cruelty he does not enjoy. He is trying to make him give up.', 'Tapos na, Kaelen! Bitawan mo ang espada!', 'It is over, Kaelen! Let go of the sword!', { at: 200 }),
    cues: [{ at: 0, sfx: 'chain', gain: 0.6 }],
  },
        {
    ...lens('extreme_closeup', 640, { view: 30, y: 420, zoom: 1.6 }),
    cast: [kaelen(640, { props: ['baga', 'brand'], pose: 'kneel_exhausted', expression: 'pain', turn: 0.6, tremble: 1.6 })],
    line: say('a1e4_s03_kaelen_03', 'kaelen', 'cavern', 'His father\'s order, through his teeth, with both hands on the hilt.', 'Sinabi nang... huwag mong bibitiwan... kahit sa pagtulog!', 'He told me... never let it go... not even in my sleep!', { at: 200 }),
    cues: [{ at: 0, sfx: 'heartbeat' }, { at: 900, sfx: 'heartbeat' }],
  },
  fists.exchange({
    x: [600, 900], whip: 1, dur: 1700, stage: lens('dutch_combat', 760, { view: -110, sweep: [-20, 20], y: 395, zoom: 1.32, rot: 8, to: { zoom: 1.42, rot: -6 } }),
    blows: [{ at: 300, by: 'L', how: 'parry', swing: 'fist' }, { at: 560, by: 'R', how: 'hit', swing: 'fist', drive: 40 }, { at: 960, by: 'L', how: 'hit', swing: 'fist', drive: 60 }, { at: 1320, by: 'R', how: 'hit', swing: 'fist', drive: 30, sfx: 'chain' }],
  }),
  // The launch: a long, silent, perfect arc.
  kinetic({
    duration: 2000, ...lens('wide_establishing', 780, { view: 0, sweep: [10, 0], y: 400, zoom: 1.34, rot: -3, to: { x: 640, y: 440, zoom: 1.04, rot: 2 }, dur: 1300, ease: 'inOut' }),
    cast: [
      kaelen(610, { props: ['brand'], pose: 'recoilL', expression: 'pain', keys: [{ at: 770, pose: 'freefall', expression: 'shout', dur: 120, ease: 'linear' }, { at: 780, x: 60, scale: 0.72, y: 760, dur: 1150, leap: 330, ease: 'linear' }] }),
      soren(960, { expression: 'shout', pose: 'strikeAcross', tremble: 1.4, eyeGlow: '#cfe4ff', keys: sternum.keys }),
    ],
    cues: [{ at: 100, sfx: ['chain', 'hum'], gain: 0.8, vfx: { type: 'drain', at: 'soren.hand', dur: 480, amount: 1.6, color: '200,220,255' } }, ...sternum.cues, { at: 1000, sfx: 'whoosh' }],
  }),
  // The altar catches him.
  kinetic({
    duration: 2800, backdrop: { runes: 0.7 }, ...lens('low_angle_hero', 800, { view: 0, sweep: [-14, 0], y: 520, zoom: 1.1, rot: -4, to: { y: 580, zoom: 1.5, rot: 1 }, dur: 1500, ease: 'inOut' }),
    cast: [kaelen(1240, { props: ['brand'], pose: 'freefall', expression: 'pain', turn: 0.5, scale: 0.58, y: 560, keys: [{ at: 0, x: 800, y: 723, dur: 300, ease: 'linear' }, { at: 300, pose: 'fallen', dur: 160, ease: 'linear' }, { at: 1200, pose: 'kneel_exhausted', dur: 800 }] })],
    cues: [{ at: 300, sfx: ['bigHit', 'shatter'], flash: 'invert', hitStop: 150, shake: 'cataclysm', vfx: [{ type: 'shards', at: [800, 690], amount: 1.6, color: '110,92,140' }, { type: 'dust', at: [800, 720], amount: 1.4 }] }, { at: 460, scar: { type: 'blood', at: [850, 690], up: 176, size: 0.85 } }, { at: 1600, sfx: 'drip' }, { at: 2300, sfx: 'drip' }],
  }),
]);

const ECLIPSE = { props: ['brand', 'brandLit', 'halo'] as CastMember['props'], eyeGlow: '#ffcf5a', expression: 'cold' as const };
const HIGH = { ambience: 'silence', ambient: ['motes', 'rocks'], light: { rim: '#ffcf5a', side: -1, brightness: 0.96 } } as const satisfies Partial<Beat>;
/** Phase 4. */
export const catchAndBreak = moves([
  // He does not dodge. He opens his hand.
  kinetic({
    duration: 1800, ...HIGH, backdrop: { taken: true, runes: 1 }, gravity: 0.3, ...lens('z_depth_rush', 960, { view: 24, sweep: [14, -6], y: 410, zoom: 1.14, rot: 4, to: { x: 700, y: 400, zoom: 1.3, rot: -1 }, dur: 820, ease: 'snap' }),
    cast: [
      kaelen(520, { ...ECLIPSE, y: 820, pose: 'loom', keys: [{ at: 480, pose: 'grab', dur: 170, ease: 'snap' }] }),
      soren(1140, { expression: 'shout', pose: 'slashUp', keys: [{ at: 260, pose: 'thrustL', x: 1080, dur: 150, ease: 'linear' }, { at: 760, expression: 'shock' }] }),
    ],
    cues: [
      { at: 60, sfx: ['whoosh', 'chain'], vfx: { type: 'speedlines', dur: 420, color: '200,214,240' } }, { at: 300, vfx: { type: 'whip', at: 'soren.hand', to: 'kaelen.handB', dur: 1500, hold: true } },
      { at: 650, sfx: ['punch', 'freeze'], flash: 'invert', hitStop: 220, vfx: { type: 'ring', at: 'kaelen.handB', amount: 0.8, color: '255,206,100' } },
    ],
  }),
  kinetic({ duration: 1900, ambience: 'silence', insert: { id: 'chain-crack' }, cues: [{ at: 700, sfx: 'glint' }, { at: 920, sfx: 'shatter', gain: 0.4 }, { at: 1120, sfx: 'shatter', gain: 0.6, shake: 'light' }, { at: 1300, sfx: 'shatter', gain: 0.8, shake: 'light' }] }),
  {
    duration: 7500, ambience: 'silence', backdrop: { taken: true, runes: 1 }, ...lens('extreme_closeup', 1060, { view: 60, rot: 1 }),
    cast: [soren(1060, { expression: 'shock', turn: -0.7, tremble: 2 })],
    line: say('a1e3_s03_soren_02', 'soren', 'cavern', 'Barely a whisper. Null-Iron does not crack.', 'A-Ano?! Hinawakan niya ang Null-Iron nang walang baluti... at hindi siya nanghina?!', 'W-What?! He held Null-Iron with his bare hand... and his strength did not fade?!', { at: 250 }),
  },
  // Every link lets go. Nothing. Nothing. Then all of it.
  kinetic({
    duration: 4300, ...HIGH, backdrop: { taken: true, runes: 1 }, gravity: { from: 0.05, to: 1, at: 1700 }, ...lens('wide_establishing', 780, { view: -10, sweep: [12, -14], y: 420, zoom: 1.2, to: { x: 820, y: 430, zoom: 1.02, rot: -3 }, dur: 2400, ease: 'inOut' }),
    cast: [
      actor('hound', 1000, { ...deep('wide_establishing', 0.8), pose: 'guard', turn: -0.6, keys: [{ at: 1760, x: 1500, pose: 'freefall', dur: 1000, leap: 230, ease: 'linear' }, { at: 2760, pose: 'fallen', dur: 120 }] }),
      actor('hound', 1310, { key: 'houndB', ...deep('wide_establishing', 0.86), pose: 'point', turn: -0.6, keys: [{ at: 1800, x: 1880, pose: 'freefall', dur: 900, leap: 190, ease: 'linear' }] }),
      kaelen(460, { ...ECLIPSE, y: 820, pose: 'grab' }),
      soren(1080, { expression: 'shock', pose: 'thrustL', keys: [{ at: 700, opacity: 0, dur: 1 }] }),
      soren(1080, { key: 'sorenBroken', props: ['chains', 'noChains'], pose: 'thrustL', expression: 'shock', opacity: 0, keys: [{ at: 700, opacity: 1, dur: 1 }, { at: 1720, pose: 'freefall', expression: 'pain', dur: 80, ease: 'linear' }, { at: 1720, x: 1390, dur: 950, leap: 260, ease: 'linear' }, { at: 2670, pose: 'fallen', dur: 90, ease: 'linear' }, { at: 3500, pose: 'kneel_exhausted', dur: 600 }] }),
    ],
    cues: [
      { at: 0, vfx: { type: 'whip', at: 'soren.hand', to: 'kaelen.handB', dur: 1500, hold: true, crackAt: 60, breakAt: 700 } }, { at: 300, sfx: 'shatter', gain: 0.5 }, { at: 500, sfx: 'shatter', gain: 0.7 },
      { at: 700, sfx: ['shatter', 'glass'], hitStop: 60, vfx: { type: 'goldSparks', at: [770, 430], amount: 1.6 } },
      { at: 1700, sfx: ['bigHit', 'shatter', 'chain', 'rumble'], flash: 'invert', hitStop: 240, shake: 'cataclysm', kick: { angle: 0, power: 1.6 }, vfx: [
        { type: 'ring', at: [600, 430], color: '255,206,100', amount: 2.8, dur: 1200 }, { type: 'ring', at: [600, 430], color: '138,77,255', amount: 1.9, dur: 900 }, { type: 'impact', at: [620, 430], angle: 0, amount: 1.1 },
        { type: 'goldSparks', at: [700, 430], amount: 2.2 }, { type: 'debris', at: [900, 820], amount: 2 }, { type: 'speedlines', dur: 700, color: '255,220,150' },
      ], scar: [{ type: 'crater', at: [620, 0], size: 1.8 }, { type: 'crater', at: [1000, 90], size: 1.1 }] } satisfies Cue,
      { at: 1780, flash: 'white' }, { at: 2670, sfx: 'punch', shake: 'light', vfx: { type: 'dust', at: [1390, 840], amount: 1.2 } },
    ],
  }),
]);
/** Kept beside the fight it answers: the southern stair, and what comes through it. */
export const breach = impactFrame(720, [800, 800], 90, 'final', { sfx: ['shatter', 'rumble'], vfx: [{ type: 'dust', at: [800, 870], amount: 2.4 }, { type: 'rocks', dur: 1600 }, { type: 'ring', at: [800, 850], amount: 2, color: '220,190,255' }], scar: [{ type: 'crater', at: [800, 0], size: 2 }, { type: 'crater', at: [800, 260], size: 1.4 }] });
export const slamOf = (x: number, at: number): Cue[] => [{ at, sfx: ['whoosh', 'chain'], vfx: { type: 'whip', at: [x + 60, -160], to: [x, 838], dur: 9000, hold: true } }, { at: at + 160, sfx: 'bigHit', shake: 'heavy', kick: { angle: 90, power: 0.7 }, vfx: [{ type: 'debris', at: [x, 834], amount: 1.4 }, { type: 'dust', at: [x, 845], amount: 1 }], scar: { type: 'crater', at: [x, 0], size: 1 } }];
moves.atLeast(22);
