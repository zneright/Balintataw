import type { Beat, CastMember, Cue, VfxCue } from '../../../types/episode';
import { impactFrame, smear, strike } from '../../../engine/SakugaCombatEngine';
import { duel, eyeCut, kinetic } from '../../combat';
import { actor, deep, lens, say } from '../../shots';
import { precisionFight } from '../../../engine/PrecisionFight';

/**
 * THE SMITHY DUEL
 * Phase 1: his fire is loud, and the room pays for it.
 * Phase 2: the smith stops running and starts reading the steel.
 * Phase 3: one step inside the arc, one blow.
 * Everything that breaks here stays broken until the scene ends.
 */
const f = duel({ who: 'kaelen', props: ['hammer'], trail: 'steel' }, { who: 'alab', props: ['saber'], trail: 'fire' });
const flame = (dur: number): Cue => ({ at: 0, vfx: { type: 'fire', at: 'alab.tip', dur, amount: 1.6 } });
const oil = (dur: number, amount = 1.1): VfxCue => ({ type: 'blaze', at: [800, 834], dur, amount });
const HOT = { grade: 'crimson', light: { rim: '#ffb04a', side: 1, brightness: 1 } } as const satisfies Partial<Beat>;
const kaelen = (x: number, rest: Partial<CastMember> = {}) => actor('kaelen', x, { props: ['hammer'], expression: 'angry', turn: 0.85, ...rest });
const alab = (x: number, rest: Partial<CastMember> = {}) => actor('alab', x, { props: ['saber'], expression: 'shout', turn: -0.85, ...rest });

/** The last blow: hammer into the flaw. */
const final = strike({
  at: 420, where: [858, 392], angle: -6, weight: 'final', style: 'frost', pivot: [668, 420], radius: 300, sweep: 215, x: 706,
  poses: { coil: 'coil_anticipation', land: 'strikeAcross', settle: 'slash_followthrough' }, glint: 'kaelen.tip', sfx: ['shatter', 'anvil'],
  vfx: [{ type: 'shards', at: [858, 392], amount: 0.9 }, { type: 'goldSparks', at: [858, 392], amount: 1.4 }],
  scar: [{ type: 'shards', at: [900, 60], from: [858, 392], count: 20, size: 1.15 }, { type: 'crater', at: [760, 10], size: 1.05 }],
});

const moves = precisionFight('Kaelen vs. Alab');
export const alabDuel = moves([
  // ------------------------------------------------------------- phase 1 ---
  // He opens with two full sweeps. Kaelen goes under both.
  kinetic({
    duration: 1550, ...HOT, ...lens('whip_pan_dash', 640, { view: 20, sweep: [-14, 0], y: 470, zoom: 1.16, rot: 4, to: { x: 840, y: 455, zoom: 1.12, rot: -2 }, dur: 520, ease: 'snap' }),
    cast: [
      kaelen(600, { pose: 'stance_low_guard', keys: [{ at: 300, pose: 'crouch', x: 520, dur: 190, ease: 'snap', move: 'skid' }, { at: 900, pose: 'evadeL', x: 400, dur: 260, ease: 'out' }, { at: 1220, pose: 'stance_low_guard', dur: 260, ease: 'over' }] }),
      alab(1240, { pose: 'coil_anticipation', keys: [{ at: 140, x: 930, pose: 'dash_lean_blur', dur: 260, ease: 'out' }, { at: 410, pose: 'slash_followthrough', dur: 80, ease: 'linear' }, { at: 700, pose: 'slashUp', dur: 170, ease: 'out' }, { at: 960, x: 780, pose: 'sweepL', dur: 90, ease: 'linear', move: 'dash' }] }),
    ],
    cues: [
      flame(1550), { at: 0, sfx: 'whoosh', vfx: { type: 'speedlines', dur: 300, angle: -3, color: '255,190,120' } },
      { at: 260, sfx: 'glint', gain: 0.4, punch: { by: 0.05, dur: 190 } },
      { ...smear(410, [900, 440], 176, 'fire', { sweep: -205, radius: 350 }), sfx: ['slash', 'ignite'], shake: 'light' },
      { ...smear(960, [770, 560], 170, 'fire', { sweep: -170, radius: 360 }), sfx: ['slash', 'ignite'], kick: { angle: 180, power: 0.35 } },
      { at: 1020, sfx: 'crackle', vfx: { type: 'debris', at: [520, 838], amount: 0.5, color: '120,60,34' }, scar: { type: 'scorch', at: [540, 40], size: 0.8 } },
    ],
  }),
  // Steel against burning steel: the third one drives him through the floor.
  f.exchange({
    x: [520, 1010], dur: 1560, stage: { ...HOT, ...lens('dutch_combat', 760, { view: 60, sweep: [-34, 14], y: 430, zoom: 1.2, to: { x: 800, zoom: 1.32, rot: -6 }, dur: 1100 }) }, cues: [flame(1560)],
    blows: [{ at: 400, by: 'R', how: 'clash', swing: 'high' }, { at: 780, by: 'R', how: 'parry', swing: 'cross' }, { at: 1180, by: 'R', how: 'heavy', swing: 'high', drive: 150 }],
  }),
  // The heavy arc catches the quenching oil.
  kinetic({
    duration: 1850, ...HOT, ...lens('whip_pan_dash', 1000, { view: 110, sweep: [16, -12], y: 450, zoom: 1.24, rot: 3, to: { x: 720, y: 465, zoom: 1.04, rot: -2 }, dur: 760, ease: 'snap' }),
    cast: [
      kaelen(470, { pose: 'recoil_skid', expression: 'shock', turn: 0.85, keys: [{ at: 40, x: 400, dur: 380, ease: 'out', move: 'skid' }, { at: 640, pose: 'midair_acrobatic', x: 250, dur: 520, ease: 'linear', leap: 190, move: 'hop' }, { at: 1170, pose: 'recoil_skid', x: 200, dur: 340, ease: 'out', move: 'skid' }] }),
      alab(1120, { pose: 'coil_anticipation', keys: [{ at: 340, pose: 'sweepL', dur: 80, ease: 'linear' }] }),
    ],
    cues: [
      flame(1850), { at: 190, sfx: 'glint', gain: 0.5, punch: { by: 0.06, dur: 190 } }, { ...smear(340, [1080, 560], 176, 'fire', { sweep: -175, radius: 390 }), sfx: 'slash' },
      { at: 430, sfx: ['ignite', 'shatter'], flash: 'ember', shake: 'heavy', kick: { angle: 180, power: 0.8 }, vfx: [{ type: 'wave', at: [980, 834], angle: 180, dur: 900, amount: 1.6 }, { type: 'debris', at: [900, 826], amount: 0.8, color: '120,60,34' }], scar: [{ type: 'scorch', at: [900, 60], size: 1.3 }, { type: 'scorch', at: [560, 120], size: 1.1 }, { type: 'scorch', at: [260, 60], size: 0.9 }] },
      { at: 700, vfx: oil(1150) }, { at: 1180, sfx: 'step', shake: 'light' },
    ],
  }),
  {
    ...HOT, ...lens('low_angle_hero', 960, { view: 50, sweep: [-12, 12], y: 345, zoom: 1.24 }),
    cast: [alab(1000, { pose: 'loom', expression: 'smirk', eyeGlow: '#ff8a3c', keys: [{ at: 0, pose: 'walk_stride', x: 940, dur: 1500 }, { at: 1600, pose: 'jeer', dur: 500, ease: 'over' }] })],
    line: say('a1e1_s04_alab_06', 'alab', 'forge', 'Cruel delight, voice raised over the roar of the fire. Laughs through the last words.', 'Takbo, panday! Hanggang saan ka makakatakbo sa sarili mong pugon?', 'Run, smith! How far can you run inside your own furnace?'),
    cues: [flame(6000), { at: 0, sfx: 'ignite', gain: 0.6, vfx: oil(6000) }, { at: 700, sfx: 'step' }, { at: 1450, sfx: 'step' }],
  },
  // Under the anvil's horn: the iron takes the cut meant for his neck.
  kinetic({
    duration: 1500, ...HOT, backdrop: { anvil: true }, ...lens('whip_pan_dash', 600, { view: 180, sweep: [-16, 6], y: 450, zoom: 1.2, rot: -4, to: { x: 820, y: 440, zoom: 1.12, rot: 2 }, dur: 430, ease: 'snap' }),
    cast: [
      kaelen(300, { pose: 'dash_lean_blur', turn: 0.9, keys: [{ at: 40, x: 520, dur: 260, ease: 'linear' }, { at: 300, pose: 'slide', x: 700, dur: 420, ease: 'out', move: 'skid' }, { at: 980, pose: 'stance_low_guard', dur: 280, ease: 'over' }] }),
      alab(1240, { pose: 'slashUp', keys: [{ at: 240, x: 1110, dur: 240, move: 'dash' }, { at: 470, pose: 'slash_followthrough', dur: 80, ease: 'linear' }] }),
    ],
    cues: [
      flame(1500), { at: 0, sfx: 'whoosh', vfx: { type: 'speedlines', dur: 280, color: '255,200,140' } },
      { at: 320, sfx: 'glint', gain: 0.4, punch: { by: 0.05, dur: 190 } }, { ...smear(470, [1080, 470], 165, 'fire', { sweep: -190, radius: 330 }), sfx: 'slash' },
      impactFrame(555, [880, 578], 150, 'heavy', { sfx: ['anvil'], scar: false }),
      { at: 640, vfx: oil(860) },
    ],
  }),
  // Straight down the lens.
  kinetic({
    duration: 1050, ...HOT, ...lens('z_depth_rush', 800, { view: 90, y: 450, zoom: 1.04, rot: -3, to: { y: 170, zoom: 1.0, rot: 3 }, dur: 760, ease: 'whip' }),
    cast: [alab(800, { ...deep('z_depth_rush', 0.6), pose: 'coil_anticipation', turn: -0.35, eyeGlow: '#ff8a3c', keys: [{ at: 120, ...deep('z_depth_rush', 1.65), pose: 'dash_lean_blur', dur: 620, ease: 'whip' }, { at: 700, pose: 'slash_followthrough', dur: 80, ease: 'linear' }] })],
    cues: [
      flame(1050), { at: 120, sfx: ['whoosh', 'ignite'], vfx: { type: 'focuslines', at: [800, 380], dur: 700, color: '30,6,4' } }, { at: 260, sfx: 'step', shake: 'light' }, { at: 470, sfx: 'step', shake: 'light' },
      { ...smear(690, [800, 260], 170, 'fire', { sweep: -220, radius: 560 }), sfx: ['slash', 'ignite'], flash: 'ember', shake: 'heavy' },
    ],
  }),
  // ------------------------------------------------------------- phase 2 ---
  {
    ...HOT, ...lens('extreme_closeup', 640, { view: -120, y: 396, zoom: 2 }),
    cast: [kaelen(620, { pose: 'crouch', expression: 'pain', keys: [{ at: 1500, expression: 'cold' }] })],
    line: say('a1e1_s04_kaelen_05', 'kaelen', 'whisper_mind', 'Breathing hard, but the mind is quiet. He is reading a piece of bad work.', 'Malakas ang apoy niya. Pero ang bakal, umiiyak.', 'His fire is strong. But the steel is weeping.', { style: 'thought', at: 350 }),
    cues: [{ at: 0, sfx: 'heartbeat', vfx: oil(5200, 0.8) }, { at: 1700, sfx: 'heartbeat', gain: 0.8 }],
  },
  // Weight goes onto the back foot. The stone complains.
  kinetic({
    duration: 900, ...HOT, ...lens('macro_footwork', 610, { view: -60, sweep: [-24, 24], y: 748, zoom: 2.35 }),
    cast: [kaelen(610, { pose: 'idle_breathe', keys: [{ at: 160, pose: 'coil_anticipation', dur: 240, ease: 'out' }, { at: 560, pose: 'dash_lean_blur', x: 720, dur: 240, ease: 'out' }] })],
    cues: [
      { at: 0, vfx: oil(900, 0.6) },
      { at: 330, sfx: ['step', 'punch'], shake: 'light', kick: { angle: 90, power: 0.4 }, vfx: [{ type: 'kickup', at: [540, 850], amount: 1.5, angle: -140 }, { type: 'debris', at: [540, 846], amount: 0.35 }], scar: { type: 'crater', at: [540, 0], size: 0.42 } },
      { at: 570, sfx: 'whoosh', vfx: { type: 'kickup', at: [560, 850], amount: 1.6, angle: -160 } },
    ],
  }),
  // Off the rack, over the shoulder, end over end.
  kinetic({
    duration: 1150, ...HOT, ...lens('dutch_combat', 660, { view: 140, sweep: [26, -26], y: 420, zoom: 1.3, rot: -10, to: { x: 800, y: 415, zoom: 1.16, rot: 4 }, dur: 640, ease: 'out' }),
    cast: [
      kaelen(480, { pose: 'coil_anticipation', keys: [{ at: 480, pose: 'thrustR', expression: 'shout', dur: 90, ease: 'linear' }, { at: 600, pose: 'slash_followthrough', dur: 260, ease: 'over' }] }),
      alab(1130, { pose: 'slashUp', keys: [{ at: 60, x: 1010, dur: 900, ease: 'linear' }] }),
    ],
    cues: [flame(1150), { at: 120, sfx: 'chain', gain: 0.5 }, { at: 300, sfx: 'glint', gain: 0.4, punch: { by: 0.07, dur: 230 } }, { at: 560, sfx: 'whoosh', vfx: [{ type: 'speedlines', dur: 420 }, { type: 'slash', at: [740, 420], style: 'steel', angle: -8, dur: 300, amount: 0.45 }] }],
  }),
  kinetic({ duration: 1500, insert: { id: 'tongs' }, cues: [{ at: 0, sfx: 'whoosh' }, { at: 520, sfx: ['clash', 'glint'], flash: 'invert', hitStop: 90, shake: 'heavy', kick: { angle: 200, power: 0.8 } }, { at: 900, sfx: 'toll', gain: 0.45 }] }),
  // Hammer haft against the guard, faces close enough to burn.
  f.lock({
    dur: 1900, vfx: [oil(1900, 0.7), { type: 'fire', at: 'alab.tip', dur: 1900, amount: 1.4 }],
    stage: { ...HOT, ...lens('clash_lock_closeup', 800, { view: 180, sweep: [-50, 50], y: 330, zoom: 1.56, rot: -3, to: { zoom: 1.84, rot: 3 } }) },
  }),
  f.exchange({
    x: [560, 1000], whip: -1, dur: 1460, stage: { ...HOT, ...lens('dutch_combat', 790, { view: -60, sweep: [-28, 22], y: 430, zoom: 1.2, rot: -11, to: { zoom: 1.3, rot: 5 }, dur: 1200 }) },
    cues: [flame(1460), { at: 760, sfx: 'glint', vfx: { type: 'flare', at: 'alab.hand', dur: 420 } }],
    blows: [{ at: 360, by: 'R', how: 'clash', swing: 'cross' }, { at: 730, by: 'L', how: 'parry', swing: 'high' }, { at: 1110, by: 'R', how: 'miss', swing: 'low' }],
  }),
  eyeCut('alab', 'kaelen', {
    ...HOT, ...lens('manga_eye_cutin', 800, { view: 120, y: 360, zoom: 1.4 }),
    cast: [kaelen(560, { pose: 'stance_low_guard' }), alab(1040, { pose: 'coil_anticipation' })],
  }, 1250),
  {
    duration: 4700,
    insert: { id: 'thermal-flaw' },
    line: say('a1e1_s04_kaelen_03', 'kaelen', 'whisper_mind', 'Time has slowed. Calm, precise, almost curious.', 'Ayun. May lamat. Kasinnipis ng buhok, malapit sa puluhan.', 'There. A crack. Thin as a hair, close to the hilt.', { style: 'thought', at: 900 }),
    cues: [{ at: 100, sfx: 'hum', gain: 0.5 }, { at: 900, sfx: 'glint', gain: 0.8 }, { at: 1700, sfx: 'heartbeat', gain: 0.8 }],
  },
  // ------------------------------------------------------------- phase 3 ---
  kinetic({
    duration: 1900, ...HOT, ...lens('worm_eye_cathedral', 960, { view: 45, sweep: [-12, 12], y: 420, zoom: 1.12, rot: 4, to: { x: 880, zoom: 1.2, rot: -3 }, ease: 'out' }),
    cast: [alab(1180, { pose: 'slashUp', eyeGlow: '#ff6a2a', keys: [{ at: 620, x: 930, dur: 1150, ease: 'linear', move: 'walk' }] })],
    line: say('a1e1_s04_alab_07', 'alab', 'forge', 'Full-throated killing shout, no control left.', 'Maging abo ka na!', 'Be ash already!', { at: 200 }),
    cues: [flame(2600), { at: 0, sfx: 'ignite', shake: 'light', vfx: [oil(2600), { type: 'aura', at: 'alab.feet', dur: 1900, amount: 0.8, color: '255,110,40' }] }, { at: 1000, sfx: 'step', shake: 'light' }, { at: 1500, sfx: 'step', shake: 'light' }],
  }),
  // Inside the arc, not away from it: the heel plants and turns.
  kinetic({
    duration: 1150, ...HOT, ...lens('macro_footwork', 640, { view: -90, sweep: [18, -18], y: 752, zoom: 2.3, rot: -5, to: { x: 690, zoom: 2.5, rot: 4 }, dur: 700, ease: 'out' }),
    cast: [
      kaelen(470, { pose: 'dash_lean_blur', turn: 0.9, keys: [{ at: 0, x: 660, dur: 260, ease: 'out', move: 'dash' }, { at: 300, pose: 'stance_low_guard', turn: -0.2, dur: 170, ease: 'snap' }, { at: 520, pose: 'coil_anticipation', turn: 0.9, dur: 260, ease: 'over' }] }),
      alab(1010, { pose: 'slashUp', keys: [{ at: 200, x: 930, dur: 400, move: 'dash' }] }),
    ],
    cues: [
      { at: 0, sfx: 'whoosh', vfx: [oil(1150, 0.6), { type: 'speedlines', dur: 260 }] },
      { at: 260, sfx: ['step', 'shatter'], shake: 'heavy', hitStop: 60, kick: { angle: 80, power: 0.7 }, vfx: [{ type: 'kickup', at: [690, 850], amount: 2, angle: -40, color: '255,190,110' }, { type: 'debris', at: [680, 846], amount: 0.5 }], scar: { type: 'crater', at: [680, 0], size: 0.6 } },
      { at: 520, sfx: 'whoosh', gain: 0.7, vfx: [{ type: 'kickup', at: [600, 850], amount: 1.4, angle: 200 }, { type: 'slash', at: [690, 846], style: 'frost', angle: 0, dur: 380, amount: 0.3 }] },
    ],
  }),
  // The world slows until there is nothing in it but the flaw.
  kinetic({ duration: 1700, cameraAngle: 'extreme_closeup', ambience: 'silence', insert: { id: 'thermal-flaw', skip: 1500 }, cues: [{ at: 0, sfx: 'heartbeat' }, { at: 800, sfx: 'glint', gain: 0.6 }, { at: 1100, sfx: 'heartbeat' }] }),
  // The blow.
  kinetic({
    duration: 2900, ...HOT, ...lens('clash_lock_closeup', 760, { view: 180, sweep: [-24, 24], y: 400, zoom: 1.34, rot: -4, to: { x: 850, y: 420, zoom: 1.06, rot: 1 }, dur: 2300, ease: 'out' }),
    cast: [
      alab(990, { pose: 'slashAcross', keys: [{ at: 421, opacity: 0, dur: 1 }] }),
      alab(990, { key: 'alabBroken', props: ['hilt'], pose: 'slashAcross', expression: 'shock', opacity: 0, keys: [{ at: 421, opacity: 1, dur: 1 }, { at: 432, pose: 'recoil_skid', x: 1210, dur: 760, ease: 'out', move: 'skid' }, { at: 1500, pose: 'kneel_exhausted', dur: 520, ease: 'over' }] }),
      kaelen(640, { pose: 'stance_low_guard', expression: 'shout', eyeGlow: '#ffb52e', keys: final.keys }),
    ],
    cues: [
      { at: 0, sfx: 'heartbeat', vfx: [{ type: 'fire', at: 'alab.tip', dur: 415, amount: 1.4 }, oil(900, 0.7)] }, ...final.cues,
      { at: 540, vfx: { type: 'focuslines', at: [858, 392], dur: 760, color: '20,4,4' } },
      { at: 1100, sfx: 'glass', gain: 0.5 }, { at: 1600, sfx: 'chain', gain: 0.35 },
    ],
  }),
  // Twenty pieces of an officer's pride, cooling on the floor.
  {
    duration: 4200, ambience: 'silence', ...lens('high_angle_overlook', 820, { view: 150, y: 560, zoom: 1.02, to: { x: 860, y: 590, zoom: 1.12 }, ease: 'inOut' }), light: { rim: '#ff9a4a', side: 1, brightness: 0.94 },
    cast: [
      kaelen(690, { pose: 'slash_followthrough', expression: 'cold', keys: [{ at: 900, pose: 'idle_breathe', dur: 1100 }] }),
      actor('alab', 1210, { props: ['hilt'], pose: 'kneel_exhausted', expression: 'shock', turn: -0.7, tremble: 1.6 }),
    ],
    cues: [{ at: 300, sfx: 'crackle' }, { at: 1200, sfx: 'glint', gain: 0.35, vfx: { type: 'ashBurst', at: [860, 640], amount: 0.5 } }, { at: 2400, sfx: 'crackle', gain: 0.6 }],
  },
]);
moves.atLeast(16);
