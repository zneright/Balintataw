import type { Beat, CastMember, VfxCue } from '../../../types/episode';
import { precisionFight } from '../../../engine/PrecisionFight';
import { eyeCut } from '../../combat';
import { act, cue, echoes, hit, move, rush, type Hit } from '../../moves';
import { lens, say } from '../../shots';
import { dayaw } from '../../arc2/kit';
import { FALSE_SUN, HUSH, OCHRE, PRISM, architect, crowned, cut, eclipse, fire, frost, houndOf, kaelen, lakan, lira, prismGlass, rubble, smith, soren, spray, water } from '../kit';

/**
 * THE SIEGE OF LUPA-BATO
 * Phase 1: a sun that is not a sun, and three things out of the rock.
 * Phase 2: she will not cut her brother. She will cut what is on his head.
 * Phase 3: the person all of this was a distraction for.
 */
type Rest = Partial<CastMember>;
const WARPED = { backdrop: { siege: true, falseSun: true }, light: { rim: FALSE_SUN, side: 1, brightness: 1 }, rays: { kind: 'prism', power: 0.7 } } as const satisfies Partial<Beat>;
const DRY = { ...WARPED, backdrop: { siege: true, falseSun: true, aqueductBroken: true } } as const satisfies Partial<Beat>;
const CLEAN = { backdrop: { siege: true, falseSun: false, aqueductBroken: true }, light: { rim: '#ffd890', side: 1, brightness: 1.04 } } as const satisfies Partial<Beat>;
/** Every flame and every waterfall holds its breath. */
const STILL = { ...HUSH, backdrop: { falseSun: false, aqueductBroken: true, hushed: true, vaultAt: -9999 }, light: { rim: PRISM, side: 1, brightness: 1 }, rays: { kind: 'prism', power: 0.8 } } as const satisfies Partial<Beat>;
const sword = (stop: number, more: Hit = {}): Hit => ({ blade: 'dayaw.tip', style: 'solar', stop, ...more });
const freed = (x: number, rest: Rest = {}) => dayaw(x, { props: ['penitent'], turn: -0.6, ...rest });
const magma = (x: number, y = 420, amount = 2): VfxCue[] => [{ type: 'sparks', at: [x, y], amount }, { type: 'debris', at: [x, y], amount: 1, color: '255,140,60' }];
const holder = (x: number, rest: Rest = {}) => architect(x, { props: ['rings', 'shardEarth'], ...rest });

const moves = precisionFight('The Siege of Lupa-Bato', { whole: true });
export const falseSun = moves([
  // ================================================================ PHASE 1
  // M01. The light in the canyon changes sides.
  move('wide_establishing', 2300, { x: 860, view: 0, dur: 1900 }, [act(crowned(960, { scale: 0.62, y: 852, expression: 'shout' }), 'idle_breathe', [300, 'channel', null, 300]), act(fire(440, { scale: 0.52, y: 852 }), 'guard'), act(smith(300, { scale: 0.52, y: 854 }), 'GUARD_LOW'), act(lakan(180, { scale: 0.56, y: 860 }), 'GUARD_LOW')],
    [cue(420, ['ignite', 'gong', 'roar'], [{ type: 'blaze', at: [960, 700], dur: 1800, amount: 2.2 }, { type: 'mandala', at: [960, 520], kingdom: 'falseSun', dur: 1850, amount: 1.4 }, { type: 'ring', at: [960, 620], amount: 2.6, color: '255,130,230' }], { shake: 'cataclysm', flash: 'ember', tremor: { dur: 1700, power: 0.6 } })], WARPED),
  // M02. A wall of it, sideways.
  (() => {
    const run = act(crowned(1380, { expression: 'shout' }), 'COIL_WINDUP', [180, 'DASH_LUNGE', 880, 260, { ease: 'linear' }], [470, 'SLASH_EXTEND', 820]);
    return move('whip_pan_dash', 1050, { x: 800, view: 20, y: 420 }, [act(fire(400, { expression: 'shock' }), 'guard', [500, 'crossed', null, 90]), echoes(run, 4, -110), run],
      [rush(180, 180, '255,150,220'), cue(470, ['slash', 'ignite', 'whoosh'], [{ type: 'smear', at: 'dayaw.chest', angle: 180, sweep: 230, blade: 'dayaw.tip', style: 'solar', dur: 260 }, { type: 'wave', at: [760, 830], dur: 560, amount: 1.9, angle: 180 }], { shake: 'heavy', kick: { angle: 180, power: 1 } })], WARPED);
  })(),
  // M03. Her circle breaks before her arms do.
  move('clash_lock_closeup', 1350, { x: 700, toX: 560, view: -10, y: 410, zoom: 1.12, dur: 1000 }, [act(crowned(960, { expression: 'shout' }), 'COIL_WINDUP', [200, 'slashAcross', 900, 80]), act(fire(620), 'CLASH_BRACE', [390, 'SKID_RECOIL', 220, 760, { ease: 'out', expression: 'pain' }])],
    [cue(0, null, { type: 'mandala', at: [660, 420], kingdom: 'fire', dur: 420, amount: 0.7, breakAt: 280 }), hit(280, [740, 420], 180, sword(90, { sfx: ['shatter', 'ignite'], mark: 'scorch', markAt: 520, size: 1.6, vfx: [{ type: 'shards', at: [700, 420], amount: 1.6, color: '255,190,110' }, { type: 'fire', at: [700, 420], angle: 180, dur: 420, amount: 4 }] })), cue(500, 'slash', [{ type: 'grind', at: 'tala.feet', dur: 600 }, spray(480, 180)], { scar: { type: 'scorch', at: [360, 20], size: 1.2 } })], WARPED),
  // M04. Three mouths, through the mist.
  move('z_depth_rush', 1050, { x: 820, view: 0, y: 440 }, [...[[1420, 0.5, 0], [1180, 0.44, 90], [1560, 0.58, 150]].map(([x, k, late], i) => ({ ...houndOf(x, i + 1, { scale: k, y: 740 + i * 26, beast: 'haunch_coil' as const }), keys: [{ at: 80 + late, beast: 'pounce' as const, x: 560 + i * 250, y: 830 + i * 20, scale: 0.84, dur: 760, leap: 150, ease: 'linear' as const }] })), act(smith(220), 'GUARD_LOW'), act(soren(90, { y: 860 }), 'GUARD_LOW')],
    [rush(80, 180, '255,214,150', 900), cue(80, ['roar', 'splash'], [{ type: 'steam', at: [1200, 700], amount: 2 }, { type: 'splash', at: [1240, 820], amount: 1.6 }], { shake: 'light' }), cue(420, 'roar')], WARPED),
  // M05. He asks the mountain, and the mountain says yes.
  move('macro_footwork', 1250, { x: 780, view: 14, y: 600, zoom: 1.35 }, [act(lakan(700, { expression: 'shout' }), 'COIL_WINDUP', [130, 'stomp', null, 100], [420, 'slamUp', null, 180])],
    [cue(230, ['step', 'gong', 'shatter'], [{ type: 'mandala', at: [700, 852], kingdom: 'earth', flat: true, dur: 1000, amount: 1.4 }, rubble(980, 830, 2.2), rubble(1120, 830, 2)], { shake: 'cataclysm', kick: { angle: 90, power: 1 }, tremor: { dur: 700, power: 0.6 }, scar: [{ type: 'crater', at: [700, 10], size: 1.6 }, { type: 'crater', at: [1050, 40], size: 1.2 }] })], { ...WARPED, backdrop: { siege: true, falseSun: true, pillar: { x: 1180, tone: 'basalt' } } }),
  // M06. Both fists. One jaw.
  move('dutch_combat', 1250, { x: 860, view: -30, y: 430 }, [act(lakan(560, { expression: 'shout' }), 'COIL_WINDUP', [150, 'DASH_LUNGE', 700, 150], [330, 'slamDown', 760, 80]), { ...houndOf(1240, 1, { beast: 'pounce', y: 720 }), keys: [{ at: 0, x: 1120, y: 730, dur: 330, ease: 'linear' }, { at: 430, beast: 'reel', x: 1420, y: 850, dur: 500, ease: 'out' }] }],
    [hit(400, [880, 470], 4, { stop: 95, blade: false, sfx: ['anvil', 'shatter'], mark: 'crater', markAt: 800, size: 1.1, vfx: magma(880, 470, 2.6), amp: 95 })], WARPED),
  // M07. A leash, twice round, and a pillar at the end of it.
  move('whip_pan_dash', 1450, { x: 760, view: 40, y: 440 }, [lira(150, { turn: 0.8, pose: 'recoil', expression: 'shock' }), act(water(270, { expression: 'shock' }), 'guard'), { ...houndOf(960, 2, { beast: 'pounce', y: 780 }), keys: [{ at: 0, x: 700, dur: 320, leap: 60, ease: 'linear' }, { at: 470, beast: 'reel', x: 1240, y: 760, dur: 330, ease: 'strike' }, { at: 850, beast: 'slain', y: 860, dur: 300 }] }, act(soren(1300, { turn: -0.8, expression: 'angry' }), 'DASH_LUNGE', [0, null, 1010, 240, { ease: 'linear' }], [240, 'strikeAcross'], [440, 'slashAcross', 1040, 85, { turn: 0.8 }])],
    [cue(250, ['chain', 'whoosh'], { type: 'whip', at: 'soren.hand', to: 'hound2.feet', dur: 700, hold: true }), hit(800, [1330, 520], 0, { stop: 85, blade: false, sfx: ['shatter', 'splash'], vfx: [rubble(1330, 480, 2.4), { type: 'splash', at: [1330, 700], amount: 1.4 }] })], { ...WARPED, backdrop: { siege: true, falseSun: true, pillar: { x: 1400, breakAt: 800, cutY: 500, tone: 'basalt' } } }),
  // M08. The third one likes heights.
  move('worm_eye_cathedral', 950, { x: 800, view: -20, y: 400 }, [act(smith(520, { look: 0.7 }), 'GUARD_LOW'), { ...houndOf(1360, 3, { beast: 'wall_crawl', y: 420, scale: 0.6, tilt: -60 }), keys: [{ at: 160, beast: 'pounce', tilt: 10, x: 860, y: 560, scale: 0.86, dur: 700, leap: 60, ease: 'linear' }] }],
    [cue(140, ['step', 'roar'], rubble(1400, 420, 1.4)), rush(180, 130, '255,214,150', 700)], WARPED),
  // M09. Up the ramp and down through the collar.
  move('low_angle_hero', 1500, { x: 800, view: 26, y: 400, zoom: 1.0 }, [act(lakan(180, { scale: 0.9, y: 860 }), 'slamUp'), { ...houndOf(1180, 3, { beast: 'pounce', y: 640, turn: -0.8 }), keys: [{ at: 0, x: 1000, y: 700, dur: 480, ease: 'linear' }, { at: 580, beast: 'slain', y: 860, dur: 420 }] }, act(smith(240, { y: 850, scale: 0.9 }), 'DASH_LUNGE', [0, null, 520, 240, { ease: 'linear', y: 720 }], [250, 'AIR_VAULT', 650, 160, { y: 660 }], [330, 'COIL_WINDUP', 690, 120, { y: 660 }], [470, 'SLASH_EXTEND', 760, 75, { y: 740 }], [720, 'crouch', 780, 200, { y: 850 }])],
    [cue(0, 'step', rubble(420, 800, 0.8)), hit(545, [880, 520], 62, frost(95, { sweep: 210, sfx: ['frost', 'glass'], mark: 'frost_crack', markAt: 940, size: 1.6, vfx: [...prismGlass(880, 500, 1.4), { type: 'shards', at: [880, 520], amount: 1.6, color: '110,140,190' }] }))], { ...WARPED, backdrop: { siege: true, falseSun: true, pillar: { x: 420, tone: 'basalt', cutY: 740, breakAt: -9999 } } }),
  // M10. HUWAD NA TANGHALING-TAPAT.
  move('low_angle_hero', 2000, { x: 860, view: 0, y: 380, zoom: 1.0, dur: 1700 }, [act(crowned(860, { scale: 0.68, expression: 'shout' }), 'crouch', [200, 'slamUp', null, 700, { y: 780, ease: 'out' }])],
    [cue(200, ['ignite', 'flare'], [{ type: 'fire', at: 'dayaw.feet', angle: 90, dur: 1750, amount: 5 }, { type: 'mandala', at: [860, 180], kingdom: 'falseSun', dur: 1800, amount: 0.9 }, { type: 'sun', at: [860, 40], kingdom: 'falseSun', dur: 1800, amount: 0.6 }], { shake: 'heavy', tremor: { dur: 1700, power: 0.5 } }), cue(1100, 'gong')], WARPED),
  // ================================================================ PHASE 2
  // M11. Noon falls on them.
  move('worm_eye_cathedral', 1700, { x: 760, view: 10, y: 420 }, [act(crowned(1180, { scale: 0.6, y: 580, expression: 'shout' }), 'slamUp', [180, 'slamDown', null, 80])],
    [cue(0, 'whoosh', { type: 'sun', at: [1120, 60], to: [560, 760], kingdom: 'falseSun', dur: 900, amount: 1.4 }), hit(880, [560, 760], 100, { stop: 100, blade: false, sfx: ['bigHit', 'steam', 'ignite'], mark: 'scorch', markAt: 560, size: 2.4, vfx: [{ type: 'steam', at: [560, 780], amount: 3 }, { type: 'steam', at: [300, 700], amount: 2.4 }, { type: 'flare', at: [560, 700], dur: 700 }, { type: 'blaze', at: [560, 800], dur: 700, amount: 1.6 }], amp: 110 })], DRY),
  // M12. Everything he is, bent over three people he met this morning.
  move('dutch_combat', 1900, { x: 780, view: -20, y: 430, dur: 1700 }, [act(soren(440, { y: 870, expression: 'shock' }), 'crouch'), act(fire(600, { expression: 'pain' }), 'crouch'), act(smith(330, { y: 860 }), 'CLASH_BRACE'), act(lakan(860, { expression: 'pain', tremble: 3 }), 'slamUp', [120, 'reachUp', null, 140], [900, 'CLASH_BRACE', null, 500])],
    [cue(100, ['shatter', 'gong'], [{ type: 'mandala', at: [1120, 400], kingdom: 'earth', front: true, dur: 1800, amount: 1 }, rubble(1080, 780, 2)], { shake: 'heavy' }), cue(320, 'ignite', [{ type: 'blaze', at: [1220, 420], dur: 1500, amount: 1.8 }, { type: 'grind', at: [1060, 380], dur: 1400 }], { tremor: { dur: 1500, power: 0.7 } }), cue(1100, 'crackle', { type: 'shards', at: [1020, 330], amount: 1, color: '255,190,90' })], { ...DRY, light: { rim: OCHRE, side: 1, brightness: 1 } }),
  // M13. Out of the smoke before the smoke knows.
  (() => {
    const run = act(eclipse(120, { expression: 'shout' }), 'DASH_LUNGE', [40, null, 980, 420, { ease: 'strike' }]);
    return move('whip_pan_dash', 760, { x: 780, view: 20, y: 430 }, [echoes(run, 4, 130, 28), run], [rush(0, 0, '255,196,120', 760), cue(40, ['shatter', 'bigHit'], [rubble(160, 700, 2.6, '70,62,70'), { type: 'dust', at: [180, 800], amount: 2.4 }, { type: 'blaze', at: [1300, 500], dur: 700, amount: 1.4 }], { shake: 'heavy', kick: { angle: 0, power: 1 } })], DRY);
  })(),
  // M14. Over the sword; under the sword, a chain.
  move('dutch_combat', 1250, { x: 840, view: -34, y: 420, zoom: 1.0 }, [act(crowned(1060), 'COIL_WINDUP', [190, 'sweepL', 1000, 80], [520, 'recoil', 1020, 180, { expression: 'shock' }]), act(soren(300), 'crouch', [180, 'strikeAcross']), act(eclipse(620, { scale: 0.92 }), 'DASH_LUNGE', [120, 'AIR_VAULT', 860, 560, { leap: 260, ease: 'linear' }])],
    [hit(270, [780, 640], 180, sword(85, { sweep: 240 })), cue(230, ['chain', 'whoosh'], { type: 'whip', at: 'soren.hand', to: 'dayaw.feet', dur: 980, hold: true }), cue(540, 'clash', { type: 'sparks', at: 'dayaw.feet', amount: 1 }, { shake: 'light' })], DRY),
  // M15. The chain comes back red.
  move('clash_lock_closeup', 1250, { x: 720, toX: 560, view: 14, y: 430, zoom: 1.16, dur: 900 }, [act(crowned(1040, { expression: 'shout' }), 'recoil', [170, 'channel', null, 110]), act(soren(480), 'shove', [310, 'freefall', 200, 420, { leap: 90, ease: 'linear', expression: 'pain' }], [740, 'SKID_RECOIL', 130, 300])],
    [cue(0, 'chain', { type: 'whip', at: 'soren.hand', to: 'dayaw.feet', dur: 300, hold: true, breakAt: 270 }), hit(290, [800, 560], 180, { stop: 90, blade: false, sfx: ['ignite', 'chain'], vfx: [{ type: 'wave', at: [860, 830], angle: 180, dur: 520, amount: 1.6 }, { type: 'blaze', at: [1040, 560], dur: 500, amount: 1.4 }], mark: 'scorch', markAt: 700 }), cue(740, 'step', rubble(180, 846, 1))], DRY),
  // M16. The guillotine.
  move('z_depth_rush', 850, { x: 840, view: 0, y: 380, zoom: 1.0 }, [act(crowned(1080, { expression: 'shout', scale: 0.96 }), 'COIL_WINDUP', [120, 'slamUp', 1000, 200, { y: 800 }], [560, 'slamDown', 960, 80, { y: 850 }]), act(eclipse(640, { y: 640, scale: 0.86 }), 'AIR_VAULT', [0, 'dive', 660, 560, { y: 760, ease: 'linear', expression: 'shock' }])],
    [cue(120, 'ignite', { type: 'fire', at: 'dayaw.tip', angle: -90, dur: 640, amount: 5 }), cue(560, ['slash', 'whoosh'], { type: 'smear', at: 'dayaw.chest', angle: 140, sweep: -210, blade: 'dayaw.tip', style: 'solar' })], DRY),
  // M17. He catches the sun on a hole in the world.
  move('macro_footwork', 1900, { x: 790, view: 10, y: 480, zoom: 1.24, dur: 1700 }, [act(crowned(1030, { expression: 'shout' }), 'slamDown', [900, null, null, 300, { expression: 'shock' }]), act(eclipse(690, { y: 780 }), 'crouch', [60, 'CLASH_BRACE', null, 90, { y: 850 }])],
    [hit(150, [830, 400], 90, { stop: 100, blade: false, sfx: ['gong', 'anvil'], mark: 'crater', markAt: 700, size: 1.8, amp: 100 }), cue(300, ['steam', 'frost'], [{ type: 'heatdraw', at: [800, 430], to: [980, 240], dur: 1500, amount: 1.5 }, { type: 'frostMist', at: [700, 846], dur: 1400, amount: 1.4 }, { type: 'drain', at: 'kaelen.tip', dur: 1500, amount: 1.4, color: '170,220,255' }], { tremor: { dur: 1400, power: 0.5 }, scar: { type: 'frost', at: [690, 20], size: 1.5 } })], DRY),
  // M18. He has read a great deal of bad steel. This is bad steel.
  move('extreme_closeup', 5600, { x: 800, view: 176, zoom: 1.9 }, [act(eclipse(800, { turn: -0.6, look: -0.7, expression: 'shout', tremble: 2 }), 'CLASH_BRACE')],
    [cue(0, 'crackle', { type: 'grind', at: [980, 420], dur: 5400, amount: 0.8 })],
    { ...DRY, line: say('a4e20_s01_kaelen_01', 'kaelen', 'open_sky', 'Shouting past a sword, fast, exact: a craftsman reporting the flaw.', 'Tala! Hindi apoy ng Apoy-Bayan ang bumubulag sa kanya. Ang korona sa noo niya ang sumisipsip ng kanyang isip!', 'Tala! It is not the fire of Apoy-Bayan that blinds him. The crown on his brow is drinking his mind!', { at: 200 }) }),
  // M19. Her own fire, clean. And a friend's back.
  move('whip_pan_dash', 1500, { x: 700, view: 14, y: 400, zoom: 1.0, dur: 700 }, [act(crowned(1180, { expression: 'shock' }), 'slamDown'), act(eclipse(840, { tremble: 1.4 }), 'CLASH_BRACE'), act(fire(100, { expression: 'shout', eyeGlow: '#ffd070' }), 'COIL_WINDUP', [420, 'DASH_LUNGE', 660, 330, { ease: 'linear' }], [760, 'crouch', 800, 80, { y: 560, scale: 0.84 }], [860, 'AIR_VAULT', 930, 560, { y: 560, scale: 0.8, leap: 60 }])],
    [cue(60, ['ignite', 'gong'], [{ type: 'mandala', at: [120, 440], kingdom: 'fire', dur: 700, amount: 1 }, { type: 'solar', at: 'tala.chest', dur: 1300 }]), rush(420, 0, '255,214,130', 420), cue(780, ['step', 'punch'], { type: 'ring', at: [820, 560], amount: 0.6, color: '255,214,130' }, { shake: 'light' }), cue(870, 'whoosh')], DRY),
  // M20. One heartbeat, frozen solid.
  move('dutch_combat', 1300, { x: 900, view: -20, y: 420, zoom: 1.12 }, [act(crowned(1070, { expression: 'shout', tremble: 3 }), 'slamDown', [180, 'shove', 1110, 300]), act(eclipse(720, { expression: 'shout', tremble: 2 }), 'CLASH_BRACE')],
    [hit(330, [880, 400], -30, { stop: 80, blade: false, sfx: ['freeze', 'glass'], star: true, vfx: [{ type: 'frostcreep', at: [800, 440], to: [1020, 330], dur: 940, amount: 1.4 }] }), cue(700, 'heartbeat')], DRY),
  // M21. A sister. A brother.
  eyeCut('tala', 'dayaw', { ...DRY, light: { rim: '#ffd890', side: 1, brightness: 1.05 }, cast: [fire(760, { y: 560, scale: 0.8, pose: 'midair_acrobatic' }), crowned(1090, { expression: 'shock' })] }, 1500),
  // M22. FALSE CROWN SHATTER.
  move('low_angle_hero', 2300, { x: 920, view: 0, y: 360, zoom: 1.04, dur: 1100 }, [
    act(crowned(1060, { expression: 'shock' }), 'slamDown', [330, null, null, 1, { opacity: 0 }]), act(dayaw(1060, { key: 'dayawFree', props: ['penitent'], opacity: 0, expression: 'shock', turn: -0.6 }), 'recoil', [329, null, null, 1, { opacity: 1 }], [900, 'recoil', 1110, 900, { expression: 'pain' }]),
    act(fire(760, { y: 700, scale: 0.86, expression: 'shout', eyeGlow: '#ffd070' }), 'COIL_WINDUP', [40, 'AIR_VAULT', 810, 200, { ease: 'linear', y: 680 }], [255, 'crossB', 840, 70], [720, 'freefall', 820, 520, { ease: 'linear', y: 850, scale: 1 }], [1240, 'crouch', null, 120]),
  ], [hit(325, [1050, 170], 0, { stop: 120, blade: 'tala.tip', style: 'solar', sweep: 240, sfx: ['glass', 'shatter', 'gong'], vfx: [...prismGlass(1050, 170, 3), { type: 'smear', at: 'tala.chest', angle: 180, sweep: -240, blade: 'tala.tipB', style: 'solar', dur: 300 }, { type: 'ring', at: [1050, 170], amount: 2, color: '240,200,255' }], amp: 130 }).map((c) => (c.hitStop ? { ...c, ink: '255,200,80' } : c)), cue(760, ['glass', 'choir'], { type: 'petals', at: [900, 460], dur: 1500, color: '214,150,255', amount: 1 })], CLEAN),
  // ================================================================ PHASE 3
  // M23. Twenty-one years old, and awake.
  move('medium_two_shot', 2600, { x: 860, view: 14, y: 460, zoom: 1.4, dur: 2400 }, [act(freed(980, { expression: 'shock', tremble: 2 }), 'recoil', [160, 'KNEEL_BROKEN', null, 380], [1500, null, null, 300, { expression: 'sad' }]), act(fire(560, { props: ['chakram'], expression: 'shock' }), 'reach', [260, null, 760, 420, { ease: 'out' }], [700, 'kneel', 800, 300, { expression: 'sad' }])],
    [cue(300, 'step', { type: 'dust', at: [980, 850], amount: 1 }), cue(700, 'steam', { type: 'steam', at: [1100, 800], amount: 0.5 }), cue(1500, 'heartbeat')], { ...CLEAN, ambience: 'silence' }),
  {
    duration: 6200, ...CLEAN, ambience: 'silence', ...lens('extreme_closeup', 860, { view: 14, y: 470, zoom: 1.7, to: { zoom: 1.84 } }),
    cast: [freed(960, { pose: 'kneel_exhausted', expression: 'sad', turn: -0.6, tremble: 1.4 }), fire(740, { props: ['chakram'], pose: 'kneel', expression: 'sad', turn: 0.7 })],
    line: say('a4e20_s01_dayaw_01', 'dayaw', 'open_sky', 'Looking at his own hands. A whisper that keeps failing to become a sentence.', 'Tala... ang mga taong iyon... ako ba ang... ako ba ang gumawa nito?', 'Tala... those people... did I... was it I who did this?', { at: 900 }), cues: [cue(400, 'heartbeat')],
  },
  // M24. The waterfalls stop making a sound. Then the door is not there.
  move('worm_eye_cathedral', 4200, { x: 800, view: 0, y: 430, zoom: 1.0, dur: 3900 }, [act(lakan(800, { scale: 0.4, y: 850, turn: 0, expression: 'shock' }), 'idle_breathe', [1700, 'recoil', null, 400])],
    [cue(400, 'freeze', undefined, { gain: 0.6 }), cue(1500, 'choir', [{ type: 'petals', at: [800, 420], dur: 2700, color: '255,214,120', amount: 1.4 }], { gain: 0.6 })], { ...HUSH, backdrop: { falseSun: false, aqueductBroken: true, hushed: true, vaultAt: 1500 }, light: { rim: '#fff0c4', side: 1, brightness: 1.02 }, rays: { kind: 'gold', power: 1.2 } }),
  // M25. Somebody comes down the light as if it had steps.
  move('wide_establishing', 4800, { x: 800, view: 0, y: 420, zoom: 1.04, dur: 4600 }, [act(holder(800, { y: 300, scale: 0.5, turn: 0 }), 'rest', [0, null, null, 4400, { y: 700, scale: 0.62, ease: 'inOut' }], [1500, 'offer', null, 900])],
    [cue(200, ['toll', 'choir'], [{ type: 'mandala', at: [800, 420], kingdom: 'prism', dur: 4700, amount: 1.5 }]), cue(2600, 'glint', { type: 'flare', at: 'arkitekto.handB', dur: 900, amount: 0.6 }), cue(3600, 'toll')], STILL),
  // M26. Manners.
  { combat: true, duration: 7800, ...STILL, ...lens('extreme_closeup', 800, { view: 0, y: 230, zoom: 1.7, to: { zoom: 1.86 } }), cast: [holder(800, { turn: -0.2, y: 1030 })],
    line: say('a4e20_s01_arkitekto_01', 'arkitekto', 'cavern', 'Courteous, unhurried, faintly amused. A host greeting guests who came to the wrong door.', 'Magandang umaga sa inyong lahat. Patawad at natagalan ako. Matanda na ang kandado.', 'Good morning to you all. Forgive me for taking so long. It is an old lock.', { at: 900 }), cues: [cue(300, 'hum', undefined, { gain: 0.4 })] },
  {
    duration: 8400, ...STILL, ...lens('over_shoulder_left', 860, { view: 0, y: 350, zoom: 1.2, to: { zoom: 1.3 } }),
    cast: [{ ...lakan(330), key: 'lakanNear', y: 1400, scale: 1.5, silhouette: true, blur: 5, depth: 1.15 }, holder(960, { turn: -0.5, pose: 'offer', y: 1000 })],
    line: say('a4e20_s01_arkitekto_02', 'arkitekto', 'cavern', 'Explaining a chess move to the pieces. Kind. That is the horror of it.', 'Hindi ko kailangang manalo ang prinsipe. Kailangan ko lamang na abala ang tagapagmana, habang binubuksan ko ang tarangkahan mula sa loob.', 'I never needed the prince to win. I only needed the heir kept busy, while I opened the gate from within.', { at: 700 }),
  },
  {
    duration: 7600, ...STILL, ...lens('extreme_closeup', 800, { view: 176, zoom: 1.8 }),
    cast: [kaelen(800, { props: ['brand', 'baga'], pose: 'stance_low_guard', expression: 'cold', turn: 0.4, keys: [{ at: 3600, expression: 'shock' }] })],
    line: say('a4e20_s01_arkitekto_03', 'arkitekto', 'whisper_mind', 'To Kaelen alone. For the first time there is something under the courtesy: recognition, almost grief.', 'At ikaw. Kamukha mo siya. Pati ang paghawak sa talim, bilang kung ito ay may utang sa iyo.', 'And you. You have his face. Even the way you hold the blade, as though it owed you something.', { at: 700 }), cues: [cue(3600, 'heartbeat')],
  },
  // M27. A whole mountain's worth of grief, in two fists.
  move('dutch_combat', 1350, { x: 760, view: -20, y: 410, zoom: 1.0 }, [act(holder(1180, { scale: 0.8 }), 'rest'), act(lakan(180, { expression: 'shout' }), 'COIL_WINDUP', [220, 'DASH_LUNGE', 620, 330, { ease: 'linear' }], [560, 'slamUp', 660, 120], [700, 'slamDown', 700, 80])],
    [cue(0, 'roar', { type: 'mandala', at: [200, 440], kingdom: 'earth', dur: 700, amount: 1 }), rush(220, 0, '255,200,110'), cue(780, ['bigHit', 'shatter'], [rubble(900, 700, 3), rubble(1020, 620, 2.4), { type: 'wave', at: [820, 830], dur: 500, amount: 1.2 }], { shake: 'cataclysm', kick: { angle: 0, power: 1.2 }, scar: { type: 'crater', at: [800, 10], size: 1.8 } })], { ...STILL, ambience: 'dread' }),
  // M28. Two fingers.
  move('dutch_combat', 1700, { x: 900, view: 24, y: 390 }, [act(lakan(420, { expression: 'shock' }), 'slamDown', [720, 'CLASH_BRACE', 380, 120]), act(holder(1130, { scale: 0.8, expression: 'cold' }), 'rest', [120, 'reachUp', null, 200], [600, 'thrustL', null, 80])],
    [cue(180, ['freeze', 'gong'], [{ type: 'mandala', at: [960, 420], kingdom: 'prism', front: true, dur: 1100, amount: 1 }, { type: 'rubble', at: [840, 480], dur: 520, amount: 1.4 }], { shake: 'light' }), hit(690, [560, 460], 180, { stop: 95, blade: false, sfx: ['shatter', 'glass'], vfx: [rubble(560, 460, 3), { type: 'speedlines', dur: 400, angle: 180, color: '240,220,255' }], mark: 'crater', markAt: 520, size: 1.5 })], { ...STILL, ambience: 'dread' }),
  // M29. In front of a man he met this morning.
  move('whip_pan_dash', 1300, { x: 640, view: -30, y: 430 }, [act(lakan(330, { expression: 'pain' }), 'CLASH_BRACE'), act(soren(60), 'DASH_LUNGE', [0, null, 420, 300, { ease: 'linear' }], [320, 'CLASH_BRACE']), act(eclipse(160, { expression: 'shout' }), 'DASH_LUNGE', [0, 'COIL_WINDUP', 560, 280, { ease: 'linear' }], [310, 'SLASH_EXTEND', 620])],
    [rush(0, 0), hit(380, [820, 440], -12, cut(90, { sweep: 220, sfx: 'shatter', mark: 'crater', markAt: 640, size: 1.7, vfx: [rubble(960, 330, 2.6), rubble(940, 620, 2.6)] })), cue(620, 'rumble', { type: 'dust', at: [640, 820], amount: 2, color: '230,190,120' }, { tremor: { dur: 500, power: 0.6 } })], { ...STILL, ambience: 'dread' }),
  // M30. Through the dust, for the throat.
  (() => {
    const run = act(eclipse(80, { expression: 'shout' }), 'DASH_LUNGE', [60, null, 760, 380, { ease: 'linear' }], [470, 'COIL_WINDUP', 830, 130], [610, 'SLASH_EXTEND', 880]);
    return move('z_depth_rush', 820, { x: 820, view: 0, y: 400 }, [act(holder(1230, { scale: 0.8 }), 'rest'), echoes(run, 4, 110), run], [rush(0, 0, '255,226,150', 700), cue(60, ['whoosh', 'step'], [{ type: 'dust', at: [500, 700], amount: 2.4, color: '230,190,120' }, spray(140, 180, 2.4)], { shake: 'light' }), cue(610, 'slash', { type: 'smear', at: 'kaelen.chest', angle: 0, sweep: 230, blade: 'kaelen.tip', style: 'eclipse' })], { ...STILL, ambience: 'dread' });
  })(),
  // M31. An inch away, and it might as well be the moon.
  move('clash_lock_closeup', 2400, { x: 940, toX: 780, view: 10, y: 370, zoom: 1.24, dur: 2200 }, [act(holder(1130, { scale: 0.82, expression: 'cold' }), 'rest', [820, 'point', null, 420]), act(eclipse(780, { expression: 'shout' }), 'SLASH_EXTEND', [250, null, null, 100, { expression: 'shock' }], [1400, 'SKID_RECOIL', 260, 820, { ease: 'out', expression: 'pain' }])],
    [hit(120, [970, 380], 0, { stop: 105, blade: false, sfx: ['glass', 'freeze'], vfx: [{ type: 'mandala', at: [980, 380], kingdom: 'prism', front: true, dur: 1500, amount: 0.7 }, ...prismGlass(970, 380, 0.7)], amp: 40 }), cue(1300, 'glint'), cue(1390, ['bigHit', 'gong', 'glass'], [{ type: 'ring', at: [900, 400], amount: 2.2, color: '240,220,255' }, { type: 'beam', at: [960, 400], to: [300, 430], dur: 420, amount: 0.8 }, spray(700, 180, 2.6)], { shake: 'cataclysm', flash: 'invert', kick: { angle: 180, power: 1.6 }, scar: [{ type: 'slice', at: [700, 20], size: 1.3 }, { type: 'slice', at: [440, 20], size: 1.3 }] })], STILL),
  // M32. Up, and east.
  move('worm_eye_cathedral', 8200, { x: 800, view: 0, y: 420, zoom: 1.0, dur: 7800 }, [act(holder(800, { scale: 0.62, y: 760, turn: -0.1 }), 'rest', [3600, null, null, 3800, { y: 120, ease: 'inOut' }], [6800, null, null, 900, { opacity: 0 }])],
    [cue(200, 'choir', [{ type: 'mandala', at: [800, 430], kingdom: 'prism', dur: 7600, amount: 1.4 }]), cue(3600, ['gong', 'beam'], [{ type: 'beam', at: [800, 900], to: [800, -100], dur: 4300, amount: 2.4 }], { shake: 'heavy' })],
    { ...STILL, rays: { kind: 'prism', power: 1.4 }, line: say('a4e20_s01_arkitekto_04', 'arkitekto', 'open_sky', 'A farewell, floating down. Sincerely sorry. He has already moved on.', 'Isa na lang ang natitirang haligi sa lupa, anak ng Karimlan.', 'Only one pillar remains upon the earth, child of the Dark.', { at: 900 }) }),
]);
moves.atLeast(32);
