import type { Beat, Episode } from '../../types/episode';
import { kinetic } from '../combat';
import { actor, deep, lens, say, shoulder, staged } from '../shots';
import { championDuel } from './fights/champion';
import { GOLD, NOON, armed, dayaw, glitch, kaelen, lostMemory, mayari, tala, zephyr } from './kit';

const BOX = { backdrop: { stands: true } } satisfies Partial<Beat>;
const ROOF = { backdrop: { rampart: true } } satisfies Partial<Beat>;
const CRACKED = { backdrop: { fracture: 1 } } satisfies Partial<Beat>;
const keeper = (x: number, rest: Parameters<typeof mayari>[1] = {}) => mayari(x, { props: ['tide'], ...rest });
const sniper = (x: number, rest: Parameters<typeof mayari>[1] = {}) => actor('assassin', x, { props: ['crossbow'], expression: 'cold', turn: 0.8, ...rest });
const spent = ['notes', 'bagaEclipse', 'brandLit'] as const;

export const episode10: Episode = {
  id: 'arc2-ep10',
  number: 10,
  title: { tl: 'Ang Paligsahan ng Limang Korona', en: 'The Contest of Five Crowns' },
  synopsis: {
    tl: 'Apatnapung libong saksi, isang sibat na apoy, at isang panday na ayaw nang magbayad ng alaala. Hanggang sa may dalawang palasong lumipad.',
    en: 'Forty thousand witnesses, a lance of fire, and a smith who refuses to pay in memory. Until two bolts are in the air.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 11', en: 'To be continued in Episode 11:' }, tl: 'Sa Ilalim ng mga Ulap', en: 'Beneath the Clouds', baybayin: 'ᜁᜎᜎᜒᜋ᜔' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'limang-korona',
      title: { tl: 'Limang Korona', en: 'Five Crowns' },
      card: { tl: 'Ang Kolosyum ng Limang Korona, Tanghali', en: 'The Colosseum of Five Crowns, Noon', baybayin: 'ᜎᜒᜋ' },
      backdrop: { id: 'five_crowns_colosseum' },
      ambience: 'arena',
      ambient: ['motes'],
      light: { rim: NOON, side: 1, brightness: 1.06 },
      beats: staged('five_crowns_colosseum', [
        {
          duration: 7800, ...lens('wide_establishing', 800, { y: 380, zoom: 1.12, to: { y: 450, zoom: 1.0 }, ease: 'inOut', sweep: [-70, 40] }),
          line: say('a2e7_s01_narrator_01', null, 'open_sky', 'Ceremonial, and tired of ceremony. He has watched too many of these.', 'Tuwing ikalimang taon, nagkikita ang limang korona para ipagdiwang ang kapayapaan. At para sukatin kung sino ang unang babasag nito.', 'Every fifth year the five crowns meet to celebrate the peace. And to judge which of them will be the first to break it.', { at: 700 }),
          cues: [{ at: 100, sfx: 'gong' }, { at: 700, sfx: 'kulintang' }, { at: 2200, sfx: 'crowd', gain: 0.8 }],
        },
        {
          duration: 3400, ...BOX, ...lens('high_angle_overlook', 800, { view: -20, y: 470, zoom: 1.02, to: { zoom: 1.12 } }),
          cast: [
            actor('envoyEarth', 380, { ...deep('high_angle_overlook', 0.9), turn: 0.4, expression: 'neutral' }), actor('envoyNature', 600, { ...deep('high_angle_overlook', 0.9), turn: 0.2, expression: 'neutral' }),
            dayaw(860, { ...deep('high_angle_overlook', 0.94), turn: -0.2, expression: 'smirk', pose: 'crossed' }), actor('attendant', 1290, { ...deep('high_angle_overlook', 0.86), turn: -0.4, pose: 'tray', props: ['tray'] }),
          ],
          cues: [{ at: 300, sfx: 'crowd', gain: 0.9 }, { at: 1700, sfx: 'kulintang', gain: 0.8 }],
        },
        {
          ...BOX, ...lens('medium_two_shot', 800, { view: 14 }),
          cast: [mayari(980, { expression: 'neutral', turn: -0.4, look: 0.4 }), tala(620, { expression: 'neutral', turn: 0.5 })],
          line: say('a2e7_s01_mayari_01', 'mayari', 'open_sky', 'Lips barely moving, eyes on the arena. A plan with no second draft.', 'Pagkatapos ng unang laban, patataasin ko ang Salamin. Makikita nilang lahat ang ginawa natin.', 'After the first bout I will raise the Mirror. All of them will see what we did.', { at: 400 }),
        },
        {
          duration: 6600, ...BOX, ...lens('low_angle_hero', 800, { view: -26, y: 400, zoom: 1.16, to: { y: 350, zoom: 1.38 }, ease: 'inOut' }),
          cast: [dayaw(800, { expression: 'smirk', turn: 0.2, pose: 'rest', keys: [{ at: 500, pose: 'sing', dur: 600 }, { at: 3600, pose: 'point', turn: -0.6, dur: 300, ease: 'snap' }] })],
          line: say('a2e7_s01_dayaw_01', 'dayaw', 'open_sky', 'A herald\'s projection. The law is ancient; the malice is fresh.', 'Sa bisa ng Batas ng Apoy, hinahamon ko ang pandayang lumunok ng ningas ko! Haharap siya sa Lakan ng Imperyo!', 'By the Law of Flame, I challenge the smith who swallowed my fire! He will face the Champion of the Empire!', { at: 600 }),
          cues: [{ at: 3700, sfx: 'gong', shake: 'light' }, { at: 4600, sfx: 'crowd', gain: 0.9 }],
        },
        {
          ...BOX, ...lens('extreme_closeup', 760, { view: 10 }),
          cast: [tala(760, { expression: 'angry', turn: 0.6 })],
          line: say('a2e7_s01_tala_01', 'tala', 'open_sky', 'Furious whisper. She knows exactly how this trap is built.', 'Bitag iyan. Gusto niyang makita ng lahat ang eklipse. Tumanggi ka.', 'It is a trap. He wants everyone to see the eclipse. Refuse.', { at: 300 }),
        },
        {
          ...lens('over_shoulder_right', 780, { view: 40 }),
          cast: [kaelen(660, { expression: 'cold', turn: 0.4, keys: [{ at: 1800, pose: 'reachUp', dur: 500 }] }), shoulder('tala', 'right')],
          line: say('a2e7_s01_kaelen_01', 'kaelen', 'open_sky', 'Tightening a wrap with his teeth. Workmanlike, almost cheerful.', 'Kung gayon, hindi ko ipapakita. Bakal lang ang dadalhin ko.', 'Then I won\'t show them. I will bring nothing but steel.', { at: 400 }),
        },
        // The gate opens on something the size of a gate.
        {
          duration: 5400, ...lens('low_angle_hero', 820, { view: 20, y: 470, zoom: 1.2, to: { x: 860, y: 420, zoom: 1.06 }, ease: 'inOut' }),
          cast: [armed(480, { pose: 'guard', turn: 0.8, expression: 'cold' }), actor('champion', 1140, { props: ['lance'], y: 925, pose: 'loom', turn: -0.7, expression: 'cold' })],
          line: say('a2e7_s01_champion_01', 'champion', 'open_sky', 'A formal salute, deep and slow. He respects the ring, if not the match.', 'Ako si Raha Silab. Wala pang nakatayo rito pagkatapos ko.', 'I am Raha Silab. No one has been left standing here after me.', { at: 700 }),
          cues: [{ at: 300, sfx: 'step', shake: 'light' }, { at: 900, sfx: 'ignite', gain: 0.7, vfx: { type: 'fire', at: 'champion.tip', dur: 4400, amount: 1.4 } }, { at: 4400, sfx: 'gong' }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'ang-tunggalian',
      title: { tl: 'Ang Tunggalian', en: 'The Exhibition' },
      backdrop: { id: 'five_crowns_colosseum' },
      ambience: 'arena',
      ambient: ['motes'],
      light: { rim: NOON, side: 1, brightness: 1.05 },
      beats: staged('five_crowns_colosseum', championDuel),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'dalawang-palaso',
      title: { tl: 'Dalawang Palaso', en: 'Two Bolts' },
      backdrop: { id: 'five_crowns_colosseum', fracture: 1 },
      ambience: 'arena',
      ambient: ['motes'],
      light: { rim: NOON, side: 1, brightness: 1.04 },
      beats: staged('five_crowns_colosseum', [
        // She walks out of the royal box and onto the sand, and the water comes with her.
        {
          duration: 8000, ...CRACKED, ...lens('high_angle_overlook', 800, { view: -40, y: 440, zoom: 1.04, to: { zoom: 1.24, y: 420 }, ease: 'inOut' }),
          cast: [
            keeper(1240, { ...deep('high_angle_overlook', 0.8), turn: -0.4, expression: 'cold', keys: [{ at: 0, x: 900, move: 'walk', dur: 2400 }, { at: 2700, pose: 'sing', turn: 0, dur: 800 }] }),
            armed(520, { ...deep('high_angle_overlook', 0.84), turn: 0.6, expression: 'neutral', pose: 'loom' }), tala(320, { ...deep('high_angle_overlook', 0.8), turn: 0.6, expression: 'neutral' }),
          ],
          line: say('a2e7_s03_mayari_02', 'mayari', 'open_sky', 'A princess\'s public voice, carrying to the highest row. Under it, her heart is hammering.', 'Mga Hari ng Limang Korona! May utang tayong apat na raang taon nang itinatago. Ngayon, ipapakita ko.', 'Kings of the Five Crowns! There is a debt we have hidden for four hundred years. Today, I will show it.', { at: 1700 }),
          cues: [{ at: 600, sfx: 'crowd', gain: 0.7 }, { at: 2900, sfx: 'splash', gain: 0.7, vfx: [{ type: 'tide', at: 'mayari.hand', to: [760, 330], dur: 2400, amount: 0.6 }, { type: 'tide', at: 'mayari.handB', to: [1100, 330], dur: 2600, amount: 0.6 }] }],
        },
        {
          duration: 3600, ...BOX, ...lens('extreme_closeup', 760, { view: -16, y: 300, zoom: 2.0, to: { zoom: 2.4, y: 280 }, ease: 'inOut' }),
          cast: [dayaw(760, { pose: 'crossed', expression: 'shock', turn: 0.4, keys: [{ at: 700, expression: 'angry' }, { at: 1500, expression: 'cold', dur: 300 }, { at: 2000, look: -0.8 }] })],
          line: say('a2e7_s02_dayaw_01', 'dayaw', 'open_sky', 'Two words to nobody in the box. The smile comes back on.', 'Ngayon na.', 'Now.', { at: 1600 }),
          cues: [{ at: 1600, sfx: 'glint' }],
        },
        {
          combat: true, duration: 1700, ...ROOF, ambience: 'silence', ...lens('over_shoulder_left', 800, { view: 0, y: 420, zoom: 1.12, to: { x: 860, zoom: 1.26 }, ease: 'inOut' }),
          cast: [sniper(760, { pose: 'aimDown' })],
          cues: [{ at: 300, sfx: 'click', gain: 0.8 }, { at: 700, sfx: 'click', gain: 0.8 }, { at: 1100, sfx: 'heartbeat' }],
        },
        { combat: true, duration: 1700, insert: { id: 'bolt-sight' }, ambience: 'silence', cues: [{ at: 300, sfx: 'heartbeat' }, { at: 1560, sfx: 'bow', shake: 'light', flash: 'invert' }] },
        // One man in forty thousand was looking up.
        kinetic({
          duration: 2000, ...ROOF, ...lens('dutch_combat', 860, { view: 26, y: 460, zoom: 1.12, rot: -6, to: { x: 880, y: 390, zoom: 1.32, rot: 4 }, dur: 1100, ease: 'snap' }),
          cast: [zephyr(420, { props: ['bow'], pose: 'dash_lean_blur', expression: 'cold', turn: 0.8, keys: [{ at: 0, x: 840, leap: 220, move: 'hop', dur: 620, ease: 'linear', pose: 'midair_acrobatic' }, { at: 640, pose: 'draw', dur: 240, ease: 'snap' }, { at: 1380, pose: 'loose', dur: 60, ease: 'linear' }] })],
          cues: [{ at: 0, sfx: 'whoosh' }, { at: 640, sfx: 'step', shake: 'light', vfx: { type: 'gale', at: [900, 380], angle: -14, dur: 1100, amount: 0.8 } }, { at: 1400, sfx: ['bow', 'gale'], shake: 'light', vfx: [{ type: 'bolt', at: [980, 360], to: [1900, 130], dur: 460 }, { type: 'speedlines', dur: 420, angle: -14 }] }],
        }),
        { combat: true, duration: 1700, cameraAngle: 'z_depth_rush', insert: { id: 'bolt-split' }, cues: [{ at: 0, sfx: 'gale' }, { at: 760, sfx: ['clash', 'shatter'], flash: 'invert', hitStop: 130, shake: 'heavy' }] },
        // There were always going to be two.
        {
          combat: true, duration: 2600, ...ROOF, ...lens('low_angle_hero', 840, { view: -20, y: 400, zoom: 1.2, to: { y: 375, zoom: 1.36 } }),
          cast: [zephyr(840, { props: ['bow'], pose: 'reach', expression: 'shout', turn: 0.6 })],
          line: say('a2e7_s02_zephyr_01', 'zephyr', 'open_sky', 'All the laziness gone. Screaming across a stadium.', 'May isa pa! Kaelen, ang prinsesa!', 'There\'s another! Kaelen, the princess!', { at: 150 }),
          cues: [{ at: 1500, sfx: 'bow', gain: 0.8 }],
        },
        // A hand's breadth from her throat, and slower than anything has ever moved.
        {
          duration: 2600, ambience: 'silence', grade: 'cold', ...CRACKED, ...lens('z_depth_rush', 860, { view: -40, y: 300, zoom: 1.7, to: { zoom: 1.95, x: 880 } }),
          cast: [keeper(960, { expression: 'neutral', turn: -0.5, pose: 'sing', keys: [{ at: 1100, expression: 'shock', dur: 400 }] })],
          cues: [{ at: 0, sfx: 'heartbeat', vfx: { type: 'bolt', at: [300, 80], to: [890, 300], dur: 2900, color: '176,120,255' } }, { at: 1100, sfx: 'heartbeat' }, { at: 2000, sfx: 'heartbeat' }],
        },
        {
          duration: 4300, ambience: 'silence', ...CRACKED, ...lens('extreme_closeup', 760, { view: 30, zoom: 2.0, to: { zoom: 2.5 }, ease: 'inOut' }),
          cast: [armed(760, { props: ['notes', 'baga', 'brandLit'], expression: 'shock', turn: 0.7, look: 0.7, keys: [{ at: 1000, expression: 'closed', turn: 0, look: 0, dur: 400 }] })],
          line: say('a2e7_s02_kaelen_06', 'kaelen', 'whisper_mind', 'No time to grieve it properly. He chooses, and says goodbye in the same breath.', 'Kunin mo na. Bilisan mo lang.', 'Take it, then. Only be quick.', { style: 'thought', at: 1200 }),
          cues: [{ at: 200, sfx: 'heartbeat' }, { at: 1100, sfx: 'hum' }, glitch(3300)],
        },
        // The price: what morning looked like, in the only place he ever called home.
        lostMemory({
          backdrop: { id: 'bantay_bato_ridge_cairn' }, hold: 5000, burn: 2200,
          stage: { locationId: 'bantay_bato_ridge_cairn', ...lens('wide_establishing', 800, { view: 20, y: 440, zoom: 1.1, to: { zoom: 1.24 } }), ambient: ['motes'], grade: 'gold' },
          camera: lens('wide_establishing', 800).camera,
          cast: [actor('daki', 980, { expression: 'warm', turn: -0.5, keys: [{ at: 900, pose: 'reach', dur: 700 }] }), actor('kaelenKid', 660, { expression: 'closed', turn: 0.5, keys: [{ at: 1500, expression: 'warm', pose: 'reachUp', dur: 700 }] })],
          line: say('a2e7_s02_daki_02', 'daki', 'open_sky', 'Low laughter in it, first light on his face. A thing he said every single morning.', 'Gising na, anak. Naunahan ka na naman ng araw.', 'Up you get, son. The sun has beaten you again.', { at: 700 }),
        }),
        // A pinch of eclipse, no bigger than a fist.
        kinetic({
          duration: 2700, ...CRACKED, ambience: 'silence', light: { rim: GOLD, side: -1, brightness: 0.92 },
          ...lens('dutch_combat', 660, { view: -40, y: 380, zoom: 1.2, rot: -4, to: { x: 720, y: 390, zoom: 1.12, rot: 1 }, dur: 900, ease: 'snap' }),
          cast: [
            keeper(1090, { expression: 'shock', turn: -0.7, pose: 'recoil' }),
            actor('kaelen', 120, { props: ['notes', 'bagaEclipse', 'brandLit', 'halo'], pose: 'dash_lean_blur', expression: 'shout', turn: 0.8, eyeGlow: '#ffcf5a', keys: [{ at: 0, x: 850, move: 'dash', dur: 420, ease: 'out' }, { at: 380, pose: 'parryL', turn: -0.6, dur: 100, ease: 'snap' }] }),
          ],
          cues: [
            { at: 100, vfx: { type: 'bolt', at: [-60, 40], to: [640, 340], dur: 640, color: '176,120,255' } },
            { at: 520, sfx: ['gravity', 'gong'], flash: 'invert', hitStop: 220, shake: 'heavy', vfx: { type: 'gravity', at: [650, 350], dur: 1500, amount: 1.1 } },
            { at: 700, vfx: { type: 'rubble', at: [760, 850], dur: 900, amount: 1.4 } },
            { at: 1550, sfx: ['bigHit', 'shatter'], flash: 'white', shake: 'cataclysm', vfx: [{ type: 'ring', at: [650, 350], amount: 2.4, color: '255,206,100' }, { type: 'shards', at: [650, 350], amount: 1.4 }] },
          ],
        }),
        // It had to go somewhere. It went down.
        kinetic({
          duration: 2600, backdrop: { fracture: 2 }, light: { rim: GOLD, side: 1, brightness: 1 }, ...lens('high_angle_overlook', 800, { view: -40, y: 640, zoom: 1.5, to: { y: 480, zoom: 1.04, rot: 4 }, dur: 1500, ease: 'inOut' }),
          cast: [
            actor('kaelen', 780, { ...deep('high_angle_overlook', 0.8), props: [...spent], pose: 'slamDown', expression: 'pain', turn: 0.3, keys: [{ at: 1000, pose: 'kneel_exhausted', dur: 400 }] }), keeper(980, { ...deep('high_angle_overlook', 0.76), expression: 'shock', turn: -0.5, pose: 'recoil' }),
            tala(420, { ...deep('high_angle_overlook', 0.76), expression: 'shout', turn: 0.8, pose: 'dash_lean_blur', keys: [{ at: 300, x: 640, move: 'dash', dur: 700 }, { at: 1000, pose: 'grab', dur: 300 }] }),
          ],
          cues: [{ at: 100, sfx: ['gravity', 'shatter'], flash: 'invert', hitStop: 110, shake: 'cataclysm', tremor: { dur: 2400, power: 0.7 }, vfx: [{ type: 'ring', at: [800, 700], amount: 2.6, color: '255,206,100' }, { type: 'debris', at: [800, 760], amount: 2.2 }] }, { at: 1200, sfx: ['crackle', 'rumble'] }, { at: 1500, sfx: 'crowd', gain: 1.1 }],
        }),
        {
          duration: 5200, ...BOX, ...lens('low_angle_hero', 760, { view: -20, y: 380, zoom: 1.2, to: { zoom: 1.4 } }),
          cast: [dayaw(760, { pose: 'point', expression: 'smirk', turn: -0.5 })],
          line: say('a2e7_s03_dayaw_01', 'dayaw', 'open_sky', 'Horror performed for the crowd, triumph leaking through every seam.', 'Nakita ninyo! Eklipse! Buhay ang Ikaanim! Dakpin siya!', 'You all saw! Eclipse! The Sixth lives! Seize him!', { at: 300 }),
          cues: [{ at: 200, sfx: 'crowd', gain: 1 }, { at: 200, tremor: { dur: 4800, power: 0.3 } }, { at: 3000, sfx: 'bell', gain: 0.7 }],
        },
        {
          duration: 5400, ...lens('extreme_closeup', 760, { view: 30, zoom: 1.8, y: 300, to: { zoom: 1.95 } }), backdrop: { fracture: 2 }, ambience: 'silence',
          cast: [
            actor('kaelen', 860, { props: [...spent], expression: 'neutral', turn: -0.4, keys: [{ at: 2600, expression: 'sad' }] }),
            tala(660, { expression: 'shock', turn: 0.6 }),
          ],
          line: say('a2e7_s03_tala_01', 'tala', 'open_sky', 'Hands on his face. She is asking because she already suspects.', 'Tumingin ka sa akin. Ano ang kinuha nila? Kaelen, ano ang kinuha?', 'Look at me. What did it take? Kaelen, what did it take?', { at: 500 }),
          cues: [{ at: 200, sfx: 'rumble', gain: 0.6, tremor: { dur: 5000, power: 0.25 } }, { at: 4300, sfx: ['crackle', 'shatter'], gain: 0.7 }],
        },
        // The floor was only ever a lid.
        kinetic({
          duration: 3600, backdrop: { fracture: 3, crackAt: 200 }, ambience: 'dread', light: { rim: GOLD, side: 1, brightness: 0.98 }, ...lens('high_angle_overlook', 800, { view: -40, y: 560, zoom: 1.24, to: { y: 480, zoom: 1.02, rot: -7 }, dur: 2600, ease: 'inOut' }),
          cast: [
            actor('kaelen', 780, { ...deep('high_angle_overlook', 0.76), props: [...spent], pose: 'crouch', expression: 'shock', turn: 0.4, keys: [{ at: 900, pose: 'freefall', y: 1500, scale: 0.4, dur: 1700, ease: 'inOut', move: 'glide' }] }),
            tala(620, { ...deep('high_angle_overlook', 0.74), pose: 'grab', expression: 'shout', turn: 0.8, keys: [{ at: 1000, pose: 'freefall', y: 1460, scale: 0.4, dur: 1700, ease: 'inOut', move: 'glide' }] }),
            keeper(1000, { ...deep('high_angle_overlook', 0.74), pose: 'recoil', expression: 'shock', turn: -0.6, keys: [{ at: 1200, pose: 'freefall', y: 1480, scale: 0.4, dur: 1700, ease: 'inOut', move: 'glide' }] }),
            zephyr(1500, { ...deep('high_angle_overlook', 0.74), y: 100, props: ['bow'], pose: 'dive', expression: 'shout', turn: -0.7, keys: [{ at: 700, x: 1140, y: 1400, scale: 0.4, dur: 1900, ease: 'inOut', move: 'glide' }] }),
          ],
          cues: [
            { at: 240, sfx: ['shatter', 'bigHit', 'rumble'], flash: 'invert', hitStop: 160, shake: 'cataclysm', tremor: { dur: 3200, power: 0.8 }, vfx: [{ type: 'debris', at: [800, 760], amount: 2.6 }, { type: 'dust', at: [560, 820], amount: 2 }, { type: 'dust', at: [1040, 820], amount: 2 }] },
            { at: 900, sfx: 'gale', gain: 0.8 }, { at: 1400, sfx: 'crowd', gain: 1.1 },
          ],
        }),
        // Sunlight, getting smaller.
        {
          duration: 4600, locationId: 'architect_under_roots', backdrop: { id: 'architect_under_roots', engine: 0.15 }, ambience: 'silence', ambient: ['ash'], light: { rim: '#ffe2a0', side: 1, brightness: 0.62 },
          ...lens('worm_eye_cathedral', 800, { view: 150, y: 380, zoom: 1.3, rot: 8, to: { y: 460, zoom: 1.0, rot: -8 } }),
          cast: ([['kaelen', 760, 380], ['tala', 560, 300], ['mayari', 1010, 330], ['zephyr', 1180, 200]] as const).map(([who, x, y]) => actor(who, x, { y, scale: 0.42, pose: 'freefall', silhouette: true, turn: 0.3, keys: [{ at: 0, y: y + 640, scale: 0.26, dur: 4400, ease: 'inOut', move: 'glide' }] })),
          cues: [{ at: 0, sfx: 'gale', gain: 0.8, vfx: { type: 'speedlines', dur: 3000, angle: 90 } }, { at: 0, vfx: { type: 'flare', at: [800, 60], dur: 3600 } }, { at: 2600, sfx: 'hum', gain: 0.7 }, { at: 3700, sfx: 'heartbeat' }],
        },
      ]),
    },
  ],
};
