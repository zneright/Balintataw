import type { Episode } from '../../types/episode';
import { bout } from '../bout';
import { power, teller } from '../tell';
import { CAST3 } from './cast';
import { ARMED, bird, BOW, EMERALD, garuda, K, LIT, M, ship, T, T2, VIOLET, Z } from './gear';
import { DAWN } from '../arc2/kit';
import { TEXT } from './script';
import { anoAngSasabihinKo } from './more';

const { line: L, act: A, run: R, now: N, scene, words: W, pages: P } = teller('a3e13', TEXT, CAST3);
const SNOW = '#dff4ff';

/** Practice, at full strength: the only kind these two know. */
const spar = bout('Kaelen and Tala, the snow court', { who: 'kaelen', props: ARMED, rim: '#9fc4ff', trail: 'eclipse', reach: 330 }, { who: 'tala', props: T2, rim: '#ff9a6a', trail: 'solar', reach: 235 }, { x: [440, 1150], stage: { ambience: 'sky', light: { rim: SNOW, side: 1, brightness: 1.02 } } });
const warden = bout('Tala vs. Warden Bakal', { who: 'tala', props: T2, rim: '#ff9a6a', trail: 'solar', reach: 235 }, { who: 'warden', props: ['blackPlate'], rim: '#c99aff', trail: 'fire', reach: 330 }, { x: [420, 1200], stage: { ambience: 'engine', light: { rim: '#ffb45a', side: 1, brightness: 1 } } });
const forge = bout('Kaelen vs. Warden Bakal', { who: 'kaelen', props: ARMED, rim: '#9fc4ff', trail: 'eclipse', reach: 330 }, { who: 'warden', props: ['blackPlate', 'overheated'], rim: '#ff8a5a', trail: 'fire', reach: 330 }, { x: [420, 1200], stage: { ambience: 'engine', light: { rim: '#ffb45a', side: -1, brightness: 1 } } });

export const episode13: Episode = {
  id: 'arc3-ep13', number: 13,
  title: { tl: 'Ang Pugad ng Garuda', en: 'The Garuda\'s Nest' },
  synopsis: {
    tl: 'Isang talim na dalawa ang may hawak, isang diyos ng bagyo na nakatanikala sa kirot, at isang lihim na dala ni Mayari hanggang sa tuktok ng bilangguan.',
    en: 'One blade held by two people, a storm god chained to its own pain, and a secret Mayari carries all the way to the top of the prison.',
  },
  endCard: { kicker: { tl: 'Sa susunod:', en: 'Next:' }, tl: 'Ang Salamin ng Kasinungalingan', en: 'The Mirror of Lies', baybayin: 'ᜐᜎᜋᜒᜈ᜔' },
  scenes: [
    // ------------------------------------------------------------------ pp. 181-182
    scene({
      id: 'tambalang-talim', title: { tl: 'Ang Tambalang-Talim', en: 'The Twin Blade' }, card: { kicker: { tl: 'Ikalabinsiyam na Kabanata', en: 'Chapter Nineteen' }, tl: 'Ang Pandayan ng Bagyo at Araw', en: 'The Forge of Storm and Sun', baybayin: 'ᜉᜈ᜔ᜇᜌᜈ᜔' },
      backdrop: { id: 'spire_glacier_causeway', clearAt: -9000 }, ambience: 'sky', ambient: ['motes'], light: { rim: SNOW, side: 1, brightness: 1.05 }, score: 'battle', cold: true,
      stand: { kaelen: { at: [560, 0], props: ARMED, face: 'cold' }, tala: { at: [980, 0], props: T2, face: 'smirk' } },
    }, [
      R(spar.wrap([
        ...spar.face({ ms: 4600 }),
        ...spar.round([['R', 'across', 'block'], ['L', 'over', 'slip'], ['R', 'low', 'hop'], ['L', 'across', 'back']]),
        ...spar.round([['R', 'over', 'block'], ['R', 'across', 'block', 'heavy']], { line: W('181.2', 'Don\'t swallow the whole flame, Kaelen! Let the embers run along the edge of your blade!', 'Teaching at the top of her voice, in the middle of a swing.', 500) }),
      ])),
      N('kaelen', { at: [560, 0], props: ARMED, face: 'cold' }), N('tala', { at: [860, 60], props: T2, face: 'cold' }),
      A(4600, ['tala', 'kaelen'], 'waist', 'medium_two_shot', { tala: { props: T, looks: 'kaelen', keys: [{ at: 300, to: [430, 60], pose: 'walk_stride', move: 'walk', dur: 1500 }, { at: 1900, pose: 'bestow', turn: 0.8, expression: 'cold', dur: 700 }] }, kaelen: { turn: 0.85, pose: 'coil_anticipation' } }, { cues: [{ at: 2300, sfx: ['ignite', 'swell'], vfx: { type: 'bestow', at: 'kaelen.hand', to: 'tala.hand', dur: 2200, amount: 1.2, color: '255,190,90' } }] }),
      A(4600, ['kaelen', 'tala'], 'wide', 'wide_establishing', { kaelen: { props: LIT, turn: 0.85, pose: 'coil_anticipation', keys: [{ at: 700, to: [760, 0], pose: 'slash_followthrough', expression: 'shout', dur: 140, ease: 'strike' }, { at: 2600, pose: 'stance_low_guard', dur: 700 }] }, tala: { turn: 0.85, pose: 'bestow', keys: [{ at: 1200, pose: 'idle_breathe', expression: 'shock', dur: 600 }] } }, { combat: true, view: 6, backdrop: { pillar: { x: 1330, breakAt: 1150, cutY: 520, tone: 'basalt' } }, cues: [{ at: 700, sfx: ['slash', 'gravity', 'sting'], shake: 'heavy', vfx: [{ type: 'wave', at: [900, 830], angle: 0, dur: 800, amount: 2, color: '255,190,90' }, { type: 'slash', at: [1050, 520], angle: 0, dur: 500, amount: 2, color: '255,206,110' }, { type: 'shadowSparks', at: 'kaelen.tip', amount: 2 }] }, { at: 1150, sfx: ['bigHit', 'shatter'], hitStop: 120, flash: 'ember', vfx: [{ type: 'sparks', at: [1330, 520], amount: 2.4, color: '255,170,70' }, { type: 'debris', at: [1330, 838], amount: 2 }] }, { at: 2300, sfx: 'rumble', shake: 'light', vfx: { type: 'dust', at: [1400, 838], amount: 2 } }] }),
      ...P(`
        181.3 shock/idle_breathe >tala @bust | It's working... the weight of the eclipse pulled the stone in, while your Solar Ash melted it! | Looking at the sword as if somebody else had swung it.
        181.4 smirk/akimbo >kaelen @two | This is our Twin Blade. Not even Lord Malakor's armor will last against it! | She has already given it a name.`),
      A(3400, ['zephyr', 'kaelen', 'tala'], 'full', 'wide_establishing', { zephyr: { at: [1900, 120], props: Z, turn: -0.8, expression: 'shock', keys: [{ at: 200, to: [1240, 60], pose: 'walk_stride', move: 'walk', dur: 2700, ease: 'linear' }] }, kaelen: { looks: [1800, 0], props: K }, tala: { looks: [1800, 0] } }, { score: 'sky' }),
      ...P(`
        182.1 smirk/idle_breathe >tala @two | Good thing the two of you are on my side. If that had hit me, my hair would be ash by now! | He checks that his hair is still there.
        182.2 neutral >zephyr @over | Is your gear ready for the climb to the Garuda's Nest, Zephyr? | Wiping his forehead with a bandaged wrist.
        182.3 cold/point >kaelen @low !wind | No ordinary ship can get near that peak. We must climb it on our own feet, to face the guardian of my clan. | The joke is over. He looks up at it the way you look up at a parent.
        182.4 neutral >zephyr @group | And where is Mayari? I thought she was climbing with us. | Counting heads, one short.`),
    ]),
    anoAngSasabihinKo,
    // ------------------------------------------------------------------ pp. 182-184
    scene({
      id: 'lihim-na-bukal', title: { tl: 'Ang Lihim na Bukal', en: 'The Hidden Spring' }, backdrop: { id: 'northern_pine_campfire' }, ambience: 'cistern', ambient: ['motes'], light: { rim: '#9fc4ff', side: -1, brightness: 0.94 }, grade: 'cold', score: 'water', cold: true, view: 14,
      stand: { mayari: { at: [900, 0], props: M, pose: 'heels', face: 'sad' } },
    }, [
      A(4200, 'mayari', 'wide', 'high_angle_overlook', { mayari: { turn: 0.5, pose: 'heels', keys: [{ at: 1600, expression: 'shock', dur: 400 }] } }, { cues: [{ at: 200, sfx: 'drip' }, { at: 900, sfx: 'glint', vfx: [{ type: 'ripple', at: [1050, 850], dur: 3000, amount: 1.6 }] }, { at: 2600, sfx: 'splash', gain: 0.5, vfx: { type: 'splash', at: [1050, 830], amount: 0.8 } }] }),
      L('182.5', 'shock', 'heels', 'Regent Bagwis has ordered an attack on this camp tomorrow night... and they will use the Water-Mirror to kill Zephyr!', 'The message has dissolved between her fingers. The words have not.', { look: 'face' }),
      A(3800, ['kaelen', 'mayari'], 'full', 'medium_two_shot', { kaelen: { at: [-60, 100], props: K, turn: 0.8, expression: 'cold', keys: [{ at: 200, to: [470, 30], pose: 'walk_stride', move: 'walk', dur: 2300, ease: 'linear' }, { at: 2700, pose: 'crossed', dur: 500 }] }, mayari: { pose: 'heels', keys: [{ at: 2200, pose: 'idle_breathe', expression: 'shock', dur: 700 }, { at: 2500, turn: -0.8, dur: 400 }] } }, { cues: [{ at: 600, sfx: 'step', gain: 0.5 }, { at: 1400, sfx: 'step', gain: 0.5 }] }),
      ...P(`
        183.1 cold/crossed >mayari @two | I knew I would find you here. A new order from your mother, the Queen? | Not an accusation yet. The space where one would go.
        183.2 sad/clutch >kaelen @over | Not an order, Kaelen... a warning. Tomorrow night, Bagwis and Malakor bring the giant iron ships from the Cloud-Foundry. | Her head goes down before the words come out.
        183.3 cold/idle_breathe >mayari @two | And what about Zephyr's sister, locked in the Prison of Ulap? Why haven't you been able to look at him since last night? | He asks it slowly, so that she can still choose to answer.
        183.4 sad/clutch >kaelen @bust | ...Because the real Princess Amihan-Liit died the night Bagwis stole the throne, twelve years ago. | The sentence she has rehearsed and never said.
        183.5 shock >mayari @face | She's been dead for twelve years?! Then who was the child we saw inside the cage yesterday?! | He is seeing the comb in her hair again.
        183.6 sad/clutch >kaelen @bust !water | A Water-Mirror. A living illusion my mother made from a drop of the child's blood... to frighten Bagwis into obeying her, for twelve years! | The first tears anyone has seen on her.
        184.1 angry/clutch >mayari @low | Your mother used the memory of a dead child for politics... while Zephyr lived twelve years on the hope that he could still save her! | Low, because he does not trust himself to be loud.
        184.2 sad/clutch >kaelen @two | I only learned the truth before I was sent to Alapaap! It's why I came north with you... to set the child's soul free myself, and to ask Zephyr to forgive me! | It comes out of her all at once.`),
      L('184.3', 'sad', 'clutch', 'If Zephyr learns this now, before we climb to the Garuda\'s Nest, it will break him. And the guardian will kill him.', 'His fingers have found Lira\'s ribbon.', { look: 'face' }),
      ...P(`184.4 cold >mayari @over | Don't tell him yet, not until he has the Garuda's blessing. But the moment we open that prison, you will tell him the truth yourself, to his face. | A bargain he already dislikes.`),
      L('184.5', 'warm', 'command', 'Kaelen! Mayari! Come on, we\'re starting the climb to the Peak of the First Whirlwind!', 'From the ridge path. Cheerful. It makes it worse.', { look: 'wide' }),
      ...P(`184.6 sad/idle_breathe >kaelen @two | ...I promise, Kaelen. I will face his anger, when the battle is over. | She wipes her face before she turns round.`),
    ]),
    // ------------------------------------------------------------------ p. 185
    scene({
      id: 'pag-akyat', title: { tl: 'Ang Pag-akyat', en: 'The Climb' }, backdrop: { id: 'chrono_seal_abyss' }, ambience: 'storm', light: { rim: VIOLET, side: 1, brightness: 0.92 }, grade: 'cold', score: 'rise', cold: true, wind: 0.0024,
      stand: { zephyr: { at: [1240, 60], props: Z, face: 'cold' }, kaelen: { at: [860, 0], props: K }, tala: { at: [560, 60], props: T }, mayari: { at: [260, 20], props: M } },
    }, [
      A(5200, ['zephyr', 'kaelen', 'tala', 'mayari'], 'wide', 'worm_eye_cathedral', { zephyr: { turn: 0.8, keys: [{ at: 400, to: [1420, 60], pose: 'midair_acrobatic', leap: 170, dur: 900, move: 'hop' }, { at: 1350, pose: 'crouch', dur: 160 }, { at: 1900, pose: 'reachLow', turn: -0.8, dur: 500 }] }, kaelen: { turn: 0.8, keys: [{ at: 1500, to: [1130, 0], pose: 'midair_acrobatic', leap: 150, dur: 900, move: 'hop' }, { at: 2450, pose: 'crouch', dur: 160 }, { at: 3200, pose: 'idle_breathe', dur: 500 }] }, tala: { turn: 0.8, keys: [{ at: 2400, to: [830, 60], pose: 'midair_acrobatic', leap: 170, dur: 900, move: 'hop' }, { at: 3350, pose: 'crouch', dur: 160 }, { at: 4000, pose: 'idle_breathe', dur: 500 }] }, mayari: { turn: 0.8, pose: 'channel' } }, { cues: [{ at: 300, sfx: ['gale', 'thunder'], vfx: { type: 'gale', dur: 4800, amount: 1.5 } }, { at: 1350, sfx: 'step' }, { at: 2450, sfx: 'step' }, { at: 3350, sfx: 'step' }] }),
      ...P(`185.1 shout/command >kaelen @low !wind | Get down on every third gust! The wind up here is as sharp as a razor! | He grew up on this. He counts it out loud.`),
      A(4200, ['mayari', 'kaelen'], 'full', 'dutch_combat', { mayari: { turn: 0.7, keys: [{ at: 700, to: [470, 40], pose: 'recoil', expression: 'shock', dur: 400, move: 'skid' }, { at: 1500, to: [680, 20], pose: 'crouch', dur: 500 }] }, kaelen: { props: ARMED, looks: 'mayari', keys: [{ at: 900, to: [900, 0], pose: 'reachLow', expression: 'shout', dur: 300 }] }, tala: { looks: 'mayari' } }, { rot: -6, cues: [{ at: 600, sfx: ['gale', 'slash'], shake: 'heavy', vfx: [{ type: 'gale', dur: 2600, amount: 2.4 }, { type: 'speedlines', dur: 1400, color: '200,240,255' }] }, { at: 1050, sfx: 'clash', vfx: { type: 'sparks', at: 'kaelen.feet', amount: 1.2 } }] }),
      ...P(`
        185.2 shout/weapon_lock_brace >mayari @two | Hold on to me! My iron sticks to this lodestone! | Sword in the rock, Mayari by the wrist.
        185.3 shout/point >kaelen @low !wind | Come up through my tunnel of wind! We're almost at the summit! | The arrow has already gone. The rope sings behind it.`),
    ]),
    // ------------------------------------------------------------------ pp. 185-187
    scene({
      id: 'pugad-ng-garuda', title: { tl: 'Ang Pugad', en: 'The Nest' }, backdrop: { id: 'spire_glacier_causeway' }, ambience: 'storm', ambient: ['motes'], light: { rim: EMERALD, side: 1, brightness: 0.95 }, grade: 'cold', score: 'dread', cold: true, wind: 0.0014,
      stand: { zephyr: { at: [980, 0], props: Z, face: 'cold' }, kaelen: { at: [620, 40], props: K }, tala: { at: [380, 0], props: T }, mayari: { at: [150, 60], props: M } },
    }, [
      ...P(`185.4 cold/idle_breathe >zephyr @wide | We're here, at the Nest... but where is the guardian? | Whispering, and not sure why.`),
      L('185.5', 'cold', 'idle_breathe', 'It is above us. Listening to the beating of our hearts.', 'He has not looked up. He does not need to.', { look: 'face' }),
      A(4600, 'zephyr', 'full', 'wide_establishing', { zephyr: { turn: 0.7, keys: [{ at: 200, to: [1120, 0], pose: 'walk_stride', move: 'walk', dur: 1500 }, { at: 2000, pose: 'kneel', expression: 'closed', dur: 800 }] } }, { cues: [{ at: 1000, sfx: 'step' }, { at: 3200, sfx: ['drip', 'hum'], vfx: [{ type: 'mandala', at: [1120, 838], kingdom: 'wind', flat: true, dur: 1400, amount: 1.4 }, { type: 'rune', at: [1120, 838], dur: 1400, amount: 1 }] }] }),
      ...P(`186.1 shout/reachUp >kaelen @low !wind | Wake, High Priest of the Northern Sky! I am Amihan-Bata, son of King Amihan-Matanda, come back to redeem our throne! | His blood on the white stone, his father's name in the wind.`),
      A(2600, ['zephyr', 'kaelen', 'tala', 'mayari'], 'wide', 'worm_eye_cathedral', { zephyr: { away: true, turn: 0.4 }, kaelen: { away: true, turn: 0.4 }, tala: { away: true, turn: 0.4 }, mayari: { away: true, turn: 0.4 } }, { cues: [{ at: 100, sfx: ['thunder', 'swell'], flash: 'white' }, { at: 900, sfx: 'gale', tremor: { dur: 1700, power: 0.4 }, vfx: { type: 'gale', dur: 1700, amount: 2 } }] }),
      bird(5600, garuda([800, 700], 1500, 0.72, 1.3, { to: [800, 500, 130], at: 200, dur: 3400 }), [{ at: 100, sfx: ['roar', 'gale'], shake: 'heavy', tremor: { dur: 3400, power: 0.6 }, vfx: [{ type: 'gale', dur: 5000, amount: 1.4 }, { type: 'windring', at: [800, 700], dur: 5200, amount: 2.4, behind: true }] }, { at: 3500, sfx: ['bigHit', 'roar', 'sting'], shake: 'cataclysm', vfx: [{ type: 'ring', at: [800, 838], amount: 3, color: '140,250,230' }, { type: 'dust', at: [800, 838], amount: 2.6 }] }], { score: 'rise' }),
      bird(5200, garuda([800, 420], 110, 0.72, 1.4), [{ at: 1500, sfx: 'chain', gain: 0.6 }, { at: 3300, sfx: 'thunder', gain: 0.6 }], { line: W('186.2', 'The priest of Hangin-Raya: the Garuda of the Storm!', 'The storyteller, awed.', 400) }),
      ...P(`186.3 shock/point >zephyr @two | Look at its right foot. There's a Null-Iron shackle on it, crushing its mind! | A smith sees the chain before he sees the monster.`),
      A(4600, ['zephyr', 'mayari', 'tala', 'kaelen'], 'wide', 'wide_establishing', { zephyr: { looks: [900, 900], pose: 'weapon_lock_brace', expression: 'pain' }, tala: { turn: 0.85, keys: [{ at: 700, to: [760, 60], pose: 'dash_lean_blur', move: 'dash', dur: 400 }, { at: 1150, pose: 'bestow', expression: 'shout', dur: 200 }] }, mayari: { turn: 0.85, keys: [{ at: 700, to: [560, 0], pose: 'dash_lean_blur', move: 'dash', dur: 400 }, { at: 1150, pose: 'bestow', expression: 'shout', dur: 200 }] }, kaelen: { turn: 0.85, pose: 'weapon_lock_brace' } }, { combat: true, dx: 260, backdrop: { things: [garuda([1700, 900], 420, 0.72, 1.5, { to: [1560, 620, 160], dur: 1400 })] }, cues: [{ at: 100, sfx: 'roar' }, { at: 1400, sfx: ['gale', 'bigHit', 'slash'], flash: 'white', shake: 'cataclysm', vfx: [{ type: 'wave', at: [1000, 830], angle: 180, dur: 1000, amount: 2.4, color: '140,250,230' }, { type: 'ring', at: [820, 520], amount: 2.4, color: '255,190,110' }, { type: 'shards', at: [820, 500], amount: 2, color: '180,230,255' }] }] }),
      ...P(`
        187.1 angry/weapon_lock_brace >kaelen @bust | Bagwis put a cursed iron on the Garuda, to kill anyone of our blood who tried to wake it! | He is angrier for the bird than for himself.
        187.2 shout/bestow >zephyr @two !ice | It can't hear you while that chain is on its foot, Zephyr! | Shouted over her own shield.
        187.3 shout/bestow >mayari @low !fire | We have to break the iron without hurting the guardian! | Both palms out, boots sliding.
        187.4 cold/stance_low_guard >zephyr @over | Breaking cursed iron is a smith's work. Get me to its right foot, Zephyr. And keep the lightning off my back! | The sword hums against his palm.
        187.5 smirk/weapon_lock_brace >kaelen @low !wind | Hold on to the wind, brother! I'll open a road between its wings! | He has never called anybody that.`, { cast: { kaelen: { props: ARMED } } }),
    ]),
    // ------------------------------------------------------------------ pp. 188-189
    scene({
      id: 'pagsubok-ng-garuda', title: { tl: 'Ang Pagsubok ng Garuda', en: 'The Garuda\'s Trial' }, card: { kicker: { tl: 'Ikadalawampung Kabanata', en: 'Chapter Twenty' }, tl: 'Ang Pagsubok ng Garuda', en: 'The Garuda\'s Trial', baybayin: 'ᜄᜇᜓᜇ' },
      backdrop: { id: 'spire_glacier_causeway', things: [garuda([1500, 800], 120, 0.68, 1.4)] }, ambience: 'storm', ambient: ['motes'], light: { rim: EMERALD, side: 1, brightness: 1 }, score: 'battle', cold: true, wind: 0.0018,
      stand: { zephyr: { at: [760, 40], props: BOW, face: 'angry' }, kaelen: { at: [520, 0], props: ARMED, face: 'cold' }, tala: { at: [250, 40], props: T2 }, mayari: { at: [20, 60], props: M } },
    }, [
      A(5000, ['tala', 'mayari', 'zephyr', 'kaelen'], 'wide', 'wide_establishing', { tala: { turn: 0.85, pose: 'channel', keys: [{ at: 900, pose: 'bestow', expression: 'shout', dur: 220 }] }, mayari: { turn: 0.85, pose: 'channel', keys: [{ at: 900, pose: 'bestow', expression: 'shout', dur: 220 }] }, kaelen: { turn: 0.85, pose: 'stance_low_guard' }, zephyr: { turn: 0.85, pose: 'stance_low_guard' } }, { combat: true, cues: [{ at: 200, sfx: 'swell' }, { at: 950, sfx: ['ignite', 'splash'], shake: 'heavy', vfx: [{ type: 'fire', at: [1250, 700], dur: 1800, amount: 1.6 }, { type: 'tide', at: [1200, 790], dur: 2600, amount: 1.4 }] }, { at: 2100, sfx: ['steam', 'bigHit'], vfx: { type: 'steam', at: [1350, 620], amount: 2.4 } }], dx: 260 }),
      A(4200, 'zephyr', 'wide', 'low_angle_hero', { zephyr: { turn: 0.85, keys: [{ at: 300, to: [1180, 60], pose: 'slide', move: 'dash', dur: 700 }, { at: 1200, pose: 'kneel', dur: 260 }, { at: 1400, pose: 'reachUp', expression: 'shout', dur: 200 }] } }, { combat: true, backdrop: { things: [garuda([1500, 800], 120, 0.68, 1.5, { to: [1500, 800, 420], at: 1700, dur: 1200 })] }, cues: [{ at: 300, sfx: ['whoosh', 'gale'], vfx: { type: 'speedlines', dur: 900 } }, { at: 1650, sfx: ['bow', 'gale', 'bigHit', 'roar'], shake: 'cataclysm', vfx: [{ type: 'windring', at: [1180, 700], dur: 2200, amount: 1.6 }, { type: 'bolt', at: 'zephyr.hand', to: [1240, 260], dur: 500, amount: 1.6, color: '140,250,230' }] }] }),
      L('188.2', 'shout', 'reachUp', 'Forgive me for that tap, Great Guardian! Now, Kaelen!!', 'Manners, at the top of his lungs.', { look: 'low', cues: power('zephyr', 'wind', 200, 4200) }),
      A(5600, 'kaelen', 'wide', 'wide_establishing', { kaelen: { turn: 0.85, props: LIT, keys: [{ at: 200, to: [900, 0], pose: 'dash_lean_blur', move: 'dash', dur: 600 }, { at: 850, to: [1340, 60], y: 650, pose: 'midair_acrobatic', leap: 160, dur: 900, move: 'hop' }, { at: 1500, pose: 'slamUp', expression: 'cold', dur: 400 }, { at: 2500, pose: 'slamDown', expression: 'shout', dur: 110, ease: 'strike' }, { at: 3500, to: [900, 0], y: 850, pose: 'crouch', dur: 900 }] }, zephyr: { looks: 'kaelen', keys: [{ at: 700, pose: 'reachUp', dur: 200 }] }, tala: { turn: 0.85, pose: 'bestow' } }, { combat: true, dx: 420, zoom: 0.92, backdrop: { things: [garuda([1560, 700], 170, 0.72, 1.5)] }, cues: [{ at: 850, sfx: ['gale', 'ignite'], vfx: [{ type: 'windring', at: [900, 700], dur: 1200, amount: 2 }, { type: 'goldSparks', at: 'kaelen.feet', amount: 2.4 }] }, { at: 1500, sfx: 'heartbeat' }, { at: 2590, sfx: ['clash', 'shatter', 'toll', 'sting'], flash: 'invert', hitStop: 180, shake: 'cataclysm', vfx: [{ type: 'shards', at: [1440, 660], amount: 2.6, color: '150,150,170' }, { type: 'ring', at: [1440, 660], amount: 2.4, color: '255,206,110' }, { type: 'sparks', at: [1440, 660], amount: 2.4 }] }, { at: 4300, sfx: ['step', 'chain'], shake: 'light', vfx: { type: 'dust', at: [900, 838], amount: 1.4 } }] }),
      N('kaelen', { at: [860, 0], props: ARMED, face: 'shout' }),
      ...P(`188.3 shout/idle_breathe >zephyr @low !eclipse | You are free of the usurper's iron!! | The shackle rings on the stone and goes on ringing.`),
      bird(5600, garuda([800, 700], 420, 0.7, 1.2, { to: [800, 480, 0], at: 500, dur: 3600 }), [{ at: 300, sfx: 'roar', gain: 0.4 }, { at: 1200, sfx: ['choir', 'swell'] }, { at: 4100, sfx: 'step', shake: 'light', vfx: { type: 'dust', at: [800, 838], amount: 1.6 } }], { score: 'forest', ambience: 'sky', wind: 0, ambient: ['motes'] }),
    ]),
    scene({
      id: 'basbas-ng-garuda', title: { tl: 'Ang Basbas', en: 'The Blessing' }, backdrop: { id: 'spire_glacier_causeway', clearAt: -9000, things: [garuda([1020, 560], 0, 0.72, 0.8)] }, ambience: 'sky', ambient: ['motes'], light: { rim: EMERALD, side: 1, brightness: 1.05 }, score: 'forest', cold: true,
      stand: { zephyr: { at: [700, 0], props: Z, face: 'sad' }, mayari: { at: [1360, 60], props: M, pose: 'heels', face: 'sad' }, kaelen: { at: [420, 60], props: K, face: 'warm' }, tala: { at: [160, 0], props: T, face: 'warm' } },
    }, [
      A(4200, ['mayari', 'zephyr'], 'full', 'medium_two_shot', { mayari: { turn: -0.7, pose: 'heelsOffer', expression: 'closed' }, zephyr: { looks: [1020, 560] } }, { cues: [{ at: 500, sfx: 'splash', gain: 0.4, vfx: [{ type: 'frostMist', at: [1240, 820], dur: 3400, amount: 0.7 }, { type: 'ripple', at: [1240, 838], dur: 3000, amount: 1.2 }] }] }),
      ...P(`189.1 sad/reach >mayari @bust | Forgive us, that it took me twelve years to take off your chain, friend of my father. | He puts his forehead where he used to put it as a boy.`),
      A(5600, ['zephyr', 'kaelen'], 'wide', 'wide_establishing', { zephyr: { looks: [1020, 560], keys: [{ at: 800, pose: 'touch', expression: 'closed', dur: 900 }, { at: 3200, pose: 'idle_breathe', expression: 'shock', dur: 500 }] }, kaelen: { looks: [1020, 560], keys: [{ at: 3300, pose: 'reach', expression: 'shock', dur: 700 }] } }, { cues: [{ at: 900, sfx: 'choir', vfx: { type: 'windring', at: 'zephyr.feet', dur: 4200, amount: 1.2 } }, { at: 2600, sfx: 'glint', vfx: [{ type: 'mandala', at: [820, 420], kingdom: 'wind', dur: 2600, amount: 1.4 }, { type: 'bolt', at: [1000, 200], to: 'zephyr.chest', dur: 900, amount: 1, color: '140,250,230' }] }, { at: 3300, sfx: 'glint', vfx: { type: 'bolt', at: [1000, 200], to: 'kaelen.hand', dur: 900, amount: 1, color: '140,250,230' } }] }),
      ...P(`
        189.2 warm/offer >kaelen @two !wind | It has accepted me again... and it gave you one of its own iron feathers, for your forge, Kaelen! | Laughing and crying, and doing neither well.
        189.3 shock/offer >zephyr @over | This feather is harder than sun-steel, and full of lightning. I can use this! | A child on his birthday, if the child were a smith.`),
    ]),
    // ------------------------------------------------------------------ p. 190
    scene({
      id: 'sa-likod-ng-garuda', title: { tl: 'Sa Likod ng Garuda', en: 'On the Garuda\'s Back' }, backdrop: { id: 'alapaap_golden_clouds' }, ambience: 'sky', ambient: ['motes'], light: { rim: DAWN, side: -1, brightness: 1.03 }, score: 'rise', cold: true, wind: 0.0022,
      stand: { zephyr: { at: [1150, 0], props: Z, face: 'smirk' }, kaelen: { at: [820, 40], props: K }, tala: { at: [520, 0], props: T }, mayari: { at: [240, 60], props: M } },
    }, [
      { beats: () => [{ duration: 5200, cameraAngle: 'wide_establishing', backdrop: { things: [garuda([-400, 1600], 900, 0.44, 1, { to: [1800, 1000, 300], dur: 5000 })] }, camera: { from: { x: 800, y: 400, zoom: 1.1 }, to: { zoom: 1.02 }, ease: 'inOut' }, cues: [{ at: 300, sfx: 'roar', gain: 0.5 }, { at: 600, sfx: ['gale', 'swell'] }] }] },
      ...P(`190.1 shock/point >kaelen @group | Look, to the east... the Cloud-Foundry! But why is the smoke from Bagwis's warships purple and black?! | One hand on a feather as long as she is, the other pointing.`),
      L('190.2', 'cold', 'clutch', 'That smell... it isn\'t only Apoy-Bayan\'s iron they are using. They\'re putting the Architect\'s machines and Null-Iron into every ship!', 'The Shard has gone cold against his ribs.', { look: 'face' }),
      ...P(`
        190.3 angry >kaelen @two | If those thirty ships fly tonight, every clan in the North is finished! | He is counting tents in his head.
        190.4 cold/idle_breathe >zephyr @low !eclipse | Then before we climb to the Prison of Ulap... first we break their forge, from the inside! | A smith declaring war on a workshop.`),
    ]),
    // ------------------------------------------------------------------ p. 191
    scene({
      id: 'gawaan-ng-ulap', title: { tl: 'Ang Gawaan ng Ulap', en: 'The Cloud-Foundry' }, card: { kicker: { tl: 'Ikadalawampu\'t Isang Kabanata', en: 'Chapter Twenty-One' }, tl: 'Ang Gawaan ng Bakal sa Ulap', en: 'The Iron Works in the Clouds', baybayin: 'ᜊᜃᜎ᜔' },
      backdrop: { id: 'architect_under_roots', pipes: true }, ambience: 'engine', ambient: ['embers'], light: { rim: '#ffb45a', side: 1, brightness: 0.92 }, score: 'dread', env: 'cavern',
      stand: { zephyr: { at: [1130, 0], props: Z, face: 'angry' }, kaelen: { at: [820, 40], props: K, face: 'cold' }, tala: { at: [500, 0], props: T, face: 'cold' }, mayari: { at: [230, 60], props: M } },
    }, [
      A(4400, ['minerB', 'miner'], 'wide', 'high_angle_overlook', { minerB: { at: [700, 500], pose: 'kneel_exhausted', expression: 'pain', turn: 0.5, leaves: true }, miner: { at: [980, 560], pose: 'kneel_exhausted', expression: 'pain', turn: -0.5, leaves: true } }, { alone: true, cues: [{ at: 300, sfx: ['chain', 'steam'], vfx: { type: 'heatdraw', at: [840, 300], to: [840, 780], dur: 3800, amount: 1.4, color: '190,140,255' } }] }),
      ...P(`191.2 angry/crouch >kaelen @two | Bagwis is using our own mages as fuel for the engines of his ships! | A whisper with a scream inside it.`),
      L('191.3', 'shock', 'clutch', 'The seal of the Capital\'s High Foundry... does Father know that the steel he sends is used for cruelty like this?!', 'Her own house\'s sun, stamped on every plate.', { look: 'face' }),
      ...P(`
        191.4 cold/point >zephyr @two | If we just blow up the furnace, the workers chained below it will die too. | He has already done the arithmetic, and thrown it away.
        191.5 cold/command >mayari @group | Mayari, Zephyr, free the prisoners at the north end. Tala and I will go for the main engine, and shut off the heat! | Nobody asks who put him in charge.`),
    ]),
    // ------------------------------------------------------------------ pp. 192-193
    scene({
      id: 'puso-ng-gawaan', title: { tl: 'Ang Puso ng Gawaan', en: 'The Heart of the Works' }, backdrop: { id: 'architect_under_roots', engine: 0.9 }, ambience: 'engine', ambient: ['embers'], light: { rim: '#ffb45a', side: -1, brightness: 0.96 }, score: 'dread', cold: true, env: 'cavern',
      stand: { kaelen: { at: [560, 0], props: K, face: 'cold' }, tala: { at: [820, 40], props: T, face: 'cold' } },
    }, [
      A(3800, ['kaelen', 'tala'], 'wide', 'wide_establishing', { kaelen: { at: [160, 0], turn: 0.8, keys: [{ at: 100, to: [560, 0], pose: 'walk_stride', move: 'walk', dur: 2400, ease: 'linear' }] }, tala: { at: [420, 40], turn: 0.8, keys: [{ at: 100, to: [820, 40], pose: 'walk_stride', move: 'walk', dur: 2400, ease: 'linear' }] } }, { cues: [{ at: 500, sfx: 'step', gain: 0.5 }, { at: 1500, sfx: 'step', gain: 0.5 }, { at: 200, sfx: 'hum' }] }),
      ...P(`192.1 shock/point >kaelen @two | Look at what's inside the machine, Kaelen. Another golden root, from underneath Alapaap! | It is pulsing. Machines don't pulse.`),
      A(4200, ['warden', 'siegeHound', 'tala', 'kaelen'], 'wide', 'low_angle_hero', { warden: { at: [1400, 0], props: ['blackPlate'], y: 100, turn: -0.8, pose: 'freefall', expression: 'smirk', keys: [{ at: 700, y: 850, dur: 620, ease: 'linear' }, { at: 1330, pose: 'crouch', dur: 90 }, { at: 2400, pose: 'loom', dur: 700 }] }, siegeHound: { at: [1720, 180], beast: 'stalk', turn: -0.8, scale: 0.62 }, tala: { looks: 'warden', props: T2, keys: [{ at: 1400, pose: 'stance_low_guard', expression: 'shock', dur: 260 }] }, kaelen: { looks: 'warden', props: ARMED, keys: [{ at: 1400, pose: 'stance_low_guard', expression: 'angry', dur: 260 }] } }, { score: 'battle', cues: [{ at: 60, sfx: ['door', 'bigHit'], shake: 'heavy' }, { at: 1330, sfx: ['bigHit', 'chain'], shake: 'cataclysm', vfx: [{ type: 'debris', at: [1400, 838], amount: 2 }, { type: 'ring', at: [1400, 838], amount: 2, color: '190,130,255' }, { type: 'dust', at: [1400, 838], amount: 2 }] }, { at: 2600, sfx: 'roar' }] }),
      ...P(`192.2 smirk/loom >tala @low | Rats in the main furnace! Did you think nobody watches the heart of the Works?! | A big man enjoying a big room.`),
      A(5200, ['kaelen', 'siegeHound'], 'wide', 'wide_establishing', { kaelen: { props: ARMED, turn: 0.85, keys: [{ at: 900, to: [940, 0], pose: 'dash_lean_blur', move: 'dash', dur: 320 }, { at: 1250, pose: 'slash_followthrough', expression: 'shout', dur: 120, ease: 'strike' }, { at: 1420, to: [1480, 0], pose: 'slide', move: 'dash', dur: 480 }, { at: 2400, pose: 'idle_breathe', expression: 'cold', dur: 900 }] }, siegeHound: { at: [1650, 60], beast: 'haunch_coil', turn: -0.8, scale: 0.62, keys: [{ at: 500, to: [1180, 20], beast: 'pounce', dur: 700 }, { at: 1300, beast: 'reel', dur: 260 }, { at: 1900, beast: 'slain', dur: 700 }], leaves: true }, warden: { looks: 'kaelen' }, tala: { looks: 'siegeHound', pose: 'stance_low_guard' } }, { combat: true, cues: [{ at: 450, sfx: 'roar' }, { at: 900, sfx: ['gravity', 'whoosh'], vfx: { type: 'shadowSparks', at: 'kaelen.feet', amount: 2 } }, { at: 1330, sfx: ['slash', 'clash', 'shatter'], flash: 'invert', hitStop: 150, shake: 'heavy', vfx: [{ type: 'slash', at: [1180, 560], angle: -20, dur: 420, amount: 2, color: '255,206,110' }, { type: 'shards', at: [1180, 560], amount: 2.4 }, { type: 'fire', at: [1180, 640], dur: 900, amount: 1.6, color: '190,130,255' }] }, { at: 2500, sfx: 'bigHit', shake: 'light', vfx: { type: 'dust', at: [1180, 838], amount: 1.8 } }] }),
      R(warden.wrap([
        ...warden.face({ ms: 4200 }),
        ...warden.round([['R', 'over', 'slip', 'heavy'], ['R', 'across', 'block'], ['L', 'low', 'back']], { vfx: [{ type: 'fire', at: 'warden.hand', dur: 900, amount: 1.4, color: '190,130,255' }] }),
        ...warden.surge('R', 'seal', { stands: true, line: W('192.3', 'The way you move your fists... you were once a captain of the Furnace Guard in Apoy-Bayan! Why do you serve the thief of the Wind?!', 'Between two parries. She knows the drill, she was taught it.', 700) }),
        ...warden.round([['R', 'over', 'back', 'heavy'], ['R', 'across', 'block'], ['L', 'across', 'slip'], ['R', 'low', 'hop']]),
      ])),
      N('tala', { at: [560, 40], props: T2, face: 'angry' }), N('warden', { at: [1200, 0], props: ['blackPlate'], face: 'smirk' }), N('kaelen', { at: [260, 0], props: ARMED, face: 'cold' }),
      ...P(`
        193.1 smirk/loom >tala @low | Princess Tala! It was your own father's Prime Minister who sent us here, to see every kingdom fall under the fire! | He laughs, and takes a pillar in half to make the point.
        193.2 shout/idle_breathe >warden @bust !sun | Then as Princess of Apoy-Bayan, I am taking back the steel you wear! Kaelen, together! | White fire, all the way up to the elbows.`),
      L('193.3', 'closed', 'coil_anticipation', 'The weight of the Eclipse at the center. The Garuda\'s lightning on the edge. And Tala\'s Solar Ash at the tip!', 'He winds the feather round the hilt. Three voices, one breath.', { look: 'face', cues: [{ at: 700, sfx: 'thunder', gain: 0.5, vfx: { type: 'windring', at: 'kaelen.hand', dur: 4600, amount: 1.2 } }, { at: 2400, sfx: 'ignite', gain: 0.6, vfx: { type: 'solar', at: 'kaelen.hand', dur: 3400, amount: 1 } }] }),
      A(4400, ['tala', 'kaelen'], 'waist', 'medium_two_shot', { tala: { looks: 'kaelen', keys: [{ at: 300, to: [480, 40], pose: 'walk_stride', move: 'dash', dur: 500 }, { at: 900, pose: 'bestow', turn: 0.8, expression: 'shout', dur: 300 }] }, kaelen: { props: LIT, turn: 0.85, pose: 'coil_anticipation', expression: 'cold' } }, { cues: [{ at: 1000, sfx: ['ignite', 'swell', 'thunder'], vfx: [{ type: 'bestow', at: 'kaelen.hand', to: 'tala.hand', dur: 3200, amount: 1.6, color: '255,206,110' }, { type: 'mandala', at: 'kaelen.feet', kingdom: 'eclipse', dur: 3200, amount: 1.2 }] }] }),
      R(forge.wrap(forge.finish('L', { cut: 'across', tint: 'eclipse', ends: 'kneel_exhausted', props: LIT, stage: { score: 'rise' } }))),
      N('kaelen', { at: [1010, 0], props: ARMED, face: 'cold' }), N('warden', { at: [1420, 0], props: ['blackPlate', 'shattered'], pose: 'kneel_exhausted', face: 'pain' }), N('tala', { at: [700, 40], props: T2, face: 'cold' }),
      L('193.4', 'shock', 'kneel_exhausted', 'IMPOSSIBLE!! Null-Iron, and the Heart of the Engine, cut through... with no explosion?!', 'He looks at his own chest, and at the clean line across it.', { look: 'bust' }),
    ]),
    // ------------------------------------------------------------------ p. 194
    scene({
      id: 'malaya-na-tayo', title: { tl: 'Malaya na Tayo', en: 'We Are Free' }, backdrop: { id: 'architect_under_roots', smashed: true }, ambience: 'cavern', ambient: ['motes', 'embers'], light: { rim: '#ffd08a', side: 1, brightness: 1 }, score: 'rise', env: 'cavern',
      stand: { minerB: { at: [430, 60], face: 'shock' }, miner: { at: [170, 0], face: 'shock' }, zephyr: { at: [800, 0], props: Z, face: 'warm' }, mayari: { at: [1100, 60], props: M, face: 'warm' }, kaelen: { at: [1400, 0], props: ARMED } },
    }, [
      ...P(`194.1 shout/command >zephyr @group | The engine is dead! We're free... and it's Prince Amihan-Bata who leads us!! | He has not shouted for a year. It cracks.`),
      A(4600, 'kaelen', 'wide', 'wide_establishing', { kaelen: { turn: 0.85, keys: [{ at: 500, pose: 'slamUp', dur: 420 }, { at: 1000, pose: 'slamDown', expression: 'shout', dur: 110, ease: 'strike' }, { at: 2600, pose: 'idle_breathe', expression: 'smirk', dur: 700 }] }, zephyr: { looks: 'kaelen' }, mayari: { looks: 'kaelen' } }, { cues: [{ at: 1100, sfx: ['clash', 'bigHit'], shake: 'heavy', vfx: { type: 'sparks', at: 'kaelen.tip', amount: 2 } }, { at: 1500, sfx: ['ignite', 'steam', 'rumble'], tremor: { dur: 2600, power: 0.4 }, vfx: [{ type: 'fire', at: [1650, 760], dur: 2800, amount: 2.8 }, { type: 'goldSparks', at: [1600, 700], amount: 2.6 }, { type: 'steam', at: [1650, 700], amount: 2 }] }] }),
      ...P(`
        194.2 smirk/idle_breathe >zephyr @two | There. Even if they mend the engine, the wheels of their ships are stuck fast to the rock. | He dusts his hands. A job is a job.
        194.3 smirk/command >mayari @low !wind | Malakor has no fleet! All he has left is his own ship, at the top of the Prison of Ulap! | He can see the end of it from here.`),
    ]),
    scene({
      id: 'pataas', title: { tl: 'Pataas', en: 'Going Up' }, backdrop: { id: 'basalt_quartz_mines' }, ambience: 'storm', ambient: ['motes'], light: { rim: EMERALD, side: -1, brightness: 0.98 }, score: 'farewell', cold: true, wind: 0.001, env: 'cavern',
      stand: { zephyr: { at: [960, 0], props: Z, face: 'warm' }, mayari: { at: [1260, 60], props: M, face: 'sad' }, kaelen: { at: [620, 0], props: K, face: 'sad' }, tala: { at: [340, 40], props: T } },
    }, [
      ...P(`194.4 warm/clutch >kaelen @two | In five minutes, I will see my sister again! | He is fixing his hair. He wants to look the way she remembers.`),
      A(3600, ['mayari', 'zephyr'], 'waist', 'medium_two_shot', { mayari: { looks: 'zephyr', keys: [{ at: 1400, expression: 'closed', turn: 0.5, dur: 600 }] }, zephyr: { turn: 0.5, pose: 'clutch', expression: 'warm' } }, { cues: [{ at: 700, sfx: 'heartbeat', gain: 0.6 }] }),
      L('194.5', 'sad', 'clutch', 'We are almost at the end of the lie... steady your heart, Zephyr.', 'He could say it aloud. He does not.', { look: 'face' }),
    ]),
    // ------------------------------------------------------------------ p. 195
    scene({
      id: 'tuktok-ng-bilangguan', title: { tl: 'Ang Tuktok ng Bilangguan', en: 'The Top of the Prison' }, backdrop: { id: 'glacier_fortress_bridge', things: [{ kind: 'cage', at: [1560, 460], size: 1 }, ship([2300, 1500], 500, 0.9)] }, ambience: 'rainstorm', ambient: ['rain'], light: { rim: VIOLET, side: 1, brightness: 0.96 }, grade: 'cold', score: 'pale', wind: -0.0024,
      stand: { malakor: { at: [1260, 0], props: ['cleaver'], face: 'cold' }, zephyr: { at: [700, 0], props: BOW, face: 'angry' }, kaelen: { at: [440, 60], props: ARMED, face: 'cold' }, tala: { at: [180, 0], props: T2 }, mayari: { at: [-60, 60], props: M, face: 'sad' } },
    }, [
      ...P(`
        195.1 cold/loom >zephyr @low | You destroyed my works below... but I let you climb up here to the top, on purpose! | The rain does not seem to touch him.
        195.2 angry/draw >malakor @over !wind | You and Bagwis are finished, Malakor! The Garuda of the Storm has answered me. Put down my sister's cage! | An arrow at full draw, and it does not shake.
        195.3 smirk/laugh >zephyr @bust | Hahaha! Your "sister"?! Why don't you ask the Princess of Lulan-Tubig, behind you, what is really inside this cage?! | The best joke he has had in twelve years.`),
      A(3400, ['zephyr', 'tala', 'mayari', 'kaelen'], 'wide', 'wide_establishing', { zephyr: { pose: 'idle_breathe', looks: 'mayari', expression: 'shock' }, tala: { looks: 'mayari', expression: 'shock' }, kaelen: { looks: 'zephyr', expression: 'sad' }, mayari: { turn: 0.6, keys: [{ at: 700, to: [60, 20], pose: 'walk_stride', move: 'walk', dur: 900 }, { at: 1700, expression: 'closed', dur: 400 }] } }, { ambience: 'silence', score: null, cues: [{ at: 900, sfx: 'heartbeat' }, { at: 2100, sfx: 'heartbeat' }] }),
      ...P(`195.4 shock >mayari @two | What is he talking about, Mayari...? Why is he looking at you?! | He is still smiling a little. It has not reached him yet.`),
      L('195.5', 'shout', 'reach', 'Zephyr... don\'t go near the cage! It is a trap made of water!', 'Twelve years too late, and one second too soon.', { look: 'bust', to: 'zephyr', cues: [{ at: 4200, sfx: ['sting', 'thunder'], flash: 'white' }] }),
    ]),
  ],
};
