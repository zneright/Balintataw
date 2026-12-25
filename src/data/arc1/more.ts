import type { PropId } from '../../types/episode';
import { teller, type Names } from '../tell';

/**
 * ARC 1, THE QUIET SCENES
 * The room between the big moments: what these people are to each other, and the
 * steps the plot needs that nobody was shown taking.
 */
const CAST1: Names = { Kaelen: ['kaelen'], Lira: ['lira'], Daki: ['daki'], Tala: ['tala'], Soren: ['soren'], Vane: ['vane'], Alab: ['alab'], Kawal: ['guard', { tl: 'Kawal', en: 'Soldier' }], Tauhan: ['hound', { tl: 'Kawal', en: 'Soldier' }], BatangKaelen: ['kaelenKid', { tl: 'Batang Kaelen', en: 'Young Kaelen' }] };
const PALE = '#cfe0ff'; const COAL = '#ff9a4a';
const BACK: PropId[] = ['bagaBack'];

/** Episode 1. Who Soren was, before anybody meets him. */
const e1 = teller('a1e1', {}, CAST1);
export const kalahatingTinapay = e1.scene({
  id: 'kalahating-tinapay', title: { tl: 'Kalahating Tinapay', en: 'Half a Loaf' }, backdrop: { id: 'forge_kusina' }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 0.95 }, score: 'reading', env: 'forge', cold: true,
  stand: { lira: { at: [960, 60], props: ['bread'], face: 'sad' }, kaelen: { at: [620, 40], props: ['bagaBack', 'breadB'], face: 'neutral' } },
}, [
  e1.act(4200, ['lira', 'kaelen'], 'full', 'wide_establishing', { lira: { looks: 'kaelen', keys: [{ at: 500, pose: 'offer', dur: 600 }, { at: 2400, pose: 'idle_breathe', dur: 600 }] }, kaelen: { looks: 'lira', keys: [{ at: 900, pose: 'offer', dur: 600 }, { at: 2600, expression: 'sad', dur: 600 }] } }, { cues: [{ at: 300, sfx: 'crackle', gain: 0.5 }, { at: 1500, sfx: 'glint', gain: 0.25 }] }),
  ...e1.pages(`
    +30.1 Lira neutral/idle_breathe >kaelen @two | Kuya, lagi mong hinahati ang tinapay bago ka kumain. Kahit mag-isa ka lang. Bakit po? | Brother, you always break your bread in half before you eat. Even when you are alone. Why? | She has wondered for years. Tonight feels like the last chance to ask.
    +30.2 Kaelen sad/idle_breathe >lira @bust | May kaibigan ako noon. Si Soren. Nang masunog ang ibabang nayon, magdamag kaming nagtago sa abo, at iisang tinapay lang ang hawak namin. | I had a friend once. Soren. When the lower village burned, we hid in the ashes all night, with one loaf of bread between us. | He looks at the bread, not at her.
    +30.3 Kaelen warm/idle_breathe >lira @two | Hinati niya iyon. Ibinigay niya sa akin ang mas malaki, tapos nagsinungaling siyang busog na siya. | He broke it in two. He gave me the bigger half, and then he lied and told me he was full. | Almost a laugh.
    +30.4 Lira sad/clutch >kaelen @bust | Nasaan na po siya ngayon? | Where is he now? | She already half knows.
    +30.5 Kaelen sad/clutch >lira @face | Kinuha siya ng mga taong nakaputing baluti. Hawak ko ang kamay niya... at nabitawan ko. | Men in white armor took him. I had hold of his hand... and I let go. | The last four words are very quiet.
    +30.6 Kaelen sad/idle_breathe >lira @over | Sampung taon ko nang itinatanong ang pangalan niya sa bawat manlalakbay na dumaraan sa pandayan. Wala pang nakakakilala sa kanya. | For ten years I have asked every traveler who came through this forge if they knew his name. No one ever has. | It has become part of the job, like sweeping.`),
  e1.act(4800, ['lira', 'kaelen'], 'waist', 'medium_two_shot', { lira: { looks: 'kaelen', keys: [{ at: 500, to: [800, 50], pose: 'walk_stride', move: 'walk', dur: 800 }, { at: 1500, pose: 'reach', expression: 'warm', dur: 600 }, { at: 3200, pose: 'clutch', dur: 700 }] }, kaelen: { looks: 'lira' } }, { alone: true, cues: [{ at: 700, sfx: 'step', gain: 0.4 }, { at: 3300, sfx: 'glint', gain: 0.25 }] }),
  e1.now('kaelen', { at: [620, 40], props: BACK }), e1.now('lira', { at: [800, 50], props: [], face: 'warm' }),
  ...e1.pages(`
    +30.7 Lira warm/clutch >kaelen @bust | Kung ganoon po, dadalhin natin ang kalahati niya. Baka magutom siya sa daan. | Then we will bring his half with us. He might be hungry on the road. | Into the satchel, between the medicines. As simple as that.
    +30.8 Kaelen warm/idle_breathe >lira @two | ...Salamat, bunso. | ...Thank you, little one. | It is all he can manage.`),
]);

/** Episode 2. Why nobody waits for morning. */
const e2 = teller('a1e2', {}, CAST1);
export const angLamat = e2.scene({
  id: 'ang-lamat', title: { tl: 'Ang Lamat', en: 'The Crack' }, backdrop: { id: 'bantay_bato_plaza_storm' }, ambience: 'storm', ambient: ['ash', 'storm'], light: { rim: PALE, side: -1, brightness: 0.92 }, grade: 'cold', score: 'pale', cold: true,
  stand: { vane: { at: [1130, 0], face: 'smirk' }, soren: { at: [320, 40], face: 'cold' } },
}, [
  e2.act(4600, ['soren', 'vane'], 'wide', 'wide_establishing', { soren: { looks: 'vane', keys: [{ at: 200, to: [690, 20], pose: 'walk_stride', move: 'walk', dur: 2800, ease: 'linear' }, { at: 3300, pose: 'bow_down', dur: 600 }] }, vane: { looks: 'soren', pose: 'crossed' } }, { cues: [{ at: 600, sfx: 'step', gain: 0.6 }, { at: 1500, sfx: 'step', gain: 0.6 }, { at: 2400, sfx: 'step', gain: 0.6 }, { at: 1000, sfx: 'chain', gain: 0.4 }] }),
  ...e2.pages(`
    +50.1 Vane smirk/crossed >soren @two | Tumunog ang mga tanikala mo, Tinyente. Narinig ko mula rito. | Your chains rang, Lieutenant. I heard them from here. | Pleasant. That is the dangerous version.
    +50.2 Soren cold/idle_breathe >vane @bust | Batong-balani lang po, Kapitan. Isang matandang panday, at isang Walang-Ningas. | Only lodestone, Captain. An old smith, and a Flameless. | Too quick by half a breath.
    +50.3 Vane cold/loom >soren @low | Sampung taon kitang hinubog. Ngayon ka lang nagpaliwanag nang hindi ko tinatanong. | Ten years I have shaped you. This is the first time you have ever explained something I did not ask about. | He walks once around him.
    +50.4 Soren sad/clutch >vane @face | ...May kakaiba sa panday na iyon. Hindi ko maalala kung ano. | ...There is something about that smith. I cannot remember what. | It slips out before he can shut the door on it.
    +50.5 Vane smirk/loom >soren @two | Kung ganoon, huwag mong alalahanin. Ang alaala ay sakit, at ginamot na kita roon. | Then do not try. Memory is a sickness, and I cured you of it. | A gloved hand on the back of his neck, like a father. Not like a father.
    +50.6 Vane shout/command >soren @low | Pakawalan ang mga butiking-lungga sa minahan! Halughugin ang ilalim ng bawat bahay. Hindi na tayo maghihintay ng umaga! | Loose the cave-drakes into the mine! Search beneath every house. We will not wait for morning! | To the whole square, still smiling at one boy.
    +50.7 Soren cold/idle_breathe >vane @face | ...Masusunod, Kapitan. | ...As you command, Captain. | The door shuts again.`),
]);

/** Episode 3. An old man buys them time the only way he can: by being kind. */
const e3 = teller('a1e3', {}, CAST1);
export const upuanParaSaKaaway = e3.scene({
  id: 'upuan-para-sa-kaaway', title: { tl: 'Upuan Para sa Kaaway', en: 'A Seat for the Enemy' }, backdrop: { id: 'black_cinder_forge' }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 0.9 }, score: 'dread', env: 'forge', cold: true,
  stand: { daki: { at: [960, 40], face: 'cold' }, soren: { at: [260, 60], face: 'cold' } },
}, [
  e3.act(4400, ['soren', 'daki'], 'wide', 'wide_establishing', { soren: { looks: 'daki', keys: [{ at: 300, to: [560, 40], pose: 'walk_stride', move: 'walk', dur: 2400, ease: 'linear' }] }, daki: { looks: 'soren', keys: [{ at: 1200, expression: 'warm', dur: 700 }] } }, { cues: [{ at: 100, sfx: 'door' }, { at: 700, sfx: 'step', gain: 0.6 }, { at: 1500, sfx: 'step', gain: 0.6 }, { at: 2300, sfx: 'step', gain: 0.6 }, { at: 1300, sfx: 'chain', gain: 0.4 }] }),
  ...e3.pages(`
    +10.1 Soren cold/idle_breathe >daki @two | Nasaan ang batang panday? | Where is the young smith? | He has already looked at the empty hook where the sword was.
    +10.2 Daki warm/offer >soren @bust | Pinaigib ko ng tubig. Maupo ka muna, anak. Mukhang malamig ang baluti mo. | I sent him out for water. Sit a while, son. That armor looks cold. | An old man with all the time in the world. He has perhaps four minutes.
    +10.3 Soren angry/idle_breathe >daki @low | Huwag mo akong tawaging anak. | Do not call me son. | Sharper than he meant.
    +10.4 Daki neutral/idle_breathe >soren @over | May pilat ka sa pagitan ng mga kilay. Naaalala mo pa ba kung saan mo nakuha iyan? | You have a scar between your brows. Do you remember how you came by it? | Mildly, as he would ask about the weather.
    +10.5 Soren cold/idle_breathe >daki @bust | ...Hindi iyon mahalaga. | ...It is not important. | It is the first question in ten years he has no order for.
    +10.6 Daki warm/idle_breathe >soren @two | Nadulas ka sa baitang ng pandayan ko, may yakap na ninakaw na tinapay. Anim na taon ka noon. Hindi ka umiyak dahil sa sugat. Umiyak ka dahil nadurog ang tinapay. | You slipped on the step of my forge, hugging a stolen loaf. You were six. You didn't cry over the cut. You cried because the bread was crushed. | He can still see it. He bandaged it himself.`),
  e3.act(4200, 'soren', 'bust', 'extreme_closeup', { soren: { turn: 0.4, keys: [{ at: 700, expression: 'shock', dur: 300 }, { at: 1700, pose: 'touch', expression: 'pain', dur: 700 }, { at: 3400, expression: 'cold', dur: 300 }] } }, { alone: true, ambience: 'silence', score: null, cues: [{ at: 700, sfx: 'heartbeat' }, { at: 1900, sfx: 'heartbeat' }, { at: 3300, sfx: 'freeze', gain: 0.5 }] }),
  ...e3.pages(`+10.7 Soren shout/point >daki @low | Tumahimik ka! | Be silent! | The chains lift off the floor by themselves.`),
  e3.act(3800, ['soren', 'daki'], 'full', 'high_angle_overlook', { soren: { looks: 'daki', keys: [{ at: 900, pose: 'crouch', turn: 0.2, expression: 'cold', dur: 600 }] }, daki: { looks: 'soren', keys: [{ at: 900, expression: 'cold', dur: 400 }] } }, { score: 'dread', cues: [{ at: 300, sfx: ['rumble', 'roar'], gain: 0.4, tremor: { dur: 1600, power: 0.3 } }, { at: 1500, sfx: 'chain' }] }),
  e3.now('soren', { at: [560, 40], face: 'cold' }),
  ...e3.pages(`
    +10.8 Soren cold/idle_breathe >daki @two | Nasa ilalim sila. ...Dapat kitang patayin, matanda. | They are underneath us. ...I ought to kill you, old man. | He is telling himself, as much as anyone.
    +10.9 Daki sad/idle_breathe >soren @bust | Dapat nga. Pero hindi mo gagawin. | You ought to. But you won't. | Not a challenge. He just knows the boy.
    +10.10 Soren cold/idle_breathe >daki @over | ...Pagbalik ko, huwag ka nang narito. | ...When I come back, do not be here. | He says it to the door.`),
  e3.act(3200, ['soren', 'daki'], 'wide', 'wide_establishing', { soren: { turn: -0.85, keys: [{ at: 200, to: [-420, 60], pose: 'walk_stride', move: 'walk', dur: 2800, ease: 'linear' }], leaves: true }, daki: { looks: [-300, 0] } }, { cues: [{ at: 600, sfx: 'step', gain: 0.6 }, { at: 1500, sfx: 'step', gain: 0.6 }, { at: 2900, sfx: 'door' }] }),
  ...e3.pages(`
    +10.11 Daki sad/clutch @face | Patawarin mo ako, Soren. Dalawa sana kayong naiuwi ko noong gabing iyon. | Forgive me, Soren. I should have brought you both home, that night. | He has carried it as long as Kaelen has.
    +10.12 Daki cold/idle_breathe @low | Ngayon... nasaan na nga ba ang lumang hukay ng pasabog? | Now then... where did I leave that old blasting shaft? | He rolls up one sleeve. The arm underneath does not belong to an old man.`),
]);

/** Episode 4. They have run for an hour. Somebody has to look at the wounds. */
const e4 = teller('a1e4', {}, CAST1);
export const sandalingPahinga = e4.scene({
  id: 'sandaling-pahinga', title: { tl: 'Sandaling Pahinga', en: 'A Moment to Breathe' }, backdrop: { id: 'eclipse_shrine_hall' }, ambience: 'shrine', ambient: ['motes'], light: { rim: '#9fb8ea', side: -1, brightness: 0.95 }, score: 'reading', env: 'cavern',
  stand: { tala: { at: [980, 30], props: ['chakram'], pose: 'heels', face: 'pain' }, lira: { at: [800, 40], pose: 'heels', face: 'neutral' }, kaelen: { at: [420, 0], props: BACK, face: 'cold' } },
}, [
  ...e4.pages(`
    +1.1 Lira neutral/heels >tala @two | Huwag po kayong gagalaw, Binibini. Kaunti na lang. | Please hold still, miss. Almost done. | The healer's voice. It is ten years older than she is.
    +1.2 Tala pain/heels >lira @bust | Ang mga halimaw na iyon ang nakasira sa sandata ko. Tatlong gabi ko silang sinundan bago ako kumatok sa pinto ninyo. | Those are the beasts that chipped my blades. I tracked them for three nights, before I knocked at your door. | So that is what should not have been roaming the border.
    +1.3 Lira warm/heels >tala @over | Masakit po ba? | Does it hurt? | She has asked a hundred miners the same thing.
    +1.4 Tala sad/heels >lira @face | ...Sa bahay namin, walang nagtatanong niyan. | ...In my house, nobody ever asks that. | It surprises her, how much she minds.
    +1.5 Lira warm/heels >tala @two | Kung ganoon po, dito na lang kayo sa amin kumain, kapag tapos na ito. | Then you should come and eat with us, when this is over. | Knot tied. Settled.`),
  e4.act(3600, ['kaelen', 'tala', 'lira'], 'full', 'wide_establishing', { kaelen: { looks: 'tala', keys: [{ at: 300, to: [600, 0], pose: 'walk_stride', move: 'walk', dur: 1100 }, { at: 1800, pose: 'heels', expression: 'sad', dur: 800 }] }, tala: { looks: 'kaelen' }, lira: { looks: 'kaelen' } }, { cues: [{ at: 600, sfx: 'step', gain: 0.5 }, { at: 1200, sfx: 'step', gain: 0.5 }] }),
  e4.now('kaelen', { at: [600, 0], props: BACK, pose: 'heels', face: 'sad' }),
  ...e4.pages(`
    +1.6 Kaelen sad/heels >tala @two | Alya. Ang mga hinugasan ng alaala... may nakabalik na ba sa kanila? | Alya. The ones whose memories were washed away... has anyone ever come back? | He has been holding it in since the plaza.
    +1.7 Tala sad/heels >kaelen @bust | Wala pa akong narinig na nakabalik. | I have never heard of one who did. | She does not dress it up. He would know.
    +1.8 Kaelen cold/heels >tala @face | Kung ganoon, siya ang mauuna. | Then he will be the first. | He gets up. That is the end of the rest.`),
]);

/** Episode 6. Aboard the white ship: half a loaf arrives where it was going. */
const e6 = teller('a1e6', {}, CAST1);
export const angKalahati = e6.scene({
  id: 'ang-kalahati', title: { tl: 'Ang Kalahati Niya', en: 'His Half' }, backdrop: { id: 'pale_scale_flagship_brig' }, ambience: 'engine', ambient: ['motes'], light: { rim: PALE, side: -1, brightness: 0.88 }, grade: 'cold', score: 'pale', env: 'cavern', cold: true,
  stand: { lira: { at: [560, 60], props: ['noRibbon', 'cuffs'], pose: 'heels', face: 'sad' }, soren: { at: [1080, 0], face: 'cold', looks: 'lira' } },
}, [
  e6.act(3800, ['lira', 'soren'], 'wide', 'wide_establishing', { lira: { looks: 'soren' }, soren: { looks: 'lira' } }, { cues: [{ at: 400, sfx: 'chain', gain: 0.4 }] }),
  ...e6.pages(`
    +16.1 Lira sad/heels >soren @two | Kayo po si Soren. Ang Soren ng kuya ko. | You are Soren. My brother's Soren. | She has worked it out in the dark.
    +16.2 Soren cold/idle_breathe >lira @bust | Tinyente Soren ng Puting Kaliskis. Wala nang iba. | Lieutenant Soren of the Pale Scale. Nothing else. | By heart.
    +16.3 Lira sad/heels >soren @over | Hanggang ngayon po, hinahati pa rin niya ang tinapay niya. Kahit mag-isa lang siya. | He still breaks his bread in half, you know. Even when he is alone. | Not to hurt him. She thinks he ought to be told.`),
  e6.now('lira', { at: [560, 60], props: ['noRibbon', 'cuffs', 'bread'], pose: 'heels', face: 'warm' }),
  e6.act(4400, ['lira', 'soren'], 'full', 'medium_two_shot', { lira: { looks: 'soren', keys: [{ at: 500, pose: 'bestowKneel', dur: 800 }] }, soren: { looks: 'lira', keys: [{ at: 1600, expression: 'shock', dur: 300 }] } }, { ambience: 'silence', score: null, cues: [{ at: 1700, sfx: 'heartbeat' }, { at: 3000, sfx: 'heartbeat' }] }),
  ...e6.pages(`
    +16.4 Lira warm/bestowKneel >soren @bust | Dinala po namin ang kalahati ninyo. Nadurog lang po nang kaunti. | We brought your half. It got a little crushed, that is all. | She is a prisoner, in chains, apologizing for the bread.
    +16.5 Soren cold/idle_breathe >lira @face | ...Matulog ka na. | ...Go to sleep. | He cannot say it any louder.`),
  e6.now('lira', { at: [560, 60], props: ['noRibbon', 'cuffs'], pose: 'heels', face: 'closed' }),
  e6.act(6200, 'soren', 'full', 'medium_two_shot', { soren: { props: ['bread'], turn: -0.5, keys: [{ at: 300, to: [860, 0], pose: 'walk_stride', move: 'walk', dur: 1300, ease: 'linear' }, { at: 1900, pose: 'reachLow', dur: 700 }, { at: 3100, pose: 'clutch', expression: 'sad', dur: 700 }, { at: 4700, expression: 'closed', dur: 700 }] } }, { alone: true, score: 'farewell', cues: [{ at: 700, sfx: 'step', gain: 0.4 }, { at: 3300, sfx: 'lullaby', gain: 0.5 }] }),
]);

/** Episode 6. What a proud man does the morning after. */
export const angTarangkahan = e6.scene({
  id: 'ang-tarangkahan', title: { tl: 'Ang Tarangkahan', en: 'The Gate' }, backdrop: { id: 'bantay_bato_plaza_storm' }, ambience: 'storm', ambient: ['ash'], light: { rim: '#ffb070', side: 1, brightness: 0.95 }, score: 'ash', cold: true,
  stand: { alab: { at: [860, 0], props: ['hilt'], face: 'sad' }, guard: { at: [440, 40], face: 'neutral', looks: 'alab' }, miner: { at: [1240, 60], face: 'sad' }, minerB: { at: [1420, 20], face: 'pain' } },
}, [
  ...e6.pages(`
    +26.1 Kawal cold/idle_breathe >alab @two | Opisyal Alab! Utos ng plota: ikulong ang lahat ng minero, pati mga bata. Bakit hindi pa nakasara ang tarangkahan? | Officer Alab! Orders from the fleet: lock in every miner, children too. Why is the gate still open? | By the book.
    +26.2 Alab sad/clutch >guard @bust | Alam mo ba kung sino ang matandang tinawag kong lumpo kahapon? | Do you know who that old man was, the one I called a cripple yesterday? | He is holding the hilt of a sword that is not there any more.
    +26.3 Alab sad/idle_breathe >guard @face | Ang Leon ng Apoy-Bayan. Yumuko siya sa akin. Ibinigay niya ang lahat ng pilak niya, para sa buhay ng isang batang Walang-Ningas. | The Lion of Apoy-Bayan. He bowed his head to me. He gave me all the silver he had, for the life of one Flameless boy. | He has not slept.
    +26.4 Kawal shock/idle_breathe >alab @over | Pero Opisyal, ang mga utos po... | But sir, the orders... | Quieter.
    +26.5 Alab shout/command >guard @low !fire | Buksan ang tarangkahan! Palabasin silang lahat sa daang-gubat. Ako ang mananagot kay Emperador! | Open the gate! Let them all out by the forest road. I will answer to the Emperor for it! | The first order he has ever given that cost him something.`),
  e6.act(5000, ['alab', 'miner', 'minerB', 'guard'], 'wide', 'wide_establishing', { alab: { looks: 'miner', keys: [{ at: 2600, pose: 'bow_down', expression: 'closed', dur: 900 }] }, guard: { looks: 'alab' }, miner: { turn: 0.8, keys: [{ at: 500, to: [2100, 120], pose: 'walk_stride', move: 'walk', dur: 4200, ease: 'linear' }], leaves: true }, minerB: { turn: 0.8, keys: [{ at: 300, to: [2300, 60], pose: 'walk_stride', move: 'walk', dur: 4300, ease: 'linear' }], leaves: true } }, { score: 'rise', cues: [{ at: 200, sfx: 'door' }, { at: 900, sfx: 'step', gain: 0.5 }, { at: 1900, sfx: 'step', gain: 0.5 }, { at: 2900, sfx: 'step', gain: 0.5 }] }),
]);

/** Episode 6. Two people who do not know how to do this yet. */
export const tatlongParte = e6.scene({
  id: 'tatlong-parte', title: { tl: 'Tatlong Parte', en: 'Three Portions' }, backdrop: { id: 'northern_pine_campfire', peace: true }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: COAL, side: 1, brightness: 0.95 }, score: 'hearth', view: -8, cold: true,
  stand: { kaelen: { at: [620, 20], props: ['bagaBack', 'brand', 'wristRibbon', 'hiltRing', 'bread'], pose: 'heels', face: 'sad' }, tala: { at: [1060, 40], props: ['uncloaked'], pose: 'heels', face: 'neutral' } },
}, [
  e6.act(4800, ['kaelen', 'tala'], 'full', 'wide_establishing', { kaelen: { turn: 0.5, keys: [{ at: 700, pose: 'bestowKneel', dur: 700 }, { at: 2600, expression: 'shock', dur: 400 }, { at: 3500, pose: 'heels', expression: 'sad', dur: 600 }] }, tala: { looks: 'kaelen' } }, { cues: [{ at: 300, sfx: 'crackle', gain: 0.5 }] }),
  ...e6.pages(`
    +56.1 Kaelen sad/heels >tala @bust | ...Tatlo ang hinati ko. | ...I cut three portions. | He is looking at the one that nobody is going to eat.
    +56.2 Tala sad/heels >kaelen @two | Itabi mo ang isa para kay Lira. Kapag nakita natin siya, gutom na gutom iyon. | Then keep one for Lira. She'll be starving, by the time we find her. | It is the right thing to say, and she knows it only after she has said it.
    +56.3 Kaelen warm/heels >tala @over | ...Sunog ang isda mo, Kamahalan. | ...You burned the fish, Your Highness. | It is a very small joke. It is the first one.
    +56.4 Tala smirk/heels >kaelen @bust | Master ako ng apoy, panday. Hindi ng kusina. | I am a master of fire, smith. Not of kitchens. | With enormous dignity.
    +56.5 Tala cold/heels >kaelen @two | Ang singsing na iyan, Kaelen. Makikilala iyan ng bawat heneral sa Alapaap. | That ring, Kaelen. Every general in Alapaap would know it on sight. | She has been putting this off all evening.
    +56.6 Kaelen angry/heels >tala @low | Hindi ko ito itatago. Ito na lang ang natira sa kanya. | I will not hide it. It is all that is left of him. | His hand has closed over the hilt.
    +56.7 Tala warm/heels >kaelen @bust | Hindi mo kailangang itago. Ipaloob mo lang ang ukit. Karaniwang ginto lang iyan sa mata ng iba, hanggang sa araw na gusto mo nang malaman nila. | You don't have to. Only turn the seal inward. To anyone else it's just a band of gold, until the day you want them to know. | She shows him with her own signet: one small turn.
    +56.8 Kaelen warm/heels >tala @face | ...Hanggang sa araw na iyon. | ...Until that day. | A click of gold. The lion goes to sleep.`),
]);

/** Episode 3. A song in the dark. It is the last time he will be able to sing it. */
export const awitSaDilim = e3.scene({
  id: 'awit-sa-dilim', title: { tl: 'Awit sa Dilim', en: 'A Song in the Dark' }, backdrop: { id: 'basalt_quartz_mines' }, ambience: 'cavern', ambient: ['motes'], light: { rim: '#ffa04a', side: 1, brightness: 0.9 }, score: 'reading', env: 'cavern', cold: true,
  stand: { kaelen: { at: [560, 20], props: ['bagaBack', 'torch'], face: 'neutral' }, lira: { at: [380, 60], face: 'sad' } },
}, [
  e3.act(6200, ['kaelen', 'lira'], 'wide', 'wide_establishing', { kaelen: { turn: 0.8, keys: [{ at: 100, to: [980, 20], pose: 'walk_stride', move: 'walk', dur: 4600, ease: 'linear' }, { at: 5000, turn: -0.4, dur: 500 }] }, lira: { turn: 0.8, keys: [{ at: 100, to: [700, 60], pose: 'walk_stride', move: 'walk', dur: 3900, ease: 'linear' }, { at: 4300, pose: 'clutch', dur: 500 }] } }, { cues: [{ at: 500, sfx: 'step', gain: 0.4 }, { at: 1500, sfx: 'step', gain: 0.4 }, { at: 2300, sfx: 'drip' }, { at: 2900, sfx: 'step', gain: 0.4 }, { at: 3800, sfx: 'step', gain: 0.4 }] }),
  ...e3.pages(`
    +11.1 Lira sad/clutch >kaelen @two | Kuya... kapag natatakot ka po, ano'ng ginagawa mo? | Brother... when you are scared, what do you do? | She has stopped walking. She did not mean to.
    +11.2 Kaelen neutral/idle_breathe >lira @bust | Nagbibilang. Hanggang apat. Turo ni Ama. | I count. Up to four. Father taught me. | As if it were a trick of the trade.
    +11.3 Kaelen warm/idle_breathe >lira @two | Isa, hinga. Dalawa, pigil. Tatlo, buga. Apat... nandito ka pa rin. | One, breathe in. Two, hold it. Three, let it go. Four... you are still here. | He does it with her, all four.
    +11.4 Lira neutral/idle_breathe >kaelen @face | Isa... dalawa... tatlo... apat. | One... two... three... four. | On four, her shoulders come down.
    +11.5 Lira warm/idle_breathe >kaelen @bust | ...Nandito pa rin po ako. | ...I am still here. | A little surprised.`),
  e3.act(5600, ['lira', 'kaelen'], 'waist', 'medium_two_shot', { lira: { looks: 'kaelen', keys: [{ at: 400, expression: 'closed', dur: 600 }] }, kaelen: { looks: 'lira', keys: [{ at: 2200, expression: 'shock', dur: 500 }, { at: 4200, expression: 'sad', dur: 700 }] } }, { alone: true, ambience: 'silence', score: 'hearth', cues: [{ at: 500, sfx: 'choir', gain: 0.5, vfx: { type: 'choir', at: 'lira.chest', dur: 5000, amount: 0.45 } }] }),
  ...e3.pages(`
    +11.6 Kaelen sad/idle_breathe >lira @bust | Saan mo natutunan ang himig na iyan? | Where did you learn that tune? | Very quietly.
    +11.7 Lira warm/idle_breathe >kaelen @two | Sa inyo po. Noong nilalagnat ako. Inulit-ulit ninyo buong gabi, kahit paos na kayo. | From you. When I had the fever. You sang it over and over, all night, even when your voice was gone. | She thought he knew.
    +11.8 Kaelen sad/clutch @face | Sa ina ko iyan. Hindi ko maalala ang mukha niya... pero ang awit niya, hindi nawala kahit kailan. | It was my mother's. I can't remember her face... but her song, that never left me. | He has never told anyone.
    +11.9 Lira sad/idle_breathe >kaelen @bust | Mabuti pa po kayo, may naiwan. Ako po... pinulot lang ako. | At least you have something. Me... I was only found. | She says it lightly. She has practised saying it lightly.
    +11.10 Kaelen warm/reach >lira @two | Hindi ka pinulot, Lira. Dumating ka. Magkaiba iyon. | You weren't found, Lira. You came to us. There is a difference. | He crouches so that she has to look at him.
    +11.11 Kaelen warm/offer >lira @over | At kapag nakalimutan ko man ang awit na iyan balang araw, ikaw ang magpaalala sa akin. Ha? | And if I ever forget that song, one day, you remind me. All right? | A joke. He holds out his hand.
    +11.12 Lira warm/reach >kaelen @bust | Opo. Pangako po. | I will. I promise. | She takes it. She means it more than he does.`),
  e3.act(4600, ['kaelen', 'lira'], 'wide', 'low_angle_hero', { kaelen: { turn: 0.8, keys: [{ at: 500, to: [1380, 20], pose: 'walk_stride', move: 'walk', dur: 4000, ease: 'linear' }] }, lira: { turn: 0.8, keys: [{ at: 500, to: [1180, 60], pose: 'walk_stride', move: 'walk', dur: 4000, ease: 'linear' }] } }, { cues: [{ at: 900, sfx: 'step', gain: 0.4 }, { at: 1900, sfx: 'step', gain: 0.4 }, { at: 2900, sfx: 'step', gain: 0.4 }, { at: 3700, sfx: 'rumble', gain: 0.3 }] }),
]);

/** Episode 3. What an old smith keeps under the floor. */
export const angLumangBaluti = e3.scene({
  id: 'ang-lumang-baluti', title: { tl: 'Ang Lumang Baluti', en: 'The Old Armor' }, backdrop: { id: 'black_cinder_forge' }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 0.86 }, score: 'ash', env: 'forge', cold: true,
  stand: { daki: { at: [760, 40], face: 'sad' } },
}, [
  e3.act(5200, 'daki', 'full', 'wide_establishing', { daki: { keys: [{ at: 300, to: [980, 40], pose: 'walk_stride', move: 'walk', dur: 1700, ease: 'linear' }, { at: 2400, pose: 'crouch', dur: 800 }, { at: 3800, pose: 'reachLow', dur: 700 }] } }, { cues: [{ at: 800, sfx: 'step', gain: 0.5 }, { at: 1600, sfx: 'step', gain: 0.5 }, { at: 3300, sfx: 'door', gain: 0.6 }, { at: 4400, sfx: 'chain', gain: 0.4 }] }),
  ...e3.pages(`
    +12.1 Daki warm/crouch @bust | Labinlimang taon, kaibigan. Akala ko, dito ka na kakalawangin. | Fifteen years, old friend. I thought you would rust down here. | To something under the floorboards. The light on his face is gold.`),
  e3.act(4600, 'daki', 'waist', 'low_angle_hero', { daki: { props: ['general'], pose: 'idle_breathe', expression: 'cold', keys: [{ at: 1700, pose: 'clutch', expression: 'pain', dur: 300 }, { at: 3500, expression: 'cold', dur: 500 }] } }, { cues: [{ at: 200, sfx: 'whoosh', gain: 0.5, vfx: { type: 'aura', at: 'daki.feet', dur: 4200, amount: 0.5, color: '255,206,110' } }, { at: 1700, sfx: 'heartbeat' }, { at: 2700, sfx: 'heartbeat' }] }),
  e3.now('daki', { at: [980, 40], props: ['general'], face: 'cold' }),
  ...e3.pages(`
    +12.2 Daki pain/clutch @bust | Isang laban na lang. Isa lang... pagkatapos, puwede na tayong magpahinga. | One more fight. Only one... and then you and I can rest. | He is talking to his own lungs.
    +12.3 Daki warm/idle_breathe @face | Naiwan ng bata ang tasa niya sa mesa. ...Mamaya ko na huhugasan. | The boy left his cup on the table. ...I'll wash it later. | He knows there will be no later. He leaves it exactly where it is.`),
  e3.act(4200, 'daki', 'wide', 'wide_establishing', { daki: { turn: 0.8, leaves: true, keys: [{ at: 300, to: [1980, 40], pose: 'walk_stride', move: 'walk', dur: 3800, ease: 'linear' }] } }, { cues: [{ at: 600, sfx: 'step', gain: 0.7 }, { at: 1500, sfx: 'step', gain: 0.7 }, { at: 2400, sfx: 'step', gain: 0.7 }, { at: 3500, sfx: 'rumble', gain: 0.3 }] }),
]);

/** Episode 3. The hunter at the edge of the hole. */
export const saGilidNgHukay = e3.scene({
  id: 'sa-gilid-ng-hukay', title: { tl: 'Sa Gilid ng Hukay', en: 'At the Edge of the Hole' }, backdrop: { id: 'basalt_quartz_mines' }, ambience: 'cavern', ambient: ['motes'], light: { rim: PALE, side: -1, brightness: 0.88 }, grade: 'cold', score: 'pale', env: 'cavern', cold: true,
  stand: { soren: { at: [700, 0], face: 'cold' }, hound: { at: [1160, 60], face: 'cold', looks: 'soren' } },
}, [
  e3.act(4600, ['soren', 'hound'], 'wide', 'high_angle_overlook', { soren: { turn: -0.6, keys: [{ at: 900, pose: 'crouch', dur: 700 }] }, hound: { looks: 'soren' } }, { cues: [{ at: 300, sfx: 'drip' }, { at: 1300, sfx: 'chain', gain: 0.5 }] }),
  ...e3.pages(`
    +13.1 Tauhan neutral/idle_breathe >soren @two | Nakatali na po ang mga lubid, Tenyente. Bababa na po ba tayo? | The ropes are tied, Lieutenant. Shall we go down? | He has asked twice already.
    +13.2 Soren cold/idle_breathe @bust | ...May umaawit kanina. Narinig mo ba? | ...Someone was singing, before. Did you hear it? | He has not taken his eyes off the dark.
    +13.3 Tauhan shock/idle_breathe >soren @over | Wala po akong narinig, Tenyente. | I heard nothing, sir. | Carefully. Men have been reported for less.
    +13.4 Soren sad/touch @face | Kilala ko ang himig na iyon. Bakit ko alam ang susunod na nota? | I know that tune. Why do I know which note comes next? | Under his breath. He nearly hums it.
    +13.5 Tauhan neutral/idle_breathe >soren @two | Nanginginig po ang kamay ninyo. | Your hand is shaking, sir. | He wishes at once he had not said it.
    +13.6 Soren cold/idle_breathe >hound @low | Malamig dito. Iyon lang. ...Ibaba ang mga lubid. | It is cold down here. That is all. ...Lower the ropes. | The fist closes. It stops shaking.`),
]);

/** Episode 4. One sweet, three people, and a door nobody comes back from the same. */
export const isangKendi = e4.scene({
  id: 'isang-kendi', title: { tl: 'Isang Kendi', en: 'One Sweet' }, backdrop: { id: 'eclipse_shrine_hall' }, ambience: 'shrine', ambient: ['motes'], light: { rim: '#b79cff', side: 1, brightness: 0.92 }, score: 'reading', env: 'cavern', cold: true,
  stand: { kaelen: { at: [480, 0], props: BACK, face: 'cold' }, lira: { at: [760, 60], face: 'sad' }, tala: { at: [1080, 20], props: ['chakram'], face: 'cold' } },
}, [
  e4.act(4400, ['kaelen', 'lira', 'tala'], 'wide', 'wide_establishing', { kaelen: { turn: -0.7, keys: [{ at: 900, pose: 'touch', dur: 700 }] }, lira: { looks: 'kaelen' }, tala: { looks: 'kaelen' } }, { cues: [{ at: 600, sfx: 'heartbeat' }, { at: 2200, sfx: 'heartbeat' }, { at: 1000, sfx: 'choir', gain: 0.3 }] }),
  ...e4.pages(`
    +2.1 Kaelen cold/idle_breathe >lira @two | Pagpasok natin diyan, huwag kang lalayo sa akin. Kapag sinabi kong takbo, tatakbo ka. Hindi ka lilingon. | Once we go in there, stay close to me. If I say run, you run. You don't look back. | He sounds exactly like Daki. He hears it himself.
    +2.2 Lira angry/clutch >kaelen @bust | Sinabi rin po iyan ni Tandang Daki. Lumingon din naman kayo. | Tandang Daki said that too. And you looked back. | It is true, so he has no answer.
    +2.3 Tala smirk/idle_breathe >kaelen @over | Talo ka roon, panday. | She has you there, smith. | The corner of her mouth.`),
  e4.act(4600, ['lira', 'kaelen', 'tala'], 'full', 'medium_two_shot', { lira: { looks: 'tala', keys: [{ at: 500, pose: 'reachLow', dur: 500 }, { at: 1700, pose: 'offer', expression: 'warm', dur: 600 }] }, kaelen: { looks: 'lira' }, tala: { looks: 'lira' } }, { cues: [{ at: 1000, sfx: 'click', gain: 0.4 }, { at: 1900, sfx: 'glint', gain: 0.3 }] }),
  ...e4.pages(`
    +2.4 Lira warm/offer >tala @two | Isa na lang po ang kendi ko. Luya't pulot. Para po sa mga pasyenteng ayaw uminom ng gamot. | I have one sweet left. Ginger and honey. It's for patients who won't take their medicine. | She is already breaking it on the hilt of a little knife.
    +2.5 Tala shock/idle_breathe >lira @bust | Sa iyo na iyan. Hindi ako bata. | Keep it. I'm not a child. | Too fast.
    +2.6 Lira warm/offer >tala @face | Hindi po ito para sa bata. Para po ito sa natatakot. | It isn't for children. It's for people who are scared. | Without any unkindness at all.
    +2.7 Tala sad/reach >lira @over | ...Sige. Isang piraso. | ...All right. One piece. | She takes off a glove to do it.
    +2.8 Kaelen warm/idle_breathe >tala @bust | Ganoon siya. Hindi ka mananalo riyan. | That's how she is. You'll never win. | He has the other piece in his cheek.
    +2.9 Tala warm/idle_breathe >lira @two | Matamis. Tapos biglang maanghang. | Sweet. And then, all at once, it burns. | She was not ready for that.
    +2.10 Lira warm/idle_breathe >tala @bust | Parang kayo po, Binibini. | Like you, miss. | Perfectly sincere.
    +2.11 Kaelen warm/idle_breathe @two | Tara. Sabay-sabay tayong papasok... at sabay-sabay ring lalabas. | Come on. We go in together... and we come out together. | He believes it. That is the terrible part.`),
  e4.act(4200, ['kaelen', 'lira', 'tala'], 'wide', 'low_angle_hero', { kaelen: { turn: 0.7, keys: [{ at: 300, to: [760, 0], pose: 'walk_stride', move: 'walk', dur: 3600, ease: 'linear' }] }, lira: { turn: 0.7, keys: [{ at: 300, to: [1040, 60], pose: 'walk_stride', move: 'walk', dur: 3600, ease: 'linear' }] }, tala: { turn: 0.7, keys: [{ at: 300, to: [1360, 20], pose: 'walk_stride', move: 'walk', dur: 3600, ease: 'linear' }] } }, { cues: [{ at: 700, sfx: 'step', gain: 0.5 }, { at: 1700, sfx: 'step', gain: 0.5 }, { at: 2700, sfx: 'step', gain: 0.5 }, { at: 3300, sfx: 'rumble', gain: 0.4 }] }),
]);

/** Episode 5. What he is thinking of, with the mountain on his shoulders. */
const e5 = teller('a1e5', {}, CAST1);
export const bukasAngPinto = e5.scene({
  id: 'bukas-ang-pinto', title: { tl: 'Bukas ang Pinto', en: 'The Open Door' }, card: { tl: 'Sampung Taon na ang Nakalipas', en: 'Ten Years Ago', baybayin: 'ᜉᜒᜈ᜔ᜆᜓ' }, backdrop: { id: 'black_cinder_forge' }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: '#ffcf8a', side: 1, brightness: 1.04 }, score: 'hearth', env: 'forge', cold: true,
  stand: { daki: { at: [1010, 30], face: 'neutral' }, kaelenKid: { at: [560, 40], scale: 0.84, face: 'sad', props: ['bread'] } },
}, [
  e5.act(5200, ['daki', 'kaelenKid'], 'wide', 'wide_establishing', { daki: { looks: 'kaelenKid', keys: [{ at: 1600, pose: 'offer', dur: 700 }, { at: 3800, pose: 'idle_breathe', expression: 'sad', dur: 700 }] }, kaelenKid: { turn: -0.7 } }, { cues: [{ at: 300, sfx: 'crackle', gain: 0.5 }, { at: 2600, sfx: 'crackle', gain: 0.4 }] }),
  ...e5.pages(`
    +7.1 Daki warm/idle_breathe >kaelenKid @two | Kumain ka na, anak. Sunog nang kaunti ang kanin, pero kanin pa rin iyan. | Eat something, son. The rice is a little burnt, but it's still rice. | A soldier, trying to be a mother. He has no idea how.
    +7.2 BatangKaelen sad/clutch >daki @bust | Hindi pa po umuuwi si Soren. | Soren hasn't come home yet. | He has not moved from the door since yesterday.
    +7.3 Daki sad/idle_breathe @face | ... | ... | There is an answer to that. He looks at the boy, and does not give it.`),
  e5.act(5000, ['kaelenKid', 'daki'], 'full', 'medium_two_shot', { kaelenKid: { looks: [200, 0], keys: [{ at: 500, pose: 'offer', dur: 700 }, { at: 2000, pose: 'reachLow', dur: 900 }, { at: 3900, pose: 'idle_breathe', dur: 600 }] }, daki: { looks: 'kaelenKid', keys: [{ at: 2600, expression: 'shock', dur: 400 }] } }, { alone: true, cues: [{ at: 700, sfx: 'glint', gain: 0.25 }, { at: 2700, sfx: 'click', gain: 0.3 }] }),
  e5.now('kaelenKid', { at: [560, 40], scale: 0.84, face: 'sad', props: [] }),
  ...e5.pages(`
    +7.4 BatangKaelen neutral/idle_breathe >daki @two | Sa kanya po ang kalahati. Dito ko po iiwan, sa tabi ng pinto. Para makita niya agad. | Half of it is his. I'll leave it here, by the door. So he sees it first thing. | He puts it down as though it were asleep.
    +7.5 BatangKaelen sad/clutch >daki @bust | Isasara n'yo na po ba? Gabi na po. | Are you going to close it now? It's night. | Every other grown-up would.
    +7.6 Daki warm/idle_breathe >kaelenKid @face | ...Hindi. Iwan nating bukas. | ...No. Let's leave it open. | The general who sealed a hundred gates.
    +7.7 BatangKaelen shock/idle_breathe >daki @over | Kahit malamig po? | Even if it's cold? | Hardly daring.
    +7.8 Daki warm/idle_breathe >kaelenKid @two | Panday tayo. May apoy tayo. Ang lamig, kayang tiisin. Ang walang mauwian, hindi. | We're smiths. We have a fire. Cold, a person can bear. Having nowhere to come home to, no. | A thing he has never said aloud before.
    +7.9 BatangKaelen warm/idle_breathe >daki @bust | Hanggang kailan po natin iiwang bukas? | How long will we leave it open? | Now he only needs the number.
    +7.10 Daki warm/idle_breathe >kaelenKid @face | Hanggang sa may umuwi. | Until somebody comes home. | An order. The last one he will ever give himself.`),
  e5.act(4800, ['kaelenKid', 'daki'], 'full', 'medium_two_shot', { kaelenKid: { looks: 'daki', keys: [{ at: 400, to: [760, 90], pose: 'walk_stride', move: 'walk', dur: 1300 }, { at: 2100, pose: 'reach', dur: 600 }] }, daki: { looks: 'kaelenKid', keys: [{ at: 1500, pose: 'heels', dur: 700 }, { at: 2500, expression: 'shock', dur: 400 }, { at: 3700, expression: 'closed', dur: 600 }] } }, { alone: true, ambience: 'silence', cues: [{ at: 900, sfx: 'step', gain: 0.3 }, { at: 2600, sfx: 'heartbeat' }] }),
  e5.now('kaelenKid', { at: [760, 90], scale: 0.84, face: 'warm', props: [] }), e5.now('daki', { at: [1010, 30], pose: 'heels', face: 'warm' }),
  ...e5.pages(`
    +7.11 BatangKaelen warm/reach >daki @two | Ama... kung ako po ang mawala, iiwan n'yo rin po bang bukas? | Father... if I were the one who got lost, would you leave it open for me too? | Very small. It is the real question, and it has been there since yesterday.
    +7.12 Daki warm/heels >kaelenKid @face | Tatanggalin ko pa ang pinto, anak. ...Kain na. Lumalamig na ang sunog na kanin. | I would take the door off its hinges, son. ...Now eat. The burnt rice is getting cold. | His voice nearly holds.`),
  e5.act(6200, ['kaelenKid', 'daki'], 'wide', 'wide_establishing', { kaelenKid: { looks: 'daki' }, daki: { looks: [200, 0], keys: [{ at: 1800, expression: 'warm', dur: 700 }] } }, { cues: [{ at: 600, sfx: 'choir', gain: 0.35 }, { at: 2500, sfx: 'crackle', gain: 0.4 }] }),
]);
