import type { Beat, CastMember, Episode } from '../../types/episode';
import { mayari, tala, zephyr } from '../arc2/kit';
import { cue } from '../moves';
import { actor, lens, say, staged } from '../shots';
import { ICE, kaelen as armed, vane, wounded } from './kit';

type Rest = Partial<CastMember>;
const FIRE = '#ffb464';
const CAMP = { light: { rim: FIRE, side: 1, brightness: 1 } } as const satisfies Partial<Beat>;
const NIGHT = { ...CAMP, ambience: 'silence' } as const satisfies Partial<Beat>;
const DECK = { locationId: 'alapaap_golden_clouds', backdrop: { deck: true, night: true }, wind: 0.0014, light: { rim: ICE, side: 1, brightness: 0.92 }, grade: 'cold' } as const satisfies Partial<Beat>;
const kaelen = (x: number, rest: Rest = {}) => actor('kaelen', x, { props: ['notes', 'bagaBack', 'hiltRing'], ...rest });
/** Later: the linen is off, and the ribbon has gone home. */
const bare = (x: number, rest: Rest = {}) => actor('kaelen', x, { props: ['brand'], pose: 'kneel', ...rest });
const girl = (x: number, rest: Rest = {}) => actor('lira', x, { expression: 'neutral', turn: -0.6, ...rest });
const lira = (x: number, rest: Rest = {}) => girl(x, { props: ['noRibbon'], ...rest });
const soren = (x: number, rest: Rest = {}) => actor('soren', x, { props: ['bandaged', 'noChains', 'collarScar'], pose: 'kneel', expression: 'neutral', turn: 0.5, ...rest });

export const episode18: Episode = {
  id: 'arc3-ep18',
  number: 18,
  title: { tl: 'Ang Aklat na Binura ng Langit', en: 'The Book Heaven Erased' },
  synopsis: {
    tl: 'Gumuho ang Kuta ng Puting Kaliskis, ngunit may isang aklat na hindi nasunog. At sa tabi ng apoy, may bagong awit na isinisilang.',
    en: 'The Fortress of the Pale Scale falls, but one book will not burn. And beside a fire, a new song is being born.',
  },
  endCard: {
    kicker: { tl: 'Wakas ng Ikatlong Yugto: Ang Kuta ng Puting Kaliskis', en: 'End of Arc Three: The Fortress of the Pale Scale' },
    tl: 'Itutuloy sa Ikaapat na Yugto: Mga Ugat ng Bakunawa', en: 'To be continued in Arc Four: Roots of the Bakunawa', baybayin: 'ᜊᜃᜓᜈᜏ',
  },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'ang-pagbagsak-ng-kuta',
      title: { tl: 'Ang Pagbagsak ng Kuta', en: 'The Fortress Falls' },
      card: { tl: 'Guho', en: 'Ruin', baybayin: 'ᜄᜓᜑᜓ' },
      backdrop: { id: 'glacier_collapse_inferno', spanBroken: true, clearAt: -9999 },
      ambience: 'dread',
      ambient: ['embers'],
      light: { rim: '#ffb070', side: 1, brightness: 0.96 },
      beats: staged('glacier_collapse_inferno', [
        // 1. The bridge does not wait for anyone to finish feeling something.
        {
          duration: 3600, combat: true, ...lens('z_depth_rush', 800, { view: 176, y: 440, zoom: 1.08, rot: -4, to: { zoom: 1.0, rot: 3 }, ease: 'whip' }),
          cast: [tala(1130, { pose: 'dash_lean_blur', expression: 'angry', turn: -0.3, keys: [{ at: 0, x: 1010, dur: 3400, ease: 'linear' }] }), armed(560, { props: ['notes', 'bagaBack'], pose: 'dash_lean_blur', expression: 'pain', turn: 0.3, keys: [{ at: 0, x: 640, dur: 3400, ease: 'linear' }] }), wounded(720, { props: ['slashed', 'noChains'], pose: 'kneel_exhausted', turn: 0.4, y: 836, keys: [{ at: 0, x: 780, dur: 3400, ease: 'linear', pose: 'walk_stride' }] }), lira(420, { props: [], pose: 'dash_lean_blur', expression: 'shock', turn: 0.4, keys: [{ at: 0, x: 500, dur: 3400, ease: 'linear' }] })],
          cues: [cue(0, ['rumble', 'whoosh'], { type: 'rocks', dur: 3600 }, { tremor: { dur: 3600, power: 0.7 } }), ...[500, 1000, 1500, 2000, 2500, 3000].map((at) => cue(at, 'step', undefined, { gain: 0.7 })), cue(1250, ['shatter', 'bigHit'], { type: 'debris', at: [300, 740], amount: 2, color: '150,170,210' }, { shake: 'heavy' })],
        },
        // 2. What is left of a man when the Order is taken out of him.
        {
          duration: 7000, ambience: 'silence', ...lens('medium_two_shot', 860, { view: 0, y: 440, zoom: 1.24, to: { zoom: 1.36 } }),
          cast: [vane(1060, { props: ['severed', 'torn'], graft: undefined, eyeGlow: undefined, pose: 'kneel', expression: 'sad', turn: -0.5 }), wounded(560, { props: ['slashed', 'noChains'], pose: 'reach', turn: 0.7, tremble: 1, keys: [{ at: 2400, pose: 'grab', dur: 400 }] })],
          line: say('a3e18_s01_vane_01', 'vane', 'open_sky', 'No menace left. An old man who has just read the last page. He almost laughs.', 'Kunin mo ang aklat sa aking kaban, Soren. Hindi ako kailanman ang panginoon ng kuta na ito.', 'Take the book from my vault, Soren. I was never the master of this fortress.', { at: 900 }),
          cues: [cue(300, 'rumble', undefined, { tremor: { dur: 2000, power: 0.25 } }), cue(5600, ['shatter', 'rumble'], { type: 'debris', at: [1260, 500], amount: 2, color: '120,130,170' }, { shake: 'heavy' })],
        },
        // 3. A stolen skiff, one hull-length ahead of the ice.
        {
          duration: 5200, combat: true, ...DECK, ...lens('low_angle_hero', 800, { view: 160, y: 430, zoom: 1.1, rot: -5, to: { rot: 3, zoom: 1.02 }, ease: 'inOut', sweep: [-14, 8] }),
          cast: [zephyr(420, { pose: 'reachUp', expression: 'shout', turn: 0.6, tremble: 1 }), lira(740, { props: [], pose: 'crouch', expression: 'shock', turn: 0.3 }), wounded(900, { props: ['slashed', 'noChains', 'ledger'], pose: 'kneel_exhausted', turn: -0.3 }), kaelen(1130, { pose: 'reach', expression: 'cold', turn: -0.5 })],
          line: say('a3e18_s01_zephyr_01', 'zephyr', 'open_sky', 'Yelling over canvas and falling ice. Terrified, and enjoying it a little.', 'Kumapit kayo! Hindi ko pa ito napag-aaralang ipreno!', 'Hold on! I have not learned how to stop this thing!', { at: 500 }),
          cues: [cue(0, ['gale', 'rumble'], undefined, { tremor: { dur: 4600, power: 0.5 } }), cue(1800, ['bigHit', 'shatter'], { type: 'debris', at: [260, 300], amount: 2, color: '180,200,236' }, { shake: 'cataclysm' })],
        },
        // 4. The spire goes the way of everything built on a child.
        {
          duration: 6400, ...lens('wide_establishing', 800, { view: 0, y: 380, zoom: 1.12, to: { y: 460, zoom: 1.0 }, ease: 'inOut' }),
          cues: [cue(300, ['rumble', 'roar'], [{ type: 'rocks', dur: 5800 }, { type: 'debris', at: [980, 300], amount: 2.8, color: '90,100,140' }], { shake: 'cataclysm', tremor: { dur: 5200, power: 0.8 } }), cue(1700, ['bigHit', 'steam'], [{ type: 'steam', at: [900, 780], amount: 3 }, { type: 'steam', at: [500, 800], amount: 2.4 }, { type: 'debris', at: [600, 420], amount: 2.6, color: '90,100,140' }], { shake: 'cataclysm' }), cue(3300, ['shatter', 'thunder'], [{ type: 'dust', at: [800, 800], amount: 3, color: '230,236,250' }], { shake: 'heavy' })],
        },
        // 5. It should have burned. He turns it over; it is cold.
        {
          duration: 6400, ...DECK, ambience: 'sky', ...lens('extreme_closeup', 800, { view: 160, y: 370, zoom: 1.5, to: { zoom: 1.6 } }),
          cast: [wounded(800, { props: ['slashed', 'noChains', 'ledger'], pose: 'offer', expression: 'cold', turn: -0.2, look: -0.4 })],
          line: say('a3e18_s01_soren_01', 'soren', 'open_sky', 'Short of breath, reading a spine with no title. Professional habit holding him upright.', 'Obsidyana. Hindi nasusunog. Ang uri ng aklat na itinatago kahit sa sariling hukbo.', 'Obsidian. It does not burn. The kind of book one hides even from one\'s own army.', { at: 700 }),
          cues: [cue(300, 'glint')],
        },
        // 6. One hand has written in the margin of every war.
        {
          duration: 8000, ...DECK, ambience: 'silence', ...lens('over_shoulder_right', 800, { view: 160, y: 360, zoom: 1.3, to: { zoom: 1.46 } }),
          cast: [mayari(560, { pose: 'crouch', expression: 'shock', turn: 0.7, look: 0.4 }), tala(1130, { pose: 'loom', expression: 'angry', turn: -0.7 }), wounded(830, { props: ['slashed', 'noChains', 'ledger'], pose: 'kneel', turn: 0, expression: 'cold' })],
          line: say('a3e18_s01_mayari_01', 'mayari', 'open_sky', 'A scholar reading aloud and wishing she could stop. Slower with each clause.', 'Iisang lagda sa bawat digmaan. Hindi Alapaap. Hindi ang Orden. Ang Arkitekto ang sumulat ng lahat.', 'One signature under every war. Not Alapaap. Not the Order. The Architect wrote them all.', { at: 700 }),
          cues: [cue(400, 'scribble', undefined, { gain: 0.4 }), cue(5200, 'heartbeat')],
        },
        // 7. He is already on the road.
        {
          duration: 7200, locationId: 'lupa_bato_golden_terraces', backdrop: { siege: true, hushed: true }, ambience: 'dread', grade: 'dim', light: { rim: '#d8a8ff', side: 1, brightness: 0.9 }, ...lens('worm_eye_cathedral', 800, { view: 0, y: 420, zoom: 1.0, to: { zoom: 1.12 } }),
          cast: [actor('arkitekto', 800, { silhouette: true, props: ['rings'], pose: 'rest', eyeGlow: '#e0c4ff', y: 850, scale: 0.66, keys: [{ at: 600, y: 856, scale: 0.76, dur: 6400, ease: 'linear' }] })],
          line: say('a3e18_s01_soren_02', 'soren', 'whisper_mind', 'Reading the last page over the picture. Flat, because the alternative is panic.', 'Patungo na siya sa Lupa-Bato. Pagkatapos, sa Gubat-Diwa. Dalawang Tipak na lamang ang kulang niya.', 'He is already marching on Lupa-Bato. Then Gubat-Diwa. He lacks only two Shards.', { at: 700 }),
          cues: [cue(200, 'toll'), cue(3400, 'step', undefined, { shake: 0.3 }), cue(5600, 'step', undefined, { shake: 0.35 })],
        },
        // 8. What all of it was for.
        {
          duration: 7800, ...DECK, ambience: 'silence', ...lens('extreme_closeup', 780, { view: 160, zoom: 1.9, to: { zoom: 2.1 } }),
          cast: [tala(780, { expression: 'shock', turn: 0.3, keys: [{ at: 3400, expression: 'angry' }] })],
          line: say('a3e18_s01_tala_01', 'tala', 'open_sky', 'A nursery horror, said by a grown woman of seventeen who no longer thinks it is a story.', 'Ang Bakunawa. Hindi alamat ang kulungan sa ilalim ng kontinente. At bubuksan niya ito.', 'The Bakunawa. The prison beneath the continent is no legend. And he means to open it.', { at: 600 }),
          cues: [cue(300, 'heartbeat'), cue(3400, 'rumble', undefined, { gain: 0.5, tremor: { dur: 1600, power: 0.15 } })],
        },
        // 9. North, to somewhere with trees.
        {
          duration: 5800, ...DECK, ambience: 'sky', ...lens('wide_establishing', 800, { view: 150, y: 440, zoom: 1.12, to: { zoom: 1.0 }, ease: 'inOut' }),
          cast: [kaelen(720, { pose: 'rest', expression: 'cold', turn: 0.5, scale: 0.72, y: 850 }), lira(860, { props: [], pose: 'rest', expression: 'sad', turn: -0.5, scale: 0.72, y: 848, keys: [{ at: 2300, x: 815, dur: 900, ease: 'inOut' }] })],
          cues: [cue(500, 'gale', undefined, { gain: 0.5 }), cue(3300, 'lullaby', undefined, { gain: 0.25 })],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'siga-sa-hilaga',
      title: { tl: 'Ang Siga sa Hilaga', en: 'The Northern Fire' },
      card: { tl: 'Ang Siga sa Hilaga', en: 'The Northern Fire', baybayin: 'ᜐᜒᜄ' },
      backdrop: { id: 'northern_pine_campfire' },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: FIRE, side: 1, brightness: 1 },
      beats: staged('northern_pine_campfire', [
        // 1
        {
          duration: 7600, ...NIGHT, ...lens('wide_establishing', 800, { view: 0, y: 400, zoom: 1.2, to: { y: 460, zoom: 1.04 }, ease: 'inOut', sweep: [-10, 6] }),
          cast: [zephyr(200, { props: [], pose: 'crouch', turn: 0.7, scale: 0.6, y: 850 }), mayari(420, { pose: 'kneel', turn: 0.6, scale: 0.6, y: 856 }), soren(570, { turn: 0.2, scale: 0.62, y: 858 }), kaelen(1080, { pose: 'kneel', turn: -0.6, scale: 0.6, y: 858 }), lira(1210, { props: [], pose: 'kneel', turn: -0.6, scale: 0.6, y: 854 }), tala(1390, { pose: 'crouch', turn: -0.7, scale: 0.6, y: 850 })],
          cues: [cue(400, 'crackle'), cue(2600, 'crackle', undefined, { gain: 0.6 }), cue(5200, 'crackle', undefined, { gain: 0.7 })],
        },
        // 2. Fire closes it. Water keeps the fire honest.
        {
          duration: 7800, ...CAMP, ambience: 'silence', ...lens('medium_two_shot', 800, { view: 20, y: 500, zoom: 1.36, to: { zoom: 1.46 } }),
          cast: [mayari(530, { pose: 'reach', expression: 'neutral', turn: 0.8, y: 940, props: ['tide'] }), tala(1080, { pose: 'reach', expression: 'neutral', turn: -0.8, y: 940 }), soren(800, { props: ['slashed', 'noChains'], expression: 'pain', turn: 0, tremble: 1.2, keys: [{ at: 4200, expression: 'closed' }] })],
          line: say('a3e18_s02_tala_01', 'tala', 'open_sky', 'Brisk, hands busy. An apology hidden inside a medical instruction.', 'Tiisin mo. Hindi na apoy ng galit ito. Panahi lang.', 'Bear it. This is not the fire of anger anymore. It is only for mending.', { at: 900 }),
          cues: [cue(600, 'steam', { type: 'steam', at: [800, 620], amount: 0.5 }), cue(4200, 'drip')],
        },
        // 3. There is no road back, and he says it as if it were the weather.
        {
          duration: 8200, ...NIGHT, ...lens('extreme_closeup', 800, { view: 40, y: 430, zoom: 1.8, to: { zoom: 1.95 } }),
          cast: [soren(800, { expression: 'neutral', turn: 0.4, look: 0.3, keys: [{ at: 4200, expression: 'warm', look: 0 }] })],
          line: say('a3e18_s02_soren_01', 'soren', 'open_sky', 'Peaceful, and surprised to be. The word "malaya" is tried on like a coat.', 'Sinunog na nila ang pangalan ko sa Orden. Wala na akong uuwian. Kakaiba. Ganito pala ang malaya.', 'They have burned my name from the Order. I have no home to return to. Strange. So this is what free feels like.', { at: 800 }),
          cues: [cue(500, 'crackle', undefined, { gain: 0.5 })],
        },
        // 4. A thing he had no right to keep and could not throw away.
        {
          duration: 8800, ...NIGHT, ...lens('over_shoulder_left', 820, { view: -30, y: 470, zoom: 1.4, to: { zoom: 1.5 } }),
          cast: [kaelen(560, { pose: 'kneel', turn: 0.8, expression: 'neutral', keys: [{ at: 3700, expression: 'sad' }] }), soren(1010, { props: ['bandaged', 'noChains', 'link'], pose: 'kneel', turn: -0.8, expression: 'sad', keys: [{ at: 900, look: 0.4 }, { at: 3600, look: -0.4 }] })],
          line: say('a3e18_s02_soren_02', 'soren', 'open_sky', 'He has practised this sentence since a certain cliff. It comes out plain.', 'Naputol ito noong gabing pinakawalan kita. Itinago ko, para maalala kong minsan, tama ang ginawa ko.', 'This broke the night I let you go. I kept it, so I would remember that once, I did the right thing.', { at: 1300 }),
          cues: [cue(900, 'chain', undefined, { gain: 0.5 }), cue(6200, 'click', undefined, { gain: 0.6 })],
        },
        // 5. Kaelen closes his hand on it.
        {
          duration: 5200, ...NIGHT, ...lens('extreme_closeup', 800, { view: -150, y: 440, zoom: 1.8, to: { zoom: 1.92 } }),
          cast: [kaelen(800, { pose: 'kneel', props: ['notes', 'bagaBack', 'hiltRing', 'link'], turn: 0.5, look: 0.2, expression: 'sad', keys: [{ at: 1900, expression: 'warm' }] })],
          line: say('a3e18_s02_kaelen_01', 'kaelen', 'open_sky', 'Warm and clear. One word does the forgiving.', 'Kapatid. Hindi lang minsan.', 'Brother. It was more than once.', { at: 1500 }),
          cues: [cue(700, 'heartbeat', undefined, { gain: 0.5 })],
        },
        // 6. Somebody has to say something stupid, and he is a professional.
        {
          duration: 8000, ...CAMP, ...lens('low_angle_hero', 760, { view: 70, y: 490, zoom: 1.34, to: { zoom: 1.24 } }),
          cast: [zephyr(720, { props: ['bow'], pose: 'crouch', expression: 'smirk', turn: 0.4, keys: [{ at: 3800, turn: 0.8, dur: 300 }] }), tala(1080, { pose: 'crouch', expression: 'neutral', turn: -0.7, keys: [{ at: 5000, expression: 'smirk' }] })],
          line: say('a3e18_s02_zephyr_01', 'zephyr', 'open_sky', 'Whittling, grinning, absolutely sincere underneath. The last word is a yawn turned into a battle-cry.', 'Limang kaharian ang kalaban natin? Sakto, hindi na nakakabagot!', 'Five kingdoms against us? Perfect. No more being bored!', { at: 900 }),
          cues: [cue(300, 'scribble', undefined, { gain: 0.4 }), cue(2200, 'scribble', undefined, { gain: 0.4 }), cue(6400, 'crackle')],
        },
        // 7. Six cups. Nobody makes a speech.
        {
          duration: 6400, ...CAMP, ...lens('high_angle_overlook', 800, { view: 10, y: 500, zoom: 1.1, to: { zoom: 1.18 }, sweep: [-6, 6] }),
          cast: [zephyr(420, { props: [], pose: 'crouch', turn: 0.7, scale: 0.72, y: 790 }), mayari(600, { pose: 'kneel', turn: 0.5, scale: 0.72, y: 760, expression: 'warm' }), soren(1010, { turn: -0.5, scale: 0.74, y: 760 }), kaelen(560, { pose: 'kneel', turn: 0.7, scale: 0.86, y: 900, expression: 'warm' }), lira(760, { props: [], pose: 'kneel', turn: 0.4, scale: 0.86, y: 905, expression: 'warm' }), tala(1200, { pose: 'crouch', turn: -0.7, scale: 0.8, y: 850, expression: 'smirk' })],
          cues: [cue(600, 'crackle'), cue(2300, 'lullaby', undefined, { gain: 0.3 }), cue(4600, 'crackle', undefined, { gain: 0.6 })],
        },
        // 8. Later, when the others are asleep. He takes off the list of who he is.
        {
          duration: 8400, ...NIGHT, ...lens('over_shoulder_left', 800, { view: 24, y: 480, zoom: 1.5, to: { zoom: 1.62 } }),
          cast: [kaelen(720, { props: ['notes'], pose: 'kneel', turn: 0.3, look: -0.2, expression: 'neutral', keys: [{ at: 1400, look: -0.5 }, { at: 5199, opacity: 0, dur: 1 }] }), bare(720, { key: 'kaelenBare', turn: 0.3, look: -0.2, expression: 'sad', opacity: 0, keys: [{ at: 5198, opacity: 1, dur: 1 }] }), lira(980, { props: [], pose: 'kneel', turn: -0.6, expression: 'neutral', look: -0.3 })],
          line: say('a3e18_s02_kaelen_02', 'kaelen', 'open_sky', 'To her, not to himself. Quiet but fully voiced, the relief of confessing a small thing that is not small.', 'Isinulat ko kayong lahat dito. Natakot akong magising na estranghero ang mukha mo.', 'I wrote all of you down here. I was afraid of waking to find your face a stranger\'s.', { at: 1200 }),
          cues: [cue(1700, 'scribble', undefined, { gain: 0.25 }), cue(5200, 'whoosh', { type: 'dust', at: [740, 640], amount: 0.3, color: '240,230,206' }, { gain: 0.2 })],
        },
        // 9. The ribbon goes back where it lives.
        {
          duration: 7600, ...NIGHT, ...lens('extreme_closeup', 820, { view: 50, y: 420, zoom: 1.7, to: { zoom: 1.86 } }),
          cast: [lira(820, { pose: 'kneel', turn: -0.3, expression: 'neutral', keys: [{ at: 600, turn: 0.2, dur: 900, ease: 'inOut' }, { at: 2999, opacity: 0, dur: 1 }] }), girl(820, { key: 'liraRibbon', props: [], pose: 'kneel', turn: 0.2, expression: 'warm', opacity: 0, keys: [{ at: 2998, opacity: 1, dur: 1 }, { at: 3700, turn: -0.3, dur: 900 }] })],
          line: say('a3e18_s02_lira_01', 'lira', 'open_sky', 'Fourteen, and wiser than the room. Tying the knot on the last word.', 'Kung mawala man ang mga lumang awit, Kuya, gagawa tayo ng bago.', 'If the old songs are gone, Brother, then we will make new ones.', { at: 3300 }),
          cues: [cue(700, 'glint', undefined, { gain: 0.25 })],
        },
        // 10. Her head on his shoulder, and a tune nobody has ever heard.
        {
          duration: 11000, ...NIGHT, ...lens('extreme_closeup', 800, { view: 0, y: 460, zoom: 1.5, to: { zoom: 1.72 }, ease: 'inOut' }), light: { rim: '#ffd49a', side: 1, brightness: 1.04 },
          cast: [bare(670, { turn: 0.2, expression: 'sad', keys: [{ at: 3400, expression: 'closed' }, { at: 6200, expression: 'warm' }] }), girl(890, { pose: 'kneel', turn: -0.5, expression: 'warm', keys: [{ at: 500, x: 850, dur: 1500, ease: 'inOut' }, { at: 2100, expression: 'closed' }] })],
          cues: [cue(2300, 'lullaby'), cue(6200, 'lullaby', undefined, { gain: 0.8 }), cue(8600, 'crackle', undefined, { gain: 0.4 })],
        },
        // 11. Under everything, something has been listening to the song.
        {
          duration: 7200, locationId: 'bakunawa_living_spine', backdrop: { serpentEye: 2600 }, ambience: 'dread', grade: 'dim', ambient: ['motes'], light: { rim: '#c9a0ff', side: 1, brightness: 0.8 }, ...lens('worm_eye_cathedral', 800, { view: 0, y: 470, zoom: 1.0, to: { zoom: 1.08 } }),
          cast: [actor('arkitekto', 800, { props: ['rings'], silhouette: true, eyeGlow: '#f0d8ff', pose: 'rest', expression: 'smirk', turn: 0, y: 470, scale: 0.4, opacity: 0, keys: [{ at: 3600, opacity: 1, dur: 900 }] })],
          cues: [cue(300, 'rumble', undefined, { tremor: { dur: 6600, power: 0.4 } }), cue(1600, 'heartbeat', undefined, { gain: 1.3 }), cue(2600, ['roar', 'toll'], undefined, { shake: 'cataclysm' }), cue(4600, 'heartbeat', undefined, { gain: 1.3 }), cue(5600, 'glint')],
        },
      ]),
    },
  ],
};
