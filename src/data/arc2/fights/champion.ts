import type { Beat, CastMember, Cue } from '../../../types/episode';
import { duel, eyeCut, footwork, kinetic, standoff } from '../../combat';
import { impactFrame, smear } from '../../../engine/SakugaCombatEngine';
import { actor, deep, lens, say } from '../../shots';
import { precisionFight } from '../../../engine/PrecisionFight';
import { NOON, armed, glitch } from '../kit';

/**
 * KAELEN vs RAHA SILAB. The Prince wants forbidden magic in the open;
 * Kaelen answers with metallurgy. Phase 1: he will not spend a memory.
 * Phase 2: LAMIG-SALAG, the Cold Guard, for the first time.
 */
const RING: Partial<Beat> = { locationId: 'five_crowns_colosseum' };
const SUN: Partial<Beat> = { ...RING, light: { rim: NOON, side: 1, brightness: 1.05 } };
const FIRE: Partial<Beat> = { ...RING, light: { rim: '#ff8a3a', side: 1, brightness: 1.06 } };
/** Null-Iron in the air: the colour goes out of things. */
const DEAD: Partial<Beat> = { ...RING, backdrop: { fracture: 1 }, grade: 'cold', light: { rim: '#a9b8d8', side: 1, brightness: 0.95 } };
const HURT: Partial<Beat> = { ...SUN, backdrop: { fracture: 1 } };
const FROST: CastMember['props'] = ['notes', 'bagaFrost'];
const HALIGI = { style: 'thought' as const };

const silab = (x: number, rest: Partial<CastMember> = {}) => actor('champion', x, { props: ['lance'], expression: 'angry', turn: -0.8, y: 925, ...rest });
const open = duel({ who: 'kaelen', props: ['notes', 'baga'], trail: 'steel' }, { who: 'champion', props: ['lance'], trail: 'fire', y: 925 });
const chained = duel({ who: 'kaelen', props: ['notes', 'baga'], trail: 'steel' }, { who: 'champion', props: ['lance', 'chainsOut'], trail: 'fire', y: 925 });
const counter = duel({ who: 'kaelen', props: FROST, trail: 'frost' }, { who: 'champion', props: ['lanceBroken', 'chainsOut'], trail: 'chain', hand: 'B', y: 925 });
const burning = (dur: number): Cue => ({ at: 0, vfx: { type: 'fire', at: 'champion.tip', dur, amount: 1.5 } });
/** A line of burnt stone that stays on the floor for the rest of the fight. */
const scorch = (x0: number, x1: number, z = 30) => Array.from({ length: 5 }, (_, i) => ({ type: 'scorch' as const, at: [x0 + ((x1 - x0) * i) / 4, z + (i % 2) * 24] as [number, number], size: 0.62 }));

const moves = precisionFight('Kaelen vs. Raha Silab');
export const championDuel = moves([
  // ============ PHASE 1: he will not spend a memory. ============
  // 1. Silab arrives like a verdict.
  kinetic({
    duration: 2100, ...SUN, ...lens('low_angle_hero', 940, { view: 24, y: 330, zoom: 1.2, rot: 4, to: { x: 900, y: 430, zoom: 1.06, rot: -2 }, dur: 900, ease: 'snap' }),
    cast: [
      armed(460, { pose: 'guard', turn: 0.8, keys: [{ at: 640, pose: 'evadeL', x: 400, dur: 200 }, { at: 1300, pose: 'stance_low_guard', dur: 300 }] }),
      silab(1120, { pose: 'slamUp', y: 380, expression: 'shout', keys: [{ at: 200, y: 925, dur: 400, ease: 'linear' }, { at: 580, pose: 'slamDown', dur: 60, ease: 'linear' }, { at: 1400, pose: 'loom', expression: 'cold', dur: 500 }] }),
    ],
    cues: [{ at: 620, sfx: ['bigHit', 'ignite'], flash: 'invert', hitStop: 110, shake: 'cataclysm', vfx: [{ type: 'ring', at: [1060, 860], amount: 1.8, color: '255,190,110' }, { type: 'debris', at: [1040, 840], amount: 1.8 }, { type: 'dust', at: [1040, 860], amount: 2 }], scar: { type: 'crater', at: [1040, 30], size: 1 } }, { at: 900, sfx: 'crowd', gain: 0.9 }],
  }),
  // 2 to 4. Reach against nerve.
  open.exchange({ x: [470, 1080], whip: 1, dur: 1900, stage: { ...SUN, ...lens('whip_pan_dash', 760, { view: -20 }) }, cues: [burning(1900)], blows: [{ at: 420, by: 'R', how: 'miss', swing: 'thrust' }, { at: 880, by: 'R', how: 'parry', swing: 'cross' }, { at: 1400, by: 'R', how: 'heavy', swing: 'high' }] }),
  kinetic({
    duration: 1150, ...SUN, ...lens('macro_footwork', 700, { view: 50, y: 740, zoom: 2.1, to: { x: 560, zoom: 2.2, rot: -4 }, ease: 'out' }),
    cast: [armed(780, { turn: 0.8, pose: 'recoil_skid', keys: [{ at: 60, x: 470, move: 'skid', dur: 900, ease: 'out' }] })],
    cues: [{ at: 60, sfx: ['step', 'crackle'], shake: 'light', vfx: [{ type: 'grind', at: 'kaelen.feet', dur: 800 }, { type: 'kickup', at: [760, 850], amount: 1.2 }], scar: scorch(760, 500) }],
  }),
  open.exchange({ x: [520, 1020], whip: -1, dur: 1750, stage: { ...SUN, ...lens('dutch_combat', 780, { view: 60 }) }, cues: [burning(1750)], blows: [{ at: 360, by: 'L', how: 'clash', swing: 'cross' }, { at: 760, by: 'R', how: 'miss', swing: 'low' }, { at: 1240, by: 'L', how: 'parry', swing: 'high' }] }),
  // 5. Fire along the whole floor, and one way over it.
  kinetic({
    duration: 1700, ...FIRE, ...lens('z_depth_rush', 860, { view: -36, y: 440, zoom: 1.1, rot: -3, to: { x: 740, rot: 3 }, dur: 700, ease: 'snap' }),
    cast: [
      silab(1140, { pose: 'slashUp', keys: [{ at: 260, pose: 'sweepL', dur: 120, ease: 'linear' }] }),
      armed(480, { turn: 0.8, keys: [{ at: 500, pose: 'midair_acrobatic', x: 660, leap: 330, dur: 760, ease: 'linear' }, { at: 1240, pose: 'crouch', dur: 120 }] }),
    ],
    cues: [burning(1700), smear(300, [1120, 520], 175, 'fire', { sweep: -200, radius: 420 }), { at: 380, sfx: ['ignite', 'whoosh'], shake: 'heavy', vfx: { type: 'wave', at: [1040, 830], angle: 180, dur: 900, amount: 1.7 }, scar: scorch(980, 420, 10) }, { at: 1260, sfx: 'step', shake: 'light', vfx: { type: 'dust', at: [660, 850], amount: 0.8 } }],
  }),
  // 6. What the sleeves were hiding.
  kinetic({
    duration: 1700, ...DEAD, ...lens('whip_pan_dash', 980, { view: 12, y: 380, zoom: 1.34, rot: -2, to: { x: 780, y: 420, zoom: 1.1, rot: 2 }, dur: 620, ease: 'snap' }),
    cast: [
      silab(1120, { props: ['lance', 'chainsOut'], pose: 'command', expression: 'cold', keys: [{ at: 260, pose: 'punchL', dur: 120, ease: 'snap' }] }),
      armed(500, { turn: 0.8, pose: 'guard', keys: [{ at: 480, pose: 'parryR', expression: 'shock', dur: 90 }, { at: 900, x: 600, pose: 'reach', expression: 'pain', dur: 260 }] }),
    ],
    cues: [
      { at: 360, sfx: ['chain', 'whoosh'], vfx: { type: 'whip', at: 'champion.handB', to: 'kaelen.hand', dur: 1300, wrap: 'kaelen', hold: true } },
      { at: 500, sfx: ['clash', 'freeze'], flash: 'invert', hitStop: 100, shake: 'heavy', vfx: [{ type: 'shadowSparks', at: [560, 430], amount: 1.8 }, { type: 'ring', at: [560, 430], amount: 0.7, color: '118,72,190' }] },
    ],
  }),
  {
    ...DEAD, ...lens('low_angle_hero', 1000, { view: 30, y: 330, zoom: 1.2, to: { zoom: 1.32, y: 310 } }),
    cast: [silab(1000, { props: ['lance', 'chainsOut'], pose: 'loom', expression: 'cold' })],
    line: say('a2e7_s02_champion_01', 'champion', 'open_sky', 'A bass rumble with no pleasure in it. A soldier delivering an order he dislikes.', 'Bakal-Patay. Hindi ka makakahinga rito, bata. Ilabas mo na ang itinatago mo.', 'Null-Iron. You cannot breathe here, boy. Bring out what you are hiding.', { at: 200 }),
    cues: [{ at: 200, sfx: 'chain', gain: 0.7 }],
  },
  // 8. Hauled off his feet and thrown.
  kinetic({
    duration: 1700, ...DEAD, ...lens('high_angle_overlook', 760, { view: -14, y: 400, zoom: 1.12, rot: -6, to: { x: 720, y: 480, zoom: 1.2, rot: 6 }, dur: 900, ease: 'inOut' }),
    cast: [
      silab(1130, { props: ['lance', 'chainsOut'], pose: 'reach', expression: 'shout', keys: [{ at: 200, pose: 'slamUp', dur: 240 }, { at: 700, pose: 'slamDown', dur: 110, ease: 'linear' }] }),
      armed(600, { expression: 'pain', turn: 0.8, keys: [{ at: 220, pose: 'fall', y: 420, x: 760, dur: 420, ease: 'out' }, { at: 700, y: 860, x: 520, dur: 150, ease: 'linear' }, { at: 850, pose: 'fallen', dur: 40 }] }),
    ],
    cues: [{ at: 200, sfx: 'chain', vfx: { type: 'whip', at: 'champion.handB', to: 'kaelen.hand', dur: 680, hold: true } }, { at: 860, sfx: ['bigHit', 'punch'], flash: 'invert', hitStop: 110, shake: 'cataclysm', vfx: [{ type: 'debris', at: [540, 840], amount: 1.8 }, { type: 'dust', at: [540, 850], amount: 2 }], scar: { type: 'crater', at: [540, 20], size: 1.2 } }],
  }),
  // 9. The oldest offer in the world.
  {
    duration: 5200, ambience: 'silence', ...RING, grade: 'cold', ...lens('extreme_closeup', 560, { view: 12, y: 430, zoom: 1.7, to: { y: 410, zoom: 1.95 } }),
    cast: [armed(560, { props: ['notes', 'baga', 'brandLit'], pose: 'kneel', expression: 'pain', turn: 0.3, tremble: 1.6, eyeGlow: '#ffcf5a' })],
    line: say('a2e7_s02_haligi_01', 'haligi', 'whisper_mind', 'Close to the ear, reasonable, almost fond.', 'Isang alaala lang. Kahit ang pinakamaliit.', 'Only one memory. Even the smallest.', { ...HALIGI, at: 700 }),
    cues: [{ at: 200, sfx: 'hum', gain: 0.6 }, glitch(2600), { at: 3600, sfx: 'heartbeat' }],
  },
  // 10. What he would be paying with, in his own handwriting.
  { combat: true, duration: 2600, ambience: 'silence', insert: { id: 'memory-notes', page: 3 }, cues: [{ at: 500, sfx: 'heartbeat' }, { at: 1500, sfx: 'lullaby', gain: 0.35 }] },
  {
    ...DEAD, ...lens('dutch_combat', 580, { view: 20, y: 440, zoom: 1.5, to: { zoom: 1.62, y: 400 } }), cast: [armed(560, { pose: 'kneel', turn: 0.6, expression: 'pain', keys: [{ at: 500, expression: 'angry' }, { at: 1500, pose: 'stance_low_guard', dur: 500 }] })],
    line: say('a2e7_s02_kaelen_01', 'kaelen', 'open_sky', 'Spat out with blood. Getting up is part of the line.', 'Hindi. Akin ang mga iyan.', 'No. Those are mine.', { at: 300 }),
  },
  // 12. Bare endurance: iron and fire together, and only a sword to say no.
  chained.exchange({
    x: [500, 1080], whip: 1, dur: 2050, stage: { ...DEAD, ...lens('whip_pan_dash', 780, { view: 66 }) },
    cues: [{ at: 180, sfx: 'chain', vfx: { type: 'whip', at: 'champion.handB', to: [470, 360], dur: 520 } }, { at: 380, sfx: 'punch', shake: 'light', vfx: { type: 'debris', at: [450, 380], amount: 0.8 } }, burning(2050)],
    blows: [{ at: 760, by: 'R', how: 'parry', swing: 'thrust' }, { at: 1160, by: 'R', how: 'clash', swing: 'cross' }, { at: 1620, by: 'R', how: 'heavy', swing: 'high' }],
  }),
  // 13. The one he does not get out of the way of.
  kinetic({
    duration: 1500, ...FIRE, backdrop: { fracture: 1 }, ...lens('z_depth_rush', 700, { view: 0, y: 420, zoom: 1.2, rot: 4, to: { x: 560, zoom: 1.3, rot: -5 }, dur: 640, ease: 'snap' }),
    cast: [
      silab(1000, { props: ['lance', 'chainsOut'], pose: 'coil_anticipation', expression: 'shout', keys: [{ at: 280, pose: 'thrustL', x: 900, dur: 90, ease: 'linear' }] }),
      armed(560, { turn: 0.8, pose: 'guard', keys: [{ at: 300, pose: 'evadeR', dur: 90, ease: 'snap' }, { at: 420, pose: 'recoil_skid', expression: 'pain', x: 330, move: 'skid', dur: 520, ease: 'out' }, { at: 1050, pose: 'kneel_exhausted', dur: 300 }] }),
    ],
    cues: [burning(1500), smear(300, [900, 460], 178, 'fire', { sweep: -70, radius: 420 }), { at: 390, sfx: ['punch', 'ignite'], flash: 'invert', hitStop: 90, shake: 'heavy', kick: { angle: 180, power: 1 }, vfx: [{ type: 'sparks', at: [560, 420], amount: 1.4 }, { type: 'ashBurst', at: [540, 420], amount: 0.8 }], scar: scorch(560, 340, 0) }],
  }),
  // 14. Under the weight of it, he notices something.
  chained.lock({ dur: 2600, stage: { ...SUN, backdrop: { fracture: 1 }, ...lens('clash_lock_closeup', 800, { view: 40 }) }, vfx: [{ type: 'fire', at: 'champion.tip', dur: 2600, amount: 1.4 }], line: say('a2e7_s02_kaelen_02', 'kaelen', 'whisper_mind', 'Under crushing weight, noticing something. The craftsman wakes inside the fighter.', 'Uminit. Lumamig. Uminit na naman.', 'Hot. Cold. Hot again.', { style: 'thought', at: 150 }) }),

  // ============ PHASE 2: LAMIG-SALAG. ============
  {
    duration: 6200, ambience: 'silence', ...HURT, ...lens('extreme_closeup', 760, { view: 40 }),
    cast: [armed(760, { expression: 'cold', turn: 0.6, look: 0.4, eyeGlow: '#ffc83e' })],
    line: say('a2e7_s02_kaelen_03', 'kaelen', 'whisper_mind', 'Every lesson of the forge arriving at once. Calm, nearly happy.', 'Pagod na ang bakal niya. Kapag biglang nilamig ang bakal na pagod, hindi iyan bumabaluktot. Nababasag.', 'His steel is tired. When tired steel is chilled all at once, it does not bend. It breaks.', { style: 'thought', at: 300 }),
    cues: [{ at: 400, sfx: 'toll', gain: 0.5 }, { at: 2900, sfx: 'heartbeat', gain: 0.6 }],
  },
  // 16. UNANG ANYO: weight on the back heel, the hollow of the blade turned outward.
  {
    duration: 3600, ambience: 'silence', ...HURT, ...lens('macro_footwork', 800, { view: 10, y: 700, zoom: 1.9, to: { y: 380, zoom: 1.25 }, dur: 2700, ease: 'inOut' }),
    cast: [armed(780, { turn: 0.8, expression: 'closed', pose: 'idle_breathe', keys: [{ at: 300, pose: 'coil_anticipation', dur: 1500 }, { at: 2400, expression: 'cold', dur: 200 }] })],
    line: say('a2e7_s02_kaelen_07', 'kaelen', 'open_sky', 'Breathing out. A craftsman naming the first step before he does it. Clear and steady.', 'Unang Anyo.', 'First Form.', { at: 2100 }),
    cues: [{ at: 500, sfx: 'step', vfx: { type: 'kickup', at: [860, 850], amount: 0.6 } }, { at: 2450, sfx: ['glint', 'frost'], gain: 0.8, vfx: [{ type: 'flare', at: 'kaelen.tip', dur: 420 }, { type: 'frostMist', at: [780, 850], dur: 1100, amount: 0.8 }] }],
  },
  standoff('kaelen', 'champion', 1500, RING),
  // 18. The whole fire of the Empire on one point, coming at him.
  kinetic({
    duration: 1500, ...FIRE, backdrop: { fracture: 1 }, ...lens('z_depth_rush', 1080, { view: 0, y: 400, zoom: 1.24, rot: -3, to: { x: 760, y: 420, zoom: 1.14, rot: 1 }, dur: 1000, ease: 'inOut' }),
    cast: [
      silab(1300, { pose: 'dash_lean_blur', expression: 'shout', props: ['lance', 'chainsOut'], keys: [{ at: 200, x: 940, move: 'dash', dur: 760, ease: 'inOut' }, { at: 700, pose: 'thrustL', dur: 180, ease: 'snap' }] }),
      armed(480, { pose: 'coil_anticipation', expression: 'cold', turn: 0.7, keys: [{ at: 620, pose: 'parryR', expression: 'angry', dur: 180, ease: 'snap' }] }),
    ],
    cues: [{ at: 0, sfx: 'ignite', vfx: [{ type: 'fire', at: 'champion.tip', dur: 1500, amount: 4 }, { type: 'speedlines', dur: 900, angle: 180, color: '255,170,90' }] }, { at: 880, sfx: ['clash', 'bigHit'], flash: 'ember', hitStop: 90, shake: 'heavy', vfx: { type: 'sparks', at: [660, 420], amount: 1.8 } }],
  }),
  // 19. Flush along the shaft. And the blade drinks.
  kinetic({
    duration: 2300, ambience: 'silence', ...RING, backdrop: { fracture: 1 }, light: { rim: '#ffb04a', side: 1, brightness: 1 }, ...lens('clash_lock_closeup', 700, { view: 30, y: 360, zoom: 1.5, to: { zoom: 1.68 } }),
    cast: [silab(1000, { props: ['lance', 'chainsOut'], pose: 'thrustL', expression: 'angry', keys: [{ at: 1200, expression: 'shock' }] }), armed(520, { props: ['notes', 'bagaHot'], pose: 'parryR', turn: 0.8, tremble: 1.4 })],
    cues: [{ at: 0, sfx: ['whoosh', 'quench'], vfx: [{ type: 'heatdraw', at: 'kaelen.tip', to: 'champion.hand', dur: 2200, amount: 1.2 }, { type: 'drain', at: 'kaelen.tip', dur: 2000, amount: 1.6 }, { type: 'grind', at: [700, 430], dur: 900 }] }, { at: 1200, sfx: 'hum', gain: 0.8 }, { at: 1800, sfx: 'frost', gain: 0.8 }],
  }),
  // 20. Then the cold goes the other way.
  kinetic({
    duration: 1300, ambience: 'silence', ...RING, backdrop: { fracture: 1 }, light: { rim: '#bfe8ff', side: 1, brightness: 1 }, ...lens('dutch_combat', 860, { view: 30, y: 400, zoom: 1.4, to: { x: 960, zoom: 1.56, rot: -6 }, ease: 'out' }),
    cast: [silab(1000, { props: ['lanceFrozen', 'chainsOut'], pose: 'thrustL', expression: 'shock', tremble: 2 }), armed(520, { props: FROST, pose: 'parryR', turn: 0.8, expression: 'cold', eyeGlow: '#ffc83e' })],
    cues: [{ at: 60, sfx: ['frost', 'crackle'], gain: 1.2, shake: 'light', vfx: [{ type: 'frostcreep', at: [640, 440], to: 'champion.hand', dur: 1300, amount: 1.2 }, { type: 'frostMist', at: [760, 850], dur: 1300, amount: 1 }], scar: { type: 'frost', at: [760, 20], size: 1.3 } }],
  }),
  eyeCut('kaelen', 'champion', { ...SUN }, 1250),
  // 22. LAMIG-SALAG.
  {
    combat: true, duration: 3900, insert: { id: 'thermal-shock' },
    line: say('a2e7_s02_kaelen_04', 'kaelen', 'open_sky', 'The name of a technique spoken for the first time. Short, struck like an anvil.', 'Lamig-Salag!', 'Lamig-Salag! Cold Guard!', { at: 950 }),
    cues: [{ at: 260, sfx: 'quench' }, { at: 700, sfx: 'frost' }, { at: 1500, sfx: ['shatter', 'anvil', 'bigHit'], gain: 1.2, flash: 'invert', hitStop: 180, shake: 'cataclysm' }, { at: 2300, sfx: 'crowd', gain: 1 }],
  },
  // 23. Everything that lance was, on its way to the other wall.
  kinetic({
    duration: 1700, ...HURT, ...lens('whip_pan_dash', 760, { view: -10, y: 420, zoom: 1.1, rot: -5, to: { x: 960, zoom: 1.06, rot: 3 }, dur: 620, ease: 'snap' }),
    cast: [
      silab(1000, { props: ['lanceBroken', 'chainsOut'], pose: 'thrustL', expression: 'shock', keys: [{ at: 200, pose: 'recoil_skid', x: 1260, move: 'skid', dur: 560, ease: 'out' }, { at: 740, pose: 'fallen', expression: 'pain', dur: 260 }] }),
      armed(600, { props: FROST, turn: 0.8, pose: 'coil_anticipation', expression: 'shout', keys: [{ at: 90, pose: 'slash_followthrough', x: 700, dur: 80, ease: 'linear' }, { at: 900, pose: 'loom', expression: 'cold', dur: 500 }] }),
    ],
    cues: [
      smear(100, [660, 440], 12, 'frost', { sweep: 210, radius: 380 }), impactFrame(180, [900, 420], 8, 'final', { sfx: ['shatter', 'glass'], vfx: [{ type: 'shards', at: [900, 420], amount: 2.6 }], scar: [{ type: 'frost', at: [900, 20], size: 1.6 }, { type: 'shards', at: [1020, 20], from: [900, 420], count: 16 }] }),
      { at: 780, sfx: ['bigHit', 'chain'], shake: 'heavy', vfx: { type: 'dust', at: [1260, 850], amount: 1.8 } }, { at: 1000, sfx: 'crowd', gain: 1.1 },
    ],
  }),
  // 24. He gets up, because he is who he is. The chains are cold now too.
  counter.exchange({
    x: [540, 1030], whip: -1, dur: 2000, stage: { ...HURT, ...lens('dutch_combat', 780, { view: -46 }) },
    cues: [{ at: 0, vfx: { type: 'frostMist', at: [760, 850], dur: 1900, amount: 1.2 } }],
    blows: [{ at: 420, by: 'R', how: 'miss', swing: 'cross' }, { at: 860, by: 'L', how: 'clash', swing: 'cross', sfx: 'shatter', vfx: { type: 'shards', at: [820, 440], amount: 1.4 } }, { at: 1420, by: 'L', how: 'hit', swing: 'low', sfx: 'frost' }],
  }),
  footwork('kaelen', 750, RING),
  {
    ...HURT, ...lens('low_angle_hero', 780, { view: 20, y: 440, zoom: 1.14 }),
    cast: [silab(1040, { props: ['lanceBroken'], pose: 'kneel', expression: 'pain' }), armed(600, { props: FROST, pose: 'thrustR', expression: 'cold', turn: 0.8, keys: [{ at: 1300, pose: 'loom', dur: 600 }] })],
    line: say('a2e7_s02_kaelen_05', 'kaelen', 'open_sky', 'Breathing hard. Not a taunt: professional advice between two working men.', 'Maganda ang pagkakagawa. Masama lang ang ipinagawa sa iyo.', 'It was well made. Only the work they gave you was bad.', { at: 700 }),
    cues: [{ at: 200, sfx: 'crowd', gain: 0.9 }],
  },
  // 27. The first thing he has said that was not an order.
  {
    duration: 5200, ...HURT, ...lens('over_shoulder_left', 860, { view: 34, y: 470, zoom: 1.3 }),
    cast: [actor('kaelen', 330, { key: 'kaelenNear', y: 1320, scale: 1.62, turn: 0.9, silhouette: true, blur: 5, depth: 1.15 }), silab(960, { ...deep('over_shoulder_left', 0.94), props: ['lanceBroken'], pose: 'kneel', expression: 'cold', turn: -0.5, keys: [{ at: 2600, expression: 'closed' }] })],
    line: say('a2e7_s02_champion_02', 'champion', 'open_sky', 'Quieter now, one craftsman to another. Every word costs him his post.', 'Umalis ka na rito, panday. Hindi ikaw ang tunay na puntirya ngayon.', 'Get out of here, smith. You are not the real target today.', { at: 500 }),
    cues: [{ at: 4300, sfx: 'heartbeat' }],
  },
]);
moves.atLeast(22);
