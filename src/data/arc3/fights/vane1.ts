import type { Beat, VfxCue } from '../../../types/episode';
import { precisionFight } from '../../../engine/PrecisionFight';
import { eyeCut } from '../../combat';
import { act, cue, echoes, hit, move, rush } from '../../moves';
import { deep, say } from '../../shots';
import { CORRUPT, SILVER, VIOLET, choirBurst, cracked, kaelen, lira, soren, vane, wounded } from '../kit';

/**
 * VANE ON THE GLACIER, PART ONE
 * Phase 1: he is faster than both of them and he is using her voice.
 * Phase 2: the hammer and the tongs.
 * Phase 3: the blow that was meant for Lira, and who was standing there.
 */
const STORM = { light: { rim: '#cfe0ff', side: 1, brightness: 0.96 }, wind: 0.0022 } as const satisfies Partial<Beat>;
const PURPLE = { light: { rim: VIOLET, side: 1, brightness: 0.98 }, wind: 0.0022 } as const satisfies Partial<Beat>;
const BROKEN = { ...PURPLE, backdrop: { spanBroken: true } } as const satisfies Partial<Beat>;
const HUSH = { ...STORM, ambience: 'silence', wind: 0.0008 } as const satisfies Partial<Beat>;
const glaive = (stop: number, more: Partial<Parameters<typeof hit>[3]> = {}) => ({ blade: 'vane.tipB' as const, style: 'soul' as const, stop, ...more });
const blade = (stop: number, more: Partial<Parameters<typeof hit>[3]> = {}) => ({ blade: 'kaelen.tip' as const, style: 'frost' as const, stop, ...more });
const whip = (to: VfxCue['to'], dur: number, more: Partial<VfxCue> = {}): VfxCue => ({ type: 'whip', at: 'soren.hand', to, dur, ...more });
const ice = (x: number, y = 500, amount = 1.4): VfxCue => ({ type: 'shards', at: [x, y], amount, color: '176,206,240' });
const snowspray = (x: number, angle = -90, amount = 1.6): VfxCue => ({ type: 'kickup', at: [x, 850], amount, angle });

const moves = precisionFight('Kaelen and Soren vs. High-Inquisitor Vane', { whole: true });
export const vaneOne = moves([
  // ================================================================ PHASE 1
  // M01. He is over there. He is not over there.
  (() => {
    const run = act(vane(1300, { scale: 0.62, y: 860, expression: 'smirk' }), 'idle_breathe', [520, 'DASH_LUNGE', null, 90], [610, null, 520, 210, { ease: 'strike' }]);
    return move('wide_establishing', 1250, { x: 800, view: 0 }, [act(kaelen(330, { scale: 0.52, y: 852 }), 'GUARD_LOW'), act(soren(210, { scale: 0.54, y: 846 }), 'GUARD_LOW'), echoes(run, 5, -110, 30), run],
      [cue(120, 'thunder', undefined, { flash: 'white', shake: 'light' }), cue(520, 'glint'), cue(610, ['whoosh', 'bigHit'], [{ type: 'speedlines', dur: 420, angle: 180, color: '214,190,255' }, snowspray(1260, 0, 2.2)], { shake: 'heavy', scar: { type: 'crater', at: [1290, 20], size: 0.6 } })], STORM);
  })(),
  // M02. The blade arrives before he does.
  move('z_depth_rush', 820, { x: 780, view: 12, y: 420 }, [
    act(kaelen(560, { expression: 'shock' }), 'GUARD_LOW', [330, 'evadeL', 520, 130]), act(vane(1180, { expression: 'shout' }), 'DASH_LUNGE', [40, 'COIL_WINDUP', 940, 200], [350, 'crossB', 900]),
  ], [rush(0, 180, '214,190,255'), hit(420, [620, 300], 180, glaive(75, { sweep: 230, sfx: 'whoosh' }))], STORM),
  // M03. Fifteen degrees. It is enough.
  move('macro_footwork', 1050, { x: 690, view: -20, y: 620, zoom: 1.6 }, [
    act(kaelen(600), 'evadeL', [110, 'CLASH_BRACE', null, 100], [260, 'SKID_RECOIL', 540, 420]), act(vane(930), 'crossB', [240, 'loom']),
  ], [hit(200, [720, 470], 180, { stop: 90, blade: false, sfx: 'anvil', mark: 'crater', markAt: 590, size: 1.4, vfx: [snowspray(600, -160, 2.6), snowspray(600, -20, 2.6), { type: 'ring', at: [620, 840], amount: 1.8, color: '230,240,255' }, ice(620, 760)] })], STORM),
  // M04. Up the blind side.
  (() => {
    const run = act(soren(60, { turn: 0.9 }), 'DASH_LUNGE', [0, null, 640, 420, { ease: 'linear' }], [430, 'strikeAcross', 700]);
    return move('whip_pan_dash', 1050, { x: 800, view: 40, y: 430 }, [act(vane(1060, { turn: -0.6 }), 'crossB', [620, 'recoil', null, 200, { turn: 0.5 }]), echoes(run, 2, 110), run],
      [rush(0, 180), cue(490, ['chain', 'whoosh'], whip('vane.handB', 540, { hold: true })), cue(700, 'clash', { type: 'sparks', at: 'vane.handB', amount: 1.2 }, { shake: 'light', kick: { angle: 180, power: 0.6 } })], STORM);
  })(),
  // M05. He catches a flying chain the way other people catch a door.
  move('dutch_combat', 1250, { x: 820, view: -34, y: 420 }, [
    act(vane(1080, { turn: -0.8, expression: 'smirk' }), 'recoil', [150, 'grab', null, 90], [420, 'punchL', 1040, 80]), act(soren(480), 'strikeAcross', [510, 'SKID_RECOIL', 200, 460, { expression: 'pain' }]),
  ], [cue(0, 'chain', whip('vane.hand', 520, { hold: true })), cue(240, 'clash', { type: 'sparks', at: [980, 430], amount: 1 }, { shake: 'light' }), hit(500, [560, 440], 180, { stop: 95, sfx: ['punch', 'chain'], vfx: [{ type: 'ring', at: [860, 430], amount: 0.7, color: CORRUPT }, { type: 'ring', at: [700, 435], amount: 0.8, color: CORRUPT }, snowspray(420, 180, 2)] })], PURPLE),
  // M06. Round, and up, for the neck.
  move('low_angle_hero', 1000, { x: 820, view: 30, y: 410 }, [
    act(vane(1120, { turn: -0.4 }), 'loom', [330, 'guard', null, 120, { turn: -0.9 }]), act(kaelen(500), 'evadeR', [80, 'COIL_WINDUP', 700, 200], [330, 'SLASH_EXTEND', 830]),
  ], [rush(80), hit(400, [990, 330], -48, blade(75, { sweep: 190 }))], STORM),
  // M07. The sword that cuts everything meets something that will not be cut.
  move('clash_lock_closeup', 1350, { x: 920, view: 8, y: 350, zoom: 1.5 }, [
    act(vane(1090, { turn: -0.8, expression: 'smirk' }), 'guard', [90, 'parryL', null, 90]), act(kaelen(780, { expression: 'shock', tremble: 2 }), 'SLASH_EXTEND', [130, 'CLASH_BRACE', 800, 120]),
  ], [hit(170, [940, 350], 0, { stop: 90, blade: false, sfx: ['anvil', 'glass'], vfx: [{ type: 'shadowSparks', at: [940, 350], amount: 1.8 }, { type: 'goldSparks', at: [940, 350], amount: 1 }] }), cue(300, ['crackle', 'choir'], [{ type: 'grind', at: [940, 350], dur: 950, amount: 1.4 }, { type: 'choir', at: [940, 350], dur: 950, amount: 0.7 }], { tremor: { dur: 950, power: 0.4 } })], PURPLE),
  // M08. He wants Kaelen to know what the arm is made of.
  move('extreme_closeup', 6200, { x: 800, view: 10, y: 235, zoom: 1.8 }, [act(vane(800, { turn: -0.5, expression: 'smirk' }), 'parryL', [2900, null, null, 300, { expression: 'cold' }])],
    [cue(0, 'crackle', { type: 'grind', at: [560, 420], dur: 5800, amount: 0.7 }), cue(3100, 'lullaby', undefined, { gain: 0.35 })],
    { ...PURPLE, ambience: 'silence', line: say('a3e16_s02_vane_01', 'vane', 'open_sky', 'Tender, almost paternal, his face inches from the edge. He savours "awit".', 'Ang talim mo ay lumalamon ng init, panday. Ngunit ang bisig ko ay gawa sa awit ng sarili mong kapatid!', 'Your blade devours heat, smith. But my arm is made of your own sister\'s song!', { at: 300 }) }),
  // M09. Her voice, turned inside out, at no distance at all.
  move('z_depth_rush', 1150, { x: 800, view: 0, y: 410 }, [
    act(vane(1060, { expression: 'shout' }), 'COIL_WINDUP', [260, 'punchL', 980, 70]), act(kaelen(700), 'CLASH_BRACE', [350, 'recoil', 420, 320, { expression: 'pain', leap: 60 }]),
  ], [cue(40, ['hum', 'choir'], [{ type: 'drain', at: 'vane.hand', dur: 280, color: CORRUPT, amount: 1.4 }]), hit(330, [780, 440], 180, { stop: 100, sfx: ['choir', 'thunder'], vfx: choirBurst([780, 440], 1.4), amp: 120 })], PURPLE),
  // M10. Thirty feet of bridge, and then no more bridge.
  move('low_angle_hero', 1500, { x: 640, toX: 420, view: -60, y: 470, zoom: 1.12, dur: 1100 }, [act(kaelen(1300, { expression: 'pain' }), 'SKID_RECOIL', [0, null, 420, 1050, { ease: 'out', move: 'skid' }], [1060, 'KNEEL_BROKEN', null, 260])],
    [cue(0, ['whoosh', 'slash'], [{ type: 'grind', at: 'kaelen.tip', dur: 1050, amount: 1.6 }, { type: 'speedlines', dur: 700, angle: 0 }], { scar: [{ type: 'slice', at: [1050, 20], size: 1.2 }, { type: 'slice', at: [780, 26], size: 1.2 }, { type: 'slice', at: [540, 20], size: 1 }] }), cue(1050, ['clash', 'step'], [ice(360, 780), { type: 'debris', at: [300, 840], amount: 1.2, color: '150,180,220' }], { shake: 'heavy', kick: { angle: 180, power: 0.8 } })], STORM),
  // M11. A figure of eight with a storm in it.
  move('low_angle_hero', 1350, { x: 860, view: 20, y: 400 }, [act(vane(860, { expression: 'shout', turn: -0.2 }), 'slashUp', [130, 'crossB', null, 180], [430, 'slashUpL', null, 160], [600, 'crossB', null, 180], [900, 'slashAcross', null, 160])],
    [cue(180, ['slash', 'whoosh'], { type: 'smear', at: 'vane.chest', angle: 10, sweep: 300, blade: 'vane.tipB', style: 'soul', dur: 320 }), cue(340, ['glass', 'shatter'], [ice(1240, 460, 2), { type: 'debris', at: [1240, 700], amount: 1.4, color: '170,200,240' }], { shake: 'heavy' }), cue(640, ['slash', 'whoosh'], { type: 'smear', at: 'vane.chest', angle: 170, sweep: -300, blade: 'vane.tipB', style: 'soul', dur: 320 }), cue(800, ['glass', 'shatter'], [ice(470, 460, 2), { type: 'debris', at: [470, 700], amount: 1.4, color: '170,200,240' }], { shake: 'heavy' })], PURPLE),
  // ================================================================ PHASE 2
  // M12. He has been waiting ten years to say this.
  move('medium_two_shot', 5600, { x: 720, view: -40, y: 400, zoom: 1.36 }, [act(kaelen(560, { expression: 'pain', turn: 0.8 }), 'KNEEL_BROKEN', [900, 'GUARD_LOW', null, 700, { expression: 'shock', turn: 0.9 }], [3600, null, null, 200, { expression: 'smirk' }]), act(soren(260, { expression: 'pain', turn: 0.7 }), 'rest', [0, 'walk_stride', 900, 1300, { ease: 'linear', move: 'walk' }], [1320, 'GUARD_LOW', null, 400, { expression: 'smirk', turn: -0.4 }], [4200, null, null, 260, { turn: 0.8, expression: 'cold' }])],
    [cue(500, 'step'), cue(1000, 'step'), cue(1500, 'chain')],
    { ...HUSH, line: say('a3e16_s02_soren_01', 'soren', 'open_sky', 'Blood on his lip and, for the first time in the story, a boy\'s grin in his voice.', 'Tulad noong bata tayo sa palihan, Kaelen. Ikaw ang martilyo, ako ang sipit!', 'Like when we were boys at the anvil, Kaelen. You are the hammer, I am the tongs!', { at: 900 }) }),
  // M13.
  eyeCut('kaelen', 'soren', { ...STORM, cast: [kaelen(560, { pose: 'stance_low_guard' }), soren(900, { pose: 'stance_low_guard' })] }, 1200),
  // M14. One low, one high.
  (() => {
    const low = act(soren(200), 'DASH_LUNGE', [40, null, 760, 560, { ease: 'linear' }]);
    const high = act(kaelen(60, { scale: 0.92 }), 'DASH_LUNGE', [40, null, 360, 300, { ease: 'linear' }], [340, 'crouch', 380, 70, { y: 740 }], [430, 'AIR_VAULT', 800, 520, { y: 760, leap: 90 }]);
    return move('whip_pan_dash', 1000, { x: 740, view: 20, y: 440 }, [act(vane(1290, { scale: 0.9, y: 900 }), 'guard'), echoes(high, 3, 90), high, echoes(low, 3, 110), low],
      [rush(40, 180), cue(60, 'step', snowspray(160, 180)), cue(350, ['step', 'shatter'], [ice(380, 760, 1.2)], { shake: 'light' }), cue(440, 'whoosh')], STORM);
  })(),
  // M15. Flat on his back under a turning blade, with a handful of winter.
  move('dutch_combat', 1100, { x: 800, view: -30, y: 470 }, [
    act(vane(1060), 'COIL_WINDUP', [250, 'sweepL', 1010, 80], [560, 'recoil', 1090, 200, { expression: 'pain' }]),
    act(soren(420), 'DASH_LUNGE', [40, 'slide', 860, 620, { ease: 'linear', joints: { pelvisOffsetY: 236, torsoDeg: -45, headDeg: 30, rShoulderDeg: 70, rElbowDeg: 20, weaponDeg: 0, lShoulderDeg: 100, lElbowDeg: 20, rHipDeg: 86, rKneeDeg: 14, lHipDeg: 74, lKneeDeg: 84 } }], [560, 'kick', 900, 80]),
  ], [hit(330, [760, 560], 180, glaive(75, { sweep: 260 })), cue(560, ['step', 'steam'], [{ type: 'kickup', at: [940, 760], amount: 2.4, angle: -60 }, { type: 'dust', at: [1060, 330], amount: 1.2, color: '240,246,255' }])], STORM),
  // M16. The hammer.
  move('clash_lock_closeup', 1050, { x: 920, view: 18, y: 380, zoom: 1.2 }, [
    act(vane(1060, { expression: 'pain' }), 'recoil', [140, 'guard', null, 120], [340, 'crouch', null, 90]), act(kaelen(740, { y: 700, scale: 0.94 }), 'slamUp', [230, 'slamDown', 860, 80, { y: 850 }], [420, 'CLASH_BRACE', 850, 120]),
  ], [hit(310, [980, 420], 90, blade(90, { sfx: 'anvil', mark: 'crater', markAt: 1040, size: 1.1 })), cue(460, 'crackle', { type: 'grind', at: [980, 440], dur: 560 }, { tremor: { dur: 540, power: 0.4 } })], STORM),
  // M17. The tongs.
  move('macro_footwork', 1050, { x: 900, view: -70, y: 560, zoom: 1.35 }, [
    act(vane(1130, { turn: -0.6 }), 'crouch', [420, 'recoil', 1110, 160]), act(soren(640), 'crouch', [80, 'slashUp', 640, 120], [240, 'strikeAcross'], [440, 'shove', 560, 200, { turn: 0.9, joints: { pelvisOffsetY: 120, torsoDeg: -40, headDeg: 26, rShoulderDeg: 92, rElbowDeg: -10, weaponDeg: 0, lShoulderDeg: 88, lElbowDeg: -14, rHipDeg: 34, rKneeDeg: 26, lHipDeg: 62, lKneeDeg: 12 } }]),
  ], [cue(80, 'whoosh', snowspray(640)), cue(240, ['chain', 'whoosh'], whip('vane.hand', 800, { hold: true })), cue(450, ['clash', 'step'], [{ type: 'debris', at: [720, 846], amount: 1, color: '160,180,214' }], { shake: 'heavy', kick: { angle: 180, power: 0.7 } })], STORM),
  // M18. Two seconds. Neither of them breathes.
  move('dutch_combat', 2200, { x: 860, view: 24, y: 410, zoom: 1.12, dur: 2100 }, [
    act(vane(930, { expression: 'shout', turn: -0.1, tremble: 4 }), 'slamDown'), act(kaelen(1240, { turn: -0.8, expression: 'shout', tremble: 3 }), 'CLASH_BRACE', [900, 'shove', 1215, 700]), act(soren(480, { expression: 'pain', tremble: 3 }), 'shove', [900, null, 440, 900]),
  ], [cue(0, ['chain', 'clash'], [whip('vane.hand', 2150, { hold: true }), { type: 'grind', at: [1100, 430], dur: 2100, amount: 1.2 }], { tremor: { dur: 2150, power: 0.55 } }), cue(500, 'heartbeat'), cue(1200, ['crackle', 'heartbeat'], ice(930, 830, 0.8), { scar: { type: 'frost', at: [930, 20], size: 1.4 } }), cue(1700, 'roar')], PURPLE),
  // M19. Down the shaft, and then his father's ring.
  move('low_angle_hero', 1200, { x: 900, view: -20, y: 390, zoom: 1.24 }, [
    act(vane(1070, { expression: 'shock' }), 'guard', [430, 'recoil', 1150, 220]), act(kaelen(640), 'CLASH_BRACE', [60, 'COIL_WINDUP', 780, 200], [340, 'thrustR', 860, 70]),
  ], [cue(60, ['slash', 'crackle'], { type: 'grind', at: [900, 420], dur: 260 }), hit(410, [1010, 430], 0, { stop: 95, sfx: ['gong', 'shatter'], vfx: [{ type: 'goldSparks', at: [1010, 430], amount: 2.4 }, { type: 'shards', at: [1010, 430], amount: 1.4, color: '240,240,232' }, { type: 'flare', at: [1010, 430], dur: 300 }], amp: 90 })], STORM),
  // M20. Two paces. Nobody alive had made him take one.
  move('low_angle_hero', 1700, { x: 1000, view: 30, y: 360, zoom: 1.3, dur: 1500 }, [act(cracked(960, { expression: 'pain', turn: -0.6 }), 'SKID_RECOIL', [0, null, 1080, 420, { ease: 'out' }], [520, 'cough', null, 200], [1080, 'loom', null, 240, { expression: 'shout' }])],
    [cue(140, 'step', snowspray(1040, 0)), cue(560, 'cough', { type: 'mud', at: [1000, 300], amount: 0.7, color: '104,44,150' }), cue(1080, ['roar', 'crackle'], { type: 'aura', at: 'vane.chest', dur: 600, color: CORRUPT, amount: 1.2 }, { shake: 'heavy', tremor: { dur: 600, power: 0.5 } })], PURPLE),
  // M21. The palm, flat on the ice.
  move('worm_eye_cathedral', 1450, { x: 900, view: 0, y: 420 }, [act(cracked(940, { expression: 'shout' }), 'slamUp', [260, 'slamDown', null, 80], [380, 'kneel', null, 160])],
    [hit(350, [860, 820], 90, { stop: 90, sfx: ['choir', 'shatter'], mark: 'crater', markAt: 880, size: 1.8, vfx: [{ type: 'frostcreep', at: [860, 846], to: [180, 846], dur: 1000, amount: 0.8 }, { type: 'frostcreep', at: [900, 846], to: [1560, 846], dur: 1000, amount: 0.8 }, ...choirBurst([870, 800], 1)] }), cue(600, ['crackle', 'rumble'], undefined, { tremor: { dur: 850, power: 0.7 } })], PURPLE),
  // M22. CHOIR-ROAR.
  move('wide_establishing', 1750, { x: 800, view: 0 }, [
    act(cracked(860, { scale: 0.66, y: 862, expression: 'shout' }), 'kneel', [240, 'channel', null, 160]), act(kaelen(1160, { scale: 0.56, y: 852, turn: -0.8 }), 'CLASH_BRACE', [380, 'freefall', 1500, 620, { leap: 210, ease: 'linear', expression: 'pain' }], [1000, 'fallen', null, 140]), act(soren(480, { scale: 0.57, y: 852 }), 'shove', [390, 'freefall', 150, 560, { leap: 150, ease: 'linear', expression: 'pain' }], [960, 'KNEEL_BROKEN', null, 200]),
  ], [cue(0, ['hum', 'choir'], [{ type: 'drain', at: 'vane.chest', dur: 340, amount: 2, color: CORRUPT }, whip('vane.hand', 430, { hold: true, breakAt: 360 })]),
    hit(360, [860, 640], -90, { stop: 105, sfx: ['roar', 'thunder', 'shatter'], vfx: [...choirBurst([860, 640], 2), ...[320, 520, 700, 1040, 1230, 1420].map((x): VfxCue => ({ type: 'frostcreep', at: [x, 860], to: [x + (x - 860) * 0.28, 430 + Math.abs(x - 860) * 0.25], dur: 1100, amount: 1.1 })), { type: 'debris', at: [860, 700], amount: 2.8, color: '90,100,140' }], amp: 130 }),
    cue(470, 'chain', { type: 'debris', at: [640, 520], amount: 1.2, color: '214,222,236' }), cue(1000, 'punch', { type: 'dust', at: [1500, 850], amount: 1.4 }, { shake: 'light', scar: [{ type: 'shards', at: [560, 40], from: [860, 700], count: 12 }, { type: 'shards', at: [1160, 40], from: [860, 700], count: 12 }] })], BROKEN),
  // ================================================================ PHASE 3
  // M23. The snow clears for one second, and it is the wrong second.
  move('high_angle_overlook', 2100, { x: 860, view: 20, zoom: 1.1, dur: 1700 }, [
    act(cracked(1220, { ...deep('high_angle_overlook', 0.74), turn: -0.2, expression: 'angry' }), 'loom', [900, null, null, 180, { turn: -0.9, look: -0.8 }]), lira(480, { ...deep('high_angle_overlook', 0.56), turn: 0.6, pose: 'crouch', expression: 'shock' }),
  ], [cue(0, 'gale', { type: 'dust', at: [500, 760], amount: 1.4, color: '232,240,255' }), cue(900, ['glint', 'heartbeat'], [{ type: 'focuslines', at: [480, 640], dur: 1100, color: '255,236,120' }])], { ...BROKEN, ambience: 'silence' }),
  // M24. A meteor in white armour.
  (() => {
    const fly = act(cracked(1420, { y: 880, scale: 0.7, expression: 'shout' }), 'AIR_VAULT', [40, null, 760, 820, { y: 950, scale: 0.94, leap: 10, ease: 'linear' }], [600, 'COIL_WINDUP', null, 150]);
    return move('z_depth_rush', 1000, { x: 760, view: 0, y: 380, zoom: 0.98 }, [act(kaelen(1300, { scale: 0.7, y: 800, turn: -0.8 }), 'fallen', [420, 'reach', null, 240, { expression: 'shock' }]), echoes(fly, 3, -110), fly, lira(300, { expression: 'shock', turn: 0.8, pose: 'recoil', scale: 0.96 })],
      [rush(0, 180, '222,206,255', 1000), cue(40, ['whoosh', 'step'], snowspray(1400, 0, 2.2), { shake: 'heavy' }), cue(620, 'glint')], BROKEN);
  })(),
  // M25. Ten feet.
  move('extreme_closeup', 2100, { x: 800, view: -30, y: 330, zoom: 1.6 }, [act(kaelen(800, { turn: -0.8, expression: 'pain', props: ['notes', 'baga'] }), 'KNEEL_BROKEN', [260, 'DASH_LUNGE', null, 240, { expression: 'shout' }])],
    [cue(200, 'step'), cue(300, null, { type: 'focuslines', at: [800, 300], dur: 1700 }, { tremor: { dur: 1500, power: 0.4 } })],
    { ...BROKEN, line: say('a3e16_s02_kaelen_01', 'kaelen', 'open_sky', 'Everything he has. The name torn in half by the wind.', 'Liraaaa!!', 'Liraaaa!!', { at: 260 }) }),
  // M26. Somebody is nearer.
  (() => {
    const run = act(soren(-120, { expression: 'angry', props: ['noChains'] }), 'DASH_LUNGE', [0, null, 640, 420, { ease: 'linear' }], [420, 'reach', 760, 160]);
    return move('whip_pan_dash', 720, { x: 760, view: 30, y: 440 }, [act(cracked(1330, { expression: 'shout' }), 'COIL_WINDUP', [300, null, 1190, 400, { ease: 'linear' }]), lira(960, { turn: 0.6, pose: 'recoil', expression: 'shock' }), echoes(run, 4, 120, 24), run],
      [rush(0, 180, '236,242,255', 720), cue(0, 'step', snowspray(100, 180, 2)), cue(300, 'step', snowspray(560, 180, 2))], BROKEN);
  })(),
  // M27. A burning beam, two boys, and the arm that went up.
  { combat: true, duration: 3400, ambience: 'silence', grade: 'sepia', ambient: ['embers'], wind: 0, locationId: 'black_cinder_forge', light: { rim: '#ff9a4a', side: 1, brightness: 1.04 }, cameraAngle: 'manga_eye_cutin', view: 50, camera: { from: { x: 800, y: 560, zoom: 1.6, rot: -3 }, to: { zoom: 1.8, rot: 1 }, ease: 'linear' },
    cast: [{ who: 'sorenKid', x: 960, y: 850, pose: 'crouch', expression: 'shock', turn: -0.7 }, { who: 'kaelenKid', x: 700, y: 850, pose: 'guard', expression: 'pain', turn: 0.5, keys: [{ at: 900, pose: 'reachUp', expression: 'shout', dur: 160 }] }],
    cues: [cue(0, 'glint', undefined, { flash: 'white', gain: 0.5 }), cue(200, 'crackle', { type: 'fire', at: [760, 250], dur: 3000, angle: -90, amount: 4 }), cue(940, ['punch', 'ignite'], { type: 'sparks', at: [760, 330], amount: 1.6 }, { shake: 'light' }), cue(2300, 'heartbeat'), cue(3200, null, undefined, { flash: 'white' })] },
  // M28. DEVASTATING CLEAVE.
  move('dutch_combat', 2300, { x: 860, view: 0, y: 400, zoom: 1.12, dur: 700 }, [
    act(cracked(1130, { expression: 'shout' }), 'COIL_WINDUP', [250, 'crossB', 1060, 80], [900, null, null, 200, { expression: 'shock' }]), lira(520, { turn: 0.7, pose: 'recoil', expression: 'shock' }),
    act(soren(740, { props: ['noChains'], expression: 'closed' }), 'guard', [335, null, null, 1, { opacity: 0 }]), act(wounded(740, { key: 'sorenCut', opacity: 0, tremble: 3 }), 'recoil', [334, null, null, 1, { opacity: 1 }], [470, 'grab', 760, 160]),
  ], [hit(330, [800, 420], 215, glaive(120, { sweep: 240, sfx: ['slash', 'gong'], amp: 130 })), cue(470, ['clash', 'heartbeat'], [{ type: 'slash', at: [780, 420], angle: 215, dur: 700, style: 'crimson' }, { type: 'smear', at: [780, 440], angle: 200, sweep: 120, radius: 260, style: 'crimson', dur: 420 }, { type: 'mud', at: [780, 440], angle: 200, amount: 1.6, color: '176,20,36' }], { ink: '150,8,20' }), cue(1500, 'heartbeat')], { ...BROKEN, ambience: 'silence' }),
  // M29. No longer.
  move('clash_lock_closeup', 5400, { x: 900, view: 6, y: 330, zoom: 1.6 }, [cracked(1090, { expression: 'shock', pose: 'crossB', turn: -0.7, tremble: 1 }), wounded(770, { turn: 0.7, pose: 'grab', tremble: 1.6, keys: [{ at: 900, expression: 'smirk', dur: 500 }] })],
    [cue(0, 'heartbeat'), cue(1500, 'heartbeat'), cue(3400, 'heartbeat')],
    { ...BROKEN, ...HUSH, backdrop: { spanBroken: true }, line: say('a3e16_s02_soren_02', 'soren', 'open_sky', 'Smiling. Long gaps where the breath should be. The name last, spat gently, like a debt returned.', 'Hindi na... ako... aso mo, Vane.', 'I am... no longer... your dog, Vane.', { at: 1000 }) }),
  // M30. The blade comes out, and he goes down into her arms.
  move('low_angle_hero', 2300, { x: 660, view: -30, y: 480, zoom: 1.12, dur: 1400 }, [
    act(cracked(1150, { expression: 'angry' }), 'crossB', [130, 'COIL_WINDUP', null, 120], [330, 'kick', 1080, 80]), act(lira(330, { turn: 0.8, expression: 'shock' }), 'reach', [900, 'kneel', 350, 360, { expression: 'pain' }]), act(wounded(790, { turn: 0.6 }), 'grab', [400, 'SKID_RECOIL', 500, 380], [860, 'KNEEL_BROKEN', 480, 300]),
  ], [cue(130, 'slash', { type: 'mud', at: [800, 440], angle: 20, amount: 1, color: '176,20,36' }), hit(400, [820, 460], 180, { stop: 85, sfx: 'punch' }), cue(880, ['step', 'heartbeat'], [{ type: 'dust', at: [480, 850], amount: 0.8, color: '232,240,255' }]), cue(1000, null, { type: 'mud', at: [500, 800], angle: 90, amount: 1.2, color: '150,14,30' })], BROKEN),
  // M31. Between them.
  move('low_angle_hero', 2700, { x: 760, view: 20, y: 400, zoom: 1.2, dur: 2200 }, [
    lira(330, { scale: 0.9, y: 830, turn: 0.8, pose: 'kneel', expression: 'shock', blur: 1.5 }), wounded(450, { scale: 0.92, y: 836, turn: 0.4, pose: 'kneel_exhausted', blur: 1.5 }),
    act(kaelen(1500, { turn: -0.6, props: ['notes', 'baga', 'brandLit'] }), 'DASH_LUNGE', [0, 'SKID_RECOIL', 820, 460, { ease: 'out', move: 'skid' }], [560, 'GUARD_LOW', null, 220, { turn: 0.9 }]),
  ], [cue(0, ['whoosh', 'step'], [snowspray(1100, 0, 2.4)]), cue(460, 'step', snowspray(800, 180, 1.8), { shake: 'light' }), cue(1050, ['ignite', 'heartbeat'], [{ type: 'flare', at: 'kaelen.handB', dur: 260, amount: 0.45 }, { type: 'steam', at: 'kaelen.handB', amount: 0.8 }, { type: 'goldSparks', at: 'kaelen.handB', amount: 1.2 }], { tremor: { dur: 1500, power: 0.5 } }), cue(1900, 'heartbeat')], { ...BROKEN, light: { rim: '#fff2cc', side: 1, brightness: 1 } }),
  // M32. Two small hands on his back.
  move('extreme_closeup', 8600, { x: 800, view: 0, y: 330, zoom: 1.45 }, [lira(960, { y: 830, turn: -0.7, pose: 'reach', expression: 'sad', keys: [{ at: 2600, expression: 'warm' }, { at: 5200, expression: 'shout' }, { at: 7000, expression: 'warm' }] }), kaelen(680, { turn: 0.2, pose: 'rest', expression: 'pain', tremble: 3, props: ['notes', 'baga', 'brandLit'], keys: [{ at: 3200, expression: 'shock' }, { at: 6400, expression: 'closed' }] })],
    [cue(400, 'heartbeat'), cue(1200, 'choir', [{ type: 'choir', at: [840, 620], dur: 7200, amount: 0.7 }, { type: 'aura', at: 'kaelen.feet', dur: 7200, color: SILVER, amount: 0.9 }]), cue(5200, 'lullaby', { type: 'mandala', at: [800, 420], kingdom: 'prism', dur: 3300, amount: 0.8 }, { gain: 0.7 })],
    { ...HUSH, wind: 0.0002, backdrop: { spanBroken: true }, light: { rim: '#f2f6ff', side: -1, brightness: 1.06 }, line: say('a3e16_s02_lira_01', 'lira', 'open_sky', 'Shaking, and not letting go. It starts as a plea and ends as a vow: she is the strong one now.', 'Huwag mong hayaang lamunin ng dilim ang alaala mo, Kuya. Ako ang magiging alaala mo ngayon!', 'Do not let the dark devour your memories, Brother. I will be your memory now!', { at: 900 }) }),
]);
moves.atLeast(32);
