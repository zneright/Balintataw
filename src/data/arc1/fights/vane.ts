import type { Beat, CastMember, Cue } from '../../../types/episode';
import { smear } from '../../../engine/SakugaCombatEngine';
import { duel, footwork, kinetic, standoff } from '../../combat';
import { actor, deep, lens, say } from '../../shots';
import { precisionFight } from '../../../engine/PrecisionFight';

/**
 * THE GENERAL OF THE DEAD FORGE
 * Dakila and Lira against Vane, in four phases. `titanClash` is ash against
 * iron, `beastAndKidlat` claw against light, `lungFailure` the stroke that
 * does not come down, and `lionsSacrifice` the price of the last one.
 */
const GOLD = '#ffcf6a';
const VIOLET = '#b46bff';
const DAKILA = { tl: 'Heneral Dakila', en: 'General Dakila' };
const SOLAR = { light: { rim: GOLD, side: -1, brightness: 1.02 }, ambient: ['motes', 'embers'] } as const satisfies Partial<Beat>;
const PLASMA = { light: { rim: '#bfe4ff', side: -1, brightness: 1.06 }, ambient: ['motes', 'embers'] } as const satisfies Partial<Beat>;
const HAMMERS: CastMember['props'] = ['general', 'solarHammer', 'solarHammerB'];
const AXES: CastMember['props'] = ['general', 'lightAxe', 'lightAxeB'];
const CLAW: CastMember['props'] = ['drakeArm', 'halberdB'];
const SHORN: CastMember['props'] = ['severed', 'halberdB'];
const daki = (x: number, rest: Partial<CastMember> = {}) => actor('daki', x, { props: HAMMERS, expression: 'angry', turn: 0.8, eyeGlow: '#ffd77a', ...rest });
const vane = (x: number, rest: Partial<CastMember> = {}) => actor('vane', x, { props: CLAW, graft: 0.45, expression: 'angry', turn: -0.8, y: 925, ...rest });
/** From the second phase on, the arm is bigger than the man. */
const beast = (x: number, rest: Partial<CastMember> = {}) => vane(x, { graft: 1.2, eyeGlow: VIOLET, ...rest });

const titans = duel({ who: 'daki', props: HAMMERS, trail: 'solar', hand: 'both', eyeGlow: '#ffd77a' }, { who: 'vane', props: CLAW, graft: 0.45, trail: 'soul', hand: 'B', y: 925 });
const claws = duel({ who: 'daki', props: HAMMERS, trail: 'solar', hand: 'both', eyeGlow: '#ffd77a' }, { who: 'vane', props: CLAW, graft: 1.2, trail: 'soul', hand: 'B', y: 925, eyeGlow: VIOLET });
const kidlat = duel({ who: 'daki', props: AXES, trail: 'plasma', eyeGlow: '#ffffff' }, { who: 'vane', props: CLAW, graft: 1.2, trail: 'soul', hand: 'B', y: 925, eyeGlow: VIOLET });
const crippled = duel({ who: 'daki', props: ['general', 'solarHammer'], trail: 'solar' }, { who: 'vane', props: SHORN, trail: 'soul', hand: 'B', y: 925 });
const ash = (dur: number, amount = 1.2): Cue => ({ at: 0, vfx: { type: 'solar', at: 'daki.feet', dur, amount } });
/** Pillars stay broken for the rest of the fight. */
const STUMP = { x: 690, breakAt: -6000, cutY: 440, tone: 'obsidian' } as const;
const STUMP_B = { x: 1010, breakAt: -6000, cutY: 330, tone: 'obsidian' } as const;

// ------------------------------------------------------------ Phase 1: Solar Ash against Null-Iron
const moves = precisionFight('Dakila and Lira vs. Vane');
export const titanClash = moves([
  // The first exchange is only weight: two men, three tonnes, one floor.
  titans.exchange({ x: [400, 1200], whip: 0, dur: 1650, stage: { ...SOLAR, ...lens('worm_eye_cathedral', 800, { view: -14, sweep: [-10, 8], zoom: 1.08, to: { zoom: 1.24 }, dur: 900, ease: 'snap' }) }, cues: [ash(1650), { at: 0, tremor: { dur: 700, power: 0.35 } }], blows: [{ at: 620, by: 'L', how: 'heavy', swing: 'high', sfx: 'anvil' }, { at: 1220, by: 'R', how: 'clash', swing: 'high' }] }),
  titans.exchange({ x: [520, 1080], whip: -1, dur: 1750, stage: { ...SOLAR, ...lens('dutch_combat', 800, { view: 42, sweep: [10, -12] }) }, cues: [ash(1750)], blows: [{ at: 380, by: 'R', how: 'miss', swing: 'low' }, { at: 820, by: 'L', how: 'parry', swing: 'cross' }, { at: 1280, by: 'L', how: 'heavy', swing: 'high', sfx: 'anvil' }] }),
  titans.lock({ dur: 1900, vfx: [{ type: 'goldSparks', at: [800, 400], amount: 1.2 }], stage: { ...SOLAR, ...lens('clash_lock_closeup', 800, { view: 24, sweep: [-14, 10], y: 330, zoom: 1.6 }) } }),
  // The iron drinks his fire.
  kinetic({
    duration: 1600, grade: 'cold', ...lens('over_shoulder_left', 820, { view: -36, y: 350, zoom: 1.4, rot: -3, to: { zoom: 1.56, rot: 1 }, dur: 900, ease: 'out' }),
    cast: [daki(600, { pose: 'parryR', tremble: 1.6, eyeGlow: undefined, keys: [{ at: 420, expression: 'pain' }] }), vane(1010, { pose: 'crossB', expression: 'smirk' })],
    cues: [ash(380), { at: 380, sfx: ['quench', 'freeze'], flash: 'invert', hitStop: 90, vfx: [{ type: 'shadowSparks', at: [790, 420], amount: 2 }, { type: 'ring', at: [790, 420], amount: 0.8, color: '118,72,190' }, { type: 'drain', at: [790, 420], dur: 800, amount: 1.4, color: '255,206,120' }] }],
  }),
  {
    grade: 'cold', ...lens('extreme_closeup', 940, { view: -20, y: 235, zoom: 1.9 }),
    cast: [vane(940, { pose: 'loom', expression: 'smirk', turn: -0.6 })],
    line: say('a1e4_s01_vane_02', 'vane', 'cavern', 'Savoring it. He has put out greater fires than this.', 'Pinapatay ng Null-Iron ang mahika ng apoy, matanda!', 'Null-Iron kills the magic of fire, old man!', { at: 200 }),
  },
  {
    ...SOLAR, ...lens('extreme_closeup', 640, { view: 30, y: 230, zoom: 2 }), cast: [daki(640, { expression: 'smirk', turn: 0.6 })],
    line: say('a1e4_s01_daki_03', 'daki', 'cavern', 'A craftsman correcting an amateur. Dry, almost kind.', 'Hindi na mahika ang Abong-Araw kapag nakalabas na, hangal! Purong baga na ito ng bulkan!', 'Once released, Solar Ash is no longer magic, you fool! It is the pure ember of a volcano!', { as: DAKILA, at: 250 }),
    cues: [{ at: 1400, sfx: 'crackle', vfx: { type: 'solar', at: 'daki.chest', dur: 3500, amount: 1.6 } }],
  },
  // The flames were never the weapon. The rock inside them was.
  kinetic({
    duration: 1500, ...SOLAR, ...lens('low_angle_hero', 760, { view: 10, sweep: [-6, 8], y: 420, zoom: 1.12, rot: 3, to: { x: 860, zoom: 1.2, rot: -2 }, dur: 700, ease: 'snap' }),
    cast: [
      daki(440, { pose: 'slamUp', expression: 'shout', keys: [{ at: 260, pose: 'slamDown', dur: 90, ease: 'linear' }] }),
      vane(1150, { pose: 'guard', keys: [{ at: 700, pose: 'parryL', dur: 120 }, { at: 860, x: 1240, expression: 'pain', pose: 'recoil_skid', dur: 560, ease: 'out', move: 'skid' }] }),
    ],
    cues: [
      { ...smear(270, [470, 420], 80, 'solar', { sweep: 200, radius: 380 }), sfx: 'whoosh' },
      { at: 350, sfx: ['bigHit', 'ignite'], flash: 'ember', hitStop: 90, shake: 'heavy', vfx: [{ type: 'wave', at: [540, 840], angle: 0, dur: 620, amount: 1.8, style: 'solar' }, { type: 'debris', at: [560, 830], amount: 1.4 }], scar: { type: 'crater', at: [560, 40], size: 1.2 } },
      { at: 860, sfx: ['crackle', 'quench'], shake: 'heavy', vfx: { type: 'goldSparks', at: 'vane.chest', amount: 1.8 }, scar: { type: 'scorch', at: [1100, 60], size: 1.1 } },
    ],
  }),
  // It clings. It is still a volcano.
  kinetic({
    duration: 1900, ...SOLAR, ...lens('dutch_combat', 1000, { view: -28, y: 350, zoom: 1.5, to: { zoom: 1.7 }, ease: 'linear' }),
    cast: [vane(1000, { pose: 'recoil', expression: 'pain', turn: -0.3, tremble: 4, keys: [{ at: 700, pose: 'crossB', expression: 'shout', dur: 260 }, { at: 1300, turn: 0.5, pose: 'recoil', dur: 260 }] })],
    cues: [
      { at: 0, sfx: 'crackle', vfx: [{ type: 'fire', at: 'vane.chest', dur: 1900, amount: 1.5, color: '255,196,90' }, { type: 'goldSparks', at: 'vane.chest', amount: 1 }, { type: 'steam', at: 'vane.chest', dur: 1700, amount: 0.8 }] },
      { at: 600, sfx: 'quench', vfx: { type: 'shards', at: 'vane.chest', amount: 0.5, color: '223,227,234' } }, { at: 1150, sfx: ['crackle', 'roar'], shake: 'light', vfx: { type: 'shards', at: 'vane.chest', amount: 0.7, color: '255,190,120' } },
    ],
  }),
  titans.exchange({ x: [560, 1040], whip: 1, dur: 1800, stage: { ...SOLAR, ...lens('whip_pan_dash', 800, { view: 60, sweep: [22, -6], zoom: 1.16 }) }, cues: [ash(1800)], blows: [{ at: 340, by: 'L', how: 'clash', swing: 'cross' }, { at: 700, by: 'R', how: 'parry', swing: 'cross' }, { at: 1030, by: 'L', how: 'clash', swing: 'cross' }, { at: 1400, by: 'L', how: 'hit', swing: 'high', drive: 150, sfx: 'anvil' }] }),
]);

// ------------------------------------------------------------ Phase 2: the claw against the light
export const beastAndKidlat = moves([
  {
    duration: 7500, grade: 'crimson', ambience: 'silence', ...lens('low_angle_hero', 780, { view: 14, sweep: [-10, 6], y: 330, zoom: 1.4, to: { x: 720, y: 420, zoom: 1.14 }, dur: 2600, ease: 'inOut' }),
    cast: [vane(800, { graft: 0.45, expression: 'pain', pose: 'channel', turn: -0.4, tremble: 3, eyeGlow: VIOLET, keys: [{ at: 1500, graft: 1.35, pose: 'slashAcross', expression: 'shout', dur: 260, ease: 'over' }, { at: 1900, graft: 1.2, dur: 500 }, { at: 2700, pose: 'loom', expression: 'angry', dur: 700 }] })],
    line: say('a1e4_s01_vane_03', 'vane', 'cavern', 'Pain becoming pleasure becoming a growl.', 'Kung gayon, tikman mo ang tunay na pangil ng Puting Kaliskis, Dakila!', 'Then taste the true fang of the Pale Scale, Dakila!', { at: 1900 }),
    cues: [
      { at: 200, sfx: ['heartbeat', 'clash'], vfx: { type: 'shards', at: 'vane.hand', amount: 0.6, color: '223,227,234' } }, { at: 700, sfx: 'crackle' }, { at: 1100, sfx: 'heartbeat', tremor: { dur: 500, power: 0.5 } },
      { at: 1500, sfx: ['roar', 'shatter'], flash: 'invert', hitStop: 170, shake: 'cataclysm', vfx: [{ type: 'shards', at: 'vane.hand', amount: 1.8, color: '180,107,255' }, { type: 'mud', at: [640, 520], amount: 1.4 }] },
    ],
  },
  claws.exchange({ x: [480, 1140], whip: -1, dur: 1700, stage: { ...SOLAR, ...lens('dutch_combat', 800, { view: -46, sweep: [-14, 12], rot: -11 }) }, cues: [ash(1700), { at: 0, sfx: 'roar' }], blows: [{ at: 440, by: 'R', how: 'heavy', swing: 'claw' }, { at: 900, by: 'L', how: 'clash', swing: 'high', sfx: 'anvil' }, { at: 1320, by: 'R', how: 'heavy', swing: 'high' }] }),
  // An obsidian pillar stands between them, and then it does not.
  kinetic({
    duration: 1500, ...SOLAR, backdrop: { pillar: { x: 690, breakAt: 420, cutY: 440, tone: 'obsidian' } }, ...lens('whip_pan_dash', 760, { view: 24, y: 420, zoom: 1.14, rot: -5, to: { x: 700, zoom: 1.24, rot: 3 }, dur: 520, ease: 'snap' }),
    cast: [
      daki(520, { pose: 'evadeL', keys: [{ at: 380, x: 400, pose: 'crouch', dur: 260, ease: 'out' }] }),
      beast(1080, { expression: 'shout', pose: 'slashUp', keys: [{ at: 260, pose: 'slashAcross', x: 960, dur: 150, ease: 'linear' }] }),
    ],
    cues: [
      { ...smear(330, [960, 430], 180, 'soul', { sweep: -210, radius: 400 }), sfx: 'whoosh' },
      { at: 420, sfx: ['bigHit', 'shatter', 'glass'], flash: 'invert', hitStop: 110, shake: 'cataclysm', kick: { angle: 180, power: 1.2 }, vfx: [{ type: 'impact', at: [690, 420], angle: 180, amount: 0.9 }, { type: 'shards', at: [680, 420], amount: 2, color: '58,46,84' }, { type: 'debris', at: [680, 700], amount: 2.2 }, { type: 'dust', at: [680, 820], amount: 1.6 }], scar: { type: 'shards', at: [560, 80], size: 1.4, from: [690, 420], count: 9 } },
    ],
  }),
  // He goes through the second one backwards.
  kinetic({
    duration: 1600, ...SOLAR, backdrop: { pillar: { x: 330, breakAt: 700, cutY: 470, tone: 'obsidian' } }, ...lens('worm_eye_cathedral', 640, { view: 52, sweep: [8, -8], y: 400, zoom: 1.16, to: { x: 540, zoom: 1.26 }, dur: 800, ease: 'snap' }),
    cast: [
      daki(620, { pose: 'parryR', keys: [{ at: 420, pose: 'recoilL', expression: 'pain', dur: 80, ease: 'linear' }, { at: 430, x: 330, dur: 290, ease: 'linear', move: 'skid' }, { at: 720, x: 250, pose: 'kneel', dur: 420, ease: 'out' }, { at: 1250, pose: 'crouch', expression: 'angry', dur: 280 }] }),
      beast(980, { expression: 'shout', pose: 'coil_anticipation', keys: [{ at: 300, x: 850, pose: 'slashAcross', dur: 120, ease: 'linear' }, { at: 900, pose: 'loom', expression: 'smirk', dur: 500 }] }),
    ],
    cues: [
      { ...smear(330, [860, 430], 176, 'soul', { sweep: -200, radius: 380 }), sfx: 'slash' },
      { at: 420, sfx: ['punch', 'bigHit'], flash: 'invert', hitStop: 90, shake: 'heavy', kick: { angle: 180, power: 1 }, vfx: [{ type: 'impact', at: [660, 420], angle: 180, amount: 0.8 }, { type: 'goldSparks', at: [660, 420], amount: 1.4 }] },
      { at: 700, sfx: ['shatter', 'rumble'], shake: 'cataclysm', vfx: [{ type: 'shards', at: [330, 440], amount: 1.8, color: '58,46,84' }, { type: 'debris', at: [330, 760], amount: 2 }, { type: 'dust', at: [330, 830], amount: 1.8 }], scar: { type: 'shards', at: [320, 60], size: 1.3, from: [330, 420], count: 8 } },
    ],
  }),
  standoff('vane', 'daki', 1600),
  // The hammers go out. What replaces them has no weight at all.
  {
    ...SOLAR, ambience: 'silence', backdrop: { pillar: STUMP }, ...lens('low_angle_hero', 700, { view: 8, y: 400, zoom: 1.16, to: { y: 340, zoom: 1.42 }, ease: 'inOut' }),
    cast: [
      daki(700, { pose: 'slamUp', expression: 'closed', turn: 0.1, keys: [{ at: 1500, opacity: 0, dur: 1 }] }),
      daki(700, { key: 'dakiKidlat', props: AXES, pose: 'slamUp', expression: 'cold', turn: 0.4, eyeGlow: '#ffffff', opacity: 0, keys: [{ at: 1500, opacity: 1, dur: 1 }, { at: 2300, pose: 'command', expression: 'shout', dur: 260, ease: 'snap' }] }),
    ],
    line: say('a1e4_s01_daki_04', 'daki', 'cavern', 'A war-hall chant. The name of an art nobody living can do.', 'Sining ng Pantas... Plasma Forging! Talim mula sa purong liwanag at init!', 'Art of the Sages... Plasma Forging! A blade of pure light and heat!', { as: DAKILA, at: 200 }),
    cues: [
      { at: 300, sfx: 'hum', vfx: { type: 'drain', at: 'daki.head', dur: 1200, amount: 2, color: '255,240,190' } },
      { at: 1100, sfx: 'anvil', vfx: { type: 'goldSparks', at: 'daki.tip', amount: 1.4 } },
      { at: 1500, sfx: ['plasma', 'bigHit'], flash: 'white', shake: 'heavy', vfx: [{ type: 'ring', at: 'daki.head', amount: 1.8, color: '190,225,255' }, { type: 'goldSparks', at: 'daki.head', amount: 1.6 }, { type: 'aura', at: 'daki.feet', dur: 3200, amount: 0.8, color: '255,232,170' }] },
    ],
  },
  // Pale Scale reinforcements. They do not slow him.
  kinetic({
    duration: 1350, ...PLASMA, backdrop: { pillar: STUMP }, ...lens('whip_pan_dash', 780, { view: -60, sweep: [-20, 8], zoom: 1.1 }),
    cast: [
      actor('hound', 1240, { pose: 'thrustL', turn: -0.8, keys: [{ at: 0, x: 960, dur: 420, ease: 'linear' }, { at: 470, pose: 'fall', x: 1340, y: 640, dur: 520, ease: 'out' }] }),
      daki(420, { props: AXES, eyeGlow: '#ffffff', expression: 'shout', pose: 'dash_lean_blur', keys: [{ at: 120, x: 700, dur: 300, ease: 'snap', move: 'dash' }, { at: 330, pose: 'strikeAcross', dur: 110, ease: 'linear' }] }),
    ],
    cues: [
      { at: 0, vfx: { type: 'speedlines', dur: 380, color: '220,236,255' } }, { ...smear(330, [720, 420], 10, 'plasma', { sweep: 210, radius: 420 }), sfx: ['slash', 'plasma'] },
      { at: 450, sfx: 'punch', hitStop: 70, shake: 'heavy', kick: { angle: 0, power: 0.9 }, vfx: [{ type: 'slash', at: [900, 420], style: 'plasma', angle: 14, dur: 460, amount: 0.8 }, { type: 'goldSparks', at: [900, 420], amount: 1.4 }], scar: { type: 'scorch', at: [920, 40], size: 0.9 } },
    ],
  }),
  // Two more, and the edge of the platform right behind them.
  kinetic({
    duration: 1700, ...PLASMA, ...lens('high_angle_overlook', 820, { view: 120, sweep: [14, -14], zoom: 1.1 }),
    cast: [
      actor('hound', 420, { pose: 'thrustR', turn: 0.8, keys: [{ at: 0, x: 620, dur: 380, ease: 'linear' }, { at: 420, pose: 'freefall', x: 40, y: 560, dur: 420, ease: 'out' }, { at: 840, x: -220, y: 1300, dur: 700, ease: 'linear' }] }),
      actor('hound', 1230, { key: 'houndB', pose: 'slashUp', turn: -0.8, keys: [{ at: 200, x: 1080, dur: 420, ease: 'linear' }, { at: 800, pose: 'freefall', x: 1560, y: 560, dur: 380, ease: 'out' }, { at: 1180, x: 1800, y: 1300, dur: 520, ease: 'linear' }] }),
      daki(830, { props: AXES, eyeGlow: '#ffffff', expression: 'shout', pose: 'coil_anticipation', turn: -0.6, keys: [{ at: 280, pose: 'slashAcross', dur: 110, ease: 'linear' }, { at: 660, pose: 'strikeAcross', turn: 0.8, dur: 110, ease: 'linear' }] }),
    ],
    cues: [
      { ...smear(300, [830, 430], 180, 'plasma', { sweep: -220, radius: 430 }), sfx: ['slash', 'plasma'] }, { at: 400, sfx: 'punch', hitStop: 60, shake: 'heavy', vfx: { type: 'slash', at: [640, 430], style: 'plasma', angle: -14, dur: 420, amount: 0.7 } },
      { ...smear(690, [830, 420], 6, 'plasma', { sweep: 220, radius: 430 }), sfx: 'slash' }, { at: 780, sfx: 'punch', hitStop: 70, shake: 'heavy', vfx: [{ type: 'slash', at: [1060, 410], style: 'plasma', angle: 10, dur: 420, amount: 0.8 }, { type: 'goldSparks', at: [1060, 410], amount: 1.4 }] },
    ],
  }),
  kidlat.exchange({ x: [480, 1060], whip: 1, dur: 1950, stage: { ...PLASMA, backdrop: { pillar: STUMP }, ...lens('dutch_combat', 800, { view: 30, sweep: [16, -10] }) }, blows: [{ at: 340, by: 'L', how: 'clash', swing: 'high', sfx: 'plasma' }, { at: 680, by: 'R', how: 'parry', swing: 'claw' }, { at: 1010, by: 'L', how: 'heavy', swing: 'cross' }, { at: 1480, by: 'L', how: 'hit', swing: 'high', drive: 120, sfx: 'plasma' }] }),
  // Both axes, one stroke, and a pillar that was only in the way.
  kinetic({
    duration: 1700, ...PLASMA, backdrop: { pillar: { x: 1010, breakAt: 640, cutY: 330, tone: 'obsidian' } }, ...lens('z_depth_rush', 820, { view: -24, sweep: [-8, 10], y: 420, zoom: 1.1, rot: -4, to: { zoom: 1.22, rot: 3 }, dur: 700, ease: 'snap' }),
    cast: [
      beast(1190, { pose: 'parryL', keys: [{ at: 640, pose: 'recoil', expression: 'pain', dur: 90, ease: 'linear' }, { at: 650, x: 1330, dur: 520, ease: 'out', move: 'skid' }, { at: 1250, pose: 'kneel', dur: 380 }] }),
      daki(420, { props: AXES, eyeGlow: '#ffffff', expression: 'shout', pose: 'crouch', keys: [{ at: 120, x: 800, dur: 480, leap: 230, ease: 'linear' }, { at: 160, pose: 'slamUp', dur: 260 }, { at: 560, pose: 'slamDown', dur: 80, ease: 'linear' }] }),
    ],
    cues: [
      { at: 120, sfx: 'whoosh', vfx: { type: 'kickup', at: [430, 845], amount: 1.2 } }, { ...smear(550, [820, 380], 60, 'plasma', { sweep: 240, radius: 460 }), sfx: ['slash', 'plasma'] },
      { at: 640, sfx: ['bigHit', 'shatter'], flash: 'invert', hitStop: 110, shake: 'cataclysm', kick: { angle: 60, power: 1.3 }, vfx: [{ type: 'impact', at: [1010, 470], angle: 60, amount: 1 }, { type: 'slash', at: [1020, 440], style: 'plasma', angle: 70, dur: 520, amount: 1.1 }, { type: 'shards', at: [1010, 400], amount: 2, color: '150,190,240' }, { type: 'debris', at: [1010, 760], amount: 2.2 }], scar: [{ type: 'crater', at: [1000, 40], size: 1.3 }, { type: 'shards', at: [1160, 90], size: 1.2, from: [1010, 400], count: 9 }] },
    ],
  }),
]);

// ------------------------------------------------------------ Phase 3: the stroke that does not come down
export const lungFailure = moves([
  {
    duration: 9000, ambience: 'silence', backdrop: { pillar: STUMP_B }, ...lens('low_angle_hero', 660, { view: -10, y: 380, zoom: 1.22, to: { y: 400, zoom: 1.5 }, ease: 'inOut' }),
    cast: [
      daki(640, { props: AXES, pose: 'slamUp', turn: 0.6, eyeGlow: '#ffffff', keys: [{ at: 620, falter: 0.55, expression: 'pain', dur: 160, ease: 'snap' }, { at: 820, falter: 0.3, dur: 200 }, { at: 1000, opacity: 0, dur: 1 }] }),
      daki(640, { key: 'dakiSpent', props: ['general', 'solarHammerB'], pose: 'cough', expression: 'pain', turn: -0.2, eyeGlow: undefined, falter: 0.5, opacity: 0, keys: [{ at: 1000, opacity: 1, dur: 1 }, { at: 1050, falter: 0.8, dur: 220, ease: 'snap' }, { at: 1500, falter: 1, dur: 700 }] }),
    ],
    line: say('a1e4_s01_daki_02', 'daki', 'whisper_mind', 'The body betrays him. Disbelief, then understanding.', 'Sumpa... ang baga ko... tuluyan nang naging bato dahil sa Abong-Araw...', 'Curse it... my lungs... Solar Ash has turned them wholly to stone...', { as: DAKILA, at: 1900, style: 'thought' }),
    cues: [
      { at: 620, sfx: 'cough', shake: 0.3, vfx: [{ type: 'ashBurst', at: 'daki.head', amount: 1.4 }, { type: 'mud', at: 'daki.head', amount: 0.4 }] }, { at: 1000, sfx: 'quench', gain: 0.5, vfx: { type: 'ring', at: 'dakiSpent.chest', amount: 0.6, color: '120,110,110' } },
      { at: 1300, sfx: 'cough', vfx: [{ type: 'ashBurst', at: 'dakiSpent.head', amount: 1.1 }, { type: 'mud', at: 'dakiSpent.head', amount: 0.3 }] }, { at: 1700, sfx: 'step', shake: 0.4, vfx: { type: 'dust', at: [640, 845], amount: 0.8 } }, { at: 2700, sfx: 'heartbeat' }, { at: 3500, sfx: 'heartbeat' },
    ],
  },
  kinetic({
    duration: 1500, ...lens('z_depth_rush', 800, { view: 170, y: 440, zoom: 1.04, rot: 4, to: { y: 330, zoom: 1.06, rot: -3 }, ease: 'whip' }),
    cast: [beast(800, { ...deep('z_depth_rush', 0.62), expression: 'shout', pose: 'dash_lean_blur', turn: -0.2, keys: [{ at: 160, ...deep('z_depth_rush', 1.5), dur: 1200, ease: 'whip' }, { at: 900, pose: 'slashUp', dur: 300 }] })],
    cues: [{ at: 100, sfx: 'roar', shake: 'heavy', vfx: [{ type: 'focuslines', at: [800, 360], dur: 1400, color: '40,12,60' }, { type: 'trail', at: 'vane.hand', style: 'soul', dur: 1400 }] }, { at: 520, sfx: 'step', shake: 'light' }, { at: 900, sfx: 'step', shake: 'heavy' }],
  }),
  {
    ambience: 'silence', ...lens('extreme_closeup', 800, { view: -90, y: 330, zoom: 2.1 }),
    cast: [actor('lira', 800, { expression: 'shock', turn: 0.6, keys: [{ at: 1300, expression: 'closed', turn: 0, dur: 500 }, { at: 2900, expression: 'cold' }] })],
    line: say('a1e4_s02_lira_01', 'lira', 'whisper_mind', 'Fear, then a decision. By the last word the child is gone.', 'Lagi ninyo akong itinatago. Hindi na. Ngayon, ako naman.', 'You are always hiding me. No more. Now it\'s my turn.', { style: 'thought', at: 400 }),
    cues: [{ at: 300, sfx: 'heartbeat' }, { at: 1500, sfx: 'heartbeat' }],
  },
  // Nobody calls her forward. She puts one foot down, and then the other, between the claw and her father.
  {
    duration: 1700, combat: true, ambience: 'silence', ...lens('medium_two_shot', 760, { view: -16, y: 440, zoom: 1.18 }),
    cast: [
      daki(420, { props: ['general', 'solarHammerB'], pose: 'kneel_exhausted', expression: 'pain', eyeGlow: undefined, falter: 0.8, keys: [{ at: 900, expression: 'shock', turn: 0.7 }] }),
      actor('lira', 470, { expression: 'cold', turn: 0.8, eyeGlow: '#e8f2ff', keys: [{ at: 100, x: 760, pose: 'step', dur: 1300, ease: 'inOut', move: 'walk' }] }),
      beast(1420, { pose: 'slashUp', expression: 'angry', keys: [{ at: 0, x: 1190, dur: 1600, ease: 'linear' }] }),
    ],
    cues: [{ at: 450, sfx: 'step', vfx: { type: 'rune', at: [610, 850], amount: 0.8 } }, { at: 1150, sfx: ['step', 'hum'], vfx: { type: 'rune', at: [760, 850], amount: 1.2 } }],
  },
  {
    duration: 6200, backdrop: { runes: 1 }, light: { rim: '#ffffff', side: 1, brightness: 1.12 }, ...lens('worm_eye_cathedral', 800, { view: 0, sweep: [-16, 16], y: 470, zoom: 1.36, to: { y: 420, zoom: 1.04 }, ease: 'inOut' }),
    cast: [actor('lira', 800, { expression: 'cold', turn: 0, eyeGlow: '#e8f2ff', keys: [{ at: 1100, pose: 'sing', y: 790, dur: 900 }, { at: 1500, expression: 'shout' }] })],
    line: say('a1e4_s02_lira_02', 'lira', 'cavern', 'One sustained open note on "Bitawan", then the command. Her own choice, every syllable.', 'Bitawan mo siya!', 'Let him go!', { at: 1500 }),
    cues: [
      { at: 1500, sfx: 'choir', gain: 1.2, flash: 'white', shake: 0.5, vfx: [{ type: 'choir', at: 'lira.chest', dur: 4500, amount: 1 }, { type: 'aura', at: 'lira.feet', dur: 4500, amount: 0.4, color: '222,236,255' }, { type: 'ring', at: 'lira.chest', amount: 2.6, color: '226,238,255', dur: 1500 }] },
      { at: 2200, vfx: { type: 'rubble', at: [800, 820], amount: 1.2 } }, { at: 3100, sfx: 'choir', gain: 0.9, vfx: { type: 'ring', at: 'lira.chest', amount: 2, color: '226,238,255', dur: 1500 } },
    ],
  },
  {
    duration: 7400, backdrop: { runes: 1 }, grade: 'cold', ...lens('dutch_combat', 960, { view: 34, y: 370, zoom: 1.36, to: { zoom: 1.5 } }),
    cast: [beast(980, { pose: 'slashUp', turn: -0.7, tremble: 4, keys: [{ at: 300, pose: 'recoil', expression: 'pain', graft: 1.4, dur: 300 }, { at: 1000, graft: 0.8, dur: 260, ease: 'over' }, { at: 1500, expression: 'shout', graft: 1.3, dur: 220 }, { at: 2200, graft: 0.6, pose: 'crossB', dur: 700 }] })],
    line: say('a1e4_s02_vane_01', 'vane', 'cavern', 'Agony and outrage. The stolen souls in his arm are answering her.', 'Ang batang iyan... isang Mang-aawit ng Kaluluwa?! Pinatatahan niya ang halimaw sa braso ko!', 'That child... a Soul-Singer?! She is lulling the beast in my arm!', { at: 500 }),
    cues: [{ at: 100, sfx: ['choir', 'roar'], gain: 0.7, tremor: { dur: 2800, power: 0.4 }, vfx: { type: 'choir', at: 'vane.hand', dur: 2800, amount: 0.5, color: '200,150,255' } }, { at: 1000, sfx: 'crackle', vfx: { type: 'shards', at: 'vane.hand', amount: 0.6, color: '180,107,255' } }, { at: 2200, sfx: 'shatter', gain: 0.6, vfx: { type: 'shards', at: 'vane.hand', amount: 0.7, color: '210,190,255' } }],
  },
  // The opening. An old man's heel, and everything above it turning.
  footwork('daki', 900),
  {
    duration: 3900, ...SOLAR, ...lens('dutch_combat', 780, { view: -30, sweep: [-24, 14], y: 410, zoom: 1.12, rot: 8, to: { x: 860, y: 400, zoom: 1.28, rot: -4 }, dur: 1200, ease: 'snap' }),
    cast: [
      beast(1070, { graft: 0.7, pose: 'recoil', expression: 'pain', turn: -0.6, keys: [{ at: 900, opacity: 0, dur: 1 }] }),
      vane(1070, { key: 'vaneCut', graft: undefined, props: SHORN, pose: 'recoil', expression: 'shout', turn: -0.6, opacity: 0, tremble: 4, keys: [{ at: 900, opacity: 1, dur: 1 }, { at: 905, x: 1190, dur: 900, ease: 'out', move: 'skid' }] }),
      daki(380, { pose: 'crouch', expression: 'shout', keys: [{ at: 250, x: 740, dur: 420, ease: 'snap', move: 'dash' }, { at: 330, pose: 'coil_anticipation', turn: -1, dur: 260 }, { at: 740, pose: 'strikeAcross', turn: 1, dur: 160, ease: 'linear' }] }),
    ],
    line: say('a1e4_s02_daki_01', 'daki', 'cavern', 'A war cry he has not used in twenty years. Spend everything.', 'Para sa Araw!', 'For the Sun!', { as: DAKILA, at: 100 }),
    cues: [
      { at: 250, sfx: 'whoosh', vfx: { type: 'speedlines', dur: 500, color: '255,220,140' }, punch: { by: 0.08, dur: 640 } }, { ...smear(810, [760, 430], -12, 'solar', { sweep: 330, radius: 440, dur: 520 }), sfx: ['slash', 'ignite'] },
      { at: 900, sfx: ['bigHit', 'shatter', 'anvil'], flash: 'invert', hitStop: 260, shake: 1, kick: { angle: -12, power: 1.6 }, vfx: [{ type: 'impact', at: [960, 430], angle: -12, amount: 1.2, dur: 120 }, { type: 'goldSparks', at: [960, 440], amount: 2.6 }, { type: 'shards', at: [960, 440], amount: 2, color: '180,107,255' }, { type: 'ring', at: [960, 440], amount: 2.2, color: '255,226,150' }], scar: { type: 'scorch', at: [1000, 40], size: 1.3 } },
      { at: 1500, sfx: ['bigHit', 'step'], gain: 0.7, shake: 'heavy', vfx: { type: 'dust', at: [860, 850], amount: 1.6 } },
    ],
  },
]);

// ------------------------------------------------------------ Phase 4: the old lion does not fall down
export const lionsSacrifice = moves([
  kinetic({
    duration: 5300, grade: 'crimson', ...lens('extreme_closeup', 1000, { view: 20, y: 300, zoom: 1.55, rot: -2, to: { zoom: 1.75, rot: 3 } }),
    cast: [vane(1000, { graft: undefined, props: SHORN, pose: 'recoil', expression: 'shout', turn: -0.4, tremble: 5, keys: [{ at: 1300, pose: 'crossB', expression: 'angry', dur: 400 }] })],
    line: say('a1e4_s02_vane_02', 'vane', 'cavern', 'A scream first. The words come out of the end of it.', 'GYAAAH!! ANG BRASO KO! Mamatay ka kasama ng braso ko, Dakila!!', 'GYAAAH!! MY ARM! Die together with my arm, Dakila!!', { at: 150 }),
    cues: [{ at: 0, sfx: 'roar', shake: 'heavy', vfx: [{ type: 'shadowSparks', at: 'vane.hand', amount: 1.6 }, { type: 'mud', at: [900, 420], amount: 0.8 }] }],
  }),
  // One arm and no balance. Every swing nearly takes him off his own feet.
  crippled.exchange({ x: [560, 1120], whip: 0, dur: 1700, stage: { ...lens('high_angle_overlook', 820, { view: -40, sweep: [-10, 14], zoom: 1.14 }) }, L: { expression: 'pain', falter: 0.25 }, R: { tremble: 3 }, blows: [{ at: 480, by: 'R', how: 'miss', swing: 'low' }, { at: 1180, by: 'R', how: 'heavy', swing: 'high' }] }),
  {
    duration: 3600, ambience: 'silence', grade: 'crimson', ...lens('clash_lock_closeup', 850, { view: 12, y: 390, zoom: 1.2, to: { x: 830, y: 360, zoom: 1.46 }, dur: 1100, ease: 'snap' }),
    cast: [
      daki(720, { props: ['general', 'solarHammer'], pose: 'strikeAcross', turn: 0.7, eyeGlow: undefined, keys: [{ at: 620, opacity: 0, dur: 1 }] }),
      vane(1100, { graft: undefined, props: SHORN, pose: 'coil_anticipation', keys: [{ at: 420, pose: 'crossB', x: 1010, dur: 190, ease: 'snap' }, { at: 620, opacity: 0, dur: 1 }] }),
      vane(1040, { key: 'vaneEmpty', graft: undefined, props: ['severed'], pose: 'crossB', expression: 'cold', opacity: 0, keys: [{ at: 620, opacity: 1, dur: 1 }] }),
      daki(720, { key: 'dakiHit', props: ['general', 'impaled'], pose: 'recoil', expression: 'shock', turn: 0.4, eyeGlow: undefined, opacity: 0, keys: [{ at: 620, opacity: 1, dur: 1 }, { at: 1500, expression: 'pain' }, { at: 1700, pose: 'crouch', falter: 0.4, dur: 900 }] }),
    ],
    cues: [{ at: 600, sfx: ['bigHit', 'shatter'], flash: 'invert', hitStop: 340, shake: 1, kick: { angle: 180, power: 1.6 }, vfx: [{ type: 'impact', at: [740, 460], angle: 180, amount: 1.4, dur: 130 }, { type: 'goldSparks', at: [740, 460], amount: 1.6 }, { type: 'solar', at: [740, 520], dur: 2700, amount: 1.4 }, { type: 'mud', at: [700, 460], amount: 0.7 }] }, { at: 1700, sfx: 'heartbeat' }, { at: 2500, sfx: ['heartbeat', 'step'], shake: 0.4 }],
  },
  {
    duration: 3000, ambience: 'silence', ...lens('extreme_closeup', 700, { view: -130, y: 320, zoom: 1.3, to: { y: 262, zoom: 2.05 }, dur: 280, ease: 'snap' }),
    cast: [actor('kaelen', 700, { props: ['brand'], pose: 'reach', expression: 'shout', turn: 0.7, tremble: 2 })],
    line: say('a1e4_s02_kaelen_01', 'kaelen', 'cavern', 'The word every son has. No technique.', 'AMAAAAA!!', 'FATHEEER!!', { at: 300 }),
    cues: [{ at: 0, sfx: 'whoosh' }, { at: 300, shake: 0.4 }],
  },
  // He closes both hands around the shaft, and the shaft begins to glow.
  {
    ...SOLAR, ...lens('clash_lock_closeup', 850, { view: -22, sweep: [-8, 8], y: 370, zoom: 1.34, to: { x: 830, y: 350, zoom: 1.58 }, ease: 'inOut' }),
    cast: [
      daki(690, { props: ['general', 'impaled'], pose: 'crouch', expression: 'pain', turn: 0.7, tremble: 1.5, falter: 0.3, keys: [{ at: 500, pose: 'channel', expression: 'angry', falter: 0, dur: 900 }] }),
      vane(1050, { graft: undefined, props: ['severed'], pose: 'crossB', tremble: 2, keys: [{ at: 1700, expression: 'shock' }, { at: 2600, turn: -0.3, dur: 300 }] }),
    ],
    line: say('a1e4_s02_daki_02', 'daki', 'cavern', 'Through blood and ash, very low, with a smile in it.', 'Huli ka sa patibong ko, Vane... sa akala mo ba ay bibitiwan kita?!', 'You are caught in my trap, Vane... did you think I would let you go?!', { as: DAKILA, at: 500 }),
    cues: [{ at: 300, sfx: 'step', shake: 0.3 }, { at: 1000, sfx: 'ignite', gain: 0.7, vfx: [{ type: 'fire', at: [780, 470], dur: 4200, amount: 1.4, color: '255,206,110' }, { type: 'solar', at: [760, 500], dur: 4200, amount: 1.6 }] }, { at: 2300, sfx: 'quench', gain: 0.7, vfx: { type: 'drips', at: [830, 470], amount: 1, color: '255,170,70' } }],
  },
  kinetic({
    duration: 2000, ...SOLAR, ...lens('low_angle_hero', 860, { view: 44, sweep: [12, -12], y: 380, zoom: 1.3, rot: -4, to: { x: 900, y: 420, zoom: 1.14, rot: 3 }, dur: 1100, ease: 'snap' }),
    cast: [
      daki(650, { props: ['general', 'wound'], pose: 'recoilL', expression: 'shout', keys: [{ at: 260, pose: 'slide', x: 800, dur: 150, ease: 'linear' }, { at: 1000, pose: 'loom', expression: 'pain', falter: 0.25, dur: 500 }] }),
      vane(1010, { graft: undefined, props: ['severed', 'halberdStump'], pose: 'crossB', expression: 'shock', keys: [{ at: 410, pose: 'recoil', x: 1260, expression: 'pain', dur: 480, ease: 'out', move: 'skid' }, { at: 950, pose: 'kneel', dur: 420 }] }),
    ],
    cues: [
      { at: 60, sfx: ['shatter', 'crackle'], vfx: [{ type: 'shards', at: [800, 440], amount: 0.7, color: '255,206,110' }, { type: 'goldSparks', at: [800, 440], amount: 1 }] },
      { at: 410, sfx: ['punch', 'bigHit'], flash: 'invert', hitStop: 180, shake: 'cataclysm', kick: { angle: 0, power: 1.5 }, vfx: [{ type: 'impact', at: [890, 290], angle: 0, amount: 1.1 }, { type: 'ring', at: [890, 290], amount: 1.4, color: '255,236,190' }, { type: 'focuslines', at: [890, 290], dur: 320 }] },
      { at: 1300, sfx: 'step', shake: 'light', vfx: { type: 'dust', at: [1260, 860], amount: 1 } },
    ],
  }),
]);
moves.atLeast(24);
