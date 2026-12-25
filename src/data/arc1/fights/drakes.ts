import type { Beat, CastMember, Cue } from '../../../types/episode';
import { impactFrame, smear, strike } from '../../../engine/SakugaCombatEngine';
import { eyeCut, footwork, kinetic } from '../../combat';
import { actor, deep, lens, say, shoulder } from '../../shots';
import { precisionFight } from '../../../engine/PrecisionFight';

/**
 * THE HUNT IN THE QUARTZ MINE
 * Phase 1: dark, teeth, and two people in each other's way.
 * Phase 2: her fire dies on their iron, and he goes back for her.
 * Phase 3: she takes the heat, he takes the sound. One kill, two blades.
 * The drakes weigh as much as an ore cart each: every landing breaks the floor.
 */
const ALYA = { as: { tl: '"Alya"', en: '"Alya"' } };
const DARK = { light: { rim: '#7fd0ff', side: -1, brightness: 0.84 } } as const satisfies Partial<Beat>;
const FIRELIT = { light: { rim: '#ff7a3c', side: 1, brightness: 1 } } as const satisfies Partial<Beat>;
const kaelen = (x: number, rest: Partial<CastMember> = {}) => actor('kaelen', x, { props: ['baga'], expression: 'angry', turn: 0.8, ...rest });
const tala = (x: number, rest: Partial<CastMember> = {}) => actor('tala', x, { props: ['chakram', 'chakramA'], expression: 'angry', turn: 0.8, ...rest });
/** `drake` hunts from screen-right, `drakeB` from screen-left. The jaws are some 330 px ahead of `x`. */
const right = (x: number, rest: Partial<CastMember> = {}) => actor('drake', x, { beast: 'stalk', turn: -0.8, scale: 0.74, ...rest });
const left = (x: number, rest: Partial<CastMember> = {}) => actor('drakeB', x, { beast: 'stalk', turn: 0.8, scale: 0.74, ...rest });
const click = (at: number, who: 'drake' | 'drakeB', amount = 0.7): Cue => ({ at, sfx: 'click', vfx: { type: 'ring', at: `${who}.head`, amount, color: who === 'drake' ? '143,230,255' : '255,138,74', dur: 900 } });

const rescue = strike({
  at: 1080, where: [860, 440], angle: 6, style: 'frost', x: 640, pivot: [640, 440], radius: 300, sweep: 200,
  poses: { coil: 'coil_anticipation', land: 'strikeAcross', settle: 'stance_low_guard' }, sfx: ['frost'], vfx: [{ type: 'frostMist', at: [860, 780], dur: 700 }], scar: { type: 'frost', at: [880, 40], size: 1.2 },
});
const turned = strike({
  at: 620, where: [560, 430], angle: 176, style: 'frost', pivot: [780, 440], radius: 320, sweep: 205,
  poses: { coil: 'slashUp', land: 'slashAcross', settle: 'stance_low_guard' }, sfx: ['frost'], scar: { type: 'frost', at: [520, 60], size: 0.9 },
});

const moves = precisionFight('Kaelen and Tala vs. the twin Cave-Drakes');
export const drakeHunt = moves([
  {
    // One of them is on the floor. The other never was.
    duration: 3800, ambience: 'silence', light: { rim: '#7fd0ff', side: -1, brightness: 0.5 },
    ...lens('wide_establishing', 860, { view: -8, sweep: [-8, 6], y: 470, zoom: 1.12, to: { x: 780, zoom: 1.03 }, ease: 'inOut' }),
    cast: [
      actor('drake', 1420, { beast: 'stalk', silhouette: true, turn: -0.8, ...deep('wide_establishing', 0.7), opacity: 0, keys: [{ at: 700, opacity: 1, dur: 600 }, { at: 700, x: 1110, dur: 3000, ease: 'linear' }] }),
      actor('drakeB', 90, { beast: 'wall_crawl', silhouette: true, turn: 0.8, tilt: 90, y: 760, scale: 0.5, opacity: 0, keys: [{ at: 1500, opacity: 1, dur: 600 }, { at: 1500, y: 430, dur: 2300, ease: 'linear' }] }),
    ],
    cues: [{ at: 100, sfx: 'rumble', gain: 0.7, tremor: { dur: 3400, power: 0.16 } }, { at: 900, sfx: 'step', shake: 0.15 }, click(1500, 'drake'), { at: 2100, sfx: 'step', shake: 0.2, vfx: { type: 'debris', at: [120, 560], amount: 0.4 } }, click(2900, 'drakeB'), { at: 3300, sfx: 'step', shake: 0.2 }],
  },
  {
    duration: 4600, ...DARK, ambience: 'silence',
    ...lens('low_angle_hero', 900, { view: 20, sweep: [-6, 8], y: 520, zoom: 1.2, to: { x: 860, zoom: 1.34 }, ease: 'inOut' }),
    cast: [right(1090, { beast: 'listen', scale: 0.82, keys: [{ at: 1500, beast: 'stalk', x: 1020, dur: 900 }, { at: 2700, beast: 'listen', dur: 400 }] }), shoulder('kaelen', 'left', { props: ['bagaBack'] })],
    line: say('a1e2_s03_tala_03', 'tala', 'cavern', 'Barely voiced. Do not let the thing hear you.', 'Huwag kayong gagalaw. Bulag sila. Tunog at init ang nagsisilbi nilang mata.', 'Don\'t move. They are blind. Sound and heat are their eyes.', { ...ALYA, at: 300 }),
    cues: [click(500, 'drake'), { at: 1700, sfx: 'step', shake: 0.25, vfx: { type: 'kickup', at: 'drake.hand', amount: 1 } }, click(3000, 'drake', 1.1), { at: 3900, sfx: 'drip', gain: 1.2 }],
  },
  // ------------------------------------------------------------- phase 1 ---
  kinetic({ duration: 1500, cameraAngle: 'z_depth_rush', insert: { id: 'drake-maw' }, cues: [{ at: 0, sfx: 'click' }, { at: 520, sfx: 'roar', shake: 'heavy', vfx: { type: 'speedlines', dur: 900, color: '160,220,230' } }, { at: 980, sfx: 'clash', shake: 'cataclysm', flash: 'invert' }] }),
  // Both paws come down on the flat of the blade. His knees fold; the floor does not hold.
  kinetic({
    duration: 2000, ...DARK, ...lens('clash_lock_closeup', 660, { view: 30, sweep: [-16, 12], y: 450, zoom: 1.42, rot: -5, to: { x: 700, y: 470, zoom: 1.24, rot: 2 }, dur: 900, ease: 'out' }),
    cast: [
      right(1070, { beast: 'rear_up', scale: 0.86, keys: [{ at: 40, x: 985, dur: 130, ease: 'snap' }, { at: 760, x: 945, dur: 1100, ease: 'linear' }] }),
      kaelen(600, { pose: 'slashUp', tremble: 2.6, keys: [{ at: 60, pose: 'weapon_lock_brace', dur: 90, ease: 'linear' }, { at: 260, x: 560, dur: 420, ease: 'out', move: 'skid' }, { at: 900, x: 530, dur: 1000, move: 'skid' }] }),
    ],
    cues: [
      impactFrame(160, [690, 430], 172, 'heavy', { scar: [{ type: 'crater', at: [600, 10], size: 1.2 }, { type: 'crater', at: [960, 40], size: 0.9 }] }),
      { at: 260, vfx: [{ type: 'grind', at: [690, 430], dur: 1500 }, { type: 'dust', at: [560, 845], amount: 1.2 }] }, { at: 700, sfx: 'crackle', tremor: { dur: 1200, power: 0.3 } }, { at: 1050, sfx: 'roar' },
    ],
  }),
  kinetic({
    duration: 1600, ...DARK, ...lens('extreme_closeup', 700, { view: -40, y: 420, zoom: 1.7 }),
    cast: [actor('lira', 700, { pose: 'point', expression: 'shout', turn: -0.6, tremble: 1.5 })],
    line: say('a1e2_s03_lira_02', 'lira', 'cavern', 'A shriek of warning, no time for fear.', 'Kuya, sa likod mo!', 'Brother, behind you!', { at: 100 }),
    cues: [click(0, 'drakeB')],
  }),
  // The second drake comes off the wall in one spring. He lets the first one go and turns under it.
  kinetic({
    duration: 1900, ...DARK, ...lens('dutch_combat', 640, { view: -24, sweep: [-18, 12], y: 440, zoom: 1.1, rot: -9, to: { x: 640, zoom: 1.16, rot: 5 }, dur: 900 }),
    cast: [
      left(70, { beast: 'haunch_coil', keys: [{ at: 130, beast: 'pounce', x: 330, dur: 480, leap: 190, ease: 'linear' }, { at: 640, beast: 'reel', x: 230, dur: 420, ease: 'out' }, { at: 1300, beast: 'stalk', dur: 500 }] }),
      kaelen(850, { turn: -0.8, pose: 'evadeR', keys: turned.keys }),
    ],
    cues: [{ at: 100, sfx: 'roar', gain: 0.8 }, { at: 150, sfx: 'whoosh' }, ...turned.cues, { at: 1100, sfx: 'step', shake: 'light' }],
  }),
  kinetic({
    duration: 1900, ...FIRELIT, ...lens('low_angle_hero', 900, { view: 60, sweep: [10, -8], y: 400, zoom: 1.3, rot: -3, to: { zoom: 1.5, rot: 1 }, dur: 900, ease: 'out' }),
    cast: [tala(900, { turn: -0.6, eyeGlow: '#ff3a48', pose: 'guard', keys: [{ at: 700, pose: 'coil_anticipation', dur: 260 }] })],
    line: say('a1e2_s03_tala_06', 'tala', 'cavern', 'Impatient order. She has always fought alone.', 'Umalis ka sa daan ko! Ako na ang bahala rito!', 'Get out of my way! I will handle this!', { ...ALYA, at: 150 }),
    cues: [{ at: 700, sfx: 'ignite', vfx: [{ type: 'fire', at: 'tala.hand', dur: 2600, amount: 1 }, { type: 'fire', at: 'tala.handB', dur: 2600, amount: 1 }] }],
  }),
  // It springs again, and he is already under it: the belly has no plates.
  kinetic({
    duration: 1150, ...DARK, ...lens('whip_pan_dash', 760, { view: -50, sweep: [14, -8], y: 460, zoom: 1.12, rot: -5, to: { x: 640, rot: 3 }, dur: 360, ease: 'burst' }),
    cast: [
      left(200, { beast: 'haunch_coil', keys: [{ at: 110, beast: 'pounce', x: 900, dur: 620, leap: 260, ease: 'linear' }, { at: 740, beast: 'reel', x: 1010, dur: 360, ease: 'burst' }] }),
      kaelen(900, { turn: -0.8, pose: 'stance_low_guard', keys: [{ at: 60, pose: 'slide', x: 560, dur: 420, ease: 'burst', move: 'skid' }, { at: 320, pose: 'coil_anticipation', dur: 110, ease: 'burst' }, { at: 430, pose: 'slashUp', dur: 70, ease: 'strike' }, { at: 700, pose: 'stance_low_guard', dur: 240, ease: 'over' }] }),
    ],
    cues: [{ at: 60, sfx: ['whoosh', 'roar'], vfx: { type: 'speedlines', dur: 260, color: '170,220,240' } }, smear(430, 'kaelen.chest', -80, 'frost', { sweep: -190 }), impactFrame(500, [600, 330], -80, 'heavy', { sfx: ['frost'], vfx: [{ type: 'frostMist', at: [600, 420], dur: 500 }], scar: { type: 'slice', at: [600, 30], size: 0.9 } })],
  }),
  // Two ribbons of fire, crossed on its spine.
  kinetic({
    duration: 1500, ...FIRELIT, ...lens('whip_pan_dash', 640, { view: 36, sweep: [-12, 10], y: 430, zoom: 1.14, rot: 3, to: { x: 860, zoom: 1.1, rot: -2 }, dur: 460, ease: 'snap' }),
    cast: [
      right(1180, { beast: 'rear_up', keys: [{ at: 900, beast: 'stalk', dur: 260 }] }),
      tala(420, { eyeGlow: '#ff3a48', pose: 'coil_anticipation', keys: [{ at: 180, x: 640, pose: 'dash_lean_blur', dur: 220, ease: 'out' }, { at: 400, pose: 'slash_followthrough', dur: 80, ease: 'linear' }, { at: 620, pose: 'midair_acrobatic', x: 720, dur: 260, leap: 130, move: 'hop' }, { at: 880, pose: 'strikeAcross', dur: 80, ease: 'linear' }] }),
    ],
    cues: [
      { at: 0, sfx: 'whoosh', vfx: { type: 'speedlines', dur: 320, color: '255,150,90' } },
      { ...smear(400, [720, 440], 14, 'crimson', { sweep: 200, radius: 400 }), sfx: ['slash', 'ignite'] }, { at: 470, sfx: 'bigHit', shake: 'light', vfx: { type: 'fire', at: [1090, 420], dur: 700, amount: 1.8 } },
      { ...smear(880, [800, 380], -18, 'crimson', { sweep: 215, radius: 420 }), sfx: ['slash', 'ignite'] }, { at: 960, sfx: 'bigHit', shake: 'heavy', vfx: { type: 'fire', at: [1110, 420], dur: 500, amount: 2.4 } },
    ],
  }),
  // The plates on its back drink the fire as if it had never been lit.
  {
    ...DARK, grade: 'cold', ambience: 'silence', ...lens('over_shoulder_left', 900, { view: 44, sweep: [0, 8], y: 430, zoom: 1.22, to: { zoom: 1.36 } }),
    cast: [right(1040, { beast: 'listen', scale: 0.8 }), tala(430, { expression: 'shock', turn: 0.75, pose: 'recoil_skid' })],
    line: say('a1e2_s03_tala_07', 'tala', 'cavern', 'Breath gone. No one has ever put out her fire.', 'Bakal-Patay... sa balat nila? Pinatay nito ang apoy ko.', 'Null-Iron... in their hide? It killed my fire.', { ...ALYA, at: 850 }),
    cues: [{ at: 0, vfx: { type: 'fire', at: [1040, 430], dur: 340, amount: 2.4 } }, { at: 330, sfx: ['quench', 'freeze'], flash: 'invert', hitStop: 90, vfx: [{ type: 'shadowSparks', at: [1040, 420], amount: 2.2 }, { type: 'ring', at: [1040, 420], amount: 0.8, color: '118,72,190' }, { type: 'ashBurst', at: 'tala.hand', amount: 0.9 }] }, { at: 900, sfx: 'heartbeat' }, click(2600, 'drake', 1)],
  },
  // It heard her breathe in.
  kinetic({
    duration: 1700, ...DARK, ...lens('z_depth_rush', 760, { view: 12, sweep: [8, -8], y: 450, rot: -5, zoom: 1.12, to: { x: 660, y: 470, zoom: 1.24, rot: 3 }, dur: 520, ease: 'snap' }),
    cast: [
      right(1290, { beast: 'haunch_coil', keys: [{ at: 130, beast: 'pounce', x: 960, dur: 330, leap: 90, ease: 'linear' }, { at: 520, beast: 'bite_snap', dur: 110, ease: 'linear' }, { at: 900, beast: 'stalk', x: 890, dur: 700 }] }),
      tala(620, { pose: 'recoil', expression: 'shock', props: ['chakramA'], keys: [{ at: 460, pose: 'recoilL', expression: 'pain', dur: 80, ease: 'linear' }, { at: 480, x: 330, dur: 480, ease: 'out', move: 'skid' }, { at: 960, pose: 'kneel_exhausted', dur: 300 }] }),
    ],
    cues: [{ at: 120, sfx: ['whoosh', 'roar'] }, { ...impactFrame(460, [650, 470], 180, 'heavy', { sfx: ['punch', 'chain'], vfx: [{ type: 'goldSparks', at: [650, 470], amount: 0.8 }], scar: { type: 'crater', at: [420, 30], size: 0.8 } }) }],
  }),
  // ------------------------------------------------------------- phase 2 ---
  footwork('kaelen', 1050, { cameraAngle: 'macro_footwork' }),
  // Unang Anyo: a hand in her collar, his shoulder in her place, and the blade already turning.
  kinetic({
    duration: 2300, ...DARK, ...lens('low_angle_hero', 600, { view: -30, sweep: [-20, 10], y: 430, zoom: 1.3, rot: -4, to: { x: 720, zoom: 1.14, rot: 2 }, dur: 1100, ease: 'out' }),
    cast: [
      tala(460, { pose: 'kneel_exhausted', props: ['chakramA'], expression: 'shock', keys: [{ at: 260, x: 290, pose: 'recoil_skid', dur: 380, ease: 'out', move: 'skid' }] }),
      kaelen(230, { pose: 'dash_lean_blur', expression: 'shout', eyeGlow: '#a9dcff', keys: [{ at: 40, x: 520, dur: 260, ease: 'snap', move: 'dash' }, { at: 420, pose: 'weapon_lock_brace', dur: 90, ease: 'linear' }, ...rescue.keys] }),
      right(1090, { beast: 'pounce', keys: [{ at: 60, x: 950, dur: 380, leap: 60, ease: 'linear' }, { at: 480, beast: 'claw_slam', dur: 120 }, { at: 1090, beast: 'reel', x: 1130, dur: 460, ease: 'out' }] }),
    ],
    line: say('a1e2_s03_kaelen_03', 'kaelen', 'cavern', 'Low, between clenched teeth, naming the form as his father taught it.', 'Unang Anyo... Bantay-Araw!', 'First Form... Sun-Warden!', { at: 420 }),
    cues: [
      { at: 40, sfx: 'whoosh', vfx: { type: 'speedlines', dur: 320 } },
      { at: 500, sfx: ['clash', 'toll'], hitStop: 80, shake: 'heavy', vfx: [{ type: 'sparks', at: [690, 430], amount: 1.6 }, { type: 'ring', at: [690, 430], amount: 1, color: '169,220,255' }], scar: { type: 'crater', at: [560, 10], size: 0.8 } },
      ...rescue.cues,
    ],
  }),
  {
    ...DARK, ...lens('extreme_closeup', 460, { view: -96, y: 300, zoom: 1.9 }),
    cast: [tala(460, { expression: 'shock', turn: 0.7 })],
    line: say('a1e2_s03_tala_08', 'tala', 'cavern', 'To herself, stunned. That footwork is taught in one place in the world.', 'Ang tindig na ’yan... sa mga bantay ng palasyo lang itinuturo ’yan.', 'That stance... it is taught only to the palace guard.', { ...ALYA, at: 250 }),
    cues: [{ at: 0, sfx: 'heartbeat' }, { at: 1800, sfx: 'click' }],
  },
  // Back to back while the blind things circle and listen.
  kinetic({
    duration: 3400, ...DARK, ambience: 'silence', ...lens('high_angle_overlook', 800, { sweep: [-50, 50], y: 480, zoom: 1.02, to: { zoom: 1.2 }, ease: 'inOut' }),
    cast: [
      left(330, { ...deep('high_angle_overlook', 0.72), scale: 0.52, keys: [{ at: 0, x: 560, dur: 3300, ease: 'linear' }, { at: 1300, beast: 'listen', dur: 300 }] }),
      kaelen(735, { turn: -0.85, expression: 'cold', pose: 'stance_low_guard' }),
      tala(875, { expression: 'cold', pose: 'stance_low_guard' }),
      right(1270, { scale: 0.6, y: 900, keys: [{ at: 0, x: 1090, dur: 3300, ease: 'linear' }, { at: 300, beast: 'listen', dur: 300 }, { at: 1500, beast: 'stalk', dur: 300 }] }),
    ],
    cues: [click(300, 'drake'), { at: 900, sfx: 'heartbeat' }, click(1300, 'drakeB'), { at: 1900, sfx: 'heartbeat' }, click(2500, 'drake', 1)],
  }),
  {
    ...DARK, ...lens('medium_two_shot', 800, { view: 150, sweep: [-6, 6] }),
    cast: [kaelen(700, { pose: 'stance_low_guard', expression: 'cold', turn: 0.7 }), tala(910, { pose: 'guard', expression: 'neutral', turn: -0.6 })],
    line: say('a1e2_s03_kaelen_02', 'kaelen', 'cavern', 'A smith seeing two pieces that fit. Fast, sure, a glint of play.', 'Kung gayon, bigyan natin sila ng makikita. Sa ’yo ang init. Sa akin ang tunog.', 'Then let us give them something to see. You take the heat. I\'ll take the sound.'),
    cues: [{ at: 200, sfx: 'glint', gain: 0.5 }],
  },
  {
    ...DARK, ...lens('extreme_closeup', 900, { view: 70, y: 275, zoom: 2.1, rot: 1 }), cast: [tala(900, { expression: 'smirk', turn: -0.6 })],
    line: say('a1e2_s03_tala_09', 'tala', 'cavern', 'Dry, almost smiling. The first time she has trusted anyone in months.', 'Huwag mo akong bibiguin, panday.', 'Do not fail me, smith.', { ...ALYA, at: 200 }),
  },
  // ------------------------------------------------------------- phase 3 ---
  // A smith's note, struck into the rail. Every blind head swings to it.
  kinetic({
    duration: 2000, ...DARK, ...lens('dutch_combat', 760, { view: -14, sweep: [8, -8], y: 460, zoom: 1.14, rot: 7, to: { zoom: 1.24, rot: -3 }, dur: 900, ease: 'snap' }),
    cast: [
      left(150, { ...deep('dutch_combat', 0.86), scale: 0.6, beast: 'stalk', keys: [{ at: 800, beast: 'listen', dur: 160, ease: 'snap' }] }),
      kaelen(760, { pose: 'hammerUp', keys: [{ at: 560, pose: 'hammerDown', dur: 130, ease: 'linear' }] }),
      right(1420, { ...deep('dutch_combat', 0.86), scale: 0.6, beast: 'stalk', keys: [{ at: 860, beast: 'listen', dur: 160, ease: 'snap' }] }),
    ],
    cues: [
      { at: 700, sfx: ['toll', 'anvil'], flash: 'invert', hitStop: 90, shake: 'heavy', vfx: [{ type: 'sparks', at: 'kaelen.tip', amount: 1.2 }, { type: 'ring', at: 'kaelen.tip', color: '160,230,255', amount: 1.8, dur: 1000 }], scar: { type: 'crater', at: [700, 0], size: 0.7 } },
      { at: 1100, sfx: 'toll', gain: 0.6, vfx: { type: 'ring', at: 'kaelen.tip', color: '160,230,255', amount: 2.4, dur: 900 } },
    ],
  }),
  // Up the wall, and then the wall runs out, and she keeps going.
  kinetic({
    duration: 2500, ...FIRELIT, ...lens('worm_eye_cathedral', 620, { view: -20, sweep: [-14, 14], y: 470, zoom: 1.06, rot: 9, to: { x: 900, y: 400, zoom: 1, rot: -7 }, ease: 'inOut' }),
    cast: [tala(150, {
      pose: 'dash_lean_blur', eyeGlow: '#ff3a48', expression: 'shout', scale: 0.8, tilt: 90, y: 800, turn: -0.8,
      keys: [{ at: 0, y: 330, dur: 640, ease: 'linear', move: 'dash' }, { at: 640, x: 420, y: 120, tilt: 180, dur: 260, ease: 'linear' }, { at: 900, x: 1050, dur: 1300, ease: 'linear', move: 'dash' }, { at: 2060, pose: 'coil_anticipation', dur: 220 }],
    })],
    line: say('a1e2_s03_tala_04', 'tala', 'cavern', 'A taunt thrown like a blade. Enjoying herself.', 'Dito, halimaw! Dito ang araw!', 'Here, beast! The sun is here!', { ...ALYA, at: 250 }),
    cues: [
      ...[60, 260, 460, 700, 960, 1180, 1400, 1620, 1840].map((at): Cue => ({ at, sfx: 'step', gain: 0.8, vfx: { type: 'debris', at: 'tala.feet', amount: 0.35 } })),
      { at: 200, vfx: [{ type: 'trail', at: 'tala.hand', style: 'crimson', dur: 2100 }, { type: 'trail', at: 'tala.handB', style: 'crimson', dur: 2100 }] },
      { at: 2060, sfx: ['ignite', 'flare'], shake: 'light', vfx: { type: 'goldSparks', at: 'tala.hand', amount: 1.2 } },
    ],
  }),
  // She is the sun on the ceiling. He is the shadow under it.
  kinetic({
    duration: 2700, ...FIRELIT, grade: 'crimson', ...lens('wide_establishing', 800, { view: 10, sweep: [-10, 16], y: 450, zoom: 1.04, to: { x: 860, y: 480, zoom: 1.16 }, ease: 'inOut' }),
    cast: [
      left(330, { beast: 'rear_up', ...deep('wide_establishing', 0.86), scale: 0.56, keys: [{ at: 500, beast: 'gape', dur: 300 }, { at: 1700, beast: 'reel', dur: 400 }] }),
      right(1330, { beast: 'rear_up', ...deep('wide_establishing', 0.86), scale: 0.56, keys: [{ at: 700, beast: 'gape', dur: 300 }, { at: 1800, beast: 'reel', dur: 400 }] }),
      tala(1010, { tilt: 180, y: 60, scale: 0.66, turn: -0.8, pose: 'sing', expression: 'shout', eyeGlow: '#ff3a48' }),
      ...[3, 2, 1, 0].map((i) => kaelen(150 - i * 95, { key: i ? `kaelenGhost${i}` : undefined, ...deep('wide_establishing', 0.88), pose: 'slide', expression: 'cold', silhouette: true, eyeGlow: '#ffb52e', opacity: i ? 0.42 - i * 0.09 : 1, keys: [{ at: 500 + i * 60, x: 880 - i * 40, dur: 1900, ease: 'inOut', move: 'glide' }] })),
    ],
    cues: [
      { at: 0, sfx: ['ignite', 'bigHit'], flash: 'ember', shake: 'heavy', vfx: [{ type: 'firestorm', at: [800, 130], dur: 2700, amount: 1 }, { type: 'ring', at: [800, 130], amount: 1.8, color: '255,120,50' }] },
      { at: 500, sfx: ['roar', 'hum'], vfx: [{ type: 'drain', at: 'kaelen.tip', dur: 1900, amount: 1.8 }, { type: 'trail', at: 'kaelen.tip', style: 'eclipse', dur: 1900 }] }, { at: 1100, sfx: 'roar', gain: 0.6, vfx: { type: 'rocks', dur: 1400 } }, { at: 1800, sfx: 'heartbeat' },
    ],
  }),
  eyeCut('kaelen', 'tala', { ...DARK, cast: [kaelen(640, { pose: 'coil_anticipation' }), tala(980, { pose: 'coil_anticipation', turn: -0.8 })] }, 1100),
  kinetic({
    duration: 1900, cameraAngle: 'clash_lock_closeup', insert: { id: 'xcleave' },
    cues: [{ at: 60, sfx: ['slash', 'ignite'] }, { at: 380, sfx: ['slash', 'frost'] }, { at: 710, sfx: ['bigHit', 'shatter'], flash: 'invert', hitStop: 170, shake: 'cataclysm' }],
  }),
  // They were already dead. Now the floor finds out what they weigh.
  kinetic({
    duration: 3200, ...DARK, ...lens('low_angle_hero', 800, { sweep: [-12, 8], y: 440, zoom: 1.02, to: { zoom: 1.12 }, ease: 'out' }),
    cast: [
      left(270, { beast: 'reel', scale: 0.66, keys: [{ at: 380, beast: 'slain', dur: 420, leap: 20, ease: 'linear' }] }),
      right(1330, { beast: 'reel', scale: 0.66, keys: [{ at: 620, beast: 'slain', dur: 420, leap: 20, ease: 'linear' }] }),
      kaelen(690, { turn: 0.6, pose: 'slash_followthrough', expression: 'cold', keys: [{ at: 1500, pose: 'idle_breathe', dur: 800 }] }),
      tala(910, { turn: -0.6, pose: 'slash_followthrough', expression: 'cold', keys: [{ at: 1500, pose: 'idle_breathe', dur: 800 }] }),
    ],
    cues: [
      { at: 120, sfx: 'glint', gain: 0.5 }, { at: 800, sfx: 'bigHit', shake: 'heavy', scar: { type: 'crater', at: [270, 30], size: 1.4 } }, { at: 1040, sfx: 'bigHit', shake: 'heavy', scar: { type: 'crater', at: [1330, 30], size: 1.4 } },
      { at: 1700, vfx: [{ type: 'ashBurst', at: [270, 740], amount: 1.4 }, { type: 'ashBurst', at: [1330, 740], amount: 1.4 }] }, { at: 2300, sfx: 'crackle' },
    ],
  }),
]);
moves.atLeast(18);
