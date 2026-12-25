import type { Episode } from '../../types/episode';
import { DAWN } from '../arc2/kit';
import { bout } from '../bout';
import { teller } from '../tell';
import { CAST3 } from './cast';
import { ARMED2, bird, BOW, garuda, K2, M, ship, T, T2, WHOLE, Z } from './gear';
import { TEXT } from './script';

const { line: L, act: A, run: R, now: N, see: I, scene, pages: P } = teller('a3e17', TEXT, CAST3);
const STAR = '#cfc4ff'; const GOLDEN = '#ffd98a'; const BLOOD = '#ff6a5a';

/** A man who has not been hit for a thousand years, and a smith who listens to iron. */
const last = bout('Kaelen vs. the First King', { who: 'kaelen', props: WHOLE, rim: GOLDEN, trail: 'eclipse', reach: 340 }, { who: 'arkitekto', props: ['rings', 'halos', 'greatspear'], rim: '#ffffff', trail: 'solar', reach: 430 }, { x: [360, 1300], stage: { ambience: 'dread', light: { rim: BLOOD, side: 1, brightness: 1 } } });

export const episode17: Episode = {
  id: 'arc3-ep17', number: 17,
  title: { tl: 'Ang Bayad ng Kaibigan', en: 'What a Friend Pays' },
  synopsis: {
    tl: 'Sa ilalim ng hamog, naghihintay ang kahariang binura sa kasaysayan, at ang kalahati ng espada. Sa itaas, may harang na iisang tao lang ang makakabasag.',
    en: 'Under the mist waits a kingdom erased from history, and the other half of the sword. Above, there is a wall that only one man can break.',
  },
  endCard: { kicker: { tl: 'Sa susunod:', en: 'Next:' }, tl: 'Ang Bagong Pandayan', en: 'The New Forge', baybayin: 'ᜉᜈ᜔ᜇᜌᜈ᜔' },
  scenes: [
    // ------------------------------------------------------------------ p. 241
    scene({
      id: 'mesa-ng-mapa', title: { tl: 'Ang Mesa ng Mapa', en: 'The Map Table' }, card: { kicker: { tl: 'Ikatatlumpu\'t Isang Kabanata', en: 'Chapter Thirty-One' }, tl: 'Ang Bangin ng Hamog', en: 'The Chasm of Mist', baybayin: 'ᜑᜋᜓᜄ᜔' },
      backdrop: { id: 'tala_forge_quarters', night: true, things: [{ kind: 'mapTable', at: [800, 260] }] }, ambience: 'silence', ambient: ['embers'], light: { rim: BLOOD, side: 1, brightness: 0.92 }, grade: 'crimson', score: 'reading', env: 'cavern', cold: true,
      stand: { kaelen: { at: [560, 0], props: K2, face: 'cold' }, soren: { at: [1010, 20], face: 'cold' }, tala: { at: [340, 50], props: ['uncloaked'], face: 'sad' }, bato: { at: [1270, 40], face: 'cold' }, zephyr: { at: [150, 90], props: Z }, lira: { at: [760, 110] }, mayari: { at: [1480, 90], props: M } },
    }, [
      ...P(`
        +241.01 Tala sad/idle_breathe >kaelen @two | Tapos na. Katabi na siya ni Ina. ...Sabihin mo na kung saan tayo pupunta. | It's done. He's beside Mother now. ...Tell me where we're going. | There is earth under her fingernails. She dug it herself.
        241.2 cold/point >soren @group | It is written in the archive of the Wind Shrine that my sword was first made in the capital of Karimlan. If we want to know how to destroy the First King's undying body, the answer is at the bottom of the Chasm of Mist. | A finger on the one part of the map that has nothing drawn on it.
        241.3 cold/idle_breathe >kaelen @two | I'll go down there with you, Kaelen. In the Inquisition's secret books it says there is a Chrono-Seal at the heart of Karimlan, and nobody has ever opened it. | He has brought the book. He has marked the page.
        241.4 warm/idle_breathe >soren @bust | I'll take your help, Soren. This time we face the past together. | He puts out a hand across the map.`),
      A(4200, ['soren', 'kaelen'], 'full', 'medium_two_shot', { soren: { at: [900, 20], looks: 'kaelen', keys: [{ at: 1200, pose: 'reach', dur: 500 }] }, kaelen: { looks: 'soren', pose: 'reach', keys: [{ at: 2600, expression: 'warm', dur: 500 }] } }, { alone: true, cues: [{ at: 1700, sfx: 'click' }, { at: 1800, sfx: 'swell', gain: 0.5 }] }),
      ...P(`
        241.5 cold/command >zephyr @low | While you go down into the mist, we will take the joined fleet of five kingdoms, surround Alapaap, and bring the people down to safety! | She says "five kingdoms" like somebody testing ice.
        +241.51 Zephyr warm/idle_breathe >bato @two | Iiwan ko sa inyo ang buong hangin ng hilaga, Binibini. Huwag ninyong gasgasan. | I'm leaving you the whole north wind, my lady. Try not to scratch it. | A king, lending out his only possession.`),
    ]),
    scene({
      id: 'gilid-ng-mundo', title: { tl: 'Ang Gilid ng Mundo', en: 'The Edge of the World' }, backdrop: { id: 'storm_skiff_clouds' }, ambience: 'storm', ambient: ['motes'], light: { rim: STAR, side: -1, brightness: 0.9 }, grade: 'cold', score: 'pale', cold: true, wind: 0.0024,
      stand: { tala: { at: [980, 0], props: T, face: 'cold' }, kaelen: { at: [700, 30], props: K2, face: 'cold' }, soren: { at: [440, 0], face: 'cold' }, lira: { at: [240, 60], face: 'shock' }, zephyr: { at: [1240, 60], props: Z } },
    }, [
      ...P(`
        +241.52 Lira shock/clutch >kaelen @two | Kuya, wala nang dagat. Hamog na lang. Hanggang saan 'yan pababa? | Brother, there's no more sea. It's only mist. How far down does it go? | She has dropped a button over the side. She's still listening for it.
        +241.53 Kaelen cold/idle_breathe >lira @bust | Apat na raang taon. | Four hundred years. | It isn't a joke. It is simply the distance.
        241.6 shout/command >kaelen @low !fire | Hold on, everyone. We're going into the kingdom they erased from history! | Both hands on the wheel, and the wheel is on fire.`),
      A(3800, ['tala', 'kaelen', 'soren', 'lira'], 'wide', 'dutch_combat', { tala: { pose: 'weapon_lock_brace', turn: 0.8 }, kaelen: { pose: 'crouch', turn: 0.8 }, soren: { pose: 'crouch', turn: 0.8 }, lira: { pose: 'crouch', turn: 0.8, expression: 'closed' } }, { rot: 9, cues: [{ at: 200, sfx: ['gale', 'rumble'], shake: 'heavy', tremor: { dur: 3400, power: 0.6 }, vfx: [{ type: 'speedlines', dur: 3400, color: '200,190,255' }, { type: 'frostMist', at: [800, 700], amount: 3 }] }] }),
    ]),
    // ------------------------------------------------------------------ p. 242
    scene({
      id: 'hinto-ng-panahon', title: { tl: 'Ang Hinto ng Panahon', en: 'Where Time Stopped' }, backdrop: { id: 'mythic_first_age_vision', era: 'pillars' }, ambience: 'silence', ambient: ['motes'], light: { rim: STAR, side: 1, brightness: 0.96 }, grade: 'cold', score: 'eclipse', env: 'cavern', cold: true,
      stand: { kaelen: { at: [820, 0], props: K2, face: 'shock' }, tala: { at: [540, 30], props: T, face: 'shock' }, soren: { at: [1120, 40], face: 'shock' }, lira: { at: [330, 60], face: 'shock' }, zephyr: { at: [1380, 70], props: Z }, mayari: { at: [130, 20], props: M } },
    }, [
      L('242.1', 'cold', 'idle_breathe', 'The sixth kingdom: Karimlan, held inside a single stopped moment.', 'The storyteller, lowering their voice as one does in a sleeping house.', { look: 'wide' }),
      A(6400, ['kaelen', 'tala', 'soren', 'lira', 'zephyr', 'mayari'], 'wide', 'worm_eye_cathedral', { kaelen: { away: true, turn: 0.3 }, tala: { away: true, turn: 0.4 }, soren: { away: true, turn: -0.3 }, lira: { away: true, turn: 0.3 }, zephyr: { away: true, turn: -0.4 }, mayari: { away: true, turn: 0.4 } }, { cues: [{ at: 300, sfx: ['choir', 'hum'], vfx: [{ type: 'fire', at: [420, 260], dur: 6000, amount: 1.4 }, { type: 'shards', at: [1180, 240], amount: 2, color: '150,210,255' }, { type: 'rubble', at: [900, 300], dur: 6000, amount: 2 }] }] }),
      ...P(`
        242.2 shock/reachUp >soren @wide | Look at the sky over the city... the fire and the water our ancestors threw down are still hanging there, four hundred years later... | A wave, a hundred feet high, that never finished falling. She could touch the foam.
        242.3 sad/idle_breathe >tala @two | And this is where Chrono-Sealing came from, before the Order stole it. No monsters lived here. It was a city of scholars and smiths. | There's a school. There are little shoes lined up at its door.
        +242.31 Mayari sad/kneel >lira @two | May mesa pa. May kanin pa sa mangkok... mainit pa. | The table's still laid. There's rice in the bowl... it's still warm. | She takes her hand away as if she'd been caught stealing.`),
      A(5200, 'kaelen', 'full', 'macro_footwork', { kaelen: { at: [600, 0], turn: 0.8, props: ['bagaBack', 'hiltRing', 'brand'], keys: [{ at: 300, to: [980, 0], pose: 'walk_stride', move: 'walk', dur: 2600, ease: 'linear' }] } }, { alone: true, cues: [{ at: 700, sfx: ['step', 'glint'], vfx: { type: 'rune', at: 'kaelen.feet', dur: 3600, amount: 1.4 } }, { at: 1600, sfx: ['step', 'glint'] }, { at: 2500, sfx: ['step', 'choir'], vfx: { type: 'mandala', at: 'kaelen.feet', kingdom: 'eclipse', dur: 2600, amount: 1.8 } }] }),
      N('kaelen', { at: [980, 0], props: ['bagaBack', 'hiltRing', 'brandLit'], face: 'shock' }), N('lira', { at: [700, 40], face: 'shock' }), N('tala', { at: [440, 40], props: T, face: 'shock' }), N('soren', { at: [1300, 50], face: 'shock' }),
      ...P(`
        242.4 pain/clutch >lira @two !eclipse | Lira... I can hear my mother's song in my head again! The wind of Karimlan has given back the memories the stone took from me!! | He's laughing, and his face is wet, and he hasn't noticed either one.
        +242.41 Kaelen warm/clutch >lira @bust | Hugis-manok! 'Yong mantsa sa kisame! Nakikita ko na ulit! At si Tandang Daki, kumakanta habang naghuhugas ng kaldero... sintunado! | Shaped like a chicken! The stain on the ceiling! I can see it again! And Tandang Daki, singing while he scrubs the pot... horribly out of tune! | It is all there. Every stupid, precious thing.
        +242.42 Lira warm/reach >kaelen @face | Sintunado talaga siya, Kuya. | He really was out of tune, Brother. | She is crying harder than he is.`),
    ]),
    // ------------------------------------------------------------------ p. 243
    scene({
      id: 'alingawngaw-ng-hari', title: { tl: 'Ang Alingawngaw ng Hari', en: 'The Echo of the King' }, backdrop: { id: 'eclipse_shrine_hall' }, ambience: 'shrine', ambient: ['motes'], light: { rim: STAR, side: 1, brightness: 0.95 }, score: 'eclipse', env: 'cavern', cold: true,
      stand: { kaelen: { at: [660, 0], props: K2, face: 'shock' }, lira: { at: [470, 60], face: 'shock' }, tala: { at: [270, 20], props: T, face: 'shock' }, soren: { at: [90, 70], face: 'shock' }, mayari: { at: [-110, 20], props: M }, zephyr: { at: [-260, 90], props: Z } },
    }, [
      A(6400, ['kaelen', 'lira', 'tala', 'karimlan', 'waterQueen'], 'wide', 'wide_establishing', { kaelen: { at: [460, 0], turn: 0.8, keys: [{ at: 300, to: [700, 0], pose: 'walk_stride', move: 'walk', dur: 1500, ease: 'linear' }, { at: 2100, pose: 'touch', dur: 600 }] }, lira: { at: [270, 60] }, tala: { at: [110, 20] }, karimlan: { at: [1030, 60], turn: -0.6, opacity: 0, props: ['living'], expression: 'warm', keys: [{ at: 3000, opacity: 0.82, dur: 1400 }] }, waterQueen: { at: [1240, 90], turn: -0.6, opacity: 0, expression: 'warm', keys: [{ at: 3500, opacity: 0.78, dur: 1400 }] } }, { cues: [{ at: 700, sfx: 'step' }, { at: 1500, sfx: 'step' }, { at: 2700, sfx: ['hum', 'glint'], vfx: { type: 'ring', at: [820, 640], amount: 2, color: '207,196,255' } }, { at: 3100, sfx: ['choir', 'swell'], vfx: [{ type: 'goldSparks', at: [1200, 560], amount: 2.4 }, { type: 'mandala', at: [1240, 440], kingdom: 'eclipse', dur: 3200, amount: 2 }] }] }),
      N('karimlan', { at: [1030, 60], props: ['living'], face: 'warm', opacity: 0.82 }), N('waterQueen', { at: [1240, 90], face: 'warm', opacity: 0.78 }), N('kaelen', { at: [700, 0], props: K2, face: 'shock' }),
      ...P(`
        243.1 shock/clutch >karimlan @wide | Brother Kaelen... you look just like them, the King and the Queen in the light! | The same nose. The same white in the hair. Even the way he stands when he's nervous.
        243.2 warm/idle_breathe >kaelen @low | Kaelen, my son... if you are standing at this anvil, then the House of Dakila got you out of the seal of time, seventeen years before the Last Harvest. | He recorded this with an army at the door. He made his voice steady first.
        243.3 shock/idle_breathe >kaelen @two | You're not just a descendant of Karimlan, Kaelen... | She is doing the sum, and she doesn't like the answer.
        243.4 shock/clutch >karimlan @bust | ...I was born four hundred years ago. On the night this kingdom fell. They sealed me in time, until Tandang Daki came and took me out! | He has to say it aloud to find out whether it's true.`),
      A(5600, ['kaelen'], 'waist', 'extreme_closeup', { kaelen: { turn: 0.4, pose: 'idle_breathe', expression: 'shock', keys: [{ at: 1500, expression: 'sad', dur: 800 }, { at: 3400, expression: 'closed', dur: 800 }] } }, { alone: true, ambience: 'silence', score: null, cues: [{ at: 700, sfx: 'heartbeat' }, { at: 2100, sfx: 'heartbeat' }, { at: 3500, sfx: 'heartbeat' }] }),
      ...P(`
        +243.41 Kaelen sad/reach >karimlan @two | Ama... Ina. Naririnig po ba ninyo ako? | Father... Mother. Can you hear me? | He knows it is only a recording. He asks anyway.
        +243.42 Echo warm/idle_breathe >kaelen @bust | Hindi ko alam kung ilang taon ka na ngayon. Hindi ko alam kung matangkad ka. Pero alam kong mahal ka ng nagpalaki sa iyo, dahil nakarating ka rito. | I don't know how old you are now. I don't know if you're tall. But I know that whoever raised you loved you, because you made it here. | He had one page to say it in.
        +243.43 Kaelen sad/bow_down >karimlan @face | ...Opo. Mahal na mahal niya po ako. | ...Yes, Father. He loved me very much. | Four hundred years late, he answers.
        243.5 cold/idle_breathe >kaelen @low | The sword in your hand is only half of what it should be. We forged Baga-Talim not to rule, but to break every Veritas Shard, and set the heart of the Bakunawa free! | A king reading out the only law that matters.`),
      A(4200, ['kaelen', 'waterQueen'], 'full', 'medium_two_shot', { kaelen: { props: ARMED2, turn: 0.7, pose: 'weapon_lock_brace', keys: [{ at: 1700, expression: 'closed', dur: 700 }] }, waterQueen: { at: [930, 40], turn: -0.8, opacity: 0.78, expression: 'warm', keys: [{ at: 500, pose: 'reach', dur: 800 }] } }, { alone: true, cues: [{ at: 1400, sfx: ['lullaby', 'glint'], vfx: { type: 'goldSparks', at: 'kaelen.hand', amount: 2 } }] }),
      ...P(`
        243.6 shock/idle_breathe >kaelen @two | Break every Veritas Shard...?! That's what I have wanted all along, to end the curse of magic! | Ten years in the wrong uniform, for the right reason.`),
    ]),
    // ------------------------------------------------------------------ p. 244
    scene({
      id: 'ang-tanong', title: { tl: 'Ang Tanong ng Hari', en: 'The King\'s Question' }, backdrop: { id: 'eclipse_shrine_hall' }, ambience: 'shrine', ambient: ['motes'], light: { rim: GOLDEN, side: 1, brightness: 1 }, score: 'eclipse', env: 'cavern', cold: true,
      stand: { karimlan: { at: [1300, 60], props: ['living'], face: 'cold', opacity: 0.82 }, waterQueen: { at: [1520, 90], face: 'sad', opacity: 0.78 }, tala: { at: [860, 0], props: T, face: 'cold' }, mayari: { at: [620, 40], props: M, face: 'cold' }, zephyr: { at: [400, 60], props: Z, face: 'cold' }, soren: { at: [170, 20], face: 'cold' }, kaelen: { at: [1060, 70], props: ARMED2, face: 'cold' }, lira: { at: [-20, 60] } },
    }, [
      ...P(`
        244.1 cold/idle_breathe >tala @low | But listen, you kings and queens of the present: when Kaelen breaks the six Shards, the power that gave your families their thrones will be gone for good. Are you ready to give up your crowns, for the freedom of the world? | It isn't rhetorical. He leaves a silence for the answer.`),
      A(5200, ['tala', 'mayari', 'zephyr', 'soren', 'kaelen'], 'wide', 'wide_establishing', { tala: { turn: 0.6, keys: [{ at: 1800, turn: -0.5, dur: 500 }] }, mayari: { looks: 'tala' }, zephyr: { looks: 'tala', keys: [{ at: 2600, expression: 'smirk', dur: 500 }] }, soren: { looks: 'tala' }, kaelen: { looks: 'tala' } }, { ambience: 'silence', score: null, cues: [{ at: 900, sfx: 'heartbeat' }, { at: 2500, sfx: 'heartbeat' }] }),
      ...P(`
        244.2 cold/offer >karimlan @two !fire | This stone killed General Dakila's lungs, and my father the Emperor's. I swore to Kaelen a long time ago that I'd be the one to melt our crown! | She looks delighted. She has been waiting for somebody to ask.
        244.3 cold/offer >karimlan @bust !water | The power of the sea is worth nothing, if it stands on the suffering of other kingdoms. | Three hundred children. She does not say the number.
        244.4 warm/offer >kaelen @bust !wind | The true wind should never be locked inside a stone! Let's give the smith our blessing! | He holds it up, and lets his fingers open.
        +244.41 Lira warm/idle_breathe >kaelen @two | Pinabibigay po ito ni Ate Hiraya bago tayo umalis. Sabi niya, "Kung may kailangang basagin, unahin ninyo 'to." | Hiraya gave me this before we left. She said, "If something has to be broken, break this one first." | A lump of amber the size of her fist. She carried it the whole way in her apron.
        244.5 cold/offer >kaelen @two | Melt down my Null-Iron gauntlets, and put them in your blade, Kaelen. Let your ancestors' bones fight on your side! | He's already unbuckling. Underneath, his hands are only hands.
        +244.51 Soren sad/idle_breathe >kaelen @bust | Matagal nang nakakadena sa akin ang mga taong 'to. Palayain mo na sila. | These people have been chained to me long enough. Let them go. | He gives them over like something that could be hurt.
        244.6 warm/clutch >soren @two | Thank you, Soren. And now, let's forge the end of a thousand years of lies! | He takes them in both hands.
        +244.61 Echo warm/idle_breathe >kaelen @low | Anak... hindi ka namin iniwan. Pinauna ka lang namin sa umaga. | My son... we didn't leave you behind. We only sent you ahead, to the morning. | The light has begun to go out of him.`),
      A(5600, ['kaelen', 'karimlan', 'waterQueen'], 'wide', 'wide_establishing', { kaelen: { at: [900, 40], props: K2, turn: 0.7, expression: 'sad', keys: [{ at: 1200, pose: 'reach', dur: 700 }, { at: 3600, pose: 'bow_down', expression: 'closed', dur: 900 }] }, karimlan: { looks: 'kaelen', keys: [{ at: 1700, opacity: 0, dur: 2200 }] }, waterQueen: { looks: 'kaelen', keys: [{ at: 600, pose: 'reach', dur: 700 }, { at: 2200, opacity: 0, dur: 2200 }] } }, { alone: true, score: 'farewell', cues: [{ at: 1700, sfx: ['choir', 'lullaby'], vfx: [{ type: 'goldSparks', at: [1300, 500], amount: 3 }, { type: 'petals', at: [1400, 300], dur: 3600, amount: 1.6 }] }] }),
    ]),
    // ------------------------------------------------------------------ p. 245
    scene({
      id: 'talim-ng-unang-umaga', title: { tl: 'Ang Talim ng Unang Umaga', en: 'The Blade of the First Morning' }, card: { kicker: { tl: 'Ikatatlumpu\'t Dalawang Kabanata', en: 'Chapter Thirty-Two' }, tl: 'Ang Talim ng Unang Umaga', en: 'The Blade of the First Morning', baybayin: 'ᜂᜋᜄ' },
      backdrop: { id: 'eclipse_altar_sanctum' }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: GOLDEN, side: 1, brightness: 1 }, score: 'eclipse', env: 'cavern', cold: true,
      stand: { kaelen: { at: [820, 0], props: ['hammer', 'hiltRing'], face: 'cold' }, tala: { at: [1130, 30], props: ['uncloaked'], face: 'cold' }, zephyr: { at: [470, 60], props: Z, face: 'cold' }, mayari: { at: [1400, 60], props: M }, soren: { at: [220, 30], face: 'cold' }, lira: { at: [640, 120], face: 'warm' } },
    }, [
      A(6400, ['tala', 'zephyr', 'kaelen', 'mayari', 'soren'], 'wide', 'wide_establishing', { tala: { looks: 'kaelen', pose: 'bestow', expression: 'closed' }, zephyr: { looks: 'kaelen', pose: 'channel', expression: 'closed' }, kaelen: { turn: 0.5, pose: 'idle_breathe', expression: 'closed', keys: [{ at: 3600, pose: 'slamUp', expression: 'cold', dur: 800 }] }, mayari: { looks: 'kaelen' }, soren: { looks: 'kaelen' } }, { cues: [{ at: 300, sfx: ['ignite', 'gale'], vfx: [{ type: 'bestow', at: [960, 640], to: 'tala.hand', dur: 6000, amount: 0.7, color: '255,226,150' }, { type: 'windring', at: [960, 838], dur: 6000, amount: 1.6 }, { type: 'mandala', at: [960, 600], kingdom: 'eclipse', dur: 6000, amount: 2 }] }, { at: 2600, sfx: 'swell' }] }),
      I({ id: 'forging', strikes: [900, 2100, 3300, 4500], who: 'kaelen' }, 5600, [{ at: 900, sfx: 'anvil' }, { at: 2100, sfx: 'anvil' }, { at: 3300, sfx: 'anvil' }, { at: 4500, sfx: ['anvil', 'glint'] }]),
      ...P(`
        245.2 closed/slamDown @low !eclipse | Every blow that Tandang Daki taught me, in that small forge of ours... was for this one moment! | Listening. Always listening, the way he was taught.
        245.3 warm/slamUp >lira @bust | It's all come back... I can hear you laughing again, Lira! The stone isn't eating my memories any more! | He is laughing too, and he doesn't miss a beat of the hammer.
        +245.31 Lira warm/idle_breathe >kaelen @two | Apat na bilang po, Kuya! Tapos hinga! | Count to four, Brother! Then breathe! | Tandang Daki's voice, exactly. She has even got the finger.`),
      I({ id: 'quench' }, 4600, [{ at: 700, sfx: ['quench', 'steam'] }, { at: 2600, sfx: 'choir' }]),
      A(6000, 'kaelen', 'full', 'low_angle_hero', { kaelen: { at: [800, 0], props: WHOLE, turn: 0.4, pose: 'coil_anticipation', expression: 'closed', eyeGlow: '#ffe9b0', keys: [{ at: 900, pose: 'slashUp', expression: 'cold', dur: 900 }] } }, { alone: true, cues: [{ at: 700, sfx: ['hum', 'glint'], vfx: { type: 'aura', at: 'kaelen.feet', dur: 5200, amount: 1.2, color: '255,217,138' } }, { at: 1700, sfx: ['choir', 'sting', 'swell'], flash: 'white', vfx: [{ type: 'mandala', at: [800, 460], kingdom: 'eclipse', dur: 4200, amount: 2.8 }, { type: 'goldSparks', at: 'kaelen.hand', amount: 3 }] }] }),
      N('kaelen', { at: [800, 0], props: WHOLE, face: 'cold' }),
      ...P(`
        +245.32 Soren warm/idle_breathe >kaelen @two | ...Ang ganda. Iyan ang ipinangako mong gagawin mo no'ng bata tayo. | ...It's beautiful. That's the one you said you'd make, when we were kids. | A stick, two boys, a drawing in the ash.
        +245.33 Kaelen warm/idle_breathe >soren @bust | Sabi ko, dalawa. Tig-isa tayo. Kapag tapos na 'to, gagawin ko ang sa 'yo. | I said two. One each. When this is over, I'll make yours. | It is just a promise. He makes it lightly.
        +245.34 Soren sad/idle_breathe >kaelen @face | ...Sige. Hihintayin ko. | ...All right. I'll wait for it. | He looks at him a moment longer than he needs to.
        245.4 cold/clutch >kaelen @low !fire | The forging is done. Now let's go up to Alapaap, and finish the First King! | She takes his arm. Above them, the frozen wave begins, very slowly, to fall as rain.`),
    ]),
    // ------------------------------------------------------------------ p. 246
    scene({
      id: 'ang-harang', title: { tl: 'Ang Harang', en: 'The Wall in the Sky' }, backdrop: { id: 'blood_eclipse_armada_sky', serpent: false, fleet: true, firing: true, shipDeck: true }, ambience: 'storm', ambient: ['embers', 'ash'], light: { rim: BLOOD, side: 1, brightness: 0.95 }, grade: 'crimson', score: 'battle', cold: true, wind: 0.002,
      stand: { bato: { at: [820, 0], face: 'angry' }, hiraya: { at: [480, 40], props: ['vineSpear'], face: 'angry' }, dayaw: { at: [1180, 40], face: 'cold' } },
    }, [
      L('246.1', 'cold', 'idle_breathe', 'The fall of the sky. The last battle, for Alapaap!', 'The storyteller, over the guns.', { look: 'wide' }),
      ...P(`
        246.2 shout/command >dayaw @low | Kaelen! Tala! Our guns can't get through the outer wall of Alapaap! The Architect is drinking the strength out of every mage on the continent! | Into a dish of wind that carries her voice two hundred miles.
        +246.21 Dayaw pain/clutch >bato @two | Nararamdaman ko pa rin siya. Hindi siya nagagalit. Nag-aani lang siya. | I can still feel him. He isn't angry. He's only harvesting. | He asked to be here. He's shaking, and he has not left the rail.
        +246.22 Hiraya cold/idle_breathe >dayaw @bust | Nakababa na ang huling barko ng mga tao. Wala nang naiwan sa itaas kundi siya. | The last ship of people is down. There's nobody left up there but him. | A small mercy, and she was up three nights for it.`),
    ]),
    scene({
      id: 'ang-tanging-paraan', title: { tl: 'Ang Tanging Paraan', en: 'The Only Way' }, backdrop: { id: 'pale_scale_flagship' }, ambience: 'engine', ambient: ['embers'], light: { rim: '#cfe0ff', side: -1, brightness: 0.95 }, score: 'dread', cold: true,
      stand: { soren: { at: [1100, 0], face: 'cold' }, kaelen: { at: [720, 0], props: WHOLE, face: 'cold' }, lira: { at: [500, 60], face: 'sad' }, tala: { at: [280, 30], props: T, face: 'cold' } },
    }, [
      ...P(`
        246.3 cold/idle_breathe >kaelen @group | That wall is woven from the magic of five kingdoms. Only a blast of pure Null-Iron can open a hole for you. And the only thing big enough is the engine of our flagship. | Reporting. If he only reports, his voice will hold.
        +246.31 Kaelen neutral/idle_breathe >soren @two | Sige. Paano natin papasabugin mula rito? | All right. How do we set it off from here? | He hasn't seen it yet.
        +246.32 Soren cold/idle_breathe >kaelen @bust | ...Hindi mula rito. | ...Not from here. | Three words, and everybody in the room hears them.`),
      A(4600, ['kaelen', 'soren', 'lira', 'tala'], 'wide', 'wide_establishing', { kaelen: { looks: 'soren', keys: [{ at: 1200, expression: 'shock', dur: 500 }] }, soren: { looks: 'kaelen', keys: [{ at: 2500, turn: 0.6, dur: 600 }] }, lira: { looks: 'soren', keys: [{ at: 1500, pose: 'clutch', expression: 'shock', dur: 400 }] }, tala: { looks: 'soren', keys: [{ at: 1800, expression: 'closed', dur: 600 }] } }, { ambience: 'silence', score: null, cues: [{ at: 900, sfx: 'heartbeat' }, { at: 2300, sfx: 'heartbeat' }] }),
    ]),
    // ------------------------------------------------------------------ p. 247
    scene({
      id: 'bayad-ng-kaibigan', title: { tl: 'Ang Bayad ng Kaibigan', en: 'What a Friend Pays' }, card: { kicker: { tl: 'Ikatatlumpu\'t Tatlong Kabanata', en: 'Chapter Thirty-Three' }, tl: 'Ang Bayad ng Kaibigan', en: 'What a Friend Pays', baybayin: 'ᜃᜁᜊᜒᜄᜈ᜔' },
      backdrop: { id: 'pale_scale_flagship' }, ambience: 'engine', ambient: ['embers'], light: { rim: '#cfe0ff', side: -1, brightness: 0.95 }, score: 'farewell', cold: true,
      stand: { soren: { at: [1120, 0], face: 'cold' }, kaelen: { at: [820, 0], props: K2, face: 'pain' }, lira: { at: [560, 50], face: 'sad' } },
    }, [
      A(3600, ['kaelen', 'soren'], 'full', 'medium_two_shot', { kaelen: { at: [560, 0], turn: 0.8, keys: [{ at: 200, to: [900, 0], pose: 'walk_stride', move: 'dash', dur: 600 }, { at: 900, pose: 'grab', expression: 'pain', dur: 200 }] }, soren: { turn: 0.6, keys: [{ at: 950, turn: -0.7, pose: 'recoil', dur: 200 }, { at: 1700, pose: 'idle_breathe', expression: 'sad', dur: 600 }] } }, { alone: true, cues: [{ at: 900, sfx: 'step' }, { at: 960, sfx: 'click' }] }),
      N('kaelen', { at: [900, 0], props: K2, pose: 'grab', face: 'pain' }),
      ...P(`
        247.2 pain/grab >soren @two | No, Soren! If you ram that wall head-on with a Null-Iron bomb, you won't come out alive! | He has two fistfuls of white coat.
        +247.21 Soren sad/idle_breathe >kaelen @bust | Alam ko. | I know. | Gently. As if it were Kaelen's bad news.
        247.3 sad/reach >soren @two | Brother Soren, stay here with us! I've already forgiven you! | She has hold of his sleeve, the way she used to hold Kaelen's.
        +247.31 Soren warm/idle_breathe >lira @bust | Kaya nga kaya ko na, Lira. | That's why I can do it now, Lira. | He kneels so that she won't have to look up.
        247.4 warm/idle_breathe >kaelen @face | I lived ten years in the dark, because I thought you had left me behind, Kaelen... But the truth is, you'd been travelling four hundred years to save us all. | It's the first time anyone has seen him smile. He's eight years old.
        +247.41 Kaelen pain/clutch >soren @two | Hindi mo na kailangang magbayad! Kahit kanino! | You don't have to pay any more! Not to anyone! | He can't make his hands let go.`),
      A(6200, ['soren', 'kaelen'], 'full', 'medium_two_shot', { soren: { looks: 'kaelen', props: ['bread'], keys: [{ at: 500, pose: 'offer', dur: 600 }, { at: 3600, pose: 'idle_breathe', dur: 700 }] }, kaelen: { looks: 'soren', pose: 'clutch', keys: [{ at: 1700, pose: 'reach', expression: 'sad', dur: 600 }] } }, { alone: true, cues: [{ at: 1500, sfx: 'lullaby', gain: 0.7 }] }),
      ...P(`
        +247.42 Soren warm/offer >kaelen @bust | Hinati mo 'to sa akin noon, kahit gutom ka rin. Tinira ko ang kalahati. ...Sa 'yo na 'to. | You split this with me once, when you were hungry too. I saved my half. ...It's yours now. | Half a loaf. It's hard as stone. He's carried it through three wars.
        247.5 cold/idle_breathe >kaelen @two | This is what I owe Tandang Daki. And everyone I hurt under the Order. | He looks at the hammer mark on the bulkhead when he says the name.
        +247.51 Soren warm/idle_breathe >lira @bust | Iniwan daw ninyong bukas ang pinto. Sinabi ni Tala. ...Salamat. Sapat na 'yon sa akin. | Tala told me you left the door open for me. ...Thank you. That was enough. | He is already on the other side of it.`),
      A(6000, ['soren', 'kaelen', 'lira'], 'wide', 'wide_establishing', { soren: { looks: 'kaelen', keys: [{ at: 700, pose: 'shove', expression: 'warm', dur: 200, ease: 'strike' }, { at: 2300, to: [1420, 0], pose: 'walk_stride', move: 'walk', dur: 1700, ease: 'linear' }, { at: 4300, turn: -0.6, pose: 'idle_breathe', dur: 500 }] }, kaelen: { looks: 'soren', keys: [{ at: 800, to: [600, 0], pose: 'recoil_skid', expression: 'shock', move: 'skid', dur: 600 }, { at: 1800, to: [980, 0], pose: 'dash_lean_blur', move: 'dash', dur: 500 }, { at: 2350, pose: 'reach', expression: 'shout', dur: 200 }] }, lira: { looks: 'soren', keys: [{ at: 900, pose: 'reach', expression: 'pain', dur: 300 }] } }, { backdrop: { glassAt: 2100 }, cues: [{ at: 780, sfx: 'punch', gain: 0.5 }, { at: 2150, sfx: ['door', 'freeze'], vfx: { type: 'frostcreep', at: [1130, 838], to: [1130, 300], dur: 900, amount: 1.6 } }, { at: 2500, sfx: 'bigHit', gain: 0.6 }] }),
      N('soren', { at: [1420, 0], face: 'warm' }), N('kaelen', { at: [980, 0], props: K2, pose: 'reach', face: 'pain' }),
      ...P(`247.6 warm/idle_breathe >kaelen @low !ice | Live, the two of you. Live free, in a world without chains! | Through the ice. They can only just hear it.`),
      L('247.7', 'shout', 'reach', 'SOREEEEEEEN!!', 'Both of them, and the ship has already gone.', { look: 'two' }),
    ]),
    scene({
      id: 'puting-barko', title: { tl: 'Ang Puting Barko', en: 'The White Ship' }, backdrop: { id: 'pale_scale_flagship', bridge: true }, ambience: 'silence', ambient: ['embers'], light: { rim: '#ffffff', side: 1, brightness: 1 }, score: 'farewell', cold: true,
      stand: { soren: { at: [800, 0], face: 'warm' } },
    }, [
      A(5600, 'soren', 'waist', 'extreme_closeup', { soren: { turn: 0.5, pose: 'weapon_lock_brace', expression: 'cold', keys: [{ at: 2100, expression: 'closed', dur: 700 }, { at: 3900, expression: 'warm', dur: 700 }] } }, { alone: true, cues: [{ at: 300, sfx: 'rumble', tremor: { dur: 5000, power: 0.4 } }, { at: 1500, sfx: 'heartbeat' }, { at: 3000, sfx: 'heartbeat' }] }),
      I({ id: 'memory' }, 4600, [{ at: 200, sfx: ['lullaby'] }, { at: 2400, sfx: 'choir' }], { ambience: 'silence' }),
      ...P(`+247.71 Soren warm/idle_breathe @face | ...Tandang Daki. Nakauwi na po ako. | ...Tandang Daki. I'm home. | To the light in the window, which is getting very large.`),
      { beats: () => [{ duration: 6400, cameraAngle: 'wide_establishing', planned: true, cast: [], light: { rim: '#ffffff', side: 1, brightness: 1 }, locationId: 'blood_eclipse_armada_sky', backdrop: { id: 'blood_eclipse_armada_sky', serpent: false, fleet: true, aloft: true, things: [ship([-500, 1300], 420, 1.5, { color: '#f2f6ff', fly: { to: [900, 1300, 520], dur: 2600 } })] }, camera: { from: { x: 800, y: 420, zoom: 1 }, to: { zoom: 1.18 }, ease: 'inOut' }, cues: [{ at: 200, sfx: ['gale', 'swell'] }, { at: 2600, sfx: ['bigHit', 'glass', 'sting'], flash: 'white', shake: 'cataclysm', hitStop: 400, vfx: [{ type: 'ring', at: [900, 400], amount: 4, color: '230,240,255' }, { type: 'shards', at: [900, 380], amount: 4, color: '220,235,255' }] }, { at: 3600, sfx: ['choir', 'glass'], vfx: [{ type: 'shards', at: [1100, 260], amount: 3, color: '255,214,150' }, { type: 'goldSparks', at: [900, 400], amount: 4 }] }] }] },
    ]),
    scene({
      id: 'daang-binuksan', title: { tl: 'Ang Daang Binuksan', en: 'The Road He Opened' }, backdrop: { id: 'storm_skiff_clouds' }, ambience: 'silence', ambient: ['motes', 'ash'], light: { rim: '#ffffff', side: 1, brightness: 0.95 }, grade: 'cold', score: 'farewell', cold: true, wind: 0.0016,
      stand: { kaelen: { at: [820, 0], props: ['bagaBack', 'hiltRing', 'bread'], pose: 'kneel', face: 'closed' }, lira: { at: [620, 40], pose: 'kneel', face: 'closed' }, tala: { at: [1100, 30], props: T, face: 'sad', looks: 'kaelen' }, zephyr: { at: [1330, 60], props: Z, face: 'sad', looks: 'kaelen' }, mayari: { at: [380, 60], props: M, face: 'closed' } },
    }, [
      A(6000, ['kaelen', 'lira', 'tala', 'zephyr', 'mayari'], 'wide', 'wide_establishing', { tala: { looks: 'kaelen', keys: [{ at: 2300, to: [980, 30], pose: 'walk_stride', move: 'walk', dur: 700 }, { at: 3200, pose: 'reach', dur: 600 }] }, zephyr: { looks: 'kaelen', keys: [{ at: 1500, pose: 'bow_down', dur: 800 }] } }, { ambience: 'silence', cues: [{ at: 700, sfx: 'glint', vfx: { type: 'petals', at: [800, 100], dur: 5200, amount: 1.4 } }] }),
      ...P(`
        +247.72 Zephyr sad/idle_breathe >kaelen @two | Hindi pa sumasara ang butas. Pero hindi magtatagal 'yan. | The hole hasn't closed yet. It won't stay open long. | He hates that he is the one who has to say it.
        248.1 angry/slashUp >tala @low !eclipse | We will not waste the road that Soren opened! Let's end this!! | He has tied the bread inside his shirt, over his heart.`),
      bird(4600, garuda([100, 1000], 900, 0.7, 1.5, { to: [900, 420, 160], at: 100, dur: 2300 }), [{ at: 200, sfx: ['roar', 'gale'], shake: 'heavy' }, { at: 2400, sfx: ['thunder', 'sting'], flash: 'white' }]),
    ]),
    // ------------------------------------------------------------------ p. 248
    scene({
      id: 'amihan-uno', title: { tl: 'Ang Unang Hari', en: 'The First King' }, backdrop: { id: 'architect_under_roots', throne: true, orbs: true }, ambience: 'dread', ambient: ['embers', 'rocks'], light: { rim: '#ffffff', side: -1, brightness: 0.94 }, grade: 'crimson', score: 'dread', env: 'cavern', cold: true,
      stand: { arkitekto: { at: [1420, 160], props: ['rings', 'halos'], face: 'smirk', eyeGlow: '#ffffff' }, kaelen: { at: [640, 0], props: WHOLE, face: 'angry' }, tala: { at: [420, 30], props: T2, face: 'angry' }, mayari: { at: [230, 60], props: M, face: 'cold' }, zephyr: { at: [60, 20], props: BOW, face: 'cold' }, bato: { at: [-130, 60], face: 'angry' }, lira: { at: [-300, 40], face: 'cold' } },
    }, [
      L('248.2', 'cold', 'idle_breathe', 'The First King, the Architect of Alapaap: Amihan-Uno!', 'The storyteller, giving him his name at last.', { look: 'wide' }),
      A(5200, 'arkitekto', 'wide', 'low_angle_hero', { arkitekto: { at: [820, 0], turn: -0.5, props: ['rings', 'halos'], y: 800, pose: 'channel', expression: 'smirk', eyeGlow: '#ffffff' } }, { alone: true, cues: [{ at: 300, sfx: ['gong', 'choir', 'rumble'], vfx: [{ type: 'mandala', at: [820, 420], kingdom: 'eclipse', dur: 4800, amount: 3 }, { type: 'heatdraw', at: 'arkitekto.chest', to: [820, 1000], dur: 4400, amount: 1.4 }] }] }),
      ...P(`
        248.3 smirk/channel >kaelen @low !sun | For a thousand years I have tended five kingdoms, like the crops in my field... and now you have carried all six Veritas Shards to me, of your own free will! | A farmer, pleased with the weather.
        +248.31 Tala angry/idle_breathe >arkitekto @two | Tao kami. Hindi kami palay. | We're people. We're not rice. | She thinks of her father, coughing up stone.
        +248.32 Arkitekto smirk/idle_breathe >tala @bust | Ganyan din ang sinabi ng lola ng lola mo. Tapos hiningi niya sa akin ang korona. | Your grandmother's grandmother said that, too. And then she asked me for the crown. | He remembers all of them. He was even fond of some.
        +248.33 Mayari cold/idle_breathe >kaelen @group | "Kapag nagbanggaan ang anim na dugo, magbubukas ang Libingan ng Unang Hari." ...Hindi pala hula 'yon. Mapa pala. 'Yang trono niya, 'yan ang libingan. | "When six bloods collide, the Tomb of the First King shall open." ...It was never a prophecy. It was a map. That throne of his... that's the tomb. | From the vision in the cistern. She has been turning it over for months.
        +248.34 Arkitekto cold/loom >mayari @face | ...Matalino ang isang 'to. | ...This one is clever. | For the first time, he isn't smiling.
        248.4 angry/slashUp >arkitekto @low !eclipse | We brought the stones, Amihan-Uno. But not to give them to you. To grind your throne to dust!! | Every name he has is in it.`),
    ]),
    scene({
      id: 'huling-labanan', title: { tl: 'Ang Huling Labanan', en: 'The Last Battle' }, backdrop: { id: 'five_crowns_colosseum', empty: true, fracture: 2, crackAt: -1 }, ambience: 'dread', ambient: ['embers', 'rocks'], light: { rim: BLOOD, side: 1, brightness: 1 }, grade: 'crimson', score: 'battle', cold: true,
      stand: { kaelen: { at: [560, 0], props: WHOLE, face: 'cold' }, arkitekto: { at: [1240, 0], props: ['rings', 'halos', 'greatspear'], face: 'cold', eyeGlow: '#ffffff' } },
    }, [
      R(last.wrap([
        ...last.face({ ms: 4600 }),
        ...last.round([['R', 'over', 'slip', 'heavy'], ['R', 'across', 'block'], ['R', 'low', 'hop'], ['L', 'over', 'block']]),
        ...last.surge('R', 'seal', { stands: true }),
        ...last.round([['R', 'over', 'block', 'heavy'], ['L', 'rise', 'back'], ['L', 'across', 'block'], ['R', 'kick', 'hit'], ['R', 'over', 'back', 'heavy']]),
        ...last.surge('L', 'eclipse', { stands: true }),
        ...last.round([['L', 'over', 'block', 'heavy'], ['L', 'across', 'back'], ['R', 'across', 'duck'], ['L', 'low', 'hit'], ['R', 'shoulder', 'hit', 'heavy']]),
      ])),
      N('kaelen', { at: [430, 20], props: WHOLE, pose: 'kneel', face: 'pain' }), N('arkitekto', { at: [1200, 0], props: ['rings', 'halos', 'greatspear'], face: 'smirk', eyeGlow: '#ffffff' }),
      ...P(`
        +248.51 Arkitekto smirk/loom >kaelen @low | Mahusay. Isang libong taon na mula nang may tumama sa akin. Pero tingnan mo... | Very good. It has been a thousand years since anybody touched me. But look... | He shows him the cut. It is already closing.
        +248.52 Kaelen pain/kneel >arkitekto @two | ...Hindi ako mag-isa. | ...I'm not alone. | He isn't boasting. He's just heard them land.`),
      A(6200, ['tala', 'mayari', 'zephyr', 'bato', 'kaelen'], 'wide', 'wide_establishing', { tala: { at: [250, 0], y: 100, props: T2, turn: 0.8, pose: 'dive', keys: [{ at: 200, y: 850, dur: 800, ease: 'linear' }, { at: 1010, pose: 'crouch', dur: 100 }, { at: 1900, pose: 'stance_low_guard', expression: 'cold', dur: 500 }] }, mayari: { at: [50, 60], y: 100, props: M, turn: 0.8, pose: 'dive', keys: [{ at: 400, y: 850, dur: 800, ease: 'linear' }, { at: 1210, pose: 'crouch', dur: 100 }, { at: 2100, pose: 'idle_breathe', dur: 500 }] }, zephyr: { at: [640, 90], y: 100, props: BOW, turn: 0.8, pose: 'dive', keys: [{ at: 600, y: 850, dur: 800, ease: 'linear' }, { at: 1410, pose: 'crouch', dur: 100 }, { at: 2300, pose: 'draw', dur: 500 }] }, bato: { at: [860, 60], y: 100, turn: 0.8, pose: 'dive', keys: [{ at: 800, y: 850, dur: 800, ease: 'linear' }, { at: 1610, pose: 'slamDown', dur: 120, ease: 'strike' }, { at: 2600, pose: 'stance_low_guard', dur: 500 }] }, kaelen: { looks: 'arkitekto', keys: [{ at: 3200, pose: 'stance_low_guard', expression: 'cold', dur: 800 }] } }, { score: 'rise', combat: true, cues: [{ at: 1010, sfx: ['bigHit', 'ignite'], vfx: { type: 'solar', at: [250, 838], dur: 1200, amount: 1.4 } }, { at: 1210, sfx: 'splash', vfx: { type: 'splash', at: [50, 838], amount: 2 } as never }, { at: 1410, sfx: 'gale', vfx: { type: 'windring', at: [640, 838], dur: 1600, amount: 1.4 } }, { at: 1650, sfx: ['bigHit', 'rumble'], shake: 'heavy', vfx: { type: 'ring', at: [860, 838], amount: 2.4, color: '255,190,90' } }] }),
    ]),
    // ------------------------------------------------------------------ p. 249
    scene({
      id: 'isasauli-namin', title: { tl: 'Isasauli Namin', en: 'We Give It Back' }, card: { kicker: { tl: 'Ikatatlumpu\'t Apat na Kabanata', en: 'Chapter Thirty-Four' }, tl: 'Ang Bukang-Liwayway ng Malayang Dagat', en: 'Dawn over a Free Sea', baybayin: 'ᜋᜎᜌ' },
      backdrop: { id: 'five_crowns_colosseum', empty: true, fracture: 2, crackAt: -1 }, ambience: 'dread', ambient: ['embers', 'rocks'], light: { rim: '#ffffff', side: -1, brightness: 1 }, grade: 'crimson', score: 'battle', cold: true,
      stand: { arkitekto: { at: [1420, 60], props: ['rings', 'halos', 'greatspear'], face: 'cold', eyeGlow: '#ffffff' }, kaelen: { at: [700, 0], props: WHOLE, face: 'cold' }, tala: { at: [490, 30], props: T2, face: 'cold' }, mayari: { at: [290, 60], props: M, face: 'cold' }, zephyr: { at: [100, 20], props: BOW, face: 'cold' }, bato: { at: [-90, 60], face: 'cold' }, lira: { at: [-260, 30], face: 'cold' } },
    }, [
      A(5200, ['tala', 'mayari', 'zephyr', 'bato', 'kaelen', 'arkitekto'], 'wide', 'wide_establishing', { tala: { pose: 'channel', expression: 'shout' }, mayari: { pose: 'channel', expression: 'shout' }, zephyr: { pose: 'draw' }, bato: { pose: 'slamUp', expression: 'shout' }, kaelen: { pose: 'coil_anticipation' }, arkitekto: { looks: 'kaelen' } }, { cues: [{ at: 300, sfx: ['ignite', 'choir'], vfx: { type: 'mandala', at: [490, 480], kingdom: 'fire', dur: 4700, amount: 1.4 } }, { at: 800, sfx: 'splash', vfx: { type: 'mandala', at: [290, 480], kingdom: 'water', dur: 4200, amount: 1.4 } }, { at: 1300, sfx: 'gale', vfx: { type: 'mandala', at: [100, 480], kingdom: 'wind', dur: 3700, amount: 1.4 } }, { at: 1800, sfx: 'rumble', vfx: { type: 'mandala', at: [-90, 480], kingdom: 'earth', dur: 3200, amount: 1.4 } }] }),
      ...P(`249.2 angry/command >tala @low !sun | Have you forgotten who shaped your Veritas Shards?! Your magic belongs to my blood. KNEEL!! | He doesn't raise his voice. He raises one finger.`),
      A(5000, ['arkitekto', 'kaelen', 'tala', 'mayari', 'zephyr', 'bato'], 'wide', 'high_angle_overlook', { arkitekto: { looks: 'kaelen', pose: 'command', expression: 'cold' }, kaelen: { pose: 'recoil', expression: 'pain', keys: [{ at: 700, pose: 'kneel', dur: 400 }] }, tala: { pose: 'recoil', expression: 'pain', keys: [{ at: 600, pose: 'kneel', dur: 400 }] }, mayari: { expression: 'pain', keys: [{ at: 750, pose: 'kneel', dur: 400 }] }, zephyr: { expression: 'pain', keys: [{ at: 650, pose: 'kneel', dur: 400 }] }, bato: { expression: 'pain', keys: [{ at: 900, pose: 'kneel', dur: 500 }] } }, { cues: [{ at: 500, sfx: ['gravity', 'gong'], shake: 'heavy', tremor: { dur: 4200, power: 0.7 }, vfx: [{ type: 'heatdraw', at: 'arkitekto.hand', to: 'tala.chest', dur: 4300, amount: 1.2 }, { type: 'gravity', at: 'arkitekto.chest', dur: 4300, amount: 2 }] }] }),
      N('kaelen', { at: [700, 0], props: WHOLE, pose: 'kneel', face: 'pain' }), N('tala', { at: [490, 30], props: T2, pose: 'kneel', face: 'pain' }), N('mayari', { at: [290, 60], props: M, pose: 'kneel', face: 'pain' }), N('zephyr', { at: [100, 20], props: Z, pose: 'kneel', face: 'pain' }), N('bato', { at: [-90, 60], pose: 'kneel', face: 'pain' }),
      ...P(`
        +249.21 Kaelen pain/kneel >tala @two | Lira... nasaan si Lira? | Lira... where's Lira? | Everyone with a stone is on their knees. He counts heads.
        +249.22 Tala pain/kneel >kaelen @bust | Wala siyang bato. ...Hindi siya nakikita ng Arkitekto! | She doesn't have a stone. ...The Architect can't see her! | It's the best news she's ever had to whisper.`),
    ]),
    scene({
      id: 'gumising-ka', title: { tl: 'Gumising Ka', en: 'Wake Up' }, backdrop: { id: 'blood_eclipse_armada_sky', serpent: true, fleet: false, shipDeck: true }, ambience: 'silence', ambient: ['motes', 'embers'], light: { rim: '#dfe8ff', side: 1, brightness: 0.95 }, grade: 'crimson', score: null, cold: true, wind: 0.0016,
      stand: { lira: { at: [800, 0], face: 'cold' } },
    }, [
      A(4800, 'lira', 'wide', 'wide_establishing', { lira: { at: [160, 0], turn: 0.9, expression: 'cold', keys: [{ at: 200, to: [800, 0], pose: 'dash_lean_blur', move: 'dash', dur: 2400, ease: 'linear' }, { at: 2800, pose: 'recoil', expression: 'shock', dur: 260 }, { at: 3700, pose: 'idle_breathe', expression: 'cold', dur: 600 }] } }, { alone: true, cues: [{ at: 500, sfx: 'step' }, { at: 1000, sfx: 'step' }, { at: 1500, sfx: 'step' }, { at: 2000, sfx: 'step' }, { at: 2800, sfx: 'rumble', vfx: { type: 'dust', at: [900, 838], amount: 1.6 } }] }),
      ...P(`+249.23 Lira sad/reach @bust | Hindi ka halimaw. Ninakaw lang ang puso mo. ...Alam ko ang pakiramdam ng ninanakawan. | You're not a monster. They only stole your heart. ...I know what it's like to be stolen from. | To an eye the size of a house.`),
      A(6000, 'lira', 'full', 'low_angle_hero', { lira: { turn: 0.5, pose: 'sing', expression: 'closed' } }, { alone: true, score: 'farewell', cues: [{ at: 300, sfx: ['lullaby', 'choir'], vfx: [{ type: 'choir', at: 'lira.chest', dur: 5600, amount: 2.4 }, { type: 'mandala', at: [800, 440], kingdom: 'water', dur: 5600, amount: 2.4 }] }] }),
      ...P(`249.3 shout/sing @low | Wake up, true Guardian of Kalayaan! Don't let a thief use your heart!! | Ten years old when they took her. Nobody has ever sung this loud.`),
      { beats: () => [{ duration: 6400, cameraAngle: 'wide_establishing', planned: true, cast: [], light: { rim: '#dfe8ff', side: 1, brightness: 1 }, backdrop: { serpent: true, roarAt: 1400, fleet: false, aloft: true }, camera: { from: { x: 800, y: 430, zoom: 1 }, to: { zoom: 1.14 }, ease: 'inOut' }, cues: [{ at: 300, sfx: 'heartbeat' }, { at: 1400, sfx: ['roar', 'sting', 'thunder'], flash: 'white', shake: 'cataclysm', tremor: { dur: 4400, power: 1 } }, { at: 3200, sfx: ['choir', 'swell'] }] }] },
    ]),
    // ------------------------------------------------------------------ pp. 249-250
    scene({
      id: 'ang-pagbasag', title: { tl: 'Ang Pagbasag', en: 'The Breaking' }, backdrop: { id: 'five_crowns_colosseum', empty: true, fracture: 2, crackAt: -1 }, ambience: 'dread', ambient: ['embers', 'rocks', 'motes'], light: { rim: GOLDEN, side: 1, brightness: 1.04 }, score: 'rise', cold: true,
      stand: { arkitekto: { at: [1420, 60], props: ['rings', 'greatspear'], face: 'shock', eyeGlow: '#ffffff' }, kaelen: { at: [700, 0], props: WHOLE, face: 'cold' }, tala: { at: [480, 30], props: T, face: 'cold' }, mayari: { at: [280, 60], props: M, face: 'cold' }, zephyr: { at: [90, 20], props: Z, face: 'cold' }, bato: { at: [-100, 60], face: 'cold' } },
    }, [
      A(5000, ['arkitekto', 'kaelen', 'tala', 'mayari', 'zephyr', 'bato'], 'wide', 'wide_establishing', { arkitekto: { looks: 'kaelen', pose: 'command', keys: [{ at: 700, pose: 'recoil', expression: 'shock', dur: 200 }, { at: 1500, pose: 'clutch', expression: 'pain', dur: 500 }] }, kaelen: { pose: 'kneel', keys: [{ at: 1900, pose: 'stance_low_guard', dur: 600 }] }, tala: { pose: 'kneel', keys: [{ at: 1700, pose: 'idle_breathe', dur: 600 }] }, mayari: { pose: 'kneel', keys: [{ at: 1900, pose: 'idle_breathe', dur: 600 }] }, zephyr: { pose: 'kneel', keys: [{ at: 2000, pose: 'idle_breathe', dur: 600 }] }, bato: { pose: 'kneel', keys: [{ at: 2100, pose: 'idle_breathe', dur: 600 }] } }, { cues: [{ at: 700, sfx: ['roar', 'glass', 'sting'], shake: 'cataclysm', vfx: [{ type: 'shards', at: 'arkitekto.chest', amount: 3, color: '255,240,200' }, { type: 'ring', at: 'arkitekto.feet', amount: 3, color: '255,217,138' }] }] }),
      ...P(`
        +249.31 Arkitekto shock/clutch >kaelen @bust | Ang mga bato... bakit sa kanila kayo sumusunod?! | The stones... why are you obeying THEM?! | A thousand years of never having to ask why.
        249.4 cold/offer >arkitekto @two !fire | We're nobody's slaves, and we are not slaves to your stones, Amihan-Uno! We are giving this power back to the world! | She opens her hand. So do the other three.`),
      A(6600, ['tala', 'mayari', 'zephyr', 'bato', 'kaelen'], 'wide', 'wide_establishing', { tala: { looks: 'kaelen', pose: 'bestow', expression: 'closed' }, mayari: { looks: 'kaelen', pose: 'bestow', expression: 'closed' }, zephyr: { looks: 'kaelen', pose: 'bestow', expression: 'closed' }, bato: { looks: 'kaelen', pose: 'bestow', expression: 'closed' }, kaelen: { turn: 0.7, pose: 'coil_anticipation', eyeGlow: '#ffe9b0', keys: [{ at: 2800, pose: 'slashUp', expression: 'cold', dur: 900 }] } }, { alone: true, steady: true, cues: [{ at: 300, sfx: 'choir', vfx: [{ type: 'bestow', at: 'kaelen.hand', to: 'tala.hand', dur: 5800, amount: 0.4, color: '255,150,80' }, { type: 'bestow', at: 'kaelen.hand', to: 'mayari.hand', dur: 5800, amount: 0.4, color: '120,190,255' }, { type: 'bestow', at: 'kaelen.hand', to: 'zephyr.hand', dur: 5800, amount: 0.4, color: '140,250,220' }, { type: 'bestow', at: 'kaelen.hand', to: 'bato.hand', dur: 5800, amount: 0.4, color: '255,200,110' }] }, { at: 3000, sfx: ['swell', 'gong'], vfx: { type: 'mandala', at: 'kaelen.chest', kingdom: 'eclipse', dur: 3400, amount: 3 } }] }),
      ...P(`249.5 cold/slashUp >arkitekto @low !eclipse | And I'm the one who breaks them, for good!! | Six colours in one blade. It is almost white.`),
      A(4600, ['kaelen', 'tala'], 'full', 'medium_two_shot', { kaelen: { looks: 'arkitekto', turn: 0.85, pose: 'coil_anticipation', expression: 'closed', keys: [{ at: 2600, expression: 'cold', dur: 400 }] }, tala: { at: [560, -20], turn: 0.85, pose: 'reach', expression: 'warm' } }, { alone: true, ambience: 'silence', score: null, cues: [{ at: 700, sfx: 'heartbeat' }, { at: 1900, sfx: 'heartbeat' }, { at: 3100, sfx: 'heartbeat' }] }),
      ...P(`
        +249.51 Tala warm/reach >kaelen @bust | Sabay tayo, panday. | Together, smith. | Her hand closes over his, on the hilt.
        +249.52 Kaelen warm/coil_anticipation >tala @face | Lagi naman. | We always are. | And the noise of the world comes back.`),
      A(7200, ['kaelen', 'tala', 'arkitekto'], 'wide', 'wide_establishing', { kaelen: { at: [520, 0], turn: 0.85, pose: 'coil_anticipation', eyeGlow: '#ffe9b0', keys: [{ at: 400, to: [1010, 0], pose: 'dash_lean_blur', move: 'dash', dur: 480 }, { at: 960, pose: 'slash_followthrough', expression: 'shout', dur: 120, ease: 'strike' }, { at: 4400, pose: 'idle_breathe', expression: 'cold', dur: 900 }] }, tala: { at: [400, 30], turn: 0.85, pose: 'coil_anticipation', keys: [{ at: 420, to: [880, 30], pose: 'dash_lean_blur', move: 'dash', dur: 480 }, { at: 960, pose: 'bestow', expression: 'shout', dur: 120 }, { at: 4300, pose: 'idle_breathe', dur: 900 }] }, arkitekto: { turn: -0.85, pose: 'stance_low_guard', expression: 'shock', keys: [{ at: 500, pose: 'slamUp', expression: 'shout', dur: 300 }, { at: 1000, pose: 'recoil', expression: 'shock', dur: 100 }, { at: 3300, pose: 'kneel_exhausted', dur: 1000 }] } }, { alone: true, combat: true, score: 'eclipse', cues: [{ at: 200, sfx: 'whoosh' }, { at: 1060, sfx: ['slash', 'plasma', 'glass', 'sting'], flash: 'invert', hitStop: 460, shake: 'cataclysm', vfx: [{ type: 'slash', at: [1340, 440], angle: -30, dur: 900, amount: 4, color: '255,236,180' }, { type: 'ring', at: [1400, 440], amount: 4, color: '255,236,180' }] }, { at: 1900, sfx: ['glass', 'shatter', 'choir'], flash: 'white', vfx: [{ type: 'shards', at: [1420, 400], amount: 3, color: '255,130,80' }, { type: 'shards', at: [1380, 340], amount: 3, color: '120,190,255' }, { type: 'shards', at: [1460, 340], amount: 3, color: '140,250,170' }, { type: 'goldSparks', at: [1420, 400], amount: 4 }] }, { at: 3400, sfx: 'toll' }] }),
      N('arkitekto', { at: [1400, 40], props: ['bleeding'], pose: 'kneel_exhausted', face: 'shock' }), N('kaelen', { at: [960, 0], props: WHOLE, face: 'cold' }), N('tala', { at: [760, 30], props: T, face: 'cold' }),
      ...P(`
        250.1 shock/kneel_exhausted >kaelen @two | Impossible... you gave up the power of the gods... for ordinary people...?! | Without the rings he's just very, very old.
        250.2 cold/idle_breathe >arkitekto @low | The world wasn't made for gods. It was made for the people who live in it, and love in it! | He sounds tired, and sure.
        +250.21 Arkitekto sad/kneel_exhausted >kaelen @bust | ...Natakot lang ako. Noong una. Akala ko, kapag hindi ko sila hinawakan nang mahigpit, mawawala silang lahat. | ...I was only afraid. At the beginning. I thought if I didn't hold them tight, I'd lose them all. | It's the only true thing he has said in a thousand years.
        +250.22 Kaelen sad/idle_breathe >arkitekto @face | Alam ko. Pero kailangan mo rin pala silang bitawan. | I know. But you had to let them go, in the end. | He let go of a hand, once. He knows both halves of this.`),
      A(6000, ['arkitekto', 'kaelen', 'tala'], 'wide', 'wide_establishing', { arkitekto: { looks: 'kaelen', expression: 'closed', keys: [{ at: 1500, opacity: 0, dur: 2800 }] }, kaelen: { looks: 'arkitekto', keys: [{ at: 4300, turn: -0.5, dur: 600 }] }, tala: { looks: 'arkitekto' } }, { alone: true, backdrop: { cleared: true }, light: { rim: DAWN, side: 1, brightness: 1.1 }, grade: 'gold', score: 'rise', cues: [{ at: 0, sfx: 'swell', flash: 'white' }, { at: 1500, sfx: ['choir', 'gale'], vfx: [{ type: 'ashBurst', at: [1260, 600], amount: 2.4 }, { type: 'petals', at: [1100, 100], dur: 4300, amount: 2.6 }, { type: 'goldSparks', at: [1260, 500], amount: 3 }] }] }),
    ]),
    scene({
      id: 'unang-umaga', title: { tl: 'Ang Unang Umaga', en: 'The First Morning' }, backdrop: { id: 'alapaap_golden_clouds' }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.06 }, score: 'farewell', cold: true, wind: 0.001,
      stand: { kaelen: { at: [820, 0], props: ['bagaBack', 'hiltRing', 'bread'], face: 'sad' }, lira: { at: [600, 40], face: 'sad' }, tala: { at: [1080, 40], props: ['uncloaked'], face: 'sad' }, zephyr: { at: [360, 60], props: Z, face: 'warm' }, mayari: { at: [1330, 60], face: 'warm' } },
    }, [
      A(5600, ['kaelen', 'lira', 'tala', 'zephyr', 'mayari'], 'wide', 'wide_establishing', { kaelen: { away: true, turn: 0.3 }, lira: { away: true, turn: 0.3 }, tala: { away: true, turn: -0.3 }, zephyr: { away: true, turn: 0.4 }, mayari: { away: true, turn: -0.4 } }, { cues: [{ at: 600, sfx: 'swell' }, { at: 2600, sfx: 'choir', gain: 0.5 }] }),
      ...P(`
        +250.23 Mayari warm/offer >zephyr @two | Wala na ang tubig sa kamay ko. ...Magaan. | The water's gone from my hands. ...They're light. | She turns them over, and over again.
        +250.24 Lira sad/idle_breathe >kaelen @two | Tinitingnan ko kung may puting barko, Kuya. | I'm looking for a white ship, Brother. | She's been scanning since the sun came up.
        +250.25 Kaelen sad/clutch >lira @bust | Ako rin. | So am I. | Neither of them says anything else about it.`),
      A(6000, ['kaelen', 'lira'], 'full', 'medium_two_shot', { kaelen: { looks: 'lira', pose: 'heels', keys: [{ at: 900, pose: 'heelsOffer', dur: 700 }] }, lira: { looks: 'kaelen', pose: 'heels', keys: [{ at: 2400, pose: 'heelsEat', expression: 'sad', dur: 700 }] } }, { alone: true, cues: [{ at: 1200, sfx: 'crackle', gain: 0.4 }, { at: 1800, sfx: 'lullaby', gain: 0.6 }] }),
      ...P(`+250.26 Kaelen warm/heels >lira @two | Hati tayo. ...At iiwan natin ang isa para sa kanya. | We'll share it. ...And we'll leave a piece for him. | Three pieces, laid out on the stone. The wind doesn't take the third.`),
    ]),
    // ------------------------------------------------------------------ p. 250
    scene({
      id: 'makalipas-ang-isang-taon', title: { tl: 'Makalipas ang Isang Taon', en: 'One Year Later' }, backdrop: { id: 'alapaap_grand_gate' }, ambience: 'plaza', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.06 }, score: 'hearth',
      stand: { zephyr: { at: [360, 40], props: Z, face: 'shock' }, tala: { at: [1010, 0], props: ['uncloaked'], face: 'warm' }, kaelen: { at: [780, 0], props: K2, face: 'warm' }, mayari: { at: [160, 60], face: 'warm' }, bato: { at: [1280, 60], face: 'warm' }, lira: { at: [570, 80], face: 'warm' } },
    }, [
      L('250.3', 'warm', 'idle_breathe', 'One year later, at the new Council of a free Kalayaan.', 'The storyteller, with the window open.', { look: 'wide' }),
      ...P(`
        250.4 shock/idle_breathe >kaelen @group | Are you two sure you don't want a seat on the Council? You'd rather go wandering round the borders?! | He has a stack of paper up to his chin.
        +250.41 Hiraya smirk/idle_breathe >zephyr @two | Hayaan mo na sila, Haring Zephyr. May labimpitong petisyon ka pa tungkol sa mga kambing. | Let them be, King Zephyr. You still have seventeen petitions about goats. | She brought them in herself.
        +250.42 Lira warm/idle_breathe >kaelen @two | Susulat ako araw-araw, Kuya! At kapag hindi ka sumagot, ipapadala ko si Zephyr! | I'll write every day, Brother! And if you don't write back, I'll send Zephyr! | She is learning to heal. She has ink on her nose.`),
    ]),
    scene({
      id: 'bawat-salita', title: { tl: 'Bawat Salita', en: 'Every Word' }, backdrop: { id: 'coral_bridge_and_pasig_ulap' }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: -1, brightness: 1.06 }, score: 'hearth', wind: 0.001,
      stand: { tala: { at: [920, 0], props: ['uncloaked'], face: 'warm' }, kaelen: { at: [660, 0], props: K2, face: 'warm' } },
    }, [
      A(5200, ['tala', 'kaelen'], 'wide', 'wide_establishing', { tala: { at: [520, 0], turn: 0.8, keys: [{ at: 200, to: [1020, 0], pose: 'walk_stride', move: 'walk', dur: 4600, ease: 'linear' }] }, kaelen: { at: [280, 30], turn: 0.8, keys: [{ at: 200, to: [760, 30], pose: 'walk_stride', move: 'walk', dur: 4600, ease: 'linear' }] } }, { cues: [{ at: 600, sfx: 'step', gain: 0.4 }, { at: 1500, sfx: 'step', gain: 0.4 }, { at: 2400, sfx: 'step', gain: 0.4 }, { at: 3300, sfx: 'step', gain: 0.4 }] }),
      N('tala', { at: [1020, 0], props: ['uncloaked'], face: 'smirk' }), N('kaelen', { at: [760, 30], props: K2, face: 'warm' }),
      ...P(`
        250.5 smirk/idle_breathe >kaelen @two | Do you still remember everything you promised me, smith? | She stops, on the exact stone where they first saw two moons.
        250.6 warm/reach >tala @bust | Every word, and every day, and every heartbeat, Tala. Come on. We have a lot of new mornings to forge. | He remembers all of it. He gets to.`),
      A(5600, ['tala', 'kaelen'], 'wide', 'wide_establishing', { tala: { looks: 'kaelen', keys: [{ at: 500, pose: 'reach', dur: 600 }, { at: 1700, away: true, dur: 500 }] }, kaelen: { looks: 'tala', pose: 'reach', keys: [{ at: 1700, away: true, dur: 500 }] } }, { cues: [{ at: 900, sfx: 'swell', vfx: { type: 'petals', at: [800, 60], dur: 4600, amount: 2.4 } }] }),
      L('250.7', 'warm', 'idle_breathe', 'And so ended the war of the shattered firmament. But not the story.', 'The storyteller closes one book. There is another one under it.', { tl: 'At doon nagwakas ang digmaan ng nabasag na kalangitan. Pero hindi ang kuwento.', look: 'wide' }),
    ]),
  ],
};
