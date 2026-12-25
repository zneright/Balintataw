import type { Beat, Episode, PropId } from '../../types/episode';
import { bout } from '../bout';
import { power, teller } from '../tell';
import { CAST2 } from './cast';
import { covenant } from './covenant';
import { vulkanDuel } from './fights/vulkan';
import { NOON } from './kit';
import { TEXT } from './script';
import { dalawangPanday } from './more';

const { line: L, act: A, run: R, now: N, scene, words: W, pages: P, aside } = teller('a2e9', TEXT, CAST2);
const K: PropId[] = ['wristRibbon', 'bagaBack', 'hiltRing']; const ARMED: PropId[] = ['wristRibbon', 'baga', 'hiltRing']; const T: PropId[] = ['chakram', 'uncloaked']; const Z: PropId[] = ['bowBack'];
const BOX: Partial<Beat> = { locationId: 'five_crowns_colosseum', backdrop: { id: 'five_crowns_colosseum', stands: true }, light: { rim: NOON, side: 1, brightness: 1.02 }, ambience: 'arena' };
const box = (key: string, who: 'mayari' | 'tala' | 'zephyr', face: 'smirk' | 'neutral' | 'warm', en: string, note: string) => aside(key, who, face, en, note, who === 'zephyr' ? Z : who === 'tala' ? T : ['tide'], BOX);

const lines = {
  crowd1: W('111.2', 'It\'s over already! The smith was hit head on!', 'Fifty thousand people, disappointed at once.', 3300), zephyr: W('111.3', '', ''), vulkan1: W('111.4', 'W-What?! He caught my maul in a single stroke... and where did my fire go?!', 'The heat has left his own weapon and he can feel it.'),
  kaelen1: W('111.5', 'The head of your maul is too heavy, Master. Without the help of your fire, your arm is slow to recover.', 'One craftsman to another, while moving.', 900), vulkan2: W('112.1', 'Ugh...! Insolent child!', 'The wind goes out of him.', 2600), mayari: W('112.2', '', ''), tala: W('112.3', '', ''),
  vulkan3: W('112.4', 'Let\'s see if that sword of yours can swallow a rain of molten iron from every side!', 'He has stopped being a showman.', 400), kaelen2: W('112.5', 'The blade is full of weight... now: Eclipse Step!', 'Four beats in. No sound at all.', 900), crowd2: W('113.1', 'He\'s so fast! He uses no wind magic, and still the fire cannot touch him!', 'The whole arena, standing up.', 700),
  vulkan4: W('113.2', 'Where is he?! Under my arm?!', 'Swinging at a shadow.', 900), kaelen3: W('113.3', 'His armor was forged in a hurry. The rivet that carries all the weight is on his right shoulder!', 'He has found the one bad weld.', 500), kaelen4: W('113.4', 'Good steel is not measured by the thickness of its fire... but by the strength of every blow on the anvil!', 'Said for Daki, in front of everyone.', 700),
};
const duel = vulkanDuel(lines, (_l, who) => (who === 'zephyr' ? box('111.3', 'zephyr', 'smirk', 'Don\'t blink... you didn\'t see where the fire went.', 'He saw it. He is delighted.') : who === 'mayari' ? box('112.2', 'mayari', 'neutral', 'Watch the sword of Tala\'s smith... each time Vulkan\'s fire touches the blade, the groove down its middle drinks the heat and the weight.', 'Clinical. She has never seen it done.') : box('112.3', 'tala', 'warm', 'That is steel he dug up and forged himself, in Bantay-Bato.', 'Proud, and not hiding it.')));

/** In the tunnel. He is not fighting Dayaw. He is keeping Dayaw from fighting. */
const rage = bout('Kaelen holds Dayaw off', { who: 'kaelen', props: ARMED, rim: '#9fc4ff', trail: 'eclipse', reach: 330 }, { who: 'dayaw', props: ['lance'], rim: '#9adf5a', trail: 'fire', reach: 380 }, { x: [360, 1240], stage: { ambience: 'dread', light: { rim: '#ffb070', side: 1, brightness: 0.92 } } });

export const episode9: Episode = {
  id: 'arc2-ep9', number: 9,
  title: { tl: 'Ang Unang Duelo sa Ulap', en: 'The First Duel in the Clouds' },
  synopsis: {
    tl: 'Isang pandayang nagtutuos sa harap ng limampung libong tao, isang prinsipeng inaagawan ng sariling isip, at ang pintong tubig lamang ang makabubukas.',
    en: 'Two smiths settle a debt before fifty thousand people, a prince is losing his own mind, and a door opens that only water can open.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 10', en: 'To be continued in Episode 10:' }, tl: 'Ang Tinik sa Dugo ng Araw', en: 'The Thorn in the Blood of the Sun', baybayin: 'ᜆᜒᜈᜒᜃ᜔' },
  scenes: [
    scene({
      id: 'duelo', title: { tl: 'Ang Duelo ng Dangal', en: 'The Duel of Honor' }, card: { kicker: { tl: 'Ikalabindalawang Kabanata', en: 'Chapter Twelve' }, tl: 'Ang Unang Duelo sa Ulap', en: 'The First Duel in the Clouds', baybayin: 'ᜇᜓᜁᜎᜓ' },
      backdrop: { id: 'five_crowns_colosseum' }, ambience: 'arena', ambient: ['motes', 'embers'], light: { rim: NOON, side: 1, brightness: 1.05 }, score: 'battle', cold: true, stand: { kaelen: { at: [560, 0], props: ARMED }, champion: { at: [1180, 0], pose: 'kneel_exhausted', face: 'shock' } },
    }, [
      R(duel),
      L('114.1', 'shout', 'idle_breathe', 'Master Vulkan\'s maul and armor have been broken without any magic at all! The victor of the Duel of Honor, Princess Tala\'s smith... KAELEN!!', 'His voice cracks on the name. The arena takes it from him.', { cues: [{ at: 7600, sfx: 'crowd', gain: 1.1, vfx: { type: 'goldSparks', at: [800, 500], amount: 2 } }] }),
      // He gives the man his hand. That is what the smiths will tell their children.
      A(4200, ['kaelen', 'champion'], 'full', 'medium_two_shot', { kaelen: { props: K, looks: 'champion', keys: [{ at: 200, to: [800, 0], pose: 'walk_stride', move: 'walk', dur: 1300 }, { at: 1600, pose: 'offer', expression: 'warm', dur: 500 }] }, champion: { looks: 'kaelen', keys: [{ at: 2300, pose: 'reach', dur: 500 }, { at: 3000, pose: 'idle_breathe', expression: 'warm', dur: 800 }] } }, { cues: [{ at: 2700, sfx: 'crowd', gain: 0.9 }] }),
    ]),
    scene({
      id: 'mga-saksi', title: { tl: 'Ang mga Nakakita', en: 'Those Who Saw' }, backdrop: { id: 'five_crowns_colosseum', stands: true }, ambience: 'arena', light: { rim: NOON, side: 1, brightness: 1.0 }, score: 'rise',
      stand: { bato: { at: [430, 60], looks: 'tala' }, tala: { at: [760, 0], props: T, face: 'warm' }, zephyr: { at: [150, 0], props: Z, face: 'smirk' }, dayaw: { at: [1300, 60], props: ['lance'], face: 'angry' }, gubat: { at: [1720, 200], face: 'cold' } },
    }, [
      ...P(`
        114.2 smirk/point >tala @two | That one is my roommate! I told you, he's a monster with steel! | Whistling through two fingers first.
        114.3 warm/crossed >tala | He read the grain of the metal in the middle of a fight! I want to talk to him later, Tala! | One smith's daughter recognizing another smith.`),
      L('114.4', 'angry', 'clutch', 'They shamed me... Tala shamed me, and that smith with Dakila\'s ring... kill them... burn everything...', 'Two voices on one tongue, and the second one is not human.', { look: 'face', power: 'rot', cues: [{ at: 500, sfx: 'heartbeat' }, { at: 2600, sfx: 'heartbeat' }] }),
      L('114.5', 'smirk', 'idle_breathe', 'The First Prince of Fire will soon break... one more push, and war will catch between the Sun and the Sea.', 'A gardener watching a bud.', { look: 'bust' }),
    ]),
    dalawangPanday,
    scene({
      id: 'lagusan', title: { tl: 'Ang Lagusan ng mga Mandirigma', en: 'The Fighters\' Tunnel' }, backdrop: { id: 'purge_catacombs', marble: true }, ambience: 'cavern', light: { rim: '#ffb070', side: 1, brightness: 0.94 }, score: 'farewell', env: 'cavern',
      stand: { kaelen: { at: [620, 0], props: K, looks: 'tala' }, tala: { at: [1060, 20], props: T, face: 'warm', looks: 'kaelen' } },
    }, [
      ...P(`
        115.1 warm >kaelen @two | Kaelen! You did it so well up there! Chancellor Alonzo never even noticed the Eclipse Step! | Running the last few paces.
        115.2 warm/clutch >tala | Because of the breathing you taught me last night, Tala. Without it, the stone might have burst at the very first blow. | Still a little out of breath.`),
      A(3400, ['dayaw', 'kaelen'], 'full', 'wide_establishing', { dayaw: { at: [2050, 40], props: ['lance'], expression: 'angry', eyeGlow: '#8fdf4a', turn: -0.8, keys: [{ at: 200, to: [1620, 40], pose: 'walk_stride', move: 'walk', dur: 2200, ease: 'linear' }, { at: 2500, pose: 'loom', dur: 400 }] }, tala: { looks: [2000, 0] }, kaelen: { looks: [2000, 0], keys: [{ at: 1500, expression: 'cold', dur: 300 }] } }, { score: 'dread', cues: [{ at: 300, sfx: 'chain' }, { at: 900, sfx: 'step' }, { at: 1700, sfx: 'step' }] }),
      ...P(`
        115.3 angry/point >kaelen @low !rot | Where did you get the ring on that sword, gutter-born? | His eyes never leave the ring.
        115.4 shock >dayaw @over | Brother Dayaw?! What is happening to you? Why is your fire shaking, and why are you so pale?! | A little sister, before a princess.
        115.5 angry/command >tala @bust | Be silent, Tala! I know you went to Bantay-Bato to plot with the enemies of the Empire! And this smith smells of death! | The words come too fast, as if pushed.
        115.6 shock/point >tala @two | Tala, look at his neck! That is no longer him speaking. The poison of the Wither-Bloom is spreading up to his head! | Quick, clear. He has seen metal rot like this.`),
      R(rage.wrap([
        ...rage.surge('R', 'rot', { line: W('115.7', 'DIE, BOTH OF YOU!!', 'A scream with something growing in it.', 1700, 'cavern'), stands: true }),
        ...rage.round([['R', 'across', 'block'], ['R', 'over', 'slip'], ['R', 'low', 'hop']], { line: W('116.1', 'Brother Dayaw, wake up! Someone is poisoning your mind!', 'Shouted past Kaelen\'s shoulder.', 1200, 'cavern') }),
        ...rage.round([['R', 'over', 'block', 'heavy']], { line: W('116.2', 'I will be Emperor!! No one, not even you, Tala, not Princess Mayari, will take my crown!', 'He believes it. That is the horror of it.', 1300, 'cavern') }),
      ])),
      N('kaelen', { at: [560, 0], props: ARMED, face: 'cold' }), N('dayaw', { at: [1080, 0], props: ['lance'], face: 'angry' }), N('tala', { at: [220, 40], props: T, face: 'shock' }),
      // She never raises her voice. The tunnel does it for her.
      A(3800, ['mayari', 'dayaw'], 'full', 'low_angle_hero', { mayari: { at: [1720, 60], props: ['tide'], expression: 'cold', turn: -0.8, pose: 'channel', keys: [{ at: 900, pose: 'strikeAcross', dur: 160, ease: 'strike' }, { at: 2000, pose: 'offer', dur: 600 }] }, dayaw: { looks: 'kaelen', keys: [{ at: 1200, pose: 'recoil', expression: 'shock', dur: 260 }, { at: 2300, pose: 'clutch', expression: 'pain', dur: 500 }] }, kaelen: { looks: 'dayaw', pose: 'guard' } }, { score: 'water', cues: [{ at: 900, sfx: ['whoosh', 'splash'], vfx: { type: 'whip', at: 'mayari.hand', to: 'dayaw.hand', dur: 2400, color: '110,180,255', hold: true } }, { at: 1250, sfx: 'freeze', vfx: [{ type: 'splash', at: 'dayaw.chest', amount: 1.6 }, { type: 'steam', at: 'dayaw.chest', amount: 0.8 }] }] }),
      ...P(`
        116.3 cold/offer >dayaw @over !water | Lower your spear, Prince Dayaw. No one may draw blood outside the arena... and it seems you are burning with fever. | A nurse's voice, and a queen's.
        116.4 shock/clutch >mayari @bust | Ugh... w-what am I doing here...? | Himself, suddenly, and very young.
        117.1 pain/clutch >mayari | My head hurts... let us go back to the tower... | Muttered to nobody.`),
      A(4200, ['dayaw', 'tala'], 'full', 'wide_establishing', { dayaw: { turn: 0.8, keys: [{ at: 300, to: [2260, 120], pose: 'walk_stride', move: 'walk', dur: 3700, ease: 'linear' }], leaves: true }, tala: { looks: [2200, 0], keys: [{ at: 700, to: [430, 30], pose: 'walk_stride', move: 'walk', dur: 700 }, { at: 1500, pose: 'reach', expression: 'sad', dur: 700 }] }, kaelen: { props: K, looks: [2200, 0] }, mayari: { keys: [{ at: 0, to: [1240, 40], pose: 'walk_stride', move: 'walk', dur: 1500 }], looks: 'kaelen' } }, { cues: [{ at: 900, sfx: 'step', gain: 0.6 }] }),
      ...P(`
        117.2 cold >kaelen @two | Your suspicion was right. A seed of the Wither-Bloom, a forbidden plant from Gubat-Lunti. It is planted in the blood, to make its victim obey. | Diagnosis first. Feelings later.
        117.3 cold/crossed >mayari @over | You stopped the poison in Prince Dayaw's neck because if he died today, your own plan would be ruined, Princess Mayari. | Not cruel. Exact.
        117.4 angry/point >mayari @bust | I saw you last night, in the drains of the harbor. You sent a red pearl to the Sunken Court, about me. | He puts it on the table like a blade.
        117.5 angry >mayari @low !fire | Mayari! You would betray Kaelen to your mother?! | Her hands are already lit.
        117.6 cold/offer >kaelen @two | If I meant to have my mother take you, Kaelen, I would have given her your true name and your face. I told the pearl only that the Sixth Stone lives, to keep my mother from attacking the Fire Realm this very week! | For once she is hurrying.
        118.1 cold >tala @over | Listen, both of you. Your father, Emperor Magiting, and my mother, Queen Amihan, are each raising a secret army. They are waiting for one thing only, to set the whole continent at war. | Laying down her last secret but one.
        118.2 shock >mayari @bust | And the seed in Brother Dayaw's neck will be used to kill you on the last day of the tournament, so that Fire and Water destroy each other! | It falls into place, and it is terrible.
        118.3 neutral/offer >kaelen @two | This is the route of the airship of Captain Vane and Lieutenant Soren. They land on the Isle of Rust, in the Eastern Sea, three days from now, before your sister Lira is taken to Lupa-Tibay. | A folded map, held out. A promise kept.
        118.4 warm >mayari @over | You kept your word about the map. So I will tell you what Tala and I found last night, beneath the Root-Library. | He decides to trust her, and says it plainly.
        118.5 neutral/point >mayari | The mark on my arm opened five rings of the black door on the lowest floor. But the last seal needs the magic of the royal blood of Lulan-Tubig. | Careful with every word.
        118.6 shock >kaelen @bust | The Chamber of the First Covenant... you opened five seals?! Then the true record is in there: why Karimlan was erased, and who planted the poison in Prince Dayaw! | The calm breaks at last.
        118.7 cold/command @group | Then tonight at midnight, the three of us, with Zephyr the archer keeping watch above, will go down into the Root-Library and open that door! | A princess giving an order, and a friend asking.`),
    ]),
    scene({
      id: 'ikaanim-na-selyo', title: { tl: 'Ang Ikaanim na Selyo', en: 'The Sixth Seal' }, backdrop: { id: 'purge_catacombs', marble: true, things: [{ kind: 'ringDoor', at: [1150, 420], lit: 5 }] }, ambience: 'cavern', ambient: ['motes'], light: { rim: '#8fc4ff', side: 1, brightness: 0.88 }, score: 'eclipse', env: 'cavern',
      stand: { kaelen: { at: [560, 40], props: K, looks: 'mayari' }, mayari: { at: [900, 60], props: ['tide'] }, tala: { at: [230, 0], props: T } },
    }, [
      L('119.1', 'smirk', 'idle_breathe', 'The way is clear up here. You have fifteen minutes before the stone guards come round again!', 'Dropped down a stairwell, half a laugh in it.', { look: 'wide' }),
      A(5200, ['mayari', 'kaelen'], 'wide', 'low_angle_hero', { mayari: { looks: [1150, 420], keys: [{ at: 100, to: [980, 190], pose: 'walk_stride', move: 'walk', dur: 1300 }, { at: 1600, pose: 'bestow', expression: 'closed', dur: 700 }] }, kaelen: { looks: [1150, 420], keys: [{ at: 700, to: [640, 110], pose: 'walk_stride', move: 'walk', dur: 900 }] }, tala: { looks: [1150, 420] } }, { cues: power('mayari', 'water', 1700, 3300) }),
      L('119.2', 'shock', 'reach', 'The seal is answering... the door is opening!', 'A whisper that wants to be a shout.', { look: 'low', rest: { backdrop: { things: [{ kind: 'ringDoor', at: [1150, 420], lit: 6, openAt: 900 }] } }, cues: [{ at: 300, sfx: 'splash', gain: 0.5 }, { at: 900, sfx: ['rumble', 'door'], shake: 'light', tremor: { dur: 2600, power: 0.3 }, vfx: { type: 'dust', at: [1150, 838], amount: 1.4 } }] }),
      L('119.3', 'cold', 'command', 'Go in, while the way is open!', 'Already moving.', { look: 'two', rest: { backdrop: { things: [{ kind: 'ringDoor', at: [1150, 420], lit: 6, openAt: -1 }] } } }),
      A(3800, ['kaelen', 'tala', 'mayari'], 'wide', 'wide_establishing', { mayari: { turn: 0.6, keys: [{ at: 0, to: [1130, 400], pose: 'walk_stride', move: 'walk', dur: 1500 }, { at: 1500, opacity: 0, dur: 500 }], leaves: true }, kaelen: { turn: 0.6, keys: [{ at: 300, to: [1150, 400], pose: 'walk_stride', move: 'walk', dur: 2100 }, { at: 2400, opacity: 0, dur: 500 }], leaves: true }, tala: { turn: 0.6, keys: [{ at: 500, to: [1150, 400], pose: 'walk_stride', move: 'walk', dur: 2600 }, { at: 3100, opacity: 0, dur: 500 }], leaves: true } }, { backdrop: { things: [{ kind: 'ringDoor', at: [1150, 420], lit: 6, openAt: -1 }] }, cues: [{ at: 400, sfx: 'step' }, { at: 1200, sfx: 'step' }, { at: 2000, sfx: 'step' }] }),
    ]),
    scene({
      id: 'unang-kasunduan', title: { tl: 'Ang Silid ng Unang Kasunduan', en: 'The Chamber of the First Covenant' }, backdrop: { id: 'moon_cistern_sanctuary', things: [{ kind: 'guardians', at: [800, 760] }] }, ambience: 'cistern', ambient: ['motes'], light: { rim: '#bcd6ff', side: -1, brightness: 0.9 }, score: 'dread', env: 'cavern',
      stand: { tala: { at: [430, 0], props: T, face: 'shock' }, kaelen: { at: [780, 20], props: K, face: 'shock' }, mayari: { at: [1130, 0], props: ['tide'] } },
    }, [
      ...P(`
        120.1 shock @wide | What is this place...?! This is no ordinary library! | Her voice comes back to her from very far away.
        120.2 shock/point >kaelen @high | Look at what stands in the middle of the hall... | She has stopped walking.
        120.3 angry/point >tala @low | Those stone figures beneath Alapaap... they are not statues. They are the people of Karimlan, made into a living seal!! | Horror turning into fury, word by word.`),
    ]),
    ...covenant,
  ],
};
