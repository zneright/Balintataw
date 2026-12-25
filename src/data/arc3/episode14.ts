import type { Episode, Furniture } from '../../types/episode';
import { DAWN, MOON } from '../arc2/kit';
import { bout } from '../bout';
import { teller } from '../tell';
import { CAST3 } from './cast';
import { ARMED, bird, BOW, EMERALD, garuda, K, LIT, M, T, T2, VIOLET, Z } from './gear';
import { TEXT } from './script';
import { paumanhinSaMgaButo } from './more';

const { line: L, act: A, run: R, now: N, see: I, scene, words: W, pages: P } = teller('a3e14', TEXT, CAST3);
const CAGE: Furniture = { kind: 'cage', at: [1500, 420], size: 1 };
const PALE = '#cfe0ff';
const RAIN = { ambience: 'rainstorm', light: { rim: VIOLET, side: 1, brightness: 1 } } as const;

const iron = bout('Kaelen vs. Malakor', { who: 'kaelen', props: ARMED, rim: '#9fc4ff', trail: 'eclipse', reach: 330 }, { who: 'malakor', props: ['cleaver'], rim: '#c9a8ff', trail: 'frost', reach: 360 }, { x: [420, 1200], stage: RAIN });
const claw = bout('Kaelen vs. Vane, the altar', { who: 'kaelen', props: ARMED, rim: '#8af0c8', trail: 'eclipse', reach: 330 }, { who: 'vane', props: ['choirArm'], rim: '#ff9a7a', trail: 'soul', reach: 330 }, { x: [420, 1200], stage: { ambience: 'dread', light: { rim: PALE, side: -1, brightness: 1 } } });

export const episode14: Episode = {
  id: 'arc3-ep14', number: 14,
  title: { tl: 'Ang Salamin ng Kasinungalingan', en: 'The Mirror of Lies' },
  synopsis: {
    tl: 'Ang kapatid na hinintay ni Zephyr nang labindalawang taon ay tubig lamang. At sa ilalim ng Lupa-Tibay, isang alagad ng Puting Kaliskis ang mamimili kung kanino ang kanyang tanikala.',
    en: 'The sister Zephyr waited twelve years for is only water. And beneath Lupa-Tibay, a servant of the Pale Scale chooses who his chains belong to.',
  },
  endCard: { kicker: { tl: 'Sa susunod:', en: 'Next:' }, tl: 'Ang Kudeta ng Bakal', en: 'The Iron Coup', baybayin: 'ᜊᜃᜎ᜔' },
  scenes: [
    // ------------------------------------------------------------------ pp. 196-197
    scene({
      id: 'ang-hawla', title: { tl: 'Ang Hawla', en: 'The Cage' }, card: { kicker: { tl: 'Ikadalawampu\'t Dalawang Kabanata', en: 'Chapter Twenty-Two' }, tl: 'Ang Salamin ng Kasinungalingan', en: 'The Mirror of Lies', baybayin: 'ᜐᜎᜋᜒᜈ᜔' },
      backdrop: { id: 'glacier_fortress_bridge', things: [CAGE] }, ambience: 'rainstorm', ambient: ['rain'], light: { rim: VIOLET, side: 1, brightness: 0.96 }, grade: 'cold', score: 'pale', cold: true, wind: -0.0024,
      stand: { malakor: { at: [1180, 0], props: ['cleaver'], face: 'smirk' }, zephyr: { at: [560, 0], props: Z, face: 'shock' }, kaelen: { at: [300, 60], props: ARMED, face: 'shock' }, tala: { at: [40, 0], props: T2 }, mayari: { at: [-200, 60], props: M, face: 'sad' } },
    }, [
      A(3800, ['malakor', 'zephyr'], 'wide', 'wide_establishing', { malakor: { turn: 0.6, pose: 'slamUp', keys: [{ at: 900, pose: 'strikeAcross', expression: 'shout', dur: 120, ease: 'strike' }, { at: 2400, pose: 'loom', expression: 'smirk', turn: -0.8, dur: 600 }] }, zephyr: { turn: 0.85 } }, { cues: [{ at: 1010, sfx: ['clash', 'glass', 'shatter', 'sting'], flash: 'white', shake: 'heavy', vfx: [{ type: 'shards', at: [1420, 520], amount: 2.6, color: '180,226,255' }, { type: 'ring', at: [1420, 560], amount: 1.8, color: '180,226,255' }] }] }),
      L('196.2', 'shout', 'reach', 'NO...!!', 'It is out before he knows he has said it.', { look: 'bust', to: 'malakor' }),
      ...P(`196.3 shout/reach >zephyr @two | ZEPHYR, COME BACK HERE!! | His fingers close on the hem of a cape, and it tears.`),
      A(5600, ['zephyr', 'attendant'], 'full', 'wide_establishing', { zephyr: { turn: 0.85, keys: [{ at: 0, to: [1240, 260], pose: 'dash_lean_blur', move: 'dash', dur: 900 }, { at: 1000, pose: 'kneel', expression: 'warm', dur: 450 }, { at: 1500, pose: 'bestowKneel', dur: 500 }, { at: 4200, pose: 'kneel', expression: 'shock', dur: 500 }] }, attendant: { at: [1440, 230], scale: 0.7, turn: -0.8, pose: 'idle_breathe', expression: 'warm', eyeGlow: '#bfeaff', opacity: 0.85, keys: [{ at: 700, to: [1390, 230], pose: 'reach', dur: 700 }, { at: 3300, opacity: 0, expression: 'closed', dur: 900 }], leaves: true } }, { alone: true, score: 'water', cues: [{ at: 1500, sfx: 'lullaby', gain: 0.6 }, { at: 3300, sfx: ['splash', 'glass'], vfx: [{ type: 'splash', at: [1410, 780], amount: 1.6 }, { type: 'ripple', at: [1400, 850], dur: 2200, amount: 2 }, { type: 'drips', at: [1400, 560], amount: 2 }] }] }),
      N('zephyr', { at: [1240, 200], pose: 'kneel', face: 'shock', props: Z }), N('malakor', { at: [900, -60], props: ['cleaver'], face: 'cold' }),
      ...P(`
        196.4 cold/loom >zephyr @low | Your sister died the night we burned the palace, twelve years ago, foolish prince! | He says it the way you tell a child the shop is closed.
        196.5 smirk/loom >zephyr @bust | What you are holding is a puppet of water, made by Queen Amihan of Lulan-Tubig herself, to blackmail us! | He has been looking forward to that sentence.`),
      L('197.1', 'shock', 'kneel', '...A puppet... of water...? She has been dead... a long time...?', 'To the little silver comb in his wet palm: the other half of the pair. It is the only thing that is real.', { look: 'face', cues: [{ at: 200, sfx: 'drip' }, { at: 2200, sfx: 'drip' }] }),
      A(3200, ['zephyr', 'mayari'], 'full', 'medium_two_shot', { mayari: { at: [560, 60], turn: 0.8, expression: 'sad' }, zephyr: { keys: [{ at: 900, turn: -0.8, dur: 900 }] }, kaelen: { at: [260, 0], looks: 'zephyr', expression: 'sad' }, tala: { at: [40, 60], looks: 'zephyr' } }, { ambience: 'silence', score: null, cues: [{ at: 1000, sfx: 'heartbeat' }, { at: 2200, sfx: 'heartbeat' }] }),
      ...P(`
        197.2 sad/kneel >mayari @bust | Mayari... did you know? Did you know my sister was dead, all the time you watched me fight for her?! | Quietly. He has no loud left.
        197.3 sad/reach >zephyr @bust | Forgive me, Zephyr! I only found out what my mother did before I went to Alapaap. I came with you to help you win back her memory! | She breaks her own staff's seal, so that no more lies can come out of it.
        197.4 shock >kaelen @two | And you, Kaelen... had she already told you this, back at the spring?! | She has worked it out from his face.
        197.5 cold/stance_low_guard >zephyr @low | Yes. I stopped her from telling you, because if you had known before the trial, the Garuda would have killed you! Hate me later. Right now, fight for your own life! | He plants himself between the blade and his friend, and says it over his shoulder.
        197.6 shout/slamUp >kaelen @low | Kill each other over your hurt feelings in hell! I will finish all four of you! | Bored of them now.`),
    ]),
    // ------------------------------------------------------------------ pp. 198-199
    scene({
      id: 'bagyong-bakal', title: { tl: 'Ang Bagyong-Bakal', en: 'The Iron Storm' }, backdrop: { id: 'glacier_fortress_bridge' }, ambience: 'rainstorm', ambient: ['rain'], light: { rim: VIOLET, side: 1, brightness: 1 }, score: 'battle', cold: true, wind: -0.0026,
      stand: { kaelen: { at: [420, 0], props: ARMED, face: 'angry' }, tala: { at: [170, 40], props: T2, face: 'angry' }, malakor: { at: [1200, 0], props: ['cleaver'], face: 'cold' }, zephyr: { at: [-120, 200], props: Z, pose: 'kneel', face: 'sad' }, mayari: { at: [-340, 60], props: M, face: 'sad' } },
    }, [
      A(4400, ['kaelen', 'tala', 'malakor'], 'wide', 'wide_establishing', { malakor: { turn: -0.8, pose: 'slamUp', keys: [{ at: 700, to: [800, 0], pose: 'slamUp', move: 'dash', dur: 400 }, { at: 1150, pose: 'slamDown', expression: 'shout', dur: 120, ease: 'strike' }] }, kaelen: { turn: 0.85, keys: [{ at: 1000, pose: 'weapon_lock_brace', expression: 'pain', dur: 160 }] }, tala: { turn: 0.85, keys: [{ at: 700, to: [360, 60], pose: 'weapon_lock_brace', move: 'dash', expression: 'shout', dur: 380 }] } }, { combat: true, cues: [{ at: 1270, sfx: ['bigHit', 'clash', 'thunder'], flash: 'invert', hitStop: 160, shake: 'cataclysm', vfx: [{ type: 'debris', at: [560, 838], amount: 2.6 }, { type: 'sparks', at: [560, 440], amount: 2.4 }, { type: 'ring', at: [560, 838], amount: 2.4, color: '196,170,255' }] }] }),
      R(iron.wrap([
        ...iron.round([['R', 'over', 'block', 'heavy'], ['R', 'across', 'slip'], ['L', 'rise', 'back']]),
        ...iron.round([['R', 'over', 'block'], ['R', 'low', 'hop'], ['R', 'across', 'block', 'heavy']], { line: W('198.1', 'Even fire and Karimlan together cannot shake the Iron Storm of the North!', 'Between blows, not even breathing hard.', 700) }),
        ...iron.surge('R', 'wind', { stage: { score: 'battle' } }),
      ])),
      N('kaelen', { at: [260, 0], props: ARMED, face: 'pain', pose: 'crouch' }), N('tala', { at: [40, 60], props: T2, face: 'angry' }), N('malakor', { at: [1200, 0], props: ['cleaver'], face: 'cold' }), N('zephyr', { at: [560, 60], props: Z, pose: 'kneel', face: 'cold' }), N('mayari', { at: [-180, 100], props: M, face: 'sad' }),
      A(6200, 'zephyr', 'wide', 'medium_two_shot', { zephyr: { turn: 0.7, keys: [{ at: 500, pose: 'clutch', expression: 'closed', dur: 700 }, { at: 1900, pose: 'reachUp', dur: 700 }, { at: 3300, pose: 'idle_breathe', expression: 'cold', dur: 900 }] } }, { alone: true, ambience: 'silence', score: 'rise', cues: [{ at: 700, sfx: 'glint' }, { at: 2000, sfx: 'swell' }, { at: 3400, sfx: ['thunder', 'gale'], flash: 'white', vfx: [{ type: 'windring', at: 'zephyr.feet', dur: 2800, amount: 2.2 }, { type: 'aura', at: 'zephyr.feet', dur: 2800, amount: 1.2, color: '140,250,220' }] }] }),
      bird(4400, garuda([800, 700], 900, 0.72, 1.4, { to: [800, 480, 150], at: 200, dur: 2200 }), [{ at: 100, sfx: ['roar', 'thunder'], flash: 'white', shake: 'heavy' }, { at: 2300, sfx: ['gale', 'bigHit'], shake: 'heavy', vfx: { type: 'windring', at: [800, 700], dur: 2000, amount: 2.4, behind: true } }]),
      L('198.2', 'cold', 'idle_breathe', 'We will talk about the sins of Lulan-Tubig later, Mayari...', 'He does not look at her. He is tying the comb to his bow.', { look: 'bust', to: 'malakor', cast: { zephyr: { props: BOW, eyeGlow: '#9ffce0' } } }),
      L('198.3', 'angry', 'draw', '...because now, I will first collect every drop of my sister\'s blood from Malakor\'s chest!!', 'Cold right through. The rain has begun to fall upwards.', { look: 'low', to: 'malakor', power: 'wind', cast: { zephyr: { props: BOW, eyeGlow: '#9ffce0' } } }),
      ...P(`199.1 smirk/slamUp >zephyr @low !wind | The Stone of the Wind is in my chest, Amihan-Bata! No arrow can get through my storm! | He taps the shard like a man knocking on his own front door.`),
      A(5200, ['kaelen', 'tala', 'malakor'], 'wide', 'wide_establishing', { kaelen: { props: LIT, turn: 0.85, pose: 'coil_anticipation', keys: [{ at: 500, to: [780, 0], pose: 'dash_lean_blur', move: 'dash', dur: 500 }, { at: 1100, pose: 'slash_followthrough', expression: 'shout', dur: 120, ease: 'strike' }, { at: 2600, pose: 'weapon_lock_brace', dur: 400 }] }, tala: { turn: 0.85, keys: [{ at: 700, to: [560, 70], pose: 'dash_lean_blur', move: 'dash', dur: 500 }, { at: 1350, pose: 'bestow', expression: 'shout', dur: 160 }] }, malakor: { turn: -0.8, pose: 'channel', keys: [{ at: 1500, pose: 'recoil', expression: 'shock', dur: 400 }] }, zephyr: { turn: 0.85, pose: 'draw' } }, { combat: true, cues: [{ at: 100, sfx: 'gale', vfx: { type: 'windring', at: 'malakor.feet', dur: 4800, amount: 2.8 } }, { at: 1220, sfx: ['slash', 'gravity', 'sting'], flash: 'invert', hitStop: 130, shake: 'heavy', vfx: [{ type: 'gravity', at: [980, 500], dur: 2600, amount: 2 }, { type: 'slash', at: [980, 500], angle: -30, dur: 500, amount: 2.4, color: '255,206,110' }] }, { at: 1500, sfx: 'ignite', vfx: { type: 'fire', at: [960, 520], dur: 1600, amount: 1.6 } }] }),
      ...P(`
        199.2 shout/weapon_lock_brace >zephyr @two | We've opened his storm for you. Aim at the stone in his chest, Zephyr!! | Holding a hurricane apart with a sword.
        199.3 shout/bestow >zephyr @bust !water | Your lightning will run along my water. Let go, Zephyr!! | She makes every raindrop between them stand in one line.`),
      L('198.3', 'cold', 'draw', 'For you, Amihan-Liit.', 'He breathes out. That is all there is.', { id: 'a3e14_p199_09_zephyr', tl: 'Para sa iyo, Amihan-Liit.', look: 'face', cast: { zephyr: { props: ['bowDrawn'], eyeGlow: '#9ffce0' } }, rest: { ambience: 'silence', score: null }, cues: [{ at: 900, sfx: 'heartbeat' }, { at: 2100, sfx: 'heartbeat' }] }),
      A(5400, ['zephyr', 'malakor'], 'wide', 'wide_establishing', { zephyr: { props: ['bowDrawn'], turn: 0.85, pose: 'draw', keys: [{ at: 600, pose: 'loose', expression: 'shout', dur: 80, ease: 'snap' }] }, malakor: { turn: -0.8, pose: 'recoil', expression: 'shock', keys: [{ at: 900, to: [1420, 0], pose: 'recoil_skid', expression: 'pain', dur: 900, move: 'skid' }, { at: 2600, pose: 'kneel_exhausted', dur: 700 }] } }, { combat: true, score: 'rise', cues: [{ at: 620, sfx: ['bow', 'thunder', 'plasma', 'sting'], flash: 'white', vfx: [{ type: 'bolt', at: 'zephyr.hand', to: 'malakor.chest', dur: 700, amount: 2.6, color: '150,255,230' }, { type: 'beam', at: 'zephyr.hand', to: 'malakor.chest', dur: 700, amount: 1.6, color: '150,255,230' }] }, { at: 900, sfx: ['bigHit', 'shatter', 'roar'], flash: 'invert', hitStop: 200, shake: 'cataclysm', vfx: [{ type: 'shards', at: [1200, 460], amount: 3, color: '120,250,190' }, { type: 'ring', at: [1200, 460], amount: 3, color: '120,250,190' }, { type: 'debris', at: [1300, 838], amount: 2 }] }] }),
      N('malakor', { at: [1420, 0], props: [], pose: 'kneel_exhausted', face: 'pain' }),
      L('199.4', 'shout', 'kneel_exhausted', 'GAAAAAAH!! THE STONE OF THE WIND...!!', 'Both hands on a hole where the storm used to be.', { look: 'bust', to: 'zephyr' }),
    ]),
    // ------------------------------------------------------------------ p. 200
    scene({
      id: 'bato-ng-hangin', title: { tl: 'Ang Bato ng Hangin', en: 'The Stone of the Wind' }, backdrop: { id: 'glacier_fortress_bridge' }, ambience: 'rainstorm', ambient: ['rain'], light: { rim: EMERALD, side: 1, brightness: 1 }, score: 'farewell', cold: true, wind: -0.0012,
      stand: { zephyr: { at: [760, 0], props: Z, face: 'sad' }, malakor: { at: [1360, 60], pose: 'kneel_exhausted', face: 'pain' }, kaelen: { at: [440, 60], props: K }, tala: { at: [200, 0], props: T }, mayari: { at: [-40, 60], props: M, face: 'sad' } },
    }, [
      A(3800, 'zephyr', 'waist', 'medium_two_shot', { zephyr: { turn: 0.5, pose: 'offer', keys: [{ at: 1800, pose: 'clutch', expression: 'closed', dur: 900 }] } }, { alone: true, cues: [{ at: 300, sfx: 'glint', vfx: [{ type: 'mandala', at: 'zephyr.hand', kingdom: 'wind', dur: 3200, amount: 0.7 }, { type: 'aura', at: 'zephyr.hand', dur: 3200, amount: 0.8, color: '120,250,190' }] }] }),
      L('200.1', 'sad', 'clutch', 'I have our father\'s stone back, Amihan-Liit... your soul is free.', 'Stone in one hand, comb in the other.', { look: 'face' }),
      ...P(`200.2 pain/kneel_exhausted >zephyr @bust | This isn't over, Amihan-Bata! Regent Bagwis has fled to the Capital of Apoy-Bayan... and in Lupa-Tibay, the gallows are waiting for you! | Blood on his teeth, and one hand already on the hook.`),
      A(3200, 'malakor', 'wide', 'wide_establishing', { malakor: { pose: 'crouch', turn: 0.7, keys: [{ at: 700, to: [1900, 200], y: 1250, pose: 'freefall', leap: 160, dur: 1300, move: 'hop' }], leaves: true }, zephyr: { looks: 'malakor', keys: [{ at: 900, to: [980, 0], pose: 'reach', move: 'dash', dur: 500 }] } }, { cues: [{ at: 700, sfx: ['whoosh', 'gale'], vfx: { type: 'gale', dur: 1800, amount: 1.4 } }] }),
      ...P(`200.3 cold/idle_breathe >mayari @two !wind | My battle in the North is finished... now tell me why I should not count Lulan-Tubig as an enemy! | The arrow is not on the string yet.`),
    ]),
    // ------------------------------------------------------------------ pp. 201-202
    scene({
      id: 'hatol-ng-hangin', title: { tl: 'Ang Hatol ng Hangin', en: 'The Judgment of the Wind' }, card: { kicker: { tl: 'Ikadalawampu\'t Tatlong Kabanata', en: 'Chapter Twenty-Three' }, tl: 'Ang Hatol ng Hangin', en: 'The Judgment of the Wind', baybayin: 'ᜑᜆᜓᜎ᜔' },
      backdrop: { id: 'glacier_fortress_bridge' }, ambience: 'rainstorm', ambient: ['rain'], light: { rim: MOON, side: -1, brightness: 0.96 }, grade: 'cold', score: 'dread', wind: -0.0014,
      stand: { zephyr: { at: [980, 0], props: BOW, face: 'cold', looks: 'mayari' }, mayari: { at: [480, 0], props: M, pose: 'heels', face: 'sad', looks: 'zephyr' }, kaelen: { at: [150, 60], props: K, looks: 'zephyr' }, tala: { at: [-90, 0], props: T, looks: 'zephyr' } },
    }, [
      ...P(`
        201.2 sad/heels >zephyr @bust | I will not ask pardon for what my mother did, Zephyr. No words can give back the twelve years that were stolen from you. If my life is the price of your sister's peace... take it. | Palms open on her knees. She means it.`),
      A(4200, ['zephyr', 'mayari'], 'wide', 'wide_establishing', { zephyr: { looks: 'mayari', keys: [{ at: 700, pose: 'draw', expression: 'angry', dur: 900 }] }, mayari: { pose: 'heels', expression: 'closed' }, tala: { keys: [{ at: 1500, to: [70, 0], pose: 'reach', expression: 'shock', dur: 400 }] }, kaelen: { keys: [{ at: 1800, pose: 'reach', turn: -0.8, dur: 400 }] } }, { cues: [{ at: 800, sfx: 'bow' }, { at: 2200, sfx: 'heartbeat' }, { at: 3300, sfx: 'heartbeat' }] }),
      ...P(`201.3 shout/reach >zephyr @two | Zephyr, Mayari didn't make the Water-Mirror! She's the one who broke the trap, so Malakor wouldn't have you! | Kaelen's hand on her shoulder is the only thing holding her there.`),
      L('201.3', 'closed', 'draw', '...', 'The string creaks. Somewhere in there a boy decides who he is going to be.', { tl: '...', who: 'Zephyr', id: 'a3e14_p201_09_zephyr', look: 'face', ms: 3600, rest: { ambience: 'silence' }, cues: [{ at: 600, sfx: 'heartbeat' }, { at: 1900, sfx: 'heartbeat' }] }),
      A(3400, ['zephyr', 'mayari'], 'full', 'medium_two_shot', { zephyr: { props: BOW, looks: 'mayari', pose: 'draw', keys: [{ at: 600, pose: 'idle_breathe', expression: 'sad', dur: 1300 }] }, mayari: { pose: 'heels', keys: [{ at: 1700, expression: 'shock', dur: 300 }] } }),
      ...P(`
        201.4 sad/idle_breathe >mayari @over | If I kill you now, Mayari, I'll be just like my uncle Bagwis. And your mother. | All the breath goes out of him with it.
        201.5 cold/idle_breathe >mayari @low | What she did is not your fault... but the moment I stand in front of Queen Amihan, in Lulan-Tubig, none of you will stop me. | Not a threat. A date.`),
      A(5200, ['kaelen', 'mayari'], 'full', 'medium_two_shot', { kaelen: { keys: [{ at: 200, to: [340, 20], pose: 'walk_stride', move: 'walk', dur: 1100 }, { at: 1500, pose: 'reachLow', expression: 'warm', dur: 700 }, { at: 3400, pose: 'offer', dur: 600 }] }, mayari: { keys: [{ at: 1800, looks: 'kaelen', expression: 'shock', dur: 300 }, { at: 2700, pose: 'idle_breathe', expression: 'sad', dur: 900 }] } }, { cues: [{ at: 500, sfx: 'step' }, { at: 1000, sfx: 'step' }] }),
      N('mayari', { at: [560, 0], props: M, face: 'sad' }),
      ...P(`202.1 warm/offer >mayari @two | Stand up, Mayari. All of us are carrying the sins of our parents, and our kingdoms. | He puts the staff back in her hands and closes her fingers on it.`),
      N('zephyr', { at: [860, 0], props: Z, face: 'cold' }),
      ...P(`
        202.2 cold/offer >kaelen @over | And you, Kaelen. Don't ever hide the truth from me again just to "protect" my feelings. We are brothers in this fight, aren't we? | It is the last word that hurts them both.
        202.3 sad/bow_down >zephyr @two | I'm sorry, Zephyr. It won't happen again. From now on, no secrets between the four of us. | He bows his head first. Then he holds out his arm.`),
      A(3400, ['kaelen', 'zephyr'], 'waist', 'medium_two_shot', { kaelen: { at: [560, -40], looks: 'zephyr', pose: 'grab', expression: 'warm' }, mayari: { at: [300, 120] }, zephyr: { looks: 'kaelen', pose: 'grab', expression: 'warm' } }, { cues: [{ at: 500, sfx: 'punch', gain: 0.4 }, { at: 700, sfx: 'swell', gain: 0.5 }] }),
      ...P(`202.4 warm/clutch >kaelen @low | Good. Because now that I hold the Stone of the Wind, and the North is free, it's time I kept my oath to you. | There he is again.`),
      A(3200, ['lawin', 'zephyr', 'kaelen'], 'full', 'wide_establishing', { lawin: { at: [1800, 120], props: ['letter'], turn: -0.8, expression: 'shock', keys: [{ at: 100, to: [1240, 40], pose: 'walk_stride', move: 'walk', dur: 2300, ease: 'linear' }] }, zephyr: { looks: [1800, 0] }, kaelen: { looks: [1800, 0] } }, { score: 'dread' }),
      ...P(`
        202.5 shock/offer >kaelen @two | Your Majesty! Master Kaelen! In Malakor's room we found an official order from the Order of the Pale Scale! | Breathless, holding it away from himself.
        202.6 shock/clutch >zephyr @bust | This is the date of the "Cleansing of Blood", at the Crucible Bastion in Lupa-Tibay... three days from now, they will put Lira through the ceremony!! | He reads the date three times.`, { cast: { kaelen: { props: [...K, 'letter'] } } }),
    ]),
    // ------------------------------------------------------------------ pp. 203-204
    scene({
      id: 'ang-libing-ng-suklay', title: { tl: 'Ang Suklay', en: 'The Comb' }, backdrop: { id: 'spire_glacier_causeway', clearAt: -9000, things: [{ kind: 'grave', at: [1000, 260], size: 0.8 }] }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.08 }, score: 'farewell', cold: true,
      stand: { zephyr: { at: [780, 60], props: Z, pose: 'kneel', face: 'sad' } },
    }, [
      A(5600, 'zephyr', 'wide', 'wide_establishing', { zephyr: { turn: 0.7, keys: [{ at: 1000, pose: 'reachLow', dur: 900 }, { at: 3000, pose: 'kneel', expression: 'closed', dur: 900 }] } }, { cues: [{ at: 800, sfx: 'lullaby', gain: 0.6 }, { at: 3400, sfx: 'gale', gain: 0.3, vfx: { type: 'petals', at: [1000, 500], dur: 2200, amount: 1.4 } }] }),
      L('201.3', 'warm', 'kneel', 'Sleep now, little sister. I\'ll be the one who stays awake.', 'He used to say it the other way round, when he was afraid of thunder.', { tl: 'Matulog ka na, bunso. Ako naman ang magbabantay.', who: 'Zephyr', id: 'a3e14_p203_09_zephyr', look: 'face' }),
    ]),
    scene({
      id: 'daungan-sa-hilaga', title: { tl: 'Ang Daungan sa Hilaga', en: 'The Northern Pier' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.04 }, score: 'sky', wind: 0.0012,
      stand: { lawin: { at: [1290, 0], face: 'warm' }, zephyr: { at: [960, 0], props: Z, face: 'cold' }, kaelen: { at: [680, 60], props: K }, tala: { at: [440, 0], props: T }, mayari: { at: [150, 60], props: M, face: 'sad' } },
    }, [
      ...P(`203.1 cold/offer >lawin @two | Old Lawin, guard the Northern Spine, in case Bagwis comes back. I won't wear the crown until I've helped my friend save his sister! | He pushes the crown back into the old man's arms.`),
      A(2800, ['lawin', 'zephyr'], 'full', 'medium_two_shot', { lawin: { looks: 'zephyr', keys: [{ at: 300, pose: 'bow_down', expression: 'warm', dur: 700 }, { at: 1800, pose: 'offer', dur: 600 }] }, zephyr: { looks: 'lawin' } }),
      ...P(`
        203.2 warm/offer >zephyr @group | Take the royal Lightning-Wing, Your Majesty! She can cross the inner sea to Lupa-Tibay in a single day! | Proud of the ship. Prouder of the boy.
        203.3 sad/clutch >kaelen @two | I can't go with you into Lupa-Tibay, Kaelen. My mother has sent a threat. If I'm not home in Lulan-Tubig this week, she'll hang my teachers. | A pearl the colour of blood, lying in her palm.
        203.4 shock/reach >mayari @bust | But what about you, Mayari?! It's dangerous to go back alone, now that your mother knows you helped us! | She has already taken hold of her sleeve.
        204.1 warm/offer >kaelen @two !water | Take this pearl, Kaelen. When you have saved Lira, this compass will lead you to the hidden way into Lulan-Tubig. I'll be waiting for you there. | She closes his fingers over it.
        204.2 sad/bow_down >zephyr @over | And Zephyr... when we meet again in the south, I promise I will show you the truth about my kingdom. | A proper bow. From one crown to another.
        204.3 warm/idle_breathe >mayari @bust | ...Be careful of your own mother, Mayari. I want you still alive when I get there. | It isn't forgiveness yet. It is next door to it.`),
      A(4200, ['mayari', 'zephyr', 'kaelen', 'tala'], 'wide', 'wide_establishing', { mayari: { turn: -0.8, keys: [{ at: 300, to: [-600, 160], pose: 'walk_stride', move: 'walk', dur: 3400, ease: 'linear' }], leaves: true }, zephyr: { looks: [-600, 100] }, kaelen: { looks: [-600, 100] }, tala: { looks: [-600, 100], pose: 'reachUp' } }, { score: 'farewell', cues: [{ at: 600, sfx: 'step', gain: 0.5 }, { at: 1500, sfx: 'step', gain: 0.5 }, { at: 2600, sfx: 'splash', gain: 0.5 }] }),
    ]),
    // ------------------------------------------------------------------ pp. 204-205
    scene({
      id: 'ikalawang-anyo', title: { tl: 'Ang Ikalawang Anyo', en: 'The Second Form' }, backdrop: { id: 'black_cinder_forge' }, ambience: 'forge', ambient: ['embers'], light: { rim: '#ff9a4a', side: 1, brightness: 0.98 }, score: 'cinder', env: 'forge',
      stand: { kaelen: { at: [800, 0], props: ['wristRibbon', 'hammer', 'hiltRing'], face: 'cold' }, tala: { at: [480, 40], props: T }, zephyr: { at: [1140, 40], props: Z } },
    }, [
      ...P(`
        204.4 cold/idle_breathe >tala @group | Inside Lupa-Tibay, everyone we face, from Captain Vane to Soren, wears thick Null-Iron. | He says the second name more quietly.
        204.5 cold/idle_breathe >zephyr @low | So while we fly south, I'll forge the second form of my sword. A blade that can cut Null-Iron, without hurting the person who is wearing it! | He is looking at the green ribbon, not at the iron.`),
      I({ id: 'forging', strikes: [900, 2000, 3100], who: 'kaelen' }, 4200, [{ at: 900, sfx: 'anvil' }, { at: 2000, sfx: 'anvil' }, { at: 3100, sfx: ['anvil', 'glint'] }]),
      A(5200, ['tala', 'kaelen', 'zephyr'], 'wide', 'wide_establishing', { tala: { turn: 0.8, keys: [{ at: 300, pose: 'bestow', expression: 'closed', dur: 600 }] }, zephyr: { turn: -0.8, keys: [{ at: 700, pose: 'bestow', expression: 'closed', dur: 600 }] }, kaelen: { turn: 0.4, keys: [{ at: 1400, pose: 'hammerUp', expression: 'cold', dur: 420 }, { at: 1900, pose: 'hammerDown', dur: 110, ease: 'strike' }, { at: 3000, pose: 'hammerUp', dur: 420 }, { at: 3500, pose: 'hammerDown', expression: 'shout', dur: 110, ease: 'strike' }] } }, { cues: [{ at: 600, sfx: 'ignite', vfx: { type: 'bestow', at: 'kaelen.hand', to: 'tala.hand', dur: 4200, amount: 1.2, color: '255,206,110' } }, { at: 1000, sfx: 'gale', gain: 0.5, vfx: { type: 'bestow', at: 'kaelen.hand', to: 'zephyr.hand', dur: 3800, amount: 1.2, color: '130,250,210' } }, { at: 2000, sfx: 'anvil', shake: 'light', vfx: { type: 'goldSparks', at: 'kaelen.hand', amount: 2 } }, { at: 3600, sfx: ['anvil', 'thunder', 'sting'], shake: 'heavy', flash: 'ember', vfx: [{ type: 'goldSparks', at: 'kaelen.hand', amount: 3 }, { type: 'mandala', at: [800, 480], kingdom: 'wind', dur: 1600, amount: 1.4 }] }] }),
      I({ id: 'quench' }, 3400, [{ at: 700, sfx: ['quench', 'steam'] }]),
      A(4200, 'kaelen', 'full', 'low_angle_hero', { kaelen: { props: ARMED, turn: 0.6, pose: 'slashUp', keys: [{ at: 1100, pose: 'slash_followthrough', expression: 'cold', dur: 160, ease: 'strike' }, { at: 2700, pose: 'idle_breathe', expression: 'smirk', dur: 800 }] }, tala: { at: [300, 40] }, zephyr: { at: [1350, 40] } }, { cues: [{ at: 1100, sfx: 'slash', gain: 0.5, vfx: [{ type: 'slash', at: [980, 480], angle: 10, dur: 600, amount: 1.8, color: '130,250,210' }, { type: 'smear', at: 'kaelen.chest', blade: 'kaelen.tip', style: 'eclipse', angle: 0, sweep: 140, radius: 300, dur: 260 }] }] }),
      ...P(`205.1 warm/idle_breathe >zephyr @two | The Garuda's feather carries the flow through the middle of the blade by itself. For simple cuts, the stone's weight no longer has to pass through my mind! | It means he gets to keep his memories. He can hardly say it.`, { cast: { kaelen: { props: ARMED } } }),
    ]),
    scene({
      id: 'dumating-sa-lupa-tibay', title: { tl: 'Lupa-Tibay', en: 'Lupa-Tibay' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'sky', ambient: ['motes'], light: { rim: '#ffb84e', side: -1, brightness: 1.02 }, score: 'earth', cold: true, wind: 0.0022,
      stand: { zephyr: { at: [1050, 0], props: Z }, tala: { at: [760, 40], props: T }, kaelen: { at: [470, 0], props: K } },
    }, [
      ...P(`
        205.2 warm/point @wide !wind | Look, down below! We've reached the land of Lupa-Tibay! | Both hands on the wheel, leaning out.
        205.3 cold/idle_breathe >kaelen @two | And Lady Hiraya is waiting for us, in the old mine outside the wall! | One finger already on the map.`),
    ]),
    // ------------------------------------------------------------------ p. 206
    scene({
      id: 'labirinto', title: { tl: 'Ang Labirinto ng Kalawang', en: 'The Labyrinth of Rust' }, card: { kicker: { tl: 'Ikadalawampu\'t Apat na Kabanata', en: 'Chapter Twenty-Four' }, tl: 'Ang Labirinto ng Kalawang at Buto', en: 'The Labyrinth of Rust and Bone', baybayin: 'ᜊᜓᜆᜓ' },
      backdrop: { id: 'lupa_bato_golden_terraces' }, ambience: 'cliff', ambient: ['motes'], light: { rim: '#ffb84e', side: 1, brightness: 0.98 }, score: 'earth',
      stand: { bato: { at: [1080, 0], face: 'cold' }, kaelen: { at: [760, 40], props: K }, tala: { at: [470, 0], props: T }, zephyr: { at: [220, 50], props: Z } },
    }, [
      ...P(`
        206.2 cold/point >kaelen @group | The miners on the lower levels are rising against the Merchants' Council that controls my father. The Pale Scale is using the chaos to hurry the ceremony, at the Crucible Bastion! | Fast and low. She has not slept in a week either.
        206.3 cold/clutch >bato @over | Lira is at the very bottom... and Soren. How do we get down without the thousands of guards on the bridges seeing us? | He has not taken his eyes off the white tower.
        207.1 smirk/idle_breathe >kaelen @low | We won't use the merchants' bridges. We'll go through the Cave of the Ancestors, the old mine where the Order digs its Null-Iron. | She puts her palm flat to the cliff, and the cliff listens.`),
      A(3400, ['bato', 'kaelen'], 'full', 'medium_two_shot', { bato: { turn: 0.8, pose: 'channel', keys: [{ at: 600, pose: 'shove', dur: 700 }] }, kaelen: { looks: 'bato' } }, { cues: [{ at: 700, sfx: ['rumble', 'door'], shake: 'light', tremor: { dur: 2400, power: 0.4 }, vfx: [{ type: 'mandala', at: 'bato.hand', kingdom: 'earth', dur: 2400, amount: 1.2 }, { type: 'dust', at: [1300, 838], amount: 2 }] }] }),
    ]),
    // ------------------------------------------------------------------ p. 207
    scene({
      id: 'kuweba-ng-mga-ninuno', title: { tl: 'Ang Kuweba ng mga Ninuno', en: 'The Cave of the Ancestors' }, backdrop: { id: 'purge_catacombs' }, ambience: 'cavern', ambient: ['motes'], light: { rim: PALE, side: -1, brightness: 0.9 }, grade: 'cold', score: 'dread', env: 'cavern',
      stand: { bato: { at: [1240, 60], props: ['torch'], face: 'cold' }, kaelen: { at: [900, 0], props: ARMED }, tala: { at: [600, 60], props: T }, zephyr: { at: [330, 0], props: Z } },
    }, [
      A(4200, ['kaelen', 'bato', 'tala', 'zephyr'], 'wide', 'wide_establishing', Object.fromEntries((['bato', 'kaelen', 'tala', 'zephyr'] as const).map((w, i) => [w, { turn: 0.8, at: [1000 - i * 300, i % 2 ? 0 : 60], keys: [{ at: i * 120, to: [1240 - i * 300, i % 2 ? 0 : 60], pose: 'walk_stride', move: 'walk', dur: 3300, ease: 'linear' }] }])), { cues: [{ at: 300, sfx: 'step', gain: 0.5 }, { at: 1300, sfx: 'step', gain: 0.5 }, { at: 1800, sfx: 'hum', vfx: { type: 'aura', at: 'kaelen.tip', dur: 2300, amount: 0.7, color: '190,220,255' } }] }),
      ...P(`
        207.2 shock/clutch >bato @two | That sound, inside my sword... it's even louder than it was in Bantay-Bato. | It isn't humming. It is weeping.
        207.3 shock/recoil >kaelen @wide | In the name of the sun... it isn't rock they are digging here... | The torch goes up. The walls have ribs.
        207.4 shock/point >kaelen @bust | It's the grave of a whole kingdom!! The Null-Iron the Pale Scale uses to kill magic... is made from the bones of the murdered people of Karimlan!! | His voice comes back to them from very far down.`),
      A(4200, 'kaelen', 'full', 'medium_two_shot', { kaelen: { props: K, turn: 0.8, keys: [{ at: 300, to: [1040, 200], pose: 'walk_stride', move: 'walk', dur: 1200 }, { at: 1700, pose: 'touch', expression: 'sad', dur: 900 }] } }, { alone: true, ambience: 'silence', cues: [{ at: 1900, sfx: 'choir', gain: 0.6, vfx: { type: 'choir', at: [1160, 500], dur: 2200, amount: 1.2 } }] }),
      L('207.5', 'sad', 'touch', 'So that is why my sword cries whenever it strikes Null-Iron... it hears the voice of my own blood, made into a weapon by the people who killed them!', 'His palm on the wall. Four hundred years of nobody touching them kindly.', { look: 'face' }),
    ]),
    paumanhinSaMgaButo,
    // ------------------------------------------------------------------ p. 208
    scene({
      id: 'kuta-ng-tunawan', title: { tl: 'Ang Kuta ng Tunawan', en: 'The Crucible Bastion' }, backdrop: { id: 'silver_blood_loom_chamber' }, ambience: 'dread', ambient: ['motes'], light: { rim: PALE, side: 1, brightness: 0.98 }, score: 'pale', env: 'cavern',
      stand: { lira: { at: [800, 60], props: ['collar', 'noRibbon'], face: 'neutral' }, soren: { at: [500, 0], face: 'cold', looks: 'executioner' }, executioner: { at: [1120, 0], face: 'cold' }, vane: { at: [1430, 60], props: ['choirArm'], face: 'smirk' } },
    }, [
      A(3600, 'lira', 'waist', 'extreme_closeup', { lira: { turn: 0.2, expression: 'neutral' } }, { alone: true, cues: [{ at: 400, sfx: 'bell', gain: 0.5 }, { at: 2200, sfx: 'hum', gain: 0.5 }] }),
      L('208.1', 'shock', 'grab', 'Lira...!! What have they put on her neck?!', 'Through iron bars, in a whisper, with his knuckles white.', { insert: { id: 'eyes', who: 'kaelen' } }),
      ...P(`
        208.2 cold/idle_breathe >executioner @two | Grand Inquisitor Malachi... you told me the Chrono-Seal would only touch Lira's memory, to keep her safe as a Novice. Why is the Soul-Grafting vat ready, behind the altar?! | Correct, respectful, and one step closer than he should be.
        208.3 smirk/loom >soren @low | Stop being a child, Lieutenant Soren! The Grand Inquisition needs the voice of a Soul-Singer, to wake the Stone of the Earth we took from the Duke, and make it ours! | The new claw opens and closes by itself.`),
      A(4000, ['executioner', 'lira', 'soren'], 'full', 'medium_two_shot', { executioner: { props: ['cleaver'], looks: 'lira', keys: [{ at: 600, to: [1000, 0], pose: 'slamUp', expression: 'cold', dur: 1300 }] }, lira: { looks: 'executioner' }, soren: { looks: 'executioner', keys: [{ at: 1900, expression: 'shock', dur: 260 }] } }, { cues: [{ at: 1700, sfx: 'sting', vfx: { type: 'aura', at: 'executioner.hand', dur: 2200, amount: 1.4, color: '190,120,255' } }] }),
      L('208.4', 'shock', 'recoil', 'Even the Grand Inquisitor... carries forbidden monster flesh, and an Architect\'s root?! For ten years, I have served a lie!!', 'He sees the arm under the sleeve, and ten years fall down behind his eyes.', { look: 'face' }),
      L('208.5', 'shout', 'slamUp', 'THERE\'S NO TIME... BREAK THE GRATE!!', 'He has already swung.', { insert: { id: 'eye-cutin', who: 'kaelen' } }),
    ]),
    // ------------------------------------------------------------------ pp. 209-210
    scene({
      id: 'dalawang-magkapatid', title: { tl: 'Magkatalikuran', en: 'Back to Back' }, backdrop: { id: 'silver_blood_loom_chamber', loomBroken: true }, ambience: 'dread', ambient: ['motes', 'embers'], light: { rim: PALE, side: 1, brightness: 1.02 }, score: 'battle', cold: true, env: 'cavern',
      stand: { soren: { at: [560, 0], face: 'cold' }, lira: { at: [760, 160], props: ['collar', 'noRibbon'] }, executioner: { at: [1060, 0], props: ['cleaver'], face: 'cold' }, vane: { at: [1420, 60], props: ['choirArm'], face: 'smirk' } },
    }, [
      A(5200, ['kaelen', 'soren', 'executioner', 'lira'], 'wide', 'wide_establishing', { kaelen: { at: [-200, 0], y: 250, props: ARMED, turn: 0.85, pose: 'freefall', expression: 'shout', keys: [{ at: 500, to: [260, 0], y: 850, pose: 'dive', dur: 1300, ease: 'linear' }, { at: 1820, pose: 'crouch', dur: 120 }] }, executioner: { looks: 'lira', pose: 'slamUp', keys: [{ at: 2100, pose: 'slamDown', dur: 150, ease: 'strike' }, { at: 2900, to: [1220, 0], pose: 'recoil', expression: 'shock', dur: 600, move: 'skid' }] }, soren: { turn: 0.85, keys: [{ at: 1700, to: [800, 0], pose: 'dash_lean_blur', move: 'dash', dur: 330 }, { at: 2060, pose: 'weapon_lock_brace', expression: 'angry', dur: 90 }, { at: 2800, pose: 'throwOut', expression: 'shout', dur: 160, ease: 'strike' }] }, lira: { looks: 'executioner' }, vane: { looks: 'kaelen', keys: [{ at: 700, expression: 'shock', dur: 200 }] } }, { combat: true, cues: [{ at: 60, sfx: ['bigHit', 'shatter', 'rumble'], shake: 'cataclysm', vfx: [{ type: 'debris', at: [-60, 500], amount: 3 }, { type: 'dust', at: [0, 700], amount: 3 }] }, { at: 1820, sfx: 'bigHit', shake: 'heavy', vfx: { type: 'debris', at: [260, 838], amount: 1.6 } }, { at: 2230, sfx: ['clash', 'chain', 'sting'], flash: 'invert', hitStop: 200, shake: 'heavy', vfx: { type: 'sparks', at: [940, 440], amount: 2.4 } }, { at: 2850, sfx: ['chain', 'whoosh'], vfx: { type: 'whip', at: 'soren.hand', to: 'executioner.chest', dur: 900 } }] }),
      N('kaelen', { at: [260, 0], props: ARMED, face: 'shout' }), N('soren', { at: [800, 0], face: 'angry' }), N('executioner', { at: [1220, 0], props: ['cleaver'], face: 'shock' }), N('lira', { at: [560, 200], props: ['collar', 'noRibbon'] }), N('vane', { at: [1560, 60], props: ['choirArm'], face: 'angry' }),
      ...P(`
        209.1 shout/idle_breathe >lira @low !eclipse | LET GO OF MY SISTEEEER!! | It shakes dust from a ceiling that has stood four hundred years.
        209.2 shock/recoil >soren @two | Lieutenant Soren?! Do you betray the Order?! | He looks at the chain on his wrist before he looks at the man holding it.
        209.3 angry/idle_breathe >executioner @bust !ice | I am not the one who betrayed the oath of the Pale Scale. You sold our honor to monsters! | Ten years of silence, spent in one breath.`),
      A(4600, ['kaelen', 'soren'], 'full', 'medium_two_shot', { kaelen: { turn: 0.85, keys: [{ at: 100, to: [560, 0], pose: 'dash_lean_blur', move: 'dash', dur: 700 }, { at: 900, turn: -0.7, pose: 'stance_low_guard', expression: 'angry', dur: 400 }] }, soren: { turn: 0.8, pose: 'stance_low_guard' }, lira: { at: [690, 260] } }, { sweep: [-14, 14], cues: [{ at: 1200, sfx: 'swell' }] }),
      ...P(`
        209.4 angry/stance_low_guard >soren @two | We'll settle what you did to Lira's memory later, Soren. For now, let's clean up this trash first! | They have not stood like this since they were seven.
        209.5 cold/stance_low_guard >kaelen @over | Don't get in the way of my chains, Kaelen! | It's nearly the old joke.`),
      A(4600, ['bato', 'tala', 'zephyr', 'guard'], 'wide', 'wide_establishing', { bato: { at: [620, 40], turn: 0.85, pose: 'slamUp', keys: [{ at: 700, pose: 'slamDown', expression: 'shout', dur: 120, ease: 'strike' }], leaves: true }, tala: { at: [340, 60], props: T2, turn: 0.85, pose: 'coil_anticipation', keys: [{ at: 1400, pose: 'slashAcross', expression: 'shout', dur: 130, ease: 'strike' }], leaves: true }, zephyr: { at: [80, 0], props: ['bowDrawn'], turn: 0.85, pose: 'draw', keys: [{ at: 2300, pose: 'loose', dur: 80 }], leaves: true }, guard: { at: [1260, 40], turn: -0.8, pose: 'stance_low_guard', keys: [{ at: 900, to: [1500, 100], pose: 'recoil', expression: 'pain', dur: 500, move: 'skid' }, { at: 1500, pose: 'fallen', dur: 500 }], leaves: true } }, { alone: true, combat: true, cues: [{ at: 820, sfx: ['bigHit', 'rumble'], shake: 'heavy', vfx: [{ type: 'wave', at: [760, 830], angle: 0, dur: 900, amount: 2, color: '255,190,90' }, { type: 'debris', at: [900, 838], amount: 2 }] }, { at: 1500, sfx: ['slash', 'ignite'], vfx: { type: 'slash', at: [700, 520], angle: -10, dur: 420, amount: 1.8, color: '255,120,50' } }, { at: 2320, sfx: ['bow', 'thunder'], vfx: { type: 'bolt', at: 'zephyr.hand', to: [1500, 420], dur: 500, amount: 1.6, color: '140,250,230' } }] }),
      ...P(`210.1 shout/slamUp >kaelen @low | That old smith cut off my arm in Bantay-Bato... now I'll cut off your head, boy!! | The claw comes up, and it sings.`),
      R(claw.wrap([
        ...claw.round([['R', 'over', 'block', 'heavy'], ['R', 'across', 'slip'], ['L', 'low', 'back'], ['R', 'rise', 'block']]),
        ...claw.round([['L', 'over', 'block'], ['R', 'across', 'block', 'heavy']], { line: W('210.2', 'The iron on your new arm was dug from the bones of my ancestors, Vane... it will never obey you against me!', 'Said into the lock, quite gently. The claw has started to shake.', 600) }),
        ...claw.round([['R', 'over', 'slip'], ['R', 'across', 'back'], ['L', 'shoulder', 'back'], ['R', 'low', 'hop']]),
        ...claw.finish('L', { cut: 'over', tint: 'wind', ends: 'kneel_exhausted', props: LIT, line: W('210.3', 'This is for Tandang Daki!!', 'Not shouted. Promised.', 700) }),
      ])),
      N('kaelen', { at: [760, 0], props: ARMED, face: 'cold' }), N('vane', { at: [1300, 0], props: ['severed'], pose: 'kneel_exhausted', face: 'pain' }), N('soren', { at: [380, 60], face: 'cold' }), N('executioner', { at: [140, 160], pose: 'kneel_exhausted', face: 'pain' }), N('lira', { at: [560, 240], props: ['collar', 'noRibbon'] }),
      A(5200, ['kaelen', 'vane'], 'wide', 'high_angle_overlook', { kaelen: { looks: 'vane', keys: [{ at: 1600, pose: 'idle_breathe', dur: 900 }, { at: 3000, looks: 'lira', expression: 'sad', dur: 700 }] }, vane: { looks: 'kaelen' } }, { ambience: 'silence', score: 'farewell', cues: [{ at: 600, sfx: 'chain', gain: 0.5 }, { at: 2200, sfx: 'choir', gain: 0.5, vfx: { type: 'choir', at: [1200, 600], dur: 2800, amount: 1 } }] }),
    ]),
  ],
};
