import type { Beat, CastMember, VfxCue } from '../../../types/episode';
import { precisionFight } from '../../../engine/PrecisionFight';
import { eyeCut } from '../../combat';
import { act, cue, echoes, hit, move, rush } from '../../moves';
import { deep, say } from '../../shots';
import { CORRUPT, executioner, kaelen, lira, silverGlass, soren, vane } from '../kit';

/**
 * TWO BROTHERS AGAINST THE BLOOD-LOOM
 * Six men in null-iron and a machine that wants its battery back.
 * Kaelen looks at one thing the whole fight. Soren looks at everything else.
 */
type Rest = Partial<CastMember>;
const SILVERED = '232,240,255';
const ON = { light: { rim: '#dfeaff', side: 1, brightness: 0.98 } } as const satisfies Partial<Beat>;
const RAGE = { backdrop: { overload: true }, light: { rim: '#d8a8ff', side: 1, brightness: 1 } } as const satisfies Partial<Beat>;
const DEAD = { backdrop: { loomBroken: true }, light: { rim: '#dfeaff', side: -1, brightness: 0.94 } } as const satisfies Partial<Beat>;
/** Hung in the middle of the wheels. */
const hung = (rest: Rest = {}) => lira(800, { props: ['choirCuffs'], pose: 'zero_g', expression: 'pain', turn: 0, y: 560, scale: 0.5, depth: 0.7, ...rest });
const lash = (from: [number, number], to: [number, number], dur = 620): VfxCue => ({ type: 'whip', at: from, to, dur });
const drainBeam = (from: [number, number], to: [number, number], dur = 520): VfxCue => ({ type: 'beam', at: from, to, dur, amount: 0.62, color: CORRUPT });

const moves = precisionFight('Kaelen and Soren vs. the Blood-Loom', { whole: true });
export const loomFight = moves([
  // M01. Out of the rafters, six points of one ring.
  move('high_angle_overlook', 1500, { x: 800, view: 0, zoom: 1.0 }, [
    ...[[250, 0.62], [470, 0.7], [1130, 0.7], [1350, 0.62], [560, 0.5], [1040, 0.5]].map(([x, k], i) => {
      const d = deep('high_angle_overlook', k);
      return act(executioner(x, i + 1, { ...d, y: d.y - 760, turn: x < 800 ? 0.8 : -0.8 }), 'freefall', [90 + i * 60, null, null, 300, { y: d.y, ease: 'linear' }], [390 + i * 60, 'crouch', null, 90], [760 + i * 40, 'GUARD_LOW', null, 160]);
    }),
    act(kaelen(730, deep('high_angle_overlook', 0.62)), 'idle_breathe', [420, 'GUARD_LOW']), act(soren(880, { ...deep('high_angle_overlook', 0.62), turn: -0.8 }), 'idle_breathe', [470, 'GUARD_LOW']),
  ], [
    cue(60, 'whoosh'), ...[0, 1, 2, 3, 4, 5].map((i) => cue(390 + i * 60, i % 2 ? 'step' : ['step', 'clash'], { type: 'dust', at: [[250, 470, 1130, 1350, 560, 1040][i], 790], amount: 0.7 }, { shake: i === 5 ? 'heavy' : 'light' })),
    cue(840, ['chain', 'whoosh'], [lash([120, 120], [620, 800]), lash([1480, 120], [990, 800])], { scar: [{ type: 'slice', at: [620, 80], size: 0.8 }, { type: 'slice', at: [990, 80], size: 0.8 }] }),
  ], ON),
  // M02. He has seen her. There is nobody else in the room.
  move('dutch_combat', 950, { x: 760, view: -24 }, [
    act(executioner(1180, 1), 'slamUp', [330, 'slamDown', 1010]), act(kaelen(300, { expression: 'shout' }), 'COIL_WINDUP', [70, 'DASH_LUNGE', 720, 300, { ease: 'linear' }], [360, 'CLASH_BRACE', 760, 70]),
  ], [rush(70), cue(330, 'whoosh', undefined, { punch: { by: 0.08, dur: 140 } }), hit(400, [880, 330], 100, { blade: 'ex1.tip', stop: 80, sweep: 170 })], ON),
  // M03. The spine of the blade, then the shoulder.
  move('clash_lock_closeup', 1150, { x: 850, view: 14 }, [
    act(executioner(1000, 1), 'slamDown', [520, 'SKID_RECOIL', 1230, 380, { expression: 'pain' }]), act(kaelen(760), 'CLASH_BRACE', [330, 'crouch', 780, 110], [450, 'shove', 880, 80, { ease: 'strike' }]),
  ], [cue(0, 'clash', { type: 'grind', at: [890, 340], dur: 400 }), hit(530, [950, 480], 0, { stop: 85, sfx: 'punch', amp: 80 }), cue(650, 'step', { type: 'dust', at: [1120, 850], amount: 1.1 })], ON),
  // M04. Scissors, with nothing between the blades.
  move('whip_pan_dash', 1050, { x: 760, view: 30 }, [
    act(kaelen(900, { turn: 0.8 }), 'GUARD_LOW'), act(executioner(240, 2, { turn: 0.8 }), 'DASH_LUNGE', [40, null, 640, 340, { ease: 'linear' }], [430, 'fall', 760, 420, { leap: 120, ease: 'linear', expression: 'shock' }]), act(executioner(60, 3, { turn: 0.8 }), 'DASH_LUNGE', [40, null, 480, 360, { ease: 'linear' }], [460, 'fallen', 560, 340, { leap: 70, ease: 'linear', expression: 'shock' }]),
    act(soren(1120, { turn: -0.8 }), 'DASH_LUNGE', [30, 'slide', 620, 360, { ease: 'linear', joints: { pelvisOffsetY: 170, torsoDeg: -38, headDeg: 24, rShoulderDeg: 60, rElbowDeg: 20, weaponDeg: 0, lShoulderDeg: 90, lElbowDeg: 20, rHipDeg: 80, rKneeDeg: 10, lHipDeg: 60, lKneeDeg: 96 } }], [390, 'sweepL', 540, 80, { ease: 'strike' }]),
  ], [rush(30, 180), hit(430, [560, 790], 180, { stop: 75, sfx: 'punch', vfx: [{ type: 'kickup', at: [560, 850], amount: 1.8, angle: 180 }] }), cue(800, 'bigHit', { type: 'dust', at: [560, 850], amount: 1 }, { shake: 'light' })], ON),
  // M05. He never reaches the floor.
  move('dutch_combat', 1100, { x: 800, view: -46 }, [
    act(executioner(720, 2, { turn: 0.6, y: 760, expression: 'shock' }), 'fall', [290, 'freefall', 1260, 420, { y: 640, leap: 160, ease: 'linear' }], [710, 'fallen', null, 200, { y: 880, opacity: 1 }]), act(soren(600), 'crouch', [100, 'COIL_WINDUP'], [220, 'punchR', 640]),
  ], [hit(290, [740, 400], -50, { stop: 80, sfx: 'punch' }), cue(700, ['glass', 'shatter'], silverGlass(1270), { shake: 'heavy', scar: { type: 'shards', at: [1220, 90], from: [1270, 420] } })], ON),
  // M06. The lenses turn their faces to them.
  move('z_depth_rush', 1050, { x: 800, view: 0, y: 420 }, [act(kaelen(620, { turn: 0.4, expression: 'shock' }), 'GUARD_LOW', [430, 'evadeL', 540, 160]), act(soren(980, { turn: -0.4, expression: 'shock' }), 'GUARD_LOW', [460, 'evadeR', 1070, 160]), hung()],
    [cue(60, 'hum', [[520, 210], [800, 120], [1080, 210]].map(([x, y]) => ({ type: 'flare' as const, at: [x, y] as [number, number], dur: 320, amount: 0.7 }))), cue(380, ['beam', 'crackle'], [drainBeam([520, 210], [640, 830]), drainBeam([800, 120], [800, 840]), drainBeam([1080, 210], [960, 830])], { shake: 'heavy', tremor: { dur: 520, power: 0.4 }, scar: [{ type: 'scorch', at: [640, 20], size: 0.6 }, { type: 'scorch', at: [960, 20], size: 0.6 }] })], RAGE),
  // M07. One boot. Then the cold.
  move('macro_footwork', 1050, { x: 800, view: 10, y: 640, zoom: 1.7 }, [act(kaelen(800), 'stomp', [190, 'CLASH_BRACE', null, 90], [700, 'GUARD_LOW'])],
    [cue(190, ['step', 'bigHit'], { type: 'kickup', at: [800, 850], amount: 1.6, angle: -90 }, { shake: 'light' }), cue(230, ['beam', 'freeze'], [drainBeam([1180, 160], [830, 520], 560), { type: 'heatdraw', at: [820, 520], to: [1120, 220], dur: 560 }]), cue(720, ['frost', 'steam'], [{ type: 'frostMist', at: [800, 840], dur: 900, amount: 1.6 }, { type: 'steam', at: [800, 800], amount: 1.2 }], { scar: { type: 'frost', at: [800, 10], size: 1.4 }, kick: { angle: 90, power: 0.6 } })], ON),
  // M08. Off the outermost wheel, hook first.
  move('worm_eye_cathedral', 950, { x: 800, view: -10, y: 300 }, [
    act(kaelen(640, { look: 0.8, expression: 'shock' }), 'GUARD_LOW'), act(executioner(1240, 4, { props: ['hookPole'], y: 420, scale: 0.7 }), 'crouch', [120, 'AIR_VAULT', 860, 620, { y: 640, leap: 90, scale: 0.86 }], [600, 'slamUp', null, 130]),
  ], [cue(120, ['step', 'glass']), rush(160, 140, '222,236,255', 620), cue(640, 'glint')], ON),
  // M09. A chain finds the hook before the hook finds him.
  move('over_shoulder_left', 1200, { x: 840, view: 20, y: 400, zoom: 1.2 }, [
    act(executioner(820, 4, { props: ['hookPole'], y: 640 }), 'slamDown', [370, 'freefall', 1200, 330, { leap: 60, y: 800, ease: 'linear', expression: 'shock' }], [700, 'fallen', null, 150, { y: 880 }]), act(executioner(1330, 5), 'GUARD_LOW', [660, 'SKID_RECOIL', 1450, 320, { expression: 'pain' }]),
    act(soren(420), 'slashUp', [130, 'strikeAcross'], [350, 'parryL', 330, 180]),
  ], [cue(120, ['chain', 'whoosh'], { type: 'whip', at: 'soren.hand', to: [840, 330], dur: 640 }), hit(660, [1300, 460], 0, { stop: 90, sfx: ['clash', 'punch'], vfx: [{ type: 'dust', at: [1330, 850], amount: 1.4 }] })], ON),
  // M10. A hundred and ninety degrees.
  move('low_angle_hero', 1250, { x: 850, view: -30 }, [
    act(executioner(1120, 4, { props: ['hookPole'] }), 'CLASH_BRACE', [420, 'SKID_RECOIL', 1260, 380, { expression: 'shock' }]), act(executioner(1290, 5), 'slamUp', [420, 'recoil', 1420, 380, { expression: 'shock' }]), act(kaelen(520), 'DASH_LUNGE', [60, 'COIL_WINDUP', 760, 130], [320, 'SLASH_EXTEND', 850]),
  ], [hit(390, [1060, 450], 4, { blade: 'kaelen.tip', style: 'frost', sweep: 190, stop: 95, mark: 'frost_crack', markAt: 1050, sfx: ['shatter', 'frost'], vfx: [{ type: 'shards', at: [1080, 440], amount: 1.4, color: '150,160,184' }, { type: 'shards', at: [1230, 380], amount: 1.2, color: '150,160,184' }] })], ON),
  // M11. The machine is hurt, and takes it out on her.
  move('extreme_closeup', 1700, { x: 800, view: 0, y: 330, zoom: 1.75 }, [act(lira(800, { props: ['choirCuffs'], turn: 0.2, tremble: 3 }), 'zero_g', [260, 'reachUp', null, 200, { expression: 'shout' }], [1000, null, null, 200, { expression: 'pain' }])],
    [cue(0, ['hum', 'crackle'], { type: 'focuslines', at: [800, 330], dur: 1600, color: '226,170,255' }, { tremor: { dur: 1600, power: 0.6 } }), cue(260, ['chain', 'glass'], [{ type: 'ring', at: [800, 420], amount: 0.7, color: CORRUPT }, { type: 'choir', at: [800, 420], dur: 1200, amount: 1 }], { shake: 'heavy' }), cue(1000, 'heartbeat')], { ...RAGE, grade: 'cold' }),
  // M12. The sixth man has been waiting.
  move('dutch_combat', 1100, { x: 960, view: 60 }, [
    act(executioner(300, 6, { turn: 0.8 }), 'DASH_LUNGE', [60, null, 830, 330, { ease: 'linear' }], [390, 'shove', 1010, 160]), act(soren(960, { turn: -0.8, expression: 'shock' }), 'GUARD_LOW', [390, 'CLASH_BRACE', 1200, 200, { expression: 'pain' }]),
  ], [rush(60), hit(390, [940, 450], 0, { stop: 80, sfx: 'punch' }), cue(620, ['bigHit', 'crackle'], [{ type: 'drain', at: 'soren.chest', dur: 460, color: SILVERED, amount: 1.2 }, { type: 'dust', at: [1250, 840], amount: 1 }], { shake: 'heavy' })], RAGE),
  // M13. An order, from the one person here who never gave him any.
  move('extreme_closeup', 2600, { x: 800, view: 60, zoom: 1.95 }, [act(soren(800, { turn: -0.7, look: -0.8, expression: 'shout', tremble: 2 }), 'CLASH_BRACE')],
    [cue(0, 'crackle', { type: 'drain', at: 'soren.chest', dur: 2500, color: SILVERED, amount: 1 }), cue(300, 'heartbeat')],
    { ...RAGE, line: say('a3e15_s02_soren_01', 'soren', 'cavern', 'Pinned, being drained, giving an order anyway. Every word is pushed out past a forearm.', 'Huwag mo akong pansinin! Putulin mo ang kristal ni Lira!', 'Never mind me! Cut Lira\'s crystal down!', { at: 120 }) }),
  // M14. Forehead against iron. The iron loses.
  move('whip_pan_dash', 1350, { x: 860, view: 44 }, [
    act(executioner(980, 6, { turn: 0.8 }), 'shove', [230, 'recoil', 900, 180, { expression: 'shock' }], [660, 'freefall', 240, 420, { leap: 260, y: 700, ease: 'linear' }], [1080, null, null, 60, { opacity: 0 }]), act(soren(1160, { turn: -0.8 }), 'CLASH_BRACE', [110, 'lunge', 1110, 90, { ease: 'strike' }], [420, 'COIL_WINDUP'], [580, 'slashAcross', 1040, 80]),
  ], [hit(200, [1050, 330], 180, { stop: 80, sfx: 'punch', star: true }), cue(400, ['chain', 'click'], { type: 'whip', at: 'soren.hand', to: 'ex6.head', dur: 520 }), cue(600, 'whoosh'), cue(1060, ['glass', 'shatter', 'bigHit'], [...silverGlass(250, 420, 2), { type: 'debris', at: [260, 700], amount: 1.6, color: '190,206,236' }], { shake: 'cataclysm', scar: { type: 'shards', at: [260, 120], from: [250, 420], count: 14 } })], RAGE),
  // M15. A falling wheel is still a step.
  (() => {
    const leap = act(kaelen(280, { y: 830, scale: 0.76 }), 'DASH_LUNGE', [0, null, 460, 200, { ease: 'linear' }], [200, 'crouch', 480, 90, { y: 760 }], [310, 'AIR_VAULT', 780, 700, { y: 640, leap: 60 }]);
    return move('z_depth_rush', 1050, { x: 720, view: -14, y: 380 }, [hung({ expression: 'neutral' }), echoes(leap, 3, 60), leap], [cue(200, ['step', 'glass'], silverGlass(480, 800, 0.9), { shake: 'light' }), rush(310, -60, '222,236,255', 700)], RAGE);
  })(),
  // M16. Two chains go for his legs. An iron glove gets there first.
  move('dutch_combat', 1150, { x: 780, view: 26, y: 420, zoom: 1.0 }, [
    act(kaelen(860, { y: 640, scale: 0.7 }), 'AIR_VAULT', [0, null, 940, 1100, { y: 600, ease: 'linear' }]), act(soren(300), 'slashUp', [150, 'thrustR', 340, 70]),
  ], [cue(60, ['chain', 'whoosh'], [lash([1500, 40], [960, 590], 460), lash([1180, 20], [920, 600], 460)]), cue(210, 'whoosh', { type: 'gauntlet', at: 'soren.hand', to: [940, 590], dur: 270 }), hit(480, [940, 590], -20, { stop: 75, sfx: 'anvil', star: true, vfx: [{ type: 'sparks', at: [1000, 560], amount: 1.4 }, { type: 'gauntlet', at: [940, 590], to: [1500, 180], dur: 420 }] })], RAGE),
  // M17. He turns the sword over in his hand. His father's ring goes first.
  move('worm_eye_cathedral', 1150, { x: 800, y: 380, zoom: 1.2, view: 0 }, [act(kaelen(780, { y: 700, scale: 0.8, eyeGlow: '#ffc83e', expression: 'cold' }), 'AIR_VAULT', [120, 'COIL_WINDUP', 800, 900, { y: 680, ease: 'out' }])],
    [cue(120, ['glint', 'frost'], [{ type: 'flare', at: 'kaelen.hand', dur: 420, amount: 0.6 }, { type: 'aura', at: 'kaelen.tip', dur: 900, color: '150,210,255', amount: 0.8 }]), cue(620, 'heartbeat', { type: 'focuslines', at: [800, 300], dur: 500, color: '214,232,255' })], { ...RAGE, gravity: 0.2, ambience: 'silence' }),
  // M18. Gold eyes. Hazel eyes.
  eyeCut('kaelen', 'lira', { ...RAGE, cast: [kaelen(800, { y: 610, pose: 'coil_anticipation' })] }, 1300),
  // M19. PRISM SHATTER.
  move('low_angle_hero', 1900, { x: 800, view: 0, y: 400, zoom: 1.0, dur: 900 }, [
    hung({ keys: [{ at: 330, pose: 'freefall', expression: 'shock', dur: 200 }, { at: 700, y: 760, dur: 1100, ease: 'linear' }] }), act(kaelen(700, { y: 720, scale: 0.8, eyeGlow: '#ffc83e', expression: 'shout' }), 'COIL_WINDUP', [260, 'SLASH_EXTEND', 780, 70]),
  ], [hit(330, [800, 380], -24, { blade: 'kaelen.tip', style: 'frost', sweep: 240, stop: 115, sfx: ['glass', 'shatter', 'gong'], vfx: [...silverGlass(800, 380, 3), ...silverGlass(560, 300, 1.6), ...silverGlass(1040, 300, 1.6), { type: 'choir', at: [800, 380], dur: 1200, amount: 1.4 }, { type: 'flare', at: [800, 380], dur: 700 }] }), cue(760, 'glass', [{ type: 'petals', at: [800, 420], dur: 1100, color: '222,236,255', amount: 1 }], { scar: [{ type: 'shards', at: [640, 60], from: [800, 300], count: 14 }, { type: 'shards', at: [980, 60], from: [800, 300], count: 14 }] })],
    { ...DEAD, light: { rim: '#ffffff', side: 1, brightness: 1.08 } }),
  // M20. He has her.
  move('medium_two_shot', 1900, { x: 800, view: 10, dur: 700 }, [
    act(kaelen(620, { props: ['notes', 'bagaBack'], y: 560, expression: 'shock' }), 'AIR_VAULT', [0, 'reach', 760, 330, { y: 740, ease: 'linear' }], [330, 'cradle', 780, 120], [520, null, 790, 260, { y: 868, ease: 'out' }], [800, 'kneel', null, 420, { y: 850, expression: 'warm' }]),
    lira(900, { pose: 'freefall', expression: 'shock', turn: -0.5, y: 380, keys: [{ at: 0, x: 850, y: 700, dur: 330, ease: 'linear' }, { at: 330, pose: 'curled', dur: 140 }, { at: 520, x: 860, y: 826, dur: 260, ease: 'out' }, { at: 800, y: 916, dur: 420 }, { at: 1100, expression: 'closed' }] }),
  ], [rush(0, 60, '222,236,255', 380), cue(520, ['step', 'bigHit'], [{ type: 'dust', at: [790, 850], amount: 1.5 }], { shake: 'heavy' }), cue(1100, 'heartbeat')], DEAD),
  // M21. The room goes quiet for exactly as long as it can afford to.
  { combat: true, duration: 5200, ...DEAD, ambience: 'silence', cameraAngle: 'medium_two_shot', view: 24, camera: { from: { x: 800, y: 470, zoom: 1.6, rot: -1 }, to: { zoom: 1.76, rot: 1 }, ease: 'linear' },
    cast: [kaelen(690, { props: ['notes', 'bagaBack'], pose: 'kneel', expression: 'shock', turn: 0.7, keys: [{ at: 2200, expression: 'warm' }] }), lira(930, { pose: 'kneel', expression: 'sad', turn: -0.8, tremble: 1, keys: [{ at: 500, pose: 'offer', dur: 900 }, { at: 2000, expression: 'warm' }] })],
    line: say('a3e15_s02_lira_01', 'lira', 'cavern', 'Fingertips on the ink on his arm, reading. She is not surprised; she is relieved. Hardly any voice.', 'Bumalik ka nga, Kuya...', 'You really came back, Brother...', { at: 1500 }),
    cues: [cue(500, 'lullaby', undefined, { gain: 0.4 }), cue(1500, 'heartbeat')] },
  // M22. And the far wall comes in.
  move('low_angle_hero', 4200, { x: 800, view: 0, y: 430, zoom: 1.0, dur: 2600 }, [
    vane(1080, { opacity: 0, turn: -0.5, expression: 'cold', pose: 'idle_breathe', keys: [{ at: 620, opacity: 1, dur: 60 }, { at: 700, x: 960, dur: 1700, ease: 'linear', move: 'walk' }, { at: 2500, pose: 'channel', dur: 500 }] }),
    act(kaelen(350, { props: ['notes', 'baga'], turn: 0.8 }), 'kneel', [500, 'SKID_RECOIL', 260, 420], [2200, 'GUARD_LOW']),
  ], [cue(420, ['thunder', 'shatter', 'bigHit'], [{ type: 'debris', at: [1200, 500], amount: 2.6, color: '190,206,236' }, { type: 'dust', at: [1180, 840], amount: 2.4 }, { type: 'ring', at: [1160, 440], amount: 2, color: CORRUPT }, ...silverGlass(1150, 420, 2)], { shake: 'cataclysm', flash: 'white', tremor: { dur: 1400, power: 0.7 }, kick: { angle: 180, power: 1.4 } }), cue(1200, 'step', undefined, { shake: 'light' }), cue(1900, 'step', undefined, { shake: 'light' }), cue(2600, ['crackle', 'choir'], [{ type: 'aura', at: 'vane.hand', dur: 1500, color: CORRUPT, amount: 1 }, { type: 'choir', at: 'vane.hand', dur: 1500, amount: 0.8 }])],
  { backdrop: { loomBroken: true, breachAt: 420 }, light: { rim: '#c9a0ff', side: 1, brightness: 0.95 }, ambience: 'dread' }),
]);
moves.atLeast(22);
