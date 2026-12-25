import type { Beat, CastMember, VfxCue } from '../../../types/episode';
import { precisionFight } from '../../../engine/PrecisionFight';
import { act, cue, echoes, hit, move, rush } from '../../moves';
import { actor, say } from '../../shots';
import { GOLD, glitch, mayari, tala, zephyr } from '../kit';

/**
 * FOUR AGAINST THE ROOT-GOLEM SENTINEL
 * Phase 1: every one of them hits it, alone, and nothing happens.
 * Phase 2: fire and water make a cloud, and the wind throws a smith through it.
 * Phase 3: heat, cold, one arrow, one blade.
 */
type Rest = Partial<CastMember>;
const HOT = { backdrop: { engine: 0.9 }, light: { rim: '#ffb04a', side: 1, brightness: 1 } } as const satisfies Partial<Beat>;
const BROKEN = { backdrop: { engine: 0.9, smashed: true }, light: { rim: '#ffb04a', side: 1, brightness: 0.98 } } as const satisfies Partial<Beat>;
const PIPES = { backdrop: { engine: 0.9, pipes: true }, light: { rim: GOLD, side: 1, brightness: 1.02 } } as const satisfies Partial<Beat>;
const golem = (x: number, rest: Rest = {}) => actor('golem', x, { scale: 0.8, y: 880, turn: -0.6, expression: 'angry', ...rest });
const hurt = (x: number, rest: Rest = {}) => golem(x, { props: ['cracked'], ...rest });
const kaelen = (x: number, rest: Rest = {}) => actor('kaelen', x, { props: ['notes', 'baga'], expression: 'angry', turn: 0.85, ...rest });
const fire = (x: number, rest: Rest = {}) => tala(x, { props: ['chakram', 'chakramA'], expression: 'shout', turn: 0.85, ...rest });
const water = (x: number, rest: Rest = {}) => mayari(x, { props: ['tide'], expression: 'angry', turn: 0.85, ...rest });
const wind = (x: number, rest: Rest = {}) => zephyr(x, { props: ['bowDrawn'], expression: 'angry', turn: 0.85, ...rest });
/** A blow that does nothing at all. */
const tink = (x: number, y: number): VfxCue[] => [{ type: 'ring', at: [x, y], amount: 0.4, color: '217,184,90' }, { type: 'goldSparks', at: [x, y], amount: 0.6 }];
const glassfall = (x: number): VfxCue[] => [{ type: 'shards', at: [x, 420], amount: 1.4, color: '255,206,110' }, { type: 'goldSparks', at: [x, 420], amount: 1.6 }, { type: 'debris', at: [x, 826], amount: 1.4, color: '217,170,80' }];
const veil = (dur: number, amount = 1.2): VfxCue => ({ type: 'steamveil', at: [800, 760], dur, amount });
const rings = (y = 560): VfxCue[] => [{ type: 'windring', at: [640, y], angle: 0, dur: 900, amount: 1 }, { type: 'windring', at: [900, y], angle: 0, dur: 900, amount: 1.2 }];

const moves = precisionFight('Four against the Root-Golem', { whole: true });
export const sentinel = moves([
  // ================================================================ PHASE 1
  // M01. The wall stands up.
  move('worm_eye_cathedral', 1900, { x: 960, view: 0 }, [
    act(golem(1080, { y: 1500 }), 'crouch', [160, null, null, 620, { y: 880, ease: 'out' }], [900, 'slamUp', null, 220]),
    act(kaelen(420, { expression: 'shock' }), 'GUARD_LOW', [240, 'SKID_RECOIL', 330, 360]),
  ], [cue(160, ['roar', 'shatter'], [{ type: 'debris', at: [1080, 840], amount: 2.4 }, { type: 'dust', at: [1080, 850], amount: 2.4 }, { type: 'rocks', dur: 1600 }], { shake: 'cataclysm', tremor: { dur: 1300, power: 0.7 } }), cue(900, 'rumble')], HOT),
  // M02. Down the lens: one root-arm the size of a mast.
  move('z_depth_rush', 1000, { x: 800, view: 10 }, [
    act(golem(1080), 'slamUp', [330, 'slamDown', 960]),
    act(kaelen(560), 'GUARD_LOW', [200, 'evadeL', 330, 210]), act(fire(300, { expression: 'shock' }), 'guard', [180, 'evadeL', 120, 220]),
  ], [cue(180, 'whoosh', { type: 'rootlash', at: 'golem.hand', to: [600, 840], dur: 620, amount: 1.3 }), hit(400, [600, 790], 100, { stop: 100, mark: 'crater', size: 1.3, sfx: 'shatter' })], HOT),
  // M03. The other arm goes through the conduits.
  move('dutch_combat', 1050, { x: 880, view: 40 }, [
    act(golem(980), 'coil_anticipation', [300, 'slashAcross']), act(water(520, { expression: 'shock' }), 'guard', [260, 'crouch', 480, 130]),
  ], [hit(370, [760, 360], 180, { stop: 95, sfx: ['glass', 'shatter'], vfx: glassfall(760), mark: 'chain_shards' })], BROKEN),
  // M04 to M07. Four answers it does not hear.
  move('whip_pan_dash', 950, { x: 860, view: -20 }, [act(golem(1140), 'loom'), act(wind(400), 'draw', [230, 'loose'])],
    [cue(290, 'bow', { type: 'bolt', at: [520, 390], to: [1060, 420], dur: 260 }), hit(430, [1060, 420], 0, { stop: 75, sfx: 'toll', vfx: tink(1060, 420) })], BROKEN),
  move('low_angle_hero', 1000, { x: 860, view: 60 }, [
    act(golem(1120), 'loom'), act(fire(420), 'COIL_WINDUP', [140, 'DASH_LUNGE', 760, 200], [330, 'SLASH_EXTEND', 800], [520, 'SKID_RECOIL', 600, 340, { expression: 'pain' }]),
  ], [rush(140, 0, '255,150,90'), hit(400, [1000, 440], 8, { blade: 'tala.tip', style: 'crimson', stop: 80, sfx: ['toll', 'quench'], vfx: tink(1000, 440) })], BROKEN),
  move('dutch_combat', 1050, { x: 840, view: -50 }, [act(golem(1140), 'loom', [620, 'command']), act(water(440), 'slamUp', [200, 'punchR'])],
    [cue(200, 'splash', { type: 'tide', at: [560, 420], to: [1080, 450], dur: 620, amount: 1.1 }), hit(480, [1080, 450], 0, { stop: 75, sfx: 'splash', vfx: [{ type: 'splash', at: [1060, 850], amount: 1.4 }, ...tink(1080, 450)] })], BROKEN),
  move('clash_lock_closeup', 1050, { x: 860, y: 400, zoom: 1.4, view: 20 }, [
    act(golem(1130), 'loom'), act(kaelen(480), 'COIL_WINDUP', [130, 'DASH_LUNGE', 760, 180], [330, 'SLASH_EXTEND', 790], [500, 'recoil', 720, 200, { expression: 'shock' }]),
  ], [rush(130), hit(400, [990, 430], 0, { blade: 'kaelen.tip', stop: 90, sfx: ['toll', 'anvil'], vfx: tink(990, 430) })], BROKEN),
  // M08. It finally notices him.
  move('high_angle_overlook', 1300, { x: 720, view: 30 }, [
    act(golem(1080), 'slamUp', [230, 'slamDown', 1000]), act(kaelen(720, { expression: 'shock' }), 'CLASH_BRACE', [300, 'freefall', 260, 520, { expression: 'pain', leap: 170, ease: 'linear' }], [820, 'fallen', null, 120]),
  ], [hit(300, [740, 520], 150, { stop: 105, mark: 'crater', size: 1.5, sfx: 'shatter', vfx: glassfall(480) }), cue(820, 'punch', { type: 'dust', at: [260, 850], amount: 1.4 }, { shake: 'light' })], BROKEN),
  // The blow knocks something loose, and it is not a tooth.
  {
    duration: 4400, ambience: 'silence', grade: 'cold', ...BROKEN, cameraAngle: 'extreme_closeup', view: -30, camera: { from: { x: 600, y: 420, zoom: 1.9, rot: 1 }, to: { zoom: 2.1 }, ease: 'linear' },
    cast: [kaelen(600, { props: ['notes', 'baga', 'brandLit'], pose: 'kneel', expression: 'pain', turn: 0.4, keys: [{ at: 1100, expression: 'shock', turn: 0.8 }] })],
    line: say('a2e8_s03_kaelen_01', 'kaelen', 'cavern', 'Looking straight at a friend. No recognition whatever.', 'Sino... sino kayong tatlo?', 'Who... who are you three?', { at: 1600 }),
    cues: [glitch(600), { at: 1200, sfx: 'heartbeat' }],
  },
  {
    ...BROKEN, cameraAngle: 'over_shoulder_left', view: 24, camera: { from: { x: 820, y: 330, zoom: 1.7, rot: -2 }, to: { zoom: 1.82 }, ease: 'linear' },
    cast: [fire(860, { turn: -0.7 }), golem(1420, { scale: 0.62, y: 840, silhouette: true })],
    line: say('a2e8_s03_tala_01', 'tala', 'cavern', 'Shouted over a collapse. Fear made into an instruction.', 'Basahin mo ang braso mo, Kaelen! Basahin mo!', 'Read your arm, Kaelen! Read it!', { at: 150 }),
    cues: [{ at: 0, sfx: 'rumble', tremor: { dur: 2400, power: 0.4 } }],
  },
  { duration: 2100, cameraAngle: 'extreme_closeup', insert: { id: 'memory-notes', page: 3 }, ambience: 'silence', cues: [{ at: 500, sfx: 'heartbeat' }, { at: 1300, sfx: 'lullaby', gain: 0.3 }] },
  {
    ...BROKEN, cameraAngle: 'medium_two_shot', view: -14, camera: { from: { x: 700, y: 400, zoom: 1.3 }, to: { zoom: 1.4 }, ease: 'linear' },
    cast: [kaelen(560, { turn: 0.7, expression: 'cold', pose: 'kneel', keys: [{ at: 500, pose: 'guard', expression: 'angry', dur: 400 }] }), zephyr(860, { props: ['bow'], turn: -0.6, expression: 'smirk', pose: 'offer' })],
    line: say('a2e8_s03_zephyr_01', 'zephyr', 'cavern', 'Hauling him up. Joking because the alternative is weeping.', 'Ako ang gwapo. May utang ka sa aking barko.', 'I\'m the handsome one. You owe me a ship.', { at: 300 }),
    cues: [{ at: 600, sfx: 'step' }],
  },
  // ================================================================ PHASE 2
  // M09. He stops looking at the armour and looks at what glows behind it.
  move('extreme_closeup', 1500, { x: 1130, y: 420, zoom: 1.9, view: 0 }, [act(golem(1130, { tremble: 1 }), 'loom')],
    [cue(0, 'heartbeat', { type: 'aura', at: [1130, 520], dur: 1500, amount: 0.8, color: '255,190,80' }), cue(700, ['glint', 'crackle'], [{ type: 'flare', at: [1130, 470], dur: 520 }, { type: 'focuslines', at: [1130, 470], dur: 700 }])], BROKEN),
  {
    ...BROKEN, cameraAngle: 'low_angle_hero', view: 80, camera: { from: { x: 620, y: 330, zoom: 1.6, rot: 2 }, to: { zoom: 1.74, rot: -1 }, ease: 'linear' },
    cast: [kaelen(620, { expression: 'cold', turn: 0.6, look: 0.5, eyeGlow: '#ffc83e', pose: 'point' })],
    line: say('a2e8_s03_kaelen_02', 'kaelen', 'cavern', 'Orders, quick and clear. For the first time he sounds like Daki.', 'Bato lang iyan. Tala, painitin mo. Mayari, buhusan mo. Zephyr, ihagis mo ako!', 'It is only stone. Tala, heat it. Mayari, douse it. Zephyr, throw me!', { at: 200 }),
    cues: [{ at: 300, sfx: 'glint', gain: 0.5 }],
  },
  // M10, M11. Fire, then water, in the same place.
  move('dutch_combat', 950, { x: 760, view: -30 }, [act(fire(420, { eyeGlow: '#ff6a3a' }), 'COIL_WINDUP', [240, 'punchR', 480]), act(golem(1180), 'slamUp')],
    [cue(300, ['ignite', 'flare'], [{ type: 'wave', at: [560, 830], dur: 700, amount: 1.9 }, { type: 'fire', at: 'tala.handB', angle: 0, dur: 650, amount: 5 }], { shake: 'heavy', flash: 'ember', kick: { angle: 0, power: 0.9 } })], BROKEN),
  move('whip_pan_dash', 1150, { x: 780, view: 30 }, [act(water(440, { expression: 'shout', eyeGlow: '#bfe6ff' }), 'slamUp', [220, 'punchR', 500]), act(golem(1180, { eyeGlow: '#ff8a3a' }), 'recoil')],
    [cue(200, 'splash', { type: 'tide', at: [560, 420], to: [1080, 480], dur: 700, amount: 1.6 }), cue(480, ['steam', 'bigHit'], veil(660), { shake: 'heavy', flash: 'white', kick: { angle: 0, power: 1 } })], BROKEN),
  // M12. Blind, it hits everything except them.
  move('wide_establishing', 1300, { x: 800, view: 12 }, [act(golem(1040, { silhouette: true }), 'slamUp', [260, 'slamDown', 900], [700, 'slashUpL'], [960, 'slashAcross', 820])],
    [cue(0, 'steam', veil(1300, 1.5)), hit(330, [780, 800], 100, { stop: 90, mark: 'crater', size: 1.2 }), cue(1030, ['glass', 'roar'], glassfall(420), { shake: 'heavy' })], BROKEN),
  // M13. Across the ceiling, above the cloud.
  move('high_angle_overlook', 1150, { x: 760, view: -20 }, [act(wind(140, { props: ['bow'], y: 420 }), 'DASH_LUNGE', [60, 'AIR_VAULT', 760, 620, { leap: 190 }], [700, 'DASH_LUNGE', 1100, 300]), act(golem(1080, { silhouette: true }), 'loom')],
    [rush(40, -8, '140,246,220', 900), cue(0, 'gale', veil(1150, 1.1)), cue(680, 'step', { type: 'ring', at: [760, 420], amount: 0.5, color: '140,246,220' })], BROKEN),
  // M14. Two rings of wind, one behind the other, exactly in line.
  move('over_shoulder_left', 1050, { x: 800, view: 0 }, [act(wind(480), 'draw', [300, 'loose'])],
    [cue(340, ['bow', 'gale'], rings(470), { shake: 'light', kick: { angle: 180, power: 0.6 } }), cue(560, 'hum')], { ...PIPES, line: say('a2e8_s03_zephyr_02', 'zephyr', 'cavern', 'A war cry from someone who has never needed one.', 'Lipad, panday!', 'Fly, smith!', { at: 150 }) }),
  // M15. One boot, the whole floor.
  move('macro_footwork', 720, { x: 560, view: -60 }, [act(kaelen(520), 'COIL_WINDUP', [360, 'DASH_LUNGE', 900, 220])],
    [cue(350, ['step', 'bigHit'], [{ type: 'kickup', at: [500, 850], amount: 2.4, angle: -150 }, { type: 'debris', at: [500, 846], amount: 0.7 }], { shake: 'heavy', kick: { angle: 0, power: 0.9 }, scar: { type: 'crater', at: [500, 0], size: 0.6 } })], PIPES),
  // M16. The slingshot: five of him, and only the first is real.
  (() => {
    const run = act(kaelen(60, { eyeGlow: '#ffc83e', y: 760 }), 'DASH_LUNGE', [30, 'DASH_LUNGE', 560, 260, { ease: 'linear' }], [290, null, 1500, 240, { ease: 'strike', y: 640 }]);
    return move('whip_pan_dash', 760, { x: 800, view: 0, zoom: 1.04 }, [echoes(run, 5, 120, 26), run], [rush(0, 180, '170,255,236', 760), cue(0, ['gale', 'whoosh'], rings(520)), cue(290, 'bigHit', { type: 'ring', at: [640, 520], amount: 1.2, color: '140,246,220' }, { shake: 'heavy', kick: { angle: 0, power: 1.4 } })], PIPES);
  })(),
  // M17. From pipe to falling pipe.
  move('z_depth_rush', 1000, { x: 800, view: 20 }, [act(kaelen(260, { y: 700 }), 'AIR_VAULT', [0, 'AIR_VAULT', 700, 380, { leap: 210 }], [380, 'crouch', null, 70, { y: 620 }], [460, 'AIR_VAULT', 1180, 440, { leap: 260 }])],
    [rush(0, 180, '255,214,140', 1000), cue(380, ['step', 'door'], { type: 'debris', at: [700, 640], amount: 1.4, color: '217,170,80' }, { shake: 'light' }), cue(460, 'whoosh')], PIPES),
  // M18. Out of the steam, onto its shoulder: the first cut that goes in.
  move('low_angle_hero', 1050, { x: 940, view: -40 }, [act(golem(1100, { expression: 'shock' }), 'loom', [420, 'recoil', 1160, 220]), act(kaelen(520, { y: 560 }), 'AIR_VAULT', [40, 'COIL_WINDUP', 760, 280, { y: 640, ease: 'linear' }], [330, 'SLASH_EXTEND', 880, 70, { y: 760 }], [560, 'crouch', null, 200, { y: 850 }])],
    [cue(0, 'steam', veil(700, 0.8)), hit(400, [1040, 330], 40, { blade: 'kaelen.tip', style: 'eclipse', stop: 95, sfx: 'shatter', vfx: glassfall(1040) })], BROKEN),
  // ================================================================ PHASE 3
  // M19. She puts the sun against its heart and holds it there.
  move('dutch_combat', 1250, { x: 860, view: 50 }, [act(hurt(1120, { tremble: 2, eyeGlow: '#ff8a3a' }), 'recoil'), act(fire(520, { eyeGlow: '#ff3a48' }), 'COIL_WINDUP', [180, 'thrustR', 760, 80])],
    [cue(260, ['ignite', 'flare'], [{ type: 'fire', at: [1060, 480], dur: 960, amount: 5 }, { type: 'heatdraw', at: [1080, 470], dur: 960, amount: 1.4 }, { type: 'grind', at: [1060, 470], dur: 900 }], { shake: 'heavy', tremor: { dur: 900, power: 0.4 } })], BROKEN),
  // M20. And she puts the sea against the sun.
  move('low_angle_hero', 1150, { x: 880, view: -24 }, [act(hurt(1120, { props: ['cracked', 'frosted'], tremble: 2 }), 'recoil'), act(water(480, { eyeGlow: '#bfe6ff', expression: 'shout' }), 'slamUp', [230, 'slamDown', 560])],
    [cue(200, 'splash', { type: 'tide', at: [560, 300], to: [1090, 470], dur: 620, amount: 1.7 }), hit(520, [1090, 470], 0, { stop: 100, sfx: ['freeze', 'shatter'], vfx: [{ type: 'frostcreep', at: [1090, 480], dur: 600, amount: 1.4 }, { type: 'steam', at: [1090, 560], amount: 1 }], mark: 'frost_crack', markAt: 1000 })], BROKEN),
  // M21. One arrow, one joint. The arm that was coming down stays up.
  move('whip_pan_dash', 1000, { x: 860, view: 34 }, [act(hurt(1120, { props: ['cracked', 'frosted'] }), 'slamUp', [470, 'recoil']), act(wind(380), 'draw', [310, 'loose'])],
    [cue(370, ['bow', 'gale'], [{ type: 'bolt', at: [500, 390], to: [1030, 330], dur: 200 }, { type: 'gale', at: [760, 370], angle: -6, dur: 460, amount: 0.9 }]), hit(480, [1030, 330], -6, { stop: 85, sfx: 'anvil', star: true })], BROKEN),
  // M22. Four pairs of eyes.
  { combat: true, duration: 1500, ...BROKEN, cameraAngle: 'manga_eye_cutin', ambience: 'silence', insert: { id: 'four-way' }, cues: [{ at: 160, sfx: 'ignite' }, { at: 490, sfx: 'splash' }, { at: 820, sfx: 'gale' }, { at: 1240, sfx: 'whoosh' }] },
  // M23. At the top of the arc.
  move('worm_eye_cathedral', 1500, { x: 800, y: 330, zoom: 1.3, view: -10 }, [act(kaelen(700, { y: 700, eyeGlow: '#ffc83e', expression: 'shout' }), 'AIR_VAULT', [0, 'COIL_WINDUP', 800, 900, { y: 620, ease: 'out' }])],
    [cue(0, 'choir', [{ type: 'drain', at: 'kaelen.tip', dur: 1500, amount: 1.4 }, { type: 'drain', at: 'kaelen.tip', dur: 1500, amount: 1.2, color: '130,206,255' }, { type: 'drain', at: 'kaelen.tip', dur: 1500, amount: 1.2, color: '150,250,220' }])],
    { ...BROKEN, gravity: 0.2, ambience: 'silence', line: say('a2e8_s03_kaelen_03', 'kaelen', 'cavern', 'At the top of the arc. Not the Shard\'s power: theirs.', 'Hindi eklipse. Apat na apoy!', 'Not eclipse. Four fires!', { at: 200 }) }),
  // M24. Through the plate, through the heart, through the back.
  move('clash_lock_closeup', 1500, { x: 960, y: 420, zoom: 1.36, view: 20 }, [act(hurt(1120, { props: ['cracked', 'frosted'], expression: 'shock' }), 'slamUp', [400, 'recoil', 1160, 200]), act(kaelen(620, { eyeGlow: '#ffc83e', expression: 'shout', y: 640 }), 'COIL_WINDUP', [250, 'thrustR', 800, 80, { y: 840 }])],
    [hit(330, [1080, 470], 12, { blade: 'kaelen.tip', style: 'eclipse', stop: 115, sfx: ['shatter', 'gong'], vfx: [{ type: 'goldSparks', at: [1080, 470], amount: 2.6 }, { type: 'shards', at: [1080, 470], amount: 1.6, color: '255,214,120' }], mark: 'sliced_stone' }), cue(760, 'crackle', { type: 'flare', at: [1080, 470], dur: 700 }, { tremor: { dur: 700, power: 0.6 } })], BROKEN),
  // M25. The light has nowhere to go but up.
  move('wide_establishing', 2900, { x: 820, view: 0, dur: 1800 }, [act(hurt(1100, { props: ['cracked', 'hollow'] }), 'recoil', [300, 'kneel', null, 420], [1300, null, null, 700, { opacity: 0 }]), act(kaelen(540, { scale: 0.86 }), 'SLASH_EXTEND', [900, 'KNEEL_BROKEN', null, 400])],
    [cue(0, 'roar'), cue(620, ['bigHit', 'shatter', 'thunder'], [{ type: 'debris', at: [1080, 600], amount: 2.8 }, { type: 'goldSparks', at: [1080, 500], amount: 2.6 }, { type: 'flare', at: [800, 200], dur: 1700 }, { type: 'dust', at: [1080, 820], amount: 2.4 }], { shake: 'cataclysm', flash: 'white', tremor: { dur: 1500, power: 0.8 } }), cue(2100, 'thunder', undefined, { gain: 0.6 })],
    { backdrop: { engine: 0.4, breachAt: 620, smashed: true }, light: { rim: '#c9dcff', side: 1, brightness: 1.02 } }),
]);
moves.atLeast(24);
