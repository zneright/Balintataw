import type { Beat, CastMember, Episode } from '../../types/episode';
import { eyeCut } from '../combat';
import { cue } from '../moves';
import { actor, deep, lens, say, shoulder, staged } from '../shots';
import { GOLD, STORM, armed, dayaw, glitch, mayari, tala, zephyr } from './kit';

type Rest = Partial<CastMember>;
const soren = (x: number, rest: Rest = {}) => actor('soren', x, { props: ['noChains'], expression: 'cold', turn: -0.7, ...rest });
const guard = (x: number, n: number, rest: Rest = {}) => actor('guard', x, { key: `guard${n}`, pose: 'stance_low_guard', ...rest });
const SHIP = { backdrop: { flagship: true, rampAt: -9999 } } satisfies Partial<Beat>;
const HULL = { backdrop: { flagship: true } } satisfies Partial<Beat>;
const BRIDGE = { backdrop: { bridge: true } } satisfies Partial<Beat>;
const HUSH = { ...SHIP, ambience: 'silence', ambient: ['rain'], wet: 1 } satisfies Partial<Beat>;
const bolt = (at: number, gain = 1) => cue(at, 'thunder', undefined, { gain });
const strikeOfLight = (at: number) => cue(at, 'thunder', undefined, { flash: 'white', shake: 'light' });

export const episode12: Episode = {
  id: 'arc2-ep12',
  number: 12,
  title: { tl: 'Ang Sugo sa Gitna ng Ulan', en: 'The Envoy in the Rain' },
  synopsis: {
    tl: 'Apat na takas, isang hukbong nakapaligid, at isang puting barkong bumababa mula sa kidlat. Isang tao lamang ang lumabas dito, at may dala siyang liham.',
    en: 'Four outlaws, an army all around them, and a white ship coming down out of the lightning. Only one man walks out of it, and he is carrying a letter.',
  },
  endCard: {
    kicker: { tl: 'Wakas ng Ikalawang Yugto: Ang Kuta ng mga Unos', en: 'End of Arc Two: The Citadel of Storms' },
    tl: 'Itutuloy sa Ikatlong Yugto: Ang Kuta ng Puting Kaliskis', en: 'To be continued in Arc Three: The Fortress of the Pale Scale', baybayin: 'ᜏᜃᜐ᜔',
  },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'sa-gitna-ng-unos',
      title: { tl: 'Sa Gitna ng Unos', en: 'Into the Storm' },
      card: { tl: 'Ang mga Daungan ng Unos', en: 'The Storm Docks of Alapaap', baybayin: 'ᜂᜈᜓᜐ᜔' },
      backdrop: { id: 'alapaap_storm_docks' },
      ambience: 'rainstorm',
      ambient: ['rain'],
      light: { rim: STORM, side: 1, brightness: 0.88 },
      beats: staged('alapaap_storm_docks', [
        {
          duration: 5600, wet: 1, wind: 1.4, ...lens('wide_establishing', 800, { view: -40, y: 380, zoom: 1.14, to: { y: 450, zoom: 1.0 }, ease: 'inOut', sweep: [-24, 10] }),
          cues: [cue(100, 'bell'), strikeOfLight(900), cue(1900, 'bell'), cue(3700, 'bell'), bolt(4300, 0.6)],
        },
        // One hand over the broken edge of the pier. Then four.
        {
          duration: 3600, wet: 1, wind: 1.4, ...lens('macro_footwork', 760, { view: 20, y: 700, zoom: 1.9, to: { y: 640, zoom: 1.6 }, ease: 'inOut' }),
          cast: [armed(800, { y: 1160, pose: 'reachUp', expression: 'pain', turn: 0.2, keys: [{ at: 900, y: 960, dur: 900, ease: 'inOut' }, { at: 1900, y: 850, pose: 'kneel_exhausted', dur: 900, ease: 'inOut' }] })],
          cues: [cue(0, 'steam', { type: 'steam', at: [800, 860], amount: 0.7 }), cue(900, 'step', { type: 'splash', at: [780, 850], amount: 0.5 }), cue(2700, 'drip')],
        },
        {
          duration: 5200, wet: 1, wind: 1.4, ...lens('low_angle_hero', 800, { view: 24, y: 440, zoom: 1.12, to: { zoom: 1.24 } }),
          cast: [
            mayari(330, { pose: 'kneel_exhausted', expression: 'pain', turn: 0.4, keys: [{ at: 2500, pose: 'idle_breathe', expression: 'neutral', dur: 900 }] }), zephyr(560, { props: ['bow'], pose: 'crouch', expression: 'pain', turn: 0.4, keys: [{ at: 1900, pose: 'idle_breathe', dur: 800 }] }),
            armed(830, { pose: 'kneel_exhausted', expression: 'pain', turn: 0.2, keys: [{ at: 3000, pose: 'rest', expression: 'cold', dur: 900 }] }), tala(1080, { pose: 'reach', expression: 'pain', turn: -0.6, keys: [{ at: 3000, pose: 'idle_breathe', dur: 800 }] }),
          ],
          cues: [cue(0, null, [{ type: 'steam', at: [820, 840], amount: 0.6 }]), bolt(1200, 0.7), cue(3000, 'step'), cue(3900, 'bell')],
        },
        {
          ...lens('extreme_closeup', 640, { view: 70 }), wet: 1, wind: 1.2,
          cast: [zephyr(640, { props: ['bow'], expression: 'smirk', turn: 0.5, keys: [{ at: 2600, expression: 'neutral', look: 0.8 }] })],
          line: say('a2e8_s04_zephyr_01', 'zephyr', 'open_sky', 'Winded, delighted, spitting rain. The joke dies on the last word.', 'Buhay tayo. Lahat. Hindi ko inakalang masasabi ko ’yan ngayong... naku.', 'We are alive. All of us. I did not think I would get to say that toda... oh no.', { at: 300 }),
          cues: [cue(2700, 'bell')],
        },
        // Lamps, then spears, then the whole pier.
        {
          duration: 4600, wet: 1, wind: 1.2, ...lens('high_angle_overlook', 800, { view: 30, y: 500, zoom: 1.2, to: { zoom: 1.0 }, ease: 'inOut', dur: 2600 }),
          cast: [
            mayari(640, { ...deep('high_angle_overlook', 0.6), turn: -0.6, expression: 'angry' }), zephyr(740, { ...deep('high_angle_overlook', 0.62), props: ['bow'], turn: -0.5, expression: 'angry' }), armed(860, { ...deep('high_angle_overlook', 0.64), turn: 0.6, pose: 'stance_low_guard' }), tala(960, { ...deep('high_angle_overlook', 0.62), turn: 0.7, expression: 'angry', pose: 'guard' }),
            ...[-60, 90, 240].map((x, i) => guard(x, i, { ...deep('high_angle_overlook', 0.66 + i * 0.02), turn: 0.8, keys: [{ at: 300 + i * 160, x: x + 220, dur: 800, ease: 'out' }] })),
            ...[1360, 1510, 1660].map((x, i) => guard(x, i + 3, { ...deep('high_angle_overlook', 0.7 - i * 0.02), turn: -0.8, keys: [{ at: 420 + i * 160, x: x - 220, dur: 800, ease: 'out' }] })),
          ],
          cues: [cue(200, ['step', 'bell']), cue(600, 'step'), cue(1000, ['step', 'clash'], undefined, { shake: 'light' }), strikeOfLight(2600)],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'ang-hatol',
      title: { tl: 'Ang Hatol', en: 'The Sentence' },
      backdrop: { id: 'alapaap_storm_docks' },
      ambience: 'rainstorm',
      ambient: ['rain'],
      light: { rim: '#ff9a7a', side: -1, brightness: 0.9 },
      beats: staged('alapaap_storm_docks', [
        {
          duration: 7600, ...BRIDGE, ...lens('low_angle_hero', 800, { view: 0, y: 400, zoom: 1.16, to: { zoom: 1.32 } }),
          cast: [guard(420, 0, { pose: 'rest', turn: 0.3 }), dayaw(800, { expression: 'smirk', turn: 0.2, pose: 'rest', keys: [{ at: 2600, pose: 'point', dur: 260, ease: 'burst', turn: -0.3 }] }), guard(1180, 1, { pose: 'rest', turn: -0.3 })],
          line: say('a2e8_s04_dayaw_01', 'dayaw', 'open_sky', 'A public voice, trained for squares. He is enjoying how well it carries over thunder.', 'Mga mamamayan ng Alapaap! Masdan ninyo ang apat na erehe na gumiba sa Kolosyum ng Limang Korona!', 'Citizens of Alapaap! Behold the four heretics who brought down the Colosseum of Five Crowns!', { at: 700 }),
          cues: [cue(200, 'gong'), bolt(5200, 0.6)],
        },
        {
          ...lens('worm_eye_cathedral', 800, { view: 150, y: 420, zoom: 1.12 }), wet: 1,
          cast: [tala(700, { expression: 'angry', turn: 0.4, look: 0.9, pose: 'guard' }), armed(1000, { turn: -0.2, look: -0.6, pose: 'stance_low_guard' })],
          line: say('a2e8_s04_tala_02', 'tala', 'open_sky', 'Shouted up through the rain, voice cracking on the second word.', 'Dayaw! Alam mo kung ano ang nasa ilalim ng lungsod na ito!', 'Dayaw! You know what lies beneath this city!', { at: 250 }),
        },
        {
          duration: 5600, ...BRIDGE, ...lens('extreme_closeup', 800, { view: 0, zoom: 2.1 }),
          cast: [dayaw(800, { expression: 'smirk', turn: -0.3, keys: [{ at: 1700, expression: 'cold' }] })],
          line: say('a2e8_s04_dayaw_02', 'dayaw', 'open_sky', 'Low now, for her alone. The smile stays on after the warmth leaves it.', 'Wala akong nakikita sa ilalim, kapatid. Taksil lamang ang nakikita ko.', 'I see nothing beneath, sister. I see only a traitor.', { at: 500 }),
        },
        {
          duration: 4200, ...lens('dutch_combat', 800, { view: -30, y: 440, zoom: 1.12 }), wet: 1,
          cast: [
            guard(150, 0, { turn: 0.9, keys: [{ at: 700, x: 280, dur: 420, ease: 'burst' }] }), mayari(520, { props: ['tide'], turn: -0.8, expression: 'angry', pose: 'guard' }), zephyr(700, { props: ['bowDrawn'], pose: 'draw', turn: -0.6, expression: 'angry' }),
            armed(910, { pose: 'stance_low_guard', turn: 0.8 }), tala(1090, { props: ['chakram', 'chakramA'], pose: 'guard', turn: 0.8, expression: 'angry' }), guard(1500, 1, { turn: -0.9, keys: [{ at: 700, x: 1370, dur: 420, ease: 'burst' }] }),
          ],
          cues: [cue(200, 'glint'), cue(760, ['step', 'clash'], { type: 'splash', at: [300, 850], amount: 0.5 }, { shake: 'light' }), cue(2600, 'heartbeat')],
        },
        // The arm goes up. It never comes down.
        {
          duration: 4200, ...BRIDGE, ambience: 'silence', ...lens('low_angle_hero', 800, { view: 0, y: 380, zoom: 1.4, to: { zoom: 1.56 } }),
          cast: [dayaw(800, { pose: 'command', expression: 'cold', turn: -0.2, keys: [{ at: 300, pose: 'reachUp', dur: 600 }, { at: 3000, expression: 'shock', look: 1, dur: 160 }] })],
          line: say('a2e8_s04_dayaw_03', 'dayaw', 'open_sky', 'Savouring it. The order is never finished.', 'Sa ngalan ng Emperador, ipinapataw ko ang...', 'In the name of the Emperor, I hereby pronounce the...', { at: 700 }),
          cues: [cue(300, 'heartbeat'), cue(3000, ['thunder', 'bigHit'], undefined, { flash: 'white', shake: 'heavy' })],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'ang-puting-barko',
      title: { tl: 'Ang Puting Barko', en: 'The White Ship' },
      backdrop: { id: 'alapaap_storm_docks', flagship: true },
      ambience: 'dread',
      ambient: ['rain'],
      light: { rim: '#dfe9ff', side: 1, brightness: 0.86 },
      beats: staged('alapaap_storm_docks', [
        {
          duration: 7000, wet: 1, wind: 2, ...lens('wide_establishing', 820, { view: 0, y: 250, zoom: 1.2, to: { y: 440, zoom: 1.0 }, dur: 5200, ease: 'inOut' }),
          cast: [mayari(320, { scale: 0.5, y: 850, turn: 0.5, silhouette: true }), zephyr(420, { props: ['bow'], scale: 0.5, y: 856, turn: 0.5, silhouette: true }), armed(530, { scale: 0.52, y: 852, turn: 0.6, silhouette: true }), tala(640, { scale: 0.5, y: 858, turn: 0.5, silhouette: true })],
          cues: [cue(0, ['thunder', 'rumble'], undefined, { flash: 'white', shake: 'heavy', tremor: { dur: 5000, power: 0.5 } }), cue(2300, 'toll'), strikeOfLight(4400), cue(5400, 'toll')],
        },
        {
          duration: 5600, ...HULL, wet: 1, wind: 2, ...lens('worm_eye_cathedral', 760, { view: 0, y: 440, zoom: 1.08, to: { y: 400, zoom: 1.16 } }),
          cast: [tala(620, { turn: 0.7, look: 0.8, expression: 'shock' }), armed(900, { turn: 0.5, look: 0.6, expression: 'shock', pose: 'stance_low_guard' })],
          line: say('a2e8_s04_tala_01', 'tala', 'open_sky', 'Rain in her mouth. Recognition, and a hand going to her weapon.', 'Maputlang Kaliskis. Dito mismo, sa daungan ng kapayapaan.', 'The Pale Scale. Here, in the harbor of peace itself.', { at: 900 }),
          cues: [bolt(200, 0.8), cue(4000, 'chain')],
        },
        {
          duration: 5200, ...HULL, ...lens('high_angle_overlook', 800, { view: 0, y: 490, zoom: 1.06, to: { zoom: 1.12 } }), wet: 1,
          cast: [...[160, 300].map((x, i) => guard(x, i, { ...deep('high_angle_overlook', 0.72), turn: 0.7, keys: [{ at: 1100 + i * 180, x: x - 220, dur: 1100, ease: 'inOut', pose: 'recoil' }] })), ...[1330, 1480].map((x, i) => guard(x, i + 2, { ...deep('high_angle_overlook', 0.72), turn: -0.7, keys: [{ at: 1200 + i * 180, x: x + 220, dur: 1100, ease: 'inOut', pose: 'recoil' }] })), armed(800, { ...deep('high_angle_overlook', 0.64), turn: 0.5 })],
          line: say('a2e8_s04_mayari_01', 'mayari', 'open_sky', 'Reciting a clause under her breath, astonished that it works.', 'Watawat ng sugo. Sa ilalim ng Kasunduan, walang sandatang maaaring itaas sa pantalan.', 'An envoy\'s flag. Under the Treaty, no blade may be raised on this pier.', { at: 600 }),
          cues: [cue(1200, 'step'), cue(1700, ['step', 'clash'], undefined, { gain: 0.6 })],
        },
        {
          duration: 4200, ...BRIDGE, ...lens('extreme_closeup', 800, { view: 0, zoom: 1.9 }),
          cast: [dayaw(800, { expression: 'angry', turn: 0.4 })],
          line: say('a2e8_s04_dayaw_04', 'dayaw', 'open_sky', 'Through his teeth. The first order tonight that costs him something.', 'Ibaba ninyo ang mga sibat. Ibaba ninyo!', 'Lower your spears. Lower them!', { at: 400 }),
        },
        // Forty hundredweight of iron, let down on chains.
        {
          duration: 5600, backdrop: { flagship: true, rampAt: 700 }, ambience: 'silence', wet: 1, ...lens('low_angle_hero', 860, { view: 0, y: 440, zoom: 1.04, to: { zoom: 1.16 }, ease: 'inOut' }),
          cast: [shoulder('kaelen', 'left', { blur: 6 })],
          cues: [cue(300, 'chain'), cue(1300, 'chain'), cue(2400, ['door', 'bigHit'], [{ type: 'steam', at: [880, 850], amount: 1.4 }, { type: 'splash', at: [880, 850], amount: 1.2 }], { shake: 'heavy' }), cue(4300, 'drip')],
        },
        // No knights. One pair of boots.
        {
          duration: 6000, ...HUSH, ...lens('macro_footwork', 900, { view: 0, y: 730, zoom: 2.1, to: { x: 860, zoom: 2.0 } }),
          cast: [soren(1250, { pose: 'walk_stride', turn: -0.6, keys: [{ at: 0, x: 860, dur: 5000, ease: 'linear', move: 'walk' }, { at: 5000, pose: 'rest', dur: 500 }] })],
          cues: [...[600, 1600, 2600, 3600, 4700].map((at) => cue(at, ['step', 'drip'], { type: 'splash', at: 'soren.feet', amount: 0.22 }, { gain: 0.8 }))],
        },
        {
          duration: 5600, ...HUSH, ...lens('low_angle_hero', 900, { view: 0, y: 390, zoom: 1.26, to: { y: 340, zoom: 1.5 }, ease: 'inOut' }),
          cast: [soren(900, { pose: 'rest', silhouette: true, turn: -0.4 })],
          cues: [cue(400, 'heartbeat'), cue(0, null, { type: 'steam', at: [900, 860], amount: 0.7 }), strikeOfLight(3300), cue(4200, 'heartbeat')],
        },
        {
          duration: 4600, ...HUSH, ...lens('extreme_closeup', 900, { view: 0, zoom: 2.2 }), light: { rim: '#f2f6ff', side: -1, brightness: 1 },
          cast: [soren(900, { turn: -0.3 })],
          cues: [strikeOfLight(120), cue(1800, 'drip'), cue(3000, 'heartbeat')],
        },
      ]),
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'ang-liham',
      title: { tl: 'Ang Liham', en: 'The Letter' },
      backdrop: { id: 'alapaap_storm_docks', flagship: true, rampAt: -9999 },
      ambience: 'rainstorm',
      ambient: ['rain'],
      light: { rim: STORM, side: 1, brightness: 0.9 },
      beats: staged('alapaap_storm_docks', [
        {
          duration: 5200, wet: 1, ...lens('over_shoulder_right', 740, { view: 170 }),
          cast: [armed(620, { turn: 0.7, pose: 'stance_low_guard' }), shoulder('soren', 'right')],
          line: say('a2e8_s04_kaelen_01', 'kaelen', 'open_sky', 'Barely holding the blade still. Rage with a question in it.', 'Nasaan si Lira? Soren, nasaan ang kapatid ko?', 'Where is Lira? Soren, where is my sister?', { at: 400 }),
        },
        {
          duration: 5400, ...BRIDGE, ...lens('dutch_combat', 800, { view: 0, y: 400, zoom: 1.3, rot: -6 }),
          cast: [dayaw(800, { pose: 'point', expression: 'angry', turn: 0.4 })],
          line: say('a2e8_s04_dayaw_05', 'dayaw', 'open_sky', 'Command, and under it the panic of being ignored.', 'Inkisidor! Sa akin ka haharap! Akin ang mga bihag na iyan!', 'Inquisitor! You will address me! Those prisoners are mine!', { at: 250 }),
        },
        // He does not turn his head.
        {
          duration: 5200, ...HUSH, ...lens('medium_two_shot', 800, { view: 14, y: 410, zoom: 1.14 }),
          cast: [armed(480, { turn: 0.8, pose: 'stance_low_guard', keys: [{ at: 2700, pose: 'coil_anticipation', dur: 200 }] }), soren(1330, { pose: 'walk_stride', keys: [{ at: 200, x: 900, dur: 2600, ease: 'linear', move: 'walk' }, { at: 2800, pose: 'rest', dur: 500 }] })],
          cues: [cue(900, 'step'), cue(1800, 'step'), cue(2700, ['step', 'glint']), bolt(3900, 0.7)],
        },
        {
          duration: 6600, wet: 1, ...lens('over_shoulder_left', 860, { view: -16 }),
          cast: [shoulder('kaelen', 'left'), soren(960, { props: ['noChains', 'letter'], expression: 'sad', pose: 'rest', keys: [{ at: 900, pose: 'offer', dur: 900 }] })],
          line: say('a2e8_s04_soren_01', 'soren', 'open_sky', 'Every word is treason and he says each one clearly. No guards behind him, no plan if this fails.', 'Buhay siya. At hindi ko na siya mababantayan nang mag-isa. Kaya narito ako. Walang kadena. Walang utos.', 'She is alive. And I can no longer guard her alone. So I am here. No chains. No orders.', { at: 500 }),
          cues: [cue(1700, 'heartbeat')],
        },
        { duration: 5400, wet: 1, insert: { id: 'lira-letter' }, cues: [cue(500, 'drip'), cue(1500, 'lullaby', undefined, { gain: 0.35 }), bolt(2600, 0.6)] },
        {
          duration: 5600, ...HUSH, ...lens('extreme_closeup', 520, { view: 60 }),
          cast: [armed(520, { turn: 0.6, expression: 'shock', keys: [{ at: 1500, expression: 'pain', look: -0.4 }, { at: 3700, expression: 'cold', look: 0.6 }] })],
          line: say('a2e8_s04_kaelen_02', 'kaelen', 'whisper_mind', 'The one thing he wrote down first, coming true on a wet envelope.', 'Sulat niya. Kilala ko ang sulat niya. Naaalala ko.', 'Her handwriting. I know her handwriting. I remember it.', { style: 'thought', at: 700 }),
          cues: [glitch(300), cue(3700, 'heartbeat')],
        },
        // Close enough to be heard under the thunder, and by nobody else.
        {
          duration: 9400, ...HUSH, ...lens('clash_lock_closeup', 800, { view: 10, y: 320, zoom: 1.75, to: { zoom: 1.95 } }),
          cast: [armed(630, { props: ['notes', 'baga'], turn: 0.8, expression: 'shock', pose: 'rest' }), soren(960, { turn: -0.8, expression: 'cold', keys: [{ at: 5200, expression: 'sad' }] })],
          line: say('a2e8_s04_soren_03', 'soren', 'open_sky', 'Whisper pitched to slide under thunder. He says the number of days as if it were a blade.', 'Makinig ka. Pitong araw. Sa Kapital ng Maputlang Kaliskis, gagamitin ni Vane ang dugong Koro ni Lira sa isang ipinagbabawal na ritwal.', 'Listen. Seven days. In the Pale Scale Capital, Vane will use Lira\'s Spirit-Choir blood in a forbidden ritual.', { at: 500 }),
          cues: [bolt(300, 0.7), cue(3400, 'heartbeat'), bolt(7200, 0.8)],
        },
        {
          duration: 4600, wet: 1, ...lens('extreme_closeup', 640, { view: -70 }),
          cast: [tala(640, { expression: 'angry', turn: 0.6 })],
          line: say('a2e8_s04_tala_03', 'tala', 'open_sky', 'Chakram already warm in her hand. Every word is a test.', 'At bakit kami maniniwala sa isang aso ni Vane?', 'And why would we believe one of Vane\'s dogs?', { at: 250 }),
        },
        {
          duration: 6600, ...HUSH, ...lens('low_angle_hero', 900, { view: 6, y: 350, zoom: 1.5, to: { zoom: 1.62 } }),
          cast: [soren(900, { expression: 'sad', turn: -0.4, keys: [{ at: 2600, look: -0.6 }, { at: 4200, expression: 'cold', look: 0 }] })],
          line: say('a2e8_s04_soren_04', 'soren', 'open_sky', 'No defence offered. He has rehearsed worse answers than this and thrown them away.', 'Hindi ninyo kailangang maniwala. Kailangan ko lang ng isang taong hindi matatakot pumasok sa loob, kasama ko.', 'You need not believe. I only need someone unafraid to walk inside, beside me.', { at: 700 }),
        },
        {
          duration: 8200, wet: 1, ...lens('medium_two_shot', 800, { view: -26, y: 400, zoom: 1.24, to: { zoom: 1.12 }, ease: 'inOut' }),
          cast: [armed(500, { turn: 0.8, expression: 'cold', pose: 'stance_low_guard', keys: [{ at: 5200, pose: 'loom', dur: 1200 }] }), soren(1060, { pose: 'offer' })],
          line: say('a2e8_s04_soren_02', 'soren', 'open_sky', 'An impossible sentence, offered like a hand over a cliff. Leave the rain to answer it.', 'Tigil-putukan, Kaelen. Tulungan mo akong itakas siya. At pagkatapos, patayin mo ako kung gusto mo.', 'A truce, Kaelen. Help me break her out. And afterward, kill me if you wish.', { at: 700 }),
          cues: [strikeOfLight(6200), cue(7000, 'heartbeat')],
        },
        eyeCut('kaelen', 'soren', { ...HUSH, ...lens('manga_eye_cutin', 800, { view: 0 }), cast: [armed(560, { turn: 0.8 }), soren(1060)] }, 3200),
        {
          duration: 5200, ...HUSH, ...lens('extreme_closeup', 560, { view: -20, zoom: 1.9 }),
          cast: [armed(560, { turn: 0.6, expression: 'cold', keys: [{ at: 1000, look: -0.5 }, { at: 2200, look: 0.6 }] })],
          line: say('a2e8_s04_kaelen_03', 'kaelen', 'open_sky', 'Decided. Quiet, and far more frightening than the shouting was.', 'Pitong araw. Ituro mo ang daan, Soren.', 'Seven days. Show me the way, Soren.', { at: 2300 }),
          cues: [cue(900, 'heartbeat')],
        },
        {
          duration: 8600, wet: 1, wind: 2, light: { rim: GOLD, side: 1, brightness: 0.92 }, ...lens('wide_establishing', 800, { view: 0, y: 470, zoom: 1.3, to: { y: 420, zoom: 1.0 }, dur: 7400, ease: 'inOut', sweep: [-10, 6] }),
          cast: [mayari(500, { props: ['tide'], scale: 0.62, y: 850, turn: 0.4 }), zephyr(640, { props: ['bow'], scale: 0.62, y: 856, turn: 0.4 }), armed(790, { scale: 0.64, y: 858, turn: 0.4, pose: 'rest', expression: 'cold' }), tala(930, { scale: 0.62, y: 854, turn: 0.2, expression: 'angry' }), soren(1090, { scale: 0.64, y: 852, turn: -0.3, pose: 'rest' })],
          cues: [cue(200, 'choir', undefined, { gain: 0.5 }), strikeOfLight(2600), cue(5200, 'toll'), strikeOfLight(6900)],
        },
      ]),
    },
  ],
};
