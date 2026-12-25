import type { Beat, Episode, Furniture, PropId } from '../../types/episode';
import { bout } from '../bout';
import { power, teller } from '../tell';
import { CAST2 } from './cast';
import { DAWN, NOON } from './kit';
import { TEXT } from './script';
import { animNaParte, dalawampungAraw } from './more';

const { line: L, act: A, run: R, now: N, see: I, scene, words: W, pages: P } = teller('a2e11', TEXT, CAST2);
const K: PropId[] = ['wristRibbon', 'bagaBack', 'hiltRing']; const ARMED: PropId[] = ['wristRibbon', 'baga', 'hiltRing']; const LIT: PropId[] = ['wristRibbon', 'baga', 'hiltRing', 'brandLit'];
const T: PropId[] = ['chakram', 'uncloaked']; const T2: PropId[] = ['chakram', 'chakramA', 'uncloaked']; const Z: PropId[] = ['bowBack']; const BOW: PropId[] = ['bow'];
const ROT = '130,210,60';

/** Kaelen and a prince whose own armor has begun to grow. */
const vines = bout('Kaelen vs. the Wither-Bloom', { who: 'kaelen', props: ARMED, rim: '#9fc4ff', trail: 'eclipse', reach: 330 }, { who: 'dayaw', props: ['lance'], rim: '#9adf5a', trail: 'fire', reach: 380 }, { x: [400, 1220], stage: { ambience: 'arena', light: { rim: '#ff8a5a', side: 1, brightness: 0.98 } } });
/** Hiraya opens a staircase, using six assassins. */
const stairs = bout('Hiraya on the stairs', { who: 'bato', props: [], rim: '#ffcf8a', trail: 'solar', reach: 240 }, { who: 'assassin', props: [], rim: '#8ff0dc', trail: 'frost', reach: 230 }, { x: [440, 1160], stage: { ambience: 'arena', light: { rim: NOON, side: 1, brightness: 1 } } });
/** On the back of a living thing, a mile up, with nowhere to step back to. */
const manta: Furniture = { kind: 'manta', at: [800, 40], size: 1.5 };
const back = bout('Kaelen vs. Lakan-Gubat', { who: 'kaelen', props: ARMED, rim: '#9fdcff', trail: 'eclipse', reach: 330 }, { who: 'gubat', props: ['vineSpear'], rim: '#cfe06a', trail: 'solar', reach: 340 }, { x: [500, 1120], stage: { ambience: 'sky', backdrop: { things: [manta] }, wind: -0.0014, light: { rim: '#ffe0a0', side: 1, brightness: 1.04 } } });
const HUNT: Furniture[] = [{ kind: 'corvette', at: [1900, 1300], up: 160, lit: 0.9 }, { kind: 'corvette', at: [300, 1900], up: 340, lit: 0.6, flip: true }];
const deck: Partial<Beat> = { backdrop: { things: HUNT } };

export const episode11: Episode = {
  id: 'arc2-ep11', number: 11,
  title: { tl: 'Ang mga Pakpak ng Bagyo', en: 'The Wings of the Storm' },
  synopsis: {
    tl: 'Isang binhing hinuhugot mula sa dugo, isang prinsipeng muling lumilipad, at isang talon sa gitna ng ulap na walang nakakaalam kung may sasalo.',
    en: 'A seed drawn out of the blood, a prince who flies again, and a leap into open cloud with no promise that anyone will catch him.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 12', en: 'To be continued in Episode 12:' }, tl: 'Sa Mata ng Unos', en: 'In the Eye of the Storm', baybayin: 'ᜂᜈᜓᜐ᜔' },
  scenes: [
    // ------------------------------------------------------------------ p. 141
    scene({
      id: 'mga-baging', title: { tl: 'Ang mga Baging', en: 'The Vines' }, card: { kicker: { tl: 'Ikalabinlimang Kabanata', en: 'Chapter Fifteen' }, tl: 'Ang mga Pakpak ng Bagyo', en: 'The Wings of the Storm', baybayin: 'ᜉᜃ᜔ᜉᜃ᜔' },
      backdrop: { id: 'five_crowns_colosseum', fracture: 1 }, ambience: 'arena', ambient: ['embers'], light: { rim: '#ff8a5a', side: 1, brightness: 0.98 }, score: 'battle', cold: true,
      stand: { kaelen: { at: [760, 0], props: ARMED, pose: 'weapon_lock_brace', face: 'cold', looks: 'dayaw' }, dayaw: { at: [1130, 0], props: ['lance'], face: 'angry', looks: 'kaelen', eyeGlow: '#8fdf4a' }, mayari: { at: [330, 60], props: ['tide'], face: 'cold', looks: 'dayaw' } },
    }, [
      A(3600, ['kaelen', 'dayaw', 'mayari'], 'wide', 'wide_establishing', { kaelen: { looks: 'dayaw', pose: 'weapon_lock_brace', keys: [{ at: 700, pose: 'shove', dur: 200, ease: 'strike' }, { at: 1500, pose: 'stance_low_guard', dur: 400 }] }, dayaw: { looks: 'kaelen', keys: [{ at: 760, to: [1340, 0], pose: 'recoil_skid', dur: 700, move: 'skid' }, { at: 1900, pose: 'guard', dur: 300 }] }, mayari: { looks: 'dayaw', keys: [{ at: 1200, pose: 'strikeAcross', dur: 140, ease: 'strike' }, { at: 2000, pose: 'channel', dur: 500 }] } }, { combat: true, cues: [{ at: 740, sfx: ['clash', 'step'], shake: 'light' }, { at: 1240, sfx: ['whoosh', 'splash'], vfx: { type: 'tide', at: [900, 838], dur: 1500, amount: 1 } }, { at: 1900, sfx: 'freeze', shake: 'light', vfx: [{ type: 'frostMist', at: 'dayaw.feet', dur: 1700, amount: 1.6 }, { type: 'ring', at: 'dayaw.feet', amount: 1.4, color: '180,226,255' }] }] }),
      A(3000, 'dayaw', 'full', 'low_angle_hero', { dayaw: { looks: 'kaelen', pose: 'slamUp', keys: [{ at: 700, pose: 'channel', expression: 'shout', dur: 300 }] } }, { combat: true, cues: [{ at: 300, sfx: 'rumble', tremor: { dur: 1600, power: 0.3 } }, { at: 760, sfx: ['shatter', 'roar'], shake: 'heavy', vfx: [{ type: 'shards', at: 'dayaw.feet', amount: 2, color: '190,230,255' }, { type: 'aura', at: 'dayaw.feet', dur: 2200, amount: 1.4, color: ROT }, { type: 'fire', at: 'dayaw.chest', dur: 2100, amount: 1.4, color: ROT }] }] }),
      ...P(`141.2 shock/channel >dayaw @bust !ice | His own fire is feeding the roots! My ice can't hold him for long! | Both hands on the staff, and it is not enough.`),
      R(vines.wrap([
        ...vines.round([['R', 'across', 'block'], ['R', 'over', 'block'], ['R', 'low', 'hop']], { cues: [{ at: 900, sfx: 'whoosh', vfx: { type: 'whip', at: 'dayaw.chest', to: 'kaelen.tip', dur: 1100, color: ROT } }, { at: 2050, sfx: 'whoosh', vfx: { type: 'whip', at: 'dayaw.chest', to: 'kaelen.tip', dur: 1100, color: ROT } }] }),
      ])),
      N('kaelen', { at: [640, 0], props: ARMED, face: 'cold' }), N('dayaw', { at: [1240, 0], props: ['lance'], face: 'angry', eyeGlow: '#8fdf4a' }),
      L('141.3', 'cold', 'stance_low_guard', 'As long as the druid up there is still controlling it, the thorn will grow back, even if I cut it!', 'Not to anyone. He is reading a flaw in steel.', { look: 'face' }),
      L('141.4', 'shout', 'command', 'CUT THE DRUID\'S THREAD, UP THERE!', 'Head back, to the highest seats.', { look: 'low' }),
      L('141.5', 'shout', 'idle_breathe', 'WE\'RE ALREADY HERE!!', 'Thrown down from the galleries, on the run.'),
    ]),
    // ------------------------------------------------------------------ p. 142
    scene({
      id: 'hagdanan', title: { tl: 'Ang Hagdanan', en: 'The Stairs' }, backdrop: { id: 'five_crowns_colosseum', stands: true }, ambience: 'arena', light: { rim: NOON, side: 1, brightness: 1 }, cold: true,
      stand: { tala: { at: [330, 40], props: T2, face: 'angry' }, zephyr: { at: [80, 100], props: BOW }, assassin: { at: [1180, 0], face: 'angry' } },
    }, [
      L('142.1', 'angry', 'command', 'No one gets near Envoy Lakan-Gubat!', 'Six blades across one staircase.', { to: 'tala', look: 'two' }),
      R(stairs.wrap([...stairs.surge('L', 'sun', { cues: [{ at: 2700, sfx: 'bigHit', vfx: { type: 'debris', at: [980, 838], amount: 2.4 } }] })])),
      N('bato', { at: [620, 0], face: 'smirk' }), N('assassin', { at: [1520, 90], pose: 'fallen' }), N('tala', { at: [240, 60], props: T2, face: 'warm' }), N('zephyr', { at: [20, 120], props: BOW }),
      ...P(`
        142.2 smirk/point >tala @two | Go on, both of you! We'll clean up the stairs! | Cracking her stone knuckles.
        142.3 warm >bato @over | Thank you, Hiraya! I won't forget what Lupa-Tibay did for us! | Over her shoulder; already moving.`),
      A(2600, ['tala', 'bato'], 'wide', 'wide_establishing', { tala: { turn: 0.85, keys: [{ at: 100, to: [1500, -60], pose: 'dash_lean_blur', move: 'dash', dur: 1500 }, { at: 1650, to: [2100, -60], pose: 'midair_acrobatic', leap: 260, dur: 800, move: 'hop' }], leaves: true }, zephyr: { turn: 0.85, keys: [{ at: 300, to: [2100, 60], pose: 'dash_lean_blur', move: 'dash', dur: 2100 }], leaves: true }, bato: { looks: [1500, 0], pose: 'akimbo' } }, { combat: true, cues: [{ at: 100, sfx: ['ignite', 'whoosh'], vfx: [{ type: 'fire', at: 'tala.feet', dur: 1500, amount: 1.2 }, { type: 'speedlines', dur: 1200, color: '255,170,90' }] }] }),
    ]),
    // ------------------------------------------------------------------ pp. 142-144
    scene({
      id: 'lundag-ng-garuda', title: { tl: 'Lundag ng Garuda', en: 'The Leap of the Garuda' }, backdrop: { id: 'five_crowns_colosseum', rampart: true }, ambience: 'sky', ambient: ['motes'], light: { rim: '#ffe6b0', side: 1, brightness: 1.05 }, score: 'rise', cold: true, wind: -0.001,
      stand: { zephyr: { at: [560, 0], props: BOW, face: 'cold' }, tala: { at: [280, 40], props: T2, face: 'angry' } },
    }, [
      A(4200, 'zephyr', 'wide', 'high_angle_overlook', { zephyr: { looks: [1600, 0], keys: [{ at: 1400, expression: 'shock', dur: 200 }] }, tala: { looks: [1600, 0] } }, { backdrop: { things: [{ kind: 'manta', at: [900, 700], up: -700, size: 0.9, fly: { to: [1700, 1300, 420], dur: 3600 } }] }, cues: [{ at: 300, sfx: 'rumble', tremor: { dur: 2400, power: 0.25 } }, { at: 1500, sfx: ['gale', 'roar'] }] }),
      L('142.4', 'smirk', 'idle_breathe', 'Do you really think you can reach me in the middle of the open sky?!', 'Laughing, already a hundred feet away.', { rest: { backdrop: { things: [{ kind: 'manta', at: [1700, 1300], up: 420, size: 0.9 }] } }, look: 'wide' }),
      ...P(`
        142.5 smirk >tala @bust !wind | You seem to have forgotten that the sky belongs to Hangin-Raya! | A prince, and enjoying it.
        143.1 closed/channel >tala @low !wind | Twelve years I kept this storm locked up... now, fly! | Letting out a breath he took when he was six.`),
      A(5200, 'zephyr', 'wide', 'worm_eye_cathedral', { zephyr: { turn: 0.4, pose: 'channel', expression: 'closed', eyeGlow: '#7df5e0', keys: [{ at: 1400, pose: 'slamUp', expression: 'shout', dur: 300 }, { at: 1700, y: 700, dur: 1500 }] } }, { cues: [{ at: 0, sfx: 'swell' }, { at: 1400, sfx: ['thunder', 'gale', 'sting'], shake: 'heavy', flash: 'invert', vfx: [{ type: 'windring', at: 'zephyr.feet', dur: 3700, amount: 2 }, { type: 'mandala', at: 'zephyr.chest', kingdom: 'wind', dur: 3700, amount: 1.6 }, { type: 'ring', at: 'zephyr.chest', amount: 2.4, color: '150,250,230' }] }] }),
      I({ id: 'soul-cradle', who: 'zephyr' }, 2600, [{ at: 0, sfx: ['roar', 'thunder'] }]),
      L('143.2', 'shout', 'point', 'Throw me! Right on top of that beast!', 'Not a plan. A demand.', { look: 'two', to: 'zephyr', power: 'fire' }),
    ]),
    scene({
      id: 'tanghaling-tapat', title: { tl: 'Tanghaling-Tapat', en: 'High Noon' }, backdrop: { id: 'alapaap_golden_clouds', things: [{ kind: 'manta', at: [900, 60], size: 1.2 }] }, ambience: 'sky', ambient: ['motes'], light: { rim: '#ffe6b0', side: 1, brightness: 1.08 }, score: 'battle', cold: true, wind: -0.002,
      stand: { zephyr: { at: [250, 120], props: BOW, face: 'shout', y: 330 }, tala: { at: [420, 60], props: T2, face: 'angry', y: 420 }, gubat: { at: [1080, 0], props: ['vineSpear'], face: 'smirk', looks: 'tala' } },
    }, [
      L('143.3', 'shout', 'throwOut', 'ART OF THE KING OF THE WIND: LEAP OF THE GARUDA!!', 'The name of his father\'s technique, said for the first time.', { look: 'two', to: 'tala', power: 'wind', cues: [{ at: 1500, sfx: 'gale', vfx: { type: 'speedlines', dur: 1600, color: '150,250,230' } }] }),
      A(2400, 'tala', 'full', 'low_angle_hero', { tala: { y: 300, looks: 'gubat', pose: 'dive', expression: 'shout', keys: [{ at: 0, to: [400, 40], y: 440, dur: 2300, ease: 'linear' }] } }, { combat: true, alone: true, cues: [{ at: 0, sfx: 'swell', vfx: [{ type: 'solar', at: 'tala.chest', dur: 2400, amount: 1.6 }, { type: 'fire', at: 'tala.hand', dur: 2400, amount: 1.8 }, { type: 'speedlines', dur: 2300, color: '255,190,90' }] }] }),
      L('143.4', 'shout', 'dive', 'FIRE-BREATH: FALL OF HIGH NOON!!', 'Every breath she has, spent at once.', { look: 'two', to: 'gubat', power: 'sun', cast: { tala: { y: 440 } }, cues: [{ at: 300, sfx: 'ignite' }] }),
      A(3600, ['tala', 'gubat'], 'wide', 'wide_establishing', { tala: { y: 260, looks: 'gubat', pose: 'dive', keys: [{ at: 0, to: [900, 0], y: 850, dur: 420, ease: 'linear' }, { at: 380, pose: 'slamDown', dur: 90, ease: 'strike' }, { at: 1500, pose: 'crouch', dur: 400 }] }, gubat: { looks: 'tala', pose: 'slamUp', expression: 'shock', keys: [{ at: 480, to: [1290, 0], pose: 'recoil_skid', expression: 'pain', dur: 800, move: 'skid' }] } }, { combat: true, cues: [{ at: 440, sfx: ['bigHit', 'ignite', 'sting'], flash: 'invert', hitStop: 150, shake: 'cataclysm', vfx: [{ type: 'solar', at: [900, 800], dur: 1500, amount: 2 }, { type: 'ring', at: [900, 820], amount: 2.6, color: '255,206,110' }, { type: 'shards', at: [900, 760], amount: 2.4, color: '110,160,60' }, { type: 'fire', at: [980, 800], dur: 2600, amount: 1.6 }] }, { at: 900, sfx: 'roar' }] }),
      L('144.1', 'pain', 'recoil', 'Argh! You insolent princess!', 'Green blood on his teeth.', { look: 'low', to: 'tala' }),
      A(3000, 'zephyr', 'waist', 'low_angle_hero', { zephyr: { y: 330, looks: 'gubat', pose: 'draw', expression: 'cold', eyeGlow: '#7df5e0', keys: [{ at: 2300, pose: 'loose', dur: 80, ease: 'strike' }] } }, { ambience: 'silence', combat: true, cues: [{ at: 200, sfx: 'bow', vfx: { type: 'windring', at: 'zephyr.hand', dur: 2000, amount: 1.3 } }, { at: 1500, sfx: 'heartbeat' }, { at: 2320, sfx: ['bow', 'thunder'], flash: 'invert', vfx: { type: 'speedlines', dur: 600, color: '190,255,240' } }] }),
      // One ring, no bigger than a fingernail, across two hundred feet of wind.
      A(2600, 'gubat', 'waist', 'medium_two_shot', { gubat: { looks: 'zephyr', pose: 'reach', expression: 'shock', keys: [{ at: 420, pose: 'recoil', expression: 'pain', dur: 130 }, { at: 1200, pose: 'clutch', dur: 400 }] } }, { combat: true, cues: [{ at: 400, sfx: ['glass', 'slash'], hitStop: 160, shake: 'heavy', flash: 'invert', vfx: [{ type: 'shards', at: 'gubat.hand', amount: 2.4, color: '120,240,90' }, { type: 'ring', at: 'gubat.hand', amount: 1.6, color: '140,250,110' }, { type: 'goldSparks', at: 'gubat.hand', amount: 1.4 }] }] }),
      ...P(`
        144.2 pain/clutch >zephyr @bust | GAAAAH! The ring of control!! | The scream of a man whose leash has snapped.
        144.3 shock/point >gubat @over | He has the mark of the Pale Scale, under the mask! | Close enough to see the edge of the bark lift.`),
      L('144.4', 'shout', 'command', 'THE THREAD IS CUT! NOW, KAELEN!!', 'Down through a thousand feet of air.', { look: 'low', power: 'wind' }),
    ]),
    // ------------------------------------------------------------------ pp. 145-146
    scene({
      id: 'ang-tinik', title: { tl: 'Ang Paghugot sa Tinik', en: 'Drawing the Thorn' }, backdrop: { id: 'five_crowns_colosseum', fracture: 1 }, ambience: 'arena', ambient: ['embers'], light: { rim: '#9adf5a', side: 1, brightness: 0.94 }, score: 'dread', cold: true, view: -8,
      stand: { kaelen: { at: [420, 0], props: ARMED, face: 'cold', looks: 'dayaw' }, dayaw: { at: [1100, 0], props: [], pose: 'clutch', face: 'pain', looks: 'kaelen', eyeGlow: '#8fdf4a' }, mayari: { at: [1520, 60], props: ['tide'], face: 'shock', looks: 'dayaw' } },
    }, [
      A(2600, 'dayaw', 'waist', 'low_angle_hero', { dayaw: { looks: 'kaelen', pose: 'clutch', keys: [{ at: 900, pose: 'slamUp', expression: 'shout', dur: 400 }] } }, { cues: [{ at: 200, sfx: 'heartbeat' }, { at: 900, sfx: ['roar', 'rumble'], shake: 'light', vfx: { type: 'aura', at: 'dayaw.head', dur: 1700, amount: 1.4, color: ROT } }, { at: 1500, sfx: 'heartbeat' }] }),
      ...P(`145.1 shock/point >kaelen @two | If that seed bursts inside his neck, he will die! | The physician in her, terrified.`),
      A(3000, ['mayari', 'dayaw'], 'full', 'wide_establishing', { mayari: { looks: 'dayaw', pose: 'channel', keys: [{ at: 700, pose: 'bestow', expression: 'shout', dur: 250 }] }, dayaw: { looks: 'kaelen', pose: 'slamUp', keys: [{ at: 1000, pose: 'freefall', expression: 'pain', dur: 300 }] } }, { cues: [{ at: 700, sfx: ['whoosh', 'splash'], vfx: [{ type: 'whip', at: 'mayari.hand', to: 'dayaw.hand', dur: 2300, color: '150,215,255', hold: true }, { type: 'whip', at: 'mayari.hand', to: 'dayaw.chest', dur: 2300, color: '150,215,255', hold: true }, { type: 'tide', at: 'dayaw.feet', dur: 2300, amount: 1.2 }] }, { at: 1100, sfx: 'freeze', shake: 'light' }] }),
      L('145.2', 'pain', 'bestow', 'I can only hold him for two seconds!', 'Arms shaking.', { look: 'bust', to: 'dayaw', power: 'ice' }),
      L('145.3', 'cold', 'coil_anticipation', 'I have to draw the seed\'s own magic out through his skin... with the thirst of my sword!', 'He turns the blade so that the edge faces himself.', { look: 'face' }),
      A(2200, ['kaelen', 'dayaw'], 'wide', 'wide_establishing', { kaelen: { looks: 'dayaw', keys: [{ at: 100, to: [860, -30], pose: 'dash_lean_blur', move: 'dash', dur: 900 }, { at: 1000, pose: 'touch', expression: 'cold', dur: 260 }] }, dayaw: { looks: 'kaelen', pose: 'freefall' } }, { ambience: 'silence', combat: true, cues: [{ at: 100, sfx: 'whoosh', vfx: { type: 'kickup', at: 'kaelen.feet', amount: 1.4, color: '255,206,110' } }, { at: 1050, sfx: 'toll' }] }),
      // The sword drinks. The seed comes out by the root.
      A(6200, ['kaelen', 'dayaw'], 'full', 'medium_two_shot', { kaelen: { props: LIT, looks: 'dayaw', pose: 'touch', expression: 'cold', eyeGlow: '#ffd27a', keys: [{ at: 3200, expression: 'pain', dur: 400 }, { at: 4300, pose: 'strikeAcross', expression: 'shout', dur: 180, ease: 'strike' }] }, dayaw: { looks: 'kaelen', pose: 'freefall', expression: 'pain', keys: [{ at: 4400, expression: 'closed', dur: 300 }] } }, { ambience: 'silence', cues: [{ at: 0, sfx: 'hum', vfx: [{ type: 'mandala', at: 'kaelen.feet', kingdom: 'eclipse', dur: 5800, amount: 1.4 }, { type: 'gravity', at: 'kaelen.hand', dur: 4600, amount: 1 }] }, { at: 600, sfx: 'rumble', tremor: { dur: 3600, power: 0.3 }, vfx: { type: 'whip', at: 'dayaw.head', to: 'kaelen.hand', dur: 3800, color: ROT, hold: true, breakAt: 3700 } }, { at: 2200, sfx: 'heartbeat' }, { at: 3300, sfx: 'heartbeat' }, { at: 4380, sfx: ['shatter', 'bigHit', 'sting'], flash: 'invert', hitStop: 150, shake: 'cataclysm', vfx: [{ type: 'shards', at: 'dayaw.head', amount: 2.6, color: '80,110,30' }, { type: 'ring', at: 'dayaw.head', amount: 2.2, color: '255,206,110' }, { type: 'ashBurst', at: 'dayaw.head', amount: 1.6 }] }] }),
      L('146.1', 'pain', 'recoil', 'GAAAAAH... huk...!', 'A scream that turns into an ordinary boy\'s cough.', { look: 'face' }),
      N('dayaw', { props: [], eyeGlow: undefined, face: 'closed' }),
      A(4000, ['kaelen', 'dayaw'], 'full', 'medium_two_shot', { dayaw: { looks: 'kaelen', keys: [{ at: 300, to: [960, 0], pose: 'kneel_exhausted', expression: 'closed', dur: 700 }] }, kaelen: { props: K, looks: 'dayaw', keys: [{ at: 200, pose: 'grab', dur: 400 }, { at: 1100, pose: 'kneel', expression: 'warm', dur: 700 }] } }, { score: 'farewell', cues: [{ at: 900, sfx: 'step', gain: 0.7, vfx: { type: 'dust', at: 'dayaw.feet', amount: 0.8 } }] }),
      I({ id: 'memory' }, 4200, [{ at: 200, sfx: 'drip' }, { at: 1800, sfx: 'glass', gain: 0.4 }], { ambience: 'silence' }),
      L('146.2', 'sad', 'kneel', 'Only a little of the rain was taken... and Tala\'s brother is safe.', 'He wipes his nose, and looks at the red on his thumb. He already cannot remember what mornings of rain smelled like.', { look: 'face' }),
      A(3400, ['tala', 'dayaw', 'kaelen'], 'wide', 'wide_establishing', { tala: { at: [560, -40], y: 100, props: T, turn: 0.7, pose: 'freefall', keys: [{ at: 0, y: 850, dur: 900, ease: 'linear' }, { at: 900, pose: 'crouch', dur: 140 }, { at: 1500, to: [760, 60], pose: 'walk_stride', move: 'walk', dur: 700 }, { at: 2300, pose: 'kneel', expression: 'sad', dur: 500 }] }, dayaw: { turn: -0.5 }, kaelen: { looks: 'tala' }, mayari: { keys: [{ at: 300, to: [1280, 40], pose: 'walk_stride', move: 'walk', dur: 1200 }], looks: 'dayaw' } }, { cues: [{ at: 880, sfx: 'step', vfx: { type: 'dust', at: [560, 838], amount: 1.4 } }] }),
      ...P(`
        146.3 warm/kneel >kaelen @two | His pulse is clean! Thank you, Kaelen... thank you, Mayari! | Two fingers on his throat, and tears she does not notice.
        146.4 shock/point @bust | Look up there! | It is not over.`),
    ]),
    // ------------------------------------------------------------------ p. 147
    scene({
      id: 'nabunyag', title: { tl: 'Nabunyag', en: 'Exposed' }, backdrop: { id: 'five_crowns_colosseum', stands: true, things: [{ kind: 'manta', at: [1300, 1500], up: 330, size: 1, lit: 0.2 }] }, ambience: 'arena', light: { rim: NOON, side: 1, brightness: 1 }, score: 'dread', cold: true,
      stand: { envoyEarth: { at: [980, 0], face: 'angry' }, bato: { at: [420, 0], looks: 'envoyEarth' }, alonzo: { at: [120, 80], face: 'cold' } },
    }, [
      L('147.1', 'smirk', 'idle_breathe', 'Now the whole Council has seen who you are! The runaway Prince of the Wind... and a smith who carries the blade of Karimlan!', 'Half a mask, half a face, and a red orb crushed in his fist.', { cues: [{ at: 300, sfx: ['glass', 'flare'], vfx: { type: 'flare', at: [1150, 260], dur: 900, amount: 0.7, color: '255,60,50' } }] }),
      ...P(`
        147.2 angry/command >alonzo @low | Guards of Alapaap! Seize the fugitive Prince, and that smith on the platform! | He has been paid to say it.
        147.3 shout/command >envoyEarth @two | Get out of here, while we hold them off! There's a cloud-ship waiting at the western harbor! | She has simply stood in the doorway, and nobody can move her.`),
    ]),
    scene({
      id: 'takbo', title: { tl: 'Pakanluran', en: 'Westward' }, backdrop: { id: 'alapaap_sky_docks' }, ambience: 'sky', ambient: ['motes'], light: { rim: DAWN, side: -1, brightness: 1.05 }, score: 'rise', cold: true, wind: 0.002,
      stand: { tala: { at: [560, 0], props: T2, face: 'angry' }, kaelen: { at: [220, 40], props: K, face: 'cold' }, mayari: { at: [860, 60], props: ['tide'], face: 'cold' }, zephyr: { at: [-120, 80], props: Z, face: 'smirk' } },
    }, [
      ...P(`
        147.4 angry/command >zephyr @group | It's time to keep our promise to Zephyr... and hunt that spy down in the North! | One look back at her brother, and then not another.
        147.5 smirk/channel >tala @low !wind | Hold on to my wind! | Delighted to be useful out loud at last.`),
      A(3400, ['tala', 'kaelen', 'mayari', 'zephyr'], 'wide', 'wide_establishing', { tala: { turn: 0.85, keys: [{ at: 100, to: [1160, 0], pose: 'dash_lean_blur', move: 'dash', dur: 1700 }] }, kaelen: { turn: 0.85, keys: [{ at: 200, to: [860, 60], pose: 'dash_lean_blur', move: 'dash', dur: 1800 }] }, mayari: { turn: 0.85, keys: [{ at: 0, to: [1420, 80], pose: 'dash_lean_blur', move: 'dash', dur: 1700 }] }, zephyr: { turn: 0.85, keys: [{ at: 200, to: [560, 110], pose: 'dash_lean_blur', move: 'dash', dur: 1900 }] } }, { combat: true, cues: [{ at: 0, sfx: 'gale', vfx: [{ type: 'gale', dur: 3200, amount: 1.4 }, { type: 'speedlines', dur: 2200, color: '170,250,235' }] }] }),
      A(3400, ['tala', 'mayari'], 'full', 'low_angle_hero', { tala: { turn: 0.8, pose: 'coil_anticipation', keys: [{ at: 800, pose: 'throwOut', expression: 'shout', dur: 130, ease: 'strike' }] }, mayari: { turn: 0.8, pose: 'channel', keys: [{ at: 800, pose: 'bestow', expression: 'shout', dur: 130, ease: 'strike' }] } }, { combat: true, cues: [...power('tala', 'fire', 100, 2200), ...power('mayari', 'water', 100, 2200), { at: 860, sfx: ['steam', 'bigHit'], shake: 'heavy', vfx: [{ type: 'steam', at: [1700, 600], amount: 3 }, { type: 'wave', at: [1500, 830], angle: 0, dur: 900, amount: 1.8, color: '236,240,250' }, { type: 'debris', at: [1800, 800], amount: 1.8 }] }] }),
      ...P(`
        148.1 smirk >mayari @two | Fire and Water don't mix so badly, Mayari! | Breathless, grinning.
        148.2 cold >tala @over | Don't get used to it, Tala... though it does work! | The first joke anyone has heard from her.
        148.3 shout/point >kaelen @group | There's our ship! Cut the anchor chain, Kaelen! | Pointing over all of them.`),
      A(3600, 'kaelen', 'wide', 'wide_establishing', { kaelen: { props: ARMED, turn: 0.85, keys: [{ at: 100, to: [1500, 0], pose: 'midair_acrobatic', leap: 300, dur: 1100, move: 'hop' }, { at: 1050, pose: 'slamDown', dur: 110, ease: 'strike' }, { at: 2300, pose: 'idle_breathe', dur: 500 }] }, zephyr: { looks: 'kaelen' }, mayari: { looks: 'kaelen' }, tala: { looks: 'kaelen' } }, { combat: true, cues: [{ at: 100, sfx: 'whoosh' }, { at: 1150, sfx: ['clash', 'chain', 'bigHit'], hitStop: 100, shake: 'heavy', vfx: [{ type: 'sparks', at: [1640, 780], amount: 2.4 }, { type: 'shards', at: [1640, 790], amount: 1.4 }] }] }),
      ...P(`148.4 shout/command >tala @low | Everyone aboard! The anchor's loose! | Sword over his shoulder.`),
    ]),
    // ------------------------------------------------------------------ p. 149
    scene({
      id: 'paalam-alapaap', title: { tl: 'Paalam, Alapaap', en: 'Farewell, Alapaap' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'sky', ambient: ['motes'], light: { rim: '#ffd9a0', side: -1, brightness: 1.05 }, score: 'farewell', wind: 0.0018,
      stand: { zephyr: { at: [1360, 60], props: Z, face: 'smirk' }, kaelen: { at: [980, 0], props: K, looks: 'zephyr' }, mayari: { at: [700, 80], props: ['tide'], looks: 'zephyr' }, tala: { at: [240, 0], props: T, face: 'sad' } },
    }, [
      ...P(`
        149.1 smirk/command >kaelen @two !wind | Hold tight! I'll show you how a prince of the North flies a ship! | The happiest anyone has seen him.`),
      L('149.2', 'neutral', 'idle_breathe', 'Lower the cannons. Those four children saved Alapaap today.', 'An old man, on the pier behind them, who has decided what he will be remembered for.', { look: 'wide' }),
      A(3000, 'tala', 'waist', 'extreme_closeup', { tala: { turn: -0.85, away: true, keys: [{ at: 1200, expression: 'sad', dur: 500 }] } }, { view: 20 }),
      L('149.3', 'sad', 'clutch', 'Get well, Brother. I will come back when the whole truth is in my hands.', 'Said to a city growing small.', { look: 'face' }),
      ...P(`
        149.4 cold/point >zephyr @two | The false druid fled in that direction... straight toward Hangin-Raya. | Reading the clouds the way she reads water.
        149.5 cold/clutch >zephyr @group | First we take back Zephyr's sister. And after that, Lupa-Tibay... for Lira! | His hand closes round the ribbon.`),
    ]),
    dalawampungAraw,
    animNaParte,
    // ------------------------------------------------------------------ pp. 150-153
    scene({
      id: 'dagat-ng-ulap', title: { tl: 'Ang Habulan sa Dagat ng Ulap', en: 'The Chase over the Sea of Clouds' }, card: { kicker: { tl: 'Ikalabing-anim na Kabanata', en: 'Chapter Sixteen' }, tl: 'Ang Habulan sa Dagat ng Ulap', en: 'The Chase over the Sea of Clouds', baybayin: 'ᜂᜎᜉ᜔' },
      backdrop: { id: 'alapaap_sky_galleon_deck', deck: true, things: [{ kind: 'mapTable', at: [800, 330] }] }, ambience: 'sky', ambient: ['motes'], light: { rim: '#dff4ff', side: 1, brightness: 1.06 }, score: 'sky', wind: 0.0016,
      stand: { mayari: { at: [1080, 40], props: ['tide'] }, zephyr: { at: [820, 0], props: Z }, kaelen: { at: [460, 0], props: K }, tala: { at: [180, 60], props: T } },
    }, [
      ...P(`
        150.2 neutral/point >zephyr @group | The false druid flew toward Lightning Gorge, on the border of Hangin-Raya. | A chart under both her hands.
        150.3 cold/point >kaelen @two | And beyond it is chained the Prison of Ulap, where Bagwis keeps my sister. | He knows the place on the map without looking.
        150.4 sad/clutch >zephyr @face | Forgive me, Zephyr... I still cannot bring myself to tell you what my mother did in that prison. | She has looked away from the map, and hopes no one saw.
        150.5 shout/point >kaelen @low | Something's coming behind the clouds! Look to the east! | The lookout's voice.`),
      A(4200, ['kaelen', 'zephyr', 'tala'], 'wide', 'wide_establishing', { kaelen: { props: ARMED, looks: [1900, 1300], pose: 'stance_low_guard' }, zephyr: { props: BOW, looks: [1900, 1300] }, tala: { props: T2, looks: [1900, 1300], pose: 'stance_low_guard' }, mayari: { looks: [1900, 1300] } }, { score: 'battle', backdrop: { things: [{ kind: 'corvette', at: [2900, 2300], up: -300, lit: 0.9, fly: { to: [1900, 1300, 160], dur: 3400 } }, { kind: 'corvette', at: [-700, 2900], up: 100, lit: 0.6, flip: true, fly: { to: [300, 1900, 340], dur: 3600 } }] }, cues: [{ at: 300, sfx: 'rumble', tremor: { dur: 3000, power: 0.2 } }, { at: 1800, sfx: 'gong' }] }),
      L('151.1', 'angry', 'idle_breathe', 'Bring down their ship, and take the smith!', 'From the back of the circling beast.', { rest: { backdrop: { things: [...HUNT, { kind: 'manta', at: [1100, 1000], up: 620, size: 0.7, fly: { to: [500, 1000, 560], dur: 5000 } }] } } }),
      A(3000, ['zephyr', 'kaelen'], 'wide', 'dutch_combat', { zephyr: { pose: 'recoil', expression: 'shock' }, kaelen: { pose: 'recoil', keys: [{ at: 1500, pose: 'stance_low_guard', dur: 300 }] }, tala: { pose: 'recoil' } }, { ...deck, combat: true, cues: [{ at: 300, sfx: ['bow', 'chain'] }, { at: 700, sfx: ['bigHit', 'thunder'], shake: 'cataclysm', vfx: [{ type: 'debris', at: [1500, 820], amount: 2.4 }, { type: 'whip', at: [2100, 260], to: [1500, 800], dur: 2200, hold: true }, { type: 'whip', at: [2100, 120], to: [1300, 800], dur: 2200, hold: true }, { type: 'sparks', at: [1500, 800], amount: 2.4, color: '150,210,255' }] }] }),
      ...P(`151.2 shout/weapon_lock_brace >kaelen @two | They've run lightning through the chains! They'll tear our ship apart! | Both feet braced against a wheel that is fighting him.
        151.3 shout/recoil >kaelen @over | I can't touch the iron while the lightning is in it! | Shaking a numbed hand.
        151.4 cold/stance_low_guard >tala @low | Then I'll hold it! Let my blade drink their lightning! | He is already kneeling to it.`, { rest: deck }),
      A(4600, ['kaelen', 'tala'], 'full', 'low_angle_hero', { kaelen: { props: LIT, turn: 0.8, keys: [{ at: 0, to: [1160, 0], pose: 'dash_lean_blur', move: 'dash', dur: 700 }, { at: 800, pose: 'slamDown', expression: 'pain', dur: 160 }] }, tala: { turn: 0.8, keys: [{ at: 200, to: [760, 40], pose: 'dash_lean_blur', move: 'dash', dur: 800 }, { at: 2500, pose: 'coil_anticipation', dur: 500 }, { at: 3300, pose: 'throwOut', expression: 'shout', dur: 120, ease: 'strike' }] } }, { ...deck, combat: true, cues: [{ at: 900, sfx: ['thunder', 'hum'], shake: 'heavy', vfx: [{ type: 'siphon', at: [1500, 780], to: 'kaelen.hand', dur: 3000, amount: 1.2, color: '120,190,255' }, { type: 'sparks', at: [1400, 780], amount: 2, color: '150,210,255' }, { type: 'aura', at: 'kaelen.feet', dur: 3600, amount: 1.2, color: '120,190,255' }] }, { at: 3340, sfx: 'whoosh', vfx: { type: 'fire', at: [1300, 500], dur: 500, amount: 1.4 } }, { at: 3700, sfx: ['clash', 'chain'], shake: 'heavy', vfx: { type: 'sparks', at: [1620, 640], amount: 2.6 } }] }),
      ...P(`152.1 shout/command >kaelen @bust | The chains are cut! | Catching both wheels without looking.`),
      L('152.2', 'smirk', 'idle_breathe', 'Let us see how you fly, once the plants have eaten your sail!', 'Sweeping by on the other side.', { rest: { backdrop: { things: [...HUNT, { kind: 'manta', at: [-500, 1000], up: 480, size: 0.8, fly: { to: [1700, 900, 700], dur: 5200 } }] } }, cues: [{ at: 2500, sfx: 'bigHit', shake: 'light', vfx: { type: 'fire', at: [420, 200], dur: 2600, amount: 1.6, color: ROT } }] }),
      ...P(`152.3 shout/point >tala @low | The poison is eating the magic out of our sail! The ship is getting heavy! | Looking straight up.
        152.4 cold/command >tala @two | Tala, burn the vines off the sail! I'm going to that beast he is riding! | Lightning still crawling on his sword.`, { rest: deck }),
      A(4000, ['mayari', 'zephyr'], 'wide', 'wide_establishing', { mayari: { turn: 0.8, keys: [{ at: 200, to: [1300, 40], pose: 'walk_stride', move: 'walk', dur: 700 }, { at: 1000, pose: 'bestow', expression: 'shout', dur: 300 }] }, zephyr: { turn: 0.8, keys: [{ at: 900, pose: 'draw', dur: 500 }, { at: 2500, pose: 'loose', dur: 80, ease: 'strike' }] }, tala: { looks: [400, 0], pose: 'throwUp' } }, { ...deck, combat: true, cues: [...power('mayari', 'ice', 900, 2900), { at: 1300, sfx: 'freeze', vfx: { type: 'wave', at: [1500, 830], angle: 0, dur: 1200, amount: 1.4, color: '190,230,255' } }, { at: 1500, sfx: 'ignite', vfx: { type: 'fire', at: [420, 200], dur: 2300, amount: 2 } }, { at: 2520, sfx: ['bow', 'gale'] }] }),
      ...P(`153.1 shout/command >kaelen @bust | Run! Over the bridge of ice! | Every word costs her a foot of ice.
        153.2 shout/weapon_lock_brace >kaelen @low | I've got it by the tail! Jump, Kaelen!! | The rope is cutting his palms.`, { rest: deck }),
      A(3400, 'kaelen', 'wide', 'wide_establishing', { kaelen: { props: LIT, turn: 0.85, keys: [{ at: 100, to: [1700, 40], pose: 'dash_lean_blur', move: 'dash', dur: 1300 }, { at: 1450, to: [2700, 60], pose: 'midair_acrobatic', leap: 300, dur: 1700, move: 'hop' }], leaves: true } }, { dx: 620, dy: -110, zoom: 0.86, backdrop: { things: [...HUNT, { kind: 'manta', at: [2700, 700], up: 80, size: 1 }] }, combat: true, score: 'rise', cues: [{ at: 100, sfx: 'whoosh', vfx: { type: 'kickup', at: [460, 838], amount: 1.4, color: '190,230,255' } }, { at: 1450, sfx: ['gravity', 'gale'], vfx: { type: 'speedlines', dur: 1700, color: '190,230,255' } }] }),
    ]),
    // ------------------------------------------------------------------ pp. 153-154
    scene({
      id: 'likod-ng-halimaw', title: { tl: 'Sa Likod ng Halimaw', en: 'On the Back of the Beast' }, backdrop: { id: 'alapaap_golden_clouds', things: [manta] }, ambience: 'sky', ambient: ['motes'], light: { rim: '#ffe0a0', side: 1, brightness: 1.04 }, score: 'battle', cold: true, wind: -0.002,
      stand: { gubat: { at: [1120, 0], props: ['vineSpear'], face: 'angry' } },
    }, [
      A(2600, 'gubat', 'wide', 'wide_establishing', { gubat: { turn: 0.5, keys: [{ at: 1100, expression: 'shock', dur: 150 }] }, kaelen: { at: [330, 0], y: 560, props: LIT, turn: 0.85, pose: 'midair_acrobatic', keys: [{ at: 0, to: [500, 0], y: 850, dur: 950, ease: 'linear' }, { at: 950, pose: 'crouch', expression: 'cold', dur: 120 }, { at: 1900, pose: 'stance_low_guard', dur: 400 }] } }, { combat: true, cues: [{ at: 950, sfx: 'bigHit', shake: 'heavy', vfx: [{ type: 'dust', at: [500, 838], amount: 1.6 }, { type: 'sparks', at: [500, 820], amount: 1.6, color: '150,210,255' }] }] }),
      ...P(`153.3 shock/recoil >kaelen @two | A Flameless boy, jumping into open cloud?! Are you insane?! | For once he has nothing prepared.`),
      R(back.wrap([
        ...back.round([['R', 'across', 'block'], ['L', 'over', 'block'], ['R', 'low', 'hop']]),
        ...back.round([['L', 'across', 'slip'], ['R', 'over', 'block', 'heavy']], { L: { props: LIT } }),
        ...back.surge('L', 'eclipse', { L: { props: LIT }, stands: true, line: W('153.4', 'I\'m only giving back the lightning you threw at our ship!', 'Dry, as the sword begins to scream.', 700), cues: [{ at: 300, sfx: 'thunder', vfx: { type: 'aura', at: 'kaelen.feet', dur: 3000, amount: 1.4, color: '120,190,255' } }] }),
      ])),
      N('kaelen', { at: [560, 0], props: ARMED, face: 'angry' }), N('gubat', { at: [900, 0], props: ['vineSpear'], face: 'pain' }),
      A(2600, ['kaelen', 'gubat'], 'full', 'dutch_combat', { kaelen: { looks: 'gubat', pose: 'weapon_lock_brace' }, gubat: { looks: 'kaelen', pose: 'weapon_lock_brace' } }, { combat: true, backdrop: { things: [{ ...manta, lit: 0.2 }] }, cues: [{ at: 200, sfx: ['clash', 'roar'], shake: 'heavy', vfx: { type: 'sparks', at: [730, 440], amount: 1.8 } }] }),
      ...P(`154.1 angry/weapon_lock_brace >gubat @two | Who ordered you to poison Prince Dayaw?! | Face to face over crossed steel.
        154.2 smirk/weapon_lock_brace >kaelen @face !rot | We are the Hands of the Architect... we will reap every one of you, at the Red Eclipse! | Golden sap runs down his smile. It is a prayer.`, { rest: { backdrop: { things: [{ ...manta, lit: 0.2 }] } } }),
      A(3000, ['gubat', 'kaelen'], 'wide', 'wide_establishing', { gubat: { looks: 'kaelen', pose: 'slamUp', keys: [{ at: 700, pose: 'slamDown', dur: 110, ease: 'strike' }] }, kaelen: { looks: 'gubat', keys: [{ at: 900, to: [420, 0], pose: 'recoil_skid', expression: 'shock', dur: 700, move: 'skid' }] } }, { combat: true, backdrop: { things: [{ ...manta, lit: 0.2 }] }, cues: [{ at: 800, sfx: ['bigHit', 'roar'], shake: 'cataclysm', vfx: [{ type: 'ashBurst', at: [1000, 800], amount: 2.6 }, { type: 'fire', at: [1000, 800], dur: 2200, amount: 2.4, color: ROT }] }] }),
      ...P(`154.3 smirk >kaelen @bust !rot | We will meet in the hell of the North, child of Karimlan! | Already half smoke.`),
    ]),
    scene({
      id: 'sasaluhin-kita', title: { tl: 'Ang Pagsalo', en: 'The Catch' }, backdrop: { id: 'alapaap_golden_clouds' }, ambience: 'silence', ambient: ['motes'], light: { rim: '#ffe0a0', side: 1, brightness: 1.05 }, score: 'eclipse', cold: true, wind: -0.003,
      stand: { kaelen: { at: [800, 0], props: K, face: 'shock', y: 420 } },
    }, [
      A(4800, 'kaelen', 'wide', 'high_angle_overlook', { kaelen: { y: 180, turn: 0.4, pose: 'freefall', expression: 'shock', keys: [{ at: 0, y: 640, dur: 4600, ease: 'linear' }, { at: 1700, expression: 'closed', dur: 500 }] } }, { cues: [{ at: 0, sfx: 'gale', vfx: { type: 'steam', at: [900, 120], amount: 2 } }, { at: 2400, sfx: 'heartbeat' }, { at: 3300, sfx: 'whoosh', vfx: [{ type: 'whip', at: [1500, -200], to: 'kaelen.hand', dur: 1500, color: '255,110,50', hold: true }, { type: 'whip', at: [100, -200], to: 'kaelen.chest', dur: 1500, color: '110,180,255', hold: true }] }, { at: 3700, sfx: ['chain', 'splash', 'sting'], hitStop: 100 }] }),
    ]),
    scene({
      id: 'kubyerta', title: { tl: 'Huwag Mo Nang Uulitin', en: 'Never Again' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'sky', ambient: ['motes'], light: { rim: '#ffd9a0', side: -1, brightness: 1.05 }, score: 'hearth', cold: true, wind: 0.0012,
      stand: { kaelen: { at: [800, 0], props: K, pose: 'kneel_exhausted', face: 'pain' }, tala: { at: [1060, 0], props: T, pose: 'kneel', face: 'angry', looks: 'kaelen' }, mayari: { at: [500, 40], props: ['tide'], face: 'shock', looks: 'kaelen' }, zephyr: { at: [1480, 90], props: Z, face: 'smirk', looks: 'kaelen' } },
    }, [
      A(3400, ['tala', 'kaelen', 'mayari'], 'full', 'medium_two_shot', { tala: { looks: 'kaelen', pose: 'grab', keys: [{ at: 1500, pose: 'kneel', dur: 600 }] }, kaelen: { looks: 'tala', pose: 'kneel_exhausted' }, mayari: { looks: 'kaelen', pose: 'reach', keys: [{ at: 1600, pose: 'idle_breathe', expression: 'warm', dur: 700 }] } }, { cues: [{ at: 200, sfx: 'step', vfx: { type: 'splash', at: 'kaelen.feet', amount: 0.8 } }] }),
      ...P(`
        154.4 angry/kneel >kaelen @two | Don't you ever do that again without telling us! | She is still holding his wrist with both hands.
        154.5 warm/kneel_exhausted >tala @over | Thank you for catching me. | No argument. He knew they would.`),
      A(3600, ['kaelen', 'tala', 'mayari', 'zephyr'], 'wide', 'high_angle_overlook', { kaelen: { looks: 'tala' }, tala: { looks: 'kaelen' }, mayari: { looks: 'kaelen' }, zephyr: { looks: 'kaelen' } }, { cues: [{ at: 1200, sfx: 'thunder', gain: 0.4 }] }),
    ]),
  ],
};
