import type { Episode, PropId } from '../../types/episode';
import { bout } from '../bout';
import { power, teller } from '../tell';
import { CAST2 } from './cast';
import { MOON, NOON } from './kit';
import { TEXT } from './script';

const { line: L, act: A, see: I, run: R, now: N, scene, words: W } = teller('a2e8', TEXT, CAST2);
const K: PropId[] = ['wristRibbon', 'bagaBack', 'hiltRing']; const ARMED: PropId[] = ['wristRibbon', 'baga', 'hiltRing']; const T: PropId[] = ['chakram', 'uncloaked']; const Z: PropId[] = ['bowBack'];

/** Under two moons: she is not trying to hurt him. She is trying to teach him to be missed. */
const spar = bout('Kaelen and Tala, the bridge', { who: 'kaelen', props: ARMED, rim: MOON, trail: 'eclipse', reach: 330 }, { who: 'tala', props: T, rim: '#ff9a6a', trail: 'solar', reach: 235 }, { x: [440, 1130], stage: { ambience: 'river', light: { rim: MOON, side: -1, brightness: 1 } } });

export const episode8: Episode = {
  id: 'arc2-ep8', number: 8,
  title: { tl: 'Ang Pugon at ang Perlas', en: 'The Furnace and the Pearl' },
  synopsis: {
    tl: 'Isang prinsesang dumating sa gitna ng hamog, isang hakbang na walang tunog, at isang itim na pintong may anim na selyo.',
    en: 'A princess who comes with the mist, a step that makes no sound, and a black door with six seals.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 9', en: 'To be continued in Episode 9:' }, tl: 'Ang Unang Duelo sa Ulap', en: 'The First Duel in the Clouds', baybayin: 'ᜇᜓᜁᜎᜓ' },
  scenes: [
    // ------------------------------------------------------------------ pp. 95-97: the guest in the mist
    scene({
      id: 'panauhin', title: { tl: 'Ang Panauhin sa Hamog', en: 'The Guest in the Mist' }, card: { kicker: { tl: 'Ikasampung Kabanata', en: 'Chapter Ten' }, tl: 'Ang Unang Gabi', en: 'The First Night', baybayin: 'ᜄᜊᜒ' },
      backdrop: { id: 'tala_forge_quarters', night: true, things: [{ kind: 'hammock', at: [1225, 330] }, { kind: 'bed', at: [330, 330] }] }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: '#ff9a4a', side: -1, brightness: 0.92 }, score: 'water', env: 'forge',
      stand: { kaelen: { at: [560, 20], props: K, looks: [1600, 0] as never }, zephyr: { at: [1680, 300], y: 742, props: Z, pose: 'lounge', face: 'closed' } },
    }, [
      L('95.1', 'neutral', 'idle_breathe', 'The first night in Alapaap, where shadows move behind the light.', 'Low, as if somebody might hear.', { look: 'wide', cues: [{ at: 600, sfx: 'hum', gain: 0.4 }] }),
      A(3200, 'kaelen', 'waist', 'medium_two_shot', { kaelen: { turn: 0.7, keys: [{ at: 1300, expression: 'cold', pose: 'stance_low_guard', dur: 500 }] } }, { cues: [{ at: 300, sfx: 'frost', gain: 0.6, vfx: { type: 'frostMist', at: [1050, 838], dur: 3000, amount: 1.4 } }, { at: 1200, sfx: 'door', gain: 0.5 }] }),
      A(4000, ['kaelen', 'mayari'], 'full', 'wide_establishing', { mayari: { at: [1420, 60], props: ['tide'], turn: -0.8, keys: [{ at: 200, to: [960, 40], pose: 'walk_stride', move: 'walk', dur: 3200, ease: 'linear' }, { at: 3400, pose: 'idle_breathe', dur: 400 }] }, kaelen: { looks: 'mayari', keys: [{ at: 1800, expression: 'shock', pose: 'idle_breathe', dur: 500 }] } }, { cues: [{ at: 0, sfx: 'choir', gain: 0.3, vfx: [{ type: 'frostMist', at: [1100, 838], dur: 4000, amount: 1 }, { type: 'ripple', at: 'mayari.feet', dur: 3600, amount: 1 }] }] }),
      L('95.2', 'shock', 'idle_breathe', 'Princess Mayari...?! What is the heir of the Water Realm doing on Smiths\' Row at this hour of the night?', 'Startled into politeness.', { look: 'two', to: 'mayari' }),
      L('95.3', 'neutral', 'reach', 'I have hung a curtain of mist around the door, so that no one outside can hear us, Master Kaelen.', 'As if telling him the weather.', { look: 'bust', to: 'kaelen', power: 'water' }),
      L('95.4', 'cold', 'idle_breathe', 'I have not come because of Princess Tala... but because of General Dakila\'s gold ring, which you are hiding.', 'Every bit of the gentle smile gone.', { look: 'over', to: 'kaelen' }),
      L('96.1', 'shock', 'stance_low_guard', 'How do you know about my father\'s ring?', 'Dangerous. That word is still raw.', { look: 'over', to: 'mayari' }),
      L('96.2', 'neutral', 'idle_breathe', 'Because for ten years, General Dakila was the one who secretly sent my mother word of what the Pale Scales were doing in the west.', 'Giving him a fact, and watching where it lands.', { look: 'two' }),
      L('96.3', 'sad', 'idle_breathe', 'Before my father died beneath Bantay-Bato... he told me to find the princess of the Water Realm. He said you hold the next truth.', 'It costs him to say "died".', { look: 'bust' }),
      L('96.4', 'shock', 'clutch', '...General Dakila is dead? Then the hand behind the Order has begun to move.', 'The first thing tonight she did not know.', { look: 'bust', cues: [{ at: 300, sfx: 'heartbeat', gain: 0.6 }] }),
      L('96.5', 'cold', 'idle_breathe', 'Listen to me, Kaelen. I know who you are, and I know what woke beneath Bantay-Bato. But I cannot tell you everything up here.', 'Low and quick.', { look: 'over' }),
      L('96.6', 'cold', 'point', 'On the deepest floor of the Old Library is the Chamber of the First Covenant. Only the blood of the sixth line can open its door.', 'A ripple runs from her foot, straight down.', { look: 'high', cues: [{ at: 900, sfx: 'drip', vfx: [{ type: 'ripple', at: 'mayari.feet', dur: 3000, amount: 1.6 }, { type: 'mandala', at: 'mayari.feet', kingdom: 'water', dur: 3600, amount: 0.8 }] }] }),
      A(2300, ['kaelen', 'mayari'], 'full', 'medium_two_shot', { kaelen: { looks: 'mayari', keys: [{ at: 100, to: [710, 20], pose: 'walk_stride', move: 'walk', dur: 1200 }, { at: 1300, pose: 'offer', dur: 500 }] }, mayari: { looks: 'kaelen' } }),
      L('97.1', 'angry', 'offer', 'Before the old library, there is something I must know, Princess Mayari. Captain Vane and Lieutenant Soren took my sister, Lira. Do your spies know where they take the ones they call Soul-Singers?', 'Holding up the green ribbon. All the armor is off.', { look: 'bust', to: 'mayari' }),
      L('97.2', 'sad', 'idle_breathe', 'Soul-Singers are taken to the Crucible Fortress in the Earth Realm... but their ship must first put in at a secret harbor in the Eastern Sea, within five days.', 'A heartbeat too long before she answers.', { look: 'bust', to: 'kaelen' }),
      L('97.3', 'neutral', 'offer', 'I will come back tomorrow, after the first day of the tournament, to collect this fitting of my staff. And to give you the map of the Order\'s harbor.', 'An excuse, laid neatly on the anvil.', { look: 'two', cues: [{ at: 900, sfx: 'coins', gain: 0.5 }] }),
      L('97.4', 'smirk', 'idle_breathe', 'Until then, Kaelen. And do tell the archer pretending to sleep up there to mind his breathing.', 'She does not even look up.', { look: 'wide', to: 'kaelen' }),
      A(4000, ['mayari', 'kaelen'], 'full', 'wide_establishing', { mayari: { turn: 0.8, keys: [{ at: 100, to: [2100, 80], pose: 'walk_stride', move: 'walk', dur: 3700, ease: 'linear' }], leaves: true }, kaelen: { looks: [2100, 0] } }, { cues: [{ at: 0, sfx: 'frost', gain: 0.4, vfx: { type: 'frostMist', at: [1300, 838], dur: 4000, amount: 1 } }] }),
      A(2300, ['zephyr', 'kaelen'], 'full', 'medium_two_shot', { zephyr: { looks: 'kaelen', keys: [{ at: 200, pose: 'midair_acrobatic', y: 850, leap: 120, dur: 560, move: 'hop', expression: 'shock' }, { at: 800, to: [1040, 40], pose: 'idle_breathe', move: 'walk', dur: 1100 }] }, kaelen: { looks: 'zephyr', keys: [{ at: 300, pose: 'idle_breathe', dur: 500 }] } }, { cues: [{ at: 760, sfx: 'step', vfx: { type: 'dust', at: 'zephyr.feet', amount: 0.6 } }] }),
      L('97.5', 'shock', 'point', 'She felt me hiding up there... and your secret goes deeper than the sea, smith! "Blood of the sixth line"?! It isn\'t just steel you\'re hiding!', 'A low whistle, and then all of it at once.', { look: 'over', to: 'kaelen' }),
      L('98.1', 'cold', 'idle_breathe', 'You have heard what you should not have, Zephyr. Will you sell me to the Council for the reward?', 'Quiet. He has to know now.', { look: 'low', to: 'zephyr' }),
      L('98.2', 'smirk', 'clutch', 'Sell you? My friend, if the Council ever learns who I am, we\'ll lose our heads side by side in the plaza! We are both hunted by our own pasts.', 'Laughing, a thumb against his own chest, and none of it is a joke.', { look: 'bust', to: 'kaelen' }),
      L('98.3', 'cold', 'idle_breathe', 'I have half an hour before I meet Tala... and I noticed that Princess Mayari did not walk back toward the Spire of Water.', 'He was watching her feet.', { look: 'two' }),
      L('98.4', 'smirk', 'point', 'You saw it too? She went down toward the drains of the old harbor!', 'A boy offered an adventure.', { look: 'over' }),
    ]),
    // ------------------------------------------------------------------ pp. 98-99: the pearl
    scene({
      id: 'bubong', title: { tl: 'Sa Ibabaw ng mga Bubong', en: 'Over the Rooftops' }, backdrop: { id: 'five_crowns_colosseum', rampart: true, night: true }, ambience: 'sky', ambient: ['motes'], light: { rim: MOON, side: -1, brightness: 0.86 }, grade: 'cold', score: 'pale', cold: true, wind: 0.0012,
      stand: { kaelen: { at: [420, 0], props: K }, zephyr: { at: [120, 40], props: Z } },
    }, [
      A(4600, ['kaelen', 'zephyr'], 'full', 'medium_two_shot', { kaelen: { at: [120, 0], turn: 0.8, keys: [{ at: 0, to: [980, 0], pose: 'dash_lean_blur', move: 'dash', dur: 4000, ease: 'linear' }, { at: 4000, pose: 'crouch', dur: 300 }] }, zephyr: { at: [-200, 40], turn: 0.8, keys: [{ at: 0, to: [640, 40], pose: 'dash_lean_blur', move: 'dash', dur: 4100, ease: 'linear' }, { at: 4100, pose: 'crouch', dur: 300 }] } }, { to: { on: ['kaelen', 'zephyr'], size: 'full' }, cues: [{ at: 600, vfx: { type: 'shadowSparks', at: 'kaelen.feet', amount: 0.8 } }, { at: 1800, vfx: { type: 'shadowSparks', at: 'kaelen.feet', amount: 0.8 } }] }),
      L('98.5', 'shock', 'crouch', 'His boots make no sound at all on the roof... he is quieter than I am!', 'Professional jealousy.'),
      L('98.6', 'cold', 'crouch', 'Look down there... she\'s talking to someone in the dark.', 'Barely moving his lips. Clear, not whispered.', { look: 'two', to: 'zephyr' }),
    ]),
    scene({
      id: 'perlas', title: { tl: 'Ang Perlas', en: 'The Pearl' }, backdrop: { id: 'moon_cistern_sanctuary', night: true }, ambience: 'cistern', ambient: ['motes'], light: { rim: '#8fc4ff', side: -1, brightness: 0.9 }, score: 'eclipse', env: 'cavern', view: 20,
      stand: { mayari: { at: [560, 0], props: ['tide'], looks: 'assassin' }, assassin: { at: [1040, 40], pose: 'kneel', looks: 'mayari' } },
    }, [
      A(3600, 'mayari', 'waist', 'medium_two_shot', { mayari: { looks: 'assassin', keys: [{ at: 400, pose: 'reachUp', dur: 700 }, { at: 1700, pose: 'offer', dur: 700, expression: 'cold' }] }, assassin: { looks: 'mayari' } }, { cues: [{ at: 1500, sfx: 'glint', vfx: { type: 'flare', at: 'mayari.hand', dur: 2000, amount: 0.3, color: '120,180,255' } }, { at: 2700, sfx: 'hum', vfx: { type: 'flare', at: 'mayari.hand', dur: 900, amount: 0.4, color: '255,60,80' } }] }),
      L('99.1', 'cold', 'offer', 'Give this pearl to my mother, Queen Amihan. Tell her that the last son of Karimlan is here in Alapaap, and that the Sixth Stone lives.', 'A general\'s voice. Nobody up there has heard it before.', { look: 'low', to: 'assassin' }),
      L('99.2', 'cold', 'kneel', 'It shall be done, Your Highness. When the chaos begins on the last day of the tournament, our ships will be waiting beneath the sea.', 'Wet, flat, obedient.', { look: 'over', to: 'mayari' }),
      A(3400, ['assassin', 'mayari'], 'full', 'high_angle_overlook', { assassin: { turn: 0.8, keys: [{ at: 200, pose: 'idle_breathe', dur: 400 }, { at: 800, to: [1900, 60], pose: 'dive', leap: 200, dur: 1500, move: 'hop' }], leaves: true }, mayari: { looks: [1900, 0] } }, { cues: [{ at: 1700, sfx: 'splash', vfx: { type: 'splash', at: [1700, 838], amount: 1.4 } }] }),
    ]),
    scene({
      id: 'bubong-2', title: { tl: 'Dalawang Saksi', en: 'Two Witnesses' }, backdrop: { id: 'five_crowns_colosseum', rampart: true, night: true }, ambience: 'sky', light: { rim: MOON, side: -1, brightness: 0.84 }, grade: 'cold', cold: true, wind: 0.0012,
      stand: { kaelen: { at: [930, 0], props: K, pose: 'crouch', face: 'angry' }, zephyr: { at: [620, 40], props: Z, pose: 'crouch', face: 'shock' } },
    }, [
      L('99.3', 'shock', 'crouch', 'The Sunken Court. The assassins from the bottom of the sea! That sweet little princess is playing us all!', 'Horrified, under his breath.', { look: 'two', to: 'kaelen' }),
      L('99.4', 'cold', 'crouch', 'Don\'t move. We still need her, to open the old library and to find Lira.', 'Jaw tight. He has decided to swallow it.', { look: 'bust' }),
    ]),
    // ------------------------------------------------------------------ pp. 100-104: the bridge at midnight
    scene({
      id: 'hatinggabi', title: { tl: 'Ang Lumang Tulay', en: 'The Old Bridge' }, card: { kicker: { tl: 'Ikalabing-Isang Kabanata', en: 'Chapter Eleven' }, tl: 'Hakbang-Eklipse', en: 'Eclipse Step', baybayin: 'ᜑᜃ᜔ᜊᜅ᜔' },
      backdrop: { id: 'coral_bridge_and_pasig_ulap', night: true }, ambience: 'river', ambient: ['motes'], light: { rim: MOON, side: -1, brightness: 0.96 }, score: 'earth',
      stand: { kaelen: { at: [440, 0], props: K, looks: 'tala' }, tala: { at: [1130, 0], props: T, face: 'cold', looks: 'kaelen' } },
    }, [
      L('100.1', 'cold', 'idle_breathe', 'You\'re five minutes late, Kaelen. Did anyone follow you?', 'Annoyed, because she was worried.', { look: 'bust' }),
      L('100.2', 'cold', 'idle_breathe', 'No one. But I learned a great deal tonight. Such as Princess Mayari\'s secret talk with men of the Sunken Court.', 'Straight to it.', { look: 'two' }),
      L('100.3', 'angry', 'stance_low_guard', 'The Sunken Court?! Then the Water Realm is laying a trap at the Gathering! All the more reason to hurry your training!', 'Ruby eyes catching fire.', { look: 'low', power: 'fire' }),
      A(3000, 'kaelen', 'waist', 'medium_two_shot', { kaelen: { props: ARMED, looks: 'tala', keys: [{ at: 200, pose: 'reachUp', dur: 500 }, { at: 1000, pose: 'stance_low_guard', dur: 700, expression: 'cold' }] } }, { cues: [{ at: 900, sfx: ['slash', 'hum'], vfx: { type: 'shadowSparks', at: 'kaelen.tip', amount: 1 } }] }),
      L('100.4', 'sad', 'idle_breathe', 'Every time I use the full strength of the Stone of Karimlan, it erases a memory from my mind, Tala. How do I use this blade tomorrow without losing myself?', 'The fear he has told nobody else.', { look: 'bust', to: 'tala' }),
      R(spar.wrap([
        ...spar.round([['R', 'over', 'block']], { line: W('100.5', 'Don\'t draw on the stone in your chest, Kaelen! Use the weight your sword has swallowed to quicken your feet!', 'Shouted across crossed steel.', 900), cues: [{ at: 1060, vfx: { type: 'drain', at: 'kaelen.tip', dur: 3200, amount: 1.1 } }] }),
        ...spar.round([['R', 'across', 'block'], ['R', 'over', 'block'], ['R', 'low', 'hop'], ['R', 'leap', 'block']], { cues: [{ at: 1100, sfx: 'hum', vfx: { type: 'drain', at: 'kaelen.tip', dur: 3600, amount: 1 } }] }),
        ...spar.face({ on: 'R', R: { pose: 'stance_low_guard', expression: 'smirk' }, line: W('101.2', 'That\'s it! Let the steel of your sword carry the weight. Not your heart!', 'Delighted, breathing hard.') }),
        ...spar.round([['R', 'across', 'slip'], ['R', 'over', 'slip'], ['L', 'across', 'block']], { cues: [{ at: 600, sfx: 'heartbeat' }, { at: 900, sfx: 'gravity', vfx: [{ type: 'gravity', at: 'kaelen.feet', dur: 1400, amount: 0.8 }, { type: 'shadowSparks', at: 'kaelen.chest', amount: 1.6 }] }] }),
        // One blink. No sound at all.
        ...spar.face({ ms: 5200, on: 'R', stage: { ambience: 'silence', score: null, drain: 0.5 }, R: { pose: 'stance_low_guard', expression: 'shock' }, cues: [{ at: 300, sfx: 'freeze', vfx: { type: 'shadowSparks', at: [900, 560], amount: 2 } }, { at: 2600, sfx: 'glint' }] }),
      ])),
      N('kaelen', { at: [560, 10], props: ARMED, face: 'cold' }), N('tala', { at: [1000, 0], face: 'shock' }),
      L('101.3', 'shock', 'idle_breathe', 'No sound, and no trace of magic... anyone watching would think your body is simply that fast!', 'She has never been missed by that much.', { look: 'two' }),
      L('101.4', 'warm', 'idle_breathe', 'And I didn\'t lose a single memory. I\'m calling it the Eclipse Step.', 'Wonder. A small, whole smile.', { look: 'bust', to: 'tala', cues: power('kaelen', 'eclipse', 700, 3000) }),
      A(3400, ['kaelen', 'tala'], 'full', 'medium_two_shot', { kaelen: { props: K, looks: 'tala', keys: [{ at: 200, to: [640, 60], pose: 'walk_stride', move: 'walk', dur: 1000 }, { at: 1400, pose: 'sit', dur: 900 }] }, tala: { looks: 'kaelen', keys: [{ at: 200, to: [960, 60], pose: 'walk_stride', move: 'walk', dur: 800 }, { at: 1500, pose: 'heels', dur: 900, expression: 'warm' }] } }, { score: 'hearth' }),
      L('102.1', 'warm', 'heelsOffer', 'Drink first. You learn fast, for someone who only just picked up an art like this.', 'Handing him the flask without looking at him.', { look: 'two' }),
      L('102.2', 'warm', 'sit', 'I have a good teacher. Even if she has a bit of a temper.', 'Entirely innocent face.', { look: 'bust', to: 'tala' }),
      L('102.3', 'smirk', 'heels', 'Hmp. Maybe you\'ve forgotten that I can still drop you into the clouds, smith.', 'Her ears are red.', { look: 'bust', to: 'kaelen' }),
      L('102.4', 'sad', 'heels', 'About what you told me of Brother Dayaw... I tried to talk to him at dinner. He ate nothing. And his hand never left his neck.', 'The warmth goes out of it, slowly.', { look: 'two' }),
      L('102.5', 'cold', 'heels', 'And I saw a dried leaf from the Verdant Wilds on the floor of his room. A poison plant, used only by the druids of the east, to control the minds of beasts.', 'Putting it together aloud, and hating it.', { look: 'over' }),
      L('102.6', 'cold', 'sit', 'The dark thorn in your brother\'s neck... and Mayari\'s secret talk with the Sunken Court. Somebody is using Prince Dayaw to start a war between the kingdoms!', 'The last rivet goes in.', { look: 'bust', to: 'tala' }),
      A(3000, ['kaelen', 'tala'], 'full', 'high_angle_overlook', { kaelen: { looks: 'tala', keys: [{ at: 900, pose: 'clutch', expression: 'pain', dur: 250 }] }, tala: { looks: 'kaelen', keys: [{ at: 900, pose: 'heels', expression: 'pain', dur: 250 }] } }, { cues: [{ at: 700, sfx: ['toll', 'gravity'], shake: 'heavy', vfx: { type: 'ring', at: [800, 838], amount: 2, color: '200,160,255' } }] }),
      L('102.7', 'pain', 'clutch', 'Argh—?!', 'Both at once, as if struck.', { look: 'two', tl: 'Argh?!' }),
    ]),
    // ------------------------------------------------------------------ p. 103: what all of them dream
    scene({
      id: 'pangitain', title: { tl: 'Ang Pangitain', en: 'The Vision' }, backdrop: { id: 'mythic_first_age_vision' }, ambience: 'memory', grade: 'gold', light: { rim: '#c9a0ff', side: 1, brightness: 0.95 }, score: 'eclipse', cold: true, stand: {},
    }, [
      I({ id: 'mural', sixth: true }, 4200, [{ at: 0, flash: 'white', sfx: 'choir' }, { at: 1900, sfx: 'toll' }]),
      L('103.1', 'neutral', 'idle_breathe', 'When the six bloods collide above the clouds... the Tomb of the First King shall open...', 'Not a person. A place, speaking.', { look: 'wide', cues: [{ at: 0, sfx: 'rumble', shake: 'light' }, { at: 2200, sfx: 'roar', gain: 0.5 }] }),
      I({ id: 'strips', faces: ['mayari', 'zephyr', 'dayaw'] }, 2600, [{ at: 100, sfx: 'heartbeat' }, { at: 1300, sfx: 'heartbeat' }]),
    ]),
    scene({
      id: 'gising', title: { tl: 'Mga Nagising', en: 'The Ones Who Woke' }, backdrop: { id: 'moon_cistern_sanctuary', night: true }, ambience: 'cistern', light: { rim: '#8fc4ff', side: -1, brightness: 0.86 }, cold: true, env: 'cavern', stand: { mayari: { at: [800, 0], props: ['tide'], face: 'shock' } },
    }, [
      L('103.2', 'shock', 'clutch', 'That dream of the black tower again...!', 'Woken, one hand at her throat.', { look: 'bust', rest: { backdrop: { id: 'moon_cistern_sanctuary' } } }),
    ]),
    scene({
      id: 'gising-2', title: { tl: 'Mga Nagising', en: 'The Ones Who Woke' }, backdrop: { id: 'tala_forge_quarters', night: true, things: [{ kind: 'hammock', at: [905, 150] }] }, ambience: 'forge', light: { rim: '#ff9a4a', side: -1, brightness: 0.86 }, cold: true, env: 'forge', stand: { zephyr: { at: [700, 0], props: Z, face: 'shock' } },
    }, [
      L('103.3', 'shock', 'clutch', 'Why does that vision always come when we heirs are close to one another?!', 'All the laziness burnt off him.', { look: 'bust' }),
    ]),
    scene({
      id: 'tulay-2', title: { tl: 'Ang Lumang Tulay', en: 'The Old Bridge' }, backdrop: { id: 'coral_bridge_and_pasig_ulap', night: true }, ambience: 'river', ambient: ['motes'], light: { rim: MOON, side: -1, brightness: 0.94 }, score: 'dread', cold: true,
      stand: { kaelen: { at: [680, 40], props: K, face: 'shock', looks: 'tala' }, tala: { at: [930, 40], props: T, face: 'pain', looks: 'kaelen' } },
    }, [
      L('103.4', 'shock', 'reach', 'Tala! Did you see it too?! The black tower beneath the roots, and the great dragon?!', 'Catching her by the shoulders.', { look: 'two' }),
      L('103.5', 'shock', 'idle_breathe', 'Yes... ever since I came to Alapaap last year, all of us of royal blood have dreamed of that tower. But never this clearly. Not until I was with you!', 'Breathless, holding his arm to stay upright.', { look: 'over' }),
      L('104.1', 'cold', 'point', 'The black tower we saw... it isn\'t only a dream, Tala. The stone in my chest can feel it. That place is right underneath Alapaap!', 'Staring down over the parapet.', { look: 'low', cues: [{ at: 500, sfx: 'heartbeat' }] }),
      L('104.2', 'cold', 'idle_breathe', 'We have half an hour before the library guard changes. Let us find the door Mayari told you about, on the deepest floor.', 'Already moving.', { look: 'two' }),
    ]),
    // ------------------------------------------------------------------ pp. 104-105: the black door
    scene({
      id: 'ugat-aklatan', title: { tl: 'Ang Ugat-Aklatan', en: 'The Root-Library' }, card: { kicker: { tl: 'Sa Ilalim ng Alapaap', en: 'Beneath Alapaap' }, tl: 'Ang Itim na Pinto', en: 'The Black Door', baybayin: 'ᜉᜒᜈ᜔ᜆᜓ' },
      backdrop: { id: 'purge_catacombs', marble: true, things: [{ kind: 'ringDoor', at: [1150, 420] }] }, ambience: 'cavern', ambient: ['motes'], light: { rim: '#ff8a5a', side: -1, brightness: 0.86 }, score: 'eclipse', env: 'cavern', cold: true,
      stand: { kaelen: { at: [700, 40], props: K }, tala: { at: [430, 20], props: [...T, 'flame'] } },
    }, [
      L('104.3', 'neutral', 'idle_breathe', 'The Root-Library of Alapaap, where the writings forbidden by the Council are hidden.', 'Dust and cold.', { look: 'wide' }),
      L('104.4', 'cold', 'idle_breathe', 'This is the end of the stairs. There\'s no keyhole in this door. Only a round carving at its center.', 'Her little flame leans toward the door by itself.', { look: 'two' }),
      L('104.5', 'shock', 'idle_breathe', 'The shape in the middle of the door... it is exactly the same as the scar on my left arm.', 'Slowly, turning his own wrist to the light.', { look: 'bust', cues: [{ at: 600, sfx: 'hum', gain: 0.6 }] }),
      I({ id: 'brand' }, 2800, [{ at: 400, sfx: 'heartbeat' }, { at: 1500, sfx: 'hum' }]),
      A(5000, ['kaelen', 'tala'], 'wide', 'low_angle_hero', { kaelen: { props: ['wristRibbon', 'bagaBack', 'hiltRing', 'brandLit'], looks: [1150, 420], keys: [{ at: 100, to: [900, 200], pose: 'walk_stride', move: 'walk', dur: 1500 }, { at: 1700, pose: 'reach', dur: 700 }] }, tala: { looks: [1150, 420], keys: [{ at: 300, to: [620, 110], pose: 'walk_stride', move: 'walk', dur: 1400 }, { at: 2500, expression: 'shock', dur: 200 }] } }, { backdrop: { things: [{ kind: 'ringDoor', at: [1150, 420], lit: 5 }] }, cues: [{ at: 0, vfx: { type: 'goldSparks', at: 'kaelen.hand', amount: 0.4 } }, { at: 2100, sfx: ['toll', 'rumble', 'choir'], shake: 'heavy', vfx: [{ type: 'mandala', at: [1150, 838, 300], kingdom: 'eclipse', dur: 2900, amount: 1.4 }, { type: 'goldSparks', at: 'kaelen.hand', amount: 1.4 }] }] }),
      L('105.1', 'shock', 'point', 'Five rings opened for your brand, Kaelen. But look at the innermost one! It is sealed by the magic of the Water Realm!', 'Amazed, then dismayed, inside one breath.', { look: 'two', rest: { backdrop: { things: [{ kind: 'ringDoor', at: [1150, 420], lit: 5 }] } } }),
      L('105.2', 'cold', 'idle_breathe', '"The truth of the Night is guarded by the Wave. No memory shall open without the leave of the Ocean."', 'Reading letters older than her own crown.', { look: 'face', rest: { backdrop: { things: [{ kind: 'ringDoor', at: [1150, 420], lit: 5 }] } } }),
      L('105.3', 'cold', 'idle_breathe', 'So that is why Princess Mayari said she holds the next truth! We need her seal of water to open this door completely!', 'Everything Daki said falls into place.', { look: 'low', rest: { backdrop: { things: [{ kind: 'ringDoor', at: [1150, 420], lit: 5 }] } } }),
      L('105.4', 'cold', 'idle_breathe', 'I felt the old seal move, down on the seventh floor! Send down the stone guards!', 'Far above, echoing down the well.', { look: 'wide', cues: [{ at: 0, sfx: ['bell', 'step'] }, { at: 1500, sfx: 'rumble', shake: 'light' }, { at: 2700, sfx: 'step' }] }),
      A(1900, 'kaelen', 'waist', 'medium_two_shot', { kaelen: { props: K, looks: 'tala', keys: [{ at: 100, pose: 'clutch', dur: 300 }] }, tala: { looks: 'kaelen' } }, { cues: [{ at: 300, sfx: 'quench', gain: 0.6 }] }),
      L('105.5', 'cold', 'point', 'Into this air shaft! We must be back in our rooms before dawn. The tournament opens this morning!', 'Pulling him by the sleeve.', { look: 'two' }),
      A(3000, ['kaelen', 'tala'], 'wide', 'wide_establishing', { tala: { turn: -0.8, keys: [{ at: 0, to: [-700, 60], pose: 'dash_lean_blur', move: 'dash', dur: 2100, ease: 'linear' }], leaves: true }, kaelen: { turn: -0.8, keys: [{ at: 300, to: [-700, 100], pose: 'dash_lean_blur', move: 'dash', dur: 2500, ease: 'linear' }], leaves: true } }, { cues: [{ at: 1500, sfx: 'step' }, { at: 2300, sfx: 'rumble', shake: 'light' }] }),
    ]),
    // ------------------------------------------------------------------ pp. 106-107: the Gathering
    scene({
      id: 'pagtitipon', title: { tl: 'Ang Pagtitipon', en: 'The Gathering' }, card: { kicker: { tl: 'Ang Limang-Taong Pagtitipon', en: 'The Five-Year Gathering' }, tl: 'Unang Laban', en: 'First Match', baybayin: 'ᜎᜊᜈ᜔' },
      backdrop: { id: 'five_crowns_colosseum' }, ambience: 'arena', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.05 }, score: 'rise', cold: true,
      stand: { kaelen: { at: [560, 0], props: K }, zephyr: { at: [860, 30], props: Z, face: 'smirk' } },
    }, [
      L('106.1', 'neutral', 'idle_breathe', 'The opening of the Five-Year Gathering, where the strength of a blade decides the fate of kingdoms!', 'A crowd of fifty thousand under every word.', { look: 'wide', cues: [{ at: 0, sfx: ['gong', 'crowd'] }, { at: 2600, sfx: 'crowd' }] }),
      L('106.2', 'smirk', 'reach', 'Look at all those people up there! If I win my first match with your arrows, Kaelen, I\'ll buy you the best wine in the North!', 'Bouncing on his heels.', { look: 'two' }),
      L('106.3', 'smirk', 'crossed', 'Just make sure you don\'t fall off the platform first, Zephyr.', 'Dry. This is friendship now.', { look: 'bust', to: 'zephyr' }),
      L('106.4', 'cold', 'idle_breathe', 'In front of these thousands of eyes... we have to find out who is holding Prince Dayaw\'s strings.', 'Looking up at the royal box.'),
    ]),
    scene({
      id: 'habagat', title: { tl: 'Isang Tira', en: 'One Shot' }, backdrop: { id: 'five_crowns_colosseum' }, ambience: 'arena', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.06 }, cold: true, view: -14,
      stand: { zephyr: { at: [330, 0], props: ['bow'], face: 'smirk', looks: 'harpy' }, harpy: { at: [1330, 0], props: ['barbedLance'], face: 'angry', looks: 'zephyr' } },
    }, [
      L('107.1', 'neutral', 'idle_breathe', 'First match of the Gathering! The official knight of the Wind Realm, Sir Habagat, against the scholar from the North, Zephyr!', 'A showman with lungs.', { look: 'wide', cues: [{ at: 0, sfx: 'gong' }] }),
      L('107.2', 'shout', 'command', 'A beggar archer against my Whirlwind?! Shoot a hundred arrows if you like. They will only fly back in your face!', 'Bellowed from inside a hurricane.', { look: 'low', to: 'zephyr', cues: [{ at: 0, sfx: 'gale', gain: 1, vfx: [{ type: 'windring', at: 'harpy.feet', dur: 7000, amount: 1.8 }, { type: 'windring', at: 'harpy.chest', dur: 7000, amount: 1.4 }, { type: 'gale', dur: 7000, amount: 1 }] }] }),
      L('107.3', 'smirk', 'aimDown', 'Let\'s see if your whirlwind can handle my friend the smith\'s steel!', 'Quiet, one eye closed. The clown has left the building.', { look: 'bust', to: 'harpy' }),
      A(2600, 'zephyr', 'waist', 'medium_two_shot', { zephyr: { props: ['bowDrawn'], pose: 'draw', looks: 'harpy', expression: 'cold', keys: [{ at: 2300, pose: 'loose', dur: 70, ease: 'strike' }] } }, { ambience: 'silence', score: null, combat: true, cues: [{ at: 200, sfx: 'bow', gain: 0.6 }, { at: 1200, sfx: 'heartbeat' }, { at: 2330, sfx: ['bow', 'whoosh'], shake: 'light', vfx: { type: 'windring', at: 'zephyr.hand', dur: 400, amount: 1 } }] }),
      A(2600, ['zephyr', 'harpy'], 'wide', 'wide_establishing', { zephyr: { props: ['bow'], pose: 'loose', looks: 'harpy' }, harpy: { looks: 'zephyr', pose: 'command', keys: [{ at: 520, expression: 'shock', dur: 100 }] } }, { combat: true, score: 'rise', cues: [{ at: 0, vfx: [{ type: 'windring', at: 'harpy.chest', dur: 1500, amount: 1.6 }, { type: 'bolt', at: [430, 470], to: [1240, 480], dur: 620 }] }, { at: 560, sfx: ['glint', 'gale'], shake: 'light', vfx: [{ type: 'windring', at: [900, 480], dur: 700, amount: 1 }, { type: 'windring', at: [1080, 480], dur: 700, amount: 1.2 }] }] }),
      L('107.4', 'shock', 'idle_breathe', 'W-What?! The arrow is using my own wind to go faster?!', 'One second of understanding.', { look: 'bust', to: 'zephyr' }),
      A(3400, 'harpy', 'full', 'medium_two_shot', { harpy: { looks: 'zephyr', expression: 'shock', keys: [{ at: 300, pose: 'recoil_skid', to: [2050, 40], leap: 120, expression: 'pain', dur: 1200, ease: 'out', move: 'hop' }, { at: 1500, pose: 'fallen', dur: 300 }] } }, { combat: true, cues: [{ at: 300, sfx: ['bigHit', 'clash'], flash: 'invert', hitStop: 120, shake: 'cataclysm', vfx: [{ type: 'ring', at: 'harpy.chest', amount: 1.8, color: '160,240,220' }, { type: 'debris', at: [1350, 838], amount: 1.2 }] }, { at: 1500, sfx: ['bigHit', 'crowd'], shake: 'heavy', vfx: { type: 'dust', at: 'harpy.feet', amount: 1.6 } }] }),
      N('harpy', { at: [2050, 40], pose: 'fallen', face: 'pain' }),
      L('107.5', 'shock', 'idle_breathe', 'Only one shot?! The winner... Zephyr!!', 'He forgets to be a professional.', { to: 'zephyr', cues: [{ at: 1200, sfx: 'crowd', gain: 1 }] }),
      L('108.1', 'warm', 'point', 'Don\'t clap for me. Clap for Princess Tala\'s smith, who made that arrow!', 'Goggles up, pointing down at the pit.', { look: 'low', cues: [{ at: 200, sfx: 'crowd', gain: 0.8 }] }),
    ]),
    // ------------------------------------------------------------------ pp. 108-110: the glove is thrown
    scene({
      id: 'kahon', title: { tl: 'Ang Kahon ng Limang Korona', en: 'The Box of the Five Crowns' }, backdrop: { id: 'five_crowns_colosseum', stands: true }, ambience: 'arena', light: { rim: NOON, side: 1, brightness: 1.02 }, score: 'dread',
      stand: { mayari: { at: [80, 130], props: ['tide'] }, bato: { at: [380, 60], face: 'warm', looks: 'tala' }, tala: { at: [760, 20], props: T, looks: 'bato' }, dayaw: { at: [1220, 30], props: ['lance'], face: 'angry', looks: 'tala' } },
    }, [
      L('108.2', 'warm', 'idle_breathe', 'What a remarkable groove in that steel! Princess Tala, where did you find that smith? He balances weight better than the masters of the Earth Realm!', 'One maker, thrilled by another.', { look: 'two', to: 'tala' }),
      L('108.3', 'smirk', 'crossed', 'I did tell you. I did not bring him here for nothing.', 'Trying very hard not to look proud.', { look: 'bust', to: 'bato' }),
      A(1700, 'dayaw', 'waist', 'low_angle_hero', { dayaw: { looks: 'tala', keys: [{ at: 300, pose: 'slamDown', dur: 110, ease: 'strike', expression: 'shout' }] }, tala: { looks: 'dayaw' }, bato: { looks: 'dayaw' }, mayari: { looks: 'dayaw' } }, { cues: [{ at: 400, sfx: ['clash', 'glass'], shake: 'heavy', vfx: { type: 'sparks', at: [1100, 640], amount: 1 } }] }),
      L('108.4', 'angry', 'idle_breathe', 'One lucky shot with weak steel! It shames the name of House Solis that my sister is so proud of a Flameless!', 'His hand has gone to his neck.', { look: 'low', to: 'tala' }),
      L('108.5', 'shout', 'command', 'High Chancellor Alonzo! As First Prince of the Fire Realm, I challenge my sister\'s slave to a Duel of the Smith\'s Honor!', 'Fire carries it to every seat.', { look: 'low', to: 'tala', power: 'fire', cues: [{ at: 3000, sfx: 'crowd', gain: 0.9 }] }),
      L('108.6', 'shock', 'idle_breathe', 'Brother, have you gone mad?! He\'s only a smith. He is not on the list of warriors!', 'On her feet.', { look: 'over', to: 'dayaw' }),
      L('109.1', 'smirk', 'point', 'By the ancient law of the Gathering, when a noble doubts another contestant\'s smith, he may test that steel in the arena, against his own armorer!', 'He has been saving this.', { look: 'two', to: 'tala' }),
      L('109.2', 'smirk', 'idle_breathe', 'If your smith refuses, Tala, it means his steel is a fraud. And you yourself will be struck from the lists, and sent home to the Capital!', 'The door closing.', { look: 'bust', to: 'tala' }),
      L('109.3', 'angry', 'idle_breathe', 'This is his trap! If I am sent away, Kaelen loses my protection, and we will never open the old library...', 'Hands white on the rail.'),
      L('109.4', 'cold', 'idle_breathe', 'And if Kaelen does fight, and is forced to use the magic of Karimlan before fifty thousand people, the Council seizes him on the spot. A clever snare.', 'Admiring it the way one admires a snake.', { look: 'bust', to: 'tala' }),
    ]),
    scene({
      id: 'hamon', title: { tl: 'Ang Hamon', en: 'The Challenge' }, backdrop: { id: 'five_crowns_colosseum' }, ambience: 'arena', ambient: ['motes', 'embers'], light: { rim: NOON, side: 1, brightness: 1.05 }, score: 'battle', cold: true, view: 14,
      stand: { champion: { at: [1290, 0], props: ['warHammer'], face: 'angry', looks: 'kaelen' }, kaelen: { at: [-150, 0], props: K, face: 'cold' } },
    }, [
      L('109.5', 'shout', 'command', 'Come down here, boy! Let\'s see how strong a Flameless\'s steel really is!', 'A voice like a landslide.', { look: 'low', to: 'kaelen', power: 'fire' }),
      A(4600, 'kaelen', 'full', 'medium_two_shot', { kaelen: { looks: 'champion', keys: [{ at: 0, to: [330, 0], pose: 'walk_stride', move: 'walk', dur: 3900, ease: 'linear' }, { at: 4000, pose: 'idle_breathe', dur: 400 }] }, champion: { looks: 'kaelen' } }, { to: { on: 'kaelen', size: 'waist' }, cues: [{ at: 600, sfx: 'step' }, { at: 1700, sfx: 'step' }, { at: 2800, sfx: 'step' }] }),
      L('109.6', 'cold', 'idle_breathe', 'Don\'t worry, Princess Tala. I won\'t let the steel I forged bring shame to your name.', 'Not loud. The whole arena goes quiet to hear it.', { look: 'bust', to: 'champion' }),
      L('110.1', 'smirk', 'loom', 'No breastplate, and no flame! One blow from me, and your sword shatters along with your bones!', 'Sincerely sorry for him.', { look: 'over', to: 'kaelen' }),
      A(3800, 'kaelen', 'waist', 'medium_two_shot', { kaelen: { props: ARMED, looks: 'champion', expression: 'cold', keys: [{ at: 200, pose: 'reachUp', dur: 700 }, { at: 1500, pose: 'idle_breathe', dur: 900 }] } }, { ambience: 'silence', cues: [{ at: 1200, sfx: ['slash', 'hum'], vfx: { type: 'flare', at: 'kaelen.tip', dur: 1500, amount: 0.25, color: '150,190,255' } }] }),
      I({ id: 'signet-ring' }, 2800, [{ at: 400, sfx: 'glint' }]),
      L('110.2', 'shock', 'idle_breathe', 'Wait... that gold ring tied to the grip of his sword... that is the lost seal of Lord-General Dakila!', 'From the box above, leaning out too far.', { look: 'high' }),
      L('110.3', 'warm', 'idle_breathe', 'Show them, Kaelen. Without opening the seal in your chest!', 'A prayer with its chin up.', { insert: { id: 'eyes', who: 'tala' } }),
      L('110.4', 'cold', 'stance_low_guard', 'Your fire already tried to break this blade in Bantay-Bato... let\'s see if the fire of Alapaap is any different!', 'Lowering into his father\'s stance.', { look: 'low', to: 'champion', cues: power('kaelen', 'eclipse', 1600, 4000) }),
    ]),
  ],
};
