import type { Beat } from '../../../types/episode';
import { duel, kinetic } from '../../combat';
import { deep, galeLeap, lens, say } from '../../shots';
import { precisionFight } from '../../../engine/PrecisionFight';
import { DAWN, freshly, zephyr } from '../kit';

/**
 * THE RIGGING CHASE: a smith who knows weight against an archer who has none.
 * Zephyr has the wind. Kaelen has the ship: which way she leans, and what
 * that does to anything standing on her. Not one spark of magic from him.
 */
const UP: Partial<Beat> = { locationId: 'alapaap_sky_galleon_deck', backdrop: { rigging: true }, wind: 0.0012, light: { rim: DAWN, side: 1, brightness: 1.04 } };
const ROPE: Partial<Beat> = { ...UP, backdrop: { rope: true } };
const BOW: Partial<Beat> = { ...UP, backdrop: { bowsprit: true } };
const LOOT = ['ringStolen', 'bowBack'] as const;
const thief = (x: number, rest: Parameters<typeof zephyr>[1] = {}) => zephyr(x, { props: [...LOOT], expression: 'smirk', turn: -0.7, ...rest });
const chaser = (x: number, rest: Parameters<typeof freshly>[1] = {}) => freshly(x, { props: ['brand', 'wristRibbon', 'bagaBack'], expression: 'angry', turn: 0.8, ...rest });
const f = duel({ who: 'kaelen', props: ['brand', 'wristRibbon', 'bagaBack'] }, { who: 'zephyr', props: [...LOOT], trail: 'steel' });
const steps = (...at: number[]) => at.map((q) => ({ at: q, sfx: 'step' as const, gain: 0.7 }));

const launch = galeLeap({ at: 260, dur: 1050, from: 940, to: 1330, leap: 230, up: 640, boostAt: 0.4, land: 'swing' });
const over = galeLeap({ at: 520, dur: 1000, from: 1020, to: 420, leap: 200, up: 330, boostAt: 0.42 });
const rings = galeLeap({ at: 120, dur: 760, from: 260, to: 720, leap: 170, up: 260 });
const last = galeLeap({ at: 880, dur: 760, from: 720, to: 1090, leap: 190, up: 300, land: 'laugh' });

const moves = precisionFight('The rigging chase');
export const riggingChase = moves([
  // 1. Off the deck, off nothing, off a ring of his own wind.
  kinetic({
    duration: 1550, ...UP, backdrop: { rigging: false },
    ...lens('whip_pan_dash', 860, { view: 12, y: 500, zoom: 1.1, to: { x: 1080, y: 250, zoom: 1.04, rot: -5 }, dur: 1150, ease: 'inOut' }),
    cast: [
      chaser(560, { expression: 'shock', keys: [{ at: 200, x: 800, pose: 'grab', expression: 'angry', dur: 220, ease: 'snap' }] }),
      thief(940, { keys: launch.keys }),
    ],
    cues: launch.cues,
  }),
  // 2. No wind for the smith. A rope, and two arms that have swung a hammer for ten years.
  kinetic({
    duration: 1400, ...UP,
    ...lens('low_angle_hero', 640, { view: -28, y: 560, zoom: 1.12, rot: 7, to: { x: 780, y: 360, zoom: 1.04, rot: -4 }, dur: 700, ease: 'inOut' }),
    cast: [chaser(200, { pose: 'swing', y: 1260, keys: [{ at: 0, x: 620, y: 620, dur: 760, ease: 'out' }, { at: 760, pose: 'crouch', x: 780, y: 850, dur: 300, ease: 'snap' }] })],
    cues: [{ at: 0, sfx: 'whoosh', vfx: { type: 'speedlines', dur: 520, angle: -55 } }, { at: 1050, sfx: ['step', 'door'], gain: 0.8, shake: 'heavy', vfx: { type: 'dust', at: [780, 850], amount: 0.8 } }],
  }),
  // 3. Along the yard: one running forward, one running backward.
  kinetic({
    duration: 1900, ...UP,
    ...lens('whip_pan_dash', 560, { view: -8, y: 420, zoom: 1.08, to: { x: 1040, y: 410, zoom: 1.14 }, ease: 'linear' }),
    cast: [
      chaser(260, { pose: 'dash_lean_blur', keys: [{ at: 0, x: 900, move: 'dash', dur: 1900, ease: 'linear' }] }),
      thief(700, { pose: 'step', keys: [{ at: 0, x: 1260, move: 'dash', dur: 1900, ease: 'linear' }, { at: 420, pose: 'laugh', dur: 200 }, { at: 1000, pose: 'step', dur: 200 }, { at: 1400, pose: 'jeer', dur: 200 }] }),
    ],
    line: say('a2e5_s02_zephyr_02', 'zephyr', 'open_sky', 'Calling back over his shoulder while running. Having the time of his life.', 'Mabigat ka, panday!', 'You\'re heavy, smith!', { at: 380 }),
    cues: steps(240, 480, 720, 960, 1200, 1440, 1680),
  }),
  // 4. The yard runs out. What comes next is as wide as his heel.
  kinetic({
    duration: 1700, ...ROPE,
    ...lens('macro_footwork', 780, { view: 10, y: 720, zoom: 2.3, to: { x: 830, zoom: 2.42, rot: 3 } }),
    cast: [chaser(640, { pose: 'step', keys: [{ at: 120, x: 760, move: 'walk', dur: 420 }, { at: 700, x: 900, move: 'walk', dur: 480 }, { at: 1240, pose: 'crouch', dur: 240 }] })],
    cues: [{ at: 480, sfx: 'chain', gain: 0.5, shake: 'light', vfx: { type: 'kickup', at: [760, 850], amount: 0.5 } }, { at: 1100, sfx: 'chain', gain: 0.6, vfx: { type: 'kickup', at: [900, 850], amount: 0.5 } }],
  }),
  // 5. The thief simply goes over him, in two jumps, one of them on nothing.
  kinetic({
    duration: 1800, ...ROPE,
    ...lens('dutch_combat', 780, { view: -14, y: 390, zoom: 1.08, to: { x: 700, y: 400, zoom: 1.14, rot: -8 }, dur: 1500, ease: 'inOut' }),
    cast: [
      chaser(520, { pose: 'guard', keys: [{ at: 380, x: 640, pose: 'reach', dur: 260, ease: 'snap' }, { at: 900, pose: 'reachUp', turn: 0, dur: 260 }, { at: 1350, turn: -0.8, pose: 'crouch', dur: 260 }] }),
      thief(1020, { keys: over.keys }),
    ],
    cues: over.cues,
  }),
  // 6. Two grabs, two handfuls of air, and a heel in the ribs.
  f.exchange({
    x: [560, 1000], whip: 1, dur: 1850, zoom: 1.12, stage: { ...UP, ...lens('dutch_combat', 800, { view: 20 }) },
    blows: [{ at: 420, by: 'L', how: 'miss', swing: 'fist' }, { at: 860, by: 'L', how: 'miss', swing: 'fist' }, { at: 1360, by: 'R', how: 'hit', swing: 'fist', drive: 190, vfx: { type: 'gale', at: [760, 460], angle: 180, dur: 700, amount: 0.8 }, sfx: 'gale' }],
  }),
  // 7. A whole mainsail, thrown.
  kinetic({
    duration: 1500, ...UP,
    ...lens('z_depth_rush', 800, { view: 0, rot: 5, to: { x: 860, y: 420, zoom: 1.16, rot: -4 }, dur: 900, ease: 'snap' }),
    cast: [
      thief(1160, { ...deep('z_depth_rush', 0.62), pose: 'channel', keys: [{ at: 240, pose: 'punchL', dur: 120, ease: 'snap' }] }),
      chaser(460, { ...deep('z_depth_rush', 1.12), pose: 'guard', keys: [{ at: 330, pose: 'slide', x: 600, dur: 220, ease: 'snap' }, { at: 560, x: 900, dur: 640, ease: 'out' }, { at: 1180, pose: 'crouch', dur: 180 }] }),
    ],
    cues: [{ at: 340, sfx: ['gale', 'door'], shake: 'heavy', vfx: [{ type: 'gale', at: [820, 430], angle: 180, dur: 900, amount: 1.7 }, { type: 'slash', at: [760, 400], angle: 6, dur: 420, amount: 1.3 }] }],
  }),
  // 8. He stops looking at the thief, and looks at the ship.
  {
    duration: 4600, ...UP, backdrop: { rigging: true, heel: [-3, 5] },
    ...lens('extreme_closeup', 820, { view: 8 }),
    cast: [chaser(820, { expression: 'cold', turn: 0.4, look: -0.6, keys: [{ at: 1500, look: 0.6 }] })],
    line: say('a2e5_s02_kaelen_02', 'kaelen', 'whisper_mind', 'Eyes moving over the ropes. The forge arithmetic takes over and the panic leaves.', 'Lubid. Kalo. Bigat. Parang pandayan lang ’to.', 'Rope. Pulley. Weight. This is only a forge.', { style: 'thought', at: 150 }),
    cues: [{ at: 700, sfx: 'chain', gain: 0.4 }, { at: 1600, sfx: 'glint', gain: 0.5 }],
  },
  // 9. She leans. He leans first.
  kinetic({
    duration: 1500, ...UP, backdrop: { rigging: true, heel: [0, 10] },
    ...lens('macro_footwork', 800, { view: 0, zoom: 2.1, to: { x: 840, zoom: 2.3, rot: 7 } }),
    cast: [chaser(800, { pose: 'guard', keys: [{ at: 260, pose: 'coil_anticipation', dur: 420 }, { at: 1050, pose: 'dash_lean_blur', x: 980, move: 'dash', dur: 400, ease: 'out' }] })],
    cues: [{ at: 240, sfx: ['door', 'rumble'], gain: 0.7, tremor: { dur: 900, power: 0.28 } }, { at: 1060, sfx: 'whoosh', vfx: { type: 'kickup', at: [820, 850], amount: 1 } }],
  }),
  // 10. A wedge, a boot, and the thief's footing is somebody else's decision.
  kinetic({
    duration: 1700, ...UP, backdrop: { rigging: true, heel: [4, 13] },
    ...lens('dutch_combat', 780, { view: 10, y: 450, zoom: 1.12, to: { x: 900, y: 410, zoom: 1.05, rot: -13 }, dur: 900, ease: 'inOut' }),
    cast: [
      chaser(620, { pose: 'guard', keys: [{ at: 200, pose: 'kick', dur: 130, ease: 'snap' }, { at: 700, pose: 'crouch', dur: 220 }] }),
      thief(1080, { pose: 'jeer', keys: [{ at: 480, expression: 'shock', pose: 'recoil_skid', x: 1240, move: 'skid', dur: 520 }, { at: 1050, pose: 'fall', y: 1300, x: 1330, dur: 600, ease: 'inOut' }] }),
    ],
    cues: [{ at: 330, sfx: ['punch', 'chain'], flash: 'invert', hitStop: 90, shake: 'heavy', vfx: { type: 'debris', at: [690, 760], amount: 1 } }, { at: 560, sfx: ['door', 'rumble'], tremor: { dur: 700, power: 0.5 } }],
  }),
  // 11. One rope, one smith, and the whole ship for a pendulum.
  kinetic({
    duration: 1600, ...UP, backdrop: { rigging: false },
    ...lens('high_angle_overlook', 560, { view: 62, y: 380, zoom: 1.02, rot: -9, to: { x: 1020, y: 470, zoom: 1.12, rot: 5 }, dur: 1350, ease: 'inOut' }),
    cast: [
      chaser(100, { pose: 'swing', y: 420, scale: 0.86, keys: [{ at: 0, x: 720, y: 800, dur: 660, ease: 'inOut' }, { at: 660, x: 1160, y: 560, dur: 640, ease: 'out' }] }),
      thief(620, { scale: 0.74, y: 800, pose: 'dash_lean_blur', turn: 0.8, keys: [{ at: 0, x: 1320, move: 'dash', dur: 1500, ease: 'linear' }] }),
    ],
    cues: [{ at: 0, sfx: 'whoosh', vfx: { type: 'speedlines', dur: 1200, angle: 20 } }, { at: 700, sfx: 'door', gain: 0.5 }],
  }),
  // 12. Ring, ring, and out along the bowsprit, where nobody heavy would follow.
  kinetic({
    duration: 1950, ...BOW,
    ...lens('whip_pan_dash', 520, { view: 0, y: 420, zoom: 1.08, to: { x: 960, y: 410, zoom: 1.12 }, dur: 1500, ease: 'inOut' }),
    cast: [thief(260, { turn: 0.8, keys: [...rings.keys, ...last.keys, { at: 1700, turn: -0.7, dur: 200 }] })],
    cues: [...rings.cues, ...last.cues],
  }),
  // 13. The ship dips. It has been going to dip for some time, and one of them knew.
  kinetic({
    duration: 1800, ...BOW, backdrop: { bowsprit: true, heel: [-4, 7] },
    ...lens('wide_establishing', 820, { view: 0, y: 420, zoom: 1.06, to: { x: 900, zoom: 1.16 } }),
    cast: [
      chaser(420, { pose: 'swing', y: 160, keys: [{ at: 60, x: 760, y: 850, dur: 420, ease: 'inOut' }, { at: 480, pose: 'kneel', dur: 70, ease: 'snap' }, { at: 900, pose: 'loom', dur: 420 }] }),
      thief(1090, { pose: 'laugh', keys: [{ at: 520, expression: 'shock', pose: 'recoil', x: 1180, move: 'skid', dur: 300 }] }),
    ],
    cues: [{ at: 480, sfx: ['bigHit', 'door'], shake: 'heavy', tremor: { dur: 700, power: 0.4 }, vfx: [{ type: 'dust', at: [760, 850], amount: 1 }, { type: 'debris', at: [760, 830], amount: 0.6 }] }],
  }),
  // 14. Nothing behind him. The next gust is a breath away, and it does not come.
  kinetic({
    duration: 1700, ...BOW, backdrop: { bowsprit: true, heel: [7, -9] },
    ...lens('dutch_combat', 960, { view: 0, y: 390, zoom: 1.14, rot: -9, to: { x: 1020, zoom: 1.24, rot: 8 }, dur: 900, ease: 'inOut' }),
    cast: [
      chaser(780, { pose: 'coil_anticipation', keys: [{ at: 640, x: 940, pose: 'grab', move: 'dash', dur: 190, ease: 'snap' }] }),
      thief(1180, { pose: 'channel', keys: [{ at: 420, pose: 'fall', expression: 'shock', dur: 260 }, { at: 830, pose: 'reach', dur: 120 }] }),
    ],
    cues: [{ at: 300, sfx: 'gale', gain: 0.5, vfx: { type: 'gale', at: [1200, 760], angle: 100, dur: 400, amount: 0.4 } }, { at: 830, sfx: ['punch', 'chain'], shake: 'heavy', hitStop: 90 }],
  }),
  // 15. A hand that lifts anvils closes on a wrist that has never been caught.
  kinetic({
    duration: 1500, ...BOW,
    ...lens('clash_lock_closeup', 1040, { view: 0, y: 340 }),
    cast: [chaser(930, { pose: 'grab', expression: 'shout', keys: [{ at: 500, expression: 'cold' }] }), thief(1160, { pose: 'reach', expression: 'shock' })],
    cues: [{ at: 120, sfx: ['bigHit', 'glint'], flash: 'invert', hitStop: 110, shake: 'heavy', vfx: { type: 'focuslines', at: [1045, 380], dur: 420 } }, { at: 900, sfx: 'heartbeat', gain: 0.8 }],
  }),
]);
moves.atLeast(14);
