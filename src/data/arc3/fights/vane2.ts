import type { Beat, CastMember, VfxCue } from '../../../types/episode';
import { precisionFight } from '../../../engine/PrecisionFight';
import { act, cue, echoes, hit, move, rush, type Hit } from '../../moves';
import { actor, deep, say } from '../../shots';
import { mayari, tala, zephyr } from '../../arc2/kit';
import { CORRUPT, SILVER, VIOLET, blizzardSplit, choirBurst, cracked, eclipse, lira, monster, wounded } from '../kit';

/**
 * VANE ON THE GLACIER, PART TWO
 * Phase 1: the same man, the same sword, and somebody holding his memory for him.
 * Phase 2: three late arrivals and one chain.
 * Phase 3: Lesson One.
 */
type Rest = Partial<CastMember>;
const GOLD = { backdrop: { haloAt: -1 }, light: { rim: '#ffe2a0', side: 1, brightness: 1.02 }, wind: 0.0016 } as const satisfies Partial<Beat>;
const STORM = { light: { rim: '#d2c4ff', side: 1, brightness: 0.98 }, wind: 0.0022 } as const satisfies Partial<Beat>;
/** From the wave on, the bridge is coming apart over the vents. */
const INFERNO = { locationId: 'glacier_collapse_inferno', light: { rim: '#ffb070', side: 1, brightness: 1 }, wind: 0.0016 } as const satisfies Partial<Beat>;
const SPLIT = { ...INFERNO, backdrop: { spanBroken: true } } as const satisfies Partial<Beat>;
const cut = (stop: number, more: Hit = {}): Hit => ({ blade: 'kaelen.tip', style: 'eclipse', stop, ...more });
const spray = (x: number, angle = -90, amount = 1.6): VfxCue => ({ type: 'kickup', at: [x, 850], amount, angle });
const ice = (x: number, y = 500, amount = 1.4): VfxCue => ({ type: 'shards', at: [x, y], amount, color: '176,206,240' });
const fire = (x: number, rest: Rest = {}) => tala(x, { props: ['chakram', 'chakramA'], expression: 'angry', turn: 0.8, eyeGlow: '#ff6a3a', ...rest });
const water = (x: number, rest: Rest = {}) => mayari(x, { props: ['tide'], expression: 'angry', turn: 0.8, ...rest });
const wind = (x: number, rest: Rest = {}) => zephyr(x, { props: ['bowDrawn'], expression: 'angry', turn: 0.8, ...rest });
const HOT: CastMember['props'] = ['choirArm', 'twinGlaive', 'torn', 'wingSpines'];

const moves = precisionFight('Panday-Eklipse vs. High-Inquisitor Vane', { whole: true });
export const vaneTwo = moves([
  // ================================================================ PHASE 1
  // M01. Every flake on the glacier stops.
  move('worm_eye_cathedral', 2600, { x: 800, view: 0, y: 430, zoom: 1.0, dur: 2400 }, [act(eclipse(800, { scale: 0.86, y: 846, turn: 0, expression: 'cold' }), 'rest', [900, 'SLASH_EXTEND', null, 500, { turn: 0.3 }])],
    [cue(260, ['freeze', 'gong']), cue(700, ['choir', 'toll'], [{ type: 'ring', at: [800, 420], amount: 2.4, color: SILVER }], { tremor: { dur: 1700, power: 0.35 } })], { ...GOLD, ambience: 'silence', wind: 0, backdrop: { stillAt: 260, haloAt: 700 } }),
  // M02. Daki's stance. The bridge had never been stood on properly before.
  move('macro_footwork', 1050, { x: 800, view: 14, y: 640, zoom: 1.7 }, [act(eclipse(800), 'idle_breathe', [180, 'GUARD_LOW', null, 110])],
    [cue(290, ['step', 'anvil', 'shatter'], [spray(740, 190, 1.8), spray(860, -10, 1.8), { type: 'debris', at: [800, 846], amount: 1, color: '150,180,220' }], { shake: 'heavy', kick: { angle: 90, power: 0.8 }, scar: { type: 'frost', at: [800, 10], size: 1.8 } }), cue(620, 'hum')], GOLD),
  // M03. Forty feet in 120 milliseconds.
  (() => {
    const run = act(eclipse(180), 'COIL_WINDUP', [240, 'DASH_LUNGE', null, 40], [270, null, 1000, 120, { ease: 'linear' }]);
    return move('whip_pan_dash', 720, { x: 800, view: 0, zoom: 1.02 }, [act(cracked(1360, { expression: 'shock' }), 'idle_breathe'), echoes(run, 5, 130, 30), run],
      [cue(120, 'glint'), rush(270, 0, '255,214,120', 420), cue(270, ['bigHit', 'whoosh'], [spray(200, 180, 2.6), { type: 'smear', at: 'kaelen.chest', angle: 0, sweep: 60, blade: 'kaelen.tip', style: 'eclipse', dur: 260 }], { shake: 'heavy', kick: { angle: 0, power: 1.2 }, scar: { type: 'crater', at: [200, 10], size: 0.7 } })], GOLD);
  })(),
  // M04. His hands are quicker than his face.
  move('z_depth_rush', 640, { x: 960, view: -10, y: 390, zoom: 1.2 }, [act(cracked(1000, { expression: 'shock', turn: -0.8 }), 'idle_breathe', [150, 'guard', null, 110], [290, 'CLASH_BRACE', null, 120])],
    [rush(0, 180, '255,214,120', 600), cue(150, ['whoosh', 'clash'], undefined, { shake: 'light' })], GOLD),
  // M05. BLIZZARD-SPLIT.
  move('clash_lock_closeup', 1700, { x: 860, toX: 960, view: 8, y: 400, zoom: 1.16, dur: 1300 }, [
    act(cracked(1080, { expression: 'shock' }), 'CLASH_BRACE', [420, 'SKID_RECOIL', 1420, 900, { ease: 'out', expression: 'pain' }]), act(eclipse(560, { expression: 'shout' }), 'COIL_WINDUP', [220, 'DASH_LUNGE', 720, 60], [270, 'SLASH_EXTEND', 800]),
  ], [hit(340, [960, 420], 0, cut(105, { sweep: 220, sfx: ['gong', 'anvil'], amp: 120, mark: 'crater', markAt: 940, size: 1.4 })), blizzardSplit(340, [960, 420], 0, 1.4), cue(450, null, [{ type: 'drain', at: 'kaelen.tip', dur: 900, amount: 1.6 }]), cue(700, 'slash', [{ type: 'grind', at: 'vane.tipB', dur: 600 }, spray(1300, 0, 2.4)], { scar: { type: 'slice', at: [1250, 20], size: 1.4 } })], GOLD),
  // M06. He takes the armour off himself. It was holding something in.
  move('dutch_combat', 2600, { x: 940, view: -30, y: 390, zoom: 1.12, dur: 2200 }, [
    act(cracked(940, { expression: 'shout', tremble: 3 }), 'channel', [700, null, null, 1, { opacity: 0 }]), act(monster(940, { key: 'vaneTorn', opacity: 0, expression: 'shout', tremble: 4, graft: 0.95 }), 'channel', [699, null, null, 1, { opacity: 1 }], [760, 'reachUp', null, 200], [1200, null, null, 500, { graft: 1.36, ease: 'over' }], [2000, 'loom', null, 260]),
  ], [cue(100, 'roar'), cue(700, ['shatter', 'clash'], [{ type: 'shards', at: [940, 450], amount: 2.4, color: '240,240,232' }, { type: 'debris', at: [940, 560], amount: 1.4, color: '226,226,220' }], { shake: 'heavy', flash: 'invert' }), cue(1250, ['crackle', 'choir', 'glass'], [{ type: 'shards', at: 'vaneTorn.hand', amount: 1.8, color: '210,224,255' }, { type: 'aura', at: 'vaneTorn.chest', dur: 1200, color: CORRUPT, amount: 1 }], { tremor: { dur: 1300, power: 0.7 } })], { light: { rim: VIOLET, side: 1, brightness: 1 }, wind: 0.0026 }),
  // M07. One: the glaive, from the right.
  move('z_depth_rush', 780, { x: 800, view: 10, y: 410 }, [act(monster(1160, { expression: 'shout' }), 'DASH_LUNGE', [20, 'COIL_WINDUP', 960, 190], [270, 'crossB', 900]), act(eclipse(520), 'GUARD_LOW')],
    [rush(0, 180, '214,180,255'), cue(270, ['slash', 'whoosh'], { type: 'smear', at: 'vane.chest', angle: 180, sweep: -250, blade: 'vane.tipB', style: 'soul' }, { shake: 'light', kick: { angle: 180, power: 0.7 } })], STORM),
  // M08. Under it, 160 milliseconds, one white lock of hair the poorer.
  move('macro_footwork', 620, { x: 620, view: -16, y: 520, zoom: 1.34 }, [
    act(monster(1130), 'crossB'), act(eclipse(600), 'GUARD_LOW', [60, null, null, 160, { ease: 'burst', joints: { pelvisOffsetY: 150, torsoDeg: 34, headDeg: 14, rShoulderDeg: 72, rElbowDeg: 40, weaponDeg: 60, lShoulderDeg: 30, lElbowDeg: -90, rHipDeg: -20, rKneeDeg: 60, lHipDeg: 70, lKneeDeg: 86 } }], [360, 'COIL_WINDUP', null, 160]),
  ], [cue(60, 'whoosh', [{ type: 'smear', at: [900, 330], angle: 180, sweep: -200, radius: 420, style: 'soul', dur: 200 }, { type: 'dust', at: [600, 330], amount: 0.8, color: '244,248,255' }]), cue(220, 'step', spray(560, 200))], STORM),
  // M09. Two: the claw, from above. He keeps what it gives him.
  move('clash_lock_closeup', 1150, { x: 820, view: 20, y: 370, zoom: 1.2 }, [act(monster(1010, { expression: 'shout' }), 'slamUp', [170, 'slamDown', 950, 80]), act(eclipse(680), 'COIL_WINDUP', [150, 'CLASH_BRACE', null, 100], [420, 'crouch', null, 160])],
    [hit(250, [800, 380], 90, { stop: 85, sfx: ['anvil', 'glass'], mark: 'crater', markAt: 690, size: 1.5, vfx: [{ type: 'goldSparks', at: [800, 380], amount: 1.6 }] }), cue(370, 'hum', [{ type: 'drain', at: 'kaelen.tip', dur: 700, amount: 2 }, { type: 'gravity', at: 'kaelen.tip', dur: 600, amount: 0.5 }])], STORM),
  // M10. Three: the heel, which was not in the lesson.
  move('dutch_combat', 1050, { x: 760, view: -40, y: 420 }, [act(monster(980), 'slamDown', [90, 'evadeR', null, 130, { turn: 0.5 }], [240, 'kick', 900, 80, { turn: -0.9 }]), act(eclipse(660), 'CLASH_BRACE', [330, 'freefall', 210, 560, { leap: 100, ease: 'linear', expression: 'pain' }])],
    [hit(320, [720, 440], 180, { stop: 90, blade: false, sfx: 'punch', vfx: [{ type: 'debris', at: [700, 380], amount: 0.8, color: '120,84,52' }] })], STORM),
  // M11. There is always something to stand on.
  move('worm_eye_cathedral', 1100, { x: 560, view: 30, y: 420, zoom: 1.0 }, [
    act(eclipse(520, { y: 700, scale: 0.72, expression: 'cold' }), 'freefall', [40, 'AIR_VAULT', 260, 340, { ease: 'linear', y: 660, turn: 0.9 }], [390, 'crouch', 236, 90, { y: 680 }], [560, 'DASH_LUNGE', 1160, 440, { ease: 'strike', y: 640 }]),
  ], [cue(0, 'whoosh', { type: 'rocks', dur: 1000 }), cue(400, ['step', 'glass'], [ice(210, 700, 1.6), { type: 'debris', at: [200, 720], amount: 1.8, color: '150,186,232' }], { shake: 'light' }), cue(560, ['bigHit', 'whoosh'], [ice(220, 680, 2.4), { type: 'speedlines', dur: 420, angle: 0, color: '255,214,120' }], { shake: 'heavy', kick: { angle: 0, power: 1 } })], STORM),
  // M12. He gives it back, with interest.
  move('low_angle_hero', 1250, { x: 880, view: 20, y: 390, zoom: 1.08 }, [act(monster(1060, { expression: 'shock' }), 'GUARD_LOW', [400, 'recoil', 1150, 260, { expression: 'pain' }]), act(eclipse(460, { y: 640, scale: 0.94, expression: 'shout' }), 'COIL_WINDUP', [30, null, 760, 250, { y: 800, ease: 'linear' }], [300, 'SLASH_EXTEND', 850, 75, { y: 850 }])],
    [hit(375, [980, 330], 38, cut(95, { sweep: 210, sfx: ['gong', 'glass'], vfx: [{ type: 'slash', at: [990, 340], angle: 38, dur: 620, style: 'eclipse' }, { type: 'shards', at: [990, 340], amount: 1.8, color: '224,234,255' }], amp: 95 })), blizzardSplit(375, [980, 330], 38)], GOLD),
  // ================================================================ PHASE 2
  // M13. The gate at his back opens in two colours.
  move('wide_establishing', 2300, { x: 860, view: 0, dur: 1800 }, [
    act(monster(620, { scale: 0.62, y: 862, turn: -0.4 }), 'loom', [700, null, null, 200, { turn: 0.9, expression: 'shock' }]), act(eclipse(330, { scale: 0.52, y: 852 }), 'GUARD_LOW'),
    ...[fire(1290, { scale: 0.5, turn: -0.8 }), water(1400, { scale: 0.48, turn: -0.8 }), wind(1190, { scale: 0.51, turn: -0.8 })].map((m, i) => act({ ...m, opacity: 0 }, 'GUARD_LOW', [520 + i * 120, null, m.x - 130, 500, { opacity: 1 }])),
  ], [cue(420, ['bigHit', 'ignite', 'splash'], [{ type: 'wave', at: [1430, 830], dur: 700, amount: 1.1 }, { type: 'fire', at: [1400, 760], angle: -110, dur: 1700, amount: 3 }, { type: 'splash', at: [1340, 850], amount: 1.8 }, { type: 'debris', at: [1400, 620], amount: 2.4, color: '120,140,190' }], { shake: 'cataclysm', flash: 'ember' })], STORM),
  // M14. Four arrows, one breath.
  move('whip_pan_dash', 1150, { x: 820, view: -24, y: 420 }, [act(wind(330), 'draw', [110, 'loose'], [230, 'draw', null, 60], [300, 'loose', null, 60], [390, 'draw', null, 60], [460, 'loose', null, 60], [550, 'draw', null, 60], [620, 'loose', null, 60]), act(monster(1130, { turn: -0.8 }), 'GUARD_LOW', [330, 'recoil', 1170, 160], [690, 'parryL', 1200, 120])],
    [...[0, 1, 2, 3].map((i) => cue(130 + i * 170, ['bow', 'gale'], { type: 'bolt', at: [450, 380], to: [1060, 330 + i * 60], dur: 170 })), hit(300, [1060, 330], 0, { stop: 75, blade: false, vfx: [{ type: 'gale', at: [900, 350], angle: 0, dur: 420, amount: 0.8 }] }), cue(470, 'clash', { type: 'sparks', at: [1070, 390], amount: 1 }, { shake: 'light' }), cue(640, 'clash', { type: 'sparks', at: [1070, 450], amount: 1 }, { shake: 'light' }), cue(810, 'clash', { type: 'sparks', at: [1070, 510], amount: 1.2 }, { shake: 'light' })], STORM),
  // M15. Behind the arrows, the archer's friend.
  move('dutch_combat', 1200, { x: 860, view: 34, y: 410 }, [act(monster(1070), 'COIL_WINDUP', [100, 'crossB'], [560, 'recoil', 1150, 220, { expression: 'pain' }]), act(fire(200, { expression: 'shout' }), 'DASH_LUNGE', [170, null, 700, 260, { ease: 'linear' }], [440, 'thrustR', 830, 80])],
    [cue(110, ['slash', 'clash'], [{ type: 'smear', at: 'vane.chest', angle: 180, sweep: 200, blade: 'vane.tipB', style: 'soul' }, { type: 'dust', at: [800, 420], amount: 1.8, color: '170,240,226' }]), rush(170, 0, '255,140,80'), hit(520, [980, 440], 0, { stop: 80, blade: 'tala.tip', style: 'crimson', sfx: ['ignite', 'quench'], vfx: [{ type: 'fire', at: [980, 440], angle: 0, dur: 560, amount: 5 }, { type: 'shards', at: [980, 440], amount: 1, color: '240,240,232' }] })], STORM),
  // M16. Her fire goes out on his iron, so she uses her foot.
  move('clash_lock_closeup', 1150, { x: 900, view: -12, y: 380, zoom: 1.24 }, [act(monster(1070), 'guard', [260, 'CLASH_BRACE'], [600, 'recoil', null, 160, { expression: 'pain' }]), act(fire(800), 'CLASH_BRACE', [420, 'kick', 850, 80, { y: 800 }], [560, 'AIR_VAULT', 520, 520, { leap: 150, ease: 'linear', y: 850 }])],
    [cue(40, ['clash', 'steam'], [{ type: 'steam', at: [930, 400], amount: 1 }, { type: 'grind', at: [930, 400], dur: 360 }]), hit(500, [990, 340], -20, { stop: 85, blade: false, sfx: ['punch', 'ignite'], vfx: [{ type: 'sparks', at: [1030, 230], amount: 2.4 }, { type: 'fire', at: [1030, 240], angle: -40, dur: 300, amount: 3 }] })], STORM),
  // M17. Thirty feet of the glacier, folded over and brought down.
  move('low_angle_hero', 1500, { x: 860, view: 14, y: 400 }, [act(monster(1090, { look: 0.6, expression: 'shock' }), 'guard', [640, 'crouch', null, 120]), act(water(420, { expression: 'shout', eyeGlow: '#bfe6ff' }), 'coil_anticipation', [160, 'slamUp', null, 220], [560, 'slamDown', null, 80])],
    [cue(200, ['splash', 'rumble'], { type: 'tide', at: [560, 760], to: [1080, 260], dur: 980, amount: 2.2 }, { tremor: { dur: 700, power: 0.5 } }), hit(660, [1080, 460], 90, { stop: 90, blade: false, sfx: ['splash', 'shatter'], mark: 'frost_crack', markAt: 1080, size: 1.6, vfx: [{ type: 'splash', at: [1080, 850], amount: 2.6 }, ice(1080, 460, 2.6)] })], STORM),
  // M18. He comes out of it as weather.
  move('wide_establishing', 1500, { x: 860, view: 0 }, [act(monster(980, { scale: 0.66, y: 862, expression: 'shout' }), 'crouch', [200, 'channel', null, 120, { y: 760 }]), act(water(460, { scale: 0.48, y: 852 }), 'guard', [320, 'recoil', 400, 260]), act(fire(620, { scale: 0.5, y: 852 }), 'guard', [320, 'SKID_RECOIL', 520, 320]), act(eclipse(320, { scale: 0.52, y: 852 }), 'GUARD_LOW')],
    [cue(0, 'hum'), hit(290, [980, 520], -90, { stop: 100, blade: false, sfx: ['roar', 'thunder', 'shatter'], mark: 'crater', markAt: 980, size: 2.4, vfx: [...choirBurst([980, 560], 2.2), ice(980, 560, 3), { type: 'debris', at: [980, 760], amount: 2.8, color: '130,150,200' }], amp: 110 }), cue(560, ['rumble', 'thunder'], { type: 'rocks', dur: 900 }, { tremor: { dur: 900, power: 0.9 } })], INFERNO),
  // M19. He wants the one who made the water.
  move('z_depth_rush', 900, { x: 760, view: -10, y: 390, zoom: 1.0 }, [act(monster(1300, { scale: 0.8, y: 880, expression: 'shout' }), 'DASH_LUNGE', [0, null, 900, 430, { ease: 'linear', scale: 1.02, y: 930 }], [430, 'slamUp', null, 160]), act(water(500, { expression: 'shock' }), 'recoil', [380, 'crouch', null, 160])],
    [rush(0, 180, '214,180,255', 700), cue(80, 'shatter', { type: 'debris', at: [1140, 700], amount: 2.4, color: '150,170,214' }), cue(330, 'step', spray(960, 180, 2), { shake: 'light' }), cue(560, ['choir', 'glint'], { type: 'drain', at: 'vane.hand', dur: 330, color: CORRUPT, amount: 1.6 })], SPLIT),
  // M20. One frayed chain, from a man who cannot stand up.
  move('whip_pan_dash', 1200, { x: 700, view: 26, y: 480, zoom: 1.12 }, [act(monster(1090, { expression: 'shout' }), 'slamUp', [380, 'SKID_RECOIL', 1050, 180, { expression: 'shock' }]), act(lira(170, { turn: 0.7, expression: 'shock' }), 'kneel'), act(wounded(300, { props: ['slashed'], tremble: 2 }), 'KNEEL_BROKEN', [60, 'slashUp', null, 110], [190, 'strikeAcross'], [420, 'KNEEL_BROKEN', null, 300])],
    [cue(190, ['chain', 'whoosh'], { type: 'whip', at: 'soren.hand', to: 'vane.feet', dur: 980, hold: true, style: 'chain' }), hit(370, [1030, 800], 180, { stop: 85, blade: false, sfx: 'chain', vfx: [spray(1030, 180, 2)] })], SPLIT),
  // M21. Half a second. He has done more with less.
  (() => {
    const run = act(eclipse(120), 'COIL_WINDUP', [130, 'DASH_LUNGE', 1500, 420, { ease: 'strike' }]);
    return move('macro_footwork', 640, { x: 560, view: -30, y: 640, zoom: 1.4 }, [echoes(run, 5, 120, 28), run], [cue(130, ['bigHit', 'step'], [spray(150, 180, 3), { type: 'debris', at: [180, 846], amount: 1.8, color: '255,170,110' }, { type: 'speedlines', dur: 480, angle: 0, color: '255,214,120' }], { shake: 'heavy', kick: { angle: 0, power: 1.1 }, scar: { type: 'crater', at: [180, 10], size: 0.9 } })], SPLIT);
  })(),
  // M22. Up, through the wrist.
  move('low_angle_hero', 1200, { x: 840, view: 18, y: 390, zoom: 1.06 }, [act(water(520, { expression: 'shock' }), 'crouch', [420, 'evadeL', 400, 260]), act(monster(1080, { expression: 'shout' }), 'slamUp', [120, 'slamDown', 1040, 200], [350, 'slashUp', 1110, 200, { expression: 'pain' }]), act(eclipse(420, { expression: 'shout' }), 'DASH_LUNGE', [0, 'COIL_WINDUP', 720, 200, { ease: 'linear' }], [270, 'slashUp', 790, 75, { ease: 'strike' }])],
    [hit(345, [930, 480], -74, cut(95, { sweep: 220, sfx: 'glass', vfx: [{ type: 'shards', at: [930, 440], amount: 1.8, color: '224,234,255' }] })), blizzardSplit(345, [930, 480], -74)], SPLIT),
  // M23. All the way round. Three blocks, three fountains.
  move('dutch_combat', 1500, { x: 800, view: -20, y: 410, zoom: 1.0 }, [
    act(water(300, { turn: 0.8 }), 'guard', [260, 'CLASH_BRACE', 260, 130]), act(eclipse(530), 'GUARD_LOW', [470, 'CLASH_BRACE', 490, 130]), act(monster(840, { expression: 'shout' }), 'COIL_WINDUP', [180, 'crossB', null, 80, { turn: -0.9 }], [380, null, null, 200, { turn: 0.9, pose: 'slashAcross' }], [700, 'crossB', null, 90, { turn: -0.6 }]), act(fire(1230, { turn: -0.8 }), 'guard', [690, 'CLASH_BRACE', 1280, 130]),
  ], [cue(180, ['slash', 'whoosh'], { type: 'smear', at: 'vane.chest', angle: 180, sweep: 340, blade: 'vane.tipB', style: 'soul', dur: 640 }), hit(280, [360, 420], 180, { stop: 75, blade: false, sfx: 'splash' }), cue(500, ['clash', 'anvil'], { type: 'goldSparks', at: [620, 420], amount: 2.4 }, { shake: 'heavy' }), cue(740, ['clash', 'ignite'], { type: 'sparks', at: [1120, 410], amount: 2.4 }, { shake: 'heavy' })], SPLIT),
  // M24. The rail goes, and Mayari goes with it, and the wind says no.
  move('high_angle_overlook', 1500, { x: 700, view: -14, zoom: 1.0 }, [
    act(water(430, { ...deep('high_angle_overlook', 0.6), expression: 'shock' }), 'SKID_RECOIL', [60, null, 260, 240], [300, 'freefall', 170, 330, { y: 980, ease: 'linear' }], [660, 'zero_g', 420, 560, { y: 560, ease: 'out', expression: 'neutral' }], [1230, 'crouch', null, 180, { y: deep('high_angle_overlook', 0.6).y, ease: 'linear' }]),
    act(wind(740, { ...deep('high_angle_overlook', 0.62), turn: -0.8 }), 'draw', [560, 'loose', null, 70], [760, 'reach', null, 200]), act(monster(1270, deep('high_angle_overlook', 0.74)), 'parryL'),
  ], [cue(40, ['shatter', 'rumble'], [{ type: 'debris', at: [240, 740], amount: 2.6, color: '140,160,206' }, { type: 'dust', at: [240, 760], amount: 1.8 }], { shake: 'cataclysm' }), cue(600, ['bow', 'gale'], [{ type: 'windring', at: [220, 800], angle: -90, dur: 800, amount: 1.1 }, { type: 'gale', at: [240, 780], angle: -70, dur: 800, amount: 1.3 }])], SPLIT),
  // M25. The smith looks at the work.
  { combat: true, duration: 2600, ...SPLIT, ambience: 'silence', cameraAngle: 'extreme_closeup', insert: { id: 'thermal-flaw' }, cues: [cue(0, 'heartbeat', undefined, { punch: { by: 0.08, dur: 600 } }), cue(900, 'hum'), cue(1500, 'glint'), cue(1900, 'heartbeat')] },
  // M26. Lesson One.
  move('extreme_closeup', 6800, { x: 800, view: 0, zoom: 2.1 }, [act(eclipse(800, { turn: 0.3, look: 0.4, expression: 'cold' }), 'idle_breathe', [4300, null, null, 260, { expression: 'angry' }])],
    [cue(200, 'anvil', undefined, { gain: 0.35 }), cue(1700, 'anvil', undefined, { gain: 0.35 }), cue(3200, 'anvil', undefined, { gain: 0.35 }), cue(4300, 'ignite')],
    { ...SPLIT, ambience: 'silence', line: say('a3e17_s02_kaelen_01', 'kaelen', 'whisper_mind', 'His father\'s cadence, coming out of his own mouth, whole. He has not lost a word of it. Clear and steady, not whispered.', 'Sa bawat bakal at kasinungalingan, may isang tuldok kung saan nagtatagpo ang init at ang rupok!', 'In every steel, and every lie, there is one point where the heat meets the flaw!', { at: 400 }) }),
  // ================================================================ PHASE 3
  // M27. Everyone who is still standing, and one who is not.
  { combat: true, duration: 1900, ...SPLIT, ambience: 'silence', cameraAngle: 'manga_eye_cutin', insert: { id: 'strips', faces: ['kaelen', 'lira', 'tala', 'mayari', 'zephyr'], look: [0, 0.3], snapAt: 900 }, cues: [...[0, 1, 2, 3, 4].map((i) => cue(i * 110, ['slash', i === 4 ? 'punch' : 'glint'], undefined, { shake: 'light', gain: 0.8 })), cue(1100, 'chain'), cue(1450, 'chain', undefined, { shake: 'light' })] },
  // M28. Everything she has, in one line.
  move('whip_pan_dash', 1350, { x: 820, view: 20, y: 410 }, [act(monster(1110, { expression: 'pain', tremble: 3 }), 'guard', [420, 'recoil', 1140, 260]), act(wounded(130, { tremble: 2, y: 860 }), 'KNEEL_BROKEN'), act(fire(420, { expression: 'shout', eyeGlow: '#ffb04a' }), 'COIL_WINDUP', [220, 'thrustR', 480, 80])],
    [cue(0, null, [{ type: 'mandala', at: [470, 420], kingdom: 'fire', dur: 1300, amount: 0.7 }, { type: 'whip', at: 'soren.hand', to: 'vane.feet', dur: 1340, hold: true }]), cue(290, ['ignite', 'beam', 'flare'], [{ type: 'beam', at: 'tala.hand', to: [1040, 400], dur: 1040, amount: 1.4, color: '255,90,50' }, { type: 'blaze', at: [1060, 430], dur: 900, amount: 1 }], { shake: 'heavy', flash: 'ember', kick: { angle: 0, power: 1 }, tremor: { dur: 1000, power: 0.4 } })], SPLIT),
  // M29. And then all the cold in the glacier.
  move('dutch_combat', 1400, { x: 880, view: -30, y: 400 }, [act(monster(1090, { props: HOT, expression: 'shout', tremble: 5 }), 'recoil'), act(water(470, { expression: 'shout', eyeGlow: '#bfe6ff' }), 'slamUp', [230, 'punchR', 530, 80])],
    [cue(180, 'splash', { type: 'tide', at: [600, 420], to: [1050, 420], dur: 760, amount: 1.8 }), hit(470, [1040, 420], 0, { stop: 95, blade: false, sfx: ['freeze', 'glass'], mark: 'frost_crack', markAt: 1080, size: 1.8, vfx: [{ type: 'frostcreep', at: [980, 400], to: [1240, 300], dur: 900, amount: 1.4 }, { type: 'steam', at: [1060, 460], amount: 1.6 }] }), cue(800, ['crackle', 'shatter'], ice(1060, 380, 1), { tremor: { dur: 560, power: 0.6 } })], SPLIT),
  // M30. The last thing he owns, all at once.
  move('low_angle_hero', 1700, { x: 860, view: 0, y: 380, zoom: 1.08, dur: 1500 }, [act(monster(860, { expression: 'shout', turn: -0.5, tremble: 5, graft: 1.36, eyeGlow: '#ffffff' }), 'channel', [500, 'slamUp', null, 260])],
    [cue(0, ['roar', 'choir'], [{ type: 'mandala', at: [860, 330], kingdom: 'falseSun', dur: 1700, amount: 1.1 }, { type: 'drain', at: 'vane.hand', dur: 1600, color: CORRUPT, amount: 2.2 }], { tremor: { dur: 1700, power: 0.8 } }), cue(900, 'thunder', undefined, { flash: 'white', shake: 'heavy' })], SPLIT),
  // M31. Three rings. Straight into it.
  move('over_shoulder_left', 1250, { x: 800, view: 0, y: 400, zoom: 1.2 }, [act(monster(1330, { scale: 0.6, y: 850, silhouette: true }), 'slamUp'), act(wind(420, { expression: 'shout' }), 'draw', [330, 'loose'])],
    [cue(360, ['bow', 'gale'], [620, 830, 1040].map((x, i): VfxCue => ({ type: 'windring', at: [x, 480], angle: 0, dur: 860, amount: 1.25 - i * 0.2 })), { shake: 'heavy', kick: { angle: 180, power: 0.8 } }), cue(420, 'whoosh', { type: 'gale', at: [820, 480], angle: 0, dur: 800, amount: 1.4 })], SPLIT),
  // M32. Through all three.
  (() => {
    const run = act(eclipse(40, { expression: 'shout' }), 'DASH_LUNGE', [60, null, 760, 330, { ease: 'linear' }], [400, null, 1560, 230, { ease: 'strike' }]);
    return move('z_depth_rush', 760, { x: 800, view: 0, y: 420, zoom: 1.02 }, [echoes(run, 6, 110, 26), run],
      [rush(0, 180, '255,232,170', 760), cue(0, ['gale', 'whoosh'], [400, 800, 1200].map((x): VfxCue => ({ type: 'windring', at: [x, 480], angle: 0, dur: 760, amount: 1.1 }))), ...[190, 370, 480].map((at, i) => cue(at, ['bigHit', 'glint'], { type: 'ring', at: [[400, 800, 1200][i], 480], amount: 1, color: SILVER }, { shake: 'light', kick: { angle: 0, power: 0.7 } }))], SPLIT);
  })(),
  // M33. Somebody else's hands on the hilt. 280 ms.
  move('extreme_closeup', 280, { x: 800, view: 0, y: 340, zoom: 1.5 }, [actor('daki', 900, { pose: 'reach', expression: 'warm', turn: -0.3, opacity: 0.55, y: 940, scale: 1.05 }), eclipse(740, { pose: 'coil_anticipation', expression: 'cold', turn: 0.5 })],
    [cue(0, 'anvil', { type: 'aura', at: [860, 420], dur: 280, color: '255,214,130', amount: 0.5 }, { gain: 0.5 })], { ...SPLIT, ambience: 'silence', grade: 'gold' }),
  // M34. Hip, shoulder, wrist. 130 ms.
  move('low_angle_hero', 330, { x: 780, view: 10, y: 440, zoom: 1.3 }, [act(eclipse(760, { expression: 'cold' }), 'DASH_LUNGE', [20, 'COIL_WINDUP', null, 130])],
    [cue(20, ['glint', 'freeze'], [{ type: 'gravity', at: 'kaelen.tip', dur: 300, amount: 0.6 }, { type: 'focuslines', at: [780, 420], dur: 320, color: '255,244,214' }], { punch: { by: 0.1, dur: 130 } })], { ...SPLIT, ambience: 'silence' }),
  // M35. HATINGGABI NG PALIHAN.
  move('dutch_combat', 2100, { x: 860, view: 0, y: 390, zoom: 1.04, dur: 900 }, [
    act(monster(1090, { expression: 'shout', graft: 1.36 }), 'slamUp', [90, 'slamDown', 1050, 130], [214, null, null, 1, { opacity: 0 }]), act(cracked(1050, { key: 'vaneShorn', props: ['severed', 'torn'], graft: undefined, opacity: 0, expression: 'shock' }), 'slamDown', [213, null, null, 1, { opacity: 1 }], [360, 'recoil', 1170, 420, { expression: 'pain' }]),
    act(eclipse(760, { expression: 'shout' }), 'COIL_WINDUP', [130, 'SLASH_EXTEND', 850, 80]),
  ], [hit(210, [980, 430], -52, cut(125, { sweep: 250, sfx: ['gong', 'shatter', 'glass'], amp: 130, vfx: [{ type: 'shards', at: [990, 420], amount: 3, color: '236,240,250' }, { type: 'shards', at: [1060, 360], amount: 2, color: '210,180,255' }, { type: 'slash', at: [980, 430], angle: -52, dur: 1100, style: 'eclipse' }, { type: 'slash', at: [980, 430], angle: 38, dur: 1100, style: 'eclipse' }] })).map((c) => (c.hitStop ? { ...c, ink: '255,206,90' } : c)), blizzardSplit(210, [980, 430], -52, 1.8), cue(420, ['roar', 'bigHit'], [{ type: 'flare', at: [980, 430], dur: 700 }, { type: 'debris', at: [1000, 480], amount: 2, color: '232,236,246' }], { shake: 'cataclysm', scar: { type: 'shards', at: [1060, 40], from: [990, 420], count: 30 } })],
  { ...SPLIT, line: say('a3e17_s02_kaelen_02', 'kaelen', 'open_sky', 'The name of the stroke, called after it has already landed. Full chest, no strain.', 'Panday-Eklipse: Hatinggabi ng Palihan!', 'Panday-Eklipse: Midnight of the Anvil!', { at: 520 }) }),
  // M36. The sky gets the news a little late. 450 ms.
  move('wide_establishing', 450, { x: 800, view: 0, y: 430, zoom: 1.0 }, [act(cracked(960, { scale: 0.62, y: 862, props: ['severed', 'torn'], graft: undefined }), 'recoil'), act(eclipse(700, { scale: 0.52, y: 852 }), 'SLASH_EXTEND')],
    [cue(0, ['bigHit', 'thunder'], [{ type: 'ring', at: [840, 420], amount: 3.4, color: SILVER, dur: 450 }], { shake: 'cataclysm', kick: { angle: -90, power: 1.4 } })], { ...SPLIT, backdrop: { spanBroken: true, clearAt: -260 } }),
  // M37. On his knees, in the pieces.
  move('low_angle_hero', 3600, { x: 900, view: 0, y: 450, zoom: 1.08, dur: 3400 }, [act(cracked(960, { props: ['severed', 'torn'], graft: undefined, expression: 'shock', eyeGlow: undefined, turn: -0.4 }), 'recoil', [260, 'kneel', null, 420, { ease: 'out' }], [1500, 'KNEEL_BROKEN', null, 700, { expression: 'sad' }])],
    [cue(620, ['step', 'bigHit'], [{ type: 'dust', at: [960, 850], amount: 1.4 }], { shake: 'heavy' }), cue(1300, ['rumble', 'shatter'], [{ type: 'steam', at: [1250, 760], amount: 2.4 }, { type: 'steam', at: [520, 760], amount: 2 }, { type: 'debris', at: [1300, 420], amount: 2.6, color: '90,100,140' }, { type: 'rocks', dur: 2200 }], { tremor: { dur: 2200, power: 0.6 } }), cue(3000, 'chain', undefined, { gain: 0.5 })], { ...SPLIT, backdrop: { spanBroken: true, clearAt: -9999 }, ambience: 'silence', light: { rim: '#d8e4ff', side: 1, brightness: 0.98 } }),
  // M38. One breath, white. No blood.
  move('medium_two_shot', 6200, { x: 800, view: 60, y: 420, zoom: 1.4, dur: 6000 }, [act(eclipse(700, { expression: 'closed', turn: 0.3 }), 'SLASH_EXTEND', [700, 'KNEEL_BROKEN', null, 900], [2500, 'rest', null, 900, { expression: 'neutral' }], [4000, null, null, 300, { expression: 'shock' }], [5000, null, null, 400, { expression: 'warm' }]), act(lira(1250, { expression: 'sad', turn: -0.8 }), 'walk_stride', [1500, null, 960, 2100, { ease: 'linear', move: 'walk' }], [3700, 'reach', null, 500, { expression: 'warm' }])],
    [cue(300, null, { type: 'drain', at: 'kaelen.tip', dur: 1700, amount: 1 }), cue(2700, 'steam', { type: 'steam', at: 'kaelen.head', amount: 0.35 }, { gain: 0.4 }), cue(4000, 'heartbeat'), cue(4700, 'lullaby', undefined, { gain: 0.5 })], { ...SPLIT, backdrop: { spanBroken: true, clearAt: -9999 }, ambience: 'silence', wind: 0.0003, light: { rim: '#ffe6b8', side: 1, brightness: 1 } }),
]);
moves.atLeast(38);
