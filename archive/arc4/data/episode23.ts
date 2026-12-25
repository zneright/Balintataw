import type { Beat, Episode } from '../../types/episode';
import { cue } from '../moves';
import { actor, lens, say, shoulder, staged } from '../shots';
import { EMERALD, HUSH, PRISM, architect, chrome, fire, hiraya, kaelen, lakan, lira, smith, soren, water, wind } from './kit';

type Rest = Parameters<typeof actor>[2];
const TREE = { ...HUSH, light: { rim: EMERALD, side: 1, brightness: 1.02 } } as const satisfies Partial<Beat>;
/** Inside the vision: warm, faded, and four hundred years too late. */
const PAST = { locationId: 'mythic_first_age_vision', ambience: 'memory', grade: 'sepia', ambient: ['motes'], light: { rim: '#ffe0a0', side: 1, brightness: 1.06 }, rays: { kind: 'gold', power: 1.2 } } as const satisfies Partial<Beat>;
const NIGHTFALL = { ...PAST, grade: 'crimson', ambient: ['embers'], light: { rim: '#ff7a50', side: 1, brightness: 0.94 }, rays: null } as const satisfies Partial<Beat>;
/** The canopy is open, and the light through it is his. */
const COURT = { ...HUSH, backdrop: { skylightAt: -9999 }, light: { rim: PRISM, side: 1, brightness: 1 }, rays: { kind: 'prism', power: 1.1 } } as const satisfies Partial<Beat>;
const keeper = (x: number, rest: Rest = {}) => actor('arkitekto', x, { props: ['keeper'], pose: 'rest', expression: 'neutral', turn: 0, y: 950, ...rest });
const king = (x: number, rest: Rest = {}) => actor('karimlan', x, { props: ['baga'], pose: 'rest', expression: 'neutral', turn: 0, ...rest });
const god = (x: number, rest: Rest = {}) => architect(x, { y: 1000, turn: -0.4, ...rest });

export const episode23: Episode = {
  id: 'arc4-ep23',
  number: 23,
  title: { tl: 'Ang Kasalanan ni Bathala-Ulan', en: 'The Sin of Bathala-Ulan' },
  synopsis: {
    tl: 'Ipinakita ng Puno ang gabing itinago ng lahat ng aklat. At ang taong sumulat ng mga aklat na iyon ay bababa mula sa liwanag, upang makipag-usap.',
    en: 'The Tree shows them the night every book has hidden. And the one who wrote those books comes down out of the light, to talk.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Digmaan sa Loob ng Punong-Mundo', en: 'War Inside the World-Tree', baybayin: 'ᜇᜒᜄ᜔ᜋ' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'ang-anim-na-korona',
      title: { tl: 'Ang Anim na Korona', en: 'The Six Crowns' },
      card: { tl: 'Ang Anim na Korona', en: 'The Six Crowns', baybayin: 'ᜀᜈᜒᜋ᜔' },
      backdrop: { id: 'world_tree_sanctum' },
      ambience: 'silence',
      ambient: ['motes'],
      light: { rim: EMERALD, side: 1, brightness: 1.04 },
      rays: { kind: 'emerald', power: 1.2 },
      beats: staged('world_tree_sanctum', [
        // 1. Her palm, beside it, not on it.
        {
          duration: 8000, ...lens('worm_eye_cathedral', 800, { view: 0, y: 440, zoom: 1.12, to: { zoom: 1.0 }, ease: 'inOut' }),
          cast: [lira(760, { scale: 0.5, turn: 0.2, pose: 'rest', keys: [{ at: 1800, pose: 'reach', dur: 1500, ease: 'inOut' }] }), kaelen(600, { scale: 0.56, pose: 'rest', turn: 0.4 })],
          line: say('a4e23_s01_lira_01', 'lira', 'cavern', 'To the Shard, politely, as one asks an old person to tell a story.', 'Ipakita mo sa amin. Kahit masakit. Ipakita mo ang lahat.', 'Show us. Even if it hurts. Show us all of it.', { at: 3200 }),
          cues: [cue(400, 'hum', undefined, { gain: 0.4 }), cue(3300, 'choir', { type: 'ripple', at: [800, 850], dur: 4500, amount: 1.4 }, { gain: 0.5 })],
        },
        // 2. His arm answers her voice.
        {
          duration: 5200, ...lens('extreme_closeup', 800, { view: 10, y: 360, zoom: 1.4, to: { zoom: 1.52 } }),
          cast: [kaelen(800, { props: ['brandLit', 'bagaBack', 'hiltRing'], pose: 'channel', expression: 'shock', turn: 0.3 })],
          cues: [cue(300, ['lullaby', 'crackle'], [{ type: 'petals', at: [800, 480], dur: 4800, color: '220,236,255', amount: 1 }]), cue(4200, ['gong', 'choir'], undefined, { flash: 'white' })],
        },
        // 3. Seven moons.
        {
          duration: 9200, ...PAST, backdrop: { era: 'oath' }, ...lens('wide_establishing', 800, { view: 0, y: 340, zoom: 1.2, to: { y: 450, zoom: 1.0 }, ease: 'inOut', sweep: [-14, 10] }),
          line: say('a4e23_s01_narrator_01', null, 'whisper_mind', 'The elder, telling the oldest story there is, with wonder.', 'Bago ang mga kaharian, may pitong buwan sa langit. At sa ilalim ng dagat, may isang gutom na kumakain ng mga buwan.', 'Before the kingdoms, there were seven moons in the sky. And beneath the sea, a hunger that ate moons.', { at: 1200 }),
          cues: [cue(300, 'kulintang', undefined, { gain: 0.5 })],
        },
        // 4. Bathala-Ulan breaks the only thing he owns.
        {
          duration: 8200, ...PAST, backdrop: { era: 'oath' }, ...lens('worm_eye_cathedral', 800, { view: 0, y: 380, zoom: 1.0, to: { zoom: 1.08 } }),
          cast: [actor('bathala', 800, { scale: 0.56, y: 850, pose: 'reachUp', expression: 'closed', turn: 0 })],
          line: say('a4e23_s01_bathala_01', 'bathala', 'whisper_mind', 'Vast, gentle, tired. A father dividing an inheritance.', 'Hahatiin ko ang aking puso sa anim, upang wala sa inyong makahawak nito nang mag-isa.', 'I will break my heart in six, so that none of you may ever hold it alone.', { at: 900 }),
          cues: [cue(600, 'choir', { type: 'mandala', at: [800, 150], kingdom: 'prism', dur: 7400, amount: 0.5 }), cue(5600, ['glass', 'gong'], chrome(800, 180, 1.6), { flash: 'white', shake: 'light' })],
        },
        // 5. Six pillars, and a beast that sleeps.
        {
          duration: 7000, ...PAST, backdrop: { era: 'pillars' }, ...lens('wide_establishing', 800, { view: 0, y: 360, zoom: 1.1, to: { zoom: 1.0 }, ease: 'inOut', sweep: [10, -10] }),
          cues: [...[500, 1200, 1900, 2600, 3300, 4000].map((at) => cue(at, 'gong', undefined, { gain: 0.45, shake: 'light' })), cue(4900, 'lullaby', { type: 'petals', at: [800, 460], dur: 2000, color: '255,226,150', amount: 1 })],
        },
        // 6. And one person to look after it all.
        {
          duration: 8400, ...PAST, backdrop: { era: 'keeper' }, ...lens('low_angle_hero', 800, { view: 0, y: 390, zoom: 1.1, to: { zoom: 1.24 } }),
          cast: [keeper(800, { expression: 'warm', turn: 0.3, y: 990, scale: 0.94 })],
          line: say('a4e23_s01_arkitekto_01', 'arkitekto', 'whisper_mind', 'Young. Sincere. Not one false note in it, and that is what hurts.', 'Isinusumpa ko, Bathala. Babantayan ko silang lahat, hanggang sa huling araw ng aking buhay.', 'I swear it, Bathala. I will watch over them all, until the last day of my life.', { at: 1000 }),
          cues: [cue(400, 'bell', undefined, { gain: 0.4 })],
        },
        // 7. The last day of his life got closer.
        {
          duration: 6600, ...PAST, backdrop: { era: 'keeper' }, light: { rim: '#d8c8a0', side: -1, brightness: 0.86 }, ...lens('extreme_closeup', 800, { view: 0, y: 270, zoom: 1.7, to: { zoom: 1.9 } }),
          cast: [keeper(800, { pose: 'offer', expression: 'sad', turn: -0.3, keys: [{ at: 2600, expression: 'shock' }] })],
          line: say('a4e23_s01_arkitekto_02', 'arkitekto', 'whisper_mind', 'Looking at the first spot of age on the back of a hand. A child\'s fear in a grown throat.', 'Tumatanda ang aking mga kamay. Kapag nawala ako... sino ang magbabantay?', 'My hands are growing old. When I am gone... who will keep watch?', { at: 600 }),
          cues: [cue(600, 'heartbeat', undefined, { gain: 0.6 }), cue(3600, 'heartbeat', undefined, { gain: 0.8 })],
        },
        // 8. So he laid pipes.
        {
          duration: 7200, ...PAST, backdrop: { era: 'conduits' }, ambience: 'engine', ...lens('split_level_vertical', 800, { view: 0, y: 380, zoom: 1.1, to: { y: 480, zoom: 1.0 }, ease: 'inOut' }),
          line: say('a4e23_s01_narrator_02', null, 'whisper_mind', 'The wonder has gone out of the voice.', 'Palihim siyang naglatag ng gintong tubo sa ilalim ng Alapaap. At uminom siya. Bawat siglo, mas malalim.', 'In secret he laid golden pipes beneath Alapaap. And he drank. Each century, more deeply.', { at: 700 }),
          cues: [cue(300, 'hum', { type: 'drain', at: [800, 460], dur: 6600, color: '255,206,110', amount: 1.4 }), cue(4600, 'heartbeat')],
        },
        // 9. The Sixth King finds the pipe, and has a sword we know.
        {
          duration: 7800, ...PAST, backdrop: { era: 'conduits' }, ...lens('over_shoulder_right', 780, { view: 0, y: 360, zoom: 1.2, to: { zoom: 1.32 } }),
          cast: [king(620, { pose: 'point', expression: 'angry', turn: 0.7 }), { ...shoulder('arkitekto', 'right', { props: ['keeper'] }) }],
          line: say('a4e23_s01_karimlan_01', 'karimlan', 'whisper_mind', 'Deep, wounded, a friend first. He would still rather be wrong.', 'Kaibigan, itigil mo ito. Buhay ng mga anak natin ang dumadaloy sa tubong iyan.', 'My friend, stop this. That is the life of our children running through that pipe.', { at: 700 }),
          cues: [cue(300, 'hum', undefined, { gain: 0.4 })],
        },
        // 10. Two ears, one whisper.
        {
          duration: 8400, ...NIGHTFALL, backdrop: { era: 'conduits' }, ambience: 'dread', ...lens('medium_two_shot', 800, { view: 0, y: 400, zoom: 1.16, to: { zoom: 1.28 } }),
          cast: [keeper(800, { silhouette: true, eyeGlow: '#ffe9b0', pose: 'loom', scale: 0.86, y: 860 }), actor('fireKing', 470, { props: ['living'], pose: 'rest', expression: 'shock', turn: 0.6, y: 860, scale: 0.74 }), actor('waterQueen', 1130, { props: ['living'], pose: 'rest', expression: 'cold', turn: -0.6, y: 860, scale: 0.74 })],
          line: say('a4e23_s01_arkitekto_03', 'arkitekto', 'whisper_mind', 'Confiding, regretful, unhurried. A poison poured very slowly so as not to spill.', 'Masakit mang sabihin, binabalak ng Karimlan na angkinin ang lahat ng buwan. Kailangan ninyong mauna.', 'It pains me to say it. Karimlan means to take all the moons for himself. You must strike first.', { at: 700 }),
          cues: [cue(200, 'choir', undefined, { gain: 0.3 }), cue(6900, 'heartbeat')],
        },
        // 11. The night of it.
        {
          duration: 7600, ...NIGHTFALL, backdrop: { era: 'betrayal' }, ambience: 'dread', ...lens('wide_establishing', 800, { view: 0, y: 440, zoom: 1.14, to: { zoom: 1.0 }, ease: 'inOut', sweep: [-10, 12] }),
          cast: [king(800, { scale: 0.46, y: 852, pose: 'stance_low_guard', expression: 'cold', turn: 0 })],
          cues: [cue(200, ['ignite', 'rumble'], { type: 'blaze', at: [420, 800], dur: 7000, amount: 1.8 }, { shake: 'heavy', tremor: { dur: 6800, power: 0.35 } }), cue(1500, ['splash', 'thunder'], { type: 'blaze', at: [1200, 800], dur: 5800, amount: 1.6 }, { shake: 'heavy' }), cue(3300, ['shatter', 'bigHit'], { type: 'debris', at: [1000, 400], amount: 2.6, color: '60,54,80' }, { shake: 'cataclysm' }), cue(5200, 'toll')],
        },
        // 12. The last king puts down the sword to pick up a child.
        {
          duration: 7800, ...NIGHTFALL, backdrop: { era: 'betrayal' }, ambience: 'silence', ...lens('low_angle_hero', 800, { view: 0, y: 410, zoom: 1.14, to: { zoom: 1.28 } }),
          cast: [king(800, { pose: 'kneel_exhausted', expression: 'pain', turn: 0.3, tremble: 1.6, keys: [{ at: 3400, expression: 'closed' }] })],
          line: say('a4e23_s01_karimlan_02', 'karimlan', 'whisper_mind', 'Dying, and speaking to somebody not yet born. Entirely without hatred.', 'Itago ninyo ang bata. Balang araw, may hahawak muli ng talim na ito, at hindi siya matatakot sa dilim.', 'Hide the child. One day, someone will hold this blade again, and will not fear the dark.', { at: 900 }),
          cues: [cue(300, 'heartbeat'), cue(2600, 'heartbeat', undefined, { gain: 0.8 }), cue(5400, 'heartbeat', undefined, { gain: 0.5 })],
        },
        // 13. What they made from the guards who would not leave him.
        {
          duration: 7200, ...PAST, backdrop: { era: 'bones' }, grade: 'dim', ambience: 'dread', rays: null, insert: { id: 'chains' },
          line: say('a4e23_s01_narrator_03', null, 'whisper_mind', 'Almost a whisper. The ledger closes.', 'At mula sa mga buto ng kanyang mga bantay, pinanday nila ang unang Bakal-Patay.', 'And from the bones of his guardians, they forged the first Bakal-Patay.', { at: 700 }),
          cues: [cue(500, 'anvil', undefined, { gain: 0.5 }), cue(2300, 'anvil', undefined, { gain: 0.5 }), cue(4100, 'anvil', undefined, { gain: 0.5 }), cue(5800, 'chain')],
        },
        // 14. Back in the green light. Nobody looks at anybody.
        {
          duration: 9400, ...TREE, ...lens('medium_two_shot', 800, { view: 170, y: 420, zoom: 1.02, to: { zoom: 1.12 } }),
          cast: [soren(330, { props: ['bandaged'], pose: 'offer', expression: 'shock', turn: 0.2, look: -0.4, tremble: 1.4 }), fire(620, { props: ['chakram'], pose: 'kneel', expression: 'sad', turn: 0.3 }), water(920, { props: [], pose: 'kneel', expression: 'closed', turn: -0.3 }), kaelen(1230, { props: ['brandLit', 'baga'], pose: 'rest', expression: 'sad', turn: -0.4 })],
          line: say('a4e23_s01_soren_01', 'soren', 'cavern', 'Looking at the iron on his own wrists. Hardly any voice left.', 'Buto. Buong buhay ko, buto ng mga inosente ang suot ko sa aking mga kamay.', 'Bone. All my life, I have worn the bones of the innocent on my hands.', { at: 1800 }),
          cues: [cue(300, 'freeze', undefined, { gain: 0.3 }), cue(1300, 'chain', undefined, { gain: 0.4 })],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'ang-pagbaba-ng-arkitekto',
      title: { tl: 'Ang Pagbaba ng Arkitekto', en: 'The Architect Descends' },
      card: { tl: 'Ang Tagapag-ingat', en: 'The Keeper', baybayin: 'ᜊᜈ᜔ᜆᜌ᜔' },
      backdrop: { id: 'world_tree_sanctum', skylightAt: -9999 },
      ambience: 'silence',
      ambient: ['motes'],
      light: { rim: PRISM, side: 1, brightness: 1 },
      rays: { kind: 'prism', power: 1.2 },
      beats: staged('world_tree_sanctum', [
        // 1. The old glass goes to dust, gently.
        {
          duration: 5200, backdrop: { skylightAt: 1200 }, ...lens('worm_eye_cathedral', 800, { view: 0, y: 360, zoom: 1.14, to: { zoom: 1.0 }, ease: 'inOut' }),
          cues: [cue(500, 'crackle', undefined, { gain: 0.5 }), cue(1200, ['glass', 'choir'], [{ type: 'petals', at: [800, 260], dur: 3900, color: '255,220,130', amount: 2.4 }], { shake: 'light', flash: 'white' })],
        },
        // 2. Down the light, as if it had been laid for him.
        {
          duration: 7600, ...COURT, rays: { kind: 'prism', power: 1.8 }, ...lens('low_angle_hero', 800, { view: 0, y: 330, zoom: 1.02, to: { y: 420 }, ease: 'inOut' }),
          cast: [architect(800, { y: 60, scale: 0.7, turn: 0, keys: [{ at: 200, y: 850, dur: 6400, ease: 'inOut' }] })],
          cues: [cue(200, ['toll', 'choir'], { type: 'petals', at: [800, 420], dur: 7200, color: '255,236,200', amount: 1.6 }), cue(4800, 'toll')],
        },
        // 3. He applauds.
        {
          duration: 8400, ...COURT, ...lens('extreme_closeup', 800, { view: 0, y: 240, zoom: 1.6, to: { zoom: 1.74 } }),
          cast: [god(800)],
          line: say('a4e23_s02_arkitekto_01', 'arkitekto', 'cavern', 'Warm. Genuinely impressed. A teacher at a recital.', 'Bantay-Bato. Alapaap. Ang Maputlang Kaliskis. Nalampasan mo ang lahat, munting panday. Tunay akong humahanga.', 'Bantay-Bato. Alapaap. The Pale Scale. You survived them all, little smith. I am truly impressed.', { at: 800 }),
          cues: [...[500, 900, 1300].map((at) => cue(at, 'click', undefined, { gain: 0.6 }))],
        },
        // 4. Nobody claps back.
        {
          duration: 5200, ...COURT, ...lens('low_angle_hero', 800, { view: 172, y: 420, zoom: 1.0, to: { zoom: 1.1 }, sweep: [-6, 6] }),
          cast: [wind(170, { props: ['bow'], pose: 'guard', scale: 0.9 }), soren(390, { props: ['bandaged'], pose: 'idle_breathe', scale: 0.9 }), smith(620, { pose: 'idle_breathe', expression: 'cold', scale: 0.92 }), lira(780, { pose: 'reach', expression: 'sad', turn: 0.4, scale: 0.92 }), fire(960, { pose: 'idle_breathe', scale: 0.9 }), lakan(1180, { pose: 'stance_low_guard', scale: 0.9 }), hiraya(1400, { pose: 'stance_low_guard', expression: 'angry', scale: 0.9 })],
          cues: [cue(1200, 'heartbeat'), cue(3200, 'heartbeat')],
        },
        // 5. The argument, and it is not a stupid one.
        {
          duration: 10200, ...COURT, ...lens('over_shoulder_left', 860, { view: 0, y: 360, zoom: 1.16, to: { zoom: 1.26 } }),
          cast: [shoulder('kaelen', 'left', { props: ['brand', 'baga'] }), god(960, { pose: 'offer', scale: 0.96 })],
          line: say('a4e23_s02_arkitekto_02', 'arkitekto', 'cavern', 'Reasonable. He has made this case to himself every night for centuries and it still holds.', 'Limang kaharian, may tig-iisang diyos sa kamay. Kung wala ang takot na itinanim ko, naubos na sana sila bago pa isilang ang iyong lolo.', 'Five kingdoms, each with a god in its fist. Without the fear I planted, they would have wiped each other out before your grandfather was born.', { at: 600 }),
        },
        // 6. Tala.
        {
          duration: 7600, ...COURT, ...lens('extreme_closeup', 800, { view: 172, zoom: 1.85, to: { zoom: 2.0 } }),
          cast: [fire(800, { pose: 'idle_breathe', expression: 'angry', turn: 0.5 })],
          line: say('a4e23_s02_tala_01', 'tala', 'cavern', 'Shaking with it. A princess who has just learned what her crown is made of.', 'Kapayapaan ang tawag mo roon? Ginawa mong mamamatay-tao ang aking mga ninuno, at tinawag mo iyong balanse!', 'You call that peace? You made murderers of my ancestors, and you named it balance!', { at: 400 }),
          cues: [cue(300, 'crackle', undefined, { gain: 0.4 })],
        },
        // 7. A small correction, for accuracy.
        {
          duration: 7000, ...COURT, ...lens('over_shoulder_right', 780, { view: 0, y: 360, zoom: 1.18 }),
          cast: [god(640, { turn: 0.5, scale: 0.96 }), shoulder('tala', 'right')],
          line: say('a4e23_s02_arkitekto_03', 'arkitekto', 'cavern', 'Gently, as one corrects a bright pupil. That gentleness is unforgivable.', 'Bumulong lamang ako, munting prinsesa. Sila ang humawak ng sibat.', 'I only whispered, little princess. It was they who held the spear.', { at: 700 }),
        },
        // 8. Soren.
        {
          duration: 9000, ...COURT, ...lens('extreme_closeup', 800, { view: 168, zoom: 1.85, to: { zoom: 2.0 } }),
          cast: [soren(800, { props: ['bandaged'], pose: 'idle_breathe', expression: 'cold', turn: 0.5, keys: [{ at: 4300, expression: 'angry' }] })],
          line: say('a4e23_s02_soren_01', 'soren', 'cavern', 'Ice. He was seven. He remembers the boots.', 'Kinuha ninyo kami noong bata pa kami. Tinuruan ninyo kaming humalik sa kadena. Balanse rin ba ang tawag mo sa akin?', 'You took us when we were children. You taught us to kiss the chain. Was I balance to you, too?', { at: 600 }),
        },
        // 9. A pause. He does look at him.
        {
          duration: 7200, ...COURT, ...lens('extreme_closeup', 800, { view: 0, y: 240, zoom: 1.7, to: { zoom: 1.84 } }),
          cast: [god(800, { turn: 0.2, keys: [{ at: 1800, turn: -0.5, dur: 1300, ease: 'inOut' }] })],
          line: say('a4e23_s02_arkitekto_04', 'arkitekto', 'cavern', 'After a silence. Honest. That is the only word for it.', 'Ikaw ang pinakamahusay kong gawa, Soren. At oo. Isa kang kinakailangang kalungkutan.', 'You were my finest work, Soren. And yes. You were a necessary sorrow.', { at: 2200 }),
        },
        // 10. Lira, who is fourteen and is not arguing.
        {
          duration: 9400, ...COURT, ...lens('medium_two_shot', 780, { view: 172, y: 440, zoom: 1.4, to: { zoom: 1.6 } }),
          cast: [kaelen(560, { props: ['brand', 'baga'], pose: 'rest', expression: 'sad', turn: 0.6 }), lira(800, { pose: 'rest', expression: 'sad', turn: 0.6, keys: [{ at: 500, x: 860, dur: 1500, ease: 'inOut', move: 'walk' }] })],
          line: say('a4e23_s02_lira_01', 'lira', 'cavern', 'Quiet, not angry. Reporting something he may honestly not know.', 'Naririnig ko sila sa loob ng mga kadena. Umiiyak pa rin sila. Apat na raang taon na, at walang kumakanta sa kanila.', 'I can hear them inside the chains. They are still crying. Four hundred years, and no one sings to them.', { at: 1500 }),
          cues: [cue(5200, 'lullaby', undefined, { gain: 0.25 })],
        },
        // 11. For the length of one breath, nobody has an answer.
        {
          duration: 5400, ...COURT, ...lens('macro_footwork', 800, { view: 0, y: 470, zoom: 1.7, to: { zoom: 1.8 } }),
          cast: [god(800, { pose: 'offer', turn: -0.2, tremble: 0.8 })],
          cues: [cue(700, 'drip', undefined, { gain: 0.5 }), cue(2900, 'heartbeat', undefined, { gain: 0.6 })],
        },
        // 12. He puts the breath away.
        {
          duration: 7800, ...COURT, ...lens('low_angle_hero', 800, { view: 0, y: 380, zoom: 1.1, to: { zoom: 1.2 } }),
          cast: [god(800, { y: 940, scale: 0.94 })],
          line: say('a4e23_s02_arkitekto_05', 'arkitekto', 'cavern', 'The courtesy closes like a lid. To Kaelen: an offer, sincerely made.', 'Ibigay mo sa akin ang marka, anak ng Karimlan. Walang mamamatay ngayong araw. Pangako ko.', 'Give me the brand, child of Karimlan. No one will die today. You have my promise.', { at: 900 }),
        },
        // 13. Daki's ring catches the light.
        {
          duration: 5000, ...COURT, light: { rim: '#ffcf6a', side: 1, brightness: 1.02 }, insert: { id: 'ring-palm' },
          cues: [cue(500, 'glint'), cue(2400, 'lullaby', undefined, { gain: 0.3 })],
        },
        // 14. The answer.
        {
          duration: 11200, ...COURT, light: { rim: '#ffcf6a', side: 1, brightness: 1.04 }, ...lens('low_angle_hero', 800, { view: 172, y: 420, zoom: 1.06, to: { zoom: 1.24 }, ease: 'inOut' }),
          cast: [smith(800, { pose: 'idle_breathe', expression: 'cold', turn: 0.5, keys: [{ at: 300, x: 850, dur: 1400, ease: 'inOut', move: 'walk' }, { at: 5600, pose: 'point', expression: 'angry', dur: 420, ease: 'burst' }] })],
          line: say('a4e23_s02_kaelen_01', 'kaelen', 'cavern', 'Starts low and clear, a man reading his own verdict; the last sentence is a hammer.', 'Ang kapayapaang binuo sa ibabaw ng ninakaw na buhay ay hindi kapayapaan. Isa itong kulungan. At narito kami upang basagin ang rehas!', 'Peace built upon stolen lives is not peace. It is a cage. And we are here to break the bars!', { at: 1200 }),
          cues: [cue(600, 'step'), cue(1300, 'step'), cue(5700, ['glint', 'gong'], undefined, { shake: 'light' })],
        },
        // 15. He sighs. He really had hoped.
        {
          duration: 6000, ...COURT, ...lens('extreme_closeup', 800, { view: 0, y: 240, zoom: 1.7, to: { zoom: 1.84 } }),
          cast: [god(800, { turn: -0.1 })],
          line: say('a4e23_s02_arkitekto_06', 'arkitekto', 'cavern', 'A soft sigh first. Then four quiet words with a great weight on them.', 'Sayang. Kamukha mo talaga siya.', 'A pity. You truly do look like him.', { at: 1500 }),
        },
        // 16. Four halos.
        {
          duration: 5600, combat: true, ...COURT, ambience: 'dread', ...lens('worm_eye_cathedral', 800, { view: 0, y: 420, zoom: 1.12, to: { zoom: 0.98 }, dur: 3600, ease: 'inOut' }),
          cast: [architect(800, { scale: 0.72, y: 800, turn: 0, props: ['rings'], keys: [{ at: 600, pose: 'channel', dur: 900, ease: 'inOut' }, { at: 2799, opacity: 0, dur: 1 }] }), architect(800, { key: 'arkitektoHalos', scale: 0.72, y: 800, turn: 0, props: ['halos'], pose: 'channel', opacity: 0, keys: [{ at: 2798, opacity: 1, dur: 1 }] })],
          cues: [...(['fire', 'earth', 'water', 'wind'] as const).map((kingdom, i) => cue(1000 + i * 600, ['gong', 'ignite'], { type: 'mandala' as const, at: [[420, 330], [1180, 330], [420, 640], [1180, 640]][i] as [number, number], kingdom, dur: 4500 - i * 600, amount: 0.7 }, { shake: 'light' })), cue(3600, ['roar', 'beam'], undefined, { shake: 'cataclysm', tremor: { dur: 1900, power: 0.6 } })],
        },
      ]),
    },
  ],
};
