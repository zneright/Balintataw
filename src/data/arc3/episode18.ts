import type { Episode, Furniture } from '../../types/episode';
import { DAWN } from '../arc2/kit';
import { bout } from '../bout';
import { teller } from '../tell';
import { CAST3 } from './cast';
import { angLaso, dalawangTasa, hulingGabiNgKarimlan, saIlalimNgBato, saNgayon } from './more';
import { K2, ship, WHOLE, Z } from './gear';
import { TEXT } from './script';

const { line: L, act: A, run: R, now: N, see: I, scene, pages: P } = teller('a3e18', TEXT, CAST3);
const COAL = '#ff9a4a'; const MOONLIT = '#a9c4ff'; const STAR = '#cfc4ff'; const NOON = '#ffe2a8';
/** Two stones side by side on the hill. */
const GRAVES: Furniture[] = [{ kind: 'grave', at: [700, 300], size: 1 }, { kind: 'grave', at: [980, 300], size: 1 }];
/** Nobody is trying to hurt anybody. It shows: they are grinning. */
const game = bout('A friendly match', { who: 'zephyr', props: ['bow'], rim: '#8af0c8', trail: 'soul', reach: 260 }, { who: 'kaelen', props: ['hiltRing'], rim: NOON, trail: 'solar', reach: 240 }, { x: [440, 1180], stage: { ambience: 'dawn', light: { rim: NOON, side: 1, brightness: 1.05 } } });

export const episode18: Episode = {
  id: 'arc3-ep18', number: 18,
  title: { tl: 'Bukang-Liwayway', en: 'Daybreak' },
  synopsis: {
    tl: 'Wala nang korona, wala nang batong dapat ipaglaban. May pandayang dapat buksan, may dagat na dapat tawirin, at may munting kamay na gustong humawak ng martilyo.',
    en: 'There are no more crowns, and no more stones to fight over. There is a forge to open, a sea to cross, and a very small hand that wants to hold a hammer.',
  },
  endCard: { kicker: { tl: 'Ang kasaysayang hindi naisulat:', en: 'The history nobody wrote down:' }, tl: 'Karimlan, ang Unang Pandayan', en: 'Karimlan, the First Forge', baybayin: 'ᜃᜇᜒᜋ᜔ᜎᜈ᜔' },
  scenes: [
    // ------------------------------------------------------------------ pp. 251-252
    scene({
      id: 'luntiang-bundok', title: { tl: 'Ang Luntiang Bundok', en: 'The Green Mountain' }, card: { kicker: { tl: 'Ikatatlumpu\'t Limang Kabanata', en: 'Chapter Thirty-Five' }, tl: 'Ang Bagong Pandayan sa Hangganan', en: 'The New Forge on the Border', baybayin: 'ᜉᜈ᜔ᜇᜌᜈ᜔' },
      backdrop: { id: 'bantay_bato_ridge_cairn', peace: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.05 }, score: 'hearth', wind: 0.001,
      stand: { kaelen: { at: [700, 0], props: K2, face: 'warm' }, tala: { at: [960, 30], props: ['uncloaked'], face: 'warm' } },
    }, [
      A(5600, ['kaelen', 'tala'], 'wide', 'wide_establishing', { kaelen: { at: [180, 0], turn: 0.8, keys: [{ at: 200, to: [700, 0], pose: 'walk_stride', move: 'walk', dur: 4400, ease: 'linear' }] }, tala: { at: [430, 30], turn: 0.8, keys: [{ at: 200, to: [960, 30], pose: 'walk_stride', move: 'walk', dur: 4400, ease: 'linear' }] } }, { cues: [{ at: 700, sfx: 'step', gain: 0.4 }, { at: 1700, sfx: 'step', gain: 0.4 }, { at: 2700, sfx: 'step', gain: 0.4 }, { at: 3700, sfx: 'step', gain: 0.4 }] }),
      ...P(`251.2 warm/idle_breathe >tala @wide | Look at Bantay-Bato now, Tala... there are trees growing where the ash mines used to be. | He has to stop walking to say it.`),
      A(4600, ['kaelen', 'tala', 'alab'], 'wide', 'wide_establishing', { kaelen: { looks: 'alab' }, tala: { looks: 'alab' }, alab: { at: [1780, 20], turn: -0.8, expression: 'warm', keys: [{ at: 300, to: [1270, 20], pose: 'walk_stride', move: 'dash', dur: 1900, ease: 'linear' }, { at: 2500, pose: 'bow_down', dur: 600 }, { at: 3600, pose: 'idle_breathe', dur: 500 }] } }, { cues: [{ at: 600, sfx: 'step' }, { at: 1200, sfx: 'step' }, { at: 1800, sfx: 'step' }] }),
      N('alab', { at: [1270, 20], face: 'warm' }),
      ...P(`
        251.3 warm/bow_down >kaelen @group | Master Kaelen! Lady Tala! Welcome home! The miners and I have fixed up Tandang Daki's old forge for you! | He has soot to the elbows. He looks ten years younger.
        251.4 smirk/idle_breathe >alab @two | Thank you, Captain Alab. It seems you've learned some respect for smiths. | She lets it hang there, with great enjoyment.
        +251.41 Alab warm/clutch >kaelen @bust | Nabasag ko po ang pinto n'yo noon. Kaya ako na mismo ang gumawa ng bago. Tatlong beses ko pong inulit. | I broke your door, once. So I made the new one myself. I had to do it over three times. | The hinges are on the wrong side. Nobody will ever mention it.
        +251.42 Kaelen warm/idle_breathe >alab @two | Salamat, Alab. Dito ka na maghapunan. | Thank you, Alab. Stay to supper. | It is exactly what the old man would have said.`),
    ]),
    scene({
      id: 'dito-nagsimula', title: { tl: 'Dito Nagsimula', en: 'Where It Began' }, backdrop: { id: 'black_cinder_forge', anvilAt: [820, 180] }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 1 }, score: 'hearth', cold: true,
      stand: { kaelen: { at: [700, 0], props: K2, face: 'warm' }, tala: { at: [1040, 30], props: ['uncloaked'], face: 'warm' } },
    }, [
      A(6000, 'kaelen', 'wide', 'wide_establishing', { kaelen: { at: [240, 0], turn: 0.8, keys: [{ at: 300, to: [660, 0], pose: 'walk_stride', move: 'walk', dur: 2300, ease: 'linear' }, { at: 3200, pose: 'touch', expression: 'closed', dur: 700 }] } }, { alone: true, cues: [{ at: 900, sfx: 'step' }, { at: 1800, sfx: 'step' }, { at: 3500, sfx: 'anvil', gain: 0.25 }] }),
      ...P(`
        251.5 warm/idle_breathe >tala @two | This is where it all started. You knocked at that door in the middle of an ash storm. | He nods at it. It is a very bad door.
        +251.51 Tala smirk/idle_breathe >kaelen @bust | At pinagbuksan mo ako kahit sinabi ng matanda na huwag. | And you let me in, when the old man told you not to. | She has never forgotten it.
        +251.52 Kaelen smirk/idle_breathe >tala @two | Pinagsisihan ko nga agad. Sinunog mo 'yong kurtina. | I regretted it at once. You burned the curtain. | That was true too.`),
      A(3800, ['tala', 'kaelen'], 'full', 'medium_two_shot', { tala: { looks: 'kaelen', keys: [{ at: 900, pose: 'reach', expression: 'shock', dur: 400 }] }, kaelen: { looks: 'tala', keys: [{ at: 1300, turn: -0.6, expression: 'shock', dur: 400 }] } }, { alone: true, cues: [{ at: 700, sfx: ['hum', 'glint'], tremor: { dur: 1800, power: 0.25 } }] }),
      ...P(`
        251.6 shock/reach >kaelen @bust | Did you feel that, Kaelen? I thought all the Veritas Shards were gone. | Her hand has found his sleeve before she knew it.
        251.7 shock/point >tala @two | The stones are gone... but one last piece of iron came down from Soren's ship, over by the old ruins! | He says the name for the first time in weeks.`),
    ]),
    scene({
      id: 'guwantes-ni-soren', title: { tl: 'Ang Guwantes ni Soren', en: 'Soren\'s Gauntlet' }, backdrop: { id: 'bantay_bato_ridge_cairn', peace: true, cairn: 5, hammer: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: -1, brightness: 1.02 }, score: 'reading', cold: true, wind: 0.0012,
      stand: { kaelen: { at: [820, 0], props: K2, face: 'cold' }, tala: { at: [1080, 40], props: ['uncloaked'], face: 'cold' }, lira: { at: [510, 0], face: 'warm' }, zephyr: { at: [270, 50], props: Z, face: 'warm' } },
    }, [
      A(4600, ['lira', 'zephyr', 'kaelen', 'tala'], 'wide', 'wide_establishing', { lira: { at: [-200, 0], turn: 0.8, keys: [{ at: 200, to: [610, 0], pose: 'dash_lean_blur', move: 'dash', dur: 1500, ease: 'linear' }, { at: 1800, pose: 'reach', dur: 300 }] }, zephyr: { at: [-420, 50], turn: 0.8, keys: [{ at: 400, to: [270, 50], pose: 'walk_stride', move: 'walk', dur: 3000, ease: 'linear' }] }, kaelen: { looks: 'lira', keys: [{ at: 1700, pose: 'reach', expression: 'warm', dur: 300 }] }, tala: { looks: 'lira', expression: 'warm' } }, { cues: [{ at: 400, sfx: 'step' }, { at: 800, sfx: 'step' }, { at: 1200, sfx: 'step' }, { at: 1800, sfx: 'swell', gain: 0.5 }] }),
      ...P(`
        252.1 warm/reach >kaelen @two | Brother Kaelen! Tala! We saw it from the sky too, the light that fell on the mountain! | She has grown a whole hand's width since spring.
        252.2 warm/idle_breathe >lira @group | You two are just in time. We're on our way to the hill where we built Tandang Daki's grave. | He puts a hand on her head, and has to reach up a little.
        252.3 warm/idle_breathe >kaelen @bust | Mayari and Hiraya are right behind us on the Council's ship. It looks like the past has left us a present. | He flew here through four meetings.`),
      A(5600, ['kaelen', 'lira', 'tala', 'zephyr'], 'wide', 'wide_establishing', { kaelen: { turn: 0.5, keys: [{ at: 600, pose: 'kneel', dur: 700 }, { at: 1800, pose: 'reachLow', expression: 'shock', dur: 600 }] }, lira: { at: [610, 30], looks: 'kaelen' }, tala: { looks: 'kaelen' }, zephyr: { looks: 'kaelen' } }, { cues: [{ at: 1900, sfx: ['hum', 'glint'], vfx: [{ type: 'ring', at: [900, 820], amount: 1.4, color: '200,220,255' }, { type: 'frostMist', at: [900, 820], amount: 1.4 }] }] }),
      N('kaelen', { at: [820, 0], props: K2, pose: 'kneel', face: 'shock' }), N('lira', { at: [610, 30], face: 'sad' }),
      ...P(`
        252.4 sad/clutch >kaelen @two | It's Brother Soren's gauntlet...! | Scorched white, half buried in clover.
        252.5 sad/kneel >lira @bust | A seal of time has kept his last message safe for us. | The old spiral, the size of a coin. He'd learned to do it with his own hand.`),
    ]),
    // ------------------------------------------------------------------ p. 253-254
    scene({
      id: 'liham-ni-soren', title: { tl: 'Ang Liham ni Soren', en: 'Soren\'s Letter' }, backdrop: { id: 'bantay_bato_ridge_cairn', peace: true, cairn: 5, hammer: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.04 }, score: 'farewell', cold: true, wind: 0.001,
      stand: { kaelen: { at: [820, 0], props: ['bagaBack', 'hiltRing', 'letter'], face: 'sad' }, lira: { at: [600, 40], face: 'sad', looks: 'kaelen' }, tala: { at: [1080, 40], props: ['uncloaked'], face: 'sad', looks: 'kaelen' }, zephyr: { at: [360, 60], props: Z, face: 'sad', looks: 'kaelen' } },
    }, [
      ...P(`253.1 sad/idle_breathe @two | It's in Soren's own handwriting: "Kaelen, if you are reading this, then we did it, we broke the wall of Alapaap..." | The letters are neat, and small, and lean a little. So did his letters at eight.`),
      L('253.2', 'warm', 'idle_breathe', '"Do not bury my name in sadness. But remember this: beyond the Eastern Sea there is another continent, where the first stars came from. Take good care of the peace we forged."', 'His own voice, unhurried, out of the paper.', { who: 'Soren Letter', insert: { id: 'memory' } }),
      ...P(`
        +253.21 Letter warm/idle_breathe @face | "P.S. Huwag mong kalimutan ang espada ko. Sabi mo, tig-isa tayo." | "P.S. Don't forget my sword. You said one each." | You can hear that he is smiling.
        +253.22 Kaelen sad/clutch >tala @bust | ...Ang loko. | ...That idiot. | He laughs, and it goes to pieces halfway.`),
      A(6400, ['kaelen', 'lira', 'tala', 'zephyr'], 'wide', 'wide_establishing', { kaelen: { props: ['baga', 'hiltRing'], turn: 0.5, keys: [{ at: 700, pose: 'slamUp', dur: 700 }, { at: 1800, pose: 'slamDown', expression: 'closed', dur: 500 }, { at: 3300, pose: 'kneel', dur: 900 }] }, lira: { looks: 'kaelen', keys: [{ at: 3800, pose: 'kneel', dur: 700 }] }, tala: { looks: 'kaelen', keys: [{ at: 4000, pose: 'bow_down', dur: 700 }] }, zephyr: { looks: 'kaelen', keys: [{ at: 4000, pose: 'bow_down', dur: 700 }] } }, { backdrop: { things: GRAVES }, cues: [{ at: 2300, sfx: ['clash', 'hum'], vfx: { type: 'goldSparks', at: [900, 820], amount: 1.6 } }, { at: 3600, sfx: 'choir', gain: 0.6 }] }),
      N('kaelen', { at: [820, 0], props: ['hiltRing', 'bread'], pose: 'kneel', face: 'sad' }), N('lira', { at: [600, 40], pose: 'kneel', face: 'closed' }),
      ...P(`
        +253.23 Kaelen warm/kneel @two | Ito na ang sa 'yo, Soren. Puting bakal. Magaan. Hindi mo kailangang manakit gamit 'yan. | Here's yours, Soren. White steel. It's light. You don't have to hurt anybody with it. | He'd finished it months ago. He had nowhere to take it.
        253.3 warm/kneel @bust | Rest now, both of you, up here on top of the mountain. Father. Soren. | He sets down three pieces of bread. The third one stays.
        253.4 warm/reach >kaelen @two | The dark will never come back to the land you two watched over. | She pours a little fire into the grass. It burns like a candle, and hurts nothing.`),
    ]),
    scene({
      id: 'pagtitipon-sa-burol', title: { tl: 'Pagtitipon sa Burol', en: 'Lunch on the Hill' }, backdrop: { id: 'bantay_bato_ridge_cairn', peace: true, cairn: 5, hammer: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.06 }, score: 'hearth', wind: 0.001,
      stand: { mayari: { at: [1130, 0], face: 'warm' }, bato: { at: [1360, 50], face: 'warm' }, dayaw: { at: [900, 60], face: 'warm' }, kaelen: { at: [520, 0], props: K2, face: 'warm' }, tala: { at: [310, 40], props: ['uncloaked'], face: 'warm' }, zephyr: { at: [720, 110], props: Z, face: 'warm' }, lira: { at: [120, 60], face: 'warm' } },
    }, [
      ...P(`
        253.5 warm/offer >kaelen @group | We brought wine from Lulan-Tubig, and bread from Lupa-Tibay, for our gathering! | A basket on each arm. A queen, carrying the lunch.
        253.6 sad/bow_down >tala @two | And I came to pay my respects to my father's first general. And to the smith who saved my life. | He bows to the stone before he bows to anyone.
        254.1 sad/idle_breathe >kaelen @bust | The first time we met, on the docks of Alapaap, I called you gutter trash, Kaelen. But it was you who showed me what honour really is. | He has practised it. It still comes out hard.
        254.2 warm/idle_breathe >dayaw @two | That's over, Dayaw. You look better without all that armour on your shoulders. | He means the weight.
        +254.21 Dayaw sad/idle_breathe >kaelen @face | ...May mga gabing nagigising pa rin ako. Tinitingnan ko ang kamay ko. | ...Some nights I still wake up. And I look at my hands. | Quietly, so his sister won't hear.
        +254.22 Kaelen sad/idle_breathe >dayaw @two | Kumatok ka lang. Laging may apoy dito, kahit anong oras. | Just knock. There's always a fire lit here, whatever the hour. | He doesn't tell him it will pass.
        254.3 smirk/idle_breathe >dayaw @two | How's the teaching going, with the new students in Alapaap, Brother? | She heard. She changes the subject for him.
        254.4 warm/clutch >tala @bust | Teaching a room of naughty children is harder than leading an army. That's why I need help from every one of you next month! | He has chalk in his hair.
        254.5 warm/idle_breathe >kaelen @group | Now the Shards are gone, the magic in the earth and water runs naturally again. It's weaker than before, but it doesn't destroy our bodies any more! | She lifts one pebble, with great effort, and beams at it.
        254.6 smirk/idle_breathe >mayari @two | And best of all, I can fly without a single assassin chasing me! | He leans back on both hands.
        254.7 warm/idle_breathe >zephyr @bust | Thank you for keeping your promise, Zephyr, and giving Lulan-Tubig a chance. | She has been waiting for a moment without papers in it.
        254.8 warm/idle_breathe >mayari @two | We're both building the new world, Mayari. There's no room in it for yesterday's anger. | He passes her the bigger piece of bread.`),
    ]),
    // ------------------------------------------------------------------ p. 255
    scene({
      id: 'mapa-ng-silangan', title: { tl: 'Ang Mapa ng Silangan', en: 'The Map of the East' }, card: { kicker: { tl: 'Ikatatlumpu\'t Anim na Kabanata', en: 'Chapter Thirty-Six' }, tl: 'Ang Tawag ng Malayong Dagat', en: 'The Call of the Far Sea', baybayin: 'ᜇᜄᜆ᜔' },
      backdrop: { id: 'forge_kusina', meal: { cups: ['kaelen', 'lira', 'tala'], bread: 2, kettle: true } }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 1 }, score: 'reading', cold: true,
      stand: { bato: { at: [1165, 40], seat: 'sit', face: 'warm' }, kaelen: { at: [900, 210], seat: 'heels', props: ['hiltRing'], face: 'cold' }, tala: { at: [690, 215], seat: 'heels', props: ['uncloaked'], face: 'cold' }, lira: { at: [440, 50], seat: 'sit', face: 'warm' }, mayari: { at: [1400, 150], face: 'warm' } },
    }, [
      ...P(`
        255.2 warm/offer >kaelen @group | We've brought news from the library of Alapaap as well. What Soren wrote in his last letter is true. We found this map of the Eastern Sea under Amihan-Uno's throne! | She unrolls it between the cups.
        255.3 shock/point >bato @two | That crest, on the far side of the sea... it's half of the mark of Karimlan! | He turns his own wrist over to compare.
        255.4 shock/idle_breathe >kaelen @bust | Some ships of Karimlan got away! They crossed the Eastern Sea four hundred years ago, before the Chasm of Mist was closed! | She has run to the end of the thought before anybody.
        255.5 warm/reach >kaelen @two | Brother Kaelen! That means you're not the last of your blood in the whole world. You have family alive, on the other side of the ocean! | She is happier about it than he is. She knows what it's worth.`),
      A(4600, 'kaelen', 'waist', 'extreme_closeup', { kaelen: { turn: 0.4, pose: 'idle_breathe', expression: 'shock', keys: [{ at: 1800, expression: 'sad', dur: 700 }, { at: 3300, expression: 'warm', dur: 700 }] } }, { alone: true, cues: [{ at: 900, sfx: 'heartbeat' }, { at: 2300, sfx: 'heartbeat' }] }),
      ...P(`
        255.6 warm/idle_breathe >kaelen @group | And Hiraya, Zephyr and I have had a new exploring ship built, down at the docks of Pasig-Ulap. It can stand up to the great waves of the East. | She's trying to sound casual. She drew the keel herself.
        255.7 warm/clutch >tala @low | All my life I fought to survive, and to end a war... and now we can set sail, not to fight, but to find out where I came from! | He says "set sail" as though it might be taken back.`),
    ]),
    // ------------------------------------------------------------------ pp. 256-257
    scene({
      id: 'dalawang-singsing', title: { tl: 'Dalawang Singsing', en: 'Two Rings' }, backdrop: { id: 'black_cinder_forge', night: true, anvilAt: [820, 180] }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 0.95 }, score: 'hearth', cold: true,
      stand: { kaelen: { at: [740, 0], props: ['hammer', 'hiltRing'], face: 'warm' }, tala: { at: [1130, 20], props: ['uncloaked'], face: 'warm' } },
    }, [
      A(5200, ['kaelen', 'tala'], 'wide', 'wide_establishing', { kaelen: { turn: 0.5, pose: 'slamUp', keys: [{ at: 900, pose: 'slamDown', dur: 160 }, { at: 1700, pose: 'slamUp', dur: 500 }, { at: 2700, pose: 'slamDown', dur: 160 }, { at: 3500, pose: 'idle_breathe', dur: 500 }] }, tala: { at: [1560, 20], turn: -0.8, keys: [{ at: 600, to: [1130, 20], pose: 'walk_stride', move: 'walk', dur: 2300, ease: 'linear' }] } }, { cues: [{ at: 1060, sfx: 'anvil', gain: 0.6, vfx: { type: 'goldSparks', at: [880, 640], amount: 1 } }, { at: 2860, sfx: 'anvil', gain: 0.6, vfx: { type: 'goldSparks', at: [880, 640], amount: 1 } }, { at: 1200, sfx: 'step', gain: 0.4 }, { at: 2200, sfx: 'step', gain: 0.4 }] }),
      ...P(`
        256.1 warm/idle_breathe >kaelen @two | What are you making tonight, the night before we leave, Kaelen? I thought we were finished with weapons. | She has been listening from the yard. The hammer sounded nervous.
        256.2 warm/idle_breathe >tala @bust | It isn't a weapon this time, Tala. Tandang Daki used to say that the highest art of a smith is not to make a sword. It's to join two pieces of iron so that they never come apart. | He has turned his body, so that she can't see the anvil.
        256.3 shock/idle_breathe >kaelen @face | Kaelen...? | It is very quiet in the forge.`),
      A(5200, ['kaelen', 'tala'], 'full', 'medium_two_shot', { kaelen: { at: [900, 0], props: ['hiltRing'], looks: 'tala', keys: [{ at: 600, pose: 'kneel', dur: 900 }, { at: 2200, pose: 'offer', dur: 600 }] }, tala: { looks: 'kaelen', keys: [{ at: 1700, pose: 'clutch', expression: 'shock', dur: 500 }] } }, { alone: true, cues: [{ at: 2400, sfx: ['glint', 'choir'], vfx: { type: 'goldSparks', at: 'kaelen.hand', amount: 1.6 } }] }),
      N('kaelen', { at: [900, 0], props: ['hiltRing'], pose: 'kneel', face: 'warm' }),
      ...P(`
        256.4 warm/kneel >tala @two | We began with an oath of iron and fire, to save our families. Now that the world is free... I want to give you this promise with no war in it. | Two thin rings. One is black star-iron, the other is gold, and each has a thread of the other running through.
        256.5 warm/kneel >tala @bust | Will you come with me, to the other side of the sea, Tala? And every day after that? | He forgot the speech. This is what was left.
        +256.51 Tala warm/clutch >kaelen @face | ...Panday, tinunaw ko ang korona ko para sa 'yo. Ano pa ba ang hinihintay mo? | ...Smith, I melted down my crown for you. What have you been waiting for? | She's crying, and very annoyed about it.
        257.1 warm/reach >kaelen @two | Wherever the wind and the waves take you, smith, I'll still be the one who looks after your fire. | She holds out her hand. It's shaking, and it's perfectly warm.`),
      A(5600, ['kaelen', 'tala'], 'full', 'medium_two_shot', { kaelen: { looks: 'tala', pose: 'reach', expression: 'closed' }, tala: { at: [1060, 20], looks: 'kaelen', pose: 'reach', expression: 'closed' } }, { alone: true, cues: [{ at: 300, sfx: 'swell', vfx: [{ type: 'goldSparks', at: [980, 520], amount: 2.4 }, { type: 'petals', at: [960, 200], dur: 5000, amount: 1.4 }] }] }),
      N('kaelen', { at: [860, 0], props: ['hiltRing'], face: 'warm' }), N('tala', { at: [1060, 20], props: ['uncloaked'], face: 'closed' }),
      ...P(`
        257.3 warm/idle_breathe @face | Can you see us now, Father? Soren? The boy you left behind isn't alone any more. | To the empty stool by the fire.`),
      L('257.2', 'warm', 'idle_breathe', 'Out of the ashes of silence, a new legend was born.', 'The storyteller, nearly whispering.', { look: 'wide' }),
    ]),
    // ------------------------------------------------------------------ pp. 258-259
    scene({
      id: 'barko-ng-anim-na-bituin', title: { tl: 'Ang Barko ng Anim na Bituin', en: 'The Ship of Six Stars' }, card: { kicker: { tl: 'Ikatatlumpu\'t Pitong Kabanata', en: 'Chapter Thirty-Seven' }, tl: 'Ang Barko ng Anim na Bituin', en: 'The Ship of Six Stars', baybayin: 'ᜊᜇ᜔ᜃᜓ' },
      backdrop: { id: 'alapaap_sky_docks' }, ambience: 'plaza', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.06 }, score: 'rise', wind: 0.0012,
      stand: { bato: { at: [1180, 0], face: 'warm' }, kaelen: { at: [840, 0], props: K2, face: 'warm' }, tala: { at: [630, 50], props: ['uncloaked'], face: 'warm' }, lira: { at: [420, 20], props: ['quill'], face: 'warm' }, lawin: { at: [180, 50], face: 'warm' }, dayaw: { at: [1420, 50], face: 'warm' } },
    }, [
      ...P(`
        258.2 warm/command >kaelen @group | We put the forges of Lupa-Tibay together with the trees of Gubat-Lunti to build this ship, Kaelen. Not even the worst storm of the Eastern Sea can sink her! | She slaps the hull as if it were a buffalo.
        258.3 warm/idle_breathe >bato @two | I've never seen work like it, Hiraya. Thank you, all of you. | He has already found the best weld, and is stroking it with his thumb.
        258.4 warm/clutch >lawin @two | I'm going to write down every land and every plant we find on the other side of the sea, Old Lawin! | She has brought eleven notebooks.
        +258.41 Lawin warm/idle_breathe >lira @bust | Iguhit mo rin ang mga ibon, apo. Malabo na ang mata ko, pero gusto ko pa rin silang makita. | Draw the birds too, child. My eyes are going, but I'd still like to see them. | He raised one king already. He has room for one more.`),
      A(4200, ['zephyr', 'mayari', 'kaelen', 'tala', 'lira', 'bato'], 'wide', 'wide_establishing', { zephyr: { at: [1000, 100], y: 200, turn: -0.4, props: Z, pose: 'freefall', expression: 'smirk', keys: [{ at: 300, y: 850, dur: 1100, ease: 'linear' }, { at: 1410, pose: 'crouch', dur: 100 }, { at: 2100, pose: 'akimbo', dur: 400 }] }, mayari: { at: [1700, 30], turn: -0.8, keys: [{ at: 900, to: [1400, 30], pose: 'walk_stride', move: 'walk', dur: 2000, ease: 'linear' }] }, kaelen: { looks: 'zephyr' }, tala: { looks: 'zephyr' }, lira: { looks: 'zephyr' }, bato: { looks: 'zephyr' } }, { cues: [{ at: 400, sfx: 'gale' }, { at: 1420, sfx: 'step' }] }),
      N('zephyr', { at: [1000, 100], props: Z, face: 'smirk' }), N('mayari', { at: [1400, 30], face: 'warm' }), N('dayaw', { at: [1600, 60], face: 'warm' }),
      ...P(`
        258.5 smirk/akimbo >kaelen @two | Did you two really think we'd let ourselves be left behind in Council meetings, while you sailed off to a new continent?! | He has packed. He packed last week.
        +258.51 Tala smirk/idle_breathe >zephyr @bust | At ang labimpitong petisyon tungkol sa mga kambing? | And the seventeen petitions about goats? | Sweetly.
        +258.52 Zephyr smirk/idle_breathe >tala @two | Ibinigay ko kay Kuya Dayaw. Mahilig siya sa kambing. | I gave them to your brother. He loves goats. | Behind him, Dayaw has just been handed a very large box.
        258.6 warm/idle_breathe >kaelen @group | This ship needs a helmsman for the wind, and a guide for the waves. We're coming with you! | She steps aboard before anybody can form an opinion.`),
    ]),
    scene({
      id: 'paglalayag', title: { tl: 'Ang Paglalayag', en: 'Setting Sail' }, backdrop: { id: 'alapaap_sky_docks' }, ambience: 'plaza', ambient: ['motes'], light: { rim: NOON, side: -1, brightness: 1.06 }, score: 'rise', cold: true, wind: 0.0016,
      stand: { dayaw: { at: [660, 0], face: 'warm' }, bato: { at: [920, 40], face: 'warm' }, lawin: { at: [420, 50], face: 'warm' } },
    }, [
      ...P(`
        259.1 warm/reachUp >bato @group | Take care on the journey, Tala! Kaelen! Hiraya and I will watch over Kalayaan until you come back! | He waves with his whole arm, like a boy.
        259.2 shout/reachUp >dayaw @two | Bring me back a new kind of iron, from the other side of the world! | Priorities.`),
      { beats: () => [{ duration: 5200, cameraAngle: 'wide_establishing', planned: true, cast: [], light: { rim: NOON, side: 1, brightness: 1.06 }, locationId: 'alapaap_golden_clouds', backdrop: { id: 'alapaap_golden_clouds', things: [ship([200, 1100], 330, 1.4, { color: '#e8c070', fly: { to: [1300, 2300, 620], dur: 5200 } })] }, camera: { from: { x: 800, y: 420, zoom: 1.1 }, to: { zoom: 1 }, ease: 'inOut' }, cues: [{ at: 200, sfx: ['gale', 'swell'] }] }] },
    ]),
    scene({
      id: 'abot-tanaw', title: { tl: 'Ang Abot-Tanaw', en: 'The Horizon' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'sky', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.06 }, score: 'rise', cold: true, wind: 0.002, view: 6,
      stand: { zephyr: { at: [1300, 40], props: Z, face: 'warm' }, lira: { at: [420, 40], face: 'warm' }, tala: { at: [980, 0], props: ['uncloaked'], face: 'warm' }, kaelen: { at: [740, 0], props: K2, face: 'warm' }, mayari: { at: [190, 70], face: 'warm' } },
    }, [
      ...P(`
        259.3 shout/command >lira @low !wind | Open every sail! We're heading East! | The wind comes because he asked. It isn't obliged to any more.
        259.4 warm/reachUp >kaelen @wide | Fair wind, and a calm sea ahead! | From the very front of the ship. She has claimed it.
        259.5 warm/idle_breathe >kaelen @two | Look at the horizon, Kaelen... no more walls of ash. No more clouds of war. | She leans on the rail beside him.
        259.6 warm/idle_breathe >tala @bust | And our journey's only just beginning. | He has both hands empty, and doesn't know what to do with them, and likes it.`),
    ]),
    // ------------------------------------------------------------------ pp. 260-261
    scene({
      id: 'dagat-ng-mga-bulalakaw', title: { tl: 'Ang Dagat ng mga Bulalakaw', en: 'The Sea of Falling Stars' }, card: { kicker: { tl: 'Ikatatlumpu\'t Walong Kabanata', en: 'Chapter Thirty-Eight' }, tl: 'Ang Dagat ng mga Bulalakaw', en: 'The Sea of Falling Stars', baybayin: 'ᜊᜒᜆᜓᜏᜒᜈ᜔' },
      backdrop: { id: 'alapaap_sky_galleon_deck', deck: true, night: true }, ambience: 'sky', ambient: ['motes'], light: { rim: MOONLIT, side: 1, brightness: 0.96 }, grade: 'cold', score: 'water', cold: true, wind: 0.0014, view: 6,
      stand: { lira: { at: [500, 30], face: 'warm' }, kaelen: { at: [780, 0], props: ['hammer', 'hiltRing'], face: 'warm' }, mayari: { at: [1290, 40], face: 'warm' }, tala: { at: [1050, 20], props: ['uncloaked'], face: 'warm' } },
    }, [
      A(5000, ['lira', 'kaelen', 'mayari', 'tala'], 'wide', 'wide_establishing', { lira: { away: true, turn: 0.4 }, kaelen: { turn: 0.4, pose: 'slamUp', keys: [{ at: 900, pose: 'slamDown', dur: 200 }, { at: 1900, pose: 'idle_breathe', dur: 500 }] }, mayari: { away: true, turn: -0.4 }, tala: { away: true, turn: -0.3 } }, { cues: [{ at: 1080, sfx: 'anvil', gain: 0.4 }, { at: 300, sfx: 'choir', gain: 0.5, vfx: [{ type: 'bolt', at: [1500, 40], to: [700, 300], dur: 1500, amount: 0.7, color: '200,220,255' }] }, { at: 1500, sfx: 'glint', vfx: { type: 'bolt', at: [1200, 20], to: [300, 260], dur: 1500, amount: 0.7, color: '255,230,170' } }, { at: 2900, sfx: 'glint', vfx: { type: 'bolt', at: [1650, 90], to: [900, 330], dur: 1500, amount: 0.7, color: '200,220,255' } }] }),
      ...P(`
        260.2 smirk/idle_breathe >kaelen @two | Brother Kaelen, we're in the middle of the ocean, and you still can't sit still without a hammer in your hand! | She's writing that down, too.
        260.3 warm/idle_breathe >lira @bust | A smith's a smith wherever he goes, little one. Besides, the star-iron in this sea is what will show us the way. | Every fallen star down there is humming. He is following the tune.
        260.4 warm/idle_breathe >tala @two | The sea-guardians here aren't attacking. They can feel that the Bakunawa is free. | One hand trailing over the side. Something enormous goes under it, softly.
        260.5 warm/point >mayari @group | And they're swimming along with our ship, all the way east. | Lights, down in the deep. Hundreds.`),
      A(5200, ['tala', 'kaelen', 'lira', 'mayari'], 'wide', 'high_angle_overlook', { tala: { away: true, turn: 0.3 }, kaelen: { away: true, turn: 0.3, pose: 'idle_breathe', props: ['hiltRing'] }, lira: { away: true, turn: 0.4 }, mayari: { away: true, turn: -0.3 } }, { cues: [{ at: 500, sfx: ['choir', 'splash'], vfx: [{ type: 'ripple', at: [800, 700], dur: 4400, amount: 2 }, { type: 'goldSparks', at: [500, 640], amount: 2 }] }] }),
      ...P(`
        260.6 shout/point >kaelen @low | Hey, down there! I can see a curtain of silver mist ahead, and there are black stone towers behind it!! | From the top of the mast, upside down.
        260.7 cold/command >tala @group | Everyone get ready. That's the Barrier of New Karimlan! | He takes the sword off his back. Then he thinks about it, and holds it hilt-first.`),
    ]),
    scene({
      id: 'harang-ng-bagong-karimlan', title: { tl: 'Ang Harang ng Bagong Karimlan', en: 'The Barrier of New Karimlan' }, backdrop: { id: 'storm_skiff_clouds' }, ambience: 'sky', ambient: ['motes'], light: { rim: STAR, side: 1, brightness: 0.98 }, grade: 'cold', score: 'eclipse', cold: true, wind: 0.0014,
      stand: { kaelen: { at: [820, 0], props: WHOLE, face: 'cold' }, tala: { at: [590, 40], props: ['uncloaked'], face: 'cold' }, lira: { at: [390, 60], face: 'shock' }, harpy: { at: [1320, 40], face: 'cold' } },
    }, [
      ...P(`
        261.1 cold/idle_breathe >kaelen @two | An ancient barrier of Karimlan! No ship can get past it unless the towers recognize her. | She lowers her hands on purpose, so they can see they're empty.
        261.2 shout/slashUp @low !eclipse | I am Kaelen, son of King Daito of Karimlan, and of General Dakila of Bantay-Bato! The blade of our ancestors has come home!! | Both fathers, in one breath.`),
      A(5000, ['kaelen', 'harpy', 'tala', 'lira'], 'wide', 'wide_establishing', { kaelen: { turn: 0.7, pose: 'slashUp' }, harpy: { turn: -0.7, pose: 'stance_low_guard', keys: [{ at: 1800, pose: 'recoil', expression: 'shock', dur: 300 }, { at: 3000, pose: 'kneel', dur: 800 }] }, tala: { looks: 'harpy' }, lira: { looks: 'harpy' } }, { cues: [{ at: 700, sfx: ['gong', 'choir'], vfx: [{ type: 'mandala', at: [1100, 420], kingdom: 'eclipse', dur: 4200, amount: 3 }, { type: 'frostMist', at: [1100, 700], amount: 2.4 }] }] }),
      N('harpy', { at: [1320, 40], pose: 'kneel', face: 'shock' }), N('kaelen', { at: [820, 0], props: K2, face: 'shock' }),
      ...P(`
        261.3 shock/kneel >kaelen @bust | The "Baga-Talim" of the First Anvil... and the white mark in his hair!! The Prince has come, from the Old Country!! | Their voice cracks. They were told this story in the cradle.
        261.4 warm/point >kaelen @two | Brother Kaelen, look at them! The guards in the boats have a white streak in their hair, too! Your family really is alive!! | She has him by the sleeve, and she's jumping.`),
    ]),
    // ------------------------------------------------------------------ pp. 262-263
    scene({
      id: 'tahanan-sa-kabila-ng-dagat', title: { tl: 'Ang Tahanan sa Kabila ng Dagat', en: 'A Home across the Sea' }, card: { kicker: { tl: 'Ikatatlumpu\'t Siyam na Kabanata', en: 'Chapter Thirty-Nine' }, tl: 'Ang Tahanan sa Kabila ng Dagat', en: 'A Home across the Sea', baybayin: 'ᜆᜑᜈᜈ᜔' },
      backdrop: { id: 'lupa_bato_golden_terraces' }, ambience: 'plaza', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.04 }, score: 'hearth', cold: true,
      stand: { envoyEarth: { at: [1160, 0], face: 'warm' }, harpy: { at: [1420, 60], face: 'warm' }, kaelen: { at: [800, 0], props: K2, face: 'shock' }, tala: { at: [570, 40], props: ['uncloaked'], face: 'warm' }, lira: { at: [380, 60], face: 'warm' }, mayari: { at: [190, 30], face: 'warm' }, zephyr: { at: [10, 70], props: Z, face: 'warm' } },
    }, [
      A(5600, ['envoyEarth', 'kaelen', 'tala', 'lira'], 'wide', 'wide_establishing', { envoyEarth: { at: [1500, 0], turn: -0.8, keys: [{ at: 300, to: [1050, 0], pose: 'walk_stride', move: 'walk', dur: 3300, ease: 'linear' }, { at: 4100, pose: 'reach', dur: 600 }] }, kaelen: { looks: 'envoyEarth' }, tala: { looks: 'envoyEarth' }, lira: { looks: 'envoyEarth' } }, { cues: [{ at: 800, sfx: 'step', gain: 0.4 }, { at: 2000, sfx: 'step', gain: 0.4 }, { at: 3200, sfx: 'step', gain: 0.4 }] }),
      N('envoyEarth', { at: [1050, 0], face: 'warm' }),
      ...P(`
        262.2 warm/reach >kaelen @two | King Daito's eyes... He was brother to our ancestor who crossed the sea. For four hundred years we've waited on this shore for the baby who was left inside the seal of time. Welcome home, Kaelen. | She takes his face in both hands. She does not ask permission.
        262.3 warm/idle_breathe >envoyEarth @bust | You don't have to hide in the mist any more, Grandmother. The war across the sea is over. We're all free now. | The word comes out of him by itself. He has never had one.
        262.4 warm/idle_breathe >envoyEarth @group | And I didn't get here on my own. This is my family. And these are the friends who built the new Kalayaan. | He steps back, so that she can see all of them.
        +262.41 Matanda warm/idle_breathe >lira @two | At ikaw ang batang kumanta para sa Bakunawa. Narinig ka namin dito, apo. Umiyak ang buong bayan. | And you're the child who sang to the Bakunawa. We heard you, all the way over here. The whole town wept. | Lira, for once in her life, has nothing to say.
        263.1 warm/idle_breathe >kaelen @bust | Our instruments felt it when you broke the six Veritas Shards, Kaelen. For the first time in a thousand years, the breath of the world ran evenly again. | They had thought the needle was stuck.
        263.2 warm/offer >envoyEarth @two | Under this treaty, every port of Kalayaan is open to the ships and smiths of New Karimlan. | One page. She fought for it to be one page.
        263.3 warm/idle_breathe >mayari @bust | No kingdom will ever be erased from the history books again! | He signs with a flourish, and gets ink on the elder.
        263.4 warm/idle_breathe >kaelen @two | As King Daito's son, the leadership of this town is yours, if you want to stay here, Kaelen. | She means it. There's a chair. It's been dusted every day for four hundred years.
        263.5 warm/bow_down >envoyEarth @bust | This town is already happy under your council of smiths, Grandmother. Tandang Daki didn't forge me to sit on a throne. | Very gently. He bows to the chair all the same.
        263.6 warm/idle_breathe >envoyEarth @group | We're going to open a workshop between the two seas, where anyone can learn the art of iron and fire! | She hadn't told him yet. He finds that he agrees.`),
    ]),
    // ------------------------------------------------------------------ p. 264
    scene({
      id: 'unang-klase', title: { tl: 'Ang Unang Klase', en: 'The First Class' }, backdrop: { id: 'lupa_bato_golden_terraces' }, ambience: 'plaza', ambient: ['motes'], light: { rim: NOON, side: -1, brightness: 1.06 }, score: 'hearth',
      stand: { kaelen: { at: [520, 0], props: ['hammer', 'hiltRing'], face: 'warm' }, sorenKid: { at: [760, 60], face: 'warm', looks: 'kaelen', scale: 0.98 }, tala: { at: [1130, 0], props: ['uncloaked'], face: 'warm' }, lira: { at: [230, 40], face: 'warm' } },
    }, [
      ...P(`
        264.1 warm/slamUp >sorenKid @two | Don't force the iron to obey the anger in your fire. Listen to the beat of every blow, like the breath in your own chest! | He hears whose words they are halfway through, and smiles.
        +264.11 Bata shock/idle_breathe >kaelen @bust | Kuya, paano po kapag sunog na ang sinaing? | Big brother, what if the rice is already burnt? | Somebody has been telling them stories.
        +264.12 Kaelen warm/idle_breathe >sorenKid @two | Kainin mo pa rin. May nagluto niyan para sa 'yo. | You eat it anyway. Somebody cooked that for you. | It's the most important thing he will teach all day.
        264.2 cold/command >sorenKid @group | The real strength of a fighter isn't how big a fire you can throw. It's how steady your feet are, when there's someone behind you to protect! | She demonstrates. Eleven children fall over.
        264.3 warm/kneel >kaelen @two | The branch from Gubat-Lunti has put out leaves! Now the trees of the two continents are joined. | One green shoot, between her hands. She has been singing to it.
        264.4 smirk/idle_breathe >tala @two | Not bad, for your first day of teaching, Teacher Tala. | He leans on the hammer.
        264.5 smirk/clutch >kaelen @bust | This is harder than fighting dragons, Master Kaelen. | Somebody has drawn a moustache on her chakram.`),
    ]),
    // ------------------------------------------------------------------ pp. 265-266
    scene({
      id: 'awit-ng-payapang-gabi', title: { tl: 'Ang Awit ng Payapang Gabi', en: 'Song of a Peaceful Night' }, card: { kicker: { tl: 'Ikaapatnapung Kabanata', en: 'Chapter Forty' }, tl: 'Ang Awit ng Payapang Gabi', en: 'Song of a Peaceful Night', baybayin: 'ᜀᜏᜒᜆ᜔' },
      backdrop: { id: 'coral_bridge_and_pasig_ulap', night: true }, ambience: 'river', ambient: ['motes', 'embers'], light: { rim: MOONLIT, side: 1, brightness: 0.98 }, score: 'water', cold: true,
      stand: { zephyr: { at: [560, 0], props: Z, face: 'sad' }, mayari: { at: [800, 30], face: 'warm' }, lira: { at: [1130, 40], face: 'warm' }, kaelen: { at: [280, 40], props: K2, face: 'warm' }, tala: { at: [60, 10], props: ['uncloaked'], face: 'warm' } },
    }, [
      A(5400, ['zephyr', 'mayari'], 'wide', 'wide_establishing', { zephyr: { turn: 0.5, keys: [{ at: 700, pose: 'kneel', dur: 700 }, { at: 1900, pose: 'reachLow', expression: 'closed', dur: 700 }] }, mayari: { looks: 'zephyr', keys: [{ at: 1300, pose: 'kneel', dur: 700 }] } }, { alone: true, cues: [{ at: 2300, sfx: ['splash', 'choir'], gain: 0.5, vfx: [{ type: 'goldSparks', at: [660, 760], amount: 1.8 }, { type: 'ripple', at: [700, 820], dur: 3000, amount: 1.4 }] }] }),
      N('zephyr', { at: [560, 0], props: Z, pose: 'kneel', face: 'warm' }), N('mayari', { at: [800, 30], pose: 'kneel', face: 'warm' }),
      ...P(`
        265.2 warm/kneel >mayari @two | For Amihan-Liit, and for Queen Amihan. I hope they can see from the stars how peaceful tonight is. | Two paper birds, each with a candle in it.
        265.3 warm/kneel >zephyr @bust | They hear us, in every wind that blows off the sea, Zephyr. | She sends the water out gently, so the birds won't tip.`),
      N('zephyr', { at: [560, 0], props: Z, face: 'warm' }), N('mayari', { at: [800, 30], face: 'warm' }),
      A(5200, 'lira', 'full', 'low_angle_hero', { lira: { turn: -0.4, pose: 'sing', expression: 'closed' } }, { alone: true, cues: [{ at: 300, sfx: 'lullaby', vfx: { type: 'choir', at: 'lira.chest', dur: 4800, amount: 1.4 } }] }),
      ...P(`
        265.4 warm/sing >kaelen @low | This is the tale of the iron that would not bow to the fire, and of the friendship that changed the face of the world! | A whole town, sitting on the sand to hear her.
        265.5 warm/idle_breathe >kaelen @two | Lira tells a story better than all the scholars of Alapaap now. | Whispered, so as not to miss any.
        265.6 warm/idle_breathe >tala @bust | That's because what she sings isn't a lie any more. It's the truth, and she saw it with her own eyes. | He hears Soren's name go by, in a rhyme.`),
    ]),
    scene({
      id: 'bagong-hugis', title: { tl: 'Ang Bagong Hugis', en: 'A New Shape' }, backdrop: { id: 'northern_pine_campfire', peace: true }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: COAL, side: 1, brightness: 0.96 }, score: 'eclipse', cold: true, view: 6,
      stand: { envoyEarth: { at: [1160, 20], face: 'warm' }, kaelen: { at: [760, 0], props: WHOLE, face: 'neutral' }, tala: { at: [510, 40], props: ['uncloaked'], face: 'warm' } },
    }, [
      ...P(`
        266.1 warm/idle_breathe >kaelen @group | Before you go back to Kalayaan tomorrow, there is one last thing you should know about your "Baga-Talim", Kaelen. | She has waited until the song was over.
        266.2 shock/weapon_lock_brace >envoyEarth @two | My sword, it's heavy... the iron is changing shape! | It hums like something waking up from a long sleep.
        266.3 warm/idle_breathe >kaelen @bust | "Baga-Talim" is a living star-stone, and it answers what the times need. When there was war, it became a sword, to break chains. Now that the world's at peace, you choose what it will be. | She says it the way you'd tell a child they may go out and play.`),
      A(6400, ['kaelen', 'tala', 'envoyEarth'], 'wide', 'wide_establishing', { kaelen: { turn: 0.5, pose: 'slashUp', expression: 'closed', eyeGlow: '#ffe9b0' }, tala: { looks: 'kaelen', keys: [{ at: 1500, pose: 'bestow', dur: 600 }] }, envoyEarth: { looks: 'kaelen' } }, { cues: [{ at: 500, sfx: ['hum', 'choir'], vfx: { type: 'mandala', at: 'kaelen.hand', kingdom: 'eclipse', dur: 5400, amount: 2.4 } }, { at: 3600, sfx: ['anvil', 'glint', 'swell'], flash: 'white', vfx: [{ type: 'goldSparks', at: 'kaelen.hand', amount: 4 }, { type: 'petals', at: [780, 200], dur: 2600, amount: 2 }] }] }),
      N('kaelen', { at: [760, 0], props: ['solarHammer', 'hiltRing'], face: 'warm' }),
      ...P(`
        266.4 warm/idle_breathe >tala @two | A hammer, to build with... | It is just the weight of the old man's.
        266.5 warm/offer >kaelen @bust | ...and a compass, to guide us on our way! | It lies in her palm, ticking like a small heart.
        +266.51 Kaelen warm/idle_breathe >tala @face | Sabi niya noon, "Ang talim, panghiwalay. Ang martilyo, pambuo." Ngayon ko lang naintindihan. | He used to say, "A blade divides. A hammer joins." I only understand it now. | Tandang Daki had never once let him practise on a sword first.`),
    ]),
    // ------------------------------------------------------------------ pp. 267-268
    scene({
      id: 'pagbabalik', title: { tl: 'Ang Pagbabalik', en: 'The Way Back' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'sky', ambient: ['motes'], light: { rim: DAWN, side: -1, brightness: 1.05 }, score: 'rise', wind: 0.0016, view: 6,
      stand: { zephyr: { at: [1230, 20], props: Z, face: 'warm' }, mayari: { at: [990, 60], face: 'warm' }, lira: { at: [530, 40], props: ['quill'], face: 'warm' }, kaelen: { at: [760, 0], props: ['hiltRing'], face: 'warm' }, tala: { at: [280, 40], props: ['uncloaked'], face: 'warm' } },
    }, [
      L('267.1', 'warm', 'idle_breathe', 'The sixth people, on their way back to the land where they were born.', 'The storyteller, counting sails.', { look: 'wide' }),
      ...P(`
        267.2 smirk/idle_breathe >mayari @two | Think of it! We left with only five kingdoms on the map, and we're coming home with a sixth! | He has already coloured it in.
        267.3 warm/idle_breathe >zephyr @bust | Hiraya and Chancellor Alonzo will be so happy, when they see the new books and the new iron. | She's dreading how long he will be happy for.
        267.4 warm/clutch >kaelen @two | The first book of our story is finished, Brother Kaelen! We'll have every child in Alapaap read it! | She's hugging it. There's a drawing on the cover: two boys, and a girl with a ribbon.
        +267.41 Kaelen warm/idle_breathe >lira @bust | Nasaan si Soren dito? | Where's Soren in here? | He turns the pages with one clean finger.
        +267.42 Lira warm/idle_breathe >kaelen @face | Sa unang pahina, Kuya. At sa huli. | On the first page, Brother. And on the last one. | She had thought about it a great deal.
        267.5 warm/point >tala @low | I can see the Bridge of the First Coral! We're home! | He shouts it like Lira would.`),
    ]),
    scene({
      id: 'pantay-pantay', title: { tl: 'Pantay-Pantay', en: 'Equal' }, backdrop: { id: 'alapaap_grand_gate' }, ambience: 'arena', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.06 }, score: 'rise',
      stand: { alonzo: { at: [900, 0], face: 'warm' }, bato: { at: [1190, 30], face: 'warm' }, dayaw: { at: [620, 40], face: 'warm' } },
    }, [
      ...P(`
        268.1 warm/command >bato @group | Before the whole continent, we strike out the lie of these last four hundred years, and we honour the great sacrifice of Karimlan! | He tears the page himself. It takes him two tries. Then the square goes up.
        268.2 shout/command >alonzo @low | From today, nobody in Alapaap is called "Flameless", or any lesser kind! Every hand that does good work is equal! | There are miners in the front row. One of them has had to sit down.`),
      A(4600, ['alonzo', 'bato', 'dayaw'], 'wide', 'high_angle_overlook', { alonzo: { pose: 'bow_down' }, bato: { pose: 'reachUp', expression: 'warm' }, dayaw: { pose: 'bow_down' } }, { cues: [{ at: 300, sfx: ['crowd', 'bell', 'swell'], vfx: { type: 'petals', at: [800, 40], dur: 4300, amount: 3.4 } }] }),
    ]),
    scene({
      id: 'mahabang-talumpati', title: { tl: 'Ang Mahabang Talumpati', en: 'The Long Speech' }, backdrop: { id: 'coral_bridge_and_pasig_ulap' }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: -1, brightness: 1.04 }, score: 'hearth', wind: 0.001,
      stand: { kaelen: { at: [800, 0], props: ['hiltRing'], face: 'warm' }, tala: { at: [1040, 20], props: ['uncloaked'], face: 'smirk' }, zephyr: { at: [230, 60], props: Z, face: 'warm' }, lira: { at: [460, 40], face: 'warm' } },
    }, [
      ...P(`
        268.3 smirk/idle_breathe >kaelen @two | I knew you wouldn't last an hour, with one of Chancellor Alonzo's long speeches. | She lasted fifty minutes.
        268.4 warm/idle_breathe >tala @bust | I'd rather listen to a hammer, in our own forge, in Bantay-Bato. | You can still hear Alonzo from here. He has reached the year two hundred.
        268.5 warm/idle_breathe >lira @two | Let those two be. They're the ones who carried the heaviest iron in this war. | From a respectful distance, for once.
        268.6 warm/reachUp >kaelen @wide | We'll come home to Bantay-Bato every holiday, Brother Kaelen! Sister Tala! | It carries over the whole river.`),
    ]),
    // ------------------------------------------------------------------ p. 269
    scene({
      id: 'dulo-ng-kalayaan', title: { tl: 'Sa Dulo ng Kalayaan', en: 'At the Edge of Kalayaan' }, backdrop: { id: 'black_cinder_forge', anvilAt: [820, 180] }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 1.02 }, score: 'reading',
      stand: { kaelen: { at: [700, 0], props: ['hammer', 'hiltRing'], face: 'warm' }, tala: { at: [1090, 30], props: ['uncloaked'], face: 'warm' } },
    }, [
      L('269.1', 'warm', 'idle_breathe', 'At the edge of a free Kalayaan... the town of Bantay-Bato stands on the lip of a green mountain.', 'Almost the first words of the whole story, with one of them changed.', { look: 'wide' }),
      L('269.2', 'warm', 'idle_breathe', 'Here, a person\'s worth is measured by how true their heart is.', 'Once, here, it was measured in ash.', { look: 'wide' }),
      ...P(`
        269.3 warm/channel >kaelen @two !fire | How's the heat of my fire today, Master Kaelen? Is it even enough for your ears? | The same furnace. The same two spots on the floor.
        269.4 warm/idle_breathe >tala @bust | It's perfect, Tala. No more, no less. | He has his eyes shut. He's listening.`),
      A(3800, ['sorenKid', 'kaelen', 'tala'], 'wide', 'wide_establishing', { sorenKid: { at: [60, 30], scale: 0.98, turn: 0.8, expression: 'sad', keys: [{ at: 300, to: [420, 30], pose: 'walk_stride', move: 'dash', dur: 1500, ease: 'linear' }, { at: 2200, pose: 'offer', dur: 400 }] }, kaelen: { looks: 'sorenKid', keys: [{ at: 1600, expression: 'shock', dur: 400 }] }, tala: { looks: 'sorenKid' } }, { cues: [{ at: 300, sfx: 'door', gain: 0.6 }, { at: 700, sfx: 'step', gain: 0.4 }, { at: 1300, sfx: 'step', gain: 0.4 }] }),
      N('sorenKid', { at: [420, 30], scale: 0.98, face: 'sad' }),
      ...P(`
        269.5 sad/offer >kaelen @two | Brother Kaelen! My wooden sword broke! Can you fix it, please? | Pale hair. Very serious eyes. He is eight.
        +269.51 Kaelen sad/kneel >sorenKid @bust | ...Ano'ng pangalan mo? | ...What's your name? | He has gone down on one knee without deciding to.
        +269.52 Bata neutral/idle_breathe >kaelen @face | Soren po. Sabi ni Nanay, pangalan daw po 'yon ng bayani. | Soren. My mother says it's the name of a hero. | He's a little embarrassed by it.`),
      A(4200, 'kaelen', 'waist', 'extreme_closeup', { kaelen: { turn: -0.5, pose: 'kneel', expression: 'shock', keys: [{ at: 1500, expression: 'closed', dur: 600 }, { at: 2900, expression: 'warm', dur: 700 }] } }, { alone: true, score: 'farewell', cues: [{ at: 700, sfx: 'heartbeat' }, { at: 2100, sfx: 'heartbeat' }] }),
      ...P(`269.6 warm/kneel >sorenKid @two | Of course I can. Nothing is so broken that it can't be put together again, if you forge it with care. | He takes the two halves in both hands.`),
    ]),
    scene({
      id: 'bawat-hakbang', title: { tl: 'Bawat Hakbang', en: 'Every Step' }, backdrop: { id: 'bantay_bato_ridge_cairn', peace: true, cairn: 5, hammer: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.02 }, grade: 'gold', score: 'farewell', wind: 0.001,
      stand: { kaelen: { at: [690, 0], props: ['hiltRing'], face: 'warm' }, tala: { at: [930, 20], props: ['uncloaked'], face: 'warm' } },
    }, [
      ...P(`
        269.7 warm/idle_breathe >kaelen @two | We've come a long way from that little forge down there, Kaelen. | You can see its smoke from here. Somebody is burning the rice.
        269.8 warm/idle_breathe >tala @bust | And even if hundreds of years go by... I'll never forget a single step of the road we took. | A man who once forgot his own house.`),
      A(6200, ['kaelen', 'tala'], 'wide', 'wide_establishing', { kaelen: { away: true, turn: 0.3 }, tala: { away: true, turn: -0.3 } }, { cues: [{ at: 400, sfx: 'swell', vfx: { type: 'petals', at: [800, 60], dur: 5600, amount: 2 } }] }),
      ...P(`
        269.10 closed/idle_breathe @face | It isn't the edge of a sword, or the blaze of a crown, that tells how strong a person is... | Only to himself.
        269.11 warm/idle_breathe @bust | ...it's the memories we keep, and the lives we choose to protect. | The wind goes through the white streak in his hair.`),
    ]),
    // ------------------------------------------------------------------ p. 271
    scene({
      id: 'limang-taon', title: { tl: 'Limang Taon ang Nakalipas', en: 'Five Years Later' }, card: { kicker: { tl: 'Epilogo', en: 'Epilogue' }, tl: 'Limang Taon ang Nakalipas', en: 'Five Years Later', baybayin: 'ᜐᜒᜊᜓᜎ᜔' },
      backdrop: { id: 'black_cinder_forge', anvilAt: [820, 180] }, ambience: 'forge', ambient: ['embers'], light: { rim: NOON, side: 1, brightness: 1.05 }, score: 'hearth',
      stand: { kaelenKid: { at: [760, 40], props: ['hammer'], face: 'pain', scale: 0.84 }, kaelen: { at: [500, 0], props: ['hiltRing'], face: 'warm' }, tala: { at: [1060, 20], props: ['uncloaked'], face: 'warm' } },
    }, [
      L('271.1', 'warm', 'idle_breathe', 'Five years later. Something new has come up in Bantay-Bato.', 'The storyteller, trying not to laugh.', { look: 'wide' }),
      A(4400, ['kaelenKid', 'kaelen', 'tala'], 'wide', 'wide_establishing', { kaelenKid: { props: ['hammer'], turn: 0.5, pose: 'reachLow', expression: 'pain', keys: [{ at: 700, pose: 'clutch', dur: 400 }, { at: 1500, pose: 'reachLow', dur: 400 }, { at: 2300, pose: 'recoil', dur: 300 }, { at: 3100, pose: 'sit', dur: 400 }] }, kaelen: { looks: 'kaelenKid' }, tala: { looks: 'kaelenKid', keys: [{ at: 2600, expression: 'smirk', dur: 400 }] } }, { cues: [{ at: 1000, sfx: 'click' }, { at: 2500, sfx: 'clash', gain: 0.4 }, { at: 3300, sfx: 'punch', gain: 0.3, vfx: { type: 'dust', at: [760, 838], amount: 0.8 } }] }),
      N('kaelenKid', { at: [760, 40], face: 'sad', scale: 0.84 }),
      ...P(`
        271.2 sad/idle_breathe >kaelen @two | Papa! Mama! The hammer's too heavy! | Four years old, covered in soot, and deeply wronged.
        271.3 warm/kneel >kaelenKid @bust | Don't be in a hurry, child. Even your Grandpa Daki started out carrying charcoal, before he ever got to hold any iron. | The old man would be amazed to hear it.
        271.4 angry/reachUp >tala @two | But I want to make a sun in my hand now, like Mama! | Both arms up. Nothing happens. More scowling.
        271.5 warm/heels >kaelenKid @bust | When you can breathe nice and calmly, the way Papa showed you, then I'll teach you the first shape of the sun. | She holds up four fingers. The little one knows what that means.`),
      A(4400, ['kaelenKid', 'tala', 'kaelen'], 'wide', 'medium_two_shot', { kaelenKid: { turn: 0.6, pose: 'offer', expression: 'closed', keys: [{ at: 2300, expression: 'shock', dur: 300 }] }, tala: { looks: 'kaelenKid', pose: 'heels', keys: [{ at: 2500, expression: 'shock', dur: 400 }] }, kaelen: { looks: 'kaelenKid', pose: 'kneel' } }, { cues: [{ at: 600, sfx: 'heartbeat', gain: 0.5 }, { at: 1300, sfx: 'heartbeat', gain: 0.5 }, { at: 2300, sfx: ['ignite', 'glint'], gain: 0.4, vfx: { type: 'goldSparks', at: 'kaelenKid.hand', amount: 0.9 } }] }),
      ...P(`
        271.6 shout/point >kaelen @two | Look! Auntie Lira and Uncle Zephyr are here, with the big birds and the ship!! | The spark is forgotten at once. The parents are still staring at it.
        271.7 warm/idle_breathe >tala @two | It sounds as though our forge is going to be a noisy place again today. | He couldn't look happier.`),
    ]),
    // ------------------------------------------------------------------ p. 272
    scene({
      id: 'mga-tita-at-tito', title: { tl: 'Mga Tita at Tito', en: 'Aunties and Uncles' }, backdrop: { id: 'bantay_bato_ridge_cairn', peace: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: NOON, side: -1, brightness: 1.06 }, score: 'hearth', wind: 0.0012,
      stand: { lira: { at: [900, 0], face: 'warm' }, kaelenKid: { at: [680, 50], face: 'warm', scale: 0.84 }, kaelen: { at: [460, 0], props: ['hiltRing'], face: 'warm' }, tala: { at: [250, 40], props: ['uncloaked'], face: 'warm' }, zephyr: { at: [1130, 50], props: Z, face: 'warm' }, mayari: { at: [1330, 10], face: 'warm' }, bato: { at: [1530, 60], face: 'warm' }, dayaw: { at: [1720, 20], face: 'warm' } },
    }, [
      A(3600, ['lira', 'kaelenKid'], 'full', 'medium_two_shot', { lira: { looks: 'kaelenKid', keys: [{ at: 900, pose: 'kneel', dur: 400 }, { at: 1500, pose: 'bestowKneel', dur: 400 }] }, kaelenKid: { at: [280, 50], scale: 0.84, turn: 0.8, keys: [{ at: 200, to: [740, 50], pose: 'dash_lean_blur', move: 'dash', dur: 1300, ease: 'linear' }, { at: 1600, pose: 'reach', dur: 300 }] } }, { alone: true, cues: [{ at: 500, sfx: 'step', gain: 0.4 }, { at: 900, sfx: 'step', gain: 0.4 }, { at: 1500, sfx: 'swell', gain: 0.5 }] }),
      ...P(`
        272.1 warm/kneel >kaelenKid @two | You've got so big, little Daki! Auntie Lira's brought you something from Gubat-Lunti! | Twenty now. Still a green ribbon.
        272.2 warm/idle_breathe >lira @bust | How's the Chief Healer of Alapaap? Aren't you tired from the trip? | He's so proud of the title that he uses it whenever he can.
        272.3 warm/offer >kaelen @group | Mayari and I have brought the finest star-stone in New Karimlan, for your little one's birthday! | It's as big as the birthday child.
        272.4 warm/idle_breathe >kaelen @two | And old Tala-Gabi sends her greetings to your family. | And a letter. And eleven jars of pickles.
        272.5 warm/idle_breathe >tala @bust | Kaelen, Tala, we've built the tenth school for smiths in Lupa-Tibay! | She wanted to tell them in person.
        272.6 smirk/idle_breathe >kaelenKid @two | And I'm still waiting to hear when my niece-or-nephew starts school in Alapaap! | He's cut a very small desk. It has been ready for a year.
        272.7 warm/command >lira @group | Come in first, all of you. Lunch is on the table! | From the doorway, with a ladle.`),
    ]),
    // ------------------------------------------------------------------ p. 273
    scene({
      id: 'aklat-ni-lira', title: { tl: 'Ang Aklat ni Lira', en: 'Lira\'s Book' }, backdrop: { id: 'forge_kusina', meal: { cups: ['kaelen', 'lira', 'tala'], bread: 3, kettle: true } }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 1.02 }, score: 'reading',
      stand: { lira: { at: [900, 215], seat: 'heels', face: 'warm' }, kaelenKid: { at: [710, 200], pose: 'heels', face: 'warm', scale: 0.84, looks: 'lira' }, zephyr: { at: [1340, 200], props: Z, face: 'smirk' }, kaelen: { at: [440, 40], seat: 'sit', props: ['hiltRing'], face: 'warm', looks: 'lira' }, tala: { at: [230, 200], props: ['uncloaked'], face: 'warm', looks: 'lira' } },
    }, [
      ...P(`
        273.1 warm/heels >kaelenKid @two | Once upon a time, people thought that magic came from the stones, the ones that split the world into five kingdoms... | She does the voices.
        273.2 shock/heels >lira @bust | Auntie Lira, who are these two brave men, next to Mama and Papa? | A small finger on the picture. It leaves a sooty print, and she'll never wipe it off.
        273.3 warm/heels >kaelenKid @two | That's your Grandpa Daki, who gave you your name. And that's Uncle Soren. They opened the door, so that all of us could be free. | Her voice does something. She lets it.
        +273.31 Daki warm/heels >lira @face | Bukas pa po ba 'yong pinto? | Is the door still open? | Quite serious.
        +273.32 Lira warm/heels >kaelenKid @two | Oo. Hindi namin isinasara kahit kailan. | Yes. We never, ever close it. | At the far end of the table there are two extra cups.`),
      A(4200, ['lira', 'kaelenKid'], 'full', 'medium_two_shot', { lira: { looks: 'kaelenKid', pose: 'heels', keys: [{ at: 1200, turn: 0.6, expression: 'shock', dur: 400 }, { at: 3100, expression: 'warm', dur: 500 }] }, kaelenKid: { looks: 'lira', pose: 'heels' } }, { alone: true, ambience: 'silence', cues: [{ at: 900, sfx: ['choir', 'hum'], gain: 0.3, vfx: { type: 'ripple', at: [860, 838], dur: 2400, amount: 0.8 } }] }),
      ...P(`
        273.4 neutral/heels @face | Hm? I thought something whispered, down under the ground... it must only be the wind. | She tilts her head, the way she did at ten.
        +273.41 Daki warm/heels >lira @two | Hindi po hangin 'yon, Tita. Kumakanta po siya. 'Yong kanta n'yo. | That's not the wind, Auntie. It's singing. It's singing your song. | Deep under the mountain a very old guardian, awake and free, is humming a child to sleep.
        273.5 smirk/akimbo >kaelen @group | Hey, you two teachers! Don't tell me five years of peace has made you rusty! A match on the hill, like the old days? | He's been wanting to say that since breakfast.`),
      L('273.6', 'smirk', 'idle_breathe', 'Let\'s see if you can land even one hit on us, King Zephyr!', 'Together, without looking at each other.', { look: 'two' }),
    ]),
    // ------------------------------------------------------------------ p. 274
    scene({
      id: 'laban-sa-burol', title: { tl: 'Ang Laban sa Burol', en: 'The Match on the Hill' }, backdrop: { id: 'bantay_bato_ridge_cairn', peace: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.06 }, score: 'rise', wind: 0.0014,
      stand: { zephyr: { at: [440, 0], props: ['bow'], face: 'smirk' }, kaelen: { at: [1180, 0], props: ['hiltRing'], face: 'smirk' } },
    }, [
      R(game.wrap([
        ...game.face({ ms: 3600 }),
        ...game.round([['L', 'across', 'slip'], ['L', 'kick', 'duck'], ['L', 'over', 'slip'], ['R', 'shoulder', 'back']]),
        ...game.round([['L', 'leap', 'slip'], ['L', 'low', 'hop'], ['R', 'across', 'duck'], ['L', 'across', 'slip']]),
      ])),
      N('zephyr', { at: [640, 0], props: ['bow'], face: 'shock' }), N('kaelen', { at: [860, 0], props: ['hiltRing'], face: 'smirk' }), N('tala', { at: [430, 60], props: ['uncloaked'], face: 'smirk' }), N('mayari', { at: [1320, 50], face: 'warm' }),
      ...P(`
        274.1 warm/idle_breathe >kaelen @group | You two are even faster than you were back in Alapaap! | She's eating a mango, on the wall, with great contentment.
        274.2 warm/channel >kaelen @two !fire | This is what our Twin Art is really like, with no pain to pay for it! | Fire runs off her fingers and turns into butterflies.`),
      A(4200, ['zephyr', 'kaelen', 'tala'], 'wide', 'wide_establishing', { zephyr: { at: [820, 0], props: ['bow'], turn: 0.8, pose: 'draw', keys: [{ at: 900, turn: 0.4, expression: 'shock', dur: 300 }, { at: 2200, pose: 'laugh', expression: 'warm', dur: 400 }] }, kaelen: { at: [600, 30], turn: 0.8, pose: 'reach', expression: 'smirk' }, tala: { at: [1080, 40], props: ['uncloaked'], turn: -0.7, pose: 'akimbo', expression: 'smirk' } }, { alone: true, cues: [{ at: 800, sfx: 'click' }, { at: 900, sfx: 'glint' }] }),
      N('zephyr', { at: [820, 0], props: ['bow'], face: 'warm' }), N('kaelen', { at: [600, 30], props: ['hiltRing'], face: 'smirk' }), N('tala', { at: [1080, 40], props: ['uncloaked'], face: 'smirk' }), N('kaelenKid', { at: [330, 60], face: 'warm', scale: 0.84 }),
      ...P(`
        274.3 smirk/reach >zephyr @two | Got you from behind again, Zephyr. | One finger, on the exact middle of his back.
        274.4 warm/idle_breathe >kaelen @bust | I give up! I never, ever see that smith's footwork coming! | Flat on his back in the grass, a king.
        274.5 shout/reachUp >kaelen @two | Mama and Papa win!! Now teach me!! | Already doing the stance. It's quite a good stance.`),
    ]),
    // ------------------------------------------------------------------ pp. 275-276
    scene({
      id: 'unang-bakal', title: { tl: 'Ang Unang Bakal', en: 'The First Iron' }, backdrop: { id: 'bantay_bato_ridge_cairn', peace: true, cairn: 5, hammer: true, things: GRAVES }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: -1, brightness: 1 }, grade: 'gold', score: 'farewell', cold: true, wind: 0.001,
      stand: { kaelenKid: { at: [760, 20], pose: 'kneel', face: 'warm', scale: 0.84 }, kaelen: { at: [540, 0], props: ['hiltRing'], face: 'warm' }, dayaw: { at: [1070, 40], face: 'warm' }, lira: { at: [270, 50], face: 'warm' } },
    }, [
      ...P(`
        275.1 warm/kneel @two | Grandpa Daki, Uncle Soren, I made my first piece of iron, with Papa! | It's a nail. It's bent. It's laid down between the two stones like a crown.
        275.2 warm/kneel >kaelenKid @bust | They're proud of you, child. | His own first nail is still in the forge door. That one was bent, too.
        275.3 sad/bow_down @two | There's peace in Apoy-Bayan now, Father. General Dakila. All your watching wasn't wasted. | He sleeps through most nights now.
        275.4 warm/reach >kaelen @group | Come on down, everyone. The wind's getting cold up here! | She waits for the others to go, and touches the white hilt once, quickly.`),
    ]),
    scene({
      id: 'hapunan', title: { tl: 'Hapunan', en: 'Supper' }, backdrop: { id: 'forge_kusina', night: true, meal: { cups: ['kaelen', 'lira', 'tala'], bread: 3, kettle: true } }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 0.98 }, score: 'hearth', cold: true,
      stand: { bato: { at: [1170, 40], seat: 'sit', face: 'warm' }, mayari: { at: [1090, 230], seat: 'heels', face: 'warm' }, zephyr: { at: [890, 215], seat: 'heels', props: Z, face: 'warm' }, kaelen: { at: [690, 215], seat: 'heels', props: ['hiltRing'], face: 'warm' }, tala: { at: [500, 230], seat: 'heels', props: ['uncloaked'], face: 'warm' }, lira: { at: [430, 30], seat: 'sit', face: 'warm' } },
    }, [
      ...P(`
        276.1 warm/idle_breathe >kaelen @group | Next year the last bridge will be done, the one between Lupa-Tibay and Gubat-Lunti. Ordinary people won't need an expensive ship just to travel any more! | She's drawing it in spilled salt.
        276.2 warm/idle_breathe >lira @two | And the old "Drowned Court" under the sea is an open school of healing now, and Lira runs it. | There used to be a loom there. There are windows now.
        276.3 warm/clutch >mayari @bust | No more secret prisons under the water, or under the ground. | She checked. She checked every one, herself.
        276.4 smirk/idle_breathe >kaelen @two | Do you remember the first time I tried to steal your ring, on the docks of Alapaap, Kaelen? | Everyone groans. He tells it every year.
        276.5 smirk/idle_breathe >zephyr @bust | How could I forget? I nearly broke your wrist! | It gets a little closer to broken every year.
        +276.51 Tala smirk/idle_breathe >kaelen @two | Sunog na naman ang sinaing mo, panday. | You've burned the rice again, smith. | She takes a second helping.
        276.6 warm/idle_breathe >tala @group | To our ancestors, to our brothers and sisters, and to the Kalayaan we forged together! | Ten cups go up. Two of them stay on the table, full.`),
    ]),
    angLaso,
    // ------------------------------------------------------------------ p. 277
    scene({
      id: 'dalawang-buwan', title: { tl: 'Dalawang Buwan', en: 'Two Moons' }, backdrop: { id: 'black_cinder_forge', night: true, anvilAt: [820, 180] }, ambience: 'forge', ambient: ['embers'], light: { rim: MOONLIT, side: 1, brightness: 0.92 }, grade: 'cold', score: 'reading', cold: true,
      stand: { tala: { at: [980, 20], props: ['uncloaked'], face: 'warm' }, kaelen: { at: [690, 0], props: ['hiltRing'], face: 'warm' } },
    }, [
      ...P(`
        277.1 warm/idle_breathe >kaelen @two | Our little one has Karimlan's white streak from you, Kaelen. But not the weight of the curse you had to carry. | From the door of the small room. She's been standing there a while.
        277.2 warm/touch @bust | The star-stone's pulse is still warm, though the furnace is out... as if it hasn't forgotten how to keep watch in the dark. | He lays his palm on the hammer. He doesn't take it down. It doesn't ask him to.
        277.3 warm/idle_breathe >tala @two | Do you remember the first time we saw the two moons, from the old bridge in Alapaap? | They're both in the window now.
        277.4 warm/reach >kaelen @bust | Yes. That night, we were still frightened of what tomorrow would bring... Now I can't wait to meet every morning, with you. | Her head goes down on his shoulder.`),
      A(5600, ['tala', 'kaelen'], 'wide', 'wide_establishing', { tala: { at: [840, 10], away: true, turn: -0.3 }, kaelen: { away: true, turn: 0.3 } }, { cues: [{ at: 500, sfx: 'lullaby', gain: 0.6 }] }),
    ]),
    dalawangTasa,
    // ------------------------------------------------------------------ p. 278
    scene({
      id: 'sa-apoy-bayan', title: { tl: 'Sa Apoy-Bayan', en: 'In Apoy-Bayan' }, backdrop: { id: 'bantay_bato_ridge_cairn', peace: true }, ambience: 'dawn', ambient: ['motes', 'embers'], light: { rim: '#ffb070', side: 1, brightness: 1.06 }, score: 'rise',
      stand: { dayaw: { at: [860, 0], face: 'warm' }, sorenKid: { at: [620, 40], face: 'warm', scale: 0.98, looks: 'dayaw' }, alab: { at: [1150, 40], face: 'warm' } },
    }, [
      L('278.1', 'warm', 'idle_breathe', 'In Apoy-Bayan, the heat that used to burn has become a light to live by.', 'The storyteller, going round and closing the windows one by one.', { look: 'wide' }),
    ]),
    scene({
      id: 'sa-tubig-at-hangin', title: { tl: 'Sa Tubig at Hangin', en: 'On Water and Wind' }, backdrop: { id: 'alapaap_golden_clouds', things: [ship([200, 1400], 420, 1.2, { color: '#4d79c8', fly: { to: [900, 1400, 520], dur: 9000 } })] }, ambience: 'sky', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.06 }, score: 'rise', wind: 0.0016,
      stand: { zephyr: { at: [680, 0], props: Z, face: 'warm' }, mayari: { at: [960, 30], face: 'warm' } },
    }, [
      L('278.2', 'warm', 'idle_breathe', 'On the water and in the wind, the wave and the storm go travelling together.', 'Fondly.', { look: 'wide' }),
    ]),
    scene({
      id: 'sa-lupa-at-gubat', title: { tl: 'Sa Lupa at Gubat', en: 'In Earth and Forest' }, backdrop: { id: 'gubat_diwa_bioluminescent_canopy' }, ambience: 'dawn', ambient: ['motes'], light: { rim: '#c8ffb0', side: 1, brightness: 1.06 }, score: 'rise',
      stand: { bato: { at: [660, 0], face: 'warm' }, hiraya: { at: [960, 30], props: ['vineSpear'], face: 'warm' } },
    }, [
      L('278.3', 'warm', 'idle_breathe', 'In earth and forest, what was once a grave of Stone is now a garden, and full of life.', 'Every name on that wall has a tree.', { look: 'wide' }),
    ]),
    scene({
      id: 'maligayang-pagdating', title: { tl: 'Maligayang Pagdating', en: 'Welcome' }, backdrop: { id: 'alapaap_grand_gate' }, ambience: 'plaza', ambient: ['motes'], light: { rim: NOON, side: 1, brightness: 1.08 }, score: 'rise',
      stand: { lira: { at: [800, 0], props: ['quill'], face: 'warm' }, sorenKid: { at: [560, 60], face: 'warm', scale: 0.98, looks: 'lira' }, alonzo: { at: [1120, 50], face: 'warm' } },
    }, [
      ...P(`278.4 warm/offer >sorenKid @group | Welcome to Alapaap, where history isn't hidden in the dark any more! | To a very long line of schoolchildren. She opens the gate herself.`),
    ]),
    // ------------------------------------------------------------------ pp. 279-280
    scene({
      id: 'magandang-umaga', title: { tl: 'Magandang Umaga, Bantay-Bato', en: 'Good Morning, Bantay-Bato' }, backdrop: { id: 'black_cinder_forge', anvilAt: [820, 180] }, ambience: 'dawn', ambient: ['motes', 'embers'], light: { rim: DAWN, side: 1, brightness: 1.06 }, score: 'hearth', cold: true,
      stand: { kaelen: { at: [560, 0], props: ['hammer', 'hiltRing'], face: 'warm' }, kaelenKid: { at: [770, 40], face: 'warm', scale: 0.84 }, tala: { at: [1070, 20], props: ['uncloaked'], face: 'warm' } },
    }, [
      A(5200, 'kaelen', 'wide', 'wide_establishing', { kaelen: { at: [160, 0], turn: 0.8, props: ['hiltRing'], keys: [{ at: 300, to: [560, 0], pose: 'walk_stride', move: 'walk', dur: 2600, ease: 'linear' }, { at: 3300, pose: 'touch', dur: 600 }] } }, { alone: true, cues: [{ at: 200, sfx: 'door', gain: 0.5 }, { at: 1000, sfx: 'step', gain: 0.4 }, { at: 2000, sfx: 'step', gain: 0.4 }, { at: 3600, sfx: 'ignite', gain: 0.4 }] }),
      ...P(`
        279.1 warm/idle_breathe @bust | Good morning, Bantay-Bato. | He says it every day. It took him five years to stop looking over his shoulder first.
        279.2 warm/reachUp >kaelen @two | Papa! I'm ready to count to four, for my breathing! | In a leather apron that reaches the floor.
        279.3 warm/idle_breathe >kaelen @two | Look at your child, up even earlier than the mountain birds. | She has brought three cups of tea.
        279.4 warm/kneel >kaelenKid @bust | Remember this, Daki... each time the hammer comes down on the anvil, it isn't the strength of your arm that matters most. | He puts his hands round the two small ones, on the handle.
        279.5 warm/idle_breathe >kaelenKid @two | It's how much you love the people you're forging a tomorrow for. | She has her hand on both their backs.`),
      A(6200, ['kaelen', 'kaelenKid', 'tala'], 'wide', 'wide_establishing', { kaelen: { at: [640, 0], turn: 0.6, props: ['hiltRing'], pose: 'kneel', expression: 'warm' }, kaelenKid: { at: [770, 40], turn: 0.5, props: ['hammer'], scale: 0.84, pose: 'slamUp', expression: 'closed', keys: [{ at: 3200, pose: 'slamDown', expression: 'cold', dur: 180 }, { at: 4200, pose: 'idle_breathe', expression: 'warm', dur: 500 }] }, tala: { looks: 'kaelenKid' } }, { cues: [{ at: 500, sfx: 'heartbeat', gain: 0.4 }, { at: 1200, sfx: 'heartbeat', gain: 0.4 }, { at: 1900, sfx: 'heartbeat', gain: 0.4 }, { at: 2600, sfx: 'heartbeat', gain: 0.4 }, { at: 3360, sfx: ['anvil', 'choir', 'swell'], vfx: [{ type: 'goldSparks', at: [850, 640], amount: 3 }, { type: 'ring', at: [850, 640], amount: 1.4, color: '255,217,138' }] }] }),
      I({ id: 'forging', strikes: [900], who: 'kaelen' }, 2600, [{ at: 900, sfx: ['anvil', 'glint'] }]),
    ]),
    scene({
      id: 'wakas', title: { tl: 'Wakas', en: 'The End' }, backdrop: { id: 'bantay_bato_ridge_cairn', peace: true, cairn: 5, hammer: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.08 }, grade: 'gold', score: 'rise', cold: true, wind: 0.0012,
      stand: { tala: { at: [940, 20], props: ['uncloaked'], face: 'warm' }, kaelen: { at: [680, 0], props: ['hiltRing'], face: 'warm' } },
    }, [
      ...P(`
        280.1 warm/idle_breathe >kaelen @two | The time of the broken crowns is over, Kaelen. | The whole valley is lit up under them.
        280.2 warm/idle_breathe >tala @bust | Yes, Tala. And whatever tomorrow brings, our anvil is ready. | From below: one small, crooked, stubborn clink.
        280.4 warm/idle_breathe @face | As long as there's a heart ready to love, and a hand ready to build... the fire of Kalayaan will never die! | To anyone who is listening.`),
      A(7600, ['kaelen', 'tala', 'kaelenKid'], 'wide', 'wide_establishing', { kaelen: { away: true, turn: 0.3, pose: 'reach' }, tala: { away: true, turn: -0.3 }, kaelenKid: { at: [330, 60], scale: 0.84, turn: 0.8, expression: 'warm', keys: [{ at: 500, to: [800, 30], pose: 'dash_lean_blur', move: 'dash', dur: 1900, ease: 'linear' }, { at: 2700, pose: 'idle_breathe', away: true, dur: 400 }] } }, { cues: [{ at: 800, sfx: ['swell', 'choir'], vfx: { type: 'petals', at: [800, 40], dur: 6600, amount: 3 } }, { at: 4600, sfx: 'kulintang' }] }),
      L('280.3', 'warm', 'idle_breathe', 'The end.', 'The storyteller, shutting the book. You can hear a hammer, somewhere, going on.', { tl: 'Wakas.', look: 'wide' }),
    ]),
    saIlalimNgBato,
    hulingGabiNgKarimlan,
    saNgayon,
  ],
};
