import type { PropId } from '../../types/episode';
import { teller } from '../tell';
import { CAST2 } from './cast';
import { GOLD, MOON } from './kit';

/**
 * ARC 2, THE QUIET SCENES
 * Who these people are when nobody is watching the arena, and why Kaelen goes
 * north when his sister is in the west.
 */
const K: PropId[] = ['notes', 'bagaBack', 'hiltRing']; const T: PropId[] = ['chakram']; const Z: PropId[] = ['bowBack']; const M: PropId[] = ['tide'];
const COAL = '#ff9a4a';

/** Episode 9. One smith to another. */
const e9 = teller('a2e9', {}, CAST2);
export const dalawangPanday = e9.scene({
  id: 'dalawang-panday', title: { tl: 'Dalawang Panday', en: 'Two Smiths' }, backdrop: { id: 'purge_catacombs' }, ambience: 'cavern', ambient: ['motes'], light: { rim: GOLD, side: 1, brightness: 0.95 }, score: 'reading', env: 'cavern', cold: true,
  stand: { kaelen: { at: [560, 20], props: K, face: 'neutral' }, champion: { at: [1500, 40], face: 'pain' } },
}, [
  e9.act(4400, ['champion', 'kaelen'], 'wide', 'wide_establishing', { champion: { looks: 'kaelen', keys: [{ at: 200, to: [1010, 30], pose: 'walk_stride', move: 'walk', dur: 2900, ease: 'linear' }] }, kaelen: { looks: 'champion', keys: [{ at: 700, pose: 'stance_low_guard', expression: 'cold', dur: 400 }] } }, { cues: [{ at: 600, sfx: 'step' }, { at: 1500, sfx: 'step' }, { at: 2400, sfx: 'step' }] }),
  ...e9.pages(`
    +38.1 Vulkan warm/idle_breathe >kaelen @two | Ibaba mo 'yan, bata. Pagod na ako. Isa lang ang tanong ko: sino'ng nagturo sa 'yo? | Put that down, boy. I'm tired. I have just one question: who taught you? | A very big man, very gently.
    +38.2 Kaelen neutral/idle_breathe >champion @bust | Isang matandang panday sa Bantay-Bato. Laging sunog ang sinaing niya. | An old smith in Bantay-Bato. He always burned the rice. | It is the truth. It is even the whole truth.
    +38.3 Vulkan warm/idle_breathe >kaelen @over | Hah. Ganyan din pumukpok ang heneral namin noon. Sabi niya, kapag nagmamadali ka, bakal ang nagbabayad. | Hah. Our old general used to strike like that. He'd say: hurry, and it's the steel that pays. | He has recognized it. He is letting him know, without saying so.
    +38.4 Vulkan sad/clutch >kaelen @two | Mag-ingat ka sa prinsipe. Isang buwan na siyang hindi natutulog. Naririnig ko siya sa gabi... may kausap siya, pero mag-isa lang siya sa kuwarto. | Be careful of the prince. He hasn't slept in a month. I hear him at night... he's talking to someone. But he's alone in the room. | Glancing over his shoulder.
    +38.5 Kaelen cold/idle_breathe >champion @bust | Bakit mo sinasabi sa akin 'yan? | Why are you telling me this? | Fair question.
    +38.6 Vulkan sad/idle_breathe >kaelen @face | Kasi mabait siyang bata noon. At wala nang ibang nagtatanong kung ano'ng nangyari sa kanya. | Because he used to be a kind boy. And nobody else is asking what happened to him. | He picks up his broken maul and goes.`),
]);

/** Episode 10. Stitches, and a silver comb. */
const e10 = teller('a2e10', {}, CAST2);
export const angSuklay = e10.scene({
  id: 'kapares-na-suklay', title: { tl: 'Ang Kapares na Suklay', en: 'The Other Comb' }, backdrop: { id: 'tala_forge_quarters', night: true }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 0.95 }, score: 'hearth', env: 'forge', cold: true,
  stand: { zephyr: { at: [960, 30], props: Z, pose: 'heels', face: 'pain' }, kaelen: { at: [720, 40], props: K, pose: 'heels', face: 'neutral', looks: 'zephyr' } },
}, [
  ...e10.pages(`
    +126.1 Zephyr pain/heels >kaelen @two | Aray! Dahan-dahan naman! Tao 'yan, hindi bakal! | Ow! Go easy! That's a person, not a piece of iron! | He faced twenty blades without a sound.
    +126.2 Kaelen smirk/heels >zephyr @bust | Mas madali ngang tahiin ang bakal. Hindi gumagalaw. | Iron is easier to stitch. It doesn't squirm. | He does not look up from the needle.
    +126.3 Zephyr sad/heels >kaelen @two | ...Anim na taon lang siya noong gabing 'yon. Si Amihan-Liit. Takot siya sa kulog, kaya sa kama ko siya natutulog kapag may bagyo. | ...She was only six, that night. Amihan-Liit. She was scared of thunder, so she slept in my bed whenever it stormed. | The joke has run out. This is what was under it.
    +126.4 Kaelen neutral/heels >zephyr @over | Ano'ng nangyari? | What happened? | He keeps sewing, so that it will be easier to say.
    +126.5 Zephyr sad/clutch >kaelen @face | May bagyo no'n. Nagtago siya sa ilalim ng kama ko, naghihintay sa 'kin. Sa bintana ako dumaan. Inisip ko, babalikan ko siya. | There was a storm. She was under my bed, waiting for me. I went out by the window. I thought: I'll come back for her. | Twelve years, and he is still on the windowsill.
    +126.6 Zephyr warm/offer >kaelen @bust | Dalawa ang suklay na 'to. Magkapares. Nasa kanya ang isa. Kapag nakita ko siya, ito ang ipapakita ko, para makilala niya ako. | There are two of these combs. A pair. She has the other one. When I find her, I'll show her this, so she'll know it's me. | A little silver comb. It has lived in his boot since he was six.
    +126.7 Kaelen sad/idle_breathe >zephyr @two | Ako naman, bumitaw ako sa kamay ng kaibigan ko. | I let go of my friend's hand. | It is the only thing he has to give back.
    +126.8 Zephyr warm/heels >kaelen @face | ...Ang galing nating dalawa, 'no? | ...What a pair we are, huh? | It's half a laugh. It is enough.`),
]);

/** Episode 10. The night before she has to fight him. */
export const sandalingMalinaw = e10.scene({
  id: 'sandaling-malinaw', title: { tl: 'Isang Sandaling Malinaw', en: 'One Clear Minute' }, backdrop: { id: 'tala_forge_quarters', night: true }, ambience: 'silence', ambient: ['motes'], light: { rim: MOON, side: -1, brightness: 0.86 }, grade: 'cold', score: 'dread', cold: true,
  stand: { dayaw: { at: [1040, 20], face: 'pain' }, tala: { at: [200, 40], props: ['uncloaked'], face: 'sad', looks: 'dayaw' } },
}, [
  e10.act(4400, ['tala', 'dayaw'], 'wide', 'wide_establishing', { tala: { looks: 'dayaw', keys: [{ at: 300, to: [640, 30], pose: 'walk_stride', move: 'walk', dur: 2300, ease: 'linear' }] }, dayaw: { turn: 0.7, keys: [{ at: 1200, pose: 'clutch', dur: 500 }] } }, { cues: [{ at: 700, sfx: 'step', gain: 0.5 }, { at: 1600, sfx: 'step', gain: 0.5 }, { at: 1300, sfx: 'heartbeat' }] }),
  ...e10.pages(`
    +126.21 Tala sad/idle_breathe >dayaw @two | Kuya? Gising ka pa? | Brother? Are you still awake? | From the doorway. She used to do this when she was five.
    +126.22 Dayaw cold/clutch >tala @bust | Umalis ka, Tala. Hindi ako... hindi ako 'to kapag gabi. | Go away, Tala. I'm not... I'm not myself at night. | It is his own voice. It is coming from a long way down.
    +126.23 Tala sad/reach >dayaw @over | Naaalala mo 'yong unang beses na sinunog ko 'yong kurtina ni Ama? Sinabi mong ikaw ang may gawa. | Do you remember the first time I burned Father's curtains? You told him it was you. | She is throwing him a rope.
    +126.24 Dayaw warm/clutch >tala @face | ...Tatlong araw akong walang hapunan. | ...I got no supper for three days. | There he is.
    +126.25 Tala warm/idle_breathe >dayaw @two | Dinalhan kita ng mangga. Sa bintana. | I brought you mangoes. Through the window. | Her eyes are full.
    +126.26 Dayaw pain/clutch >tala @bust | Tala... makinig ka. Bukas, kapag tinamaan na kita... huwag mo akong hintaying huminto. Hindi ko na kayang huminto. | Tala... listen to me. Tomorrow, when I start hitting you... don't wait for me to stop. I can't stop any more. | Every word is pushed out past something that does not want it said.`),
  e10.act(3800, ['dayaw', 'tala'], 'full', 'dutch_combat', { dayaw: { looks: 'tala', keys: [{ at: 600, pose: 'recoil', expression: 'pain', dur: 200 }, { at: 1700, pose: 'loom', expression: 'cold', dur: 500 }] }, tala: { looks: 'dayaw', keys: [{ at: 1900, pose: 'recoil', expression: 'shock', dur: 300 }] } }, { rot: 4, cues: [{ at: 600, sfx: ['sting', 'heartbeat'], vfx: { type: 'aura', at: 'dayaw.chest', dur: 2800, amount: 0.8, color: '110,190,50' } }] }),
  ...e10.pages(`+126.27 Dayaw cold/loom >tala @low !rot | Lumabas ka sa kuwarto ko. | Get out of my room. | And there he isn't.`),
]);

/** Episode 11. The choice nobody had shown him making. */
const e11 = teller('a2e11', {}, CAST2);
export const dalawampungAraw = e11.scene({
  id: 'dalawampung-araw', title: { tl: 'Dalawampung Araw', en: 'Twenty Days' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'sky', ambient: ['motes'], light: { rim: '#ffb070', side: 1, brightness: 1 }, score: 'reading', cold: true, wind: 0.0016, view: 6,
  stand: { mayari: { at: [1120, 40], props: M, face: 'sad' }, kaelen: { at: [560, 0], props: K, face: 'cold' }, zephyr: { at: [1400, 0], props: Z, face: 'neutral' }, tala: { at: [250, 60], props: T, face: 'sad' } },
}, [
  ...e11.pages(`
    +150.1 Mayari sad/clutch >kaelen @two | Kaelen. Sumagot na ang espiya ko. Umalis na ang barko ni Vane sa Isla ng Kalawang, mas maaga ng isang araw. Dadalhin na nila si Lira sa Lupa-Tibay. | Kaelen. My spy has answered. Vane's ship left the Isle of Rust a day early. They're taking Lira to Lupa-Tibay. | She says it at once, and all of it.
    +150.2 Kaelen angry/point >zephyr @low | Iliko mo ang barko! Kanluran! Ngayon na! | Turn the ship! West! Now! | He is already at the wheel.
    +150.3 Mayari cold/idle_breathe >kaelen @over | At pagdating natin do'n? Balwarte 'yon, Kaelen. Libo-libo ang bantay. Apat lang tayo. | And when we get there? It's a fortress, Kaelen. Thousands of guards. There are four of us. | Not unkind. Somebody has to.
    +150.4 Kaelen shout/idle_breathe >mayari @bust | Kapatid ko 'yon! | That's my sister! | It cracks in the middle.
    +150.5 Mayari sad/idle_breathe >kaelen @two | Alam ko. Kaya pinag-aralan ko ang ritwal nila. Hindi nila gagalawin ang isang Mang-aawit hangga't hindi pula ang buwan. May dalawampung araw pa siya. | I know. That's why I studied their rite. They won't touch a Soul-Singer until the moon turns red. She has twenty days. | She has the page with her. She has read it many times.
    +150.6 Zephyr sad/idle_breathe >kaelen @group | Pumunta ka sa kanya. Hindi kita pipigilan. Matagal na akong naghihintay, sanay na 'ko. | Go to her. I won't stop you. I've been waiting a long time. I'm used to it. | Both hands off the wheel. He means it.`),
  e11.act(5200, 'kaelen', 'waist', 'extreme_closeup', { kaelen: { turn: 0.3, pose: 'clutch', expression: 'pain', keys: [{ at: 2000, expression: 'closed', dur: 700 }, { at: 3900, expression: 'cold', dur: 600 }] } }, { alone: true, ambience: 'silence', score: null, cues: [{ at: 700, sfx: 'heartbeat' }, { at: 1900, sfx: 'heartbeat' }, { at: 3100, sfx: 'heartbeat' }] }),
  ...e11.pages(`
    +150.7 Kaelen cold/idle_breathe >zephyr @two | Kapag sumugod ako ngayon, mamamatay ako sa pinto, at walang magliligtas sa kanya. Kailangan ko ng hukbo. Kailangan ko ang hangin mo. | If I charge in now, I'll die at the door, and there will be nobody left to save her. I need an army. I need your wind. | He hates every word, and every word is true.
    +150.8 Kaelen warm/idle_breathe >zephyr @bust | Labindalawang taon ka nang naghihintay, Zephyr. Kaya ko ang dalawampung araw. Hilaga muna. | You've waited twelve years, Zephyr. I can stand twenty days. North first. | His knuckles are white on the ribbon.
    +150.9 Zephyr sad/bow_down >kaelen @over | ...Hindi ko 'to makakalimutan, kapatid. | ...I won't forget this, brother. | No joke. For once he can't find one.
    +150.10 Tala warm/reach >kaelen @two | Bibilangin natin ang bawat araw. Sabay tayo. | We'll count every single day. Together. | She ties one knot in a cord, and gives him the cord.`),
]);

/** Episode 10. Where Kaelen comes from, when something is too heavy, you hit it. */
export const saPalihan = e10.scene({
  id: 'sa-palihan', title: { tl: 'Sa Palihan', en: 'At the Anvil' }, backdrop: { id: 'tala_forge_quarters', night: true }, ambience: 'forge', ambient: ['embers'], light: { rim: COAL, side: 1, brightness: 0.95 }, score: 'hearth', env: 'forge', cold: true,
  stand: { kaelen: { at: [620, 20], props: K, face: 'neutral' }, tala: { at: [1500, 60], props: ['uncloaked'], face: 'sad' } },
}, [
  e10.act(5200, ['tala', 'kaelen'], 'wide', 'wide_establishing', { tala: { looks: 'kaelen', keys: [{ at: 200, to: [1040, 40], pose: 'walk_stride', move: 'walk', dur: 2600, ease: 'linear' }, { at: 3200, pose: 'clutch', dur: 600 }] }, kaelen: { looks: 'tala', keys: [{ at: 1800, expression: 'sad', dur: 600 }] } }, { cues: [{ at: 700, sfx: 'step', gain: 0.4 }, { at: 1700, sfx: 'step', gain: 0.4 }, { at: 3300, sfx: 'crackle', gain: 0.4 }] }),
  ...e10.pages(`
    +31.1 Kaelen neutral/idle_breathe >tala @two | Hindi ka rin makatulog. | You can't sleep either. | Not a question. He puts another iron in the coals.
    +31.2 Tala sad/clutch >kaelen @bust | Bukas, tatayo ako sa harap ng kapatid ko nang may hawak na talim. Ano ba dapat ang pakiramdam noon? | Tomorrow I'll stand in front of my own brother with a blade in my hand. What is that supposed to feel like? | She has been walking the corridors for an hour.
    +31.3 Kaelen sad/idle_breathe >tala @over | Hindi ko alam. Ginawa ko na iyon kay Soren, at hindi ko pa rin alam. | I don't know. I've done it, with Soren, and I still don't know. | The truth is all he has to give her.
    +31.4 Kaelen warm/offer >tala @two | Halika. Hawakan mo ito. | Come here. Hold this. | He turns the hammer round, handle first.
    +31.5 Tala shock/idle_breathe >kaelen @bust | Hindi ako marunong magpanday. | I don't know how to forge. | A princess has been asked to do many things. Not this one.
    +31.6 Kaelen warm/idle_breathe >tala @face | Hindi ka gagawa ng kahit ano. Sa amin, kapag masyadong mabigat, pinupukpok lang. | You're not making anything. Where I come from, when something is too heavy, we just hit it. | Daki's words, in a boy's mouth.`),
  e10.now('tala', { at: [900, 40], props: ['uncloaked', 'hammer'], face: 'sad' }),
  e10.act(6800, ['tala', 'kaelen'], 'full', 'medium_two_shot', { tala: { looks: 'kaelen', keys: [{ at: 500, pose: 'hammerUp', dur: 600 }, { at: 1300, pose: 'hammerDown', expression: 'angry', dur: 170, ease: 'snap' }, { at: 2300, pose: 'hammerUp', dur: 500 }, { at: 3000, pose: 'hammerDown', dur: 170, ease: 'snap' }, { at: 4000, pose: 'hammerUp', dur: 500 }, { at: 4700, pose: 'hammerDown', expression: 'pain', dur: 170, ease: 'snap' }, { at: 5700, pose: 'clutch', expression: 'sad', dur: 700 }] }, kaelen: { looks: 'tala' } }, { alone: true, cues: [1420, 3120, 4820].map((at) => ({ at, sfx: 'anvil' as const, vfx: { type: 'sparks' as const, at: 'tala.hand' as const, dur: 700, amount: 0.9 }, shake: 0.15 })) }),
  ...e10.pages(`
    +31.7 Tala sad/clutch >kaelen @face | Siya ang nagturo sa aking maglakad, Kaelen. Hawak niya ang dalawang kamay ko, paatras siya sa buong pasilyo. | He taught me to walk, Kaelen. He held both my hands, and went backward, down the whole hall. | The hammer is hanging from her hand.
    +31.8 Kaelen sad/idle_breathe >tala @bust | Kung ganoon, bukas, ikaw naman ang humawak sa kanya. | Then tomorrow, it's your turn to hold on to him. | He takes the hammer from her, and not the hand.
    +31.9 Tala warm/idle_breathe >kaelen @two | ...Ang pangit ng gawa ko. | ...I've made something hideous. | She is wiping her face with a sooty wrist.
    +31.10 Kaelen warm/idle_breathe >tala @bust | Itatabi ko pa rin. Unang pukpok mo iyan. | I'm keeping it anyway. It's your first. | It is a bent, black, useless piece of iron. He puts it in his belt.`),
]);

/** Episode 11. Six portions. */
const e11b = teller('a2e11', {}, CAST2);
export const animNaParte = e11b.scene({
  id: 'anim-na-parte', title: { tl: 'Anim na Parte', en: 'Six Portions' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true, night: true }, ambience: 'sky', ambient: ['motes'], light: { rim: MOON, side: -1, brightness: 0.95 }, score: 'hearth', wind: 0.0003, cold: true,
  stand: { kaelen: { at: [420, 40], props: [...K, 'bread'], pose: 'heels', face: 'warm' }, tala: { at: [680, 90], props: ['chakram', 'uncloaked'], pose: 'heels', face: 'neutral' }, mayari: { at: [1010, 90], props: M, pose: 'heels', face: 'neutral' }, zephyr: { at: [1300, 40], props: Z, pose: 'heels', face: 'warm' } },
}, [
  e11b.act(5600, ['kaelen', 'tala', 'mayari', 'zephyr'], 'wide', 'wide_establishing', { kaelen: { looks: 'zephyr' }, tala: { looks: 'kaelen' }, mayari: { looks: 'kaelen' }, zephyr: { looks: 'kaelen' } }, { cues: [{ at: 300, sfx: 'gale', gain: 0.4 }, { at: 2300, sfx: 'glint', gain: 0.2 }] }),
  ...e11b.pages(`
    +51.1 Zephyr smirk/heels >kaelen @two | Isang tinapay. Apat na tao. Ito na ba ang hapunan ng mga bayani? | One loaf. Four people. So this is how heroes dine? | He has already checked the barrels twice.
    +51.2 Mayari shock/heels >tala @bust | Nasaan ang mga kubyertos? | Where are the knives and forks? | She is entirely serious.
    +51.3 Tala smirk/heels >mayari @over | Nasa dulo ng braso mo, Kamahalan. | At the end of your arms, Your Highness. | She learned it herself only a month ago.
    +51.4 Mayari warm/heels >tala @face | ...Hindi pa ako nakakakain nang nakakamay. | ...I've never eaten with my hands. | A state secret.
    +51.5 Zephyr warm/heels >mayari @two | Labingwalong taon ka na, at ngayon ka pa lang mabubuhay! | Eighteen years old, and only now starting to live! | Delighted.`),
  e11b.act(4400, ['kaelen', 'tala'], 'waist', 'medium_two_shot', { kaelen: { looks: 'tala', keys: [{ at: 500, pose: 'bestowKneel', dur: 700 }] }, tala: { looks: 'kaelen', keys: [{ at: 2200, expression: 'sad', dur: 600 }] } }, { alone: true, cues: [{ at: 900, sfx: 'glint', gain: 0.2 }] }),
  ...e11b.pages(`
    +51.6 Tala warm/heels >kaelen @two | Lima ang hinati mo. | You cut five. | She counts them now, without thinking.
    +51.7 Kaelen sad/heels >tala @bust | Kay Lira ang isa. | One is Lira's. | He wraps it in the green ribbon.
    +51.8 Zephyr sad/heels >kaelen @over | ...Puwede bang anim? | ...Could you make it six? | All the clowning has gone out of him.
    +51.9 Kaelen warm/bestowKneel >zephyr @face | Para kay Amihan-Liit. Oo naman. | For Amihan-Liit. Of course. | He breaks his own piece to do it.
    +51.10 Zephyr warm/heels >mayari @two | Hindi pa kumakain ng tinapay ng Apoy-Bayan iyon. Siguradong iluluwa niya. | She's never tried bread from Apoy-Bayan. She'll spit it right out. | He is laughing. He can see her doing it.`),
  e11b.act(5200, 'mayari', 'bust', 'extreme_closeup', { mayari: { turn: 0.3, keys: [{ at: 400, expression: 'warm', dur: 300 }, { at: 1500, expression: 'pain', dur: 900 }, { at: 3700, expression: 'closed', dur: 700 }] } }, { alone: true, ambience: 'silence', score: null, cues: [{ at: 1500, sfx: 'heartbeat' }, { at: 2900, sfx: 'heartbeat' }] }),
  ...e11b.pages(`
    +51.11 Zephyr warm/heels >mayari @bust | O, bakit? Hindi ba masarap? | Hey, what is it? Is it bad? | Kindly. That is what makes it unbearable.
    +51.12 Mayari sad/heels >zephyr @face | ...Masarap. Ito na ang pinakamasarap na nakain ko. | ...It's good. It's the best thing I have ever eaten. | Every word is true. She cannot look at the sixth piece.`),
]);
