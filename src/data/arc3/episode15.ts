import type { Episode, PropId } from '../../types/episode';
import { DAWN } from '../arc2/kit';
import { bout } from '../bout';
import { power, teller } from '../tell';
import { CAST3 } from './cast';
import { ARMED, ARMED2, BOW, EMERALD, K, K2, M, ship, T, T2, Z } from './gear';
import { TEXT } from './script';

const { line: L, act: A, run: R, now: N, see: I, scene, pages: P } = teller('a3e15', TEXT, CAST3);
const PALE = '#cfe0ff'; const DEEP = '#8fd0ff'; const SUNFIRE = '#ff8a3a';
const BARE: PropId[] = ['noRibbon'];

/** Two crowns, two parents, and a room full of water. */
const crowns = bout('Queen Amihan vs. Emperor Magiting', { who: 'reyna', props: ['tideHalberd'], rim: DEEP, trail: 'frost', reach: 380 }, { who: 'magiting', props: ['solarGreatsword'], rim: SUNFIRE, trail: 'solar', reach: 400 }, { x: [380, 1240], stage: { ambience: 'river', light: { rim: SUNFIRE, side: 1, brightness: 1 } } });

export const episode15: Episode = {
  id: 'arc3-ep15', number: 15,
  title: { tl: 'Ang Paghihiwalay sa Pusod ng Dagat', en: 'The Parting at the Heart of the Sea' },
  synopsis: {
    tl: 'Bumalik si Lira, ngunit hindi siya kilala. Sa ilalim ng dagat, dalawang korona ang nagbanggaan, at isang prinsesa ang nagsara ng pinto ng apoy upang mabuhay ang iba.',
    en: 'Lira is back, but she does not know him. Beneath the sea two crowns collide, and a princess closes a door of fire so that everybody else can live.',
  },
  endCard: { kicker: { tl: 'Sa susunod:', en: 'Next:' }, tl: 'Ang Pagkakanulo sa Puno ng Mundo', en: 'The Betrayal at the World-Tree', baybayin: 'ᜊᜎᜒᜆᜒ' },
  scenes: [
    // ------------------------------------------------------------------ pp. 211-213
    scene({
      id: 'kudeta-ng-bakal', title: { tl: 'Ang Kudeta ng Bakal', en: 'The Iron Coup' }, card: { kicker: { tl: 'Ikadalawampu\'t Limang Kabanata', en: 'Chapter Twenty-Five' }, tl: 'Ang Kudeta ng Bakal', en: 'The Iron Coup', baybayin: 'ᜊᜃᜎ᜔' },
      backdrop: { id: 'silver_blood_loom_chamber', loomBroken: true }, ambience: 'dread', ambient: ['embers', 'motes'], light: { rim: PALE, side: 1, brightness: 1 }, score: 'battle', cold: true, env: 'cavern',
      stand: { soren: { at: [560, 0], face: 'cold' }, executioner: { at: [900, 0], props: ['cleaver'], face: 'angry' }, guard: { at: [1370, 60], face: 'shock' }, kaelen: { at: [330, 100], props: ARMED }, lira: { at: [180, 220], props: ['collar', 'noRibbon'] } },
    }, [
      A(5200, ['soren', 'executioner'], 'wide', 'wide_establishing', { executioner: { turn: -0.8, pose: 'slamUp', keys: [{ at: 500, pose: 'slamDown', expression: 'shout', dur: 130, ease: 'strike' }, { at: 1500, pose: 'recoil', expression: 'pain', dur: 300 }, { at: 2600, pose: 'fallen', dur: 600 }] }, soren: { turn: 0.85, pose: 'coil_anticipation', keys: [{ at: 380, to: [620, 80], pose: 'evadeR', move: 'dash', dur: 240 }, { at: 1200, pose: 'throwOut', expression: 'shout', dur: 140, ease: 'strike' }, { at: 2200, pose: 'grab', expression: 'angry', dur: 260 }] } }, { combat: true, cues: [{ at: 620, sfx: ['bigHit', 'shatter'], shake: 'heavy', vfx: { type: 'debris', at: [620, 838], amount: 2 } }, { at: 1320, sfx: ['chain', 'freeze', 'sting'], hitStop: 120, vfx: [{ type: 'whip', at: 'soren.hand', to: 'executioner.chest', dur: 1500, hold: true }, { type: 'shards', at: [900, 460], amount: 1.8, color: '190,226,255' }] }, { at: 2900, sfx: ['bigHit', 'chain'], shake: 'heavy', vfx: { type: 'dust', at: [900, 838], amount: 2 } }] }),
      N('executioner', { at: [980, 60], pose: 'fallen', face: 'pain' }), N('soren', { at: [780, 0], face: 'cold' }),
      A(3000, ['soren', 'guard'], 'full', 'low_angle_hero', { soren: { turn: 0.7, keys: [{ at: 300, pose: 'stomp', dur: 500 }, { at: 1300, pose: 'slashUp', expression: 'cold', dur: 700 }] }, guard: { looks: 'soren', pose: 'recoil' } }, { cues: [{ at: 650, sfx: 'step', shake: 'light' }, { at: 1500, sfx: 'chain', vfx: { type: 'aura', at: 'soren.hand', dur: 1500, amount: 1.2, color: '190,120,255' } }] }),
      ...P(`
        211.2 shout/slashUp >guard @low !ice | Look at your Grand Inquisitor! He broke the first law of the Pale Scale! From this hour, I arrest Malachi and Vane... and I will sit as Commander of the Order! | He holds up the rotten arm for all of them to see.`),
      A(2800, ['guard', 'soren'], 'wide', 'wide_establishing', { guard: { looks: 'soren', keys: [{ at: 700, pose: 'kneel', expression: 'cold', dur: 700 }] }, soren: { looks: 'guard' } }, { cues: [{ at: 1200, sfx: ['step', 'clash'], gain: 0.6 }] }),
      ...P(`211.3 shout/kneel >soren @two | As you command, Commander Soren!! | A hundred knees on one stone floor.`),
      A(5400, ['kaelen', 'lira'], 'full', 'medium_two_shot', { kaelen: { props: K, looks: 'lira', keys: [{ at: 200, to: [400, 200], pose: 'dash_lean_blur', move: 'dash', dur: 500 }, { at: 900, pose: 'kneel', expression: 'warm', dur: 600 }, { at: 1800, pose: 'bestowKneel', dur: 600 }] }, lira: { looks: 'kaelen', props: BARE, expression: 'neutral' } }, { alone: true, score: 'reading', cues: [{ at: 2600, sfx: ['click', 'chain', 'glass'], vfx: { type: 'sparks', at: 'lira.neck' as never, amount: 0.6 } }] }),
      N('kaelen', { at: [400, 200], props: K, pose: 'kneel', face: 'warm' }), N('lira', { at: [200, 220], props: BARE, face: 'neutral' }),
      ...P(`211.4 warm/kneel >lira @two | Lira! It's over... your Brother Kaelen is here! | He has said it in his head every night since Bantay-Bato.`),
      L('211.5', 'neutral', 'idle_breathe', '...Who are you, sir? How do you know my name?', 'Polite. That is what does it.', { look: 'face', to: 'kaelen' }),
      A(3600, 'kaelen', 'waist', 'extreme_closeup', { kaelen: { turn: -0.5, pose: 'kneel', keys: [{ at: 700, expression: 'shock', dur: 300 }, { at: 2300, expression: 'sad', dur: 700 }] } }, { alone: true, ambience: 'silence', score: null, cues: [{ at: 700, sfx: 'heartbeat' }, { at: 2000, sfx: 'heartbeat' }] }),
      ...P(`
        212.1 sad/reach >lira @bust | Lira... it's me, your brother! This is your ribbon, from Bantay-Bato. Don't you remember me?! | He holds out his arm as if it were a letter.
        212.2 warm/reach >kaelen @two | I feel at ease with you... but I don't remember anything, before I woke up in that room yesterday. I'm sorry. | She has touched the ribbon. She doesn't know why she did.`),
      N('kaelen', { at: [400, 200], props: K, face: 'angry' }),
      ...P(`
        212.3 angry/point >soren @low | Soren! I've taken the collar off her... why isn't Lira's memory coming back?! | On his feet before the first word.
        212.4 cold/idle_breathe >kaelen @over | Because the Chrono-Seal is written in the flow of her blood, Kaelen. I did it so that she would forget the fear, and the pain, of Tandang Daki's death. | He believes it was a kindness. He is less sure than he was this morning.
        212.5 cold/crossed >kaelen @bust | I give her back to you now, because you kept your word. But do not think we are allies. I will clean the Pale Scale... and after that, I will still destroy all six of the Veritas Shards in this world! | Every word measured. Only the eyes are late.`),
      A(2800, ['soren', 'kaelen', 'guard', 'lira'], 'wide', 'dutch_combat', { soren: { pose: 'recoil', turn: 0.8 }, kaelen: { pose: 'cradle', turn: -0.6, expression: 'shock' }, guard: { pose: 'recoil', turn: 0.8 }, lira: { pose: 'recoil', expression: 'shock' } }, { rot: -5, cues: [{ at: 300, sfx: ['bigHit', 'rumble', 'shatter'], shake: 'cataclysm', tremor: { dur: 2400, power: 0.8 }, vfx: [{ type: 'debris', at: [1500, 500], amount: 3 }, { type: 'splash', at: [1500, 700], amount: 2.4 }] }] }),
      ...P(`212.6 shock/point >soren @two | Commander Soren! An explosion in the Chamber of the Stone... the Stone of the Earth has been stolen!! | One minute into the new command.`),
      A(3600, ['assassin', 'soren'], 'wide', 'wide_establishing', { assassin: { at: [1240, 200], turn: 0.8, eyeGlow: '#9fe0ff', keys: [{ at: 400, to: [1700, 260], pose: 'dash_lean_blur', move: 'dash', dur: 700 }, { at: 1250, to: [2000, 300], y: 1300, pose: 'dive', leap: 140, dur: 900, move: 'hop' }], leaves: true }, soren: { looks: [1800, 200], keys: [{ at: 600, pose: 'throwOut', expression: 'angry', dur: 160, ease: 'strike' }] } }, { alone: true, cues: [{ at: 400, sfx: 'whoosh', vfx: { type: 'aura', at: 'assassin.hand', dur: 1800, amount: 1.4, color: '255,180,80' } }, { at: 1900, sfx: 'splash', vfx: { type: 'splash', at: [1900, 820], amount: 2.4 } }] }),
      A(2600, ['bato', 'tala', 'zephyr'], 'full', 'wide_establishing', { bato: { at: [1500, 100], turn: 0.7, expression: 'shock', keys: [{ at: 300, pose: 'reach', dur: 400 }] }, tala: { at: [560, 200], props: T, turn: 0.7 }, zephyr: { at: [380, 90], props: Z, turn: 0.7 } }, { cues: [] }),
      ...P(`
        213.1 shock/clutch >soren @bust | My father's Stone of the Earth!! The killers of the Sunken Court took it, while we were fighting each other! | She is looking at black water where the thief went in.
        213.2 angry/clutch >kaelen @two | The Sunken Court?! Then Mayari's mother used our raid, to steal the Stone of the Earth! | He was starting to forgive that house.
        213.3 cold/point >kaelen @low | Leave the Bastion now, Kaelen! The next time our paths cross above ground, there will be no debt left to stop me! | It is an order to run, wearing the clothes of a threat.`),
      A(4400, ['kaelen', 'lira', 'tala', 'zephyr'], 'wide', 'wide_establishing', { kaelen: { looks: 'lira', keys: [{ at: 300, pose: 'kneel', dur: 500 }, { at: 1900, pose: 'reachLow', expression: 'warm', dur: 600 }] }, lira: { looks: 'kaelen', keys: [{ at: 1300, to: [270, 200], pose: 'walk_stride', move: 'walk', dur: 700 }, { at: 2200, pose: 'reach', expression: 'warm', dur: 500 }] } }, { cues: [{ at: 200, sfx: 'rumble', tremor: { dur: 4000, power: 0.3 } }] }),
      ...P(`213.4 warm/cradle >lira @two | Just hold on to my shoulder, Lira. Even if you don't remember me yet, I will never, ever let go of you again! | Over his shoulder, already running.`),
      ...P(`+213.41 Lira shock/clutch >soren @bust | Sandali lang po! Kayo po... kayo po ang nagpainom sa akin ng tubig kagabi, nang hindi ako makatulog. Salamat po. | Please wait! You... you're the one who brought me water last night, when I couldn't sleep. Thank you, sir. | She turns back for it, because someone taught her manners.
        +213.42 Soren sad/idle_breathe >lira @face | ...Umalis ka na, bata. Bago ko pa mabago ang isip ko. | ...Go, child. Before I change my mind. | He looks at the floor until she has gone.`),
      L('213.5', 'warm', 'idle_breathe', '...Yes, Brother Kaelen.', 'She tries the word. It fits better than it should.', { look: 'face', to: 'kaelen' }),
    ]),
    // ------------------------------------------------------------------ the night between
    scene({
      id: 'unang-gabi', title: { tl: 'Ang Unang Gabi', en: 'The First Night' }, backdrop: { id: 'northern_pine_campfire', peace: true }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: '#ff9a4a', side: 1, brightness: 0.98 }, score: 'hearth', view: 8,
      stand: { zephyr: { at: [1240, 40], props: [...Z, 'bread'], face: 'warm' }, tala: { at: [1020, 110], props: ['uncloaked'], face: 'sad' }, kaelen: { at: [620, 20], props: K, pose: 'heels', face: 'warm', looks: 'lira' }, lira: { at: [400, 30], props: BARE, pose: 'heels', looks: 'kaelen' } },
    }, [
      A(4600, ['zephyr', 'kaelen', 'lira'], 'full', 'medium_two_shot', { zephyr: { looks: 'lira', keys: [{ at: 200, to: [840, 40], pose: 'walk_stride', move: 'walk', dur: 1500, ease: 'linear' }, { at: 1900, pose: 'offer', expression: 'warm', dur: 600 }] }, lira: { looks: 'zephyr', keys: [{ at: 2600, pose: 'bestowKneel', expression: 'warm', dur: 600 }] } }, { cues: [{ at: 500, sfx: 'step', gain: 0.4 }, { at: 1100, sfx: 'step', gain: 0.4 }] }),
      N('zephyr', { at: [1160, 60], props: Z, face: 'warm' }), N('lira', { at: [400, 30], props: ['noRibbon', 'bread'], pose: 'heels' }),
      ...P(`
        +213.51 Lira neutral/heels >kaelen @two | Kuya Kaelen... sino po si Tandang Daki? Sabi ng lalaking may tanikala, wala na siya. Bakit po ang bigat ng dibdib ko, kung hindi ko naman siya kilala? | Brother Kaelen... who is Tandang Daki? The man with the chains said he is gone. Why is my chest so heavy, if I don't even know him? | The bread is still whole in her hands.
        +213.52 Kaelen warm/heels >lira @bust | Siya ang nagpalaki sa atin. Isang matandang panday na mas maingay pang humilik kaysa sa bulusan, at laging nasusunog ang sinaing niya. | He raised us. An old blacksmith who snored louder than his own bellows, and burned the rice every single night. | He starts out smiling, so that he can get to the end.
        +213.53 Lira neutral/heels >kaelen @face | Mabait po ba siya sa akin? | Was he kind to me? | Afraid of the answer.
        +213.54 Kaelen sad/heels >lira @two | Ikaw ang paborito niya. Itinatabi niya sa iyo ang pinakamalaking piraso ng tinapay, tapos sasabihin niya sa aking daga raw ang kumain. | You were his favorite. He used to hide the biggest piece of bread for you, and tell me the rats had eaten it. | It gets away from him on the word "rats".
        +213.55 Lira warm/heels >kaelen @bust | ...Kung ganoon po, gusto ko siyang maalala. Kahit masakit. | ...Then I want to remember him. Even if it hurts. | She breaks the bread, and gives him the bigger half.
        +213.56 Kaelen warm/heels >lira @face | Maaalala mo siya, bunso. Hanggang sa araw na iyon, ako na muna ang aalala para sa ating dalawa. | You will, little one. Until that day, I'll do the remembering for both of us. | He, of all people. He knows what it costs.`),
      A(4800, ['lira', 'kaelen'], 'full', 'medium_two_shot', { lira: { props: BARE, looks: 'kaelen', keys: [{ at: 300, to: [500, 30], pose: 'heels', dur: 900 }, { at: 1600, expression: 'closed', dur: 900 }] }, kaelen: { looks: 'lira', keys: [{ at: 1500, pose: 'bestowKneel', dur: 800 }] } }, { alone: true, cues: [{ at: 900, sfx: 'lullaby', gain: 0.6 }] }),
      A(3600, ['tala', 'kaelen'], 'full', 'medium_two_shot', { tala: { looks: 'kaelen', keys: [{ at: 200, to: [880, 60], pose: 'walk_stride', move: 'walk', dur: 1000 }, { at: 1500, pose: 'heels', expression: 'sad', dur: 800 }] }, kaelen: { looks: 'lira', pose: 'heels' } }),
      N('tala', { at: [880, 60], props: ['uncloaked'], pose: 'heels', face: 'sad' }), N('kaelen', { at: [620, 20], props: K, pose: 'heels', face: 'sad' }),
      ...P(`
        +213.57 Tala sad/heels >kaelen @two | Galit ka ba kay Soren? | Are you angry with Soren? | Low, so as not to wake her.
        +213.58 Kaelen sad/heels >tala @over | Binura niya ang alaala ni Lira dahil akala niya ay awa iyon. Paano ako magagalit sa taong hindi na tinuruan kung paano magmahal? | He wiped Lira's memory because he thought it was mercy. How do I hate somebody who was never taught how to love? | He has been arguing it with himself all day.
        +213.59 Tala warm/heels >kaelen @bust | Magalit ka kung kailangan mo. Pero iwan mong bukas ang pinto. Baka isang gabi, umuwi siya. | Be angry, if you need to. But leave the door open. One of these nights, he might come home. | She is talking about her own brother as well.`),
      A(4200, ['zephyr', 'tala', 'kaelen', 'lira'], 'wide', 'high_angle_overlook', { zephyr: { looks: 'lira' }, tala: { looks: 'kaelen' }, kaelen: { looks: 'lira' }, lira: { expression: 'closed' } }, { cues: [{ at: 600, sfx: 'gale', gain: 0.2 }] }),
    ]),
    // ------------------------------------------------------------------ p. 214
    scene({
      id: 'ang-laso', title: { tl: 'Ang Laso', en: 'The Ribbon' }, card: { kicker: { tl: 'Ikadalawampu\'t Anim na Kabanata', en: 'Chapter Twenty-Six' }, tl: 'Ang Landas Patungong Karagatan', en: 'The Road to the Sea', baybayin: 'ᜇᜄᜆ᜔' },
      backdrop: { id: 'lupa_bato_golden_terraces' }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.04 }, score: 'reading',
      stand: { kaelen: { at: [620, 0], props: K, pose: 'kneel', face: 'warm', looks: 'lira' }, lira: { at: [800, 20], props: BARE, looks: 'kaelen' }, bato: { at: [1290, 40], face: 'warm' }, tala: { at: [1060, 100], props: T }, zephyr: { at: [330, 90], props: Z } },
    }, [
      A(5600, ['kaelen', 'lira'], 'waist', 'medium_two_shot', { kaelen: { looks: 'lira', pose: 'kneel', keys: [{ at: 700, props: undefined, pose: 'bestowKneel', dur: 700 } as never, { at: 3900, pose: 'kneel', dur: 600 }] }, lira: { looks: 'kaelen', keys: [{ at: 2800, expression: 'warm', dur: 700 }] } }, { alone: true, cues: [{ at: 900, sfx: 'lullaby', gain: 0.6 }] }),
      N('kaelen', { at: [620, 0], props: K2, pose: 'kneel', face: 'warm' }), N('lira', { at: [800, 20], props: [], face: 'warm' }),
      ...P(`214.2 warm/kneel >lira @two | This ribbon still looks better on you than on my arm, little one. | He ties it the way he has always tied it: slightly crooked.`),
      N('kaelen', { at: [560, 0], props: K2, face: 'cold' }),
      ...P(`
        214.3 cold/offer >tala @group | I'll stay here in Lupa-Tibay for now, to lead the miners, and take our government back from the corrupt merchants. | Dust to the eyebrows, and ten years older than last week.
        214.4 cold/idle_breathe >kaelen @over | The Chrono-Seal on Lira's memory is made of time and water. Only the Spring of First Memory in the palace of Lulan-Tubig, or the tree in Gubat-Lunti, can heal her! | She had the old books read to her as a child. Finally, a use for them.`),
      A(2800, 'kaelen', 'waist', 'medium_two_shot', { kaelen: { turn: 0.5, pose: 'offer', keys: [{ at: 1200, expression: 'shock', dur: 250 }] } }, { alone: true, score: 'dread', cues: [{ at: 500, sfx: 'hum', vfx: { type: 'aura', at: 'kaelen.hand', dur: 2300, amount: 1, color: '255,70,90' } }] }),
      ...P(`
        214.5 shock/offer >tala @two | Look at the pearl Mayari gave me... the middle is turning the color of blood! Her life is in danger, in Lulan-Tubig! | It is beating in his hand, much too fast.
        214.6 cold/clutch >kaelen @bust | Queen Amihan must know by now that Mayari helped us in the North... and the stolen Stone of the Earth is in the Queen's hands too! | One, two, three. She lays it out like cards.
        214.7 cold/point >kaelen @low !wind | Then there's only one place for us to go. We dive, to the heart of the Southern Sea! | He is already walking to the ship.`),
    ]),
    // ------------------------------------------------------------------ p. 215
    scene({
      id: 'trono-ng-kailaliman', title: { tl: 'Ang Trono ng Kailaliman', en: 'The Throne of the Deep' }, backdrop: { id: 'moon_cistern_sanctuary' }, ambience: 'cistern', ambient: ['motes'], light: { rim: DEEP, side: -1, brightness: 0.96 }, score: 'water', env: 'cavern',
      stand: { reyna: { at: [1120, 0], props: ['tideHalberd'], face: 'cold', looks: 'mayari' }, mayari: { at: [560, 0], pose: 'heels', props: ['cuffs'], face: 'cold', looks: 'reyna' } },
    }, [
      L('215.1', 'cold', 'idle_breathe', 'The palace of the deep. The throne of Queen Amihan Alon, of Lulan-Tubig.', 'The storyteller, under three miles of sea.', { look: 'wide' }),
      ...P(`
        215.2 cold/loom >mayari @low | You told Prince Amihan-Bata the secret of the Water-Mirror, and you let the vessel of Karimlan escape. Do you know the punishment for betraying the crown, Mayari? | Perfectly even. Her left hand is hidden in her sleeve.
        215.3 angry/heels >reyna @bust | What I am doing is to save you, and our kingdom, Mother! Look at your hand. Two Veritas Shards are destroying your blood! The Architect in Alapaap is only using you! | On her knees, and not lowering her eyes.`),
      ...P(`
        +215.31 Inang-Reyna cold/loom >mayari @bust | Noong taong ipinanganak ka, isinara ng mga hari ng lupa ang lahat ng daungan sa atin. Tatlong daang bata ng ating dagat ang inilibing ko. Isinumpa kong hindi na ako magmamakaawa kailanman. | The year you were born, the kings of the land closed every harbor to us. I buried three hundred children of our sea. I swore I would never beg again. | It is the first time she has ever told her.
        +215.32 Mayari sad/heels >reyna @face | At ilang batang ulila ang gagawin ninyo ngayon, Ina, para hindi na kayo magmakaawa? | And how many orphans will you make now, Mother, so that you never have to? | Not an accusation. She really wants to know.`),
      A(3600, 'reyna', 'waist', 'medium_two_shot', { reyna: { turn: -0.5, keys: [{ at: 700, pose: 'clutch', expression: 'pain', dur: 500 }, { at: 2500, pose: 'loom', expression: 'cold', dur: 600 }] } }, { alone: true, cues: [{ at: 800, sfx: 'heartbeat', vfx: { type: 'aura', at: 'reyna.hand', dur: 2600, amount: 1.3, color: '190,120,255' } }] }),
    ]),
    // ------------------------------------------------------------------ the oath
    scene({
      id: 'ang-sumpa', title: { tl: 'Ang Sumpa', en: 'The Oath' }, backdrop: { id: 'alapaap_sky_galleon_deck', night: true }, ambience: 'sky', ambient: ['motes'], light: { rim: '#ffb07a', side: 1, brightness: 0.96 }, score: 'reading', view: -8, wind: 0.0008,
      stand: { tala: { at: [900, 0], props: ['uncloaked'], face: 'sad' }, kaelen: { at: [240, 40], props: K2, looks: 'tala' } },
    }, [
      A(4200, ['kaelen', 'tala'], 'full', 'wide_establishing', { kaelen: { looks: 'tala', keys: [{ at: 300, to: [620, 20], pose: 'walk_stride', move: 'walk', dur: 1700, ease: 'linear' }] }, tala: { turn: 0.8, keys: [{ at: 2200, looks: 'kaelen', expression: 'warm', dur: 600 }] } }, { cues: [{ at: 500, sfx: 'step', gain: 0.5 }, { at: 1200, sfx: 'step', gain: 0.5 }] }),
      ...P(`
        +215.51 Kaelen warm/idle_breathe >tala @two | Hindi ka rin makatulog? | You can't sleep either? | He leaves her room to say no.
        +215.52 Tala sad/idle_breathe >kaelen @bust | Noong bata ako, binibilang ko mula sa bintana ang mga layag ng plota ni Ama. Akala ko noon, mga parol iyon na pauwi sa akin. | When I was small, I used to count the sails of my father's fleet from my window. I thought they were lanterns, coming home to me. | She tells it to the horizon.
        +215.53 Kaelen neutral/idle_breathe >tala @over | Natatakot ka bang makaharap siya ulit? | Are you afraid to face him again? | Plainly, as he would ask about a burn.
        +215.54 Tala sad/clutch >kaelen @face | Natatakot akong mahal ko pa rin siya. | I'm afraid that I still love him. | There. It is out.
        +215.55 Kaelen warm/idle_breathe >tala @two | Hindi kasalanan iyon, Tala. Iyon nga ang dahilan kung bakit ka naiiba sa kanila. | That isn't a sin, Tala. It's the reason you are not like them. | He has never been more sure of anything.
        +215.56 Tala cold/offer >kaelen @low | Kung ganoon, magsumpaan tayo. Saan man tayo mapunta, hindi natin hahayaang gamitin ng Arkitekto ang mga taong mahal natin. | Then let's swear an oath. Wherever we end up, we will never let the Architect use the people we love. | She holds out her hand, palm up, a small flame standing in it.
        +215.57 Kaelen warm/offer >tala @over | At babalikan natin ang isa't isa. Isama mo iyon. | And we always come back for each other. Put that in as well. | His hand goes over the flame. It does not burn him.`),
      A(5200, ['kaelen', 'tala'], 'waist', 'medium_two_shot', { kaelen: { looks: 'tala', pose: 'offer', keys: [{ at: 2600, expression: 'closed', dur: 700 }] }, tala: { looks: 'kaelen', pose: 'offer', keys: [{ at: 2600, expression: 'closed', dur: 700 }] } }, { sweep: [-16, 16], cues: [{ at: 400, sfx: ['ignite', 'swell'], gain: 0.6, vfx: [{ type: 'goldSparks', at: 'tala.hand', amount: 1.6 }] }] }),
      ...P(`
        +215.58 Tala warm/clutch >kaelen @bust | Isinusumpa ko. | I swear it. | Softly. It is the most serious thing she owns.
        +215.59 Kaelen warm/idle_breathe >tala @face | Isinusumpa ko. | I swear it. | And he means to keep it.`),
    ]),
    // ------------------------------------------------------------------ p. 216
    scene({
      id: 'pagsisid', title: { tl: 'Ang Pagsisid', en: 'The Dive' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'river', ambient: ['motes'], light: { rim: '#ff9a5a', side: 1, brightness: 1.03 }, score: 'sky', wind: 0.0022,
      stand: { kaelen: { at: [1040, 0], props: K2 }, lira: { at: [840, 90], face: 'shock' }, zephyr: { at: [1330, 30], props: Z }, tala: { at: [480, 0], props: T } },
    }, [
      A(4200, ['kaelen', 'lira', 'zephyr'], 'wide', 'wide_establishing', { kaelen: { turn: 0.8, keys: [{ at: 400, pose: 'reachUp', dur: 600 }] }, lira: { turn: 0.7 }, zephyr: { turn: 0.7, pose: 'weapon_lock_brace' } }, { cues: [{ at: 900, sfx: ['hum', 'splash', 'swell'], vfx: [{ type: 'beam', at: 'kaelen.hand', to: [1700, 700], dur: 3000, amount: 1.4, color: '120,200,255' }, { type: 'tide', at: [1700, 780], dur: 3000, amount: 2 }] }] }),
      ...P(`
        216.1 warm/point >kaelen @two | The water is opening, in the middle of the whirlpool! The magic in Mayari's pearl still works! | He has to shout it over an ocean turning round.
        216.2 shock/point >zephyr @bust | Wait... that thick smoke, on the western sea... those aren't clouds! That's the Grand Fleet of my father, Emperor Magiting!! | The red sails. She counted them from her window as a child.`, { cues: [] }),
      { beats: () => [{ duration: 3800, cameraAngle: 'wide_establishing', planned: true, cast: [], light: { rim: SUNFIRE, side: 1, brightness: 0.95 }, grade: 'crimson', backdrop: { id: 'alapaap_golden_clouds', things: [ship([300, 1300], 200, 1.1, { color: '#8c1420', fly: { to: [700, 1200, 180], dur: 3800 } }), ship([1200, 1800], 420, 1, { color: '#8c1420', fly: { to: [1500, 1700, 400], dur: 3800 } }), ship([-200, 2200], 600, 1, { color: '#8c1420' })] }, camera: { from: { x: 800, y: 420, zoom: 1.05 }, to: { zoom: 1.14 }, ease: 'inOut' }, cues: [{ at: 300, sfx: 'gong' }, { at: 1800, sfx: 'gong' }] }] },
      ...P(`
        216.3 angry/clutch >tala @two | The army of Apoy-Bayan followed the stolen Stone of the Earth here! | Someone meant them to. He can feel the hand in it.
        216.4 shout/command >kaelen @low !fire | We have to reach Mayari and Queen Amihan before two kingdoms collide at the bottom of the sea!! | The deck is already tipping under her.`),
      A(3600, ['tala', 'kaelen', 'lira', 'zephyr'], 'wide', 'dutch_combat', { tala: { turn: 0.8, pose: 'weapon_lock_brace' }, kaelen: { turn: -0.6, pose: 'cradle' }, lira: { turn: 0.7, pose: 'reach' }, zephyr: { turn: 0.8, pose: 'weapon_lock_brace', expression: 'shout' } }, { rot: 11, grade: 'cold', cues: [{ at: 300, sfx: ['gale', 'splash'], shake: 'heavy', vfx: [{ type: 'speedlines', dur: 3000, color: '150,210,255' }, { type: 'splash', at: [800, 780], amount: 3 }] }, { at: 1800, sfx: 'splash', vfx: { type: 'tide', at: [800, 780], dur: 1700, amount: 3 } }] }),
    ]),
    // ------------------------------------------------------------------ pp. 217-218
    scene({
      id: 'dalawang-korona', title: { tl: 'Dalawang Korona', en: 'Two Crowns' }, backdrop: { id: 'moon_cistern_sanctuary' }, ambience: 'cistern', ambient: ['motes'], light: { rim: DEEP, side: 1, brightness: 0.98 }, score: 'dread', env: 'cavern',
      stand: { reyna: { at: [1180, 0], props: ['tideHalberd'], face: 'angry' }, mayari: { at: [830, 60], props: ['cuffs'], pose: 'heels', face: 'shock' } },
    }, [
      ...P(`217.1 shout/slashUp >mayari @low !water | I know the stone is poisoning my body, Mayari! So before the First King rises in Alapaap, I will wake the Leviathan, drown the whole continent, and save Lulan-Tubig! | Blue in one hand, amber in the other. The veins are black to the elbow.`),
      A(4600, ['kaelen', 'tala', 'zephyr', 'mayari', 'reyna'], 'wide', 'wide_establishing', { kaelen: { at: [-300, 60], props: ARMED2, turn: 0.85, expression: 'shout', keys: [{ at: 900, to: [560, 40], pose: 'dash_lean_blur', move: 'dash', dur: 900 }, { at: 1900, pose: 'slamDown', dur: 140, ease: 'strike' }, { at: 2900, pose: 'idle_breathe', expression: 'cold', dur: 500 }] }, tala: { at: [-460, 0], props: T2, turn: 0.85, keys: [{ at: 1200, to: [320, 0], pose: 'dash_lean_blur', move: 'dash', dur: 900 }, { at: 2200, pose: 'idle_breathe', dur: 400 }] }, zephyr: { at: [-600, 80], props: BOW, turn: 0.85, keys: [{ at: 1400, to: [80, 80], pose: 'dash_lean_blur', move: 'dash', dur: 900 }, { at: 2400, pose: 'idle_breathe', expression: 'cold', dur: 400 }] }, mayari: { props: M, looks: 'kaelen', keys: [{ at: 2200, pose: 'idle_breathe', expression: 'warm', dur: 600 }] }, reyna: { looks: 'kaelen', keys: [{ at: 400, pose: 'recoil', expression: 'shock', dur: 300 }] } }, { cues: [{ at: 100, sfx: ['bigHit', 'splash', 'shatter'], shake: 'cataclysm', vfx: [{ type: 'splash', at: [-60, 760], amount: 3 }, { type: 'debris', at: [0, 600], amount: 2 }] }, { at: 2030, sfx: ['clash', 'chain'], vfx: { type: 'sparks', at: [790, 640], amount: 1.4 } }] }),
      ...P(`217.2 warm/idle_breathe >kaelen @two | Kaelen! Tala! Zephyr! You came! | She had told herself they wouldn't.`),
      A(3600, ['zephyr', 'reyna'], 'full', 'medium_two_shot', { zephyr: { props: BOW, looks: 'reyna', keys: [{ at: 200, to: [900, -80], pose: 'walk_stride', move: 'walk', dur: 2400, ease: 'linear' }] }, reyna: { looks: 'zephyr', pose: 'loom', expression: 'cold' }, kaelen: { looks: 'zephyr' } }, { ambience: 'silence', cues: [{ at: 500, sfx: 'step' }, { at: 1300, sfx: 'step' }, { at: 2100, sfx: 'step' }] }),
      L('217.2', 'cold', 'idle_breathe', 'For twelve years you kept me alive on a shadow, Queen. I swore I would stand here and make you pay... but I didn\'t come for revenge. I came for your daughter.', 'The bow stays down. It is the hardest thing he has ever carried.', { who: 'Zephyr', id: 'a3e15_p217_09_zephyr', tl: 'Labindalawang taon mo akong pinaasa sa isang anino, Reyna. Isinumpa kong sisingilin kita rito... pero hindi ako naparito para maghiganti. Naparito ako para sa anak mo.', to: 'reyna', look: 'bust' }),
      ...P(`
        +217.21 Inang-Reyna sad/idle_breathe >zephyr @bust | ...Mukha ng kapatid mo ang pinili ko, dahil iyon lang ang bagay na hindi mo kayang saktan. Sa lahat ng nagawa ko, iyon ang hindi ako pinatutulog. | ...I chose your sister's face, because it was the one thing you could never strike. Of all that I have done, that is the one that keeps me awake. | For a moment there is a woman under the crown.
        217.3 shout/reach >reyna @group | Queen Amihan, stop the ritual! My father's whole army is already at the reef. The Architect used your theft of the Stone of the Earth, to give Apoy-Bayan a reason to invade you! | It all comes out in one breath, because the roof is starting to creak.`),
      A(4600, ['reyna', 'mayari', 'tala', 'kaelen'], 'wide', 'worm_eye_cathedral', { reyna: { turn: -0.4, keys: [{ at: 500, pose: 'recoil', expression: 'shock', dur: 300 }] }, mayari: { pose: 'recoil' }, tala: { pose: 'recoil' }, kaelen: { pose: 'weapon_lock_brace' } }, { cues: [{ at: 400, sfx: ['bigHit', 'glass', 'rumble'], shake: 'cataclysm', tremor: { dur: 4000, power: 0.8 }, vfx: [{ type: 'shards', at: [800, 200], amount: 3, color: '190,230,255' }, { type: 'drips', at: [800, 260], amount: 3 }] }, { at: 2200, sfx: ['bigHit', 'steam'], shake: 'heavy', vfx: [{ type: 'steam', at: [300, 500], amount: 3 }, { type: 'fire', at: [240, 700], dur: 2200, amount: 2 }] }] }),
      A(5200, 'magiting', 'wide', 'low_angle_hero', { magiting: { at: [40, 0], props: ['solarGreatsword'], turn: 0.8, expression: 'cold', keys: [{ at: 500, to: [420, 0], pose: 'walk_stride', move: 'walk', dur: 3400, ease: 'linear' }, { at: 4000, pose: 'loom', dur: 500 }] }, zephyr: { at: [900, 160] }, kaelen: { at: [790, 120], looks: 'magiting' }, tala: { at: [640, 60], looks: 'magiting', expression: 'shock' } }, { score: 'battle', cues: [{ at: 700, sfx: 'step', shake: 'light' }, { at: 1700, sfx: 'step', shake: 'light' }, { at: 2700, sfx: 'step', shake: 'light' }, { at: 300, sfx: 'ignite', vfx: { type: 'aura', at: 'magiting.feet', dur: 4800, amount: 1.2, color: '255,120,50' } }] }),
      L('218.1', 'cold', 'idle_breathe', 'Emperor Magiting Solis of Apoy-Bayan. Keeper of the Stone of Fire!', 'The storyteller, as if she had just stepped back.', { look: 'wide' }),
      ...P(`
        218.2 shout/point >reyna @low !fire | Queen Amihan! Your killers took the Stone of the Earth. Give it to me now, before I turn your whole ocean to steam! | The water at his boots is already boiling.
        218.3 shout/reach >magiting @two | FATHER!! Don't do this. It's a trap, set by the Architect in Alapaap!! | She runs straight in front of the sword.
        218.4 cold/idle_breathe >tala @bust | Get out of my way, Tala! You do not understand how little time is left in my chest! | He coughs, once, and hides it badly.`),
    ]),
    // ------------------------------------------------------------------ pp. 219-220
    scene({
      id: 'pusod-ng-dagat', title: { tl: 'Ang Pusod ng Dagat', en: 'The Heart of the Sea' }, backdrop: { id: 'moon_cistern_sanctuary' }, ambience: 'river', ambient: ['rain', 'embers'], light: { rim: SUNFIRE, side: 1, brightness: 1 }, score: 'battle', cold: true, env: 'cavern', wind: 0.0006,
      stand: { reyna: { at: [380, 0], props: ['tideHalberd'], face: 'angry' }, magiting: { at: [1240, 0], props: ['solarGreatsword'], face: 'angry' } },
    }, [
      R(crowns.wrap([
        ...crowns.face({ ms: 4600 }),
        ...crowns.round([['L', 'across', 'block'], ['R', 'over', 'block', 'heavy'], ['L', 'low', 'hop'], ['R', 'across', 'back']], { vfx: [{ type: 'steam', at: [800, 600], amount: 2.4 }] }),
        ...crowns.surge('L', 'water', { stands: true }),
        ...crowns.surge('R', 'sun', { stage: { score: 'battle' } }),
        ...crowns.round([['L', 'over', 'block'], ['R', 'rise', 'back'], ['R', 'over', 'hit', 'heavy']], {}),
      ])),
      N('reyna', { at: [560, 0], pose: 'kneel_exhausted', face: 'pain', props: [] }), N('magiting', { at: [1180, 0], props: ['solarGreatsword', 'shardEarth'], face: 'cold' }), N('mayari', { at: [180, 60], props: M, face: 'shock' }), N('zephyr', { at: [-100, 100], props: Z, face: 'shock' }), N('kaelen', { at: [-340, 0], props: K2, face: 'shock' }), N('lira', { at: [-520, 90], face: 'shock' }), N('tala', { at: [860, 120], props: T, face: 'shock' }),
      L('219.1', 'shout', 'reach', 'MOTHEEEER!!', 'It is the first time in her life she has not said "my Queen".', { look: 'bust', to: 'reyna' }),
      A(4600, ['mayari', 'reyna'], 'full', 'medium_two_shot', { mayari: { looks: 'reyna', keys: [{ at: 100, to: [400, 20], pose: 'dash_lean_blur', move: 'dash', dur: 450 }, { at: 700, pose: 'kneel', expression: 'sad', dur: 500 }] }, reyna: { looks: 'mayari', keys: [{ at: 1900, pose: 'bestowKneel', expression: 'warm', dur: 900 }] } }, { alone: true, score: 'farewell', cues: [{ at: 200, sfx: 'rumble', tremor: { dur: 4200, power: 0.4 } }, { at: 2400, sfx: 'glint', vfx: { type: 'aura', at: 'reyna.hand', dur: 2200, amount: 1.4, color: '110,180,255' } }] }),
      ...P(`219.2 warm/kneel >mayari @face | Take the crown, Mayari... and forgive me, Prince of the Wind... save our people! | She is looking past her daughter, at a boy with odd eyes. Then only at her daughter.`),
      A(3400, ['reyna', 'mayari'], 'full', 'medium_two_shot', { reyna: { looks: 'mayari', pose: 'kneel', keys: [{ at: 700, pose: 'fallen', expression: 'closed', dur: 1300 }] }, mayari: { looks: 'reyna', pose: 'kneel', keys: [{ at: 1200, pose: 'cradle', expression: 'closed', dur: 700 }] }, zephyr: { expression: 'sad' } }, { alone: true, ambience: 'silence', cues: [{ at: 1200, sfx: 'toll', gain: 0.6, vfx: { type: 'goldSparks', at: [560, 700], amount: 1 } }] }),
      A(4000, ['magiting', 'tala', 'kaelen', 'mayari'], 'wide', 'wide_establishing', { magiting: { looks: 'tala' }, tala: { looks: 'magiting' }, mayari: { looks: [900, 300], pose: 'recoil' }, kaelen: { pose: 'cradle', turn: -0.6 } }, { score: 'dread', cues: [{ at: 200, sfx: ['rumble', 'splash', 'glass'], shake: 'cataclysm', tremor: { dur: 3800, power: 1 }, vfx: [{ type: 'splash', at: [300, 300], amount: 3 }, { type: 'debris', at: [500, 300], amount: 3 }, { type: 'tide', at: [200, 700], dur: 3600, amount: 3 }] }] }),
      ...P(`219.3 cold/offer >tala @low | Come with me, now, Tala... and I will stop our fleet's guns, so that your friends, and the people of the Water, can escape! | A bargain. He has no other language left for "I am afraid for you".`),
      L('219.4', 'shout', 'reach', 'TALA, DON\'T!!', 'He knows that look. He has seen it on an old man\'s face, on the other side of a door.', { look: 'bust', to: 'tala' }),
      A(4600, ['tala', 'kaelen'], 'wide', 'wide_establishing', { tala: { props: T2, looks: 'kaelen', keys: [{ at: 400, expression: 'sad', dur: 700 }, { at: 1600, expression: 'warm', dur: 700 }, { at: 2500, pose: 'channel', expression: 'cold', dur: 600 }, { at: 3300, pose: 'bestow', expression: 'shout', dur: 200 }] }, kaelen: { at: [-240, 0], looks: 'tala', keys: [{ at: 700, to: [330, 0], pose: 'dash_lean_blur', move: 'dash', dur: 1700 }] }, reyna: { at: [120, 260], leaves: true } }, { ambience: 'silence', score: 'farewell', cues: [{ at: 900, sfx: 'heartbeat' }, { at: 1900, sfx: 'heartbeat' }, { at: 3350, sfx: ['ignite', 'glass', 'sting'], flash: 'ember', shake: 'heavy', vfx: [{ type: 'solar', at: [600, 838], dur: 1300, amount: 2.4 }, { type: 'goldSparks', at: [600, 500], amount: 3 }] }] }),
    ]),
    scene({
      id: 'pader-ng-abong-araw', title: { tl: 'Ang Pader ng Abong-Araw', en: 'The Wall of Solar Ash' }, backdrop: { id: 'moon_cistern_sanctuary', glassAt: -1 }, ambience: 'river', ambient: ['embers'], light: { rim: '#ffd27a', side: 1, brightness: 1.02 }, score: 'farewell', cold: true, env: 'cavern',
      stand: { tala: { at: [1010, 200], props: T2, face: 'warm' }, magiting: { at: [1420, 320], props: ['solarGreatsword'], face: 'sad' }, kaelen: { at: [560, 0], props: K2, face: 'shock' } },
    }, [
      ...P(`
        220.1 warm/bestow >kaelen @two !sun | I'll keep our oath from inside the Palace of Fire, Kaelen! I will never let the Architect use my father! | Smiling, so that he will remember her smiling.
        220.2 shout/bestow >kaelen @bust | Get stronger, in Gubat-Lunti... and wait for me to come back!! | It cracks on the last word.`),
      A(5200, ['kaelen', 'tala'], 'full', 'medium_two_shot', { kaelen: { looks: 'tala', keys: [{ at: 200, to: [820, 30], pose: 'dash_lean_blur', move: 'dash', dur: 500 }, { at: 800, pose: 'reach', expression: 'sad', dur: 500 }] }, tala: { looks: 'kaelen', keys: [{ at: 1400, pose: 'reach', expression: 'sad', dur: 700 }, { at: 3700, opacity: 0.15, dur: 1300 }] } }, { alone: true, ambience: 'silence', cues: [{ at: 1500, sfx: 'choir', gain: 0.7 }, { at: 2200, sfx: 'heartbeat' }, { at: 3700, sfx: 'ignite', gain: 0.6, vfx: [{ type: 'solar', at: [900, 838], dur: 1500, amount: 2 }, { type: 'goldSparks', at: [900, 460], amount: 2 }] }] }),
      N('tala', { at: [2600, 900] }), N('magiting', { at: [2700, 900] }),
      L('220.3', 'sad', 'clutch', 'This is the second time someone has closed a door of fire to save my life...', 'Forehead on the warm glass.', { look: 'face' }),
      L('220.4', 'shout', 'shove', 'I\'LL COME BACK FOR YOU, IN THE CAPITAL OF FIRE, TALAAAAA!!', 'Both fists on the wall while the sea comes in behind him.', { look: 'low', cues: [{ at: 900, sfx: ['splash', 'rumble'], shake: 'heavy', tremor: { dur: 3000, power: 0.8 }, vfx: { type: 'tide', at: 'kaelen.feet', dur: 4200, amount: 2.4 } }, { at: 3800, sfx: 'swell' }] }),
    ]),
    // ------------------------------------------------------------------ lights on the water
    scene({
      id: 'mga-ilaw-sa-tubig', title: { tl: 'Mga Ilaw sa Tubig', en: 'Lights on the Water' }, backdrop: { id: 'alapaap_sky_galleon_deck', night: true }, ambience: 'river', ambient: ['motes', 'embers'], light: { rim: DEEP, side: -1, brightness: 0.96 }, grade: 'cold', score: 'farewell', wind: 0.0006,
      stand: { mayari: { at: [900, 0], props: M, face: 'sad' }, zephyr: { at: [1230, 50], props: Z, face: 'sad', looks: 'mayari' }, kaelen: { at: [450, 40], props: K2, face: 'sad' }, lira: { at: [260, 60], face: 'sad' } },
    }, [
      ...P(`
        +220.51 Zephyr sad/idle_breathe >mayari @two | Nakalabas ang huling bangka. Tatlong libong tao ng Lulan-Tubig, ligtas sa ibabaw. | The last boat is out. Three thousand people of Lulan-Tubig, safe on the surface. | He counted them himself, twice.
        +220.52 Kaelen sad/clutch >zephyr @bust | Tumigil ang mga kanyon dahil sumama siya. Si Tala ang bumili ng bawat isa sa kanila. | The guns stopped because she went with him. Tala paid for every single one of them. | There is still ash on his palms.
        +220.53 Mayari sad/clutch >zephyr @face | Zephyr... paano ipagluluksa ang isang inang kinatatakutan mo? | Zephyr... how do you mourn a mother you were afraid of? | The crown is in her hands. She has not put it on.
        +220.54 Zephyr sad/idle_breathe >mayari @over | Ipagluksa mo muna ang inang tumawag sa pangalan mo sa huli. Darating din ang oras para sa iba pa. | Mourn the one who said your name, at the end. There will be time for the rest of her. | He knows this road. He has only just walked it.`),
      A(6000, ['mayari', 'zephyr'], 'full', 'medium_two_shot', { mayari: { turn: 0.5, keys: [{ at: 500, pose: 'offer', expression: 'closed', dur: 900 }, { at: 3800, pose: 'idle_breathe', expression: 'sad', dur: 900 }] }, zephyr: { looks: 'mayari', keys: [{ at: 1800, pose: 'bow_down', expression: 'closed', dur: 900 }] } }, { alone: true, cues: [{ at: 700, sfx: 'choir', gain: 0.6, vfx: [{ type: 'goldSparks', at: 'mayari.hand', amount: 2 }, { type: 'petals', at: [800, 300], dur: 5000, amount: 1.4 }] }] }),
      ...P(`
        +220.55 Mayari sad/idle_breathe >zephyr @bust | Hindi pa ako handang maging reyna. | I'm not ready to be a queen. | Said to the only person who won't argue.
        +220.56 Zephyr warm/offer >mayari @two | Hindi pa rin ako handang maging hari. Sabay na lang tayong matuto. | I'm not ready to be a king, either. We'll just have to learn together. | He lifts the crown out of her hands and holds it there until she nods.
        +220.57 Lira sad/reach >kaelen @bust | Kuya Kaelen... babalik po ba si Ate Tala? | Brother Kaelen... is Sister Tala coming back? | She has taken hold of two of his fingers.
        +220.58 Kaelen cold/idle_breathe >lira @face | Nangako kaming babalikan ang isa't isa. Kung hindi siya makalabas... ako ang papasok. | We promised to come back for each other. If she can't get out... then I will go in. | Quietly. It is already decided.`),
    ]),
    // ------------------------------------------------------------------ p. 221
    scene({
      id: 'pampang-ng-gubat-lunti', title: { tl: 'Ang Pampang ng Gubat-Lunti', en: 'The Shore of Gubat-Lunti' }, card: { kicker: { tl: 'Ikadalawampu\'t Pitong Kabanata', en: 'Chapter Twenty-Seven' }, tl: 'Ang mga Ugat ng Nagdurugong Puno', en: 'The Roots of the Bleeding Tree', baybayin: 'ᜄᜓᜊᜆ᜔' },
      backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.03 }, score: 'forest', wind: 0.001,
      stand: { mayari: { at: [1120, 0], props: M, face: 'sad' }, zephyr: { at: [1360, 60], props: Z, face: 'sad' }, kaelen: { at: [560, 0], props: K2, pose: 'kneel', face: 'sad' }, lira: { at: [730, 10], face: 'warm' } },
    }, [
      ...P(`
        221.2 cold/point >zephyr @two | We have reached the shore of Gubat-Lunti. In the heart of that forest stands the Tree of the World... the Balete-Ina. | A crown that is three days old, and a voice that has not slept.
        221.3 warm/kneel >lira @two | Just hold on a little longer, little one. Hiraya said the sap of the Balete-Ina can wash away the seal that Soren put on your memory. | He is fixing a ribbon that does not need fixing.
        221.4 warm/touch >kaelen @bust | Don't be sad, Brother Kaelen. My mind hasn't come back yet, but my heart can tell that I'm safe beside you. | She pats his head, because it seems like what he needs.`),
    ]),
    scene({
      id: 'punong-barko-ng-apoy', title: { tl: 'Ang Punong-Barko ng Apoy', en: 'The Flagship of Fire' }, backdrop: { id: 'pale_scale_flagship' }, ambience: 'engine', ambient: ['embers'], light: { rim: SUNFIRE, side: -1, brightness: 0.95 }, grade: 'gold', score: 'dread', cold: true, env: 'cavern',
      stand: { tala: { at: [560, 0], props: ['uncloaked'], face: 'sad', looks: 'magiting' }, magiting: { at: [1060, 0], face: 'cold' } },
    }, [
      ...P(`
        221.5 sad/reach >magiting @two | You have the Stone of the Earth now, Father. But if you try to use two stones at once, like Queen Amihan, the curse will kill you too! | She has seen what it does to a hand.
        221.6 cold/idle_breathe >tala @bust | I no longer care if my own body burns, Tala. I must join the strength of the five kingdoms, before the seal in Alapaap opens! | He says it to the window. He cannot say it to her.`),
      A(3200, ['magiting', 'tala'], 'full', 'medium_two_shot', { magiting: { turn: 0.7, keys: [{ at: 500, pose: 'recoil', expression: 'pain', dur: 260 }, { at: 1700, pose: 'clutch', dur: 400 }] }, tala: { looks: 'magiting', keys: [{ at: 900, to: [820, 20], pose: 'reach', move: 'dash', expression: 'shock', dur: 500 }] } }, { alone: true, cues: [{ at: 550, sfx: 'heartbeat' }, { at: 1500, sfx: 'heartbeat' }] }),
      ...P(`
        +221.61 Tala shock/reach >magiting @two | Ama! Kailan pa po kayo umuubo nang ganyan? | Father! How long have you been coughing like that? | For one second she is six years old.
        +221.62 Magiting cold/clutch >tala @bust | Alikabok lang ng digmaan. ...Kumain ka na ba, anak? | Only the dust of war. ...Have you eaten, child? | His fist stays closed, so she won't see what is in it.
        +221.63 Tala sad/idle_breathe >magiting @over | Sampung taon na mula nang huli ninyo akong tanungin niyan. | It's been ten years since you last asked me that. | She doesn't know whether to laugh.
        +221.64 Magiting sad/idle_breathe >tala @face | ...Alam ko. | ...I know. | The two hardest words in the Empire.`),
    ]),
    // ------------------------------------------------------------------ pp. 221-223
    scene({
      id: 'mga-bantay-gubat', title: { tl: 'Ang mga Bantay-Gubat', en: 'The Forest\'s Guardians' }, backdrop: { id: 'gubat_diwa_bioluminescent_canopy' }, ambience: 'cavern', ambient: ['motes'], light: { rim: EMERALD, side: 1, brightness: 0.98 }, score: 'forest',
      stand: { zephyr: { at: [980, 0], props: BOW, face: 'cold' }, kaelen: { at: [700, 40], props: ARMED2 }, mayari: { at: [440, 0], props: M }, lira: { at: [220, 80] } },
    }, [
      ...P(`221.7 shout/draw >kaelen @low | Be careful! The trees are moving by themselves... the forest knows we're here! | Nothing up there is wind. He would know.`),
      A(5200, ['panther', 'kaelen', 'zephyr'], 'wide', 'wide_establishing', { panther: { at: [1700, 200], y: 330, beast: 'wall_crawl', turn: -0.8, scale: 0.95, keys: [{ at: 900, to: [1330, 40], y: 860, beast: 'pounce', dur: 800 }, { at: 1800, beast: 'gape', dur: 300 }, { at: 3200, beast: 'stalk', dur: 700 }] }, kaelen: { turn: 0.85, keys: [{ at: 1500, pose: 'stance_low_guard', dur: 250 }] }, zephyr: { looks: 'panther', keys: [{ at: 1500, to: [820, 100], pose: 'evadeR', move: 'dash', dur: 350 }] }, mayari: { looks: [1300, 0] }, lira: { looks: [1300, 0], keys: [{ at: 1500, pose: 'recoil', expression: 'shock', dur: 300 }] } }, { score: 'battle', cues: [{ at: 200, sfx: 'rumble', gain: 0.5 }, { at: 1700, sfx: ['bigHit', 'roar'], shake: 'heavy', vfx: [{ type: 'dust', at: [1330, 838], amount: 2, color: '90,160,80' }, { type: 'petals', at: [1300, 400], dur: 3000, amount: 2 }] }] }),
      ...P(`222.1 shout/stance_low_guard >zephyr @two | Don't cut the forest's beasts too deep! Remember, the druids feel every wound their guardians take! | He turns the sword in his hands until only the flat of it faces the teeth.`),
      A(5600, ['kaelen', 'panther', 'zephyr'], 'wide', 'wide_establishing', { panther: { at: [1330, 40], beast: 'haunch_coil', turn: -0.8, scale: 0.95, keys: [{ at: 700, to: [980, 20], beast: 'pounce', dur: 650 }, { at: 1420, beast: 'reel', dur: 260 }, { at: 1500, to: [1380, 60], beast: 'reel', dur: 900 }, { at: 3300, beast: 'stalk', dur: 900 }] }, kaelen: { turn: 0.85, pose: 'coil_anticipation', keys: [{ at: 900, to: [760, 0], pose: 'slide', move: 'dash', dur: 350 }, { at: 1330, pose: 'slash_followthrough', expression: 'shout', dur: 100, ease: 'strike' }, { at: 2800, pose: 'stance_low_guard', dur: 700 }] }, zephyr: { at: [560, 100], looks: 'panther', keys: [{ at: 2100, pose: 'draw', dur: 300 }, { at: 2700, pose: 'loose', dur: 90 }] } }, { combat: true, cues: [{ at: 700, sfx: 'roar' }, { at: 1420, sfx: ['bigHit', 'gravity'], hitStop: 130, flash: 'invert', shake: 'heavy', vfx: [{ type: 'ring', at: [1000, 520], amount: 2.2, color: '255,206,110' }, { type: 'petals', at: [1040, 480], dur: 2400, amount: 2.4 }] }, { at: 2720, sfx: ['bow', 'gale'], vfx: { type: 'windring', at: [1380, 700], dur: 2200, amount: 2 } }] }),
      ...P(`222.2 smirk/idle_breathe >kaelen @two | You really are the kindest warrior I've ever met, Kaelen! There's a monster trying to eat us, and you don't want it to get hurt! | Laughing, with leaves in his hair.`),
      A(5400, ['lira', 'panther'], 'wide', 'wide_establishing', { panther: { at: [900, 120], beast: 'pounce', y: 560, turn: -0.8, scale: 0.95, keys: [{ at: 200, to: [660, 60], y: 860, beast: 'pounce', dur: 700 }, { at: 1300, beast: 'gape', dur: 300 }, { at: 2300, beast: 'listen', dur: 900 }] }, lira: { looks: 'panther', keys: [{ at: 400, pose: 'recoil', expression: 'shock', dur: 260 }, { at: 1700, pose: 'sing', expression: 'closed', dur: 700 }, { at: 3700, pose: 'reach', expression: 'warm', dur: 900 }] }, kaelen: { at: [1240, 0], looks: 'lira', keys: [{ at: 500, pose: 'reach', expression: 'shock', dur: 200 }] }, zephyr: { at: [1440, 100], looks: 'lira' }, mayari: { at: [1060, 220], looks: 'lira' } }, { cues: [{ at: 850, sfx: ['bigHit', 'roar'], shake: 'heavy', vfx: { type: 'dust', at: [660, 838], amount: 2, color: '90,160,80' } }, { at: 1900, sfx: 'choir', vfx: [{ type: 'choir', at: 'lira.chest', dur: 3200, amount: 1.6 }, { type: 'ring', at: [220, 838], amount: 2, color: '220,235,255' }] }] }),
      N('panther', { at: [620, 60] }), N('lira', { at: [240, 60], face: 'warm' }),
      L('222.3', 'warm', 'reach', 'Calm down now... we didn\'t come here to hurt anyone.', 'To a mouth big enough to walk into. The mouth closes.', { look: 'bust' }),
      A(3600, ['hiraya', 'kaelen'], 'wide', 'worm_eye_cathedral', { hiraya: { at: [1500, 60], y: 420, props: ['vineSpear'], turn: -0.8, expression: 'cold', keys: [{ at: 1100, y: 850, pose: 'freefall', dur: 700, ease: 'linear' }, { at: 1820, pose: 'crouch', dur: 100 }, { at: 2500, pose: 'idle_breathe', dur: 500 }] }, panther: { at: [700, 420], beast: 'listen', turn: -0.6, scale: 0.9 }, kaelen: { looks: [1500, 0] }, zephyr: { looks: [1500, 0], at: [1040, 160] }, mayari: { at: [820, 60], looks: [1500, 0] } }, { cues: [{ at: 300, sfx: 'bow' }, { at: 1820, sfx: 'step', vfx: { type: 'petals', at: [1500, 500], dur: 1800, amount: 1.4 } }] }),
      N('panther', { at: [500, 460] }), N('kaelen', { at: [1110, 0], props: K2, face: 'cold' }), N('hiraya', { at: [1500, 60], props: ['vineSpear'], face: 'shock' }), N('zephyr', { at: [560, 100], props: Z }), N('mayari', { at: [840, 60], props: M }),
      ...P(`
        222.4 shock/idle_breathe >kaelen @low | The girl calmed the Forest-Guardian with a single hum... she is a true Soul-Singer! | Twelve bows come down in the branches above.
        222.5 cold/idle_breathe >hiraya @two | I am Queen Mayari of Lulan-Tubig, and with me is King Zephyr of Hangin-Raya! We ask to stand before Queen Luntian, at the Tree of the World! | The first time she has used the word "Queen" for herself.
        223.1 cold/idle_breathe >kaelen @over | The forest has heard what happened in Alapaap. The druid who tried to kill you there, Lakan-Gubat, was cast out by our kingdom long ago. | Her spear is still up, but the point has moved off him.
        223.2 cold/crossed >hiraya @two | Cast out? Then how did he walk into the Gathering as Gubat-Lunti's official envoy? | One eyebrow, nothing else.
        223.3 sad/clutch >zephyr @bust | Because he killed our real envoy on the road, and used the Architect's forbidden magic to copy our seal. Follow me. The Balete-Ina is waiting for you. | Her knuckles have gone white on the spear.
        +223.31 Zephyr sad/idle_breathe >hiraya @two | Kilala mo ang sugong iyon. | You knew that envoy. | It isn't a question. He recognises the voice.
        +223.32 Druida sad/idle_breathe >zephyr @bust | Sinag ang pangalan niya. Bunso ko siyang kapatid. Mag-ingat kayo sa inyong mga hakbang... tulog pa ang mga ugat. | His name was Sinag. He was my little brother. Watch where you step... the roots are still asleep. | She has turned round before the sentence is over.`),
    ]),
    // ------------------------------------------------------------------ p. 223 (the tree)
    scene({
      id: 'puno-ng-mundo', title: { tl: 'Ang Puno ng Mundo', en: 'The Tree of the World' }, backdrop: { id: 'world_tree_sanctum' }, ambience: 'cavern', ambient: ['motes'], light: { rim: '#ffe08a', side: 1, brightness: 1.04 }, score: 'forest', cold: true,
      stand: { hiraya: { at: [1300, 0], props: ['vineSpear'] }, kaelen: { at: [960, 40], props: K2 }, lira: { at: [760, 90], face: 'shock' }, mayari: { at: [540, 0], props: M }, zephyr: { at: [280, 60], props: Z, face: 'shock' } },
    }, [
      A(6000, ['hiraya', 'kaelen', 'lira', 'mayari', 'zephyr'], 'wide', 'worm_eye_cathedral', { hiraya: { away: true, turn: 0.4 }, kaelen: { away: true, turn: 0.4 }, lira: { away: true, turn: 0.4 }, mayari: { away: true, turn: 0.4 }, zephyr: { away: true, turn: 0.4 } }, { cues: [{ at: 300, sfx: ['choir', 'swell'], vfx: { type: 'petals', at: [800, 200], dur: 5200, amount: 2 } }] }),
      L('223.4', 'cold', 'idle_breathe', 'The heart of Gubat-Lunti: the Tree of the World, the Balete-Ina!', 'The storyteller, very softly.', { look: 'wide' }),
      L('223.5', 'warm', 'clutch', 'The tree is so big... and I can hear every leaf of it singing!', 'With her whole head tipped back.', { look: 'bust' }),
      L('223.6', 'cold', 'clutch', 'But why, under a tree this beautiful... do I feel an ancient cold, the same as under Alapaap?', 'Everyone else is looking up. He is looking at the roots.', { look: 'face' }),
    ]),
    // ------------------------------------------------------------------ p. 224
    scene({
      id: 'reyna-luntian', title: { tl: 'Reyna Luntian', en: 'Queen Luntian' }, backdrop: { id: 'emerald_council_hollow' }, ambience: 'shrine', ambient: ['motes'], light: { rim: '#ffe08a', side: -1, brightness: 1 }, score: 'forest', env: 'cavern',
      stand: { amihan: { at: [1220, 0], scale: 0.72, face: 'warm' }, kaelen: { at: [820, 40], props: K2 }, lira: { at: [640, 90] }, mayari: { at: [420, 0], props: M }, zephyr: { at: [170, 60], props: Z } },
    }, [
      L('224.1', 'cold', 'idle_breathe', 'Queen Luntian of Gubat-Lunti. The undying voice of the Balete-Ina.', 'The storyteller, with a small doubt in it.', { look: 'wide' }),
      ...P(`
        224.2 warm/idle_breathe >kaelen @bust | Welcome to the heart of the forest, young kings and queens... and you, last child of the quiet night. | A little girl's face, and nobody's voice.
        224.3 sad/bow_down >amihan @two | Your Majesty, Queen Luntian. Lulan-Tubig has fallen to the Emperor of Fire, and he holds two of the stones. | She has to say "fallen" as if it were a report.
        224.4 cold/idle_breathe >amihan @group | We need the help of Gubat-Lunti, to stop them taking the whole continent! | Shoulder to shoulder with her. He has not noticed that he is.
        224.5 warm/offer >amihan @over | And before that, I beg you... please use the sap of the Balete-Ina, to take the seal off my sister's memory. | He would kneel, if it helped.
        224.6 warm/reach >kaelen @bust | The Spring of Sap can give back everything the little Singer has forgotten... but you must go down to the roots of the tree, and face its trial. | Her lips stop a moment before the words do.`),
      L('224.7', 'cold', 'idle_breathe', 'When this child-queen speaks, why does the voice not seem to come from her throat... but from under the ground?', 'He says nothing. He moves Lira to his other side.', { look: 'face' }),
    ]),
    // ------------------------------------------------------------------ pp. 225-226
    scene({
      id: 'ugat-ng-unang-alaala', title: { tl: 'Ang Ugat ng Unang Alaala', en: 'The Root of First Memory' }, backdrop: { id: 'gubat_diwa_bioluminescent_canopy' }, ambience: 'cavern', ambient: ['motes'], light: { rim: '#ffe08a', side: 1, brightness: 0.94 }, score: 'dread', env: 'cavern', cold: true,
      stand: { hiraya: { at: [1240, 0], props: ['vineSpear'] }, kaelen: { at: [920, 40], props: K2 }, lira: { at: [750, 90] }, zephyr: { at: [420, 0], props: Z }, mayari: { at: [170, 50], props: M, face: 'cold' } },
    }, [
      A(4000, ['hiraya', 'kaelen', 'lira', 'zephyr', 'mayari'], 'wide', 'wide_establishing', Object.fromEntries(([['hiraya', 1240, 0], ['kaelen', 920, 40], ['lira', 750, 90], ['zephyr', 420, 0], ['mayari', 170, 50]] as const).map(([w, x, z], i) => [w, { turn: 0.8, at: [x - 280, z], keys: [{ at: i * 90, to: [x, z], pose: 'walk_stride', move: 'walk', dur: 3200, ease: 'linear' }] }])), { cues: [{ at: 400, sfx: 'step', gain: 0.5 }, { at: 1400, sfx: 'step', gain: 0.5 }, { at: 2400, sfx: 'step', gain: 0.5 }] }),
      ...P(`
        225.1 cold/idle_breathe >kaelen @two | This is the Root of First Memory. No outsider has been allowed down here for four hundred years. | Whispering, as you do in a place that is listening.
        225.2 neutral/idle_breathe >mayari @two | You've gone quiet again, Mayari. Are you sure we can trust that child-queen upstairs? | Kindly. He has learned to ask early.
        225.3 cold/clutch >zephyr @bust !water | The Balete-Ina is holy, Zephyr... but in the water round the throne, I felt a hidden rot, under the roots. | This time she tells him at once.
        225.4 warm/point >kaelen @group | Brother Kaelen... the golden water in the spring is calling me! | She is already walking.`),
    ]),
    scene({
      id: 'bukal-ng-dagta', title: { tl: 'Ang Bukal ng Dagta', en: 'The Spring of Sap' }, backdrop: { id: 'world_tree_sanctum' }, ambience: 'cistern', ambient: ['motes'], light: { rim: '#ffd86a', side: 1, brightness: 1.03 }, score: 'dread', env: 'cavern', cold: true, grade: 'gold',
      stand: { lira: { at: [980, 60] }, kaelen: { at: [680, 0], props: K2 }, mayari: { at: [370, 50], props: M }, zephyr: { at: [120, 0], props: Z } },
    }, [
      A(4400, ['zephyr', 'mayari', 'kaelen', 'lira'], 'wide', 'worm_eye_cathedral', { zephyr: { turn: 0.7, expression: 'shock' }, mayari: { turn: 0.7, expression: 'shock' }, kaelen: { turn: 0.7, expression: 'shock' }, lira: { turn: 0.5 } }, { backdrop: { id: 'mythic_first_age_vision', era: 'bones' }, cues: [{ at: 300, sfx: 'toll' }, { at: 1500, sfx: 'roar', gain: 0.3 }] }),
      ...P(`
        225.5 shock/recoil >kaelen @bust | In the name of heaven... the skull of an ancient dragon, right underneath the Balete-Ina?! | An eye socket as big as a house, with roots growing out of it.
        225.6 sad/clutch >zephyr @two | It wasn't an enemy of the world... the very tree of Gubat-Lunti grew out of this dragon's sacrifice! | The sword on his back is humming the way it hums for family.`),
      A(4800, ['lira', 'kaelen'], 'wide', 'wide_establishing', { lira: { turn: 0.7, keys: [{ at: 300, to: [1180, 60], pose: 'walk_stride', move: 'walk', dur: 1800, ease: 'linear' }, { at: 2500, turn: 0, pose: 'idle_breathe', dur: 500 }] }, kaelen: { looks: 'lira', keys: [{ at: 600, to: [840, 0], pose: 'walk_stride', move: 'walk', dur: 1400 }] } }, { cues: [{ at: 800, sfx: 'splash', gain: 0.5, vfx: { type: 'ripple', at: [1060, 850], dur: 2600, amount: 1.6, color: '255,216,110' } }, { at: 2200, sfx: 'splash', gain: 0.4, vfx: { type: 'ripple', at: [1180, 850], dur: 2600, amount: 2, color: '255,216,110' } }] }),
      N('lira', { at: [1180, 60] }), N('kaelen', { at: [840, 0], props: K2, face: 'shock' }),
      ...P(`226.1 shock/reach >lira @two | Slowly, Lira! Tell me at once if your head hurts! | One boot in the water already.`),
      A(5200, 'lira', 'bust', 'extreme_closeup', { lira: { turn: 0.1, keys: [{ at: 600, expression: 'closed', dur: 600 }, { at: 2700, expression: 'shock', dur: 260 }] } }, { alone: true, ambience: 'silence', score: null, cues: [{ at: 700, sfx: 'drip' }, { at: 1500, sfx: 'hum', vfx: { type: 'mandala', at: [800, 330], kingdom: 'eclipse', dur: 1300, amount: 0.8 } }, { at: 2700, sfx: ['glass', 'shatter', 'sting'], flash: 'white', vfx: [{ type: 'shards', at: [800, 330], amount: 2, color: '220,232,255' }, { type: 'goldSparks', at: [800, 330], amount: 2.4 }] }] }),
      I({ id: 'memory' }, 4600, [{ at: 200, sfx: ['lullaby', 'choir'] }, { at: 2300, sfx: 'swell' }], { score: 'farewell' }),
      L('226.2', 'shout', 'sing', 'Brother Kaelen!! Tandang Daki!! I remember everything... I remember you!!', 'Joy and grief get there at exactly the same moment.', { look: 'low', to: 'kaelen', cues: [{ at: 200, sfx: 'choir', vfx: [{ type: 'choir', at: 'lira.chest', dur: 6200, amount: 2 }, { type: 'petals', at: [1180, 300], dur: 6200, amount: 2.4 }, { type: 'goldSparks', at: 'lira.feet', amount: 2 }] }] }),
      A(4800, ['lira', 'kaelen'], 'full', 'medium_two_shot', { lira: { looks: 'kaelen', keys: [{ at: 100, to: [930, 0], pose: 'dash_lean_blur', move: 'dash', dur: 700 }, { at: 850, pose: 'reach', expression: 'sad', dur: 300 }] }, kaelen: { looks: 'lira', keys: [{ at: 300, pose: 'kneel', dur: 400 }, { at: 1000, pose: 'bestowKneel', expression: 'closed', dur: 500 }] } }, { alone: true, cues: [{ at: 300, sfx: 'splash', gain: 0.6 }, { at: 1100, sfx: 'swell' }] }),
      N('lira', { at: [960, 0], face: 'sad' }), N('kaelen', { at: [820, 0], props: K2, pose: 'kneel', face: 'warm' }),
      ...P(`
        226.3 sad/clutch >kaelen @bust | Forgive me for forgetting you, Brother! It hurt so much here, when Tandang Daki was gone! | Into his shoulder. Every word is wet.
        226.4 warm/kneel >lira @two | What matters is you're back with me, little one. We will never be apart again. | He says it into her hair. His eyes stay shut.`),
      N('kaelen', { at: [760, 0], props: K2, face: 'shock' }),
      L('226.5', 'shock', 'clutch', 'Wait, Brother... Sister Mayari! Now I can hear the Balete-Ina\'s real voice. The tree is crying... there\'s a leech up there, sucking out her mind!!', 'She has her head on one side. She is listening to something very old scream.', { look: 'bust', to: 'kaelen', cues: [{ at: 4800, sfx: ['sting', 'rumble'], tremor: { dur: 2600, power: 0.4 } }] }),
    ]),
  ],
};
void power;
