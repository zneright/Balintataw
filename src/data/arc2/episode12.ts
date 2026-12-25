import type { Episode, Furniture, PropId } from '../../types/episode';
import { bout } from '../bout';
import { power, teller } from '../tell';
import { CAST2 } from './cast';
import { DAWN, MOON } from './kit';
import { TEXT } from './script';

const { line: L, act: A, run: R, now: N, see: I, scene, words: W, pages: P } = teller('a2e12', TEXT, CAST2);
const K: PropId[] = ['wristRibbon', 'bagaBack', 'hiltRing']; const ARMED: PropId[] = ['wristRibbon', 'baga', 'hiltRing']; const LIT: PropId[] = ['wristRibbon', 'baga', 'hiltRing', 'brandLit'];
const T: PropId[] = ['chakram', 'uncloaked']; const T2: PropId[] = ['chakram', 'chakramA', 'uncloaked']; const Z: PropId[] = ['bowBack']; const BOW: PropId[] = ['bow'];
const PINE = '#ffb070'; const VIOLET = '#c4a8ff';

/** The ship that is ten times their size, and the thing on its bow. */
const DREAD: Furniture[] = [{ kind: 'corvette', at: [1500, 1100], up: 120, size: 1.7, lit: 0.6, flip: true }];
const CANNON: Furniture[] = [{ kind: 'ballista', at: [1560, 260], size: 1.6 }];
const CAGE: Furniture = { kind: 'cage', at: [1720, 420], size: 1 };
const TABLET: Furniture = { kind: 'tablet', at: [900, 420], size: 1 };

const bagyo = bout('Kaelen vs. Commander Bagyo', { who: 'kaelen', props: ARMED, rim: '#9fc4ff', trail: 'eclipse', reach: 330 }, { who: 'harpy', props: ['twinGlaive'], rim: '#9ff0dc', trail: 'frost', reach: 380 }, { x: [420, 1160], stage: { ambience: 'storm', light: { rim: VIOLET, side: 1, brightness: 1 }, backdrop: { things: CANNON } } });
/** Two people who have stopped needing to tell each other what comes next. */
const steps = bout('Kaelen vs. the Mercenaries', { who: 'kaelen', props: ARMED, rim: '#9fc4ff', trail: 'eclipse', reach: 330 }, { who: 'guard', props: [], rim: '#ff9a5a', trail: 'fire', reach: 320 }, { x: [420, 1180], stage: { ambience: 'storm', light: { rim: VIOLET, side: -1, brightness: 0.98 } } });

export const episode12: Episode = {
  id: 'arc2-ep12', number: 12,
  title: { tl: 'Sa Mata ng Unos', en: 'In the Eye of the Storm' },
  synopsis: {
    tl: 'Apat na kabataan sa paligid ng isang apoy, isang pangakong hahawakan ng iba ang iyong alaala, at isang batang babae sa loob ng hawla na hindi na dapat naroon.',
    en: 'Four young people around one fire, a promise that somebody else will hold your memories, and a girl in a cage who should not be there any more.',
  },
  endCard: { kicker: { tl: 'Wakas ng Ikalawang Yugto. Itutuloy sa Ikatlong Yugto:', en: 'End of Arc Two. To be continued in Arc Three:' }, tl: 'Ang Trono ng mga Nabasag na Hangin', en: 'The Throne of Broken Winds', baybayin: 'ᜑᜅᜒᜈ᜔' },
  scenes: [
    // ------------------------------------------------------------------ p. 155
    scene({
      id: 'pader-ng-bagyo', title: { tl: 'Ang Pader ng Bagyo', en: 'The Storm Wall' }, card: { kicker: { tl: 'Ikalabimpitong Kabanata', en: 'Chapter Seventeen' }, tl: 'Sa Mata ng Unos', en: 'In the Eye of the Storm', baybayin: 'ᜂᜈᜓᜐ᜔' },
      backdrop: { id: 'storm_skiff_clouds', things: [{ kind: 'corvette', at: [-500, 2100], up: 260, size: 0.9, lit: 0.8 }] }, ambience: 'storm', light: { rim: VIOLET, side: 1, brightness: 0.98 }, score: 'battle', wind: -0.002,
      stand: { zephyr: { at: [420, 0], props: Z, face: 'smirk' }, kaelen: { at: [760, 40], props: K }, tala: { at: [1010, 60], props: T }, mayari: { at: [1330, 0], props: ['tide'], face: 'cold' } },
    }, [
      ...P(`
        155.2 smirk/weapon_lock_brace >kaelen @two !wind | They've walked into my trap! Bagwis's captains don't know the currents inside the Storm Wall! | Grinning into a gale that would kill anybody else.
        155.3 cold/channel >zephyr @low !ice | Leave the rain behind us to me. Turn through the gap in the clouds, on the left! | She parts the storm like a curtain.`),
      A(3600, ['zephyr', 'mayari', 'kaelen', 'tala'], 'wide', 'dutch_combat', { zephyr: { pose: 'weapon_lock_brace', turn: 0.6, expression: 'shout' }, mayari: { turn: -0.7, pose: 'channel', keys: [{ at: 900, pose: 'bestow', expression: 'shout', dur: 240 }] }, kaelen: { pose: 'recoil' }, tala: { pose: 'recoil' } }, { rot: -7, combat: true, backdrop: { things: [{ kind: 'corvette', at: [-300, 1700], up: 200, lit: 0.8, fly: { to: [700, 2200, 420], dur: 3000 } }, { kind: 'corvette', at: [1900, 1900], up: 460, lit: 0.8, flip: true, fly: { to: [1000, 2200, 380], dur: 3000 } }] }, cues: [{ at: 200, sfx: ['thunder', 'gale'], vfx: { type: 'gale', dur: 3200, amount: 1.4 } }, { at: 950, sfx: ['freeze', 'whoosh'], vfx: [{ type: 'frostMist', at: [300, 700], dur: 2400, amount: 2 }, { type: 'shards', at: [400, 400], amount: 2, color: '190,230,255' }] }, { at: 2900, sfx: ['bigHit', 'shatter', 'thunder'], flash: 'invert', shake: 'heavy', vfx: { type: 'fire', at: [820, 300], dur: 700, amount: 1.4 } }] }),
      L('155.4', 'shock', 'idle_breathe', 'Our wings have collided in the middle of the clouds!', 'Torn away by the wind behind them.'),
    ]),
    // ------------------------------------------------------------------ p. 156
    scene({
      id: 'palibot-ng-apoy', title: { tl: 'Sa Palibot ng Apoy', en: 'Around the Fire' }, backdrop: { id: 'alapaap_sky_galleon_deck', night: true, things: [{ kind: 'campfire', at: [800, 130], size: 0.62 }] }, ambience: 'sky', ambient: ['embers', 'motes'], light: { rim: '#ffa860', side: 1, brightness: 0.96 }, grade: 'cold', score: 'hearth',
      stand: { kaelen: { at: [560, 60], props: K, pose: 'sit', looks: 'tala' }, tala: { at: [1040, 60], props: T, pose: 'sit', looks: 'kaelen' }, mayari: { at: [1290, 180], props: ['tide'], pose: 'heels', looks: 'kaelen' }, zephyr: { at: [310, 180], props: Z, pose: 'sit', looks: 'tala' } },
    }, [
      ...P(`
        156.1 warm/sit >tala @wide | We'll be safe in this old hiding place until tomorrow. | Quiet at last. He used to hide here with his father.
        156.2 cold/sit >kaelen @two | That false druid spoke of the Hands of the Architect. It matches the last thing General Dakila warned us about. | Feeding the fire with two fingers.
        156.3 cold/sit >tala @bust | The Architect Beneath the Clouds. He uses the Pale Scale and traitors, to set the five kingdoms against each other. | Looking at his own bandaged hands.
        156.4 cold/heels >kaelen @over | We cannot go home separately. He will kill us, one by one. | She has thought about it longer than they have.`),
      I({ id: 'four-way' }, 3800, [{ at: 200, sfx: 'crackle' }, { at: 1500, sfx: 'swell', gain: 0.6 }]),
      ...P(`156.5 warm/sit >mayari @group | Then from tonight, the four of us guard each other's backs. | A vow, in an ordinary voice.`),
    ]),
    // ------------------------------------------------------------------ pp. 157-158
    scene({
      id: 'ang-magpapaalala', title: { tl: 'Ang Magpapaalala', en: 'The One Who Will Remind You' }, backdrop: { id: 'alapaap_sky_galleon_deck', night: true }, ambience: 'silence', ambient: ['motes'], light: { rim: MOON, side: -1, brightness: 0.96 }, grade: 'cold', score: 'farewell', cold: true, view: 8,
      stand: { kaelen: { at: [700, 0], props: K, face: 'sad' } },
    }, [
      A(4600, 'kaelen', 'wide', 'wide_establishing', { kaelen: { turn: 0.7, keys: [{ at: 1500, pose: 'clutch', dur: 900 }] } }, { cues: [{ at: 1600, sfx: 'lullaby', gain: 0.4 }] }),
      L('157.1', 'closed', 'clutch', 'I still remember Lira\'s face, and her name. I won\'t let even one of those be erased.', 'He is checking. He checks every night.', { look: 'face' }),
      A(3800, ['kaelen', 'tala'], 'full', 'medium_two_shot', { tala: { at: [1700, 60], props: ['uncloaked', 'cup'], turn: -0.8, expression: 'warm', keys: [{ at: 100, to: [980, 20], pose: 'walk_stride', move: 'walk', dur: 2600, ease: 'linear' }, { at: 2900, pose: 'offer', dur: 600 }] }, kaelen: { looks: 'tala', keys: [{ at: 1500, expression: 'warm', dur: 500 }] } }, { cues: [{ at: 500, sfx: 'step', gain: 0.5 }, { at: 1300, sfx: 'step', gain: 0.5 }] }),
      ...P(`157.2 neutral/offer >kaelen @two | Are you thinking about what left your memory again, when you healed my brother? | She does not make it a question he can dodge.`),
      A(2600, ['kaelen', 'tala'], 'waist', 'medium_two_shot', { kaelen: { props: ['wristRibbon', 'bagaBack', 'cup'], looks: 'tala', pose: 'idle_breathe' }, tala: { props: ['uncloaked'], looks: 'kaelen', keys: [{ at: 300, pose: 'idle_breathe', dur: 600 }] } }, { view: -14 }),
      ...P(`
        157.3 shock >tala @over | ...How did you know that something else was erased? | Very quietly.
        157.4 sad >kaelen @bust | I saw how you held Lira's ribbon after the fight. As if you were afraid you would forget her. | She had been watching him, not her brother.
        157.5 warm >kaelen @face | You saved my brother, even though it cost you a piece of your mind. So listen to me, Kaelen... | Fire in the eyes, none in the voice.`),
      L('157.6', 'warm', 'touch', 'If a memory is ever erased from your mind... I will be the one who reminds you of every name, and every promise. You are not alone.', 'Her hand on his arm. The truest thing she has ever said to anyone.', { look: 'two', to: 'kaelen', cast: { tala: { keys: [{ at: 300, pose: 'touch', reach: 'kaelen.forearm', expression: 'warm', dur: 900 }] } }, cues: [{ at: 5200, sfx: 'swell', gain: 0.6 }, { at: 5600, vfx: { type: 'goldSparks', at: 'tala.hand', amount: 0.8 } }] }),
      ...P(`
        158.2 smirk >tala @two | Thank you, Tala. Just as long as you don't charge me gold for every reminder. | He has to joke, or he will not manage to speak.
        158.3 warm >kaelen @over | That depends on how many weapons you forge for me. | Laughing softly into the steam.`),
    ]),
    // ------------------------------------------------------------------ p. 158, elsewhere
    scene({
      id: 'selda-ni-lira', title: { tl: 'Sa Balwarte ng Lupa-Tibay', en: 'The Bastion of Lupa-Tibay' }, backdrop: { id: 'pale_scale_flagship_brig' }, ambience: 'brig', light: { rim: '#bcd6ff', side: 1, brightness: 0.88 }, grade: 'cold', score: 'pale', env: 'cavern',
      stand: { soren: { at: [1080, 0], face: 'cold', looks: 'lira' }, lira: { at: [560, 40], pose: 'sit', props: ['cuffs'], looks: 'soren' } },
    }, [
      ...P(`
        158.4 cold >lira @two | Your brother and the Princess of Fire broke the trap in Alapaap. | A report. But he came all the way down here to give it.
        158.5 warm/sit >soren @bust | I told you, Brother Soren... Brother Kaelen won't stop until he has taken us both back. | The smallest person in the building, and the surest.`),
      A(3400, 'soren', 'waist', 'extreme_closeup', { soren: { turn: 0.6, keys: [{ at: 1300, expression: 'closed', dur: 500 }, { at: 2400, expression: 'cold', dur: 500 }] } }, { alone: true, cues: [{ at: 1200, sfx: 'heartbeat', gain: 0.5 }] }),
    ]),
    scene({
      id: 'palasyo-ng-apoy', title: { tl: 'Sa Palasyo ng Apoy', en: 'In the Palace of Fire' }, backdrop: { id: 'tala_forge_quarters', night: true }, ambience: 'forge', ambient: ['embers'], light: { rim: '#ff8a3a', side: -1, brightness: 0.94 }, score: 'dread', cold: true, env: 'cavern',
      stand: { magiting: { at: [800, 0], face: 'cold' } },
    }, [
      L('158.6', 'cold', 'idle_breathe', 'So the Architect has moved, in Alapaap... and the child you hid is alive, Dakila.', 'Alone with a burning letter. He says the last name like a man who owes it something.', { look: 'low', cues: [{ at: 4500, sfx: 'ignite', vfx: { type: 'fire', at: 'magiting.hand', dur: 2200, amount: 0.8 } }] }),
    ]),
    // ------------------------------------------------------------------ pp. 159-160
    scene({
      id: 'hilagang-gulugod', title: { tl: 'Ang Hilagang Gulugod', en: 'The Northern Spine' }, card: { kicker: { tl: 'Ikalabingwalong Kabanata', en: 'Chapter Eighteen' }, tl: 'Ang Paglipad Patungong Hilaga', en: 'The Flight to the North', baybayin: 'ᜑᜒᜎᜄ' },
      backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'sky', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.05 }, score: 'sky', wind: 0.0016,
      stand: { zephyr: { at: [1280, 40], props: Z, face: 'smirk' }, mayari: { at: [960, 80], props: ['tide'] }, kaelen: { at: [580, 0], props: K }, tala: { at: [260, 60], props: T } },
    }, [
      ...P(`
        159.1 smirk/command @wide !wind | Wake up, everyone! We're entering the land of my ancestors! | Loud enough to wake the ancestors.
        159.2 cold >zephyr @two | The Chains of the Northern Spine... for centuries, no ship of another kingdom has come here. | Almost reverent.
        159.3 cold/crossed >zephyr @over | Our weapons are ready. What is our first step when we land? | Pulling a bandage tight with his teeth.
        159.4 smirk/point >kaelen @low | We find the nomad clans who stayed loyal to my father... and we take back the crown! | The bow goes up like a flag.
        160.1 shock/point >zephyr @group | There's a warship blocking the middle of the pass! They were expecting us! | She has already lit one hand.`),
    ]),
    scene({
      id: 'pasong-kidlat', title: { tl: 'Ang Pasong-Kidlat', en: 'Lightning Gorge' }, backdrop: { id: 'storm_skiff_clouds', things: DREAD }, ambience: 'storm', light: { rim: VIOLET, side: 1, brightness: 1 }, score: 'battle', wind: -0.002,
      stand: { zephyr: { at: [380, 0], props: Z, face: 'cold' }, kaelen: { at: [680, 40], props: K, looks: 'zephyr' }, tala: { at: [980, 0], props: T2, face: 'angry' }, mayari: { at: [1230, 60], props: ['tide'], face: 'cold' } },
    }, [
      L('160.2', 'angry', 'idle_breathe', 'Prince Amihan-Bata! Your homecoming ends here!', 'Through a speaking-horn, across the gorge.', { look: 'wide' }),
      ...P(`
        160.3 shock/weapon_lock_brace >kaelen @two | The pass is too narrow to turn round, and their armor is too thick! | His eyes go to one wall, then the other.
        160.4 cold/point >zephyr @over | Then don't turn. Ram our bow straight into the side of their cannon! | A smith looking at a very big machine.
        160.5 shock/recoil >kaelen @bust | What?! You want us to ram a ship ten times our size?! | His voice cracks.
        161.1 cold/point >zephyr @two | If I cut the main pipe of that cannon, their whole ship loses its strength! | Certain. It is only metal.
        161.2 shout/command >zephyr @low !fire | Mayari and I will make the shield up front! Aim for the middle, Zephyr! | She does not discuss it either.
        161.3 shout/idle_breathe @wide | Crush them, in a single shot!! | The order that ends his command.`),
      A(4600, ['tala', 'mayari', 'zephyr', 'kaelen'], 'wide', 'low_angle_hero', { tala: { turn: 0.85, pose: 'channel', keys: [{ at: 700, pose: 'bestow', expression: 'shout', dur: 240 }] }, mayari: { turn: 0.85, pose: 'channel', keys: [{ at: 500, pose: 'bestow', expression: 'shout', dur: 240 }] }, zephyr: { turn: 0.85, pose: 'weapon_lock_brace', expression: 'shout' }, kaelen: { turn: 0.85, props: ARMED, pose: 'stance_low_guard' } }, { combat: true, cues: [...power('mayari', 'ice', 300, 4000), ...power('tala', 'sun', 500, 3800), { at: 1300, sfx: ['beam', 'thunder', 'bigHit'], shake: 'cataclysm', flash: 'invert', tremor: { dur: 2800, power: 0.7 }, vfx: [{ type: 'gale', dur: 3000, amount: 2 }, { type: 'windring', at: [1500, 500], dur: 2800, amount: 2.4 }, { type: 'steam', at: [1450, 480], amount: 2.6 }, { type: 'shards', at: [1450, 480], amount: 2.4, color: '190,230,255' }] }, { at: 2600, sfx: 'gale', vfx: { type: 'speedlines', dur: 1800, color: '190,230,255' } }] }),
      ...P(`161.4 shout/bestow >tala @bust !ice | Hold on to the deck! We're sliding along the edge of the whirlwind! | It is working, and she cannot quite believe it.`),
    ]),
    // ------------------------------------------------------------------ pp. 162-164
    scene({
      id: 'dreadnought', title: { tl: 'Ang Barkong Bakal', en: 'The Iron Ship' }, backdrop: { id: 'storm_skiff_clouds', things: CANNON }, ambience: 'storm', light: { rim: VIOLET, side: -1, brightness: 1 }, score: 'battle', cold: true, view: 8,
      stand: { harpy: { at: [1240, 0], props: ['twinGlaive'], face: 'shock' }, guard: { at: [820, 60], face: 'angry' } },
    }, [
      ...P(`162.1 shock/recoil @bust | Impossible! That little boat got past our Vortex Cannon?! | Looking straight up at the bottom of a boat.`),
      A(3600, ['tala', 'kaelen', 'guard'], 'wide', 'wide_establishing', { tala: { at: [420, 0], y: 300, props: T2, turn: 0.85, pose: 'midair_acrobatic', keys: [{ at: 0, y: 850, dur: 600, ease: 'linear' }, { at: 600, pose: 'crouch', dur: 100 }, { at: 1000, to: [650, 20], pose: 'slashAcross', dur: 160, ease: 'strike' }, { at: 1500, pose: 'slash_followthrough', dur: 200 }, { at: 2500, pose: 'stance_low_guard', dur: 400 }] }, kaelen: { at: [150, 40], y: 240, props: ARMED, turn: 0.85, pose: 'midair_acrobatic', keys: [{ at: 0, y: 850, dur: 750, ease: 'linear' }, { at: 760, pose: 'crouch', dur: 100 }, { at: 1500, pose: 'stance_low_guard', dur: 400 }] }, guard: { looks: 'tala', keys: [{ at: 1080, to: [1000, 190], pose: 'recoil', expression: 'pain', dur: 500, move: 'skid' }, { at: 1700, pose: 'fallen', dur: 400 }] } }, { combat: true, cues: [{ at: 620, sfx: 'step', shake: 'light', vfx: { type: 'dust', at: [420, 838], amount: 1.2 } }, { at: 1040, sfx: ['slash', 'ignite', 'clash'], shake: 'heavy', vfx: [{ type: 'fire', at: 'tala.hand', dur: 900, amount: 1.6 }, { type: 'ring', at: [700, 700], amount: 1.8, color: '255,120,60' }] }] }),
      ...P(`
        162.2 smirk/command >kaelen @two !fire | Nobody stands in my smith's way! Go on, straight through, Kaelen! | "My smith", and she doesn't take it back.
        162.3 angry/slamUp >kaelen @low !wind | I'll cut you down the middle, Flameless! | Both blades of the glaive start to sing.`),
      R(bagyo.wrap([
        ...bagyo.round([['R', 'over', 'block', 'heavy'], ['R', 'across', 'block']], { line: W('162.4', 'Let\'s see how strong the iron of your ship is!', 'Already looking past the man, at the machine.', 600) }),
        ...bagyo.round([['R', 'over', 'block'], ['L', 'shoulder', 'back'], ['R', 'low', 'hop']], { line: W('163.1', 'What?! My wind doesn\'t rebound from his sword?!', 'The blow went in and never came out.', 1300), cues: [{ at: 1100, sfx: 'gravity', vfx: { type: 'windring', at: 'kaelen.hand', dur: 1500, amount: 1.2 } }] }),
      ])),
      N('kaelen', { at: [760, 0], props: ARMED, face: 'cold' }), N('harpy', { at: [1200, 0], props: ['twinGlaive'], face: 'shock' }), N('guard', { at: [1000, 300], pose: 'fallen' }), N('tala', { at: [300, 60], props: T2 }),
      L('163.2', 'cold', 'coil_anticipation', 'The cannon and the engine share a single channel of wind. All it needs is one blow, on the middle joint!', 'The whole ship, drawn as a diagram in his head.', { look: 'face' }),
      A(3000, ['kaelen', 'harpy'], 'wide', 'wide_establishing', { kaelen: { turn: 0.85, keys: [{ at: 100, to: [1060, -40], pose: 'slide', move: 'dash', dur: 500 }, { at: 700, to: [1480, 200], y: 600, pose: 'midair_acrobatic', leap: 180, dur: 800, move: 'hop' }, { at: 1550, pose: 'crouch', dur: 120 }] }, harpy: { turn: -0.8, keys: [{ at: 60, pose: 'slashAcross', dur: 140, ease: 'strike' }, { at: 1400, turn: 0.8, pose: 'recoil', expression: 'shock', dur: 300 }] } }, { combat: true, cues: [{ at: 80, sfx: ['whoosh', 'gravity'], vfx: { type: 'shadowSparks', at: 'kaelen.feet', amount: 2 } }, { at: 1550, sfx: ['step', 'clash'] }] }),
      L('163.3', 'shock', 'point', 'He\'s on top of the cannon!!', 'To men who can see it perfectly well.', { look: 'bust' }),
      L('163.4', 'shout', 'slamUp', 'The pass is open!!', 'Every kilo of the sword behind the point.', { look: 'low', to: 'harpy', power: 'eclipse', cast: { kaelen: { props: LIT, y: 600 } } }),
      A(3800, 'kaelen', 'wide', 'wide_establishing', { kaelen: { props: LIT, y: 600, pose: 'slamUp', turn: 0.4, keys: [{ at: 300, pose: 'slamDown', expression: 'shout', dur: 100, ease: 'strike' }] }, harpy: { turn: 0.8, keys: [{ at: 700, to: [960, 40], pose: 'recoil', dur: 600, move: 'skid' }] } }, { combat: true, cues: [{ at: 390, sfx: ['bigHit', 'toll', 'sting'], flash: 'invert', hitStop: 170, shake: 'cataclysm', vfx: [{ type: 'ring', at: [1500, 600], amount: 2.6, color: '255,206,110' }, { type: 'shards', at: [1500, 620], amount: 2.4 }] }, { at: 900, sfx: ['steam', 'gale', 'rumble'], tremor: { dur: 2600, power: 0.6 }, vfx: [{ type: 'steam', at: [1540, 560], amount: 3 }, { type: 'windring', at: [1540, 600], dur: 2400, amount: 2 }] }] }),
      L('164.1', 'shock', 'idle_breathe', 'The engine has lost its pressure! We can\'t chase them!', 'From somewhere under the deck.'),
    ]),
    scene({
      id: 'hindi-ko-kaaway', title: { tl: 'Hindi Ko Kaaway', en: 'Not My Enemy' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true, things: [{ kind: 'corvette', at: [900, 1900], up: -180, size: 1.5, lit: 0.1 }] }, ambience: 'sky', ambient: ['motes'], light: { rim: DAWN, side: -1, brightness: 1.03 }, score: 'rise', cold: true, wind: 0.0016,
      stand: { zephyr: { at: [820, 0], props: BOW, face: 'cold' }, mayari: { at: [1240, 80], props: ['tide'] }, kaelen: { at: [440, 40], props: K }, tala: { at: [180, 80], props: T } },
    }, [
      ...P(`164.2 cold/command @low !wind | Tell Hangin-Raya that my own people are not my enemy! The only one I have come to collect from is the usurper, Bagwis! | The clown is gone. This is the voice of a king.`),
      L('164.3', 'shock', 'idle_breathe', 'He didn\'t kill a single one of us... it\'s true. The old King\'s real son is alive...', 'A boy with a spear, lowering it.', { look: 'wide' }),
    ]),
    // ------------------------------------------------------------------ pp. 165-168
    scene({
      id: 'kampo-ni-lawin', title: { tl: 'Ang Kampo ni Lawin', en: 'Lawin\'s Camp' }, backdrop: { id: 'northern_pine_campfire' }, ambience: 'sky', ambient: ['motes'], light: { rim: PINE, side: 1, brightness: 0.98 }, score: 'hearth',
      stand: { zephyr: { at: [660, 0], props: BOW, face: 'smirk' }, kaelen: { at: [330, 60], props: K }, tala: { at: [90, 0], props: T }, mayari: { at: [-120, 90], props: ['tide'] }, lawin: { at: [1300, 0], face: 'shock' } },
    }, [
      ...P(`
        165.1 warm >lawin @two | We've reached the camp of Old Lawin... my father's own adviser! | He has been rehearsing being calm.
        165.2 shock/reach >zephyr @bust | Prince Amihan-Bata?! You are alive, Your Majesty?! | One brown eye, one green. He would know them anywhere.`),
      A(4600, ['lawin', 'zephyr'], 'full', 'medium_two_shot', { lawin: { looks: 'zephyr', keys: [{ at: 300, to: [1020, 0], pose: 'walk_stride', move: 'walk', dur: 1100 }, { at: 1500, pose: 'kneel', expression: 'sad', dur: 700 }] }, zephyr: { props: Z, looks: 'lawin', keys: [{ at: 2700, to: [800, 0], pose: 'walk_stride', move: 'walk', dur: 600 }, { at: 3400, pose: 'reachLow', expression: 'warm', dur: 700 }] } }, { score: 'farewell', cues: [{ at: 2100, sfx: 'step', gain: 0.6 }] }),
      N('lawin', { at: [1020, 0], face: 'warm' }),
      ...P(`
        165.3 warm/offer >lawin @two | Stand up, Old Lawin. I've come back... and I've brought friends. | He pulls the old man to his feet.
        165.4 warm/offer >kaelen @group | A Princess of Fire, a Princess of Water, and a smith with ancient steel... the wind is truly changing! | A laugh he has been saving for twelve years.`),
    ]),
    scene({
      id: 'mapa-ng-hilaga', title: { tl: 'Ang Mapa ng Hilaga', en: 'The Map of the North' }, backdrop: { id: 'northern_pine_campfire', things: [{ kind: 'mapTable', at: [800, 330], size: 1.1 }] }, ambience: 'sky', ambient: ['motes'], light: { rim: PINE, side: -1, brightness: 0.98 }, score: 'dread', cold: true,
      stand: { lawin: { at: [1080, 40], face: 'cold' }, zephyr: { at: [1370, 90], props: Z }, tala: { at: [560, 40], props: T }, kaelen: { at: [820, 0], props: K }, mayari: { at: [270, 110], props: ['tide'] } },
    }, [
      ...P(`
        166.1 cold/point >tala @group | Regent Bagwis is building giant iron ships in the Cloud-Foundry... and the one who gives him the iron is the Empire of Apoy-Bayan! | He says it to her gently. It does not help.
        166.2 shock/clutch >zephyr @bust | My father is giving sun-steel to the man who killed your parents, Zephyr...? But why?! | She cannot look at him.
        166.3 cold/point >lawin @two | And what is this old temple, above the Prison of Ulap? | The hollow in his sword has begun to hum.
        166.4 cold >kaelen @over | That is the Shrine of the First Wind... where the stone records are hidden, from the days of the First King. | An old man lowering his voice.`),
      L('166.5', 'cold', 'idle_breathe', 'The next part of the truth must be there... about Karimlan, and about my sword!', 'The missing pages of his own life.', { look: 'face' }),
    ]),
    scene({
      id: 'ang-perlas', title: { tl: 'Ang Asul na Perlas', en: 'The Blue Pearl' }, backdrop: { id: 'northern_pine_campfire' }, ambience: 'sky', ambient: ['motes'], light: { rim: MOON, side: 1, brightness: 0.94 }, grade: 'cold', score: 'water', cold: true, view: 14,
      stand: { mayari: { at: [1050, 0], props: ['tide'], face: 'sad' }, kaelen: { at: [560, 0], props: K, looks: 'mayari' }, tala: { at: [240, 60], props: T, looks: 'mayari' } },
    }, [
      ...P(`
        167.1 neutral >mayari @two | You've been quiet ever since the Prison of Ulap was mentioned, Mayari. Are you still hiding something from us? | He asks it kindly, which is worse.
        167.2 cold/crossed >mayari @over | We have been completely honest with you. Don't keep secrets. | Watching her hands.
        167.3 sad/clutch >kaelen @bust !water | I'm afraid that when Zephyr learns what my mother hid in that prison, he will hate me for the rest of my life. | The pearl lights her fingers from inside.
        167.4 shock >mayari @two | What does the Queen of Water have to do with Zephyr's sister? | One step closer.`),
      A(3000, ['miner', 'kaelen', 'mayari'], 'wide', 'wide_establishing', { miner: { at: [1980, 60], turn: -0.8, expression: 'shock', keys: [{ at: 700, to: [1420, 40], pose: 'dash_lean_blur', move: 'dash', dur: 1300 }, { at: 2100, pose: 'kneel_exhausted', dur: 400 }] }, kaelen: { looks: [1900, 0] }, mayari: { looks: [1900, 0], keys: [{ at: 300, expression: 'shock', dur: 200 }] }, tala: { looks: [1900, 0] } }, { score: 'dread', cues: [{ at: 100, sfx: 'gong' }, { at: 1500, sfx: 'step' }] }),
      ...P(`167.5 shock/kneel_exhausted >kaelen @group | The false druid has reached the Prison of Ulap... and Lord Malakor has ordered the prisoners moved, tonight! | Between breaths.`),
    ]),
    scene({
      id: 'mga-palaso', title: { tl: 'Ang mga Palaso', en: 'The Arrows' }, backdrop: { id: 'northern_pine_campfire' }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: '#ff9a4a', side: 1, brightness: 1 }, score: 'battle', cold: true, view: -10,
      stand: { kaelen: { at: [620, 0], props: ['wristRibbon', 'hammer', 'hiltRing'], face: 'cold' }, zephyr: { at: [980, 20], props: Z, looks: 'kaelen' }, minerB: { at: [290, 90], face: 'warm', looks: 'kaelen' }, lawin: { at: [1380, 90], face: 'cold' } },
    }, [
      I({ id: 'forging', strikes: [700, 1500, 2300], who: 'kaelen' }, 3300, [{ at: 700, sfx: 'anvil' }, { at: 1500, sfx: 'anvil' }, { at: 2300, sfx: ['anvil', 'glint'] }]),
      ...P(`
        168.1 warm >kaelen @two | This smith makes an extraordinary blade! | Testing it on his own thumb, and regretting it.
        168.2 cold/offer >zephyr @two | I put iron in these from that broken cannon. They can crack Malakor's armor. | Five arrowheads on an open palm.
        168.3 cold/clutch >kaelen @low !wind | When this night is over, I swear on the name of Hangin-Raya... I'll go with you to the ends of Lupa-Tibay! | He straps the quiver on like a promise.
        168.4 cold/command @wide | When the moon first shows, we attack the Prison of Ulap! | Thirty gliders open their wings behind him.`),
    ]),
    // ------------------------------------------------------------------ p. 169
    scene({
      id: 'bilangguan-ng-ulap', title: { tl: 'Ang Bilangguan ng Ulap', en: 'The Prison of Ulap' }, backdrop: { id: 'glacier_fortress_bridge', things: [CAGE] }, ambience: 'storm', light: { rim: VIOLET, side: 1, brightness: 0.94 }, grade: 'cold', score: 'pale', wind: -0.0016,
      stand: { malakor: { at: [820, 0], props: ['cleaver'], face: 'cold' }, gubat: { at: [1230, 60], face: 'smirk', looks: 'malakor' } },
    }, [
      L('169.1', 'cold', 'idle_breathe', 'Lord Malakor Vayu. The Iron Storm. Champion of the usurper.', 'The storyteller, dropping her voice.', { look: 'wide' }),
      L('169.2', 'cold', 'idle_breathe', 'Use the girl in the cage as bait, and finish my nephew... and the smith of Karimlan!', 'Out of a mirror made of wind.', { look: 'wide', cues: [{ at: 300, sfx: 'gale', gain: 0.4, vfx: { type: 'windring', at: [480, 560], dur: 5600, amount: 1.4 } }] }),
      ...P(`169.3 cold/loom >gubat @low | Our iron ships are ready. Nobody leaves this storm alive. | He has never once needed to shout.`),
      A(4400, ['gubat'], 'wide', 'wide_establishing', { gubat: { looks: [1720, 420], keys: [{ at: 400, to: [1460, 200], pose: 'walk_stride', move: 'walk', dur: 1500 }] }, malakor: { looks: [1720, 420] } }, { cues: [{ at: 1500, sfx: 'lullaby', gain: 0.35 }, { at: 2600, sfx: 'drip', gain: 0.6 }] }),
    ]),
    // ------------------------------------------------------------------ p. 170
    scene({
      id: 'hamog', title: { tl: 'Dalawang Minuto ng Hamog', en: 'Two Minutes of Fog' }, backdrop: { id: 'storm_skiff_clouds', things: [{ kind: 'ballista', at: [1500, 900], up: 100, size: 1.2 }] }, ambience: 'sky', light: { rim: MOON, side: -1, brightness: 0.86 }, grade: 'cold', score: 'dread', wind: -0.0006,
      stand: { zephyr: { at: [500, 0], props: BOW }, mayari: { at: [1060, 0], props: ['tide'] }, kaelen: { at: [260, 60], props: K }, tala: { at: [40, 0], props: T2 } },
    }, [
      ...P(`
        170.1 cold >mayari @two | If they sound that horn, Malakor's whole fleet comes down on us! | Barely louder than the rope.
        170.2 cold/channel >kaelen @low !ice | You have two minutes, inside my fog! | The clouds obey her like a dog.`),
    ]),
    scene({
      id: 'gitnang-tore', title: { tl: 'Ang Gitnang Tore', en: 'The Middle Tower' }, backdrop: { id: 'spire_glacier_causeway', things: [{ kind: 'ballista', at: [1080, 200], size: 1.2 }] }, ambience: 'silence', light: { rim: MOON, side: -1, brightness: 0.84 }, grade: 'cold', cold: true,
      stand: { harpy: { at: [1480, 40], props: ['barbedLance'], face: 'neutral' } },
    }, [
      A(4600, ['kaelen', 'tala', 'harpy'], 'wide', 'high_angle_overlook', { harpy: { turn: 0.8, keys: [{ at: 2500, turn: -0.8, expression: 'shock', dur: 200 }, { at: 3100, pose: 'kneel_exhausted', expression: 'closed', dur: 500 }] }, kaelen: { at: [560, 0], y: 200, props: ARMED, turn: 0.85, pose: 'freefall', keys: [{ at: 0, y: 850, dur: 900, ease: 'linear' }, { at: 900, pose: 'crouch', dur: 120 }, { at: 1500, to: [820, 60], pose: 'walk_stride', move: 'walk', dur: 600 }, { at: 2300, pose: 'strikeAcross', dur: 110, ease: 'strike' }, { at: 3400, pose: 'stance_low_guard', dur: 500 }] }, tala: { at: [1180, -60], y: 160, props: T, turn: 0.85, pose: 'freefall', keys: [{ at: 200, y: 850, dur: 900, ease: 'linear' }, { at: 1150, pose: 'crouch', dur: 120 }, { at: 2650, to: [1350, 20], pose: 'reach', dur: 350 }] } }, { cues: [{ at: 900, sfx: 'step', gain: 0.3 }, { at: 1120, sfx: 'step', gain: 0.3 }, { at: 2380, sfx: ['slash', 'bow'], vfx: { type: 'sparks', at: [1080, 520], amount: 0.8 } }, { at: 2950, sfx: 'ignite', gain: 0.5, vfx: { type: 'fire', at: 'tala.hand', dur: 900, amount: 0.7 } }] }),
      ...P(`
        170.3 smirk >kaelen @two | The middle tower is clear. | Lowering a sleeping guard, politely.
        170.4 cold/point >tala @over | Then the way to the Shrine of the Wind is open. | Already moving.`),
    ]),
    // ------------------------------------------------------------------ pp. 171-173
    scene({
      id: 'dambana-ng-hangin', title: { tl: 'Ang Dambana ng Unang Hangin', en: 'The Shrine of the First Wind' }, backdrop: { id: 'eclipse_shrine_hall', things: [TABLET] }, ambience: 'shrine', ambient: ['motes'], light: { rim: MOON, side: 1, brightness: 0.92 }, grade: 'cold', score: 'eclipse', env: 'cavern',
      stand: { lawin: { at: [-60, 40], face: 'cold' }, zephyr: { at: [230, 0], props: BOW }, kaelen: { at: [620, 0], props: K }, tala: { at: [1130, 0], props: T }, mayari: { at: [1400, 80], props: ['tide'] } },
    }, [
      ...P(`171.1 cold/point >kaelen @two | Take the old passage behind the shrine, up to the prisoners' tower! | Holding the rope-bridge with thirty men.`),
      A(2600, 'kaelen', 'waist', 'low_angle_hero', { kaelen: { looks: [900, 420], keys: [{ at: 700, expression: 'shock', pose: 'clutch', dur: 300 }] } }, { cues: [{ at: 500, sfx: 'hum', vfx: { type: 'aura', at: 'kaelen.chest', dur: 2000, amount: 0.8, color: '255,206,110' } }] }),
      ...P(`
        171.2 shock/point >tala @group | Wait... look at what is carved in the stone tablet, behind the shrine! | The sword is shaking against his spine.
        171.3 shock/point >kaelen @two !fire | The First King of the Wind, who built Alapaap... in the carving, he is holding the same sword as yours! | Her palm-flame climbs the stone.`),
      L('171.4', 'shock', 'clutch', 'The Architect beneath Alapaap, and the First King... they are the same person!', 'The whole world turns over.', { look: 'face', cues: [{ at: 900, sfx: 'toll' }] }),
      ...P(`
        172.1 cold/point >kaelen @over | It says here: "The First King hid the navel of all magic beneath his throne, so that death could never defeat him..." | Reading a language that has been dead for a thousand years.
        172.2 shock/recoil >tala @bust | He didn't die in the ancient days. He himself is the Architect, drinking blood beneath Alapaap! | Every prayer she was ever taught.`),
      A(3600, ['kaelen', 'zephyr', 'tala', 'mayari'], 'wide', 'dutch_combat', { kaelen: { looks: [900, 420], keys: [{ at: 200, to: [760, 260], pose: 'walk_stride', move: 'walk', dur: 700 }, { at: 1000, pose: 'touch', dur: 300 }, { at: 2200, pose: 'crouch', expression: 'shock', dur: 200 }] }, zephyr: { looks: [900, 0], keys: [{ at: 1900, pose: 'command', expression: 'shout', dur: 200 }] }, tala: { looks: 'kaelen', keys: [{ at: 2200, pose: 'crouch', dur: 200 }] }, mayari: { looks: 'kaelen', keys: [{ at: 2200, pose: 'crouch', dur: 200 }] }, lawin: { leaves: true, opacity: 0 } }, { cues: [{ at: 1100, sfx: 'scribble' }, { at: 2150, sfx: ['thunder', 'bigHit', 'shatter'], flash: 'invert', shake: 'cataclysm', vfx: [{ type: 'debris', at: [1200, 500], amount: 2.6 }, { type: 'dust', at: [1200, 838], amount: 2.4 }, { type: 'flare', at: [1200, 200], dur: 500, amount: 1, color: '200,150,255' }] }] }),
      ...P(`172.3 shout/crouch @low | Get down! They know that we're here! | Over the falling stone.`),
    ]),
    scene({
      id: 'mga-upahan', title: { tl: 'Ang mga Upahang Bakal', en: 'The Hired Steel' }, backdrop: { id: 'eclipse_shrine_hall', breach: true }, ambience: 'storm', ambient: ['embers'], light: { rim: '#ffb070', side: -1, brightness: 0.96 }, score: 'battle', cold: true,
      stand: { gubat: { at: [1420, 260], props: ['vineSpear'], face: 'angry' }, guard: { at: [1120, 40], face: 'angry' }, tala: { at: [560, 0], props: T2, face: 'angry' }, kaelen: { at: [300, 40], props: ARMED, face: 'cold' } },
    }, [
      ...P(`
        172.4 angry/command >tala @low !rot | You have read far too much! Burn the shrine, and kill all four of them! | The mask is only half on now.
        172.5 angry/point >guard @bust | That armor came out of my father's own forges! Traitors to the honor of Apoy-Bayan! | She knows the hammer-marks.
        173.1 angry/channel >guard @low !fire | Anyone who carries sun-steel in the service of a usurper... will be judged by me! | Not a girl. A sentence being passed.`),
      R(steps.wrap([
        ...steps.round([['R', 'over', 'block'], ['L', 'kick', 'hit'], ['R', 'across', 'duck']]),
        ...steps.surge('L', 'eclipse', { stands: true, line: W('173.2', 'The floor is dragging our boots into the middle!', 'A big man, suddenly unable to lift his feet.', 700), cues: [{ at: 900, sfx: 'gravity', vfx: { type: 'gravity', at: [900, 700], dur: 2400, amount: 1.4 } }] }),
      ])),
      N('kaelen', { at: [620, 0], props: ARMED, face: 'cold', pose: 'kneel' }), N('guard', { at: [1060, 0], face: 'shock' }), N('tala', { at: [330, 20], props: T2, face: 'angry' }),
      // She uses the flat of his sword as a step. He was already holding it there.
      A(4400, ['tala', 'kaelen', 'guard'], 'wide', 'wide_establishing', { kaelen: { looks: 'guard', pose: 'crouch' }, tala: { turn: 0.85, keys: [{ at: 100, to: [560, 0], pose: 'dash_lean_blur', move: 'dash', dur: 500 }, { at: 620, to: [940, 0], pose: 'midair_acrobatic', leap: 340, dur: 1100, move: 'hop' }, { at: 1250, pose: 'slashAcross', dur: 160, ease: 'strike' }, { at: 1750, pose: 'crouch', dur: 160 }, { at: 2800, pose: 'idle_breathe', dur: 600 }] }, guard: { looks: 'tala', keys: [{ at: 1400, to: [1300, 60], pose: 'recoil', expression: 'pain', dur: 600, move: 'skid' }, { at: 2200, pose: 'fallen', dur: 500 }] } }, { combat: true, cues: [{ at: 600, sfx: ['clash', 'whoosh'], vfx: { type: 'sparks', at: [600, 560], amount: 1.4 } }, { at: 1330, sfx: ['ignite', 'bigHit', 'sting'], flash: 'invert', hitStop: 150, shake: 'cataclysm', vfx: [{ type: 'solar', at: [900, 480], dur: 1700, amount: 2.4 }, { type: 'ring', at: [900, 520], amount: 2.8, color: '255,236,190' }, { type: 'goldSparks', at: [1000, 500], amount: 2 }] }] }),
      ...P(`
        173.3 cold/point >tala @two | The stairs to the prison bridge are clear! | Side by side, not even breathing hard.
        173.4 angry/command >kaelen @low | Then let's catch that false druid! | She takes the steps three at a time.`),
    ]),
    // ------------------------------------------------------------------ pp. 174-176
    scene({
      id: 'tulay-ng-bilangguan', title: { tl: 'Ang Tulay ng Bilangguan', en: 'The Prison Bridge' }, backdrop: { id: 'glacier_fortress_bridge', alarm: true }, ambience: 'storm', light: { rim: VIOLET, side: 1, brightness: 0.96 }, grade: 'cold', score: 'dread', wind: -0.0024,
      stand: { gubat: { at: [1240, 0], face: 'angry' }, zephyr: { at: [660, 0], props: BOW, face: 'angry' }, kaelen: { at: [400, 60], props: ARMED, face: 'cold' }, tala: { at: [160, 0], props: T2 }, mayari: { at: [-60, 80], props: ['tide'] } },
    }, [
      ...P(`174.1 angry/draw >gubat @two | You have nowhere left to run! Tell me how to open the cells up there! | An arrow at full draw, ten paces.`),
      L('174.2', 'smirk', 'slamUp', 'Do you think the Lord Architect will let you take his hand alive?!', 'Laughing. The gold in his neck has begun to boil.', { look: 'low', to: 'zephyr', cues: [{ at: 600, sfx: 'rumble', tremor: { dur: 4200, power: 0.2 }, vfx: { type: 'aura', at: 'gubat.chest', dur: 5200, amount: 1.4, color: '255,206,90' } }] }),
      ...P(`174.3 shout/dash_lean_blur >gubat @two | The Architect is bursting the seed in his heart! Stop him! | Running toward it, not away.`),
      A(4200, ['gubat', 'kaelen'], 'wide', 'wide_establishing', { kaelen: { turn: 0.85, keys: [{ at: 0, to: [980, 20], pose: 'dash_lean_blur', move: 'dash', dur: 900 }, { at: 950, pose: 'reach', expression: 'shock', dur: 250 }] }, gubat: { looks: 'kaelen', pose: 'slamUp', keys: [{ at: 500, to: [1620, 200], pose: 'freefall', leap: 200, dur: 1200, move: 'hop', expression: 'closed' }, { at: 1700, opacity: 0, dur: 900 }], leaves: true }, zephyr: { looks: 'gubat' } }, { ambience: 'silence', cues: [{ at: 1500, sfx: ['ignite', 'choir'], vfx: [{ type: 'ashBurst', at: [1620, 500], amount: 3 }, { type: 'goldSparks', at: [1620, 480], amount: 2.4 }, { type: 'mandala', at: [1620, 460], kingdom: 'falseSun', dur: 2400, amount: 1.4 }] }] }),
      L('174.4', 'smirk', 'idle_breathe', 'Come to the North, last child of Karimlan... make your blade whole, for my return...', 'It is not the druid\'s voice any more.', { look: 'wide', cues: [{ at: 300, sfx: 'toll' }] }),
      ...P(`175.1 cold/clutch >zephyr @bust | The Architect killed his own man, so that no secret could be told... | Ash is still coming down on his sleeve.`),
      A(4600, 'malakor', 'wide', 'low_angle_hero', { malakor: { at: [1900, 120], props: ['cleaver'], turn: -0.8, expression: 'cold', keys: [{ at: 900, to: [1380, 0], pose: 'walk_stride', move: 'walk', dur: 2600, ease: 'linear' }, { at: 3600, pose: 'loom', dur: 500 }] }, kaelen: { looks: [1900, 0], pose: 'stance_low_guard' }, zephyr: { looks: [1900, 0] } }, { score: 'pale', backdrop: { things: [CAGE] }, cues: [{ at: 100, sfx: ['door', 'rumble'], shake: 'light', tremor: { dur: 1800, power: 0.3 }, vfx: { type: 'gale', dur: 4200, amount: 1.6 } }, { at: 1200, sfx: 'step' }, { at: 2000, sfx: 'step' }, { at: 2800, sfx: 'step' }] }),
      ...P(`
        175.2 smirk/point >zephyr @low | Welcome home, Prince Amihan-Bata! Look who has been waiting for you, inside the cage! | A host, showing a guest his room.
        175.3 shock/reach >malakor @bust | Amihan-Liit...?! My sister is alive!! Let her go, Malakor!! | Six years old again, all at once.`, { rest: { backdrop: { things: [CAGE] } } }),
      L('175.4', 'shock', 'recoil', 'No... the child in that cage is the Water-Mirror my mother made, twelve years ago!', 'She knows her mother\'s hand in the way the light bends.', { look: 'face' }),
      ...P(`
        176.1 shout/dash_lean_blur >malakor @low !wind | GIVE ME BACK MY SISTER, MALAKOR!! | There is no plan in it at all.
        176.2 shout/reach >zephyr @two | Wait, Zephyr! It's a trap! | His hand closes on empty air.`, { rest: { backdrop: { things: [CAGE] } } }),
      A(5200, ['zephyr', 'kaelen', 'malakor'], 'wide', 'wide_establishing', { zephyr: { looks: 'malakor', keys: [{ at: 0, to: [1020, 0], pose: 'dash_lean_blur', move: 'dash', dur: 900 }, { at: 1500, to: [700, 60], pose: 'recoil', expression: 'shock', dur: 500, move: 'skid' }] }, malakor: { looks: 'zephyr', pose: 'slamUp', keys: [{ at: 1150, pose: 'strikeAcross', expression: 'shout', dur: 130, ease: 'strike' }] }, kaelen: { props: LIT, turn: 0.85, keys: [{ at: 700, to: [1080, -60], pose: 'dash_lean_blur', move: 'dash', dur: 500 }, { at: 1220, pose: 'weapon_lock_brace', expression: 'pain', dur: 90 }, { at: 1900, to: [760, -30], pose: 'recoil_skid', dur: 900, move: 'skid' }] }, tala: { looks: 'malakor', keys: [{ at: 900, pose: 'bestow', expression: 'shout', dur: 250 }] }, mayari: { looks: 'malakor', keys: [{ at: 900, pose: 'bestow', expression: 'shout', dur: 250 }] } }, { combat: true, backdrop: { things: [CAGE] }, cues: [{ at: 300, sfx: 'swell' }, { at: 1240, sfx: ['thunder', 'bigHit', 'clash', 'sting'], flash: 'invert', hitStop: 180, shake: 'cataclysm', vfx: [{ type: 'wave', at: [1200, 830], angle: 180, dur: 1000, amount: 2.2, color: '190,160,255' }, { type: 'sparks', at: [1160, 440], amount: 2.6, color: '210,190,255' }, { type: 'ring', at: [1160, 440], amount: 2.4, color: '190,160,255' }] }, { at: 2300, sfx: ['chain', 'rumble', 'shatter'], shake: 'heavy', tremor: { dur: 2800, power: 0.8 }, vfx: [{ type: 'debris', at: [700, 838], amount: 2.6 }, { type: 'dust', at: [500, 838], amount: 2.4 }] }] }),
      L('176.3', 'shout', 'reach', 'NO!! MY SISTEEEER!!', 'Torn out of him while the bridge goes out from under his feet.', { look: 'bust', to: 'malakor', cues: [{ at: 200, sfx: 'rumble', tremor: { dur: 3600, power: 0.8 } }] }),
    ]),
    // ------------------------------------------------------------------ p. 177
    scene({
      id: 'pag-atras', title: { tl: 'Ang Pag-atras', en: 'The Retreat' }, backdrop: { id: 'storm_skiff_clouds' }, ambience: 'storm', light: { rim: VIOLET, side: 1, brightness: 0.92 }, score: 'farewell', cold: true, wind: -0.002,
      stand: { lawin: { at: [180, 60], face: 'cold' }, zephyr: { at: [820, 0], props: Z, face: 'sad' }, kaelen: { at: [600, 40], props: K, face: 'sad', looks: 'zephyr' }, tala: { at: [1090, 80], props: T, face: 'sad' }, mayari: { at: [1480, 40], props: ['tide'], face: 'sad' } },
    }, [
      ...P(`177.1 shout/weapon_lock_brace @wide | Hold on! Malakor's fleet is opening above us! We're pulling out! | He has lost one prince already. Not two.`),
      A(3600, ['kaelen', 'zephyr'], 'waist', 'medium_two_shot', { zephyr: { turn: 0.7, pose: 'reachUp', expression: 'shout', keys: [{ at: 1800, pose: 'clutch', expression: 'sad', dur: 700 }] }, kaelen: { looks: 'zephyr', pose: 'grab' } }, { cues: [{ at: 700, sfx: 'thunder', gain: 0.6 }] }),
      ...P(`
        177.2 sad/clutch >kaelen @bust | She was right there in front of me, Kaelen! I was only a few steps away from her! | Crying, and too angry to notice it.
        177.3 warm/touch >zephyr @two | If we had stayed there without a plan, all of us would have died. We'll come back... when we're ready to bring down that whole fortress. | He knows exactly what it is to be pulled away.`),
      L('177.4', 'sad', 'clutch', 'How do I tell him... that the sister he saw in the cage has been gone from this world for a long time?', 'Alone against the rail, with the rain on her face.', { look: 'face' }),
    ]),
    // ------------------------------------------------------------------ p. 178
    scene({
      id: 'bakas-ng-ukit', title: { tl: 'Ang Bakas ng Ukit', en: 'The Rubbing' }, backdrop: { id: 'northern_pine_campfire', things: [{ kind: 'mapTable', at: [800, 330], size: 1.1 }] }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: PINE, side: 1, brightness: 0.98 }, score: 'hearth',
      stand: { kaelen: { at: [700, 0], props: K }, tala: { at: [960, 20], props: T }, zephyr: { at: [1290, 60], props: Z, face: 'cold' }, mayari: { at: [360, 90], props: ['tide'], face: 'sad' } },
    }, [
      ...P(`178.1 cold/offer >tala @group | I got a rubbing of the carving before the roof came down. Now it's clear who our enemy is. | Charcoal to the elbows.`),
      I({ id: 'mural', sixth: true }, 4200, [{ at: 400, sfx: 'scribble' }, { at: 1900, sfx: 'toll' }]),
      ...P(`
        178.2 angry/point >kaelen @two | The First King beneath Alapaap started all of it... from the erasing of Karimlan, to the steel sold to Bagwis. | One line drawn through four hundred years.
        178.3 cold/clutch >kaelen @low !wind | To beat Malakor, I'll wake the ancient guardian of our clan, at the top of the mountain... the Tempest Garuda. | No tears left. Only a direction.
        178.4 cold/clutch >tala @two | And while you wake it, Tala and I will learn how to join fire and eclipse, in a single blade! | He looks at her. She is already nodding.`),
    ]),
    // ------------------------------------------------------------------ p. 179
    scene({
      id: 'tatlumpung-barko', title: { tl: 'Tatlumpung Barko', en: 'Thirty Ships' }, backdrop: { id: 'glacier_fortress_bridge', things: [{ kind: 'corvette', at: [200, 1500], up: 420, size: 1.1 }, { kind: 'corvette', at: [1500, 1900], up: 560, size: 1.1 }, { kind: 'corvette', at: [900, 2500], up: 760 }] }, ambience: 'storm', light: { rim: '#9ff0dc', side: 1, brightness: 0.96 }, score: 'pale', cold: true,
      stand: { bagwis: { at: [800, 0], face: 'cold' } },
    }, [
      ...P(`179.1 cold/command @low !wind | In three days we burn every camp in the North, and take the Stone of Karimlan! | Reading a list of things that have already happened.`),
    ]),
    scene({
      id: 'patotoo-ni-dayaw', title: { tl: 'Ang Patotoo ni Dayaw', en: 'Dayaw\'s Testimony' }, backdrop: { id: 'tala_forge_quarters', night: true }, ambience: 'forge', ambient: ['embers'], light: { rim: '#ff8a3a', side: -1, brightness: 0.95 }, score: 'dread', cold: true, env: 'cavern',
      stand: { magiting: { at: [1080, 0], face: 'cold', looks: 'dayaw' }, dayaw: { at: [600, 0], pose: 'kneel', face: 'sad', looks: 'magiting' } },
    }, [
      ...P(`179.2 sad/kneel >magiting @two | Tala and her smith saved me, Father. An ancient hand has poisoned the Council in Alapaap! | On his knees, and himself.`),
      A(3000, 'magiting', 'waist', 'low_angle_hero', { magiting: { turn: 0.8, keys: [{ at: 1200, expression: 'closed', dur: 600 }] } }, { alone: true, cues: [{ at: 1300, sfx: 'crackle' }] }),
    ]),
    scene({
      id: 'dalawang-takas', title: { tl: 'Dalawang Takas', en: 'Two Runaways' }, backdrop: { id: 'northern_pine_campfire' }, ambience: 'forge', ambient: ['embers', 'motes'], light: { rim: '#ffb060', side: 1, brightness: 1 }, score: 'rise', cold: true, view: 10,
      stand: { kaelen: { at: [620, 0], props: ['wristRibbon', 'hammer', 'hiltRing'], face: 'cold', looks: 'tala' }, tala: { at: [960, 0], props: T, face: 'warm', looks: 'kaelen' } },
    }, [
      A(4600, ['tala', 'kaelen'], 'full', 'medium_two_shot', { tala: { looks: 'kaelen', keys: [{ at: 500, pose: 'bestow', expression: 'closed', dur: 700 }] }, kaelen: { looks: 'tala', keys: [{ at: 1600, pose: 'hammerUp', dur: 400 }, { at: 2100, pose: 'hammerDown', dur: 110, ease: 'strike' }, { at: 3000, pose: 'hammerUp', dur: 400 }, { at: 3500, pose: 'hammerDown', dur: 110, ease: 'strike' }] } }, { cues: [{ at: 700, sfx: 'ignite', gain: 0.6, vfx: [{ type: 'solar', at: 'tala.hand', dur: 3800, amount: 1 }, { type: 'goldSparks', at: 'tala.hand', amount: 1.4 }] }, { at: 2200, sfx: 'anvil', shake: 'light', vfx: { type: 'goldSparks', at: 'kaelen.hand', amount: 1.6 } }, { at: 3600, sfx: 'anvil', shake: 'light', vfx: { type: 'goldSparks', at: 'kaelen.hand', amount: 2 } }] }),
      L('179.3', 'warm', 'idle_breathe', 'We began as two runaways, out of the ashes of Bantay-Bato...', 'He can say the name of the village without flinching now.', { look: 'face' }),
      A(3200, ['tala', 'kaelen'], 'wide', 'wide_establishing', { tala: { turn: 0.7, keys: [{ at: 300, pose: 'idle_breathe', dur: 600 }] }, kaelen: { props: K, turn: 0.7 } }, {}),
      L('179.4', 'cold', 'idle_breathe', '...and now we hold the storm that will change the face of the five kingdoms!', 'It is the first time he has believed it.', { look: 'low' }),
    ]),
    // ------------------------------------------------------------------ p. 180
    scene({
      id: 'gilid-ng-bangin', title: { tl: 'Sa Gilid ng Bangin', en: 'At the Edge' }, backdrop: { id: 'spire_glacier_causeway', things: [{ kind: 'corvette', at: [200, 2300], up: 500 }, { kind: 'corvette', at: [1500, 2700], up: 680 }] }, ambience: 'storm', ambient: ['motes'], light: { rim: '#dff4ff', side: 1, brightness: 1 }, score: 'rise',
      stand: { kaelen: { at: [680, 0], props: ARMED, face: 'cold' }, tala: { at: [930, 40], props: T2, face: 'cold' }, mayari: { at: [1180, 90], props: ['tide'], face: 'cold' }, zephyr: { at: [420, 60], props: BOW, face: 'cold' } },
    }, [
      ...P(`
        180.1 cold/point >kaelen @group | Behind those clouds, Bagwis's whole army is waiting. And the Prison of Ulap. | No fear in it any more.
        180.2 smirk/crossed >zephyr @low !eclipse | Let them wait. We'll be the ones who bring the thunder to their door! | The sword comes down off his shoulder.`),
      A(6400, ['kaelen', 'tala', 'mayari', 'zephyr'], 'wide', 'worm_eye_cathedral', { kaelen: { turn: 0.5, away: true, pose: 'stance_low_guard' }, tala: { turn: 0.4, away: true }, mayari: { turn: -0.4, away: true }, zephyr: { turn: 0.5, away: true } }, { cues: [...power('kaelen', 'eclipse', 300, 5800), ...power('tala', 'fire', 700, 5400), ...power('mayari', 'water', 1100, 5000), ...power('zephyr', 'wind', 1500, 4600), { at: 2600, sfx: ['thunder', 'swell'] }] }),
      L('180.3', 'cold', 'idle_breathe', 'From the heart of the Academy, to the throne of the shattered winds... the fire of rebellion is spreading!', 'The storyteller, on her feet.', { look: 'wide' }),
    ]),
  ],
};
