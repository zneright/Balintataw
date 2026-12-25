import type { Beat, Episode, PropId } from '../../types/episode';
import { bout } from '../bout';
import { power, teller } from '../tell';
import { CAST2 } from './cast';
import { DAWN, MOON, NOON } from './kit';
import { TEXT } from './script';
import { angSuklay, sandalingMalinaw, saPalihan } from './more';

const { line: L, act: A, see: I, run: R, now: N, scene, words: W, pages: P, aside } = teller('a2e10', TEXT, CAST2);
const K: PropId[] = ['wristRibbon', 'bagaBack', 'hiltRing']; const ARMED: PropId[] = ['wristRibbon', 'baga', 'hiltRing']; const T: PropId[] = ['chakram', 'uncloaked']; const T2: PropId[] = ['chakram', 'chakramA', 'uncloaked']; const Z: PropId[] = ['bowBack']; const BOW: PropId[] = ['bow'];
const ARENA: Partial<Beat> = { ambience: 'arena', light: { rim: NOON, side: 1, brightness: 1.04 } };
const PIT: Partial<Beat> = { locationId: 'five_crowns_colosseum', backdrop: { id: 'five_crowns_colosseum', stands: true }, light: { rim: NOON, side: 1, brightness: 1 } };

/** The alley. Two boys back to back, and three killers who were told there would be one. */
const alley = bout('Kaelen and the Wind-Assassin', { who: 'kaelen', props: ARMED, rim: MOON, trail: 'eclipse', reach: 330 }, { who: 'assassin', props: [], rim: '#8ff0dc', trail: 'frost', reach: 230 }, { x: [420, 1160], stage: { ambience: 'river', grade: 'cold', light: { rim: MOON, side: -1, brightness: 0.96 } } });
/** Brother and sister. She is fighting for him. He does not know who she is. */
const siblings = bout('Tala vs. Dayaw', { who: 'tala', props: T2, rim: '#ff9a6a', trail: 'solar', reach: 235 }, { who: 'dayaw', props: ['lance'], rim: '#9adf5a', trail: 'fire', reach: 380 }, { x: [380, 1240], stage: ARENA });
/** Two friends, putting on a very good show. */
const show = bout('Mayari vs. Zephyr', { who: 'mayari', props: ['tide'], rim: '#8fc4ff', trail: 'frost', reach: 300 }, { who: 'zephyr', props: BOW, rim: '#9ff0dc', trail: 'frost', reach: 250 }, { x: [400, 1220], stage: ARENA });
/** The last match. Only one of them is there to win a crown, and it is not him any more. */
const finals = bout('Mayari vs. Dayaw', { who: 'mayari', props: ['tide'], rim: '#8fc4ff', trail: 'frost', reach: 300 }, { who: 'dayaw', props: ['lance'], rim: '#9adf5a', trail: 'fire', reach: 380 }, { x: [360, 1260], stage: { ...ARENA, light: { rim: '#ff8a5a', side: 1, brightness: 0.98 } } });

export const episode10: Episode = {
  id: 'arc2-ep10', number: 10,
  title: { tl: 'Ang Tinik sa Dugo ng Araw', en: 'The Thorn in the Blood of the Sun' },
  synopsis: {
    tl: 'Isang nawawalang prinsipe sa ilalim ng ilaw ng lansangan, dalawang magkapatid sa magkabilang dulo ng talim, at isang huling laban na hindi na laro.',
    en: 'A lost prince under a street lamp, a brother and sister at opposite ends of a blade, and a final match that is no longer a game.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 11', en: 'To be continued in Episode 11:' }, tl: 'Ang mga Pakpak ng Bagyo', en: 'The Wings of the Storm', baybayin: 'ᜊᜄ᜔ᜌᜓ' },
  scenes: [
    // ------------------------------------------------------------------ pp. 129-130
    scene({
      id: 'itim-na-barko', title: { tl: 'Ang Itim na Barko', en: 'The Black Ship' }, card: { kicker: { tl: 'Ikalabintatlong Kabanata', en: 'Chapter Thirteen' }, tl: 'Ang Kasalanan ng Limang Korona', en: 'The Sin of the Five Crowns', baybayin: 'ᜃᜐᜎᜈᜈ᜔' },
      backdrop: { id: 'five_crowns_colosseum', rampart: true, night: true }, ambience: 'sky', ambient: ['motes'], light: { rim: MOON, side: -1, brightness: 0.86 }, grade: 'cold', score: 'pale', wind: 0.0014,
      stand: { zephyr: { at: [620, 0], props: Z, face: 'cold' } },
    }, [
      L('129.1', 'cold', 'idle_breathe', 'The black ship of Lord Malakor... why has my uncle sent killers here to Alapaap?', 'All the jokes are gone out of him.', { look: 'bust' }),
      A(3600, 'zephyr', 'wide', 'high_angle_overlook', { zephyr: { looks: [1500, 0], keys: [{ at: 1700, pose: 'stance_low_guard', expression: 'shock', dur: 260 }] }, assassin: { at: [1180, 60], y: 1, turn: -0.8, pose: 'freefall', keys: [{ at: 700, y: 850, dur: 900, ease: 'linear' }, { at: 1620, pose: 'crouch', dur: 120 }] } }, { cues: [{ at: 500, sfx: 'gale', gain: 0.7 }, { at: 1600, sfx: 'step', vfx: { type: 'dust', at: [1180, 838], amount: 1 } }] }),
      L('129.2', 'angry', 'point', 'We have found Prince Amihan-Bata! Kill him, before tomorrow\'s match!', 'Muffled by feathers and cloth.', { look: 'low', to: 'zephyr' }),
      A(3400, ['zephyr', 'assassin'], 'full', 'wide_establishing', { zephyr: { props: BOW, looks: 'assassin', keys: [{ at: 700, to: [380, 0], pose: 'midair_acrobatic', leap: 260, dur: 900, move: 'hop' }, { at: 1000, pose: 'thrustL', dur: 120 }, { at: 1700, pose: 'crouch', expression: 'angry', dur: 300 }] }, assassin: { looks: 'zephyr', keys: [{ at: 400, pose: 'thrustL', dur: 140 }, { at: 1500, pose: 'recoil', dur: 200 }] } }, { combat: true, cues: [{ at: 440, sfx: 'whoosh' }, { at: 1020, sfx: ['bow', 'gale'], vfx: [{ type: 'speedlines', dur: 500, color: '150,240,220' }, { type: 'sparks', at: [800, 480], amount: 1.4 }] }] }),
      L('129.3', 'shout', 'command', 'Tell my uncle that the true heir is still alive!', 'Twelve years he has waited to say it out loud.', { look: 'low', to: 'assassin', power: 'wind' }),
    ]),
    scene({
      id: 'eskinita', title: { tl: 'Dalawa Laban sa Tatlo', en: 'Two Against Three' }, backdrop: { id: 'coral_bridge_and_pasig_ulap', night: true }, ambience: 'river', ambient: ['motes'], light: { rim: MOON, side: -1, brightness: 0.96 }, grade: 'cold', score: 'battle', cold: true, view: -10,
      stand: { zephyr: { at: [560, 60], props: BOW, face: 'shock' }, assassin: { at: [1240, 0], face: 'angry' }, kaelen: { at: [-140, 0], props: ARMED, face: 'cold' } },
    }, [
      A(3000, ['kaelen', 'zephyr', 'assassin'], 'wide', 'wide_establishing', { assassin: { looks: 'zephyr', keys: [{ at: 300, to: [980, 0], pose: 'dash_lean_blur', move: 'dash', dur: 700 }, { at: 1000, pose: 'slashAcross', dur: 110, ease: 'strike' }] }, kaelen: { turn: 0.85, keys: [{ at: 100, to: [660, -30], pose: 'dash_lean_blur', move: 'dash', dur: 850 }, { at: 960, pose: 'weapon_lock_brace', dur: 90 }] }, zephyr: { looks: 'assassin', keys: [{ at: 700, to: [400, 80], pose: 'recoil', dur: 350, move: 'skid' }] } }, { combat: true, cues: [{ at: 120, sfx: 'whoosh' }, { at: 1110, sfx: ['clash', 'sting'], hitStop: 90, shake: 'heavy', vfx: { type: 'sparks', at: [800, 440], amount: 1.8 } }] }),
      ...P(`
        129.4 smirk/stance_low_guard >zephyr @two | It seems we aren't the only ones with visitors tonight. Can you still fight? | Holding a killer's blade off, and making conversation.
        129.5 smirk/stance_low_guard >kaelen @low | Now that my favorite smith is here? Bring ten more of them! | The grin comes back, fierce.`),
      R(alley.wrap([
        ...alley.round([['R', 'across', 'block'], ['R', 'low', 'hop'], ['L', 'across', 'back']]),
        ...alley.round([['R', 'over', 'slip'], ['R', 'leap', 'slip'], ['L', 'shoulder', 'hit']], { cues: [{ at: 900, sfx: 'gravity', vfx: { type: 'gravity', at: 'kaelen.feet', dur: 1200, amount: 0.6 } }] }),
        ...alley.finish('L', { cut: 'rise' }),
      ])),
      N('assassin', { at: [1500, 60], pose: 'kneel_exhausted' }), N('kaelen', { at: [860, 0], props: ARMED, face: 'cold' }), N('zephyr', { at: [440, 40], props: BOW }),
      A(3000, ['assassin', 'kaelen'], 'wide', 'medium_two_shot', { assassin: { looks: 'kaelen', keys: [{ at: 700, pose: 'crouch', dur: 300 }, { at: 1200, to: [2100, 60], pose: 'dive', leap: 220, dur: 900, move: 'hop' }], leaves: true }, kaelen: { looks: 'assassin', keys: [{ at: 1900, pose: 'idle_breathe', dur: 500 }] }, zephyr: { looks: 'assassin' } }, { cues: [{ at: 1100, sfx: 'gale', vfx: [{ type: 'ashBurst', at: [1500, 700], amount: 2.2 }, { type: 'dust', at: [1500, 838], amount: 2 }] }] }),
      N('kaelen', { props: K }), N('zephyr', { props: Z }),
      ...P(`
        130.1 cold >zephyr @over | They called you Prince Amihan-Bata. You are the lost heir of Hangin-Raya. | Not an accusation. He only wants to hear it from him.
        130.2 sad >kaelen @bust | Bagwis killed my parents, and locked my sister in the Prison of Ulap. I have been looking for someone who will help me take her back. | No jokes left to hide behind.
        130.3 warm/offer >zephyr @two | Then we both have a sister to bring home. Help us tomorrow, and I will go with you to Hangin-Raya! | He holds out his bandaged hand.
        130.4 warm/offer >kaelen @two | Then we have a deal, brother! | He takes it like a rope.`),
    ]),
    angSuklay,
    sandalingMalinaw,
    saPalihan,
    // ------------------------------------------------------------------ pp. 131-132
    scene({
      id: 'magkapatid', title: { tl: 'Ang Magkapatid', en: 'Brother and Sister' }, card: { kicker: { tl: 'Ikalabing-apat na Kabanata', en: 'Chapter Fourteen' }, tl: 'Ang Tinik sa Dugo ng Araw', en: 'The Thorn in the Blood of the Sun', baybayin: 'ᜆᜒᜈᜒᜃ᜔' },
      backdrop: { id: 'five_crowns_colosseum' }, ambience: 'arena', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.03 }, score: 'dread',
      stand: { tala: { at: [380, 0], props: T2, face: 'sad', looks: 'dayaw' }, dayaw: { at: [1240, 0], props: ['lance'], face: 'angry', looks: 'tala', eyeGlow: '#8fdf4a' } },
    }, [
      L('131.2', 'shout', 'idle_breathe', 'The first semifinal! The First Prince, against the Second Princess of the Fire Realm!', 'He has no idea what he is announcing.'),
      R(aside('131.3', 'kaelen', 'cold', 'The black veins have almost reached his eyes. He no longer commands his own fire.', 'Hands closing on the rail.', K, PIT)),
      ...P(`
        131.4 sad/offer >dayaw @over | Brother, fight the poison in your blood! They are only using you to start a war! | She lowers her blades to say it.
        131.5 shout/command >tala @low !rot | I will burn down everyone who stands between me and my crown!! | The voice is his. The words are not.`),
      R(siblings.wrap([
        ...siblings.surge('R', 'rot', {}),
        ...siblings.round([['L', 'over', 'block'], ['R', 'across', 'duck'], ['L', 'across', 'block']], { line: W('132.1', 'If words can\'t wake you, I\'ll wake you with the blade!', 'Crying, and furious about it.', 700) }),
        ...siblings.round([['L', 'leap', 'block'], ['L', 'rise', 'block']], { line: W('132.2', 'He can\'t feel pain any more! The plant is killing all the feeling in his body!', 'She sees the blood on his glove, and that he has not noticed.', 1900), cues: [{ at: 1100, sfx: 'slash' }] }),
        ...siblings.round([['R', 'kick', 'hit'], ['R', 'over', 'back', 'heavy']], { line: W('132.3', 'Ugh...!', 'The air goes out of her.', 1150), cues: [{ at: 1080, sfx: 'ignite', vfx: { type: 'fire', at: 'tala.chest', dur: 400, amount: 1.4, color: '130,210,60' } }] }),
      ])),
      N('dayaw', { at: [1000, 0], props: ['lance'], face: 'angry', eyeGlow: '#8fdf4a' }), N('tala', { at: [620, 0], props: T, pose: 'kneel_exhausted', face: 'pain' }),
      A(2600, 'dayaw', 'waist', 'low_angle_hero', { dayaw: { looks: 'tala', keys: [{ at: 200, pose: 'slamUp', dur: 700 }, { at: 1500, expression: 'pain', dur: 300 }] }, tala: { looks: 'dayaw' } }, { ambience: 'silence', cues: [{ at: 900, sfx: 'heartbeat' }, { at: 1700, sfx: 'heartbeat' }] }),
      L('132.4', 'pain', 'slamUp', '...He...lp... me...', 'From very far down. The only true words he has said in weeks.', { look: 'face', to: 'tala', cues: [{ at: 700, sfx: 'drip' }] }),
      L('132.4', 'shock', 'kneel_exhausted', 'Forgive me, Brother. I won\'t fight you today. I will save you.', 'Decided. Almost calm.', { who: 'Tala', id: 'a2e10_x132_tala', tl: 'Patawad, Kuya. Hindi kita kakalabanin ngayon. Ililigtas kita.', look: 'bust', to: 'dayaw' }),
      // She chooses to lose.
      A(3800, ['tala', 'dayaw'], 'wide', 'wide_establishing', { tala: { looks: 'dayaw', keys: [{ at: 500, pose: 'crouch', dur: 260 }, { at: 850, to: [-420, 40], pose: 'midair_acrobatic', leap: 380, dur: 1500, move: 'hop' }], leaves: true }, dayaw: { looks: 'tala', keys: [{ at: 1000, pose: 'slamDown', dur: 120, ease: 'strike' }] } }, { cues: [{ at: 860, sfx: 'whoosh' }, { at: 1120, sfx: 'bigHit', shake: 'heavy', vfx: [{ type: 'debris', at: [660, 838], amount: 1.6 }, { type: 'fire', at: [660, 800], dur: 700, amount: 1.4, color: '130,210,60' }], scar: { type: 'crater', at: [660, 0], size: 1 } }, { at: 2300, sfx: 'crowd' }] }),
      L('132.5', 'shout', 'idle_breathe', 'The Princess has fallen from the platform! The First Prince goes on to the final!!', 'Half of the arena cheers. The other half has seen her jump.'),
    ]),
    // ------------------------------------------------------------------ p. 133
    scene({
      id: 'ukit', title: { tl: 'Mga Ukit ng Karimlan', en: 'The Grooves of Karimlan' }, backdrop: { id: 'tala_forge_quarters' }, ambience: 'forge', ambient: ['embers'], light: { rim: '#ff9a4a', side: -1, brightness: 0.98 }, score: 'farewell', env: 'forge',
      stand: { tala: { at: [820, 40], props: T, pose: 'sit', face: 'sad', looks: 'kaelen' }, kaelen: { at: [560, 0], props: K, pose: 'kneel', face: 'warm', looks: 'tala' }, mayari: { at: [1180, 60], props: ['tide'], looks: 'tala' } },
    }, [
      ...P(`
        133.1 warm/kneel >tala @two | You were right to jump. If you had stayed, you would have been forced to kill your own brother. | Winding linen round her wrist, eyes on the work.
        133.2 sad/sit >kaelen @bust | He was weeping blood. His mind is still alive in there. It is only caged, in the roots of that plant. | Her bandaged hand slowly closes.`),
      N('kaelen', { at: [560, 0], props: ['wristRibbon', 'hammer', 'hiltRing'] }),
      I({ id: 'forging', strikes: [900, 1700, 2500], who: 'kaelen' }, 3600, [{ at: 900, sfx: 'anvil' }, { at: 1700, sfx: 'anvil' }, { at: 2500, sfx: ['anvil', 'hum'] }]),
      ...P(`
        133.3 cold >mayari @over | I am cutting the grooves of Karimlan into your weapons. They will help you sever the root, when the Finals come. | A craftsman choosing his words as he works.
        133.4 cold/idle_breathe >kaelen @two | My semifinal against Zephyr is next. After that, the last trap begins to close. | Weighing the staff in one hand.`),
      A(2200, 'zephyr', 'full', 'medium_two_shot', { zephyr: { at: [1980, 40], props: Z, turn: -0.8, expression: 'smirk', keys: [{ at: 0, to: [1500, 40], pose: 'walk_stride', move: 'walk', dur: 1700, ease: 'linear' }, { at: 1750, pose: 'rest', dur: 300 }] }, mayari: { looks: [1700, 0] } }, { cues: [{ at: 300, sfx: 'step', gain: 0.6 }, { at: 900, sfx: 'step', gain: 0.6 }] }),
      L('133.5', 'smirk', 'offer', 'Don\'t be too hard on me up there, Your Highness of the Water!', 'Spinning an arrow round his fingers.', { look: 'two', to: 'mayari' }),
    ]),
    // ------------------------------------------------------------------ pp. 134-136
    scene({
      id: 'ulan-at-hangin', title: { tl: 'Ulan at Hangin', en: 'Rain and Wind' }, backdrop: { id: 'five_crowns_colosseum' }, ambience: 'arena', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.05 }, score: 'battle', cold: true, view: 10,
      stand: { mayari: { at: [400, 0], props: ['tide'], face: 'cold', looks: 'zephyr' }, zephyr: { at: [1220, 0], props: BOW, face: 'smirk', looks: 'mayari' } },
    }, [
      L('134.1', 'shout', 'idle_breathe', 'The second semifinal! Princess Mayari against Zephyr!', 'Glad of something that looks like sport.'),
      R(show.wrap([
        ...show.surge('L', 'water', { stands: true }),
        ...show.round([['R', 'leap', 'slip'], ['R', 'across', 'block'], ['L', 'low', 'hop']], { line: W('134.2', 'You control the water beautifully, Princess. But a wave will never catch the wind!', 'Shouted upside down.', 900), cues: [{ at: 1000, sfx: 'bow', vfx: { type: 'splash', at: [640, 500], amount: 1.4 } }] }),
        ...show.surge('L', 'ice', { stands: true, line: W('134.3', 'You seem to forget that the cloud you fly on is made of water too.', 'One heel touches the floor.', 600) }),
      ])),
      N('mayari', { at: [620, 0], props: ['tide'], face: 'cold' }), N('zephyr', { at: [980, 0], props: BOW, face: 'cold' }),
      ...P(`
        134.4 cold >zephyr @two !ice | Three of your uncle's killers are up on the pillars above the arena! | Blade to throat for the crowd; lips barely moving.
        134.5 cold/weapon_lock_brace >mayari @over | I see them. Make it look as if you're beating me, near the northern pillar! | Smiling for fifty thousand people.`),
      L('135.1', 'cold', 'crouch', 'End the prince, while the ice still holds him!', 'High in the colonnade, one eye shut.', { rest: { locationId: 'five_crowns_colosseum', backdrop: { rampart: true } } }),
      I({ id: 'bolt-sight' }, 1900, [{ at: 300, sfx: 'heartbeat' }, { at: 1700, sfx: 'bow', shake: 'light', flash: 'invert' }], { ambience: 'silence', combat: true }),
      R(aside('135.2', 'kaelen', 'shout', 'ABOVE YOU!!', 'The whole arena hears him.', K, PIT)),
      I({ id: 'bolt-split' }, 1700, [{ at: 0, sfx: 'gale' }, { at: 760, sfx: ['clash', 'shatter'], flash: 'invert', hitStop: 130, shake: 'cataclysm' }], { combat: true }),
      A(3800, 'zephyr', 'full', 'low_angle_hero', { zephyr: { looks: 'mayari', pose: 'recoil_skid', expression: 'shock', keys: [{ at: 900, pose: 'kneel', dur: 500 }, { at: 2200, pose: 'idle_breathe', expression: 'cold', dur: 800 }] }, mayari: { looks: 'zephyr', pose: 'guard', expression: 'shock' } }, { cues: [{ at: 100, vfx: [{ type: 'shards', at: 'zephyr.hand', amount: 1.6 }, { type: 'aura', at: 'zephyr.feet', dur: 3600, amount: 0.9, color: '92,240,218' }] }, { at: 1000, sfx: 'glint' }, { at: 1800, sfx: 'crowd' }] }),
      L('135.3', 'shock', 'point', 'The Bow of the Dragon-Lord!! He is the fugitive Prince Amihan-Bata of Hangin-Raya!!', 'An envoy forgetting every rule of envoys.', { look: 'wide' }),
      A(2600, ['harpy', 'zephyr'], 'wide', 'wide_establishing', { harpy: { at: [1960, 0], props: ['barbedLance'], turn: -0.8, expression: 'angry', keys: [{ at: 0, to: [1500, 0], pose: 'dash_lean_blur', move: 'dash', dur: 1200 }, { at: 1300, pose: 'guard', dur: 300 }] }, zephyr: { looks: 'harpy' }, mayari: { looks: 'harpy' } }, { cues: [{ at: 300, sfx: 'step' }, { at: 900, sfx: 'chain' }] }),
      ...P(`
        136.1 shout/point >zephyr @low | Seize that criminal, in the name of Regent Bagwis! | A man repeating an order.
        136.2 cold/slamDown >harpy @low !water | No one may interfere until the Council has given its verdict! | The staff comes down and the floor answers with geysers.
        136.3 smirk/bow_down >mayari @two | I yield this match, Chancellor! Princess Mayari wins. So the law of the Gathering still protects me, until the Finals are over! | A flourish, a bow, and one step over the line.`),
    ]),
    // ------------------------------------------------------------------ pp. 136-137
    scene({
      id: 'huling-plano', title: { tl: 'Ang Huling Plano', en: 'The Last Plan' }, backdrop: { id: 'tala_forge_quarters', things: [{ kind: 'mapTable', at: [860, 300] }] }, ambience: 'forge', ambient: ['embers'], light: { rim: '#ff9a4a', side: 1, brightness: 0.98 }, score: 'hearth', env: 'forge',
      stand: { kaelen: { at: [560, 0], props: K, looks: 'zephyr' }, zephyr: { at: [900, 20], props: Z, face: 'smirk' }, tala: { at: [260, 60], props: T }, mayari: { at: [1240, 60], props: ['tide'] } },
    }, [
      ...P(`
        136.4 smirk/crossed >zephyr @two | So of the four of us, you're the first to be found out. | Dry. He is relieved.
        136.5 smirk/offer >kaelen @over | Sorry about that! It looks as if we'll be sailing north a little sooner! | Only half joking.
        137.1 warm/offer >zephyr @bust | There. And no more using your bow as a shield against steel. | Handing it back, the crack bound in sun-steel.
        137.2 cold/point >mayari @group | When the Finals open, Zephyr and I will find the druid up in the stands, and cut his control. | Everybody leans in.
        137.3 cold >kaelen @over | We have one chance only, before the war catches fire. | She does not soften it.
        137.4 cold/clutch >tala @bust | No one dies today. That is a promise. | He looks at each of them as he says it.`),
      A(4200, 'mayari', 'full', 'medium_two_shot', { mayari: { turn: 0.8, keys: [{ at: 300, to: [2150, 60], pose: 'walk_stride', move: 'walk', dur: 3700, ease: 'linear' }], leaves: true }, zephyr: { looks: [2000, 0] }, kaelen: { looks: [2000, 0] }, tala: { looks: [2000, 0] } }, { score: 'rise', cues: [{ at: 200, sfx: 'gong' }, { at: 1500, sfx: 'crowd', gain: 0.6 }] }),
      L('137.5', 'cold', 'idle_breathe', 'The last act in Alapaap is about to begin.', 'Almost to himself.', { look: 'face' }),
    ]),
    // ------------------------------------------------------------------ pp. 138-140
    scene({
      id: 'huling-laban', title: { tl: 'Ang Huling Laban', en: 'The Final Match' }, backdrop: { id: 'five_crowns_colosseum', fracture: 1 }, ambience: 'arena', ambient: ['motes', 'embers'], light: { rim: '#ff8a5a', side: 1, brightness: 1 }, score: 'battle', cold: true,
      stand: { mayari: { at: [360, 0], props: ['tide'], face: 'cold', looks: 'dayaw' }, dayaw: { at: [1260, 0], props: ['lance'], face: 'angry', looks: 'mayari', eyeGlow: '#8fdf4a' } },
    }, [
      L('138.1', 'shout', 'idle_breathe', 'THE FINAL MATCH OF THE GATHERING! FIRE AGAINST WATER... BEGIN!!', 'Everything he has left.', { cues: [{ at: 3600, sfx: ['gong', 'crowd'] }] }),
      R(finals.wrap([
        ...finals.face({ ms: 4600 }),
        ...finals.round([['R', 'across', 'block'], ['R', 'over', 'slip'], ['R', 'low', 'hop']], { line: W('138.2', 'The poison is melting his own heart to feed every thrust!', 'Taking his pulse in the middle of a duel.', 1500), cues: [{ at: 1100, sfx: 'splash', vfx: { type: 'steam', at: [700, 460], amount: 1.2 } }] }),
        ...finals.surge('R', 'rot', { stands: true, line: W('138.3', 'The plant of Gubat-Lunti is growing right out of his armor!', 'Horrified, and very still.', 900) }),
      ])),
      N('mayari', { at: [520, 0], props: ['tide'], face: 'shock' }), N('dayaw', { at: [1160, 0], props: ['lance'], face: 'angry', eyeGlow: '#8fdf4a' }),
    ]),
    scene({
      id: 'harang', title: { tl: 'Ang Harang na Lason', en: 'The Poison Wall' }, backdrop: { id: 'five_crowns_colosseum', stands: true }, ambience: 'arena', light: { rim: '#9adf5a', side: 1, brightness: 0.94 }, score: 'dread', cold: true,
      stand: { alonzo: { at: [420, 40], face: 'shock' }, gubat: { at: [1420, 160], face: 'smirk' }, tala: { at: [820, 0], props: T2, face: 'angry' }, zephyr: { at: [1080, 40], props: BOW } },
    }, [
      ...P(`
        139.1 shock/command @low | The forbidden magic of the Wither-Bloom! Stop the match! | An old man on his feet.
        139.2 smirk/slamDown >tala @low !rot | No one gets in! Today the Covenant ends, in the blood of Fire and Water! | The mask slips, and he is enjoying it.
        139.3 shout/command >zephyr @two | Kaelen, leave the ones up here to us! Save Mayari, and save my brother! | Already running at him.`),
      A(2600, ['tala', 'zephyr'], 'wide', 'wide_establishing', { tala: { turn: 0.85, keys: [{ at: 0, to: [1260, 60], pose: 'dash_lean_blur', move: 'dash', dur: 1000 }, { at: 1050, pose: 'slashAcross', dur: 110, ease: 'strike' }] }, zephyr: { turn: 0.8, keys: [{ at: 200, to: [1130, 200], pose: 'midair_acrobatic', leap: 240, dur: 900, move: 'hop' }] }, gubat: { looks: 'tala', keys: [{ at: 800, to: [1620, 200], pose: 'recoil', dur: 600, move: 'skid' }] } }, { combat: true, cues: [{ at: 100, sfx: 'whoosh' }, { at: 1100, sfx: ['clash', 'ignite'], shake: 'heavy', vfx: { type: 'fire', at: [1420, 460], dur: 700, amount: 1.4 } }] }),
    ]),
    scene({
      id: 'talon', title: { tl: 'Ang Talon', en: 'The Leap' }, backdrop: { id: 'five_crowns_colosseum', fracture: 1 }, ambience: 'arena', ambient: ['embers'], light: { rim: '#9adf5a', side: 1, brightness: 0.98 }, score: 'rise', cold: true, view: -8,
      stand: { kaelen: { at: [120, 0], props: ARMED, face: 'cold' }, mayari: { at: [1080, 0], props: ['tide'], pose: 'kneel', face: 'pain' }, dayaw: { at: [1440, 0], props: ['lance'], face: 'angry', eyeGlow: '#8fdf4a' } },
    }, [
      I({ id: 'eyes', who: 'kaelen' }, 1500, [{ at: 300, sfx: 'heartbeat' }, { at: 900, sfx: 'hum' }]),
      L('139.4', 'shout', 'coil_anticipation', 'There is no wall this steel can\'t open!', 'The sword is already humming.', { look: 'low', to: 'dayaw', power: 'eclipse', cast: { kaelen: { props: ['wristRibbon', 'baga', 'hiltRing', 'brandLit'] } } }),
      A(3200, 'kaelen', 'wide', 'wide_establishing', { kaelen: { turn: 0.85, keys: [{ at: 200, to: [640, 0], pose: 'midair_acrobatic', leap: 330, dur: 1100, move: 'hop' }, { at: 900, pose: 'strikeAcross', dur: 110, ease: 'strike' }, { at: 1500, pose: 'crouch', dur: 260 }] }, mayari: { looks: 'dayaw' }, dayaw: { looks: 'mayari' } }, { combat: true, cues: [{ at: 200, sfx: 'whoosh', vfx: { type: 'kickup', at: [120, 838], amount: 1.6 } }, { at: 1000, sfx: ['slash', 'glass', 'sting'], flash: 'invert', hitStop: 120, shake: 'heavy', vfx: [{ type: 'shards', at: [520, 420], amount: 2.2, color: '140,220,70' }, { type: 'ring', at: [520, 440], amount: 1.8, color: '255,206,110' }] }] }),
      L('140.1', 'shout', 'slamUp', 'NOW YOU DIE!!', 'A spear over a kneeling girl.', { look: 'low', to: 'mayari', power: 'rot' }),
      A(3200, ['kaelen', 'dayaw', 'mayari'], 'full', 'medium_two_shot', { dayaw: { looks: 'mayari', keys: [{ at: 300, to: [1400, 0], pose: 'thrustL', dur: 260, ease: 'strike' }] }, kaelen: { turn: 0.85, keys: [{ at: 60, to: [1110, -40], pose: 'dash_lean_blur', move: 'dash', dur: 420 }, { at: 470, pose: 'weapon_lock_brace', expression: 'cold', dur: 90 }] }, mayari: { looks: 'dayaw', keys: [{ at: 600, to: [900, 60], pose: 'recoil', expression: 'shock', dur: 500, move: 'skid' }] } }, { combat: true, cues: [{ at: 60, sfx: 'gravity', vfx: { type: 'shadowSparks', at: 'kaelen.feet', amount: 2 } }, { at: 560, sfx: ['clash', 'toll', 'sting'], flash: 'invert', hitStop: 150, shake: 'cataclysm', vfx: [{ type: 'sparks', at: [1240, 440], amount: 2.2 }, { type: 'ring', at: [1240, 440], amount: 1.6, color: '255,206,110' }] }] }),
      ...P(`
        140.2 shock/recoil >kaelen @two | You got through the wall...! | The first person who has ever stood in front of her.`),
      L('140.3', 'cold', 'weapon_lock_brace', 'Help me pull the thorn out of this prince\'s neck!', 'Holding a burning spear, and thinking about the cure.', { look: 'low', to: 'dayaw', cues: power('kaelen', 'eclipse', 900, 3400) }),
    ]),
  ],
};
