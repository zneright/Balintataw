import type { Beat, Episode } from '../../types/episode';
import { kinetic } from '../combat';
import { deep, lens, say, shoulder, staged } from '../shots';
import { riggingChase } from './fights/rigging';
import { DAWN, NOON, dayaw, freshly, mayari, tala, zephyr } from './kit';

const HIGH = { wind: 0.0009 } satisfies Partial<Beat>;
const FROSTED = ['brand', 'wristRibbon', 'bagaFrost'] as const;
const DRAWN = ['brand', 'wristRibbon', 'baga'] as const;
/** Fire still in the air after the strike. */
const HUSH = { ambience: 'silence', grade: 'cold' } satisfies Partial<Beat>;

export const episode7: Episode = {
  id: 'arc2-ep7',
  number: 7,
  title: { tl: 'Ang Lungsod sa Ibabaw ng Langit', en: 'The City Above the Sky' },
  synopsis: {
    tl: 'Isang magnanakaw na may pakpak ng hangin, isang prinsipeng may apoy sa dila, at isang espadang marunong uminom ng ningas.',
    en: 'A thief with the wind at his heels, a prince with fire on his tongue, and a blade that has learned to drink flame.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 8', en: 'To be continued in Episode 8:' }, tl: 'Mga Guhit sa Telang Puti', en: 'Lines on White Linen', baybayin: 'ᜄᜓᜑᜒᜆ᜔' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'paakyat',
      title: { tl: 'Paakyat', en: 'The Ascent' },
      card: { kicker: { tl: 'Ikalawang Yugto: Ang Kuta ng mga Unos', en: 'Arc Two: The Citadel of Storms' }, tl: 'Alapaap', en: 'Alapaap', baybayin: 'ᜀᜎᜉᜀᜉ᜔' },
      backdrop: { id: 'alapaap_sky_galleon_deck' },
      ambience: 'sky',
      ambient: ['motes'],
      light: { rim: DAWN, side: 1, brightness: 1.02 },
      beats: staged('alapaap_sky_galleon_deck', [
        {
          duration: 8200, ...HIGH, backdrop: { approach: [0, 1] },
          ...lens('wide_establishing', 800, { view: 74, y: 560, zoom: 1.25, to: { y: 440, zoom: 1.0 }, ease: 'inOut', sweep: [16, -6] }),
          line: say('a2e5_s01_narrator_01', null, 'open_sky', 'Wonder with a hook in it. The elder has seen this city and did not like leaving it.', 'Tatlong araw silang umakyat. Sa ikaapat, ang langit ay nagkaroon ng mga pader.', 'For three days they climbed. On the fourth, the sky grew walls.', { at: 900 }),
          cues: [{ at: 200, sfx: 'gale', gain: 0.5 }, { at: 3200, sfx: 'kulintang', gain: 0.5 }],
        },
        // Two small people, and a sky with animals in it the size of the ship.
        {
          duration: 5200, ...HIGH,
          ...lens('high_angle_overlook', 800, { view: -24, y: 430, zoom: 0.98, to: { zoom: 1.12 }, ease: 'inOut' }),
          cast: [freshly(660, { ...deep('high_angle_overlook', 0.84), turn: 0.4, look: 0.5 }), tala(900, { ...deep('high_angle_overlook', 0.84), props: ['hood'], turn: -0.3 })],
          cues: [{ at: 600, sfx: 'gale', gain: 0.4 }, { at: 2600, sfx: 'kulintang', gain: 0.35 }],
        },
        {
          ...HIGH, ...lens('over_shoulder_left', 800, { view: 28 }),
          cast: [tala(930, { props: ['hood'], expression: 'cold', turn: -0.6 }), shoulder('kaelen', 'left', { props: ['bagaBack', 'hiltRing'] })],
          line: say('a2e5_s01_tala_01', 'tala', 'open_sky', 'Low and quick, a briefing before a battle. She is more frightened than she lets show.', 'Limang korona ang nasa itaas, at lahat sila ay takot sa ikaanim. Kahit isang kislap ng eklipse, patay ka.', 'Five crowns wait up there, and all of them fear the sixth. One spark of eclipse, and you are dead.', { at: 300 }),
        },
        {
          ...HIGH, ...lens('extreme_closeup', 700, { view: -20 }),
          cast: [freshly(700, { expression: 'sad', turn: 0.2, look: -0.5, keys: [{ at: 2300, expression: 'cold', look: 0.3 }] })],
          line: say('a2e5_s01_kaelen_01', 'kaelen', 'open_sky', 'Dry and tired. A joke that is not one.', 'Mabuti na lang. Wala na akong gustong ipambayad.', 'Just as well. I have nothing left I am willing to pay with.', { at: 400 }),
        },
        {
          duration: 6400, ...HIGH, ...lens('medium_two_shot', 640, { view: -34, y: 330, zoom: 1.5 }),
          cast: [freshly(640, { pose: 'reachUp', expression: 'warm', turn: 0.2, look: 0.6 })],
          line: say('a2e5_s01_kaelen_02', 'kaelen', 'whisper_mind', 'Counting what he still has, the way one checks a lock.', 'Singsing ni Tatay. Laso ni Lira. Nandito pa. Nandito pa kayo.', 'Father\'s ring. Lira\'s ribbon. Still here. You are both still here.', { style: 'thought', at: 500 }),
          cues: [{ at: 900, sfx: 'glint', gain: 0.35 }],
        },
        // The crow's nest has been empty all morning. It was never empty.
        {
          duration: 6200, ...HIGH, backdrop: { rigging: true },
          ...lens('low_angle_hero', 900, { view: 16, y: 560, zoom: 1.2, to: { x: 860, y: 640, zoom: 1.6 }, ease: 'inOut' }),
          cast: [zephyr(1080, { pose: 'lounge', expression: 'closed', turn: -0.4, keys: [{ at: 1500, expression: 'smirk', turn: -0.7 }] })],
          line: say('a2e5_s01_zephyr_01', 'zephyr', 'open_sky', 'A lazy drawl from above. He is already measuring the knot.', 'Ang ganda ng singsing, panday. Mas mabigat pa yata kaysa sa buong barkong ’to.', 'Pretty ring, smith. I\'d say it weighs more than this whole ship.', { at: 900 }),
          cues: [{ at: 700, sfx: 'whoosh', gain: 0.4 }],
        },
        // Down, and not one plank says so.
        kinetic({
          duration: 2200, ...HIGH, ambience: 'silence',
          ...lens('wide_establishing', 780, { view: -6, y: 420, zoom: 1.12, to: { x: 760, y: 410, zoom: 1.3 } }),
          cast: [
            freshly(640, { turn: 0.7, expression: 'neutral' }),
            zephyr(400, { y: -260, pose: 'dive', turn: 0.7, expression: 'smirk', keys: [{ at: 260, y: 850, dur: 820, ease: 'inOut' }, { at: 1020, pose: 'crouch', dur: 160 }, { at: 1500, pose: 'reach', x: 480, move: 'glide', dur: 420 }] }),
          ],
          cues: [{ at: 1080, sfx: 'step', gain: 0.12, vfx: { type: 'ring', at: [400, 846], amount: 0.16, color: '92,240,218' } }, { at: 1600, sfx: 'heartbeat', gain: 0.5 }],
        }),
        {
          duration: 2300, insert: { id: 'ring-snatch' },
          cues: [{ at: 0, sfx: 'whoosh', gain: 0.6 }, { at: 620, sfx: ['glint', 'slash'], flash: 'invert', hitStop: 90, shake: 'light' }, { at: 760, sfx: 'gale', gain: 0.8 }],
        },
        {
          duration: 2600, ...HIGH, ...lens('extreme_closeup', 700, { view: -10, to: { zoom: 2.6 }, dur: 380, ease: 'snap' }),
          cast: [freshly(700, { props: ['brand', 'wristRibbon', 'bagaBack'], expression: 'shock', turn: -0.6, keys: [{ at: 1300, expression: 'angry', turn: 0.6, dur: 160 }] })],
          cues: [{ at: 0, sfx: 'heartbeat' }, { at: 1300, sfx: 'whoosh' }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'habulan',
      title: { tl: 'Habulan sa mga Layag', en: 'The Rigging Chase' },
      backdrop: { id: 'alapaap_sky_galleon_deck' },
      ambience: 'sky',
      ambient: ['motes'],
      light: { rim: DAWN, side: 1, brightness: 1.03 },
      beats: staged('alapaap_sky_galleon_deck', [
        ...riggingChase,
        {
          ...HIGH, backdrop: { bowsprit: true }, ...lens('medium_two_shot', 920, { view: 0, y: 420, zoom: 1.26 }),
          cast: [
            zephyr(1090, { props: ['ringStolen', 'bowBack'], pose: 'crouch', expression: 'pain', turn: -0.6, keys: [{ at: 1100, expression: 'smirk' }] }),
            freshly(820, { props: ['brand', 'wristRibbon', 'bagaBack'], pose: 'grab', expression: 'angry', turn: 0.8 }),
          ],
          line: say('a2e5_s02_kaelen_03', 'kaelen', 'open_sky', 'Out of breath, and shaking, not with effort. That ring is the last solid thing he has.', 'Ibalik mo. Kunin mo na ang lahat, huwag lang iyan.', 'Give it back. Take anything else. Not that.', { at: 200 }),
        },
        {
          duration: 6600, ...HIGH, backdrop: { bowsprit: true }, ...lens('extreme_closeup', 960, { view: 0, y: 285, zoom: 1.95 }),
          cast: [zephyr(960, { props: ['ringStolen', 'bowBack'], expression: 'smirk', turn: -0.4, look: -0.6, keys: [{ at: 1200, expression: 'shock' }, { at: 2600, expression: 'sad', turn: -0.6 }] })],
          line: say('a2e5_s02_zephyr_03', 'zephyr', 'open_sky', 'Teasing dies on the second word as he reads the crest. The clown is gone; someone well-informed is left.', 'Teka. Leon na may pilat. Ito ang selyo ni Heneral Dakila. Ipinabura ng Emperador ang pangalan niya.', 'Wait. A lion with a scar. This is General Dakila\'s seal. The Emperor had that name erased.', { at: 700 }),
          cues: [{ at: 1200, sfx: 'glint' }, { at: 2500, sfx: 'heartbeat', gain: 0.6 }],
        },
        {
          ...HIGH, backdrop: { bowsprit: true }, ...lens('over_shoulder_left', 820, { view: 0 }),
          cast: [zephyr(930, { pose: 'offer', expression: 'warm', turn: -0.6 }), shoulder('kaelen', 'left', { props: ['bagaBack'] })],
          line: say('a2e5_s02_zephyr_04', 'zephyr', 'open_sky', 'Handing it back with both hands. The first honest thing he has said all day.', 'Itago mo sa loob ng damit mo. Dito sa itaas, may mga pangalang nakamamatay.', 'Keep it inside your shirt. Up here, some names are fatal.', { at: 500 }),
          cues: [{ at: 1250, sfx: 'glint', gain: 0.5 }],
        },
        // The ring goes back where it was tied, and is held a moment longer than it needs to be.
        {
          duration: 3400, ...HIGH, backdrop: { bowsprit: true }, ambience: 'silence', ...lens('medium_two_shot', 760, { view: 0, y: 330, zoom: 1.55 }),
          cast: [freshly(760, { pose: 'reachUp', expression: 'closed', turn: 0.2, keys: [{ at: 1700, expression: 'neutral', turn: 0.5 }] })],
          cues: [{ at: 700, sfx: 'glint', gain: 0.5 }, { at: 1500, sfx: 'heartbeat', gain: 0.5 }],
        },
        {
          duration: 4800, ...HIGH, backdrop: { bowsprit: true }, ...lens('low_angle_hero', 900, { view: 0, to: { y: 380, zoom: 1.08 }, ease: 'inOut' }),
          cast: [
            freshly(700, { expression: 'neutral', turn: 0.6 }),
            zephyr(1060, { pose: 'jeer', expression: 'smirk', turn: -0.3, keys: [{ at: 2700, pose: 'swing', y: 400, dur: 360, ease: 'out' }, { at: 3060, y: -300, x: 1240, dur: 800 }] }),
          ],
          line: say('a2e5_s02_zephyr_05', 'zephyr', 'open_sky', 'Grinning over his shoulder, then gone on the last syllable.', 'Zephyr Vayu. May utang ka sa aking isang barko!', 'Zephyr Vayu. You owe me one ship!', { at: 200 }),
          cues: [{ at: 2700, sfx: 'gale', vfx: [{ type: 'ring', at: [1070, 830], amount: 0.34, color: '92,240,218' }, { type: 'gale', at: [1080, 560], angle: -75, dur: 1000 }] }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'dakilang-tarangkahan',
      title: { tl: 'Ang Dakilang Tarangkahan', en: 'The Grand Gate' },
      card: { tl: 'Ang Dakilang Tarangkahan', en: 'The Grand Gate', baybayin: 'ᜆᜍᜅ᜔ᜃᜑᜈ᜔' },
      backdrop: { id: 'alapaap_grand_gate' },
      ambience: 'plaza',
      ambient: ['motes'],
      light: { rim: NOON, side: 1, brightness: 1.06 },
      beats: staged('alapaap_grand_gate', [
        {
          duration: 6400, wind: 0.0005,
          ...lens('wide_establishing', 800, { view: -16, y: 250, zoom: 1.3, to: { y: 440, zoom: 1.0 }, ease: 'inOut', sweep: [-14, 6] }),
          cast: [freshly(640, { ...deep('wide_establishing', 0.6), turn: 0.3 }), tala(790, { ...deep('wide_establishing', 0.6), props: ['hood'], turn: 0.2 })],
          cues: [{ at: 100, sfx: 'gong' }, { at: 900, sfx: 'kulintang', gain: 0.8 }, { at: 1500, sfx: 'crowd', gain: 0.5 }],
        },
        // Boots that have never touched mud.
        {
          duration: 2600, ...lens('macro_footwork', 900, { view: 12, zoom: 2.0, to: { x: 860, zoom: 2.1 } }),
          cast: [dayaw(1180, { pose: 'step', turn: -0.7, keys: [{ at: 0, x: 860, move: 'walk', dur: 2200, ease: 'linear' }] })],
          cues: [{ at: 420, sfx: 'step', gain: 0.8 }, { at: 1050, sfx: 'step', gain: 0.8 }, { at: 1700, sfx: 'step', gain: 0.9 }, { at: 2200, sfx: 'coins', gain: 0.3 }],
        },
        {
          ...lens('low_angle_hero', 900, { view: 18, y: 400, zoom: 1.06 }),
          cast: [dayaw(900, { pose: 'jeer', expression: 'smirk', turn: -0.6 })],
          line: say('a2e5_s03_dayaw_01', 'dayaw', 'open_sky', 'Pitched for the crowd. Honey first, then the thorn. He has rehearsed this.', 'Tingnan ninyo! Umuwi na ang pinsan kong prinsesa. At ang suot niya, basahan ng katulong!', 'Look, everyone! My cousin the princess has come home. And she is dressed in a servant\'s rags!', { at: 300 }),
          cues: [{ at: 4300, sfx: 'crowd', gain: 0.6 }],
        },
        {
          duration: 5800, ...lens('over_shoulder_right', 760, { view: -30, to: { x: 720, zoom: 1.44 }, ease: 'inOut' }),
          cast: [
            tala(640, { props: ['hood'], expression: 'cold', turn: 0.7, keys: [{ at: 1000, pose: 'recoil', expression: 'shock', dur: 200 }, { at: 2000, pose: 'rest', expression: 'sad', dur: 600 }] }),
            shoulder('dayaw', 'right', { keys: [{ at: 700, x: 1180, dur: 260, ease: 'snap' }] }),
          ],
          line: say('a2e5_s03_dayaw_02', 'dayaw', 'open_sky', 'Leaning in, private now. The cruelty is quieter and much worse.', 'Ikatlong prinsesa. Ikatlo sa trono, at huli sa lahat. Kahit ang apoy mo, hiram lang.', 'Third princess. Third to the throne, and last in everything. Even your fire is borrowed.', { at: 900 }),
          cues: [{ at: 940, sfx: ['whoosh', 'punch'], gain: 0.5, shake: 'light' }],
        },
        {
          ...lens('extreme_closeup', 760, { view: -30 }),
          cast: [tala(760, { props: [], expression: 'sad', turn: 0.4, look: -0.5, keys: [{ at: 2200, expression: 'angry', look: 0.5 }] })],
          line: say('a2e5_s03_tala_01', 'tala', 'open_sky', 'Swallowing it. Every word costs her, because the mission matters more than her pride.', 'Sabihin mo na ang gusto mo, Dayaw. Paraanin mo lang kami.', 'Say whatever you like, Dayaw. Just let us pass.', { at: 400 }),
        },
        {
          duration: 6200, ...lens('medium_two_shot', 830, { view: 14 }),
          cast: [
            dayaw(1040, { expression: 'smirk', turn: -0.6, keys: [{ at: 700, pose: 'point', dur: 320, ease: 'snap' }, { at: 3600, pose: 'laugh', dur: 300 }] }),
            freshly(620, { turn: 0.6, expression: 'neutral' }),
          ],
          line: say('a2e5_s03_dayaw_05', 'dayaw', 'open_sky', 'Turning to the crowd as if showing them a stain. Delighted with himself.', 'At ito ang iniuwi mo mula sa hangganan? Isang panday na Walang-Ningas? Kahit kandila, hindi niya masisindihan!', 'And this is what you brought home from the borderland? A smith who is Flameless? He could not light a candle!', { at: 600 }),
          cues: [{ at: 4400, sfx: 'crowd', gain: 0.8 }],
        },
        {
          ...lens('over_shoulder_right', 800, { view: -8 }),
          cast: [freshly(680, { expression: 'cold', turn: 0.7, keys: [{ at: 0, x: 730, move: 'walk', dur: 600 }] }), shoulder('dayaw', 'right')],
          line: say('a2e5_s03_kaelen_01', 'kaelen', 'open_sky', 'Level. A craftsman naming a fault in the work.', 'Sa pandayan namin, ang apoy na maingay, mahina ang init.', 'In our forge, a fire that makes noise gives poor heat.', { at: 400 }),
        },
        {
          duration: 3900, ambience: 'silence',
          insert: { id: 'eyes', who: 'dayaw', look: [0, -0.6], snapAt: 900, twitch: true },
          line: say('a2e5_s03_dayaw_03', 'dayaw', 'open_sky', 'Very soft. The smile has not moved.', 'Talaga? Sukatin natin.', 'Is that so? Let us measure.', { at: 1200 }),
          cues: [{ at: 900, sfx: 'crackle' }],
        },
        // The strike comes with no wind-up at all.
        kinetic({
          duration: 1500,
          ...lens('z_depth_rush', 800, { view: 0, rot: -4, to: { x: 760, zoom: 1.26, rot: 4 }, dur: 420, ease: 'snap' }),
          light: { rim: '#ff7a2a', side: 1, brightness: 1.1 },
          cast: [
            dayaw(1000, { ...deep('z_depth_rush', 0.72), expression: 'shout', turn: -0.6, pose: 'channel', keys: [{ at: 170, pose: 'punchL', ...deep('z_depth_rush', 1.1), x: 1080, dur: 110, ease: 'snap' }] }),
            freshly(480, { props: [...DRAWN], expression: 'shock', turn: 0.8, keys: [{ at: 230, pose: 'parryR', expression: 'angry', dur: 130, ease: 'snap' }] }),
          ],
          cues: [
            { at: 240, sfx: ['ignite', 'bigHit'], flash: 'ember', shake: 'heavy', vfx: [{ type: 'wave', at: [960, 820], angle: 180, dur: 900, amount: 2, style: 'fire' }, { type: 'fire', at: 'dayaw.hand', angle: 180, dur: 900, amount: 5 }], scar: { type: 'scorch', at: [720, 20], size: 1.1 } },
            { at: 420, vfx: { type: 'firestorm', at: [800, 60], dur: 900, amount: 0.6 } },
          ],
        }),
        // Close enough to smell the oil in his hair.
        kinetic({
          duration: 2200,
          ...lens('clash_lock_closeup', 800, { view: 0 }),
          light: { rim: '#ff8a3a', side: 1, brightness: 1.08 },
          cast: [
            freshly(620, { props: [...DRAWN], pose: 'parryR', expression: 'pain', turn: 0.8, tremble: 2 }),
            dayaw(1000, { pose: 'punchL', expression: 'smirk', turn: -0.8 }),
          ],
          cues: [{ at: 0, sfx: 'ignite', tremor: { dur: 2100, power: 0.35 }, vfx: [{ type: 'fire', at: [840, 420], angle: 180, dur: 2100, amount: 4 }, { type: 'grind', at: [790, 400], dur: 2000, amount: 1 }] }, { at: 1500, sfx: 'heartbeat' }],
        }),
        {
          duration: 4700, insert: { id: 'flame-drink' },
          line: say('a2e5_s03_kaelen_02', 'kaelen', 'whisper_mind', 'Through his teeth. He is holding a door shut with his whole body.', 'Lunukin mo lang. Huwag kang lalabas. Huwag kang lalabas.', 'Only swallow. Do not come out. Do not come out.', { style: 'thought', at: 700 }),
          cues: [{ at: 0, sfx: 'ignite' }, { at: 1900, sfx: ['quench', 'whoosh'], shake: 'light' }, { at: 2300, sfx: 'frost', gain: 1.2 }],
        },
        {
          duration: 4400, ...HUSH,
          ...lens('wide_establishing', 780, { view: -12, zoom: 1.3, to: { zoom: 1.08 }, ease: 'inOut' }),
          cast: [
            freshly(600, { props: [...FROSTED], pose: 'parryR', expression: 'cold', turn: 0.8, keys: [{ at: 1500, pose: 'loom', dur: 900 }] }),
            dayaw(1040, { pose: 'punchL', expression: 'smirk', turn: -0.8, keys: [{ at: 900, expression: 'shock', pose: 'recoil', x: 1100, move: 'skid', dur: 400 }] }),
          ],
          cues: [{ at: 0, sfx: 'frost', vfx: [{ type: 'frostMist', at: [640, 840], dur: 4200, amount: 1.4 }, { type: 'drain', at: 'kaelen.tip', dur: 500, amount: 1 }], scar: { type: 'frost', at: [720, 10], size: 1.3 } }, { at: 1600, sfx: 'drip', gain: 0.7 }, { at: 2600, sfx: 'heartbeat', gain: 0.6 }],
        },
        {
          ...lens('extreme_closeup', 860, { view: 16 }),
          cast: [dayaw(860, { expression: 'shock', turn: -0.6, keys: [{ at: 1500, expression: 'smirk' }] })],
          line: say('a2e5_s03_dayaw_04', 'dayaw', 'open_sky', 'Rattled, and covering it with delight. He has just found a new toy to break.', 'Walang usok. Walang abo. Nasaan ang apoy ko, panday?', 'No smoke. No ash. Where is my fire, smith?', { at: 600 }),
        },
        {
          ...lens('low_angle_hero', 700, { view: -26, y: 345, zoom: 1.4 }),
          cast: [freshly(700, { props: [...FROSTED], pose: 'loom', expression: 'cold', turn: 0.6 })],
          line: say('a2e5_s03_kaelen_03', 'kaelen', 'open_sky', 'Flat, to hide that his arm has gone completely numb.', 'Sabi ko sa iyo. Mahina.', 'I told you. Poor heat.', { at: 500 }),
          cues: [{ at: 300, sfx: 'frost', gain: 0.5 }],
        },
        // Up on the Water Spire, somebody has stopped breathing.
        {
          duration: 5400, ambience: 'silence', backdrop: { balcony: true }, wind: 0.0006, light: { rim: '#bcd2ff', side: -1, brightness: 1 },
          ...lens('high_angle_overlook', 800, { view: 0, y: 400, zoom: 1.0, to: { x: 900, y: 420, zoom: 1.3 }, ease: 'inOut' }),
          cast: [mayari(1140, { turn: -0.6, look: -0.6, expression: 'neutral', keys: [{ at: 2300, expression: 'shock', pose: 'reach', dur: 500 }] })],
          cues: [{ at: 300, sfx: 'drip' }, { at: 1900, sfx: 'drip' }, { at: 2500, sfx: 'glass', gain: 0.5 }],
        },
        {
          duration: 3000, ...HUSH,
          insert: { id: 'eyes', who: 'mayari', look: [0.4, -0.3], snapAt: 1000 },
          cues: [{ at: 1000, sfx: ['heartbeat', 'freeze'], hitStop: 80 }],
        },
        {
          duration: 7200, ambience: 'silence', backdrop: { balcony: true }, wind: 0.0005, light: { rim: '#bcd2ff', side: -1, brightness: 1 },
          ...lens('extreme_closeup', 800, { view: 0 }),
          cast: [mayari(800, { props: ['tide'], expression: 'shock', turn: -0.3, keys: [{ at: 3600, expression: 'sad', look: -0.6 }] })],
          line: say('a2e5_s03_mayari_01', 'mayari', 'whisper_mind', 'Barely breath. Every daughter of her house has dreamed this blade.', 'Ang talim na walang puso. Apat na raang taon na siyang nakalubog sa mga panaginip namin.', 'The blade with no heart. For four hundred years it has lain drowned in our dreams.', { style: 'thought', at: 900 }),
          cues: [{ at: 700, vfx: { type: 'frostMist', at: [800, 840], dur: 5000 } }, { at: 5400, sfx: 'drip' }],
        },
        {
          duration: 4200, wind: 0.0005,
          ...lens('low_angle_hero', 780, { view: 22, y: 400, zoom: 1.02, to: { zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            tala(930, { props: ['hood'], turn: 0.4, expression: 'shock' }),
            freshly(680, { turn: 0.3, expression: 'neutral', keys: [{ at: 1200, expression: 'shock', turn: 0.7, look: 0.7 }] }),
          ],
          cues: [{ at: 200, sfx: 'gong', gain: 0.8 }, { at: 1200, sfx: 'drip' }, { at: 1300, sfx: 'heartbeat' }],
        },
      ]),
    },
  ],
};
