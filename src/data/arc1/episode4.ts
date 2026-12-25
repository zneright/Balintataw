import type { Beat, Episode } from '../../types/episode';
import { kinetic } from '../combat';
import { actor, deep, lens, say, shoulder, staged } from '../shots';
import { breach, catchAndBreak, overwhelmed, rivalDuel, slamOf } from './fights/soren';
import { isangKendi, sandalingPahinga } from './more';

const GOLD = '#ffcf6a';
const MOON = '#b9a8ff';
const ALYA = { as: { tl: '"Alya"', en: '"Alya"' } };
const AWAKE = { props: ['bagaEclipse', 'brand', 'halo'] as ('bagaEclipse' | 'brand' | 'halo')[], eyeGlow: '#ffcf5a' };
const RUNES = { runeSteps: true, runes: 0.3 } as const satisfies Beat['backdrop'];

export const episode4: Episode = {
  id: 'arc1-ep4',
  number: 4,
  title: { tl: 'Ang Dambana ng Anim na Korona', en: 'The Shrine of Six Crowns' },
  synopsis: {
    tl: 'Anim ang mga Haring-Langit, hindi lima. At ang ikaanim ay may hawak na talim na kilalang-kilala ni Kaelen.',
    en: 'There were six Sovereigns, not five. And the sixth holds a blade that Kaelen knows by heart.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 5', en: 'To be continued in Episode 5:' }, tl: 'Ang Heneral ng Patay na Pandayan', en: 'The General of the Dead Forge', baybayin: 'ᜑᜒᜈᜒᜇᜎ᜔' },
  scenes: [
    sandalingPahinga,
    // ------------------------------------------------------------------ 1
    {
      id: 'ang-binurang-mukha',
      title: { tl: 'Ang Binurang Mukha', en: 'The Erased Face' },
      card: { tl: 'Ang Binurang Mukha', en: 'The Erased Face', baybayin: 'ᜋᜓᜃ' },
      backdrop: { id: 'eclipse_shrine_hall', runes: 0.12 },
      ambience: 'shrine',
      ambient: ['motes'],
      light: { rim: GOLD, side: 1, brightness: 0.84 },
      beats: staged('eclipse_shrine_hall', [
        {
          duration: 8200, backdrop: { runeSteps: true },
          ...lens('worm_eye_cathedral', 800, { sweep: [-34, 10], y: 240, zoom: 1.06, to: { y: 390, zoom: 1 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1010, { props: ['flame'], expression: 'shock', turn: -0.2, ...deep('worm_eye_cathedral', 0.66) }),
            actor('kaelen', 800, { props: ['bagaBack'], expression: 'neutral', turn: 0, ...deep('worm_eye_cathedral', 0.66) }),
            actor('lira', 650, { expression: 'shock', turn: 0.2, ...deep('worm_eye_cathedral', 0.66) }),
          ],
          line: say('a1e3_s01_lira_01', 'lira', 'cavern', 'Whispering because the room seems to be listening.', 'Walang hangin dito sa loob... pati ang alikabok, hindi gumagalaw.', 'There is no wind in here... and even the dust does not move.', { at: 2600 }),
          cues: [{ at: 300, sfx: 'gong', gain: 0.5 }, { at: 1700, sfx: 'drip' }, { at: 5200, sfx: 'drip' }],
        },
        {
          // Violet, then gold, under one pair of boots.
          duration: 5400, backdrop: RUNES, ambience: 'silence',
          ...lens('extreme_closeup', 520, { y: 742, zoom: 1.7, to: { x: 1010, zoom: 1.62 }, ease: 'inOut' }),
          cast: [
            actor('tala', 250, { pose: 'walk_stride', turn: 0.7, y: 838, scale: 0.95, keys: [{ at: 300, x: 640, dur: 4200, ease: 'linear', move: 'walk' }] }),
            actor('kaelen', 440, { props: ['bagaBack'], pose: 'walk_stride', turn: 0.7, keys: [{ at: 300, x: 1080, dur: 4200, ease: 'linear', move: 'walk' }, { at: 4500, pose: 'idle_breathe', dur: 400 }] }),
          ],
          cues: [600, 1450, 2300, 3150, 4000].map((at) => ({ at, sfx: ['step' as const, 'glint' as const], gain: 0.7 })),
        },
        {
          backdrop: { runes: 0.55, runeSteps: true }, ...lens('high_angle_overlook', 800, { sweep: [-14, 6], y: 470, zoom: 1.16 }),
          cast: [
            actor('tala', 1020, { expression: 'cold', turn: -0.8, look: -0.6 }),
            actor('kaelen', 600, { props: ['bagaBack'], expression: 'neutral', turn: 0.4, keys: [{ at: 1200, x: 650, dur: 700, move: 'walk' }] }),
          ],
          line: say('a1e3_s01_tala_01', 'tala', 'cavern', 'Testing a fear aloud. Slow on the last words.', 'Tingnan mo ang sahig, panday. Kapag ako ang humahakbang, hindi umiilaw ang mga ukit... sa iyo lang sumasagot ang dambanang ito.', 'Look at the floor, smith. The carvings do not light when I step on them... this shrine answers only to you.', {}),
        },
        {
          backdrop: { runes: 0.55, runeSteps: true }, ...lens('medium_two_shot', 800, { view: 14, sweep: [-5, 5], y: 430, zoom: 1.14 }),
          cast: [actor('kaelen', 640, { props: ['baga'], pose: 'offer', expression: 'neutral', turn: 0.5, keys: [{ at: 2600, turn: 0.8, dur: 400 }] }), actor('tala', 1000, { pose: 'crossed', expression: 'cold', turn: -0.7 })],
          line: say('a1e4_s01_kaelen_02', 'kaelen', 'cavern', 'Honest, and uneasy with it. The blade is humming.', 'Hindi ko rin alam kung bakit, Alya. Baka dahil sa espada ko. Dito sa minahang ito galing ang bakal niya.', 'I don\'t know why either, Alya. Maybe it is my sword\'s steel, dug from the mine above.', { at: 400 }),
          cues: [{ at: 200, sfx: 'hum', gain: 0.6, vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 5600, amount: 0.5 } }],
        },
        {
          backdrop: { runes: 0.55 }, ...lens('extreme_closeup', 760, { view: -16, y: 420, zoom: 1.5 }),
          cast: [actor('lira', 760, { pose: 'point', expression: 'shock', turn: 0.6, look: 0.6 })],
          line: say('a1e4_s01_lira_02', 'lira', 'cavern', 'Calling back to them, all wonder.', 'Kuya! Binibining Alya! Tingnan ninyo ang pader sa dulo. May nakaukit na kuwento ng mga unang hari!', 'Brother! Miss Alya! Look at the wall at the end. The story of the first kings is carved on it!', { at: 400 }),
        },
        {
          duration: 8600, backdrop: { runes: 0.55 }, ...lens('wide_establishing', 420, { y: 400, zoom: 1.2, to: { x: 1130, y: 400, zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            actor('tala', 760, { props: ['flame'], pose: 'walk_stride', expression: 'cold', turn: 0.6, look: 0.2, ...deep('wide_establishing', 0.62), keys: [{ at: 0, x: 1080, dur: 6200, ease: 'linear', move: 'walk' }, { at: 6200, pose: 'idle_breathe', expression: 'shock', dur: 400 }] }),
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'walk_stride', turn: 0.6, ...deep('wide_establishing', 0.62), keys: [{ at: 0, x: 960, dur: 6200, ease: 'linear', move: 'walk' }, { at: 6200, pose: 'idle_breathe', dur: 400 }] }),
          ],
          line: say('a1e3_s01_tala_02', 'tala', 'cavern', 'Reading as she walks, a finger along the stone.', 'Sulat ito ng Unang Panahon... marunong akong bumasa nito.', 'Ancient writing of the First Age... I know how to read this.', { ...ALYA, at: 700 }),
          cues: [{ at: 200, sfx: 'hum', gain: 0.6 }, { at: 6300, sfx: 'gong' }],
        },
        {
          // Blade against painted blade: the same notch, the same curve.
          duration: 9300, backdrop: { runes: 0.7 }, ...lens('over_shoulder_left', 1240, { y: 330, zoom: 1.24, to: { x: 1280, zoom: 1.4 } }),
          cast: [actor('kaelen', 1010, { props: ['baga'], pose: 'offer', expression: 'shock', turn: 0.8, look: 0.5, keys: [{ at: 700, pose: 'parryR', dur: 1200 }] })],
          line: say('a1e4_s01_lira_01', 'lira', 'cavern', 'She has seen it before anyone. Very quiet.', 'Kuya... ang espadang hawak ng ikaanim na hari sa pader... eksaktong kapareho ng espadang pinanday ninyo ni Tandang Daki!', 'Brother... the sword the sixth king holds on the wall... it is exactly the same as the one you forged with Old Daki!', { at: 600 }),
          cues: [{ at: 0, sfx: 'heartbeat' }, { at: 1500, sfx: 'hum', vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 3600, amount: 0.5 } }, { at: 2600, sfx: 'heartbeat' }],
        },
        {
          duration: 11800, insert: { id: 'mural', sixth: true },
          line: say('a1e4_s01_tala_01', 'tala', 'cavern', 'Reading aloud, slowly. By the end it sounds like a prayer.', 'Ang nakasulat dito... "Sa anim na haligi nakatindig ang langit; lima sa liwanag ng araw, at isa sa katahimikan ng gabi, para bantayan ang puso ng Bakunawa."', 'It is written here... "On six pillars stands the sky; five in the light of day, and one in the silence of night, to guard the heart of the Bakunawa."', { ...ALYA, at: 500 }),
          cues: [{ at: 0, sfx: 'choir', gain: 0.4 }, { at: 4200, sfx: 'glint', gain: 0.5 }, { at: 7600, sfx: 'gong', gain: 0.6 }],
        },
        {
          duration: 10400, insert: { id: 'mural', sixth: true },
          line: say('a1e3_s01_tala_03', 'tala', 'cavern', 'A schoolroom lesson falling apart under her.', 'Imposible... kasinungalingan ito! Itinuturo sa lahat ng aklat sa Palasyo at sa Alapaap na lima lang ang Unang Hari na binasbasan ni Bathala-Ulan!', 'Impossible... this is a lie! Every book in the Palace and in Alapaap teaches that Bathala-Ulan blessed only five First Kings!', {}),
          cues: [{ at: 1500, sfx: 'crackle', gain: 0.5 }, { at: 3200, sfx: 'drip' }],
        },
        {
          backdrop: { runes: 0.55 }, ...lens('medium_two_shot', 730, { view: 40, y: 440, sweep: [6, -4] }),
          cast: [
            actor('lira', 580, { expression: 'sad', turn: 0.7 }),
            actor('kaelen', 800, { props: ['bagaBack'], expression: 'sad', turn: 0.1, look: 0.4 }),
          ],
          line: say('a1e4_s01_kaelen_01', 'kaelen', 'cavern', 'Thinking it through, and not liking where it goes.', 'Kung ganoon, hindi lang basta minahan ang Bantay-Bato... nakatayo ang bayan natin sa ibabaw ng binurang ikaanim na kaharian.', 'Then Bantay-Bato is not just a mine... our town stands on top of the sixth kingdom they erased.', {}),
          cues: [{ at: 2600, sfx: 'glint', gain: 0.5 }],
        },
        {
          backdrop: { runes: 0.6 }, ...lens('extreme_closeup', 800, { view: 60, y: 370, zoom: 1.6 }),
          cast: [actor('kaelen', 800, { props: ['bagaBack'], pose: 'reachUp', expression: 'cold', turn: 0.4 })],
          line: say('a1e4_s01_kaelen_03', 'kaelen', 'cavern', 'A craftsman reading damage with his fingertips.', 'Tingnan mo kung paano binura ang pangalan niya, Alya. Hindi ito nasira ng panahon. Sinadya itong tunawin ng apoy at hiwain ng tubig.', 'Look at the marks where his name was erased, Alya. Time did not do this. It was melted by fire and cut by water, on purpose.', { at: 400 }),
          cues: [{ at: 800, sfx: 'crackle', gain: 0.4 }, { at: 5200, sfx: 'drip' }],
        },
        {
          // Trust, tested at the length of a sun-blade.
          backdrop: { runes: 0.6 }, ...lens('dutch_combat', 820, { view: 90, sweep: [-12, 6], y: 400, zoom: 1.22, rot: -8, to: { zoom: 1.32, rot: -3 } }),
          cast: [
            actor('kaelen', 610, { props: ['bagaBack'], pose: 'recoil', expression: 'shock', turn: 0.8 }),
            actor('tala', 1040, { props: ['chakram', 'chakramA'], pose: 'coil_anticipation', expression: 'cold', turn: -0.8, tremble: 0.8, keys: [{ at: 260, pose: 'thrustL', dur: 130, ease: 'snap' }] }),
          ],
          line: say('a1e3_s01_tala_10', 'tala', 'cavern', 'A blade out before the thought is finished. She is frightened, so she is loud.', 'Sino ka ba talaga, Kaelen?! Alam mo ang lihim na anyo ng Bantay-Araw, hawak mo ang sandata ng Ikaanim na Hari, at sumasagot sa iyo ang dambanang ito!', 'Who are you really, Kaelen?! You know the secret form of the Sun-Guard, you hold the weapon of the Sixth King, and this shrine answers to you!', { ...ALYA, at: 700 }),
          cues: [{ at: 300, sfx: ['slash', 'ignite'], shake: 'light', vfx: [{ type: 'trail', at: 'tala.hand', style: 'crimson', dur: 300 }, { type: 'fire', at: 'tala.hand', dur: 5200, amount: 0.7 }] }],
        },
        {
          backdrop: { runes: 0.6 }, ...lens('low_angle_hero', 800, { view: 100, sweep: [4, -6], y: 425, zoom: 1.2 }),
          cast: [
            actor('kaelen', 560, { props: ['bagaBack'], pose: 'reach', expression: 'shock', turn: 0.8 }),
            actor('tala', 1080, { props: ['chakram', 'chakramA'], pose: 'thrustL', expression: 'shock', turn: -0.8 }),
            actor('lira', 660, { pose: 'step', expression: 'cold', turn: 0.8, keys: [{ at: 150, x: 800, dur: 460, move: 'walk' }, { at: 600, pose: 'sing', dur: 300 }] }),
          ],
          line: say('a1e3_s01_lira_10', 'lira', 'cavern', 'A small girl in front of a burning blade. Her voice does not shake at all.', 'Huwag po ninyong sasaktan ang Kuya ko, Binibining Alya! Wala siyang ginagawang masama. Iniligtas pa niya ang buhay ninyo kanina!', 'Please don\'t hurt my brother, Miss Alya! He has done nothing wrong. He even saved your life!', { at: 900 }),
          cues: [{ at: 300, sfx: 'step' }, { at: 500, sfx: 'step' }, { at: 3200, sfx: 'heartbeat' }],
        },
        {
          backdrop: { runes: 0.6 }, ...lens('over_shoulder_right', 640, { view: 84, sweep: [-4, 4] }),
          cast: [actor('kaelen', 640, { props: ['bagaBack'], pose: 'touch', reach: 'lira.shoulder', expression: 'cold', turn: 0.7 }), actor('lira', 800, { pose: 'rest', expression: 'sad', turn: 0.7 }), shoulder('tala', 'right')],
          line: say('a1e4_s01_kaelen_04', 'kaelen', 'cavern', 'Calm, a hand on his sister\'s shoulder. No anger in it at all.', 'Ibaba mo ang talim mo, Alya. Kung alam ko ang sagot, hindi ko sana naiwan sa panganib ang ama namin sa itaas.', 'Lower your blade, Alya. If I knew the answer, our father would not have been left in danger up there.', { at: 400 }),
        },
        {
          backdrop: { runes: 0.5 }, ...lens('extreme_closeup', 1040, { view: 130, y: 290, zoom: 2 }),
          cast: [actor('tala', 1040, { props: ['chakram'], expression: 'sad', turn: -0.7, keys: [{ at: 1500, expression: 'closed' }, { at: 2300, expression: 'neutral' }] })],
          line: say('a1e3_s01_tala_11', 'tala', 'cavern', 'The fire goes out first. Rueful, honest.', '...Tama ka. Kung kalaban kita, hinayaan mo na sana akong mahulog kanina. Patawad.', '...You are right. If you were an enemy of the Empire, you would have let me fall into the chasm. Forgive me.', { ...ALYA, at: 700 }),
          cues: [{ at: 200, sfx: 'quench', gain: 0.4 }],
        },
        {
          backdrop: { runes: 0.5 }, ...lens('medium_two_shot', 800, { view: 158, sweep: [-6, 4] }),
          cast: [
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'neutral', turn: 0.7, keys: [{ at: 1200, expression: 'warm' }] }),
            actor('lira', 800, { pose: 'idle_breathe', expression: 'warm', turn: -0.4 }),
            actor('tala', 980, { props: ['chakram'], pose: 'idle_breathe', expression: 'neutral', turn: -0.7 }),
          ],
          line: say('a1e3_s01_kaelen_10', 'kaelen', 'cavern', 'A pulse of violet light rolls over them. He turns toward it.', 'Doon sa loob galing ang lindol... at doon din ang lagusan palabas ng bundok.', 'The source of the quake is in there... and the way out to the far side of the mountain.', {}),
        },
      ]),
    },
    isangKendi,
    // ------------------------------------------------------------------ 2
    {
      id: 'ang-bitak-ni-soren',
      title: { tl: 'Ang Bitak ni Soren', en: 'Soren\'s Fracture' },
      card: { tl: 'Ang Batong Umiiyak', en: 'The Weeping Stone', baybayin: 'ᜊᜆᜓ' },
      backdrop: { id: 'eclipse_altar_sanctum', runes: 0.4 },
      ambience: 'dread',
      ambient: ['motes'],
      light: { rim: MOON, side: 1, brightness: 0.92 },
      beats: staged('eclipse_altar_sanctum', [
        {
          duration: 10500, ambience: 'shrine', ...lens('wide_establishing', 800, { sweep: [-60, 0], y: 340, zoom: 1.1, to: { y: 440, zoom: 1 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1010, { props: ['chakram'], pose: 'idle_breathe', expression: 'shock', turn: -0.3, scale: 0.8, y: 850 }),
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'idle_breathe', turn: 0.3, scale: 0.8, y: 850 }),
            actor('lira', 760, { pose: 'idle_breathe', expression: 'shock', turn: 0.2, scale: 0.8, y: 850, keys: [{ at: 2600, pose: 'walk_stride', x: 830, dur: 1600, move: 'walk' }, { at: 4200, pose: 'reach', dur: 900 }] }),
          ],
          line: say('a1e3_s02_lira_10', 'lira', 'cavern', 'Head tilted, tears on her face she has not noticed.', 'Umiiyak siya, Kuya... sabi ng boses sa bato, apat na raang taon na siyang naghihintay sa dilim...', 'It is crying, Brother... the voice in the stone says it has been waiting in the dark for four hundred years...', { at: 2900 }),
          cues: [{ at: 300, sfx: 'choir', gain: 0.35 }, { at: 1600, sfx: 'hum', gain: 0.7 }, { at: 4300, sfx: 'glint', vfx: { type: 'ring', at: 'lira.handB', amount: 0.6, color: '222,236,255' } }],
        },
        {
          ...lens('extreme_closeup', 1010, { view: 20, y: 360, zoom: 1.6 }), ambience: 'shrine',
          cast: [actor('tala', 1010, { props: ['chakram'], pose: 'idle_breathe', expression: 'shock', turn: -0.4, look: -0.5 })],
          line: say('a1e4_s02_tala_01', 'tala', 'cavern', 'Awe, spoken low.', 'Isang Veritas Shard! Nakita ko na ang Bato ng Apoy sa korona ng ama ko... pero ang isang ito ay gawa sa purong eklipse!', 'A Veritas Shard! I have seen the Stone of Fire in my father\'s crown... but this one is made of pure eclipse!', { ...ALYA, at: 400 }),
          cues: [{ at: 300, sfx: 'glint', gain: 0.5 }],
        },
        {
          ...lens('extreme_closeup', 640, { view: -20, y: 400, zoom: 1.5, to: { zoom: 1.8 } }), ambience: 'silence',
          cast: [actor('kaelen', 640, { props: ['bagaBack'], pose: 'clutch', expression: 'pain', turn: 0.3, tremble: 1.6 })],
          line: say('a1e4_s02_kaelen_01', 'kaelen', 'whisper_mind', 'Airless.', 'Hindi ako makahinga... parang hinihila ng batong iyan ang lahat ng dugo sa katawan ko!', 'I can\'t breathe... it is as if that stone is pulling all the blood in my body!', { style: 'thought', at: 500 }),
          cues: [{ at: 0, sfx: 'heartbeat' }, { at: 900, sfx: 'heartbeat', vfx: { type: 'aura', at: 'kaelen.chest', dur: 5000, amount: 0.5, color: '138,110,255' } }, { at: 1800, sfx: 'heartbeat' }, { at: 2700, sfx: 'heartbeat' }],
        },
        {
          ...lens('medium_two_shot', 760, { view: 6, sweep: [6, -6], y: 440, zoom: 1.12 }),
          cast: [
            actor('kaelen', 560, { props: ['bagaBack'], pose: 'reach', expression: 'shock', turn: 0.8 }), actor('lira', 860, { pose: 'reach', expression: 'closed', turn: 0.6 }),
            actor('tala', 1120, { props: ['chakram'], pose: 'idle_breathe', expression: 'shock', turn: -0.7 }),
          ],
          line: say('a1e4_s02_kaelen_02', 'kaelen', 'cavern', 'Fear for her, sharp.', 'Lira, huwag kang lalapit sa dambana! Delikado ang kapangyarihang iyan!', 'Lira, don\'t go near the altar! That power is dangerous!', { at: 300 }),
          cues: [{ at: 4800, sfx: 'chain', gain: 0.7 }],
        },
        kinetic({
          duration: 2300, ...lens('high_angle_overlook', 800, { view: 14, sweep: [14, -10], y: 440, zoom: 1.04, to: { zoom: 1.16 } }),
          cast: [
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'guard', expression: 'shock', turn: 0.6, keys: [{ at: 620, pose: 'evadeL', x: 540, dur: 240, ease: 'out' }] }),
            actor('lira', 800, { pose: 'recoil', expression: 'shock', turn: -0.5, keys: [{ at: 500, x: 700, pose: 'crouch', dur: 260 }] }),
            actor('tala', 1030, { props: ['chakram'], pose: 'guard', expression: 'angry', turn: -0.6, keys: [{ at: 960, pose: 'evadeR', x: 1130, dur: 240, ease: 'out' }] }),
          ],
          cues: [{ at: 0, sfx: 'rumble' }, ...slamOf(840, 420), ...slamOf(1010, 820), ...slamOf(420, 1160), ...slamOf(1290, 1400)],
        }),
        {
          duration: 4300, ...lens('low_angle_hero', 900, { view: 30, sweep: [-12, 8], y: 300, zoom: 1.12, to: { y: 420, zoom: 1.2 }, dur: 1500, ease: 'snap' }),
          cast: [
            actor('hound', 1310, { pose: 'freefall', ...deep('low_angle_hero', 0.84), keys: [{ at: 0, dur: 1120, leap: 1 }, { at: 1120, pose: 'loom', dur: 300 }] }),
            actor('hound', 560, { key: 'houndB', pose: 'loom', turn: 0.6, ...deep('low_angle_hero', 0.84) }),
            actor('soren', 930, { props: ['chains'], y: -120, pose: 'freefall', expression: 'cold', turn: -0.6, keys: [{ at: 300, y: 850, dur: 600, ease: 'linear' }, { at: 900, pose: 'crouch', dur: 60 }, { at: 1900, pose: 'loom', dur: 700 }] }),
          ],
          cues: [
            { at: 60, sfx: ['whoosh', 'chain'], shake: 0.4 },
            { at: 900, sfx: ['bigHit', 'chain'], shake: 'heavy', kick: { angle: 90, power: 0.8 }, vfx: [{ type: 'dust', at: [930, 850], amount: 1.8 }, { type: 'kickup', at: [930, 850], amount: 2.4 }, { type: 'ring', at: [930, 840], amount: 1.2, color: '190,212,255' }], scar: { type: 'crater', at: [930, 0], size: 1.1 } },
            { at: 2100, sfx: 'chain', gain: 0.6 },
          ],
        },
        {
          ...lens('over_shoulder_left', 960, { view: 44 }),
          cast: [actor('soren', 980, { props: ['chains'], expression: 'cold', turn: -0.7 }), shoulder('kaelen', 'left', { props: ['bagaBack'] })],
          line: say('a1e3_s02_soren_01', 'soren', 'cavern', 'Tired, official. He truly hoped they would be gone.', 'Tapos na ang pagtakbo ninyo. Napapaligiran na ng Orden ang buong dambana.', 'Your running is over. The Order has surrounded the whole shrine.', {}),
        },
        {
          ...lens('low_angle_hero', 930, { view: 30, sweep: [-6, 6], y: 400, zoom: 1.3 }),
          cast: [actor('soren', 930, { props: ['chains'], pose: 'idle_breathe', expression: 'cold', turn: -0.6, look: -0.4, keys: [{ at: 4200, pose: 'point', dur: 700 }] })],
          line: say('a1e4_s02_soren_01', 'soren', 'cavern', 'Looking past them all at the stone, then at the little girl.', 'Buhay pa ang ikaanim na bato ng Karimlan. At ang batang babae sa likod mo... siya ang gumising sa dambanang ito.', 'The sixth stone of Karimlan still lives. And the girl behind you... she is the one who woke this shrine.', { at: 400 }),
        },
        {
          ...lens('medium_two_shot', 740, { view: 10, sweep: [-5, 5], y: 430, zoom: 1.16 }),
          cast: [
            actor('lira', 520, { pose: 'grab', expression: 'shock', turn: 0.7 }), actor('kaelen', 680, { props: ['baga'], pose: 'guard', expression: 'angry', turn: 0.8 }),
            actor('tala', 980, { props: ['chakram', 'chakramA'], pose: 'guard', expression: 'angry', turn: 0.8 }),
          ],
          line: say('a1e4_s02_kaelen_03', 'kaelen', 'cavern', 'Squarely in front of her.', 'Nagkakamali ka, Soren! Walang kinalaman si Lira sa batong iyan! Isa lang siyang manggagamot sa bayan!', 'You are wrong, Soren! Lira has nothing to do with that stone! She is only the town\'s healer!', { at: 300 }),
        },
        {
          ...lens('extreme_closeup', 930, { view: 26, y: 300, zoom: 1.7 }),
          cast: [actor('soren', 930, { props: ['chains'], pose: 'idle_breathe', expression: 'cold', turn: -0.6 })],
          line: say('a1e4_s02_soren_02', 'soren', 'cavern', 'Reciting. He thinks it is an offer of kindness.', 'Hindi nagkakamali ang Bato-Tuklas ng Orden. Isuko mo ang bata nang maayos, at bibilisan ko ang kamatayan ninyo.', 'The Order\'s Seeker-Stone does not make mistakes. Give up the child in peace, and I will grant you a quick death.', { at: 300 }),
        },
        {
          ambience: 'silence', score: 'farewell', ...lens('extreme_closeup', 680, { view: -20, y: 330, zoom: 1.7, to: { zoom: 1.95 } }),
          cast: [actor('kaelen', 680, { props: ['baga'], pose: 'idle_breathe', expression: 'sad', turn: 0.6 })],
          line: say('a1e4_s02_kaelen_04', 'kaelen', 'cavern', 'Pleading with a friend, not an enemy. The voice almost goes on the bread.', 'Gumising ka, Soren! Ako ito, si Kaelen! Hindi mo na ba naaalala noong hinati natin ang isang tinapay sa gitna ng abo?!', 'Wake up, Soren! It\'s me, Kaelen! Don\'t you remember how we shared our bread in the middle of the ashes when we were children?!', { at: 500 }),
        },
        {
          ambience: 'silence', ...lens('extreme_closeup', 930, { view: 10, y: 250, zoom: 2.2, to: { zoom: 2.5 } }),
          cast: [actor('soren', 930, { props: ['chains'], pose: 'idle_breathe', expression: 'cold', turn: -0.4, keys: [{ at: 900, look: -0.9, dur: 200 }, { at: 1500, look: -0.4, dur: 300 }] })],
          line: say('a1e4_s02_soren_03', 'soren', 'cavern', 'A breath too long before he speaks. Then flat as iron.', 'Wala akong kilalang Kaelen. Inkisisyon ng Puting Kaliskis. Iyon lang ang pangalan ko.', 'I know no Kaelen. My only name is Inquisitor of the Pale Scale.', { at: 1700 }),
          cues: [{ at: 900, sfx: 'heartbeat', gain: 0.7 }],
        },
        ...rivalDuel,
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'ang-paggising',
      title: { tl: 'Ang Paggising', en: 'The Awakening' },
      card: { tl: 'Ang Paggising', en: 'The Awakening', baybayin: 'ᜄᜒᜐᜒᜅ᜔' },
      backdrop: { id: 'eclipse_altar_sanctum', runes: 0.5 },
      ambience: 'dread',
      ambient: ['motes'],
      light: { rim: MOON, side: 1, brightness: 0.92 },
      beats: staged('eclipse_altar_sanctum', [
        ...overwhelmed,
        {
          duration: 4700, ambience: 'silence', insert: { id: 'eclipse-shard' },
          cues: [{ at: 330, sfx: 'drip' }, { at: 970, sfx: 'drip' }, { at: 1630, sfx: 'drip' }, { at: 2260, sfx: ['hum', 'glint'] }, { at: 2900, sfx: ['gong', 'rumble'], shake: 0.6, tremor: { dur: 1400, power: 0.4 } }, { at: 4100, sfx: 'whoosh', gain: 0.6 }],
        },
        {
          duration: 9100, backdrop: { blackoutAt: -1 }, ambience: 'silence', ambient: [], cameraAngle: 'wide_establishing', camera: { from: { x: 800, y: 450, zoom: 1 } },
          line: say('a1e4_s03_narrator_01', null, 'whisper_mind', 'The elder, hushed. The first breath of something older than kings.', 'Sa unang pagkakataon sa loob ng apat na raang taon... muling huminga ang Ikaanim na Haligi: ang Sining ng Karimlan.', 'For the first time in four hundred years... the Sixth Pillar breathed again: the Art of Karimlan.', { at: 700 }),
          cues: [{ at: 200, sfx: 'heartbeat' }, { at: 1500, sfx: 'heartbeat' }],
        },
        {
          duration: 9400, ambience: 'silence', insert: { id: 'memory' },
          line: say('a1e4_s03_kaelen_01', 'kaelen', 'whisper_mind', 'The song is still there. The voice is going out of it.', 'May... may nawawala sa isip ko... ang himig ng awit ng ina ko... bakit hindi ko na maalala ang boses niya?!', 'Something... something is slipping from my mind... the melody of my mother\'s song... why can\'t I remember her voice?!', { at: 1300 }),
          cues: [{ at: 0, sfx: 'lullaby' }, { at: 1500, sfx: 'glint', gain: 0.5 }, { at: 2500, sfx: 'shatter', shake: 0.3 }, { at: 3400, sfx: 'crackle', gain: 0.6 }],
        },
        {
          duration: 7200, backdrop: { taken: true, blackoutAt: -1 }, ambience: 'silence', ambient: ['motes'], gravity: 0.05, light: { rim: '#ffcf5a', side: 1, brightness: 0.82 },
          ...lens('low_angle_hero', 800, { y: 260, zoom: 2, to: { y: 390, zoom: 1.06 }, ease: 'inOut' }),
          cast: [actor('kaelen', 800, { ...AWAKE, pose: 'loom', expression: 'closed', turn: 0, opacity: 0, keys: [{ at: 500, opacity: 1, dur: 1500 }, { at: 1800, y: 800, dur: 4500 }, { at: 3300, expression: 'cold' }] })],
          line: say('a1e3_s03_kaelen_01', 'kaelen', 'whisper_mind', 'Two voices on one breath: his, and something older. Utterly calm.', 'Tapos na ang araw.', 'The day is over.', { at: 4000 }),
          cues: [
            { at: 500, sfx: 'hum', vfx: { type: 'rubble', at: [800, 520], amount: 0.9 } }, { at: 1800, sfx: ['gong', 'choir'] },
            { at: 3300, sfx: ['flare', 'bigHit'], flash: 'invert', hitStop: 200, shake: 0.6, vfx: [{ type: 'ring', at: 'kaelen.head', color: '255,206,100', amount: 2.4, dur: 1600 }, { type: 'aura', at: 'kaelen.feet', dur: 3800, amount: 0.7, color: '255,190,70' }] },
          ],
        },
        ...catchAndBreak,
        {
          // He does not raise his voice. He does not need to.
          backdrop: { taken: true, runes: 1 }, ambience: 'silence', ambient: ['motes', 'rocks'], light: { rim: '#ffcf5a', side: -1, brightness: 0.96 }, ...lens('low_angle_hero', 640, { view: -10, sweep: [-6, 6], y: 400, zoom: 1.3, to: { zoom: 1.45 } }),
          cast: [actor('kaelen', 640, { ...AWAKE, pose: 'loom', expression: 'cold', turn: 0.5 })],
          line: say('a1e4_s03_kaelen_04', 'kaelen', 'cavern', 'Two voices on one breath: his, and something older. Grief for people he never met.', 'Ang Null-Iron na ipinagmamalaki ng Orden mo, Soren... nararamdaman ko na ngayon kung saan ito gawa. Gawa ito sa mga buto ng mga ninuno ko!', 'The Null-Iron your Order is so proud of, Soren... I can feel now what it is made of. It is made from the bones of my ancestors!', { at: 700 }),
          cues: [{ at: 200, sfx: ['hum', 'choir'], gain: 0.6, vfx: [{ type: 'aura', at: 'kaelen.feet', dur: 9000, amount: 0.7, color: '255,190,70' }, { type: 'choir', at: 'kaelen.chest', dur: 9000, amount: 0.4 }] }],
        },
        {
          backdrop: { taken: true, runes: 0.9 }, light: { rim: '#ffcf5a', side: -1, brightness: 0.9 }, ...lens('extreme_closeup', 1000, { view: 50, y: 420, zoom: 1.6 }),
          cast: [actor('soren', 1000, { props: ['chains', 'noChains'], pose: 'kneel_exhausted', expression: 'shock', turn: -0.6, tremble: 1.4 })],
          line: say('a1e4_s03_soren_02', 'soren', 'cavern', 'Denial, and the first crack in it.', 'Mga buto ng Karimlan...? Kasinungalingan! Ang Null-Iron ay banal na bakal na ipinagkaloob sa Orden!', 'The bones of Karimlan...? Lies! Null-Iron is holy steel, granted to the Order!', { at: 400 }),
        },
        {
          backdrop: { taken: true, runes: 0.9 }, light: { rim: '#ffcf5a', side: -1, brightness: 0.94 }, ...lens('medium_two_shot', 800, { view: -50, sweep: [-6, 6] }),
          cast: [
            actor('tala', 1080, { props: ['chakram'], pose: 'kneel', expression: 'shock', turn: -0.8 }),
            actor('lira', 840, { expression: 'shock', turn: -0.8, keys: [{ at: 1200, expression: 'sad' }] }),
            actor('kaelen', 560, { ...AWAKE, pose: 'loom', expression: 'cold', turn: 0.6 }),
          ],
          line: say('a1e3_s03_lira_01', 'lira', 'cavern', 'Running to him. He is bleeding and shaking.', 'Kuya Kaelen! Dumudugo ang ilong mo at nanginginig ang buong katawan mo!', 'Brother Kaelen! Your nose is bleeding, and your whole body is shaking!', {}),
        },
        {
          backdrop: { taken: true, runes: 0.8 }, light: { rim: '#ffcf5a', side: -1, brightness: 0.94 }, ...lens('medium_two_shot', 800, { view: -40, sweep: [6, -4], y: 440, zoom: 1.12 }),
          cast: [
            actor('kaelen', 640, { props: ['baga', 'brand'], pose: 'kneel_exhausted', expression: 'pain', turn: 0.6 }), actor('lira', 800, { pose: 'kneel', expression: 'sad', turn: -0.6 }),
            actor('tala', 1060, { props: ['chakram', 'chakramA'], pose: 'guard', expression: 'shock', turn: -0.6 }),
          ],
          line: say('a1e4_s03_tala_01', 'tala', 'cavern', 'Fast, frightened for him. That surprises her.', 'Hindi pa sanay ang katawan mo sa bigat ng isang Veritas Shard, Kaelen! Kapag ginamit mo pa iyan nang walang tamang pagsasanay, sasabog ang puso mo!', 'Your body is not used to the weight of a Veritas Shard, Kaelen! Use it again without proper training, and your heart will burst!', { ...ALYA, at: 300 }),
        },
        {
          backdrop: { taken: true, runes: 0.7 }, light: { rim: '#ffcf5a', side: -1, brightness: 0.94 }, ...lens('wide_establishing', 800, { view: -20, sweep: [-6, 6], y: 440, zoom: 1.08 }),
          cast: [
            actor('kaelen', 620, { props: ['baga', 'brand'], pose: 'kneel_exhausted', expression: 'pain', turn: 0.7, keys: [{ at: 2400, pose: 'idle_breathe', expression: 'cold', dur: 1100 }] }), actor('lira', 760, { pose: 'grab', expression: 'sad', turn: -0.6 }),
            actor('tala', 1020, { props: ['chakram', 'chakramA'], pose: 'point', expression: 'cold', turn: 0.7 }),
          ],
          line: say('a1e4_s03_tala_02', 'tala', 'cavern', 'Pointing the way out.', 'Nandoon ang lagusan papunta sa ilog sa timog! Habang nakatumba pa ang mga kawal, tumakbo na tayo!', 'The passage to the southern river is there! While the soldiers are down, run!', { ...ALYA, at: 300 }),
        },
        {
          backdrop: { taken: true, runes: 0.7 }, ambience: 'silence', light: { rim: '#ffcf5a', side: -1, brightness: 0.94 }, ...lens('extreme_closeup', 700, { view: -30, y: 330, zoom: 1.7 }),
          cast: [actor('kaelen', 700, { props: ['baga', 'brand'], pose: 'idle_breathe', expression: 'sad', turn: -0.6, look: -0.7 })],
          line: say('a1e4_s03_kaelen_02', 'kaelen', 'whisper_mind', 'Looking back at his fallen friend.', 'Sa susunod na magkita tayo, Soren... ipapakita ko sa iyo ang buong katotohanan.', 'The next time we meet, Soren... I will show you the whole truth.', { style: 'thought', at: 500 }),
        },
        {
          // Straight through the southern stair.
          duration: 7700, backdrop: { taken: true, runes: 0.8, breachAt: 720 }, ...lens('low_angle_hero', 800, { view: 180, sweep: [-8, 6], y: 380, zoom: 1.02, to: { y: 390, zoom: 1.16 }, dur: 2200, ease: 'inOut' }),
          cast: [actor('vane', 800, { props: ['halberd'], pose: 'slamUp', expression: 'angry', turn: -0.2, y: -160, keys: [{ at: 200, y: 925, dur: 520, ease: 'linear' }, { at: 660, pose: 'slamDown', dur: 60, ease: 'linear' }, { at: 2000, pose: 'command', expression: 'cold', dur: 700 }] })],
          line: say('a1e3_s03_vane_01', 'vane', 'cavern', 'Pleased. A hunter who has cornered something small.', 'Isang hakbang pa, mga daga... at gagawin kong libingan ninyo ang dambanang ito.', 'One more step, little rats... and I will make this shrine your tomb.', { at: 1500 }),
          cues: [{ at: 100, sfx: 'whoosh' }, breach],
        },
        {
          backdrop: { taken: true, runes: 0.8, breachAt: -1 }, ...lens('over_shoulder_right', 700, { view: 190, sweep: [-6, 6] }),
          cast: [actor('soren', 640, { props: ['chains', 'noChains'], pose: 'kneel_exhausted', expression: 'pain', turn: 0.7 }), shoulder('vane', 'right')],
          line: say('a1e4_s03_vane_01', 'vane', 'cavern', 'Without looking down at him.', 'Tenyente Soren... pinalaki ba kita sa loob ng sampung taon upang matalo lang ng isang hampaslupang panday?', 'Lieutenant Soren... did I raise you for ten years just to lose to a lowborn smith?', { at: 400 }),
        },
        {
          backdrop: { taken: true, runes: 0.8, breachAt: -1 }, ...lens('extreme_closeup', 640, { view: 176, y: 430, zoom: 1.6 }),
          cast: [actor('soren', 640, { props: ['chains', 'noChains'], pose: 'kneel_exhausted', expression: 'pain', turn: 0.5, keys: [{ at: 2600, expression: 'cold', dur: 600 }] })],
          line: say('a1e4_s03_soren_01', 'soren', 'cavern', 'Head down. The mask is back on, and it does not fit as well.', 'Ipagpaumanhin ninyo, Kapitan Vane... gising na ang Bato ng Karimlan sa loob ng dibdib niya.', 'Forgive me, Captain Vane... the Stone of Karimlan is awake inside his chest.', { at: 400 }),
        },
        {
          backdrop: { taken: true, runes: 0.8, breachAt: -1 }, grade: 'crimson', ...lens('worm_eye_cathedral', 760, { view: 200, y: 330, zoom: 1.3, to: { zoom: 1.2 }, ease: 'inOut' }),
          cast: [actor('vane', 780, { props: ['halberd'], expression: 'cold', pose: 'loom', turn: -0.4, y: 925, keys: [{ at: 900, pose: 'thrustL', expression: 'smirk', dur: 500, ease: 'snap' }] })],
          line: say('a1e3_s03_vane_02', 'vane', 'cavern', 'Religious rapture, and greed inside it.', 'Ang Bato ng Karimlan... sa wakas! Kapag dinala ko ang pugot mong ulo at ang batong iyan sa Punong-Inkisisyon, ako na ang uupo sa Kataas-taasang Hukuman!', 'The Stone of Karimlan... at last! When I bring your severed head and that stone to the High Inquisition, I will sit on the Supreme Tribunal!', { at: 700 }),
          cues: [{ at: 200, sfx: 'heartbeat' }, { at: 900, sfx: ['whoosh', 'chain'], shake: 'light', vfx: { type: 'trail', at: 'vane.tip', style: 'soul', dur: 420 } }, { at: 1700, sfx: 'heartbeat' }],
        },
        {
          backdrop: { taken: true, runes: 0.7, breachAt: -1 }, ...lens('extreme_closeup', 1000, { view: 20, y: 360, zoom: 1.6 }),
          cast: [actor('tala', 1000, { props: ['chakram', 'chakramA'], pose: 'guard', expression: 'shock', turn: 0.6 })],
          line: say('a1e4_s03_tala_03', 'tala', 'cavern', 'She has read about this. She never wanted to see it.', 'Ang mga lilang tatak sa leeg niya... Kaelen, mag-iingat ka! Gumagamit siya ng ipinagbabawal na Soul-Grafting. Itinahi niya ang kaluluwa ng isang halimaw sa sarili niyang laman!', 'The purple marks on his neck... Kaelen, be careful! He uses forbidden Soul-Grafting. He has sewn a beast\'s soul into his own flesh!', { ...ALYA, at: 300 }),
        },
        {
          duration: 2800, ambience: 'silence', backdrop: { taken: true, runes: 0.6 }, ...lens('extreme_closeup', 560, { view: 10, y: 330, zoom: 1.7 }),
          cast: [actor('kaelen', 560, { props: ['baga', 'brand'], pose: 'guard', expression: 'shock', turn: 0.8, tremble: 2 })],
          cues: [{ at: 200, sfx: 'whoosh', gain: 0.6, vfx: { type: 'ashBurst', at: 'kaelen.head', amount: 1 } }, { at: 1000, sfx: 'heartbeat' }, { at: 1900, sfx: 'roar' }],
        },
      ]),
    },
  ],
};
