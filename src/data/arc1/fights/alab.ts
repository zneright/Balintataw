import type { Beat, CastMember, Cue } from '../../../types/episode';
import { clearFight, slower } from '../../../engine/ClearFight';
import { fightCamera } from '../../../engine/FightCamera';
import { precisionFight } from '../../../engine/PrecisionFight';
import { eyeCut, kinetic } from '../../combat';
import { actor, lens, say } from '../../shots';

/**
 * THE SMITHY DUEL
 * Blocked once, on the floor of the forge, and then shot from everywhere.
 *   1  The room, the two of them, and who is watching.
 *   2  Alab attacks, and Kaelen only survives it.
 *   3  APOY-ULUPONG: the flame leaves the saber and hunts him.
 *   4  Quiet. The wrapped sword on his back drinks, and only Daki sees.
 *   5  The smith stops running and starts reading the steel.
 *   6  KORONANG APOY: what Alab believes he is stands up behind him.
 *   7  No sound, no colour, one blue spark. One step, one blow.
 * Kaelen is always on the left, edged in cold light; Alab always on the right,
 * edged in fire. Everything that breaks here stays broken until the scene ends.
 */
const COLD = '#8fb2e6'; const HOTRIM = '#ffa53c';
const f = clearFight(
  { who: 'kaelen', props: ['bagaBack', 'hammer'], rim: COLD, trail: 'steel', reach: 268 },
  { who: 'alab', props: ['saber'], rim: HOTRIM, trail: 'fire', reach: 330 }, 180,
);
/** The two people it is all about, on the steps of the kusina. The hall belongs to the fight. */
const watching: CastMember[] = [
  actor('lira', -1290, { z: 250, pose: 'rest', expression: 'shock', turn: 0.5, tremble: 1 }),
  actor('daki', -1060, { z: 260, pose: 'loom', expression: 'cold', turn: 0.6 }),
];
/** Flat under something that passes at the height of the neck. */
const UNDER = { pelvisOffsetY: 196, torsoDeg: 50, headDeg: -34, rShoulderDeg: 34, rElbowDeg: -30, weaponDeg: 20, lShoulderDeg: 44, lElbowDeg: -70, rHipDeg: -30, rKneeDeg: 40, lHipDeg: 66, lKneeDeg: 60 };
const { shoot } = fightCamera('The Smithy Duel', ['kaelen', 'alab'], watching);
const flame = (dur: number, amount = 0.8): Cue => ({ at: 0, vfx: { type: 'fire', at: 'alab.tip', dur, amount } });
const K = 'kaelen'; const A = 'alab'; const BOTH = [K, A] as ['kaelen', 'alab'];

const moves = precisionFight('Kaelen vs. Alab', { whole: true, pace: 1, room: false });
/** The camera's own times stretch with the shot it is watching. */
type Setups = Parameters<typeof shoot>[1];
const later = (setups: Setups, p: number): Setups => setups.map((q) => ({ ...q, ...(q.at && { at: q.at * p }), ...(q.dur && { dur: q.dur * p }) }));
/** An action shot, given room to be read. */
const steady = (b: Beat, setups: Setups, counts?: boolean, p = 1.28) => shoot(slower(b, p), later(setups, p), counts);
/** An exchange: a blow, what it did, and only then the next. */
const exchange = (fl: typeof f.flurry, o: Parameters<typeof f.flurry>[0], setups: Setups, counts?: boolean, p = 1.55) => {
  const cues = slower({ cues: o.cues } as Beat, p).cues;
  return shoot(fl({ ...o, dur: o.dur * p, blows: o.blows.map((b) => ({ ...b, t: b.t * p })), ...(cues && { cues }) }), later(setups, p), counts);
};

const duel = moves([
  // ---------------------------------------------------------------- 1. the hall
  // Nobody moves. There is a sun going down, and wind, and too much ground between them.
  ...shoot({
    duration: 11200, ambience: 'dread', score: null,
    cast: [
      f.body('L', 60, [{ at: 9000, pose: 'stance_low_guard', dur: 900, ease: 'inOut' }], { pose: 'idle_breathe', expression: 'cold' }),
      f.body('R', 1680, [{ at: 6100, pose: 'slashUp', dur: 900, ease: 'inOut' }], { pose: 'loom', expression: 'smirk' }),
    ],
    cues: [{ at: 0, sfx: 'whoosh', gain: 0.25 }, { at: 3900, sfx: 'chain', gain: 0.3 }, { at: 4600, sfx: 'heartbeat', gain: 0.5 }, { at: 6700, sfx: 'ignite', vfx: { type: 'fire', at: 'alab.tip', dur: 4500, amount: 1.1 } }, { at: 9300, sfx: 'heartbeat', gain: 0.8 }, { at: 10300, sfx: 'swell', gain: 0.8 }],
  }, [
    { yaw: 0, lens: 'wide_establishing', on: BOTH, size: 'vast', dy: -150, push: 0.1 },
    { at: 3700, yaw: 16, lens: 'extreme_closeup', on: K, size: 'bust', alone: true, dy: 40, push: 0.1 },
    { at: 5900, yaw: -18, lens: 'low_angle_hero', on: A, size: 'full', alone: true, dy: -90, push: 0.12 },
    { at: 8300, yaw: 36, lens: 'over_shoulder_left', on: BOTH, size: 'wide', dy: -40, push: 0.12 },
  ]),
  // ---------------------------------------------------------------- 2. he only survives
  // He crosses all of it in one leap. The ground takes what was meant for Kaelen, and the saber does not stop:
  // across, low, and a shoulder that sends him the width of the yard.
  ...exchange(f.flurry, {
    x: [560, 1680], dur: 5000, cues: [flame(5000, 0.6), { at: 330, sfx: 'whoosh' }],
    stage: { score: 'battle' },
    blows: [
      { t: 1150, by: 'R', cut: 'over', at: [820, 742], deg: 48, answer: 'back', drive: 260, weight: 'heavy', leap: 430, air: 900, sfx: ['ignite'], vfx: [{ type: 'debris', at: [820, 836], amount: 1.6, color: '120,60,34' }, { type: 'kickup', at: [820, 846], amount: 2, color: '255,150,70' }], scar: [{ type: 'scorch', at: [820, 30], size: 1.1 }, { type: 'crater', at: [820, 30], size: 1.2 }] },
      { t: 1950, by: 'R', cut: 'across', at: [450, 300], answer: 'duck' },
      { t: 2560, by: 'R', cut: 'low', at: [430, 770], deg: 22, answer: 'hop', drive: 60, vfx: [{ type: 'dust', at: [430, 840], amount: 0.7 }] },
      { t: 3200, by: 'L', cut: 'over', at: [508, 340], answer: 'block', drive: 14 },
      { t: 3850, by: 'R', with: 'shoulder', at: [350, 430], answer: 'hit', drive: 420 },
    ],
  }, [
    { yaw: -4, lens: 'wide_establishing', on: BOTH, size: 'vast', dy: -160, push: 0.1 },
    { at: 960, yaw: 0, lens: 'medium_two_shot', on: BOTH, size: 'wide', dy: -150, push: 0.05 },
    { at: 1640, yaw: -34, lens: 'over_shoulder_right', on: BOTH, size: 'full', push: 0.08 },
    { at: 2270, yaw: 6, lens: 'low_angle_hero', on: BOTH, size: 'wide', push: 0.06 },
    { at: 3540, yaw: -10, lens: 'wide_establishing', on: K, size: 'wide', dx: 60, to: { on: K, size: 'full', dx: 120 }, dur: 900 },
  ], true),
  // The two of them, black against the sun, walking the same circle. This is where he could still run.
  ...shoot({
    duration: 4600, score: null, ambience: 'dread',
    cast: [
      f.body('L', -40, [{ at: 0, x: 160, z: 160, dur: 4400, ease: 'linear', move: 'walk' }], { pose: 'stance_low_guard', expression: 'cold', silhouette: true }),
      f.body('R', 1250, [{ at: 0, x: 1050, z: -100, dur: 4400, ease: 'linear', move: 'walk' }], { pose: 'loom', expression: 'smirk', silhouette: true }),
    ],
    cues: [flame(4600, 0.5), ...[500, 1500, 2500, 3500].map((at) => ({ at, sfx: 'step' as const, gain: 0.45 })), { at: 2000, sfx: 'heartbeat', gain: 0.6 }, { at: 3700, sfx: 'heartbeat', gain: 0.8 }],
  }, [{ yaw: 8, lens: 'low_angle_hero', on: BOTH, size: 'vast', dy: -140, sweep: [-7, 7], push: 0.12 }]),
  // Then everything at once. High, low, and one with his whole weight behind it: it puts Kaelen on one knee.
  ...exchange(f.flurry, {
    x: [160, 1050], dur: 5400, cues: [flame(5400, 0.6), { at: 960, sfx: 'crackle', vfx: { type: 'grind', at: [450, 330], dur: 420 } }, { at: 3350, sfx: 'shatter', gain: 0.6, shake: 'light', vfx: { type: 'kickup', at: [150, 848], amount: 1.6, color: '255,190,110' } }, { at: 4300, sfx: 'heartbeat' }],
    stage: { score: 'battle' },
    blows: [
      { t: 920, by: 'R', cut: 'over', at: [450, 330], answer: 'block', drive: 40 },
      { t: 1620, by: 'R', cut: 'low', at: [410, 480], deg: 8, answer: 'block', drive: 40 },
      { t: 2700, by: 'R', cut: 'over', at: [400, 330], answer: 'block', weight: 'heavy', leap: 260, air: 700, drive: 20, ends: 'kneel', sfx: ['anvil'], vfx: [{ type: 'debris', at: [120, 836], amount: 1.4 }], scar: { type: 'crater', at: [120, 20], size: 1.4 } },
    ],
  }, [
    { yaw: -2, lens: 'wide_establishing', on: BOTH, size: 'wide', push: 0.08 },
    { at: 1060, yaw: 0, lens: 'extreme_closeup', on: [450, 350, 0], size: 'bust', push: 0.1 },
    { at: 1370, yaw: 32, lens: 'dutch_combat', on: BOTH, size: 'full', rot: 6, roll: 2, push: 0.08 },
    { at: 2050, yaw: -14, lens: 'low_angle_hero', on: BOTH, size: 'wide', dy: -60, push: 0.1 },
    { at: 3150, yaw: 10, lens: 'macro_footwork', on: [140, 740, 0], size: 'waist', push: 0.08 },
    { at: 4050, yaw: 4, lens: 'medium_two_shot', on: ['daki', 'lira'], size: 'full', alone: true, push: 0.1 },
  ], true),
  // The boot. He goes backwards across the stones, and the lens has to run to keep him.
  ...steady(kinetic({
    duration: 2100,
    cast: [f.body('L', 112, [{ at: 660, pose: 'recoil_skid', expression: 'pain', x: -380, dur: 900, ease: 'out', move: 'skid' }, { at: 1620, pose: 'crouch', dur: 380, ease: 'inOut' }], { pose: 'kneel', expression: 'pain' }), f.body('R', 710, [{ at: 0, x: 460, dur: 540, move: 'dash' }, { at: 570, pose: 'kick', dur: 90, ease: 'strike', blow: true, follow: 260 }, { at: 1100, pose: 'loom', expression: 'smirk', dur: 420 }])],
    cues: [flame(2100, 0.6), { at: 660, sfx: ['punch', 'bigHit'], hitStop: 110, shake: 'heavy', kick: { angle: 180, power: 0.6 }, vfx: [{ type: 'impact', at: [222, 480], angle: 180, amount: 0.25, dur: 70 }, { type: 'dust', at: [180, 838], amount: 1.2 }] }, { at: 900, vfx: { type: 'dust', at: [-120, 838], amount: 1.2 } }, { at: 1250, vfx: { type: 'dust', at: [-340, 838], amount: 0.9 } }],
  }), [
    { yaw: 6, lens: 'wide_establishing', on: BOTH, size: 'wide', to: { on: K, size: 'full', dx: 160 }, ease: 'inOut' },
  ]),
  // Nobody follows it up. The dust settles, and all there is to hear is one boy breathing.
  ...shoot({
    duration: 4200, ambience: 'silence', score: null,
    cast: [f.body('L', -380, [{ at: 1500, expression: 'cold', dur: 500 }, { at: 2300, look: 0.7, dur: 500 }], { pose: 'crouch', expression: 'pain', tremble: 1.2 }), f.body('R', 760, [], { pose: 'loom', expression: 'smirk' })],
    cues: [{ at: 300, sfx: 'heartbeat', gain: 0.7 }, { at: 1300, sfx: 'heartbeat', gain: 0.6 }, { at: 2300, sfx: 'chain', gain: 0.25 }, { at: 3300, sfx: 'swell', gain: 0.6 }],
  }, [{ yaw: 26, lens: 'extreme_closeup', on: K, size: 'bust', alone: true, dy: 40, push: 0.12 }]),
  // ---------------------------------------------------------------- 3. the serpent
  // He draws it back, and the flame does not stay on the steel.
  ...steady(kinetic({
    duration: 3500, 
    cast: [
      f.body('L', -380, [{ at: 1500, expression: 'shock' }], { pose: 'crouch', expression: 'pain' }),
      f.body('R', 760, [{ at: 0, x: 1180, dur: 1050, move: 'walk' }, { at: 1100, pose: 'coil_anticipation', dur: 360, ease: 'out' }, { at: 1640, pose: 'slashUp', dur: 130, ease: 'strike', expression: 'shout', blow: true }], { pose: 'loom', expression: 'smirk' }),
    ],
    cues: [
      flame(3500, 1.3), { at: 900, sfx: 'swell' }, { at: 1660, sfx: ['ignite', 'roar', 'sting'], flash: 'ember', shake: 'heavy', vfx: { type: 'serpent', behind: true, dur: 2640, amount: 1.05, way: [[1280, 330, 0], [1560, 60, 200], [1300, -260, 480], [700, -420, 560], [60, -300, 520], [-160, -60, 420], [180, 60, 320], [640, -80, 300]] } },
      { at: 2900, sfx: 'roar', gain: 0.8, shake: 'light' },
    ],
  }), [
    { yaw: -30, lens: 'low_angle_hero', on: A, size: 'full', dy: -20, push: 0.12 },
    { at: 1560, yaw: 6, lens: 'worm_eye_cathedral', on: BOTH, size: 'vast', dy: -60, push: 0.05 },
    { at: 2750, yaw: 22, lens: 'extreme_closeup', on: K, size: 'face', alone: true, dx: 20, dy: 60, push: 0.1 },
  ]),
  // The saber points, and it obeys: straight down out of the rafters. He throws himself clear, and it bites the floor where he was.
  ...steady(kinetic({
    duration: 2500, 
    cast: [
      f.body('L', -380, [{ at: 960, pose: 'midair_acrobatic', x: -60, z: 330, leap: 150, dur: 500, ease: 'linear', move: 'hop' }, { at: 1480, pose: 'crouch', expression: 'angry', dur: 200, ease: 'out' }], { pose: 'crouch', expression: 'shock' }),
      f.body('R', 1180, [{ at: 420, pose: 'thrustR', expression: 'shout', dur: 120, ease: 'strike', blow: true }, { at: 1500, pose: 'slashUp', dur: 420, ease: 'out' }], { pose: 'slashUp' }),
    ],
    cues: [
      { at: 250, sfx: 'roar', vfx: { type: 'serpent', dur: 2360, amount: 0.95, way: [[640, -80, 300], [240, -300, 260], [-120, -120, 140], [-350, 330, 30], [-310, 770, 0], [40, 790, -30], [420, 620, 60], [640, 220, 200], [560, -120, 320]] } },
      { at: 480, sfx: 'whoosh' },
      { at: 1250, sfx: ['bigHit', 'ignite'], hitStop: 110, shake: 'heavy', kick: { angle: 90, power: 0.8 }, vfx: [{ type: 'debris', at: [-310, 836], amount: 1.4, color: '120,60,34' }, { type: 'kickup', at: [-310, 846], amount: 1.8, color: '255,150,70' }], scar: [{ type: 'crater', at: [-310, 10], size: 1.1 }, { type: 'scorch', at: [-310, 10], size: 1.2 }] },
    ],
  }), [
    { yaw: -24, lens: 'low_angle_hero', on: A, size: 'waist', push: 0.1 },
    { at: 640, yaw: 4, lens: 'wide_establishing', on: K, size: 'vast', dx: 260, dy: -90, push: 0.08 },
  ], true),
  // The saber sweeps, and it comes back across the yard at the height of his neck. He runs straight at it, and goes under.
  ...steady(kinetic({
    duration: 2500,
    cast: [
      f.body('L', -60, [{ at: 0, pose: 'dash_lean_blur', x: 420, dur: 950, ease: 'linear', move: 'dash' }, { at: 950, joints: UNDER, x: 680, dur: 520, ease: 'out', move: 'skid' }, { at: 1900, pose: 'coil_anticipation', dur: 360, ease: 'out' }], { z: 330, pose: 'crouch', expression: 'shout' }),
      f.body('R', 1180, [{ at: 60, pose: 'strikeAcross', dur: 160, ease: 'strike', blow: true }, { at: 400, x: 1420, dur: 900, move: 'walk' }, { at: 1500, pose: 'slashUp', dur: 400, ease: 'out' }], { pose: 'slashUp', expression: 'shout' }),
    ],
    cues: [
      { at: 0, sfx: ['roar', 'whoosh'], vfx: { type: 'serpent', dur: 2280, amount: 1.05, way: [[1500, -260, 330], [1420, 120, 330], [1080, 300, 330], [740, 292, 330], [440, 300, 330], [80, 250, 330], [-260, 0, 330], [-60, -300, 340]] } },
      { at: 250, sfx: 'step' }, { at: 500, sfx: 'step' }, { at: 750, sfx: 'step' }, { at: 980, sfx: 'whoosh' }, { at: 1080, vfx: { type: 'dust', at: [540, 838, 330], amount: 1 } },
    ],
  }), [
    { yaw: -6, lens: 'wide_establishing', on: BOTH, size: 'wide', dy: -40, push: 0.05 },
    { at: 860, yaw: 10, lens: 'low_angle_hero', on: K, size: 'wide', dx: 160, to: { on: K, size: 'wide', dx: 60 } },
  ], true),
  // It turns on him with its mouth open. This time he does not move: the hammer takes it across the jaw, and iron turns fire.
  // Then the rest of the body arrives.
  ...steady(kinetic({
    duration: 2500, 
    cast: [
      f.body('L', 680, [{ at: 740, pose: 'strikeAcross', aim: { at: [940, 400, 320], deg: -20, on: 0.98 }, expression: 'shout', dur: 90, ease: 'strike', blow: true, follow: 300 }, { at: 1560, pose: 'recoil_skid', expression: 'pain', x: 440, z: 420, dur: 480, ease: 'out', move: 'skid' }, { at: 2080, pose: 'kneel', dur: 340, ease: 'inOut' }], { z: 330, pose: 'coil_anticipation', expression: 'angry' }),
      f.body('R', 1420, [{ at: 60, pose: 'thrustR', dur: 140, ease: 'strike' }, { at: 900, expression: 'shock' }, { at: 1420, pose: 'strikeAcross', expression: 'shout', dur: 140, ease: 'strike', blow: true }], { pose: 'slashUp', expression: 'shout' }),
    ],
    cues: [
      { at: 30, sfx: 'roar', vfx: { type: 'serpent', dur: 2200, amount: 1, way: [[300, -330, 380], [860, -300, 350], [1300, 60, 330], [990, 390, 320], [1180, 60, 330], [860, -220, 340], [560, 200, 380], [330, 480, 400]] } },
      { at: 760, sfx: 'slash', vfx: { type: 'smear', at: 'kaelen.chest', blade: 'kaelen.tip', style: 'steel', angle: 0, sweep: 150, radius: 240, dur: 200 } },
      { at: 830, sfx: ['anvil', 'bigHit', 'clash'], hitStop: 120, shake: 'heavy', kick: { angle: 0, power: 0.7 }, vfx: [{ type: 'flare', at: [950, 400, 320], amount: 0.5, dur: 240 }, { type: 'sparks', at: [950, 400, 320], amount: 2 }] },
      { at: 1580, sfx: ['ignite', 'bigHit'], hitStop: 70, shake: 'heavy', vfx: [{ type: 'sparks', at: [640, 440, 380], amount: 1.2 }, { type: 'dust', at: [560, 838, 380], amount: 0.8 }] },
    ],
  }), [
    { yaw: 16, lens: 'medium_two_shot', on: K, size: 'full', dx: 240, dy: -40, push: 0.1 },
    { at: 1330, yaw: -18, lens: 'wide_establishing', on: K, size: 'wide', dx: -60, push: 0.05 },
  ], true),
  // Nobody has to ask the old man twice. The sledge is in his hands and he is already walking.
  ...shoot({
    duration: 3700, 
    cast: [
      f.body('L', 440, [], { z: 420, pose: 'kneel', expression: 'pain' }), f.body('R', 1420, [], { pose: 'loom', expression: 'smirk' }),
      actor('lira', -1290, { z: 250, pose: 'rest', expression: 'shout', turn: 0.7, tremble: 1, keys: [{ at: 1500, pose: 'rest', expression: 'shock', dur: 500 }] }),
      actor('daki', -960, { z: 300, props: ['hammer'], pose: 'coil_anticipation', expression: 'angry', turn: 0.85, keys: [{ at: 900, pose: 'stance_low_guard', x: -720, z: 300, dur: 1700, ease: 'inOut', move: 'walk' }] }),
    ],
    line: say('a1e1_s04_lira_02', 'lira', 'forge', 'Tugging his apron, terrified.', 'Tandang Daki! Tulungan ninyo si Kuya!', 'Old Daki! Help him!', { at: 100 }),
    cues: [{ at: 300, sfx: 'chain', gain: 0.6 }, { at: 1250, sfx: 'step', gain: 0.8, shake: 'light' }, { at: 1850, sfx: 'step', gain: 0.8, shake: 'light' }, { at: 2450, sfx: 'step', gain: 0.8, shake: 'light' }],
  }, [{ yaw: -22, lens: 'medium_two_shot', on: ['daki', 'lira'], size: 'waist', alone: true, to: { on: 'daki', size: 'waist' } }]),
  // It climbs, and folds, and comes down with everything. There is one thing in this room that has never minded fire: he puts the anvil in between.
  ...steady(kinetic({
    duration: 2600, 
    cast: [
      f.body('L', 440, [{ at: 500, pose: 'dash_lean_blur', x: 400, z: 440, dur: 260, move: 'dash' }, { at: 860, joints: UNDER, dur: 260, ease: 'out' }], { z: 420, pose: 'kneel', expression: 'pain' }),
      f.body('R', 1420, [{ at: 0, pose: 'slashUp', dur: 200 }, { at: 640, pose: 'thrustR', expression: 'shout', dur: 120, ease: 'strike', blow: true }, { at: 1900, pose: 'loom', expression: 'smirk', dur: 500 }], { pose: 'slashUp', expression: 'shout' }),
    ],
    cues: [
      { at: 0, sfx: ['roar', 'whoosh'], vfx: { type: 'serpent', dur: 1600, amount: 1.05, way: [[330, 40, 380], [700, -380, 360], [1150, -300, 300], [1220, 160, 220], [900, 460, 250], [610, 580, 300]] } },
      { at: 1355, sfx: ['anvil', 'bigHit', 'ignite'], flash: 'ember', hitStop: 110, shake: 'heavy', kick: { angle: 180, power: 0.8 }, vfx: [{ type: 'flare', at: [600, 590, 300], amount: 0.8, dur: 300 }, { type: 'sparks', at: [600, 590, 300], amount: 2.2 }, { type: 'blaze', at: [680, 836, 250], dur: 1240, amount: 0.8 }, { type: 'debris', at: [640, 830, 260], amount: 1 }], scar: { type: 'scorch', at: [660, 240], size: 1.3 } },
    ],
  }), [
    { yaw: -26, lens: 'wide_establishing', on: BOTH, size: 'wide', dy: -50, push: 0.05 },
    { at: 860, yaw: 26, lens: 'high_angle_overlook', on: [560, 640, 300], size: 'wide', push: 0.12 },
  ], true),
  ...shoot({
    duration: 5600, 
    cast: [f.body('L', 440, [], { z: 420, pose: 'crouch', expression: 'pain' }), f.body('R', 1420, [{ at: 0, pose: 'walk_stride', x: 1150, dur: 1600 }, { at: 1700, pose: 'jeer', dur: 500, ease: 'over' }], { pose: 'loom', expression: 'smirk', eyeGlow: '#ff8a3c' })],
    line: say('a1e1_s04_alab_06', 'alab', 'forge', 'A showman drunk on his own fire. Laughs through the last words.', 'Panoorin mo ang sining ng Apoy-Hininga! Lumuhod ka at humingi ng tawad!', 'Behold the art of Fire-Breath! Kneel and beg forgiveness!', {}),
    cues: [flame(6000), { at: 0, sfx: 'ignite', gain: 0.6, vfx: { type: 'blaze', at: [760, 834, 330], dur: 6000, amount: 0.5 } }, { at: 600, sfx: 'step' }, { at: 1250, sfx: 'step' }],
  }, [{ yaw: 20, lens: 'low_angle_hero', on: A, size: 'waist', push: 0.12 }]),
  // ---------------------------------------------------------------- 4. the hint
  // Daki is three strides from ending this himself, when he sees which way the flames are leaning.
  ...shoot({
    duration: 8200, score: 'reading', combat: true,
    cast: [
      f.body('L', 440, [], { z: 420, pose: 'crouch', expression: 'pain' }), f.body('R', 1150, [], { pose: 'loom', expression: 'smirk' }),
      actor('daki', -720, { z: 300, props: ['hammer'], pose: 'stance_low_guard', expression: 'angry', turn: 0.8, keys: [{ at: 0, pose: 'hammerUp', x: -520, z: 330, dur: 1100, ease: 'out', move: 'walk' }, { at: 1350, expression: 'shock' }, { at: 6100, expression: 'cold' }] }),
    ],
    cues: [
      { at: 300, sfx: 'step', gain: 0.8, shake: 'light' }, { at: 850, sfx: 'step', gain: 0.8, shake: 'light' }, { at: 1300, sfx: 'hum', gain: 0.35 },
      { at: 2100, sfx: 'heartbeat', gain: 0.8, vfx: [{ type: 'blaze', at: [760, 834, 330], dur: 6000, amount: 0.5 }, { type: 'siphon', at: 'kaelen.chest', to: [760, 700, 330], dur: 3500, amount: 0.8 }] }, { at: 3200, sfx: 'chain', gain: 0.35 }, { at: 4900, sfx: 'glint', gain: 0.5 }, { at: 6400, sfx: 'heartbeat', gain: 0.8 },
    ],
  }, [
    { yaw: 0, lens: 'low_angle_hero', on: 'daki', size: 'full', alone: true, dy: -90, push: 0.1 },
    { at: 2100, yaw: 58, lens: 'extreme_closeup', on: K, size: 'bust', alone: true, dx: 40, dy: 70, push: 0.16 },
    { at: 5600, yaw: -6, lens: 'extreme_closeup', on: 'daki', size: 'face', alone: true, push: 0.1, beat: { spatialAnchor: 'From the wrapped sword to the only man who has seen it wake' } },
  ]),
  // The hammer comes down to his side. It is the hardest thing he does all day.
  ...shoot({
    duration: 7600, ambience: 'dread',
    cast: [
      f.body('L', 440, [], { z: 420, pose: 'crouch', expression: 'pain' }), f.body('R', 1150, [], { pose: 'loom', expression: 'smirk' }),
      actor('lira', -900, { z: 360, pose: 'walk_stride', expression: 'shock', turn: 0.7, tremble: 1, keys: [{ at: 0, x: -790, dur: 600, move: 'walk' }, { at: 600, pose: 'rest', dur: 400 }, { at: 3300, look: 0.9, expression: 'neutral' }] }),
      actor('daki', -520, { z: 330, props: ['hammer'], pose: 'hammerUp', expression: 'cold', turn: 0.7, keys: [{ at: 500, pose: 'loom', dur: 1300, ease: 'inOut' }, { at: 1500, look: -0.5, dur: 500 }, { at: 3200, look: 0.9, dur: 500 }] }),
    ],
    line: say('a1e1_s04_daki_14', 'daki', 'forge', 'Under his breath, holding himself still. Fear and hope in the same sentence.', 'Sandali, anak. Tingnan mo ang espada niya. Gusto kong makita kung ano ang nasa kanya.', 'Wait, child. Look at his sword. I want to see what he has in him.', { at: 900 }),
    cues: [{ at: 1500, sfx: 'chain', gain: 0.4 }, { at: 4200, sfx: 'heartbeat', gain: 0.6 }],
  }, [{ yaw: 4, lens: 'medium_two_shot', on: ['daki', 'lira'], size: 'waist', alone: true, push: 0.12 }]),
  ...shoot({
    duration: 8200, 
    cast: [f.body('L', 440, [{ at: 1500, expression: 'cold' }], { z: 420, pose: 'crouch', expression: 'pain' }), f.body('R', 1150, [], { pose: 'loom', expression: 'smirk' })],
    line: say('a1e1_s04_kaelen_05', 'kaelen', 'whisper_mind', 'Breathing hard, but the mind is quiet. He is reading a piece of bad work.', 'Sobrang bagsik ng apoy niya. Siya na mismo ang nagpapahina sa sarili niyang bakal...', 'His fire flows too violently. He is weakening the very heart of his own steel...', { at: 350, style: 'thought' }),
    cues: [{ at: 0, sfx: 'heartbeat' }, { at: 1700, sfx: 'heartbeat', gain: 0.8 }],
  }, [{ yaw: 0, lens: 'extreme_closeup', on: K, size: 'bust', alone: true, push: 0.14 }]),
  // ---------------------------------------------------------------- 5. he fights back
  // His tongs are lying on his own anvil, where he left them this morning. The left hand finds them; the hammer never leaves the right.
  ...steady(kinetic({
    duration: 1250, backdrop: { tongs: true },
    cast: [f.body('L', 440, [{ at: 200, pose: 'reachLow', x: 332, dur: 680, ease: 'inOut', move: 'walk' }], { z: 380, pose: 'crouch', expression: 'cold' }), f.body('R', 1150, [], { pose: 'loom', expression: 'smirk' })],
    cues: [{ at: 900, sfx: 'chain', gain: 0.5 }],
  }), [{ yaw: 6, lens: 'medium_two_shot', on: [560, 420, 350], size: 'bust', push: 0.12 }]),
  ...steady(kinetic({
    duration: 1500, backdrop: { tongs: false },
    cast: [
      f.body('L', 332, [{ at: 60, pose: 'throwUp', x: 420, z: 90, dur: 620, ease: 'out', move: 'dash' }, { at: 1240, pose: 'throwOut', expression: 'shout', dur: 110, ease: 'strike', blow: true }], { props: ['bagaBack', 'hammer', 'tongs'], z: 380, pose: 'reachLow', expression: 'cold' }),
      f.body('R', 1150, [{ at: 200, x: 1100, dur: 900, move: 'walk' }], { pose: 'loom', expression: 'smirk' }),
    ],
    cues: [{ at: 60, sfx: 'glint', gain: 0.7 }, { at: 160, sfx: 'step' }, { at: 480, sfx: 'step' }, { at: 1240, sfx: 'whoosh' }],
  }), [{ yaw: 26, lens: 'dutch_combat', on: K, size: 'wide', dx: 130, dy: -70, rot: -5, push: 0.1 }]),
  // End over end across the room. Alab has to knock them down; they ring off the saber, hit the floor, and stay there.
  ...steady(kinetic({
    duration: 1500, backdrop: { tongs: false },
    cast: [
      f.body('L', 450, [{ at: 0, pose: 'stance_low_guard', dur: 340 }, { at: 700, x: 520, dur: 700, move: 'dash' }], { pose: 'throwOut', expression: 'shout' }),
      f.body('R', 1100, [{ at: 60, expression: 'shock' }, { at: 330, pose: 'strikeAcross', aim: { at: [880, 330], deg: 206, on: 0.7 }, dur: 90, ease: 'strike', blow: true, follow: 380 }, { at: 760, pose: 'recoil_skid', x: 1140, dur: 400, ease: 'out', move: 'skid' }], { pose: 'loom', expression: 'smirk' }),
    ],
    cues: [
      { at: 0, sfx: 'whoosh', vfx: { type: 'thrown', at: [620, 330], to: [880, 330], dur: 420 } },
      { at: 420, sfx: ['clash', 'toll'], hitStop: 90, shake: 'heavy', kick: { angle: 0, power: 0.4 }, vfx: [{ type: 'sparks', at: [880, 330], amount: 1.4 }, { type: 'flare', at: [880, 330], dur: 240, amount: 0.5 }], scar: { type: 'tongs', at: [860, -70], from: [880, 330] } },
      { at: 980, sfx: 'chain', gain: 0.9 }, { at: 1210, sfx: 'chain', gain: 0.5 },
    ],
  }), [{ yaw: 2, lens: 'whip_pan_dash', on: BOTH, size: 'full', dx: 60, push: 0.05 }], true),
  // The iron rings and goes quiet. For the first time he looks at the boy properly.
  ...shoot({
    duration: 5200, ambience: 'silence', score: null, backdrop: { tongs: false },
    cast: [f.body('L', 520, [], { expression: 'cold' }), f.body('R', 1140, [{ at: 1500, pose: 'loom', expression: 'smirk', dur: 900 }], { pose: 'recoil', expression: 'shock' })],
    
    cues: [flame(5200, 0.4), { at: 400, sfx: 'chain', gain: 0.4 }, { at: 4300, sfx: 'swell', gain: 0.6 }],
  }, [{ yaw: -20, lens: 'low_angle_hero', on: A, size: 'bust', alone: true, push: 0.12 }]),
  // Now it is the smith who does not stop. Down, up from under, below the answer, and in with the shoulder.
  ...exchange(f.flurry, {
    x: [520, 1140], dur: 4400, cues: [flame(4400, 0.45), { at: 2700, sfx: 'step' }, { at: 2950, sfx: 'whoosh' }], R: { expression: 'shock' },
    stage: { backdrop: { tongs: false } },
    blows: [
      { t: 560, by: 'L', cut: 'over', at: [800, 340], deg: -24, answer: 'block', drive: 10 },
      { t: 1120, by: 'L', cut: 'rise', at: [812, 430], answer: 'block', drive: 24 },
      { t: 1760, by: 'R', cut: 'across', at: [690, 300], answer: 'duck' },
      { t: 2260, by: 'L', with: 'shoulder', at: [930, 440], answer: 'hit', drive: 560, vfx: [{ type: 'dust', at: [1240, 840], amount: 1.1 }] },
      { t: 3600, by: 'R', cut: 'over', at: [880, 330], answer: 'block', weight: 'heavy', leap: 300, air: 760, drive: 0, sfx: ['anvil'] },
    ],
  }, [
    { yaw: 44, lens: 'over_shoulder_left', on: BOTH, size: 'full', push: 0.12 },
    { at: 780, yaw: 2, lens: 'medium_two_shot', on: BOTH, size: 'full', push: 0.08 },
    { at: 1500, yaw: -31, lens: 'over_shoulder_right', on: BOTH, size: 'full', push: 0.08 },
    { at: 2020, yaw: 6, lens: 'low_angle_hero', on: BOTH, size: 'wide', push: 0.06 },
    { at: 2780, yaw: -3, lens: 'wide_establishing', on: BOTH, size: 'vast', dy: -140, push: 0.1 },
    { at: 3500, yaw: -10, lens: 'low_angle_hero', on: BOTH, size: 'wide', push: 0.12 },
  ], true),
  // Neither gives. The whole room turns around them, and the steel begins to complain.
  ...steady(kinetic({
    duration: 3500, backdrop: { tongs: false },
    cast: [
      f.body('L', 620, [{ at: 0, x: 640, dur: 3000, ease: 'linear', aim: { at: [880, 330], deg: -48, on: 0.7 } }], { pose: 'weapon_lock_brace', tremble: 1.6 }),
      f.body('R', 1190, [{ at: 0, x: 1170, dur: 3000, ease: 'linear', aim: { at: [880, 330], deg: 218, on: 0.6 } }], { pose: 'weapon_lock_brace', tremble: 1.6 }),
    ],
    cues: [flame(3500), { at: 0, sfx: 'clash', shake: 'light', vfx: [{ type: 'grind', at: [880, 330], dur: 3500 }] }, { at: 400, sfx: 'crackle', tremor: { dur: 2900, power: 0.12 } }, { at: 1700, sfx: 'crackle', gain: 0.8 }, { at: 2650, sfx: 'glint' }],
  }), [
    { yaw: 0, lens: 'medium_two_shot', on: BOTH, size: 'full', sweep: [-38, 38], ease: 'inOut', push: 0.22 },
    { at: 2450, yaw: 0, lens: 'extreme_closeup', on: [880, 360, 0], size: 'bust', push: 0.16 },
  ]),
  // Alab tears loose in a rage: across, low, down. Kaelen turns the first, is over the second, and steps past the third.
  // The saber bites the floor. The hammer comes down on the flat of it, and he listens to it ring.
  ...exchange(f.flurry, {
    x: [640, 1170], dur: 4400, cues: [flame(4400, 0.45), { at: 680, vfx: { type: 'dust', at: [480, 840], amount: 1.1 } }, { at: 900, vfx: { type: 'dust', at: [320, 840], amount: 0.9 } }],
    stage: { backdrop: { tongs: false } },
    blows: [
      { t: 620, by: 'R', cut: 'across', at: [860, 380], answer: 'block', weight: 'heavy', drive: 330 },
      { t: 1800, by: 'R', cut: 'low', at: [400, 770], deg: 22, answer: 'hop', drive: 20, vfx: [{ type: 'dust', at: [370, 840], amount: 0.6 }] },
      { t: 2560, by: 'R', cut: 'over', at: [340, 752], deg: 46, answer: 'slip', drive: 40, sfx: ['bigHit'], vfx: [{ type: 'debris', at: [340, 836], amount: 0.8 }], scar: { type: 'slice', at: [340, 30], size: 0.8 } },
      { t: 3240, by: 'L', cut: 'over', at: [430, 560], deg: 20, answer: 'block', drive: 60, weight: 'heavy', sfx: ['anvil', 'toll', 'glint'] },
    ],
  }, [
    { yaw: -28, lens: 'wide_establishing', on: BOTH, size: 'wide', push: 0.05 },
    { at: 1360, yaw: 4, lens: 'worm_eye_cathedral', on: BOTH, size: 'wide', push: 0.06 },
    { at: 2220, yaw: 40, lens: 'over_shoulder_left', on: BOTH, size: 'full', push: 0.08 },
    { at: 2920, yaw: 0, lens: 'medium_two_shot', on: BOTH, size: 'full', push: 0.16 },
  ], true),
  eyeCut('kaelen', 'alab', {
    ...lens('manga_eye_cutin', 800, { view: 180, y: 360, zoom: 1.4 }),
    cast: [f.body('L', 140, []), f.body('R', 640, [], { pose: 'coil_anticipation' })],
  }, 1400),
  {
    duration: 6900, insert: { id: 'thermal-flaw' },
    line: say('a1e1_s04_kaelen_03', 'kaelen', 'whisper_mind', 'Time has slowed. Calm, precise, almost curious.', 'Sa bawat bakal, may isang tuldok kung saan nagtatagpo ang init at ang rupok!', 'In every blade there is one point where heat and weakness meet!', { at: 900, style: 'thought' }),
    cues: [{ at: 100, sfx: 'hum', gain: 0.5 }, { at: 900, sfx: 'glint', gain: 0.8 }, { at: 1700, sfx: 'heartbeat', gain: 0.8 }],
  },
  // ---------------------------------------------------------------- 6. the burning crown
  ...shoot(kinetic({
    backdrop: { tongs: false },
    duration: 5600, score: 'rise', room: 1, grade: 'crimson',
    cast: [f.body('L', 140, [{ at: 1200, expression: 'shock' }, { at: 3700, expression: 'cold' }], { expression: 'cold' }), f.body('R', 640, [{ at: 0, x: 1480, dur: 1000, move: 'walk' }, { at: 1000, pose: 'slashUp', dur: 620, ease: 'out', expression: 'shout' }], { eyeGlow: '#ff6a2a', expression: 'angry' })],
    line: say('a1e1_s04_alab_07', 'alab', 'forge', 'Full-throated killing shout, no control left.', 'Matikman mo ang bagsik ng Imperyo!', 'Taste the wrath of the Empire!', { at: 200 }),
    cues: [
      flame(5600, 1.6), { at: 0, sfx: 'swell' }, { at: 1100, sfx: ['ignite', 'roar', 'sting'], flash: 'ember', shake: 'cataclysm', vfx: [{ type: 'colossus', behind: true, hold: true, at: [1480, 850, 420], dur: 4500, amount: 2 }, { type: 'blaze', at: [1480, 838, 160], dur: 4500, amount: 0.7 }] },
      { at: 2600, sfx: 'rumble', tremor: { dur: 2800, power: 0.22 } }, { at: 4300, sfx: 'heartbeat' },
    ],
  }), [
    { yaw: -24, lens: 'low_angle_hero', on: A, size: 'waist', dy: -50, push: 0.06 },
    { at: 1060, yaw: 10, lens: 'worm_eye_cathedral', on: BOTH, size: 'vast', dy: -260, push: 0.08 },
    { at: 3500, yaw: 54, lens: 'over_shoulder_left', on: BOTH, size: 'full', dy: -120, push: 0.14 },
  ]),
  // ---------------------------------------------------------------- 7. the spark
  // No sound. No colour. The sword lets go of one blue thread of what it drank.
  ...shoot(kinetic({
    backdrop: { tongs: false },
    duration: 5700, ambience: 'silence', score: null, drain: 0.92, 
    cast: [f.body('L', 140, [{ at: 2500, x: 600, pose: 'dash_lean_blur', dur: 680, ease: 'out', move: 'dash' }, { at: 3260, pose: 'coil_anticipation', dur: 340, ease: 'out' }], { expression: 'cold' }), f.body('R', 1480, [], { pose: 'slashUp', expression: 'shout' })],
    cues: [
      { at: 0, vfx: { type: 'colossus', behind: true, hold: true, at: [1480, 850, 420], dur: 5700, amount: 2, since: 4500 } },
      { at: 300, sfx: 'hum', gain: 0.4, vfx: { type: 'bluevein', at: 'kaelen.chest', dur: 5400, amount: 1 } }, { at: 1400, sfx: 'heartbeat' },
      { at: 3080, sfx: ['step', 'shatter'], shake: 'heavy', kick: { angle: 90, power: 0.5 }, vfx: [{ type: 'kickup', at: [700, 850], amount: 1.5, angle: -40, color: '150,200,255' }, { type: 'debris', at: [700, 846], amount: 0.5 }], scar: { type: 'crater', at: [700, 0], size: 0.6 } },
      { at: 4300, sfx: 'heartbeat' }, { at: 5100, sfx: 'glint', gain: 0.5 },
    ],
  }), [
    { yaw: 44, lens: 'medium_two_shot', on: K, size: 'waist', alone: true, push: 0.14 },
    { at: 2300, yaw: 6, lens: 'macro_footwork', on: [650, 750, 0], size: 'bust', push: 0.06 },
    { at: 3900, yaw: 0, lens: 'extreme_closeup', on: K, size: 'eyes', alone: true, dx: -84, dy: 72, push: 0.1 },
  ]),
  // The crack, close enough to touch. One heartbeat.
  kinetic({ duration: 1100, cameraAngle: 'extreme_closeup', ambience: 'silence', score: null, insert: { id: 'thermal-flaw', skip: 1500 }, cues: [{ at: 0, sfx: ['heartbeat', 'swell'] }, { at: 600, sfx: 'glint', gain: 0.6 }] }),
  // The saber comes down, the hammer comes up to meet it, and only one of them was made well.
  ...shoot(kinetic({
    backdrop: { tongs: false },
    duration: 5200, score: 'rise', 
    cast: [
      f.body('R', 1480, [{ at: 520, x: 1150, dur: 370, move: 'dash' }, { at: 910, pose: 'strikeAcross', aim: { at: [850, 370], deg: 200, on: 0.42 }, dur: 90, ease: 'strike', blow: true }, { at: 1001, opacity: 0, dur: 1 }], { pose: 'slashUp', expression: 'shout' }),
      f.body('R', 1150, [{ at: 1001, opacity: 1, dur: 1 }, { at: 1160, pose: 'recoil_skid', x: 1260, dur: 700, ease: 'out', move: 'skid' }, { at: 3100, pose: 'kneel_exhausted', dur: 620, ease: 'inOut' }], { key: 'alabBroken', props: ['hilt'], pose: 'strikeAcross', expression: 'shock', opacity: 0 }),
      f.body('L', 600, [{ at: 0, pose: 'coil_anticipation', dur: 420, ease: 'out' }, { at: 900, pose: 'slash_followthrough', aim: { at: [850, 370], deg: -40, on: 0.8 }, dur: 100, ease: 'strike', blow: true, follow: 340 }, { at: 1700, pose: 'slash_followthrough', dur: 700, ease: 'inOut' }], { expression: 'shout', pose: 'coil_anticipation' }),
    ],
    cues: [
      { at: 0, vfx: [{ type: 'fire', at: 'alab.tip', dur: 990, amount: 1.4 }, { type: 'colossus', behind: true, at: [1480, 850, 420], dur: 1420, amount: 2, since: 9000 }, { type: 'bluevein', at: 'kaelen.chest', dur: 1100, amount: 1.1, since: 3000 }] },
      { at: 900, sfx: 'slash', vfx: { type: 'smear', at: 'kaelen.chest', blade: 'kaelen.tip', style: 'frost', angle: 0, sweep: 150, radius: 240, dur: 260 } },
      { at: 1000, sfx: ['clash', 'bigHit', 'shatter', 'anvil', 'sting'], flash: 'invert', hitStop: 125, shake: 'heavy', kick: { angle: -20, power: 1 }, vfx: [{ type: 'impact', at: [850, 370], angle: -20, amount: 0.7, dur: 95 }, { type: 'shards', at: [850, 370], amount: 1.4 }, { type: 'goldSparks', at: [850, 370], amount: 1.4 }, { type: 'ring', at: [850, 370], color: '120,190,255', amount: 1.2, dur: 700 }, { type: 'siphon', at: 'kaelen.chest', to: [1480, -260, 420], dur: 1700, amount: 1.3 }], scar: { type: 'shards', at: [930, 0], from: [850, 370], count: 20 } },
      { at: 1500, sfx: 'whoosh', gain: 0.8 }, { at: 2000, sfx: 'glass', gain: 0.5 }, { at: 3350, sfx: 'chain', gain: 0.35 },
    ],
  }), [
    { yaw: 46, lens: 'over_shoulder_left', on: BOTH, size: 'full', alone: true, push: 0.16 },
    { at: 780, yaw: 0, lens: 'medium_two_shot', on: BOTH, size: 'waist', alone: true, push: 0.06 },
    { at: 1420, yaw: -36, lens: 'low_angle_hero', on: BOTH, size: 'wide', push: 0.06 },
    { at: 2900, yaw: 12, lens: 'medium_two_shot', on: BOTH, size: 'full', push: 0.05 },
  ]),
  // ---------------------------------------------------------------- 8. after
  // Twenty pieces of an officer's pride, cooling on the floor. One blue ember, going out.
  ...shoot({
    backdrop: { tongs: false },
    duration: 7400, ambience: 'silence', score: null, light: { rim: '#ff9a4a', side: 1, brightness: 0.94 },
    cast: [f.body('L', 600, [{ at: 900, pose: 'idle_breathe', dur: 1100 }], { pose: 'slash_followthrough', expression: 'cold' }), f.body('R', 1260, [], { props: ['hilt'], pose: 'kneel_exhausted', expression: 'shock', tremble: 1.6 })],
    cues: [{ at: 300, sfx: 'crackle' }, { at: 1200, sfx: 'glint', gain: 0.35, vfx: { type: 'ashBurst', at: [930, 640], amount: 0.5 } }, { at: 2400, sfx: 'crackle', gain: 0.6 }, { at: 4500, sfx: 'hum', gain: 0.3, vfx: { type: 'flare', at: 'kaelen.chest', color: '110,180,255', amount: 0.25, dur: 2200 } }, { at: 6300, sfx: 'quench', gain: 0.35 }],
  }, [
    { yaw: -20, lens: 'high_angle_overlook', on: BOTH, size: 'wide', push: 0.04 },
    { at: 4300, yaw: 54, lens: 'extreme_closeup', on: K, size: 'bust', dy: 60, push: 0.1 },
  ]),
]);
moves.atLeast(18);

/** All of it happens in the empty end of the hall, while the light goes out of the arches. */
const whole = duel.reduce((a, b) => a + (b.duration ?? 0), 0);
let gone = 0;
export const alabDuel = duel.map((b): Beat => {
  const dusk = 0.1 + 0.86 * Math.min(1, gone / whole); gone += b.duration ?? 0;
  return { ambient: ['ash', 'embers'], ...b, backdrop: { tongs: true, ...b.backdrop, anvilAt: [-350, -330], down: 1350, dusk } };
});
