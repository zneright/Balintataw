import { teller } from '../tell';
import { CAST3 } from './cast';
import { ARMED, K, M, T, Z } from './gear';
import { TEXT } from './script';

/** ARC 3, THE QUIET SCENES for Episodes 13 and 14. */
const COAL = '#ff9a4a'; const PALE = '#cfe0ff';

/** Episode 13. He is so happy that she cannot do it. */
const e13 = teller('a3e13', {}, CAST3);
export const anoAngSasabihinKo = e13.scene({
  id: 'ano-ang-sasabihin-ko', title: { tl: 'Ano\'ng Sasabihin Ko?', en: 'What Do I Say to Her?' }, backdrop: { id: 'northern_pine_campfire' }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: COAL, side: 1, brightness: 0.96 }, score: 'hearth', view: 10, cold: true,
  stand: { zephyr: { at: [600, 20], props: Z, pose: 'heels', face: 'warm' }, mayari: { at: [1320, 40], props: M, face: 'sad', looks: 'zephyr' } },
}, [
  e13.act(4400, ['mayari', 'zephyr'], 'wide', 'wide_establishing', { mayari: { looks: 'zephyr', keys: [{ at: 300, to: [980, 40], pose: 'walk_stride', move: 'walk', dur: 2000, ease: 'linear' }, { at: 2700, pose: 'heels', dur: 800 }] }, zephyr: { turn: 0.4, keys: [{ at: 2300, looks: 'mayari', dur: 500 }] } }, { cues: [{ at: 700, sfx: 'step', gain: 0.4 }, { at: 1600, sfx: 'step', gain: 0.4 }] }),
  e13.now('mayari', { at: [980, 40], props: M, pose: 'heels', face: 'sad' }),
  ...e13.pages(`
    +184.51 Zephyr warm/heels >mayari @two | Mayari, babae ka. Ano'ng gusto ng babaeng labingwalong taong gulang? | Mayari, you're a girl. What do eighteen-year-old girls like? | Dead serious.
    +184.52 Mayari neutral/heels >zephyr @bust | ...Bakit mo tinatanong? | ...Why do you ask? | She knows why.
    +184.53 Zephyr warm/heels >mayari @over | Si Amihan-Liit. Anim na taon lang siya no'ng huli ko siyang nakita. Ang alam ko lang, gusto niya ng mga kuwentong may ibon. Baka tumawa siya sa 'kin. | Amihan-Liit. She was only six when I last saw her. All I know is that she likes stories with birds in them. She'll probably laugh at me. | He has been practicing. You can tell.
    +184.54 Zephyr sad/clutch >mayari @face | Ano'ng sasabihin ko sa kanya? "Pasensya na, natagalan ako"? | What do I say to her? "Sorry I took so long"? | The comb goes round and round in his fingers.
    +184.55 Mayari sad/heels >zephyr @two | Zephyr... may kailangan akong— | Zephyr... there's something I have to— | It is in her mouth. It is right there.
    +184.56 Zephyr warm/heels >mayari @bust | Salamat nga pala, ha. Hindi mo kailangang sumama rito. Pero sumama ka. | Thank you, by the way. You didn't have to come up here with us. But you did. | He smiles at her like a friend, and that's the end of it.`),
  e13.act(4600, 'mayari', 'bust', 'extreme_closeup', { mayari: { turn: -0.4, pose: 'heels', expression: 'sad', keys: [{ at: 1500, expression: 'closed', dur: 700 }] } }, { alone: true, ambience: 'silence', score: null, cues: [{ at: 900, sfx: 'heartbeat' }, { at: 2500, sfx: 'heartbeat' }] }),
  ...e13.pages(`+184.57 Mayari sad/heels >zephyr @face | ...Magugustuhan niya ang kuwentong may ibon. | ...She'll like the story with the bird. | It is the kindest lie she has ever told, and she will never forgive herself for it.`),
]);

/** Episode 14. Somebody has to say it to them. */
const e14 = teller('a3e14', TEXT, CAST3);
export const paumanhinSaMgaButo = e14.scene({
  id: 'paumanhin-sa-mga-buto', title: { tl: 'Paumanhin sa mga Buto', en: 'An Apology to the Bones' }, backdrop: { id: 'purge_catacombs' }, ambience: 'silence', ambient: ['motes'], light: { rim: PALE, side: 1, brightness: 0.9 }, grade: 'cold', score: 'farewell', env: 'cavern', cold: true,
  stand: { kaelen: { at: [860, 60], props: K, pose: 'kneel', face: 'sad' }, tala: { at: [500, 40], props: T, face: 'sad', looks: 'kaelen' }, zephyr: { at: [240, 80], props: Z, face: 'sad', looks: 'kaelen' }, bato: { at: [1290, 30], props: ['torch'], face: 'sad', looks: 'kaelen' } },
}, [
  ...e14.pages(`
    +207.51 Kaelen sad/kneel >tala @two | Hindi ko alam ang pangalan ng kahit isa sa kanila. | I don't know the name of a single one of them. | His hand has not left the wall.
    +207.52 Tala sad/clutch >kaelen @bust | Mga ninuno ko ang gumawa nito, Kaelen. Hindi ko alam kung may karapatan akong tumayo rito. | It was my ancestors who did this, Kaelen. I don't know if I have the right to stand here. | She has taken off the sun at her collar.
    +207.53 Kaelen warm/kneel >tala @over | Kaya nga gusto kong nandito ka. | That is why I want you here. | He holds out his other hand to her.`),
  e14.act(5200, ['tala', 'kaelen'], 'full', 'medium_two_shot', { tala: { looks: 'kaelen', keys: [{ at: 300, to: [700, 50], pose: 'walk_stride', move: 'walk', dur: 1000 }, { at: 1500, pose: 'kneel', expression: 'closed', dur: 700 }, { at: 2600, pose: 'reachLow', dur: 700 }] }, kaelen: { looks: 'tala' }, bato: { keys: [{ at: 2400, pose: 'bow_down', dur: 700 }] }, zephyr: { keys: [{ at: 2700, pose: 'bow_down', dur: 700 }] } }, { cues: [{ at: 2900, sfx: 'choir', gain: 0.6, vfx: { type: 'goldSparks', at: [860, 700], amount: 2 } }] }),
  e14.now('tala', { at: [700, 50], props: T, pose: 'kneel', face: 'closed' }), e14.now('kaelen', { at: [860, 60], props: ARMED, pose: 'kneel', face: 'cold' }),
  ...e14.pages(`
    +207.54 Kaelen sad/kneel @face | Pasensya na kayo. Apat na raang taon bago may dumating. | I'm sorry. It took four hundred years for anyone to come. | To the wall, as you would to somebody asleep.
    +207.55 Kaelen cold/kneel @bust !eclipse | Kapag tapos na 'to, iuuwi ko kayong lahat. Pangako. | When this is over, I will take every one of you home. I promise. | For a moment, the sword stops weeping.`),
  e14.now('kaelen', { at: [860, 60], props: K, face: 'cold' }), e14.now('tala', { at: [700, 50], props: T }),
  ...e14.pages(`207.6 cold/point >kaelen @group | Look, past the grate at the end. The procession has begun, inside the Crucible Bastion! | She would give him longer if she could.`),
]);

/** Episode 18. What they are to each other, before the book is shut. */
const e18 = teller('a3e18', {}, CAST3);
const MOON = '#a9c4ff';
export const angLaso = e18.scene({
  id: 'ang-laso', title: { tl: 'Ang Laso', en: 'The Ribbon' }, backdrop: { id: 'black_cinder_forge', night: true, anvilAt: [820, 180] }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: COAL, side: 1, brightness: 0.96 }, score: 'hearth', cold: true,
  stand: { lira: { at: [840, 20], pose: 'heels', face: 'warm' }, kaelen: { at: [560, 0], props: ['hiltRing'], face: 'warm' } },
}, [
  e18.act(5200, ['kaelen', 'lira'], 'wide', 'wide_establishing', { kaelen: { at: [240, 0], turn: 0.8, keys: [{ at: 300, to: [620, 10], pose: 'walk_stride', move: 'walk', dur: 2200, ease: 'linear' }, { at: 3100, pose: 'kneel', dur: 700 }] }, lira: { pose: 'heels', turn: 0.5, keys: [{ at: 2400, looks: 'kaelen', dur: 500 }] } }, { cues: [{ at: 700, sfx: 'step', gain: 0.4 }, { at: 1500, sfx: 'step', gain: 0.4 }, { at: 2300, sfx: 'step', gain: 0.4 }, { at: 300, sfx: 'crackle', gain: 0.4 }] }),
  ...e18.pages(`
    +276.70 Kaelen warm/kneel >lira @two | Kalag na naman ang laso mo. | Your ribbon's come undone again. | He has said it to her every week since she was four.
    +276.71 Lira smirk/heels >kaelen @bust | Punong-Manggagamot na po ako ng Alapaap, Kuya. Marunong na akong magtali. | I'm the Chief Healer of Alapaap, Brother. I know how to tie a ribbon. | She has already turned round, so he can reach.
    +276.72 Kaelen warm/kneel >lira @face | Alam ko. Upo. | I know. Sit still. | Two loops and a pull. His hands are as big as her head used to be.`),
  e18.act(5200, ['kaelen', 'lira'], 'waist', 'medium_two_shot', { kaelen: { at: [700, 20], pose: 'bestowKneel', looks: 'lira', expression: 'warm' }, lira: { pose: 'heels', turn: 0.6, expression: 'closed', keys: [{ at: 2600, expression: 'sad', dur: 700 }] } }, { alone: true, cues: [{ at: 1400, sfx: 'lullaby', gain: 0.35 }] }),
  ...e18.pages(`
    +276.73 Lira sad/heels >kaelen @face | Kuya... noong maliit ako, akala ko, inalagaan n'yo lang ako kasi naaawa kayo sa akin. | Brother... when I was little, I thought you only took care of me because you felt sorry for me. | To the fire. It is easier to say to the fire.
    +276.74 Kaelen sad/kneel >lira @bust | Lira. Nawala ang alaala ko noon. Pangalan ko, bahay ko, pati mukha ni Ama. | Lira. I lost my memories back then. My name, my house, even Father's face. | He has never told her this part.
    +276.75 Kaelen warm/kneel >lira @two | Pero may batang humawak sa kamay ko, at hindi bumitaw. Hindi ko alam kung sino siya. Ang alam ko lang, kung nasaan siya, doon ako uuwi. | But a little girl took hold of my hand, and wouldn't let go. I didn't know who she was. I only knew that wherever she was, that's where home would be. | Simply. It's the truest thing he knows.
    +276.76 Lira sad/reach >kaelen @bust | ...Ang daya n'yo, Kuya. Hindi na po ako dapat umiiyak. Punong-Manggagamot na ako. | ...That isn't fair, Brother. I'm not supposed to cry any more. I'm the Chief Healer. | She is crying a good deal.
    +276.77 Kaelen warm/bestowKneel >lira @two | Dito, hindi. Dito, bunso ka lang. | Not here. Here, you're only my little sister. | His hand comes down on the ribbon, and stays.`),
]);

export const dalawangTasa = e18.scene({
  id: 'dalawang-tasa', title: { tl: 'Dalawang Tasa', en: 'Two Cups' }, backdrop: { id: 'forge_kusina', night: true, meal: { cups: ['daki', 'kaelen'], bread: 1, kettle: true } }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: MOON, side: 1, brightness: 0.92 }, score: 'farewell', cold: true,
  stand: { kaelen: { at: [800, 215], seat: 'heels', props: ['hiltRing'], face: 'warm' } },
}, [
  { beats: () => [{ duration: 3600, insert: { id: 'salabat' }, cues: [{ at: 500, sfx: 'splash', gain: 0.22 }, { at: 1700, sfx: 'drip', gain: 0.4 }] }] },
  ...e18.pages(`
    +277.80 Kaelen warm/idle_breathe @two | Tandang Daki, walang luya 'yan. Alam kong ayaw n'yo. Soren... pasensya na, tira na lang ang tinapay. | Tandang Daki, no ginger in yours. I know you hate it. Soren... sorry, there's only a bit of bread left. | Everybody is asleep. He does this most nights, and has never told anybody.`),
  e18.act(6600, 'kaelen', 'wide', 'wide_establishing', { kaelen: { keys: [{ at: 1800, pose: 'offer', dur: 700 }, { at: 3600, expression: 'closed', dur: 700 }] }, daki: { at: [445, 50], seat: 'sit', opacity: 0.5, turn: 0.7, expression: 'warm', pose: 'sitCup', props: ['cup'] } as never, soren: { at: [1155, 50], opacity: 0.5, turn: -0.7, expression: 'warm', pose: 'sitTable', props: ['bread'] } }, { sweep: [-26, 22], cues: [{ at: 600, sfx: ['choir', 'hum'], gain: 0.35, vfx: [{ type: 'motes', at: [445, 500], dur: 5600, amount: 1.2 } as never, { type: 'goldSparks', at: [1155, 600], amount: 0.8 }] }] }),
  e18.now('daki', { at: [445, 50], seat: 'sit', props: ['cup'], face: 'warm', opacity: 0.5 }), e18.now('soren', { at: [1155, 50], seat: 'sit', props: ['bread'], face: 'warm', opacity: 0.5 }),
  e18.act(4600, ['soren', 'daki', 'kaelen'], 'full', 'medium_two_shot', { soren: { props: ['bread', 'breadB'], looks: 'daki', pose: 'sitBreak', keys: [{ at: 1700, pose: 'sitOffer', dur: 700 }] }, daki: { looks: 'soren', keys: [{ at: 2600, expression: 'smirk', dur: 500 }] }, kaelen: { pose: 'heelsTable', expression: 'closed' } }, { cues: [{ at: 900, sfx: 'glint', gain: 0.25 }] }),
  e18.act(4200, ['kaelenKid', 'kaelen'], 'wide', 'wide_establishing', { kaelenKid: { at: [250, -120], scale: 0.84, turn: 0.8, expression: 'neutral', keys: [{ at: 300, to: [330, -110], pose: 'walk_stride', move: 'walk', dur: 1500, ease: 'linear' }, { at: 2500, pose: 'reachUp', expression: 'warm', dur: 400 }] }, kaelen: { keys: [{ at: 2400, looks: 'kaelenKid', expression: 'shock', dur: 400 }] } }, { cues: [{ at: 500, sfx: 'step', gain: 0.25 }, { at: 1200, sfx: 'step', gain: 0.25 }] }),
  e18.now('kaelenKid', { at: [330, -110], scale: 0.84, face: 'warm' }),
  ...e18.pages(`
    +277.81 Kaelen warm/idle_breathe >kaelenKid @two | Gising ka pa? Kanino ka kumakaway, anak? | Still awake? Who are you waving at, little one? | He looks where the child is looking, and sees two cups, and the steam.
    +277.82 Daki warm/idle_breathe >kaelen @bust | Kina Lolo po. Hinati nila 'yong tinapay. Tapos sabi po no'ng isa, busog na raw siya. | At Grandpa and the other one. They broke the bread in two. And then the other one said he was full. | As if it were nothing.`),
  e18.act(6200, 'kaelen', 'bust', 'extreme_closeup', { kaelen: { turn: 0.4, pose: 'heelsTable', expression: 'warm', keys: [{ at: 1000, expression: 'shock', dur: 400 }, { at: 2900, expression: 'sad', dur: 800 }, { at: 4700, expression: 'warm', dur: 700 }] } }, { alone: true, ambience: 'silence', cues: [{ at: 1000, sfx: 'heartbeat' }, { at: 2300, sfx: 'heartbeat' }, { at: 3300, sfx: 'swell', gain: 0.6 }] }),
  ...e18.pages(`
    +277.83 Kaelen sad/idle_breathe >kaelenKid @face | ...Sinungaling talaga ang isang 'yon. | ...He always was a liar, that one. | Laughing, with his whole face wet. Nobody but Soren ever told that lie.
    +277.84 Soren warm/idle_breathe >kaelen @two | Busog na talaga ako, Kael. | I really am full, Kael. | Kaelen doesn't hear it. The iron on the wall does, and rings once, very softly.`),
  e18.act(6000, ['kaelen', 'kaelenKid', 'daki', 'soren'], 'wide', 'high_angle_overlook', { kaelen: { looks: 'kaelenKid', pose: 'heelsOffer', expression: 'warm' }, kaelenKid: { looks: 'kaelen', expression: 'closed', keys: [{ at: 300, to: [620, 200], pose: 'walk_stride', move: 'walk', dur: 900 }, { at: 1500, pose: 'reach', dur: 500 }] }, daki: { opacity: 0.32 }, soren: { opacity: 0.32 } }, { cues: [{ at: 1200, sfx: 'choir', gain: 0.5, vfx: { type: 'goldSparks', at: [800, 560], amount: 2.2 } }] }),
]);

/**
 * After the book is shut. Nobody ever wrote down what Karimlan was guarding,
 * and the stone the ships carried over the sea has been waiting for a smith to ask.
 */
export const saIlalimNgBato = e18.scene({
  id: 'ang-batong-kumakatok', title: { tl: 'Ang Batong Kumakatok', en: 'The Stone That Knocks' }, card: { kicker: { tl: 'Nang gabing iyon', en: 'That same night' }, tl: 'Ang Batong Kumakatok', en: 'The Stone That Knocks', baybayin: 'ᜊᜆᜓ' },
  backdrop: { id: 'black_cinder_forge', night: true, anvilAt: [820, 180] }, ambience: 'silence', ambient: ['motes'], light: { rim: MOON, side: 1, brightness: 0.74 }, grade: 'cold', score: 'dread', cold: true,
  stand: { kaelen: { at: [600, 0], props: ['hiltRing'], face: 'neutral' } },
}, [
  e18.act(6400, 'kaelen', 'wide', 'wide_establishing', { kaelen: { at: [160, 0], turn: 0.8, keys: [{ at: 1700, to: [600, 0], pose: 'walk_stride', move: 'walk', dur: 2600, ease: 'linear' }, { at: 4700, pose: 'reach', expression: 'shock', dur: 700 }] } }, { alone: true, cues: [{ at: 500, sfx: 'click', gain: 0.7, vfx: { type: 'ripple', at: [830, 640], dur: 1200, amount: 0.8, color: '255,206,110' } }, { at: 950, sfx: 'click', gain: 0.7 }, { at: 1400, sfx: 'click', gain: 0.8 }, { at: 5000, sfx: 'hum', gain: 0.5, vfx: { type: 'aura', at: [830, 700], dur: 1400, amount: 0.4, color: '255,206,110' } }] }),
  ...e18.pages(`
    +280.60 Kaelen neutral/reach @bust | Ang batong-bituin mula sa Bagong Karimlan... may kumakatok sa loob? | The star-stone from New Karimlan... is something knocking, inside it? | A birthday present. It has sat there all day, being used as a paperweight.`),
  e18.act(4200, 'kaelen', 'waist', 'extreme_closeup', { kaelen: { turn: 0.5, pose: 'touch', expression: 'neutral', keys: [{ at: 1500, expression: 'shock', eyeGlow: '#ffe9b0', dur: 300 } as never] } }, { alone: true, cues: [{ at: 1500, sfx: ['heartbeat', 'choir'], flash: 'white', vfx: { type: 'mandala', at: 'kaelen.hand', kingdom: 'eclipse', dur: 2700, amount: 1.2 } }] }),
]);

export const hulingGabiNgKarimlan = e18.scene({
  id: 'huling-gabi-ng-karimlan', title: { tl: 'Ang Huling Gabi ng Karimlan', en: 'Karimlan\'s Last Night' }, card: { kicker: { tl: 'Apat na raang taon ang nakararaan', en: 'Four hundred years ago' }, tl: 'Ang Huling Gabi ng Karimlan', en: 'Karimlan\'s Last Night', baybayin: 'ᜃᜇᜒᜋ᜔ᜎᜈ᜔' },
  backdrop: { id: 'mythic_first_age_vision', era: 'betrayal' }, ambience: 'silence', ambient: ['embers', 'ash'], light: { rim: '#ff7a4a', side: 1, brightness: 0.94 }, score: 'eclipse', wind: 0.0014,
  stand: { karimlan: { at: [980, 0], props: ['living'], face: 'cold' }, dalaya: { at: [560, 40], face: 'sad' } },
}, [
  ...e18.pages(`
    +280.61 Echo cold/idle_breathe @wide | Isinulat ng limang hari na pinatay nila kami dahil natakot sila sa apoy namin. Totoo iyon. Pero hindi iyon ang buong kuwento. | The five kings wrote that they killed us because they feared our fire. That is true. But it isn't the whole story. | To whoever has the stone in their hand, four hundred years from now.
    +280.62 Dalaya sad/reach >karimlan @two | Kuya, puno na ang mga barko! Sumama ka na sa amin! | Brother, the ships are full! Come with us! | Behind her, the last people of Karimlan are climbing aboard in the dark.
    +280.63 Echo sad/idle_breathe >dalaya @bust | Kailangang may maiwan, Dalaya. Kapag walang nagbantay sa pinto, walang saysay ang pagtakas ninyo. | Somebody has to stay, Dalaya. If nobody guards the door, there's no use in any of you escaping. | He has known for days that it would be him.
    +280.64 Dalaya shock/clutch >karimlan @bust | Ano'ng sasabihin ko sa mga bata, kapag nagtanong sila kung ano ang nasa ilalim ng unang pandayan? | What do I tell the children, when they ask what is under the first forge? | It's the first time anybody has said it out loud.
    +280.65 Echo cold/idle_breathe >dalaya @face | Wala. Hintayin ninyo ang panday na makakarinig sa katok. | Nothing. Wait for the smith who can hear it knocking. | He is thinking of a boy of two, asleep, with a white streak in his hair.`),
  e18.act(6800, ['karimlan', 'dalaya'], 'wide', 'wide_establishing', { karimlan: { turn: 0.3, keys: [{ at: 1200, to: [1180, 200], pose: 'walk_stride', move: 'walk', dur: 2400, ease: 'linear' }, { at: 4200, away: true, pose: 'command', dur: 600 }] }, dalaya: { turn: -0.6, expression: 'sad', keys: [{ at: 1000, to: [220, 60], pose: 'walk_stride', move: 'walk', dur: 2800, ease: 'linear' }] } }, { sweep: [-30, 34], cues: [{ at: 600, sfx: 'rumble', gain: 0.7 }, { at: 4400, sfx: ['toll', 'choir'], shake: 'heavy', vfx: [{ type: 'mandala', at: [1180, 640], kingdom: 'eclipse', dur: 2300, amount: 2.6 }, { type: 'goldSparks', at: [1180, 600], amount: 2.4 }] }, { at: 5600, sfx: 'click', gain: 1 }, { at: 6000, sfx: 'click', gain: 1 }, { at: 6400, sfx: 'click', gain: 1 }] }),
]);

export const saNgayon = e18.scene({
  id: 'sa-ngayon', title: { tl: 'Sa Ngayon', en: 'For Now' }, backdrop: { id: 'black_cinder_forge', night: true, anvilAt: [820, 180] }, ambience: 'silence', ambient: ['motes'], light: { rim: MOON, side: 1, brightness: 0.8 }, grade: 'cold', score: 'eclipse', cold: true,
  stand: { kaelen: { at: [640, 0], props: ['hiltRing'], face: 'shock' }, tala: { at: [1130, 40], props: ['uncloaked'], face: 'shock' }, kaelenKid: { at: [330, 60], scale: 0.84, face: 'neutral' } },
}, [
  ...e18.pages(`
    +280.66 Tala shock/reach >kaelen @two | Kaelen! Ang mata mo, umilaw! Ano'ng nakita mo? | Kaelen! Your eyes, they lit up! What did you see? | She has come running, with a lamp.
    +280.67 Kaelen shock/clutch >tala @bust | Ang ama ko. At ang huling gabi ng Karimlan. | My father. And Karimlan's last night. | His hand is still flat on the stone.
    +280.68 Kaelen cold/idle_breathe >tala @two | Tala... hindi lang sila tumatakas noon. May binabantayan sila. At mali ang lahat ng librong nabasa natin. | Tala... they weren't only running away. They were guarding something. And every book we've ever read is wrong. | Lira is going to be furious, and then delighted.
    +280.69 Daki neutral/idle_breathe >kaelen @face | Ama? May kumakatok po ulit. | Papa? It's knocking again. | Barefoot, at the edge of the light.
    +280.70 Kaelen neutral/idle_breathe >kaelenKid @two | Sa pinto, anak? | At the door, little one? | Hoping very much.
    +280.71 Daki neutral/bow_down >kaelen @bust | Hindi po. Sa ilalim. | No. Underneath. | One small finger, pointing straight down.`),
  e18.act(5600, ['kaelen', 'tala', 'kaelenKid'], 'wide', 'high_angle_overlook', { kaelen: { turn: 0.2, keys: [{ at: 900, pose: 'bow_down', dur: 500 }] }, tala: { looks: 'kaelen', pose: 'clutch' }, kaelenKid: { turn: 0.6, pose: 'point' } }, { cues: [{ at: 1500, sfx: ['toll', 'click'], shake: 'heavy', vfx: { type: 'ripple', at: [820, 838], dur: 2000, amount: 1.6, color: '255,206,110' } }, { at: 2500, sfx: ['toll', 'click'], shake: 'heavy', vfx: { type: 'ripple', at: [820, 838], dur: 2000, amount: 2, color: '255,206,110' } }, { at: 3500, sfx: ['toll', 'choir'], shake: 'heavy', vfx: [{ type: 'mandala', at: [820, 838], kingdom: 'eclipse', dur: 2000, amount: 2.2 }, { type: 'goldSparks', at: [820, 800], amount: 2 }] }] }),
  e18.line('280.72', 'warm', 'idle_breathe', 'The end... for now.', 'The storyteller, with a finger still between the pages.', { tl: 'Wakas... sa ngayon.', who: 'Caption Box', look: 'wide' }),
]);
