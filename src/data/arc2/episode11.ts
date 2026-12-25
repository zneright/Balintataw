import type { Beat, CastMember, Episode } from '../../types/episode';
import { kinetic } from '../combat';
import { act, cue, hit, rush } from '../moves';
import { actor, deep, lens, say, shoulder, staged } from '../shots';
import { sentinel } from './fights/golem';
import { GOLD, STORM, armed, glitch, kaelen, lostMemory, mayari, tala, zephyr } from './kit';

type Rest = Partial<CastMember>;
const spent = ['notes', 'bagaEclipse', 'brandLit'] as const;
const arkitekto = (x: number, rest: Rest = {}) => actor('arkitekto', x, { props: ['seated'], pose: 'throne', turn: 0, expression: 'neutral', scale: 0.8, y: 900, ...rest });
const THRONE = { backdrop: { engine: 0.35, throne: true, orbs: true }, ambience: 'undercloud', light: { rim: '#e6c06a', side: 1, brightness: 0.84 } } as const satisfies Partial<Beat>;
const GLOW = { backdrop: { engine: 0.9 }, light: { rim: GOLD, side: 1, brightness: 0.98 } } as const satisfies Partial<Beat>;

export const episode11: Episode = {
  id: 'arc2-ep11',
  number: 11,
  title: { tl: 'Sa Ilalim ng mga Ulap', en: 'Beneath the Clouds' },
  synopsis: {
    tl: 'Sa ilalim ng pinakamagandang lungsod sa mundo, may makinang umiinom ng buhay ng buong kontinente. At may nakaupo sa puso nito.',
    en: 'Beneath the most beautiful city in the world, an engine is drinking the life of a continent. And someone is seated at its heart.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 12', en: 'To be continued in Episode 12:' }, tl: 'Ang Sugo sa Gitna ng Ulan', en: 'The Envoy in the Rain', baybayin: 'ᜂᜎᜈ᜔' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'ang-pagtalon',
      title: { tl: 'Ang Pagbagsak', en: 'The Fall' },
      backdrop: { id: 'architect_under_roots', engine: 0.3 },
      ambience: 'silence',
      ambient: ['ash', 'motes'],
      light: { rim: '#ffe2a0', side: 1, brightness: 0.8 },
      beats: staged('architect_under_roots', [
        {
          duration: 4200, ...lens('worm_eye_cathedral', 800, { view: 150, y: 420, zoom: 1.2, rot: -9, to: { y: 470, zoom: 1.04, rot: 9 } }),
          cast: [
            mayari(330, { pose: 'freefall', y: 300, scale: 0.6, expression: 'shock', keys: [{ at: 0, y: 900, dur: 4200, ease: 'linear' }] }), tala(720, { pose: 'dive', y: 240, scale: 0.62, expression: 'shout', keys: [{ at: 0, y: 840, dur: 4200, ease: 'linear' }] }),
            actor('kaelen', 960, { props: [...spent], pose: 'curled', y: 330, scale: 0.62, expression: 'closed', keys: [{ at: 0, y: 930, dur: 4200, ease: 'linear' }] }), zephyr(1300, { pose: 'freefall', y: 150, scale: 0.6, expression: 'smirk', keys: [{ at: 0, y: 760, dur: 4200, ease: 'linear' }] }),
          ],
          line: say('a2e8_s01_dayaw_01', 'dayaw', 'open_sky', 'From far above, enjoying every syllable.', 'Isara ang mga tarangkahan! Walang lalabas nang buhay!', 'Seal the gates! No one leaves alive!', { at: 500 }),
          cues: [{ at: 0, sfx: 'gale', gain: 0.8, vfx: [{ type: 'speedlines', dur: 4200, angle: 90 }, { type: 'flare', at: [800, 40], dur: 4000 }] }, { at: 200, sfx: 'bell', gain: 0.5 }],
        },
        {
          ...lens('dutch_combat', 780, { view: 60, y: 420, zoom: 1.24, rot: 14, to: { rot: -8 } }),
          cast: [zephyr(780, { props: ['bow'], pose: 'freefall', y: 760, expression: 'smirk', turn: 0.4 })],
          line: say('a2e8_s01_zephyr_01', 'zephyr', 'open_sky', 'Bright, reckless, already leaning backwards over the edge.', 'Sarado ang mga pinto? Mabuti na lang at may butas ang sahig!', 'The doors are shut? Then lucky for us the floor has a hole in it!', { at: 150 }),
          cues: [rush(0, 90, '200,240,235', 3000)],
        },
        // Who is this girl, and why is she holding on to him?
        {
          duration: 2600, ...lens('extreme_closeup', 800, { view: 20, y: 470, zoom: 1.8, rot: 6, to: { rot: -4, zoom: 1.95 } }),
          cast: [tala(700, { pose: 'cradle', y: 1080, expression: 'shout', turn: 0.6 }), actor('kaelen', 900, { props: [...spent], pose: 'curled', y: 1100, expression: 'closed', turn: -0.4, keys: [{ at: 1300, expression: 'shock' }] })],
          cues: [rush(0, 90, '255,220,150', 2600), glitch(700), cue(1300, 'heartbeat')],
        },
        kinetic({
          duration: 1500, ...lens('whip_pan_dash', 900, { view: -30, y: 440, zoom: 1.12, rot: 10, to: { x: 760, rot: -5 }, dur: 300, ease: 'burst' }),
          cast: [zephyr(260, { props: ['bow'], pose: 'dive', y: 380, turn: 0.8, expression: 'angry', keys: [{ at: 60, x: 760, y: 560, dur: 420, ease: 'burst', move: 'glide' }, { at: 500, pose: 'slamDown', dur: 80, ease: 'strike' }] }), mayari(1040, { pose: 'freefall', y: 520, expression: 'shock', keys: [{ at: 0, y: 760, dur: 900, ease: 'linear' }, { at: 900, y: 800, dur: 600, ease: 'out' }] })],
          cues: [rush(0, 70, '170,255,236', 700), cue(560, ['gale', 'bigHit'], [{ type: 'gale', at: [1040, 860], angle: -90, dur: 900, amount: 2 }, { type: 'windring', at: [1040, 820], angle: -90, dur: 900, amount: 1.3 }], { shake: 'heavy', kick: { angle: 90, power: 0.8 } })],
        }),
        {
          duration: 2400, ...lens('low_angle_hero', 860, { view: 10, y: 470, zoom: 1.24, to: { zoom: 1.32 } }),
          cast: [mayari(900, { pose: 'zero_g', y: 780, expression: 'shock', turn: -0.4, keys: [{ at: 300, y: 850, pose: 'crouch', dur: 900, ease: 'out' }, { at: 1500, pose: 'idle_breathe', expression: 'neutral', dur: 500 }] }), zephyr(640, { props: ['bow'], pose: 'crouch', turn: 0.7, expression: 'smirk' })],
          cues: [cue(0, 'gale', { type: 'gale', at: [900, 860], angle: -90, dur: 1300, amount: 1 }), cue(1150, 'step', { type: 'dust', at: [900, 850], amount: 0.6 })],
        },
        // The sword goes into the conduit, and the conduit screams all the way down.
        kinetic({
          duration: 1300, ...lens('z_depth_rush', 800, { view: 0, y: 430, zoom: 1.12, rot: -12, to: { rot: 6 }, dur: 520, ease: 'burst' }),
          cast: [act(armed(700, { y: 300, expression: 'shout', props: ['notes', 'baga', 'brandLit'] }), 'freefall', [100, 'COIL_WINDUP', null, 160, { y: 420 }], [330, 'thrustR', 760, 70, { y: 520 }]), tala(560, { pose: 'cradle', y: 320, expression: 'shock', turn: 0.8, keys: [{ at: 100, y: 540, x: 600, dur: 320, ease: 'strike' }] })],
          cues: [rush(0, 90, '255,214,140', 400), hit(400, [980, 420], 20, { blade: 'kaelen.tip', style: 'frost', stop: 100, sfx: 'anvil', vfx: { type: 'goldSparks', at: [980, 420], amount: 2.4 } }), cue(520, 'crackle', { type: 'grind', at: 'kaelen.tip', dur: 780 }, { tremor: { dur: 780, power: 0.5 } })].flat(),
        }),
        kinetic({
          duration: 1900, ...lens('dutch_combat', 800, { view: 24, y: 470, zoom: 1.1, rot: 8, to: { rot: -3 }, dur: 900, ease: 'burst' }),
          cast: [act(armed(780, { y: 420, expression: 'shout', props: ['notes', 'baga', 'brandLit'] }), 'thrustR', [0, null, 800, 1100, { y: 840, ease: 'linear', move: 'glide' }], [1120, 'SKID_RECOIL', 760, 420, { y: 850 }]), tala(620, { pose: 'cradle', y: 440, expression: 'angry', turn: 0.8, keys: [{ at: 0, y: 850, x: 600, dur: 1120, ease: 'linear', move: 'glide' }, { at: 1130, pose: 'crouch', x: 540, dur: 320, ease: 'burst' }] })],
          cues: [cue(0, ['crackle', 'chain'], [{ type: 'grind', at: 'kaelen.tip', dur: 1100 }, { type: 'goldSparks', at: [980, 500], amount: 2 }], { tremor: { dur: 1100, power: 0.5 } }), cue(1130, ['bigHit', 'step'], [{ type: 'kickup', at: [760, 850], amount: 2, angle: -30 }, { type: 'debris', at: [760, 840], amount: 0.8 }], { shake: 'heavy', kick: { angle: 90, power: 0.9 }, scar: { type: 'slice', at: [900, 30], size: 1.2 } })],
        }),
        {
          duration: 3400, ambience: 'undercloud', ...lens('high_angle_overlook', 800, { view: 30, y: 500, zoom: 1.12, to: { zoom: 1.03 } }),
          cast: [
            mayari(390, { ...deep('high_angle_overlook', 0.72), turn: 0.6, expression: 'shock' }), zephyr(560, { ...deep('high_angle_overlook', 0.74), props: ['bow'], turn: 0.6 }),
            armed(880, { ...deep('high_angle_overlook', 0.76), props: ['notes', 'baga'], pose: 'kneel_exhausted', expression: 'pain', turn: -0.3 }), tala(1030, { ...deep('high_angle_overlook', 0.74), pose: 'reach', expression: 'shock', turn: -0.6 }),
          ],
          cues: [cue(200, 'drip'), cue(900, 'hum'), cue(2100, 'heartbeat')],
        },
        {
          ...lens('extreme_closeup', 800, { view: -40, zoom: 2, y: 300 }), ambience: 'undercloud',
          cast: [kaelen(860, { expression: 'neutral', turn: -0.4 }), tala(630, { expression: 'shock', turn: 0.7 })],
          line: say('a2e8_s01_kaelen_01', 'kaelen', 'cavern', 'Plain and puzzled. He is describing a hole by its edges.', 'May umaga sana akong ikukuwento sa ’yo, Tala. Hindi ko na mahanap.', 'There was a morning I meant to tell you about, Tala. I cannot find it anymore.', { at: 500 }),
        },
        {
          ...lens('extreme_closeup', 700, { view: 40 }), ambience: 'undercloud',
          cast: [tala(700, { expression: 'sad', turn: 0.6, keys: [{ at: 2200, expression: 'cold' }] })],
          line: say('a2e8_s01_tala_01', 'tala', 'cavern', 'Swallows it. Then a promise, made like a threat.', 'Kung gayon, ako ang hahanap. Tumayo ka. Hindi pa tayo tapos bumagsak.', 'Then I will find it. Get up. We are not done falling.', { at: 400 }),
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'sa-ilalim-ng-ugat',
      title: { tl: 'Sa Ilalim ng Ugat', en: 'The Under-Roots' },
      card: { tl: 'Ang mga Ugat ng Arkitekto', en: 'The Architect\'s Under-Roots', baybayin: 'ᜂᜄᜆ᜔' },
      backdrop: { id: 'architect_under_roots', engine: 0.85 },
      ambience: 'engine',
      ambient: ['motes'],
      light: { rim: GOLD, side: 1, brightness: 0.94 },
      beats: staged('architect_under_roots', [
        {
          duration: 7600, ...lens('wide_establishing', 800, { view: 0, y: 380, zoom: 1.24, to: { y: 450, zoom: 1.0 }, ease: 'inOut', sweep: [-14, 8] }),
          cast: [mayari(420, { turn: 0.3, scale: 0.46, y: 820 }), tala(560, { turn: 0.3, scale: 0.46, y: 826 }), kaelen(1010, { turn: -0.3, scale: 0.46, y: 822 }), zephyr(1150, { turn: -0.3, scale: 0.46, y: 826 })],
          line: say('a2e8_s02_narrator_01', null, 'cavern', 'Awe curdling into nausea. He says "umiinom" as if he can hear it swallow.', 'Walang ugat ang lungsod sa langit. Mayroon itong bibig. At limang daang taon na itong umiinom.', 'The city in the sky has no roots. It has a mouth. And it has been drinking for five hundred years.', { at: 1100 }),
          cues: [{ at: 100, sfx: 'gong' }, { at: 900, sfx: 'hum' }, { at: 5600, sfx: 'heartbeat' }],
        },
        {
          ...GLOW, ...lens('low_angle_hero', 700, { view: 50, y: 380, zoom: 1.34 }),
          cast: [mayari(700, { props: ['tide'], expression: 'shock', turn: 0.4, pose: 'reach' })],
          line: say('a2e8_s02_mayari_01', 'mayari', 'cavern', 'Reading it the way one reads a wound.', 'Prana. Mula sa mga ilog, sa mga palayan, sa mga bata. Hinihigop nito ang buong kontinente.', 'Prana. From the rivers, the rice fields, the children. It is siphoning the entire continent.', { at: 400 }),
        },
        {
          ...GLOW, ...lens('extreme_closeup', 860, { view: 90 }),
          cast: [zephyr(860, { expression: 'sad', turn: -0.4, look: 0.5 })],
          line: say('a2e8_s02_zephyr_01', 'zephyr', 'cavern', 'No jokes. The real reason he is a thief comes out sideways.', 'Kaya pala. Sa amin, sampung taon nang walang hanging amihan.', 'So that is why. Back home, the monsoon wind has not come for ten years.', { at: 600 }),
        },
        {
          ...GLOW, ...lens('medium_two_shot', 800, { view: -40 }),
          cast: [tala(980, { expression: 'angry', turn: -0.4, look: 0.4 }), kaelen(600, { expression: 'cold', turn: 0.5 })],
          line: say('a2e8_s02_tala_01', 'tala', 'cavern', 'Reading the seals one by one. Each is a relative.', 'Limang selyo ang nakaukit sa makina. Lahat ng korona, pumirma.', 'Five seals are carved into the engine. Every crown signed.', { at: 400 }),
        },
        // Someone has been listening to them for a long time.
        {
          duration: 5200, ...THRONE, backdrop: { ...THRONE.backdrop, eyesAt: 2200 }, ambience: 'silence', ...lens('worm_eye_cathedral', 800, { view: 0, y: 380, zoom: 1.2, to: { y: 420, zoom: 1.02 }, ease: 'inOut' }),
          cues: [cue(300, 'hum'), cue(1500, 'heartbeat'), cue(2200, ['toll', 'glint'], undefined, { shake: 'light' }), cue(3600, 'heartbeat')],
        },
        {
          duration: 7400, ...THRONE, ...lens('low_angle_hero', 800, { view: 0, y: 420, zoom: 1.1, to: { zoom: 1.24 }, ease: 'inOut' }),
          cast: [arkitekto(800)],
          line: say('a2e8_s02_arkitekto_02', 'arkitekto', 'cavern', 'Calm, ancient, faintly amused. A host whose guests came by the wrong door.', 'Apat na bata. Limang korona ang pinagbati ko sa loob ng isang gabi, at apat na bata ang unang nakarating sa akin.', 'Four children. I made five crowns shake hands in a single night, and four children are the first to reach me.', { at: 700 }),
          cues: [cue(200, 'toll')],
        },
        {
          ...THRONE, ...lens('over_shoulder_left', 860, { view: 0, y: 400, zoom: 1.24 }),
          cast: [shoulder('kaelen', 'left'), arkitekto(960, { scale: 0.66, y: 850 })],
          line: say('a2e8_s02_kaelen_01', 'kaelen', 'cavern', 'Low and level. The hand has already found the hilt.', 'Ikaw ang nagpapainom sa makinang ito. Sino ka?', 'You are the one feeding this engine. Who are you?', { at: 300 }),
        },
        {
          duration: 9000, ...THRONE, ...lens('extreme_closeup', 800, { view: 0, y: 330, zoom: 1.7, to: { zoom: 1.9 } }),
          cast: [arkitekto(800)],
          line: say('a2e8_s02_arkitekto_03', 'arkitekto', 'cavern', 'Explains it as one explains gardening. No malice at all, which is the horror of it.', 'Isang hardinero. Itinanim ko ang malamig na digmaan ng limang kaharian. Ako ang nagbenta ng Bakal-Patay sa Maputlang Kaliskis. Ang takot ang pinakamabuting pataba.', 'A gardener. I planted the cold war of your five kingdoms. I sold the Pale Scale its Null-Iron. Fear is the finest fertilizer.', { at: 500 }),
          cues: [cue(300, 'hum'), cue(5000, 'heartbeat')],
        },
        {
          duration: 8400, ...THRONE, ...lens('wide_establishing', 800, { view: 0, y: 420, zoom: 1.16, to: { y: 450, zoom: 1.0 }, ease: 'inOut', sweep: [-6, 6] }),
          cast: [arkitekto(800, { scale: 0.58, y: 830 })],
          line: say('a2e8_s02_arkitekto_04', 'arkitekto', 'cavern', 'Counting ripe fruit. The voice warms only on the word "hinog".', 'Anim na Piraso ng Veritas. Bawat digmaan, bawat luha, nagpapahinog sa kanila. At heto ka, panday, dala ang ikaanim. Hinog na hinog.', 'Six Veritas Shards. Every war, every tear, ripens them. And here you are, smith, carrying the sixth. Perfectly ripe.', { at: 600 }),
          cues: [cue(200, 'choir', undefined, { gain: 0.5 }), cue(2400, 'glint'), cue(6200, 'heartbeat')],
        },
        {
          ...THRONE, ...lens('extreme_closeup', 780, { view: -90 }),
          cast: [mayari(780, { expression: 'angry', turn: 0.5 })],
          line: say('a2e8_s02_mayari_02', 'mayari', 'cavern', 'Quiet fury. Four hundred years of sealed ledgers have just been explained.', 'Ang kasunduan ng limang korona. Ikaw ang sumulat niyon.', 'The treaty of the five crowns. You wrote it.', { at: 300 }),
        },
        {
          duration: 7600, ...THRONE, ...lens('high_angle_overlook', 800, { view: 0, y: 500, zoom: 1.14, to: { zoom: 1.04 }, ease: 'inOut' }),
          cast: [arkitekto(800, { props: [], pose: 'loom', scale: 0.62, y: 830, keys: [{ at: 700, pose: 'command', dur: 700 }, { at: 5200, y: 300, opacity: 0, dur: 2200, ease: 'inOut', move: 'glide' }] })],
          line: say('a2e8_s02_arkitekto_01', 'arkitekto', 'cavern', 'Dry as paper. A host pleased that the guests have found the cellar.', 'Bumaba siya nang kusa. Gisingin ang bantay. Dahan-dahan. Huwag ninyong babasagin ang ikaanim.', 'It came down of its own accord. Wake the sentinel. Gently. Do not break the sixth.', { at: 900 }),
          cues: [{ at: 300, sfx: 'toll' }, { at: 5200, sfx: 'choir', vfx: { type: 'flare', at: [800, 160], dur: 2200 } }, { at: 5600, sfx: 'rumble', tremor: { dur: 1900, power: 0.5 } }],
        },
        kinetic({
          duration: 1700, ...GLOW, ambience: 'dread', ...lens('dutch_combat', 800, { view: 20, y: 440, zoom: 1.14, rot: -9, to: { rot: 4 }, dur: 520, ease: 'burst' }),
          cast: [mayari(330, { props: ['tide'], turn: 0.7, expression: 'angry', pose: 'guard' }), act(tala(560, { props: ['chakram', 'chakramA'], turn: 0.7, expression: 'angry' }), 'idle', [380, 'GUARD_LOW']), act(armed(800, { turn: 0.7 }), 'idle', [300, 'GUARD_LOW']), act(zephyr(1050, { props: ['bowDrawn'], turn: 0.7, expression: 'angry' }), 'idle', [460, 'draw'])],
          cues: [cue(0, 'rumble', { type: 'rocks', dur: 1600 }, { tremor: { dur: 1700, power: 0.6 } }), cue(320, 'glint'), cue(1200, 'roar')],
        }),
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'bantay-ugat',
      title: { tl: 'Ang Bantay-Ugat', en: 'The Root-Golem Sentinel' },
      backdrop: { id: 'architect_under_roots', engine: 0.9 },
      ambience: 'engine',
      ambient: ['ash'],
      light: { rim: GOLD, side: 1, brightness: 0.96 },
      beats: staged('architect_under_roots', [
        ...sentinel,
        lostMemory({
          backdrop: { id: 'forge', shutters: true, engine: undefined }, camera: { from: { x: 800, y: 227, zoom: 2.25 }, to: { zoom: 2.45 }, ease: 'linear' }, hold: 1500, burn: 1500,
          cast: [actor('daki', 800, { expression: 'warm', turn: 0.2 })], stage: { locationId: 'forge' },
        }),
        {
          backdrop: { engine: 0.3, breachAt: -9999, smashed: true }, light: { rim: STORM, side: 1, brightness: 0.95 }, ...lens('low_angle_hero', 620, { view: 0, y: 520, zoom: 1.4 }),
          cast: [armed(620, { pose: 'kneel', expression: 'sad', turn: 0.2, keys: [{ at: 1900, expression: 'cold', look: 0.7 }] })],
          line: say('a2e8_s03_kaelen_04', 'kaelen', 'cavern', 'A quiet vow to a face that is getting harder to see.', 'Nakikita pa kita, Tay. Malabo na. Pero nakikita pa kita.', 'I can still see you, Father. You are fading. But I can still see you.', { at: 500 }),
          cues: [{ at: 400, sfx: 'thunder', gain: 0.5 }],
        },
        {
          duration: 4600, backdrop: { engine: 0.2, breachAt: -9999, smashed: true }, light: { rim: STORM, side: 1, brightness: 0.9 }, ambient: ['rain'], ...lens('worm_eye_cathedral', 800, { view: 0, y: 420, zoom: 1.2, to: { y: 380, zoom: 1.06 }, ease: 'inOut' }),
          cast: [zephyr(620, { turn: 0.3, scale: 0.6, y: 840 }), armed(760, { turn: 0.2, scale: 0.6, y: 846, pose: 'rest', expression: 'cold' }), tala(900, { turn: -0.2, scale: 0.6, y: 840 }), mayari(1040, { turn: -0.3, scale: 0.6, y: 846 })],
          cues: [cue(300, 'thunder', { type: 'flare', at: [800, 120], dur: 2600 }), cue(2400, 'drip'), cue(3300, 'bell', undefined, { gain: 0.6 })],
        },
      ]),
    },
  ],
};
