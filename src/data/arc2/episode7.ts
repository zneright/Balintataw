import type { Episode, Furniture, PropId } from '../../types/episode';
import { teller } from '../tell';
import { CAST2 } from './cast';
import { DAWN, NOON } from './kit';
import { TEXT } from './script';

const { line: L, act: A, see: I, scene } = teller('a2e7', TEXT, CAST2);
const K: PropId[] = ['wristRibbon', 'bagaBack', 'hiltRing']; const T: PropId[] = ['chakram', 'uncloaked']; const Z: PropId[] = ['bowBack']; const BARE: PropId[] = ['wristRibbon'];
/** The Pillar of Resonance, and whose flame is in it. */
const PILLAR = (color?: string, lit?: number): Furniture => ({ kind: 'obelisk', at: [1000, 400], color, lit });
const WIND = { wind: 0.0009 };

export const episode7: Episode = {
  id: 'arc2-ep7', number: 7,
  title: { tl: 'Ang Daungan sa Ibabaw ng Langit', en: 'The Harbor Above the Sky' },
  synopsis: {
    tl: 'Isang mamamanang masyadong maraming alam, isang prinsipeng may itim na ugat sa leeg, at isang haliging hindi maaaring makabasa ng katotohanan.',
    en: 'An archer who knows too much, a prince with a black vein in his neck, and a pillar that must never read the truth.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 8', en: 'To be continued in Episode 8:' }, tl: 'Ang Pugon at ang Perlas', en: 'The Furnace and the Pearl', baybayin: 'ᜉᜒᜇ᜔ᜎᜐ᜔' },
  scenes: [
    // ------------------------------------------------------------------ pp. 81-82: the thief of the harbor
    scene({
      id: 'daungan', title: { tl: 'Ang Daungan', en: 'The Harbor' }, card: { kicker: { tl: 'Ikalawang Yugto: Ang Kuta ng mga Unos', en: 'Arc Two: The Citadel of Storms' }, tl: 'Alapaap', en: 'Alapaap', baybayin: 'ᜀᜎᜉᜀᜉ᜔' },
      backdrop: { id: 'alapaap_sky_docks' }, ambience: 'sky', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.03 }, score: 'sky', ...WIND, cold: true,
      stand: { tala: { at: [900, 0], props: T }, kaelen: { at: [620, 40], props: K } },
    }, [
      L('81.1', 'neutral', 'idle_breathe', 'Arc Two: The Citadel of Storms. Chapter Nine: The Harbor Above the Sky.', 'Wonder, with a hook in it.', { look: 'wide', cues: [{ at: 200, sfx: 'gale', gain: 0.5 }, { at: 1200, sfx: 'kulintang', gain: 0.6 }] }),
      A(5200, ['tala', 'kaelen'], 'full', 'medium_two_shot', { tala: { at: [360, 20], keys: [{ at: 0, to: [900, 0], pose: 'walk_stride', dur: 4400, move: 'walk', ease: 'linear' }, { at: 4400, pose: 'idle_breathe', dur: 500 }], turn: 0.8 }, kaelen: { at: [60, 70], keys: [{ at: 0, to: [620, 40], pose: 'walk_stride', dur: 4600, move: 'walk', ease: 'linear' }, { at: 4600, pose: 'idle_breathe', dur: 500 }], turn: 0.8 } }, { to: { on: ['tala', 'kaelen'], size: 'full' } }),
      L('81.2', 'cold', 'idle_breathe', 'From this line on we stand under the law of the Council of Alapaap, Kaelen. Even royalty may not draw a blade here without leave.', 'Quiet, formal, watching the towers.', { look: 'two' }),
      L('81.3', 'cold', 'idle_breathe', 'All the better. But don\'t relax yet. I can see the eyes of the guards in that tower.', 'Low and level. He has already counted them.', { look: 'bust' }),
      A(3400, ['kaelen', 'zephyr'], 'full', 'low_angle_hero', {
        zephyr: { at: [270, 30], props: Z, pose: 'midair_acrobatic', expression: 'smirk', keys: [{ at: 0, pose: 'midair_acrobatic', leap: 420, dur: 10 }, { at: 80, leap: 0, dur: 1300, ease: 'inOut' }, { at: 1350, pose: 'crouch', dur: 200 }, { at: 2100, to: [375, 30], pose: 'reach', move: 'walk', dur: 700 }], looks: 'kaelen' },
        kaelen: { looks: 'tala' }, tala: { looks: [1600, 0] },
      } as never, { cues: [{ at: 60, sfx: 'gale', gain: 0.8, vfx: { type: 'windring', at: 'zephyr.feet', dur: 1700, amount: 1 } }, { at: 1400, sfx: 'step', vfx: { type: 'dust', at: 'zephyr.feet', amount: 0.6 } }, { at: 2500, sfx: 'glint', gain: 0.7 }] }),
      L('81.4', 'smirk', 'reach', 'Ah, sorry, friend! The wind is far too strong in the harbor today!', 'Breezy, already leaving, with one hand still busy.', { look: 'two', to: 'kaelen' }),
      A(1700, ['kaelen', 'zephyr'], 'waist', 'clash_lock_closeup', { kaelen: { looks: [1400, 0], keys: [{ at: 260, pose: 'grab', turn: -0.7, dur: 130, ease: 'snap', expression: 'cold' }] }, zephyr: { pose: 'reach', looks: 'kaelen', keys: [{ at: 380, expression: 'shock', dur: 120 }] } }, { alone: true, cues: [{ at: 380, sfx: ['punch', 'glint'], shake: 'light', hitStop: 80 }] }),
      L('81.5', 'cold', 'grab', 'The wind is strong. But not strong enough to carry my father\'s ring off my back.', 'Not even turning his head. Calm iron.', { look: 'over', to: 'zephyr' }),
      L('81.6', 'shock', 'reach', 'Whoa. You caught my hand without even looking? You\'re no ordinary smith, are you!', 'A real laugh, startled out of him.', { look: 'bust' }),
      L('82.1', 'pain', 'reach', 'This one\'s arm is unbelievable. It\'s like my hand is caught in iron tongs!', 'Inside his head, still smiling outside.'),
      L('82.2', 'angry', 'stance_low_guard', 'A thief, on our very first step in Alapaap? Shall I have the harbor guards throw you off it?', 'Ice. Her hand is on the chakram.', { to: 'zephyr', look: 'low', power: 'fire' }),
      A(2600, ['zephyr', 'kaelen'], 'full', 'medium_two_shot', { kaelen: { looks: 'zephyr', keys: [{ at: 200, pose: 'idle_breathe', dur: 500 }] }, zephyr: { looks: 'kaelen', keys: [{ at: 200, to: [250, 20], pose: 'idle_breathe', move: 'walk', dur: 1100, expression: 'smirk' }, { at: 1500, pose: 'offer', dur: 500 }] } }, { cues: [{ at: 1700, sfx: 'coins', gain: 0.7 }] }),
      L('82.3', 'smirk', 'offer', 'Easy, Royal Princess of Fire! I was only checking whether the gold in that ring was real. I did wonder why a smith is carrying the seal of a Lord-General.', 'Light, laughing, and that last part is no joke at all.', { to: 'tala' }),
      L('82.4', 'warm', 'bow_down', 'I\'m Zephyr, by the way. A humble archer from the North, lucky enough to win a free education in this Academy!', 'A showman\'s bow.', { look: 'two', to: 'kaelen' }),
      L('82.5', 'cold', 'idle_breathe', 'A "humble archer" who knows a Lord-General\'s private seal at one glance? Be careful the next time you come up behind me, Zephyr.', 'Friendly words, unfriendly eyes.', { look: 'over', to: 'zephyr' }),
      L('82.6', 'shout', 'point', 'Make way there! The First Prince of the Fire Realm is coming!', 'Shouted down the pier, half fear.', { cues: [{ at: 0, sfx: ['gong', 'crowd'], gain: 0.9 }] }),
    ]),
    // ------------------------------------------------------------------ pp. 83-85: the prince and the princess
    scene({
      id: 'unang-prinsipe', title: { tl: 'Ang Unang Prinsipe', en: 'The First Prince' }, backdrop: { id: 'alapaap_sky_docks', gate: true }, ambience: 'sky', ambient: ['embers'], light: { rim: '#ffb25a', side: 1, brightness: 1.04 }, score: 'dread', ...WIND,
      stand: { dayaw: { at: [1290, 0], props: ['lance'], face: 'smirk', looks: 'tala' }, tala: { at: [700, 0], props: T, face: 'cold', looks: 'dayaw' }, kaelen: { at: [440, 90], props: K, looks: 'dayaw' }, guard: { at: [1600, 260] } },
    }, [
      L('83.1', 'neutral', 'idle_breathe', 'First Prince Dayaw Solis: heir to the throne of the Fire Realm, and Champion of the Crown.', 'A herald with a cold hand on his back.', { insert: { id: 'strips', faces: ['dayaw', 'tala', 'kaelen'] } }),
      L('83.2', 'cold', 'idle_breathe', 'Brother Dayaw.', 'Two words, each one a closed door.', { look: 'bust', to: 'dayaw' }),
      L('83.3', 'smirk', 'crossed', 'Tala, my dear sister. A whole week gone from the Capital without a word to Father. I thought you had run off to those filthy border villages again.', 'Honey over a blade.', { to: 'tala', look: 'over' }),
      L('83.4', 'smirk', 'point', 'And what is this you\'ve dragged back to Alapaap? Instead of a noble knight of the Palace you bring a Flameless beggar who smells of coal?', 'He looks at Kaelen as one looks at mud.', { to: 'kaelen', look: 'low' }),
      L('83.5', 'cold', 'idle_breathe', 'So that\'s why Tala warned me. This one is even more arrogant than Officer Alab.', 'Dry. Almost amused.'),
      A(2700, ['dayaw', 'kaelen'], 'full', 'low_angle_hero', { dayaw: { looks: 'kaelen', keys: [{ at: 300, pose: 'slamUp', dur: 500, expression: 'angry' }, { at: 900, pose: 'slamDown', dur: 110, ease: 'strike' }] }, kaelen: { looks: 'dayaw' }, tala: { looks: 'dayaw', keys: [{ at: 1050, expression: 'shock', dur: 150 }] } }, { cues: [{ at: 1000, sfx: ['bigHit', 'ignite'], flash: 'ember', shake: 'heavy', vfx: [{ type: 'ring', at: 'dayaw.feet', amount: 1.6, color: '255,120,50' }, { type: 'blaze', at: [980, 838, 40], dur: 1500, amount: 0.6 }] }] }),
      L('84.1', 'shout', 'command', 'Bow when you stand before your future Emperor, slave!', 'Full court voice, meant for the whole pier.', { to: 'kaelen', look: 'low', power: 'fire' }),
      A(3000, 'kaelen', 'waist', 'medium_two_shot', { kaelen: { looks: 'dayaw', expression: 'cold', keys: [{ at: 1500, pose: 'bow_down', dur: 900, ease: 'inOut' }] } }),
      L('84.2', 'cold', 'bow_down', '...I pay my respects to the First Prince.', 'Perfectly polite. Not one hair of it is fear.', { look: 'bust', to: 'dayaw' }),
      L('84.3', 'shock', 'bow_down', 'What is that dark vein under his jaw? It\'s like the thorn of a plant, buried in his flesh...', 'A craftsman seeing a flaw no one else has seen.', { cues: [{ at: 700, sfx: 'heartbeat', vfx: { type: 'flare', at: 'dayaw.chest', dur: 2600, amount: 0.3, color: '90,160,50' } }] }),
      A(2300, ['tala', 'dayaw'], 'full', 'medium_two_shot', { tala: { looks: 'dayaw', keys: [{ at: 100, to: [790, -10], pose: 'walk_stride', move: 'walk', dur: 1200 }, { at: 1300, pose: 'idle_breathe', dur: 400, expression: 'angry' }] }, dayaw: { looks: 'tala' }, kaelen: { looks: 'dayaw', keys: [{ at: 900, pose: 'idle_breathe', dur: 700 }] } }),
      L('84.4', 'angry', 'idle_breathe', 'Put your spear away, Brother. Kaelen is the finest smith I found in the west. He stands under my name.', 'She has stepped between them, and she is not moving.', { to: 'dayaw', look: 'over' }),
      L('84.5', 'neutral', 'idle_breathe', 'The Sun still runs hot, I see, even when we are all above the clouds, Prince Dayaw.', 'From out of frame: cool, gentle, perfectly aimed.', { look: 'wide', cues: [{ at: 200, sfx: 'splash', gain: 0.4, vfx: [{ type: 'frostMist', at: [1200, 838], dur: 4000, amount: 1 }, { type: 'ripple', at: [1000, 838], dur: 2400, amount: 1 }] }] }),
      A(5000, 'mayari', 'full', 'low_angle_hero', { mayari: { at: [1760, 170], props: ['tide'], turn: -0.8, keys: [{ at: 0, to: [1035, 50], pose: 'walk_stride', move: 'walk', dur: 4100, ease: 'linear' }, { at: 4100, pose: 'idle_breathe', dur: 500 }] } }, { to: { on: 'mayari', size: 'waist' }, score: 'water', cues: [{ at: 0, sfx: 'choir', gain: 0.35, vfx: [{ type: 'ripple', at: 'mayari.feet', dur: 4000, amount: 1 }, { type: 'tide', at: 'mayari.feet', dur: 4800, amount: 0.7 }] }] }),
      L('85.1', 'neutral', 'idle_breathe', 'Princess Mayari Alon: heir to the Water Realm, and envoy of the Southern Seas.', 'The herald again, softer.', { insert: { id: 'strips', faces: ['mayari', 'dayaw', 'kaelen'] } }),
      L('85.2', 'shock', 'idle_breathe', '"Find the princess of the Water Realm... she holds the next truth." So this is Princess Mayari!', 'His father\'s last words, in his own voice.', { cues: [{ at: 300, sfx: 'heartbeat' }] }),
      L('85.3', 'cold', 'idle_breathe', 'Princess Mayari. I did not expect the Water delegation so soon. I thought your mother was busy minding pirates in the south.', 'A smile with no eyes in it.', { to: 'mayari', look: 'two' }),
      L('85.4', 'warm', 'idle_breathe', 'The peace of five kingdoms matters more than the waves of the south, Prince Dayaw. I am glad to see you safe again, Princess Tala.', 'Serene. She has already won this one.', { to: 'dayaw', look: 'bust' }),
      L('85.5', 'cold', 'idle_breathe', 'The smith behind Tala... why does the water in the air feel the weight of his shadow?', 'One razor-thin second behind a gentle face.', { to: 'kaelen' }),
      L('85.6', 'smirk', 'point', 'Get some rest, Tala. When the Trial of the Five Pillars opens this afternoon, all Alapaap will see who truly deserves the throne!', 'Thrown over his shoulder like a glove.', { to: 'tala', look: 'low' }),
      A(4200, ['dayaw', 'tala'], 'full', 'wide_establishing', { dayaw: { turn: 0.8, keys: [{ at: 100, to: [2300, 120], pose: 'walk_stride', move: 'walk', dur: 3900, ease: 'linear' }], leaves: true }, guard: { turn: 0.8, keys: [{ at: 500, to: [2500, 260], pose: 'walk_stride', move: 'walk', dur: 3600, ease: 'linear' }], leaves: true }, tala: { looks: [2300, 0] }, kaelen: { looks: [2300, 0] }, mayari: { looks: [2300, 0] } } as never, { cues: [{ at: 0, sfx: 'step' }, { at: 700, sfx: 'step' }, { at: 1400, sfx: 'step' }] }),
      L('86.1', 'sad', 'idle_breathe', 'Your brother\'s heart seems to have hardened even more since we last met, Tala.', 'Kind, and gathering information.', { to: 'tala', look: 'two' }),
      L('86.2', 'sad', 'idle_breathe', 'Forgive how he behaved, Mayari. There has been much trouble in the Capital these past months.', 'Tired. For a moment she is only a younger sister.', { to: 'mayari', look: 'bust' }),
      L('86.3', 'warm', 'idle_breathe', 'And you must be Kaelen. I rarely see a Flameless who does not even blink before Prince Dayaw\'s spear.', 'A graceful smile with a needle in it.', { to: 'kaelen', look: 'over' }),
      L('86.4', 'neutral', 'bow_down', 'A smith is used to the heat of a furnace, Your Highness.', 'Humble, and giving nothing.', { to: 'mayari', look: 'bust' }),
    ]),
    // ------------------------------------------------------------------ p. 86: the bridge
    scene({
      id: 'tulay-na-puti', title: { tl: 'Ang Puting Tulay', en: 'The White Bridge' }, backdrop: { id: 'coral_bridge_and_pasig_ulap' }, ambience: 'river', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.05 }, score: 'water', cold: true, ...WIND,
      stand: { mayari: { at: [1000, 0], props: ['tide'] }, tala: { at: [760, 60], props: T }, kaelen: { at: [500, 20], props: K } },
    }, [
      A(5200, ['mayari', 'tala', 'kaelen'], 'wide', 'wide_establishing', { mayari: { at: [560, 0], turn: 0.8, keys: [{ at: 0, to: [1000, 0], pose: 'walk_stride', move: 'walk', dur: 4600, ease: 'linear' }, { at: 4600, pose: 'idle_breathe', dur: 400 }] }, tala: { at: [320, 60], turn: 0.8, keys: [{ at: 0, to: [760, 60], pose: 'walk_stride', move: 'walk', dur: 4600, ease: 'linear' }, { at: 4600, pose: 'idle_breathe', dur: 400 }] }, kaelen: { at: [60, 20], turn: 0.8, keys: [{ at: 0, to: [500, 20], pose: 'walk_stride', move: 'walk', dur: 4600, ease: 'linear' }, { at: 4600, pose: 'idle_breathe', dur: 400 }] } }, { push: 0.05, cues: [{ at: 0, sfx: 'splash', gain: 0.25 }] }),
      L('86.5', 'neutral', 'idle_breathe', 'Take care inside the Academy. Before anyone is given a room, every newcomer, even smiths and guards, must pass the Pillar of Resonance.', 'A warning dressed as small talk.', { to: 'kaelen', look: 'two' }),
      L('86.6', 'shock', 'idle_breathe', 'The Pillar of Resonance?! An ancient stone that measures the magic inside your chest?!', 'His stomach drops. His face does not.', { cues: [{ at: 500, sfx: 'heartbeat', vfx: { type: 'flare', at: 'kaelen.chest', dur: 2600, amount: 0.14, color: '150,100,255' } }] }),
      L('86.7', 'shock', 'idle_breathe', 'The Council changed the rules! It used to be only the contestants who were tested. Now it\'s the smiths as well!', 'Doing fast arithmetic behind a calm face.'),
      L('86.8', 'warm', 'bow_down', 'I will see you both in the Hall of Resonance this afternoon, Tala... and Master Kaelen. I do hope your smith passes well.', 'She lets the last sentence hang one breath too long.', { to: 'tala', look: 'group' }),
      A(3600, ['mayari', 'kaelen'], 'full', 'medium_two_shot', { mayari: { turn: 0.8, keys: [{ at: 100, to: [2200, 40], pose: 'walk_stride', move: 'walk', dur: 3500, ease: 'linear' }], leaves: true }, tala: { looks: 'kaelen' }, kaelen: { looks: 'tala' } }, { to: { on: ['tala', 'kaelen'], size: 'waist' } }),
    ]),
    // ------------------------------------------------------------------ pp. 87-88: a bargain
    scene({
      id: 'kasunduan', title: { tl: 'Isang Dosenang Palaso', en: 'A Dozen Arrows' }, backdrop: { id: 'alapaap_grand_gate' }, ambience: 'sky', ambient: ['motes'], light: { rim: NOON, side: -1, brightness: 1.0 }, score: 'pale', cold: true,
      stand: { tala: { at: [700, 40], props: T }, kaelen: { at: [960, 20], props: K } },
    }, [
      L('87.1', 'angry', 'idle_breathe', 'This is bad, Kaelen. The Pillar is tied straight into the roots of Alapaap. If you touch it and it feels the Stone of Karimlan in your chest, every bell in the city will ring!', 'Fast and low, both hands trying not to shake.', { look: 'two', to: 'kaelen' }),
      L('87.2', 'cold', 'reachUp', 'This sword swallows heat and magic when I hold it. If I hide the tip of the blade in my sleeve while I touch the Pillar, it can drink the stone\'s pulse before the crystal reads it.', 'Working it out aloud, the way he works out steel.', { look: 'over', to: 'tala', cues: [{ at: 900, sfx: 'hum', gain: 0.4, vfx: { type: 'drain', at: 'kaelen.head', dur: 2600, amount: 0.5 } }] }),
      A(2800, ['kaelen', 'zephyr'], 'full', 'medium_two_shot', { zephyr: { at: [1560, 110], props: Z, pose: 'crossed', expression: 'smirk', looks: 'kaelen' }, kaelen: { keys: [{ at: 700, looks: 'zephyr', dur: 250, expression: 'shock', pose: 'idle_breathe' }] }, tala: { keys: [{ at: 700, looks: 'zephyr', dur: 250, expression: 'angry' }] } }, { cues: [{ at: 500, sfx: 'coins', gain: 0.6 }] }),
      L('87.3', 'smirk', 'crossed', 'Good plan, smith! The only trouble is, no weapons are allowed within ten steps of the Pillar of Resonance.', 'Leaning on a column as if he had always been there.', { look: 'bust', to: 'kaelen' }),
      L('87.4', 'angry', 'point', 'You again?! Have you been following us all this time?!', 'Half a step from violence.', { to: 'zephyr', look: 'low' }),
      A(2400, ['zephyr', 'kaelen', 'tala'], 'full', 'medium_two_shot', { zephyr: { looks: 'tala', keys: [{ at: 100, to: [1260, 60], pose: 'walk_stride', move: 'walk', dur: 1700 }, { at: 1800, pose: 'offer', dur: 500 }] }, kaelen: { looks: 'zephyr' }, tala: { looks: 'zephyr', keys: [{ at: 900, pose: 'idle_breathe', dur: 500 }] } }),
      L('87.5', 'smirk', 'offer', 'Don\'t worry, Princess! I don\'t care what you two are hiding from the Council. I have a name of my own that I\'m hiding from them.', 'Sunny. Then, for half a second, not.', { to: 'tala' }),
      L('87.6', 'smirk', 'point', 'I know how to fool the Pillar without any sword. But it has a price: I need a very good smith to make me some special arrows for the tournament!', 'The fisherman shows the hook.', { to: 'kaelen', look: 'over' }),
      L('88.1', 'cold', 'idle_breathe', 'A dozen arrows that can pierce a storm. I\'ll make them for you, Zephyr. If your trick works.', 'One craftsman\'s handshake, in words.', { to: 'zephyr', look: 'two' }),
      A(3200, ['zephyr', 'kaelen'], 'waist', 'clash_lock_closeup', { zephyr: { looks: 'kaelen', keys: [{ at: 300, pose: 'offer', dur: 700 }] }, kaelen: { looks: 'zephyr', keys: [{ at: 1500, pose: 'reach', dur: 600 }] } }, { alone: true, cues: [{ at: 800, sfx: 'glint', vfx: [{ type: 'flare', at: 'zephyr.hand', dur: 1800, amount: 0.4, color: '130,240,220' }, { type: 'windring', at: 'zephyr.hand', dur: 2200, amount: 0.4 }] }] }),
      L('88.2', 'neutral', 'offer', 'Stick this scale under your palm. It will make your fingertips as thin as air. Your skin never quite touches the Pillar, so the sages will take you for a pure Flameless!', 'For once, precise and serious. This is his trade.', { to: 'kaelen', look: 'bust' }),
      L('88.3', 'cold', 'idle_breathe', 'A remarkable cheat, archer... but if this scale fails in front of the sages, you are the first one I burn.', 'A promise, courteously made.', { to: 'zephyr', look: 'over' }),
      L('88.4', 'warm', 'laugh', 'Trust the wind, Princess! My own foolishness hasn\'t killed me yet!', 'Delighted with himself.', { to: 'tala', look: 'group' }),
    ]),
    // ------------------------------------------------------------------ pp. 88-92: the Pillar
    scene({
      id: 'haligi', title: { tl: 'Ang Haligi ng Pagkilala', en: 'The Pillar of Resonance' }, card: { kicker: { tl: 'Ang Pagsubok ng Limang Haligi', en: 'The Trial of the Five Pillars' }, tl: 'Ang Haligi ng Pagkilala', en: 'The Pillar of Resonance', baybayin: 'ᜑᜎᜒᜄᜒ' },
      backdrop: { id: 'five_crowns_colosseum', things: [PILLAR()] }, ambience: 'arena', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.03 }, score: 'reading', cold: true,
      stand: { alonzo: { at: [690, 260] }, dayaw: { at: [1560, 60], face: 'smirk' }, tala: { at: [420, 60], props: T }, kaelen: { at: [160, 20], props: K }, zephyr: { at: [-120, 90], props: Z }, mayari: { at: [1880, 190], props: ['tide'] } },
    }, [
      L('88.5', 'neutral', 'idle_breathe', 'Lady Hiraya Bato, heir to the Earth Realm.', 'Warm bronze in the voice.', { insert: { id: 'strips', faces: ['bato', 'mayari', 'dayaw'] } }),
      L('88.6', 'cold', 'idle_breathe', 'All five kingdoms are here, under one roof... and here is where the first test begins.', 'Steadying himself.'),
      L('89.1', 'neutral', 'command', 'Nobles, warriors, and smiths of Kalayaan! Before we open the Five-Year Gathering, let every delegation come to the Pillar and record its flame!', 'An old voice that fills a stadium without strain.', { look: 'low', cues: [{ at: 0, sfx: ['gong', 'crowd'] }, { at: 600, sfx: 'hum' }] }),
      A(4600, 'dayaw', 'full', 'low_angle_hero', { dayaw: { looks: [1000, 380], keys: [{ at: 0, to: [1130, 150], pose: 'walk_stride', move: 'walk', dur: 1900 }, { at: 2000, pose: 'shove', dur: 160, ease: 'strike', expression: 'shout' }] }, alonzo: { looks: 'dayaw' } }, { backdrop: { things: [PILLAR('255,96,40', 1)] }, cues: [{ at: 2160, sfx: ['bigHit', 'ignite', 'crowd'], flash: 'ember', shake: 'heavy', vfx: [{ type: 'beam', at: [1000, 838, 330], dur: 2400, amount: 2.4, color: '255,96,40' }, { type: 'blaze', at: [1000, 838, 220], dur: 2300, amount: 1 }, { type: 'mandala', at: [1000, 838, 200], kingdom: 'fire', dur: 2300, amount: 1.2 }] }] }),
      L('89.2', 'shout', 'laugh', 'Prince Dayaw\'s flame is enormous! He almost filled the whole pillar!', 'A thousand people being impressed at once.', { cues: [{ at: 0, sfx: 'crowd', gain: 1 }] }),
      L('89.3', 'smirk', 'idle_breathe', 'My sister is next... and her "special" smith. Let us see if they have anything to be proud of.', 'Walking away from his own applause.', { to: 'tala', look: 'low' }),
      A(4800, 'tala', 'full', 'medium_two_shot', { dayaw: { looks: 'tala', keys: [{ at: 0, to: [1560, 60], pose: 'walk_stride', move: 'walk', dur: 1700 }, { at: 1700, pose: 'crossed', dur: 400 }] }, tala: { looks: [1000, 380], keys: [{ at: 0, to: [880, 150], pose: 'walk_stride', move: 'walk', dur: 2100 }, { at: 2200, pose: 'reach', dur: 800, expression: 'closed' }] }, alonzo: { looks: 'tala' } }, { backdrop: { things: [PILLAR('255,206,130', 0.7)] }, cues: [{ at: 2900, sfx: ['choir', 'ignite'], gain: 0.7, vfx: [{ type: 'beam', at: [1000, 838, 330], dur: 1900, amount: 1.4, color: '255,214,150' }, { type: 'solar', at: [1000, 838, 230], dur: 1900, amount: 1 }] }] }),
      L('89.4', 'warm', 'idle_breathe', 'Marvelous control of the Fire-Breath, Princess Tala.', 'A teacher, briefly happy.', { to: 'tala', look: 'two' }),
      L('89.5', 'neutral', 'command', 'And now, the weapon-smith of Princess Tala. Leave your steel on the rack, and lay your hand upon the Pillar!', 'Formal. The hall leans in.', { to: 'kaelen', look: 'over' }),
      A(3600, 'kaelen', 'waist', 'medium_two_shot', { tala: { at: [420, 60], looks: 'kaelen' }, kaelen: { looks: [240, 200], keys: [{ at: 300, pose: 'reachUp', dur: 700 }, { at: 1500, pose: 'offer', dur: 800 }] } }, { cues: [{ at: 1900, sfx: ['step', 'hum'], gain: 0.7 }] }),
      A(4200, 'kaelen', 'full', 'high_angle_overlook', { kaelen: { props: BARE, looks: [1000, 380], keys: [{ at: 0, to: [860, 140], pose: 'walk_stride', move: 'walk', dur: 3900, ease: 'linear' }] }, tala: { looks: 'kaelen' } }, { cues: [{ at: 0, sfx: 'heartbeat' }, { at: 1500, sfx: 'heartbeat' }, { at: 3000, sfx: 'heartbeat' }, ] }),
      L('90.1', 'pain', 'idle_breathe', 'Now that the sword is far from me, I can feel the stone in my chest wanting to break free...', 'Held together by breath alone.', { cues: [{ at: 300, sfx: 'heartbeat', vfx: { type: 'flare', at: 'kaelen.chest', dur: 4000, amount: 0.14, color: '150,100,255' } }] }),
      L('90.2', 'closed', 'idle_breathe', 'Four counts of breath... and Zephyr\'s scale. Don\'t give in now!', 'Counting. Then a plea to his own heart.', { look: 'bust' }),
      I({ id: 'strips', faces: ['dayaw', 'mayari', 'zephyr', 'tala'] }, 3600, [{ at: 400, sfx: 'heartbeat' }, { at: 1800, sfx: 'heartbeat' }]),
      A(5200, 'kaelen', 'waist', 'low_angle_hero', { kaelen: { looks: [1000, 380], keys: [{ at: 700, pose: 'reach', dur: 900, ease: 'inOut', expression: 'closed' }] }, alonzo: { looks: 'kaelen' } }, { ambience: 'silence', score: null, cues: [{ at: 1600, sfx: ['hum', 'glint'], vfx: [{ type: 'windring', at: 'kaelen.hand', dur: 2600, amount: 0.4 }, { type: 'ripple', at: 'kaelen.feet', dur: 2600, amount: 1, color: '150,110,255' }] }, { at: 3000, sfx: 'heartbeat' }, { at: 4400, sfx: 'heartbeat' }] }),
      L('91.2', 'cold', 'idle_breathe', 'Strange... as if a chill passed through the floor. Yet the Pillar reads no flame at all. Record it: Kaelen of Bantay-Bato. Flameless.', 'He felt something. He has no word for it.', { to: 'kaelen', look: 'bust', cues: [{ at: 200, sfx: 'frost', gain: 0.35 }] }),
      L('91.3', 'smirk', 'laugh', 'Hahaha! Did you hear that?! Not one spark of an ember in his chest! A true beggar among nobles!', 'Loud, relieved, cruel.', { to: 'kaelen', look: 'low', cues: [{ at: 300, sfx: 'crowd', gain: 0.9 }] }),
      A(4200, 'kaelen', 'full', 'medium_two_shot', { kaelen: { props: K, looks: 'tala', keys: [{ at: 0, to: [180, 20], pose: 'walk_stride', move: 'walk', dur: 3500, ease: 'linear', expression: 'cold' }, { at: 3600, pose: 'idle_breathe', dur: 400 }] }, tala: { looks: 'kaelen', keys: [{ at: 1500, expression: 'warm' }] } }, { to: { on: ['kaelen', 'tala'], size: 'waist' } }),
      L('91.4', 'cold', 'idle_breathe', 'Let them laugh. As long as they think I am a weak Flameless, I can move freely in this city.', 'The coldest, calmest he has been all day.'),
      L('91.5', 'smirk', 'idle_breathe', 'Told you, smith. Don\'t you forget my dozen arrows!', 'Out of the corner of his mouth, passing.', { to: 'kaelen', look: 'two' }),
      A(4200, 'zephyr', 'full', 'medium_two_shot', { zephyr: { looks: [1000, 380], keys: [{ at: 0, to: [860, 150], pose: 'walk_stride', move: 'walk', dur: 2500 }, { at: 2600, pose: 'reach', dur: 500, expression: 'smirk' }] }, alonzo: { looks: 'zephyr' } }, { backdrop: { things: [PILLAR('150,240,225', 0.35)] }, cues: [{ at: 3000, sfx: 'gale', gain: 0.5, vfx: [{ type: 'beam', at: [1000, 838, 330], dur: 1200, amount: 1, color: '150,240,225' }, { type: 'windring', at: [1000, 838, 230], dur: 1200, amount: 1 }] }] }),
      L('92.1', 'neutral', 'idle_breathe', 'Zephyr of the Northern Border. Art of the Wind, Third Rank.', 'Already looking at the next name.', { to: 'zephyr', look: 'two' }),
      L('92.2', 'cold', 'idle_breathe', 'Zephyr is holding back the true strength of his breath too... who is this archer, really?', 'It takes a hidden man to see one.'),
      A(5400, 'mayari', 'full', 'low_angle_hero', { zephyr: { at: [-120, 90], looks: 'mayari' }, mayari: { looks: [1000, 380], keys: [{ at: 0, to: [1140, 150], pose: 'walk_stride', move: 'walk', dur: 2300 }, { at: 2400, pose: 'reach', dur: 900, expression: 'closed' }] }, alonzo: { looks: 'mayari' } }, { score: 'water', backdrop: { things: [PILLAR('60,120,255', 1)] }, cues: [{ at: 3200, sfx: ['splash', 'choir', 'rumble'], shake: 'light', vfx: [{ type: 'beam', at: [1000, 838, 330], dur: 2200, amount: 2.4, color: '60,120,255' }, { type: 'tide', at: 'mayari.feet', dur: 2200, amount: 1.6 }, { type: 'mandala', at: [1000, 838, 200], kingdom: 'water', dur: 2200, amount: 1.2 }] }] }),
      L('92.3', 'shock', 'recoil', 'Princess Mayari\'s water is so deep... it\'s as if we\'re being pulled under the sea!', 'Hushed. Nobody cheers this one.', { cues: [{ at: 300, sfx: 'drip', gain: 0.6 }] }),
      L('92.4', 'cold', 'idle_breathe', 'Mayari\'s Tide-Calling has grown even stronger. The pressure of her water could crush thick steel.', 'A rival taking honest measure.', { to: 'kaelen', look: 'two' }),
    ]),
    // Under the hall, something that had been asleep turns one eye upward.
    scene({
      id: 'ilalim', title: { tl: 'Sa Ilalim ng Ugat', en: 'Beneath the Roots' }, backdrop: { id: 'architect_under_roots_tease' }, ambience: 'undercloud', light: { rim: '#d8a84a', side: 1, brightness: 0.8 }, score: 'eclipse', cold: true, stand: { arkitekto: { at: [800, 80], props: ['seated'], pose: 'throne' } },
    }, [
      A(6200, 'arkitekto', 'full', 'worm_eye_cathedral', { arkitekto: { turn: 0, keys: [{ at: 3400, expression: 'smirk', dur: 700 }] } }, { push: 0.22, cues: [{ at: 300, sfx: 'hum' }, { at: 1500, sfx: 'heartbeat' }, { at: 3300, sfx: ['toll', 'heartbeat'], vfx: [{ type: 'mandala', at: [800, 838, 60], kingdom: 'eclipse', dur: 2800, amount: 1.3 }, { type: 'flare', at: 'arkitekto.chest', dur: 2800, amount: 0.3, color: '255,206,110' }] }] }),
    ]),
    // ------------------------------------------------------------------ pp. 93-94: number fourteen
    scene({
      id: 'hilera', title: { tl: 'Hilera ng mga Panday', en: 'Smiths\' Row' }, backdrop: { id: 'alapaap_grand_gate' }, ambience: 'sky', ambient: ['motes'], light: { rim: '#ffa85a', side: -1, brightness: 0.98 }, score: 'farewell', cold: true,
      stand: { tala: { at: [660, 20], props: T }, kaelen: { at: [980, 40], props: K } },
    }, [
      L('93.1', 'neutral', 'offer', 'This is where the craftsmen stay and work, Kaelen. I am not allowed to stay. The royals sleep in the Spire of Fire.', 'Practical, and a little sorry.', { look: 'two' }),
      L('93.2', 'warm', 'idle_breathe', 'It suits me fine, Tala. It has its own furnace, and the old library is just below.', 'He means it. This is the first place here that smells like home.', { look: 'bust' }),
      L('93.3', 'neutral', 'offer', 'Use this seal to enter the outer library tonight. Meet me on the old bridge at midnight, and we will go on with your breathing.', 'Pressing the bronze tablet into his palm.', { look: 'over', cues: [{ at: 700, sfx: 'glint', gain: 0.6, vfx: { type: 'goldSparks', at: 'tala.hand', amount: 0.6 } }] }),
      L('93.4', 'cold', 'idle_breathe', 'Be careful of your brother in the Spire, Tala. I saw something strange on Prince Dayaw\'s neck today. Like the dark root of a plant.', 'Careful with it. This is her family.', { look: 'over' }),
      L('93.5', 'cold', 'idle_breathe', 'A dark root? I will watch what he does, and who he speaks to at night.', 'The sister folds away; the princess stays.', { look: 'bust' }),
    ]),
    scene({
      id: 'labing-apat', title: { tl: 'Pandayan Bilang Labing-Apat', en: 'Workshop Fourteen' }, backdrop: { id: 'tala_forge_quarters', things: [{ kind: 'hammock', at: [905, 150] }, { kind: 'bed', at: [330, 330] }] }, ambience: 'forge', ambient: ['embers'], light: { rim: '#ff9a4a', side: 1, brightness: 0.98 }, score: 'hearth', env: 'forge',
      stand: { zephyr: { at: [1310, 110], y: 742, props: Z, pose: 'lounge', face: 'smirk', looks: 'kaelen' }, kaelen: { at: [420, 0], props: K, face: 'shock', looks: 'zephyr' } },
    }, [
      L('93.6', 'smirk', 'lounge', 'Good afternoon, roommate! I just knew you\'d be the one they put in the other bed!', 'Swinging one boot from a hammock.', { look: 'bust', rest: { dx: -290 }, to: 'kaelen' }),
      L('93.7', 'shock', 'idle_breathe', '...You?!', 'All the dignity of the day, gone.', { look: 'bust', to: 'zephyr' }),
      L('94.1', 'cold', 'akimbo', 'I thought you were in the tournament, Zephyr. Why are you sleeping on Smiths\' Row?', 'Setting down his bag very slowly.', { look: 'over', to: 'zephyr' }),
      L('94.2', 'smirk', 'lounge', 'A drifter without a clan name can\'t pay for a fancy spire! Besides, it\'s quieter here. Far from the spies of the Wind Realm.', 'Joke, joke, and then the true thing.', { look: 'two', to: 'kaelen' }),
      A(3000, ['zephyr', 'kaelen'], 'full', 'medium_two_shot', { zephyr: { looks: 'kaelen', y: 690, keys: [{ at: 200, pose: 'midair_acrobatic', y: 850, leap: 120, dur: 600, move: 'hop' }, { at: 900, to: [860, 20], pose: 'offer', move: 'walk', dur: 900 }] }, kaelen: { looks: 'zephyr', keys: [{ at: 1300, pose: 'idle_breathe', dur: 500 }] } }, { cues: [{ at: 200, sfx: 'gale', gain: 0.5, vfx: { type: 'windring', at: 'zephyr.feet', dur: 800, amount: 0.7 } }, { at: 1900, sfx: 'coins', gain: 0.6 }] }),
      L('94.3', 'smirk', 'offer', 'And since we\'re both here anyway, will you keep your promise about those arrows, my friend?', 'Holding out a bundle of silver-steel like a bouquet.', { look: 'over', to: 'kaelen' }),
      L('94.4', 'cold', 'idle_breathe', 'This silver you brought is too light. When a strong wind crosses the arena, it will drift.', 'He has stopped being suspicious and started being a smith.', { look: 'bust', cues: [{ at: 200, sfx: 'ignite', gain: 0.6 }] }),
      L('94.5', 'warm', 'idle_breathe', 'I\'ll cut a spiral into every head. Instead of fighting the wind, the arrow will use the storm itself to go faster.', 'Happiness, the quiet kind.', { insert: { id: 'forging', strikes: [900, 1900, 2900, 3900, 4900], who: 'kaelen' }, cues: [{ at: 900, sfx: 'anvil' }, { at: 1900, sfx: 'anvil' }, { at: 2900, sfx: 'anvil' }, { at: 3900, sfx: 'anvil' }, { at: 4900, sfx: ['anvil', 'glint'] }] }),
      L('94.6', 'shock', 'offer', 'A groove that spins in the wind... not even the master smiths of the Wind Palace ever thought of this. Who taught you, Kaelen?', 'Turning it on a fingertip. All the acting has fallen off him.', { look: 'two', to: 'kaelen', cues: [{ at: 600, sfx: 'glint', vfx: { type: 'windring', at: 'zephyr.hand', dur: 3200, amount: 0.4 } }] }),
      L('94.7', 'sad', 'idle_breathe', 'An old lion who chose a hammer over a sword.', 'Very quiet. He does not look up from the fire.', { look: 'bust', to: 'zephyr', rest: { score: 'farewell' }, ms: 7200, cues: [{ at: 4600, sfx: 'crackle', gain: 0.5 }] }),
    ]),
  ],
};
