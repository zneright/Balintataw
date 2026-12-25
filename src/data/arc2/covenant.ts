import type { Beat, Scene } from '../../types/episode';
import { deep, lens, say, shoulder, staged } from '../shots';
import { MOON, glitch, kaelen, mayari, tala } from './kit';

const WATER = '170,228,250';
/** The year the water is showing, already standing. */
const shows = (vision: 'six' | 'pact' | 'fall' | 'marrow') => ({ backdrop: { mirrorAt: -9999, vision } }) satisfies Partial<Beat>;
const PAST = { light: { rim: '#c4f0ff', side: 1, brightness: 0.86 } } satisfies Partial<Beat>;
/** A boot in ankle-deep water. */
const wade = (x: number, ...at: number[]) => at.map((q, i) => ({ at: q, sfx: 'splash' as const, gain: 0.22, vfx: { type: 'ripple' as const, at: [x + i * 46, 850] as [number, number], amount: 0.8 } }));
const rings = (at: number, x: number, amount = 1.2) => ({ at, vfx: { type: 'ripple' as const, at: [x, 850] as [number, number], amount } });
const keeper = (x: number, rest: Parameters<typeof mayari>[1] = {}) => mayari(x, { props: ['tide'], ...rest });

/** What the water behind the sixth door remembers. */
export const covenant: Scene[] = [
    {
      id: 'salamin-ng-tubig',
      title: { tl: 'Ang Salamin ng Tubig', en: 'The Tide-Mirror' },
      backdrop: { id: 'moon_cistern_sanctuary' },
      ambience: 'cistern',
      ambient: ['motes'],
      light: { rim: '#bcd6ff', side: -1, brightness: 0.9 },
      beats: staged('moon_cistern_sanctuary', [
        {
          duration: 7400, backdrop: { mirrorAt: 1900, vision: 'six' }, ...lens('wide_establishing', 800, { y: 480, zoom: 1.14, to: { y: 440, zoom: 1.0 }, dur: 4200, ease: 'inOut' }),
          cast: [
            keeper(1330, { pose: 'channel', turn: -0.6, expression: 'closed', keys: [{ at: 1200, pose: 'sing', dur: 900 }, { at: 4300, expression: 'sad', dur: 400 }] }),
            kaelen(290, { turn: 0.6, keys: [{ at: 2300, expression: 'shock', pose: 'recoil', dur: 300 }] }),
          ],
          line: say('a2e6_s03_mayari_02', 'mayari', 'cavern', 'She already knows what they will see, and shows him anyway.', 'Hindi mo ito nilikha. Naalala mo lang.', 'You did not create it. You only remembered it.', { at: 3300 }),
          cues: [{ at: 1200, sfx: 'choir', gain: 0.5 }, { at: 1900, sfx: ['splash', 'hum'], shake: 'light', vfx: [{ type: 'ring', at: [800, 820], amount: 1.5, color: WATER }, { type: 'tide', at: [1280, 640], to: [800, 260], dur: 1500, amount: 0.8 }] }, rings(1950, 800, 2.6)],
        },
        {
          duration: 6000, ...shows('six'), ...PAST, ambience: 'memory', ...lens('low_angle_hero', 800, { y: 420, zoom: 1.12, to: { zoom: 1.3, y: 380 } }),
          cast: [tala(300, { ...deep('low_angle_hero', 0.9), expression: 'shock', turn: 0.7, silhouette: true })],
          line: say('a2e6_s03_mayari_08', 'mayari', 'whisper_mind', 'Reciting what she was forbidden to recite. Each word set down with care.', 'Bilangin ninyo ang mga korona. Anim. Itinuro sa atin na lima.', 'Count the crowns. Six. They taught us there were five.', { style: 'narration', at: 900 }),
          cues: [{ at: 400, sfx: 'choir', gain: 0.4 }, { at: 3300, sfx: 'gong', gain: 0.6 }],
        },
        {
          duration: 7600, ...shows('pact'), ...PAST, ambience: 'memory', ...lens('wide_establishing', 800, { y: 430, zoom: 1.16, to: { zoom: 1.42, y: 400 } }),
          line: say('a2e6_s03_mayari_03', 'mayari', 'whisper_mind', 'A sentence she was made to memorise as a child, now said as a confession.', 'Apat na raang taon ang nakalipas, nagkasundo ang Apoy at ang Tubig. Burahin ang Ikaanim na Kaharian.', 'Four hundred years ago, Fire and Water made a pact. Erase the Sixth Kingdom.', { style: 'narration', at: 700 }),
          cues: [{ at: 600, sfx: 'ignite', gain: 0.6 }, { at: 1600, sfx: 'splash', gain: 0.6 }, { at: 3800, sfx: 'gong' }, { at: 4200, sfx: 'heartbeat' }],
        },
        {
          duration: 5200, ambience: 'memory', insert: { id: 'tide-mirror' },
          cues: [{ at: 2200, sfx: 'gong' }, { at: 2600, sfx: 'ignite', gain: 0.8 }, { at: 3500, sfx: 'splash', gain: 1.1, tremor: { dur: 1600, power: 0.3 } }],
        },
        {
          duration: 5200, ...shows('fall'), ...PAST, ambience: 'silence', ...lens('worm_eye_cathedral', 800, { y: 420, zoom: 1.1, to: { y: 380, zoom: 1.24 } }),
          line: say('a2e6_s03_mayari_09', 'mayari', 'whisper_mind', 'Almost no voice. The towers are still falling in front of her.', 'Isang gabi lang. At pagsapit ng umaga, pati pangalan nila, bawal na.', 'It took one night. By morning, even their name was forbidden.', { style: 'narration', at: 700 }),
          cues: [{ at: 200, sfx: 'rumble', gain: 0.7, tremor: { dur: 3600, power: 0.22 } }, { at: 1500, sfx: 'shatter', gain: 0.4 }, { at: 3700, sfx: 'choir', gain: 0.35 }],
        },
        {
          duration: 7600, ...shows('marrow'), ...PAST, ambience: 'memory', ...lens('high_angle_overlook', 800, { y: 420, zoom: 1.1, to: { x: 880, zoom: 1.36 } }),
          line: say('a2e9_s03_mayari_04', 'mayari', 'whisper_mind', 'The worst part. She slows down so as not to stop.', 'At ang mga labi nila, hindi inilibing. Tinunaw. Ang Null-Iron... mga buto iyon ng Karimlan.', 'And their dead were never buried. They were smelted. Null-Iron... is the bones of Karimlan.', { style: 'narration', at: 700 }),
          cues: [{ at: 1500, sfx: 'crackle' }, { at: 3300, sfx: ['toll', 'anvil'], gain: 0.8 }, { at: 5200, sfx: 'heartbeat' }],
        },
        {
          duration: 5600, ambience: 'memory', insert: { id: 'tide-mirror', page: 1 },
          line: say('a2e6_s03_mayari_10', 'mayari', 'whisper_mind', 'Technical words, because the plain ones are worse.', 'Utak ng buto ng mga tagabantay. Pinatigas. Pinandayan. Hanggang maging kadena.', 'The marrow of their guardians. Hardened. Forged. Until it was chain.', { style: 'narration', at: 500 }),
          cues: [{ at: 1500, sfx: 'crackle' }, { at: 3200, sfx: 'chain', gain: 0.9 }],
        },
        {
          duration: 11200, ...shows('marrow'), ...lens('medium_two_shot', 620, { view: 18, zoom: 1.25, to: { x: 560, y: 480, zoom: 1.5 }, ease: 'inOut' }),
          cast: [kaelen(560, { expression: 'shock', turn: 0.3, keys: [{ at: 700, pose: 'kneel', expression: 'pain', dur: 600 }, { at: 3800, expression: 'sad', look: -0.6 }] })],
          line: say('a2e9_s03_kaelen_03', 'kaelen', 'cavern', 'Nausea first, then grief for people he has never met.', 'Kaya pala may humihiyaw sa tuwing hinahawakan ko ang Null-Iron. Ang mga posas ni Lira, ang mga kadena ni Soren... mga tao ang mga iyon.', 'So that is why something screams whenever I touch Null-Iron. The cuffs on Lira, the chains on Soren... those were people.', { at: 1300 }),
          cues: [{ at: 1200, sfx: 'splash', gain: 0.6, vfx: { type: 'splash', at: [560, 850], amount: 0.8 } }, rings(1220, 560, 1.8), glitch(4700), { at: 5500, sfx: 'heartbeat' }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'tatlong-tagapagmana',
      title: { tl: 'Tatlong Tagapagmana', en: 'Three Heirs' },
      backdrop: { id: 'moon_cistern_sanctuary' },
      ambience: 'silence',
      ambient: ['motes'],
      light: { rim: MOON, side: 1, brightness: 0.94 },
      beats: staged('moon_cistern_sanctuary', [
        // The water lies down again. Nobody says anything.
        {
          duration: 4600, ...lens('wide_establishing', 800, { view: 44, y: 460, zoom: 1.02, to: { zoom: 1.1 } }),
          cast: [
            keeper(1140, { ...deep('wide_establishing', 0.7), expression: 'sad', turn: -0.4, pose: 'rest' }),
            tala(800, { ...deep('wide_establishing', 0.66), expression: 'sad', turn: 0.2 }),
            kaelen(480, { ...deep('wide_establishing', 0.7), pose: 'kneel', expression: 'sad', turn: 0.3 }),
          ],
          cues: [{ at: 300, sfx: 'splash', gain: 0.4 }, rings(320, 800, 2.6), { at: 2600, sfx: 'drip' }, rings(2640, 640, 0.8)],
        },
        {
          duration: 6400, ...lens('extreme_closeup', 800, { view: 30 }),
          cast: [tala(800, { expression: 'sad', turn: 0.2, look: -0.4, keys: [{ at: 700, pose: 'offer', dur: 800 }, { at: 3000, expression: 'pain' }] })],
          line: say('a2e6_s03_tala_02', 'tala', 'cavern', 'Looking down at the sun crest on her own chest. The voice stays level; it costs her.', 'Ang araw sa dibdib ko. Ipinagmamalaki ko ito mula pagkabata. Iyon pala ang sumunog sa kanila.', 'The sun on my chest. I have been proud of it since I was small. And it is what burned them.', { at: 700 }),
          cues: [{ at: 5600, sfx: 'heartbeat', gain: 0.6 }],
        },
        {
          duration: 5600, ...lens('over_shoulder_right', 760, { view: 58 }),
          cast: [tala(640, { expression: 'sad', turn: 0.6, keys: [{ at: 500, expression: 'angry', x: 700, move: 'walk', dur: 500 }] }), shoulder('mayari', 'right')],
          line: say('a2e6_s03_tala_03', 'tala', 'cavern', 'The grief finds somewhere to go. Not shouted; much worse than shouted.', 'Alam ninyo. Habang ikinakadena ang mga bata, alam ninyo.', 'You knew. While they were putting children in chains, you knew.', { at: 800 }),
          cues: [...wade(660, 620, 1000)],
        },
        {
          duration: 7000, ...lens('over_shoulder_left', 840, { view: -30 }),
          cast: [shoulder('tala', 'left'), keeper(940, { expression: 'cold', turn: -0.6, keys: [{ at: 1500, expression: 'sad', look: 0.6 }, { at: 4600, look: -0.4 }] })],
          line: say('a2e6_s03_mayari_11', 'mayari', 'cavern', 'She does not defend herself. Each sentence shorter than the last.', 'Nasa aklatan namin ang lahat. Ibinaon ng lola ko. Ibinaon ng ama ko. Dahil natakot kami.', 'It was all in our archives. My grandmother buried it. My father buried it. Because we were afraid.', { at: 700 }),
          cues: [{ at: 5900, sfx: 'drip' }],
        },
        {
          ...lens('high_angle_overlook', 820, { view: -30, y: 520, zoom: 1.2, to: { zoom: 1.34 } }),
          cast: [
            keeper(980, { pose: 'kneel', expression: 'sad', turn: -0.6 }),
            tala(620, { ...deep('high_angle_overlook', 0.94), expression: 'shock', turn: 0.6 }),
          ],
          line: say('a2e6_s03_mayari_05', 'mayari', 'cavern', 'A princess on her knees in cold water. No plea for pardon in it.', 'Pamilya ko ang nagbuhos ng tubig. Hindi ako humihingi ng tawad. Humihingi ako ng saksi.', 'My family poured the water. I do not ask for forgiveness. I ask for a witness.', { at: 500 }),
          cues: [{ at: 200, sfx: 'splash', gain: 0.4 }, rings(220, 980, 2.2)],
        },
        {
          duration: 6600, ...lens('medium_two_shot', 800, { view: 8, y: 460, zoom: 1.3, to: { y: 390, zoom: 1.42 }, ease: 'inOut' }),
          cast: [kaelen(800, { pose: 'kneel', expression: 'closed', turn: 0.2, keys: [{ at: 1100, pose: 'idle_breathe', expression: 'cold', dur: 900 }] })],
          line: say('a2e6_s03_kaelen_06', 'kaelen', 'cavern', 'Getting to his feet as he speaks. Full voice, no anger in it: he has simply put something down.', 'Hindi ako narito para sa utang na apat na raang taon. Hindi ko iyon kayang singilin.', 'I am not here for a debt four hundred years old. I could never collect it.', { at: 1100 }),
          cues: wade(800, 1300, 1700),
        },
        {
          duration: 7000, ...lens('low_angle_hero', 800, { view: 0, y: 380, zoom: 1.2, to: { zoom: 1.4, y: 350 } }),
          cast: [kaelen(800, { expression: 'cold', turn: 0.3, eyeGlow: '#ffc83e', keys: [{ at: 700, pose: 'offer', dur: 500 }, { at: 3200, expression: 'angry', pose: 'idle_breathe', dur: 400 }] })],
          line: say('a2e6_s03_kaelen_07', 'kaelen', 'cavern', 'A vow, made out loud so it can be held against him. Warm on her name, iron on the rest.', 'Narito ako para kay Lira. At para makita kung sino ang humihila pa rin ng mga tali hanggang ngayon.', 'I am here for Lira. And to see who is still pulling the strings, even now.', { at: 500 }),
          cues: [{ at: 6000, sfx: 'hum', gain: 0.4 }],
        },
        {
          duration: 5000, ...lens('medium_two_shot', 800, { view: -40, zoom: 1.14 }),
          cast: [
            keeper(1080, { expression: 'neutral', turn: -0.6, pose: 'kneel', keys: [{ at: 1000, pose: 'reach', dur: 500 }, { at: 1800, pose: 'idle_breathe', dur: 900 }] }),
            tala(740, { expression: 'cold', turn: 0.6, keys: [{ at: 500, x: 830, pose: 'reach', move: 'walk', dur: 600 }, { at: 1800, pose: 'idle_breathe', expression: 'neutral', dur: 900 }] }),
            kaelen(440, { expression: 'neutral', turn: 0.6 }),
          ],
          line: say('a2e6_s03_tala_04', 'tala', 'cavern', 'Hauling a princess to her feet. Not forgiveness yet; a truce, and she means it.', 'Tumayo ka. Hindi tayo luluhod sa kasalanan nila. Itatama natin.', 'Stand up. We will not kneel for what they did. We will put it right.', { at: 700 }),
          cues: wade(760, 700, 1100),
        },
        {
          ...lens('extreme_closeup', 780, { view: 20 }),
          cast: [kaelen(780, { expression: 'cold', turn: 0.4, keys: [{ at: 600, expression: 'angry' }] })],
          line: say('a2e6_s03_kaelen_04', 'kaelen', 'cavern', 'Quiet, decided. The smith in him has found what must be mended.', 'Kung nakakaalala ang tubig mo, ipakita natin sa lahat. Sa harap ng limang korona.', 'If your water remembers, then let us show everyone. Before all five crowns.', { at: 500 }),
          cues: [{ at: 4200, sfx: 'drip' }],
        },
      ]),
    },
];
