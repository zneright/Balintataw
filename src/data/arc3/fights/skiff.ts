import type { Beat } from '../../../types/episode';
import { precisionFight } from '../../../engine/PrecisionFight';
import { eyeCut } from '../../combat';
import { act, cue, echoes, hit, move, rush } from '../../moves';
import { ICE, LUNAR, VIOLET, feathers, harpy, kaelen, mayari, sleet, snuffed, soren, swap, tala, zephyr } from '../kit';

/**
 * SKY-SKIFF AMBUSH
 * Three scouts with silver wings, five people on an iron deck, and two of the
 * five finding out that their hands still remember each other.
 */
const DECK = { light: { rim: VIOLET, side: 1, brightness: 0.98 }, wind: -0.002, wet: 0.5 } as const satisfies Partial<Beat>;
const COLD = { ...DECK, light: { rim: ICE, side: 1, brightness: 1 } } as const satisfies Partial<Beat>;
const YARD = { ...DECK, backdrop: { rigging: true } } as const satisfies Partial<Beat>;

const moves = precisionFight('Sky-Skiff Ambush', { whole: true });
export const skiffFight = moves([
  // M01. The lightning lets go of them.
  move('high_angle_overlook', 1500, { x: 800, view: 0, y: 440, zoom: 1.0, dur: 1300 }, [
    ...([[430, 1, 0], [800, 2, 70], [1190, 3, 140]] as const).map(([x, n, late]) => act(harpy(x + 260, n, { y: 60, scale: 0.16, silhouette: true, eyeGlow: '#c9a0ff' }), 'dive', [260 + late, null, x, 400, { y: 520, scale: 0.4, ease: 'strike' }], [680 + late, 'AIR_VAULT', x - 60, 640, { y: 640, scale: 0.52, ease: 'linear' }])),
  ], [cue(60, ['thunder', 'bigHit'], { type: 'flare', at: [900, 120], dur: 500, amount: 1.4 }, { flash: 'white', shake: 'heavy' }), cue(260, ['whoosh', 'glint'], { type: 'speedlines', dur: 520, angle: 100, color: '200,170,255' }), cue(700, 'chain')], { ...DECK, backdrop: { aloft: true } }),
  // M02. One of them picks you.
  move('z_depth_rush', 1050, { x: 800, view: 0, y: 420, zoom: 1.0, dur: 900 }, [act(harpy(1080, 1, { y: 330, scale: 0.16, eyeGlow: '#c9a0ff' }), 'dive', [120, 'DASH_LUNGE', 830, 350, { y: 1130, scale: 1.25, ease: 'strike' }], [500, 'SLASH_EXTEND', 780, 70, { y: 1240, scale: 1.45 }])],
    [cue(120, ['whoosh', 'gale'], { type: 'focuslines', dur: 820, color: '214,196,255' }), cue(480, ['slash', 'chain'], { type: 'smear', at: 'harpy1.chest', blade: 'harpy1.tip', angle: 200, sweep: -200, style: 'steel', dur: 300 }, { shake: 'heavy', kick: { angle: 180, power: 1 } })], DECK),
  // M03. He puts his foot down.
  move('macro_footwork', 900, { x: 760, view: 0, y: 700, zoom: 2.1, dur: 760 }, [act(kaelen(740), 'coil_anticipation', [90, 'stomp', null, 110], [220, 'GUARD_LOW', null, 80])],
    [cue(300, ['step', 'anvil', 'freeze'], [{ type: 'frostcreep', at: [740, 846], to: [1120, 846], dur: 560 }, { type: 'frostcreep', at: [740, 846], to: [380, 846], dur: 560 }, sleet(740, -40, 1.6), sleet(740, 220, 1.6)], { shake: 'heavy', scar: { type: 'frost', at: [740, 10], size: 1.3 } })], COLD),
  // M04. The lance stops.
  move('clash_lock_closeup', 1250, { x: 850, view: -10, y: 370, zoom: 1.26 }, [act(harpy(1420, 1, { y: 760 }), 'dive', [0, 'DASH_LUNGE', 1090, 250, { y: 850, ease: 'strike' }], [255, 'thrustL', 1070, 70]), act(kaelen(660, { tremble: 2 }), 'GUARD_LOW', [170, 'parryR', null, 90], [340, 'CLASH_BRACE', 640, 160])],
    [rush(0, 180, '214,196,255', 260), hit(325, [860, 430], 180, { blade: 'harpy1.tip', style: 'steel', stop: 85, star: true, sfx: 'anvil' }), cue(480, ['freeze', 'crackle'], [{ type: 'frostcreep', at: [860, 430], to: [1080, 480], dur: 640 }, { type: 'grind', at: [860, 430], dur: 640 }], { tremor: { dur: 640, power: 0.4 } })], COLD),
  // M05. He does not ask. He is simply there.
  (() => {
    const run = act(soren(1560, { turn: -0.8 }), 'DASH_LUNGE', [60, null, 960, 280, { ease: 'burst' }], [350, 'strikeAcross', null, 75, { turn: -0.8 }]);
    return move('whip_pan_dash', 1200, { x: 660, view: 16, y: 420, zoom: 1.02, dur: 420 }, [act(harpy(-120, 2, { y: 760, turn: 0.8 }), 'dive', [0, null, 330, 440, { y: 800, ease: 'linear' }], [560, 'recoilL', 370, 200]), act(kaelen(730, { turn: 0.5 }), 'CLASH_BRACE', [420, null, null, 160, { turn: -0.6, expression: 'shock' }]), echoes(run, 5, -90), run],
      [rush(60, 180, '226,236,255', 300), cue(70, 'step', sleet(1200, 0)), cue(380, ['chain', 'whoosh'], { type: 'whip', at: 'soren.hand', to: 'harpy2.head', dur: 800, hold: true }), hit(500, [400, 420], 0, { blade: false, stop: 75, sfx: ['chain', 'clash'], vfx: feathers(380, 400, 1.2) })], DECK);
  })(),
  // M06. Face, rail.
  move('dutch_combat', 1300, { x: 860, view: -8, y: 470, zoom: 1.04 }, [act(soren(620, { expression: 'angry', turn: -0.8 }), 'COIL_WINDUP', [90, 'slashAcross', 560, 110, { turn: 0.8 }], [420, 'GUARD_LOW', 540, 220]), act(harpy(300, 2, { y: 640, turn: 0.8 }), 'recoilL', [90, 'dive', 1180, 320, { y: 800, ease: 'strike' }], [430, 'SKID_RECOIL', 1290, 460, { y: 850, turn: -0.8, ease: 'out' }], [900, 'crouch', 1300, 200])],
    [cue(0, 'chain', { type: 'whip', at: 'soren.hand', to: 'harpy2.head', dur: 520, hold: true }), rush(90, 0, '226,236,255', 320), hit(415, [1220, 700], 20, { blade: false, stop: 90, sfx: ['anvil', 'shatter'], mark: 'scorch', markAt: 1240, vfx: [...feathers(1220, 680, 2.4), { type: 'debris', at: [1220, 720], amount: 1.4, color: '190,204,230' }], amp: 90 })], DECK),
  // M07. Ten years, and the rhythm is still in the wrists.
  eyeCut('kaelen', 'soren', { ...DECK, cast: [kaelen(620, { pose: 'stance_low_guard' }), soren(940, { pose: 'stance_low_guard' })], cues: [cue(900, 'heartbeat')] }, 1400),
  // M08. Never mind the crew: take the rudder.
  move('over_shoulder_right', 1500, { x: 720, view: -24, y: 400, zoom: 1.06, dur: 1200 }, [{ ...harpy(1330, 3, { y: 1300, scale: 1.15, silhouette: true, blur: 3, depth: 1.12, props: [] }), pose: 'thrustL' as const }, act(zephyr(560, { props: ['bow'] }), 'coil_anticipation', [430, 'AIR_VAULT', 700, 380, { y: 420, leap: 120, ease: 'linear' }], [810, 'dive', 760, 420, { y: -160, ease: 'linear' }])],
    [cue(180, ['bow', 'chain'], [{ type: 'whip', at: [1180, 380], to: [210, 560], dur: 1250, hold: true, radius: 26 }, { type: 'whip', at: [1180, 430], to: [250, 700], dur: 1250, hold: true, radius: 26 }], { shake: 'light' }), cue(430, ['gale', 'whoosh'], [{ type: 'windring', at: [570, 840], dur: 620 }, { type: 'gale', at: [620, 700], angle: -70, amount: 1, dur: 520 }]), cue(620, ['clash', 'rumble'], { type: 'sparks', at: [230, 620], amount: 1.2 }, { shake: 'heavy', tremor: { dur: 700, power: 0.5 } })], DECK),
  // M09. Two ropes, two bones, one breath.
  move('whip_pan_dash', 1350, { x: 860, view: 0, y: 440, zoom: 1.02, dur: 420 }, [act(zephyr(620, { expression: 'smirk' }), 'AIR_VAULT', [0, 'crouch', 560, 160, { y: 850 }], [170, 'draw', null, 100], [390, 'loose', null, 40], [520, 'draw', null, 80], [640, 'loose', null, 40])],
    [cue(120, 'gale', { type: 'mandala', at: [640, 520], kingdom: 'wind', dur: 1150, amount: 1.2 }), cue(0, 'chain', [{ type: 'whip', at: [1700, 120], to: [900, 1100], dur: 1300, hold: true, breakAt: 470, crackAt: 460 }, { type: 'whip', at: [1700, 330], to: [1080, 1100], dur: 1300, hold: true, breakAt: 720, crackAt: 710 }]), cue(400, ['bow', 'whoosh'], { type: 'bolt', at: [740, 480], to: [1270, 540], dur: 70, color: '130,255,226' }), hit(470, [1270, 540], 0, { blade: false, stop: 75, sfx: 'chain', vfx: feathers(1270, 540, 1.4), amp: 40 }), cue(650, ['bow', 'whoosh'], { type: 'bolt', at: [740, 480], to: [1340, 780], dur: 70, color: '130,255,226' }), hit(720, [1340, 780], 30, { blade: false, stop: 75, sfx: 'chain', vfx: feathers(1340, 780, 1.4), amp: 40 })], YARD),
  // M10. Ice is only a road for somebody who is on fire.
  (() => {
    const run = act(tala(40, { expression: 'shout' }), 'DASH_LUNGE', [60, null, 760, 300, { ease: 'burst' }], [370, 'SLASH_EXTEND', 850, 75], [560, 'GUARD_LOW', 880, 260]);
    return move('dutch_combat', 1200, { x: 800, view: 12, y: 430, zoom: 1.04 }, [act(kaelen(600), 'CLASH_BRACE', [440, 'GUARD_LOW', 560, 220]), act(harpy(1030, 1), 'CLASH_BRACE', [450, 'SKID_RECOIL', 1290, 420, { ease: 'out' }]), echoes(run, 4, 90), run],
      [cue(60, ['ignite', 'whoosh'], [{ type: 'blaze', at: 'tala.feet', dur: 520, amount: 1.4 }, { type: 'speedlines', dur: 320, angle: 0, color: '255,120,80' }]), ...[100, 170, 240, 310].map((at, i) => cue(at, i ? null : 'crackle', { type: 'fire', at: [170 + i * 170, 846], angle: -90, dur: 520, amount: 2.4 })), hit(445, [980, 440], 0, { blade: 'tala.tip', style: 'crimson', stop: 80, sfx: 'ignite', vfx: { type: 'goldSparks', at: [980, 440], amount: 1.6 } })], { ...DECK, light: { rim: '#ff7a5a', side: -1, brightness: 1.02 } });
  })(),
  // M11. Bakal-Patay has never liked being warm.
  move('clash_lock_closeup', 1250, { x: 940, view: -12, y: 380, zoom: 1.24 }, [act(harpy(1140, 1, { props: ['barbedLance', 'wingShield'] }), 'crouch', [120, 'guard', 1110, 120]), act(tala(720, { expression: 'shout' }), 'COIL_WINDUP', [250, 'SLASH_EXTEND', 800, 80], [560, 'recoil', 700, 260, { expression: 'shock' }])],
    [cue(110, ['chain', 'glint'], feathers(1060, 420, 0.5)), hit(330, [990, 430], 0, { blade: 'tala.tip', style: 'crimson', stop: 80, sfx: ['gong', 'ignite'], star: true }), cue(420, ['quench', 'steam'], [...snuffed(980, 420, 2), ...snuffed(900, 470, 1.4)], { shake: 'light' }), cue(620, 'hum', { type: 'ring', at: [1040, 430], amount: 0.8, color: '180,150,255' })], DECK),
  // M12. The moon has a sharp side.
  (() => {
    const h = act(harpy(1140, 1, { props: ['barbedLance'] }), 'guard', [520, 'recoil', 1200, 260], [820, 'crouch', 1210, 240]);
    return move('low_angle_hero', 1450, { x: 800, view: 0, y: 410, zoom: 1.04, dur: 1200 }, [act(mayari(440, { expression: 'angry' }), 'COIL_WINDUP', [180, 'SLASH_EXTEND', null, 90], [420, 'reach', null, 200]), swap(h, 510, ['barbedLance', 'wingCut'])],
      [cue(40, ['splash', 'choir'], [{ type: 'mandala', at: [470, 430], kingdom: 'water', dur: 1300, amount: 1.4 }, { type: 'tide', at: [300, 820], to: [560, 360], dur: 480, amount: 1.1 }]), cue(260, ['freeze', 'whoosh'], [{ type: 'slash', at: [700, 400], angle: -8, dur: 220, amount: 1.2, style: 'frost' }, { type: 'bolt', at: [560, 420], to: [1060, 380], dur: 240, color: '170,190,255' }, { type: 'speedlines', dur: 260, angle: 0, color: '170,190,255' }]), hit(505, [1080, 380], 0, { blade: false, stop: 80, sfx: ['glass', 'shatter'], vfx: [...feathers(1060, 360, 2.4), { type: 'shards', at: [1080, 380], amount: 1.8, color: '170,200,255' }, { type: 'debris', at: [1000, 420], amount: 1, color: '200,212,236' }] })], { ...COLD, light: { rim: LUNAR, side: -1, brightness: 1.02 } });
  })(),
  // M13. Two kicks from a hammer-block, once. Now a gauntlet, and a storm.
  (() => {
    const leap = act(kaelen(150, { scale: 0.82 }), 'DASH_LUNGE', [40, null, 520, 300, { ease: 'linear' }], [340, 'crouch', 590, 60, { y: 700 }], [410, 'AIR_VAULT', 900, 640, { y: 610, leap: 60, ease: 'linear' }]);
    return move('macro_footwork', 1250, { x: 760, view: 0, y: 460, zoom: 1.02, dur: 1000 }, [act(soren(620, { turn: 0.8, expression: 'angry' }), 'COIL_WINDUP', [110, 'SLASH_EXTEND', null, 80], [260, 'crouch', null, 90, { look: -0.4 }], [420, 'shove', null, 90]), act(harpy(1330, 1, { props: ['barbedLance', 'wingCut'] }), 'DASH_LUNGE', [60, null, 1180, 360, { ease: 'linear' }], [440, 'freefall', 1120, 300, { y: 890 }], [800, 'crouch', 1130, 200, { y: 850 }]), echoes(leap, 3, 80), leap],
      [cue(170, ['chain', 'whoosh'], { type: 'whip', at: 'soren.hand', to: [1400, 800], dur: 1000, hold: true }), hit(430, [1160, 800], 180, { blade: false, stop: 75, sfx: 'chain', vfx: { type: 'sparks', at: [1160, 800], amount: 1.4 }, amp: 40 }), cue(415, ['step', 'anvil'], [{ type: 'ring', at: [600, 700], amount: 0.5, color: '220,232,255' }, sleet(600, -90)]), cue(470, 'whoosh')], DECK);
  })(),
  // M14. Two hundred degrees of winter.
  (() => {
    const h = act(harpy(1070, 1, { props: ['barbedLance', 'wingCut'], y: 880 }), 'guard', [600, 'KNEEL_BROKEN', 1150, 300]);
    return move('z_depth_rush', 1600, { x: 850, view: 0, y: 440, zoom: 1.04, dur: 1300 }, [swap(h, 470, ['unharnessed']), act(kaelen(620, { y: 300, expression: 'shout' }), 'slamUp', [80, 'COIL_WINDUP', 700, 280, { y: 620, ease: 'strike' }], [380, 'SLASH_EXTEND', 800, 80, { y: 850 }], [760, 'crouch', 810, 260], [1100, 'GUARD_LOW', null, 300])],
      [cue(60, 'whoosh', { type: 'focuslines', dur: 380, color: '190,224,255' }), hit(465, [1010, 440], 60, { blade: 'kaelen.tip', style: 'frost', sweep: 200, stop: 110, sfx: ['shatter', 'glass', 'freeze'], mark: 'sliced_stone', markAt: 1010, size: 1.4, vfx: [...feathers(1060, 420, 2), { type: 'debris', at: [1060, 440], amount: 2.2, color: '206,218,240' }, { type: 'snowsplit', at: [920, 440], angle: 60, dur: 1000 }], amp: 130 }), cue(640, 'freeze', { type: 'frostcreep', at: [860, 846], to: [1240, 846], dur: 620 })], COLD);
  })(),
  // M15. One of them is a very good stone to throw at the other.
  move('whip_pan_dash', 1350, { x: 820, view: -14, y: 430, zoom: 1.0, dur: 520 }, [act(soren(420, { turn: -0.8, expression: 'angry' }), 'COIL_WINDUP', [130, 'strikeAcross', 470, 110, { turn: 0.8 }], [460, 'GUARD_LOW', null, 260]), act(harpy(1180, 3, { y: 560, scale: 0.8 }), 'guard', [440, 'freefall', 1500, 620, { y: 1250, ease: 'linear' }]), act(harpy(150, 2, { y: 640, turn: 0.8, scale: 0.86 }), 'recoil', [130, 'zero_g', 1080, 290, { y: 580, ease: 'strike' }], [450, 'freefall', 1360, 640, { y: 1300, ease: 'linear' }])],
    [cue(0, 'chain', { type: 'whip', at: 'soren.hand', to: 'harpy2.head', dur: 420, hold: true }), rush(140, 0, '226,236,255', 320), hit(425, [1130, 380], -10, { blade: false, stop: 95, sfx: ['anvil', 'shatter'], vfx: [...feathers(1130, 380, 3), { type: 'debris', at: [1130, 400], amount: 1.6, color: '206,218,240' }] }), cue(760, ['whoosh', 'thunder'], undefined, { flash: 'white', gain: 0.8 })], DECK),
  // M16. And the storm steps aside, the way a servant does.
  move('wide_establishing', 5200, { x: 800, view: 0, y: 450, zoom: 1.0, dur: 5000, rot: 0.6 }, [act(kaelen(360, { scale: 0.62, props: ['notes', 'bagaBack'], turn: 0.2, y: 868 }), 'GUARD_LOW', [600, 'rest', null, 700, { expression: 'cold' }]), act(soren(520, { scale: 0.63, turn: 0.3, y: 866 }), 'GUARD_LOW', [760, 'rest', null, 700]), act(tala(1110, { scale: 0.6, turn: -0.3, y: 862 }), 'idle_breathe'), act(mayari(1260, { scale: 0.59, turn: -0.3, y: 860 }), 'idle_breathe'), act(zephyr(1410, { scale: 0.6, turn: -0.3, y: 860, props: ['bowBack'] }), 'idle_breathe')],
    [cue(200, 'thunder', undefined, { gain: 0.4 }), cue(900, ['choir', 'gale'], undefined, { gain: 0.7 }), cue(1700, ['toll', 'gong'], undefined, { shake: 'light', gain: 0.8 }), cue(3500, 'toll', undefined, { gain: 0.6 })], { ...COLD, wind: -0.0008, ambience: 'dread', backdrop: { clearAt: 700 }, rays: { kind: 'moon', power: 1 } }),
]);
moves.atLeast(16);
