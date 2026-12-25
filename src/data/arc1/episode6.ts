import type { Beat, Episode } from '../../types/episode';
import { actor, deep, lens, say, shoulder, staged } from '../shots';

const GOLD = '#ffcf6a';
const DAWN = '#ffb070';
const RIVER = { light: { rim: '#a8e4ea', side: 1 as const, brightness: 0.84 }, ambience: 'river' as const, ambient: [] } satisfies Partial<Beat>;
const ALYA = { tl: '"Alya"', en: '"Alya"' };
/** What he carries now: her ribbon on his wrist, his father's sword on his back. */
const HEIR = ['brand', 'wristRibbon', 'bagaBack'] as const;

export const episode6: Episode = {
  id: 'arc1-ep6',
  number: 6,
  title: { tl: 'Ang Sumpa ng Nabasag na Palihan', en: 'The Oath of the Broken Anvil' },
  synopsis: {
    tl: 'Isang pader ng ginto. Isang puntod sa tagaytay. Isang prinsesang nagtapat. At ang bukang-liwayway ay may hinihinging kapalit.',
    en: 'A wall of gold. A grave on a ridge. A princess who tells the truth. And the dawn asks for something in return.',
  },
  endCard: { kicker: { tl: 'Wakas ng Unang Yugto', en: 'End of Arc One' }, tl: 'Ang Kuta ng Alapaap', en: 'The Citadel of Alapaap', baybayin: 'ᜀᜎᜉᜀᜉ᜔' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'pader-ng-ginto',
      title: { tl: 'Ang Pader na Ginto', en: 'The Golden Wall' },
      card: { tl: 'Nabasag na Palihan', en: 'The Broken Anvil', baybayin: 'ᜉᜎᜒᜑᜈ᜔' },
      backdrop: { id: 'collapsing_shrine_inferno', runes: 0.12, breach: true, glassAt: -1 },
      ambience: 'silence',
      ambient: ['motes', 'embers'],
      light: { rim: GOLD, side: 1, brightness: 0.84 },
      beats: staged('collapsing_shrine_inferno', [
        // Still warm. It is the last warm thing his father made.
        {
          duration: 6200, ...lens('wide_establishing', 800, { view: -6, y: 460, zoom: 1.06, to: { y: 470, zoom: 1.2 }, ease: 'inOut' }),
          cast: [actor('kaelen', 800, { props: ['brand', 'ribbon'], pose: 'kneel', expression: 'closed', turn: 0.1, tremble: 0.6 })],
          cues: [{ at: 700, sfx: 'hum', gain: 0.4 }, { at: 1800, sfx: 'heartbeat', gain: 0.6 }, { at: 3300, sfx: 'rumble', gain: 0.4, tremor: { dur: 900, power: 0.2 } }, { at: 4300, sfx: 'heartbeat', gain: 0.6 }],
        },
        {
          duration: 4600, insert: { id: 'ring-palm', skip: 2600 },
          cues: [{ at: 500, sfx: 'glint', gain: 0.4 }, { at: 1700, sfx: 'heartbeat', gain: 0.6 }, { at: 3200, sfx: 'heartbeat', gain: 0.5 }],
        },
        {
          duration: 4600, ...lens('extreme_closeup', 800, { view: -6, y: 285, zoom: 1.95, to: { zoom: 2.1 } }),
          cast: [actor('kaelen', 800, { props: ['brand', 'wristRibbon'], pose: 'reachUp', expression: 'closed', turn: 0.3, tremble: 0.8, keys: [{ at: 2300, expression: 'sad' }] })],
          cues: [{ at: 900, sfx: 'heartbeat', gain: 0.6 }, { at: 2700, sfx: 'drip', gain: 0.5 }],
        },
        {
          ...lens('medium_two_shot', 780, { view: 60, sweep: [-4, 4] }),
          cast: [
            actor('kaelen', 640, { props: [...HEIR], pose: 'kneel', expression: 'sad', turn: -0.4, keys: [{ at: 2600, turn: 0.6, look: 0.7, dur: 500 }] }),
            actor('tala', 940, { props: ['chakram'], pose: 'offer', expression: 'sad', turn: -0.8 }),
          ],
          line: say('a1e6_s01_tala_01', 'tala', 'cavern', 'Kneeling beside grief that is not hers. Firm, and very gentle.', 'Kaelen. Hindi ka niya iniligtas para mamatay rito.', 'Kaelen. He did not save you so you could die here.', { as: ALYA, at: 400 }),
          cues: [{ at: 2900, sfx: 'rumble', gain: 0.8, tremor: { dur: 2000, power: 0.4 }, vfx: { type: 'rocks', dur: 2000 } }],
        },
        // The stair is falling faster than they are.
        {
          duration: 2300, combat: true, backdrop: { glassAt: undefined }, ambience: 'dread', ...lens('z_depth_rush', 800, { view: 176, y: 440, zoom: 1.06, rot: -4, to: { y: 380, zoom: 1.1, rot: 4 }, ease: 'whip' }),
          cast: [
            actor('tala', 900, { props: ['chakram'], pose: 'dash_lean_blur', expression: 'pain', turn: 0.3, ...deep('z_depth_rush', 0.55), keys: [{ at: 0, ...deep('z_depth_rush', 1.35), x: 960, dur: 2200, ease: 'whip' }] }),
            actor('kaelen', 700, { props: [...HEIR], pose: 'dash_lean_blur', expression: 'pain', turn: -0.2, ...deep('z_depth_rush', 0.5), keys: [{ at: 0, ...deep('z_depth_rush', 1.3), x: 640, dur: 2250, ease: 'whip' }] }),
          ],
          cues: [{ at: 0, sfx: ['rumble', 'whoosh'], gain: 1.2, tremor: { dur: 2300, power: 0.6 }, vfx: [{ type: 'rocks', dur: 2300 }, { type: 'focuslines', at: [800, 380], dur: 2100, color: '60,20,6' }] }, { at: 500, sfx: 'step' }, { at: 850, sfx: 'step' }, { at: 1200, sfx: ['step', 'shatter'], shake: 'heavy', vfx: { type: 'debris', at: [420, 760], amount: 1.8 } }, { at: 1550, sfx: 'step' }, { at: 1900, sfx: ['bigHit', 'step'], shake: 'heavy', vfx: { type: 'dust', at: [1100, 840], amount: 1.8 } }],
        },
        // There is no next step. They take it anyway.
        {
          duration: 2300, combat: true, locationId: 'underground_river_waterfall', ...RIVER, ...lens('low_angle_hero', 740, { view: -40, y: 330, zoom: 1.12, to: { x: 860, y: 470, zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            actor('kaelen', 240, { props: [...HEIR], pose: 'midair_acrobatic', expression: 'shock', turn: 0.8, y: 420, keys: [{ at: 0, x: 780, y: 1180, leap: 330, dur: 1500, ease: 'linear' }] }),
            actor('tala', 100, { props: ['chakram'], pose: 'midair_acrobatic', expression: 'pain', turn: 0.8, y: 440, keys: [{ at: 120, x: 1000, y: 1180, leap: 360, dur: 1560, ease: 'linear' }] }),
          ],
          cues: [{ at: 0, sfx: 'whoosh', vfx: { type: 'rocks', dur: 1500 } }, { at: 1400, sfx: ['splash', 'bigHit'], shake: 'heavy', vfx: { type: 'splash', at: [770, 720], amount: 2 } }, { at: 1590, sfx: 'splash', shake: 'light', vfx: { type: 'splash', at: [990, 730], amount: 1.8 } }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'ilog-at-bukang-liwayway',
      title: { tl: 'Bukang-Liwayway', en: 'Dawn' },
      card: { tl: 'Bukang-Liwayway', en: 'Dawn', baybayin: 'ᜊᜓᜃᜅ᜔ ᜎᜒᜏᜌ᜔ᜏᜌ᜔' },
      backdrop: { id: 'underground_river_waterfall', valley: true },
      ambience: 'river',
      ambient: ['motes'],
      light: { rim: DAWN, side: 1, brightness: 0.98 },
      beats: staged('underground_river_waterfall', [
        {
          duration: 5200, backdrop: { valley: false }, ...RIVER, wet: 1, current: 1,
          ...lens('medium_two_shot', 700, { view: 0, y: 470, zoom: 1.14, rot: -4, to: { x: 900, y: 460, zoom: 1.24, rot: 4 } }),
          cast: [
            actor('tala', 560, { pose: 'reach', expression: 'pain', turn: 0.7, y: 1130, keys: [{ at: 0, x: 820, dur: 5000, ease: 'linear' }] }),
            actor('kaelen', 780, { props: [...HEIR], pose: 'zero_g', expression: 'closed', turn: 0.3, y: 1160, keys: [{ at: 0, x: 1050, dur: 5000, ease: 'linear' }, { at: 3300, expression: 'pain' }] }),
          ],
          line: say('a1e4_s04_tala_01', 'tala', 'cavern', 'Shouted over water, half drowned. An order, because pleading would break her.', 'Huwag kang bibitaw! Kaelen, huminga ka!', 'Don\'t let go! Kaelen, breathe!', { at: 700 }),
          cues: [{ at: 100, sfx: 'splash', vfx: { type: 'splash', at: [640, 720], amount: 1 } }, { at: 2300, sfx: 'splash', gain: 0.8, vfx: { type: 'splash', at: [900, 720], amount: 1.3 } }, { at: 4300, sfx: 'splash', gain: 0.7, vfx: { type: 'splash', at: [820, 730], amount: 1 } }],
        },
        // The mountain spits them into the morning.
        {
          duration: 3400, combat: true, wet: 1, ...lens('wide_establishing', 800, { view: 8, y: 260, zoom: 1.12, to: { y: 480, zoom: 1.04 }, dur: 1700, ease: 'inOut' }),
          cast: [
            actor('kaelen', 560, { props: [...HEIR], pose: 'freefall', expression: 'shout', turn: 0.4, y: -420, ...{ scale: 0.6 }, keys: [{ at: 200, x: 520, y: 700, dur: 1300, ease: 'linear' }, { at: 1500, opacity: 0, dur: 60 }] }),
            actor('tala', 660, { pose: 'freefall', expression: 'shout', turn: -0.4, y: -560, scale: 0.6, keys: [{ at: 260, x: 700, y: 700, dur: 1450, ease: 'linear' }, { at: 1710, opacity: 0, dur: 60 }] }),
          ],
          cues: [{ at: 0, sfx: 'whoosh', gain: 1.2 }, { at: 1500, sfx: ['splash', 'bigHit'], shake: 'heavy', vfx: { type: 'splash', at: [520, 690], amount: 2.2 } }, { at: 1710, sfx: 'splash', shake: 'light', vfx: { type: 'splash', at: [700, 690], amount: 2 } }, { at: 2600, sfx: 'bell', gain: 0.25 }],
        },
        {
          duration: 5200, wet: 1, wind: 0.0002, ...lens('high_angle_overlook', 800, { view: 70, sweep: [-5, 5], y: 540, zoom: 1.3 }),
          cast: [
            actor('kaelen', 620, { props: [...HEIR], pose: 'kneel_exhausted', expression: 'pain', turn: 0.3, keys: [{ at: 1500, pose: 'kneel', expression: 'sad', dur: 900 }] }),
            actor('tala', 1000, { pose: 'kneel_exhausted', expression: 'closed', turn: -0.6, keys: [{ at: 2300, pose: 'kneel', expression: 'neutral', dur: 900 }] }),
          ],
          cues: [{ at: 0, vfx: [{ type: 'drips', at: 'kaelen.head', amount: 1.4 }, { type: 'drips', at: 'tala.head', amount: 1.4 }] }, { at: 400, sfx: 'cough', gain: 0.6 }, { at: 1600, sfx: 'drip', vfx: { type: 'drips', at: 'kaelen.head', amount: 1 } }, { at: 3000, sfx: 'drip', vfx: { type: 'drips', at: 'tala.head', amount: 1 } }],
        },
        // Fire can also do this.
        {
          duration: 6800, wet: { from: 1, to: 0.08, at: 1700, dur: 3800 }, wind: 0.0003, light: { rim: '#ff9a7a', side: 1, brightness: 1 }, ...lens('medium_two_shot', 810, { view: 112, sweep: [-4, 5] }),
          cast: [
            actor('kaelen', 620, { props: [...HEIR], pose: 'rest', expression: 'sad', turn: 0.4, keys: [{ at: 4600, look: 0.9, expression: 'neutral' }] }),
            actor('tala', 960, { pose: 'offer', expression: 'neutral', turn: -0.8, keys: [{ at: 1500, pose: 'channel', dur: 700 }, { at: 4200, expression: 'warm' }] }),
          ],
          line: say('a1e6_s02_tala_01', 'tala', 'open_sky', 'Dry humour, worn thin, offered like a blanket.', 'Huwag kang gagalaw. Apoy lang ito, hindi galit.', 'Hold still. It is only fire. It is not anger.', { as: ALYA, at: 600 }),
          cues: [{ at: 1700, sfx: ['steam', 'ignite'], gain: 0.5, vfx: [{ type: 'steam', at: 'kaelen.chest', dur: 3900, amount: 0.7 }, { type: 'steam', at: 'tala.chest', dur: 3900, amount: 0.6 }, { type: 'aura', at: 'tala.feet', dur: 3600, amount: 0.3, color: '255,90,80' }] }],
        },
        {
          duration: 6400, backdrop: { airship: true }, ambience: 'dawn', wind: 0.0004, ...lens('over_shoulder_left', 860, { view: 180, y: 360, zoom: 1.12, to: { zoom: 1.2 } }),
          cast: [shoulder('kaelen', 'left', { props: [...HEIR], silhouette: false, blur: 3 })],
          line: say('a1e4_s04_narrator_01', null, 'open_sky', 'The elder again. Plain words, a long silence after them.', 'Sumikat ang araw, gaya ng dati. Iyon ang pinakamalupit.', 'The sun rose, the same as always. That was the cruelest part.', { at: 900 }),
          cues: [{ at: 500, sfx: 'whoosh', gain: 0.3 }],
        },
        // On that deck, somebody has opened his hand to see what he is still holding.
        {
          duration: 5400, locationId: 'alapaap_golden_clouds', backdrop: { deck: true }, ambience: 'sky', grade: 'cold', wind: 0.0013, light: { rim: '#dfe9ff', side: 1, brightness: 0.96 },
          ...lens('extreme_closeup', 780, { view: 160, y: 300, zoom: 1.5, to: { y: 290, zoom: 1.72 } }),
          cast: [actor('soren', 780, { props: ['noChains', 'link'], pose: 'offer', expression: 'cold', turn: -0.4, look: -0.6, keys: [{ at: 1900, expression: 'sad' }, { at: 3700, expression: 'closed' }, { at: 4300, expression: 'cold', turn: 0.4, look: 0.5, dur: 500 }] })],
          cues: [{ at: 700, sfx: 'chain', gain: 0.5 }, { at: 2300, sfx: 'heartbeat', gain: 0.6 }, { at: 3700, sfx: 'click', gain: 0.5 }],
        },
        {
          duration: 7000, ambience: 'silence', ...lens('extreme_closeup', 800, { view: 70, y: 262, zoom: 2.05 }),
          cast: [actor('kaelen', 800, { expression: 'sad', turn: -0.3, look: -0.3, keys: [{ at: 700, expression: 'closed' }, { at: 4300, expression: 'shock', turn: 0, look: 0, dur: 300 }] })],
          line: say('a1e4_s04_kaelen_01', 'kaelen', 'whisper_mind', 'Searching a familiar room in the dark. The horror is quiet; do not cry.', 'Nakikita ko ang laso niya. Ang ilong niyang kumukunot. Pero ang tawa niya... bakit walang tunog?', 'I can see her ribbon. The way her nose wrinkles. But her laugh... why is there no sound?', { style: 'thought', at: 900 }),
          cues: [{ at: 4300, sfx: 'heartbeat', erosion: 400 }, { at: 5500, sfx: 'heartbeat' }],
        },
        {
          // Her laugh, remembered with the sound gone.
          duration: 4600, ambience: 'silence', locationId: 'black_cinder_forge', grade: 'sepia', ambient: ['embers'], light: { rim: '#ffd08a', side: 1, brightness: 1 }, ...lens('medium_two_shot', 800, { view: 50, y: 430, zoom: 1.5, to: { zoom: 1.68 } }),
          cast: [actor('lira', 800, { pose: 'laugh', expression: 'warm', turn: -0.3, keys: [{ at: 1200, pose: 'idle', dur: 500 }, { at: 1900, pose: 'laugh', dur: 400 }, { at: 3300, opacity: 0, dur: 1100 }] })],
          cues: [{ at: 0, flash: 'white' }, { at: 2700, erosion: 400 }, { at: 3300, vfx: { type: 'ashBurst', at: 'lira.chest', amount: 1.4 } }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'puntod-sa-tagaytay',
      title: { tl: 'Puntod sa Tagaytay', en: 'The Grave on the Ridge' },
      card: { tl: 'Panata', en: 'The Oath', baybayin: 'ᜉᜈᜆ' },
      backdrop: { id: 'bantay_bato_ridge_cairn', cairn: 8, hammer: true },
      ambience: 'dawn',
      ambient: ['motes'],
      light: { rim: '#ffdf9a', side: 1, brightness: 1.02 },
      beats: staged('bantay_bato_ridge_cairn', [
        {
          duration: 5600, backdrop: { cairn: 3, hammer: false }, wind: 0.0009, ...lens('wide_establishing', 800, { view: 0, y: 440, zoom: 1, to: { y: 460, zoom: 1.14 }, ease: 'inOut' }),
          cast: [actor('kaelen', 560, { props: [...HEIR], pose: 'tray', expression: 'sad', turn: 0.8, keys: [{ at: 700, x: 640, dur: 1300, move: 'walk' }, { at: 2100, pose: 'kneel', dur: 800 }] }), actor('tala', 1180, { props: ['chakram'], pose: 'rest', expression: 'sad', turn: -0.7 })],
          cues: [{ at: 900, sfx: 'step', gain: 0.5 }, { at: 1500, sfx: 'step', gain: 0.5 }, { at: 2800, sfx: 'click', vfx: { type: 'dust', at: [760, 840], amount: 0.3 } }],
        },
        {
          duration: 4200, backdrop: { cairn: 6, hammer: false }, wind: 0.0009, ...lens('high_angle_overlook', 740, { view: -50, y: 560, zoom: 1.6, to: { zoom: 1.74 } }),
          cast: [actor('kaelen', 610, { props: [...HEIR], pose: 'kneel', expression: 'closed', turn: 0.8, keys: [{ at: 1400, pose: 'offer', dur: 500 }, { at: 2200, pose: 'kneel', dur: 500 }] })],
          cues: [{ at: 700, sfx: 'click' }, { at: 2300, sfx: 'click', vfx: { type: 'dust', at: [780, 820], amount: 0.3 } }],
        },
        // The first hammer he was ever given. The head goes in last.
        {
          ...lens('over_shoulder_right', 780, { view: 6, y: 440, zoom: 1.24 }), wind: 0.001,
          cast: [actor('kaelen', 560, { props: [...HEIR], pose: 'kneel', expression: 'sad', turn: 0.7, look: 0.4 })],
          line: say('a1e6_s03_kaelen_01', 'kaelen', 'open_sky', 'To the stones, not to her. Each word set down like one more rock.', 'Hindi heneral ang inililibing ko rito. Panday siya. Ama ko siya.', 'It is not a general I am burying here. He was a smith. He was my father.', { at: 700 }),
          cues: [{ at: 200, sfx: 'anvil', gain: 0.35 }],
        },
        {
          ...lens('medium_two_shot', 800, { view: -24, sweep: [-4, 4] }), wind: 0.0009,
          cast: [
            actor('tala', 1060, { props: ['chakram'], expression: 'neutral', turn: -0.7 }),
            actor('kaelen', 540, { props: [...HEIR], pose: 'offer', expression: 'cold', turn: 0.7 }),
          ],
          line: say('a1e4_s04_kaelen_02', 'kaelen', 'open_sky', 'Emptied out. He asks because he needs one true thing.', 'Kilala mo ang singsing na ’to. Tama na ang pagtatago, Alya.', 'You know this ring. Enough hiding, Alya.'),
        },
        // The cloak has been a lie for two years. It weighs almost nothing.
        {
          duration: 7400, wind: 0.0013, ...lens('low_angle_hero', 900, { view: 20, sweep: [-12, 10], y: 390, zoom: 1.24, to: { y: 370, zoom: 1.42 }, ease: 'inOut' }),
          cast: [
            actor('tala', 900, { props: ['chakram'], pose: 'rest', expression: 'closed', turn: -0.4, keys: [{ at: 700, pose: 'reachUp', dur: 500 }, { at: 1500, opacity: 0, dur: 1 }] }),
            actor('tala', 900, { key: 'talaSolis', props: ['uncloaked', 'chakram'], pose: 'command', expression: 'cold', turn: 0, eyeGlow: '#ff3a48', opacity: 0, keys: [{ at: 1500, opacity: 1, dur: 1 }, { at: 1900, pose: 'loom', dur: 900 }] }),
          ],
          line: say('a1e4_s04_tala_02', 'tala', 'open_sky', 'Drop the disguise mid-breath. A title she has hated, finally used for something.', 'Hindi Alya ang pangalan ko. Ako si Tala Solis, Ikatlong Prinsesa ng Imperyo ng Araw.', 'My name is not Alya. I am Tala Solis, Third Princess of the Empire of the Sun.', { at: 500 }),
          cues: [{ at: 1300, sfx: 'whoosh' }, { at: 1500, sfx: 'kulintang', gain: 0.8, flash: 'ember', vfx: [{ type: 'ashBurst', at: 'tala.chest', amount: 1.2 }, { type: 'ring', at: 'tala.chest', amount: 1.3, color: '255,190,90' }, { type: 'gale', dur: 1600, amount: 0.8 }] }, { at: 2300, vfx: { type: 'flare', at: 'talaSolis.handB', dur: 1500, color: '255,214,120' } }],
        },
        {
          ...lens('over_shoulder_left', 760, { view: -70, y: 340, zoom: 1.36 }), wind: 0.0008,
          cast: [actor('kaelen', 700, { props: [...HEIR], pose: 'guard', expression: 'angry', turn: 0.7 }), shoulder('tala', 'right', { props: ['uncloaked'] })],
          line: say('a1e6_s03_kaelen_02', 'kaelen', 'open_sky', 'Not shouted. That is what makes it hard to stand in front of.', 'Imperyo mo ang sumunog sa bayan ko.', 'Your empire burned my town.', { at: 400 }),
          cues: [{ at: 300, sfx: 'heartbeat' }],
        },
        {
          ...lens('extreme_closeup', 940, { view: 34, y: 265, zoom: 1.95 }), wind: 0.0008,
          cast: [actor('tala', 940, { props: ['uncloaked'], expression: 'sad', turn: -0.6, keys: [{ at: 2300, expression: 'cold' }] })],
          line: say('a1e6_s03_tala_01', 'tala', 'open_sky', 'She does not look away. No defence, no tears.', 'Alam ko. Kaya hindi ako humihingi ng tawad. Humihingi ako ng pagkakataong itama iyon.', 'I know. So I do not ask you to forgive it. I ask for the chance to set it right.', { at: 300 }),
        },
        {
          ...lens('medium_two_shot', 800, { view: 160, sweep: [5, -5] }), wind: 0.001,
          cast: [
            actor('tala', 990, { props: ['uncloaked', 'chakram'], pose: 'offer', expression: 'angry', turn: -0.8 }),
            actor('kaelen', 600, { props: [...HEIR], pose: 'rest', expression: 'cold', turn: 0.7, keys: [{ at: 3300, expression: 'sad' }, { at: 5000, expression: 'neutral' }] }),
          ],
          line: say('a1e4_s04_tala_03', 'tala', 'open_sky', 'Shame turned into purpose. She has just chosen a side against her own blood.', 'Pamilya ko ang nagbenta ng Bakal-Patay na iyon. Tulungan mo akong patunayan, at ibabalik natin ang kapatid mo.', 'My own family sold that Null-Iron. Help me prove it, and we will bring your sister home.'),
        },
        {
          duration: 6200, insert: { id: 'blade-oath' },
          line: say('a1e4_s04_kaelen_03', 'kaelen', 'open_sky', 'An oath, spoken as a smith names a finished blade.', 'Sa bakal, at sa araw. Hindi ako titigil hangga\'t hindi ko muling naririnig ang tawa niya.', 'By steel, and by sun. I will not stop until I hear her laugh again.', { at: 1200 }),
          cues: [{ at: 830, sfx: ['toll', 'anvil'], flash: 'ember', shake: 0.4, hitStop: 90, vfx: [{ type: 'sparks', at: [800, 420], amount: 1.2 }, { type: 'shadowSparks', at: [800, 420], amount: 1.4 }] }],
        },
        {
          duration: 4200, wind: 0.0014, ...lens('worm_eye_cathedral', 800, { view: 4, sweep: [-14, 10], y: 420, zoom: 1.1, to: { zoom: 1.02 }, ease: 'inOut' }),
          cast: [
            actor('kaelen', 600, { props: ['brand', 'wristRibbon', 'baga'], pose: 'command', expression: 'cold', turn: 0.6 }),
            actor('tala', 1000, { props: ['uncloaked', 'chakram', 'chakramA'], pose: 'command', expression: 'cold', turn: -0.6 }),
          ],
          cues: [{ at: 0, sfx: 'gong', gain: 0.6, vfx: [{ type: 'sparks', at: [800, 330], amount: 1 }, { type: 'shadowSparks', at: [800, 330], amount: 1.2 }, { type: 'gale', dur: 3800, amount: 0.7 }] }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'duyan-ng-kaluluwa',
      title: { tl: 'Duyan ng Kaluluwa', en: 'The Soul-Cradle' },
      backdrop: { id: 'bantay_bato_ridge_cairn', cairn: 8, hammer: true },
      ambience: 'dawn',
      ambient: ['motes'],
      light: { rim: '#ff9a7a', side: 1, brightness: 0.98 },
      beats: staged('bantay_bato_ridge_cairn', [
        {
          duration: 3600, wind: 0.0006, ...lens('dutch_combat', 760, { view: -60, y: 400, zoom: 1.4, to: { zoom: 1.54 } }),
          cast: [actor('kaelen', 760, { props: ['brandLit', 'wristRibbon'], pose: 'channel', expression: 'pain', turn: 0.3, tremble: 3 })],
          cues: [{ at: 200, sfx: ['gravity', 'crackle'], tremor: { dur: 2800, power: 0.35 }, vfx: [{ type: 'shadowSparks', at: 'kaelen.handB', amount: 1.8 }, { type: 'aura', at: 'kaelen.feet', dur: 3200, amount: 0.8, color: '150,100,255' }, { type: 'rubble', at: [760, 830], amount: 0.8 }] }, { at: 1600, sfx: 'crackle', vfx: { type: 'shadowSparks', at: 'kaelen.handB', amount: 1.8 } }],
        },
        {
          ...lens('medium_two_shot', 800, { view: 30, sweep: [-4, 4], y: 500, zoom: 1.36 }), wind: 0.0005,
          cast: [
            actor('kaelen', 640, { props: ['brandLit', 'wristRibbon'], pose: 'kneel', expression: 'pain', turn: 0.8, tremble: 1.6 }),
            actor('tala', 940, { props: ['uncloaked'], pose: 'kneel', expression: 'neutral', turn: -0.8 }),
          ],
          line: say('a1e6_s04_tala_01', 'tala', 'open_sky', 'A teacher for the first time in her life. Slow; breathe with him between the sentences.', 'Huwag mong itulak palabas. Itiklop mo papasok, gaya ng bakal na isinusubo sa langis.', 'Do not push it out. Fold it inward, like steel tempered in oil.', { at: 500 }),
          cues: [{ at: 900, sfx: 'hum', gain: 0.5, vfx: { type: 'aura', at: 'tala.feet', dur: 4500, amount: 0.4, color: '255,80,70' } }],
        },
        {
          duration: 7400, ambience: 'silence', insert: { id: 'soul-cradle' },
          cues: [{ at: 300, sfx: 'crackle', gain: 0.6 }, { at: 1100, sfx: 'hum' }, { at: 2100, sfx: 'anvil', gain: 0.25 }, { at: 3300, sfx: 'anvil', gain: 0.25 }, { at: 4300, sfx: ['quench', 'glint'], gain: 0.5 }, { at: 5600, sfx: 'heartbeat', gain: 0.5 }],
        },
        {
          ...lens('extreme_closeup', 760, { view: 40, y: 300, zoom: 1.8 }), ambience: 'silence',
          cast: [actor('kaelen', 760, { props: ['brand', 'wristRibbon'], pose: 'rest', expression: 'closed', turn: 0.2, keys: [{ at: 1200, expression: 'neutral', turn: 0.4 }] })],
          line: say('a1e6_s04_kaelen_01', 'kaelen', 'open_sky', 'Wonder, at the volume of a held breath.', 'Tahimik. Ngayon lang ito tumahimik.', 'Quiet. It has never been quiet before.', { at: 1300 }),
          cues: [{ at: 600, sfx: 'bell', gain: 0.25 }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 5
    {
      id: 'tulay-at-daungan',
      title: { tl: 'Tulay ng Unang Korales', en: 'The Bridge of the First Coral' },
      card: { tl: 'Pasig-Ulap', en: 'The Sky-Port of Pasig-Ulap', baybayin: 'ᜉᜐᜒᜄ᜔ ᜂᜎᜉ᜔' },
      backdrop: { id: 'coral_bridge_and_pasig_ulap' },
      ambience: 'sky',
      ambient: ['motes'],
      light: { rim: '#fff0c8', side: -1, brightness: 1.04 },
      beats: staged('coral_bridge_and_pasig_ulap', [
        {
          duration: 7400, wind: 0.0008, ...lens('wide_establishing', 800, { view: 0, y: 330, zoom: 1.22, to: { y: 450, zoom: 1 }, ease: 'inOut' }),
          cast: [
            actor('tala', 900, { props: ['hood'], turn: 0.1, ...deep('wide_establishing', 0.62), keys: [{ at: 0, ...deep('wide_establishing', 0.42), x: 860, dur: 7200, ease: 'linear', move: 'walk' }] }),
            actor('kaelen', 740, { props: ['bagaBack', 'wristRibbon'], turn: -0.1, ...deep('wide_establishing', 0.62), keys: [{ at: 0, ...deep('wide_establishing', 0.42), x: 770, dur: 7200, ease: 'linear', move: 'walk' }] }),
          ],
          line: say('a1e6_s05_tala_01', 'tala', 'open_sky', 'A story from a nursery wall, now under her boots. Let the wonder in.', 'Ang Tulay ng Unang Korales. Sabi nila, dagat pa ang langit noong itayo ito.', 'The Bridge of the First Coral. They say the sky was still a sea when it was built.', { at: 1500 }),
          cues: [{ at: 300, sfx: 'kulintang', gain: 0.6 }, { at: 3600, sfx: 'whoosh', gain: 0.4 }],
        },
        {
          duration: 3800, wind: 0.0009, ...lens('low_angle_hero', 800, { view: -26, sweep: [-8, 8], y: 360, zoom: 1.1 }),
          cast: [
            actor('kaelen', 660, { props: ['bagaBack', 'wristRibbon'], expression: 'shock', turn: 0.3, look: 0.8 }),
            actor('tala', 960, { props: ['hood'], expression: 'warm', turn: -0.4 }),
          ],
          cues: [{ at: 600, sfx: 'splash', gain: 0.2 }, { at: 1500, sfx: 'bell', gain: 0.4 }],
        },
        {
          duration: 6800, backdrop: { docks: true }, wind: 0.0007, ...lens('wide_establishing', 800, { view: -10, y: 400, zoom: 1.12, to: { y: 450, zoom: 1 }, ease: 'inOut' }),
          cast: [
            actor('tala', 480, { props: ['hood'], turn: 0.6, ...deep('wide_establishing', 0.72), keys: [{ at: 0, x: 760, dur: 6600, ease: 'linear', move: 'walk' }] }),
            actor('kaelen', 330, { props: ['bagaBack', 'wristRibbon'], turn: 0.6, ...deep('wide_establishing', 0.72), keys: [{ at: 0, x: 610, dur: 6600, ease: 'linear', move: 'walk' }] }),
          ],
          line: say('a1e4_s05_narrator_01', null, 'open_sky', 'Lift. After so much stone, let there be wind in the voice.', 'Sa Pasig-Ulap, ang mga ilog ay dumadaloy pataas, at ang mga barko ay may pakpak.', 'In Pasig-Ulap the rivers run upward, and the ships have wings.', { at: 700 }),
          cues: [{ at: 300, sfx: ['whoosh', 'crowd'], gain: 0.4 }, { at: 1800, sfx: 'bell', gain: 0.5 }],
        },
        {
          backdrop: { docks: true }, wind: 0.0009, ...lens('medium_two_shot', 700, { view: 34, sweep: [-4, 4] }),
          cast: [
            actor('tala', 850, { props: ['hood'], expression: 'neutral', turn: -0.6 }),
            actor('kaelen', 540, { props: ['bagaBack', 'brand', 'ribbon'], pose: 'offer', expression: 'sad', turn: 0.5, look: -0.5 }),
          ],
          line: say('a1e4_s05_tala_01', 'tala', 'open_sky', 'Low, practical, kinder than she means to sound.', 'Itali mo sa hawakan ng espada mo. Para hindi mo malimutan kung para saan ito.', 'Tie it to the hilt of your blade. So you won\'t forget what it is for.'),
        },
        // He has been up there since before they arrived.
        {
          duration: 6600, backdrop: { docks: true }, wind: 0.0011, ...lens('low_angle_hero', 1200, { view: 0, y: 290, zoom: 1.3, to: { y: 260, zoom: 1.46 }, ease: 'inOut' }),
          cast: [actor('zephyr', 1330, { pose: 'lounge', expression: 'closed', turn: -0.4, y: 442, scale: 0.8, keys: [{ at: 1700, expression: 'smirk', turn: -0.7 }] })],
          line: say('a1e4_s05_zephyr_01', 'zephyr', 'open_sky', 'Lazy, musical, one eye open. He has noticed everything.', 'Isang prinsesang nakatalukbong, at isang batang amoy-eklipse. Hay, akala ko pa naman tahimik ang biyaheng ’to.', 'A princess in a hood, and a boy who smells of eclipse. Ah, and here I hoped for a quiet trip.', { at: 1500 }),
          cues: [{ at: 300, sfx: 'whoosh', gain: 0.4 }, { at: 1600, sfx: 'glint', gain: 0.4 }],
        },
        {
          duration: 2600, backdrop: { docks: true }, ...lens('extreme_closeup', 700, { view: 20, y: 330, zoom: 1.55, to: { zoom: 1.7 } }),
          cast: [actor('kaelen', 700, { props: ['bagaBack', 'wristRibbon'], expression: 'cold', turn: 0.5, look: 0.9 })],
          cues: [{ at: 500, sfx: 'hum', gain: 0.5, vfx: { type: 'shadowSparks', at: [660, 300], amount: 0.5 } }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 6
    {
      id: 'ang-arkitekto',
      title: { tl: 'Ang Arkitekto', en: 'The Architect' },
      backdrop: { id: 'architect_under_roots_tease', engine: 0.5 },
      ambience: 'undercloud',
      light: { rim: '#c8a24a', side: 1, brightness: 0.82 },
      beats: staged('architect_under_roots_tease', [
        {
          duration: 6600, ...lens('wide_establishing', 800, { y: 360, zoom: 1.35, to: { y: 440, zoom: 1.03 }, ease: 'inOut' }),
          cast: [actor('arkitekto', 800, { silhouette: true, scale: 0.72, y: 850, pose: 'throne', eyeGlow: '#cfa8ff' })],
          line: say('a1e4_s06_arkitekto_01', 'arkitekto', 'cavern', 'Dry as paper, infinitely patient. Counting, not speaking.', 'Isa. Dalawa. Tatlo. Apat. Lima. Limang daang taon akong nagbilang hanggang lima.', 'One. Two. Three. Four. Five. For five hundred years I have counted only to five.', { at: 1000 }),
          cues: [{ at: 300, sfx: 'rumble', gain: 0.4 }, { at: 5200, sfx: 'heartbeat', gain: 0.6 }],
        },
        {
          duration: 5000, backdrop: { orbAt: 1200 }, ...lens('low_angle_hero', 1180, { y: 400, zoom: 1.24, to: { x: 1260, y: 380, zoom: 1.42 }, ease: 'inOut' }),
          cast: [actor('arkitekto', 1000, { pose: 'reach', turn: 0.7, scale: 0.78, y: 880, silhouette: true, eyeGlow: '#cfa8ff', keys: [{ at: 1300, expression: 'shock' }] })],
          cues: [{ at: 1200, sfx: ['gong', 'flare'], flash: 'ember', hitStop: 150, shake: 0.4 }, { at: 2300, sfx: 'choir', gain: 0.4 }],
        },
        {
          duration: 5800, backdrop: { orbAt: -9999 }, light: { rim: '#ffcf5a', side: 1, brightness: 0.95 }, ...lens('extreme_closeup', 800, { y: 300, zoom: 1.5, to: { y: 230, zoom: 1.9 }, ease: 'inOut' }),
          cast: [actor('arkitekto', 800, { pose: 'channel', turn: 0, y: 900 })],
          line: say('a1e4_s06_arkitekto_02', 'arkitekto', 'cavern', 'The first pleasure he has felt in centuries. Barely above a whisper.', 'Anim. Maligayang pagbabalik, kapatid.', 'Six. Welcome back, sibling of mine.', { at: 1200 }),
          cues: [{ at: 4300, sfx: 'heartbeat' }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 7
    {
      id: 'kuta-ng-alapaap',
      title: { tl: 'Ang Kuta ng Alapaap', en: 'The Citadel of Alapaap' },
      backdrop: { id: 'alapaap_golden_clouds' },
      ambience: 'sky',
      ambient: ['motes'],
      grade: 'gold',
      light: { rim: '#ffe0a0', side: -1, brightness: 1.02 },
      beats: staged('alapaap_golden_clouds', [
        {
          duration: 5400, backdrop: { deck: true, approach: [0.1, 0.1] }, wind: 0.0014, ...lens('medium_two_shot', 780, { view: -18, y: 380, zoom: 1.36 }),
          cast: [
            actor('tala', 930, { props: ['uncloaked'], expression: 'cold', turn: -0.2, look: 0 }),
            actor('kaelen', 620, { props: ['bagaBack', 'brand', 'wristRibbon'], expression: 'neutral', turn: 0.2, look: 0, keys: [{ at: 1500, expression: 'shock' }] }),
          ],
          line: say('a1e4_s07_kaelen_01', 'kaelen', 'whisper_mind', 'His father\'s last words, turned over in the mind like a stone.', 'Huwag magtiwala sa mga ulap.', 'Do not trust the clouds.', { style: 'thought', at: 1900 }),
          cues: [{ at: 300, sfx: 'gale', gain: 0.4 }],
        },
        {
          duration: 11000, backdrop: { approach: [0, 1] }, ...lens('wide_establishing', 800, { y: 600, zoom: 1.4, to: { y: 400, zoom: 1 }, ease: 'inOut', sweep: [-5, 4] }),
          line: say('a1e4_s07_narrator_01', null, 'open_sky', 'Grandeur with a splinter in it. Smile, and let us distrust the smile.', 'At doon, sa ibabaw ng gintong mga ulap, naghihintay ang pinakamagandang bilangguan sa mundo: ang Kuta ng Alapaap.', 'And there, above the golden clouds, waited the most beautiful prison in the world: the Citadel of Alapaap.', { at: 2600 }),
          cues: [{ at: 300, sfx: 'choir', gain: 0.8 }, { at: 2200, sfx: 'kulintang' }, { at: 5200, sfx: 'gong', gain: 0.6 }],
        },
      ]),
    },
  ],
};
