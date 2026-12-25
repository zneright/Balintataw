import type { Beat, Episode } from '../../types/episode';
import { kinetic } from '../combat';
import { smear } from '../../engine/SakugaCombatEngine';
import { actor, deep, lens, say, shoulder, staged } from '../shots';
import { MOON, armed, dayaw, glitch, kaelen, mayari, tala, zephyr } from './kit';

const WATER = '170,228,250';
/** The year the water is showing, already standing. */
const shows = (vision: 'six' | 'pact' | 'fall' | 'marrow') => ({ backdrop: { mirrorAt: -9999, vision } }) satisfies Partial<Beat>;
const PAST = { light: { rim: '#c4f0ff', side: 1, brightness: 0.86 } } satisfies Partial<Beat>;
/** A boot in ankle-deep water. */
const wade = (x: number, ...at: number[]) => at.map((q, i) => ({ at: q, sfx: 'splash' as const, gain: 0.22, vfx: { type: 'ripple' as const, at: [x + i * 46, 850] as [number, number], amount: 0.8 } }));
const rings = (at: number, x: number, amount = 1.2) => ({ at, vfx: { type: 'ripple' as const, at: [x, 850] as [number, number], amount } });
const keeper = (x: number, rest: Parameters<typeof mayari>[1] = {}) => mayari(x, { props: ['tide'], ...rest });

export const episode9: Episode = {
  id: 'arc2-ep9',
  number: 9,
  title: { tl: 'Tubig na Hindi Nakakalimot', en: 'The Water That Never Forgets' },
  synopsis: {
    tl: 'Sa ilalim ng Tore ng Tubig, may balong nakakaalala ng lahat. Tatlong tagapagmana ang makakarinig kung saan talaga galing ang Bakal-Patay.',
    en: 'Beneath the Water Spire lies a pool that remembers everything. Three heirs are about to hear what Null-Iron is really made of.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 10', en: 'To be continued in Episode 10:' }, tl: 'Ang Paligsahan ng Limang Korona', en: 'The Contest of Five Crowns', baybayin: 'ᜎᜒᜋ' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'balon-ng-buwan',
      title: { tl: 'Ang Balon ng Buwan', en: 'The Moon-Cistern' },
      card: { tl: 'Sa Ilalim ng Tore ng Tubig, Hatinggabi', en: 'Beneath the Water Spire, Midnight', baybayin: 'ᜊᜓᜏᜈ᜔' },
      backdrop: { id: 'moon_cistern_sanctuary' },
      ambience: 'cistern',
      ambient: ['motes'],
      light: { rim: MOON, side: -1, brightness: 0.95 },
      beats: staged('moon_cistern_sanctuary', [
        {
          duration: 8200, ...lens('wide_establishing', 800, { y: 330, zoom: 1.16, to: { y: 455, zoom: 1.0 }, ease: 'inOut' }),
          cast: [keeper(800, { ...deep('wide_establishing', 0.42), turn: 0, expression: 'closed' })],
          line: say('a2e6_s03_narrator_01', null, 'cavern', 'Hushed. Let the drops answer between phrases.', 'Sa pusod ng Alapaap ay may tubig na hindi kailanman pinainom sa sinuman. Dahil lahat ng nakikita nito, tinatandaan nito.', 'At the heart of Alapaap lies water no one has ever been given to drink. Because whatever it sees, it remembers.', { at: 900 }),
          cues: [{ at: 500, sfx: 'drip' }, rings(2600, 800, 0.8), { at: 4600, sfx: 'drip' }, rings(5400, 420, 0.7)],
        },
        // Every step writes itself down.
        {
          duration: 3000, ambience: 'silence', ...lens('macro_footwork', 700, { view: 40, y: 760, zoom: 2.2, to: { x: 860, zoom: 2.3 } }),
          cast: [kaelen(560, { turn: 0.8, keys: [{ at: 100, x: 860, move: 'walk', dur: 2600, ease: 'linear' }] })],
          cues: wade(610, 380, 1100, 1820, 2440),
        },
        {
          duration: 5400, ...lens('high_angle_overlook', 800, { view: -24, y: 470, zoom: 1.02, to: { zoom: 1.16, y: 450 } }),
          cast: [
            tala(520, { ...deep('high_angle_overlook', 0.8), expression: 'neutral', turn: 0.4, keys: [{ at: 200, x: 640, move: 'walk', dur: 2200 }, { at: 2600, look: -0.8 }, { at: 3600, look: 0.7 }] }),
            kaelen(760, { ...deep('high_angle_overlook', 0.8), turn: 0.6, keys: [{ at: 0, x: 900, move: 'walk', dur: 2300 }] }),
          ],
          line: say('a2e6_s03_tala_01', 'tala', 'cavern', 'Low voice, one hand near her blades. She was raised in palaces and knows what an empty hall means.', 'Walang bantay. Ni isa. Hindi iyan pagtitiwala, Kaelen.', 'No guards. Not one. That is not trust, Kaelen.', { at: 1500 }),
          cues: [...wade(560, 500, 1200, 1900), { at: 4300, sfx: 'drip' }],
        },
        {
          duration: 4600, ...lens('low_angle_hero', 800, { view: 0, y: 380, zoom: 1.24, to: { zoom: 1.36 } }),
          cast: [keeper(800, { turn: -0.1, expression: 'closed', keys: [{ at: 2700, expression: 'cold', dur: 200 }] })],
          line: say('a2e6_s03_mayari_06', 'mayari', 'cavern', 'Eyes still shut. She has been listening to their footsteps the whole time.', 'Dahil ang tubig mismo ang bantay.', 'Because the water itself is the guard.', { at: 900 }),
          cues: [{ at: 2700, sfx: 'glint', gain: 0.6 }, rings(2750, 800, 1.6), { at: 3700, sfx: 'splash', gain: 0.5 }],
        },
        // --- She asks the sword first. It answers faster than he would.
        kinetic({
          duration: 1500, ...lens('whip_pan_dash', 860, { view: -10, y: 420, zoom: 1.18, rot: -4, to: { x: 700, zoom: 1.12, rot: 3 }, dur: 520, ease: 'snap' }),
          cast: [
            keeper(1120, { turn: -0.8, expression: 'angry', pose: 'coil_anticipation', keys: [{ at: 260, pose: 'slash_followthrough', dur: 90, ease: 'linear' }] }),
            kaelen(480, { turn: 0.8, expression: 'neutral', keys: [{ at: 330, pose: 'evadeL', expression: 'shock', x: 420, dur: 170, ease: 'snap' }, { at: 900, pose: 'reachUp', expression: 'angry', dur: 200 }] }),
          ],
          cues: [
            { at: 240, sfx: ['whoosh', 'splash'], vfx: { type: 'tide', at: 'mayari.hand', to: [500, 330], dur: 800, amount: 1.1 } },
            { at: 470, sfx: ['slash', 'splash'], shake: 'heavy', vfx: [{ type: 'splash', at: [500, 850], amount: 1.4 }, { type: 'slash', at: [510, 420], angle: 24, dur: 380 }] },
            rings(480, 500, 2),
          ],
        }),
        kinetic({
          duration: 1700, ...lens('dutch_combat', 780, { view: 16, y: 410, zoom: 1.16, to: { x: 720, zoom: 1.24, rot: -6 }, dur: 900, ease: 'inOut' }),
          cast: [
            keeper(1160, { turn: -0.8, expression: 'cold', pose: 'channel', keys: [{ at: 120, pose: 'slamUp', dur: 200 }, { at: 420, pose: 'slamDown', dur: 90, ease: 'linear' }, { at: 1080, pose: 'punchL', dur: 90, ease: 'snap' }] }),
            armed(440, { turn: 0.8, pose: 'coil_anticipation', keys: [{ at: 430, pose: 'slash_followthrough', dur: 80, ease: 'linear' }, { at: 900, pose: 'crouch', turn: -0.6, dur: 130 }, { at: 1130, pose: 'parryR', turn: 0.8, x: 480, dur: 110, ease: 'snap' }] }),
          ],
          cues: [
            { at: 260, sfx: 'splash', vfx: { type: 'tide', at: 'mayari.handB', to: [560, 380], dur: 420, amount: 1.2 } },
            smear(420, [470, 440], 15, 'frost', { radius: 300 }),
            // Where the edge passes, the whip is ice, and then it is gravel.
            { at: 500, sfx: ['slash', 'frost', 'shatter'], flash: 'invert', hitStop: 90, shake: 'heavy', kick: { angle: 8, power: 0.8 }, vfx: [{ type: 'shards', at: [620, 400], amount: 1.6 }, { type: 'frostMist', at: [620, 850], dur: 1100, amount: 1 }], scar: { type: 'shards', at: [640, 20], from: [620, 400], count: 9 } },
            { at: 980, sfx: 'splash', vfx: { type: 'tide', at: [900, 850], to: [520, 460], dur: 620, amount: 0.9 } },
            { at: 1160, sfx: ['clash', 'splash'], shake: 'light', vfx: { type: 'splash', at: [560, 850], amount: 1 } }, rings(1170, 560, 1.8),
          ],
        }),
        // One thread of water at his throat. He has already lowered the sword.
        {
          duration: 4400, ambience: 'silence', ...lens('clash_lock_closeup', 640, { view: 6, y: 300, zoom: 1.9, to: { zoom: 2.05 } }),
          cast: [armed(640, { turn: 0.6, pose: 'rest', expression: 'cold', keys: [{ at: 1500, look: 0.8 }] })],
          line: say('a2e6_s03_kaelen_05', 'kaelen', 'cavern', 'A blade of water at his neck and he talks shop. Steady, clear, a little out of breath.', 'Nasukat mo na ang bakal ko. Ano ang sabi?', 'You have taken the measure of my steel. What does it say?', { at: 1100 }),
          cues: [{ at: 0, sfx: 'splash', gain: 0.5, vfx: { type: 'tide', at: [1300, 420], to: [700, 372], dur: 4000, amount: 0.5 } }, { at: 700, sfx: 'heartbeat' }, { at: 2200, sfx: 'drip' }],
        },
        {
          duration: 5200, ...lens('over_shoulder_left', 850, { view: 20 }),
          cast: [shoulder('kaelen', 'left'), keeper(960, { turn: -0.6, pose: 'command', expression: 'cold', keys: [{ at: 1500, pose: 'rest', expression: 'neutral', dur: 700 }] })],
          line: say('a2e6_s03_mayari_07', 'mayari', 'cavern', 'The guard comes down by one finger. Surprise, held very still.', 'Na kaya mong pumutol. At pinili mong hindi.', 'That you could have cut. And chose not to.', { at: 1800 }),
          cues: [{ at: 1500, sfx: 'splash', gain: 0.5, vfx: { type: 'splash', at: [820, 850], amount: 0.7 } }, rings(1560, 820, 1.4)],
        },
        {
          ...lens('extreme_closeup', 800, { view: -10 }),
          cast: [keeper(800, { expression: 'cold', turn: -0.4, keys: [{ at: 3600, expression: 'sad' }] })],
          line: say('a2e6_s03_mayari_01', 'mayari', 'cavern', 'Ceremony as armor. Under it, she is eighteen and has not slept.', 'Ako si Mayari, tagapag-ingat ng tubig. Ang espada mo, narito na bago pa isinilang ang lolo ng lolo ko.', 'I am Mayari, keeper of the water. Your sword was here before my grandfather\'s grandfather was born.', { at: 400 }),
        },
        {
          ...lens('medium_two_shot', 740, { view: 34 }),
          cast: [
            tala(980, { ...deep('medium_two_shot', 0.86), expression: 'shock', turn: -0.6 }),
            actor('kaelen', 620, { props: ['notes', 'baga'], pose: 'loom', expression: 'neutral', turn: 0.6 }),
          ],
          line: say('a2e6_s03_kaelen_01', 'kaelen', 'cavern', 'Puzzled, a little offended on the sword\'s behalf.', 'Imposible. Ako ang nagpanday nito. Ako mismo.', 'Impossible. I forged this. With my own hands.', { at: 400 }),
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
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
          ...shows('fall'), ...PAST, ...lens('extreme_closeup', 760, { view: 12 }),
          cast: [kaelen(760, { expression: 'shock', turn: 0.4, look: 0.5, keys: [{ at: 1700, expression: 'pain' }] })],
          line: say('a2e6_s03_kaelen_02', 'kaelen', 'cavern', 'A name he should not know, arriving on its own.', 'Karimlan. Ang pangalan nila... Karimlan.', 'Karimlan. Their name was... Karimlan.', { at: 900 }),
          cues: [glitch(300), { at: 1000, vfx: { type: 'ashBurst', at: 'kaelen.head', amount: 0.9 } }],
        },
        {
          duration: 7600, ...shows('marrow'), ...PAST, ambience: 'memory', ...lens('high_angle_overlook', 800, { y: 420, zoom: 1.1, to: { x: 880, zoom: 1.36 } }),
          line: say('a2e6_s03_mayari_04', 'mayari', 'whisper_mind', 'The worst part. She slows down so as not to stop.', 'At ang mga labi nila, hindi inilibing. Tinunaw. Ang Bakal-Patay... mga buto iyon ng Karimlan.', 'And their dead were never buried. They were smelted. Null-Iron... is the bones of Karimlan.', { style: 'narration', at: 700 }),
          cues: [{ at: 1500, sfx: 'crackle' }, { at: 3300, sfx: ['toll', 'anvil'], gain: 0.8 }, { at: 5200, sfx: 'heartbeat' }],
        },
        {
          duration: 5600, ambience: 'memory', insert: { id: 'tide-mirror', page: 1 },
          line: say('a2e6_s03_mayari_10', 'mayari', 'whisper_mind', 'Technical words, because the plain ones are worse.', 'Utak ng buto ng mga tagabantay. Pinatigas. Pinandayan. Hanggang maging kadena.', 'The marrow of their guardians. Hardened. Forged. Until it was chain.', { style: 'narration', at: 500 }),
          cues: [{ at: 1500, sfx: 'crackle' }, { at: 3200, sfx: 'chain', gain: 0.9 }],
        },
        {
          duration: 7200, ...shows('marrow'), ...lens('medium_two_shot', 620, { view: 18, zoom: 1.25, to: { x: 560, y: 480, zoom: 1.5 }, ease: 'inOut' }),
          cast: [kaelen(560, { expression: 'shock', turn: 0.3, keys: [{ at: 700, pose: 'kneel', expression: 'pain', dur: 600 }, { at: 3800, expression: 'sad', look: -0.6 }] })],
          line: say('a2e6_s03_kaelen_03', 'kaelen', 'cavern', 'Nausea first, then grief for people he has never met.', 'Ang mga kadena. Ang mga posas ni Lira. Lahat ng iyon... tao?', 'The chains. The cuffs on Lira. All of that... was people?', { at: 1300 }),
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
        // His other hand, on her name.
        {
          duration: 3600, insert: { id: 'memory-notes', page: 3 },
          cues: [{ at: 600, sfx: 'heartbeat', gain: 0.7 }, { at: 2300, sfx: 'heartbeat', gain: 0.7 }],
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
    // ------------------------------------------------------------------ 4
    {
      id: 'hulog-ng-langit',
      title: { tl: 'Hulog ng Langit', en: 'Dropped from the Sky' },
      backdrop: { id: 'moon_cistern_sanctuary' },
      ambience: 'cistern',
      ambient: ['motes'],
      light: { rim: MOON, side: 1, brightness: 1 },
      beats: staged('moon_cistern_sanctuary', [
        // Through the moon.
        kinetic({
          duration: 2600, ...lens('worm_eye_cathedral', 800, { y: 300, zoom: 1.1, to: { y: 430, zoom: 1.0, rot: -3 }, dur: 1200, ease: 'inOut' }),
          cast: [zephyr(780, { y: 300, scale: 0.4, pose: 'midair_acrobatic', expression: 'smirk', turn: 0.5, keys: [{ at: 0, y: 850, scale: 1, dur: 1150, ease: 'inOut', move: 'glide' }, { at: 1120, pose: 'crouch', dur: 110, ease: 'snap' }, { at: 1900, pose: 'laugh', expression: 'smirk', dur: 400 }] })],
          cues: [
            { at: 60, sfx: ['gale', 'glint'], gain: 0.7, vfx: { type: 'gale', at: [790, 380], angle: 90, dur: 900, amount: 0.6 } },
            { at: 1150, sfx: ['splash', 'bigHit'], shake: 'heavy', vfx: [{ type: 'splash', at: [780, 850], amount: 2.4 }, { type: 'drips', at: 'zephyr.chest', dur: 1300, amount: 1 }] }, rings(1160, 780, 3),
          ],
        }),
        {
          duration: 5400, ...lens('medium_two_shot', 800, { view: 14, zoom: 1.2 }),
          cast: [
            zephyr(700, { expression: 'smirk', turn: 0.6, pose: 'jeer', keys: [{ at: 2600, pose: 'laugh', dur: 300 }, { at: 3500, expression: 'shock', pose: 'recoil', dur: 160, ease: 'snap' }] }),
            keeper(1080, { expression: 'angry', turn: -0.7, pose: 'channel', keys: [{ at: 3400, pose: 'punchL', dur: 100, ease: 'snap' }] }),
          ],
          line: say('a2e6_s06_zephyr_01', 'zephyr', 'cavern', 'Dripping, delighted, entirely unashamed. Bright and quick.', 'Ang ganda ng tagpuan ninyo! Walang pinto, pero may buwan.', 'Lovely place for a secret meeting! No door, but it has a moon.', { at: 300 }),
          cues: [{ at: 3440, sfx: 'splash', vfx: { type: 'tide', at: 'mayari.hand', to: [770, 330], dur: 1500, amount: 0.7 } }],
        },
        {
          duration: 5000, ...lens('over_shoulder_left', 850, { view: -14 }),
          cast: [shoulder('mayari', 'left'), zephyr(960, { expression: 'shock', turn: -0.6, pose: 'recoil', keys: [{ at: 1200, pose: 'offer', expression: 'smirk', dur: 400 }] })],
          line: say('a2e6_s06_zephyr_02', 'zephyr', 'cavern', 'Water at his throat, hands up, still selling. He speeds up when he is nervous.', 'Teka, prinsesa! May dala akong regalo. Galing sa tore ng mga arkitekto. Hiniram ko.', 'Wait, princess! I brought a gift. From the architects\' tower. I borrowed it.', { at: 500 }),
        },
        {
          duration: 8400, ambience: 'silence', insert: { id: 'blueprint' },
          line: say('a2e6_s06_zephyr_03', 'zephyr', 'cavern', 'The joking drains out of him as he traces the line with a wet finger.', 'Ito ang lungsod na alam natin. At ito ang nasa ilalim. Lahat ng tubo, pababa. Lahat, humihigop.', 'This is the city we know. And this is what lies beneath. Every pipe leads down. Every one of them is drinking.', { at: 700 }),
          cues: [{ at: 900, sfx: 'scribble', gain: 0.5 }, { at: 2700, sfx: 'rumble', gain: 0.5 }, { at: 4200, sfx: 'scribble', gain: 0.6 }, { at: 7300, sfx: 'heartbeat' }],
        },
        {
          duration: 6200, ...lens('high_angle_overlook', 800, { view: 26, y: 480, zoom: 1.2, to: { zoom: 1.34 } }),
          cast: [
            keeper(1140, { ...deep('high_angle_overlook', 0.92), expression: 'shock', turn: -0.6 }),
            tala(900, { ...deep('high_angle_overlook', 0.8), expression: 'cold', turn: -0.3 }),
            zephyr(660, { ...deep('high_angle_overlook', 0.8), expression: 'cold', turn: 0.4, pose: 'offer' }),
            kaelen(440, { ...deep('high_angle_overlook', 0.94), expression: 'cold', turn: 0.6, pose: 'loom' }),
          ],
          line: say('a2e6_s06_kaelen_01', 'kaelen', 'cavern', 'The smith reading another craftsman\'s drawing. Certainty arriving, and dread with it.', 'Hindi ito daluyan ng ilaw. Pugon ito. At tayong lahat ang uling.', 'This does not carry light. It is a furnace. And all of us are the coal.', { at: 600 }),
        },
        // The pool answers for itself.
        {
          duration: 4200, ambience: 'dread', ...lens('macro_footwork', 800, { view: 0, y: 740, zoom: 2, to: { zoom: 2.2 } }),
          cast: [keeper(960, { turn: -0.5 }), kaelen(600, { turn: 0.5 })],
          cues: [600, 1500, 2400, 3300].map((at) => ({ at, sfx: ['heartbeat' as const, 'rumble' as const], gain: 0.7, shake: 'light' as const, vfx: [{ type: 'ripple' as const, at: [600, 850] as [number, number], amount: 1.4 }, { type: 'ripple' as const, at: [960, 850] as [number, number], amount: 1.4 }] })),
        },
        {
          duration: 4800, ...lens('extreme_closeup', 800, { view: -20 }),
          cast: [keeper(800, { expression: 'shock', turn: -0.2, keys: [{ at: 2200, expression: 'cold' }] })],
          line: say('a2e6_s06_mayari_01', 'mayari', 'cavern', 'She has listened to this water all her life and never asked what the second heartbeat was.', 'Akala ko, puso ng tubig iyon. Labingwalong taon kong pinakinggan.', 'I thought that was the heart of the water. I have listened to it for eighteen years.', { at: 500 }),
          cues: [{ at: 3900, sfx: 'heartbeat' }],
        },
        // --- Outside, somebody has been counting voices.
        {
          duration: 5600, locationId: 'alapaap_grand_gate', backdrop: { id: 'alapaap_grand_gate', balcony: true, banquet: true }, ambience: 'storm', grade: 'cold', light: { rim: '#8fa6d8', side: -1, brightness: 0.78 },
          ...lens('dutch_combat', 760, { view: 0, y: 420, zoom: 1.12, to: { x: 860, zoom: 1.24 }, ease: 'inOut' }),
          cast: [actor('assassin', 620, { props: ['hood'], pose: 'crouch', expression: 'cold', turn: -0.6, keys: [{ at: 1600, turn: 0.7, pose: 'loom', dur: 500 }, { at: 2900, pose: 'dash_lean_blur', x: 1500, move: 'dash', opacity: 0, dur: 1500, ease: 'inOut' }] })],
          cues: [{ at: 0, vfx: { type: 'steam', at: [500, 850], dur: 5400, amount: 1.3 } }, { at: 1600, sfx: 'glint', gain: 0.6 }, { at: 2950, sfx: 'whoosh', vfx: { type: 'steam', at: [900, 850], dur: 2400, amount: 1.6 } }],
        },
        {
          duration: 7600, locationId: 'alapaap_grand_gate', backdrop: { id: 'alapaap_grand_gate', balcony: true, banquet: true }, ambience: 'dread', grade: 'cold', light: { rim: '#ff9a4a', side: 1, brightness: 0.86 },
          ...lens('low_angle_hero', 860, { view: 0, y: 390, zoom: 1.2, to: { zoom: 1.42, y: 350 } }),
          cast: [
            actor('assassin', 480, { ...deep('low_angle_hero', 0.92), props: ['hood'], pose: 'kneel', turn: 0.7, silhouette: true }),
            dayaw(900, { expression: 'cold', turn: -0.5, pose: 'crossed', keys: [{ at: 3300, expression: 'smirk', turn: 0.2, dur: 400 }] }),
          ],
          line: say('a2e6_s06_dayaw_01', 'dayaw', 'open_sky', 'Delighted, unhurried, already rehearsing tomorrow\'s speech.', 'Sa tubig pala sila nagsusumbong. Hayaan mo. Bukas, sa harap ng limang korona, siya mismo ang maglalantad sa sarili niya.', 'So they tell their secrets to the water. Let them. Tomorrow, before five crowns, he will expose himself.', { at: 700 }),
          cues: [{ at: 6300, sfx: ['ignite', 'glint'], gain: 0.7, vfx: { type: 'fire', at: 'dayaw.hand', dur: 1300, amount: 0.6 } }],
        },
      ]),
    },
  ],
};
