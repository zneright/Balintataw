import type { Episode } from '../../types/episode';
import { bukasAngPinto } from './more';
import { actor, deep, lens, say, shoulder, staged } from '../shots';
import { beastAndKidlat, lionsSacrifice, lungFailure, titanClash } from './fights/vane';

const GOLD = '#ffcf6a';
const MOON = '#9fb8ea';
const DAKILA = { tl: 'Heneral Dakila', en: 'General Dakila' };
const CLAW = ['drakeArm', 'halberdB'] as const;

export const episode5: Episode = {
  id: 'arc1-ep5',
  number: 5,
  title: { tl: 'Ang Heneral ng Patay na Pandayan', en: 'The General of the Dead Forge' },
  synopsis: {
    tl: 'Bumagsak ang eklipse. Nagliyab ang isang matandang panday. At sa gitna ng gumuguhong bundok, isang laso ang kusang binitawan.',
    en: 'The eclipse falls. An old smith catches fire. And inside a collapsing mountain, a ribbon is let go on purpose.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 6', en: 'To be continued in Episode 6:' }, tl: 'Ang Sumpa ng Nabasag na Palihan', en: 'The Oath of the Broken Anvil', baybayin: 'ᜐᜓᜋ᜔ᜉ' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'pagbagsak-ng-eklipse',
      title: { tl: 'Pagbagsak ng Eklipse', en: 'The Eclipse Falls' },
      card: { tl: 'Patay na Pandayan', en: 'The Dead Forge', baybayin: 'ᜉᜈ᜔ᜇᜌᜈ᜔' },
      backdrop: { id: 'eclipse_altar_sanctum', taken: true, runes: 0.7, breachAt: -1 },
      ambience: 'dread',
      ambient: ['motes'],
      light: { rim: MOON, side: 1, brightness: 0.9 },
      beats: staged('eclipse_altar_sanctum', [
        // The dome has no master now. It takes the weight out of the room, holds it, and gives it all back at once.
        {
          duration: 4200, combat: true, gravity: { from: 0.05, to: 1, at: 2100 }, light: { rim: '#ffcf5a', side: 1, brightness: 0.96 },
          ...lens('wide_establishing', 800, { view: -30, sweep: [-26, 18], y: 430, zoom: 1.02, to: { y: 460, zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            actor('vane', 1220, { props: ['halberd'], pose: 'guard', expression: 'shock', turn: -0.8, y: 925, keys: [{ at: 300, y: 820, dur: 1500 }, { at: 2100, y: 925, pose: 'crouch', dur: 160, ease: 'linear' }] }),
            actor('kaelen', 620, { props: ['bagaEclipse', 'brandLit', 'halo'], pose: 'zero_g', expression: 'pain', turn: 0.3, y: 640, eyeGlow: '#ffcf5a', keys: [{ at: 200, y: 560, dur: 1700 }, { at: 2080, opacity: 0, dur: 1 }] }),
            actor('kaelen', 620, { key: 'kaelenSpent', props: ['baga', 'brand'], pose: 'freefall', expression: 'shock', turn: 0.3, y: 560, opacity: 0, keys: [{ at: 2080, opacity: 1, dur: 1 }, { at: 2100, y: 850, dur: 220, ease: 'linear' }, { at: 2330, pose: 'kneel', expression: 'pain', dur: 120 }] }),
          ],
          cues: [
            { at: 0, sfx: ['gravity', 'hum'], vfx: [{ type: 'rubble', at: [800, 600], amount: 1.6 }, { type: 'aura', at: 'kaelen.feet', dur: 2000, amount: 1, color: '255,190,70' }] },
            { at: 900, sfx: 'crackle', tremor: { dur: 1100, power: 0.5 }, vfx: { type: 'shards', at: 'kaelen.chest', amount: 0.8, color: '255,207,90' } },
            { at: 2060, sfx: ['bigHit', 'shatter', 'gravity'], flash: 'invert', hitStop: 160, shake: 'cataclysm', vfx: [{ type: 'ring', at: [620, 560], amount: 2.6, color: '255,206,100', dur: 1200 }, { type: 'debris', at: [620, 840], amount: 1.8 }, { type: 'dust', at: [620, 850], amount: 2 }], scar: { type: 'crater', at: [620, 30], size: 1.1 } },
          ],
        },
        {
          duration: 3800, ambience: 'silence', ...lens('high_angle_overlook', 640, { view: 60, y: 560, zoom: 1.9, to: { y: 540, zoom: 2.15 } }),
          cast: [actor('kaelen', 640, { props: ['baga', 'brand'], pose: 'kneel_exhausted', expression: 'pain', turn: 0.4, tremble: 3, falter: 0.5, keys: [{ at: 900, falter: 0.9, dur: 300, ease: 'snap' }, { at: 1500, falter: 0.6, dur: 700 }, { at: 2300, turn: 0.8, expression: 'angry' }] })],
          cues: [
            { at: 300, sfx: 'heartbeat' }, { at: 900, sfx: 'cough', vfx: [{ type: 'mud', at: 'kaelen.head', amount: 0.6 }, { type: 'drips', at: 'kaelen.head', amount: 1, color: '150,22,32' }] }, { at: 1500, sfx: 'drip' }, { at: 2000, sfx: 'heartbeat' }, { at: 2600, sfx: 'drip' }, { at: 3100, sfx: 'heartbeat' },
          ],
        },
        {
          duration: 2400, combat: true, ...lens('dutch_combat', 780, { view: 20, y: 420, zoom: 1.08, rot: 7, to: { x: 720, zoom: 1.22, rot: -5 }, dur: 1200, ease: 'snap' }),
          cast: [
            actor('vane', 1160, { props: ['halberd'], pose: 'slashUp', expression: 'angry', turn: -0.8, y: 925, keys: [{ at: 420, pose: 'slashAcross', x: 1000, dur: 170, ease: 'snap' }] }),
            actor('kaelen', 600, { props: ['baga', 'brand'], pose: 'kneel', expression: 'angry', turn: 0.8, keys: [{ at: 300, pose: 'parryR', dur: 200 }, { at: 620, pose: 'recoilL', x: 380, dur: 600, ease: 'out', move: 'skid' }, { at: 1400, pose: 'kneel_exhausted', expression: 'pain', falter: 0.5, dur: 500 }] }),
          ],
          cues: [{ at: 440, sfx: 'slash', vfx: { type: 'smear', at: [1010, 430], style: 'soul', sweep: -200, radius: 420, angle: 340, dur: 360 } }, { at: 600, sfx: ['bigHit', 'clash'], flash: 'invert', hitStop: 140, shake: 'cataclysm', kick: { angle: 180, power: 1.3 }, vfx: [{ type: 'impact', at: [660, 480], angle: 180, amount: 0.9 }, { type: 'sparks', at: [650, 480], amount: 1.6 }, { type: 'dust', at: [650, 840], amount: 1.4 }] }],
        },
        {
          ...lens('over_shoulder_right', 700, { view: -50, y: 380, zoom: 1.24 }),
          cast: [actor('vane', 780, { props: ['halberd'], pose: 'loom', expression: 'cold', turn: -0.6, y: 925 }), shoulder('kaelen', 'left', { props: ['brand'], pose: 'kneel', y: 1200 })],
          line: say('a1e4_s01_vane_01', 'vane', 'cavern', 'Laughing, wiping a speck of dust from his cheek.', 'Hahaha! Akala ko pa naman, kaya mo nang hawakan ang bato! Isa ka lang palang basong babasagin na umaapaw sa kapangyarihan!', 'Hahaha! And I thought you could already control the stone! You are only a glass cup, overflowing with power!', {}),
        },
        // He does not take the armour off. He grows out of it.
        {
          duration: 4600, grade: 'crimson', ambience: 'silence', ...lens('worm_eye_cathedral', 760, { view: 14, sweep: [-8, 8], y: 390, zoom: 1.12, to: { y: 340, zoom: 1.42 }, ease: 'inOut' }),
          cast: [
            actor('vane', 780, { props: ['halberdB'], pose: 'grab', expression: 'cold', turn: -0.2, y: 925, keys: [{ at: 700, pose: 'recoil', expression: 'pain', dur: 260 }, { at: 1500, opacity: 0, dur: 1 }] }),
            actor('vane', 780, { key: 'vaneGraft', props: [...CLAW], graft: 0.05, pose: 'recoil', expression: 'shout', turn: -0.2, y: 925, eyeGlow: '#b46bff', opacity: 0, tremble: 4, keys: [{ at: 1500, opacity: 1, dur: 1 }, { at: 1520, graft: 0.25, dur: 260, ease: 'over' }, { at: 2200, graft: 0.36, dur: 260, ease: 'over' }, { at: 2900, graft: 0.5, dur: 300, ease: 'over' }, { at: 3300, pose: 'loom', expression: 'smirk', dur: 700 }] }),
          ],
          cues: [
            { at: 500, sfx: 'click' }, { at: 760, sfx: ['clash', 'shatter'], shake: 'light', vfx: { type: 'shards', at: 'vane.hand', amount: 1, color: '223,227,234' } }, { at: 1100, sfx: 'heartbeat' },
            { at: 1500, sfx: ['roar', 'crackle'], flash: 'invert', hitStop: 120, shake: 'heavy', vfx: [{ type: 'mud', at: [650, 500], amount: 1.2 }, { type: 'shards', at: [650, 480], amount: 1, color: '180,107,255' }] },
            { at: 2200, sfx: 'crackle', shake: 'light', vfx: { type: 'shards', at: 'vaneGraft.hand', amount: 0.5, color: '233,223,205' } }, { at: 2900, sfx: ['crackle', 'heartbeat'], shake: 'light', vfx: { type: 'shards', at: 'vaneGraft.hand', amount: 0.6, color: '233,223,205' } },
          ],
        },
        // The Sixth Sovereign has seen this before. He has never learned to look at it.
        {
          duration: 3000, ambience: 'silence', ...lens('extreme_closeup', 900, { view: 110, y: 255, zoom: 2 }),
          cast: [actor('soren', 900, { props: ['chains'], pose: 'rest', expression: 'cold', turn: -0.6, look: -0.8, keys: [{ at: 900, expression: 'pain', look: -0.3, dur: 200 }, { at: 1500, expression: 'cold', turn: 0.5, look: 0.7, dur: 700 }] })],
          cues: [{ at: 300, sfx: 'crackle', gain: 0.4 }, { at: 900, sfx: 'heartbeat', gain: 0.6 }, { at: 1600, sfx: 'chain', gain: 0.4 }],
        },
        {
          duration: 3000, insert: { id: 'blast-shaft' },
          cues: [{ at: 0, sfx: 'heartbeat', tremor: { dur: 500, power: 0.4 } }, { at: 480, sfx: 'door' }, { at: 700, sfx: 'crackle' }, { at: 1500, sfx: ['bigHit', 'ignite'], flash: 'ember', shake: 1 }],
        },
        // The ceiling was the last thing any of them were watching.
        {
          duration: 1900, combat: true, locationId: 'collapsing_shrine_inferno', backdrop: { runes: 0.2, breach: true }, light: { rim: GOLD, side: 1, brightness: 1.05 }, ambient: ['embers', 'motes'],
          ...lens('worm_eye_cathedral', 800, { view: 0, y: 160, zoom: 1.3, to: { y: 330, zoom: 1.06 }, ease: 'out' }),
          cast: [actor('vane', 1150, { props: [...CLAW], graft: 0.45, pose: 'recoil', expression: 'shock', turn: -0.2, y: 925 }), actor('kaelen', 440, { props: ['baga', 'brand'], pose: 'kneel', expression: 'shock', turn: 0.4 })],
          cues: [
            { at: 0, sfx: ['bigHit', 'shatter'], flash: 'ember', hitStop: 120, shake: 'cataclysm', vfx: [{ type: 'ring', at: [800, 40], amount: 3, color: '255,232,170', dur: 1500 }, { type: 'shards', at: [800, 60], amount: 2, color: '74,46,54' }, { type: 'rocks', dur: 1800 }, { type: 'solar', at: [800, 100], dur: 1900, amount: 2 }] },
            { at: 900, sfx: 'whoosh', tremor: { dur: 900, power: 0.5 } },
          ],
        },
        {
          duration: 4400, combat: true, locationId: 'collapsing_shrine_inferno', backdrop: { runes: 0.2, breach: true }, light: { rim: GOLD, side: -1, brightness: 1.04 }, ambient: ['embers', 'motes'],
          ...lens('z_depth_rush', 800, { view: 6, y: 260, zoom: 1.16, rot: -4, to: { y: 430, zoom: 1.03, rot: 1 }, dur: 900, ease: 'snap' }),
          cast: [
            actor('vane', 1230, { props: [...CLAW], graft: 0.45, pose: 'recoil', expression: 'shock', turn: -0.8, y: 925, keys: [{ at: 740, x: 1340, pose: 'recoil_skid', dur: 560, ease: 'out', move: 'skid' }] }),
            actor('kaelen', 300, { props: ['baga', 'brand'], pose: 'kneel', expression: 'shock', turn: 0.8 }),
            actor('daki', 800, { props: ['general', 'solarHammer', 'solarHammerB'], pose: 'slamUp', expression: 'shout', turn: 0.5, scale: 0.34, y: -200, eyeGlow: '#ffd77a', keys: [{ at: 120, y: 860, scale: 1.06, dur: 580, ease: 'whip' }, { at: 640, pose: 'slamDown', dur: 70, ease: 'linear' }, { at: 2500, pose: 'loom', expression: 'cold', dur: 900 }] }),
          ],
          cues: [
            { at: 60, sfx: ['whoosh', 'ignite'], vfx: [{ type: 'focuslines', at: [800, 300], dur: 640, color: '80,30,4' }, { type: 'fire', at: 'daki.feet', dur: 700, amount: 2, color: '255,206,110' }] },
            { at: 710, sfx: ['bigHit', 'anvil', 'gong'], flash: 'invert', hitStop: 240, shake: 'cataclysm', kick: { angle: 90, power: 2 }, vfx: [{ type: 'impact', at: [800, 800], angle: 90, amount: 1.4, dur: 120 }, { type: 'ring', at: [800, 850], amount: 2.6, color: '255,226,150', dur: 1300 }, { type: 'goldSparks', at: [800, 800], amount: 2.6 }, { type: 'debris', at: [800, 840], amount: 2.4 }, { type: 'solar', at: [800, 800], dur: 3400, amount: 1.6 }], scar: { type: 'crater', at: [800, 20], size: 1.9 } },
          ],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'heneral-dakila',
      title: { tl: 'Heneral Dakila', en: 'General Dakila' },
      card: { tl: 'Abong-Araw', en: 'Solar Ash', baybayin: 'ᜀᜇᜏ᜔' },
      backdrop: { id: 'collapsing_shrine_inferno', runes: 0.2, breach: true },
      ambience: 'dread',
      ambient: ['motes', 'embers'],
      light: { rim: GOLD, side: -1, brightness: 1 },
      beats: staged('collapsing_shrine_inferno', [
        {
          ...lens('low_angle_hero', 740, { view: -18, y: 360, zoom: 1.36, to: { y: 340, zoom: 1.52 } }),
          cast: [actor('daki', 740, { props: ['general', 'solarHammer', 'solarHammerB'], expression: 'cold', pose: 'loom', turn: 0.6, eyeGlow: '#ffd77a' })],
          line: say('a1e4_s01_daki_01', 'daki', 'cavern', 'Thunder. The smith is gone, and the whole mountain hears what was under him.', 'WALANG HAHIPO SA AKING ANAK HABANG HAWAK KO PA ANG AKING MARTILYO!!', 'NO ONE TOUCHES MY CHILD WHILE I STILL HOLD MY HAMMER!!', { as: DAKILA, at: 400 }),
          cues: [{ at: 100, vfx: { type: 'solar', at: 'daki.feet', dur: 2800, amount: 1.3 } }],
        },
        {
          light: { rim: GOLD, side: 1, brightness: 0.94 }, ...lens('medium_two_shot', 800, { view: 150, sweep: [-5, 5] }),
          cast: [
            actor('kaelen', 600, { props: ['baga', 'brand'], pose: 'kneel', expression: 'shock', turn: 0.7 }),
            actor('tala', 960, { props: ['chakram'], expression: 'shock', turn: -0.4, look: 0.5 }),
          ],
          line: say('a1e4_s01_tala_01', 'tala', 'cavern', 'She has bowed to this man\'s portrait since she was four.', 'Ang Abong-Araw, ang pinakamataas na sining ng Apoy-Hininga! At ang nawawalang kaliwang tainga na iyon... Hindi siya isang hamak na panday!', 'Solar Ash, the highest art of Fire-Breath! And that missing left ear... He is no humble smith!', { as: { tl: '"Alya"', en: '"Alya"' } }),
        },
        ...titanClash,
        ...beastAndKidlat,
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'koro-ng-kaluluwa',
      title: { tl: 'Koro ng Kaluluwa', en: 'The Spirit-Choir' },
      backdrop: { id: 'collapsing_shrine_inferno', runes: 0.35, breach: true },
      ambience: 'silence',
      ambient: ['motes', 'embers'],
      light: { rim: '#ffe2b0', side: 1, brightness: 0.94 },
      beats: staged('collapsing_shrine_inferno', [...lungFailure, ...lionsSacrifice]),
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'ang-laso',
      title: { tl: 'Ang Laso', en: 'The Ribbon' },
      backdrop: { id: 'collapsing_shrine_inferno', runes: 0.3, breach: true },
      ambience: 'dread',
      ambient: ['embers', 'rocks'],
      light: { rim: '#ffb27a', side: 1, brightness: 0.92 },
      beats: staged('collapsing_shrine_inferno', [
        {
          duration: 4000, backdrop: { statueAt: 700 }, ...lens('wide_establishing', 800, { view: 10, y: 420, zoom: 1.08, to: { y: 440, zoom: 1.02 }, ease: 'out' }),
          cast: [
            actor('kaelen', 420, { props: ['brand'], pose: 'dash_lean_blur', expression: 'shout', turn: 0.8, keys: [{ at: 100, x: 500, pose: 'reach', dur: 800 }, { at: 1350, pose: 'recoil', x: 400, dur: 260, ease: 'out' }] }),
            actor('lira', 1190, { pose: 'reach', expression: 'shout', turn: -0.8, keys: [{ at: 100, x: 1110, dur: 800 }, { at: 1350, pose: 'recoil', x: 1200, dur: 260, ease: 'out' }] }),
          ],
          line: say('a1e4_s03_lira_01', 'lira', 'cavern', 'Screamed over falling stone. Reaching.', 'Kuya Kaelen! Tulungan mo ako!', 'Brother Kaelen! Help me!', { at: 300 }),
          cues: [{ at: 200, sfx: 'rumble', gain: 1.3, tremor: { dur: 3500, power: 0.6 }, vfx: { type: 'rocks', dur: 3500 } }, { at: 1430, sfx: ['bigHit', 'shatter'], flash: 'invert', hitStop: 160, shake: 1, vfx: [{ type: 'dust', at: [800, 850], amount: 2.6 }, { type: 'debris', at: [800, 820], amount: 2.4 }] }],
        },
        {
          ...lens('medium_two_shot', 1020, { view: 64, sweep: [-4, 4] }),
          cast: [
            actor('soren', 1210, { props: ['chains'], pose: 'offer', expression: 'cold', turn: -0.8, keys: [{ at: 2600, expression: 'sad' }] }),
            actor('lira', 900, { props: ['cuffs'], pose: 'rest', expression: 'sad', turn: 0.7, keys: [{ at: 1900, turn: -0.6, expression: 'cold' }] }),
          ],
          line: say('a1e4_s03_soren_01', 'soren', 'whisper_mind', 'Said only inside. It is the voice of the boy who used to share his bread.', 'Huwag kang matakot, bata. Dadalhin kita sa Dambana ng Lupa. Walang digmaang aabot sa iyo roon.', 'Don\'t be afraid, child. I will take you to the Shrine of Earth, where no war can hurt you.', { style: 'thought' }),
          cues: [{ at: 300, sfx: 'chain' }, { at: 700, sfx: 'click', vfx: { type: 'ring', at: 'lira.hand', amount: 0.4, color: '190,214,255' } }],
        },
        {
          duration: 5400, ambience: 'silence', insert: { id: 'ribbon' },
          line: say('a1e4_s03_lira_02', 'lira', 'cavern', 'Drowsy, but the hand is steady. A promise given as an errand.', 'Kuya... isauli mo iyan sa akin. Ha?', 'Brother... bring that back to me. Okay?', { at: 1700 }),
          cues: [{ at: 1350, sfx: 'whoosh', gain: 0.4 }, { at: 2400, sfx: 'heartbeat', gain: 0.7 }, { at: 4000, sfx: 'heartbeat', gain: 0.5 }],
        },
        {
          duration: 3400, ...lens('over_shoulder_left', 1080, { view: 40, y: 400, zoom: 1.26, to: { x: 1150, zoom: 1.18 }, ease: 'inOut' }),
          cast: [
            actor('lira', 1010, { props: ['cuffs', 'noRibbon'], pose: 'rest', expression: 'sad', turn: -0.7, keys: [{ at: 900, expression: 'closed' }, { at: 1500, x: 1130, pose: 'curled', dur: 1100 }] }),
            actor('soren', 1280, { props: ['chains'], pose: 'offer', expression: 'sad', turn: -0.6, keys: [{ at: 1500, pose: 'cradle', expression: 'closed', dur: 700 }] }),
          ],
          cues: [{ at: 700, sfx: 'hum', gain: 0.5 }, { at: 2500, sfx: 'rumble', tremor: { dur: 900, power: 0.4 } }],
        },
        // Overhead, a hull blots out the morning, and the light it drops takes her up.
        {
          duration: 3400, combat: true, light: { rim: '#dfeaff', side: 1, brightness: 1.02 }, ...lens('worm_eye_cathedral', 1000, { view: -8, y: 440, zoom: 1.12, to: { y: 300, zoom: 1.04 }, ease: 'inOut' }),
          cast: [
            actor('soren', 1080, { props: ['chains'], pose: 'cradle', expression: 'closed', turn: -0.4, keys: [{ at: 500, y: 240, dur: 2800, ease: 'inOut' }] }),
            actor('lira', 1030, { props: ['cuffs', 'noRibbon'], pose: 'curled', expression: 'closed', turn: -0.4, y: 700, keys: [{ at: 500, y: 90, dur: 2800, ease: 'inOut' }] }),
          ],
          cues: [{ at: 0, sfx: ['beam', 'rumble'], tremor: { dur: 3000, power: 0.3 }, vfx: [{ type: 'flare', at: [1060, 60], dur: 3200 }, { type: 'solar', at: [1060, 700], dur: 2800, amount: 1, color: '223,234,255' }] }, { at: 500, sfx: 'chain', gain: 0.7 }],
        },
        {
          duration: 4400, line: say('a1e5_s04_kaelen_01', 'kaelen', 'cavern', 'Her ribbon in his hand and nobody at the other end of it. The voice tears.', 'LIRAAAAA!!', 'LIRAAAAA!!', { at: 1500 }), backdrop: { statueAt: -1 }, ...lens('high_angle_overlook', 480, { view: -34, y: 470, zoom: 1.5, to: { zoom: 1.72 } }),
          cast: [actor('kaelen', 480, { props: ['brand', 'ribbon'], pose: 'offer', expression: 'shock', turn: 0.4, look: -0.4, tremble: 1.5, keys: [{ at: 1500, expression: 'pain' }, { at: 2300, pose: 'kneel', dur: 600 }] })],
          cues: [{ at: 900, sfx: 'heartbeat' }, { at: 2200, sfx: 'heartbeat' }],
        },
        {
          duration: 7600, line: say('a1e5_s04_daki_01', 'daki', 'cavern', 'Pressing it into his palm and closing the fingers over it.', 'Itago mo ang singsing na ito, Kaelen. Tanda ko ito noong Punong-Heneral pa ako ng Apoy-Bayan.', 'Keep this ring, Kaelen. It is my mark as Grand General of Apoy-Bayan.', { as: { tl: 'Amang Daki', en: 'Father Daki' }, at: 600 }), ambience: 'silence', insert: { id: 'ring-palm' },
          cues: [{ at: 1200, sfx: 'glint' }, { at: 2300, sfx: 'heartbeat' }, { at: 3300, sfx: 'heartbeat', gain: 0.6 }],
        },
        {
          duration: 12900, ambience: 'silence', light: { rim: GOLD, side: 1, brightness: 0.96 }, ...lens('clash_lock_closeup', 720, { view: 70, y: 470, zoom: 1.66, to: { y: 455, zoom: 1.88 } }),
          cast: [
            actor('kaelen', 560, { props: ['brand'], pose: 'kneel', expression: 'pain', turn: 0.8, tremble: 1 }),
            actor('daki', 890, { props: ['general', 'wound'], pose: 'kneel', expression: 'pain', turn: -0.8, falter: 0.4, keys: [{ at: 700, expression: 'cold', falter: 0.2, dur: 400 }] }),
          ],
          line: say('a1e4_s03_daki_01', 'daki', 'cavern', 'Almost no air left. Urgent, exact.', 'Huwag na huwag kayong magtitiwala sa Arkitekto sa Ilalim ng mga Ulap sa Alapaap... at hanapin ninyo ang prinsesa ng Lulan-Tubig. Siya ang may hawak ng susunod na katotohanan...', 'Never, ever trust the Architect Beneath the Clouds in Alapaap... and find the princess of Lulan-Tubig. She holds the next truth...', { as: { tl: 'Amang Daki', en: 'Father Daki' }, at: 700 }),
          cues: [{ at: 400, sfx: 'heartbeat', gain: 0.7 }, { at: 2300, sfx: 'heartbeat', gain: 0.6 }, { at: 4500, sfx: 'heartbeat', gain: 0.4 }],
        },
        // The last thing he forges is a wall.
        {
          duration: 12600, line: say('a1e5_s04_daki_02', 'daki', 'whisper_mind', 'At peace. A life being put right in one breath.', 'Buong buhay ko bilang heneral, ginamit ko ang apoy para pumatay... ngayon, hayaan mong gamitin ko ang huling baga ko para maging kalasag ninyo!', 'All my life as a general, I used fire to kill... now, let me use the last ember of my life to build a shield!', { as: { tl: 'Amang Daki', en: 'Father Daki' }, style: 'thought', at: 2300 }), backdrop: { glassAt: 1900 }, light: { rim: GOLD, side: 1, brightness: 1.05 }, ...lens('low_angle_hero', 800, { view: -6, y: 410, zoom: 1.2, to: { y: 440, zoom: 1.04 }, ease: 'inOut' }),
          cast: [
            actor('daki', 760, { props: ['general', 'wound'], pose: 'kneel', expression: 'pain', turn: 0.4, eyeGlow: '#ffd77a', keys: [{ at: 500, pose: 'slamUp', expression: 'angry', dur: 800 }, { at: 1660, pose: 'slamDown', dur: 140, ease: 'snap' }, { at: 3600, pose: 'command', expression: 'warm', turn: -0.2, dur: 1200 }] }),
          ],
          cues: [
            { at: 500, sfx: 'rumble', vfx: { type: 'solar', at: 'daki.feet', dur: 6200, amount: 2 } },
            { at: 1800, sfx: ['bigHit', 'glass'], flash: 'ember', hitStop: 180, shake: 1, vfx: [{ type: 'ring', at: [760, 840], amount: 2.6, color: '255,236,180', dur: 1500 }, { type: 'goldSparks', at: [760, 820], amount: 2.4 }], scar: { type: 'scorch', at: [760, 20], size: 1.4 } },
            { at: 3900, sfx: 'choir', gain: 0.4 },
          ],
        },
        // He smiles the way he did over breakfast, on any morning, with the furnace not yet lit.
        {
          duration: 6800, line: say('a1e5_s04_daki_03', 'daki', 'cavern', 'A father seeing his children off to work. Smile on every word.', 'Mabuhay ka nang malaya, Kaelen... at iuwi mo si Lira.', 'Live free, Kaelen... and bring Lira home.', { as: { tl: 'Amang Daki', en: 'Father Daki' }, at: 1100 }), ambience: 'silence', backdrop: { glassAt: -1 }, light: { rim: GOLD, side: 1, brightness: 1.04 }, ...lens('extreme_closeup', 760, { view: -6, y: 235, zoom: 1.9, to: { zoom: 2 } }),
          cast: [actor('daki', 760, { props: ['general', 'wound'], pose: 'command', expression: 'warm', turn: -0.2, keys: [{ at: 5400, expression: 'closed' }] })],
          cues: [{ at: 0, vfx: { type: 'solar', at: 'daki.chest', dur: 3800, amount: 1 } }, { at: 700, sfx: 'choir', gain: 0.35 }, { at: 2500, sfx: 'heartbeat', gain: 0.5 }],
        },
        {
          duration: 4800, backdrop: { glassAt: -1 }, ambience: 'silence', light: { rim: GOLD, side: 1, brightness: 0.8 }, ...lens('wide_establishing', 800, { view: -6, y: 440, zoom: 1.18, to: { zoom: 1.03 } }),
          cast: [
            actor('daki', 800, { props: ['general', 'wound'], silhouette: true, pose: 'command', ...deep('wide_establishing', 0.88), keys: [{ at: 2600, pose: 'kneel', dur: 1700 }] }),
          ],
          line: say('a1e4_s03_kaelen_01', 'kaelen', 'cavern', 'Fists on glass. The voice gives out before the wall does.', 'AMAAAAA!! HUWAG!!', 'FATHEEER!! NO!!', { at: 400 }),
          cues: [{ at: 300, sfx: 'bigHit', gain: 0.4, shake: 0.2 }, { at: 1000, sfx: 'bigHit', gain: 0.4, shake: 0.2 }, { at: 1800, sfx: 'bigHit', gain: 0.3, shake: 0.12 }, { at: 3600, sfx: ['bigHit', 'rumble'], gain: 0.7, flash: 'white', tremor: { dur: 1100, power: 0.6 } }],
        },
        {
          // The light goes on burning a long time after there is nobody left to see it.
          duration: 9200, backdrop: { glassAt: -1 }, ambience: 'silence', score: 'farewell', light: { rim: GOLD, side: 1, brightness: 0.72 }, ...lens('worm_eye_cathedral', 800, { view: -6, y: 460, zoom: 1.12, to: { y: 400, zoom: 1.02 }, ease: 'inOut' }),
          cast: [actor('daki', 800, { props: ['general', 'wound'], silhouette: true, pose: 'command', ...deep('worm_eye_cathedral', 0.8) })],
          line: say('a1e5_s04_narrator_01', null, 'open_sky', 'The elder, very low, with great pride. Leave silence after it.', 'Sa ilalim ng nagbabagang bundok, nanatiling nakatindig ang Leon ng Apoy-Bayan hanggang sa kanyang huling hininga.', 'Beneath the burning mountain, the Lion of Apoy-Bayan stayed standing until his very last breath.', { at: 1200 }),
          cues: [{ at: 0, vfx: { type: 'solar', at: 'daki.chest', dur: 9000, amount: 1.4 } }, { at: 900, sfx: 'choir', gain: 0.5 }, { at: 7600, sfx: 'gong', gain: 0.5 }],
        },
      ]),
    },
    bukasAngPinto,
  ],
};
