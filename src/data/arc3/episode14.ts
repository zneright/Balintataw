import type { Beat, Episode } from '../../types/episode';
import { act, cue, echoes } from '../moves';
import { lens, say, shoulder, staged } from '../shots';
import { twinsFight } from './fights/twins';
import { ICE, LUNAR, kaelen, kaelo, mayari, soren, tala, vesper, zephyr } from './kit';

const HUSH = { ambience: 'silence' } satisfies Partial<Beat>;
const BRIDGE = { locationId: 'glacier_fortress_bridge', backdrop: { alarm: true }, ambience: 'storm', light: { rim: ICE, side: 1, brightness: 0.98 }, wind: -0.0014 } as const satisfies Partial<Beat>;

export const episode14: Episode = {
  id: 'arc3-ep14',
  number: 14,
  title: { tl: 'Ang Kuta ng Yelo at Bakal', en: 'The Fortress of Ice and Iron' },
  synopsis: {
    tl: 'Sa ilalim ng Kuta, umiiyak ang mga tanikala. Sa ibabaw nito, dalawang higante ang naging pader. At may tulay na kailangang bantayan ng tatlong kaharian.',
    en: 'Beneath the Fortress, the chains are weeping. Above it, two giants have made themselves a wall. And three kingdoms have one bridge to hold.',
  },
  endCard: { kicker: { tl: 'Itutuloy', en: 'To Be Continued' }, tl: 'Ang Tinig sa Loob ng Kulungan', en: 'The Voice Inside the Cage', baybayin: 'ᜆᜒᜈᜒᜄ᜔' },
  scenes: [
    {
      id: 'mga-libingan-ng-paglilinis',
      title: { tl: 'Ang mga Libingan ng Paglilinis', en: 'The Purge Catacombs' },
      card: { tl: 'Ang Kuta ng Yelo at Bakal', en: 'The Fortress of Ice and Iron', baybayin: 'ᜊᜃᜎ᜔' },
      backdrop: { id: 'purge_catacombs' },
      ambience: 'cavern',
      ambient: ['motes'],
      light: { rim: '#8fd8ff', side: 1, brightness: 0.88 },
      beats: staged('purge_catacombs', [
        // 1. Five people, one breath of fog each.
        {
          duration: 6400, ...lens('worm_eye_cathedral', 800, { view: 0, y: 440, zoom: 1.2, to: { y: 420, zoom: 1.0 }, dur: 6000, ease: 'inOut', sweep: [-9, 9] }),
          cast: [zephyr(1160, { props: ['bow'], scale: 0.6, y: 862, turn: -0.2, expression: 'cold', pose: 'crouch' }), mayari(1010, { scale: 0.6, y: 856, turn: -0.1, expression: 'sad', keys: [{ at: 0, x: 960, dur: 5600, ease: 'linear', move: 'walk' }] }), tala(560, { scale: 0.62, y: 860, turn: 0.2, keys: [{ at: 0, x: 620, dur: 5600, ease: 'linear', move: 'walk' }] }), soren(850, { scale: 0.68, y: 872, turn: -0.2, keys: [{ at: 0, x: 830, dur: 5600, ease: 'linear', move: 'walk' }] }), kaelen(720, { scale: 0.66, y: 876, turn: 0.2, expression: 'cold', keys: [{ at: 0, x: 730, dur: 5600, ease: 'linear', move: 'walk' }] })],
          cues: [cue(200, 'drip'), ...[900, 1900, 2900, 3900].map((at) => cue(at, 'step', undefined, { gain: 0.4 })), cue(2400, 'drip'), cue(4300, 'chain', undefined, { gain: 0.4 })],
        },
        // 2. What the white coats call it.
        {
          duration: 8600, ...lens('medium_two_shot', 800, { view: 62, y: 390, zoom: 1.24, to: { zoom: 1.36 }, sweep: [-6, 6] }),
          cast: [soren(640, { turn: 0.3, pose: 'rest', keys: [{ at: 2600, look: 0.5 }, { at: 5200, expression: 'sad', look: -0.3 }] }), mayari(1000, { turn: -0.6, pose: 'rest', expression: 'sad', keys: [{ at: 4800, expression: 'shock' }] })],
          line: say('a3e14_s01_soren_01', 'soren', 'cavern', 'Barely above a murmur, and every word distinct. He walked guard here once.', 'Dito dinadala ang mga ayaw lumuhod. Paglilinis ang tawag nila. Walang lumalabas na buhay, pero laging may bagong tanikala.', 'This is where they bring those who will not kneel. They call it cleansing. No one comes out alive, yet there are always new chains.', { at: 700 }),
          cues: [cue(400, 'drip'), cue(5600, 'chain', undefined, { gain: 0.5 })],
        },
        // 3. He is the only one who has stopped walking.
        {
          duration: 5000, ...HUSH, ...lens('extreme_closeup', 760, { view: -58, zoom: 1.94, to: { zoom: 2.2 } }), light: { rim: '#ffcf6a', side: -1, brightness: 0.94 },
          cast: [kaelen(760, { turn: 0.4, expression: 'cold', pose: 'rest', keys: [{ at: 1000, expression: 'shock', look: 0.7 }, { at: 3000, look: -0.6 }] })],
          cues: [cue(700, 'choir', { type: 'choir', at: [1000, 420], dur: 4200, amount: 0.5 }, { gain: 0.35 }), cue(1800, 'chain', undefined, { gain: 0.4 }), cue(2600, 'heartbeat'), cue(3400, 'choir', undefined, { gain: 0.3 })],
        },
        // 4. He puts his hand on the iron, and it is warm.
        {
          duration: 8400, ...HUSH, ...lens('over_shoulder_right', 780, { view: -78, y: 380, zoom: 1.2, to: { zoom: 1.36 } }), light: { rim: '#ffcf6a', side: -1, brightness: 0.96 },
          cast: [shoulder('soren', 'right'), kaelen(700, { props: ['notes', 'brandLit', 'bagaBack'], turn: -0.4, expression: 'shock', pose: 'reach', keys: [{ at: 3800, expression: 'pain' }] })],
          line: say('a3e14_s01_kaelen_01', 'kaelen', 'cavern', 'Full voice held down. Listening more than speaking; the last sentence is the horror arriving.', 'May umiiyak sa loob ng mga tanikala. Hindi bakal ito, Soren. Mga buto ito. Mga buto ng Karimlan.', 'Something is weeping inside the chains. This is not iron, Soren. These are bones. The bones of Karimlan.', { at: 900 }),
          cues: [cue(300, ['chain', 'choir'], [{ type: 'solar', at: [900, 470], dur: 7600, amount: 0.3 }, { type: 'whip', at: [900, -80], to: [905, 980], dur: 8400, hold: true, amount: 1.4 }], { gain: 0.4 }), cue(4200, 'heartbeat'), cue(6000, 'heartbeat')],
        },
        // 5. He looks at what is wrapped round his own two wrists.
        {
          duration: 7400, ...HUSH, ...lens('low_angle_hero', 840, { view: 20, y: 265, zoom: 1.4, to: { zoom: 1.58 } }),
          cast: [soren(840, { turn: -0.2, expression: 'shock', pose: 'offer', tremble: 1.2, keys: [{ at: 2800, expression: 'pain' }, { at: 5200, pose: 'rest', dur: 500, expression: 'cold' }] })],
          line: say('a3e14_s01_soren_02', 'soren', 'cavern', 'Quiet. Ten years of his own work rearranged in one second. He does not let himself off.', 'Sampung taon ko silang suot sa mga bisig ko. Sampung taon ko silang inihahampas sa iba.', 'Ten years I have worn them on my arms. Ten years I have struck others with them.', { at: 900 }),
          cues: [cue(500, 'chain', { type: 'solar', at: 'soren.hand', dur: 6400, amount: 0.25 }), cue(3000, 'heartbeat')],
        },
        // 6. The bridge, and every bell in the north.
        (() => {
          const run = act(kaelen(190, { scale: 0.7 }), 'DASH_LUNGE', [200, null, 800, 1500, { ease: 'linear' }], [1720, 'SKID_RECOIL', 860, 420, { ease: 'out' }]);
          return {
            duration: 4200, combat: true, ...BRIDGE, ...lens('high_angle_overlook', 800, { view: 0, y: 470, zoom: 1.24, to: { y: 440, zoom: 1.0 }, dur: 2400, ease: 'burst', sweep: [-10, 6] }),
            cast: [act(mayari(-420, { scale: 0.64 }), 'DASH_LUNGE', [200, null, 190, 1600, { ease: 'linear' }], [1840, 'GUARD_LOW']), act(zephyr(-220, { scale: 0.66 }), 'DASH_LUNGE', [200, null, 390, 1560, { ease: 'linear' }], [1800, 'GUARD_LOW']), act(tala(-20, { scale: 0.66 }), 'DASH_LUNGE', [200, null, 590, 1520, { ease: 'linear' }], [1760, 'GUARD_LOW']), echoes(run, 3, 70), run, act(soren(450, { scale: 0.71 }), 'DASH_LUNGE', [200, null, 1060, 1480, { ease: 'linear' }], [1700, 'SKID_RECOIL', 1120, 420, { ease: 'out' }])].flat(),
            cues: [cue(80, ['bell', 'gong'], undefined, { flash: 'ember', shake: 'light' }), cue(700, 'bell'), cue(1300, 'bell'), cue(1760, 'step', { type: 'kickup', at: [860, 850], amount: 1.4, angle: 0 }), cue(1900, 'bell'), cue(2600, ['bell', 'thunder'], undefined, { flash: 'white', gain: 0.7 }), cue(3300, 'bell')],
          } satisfies Beat;
        })(),
        // 7. The road north closes.
        {
          duration: 3800, combat: true, ...BRIDGE, ...lens('low_angle_hero', 1000, { view: 0, y: 400, zoom: 1.16, to: { y: 430, zoom: 1.0 }, dur: 1500, ease: 'burst', sweep: [-8, 8] }),
          cast: [act(kaelo(960, { y: -260 }), 'slamUp', [420, 'crouch', 960, 260, { y: 880, ease: 'strike' }], [1400, 'loom', null, 500]), act(vesper(1230, { y: -340 }), 'slamUp', [560, 'crouch', 1230, 260, { y: 880, ease: 'strike' }], [1500, 'loom', null, 500]), act(kaelen(480, { scale: 0.74 }), 'GUARD_LOW', [700, 'SKID_RECOIL', 380, 360, { ease: 'out' }]), act(soren(620, { scale: 0.76 }), 'GUARD_LOW', [700, 'SKID_RECOIL', 540, 360, { ease: 'out' }])],
          cues: [cue(300, 'whoosh'), cue(680, ['bigHit', 'anvil', 'door'], [{ type: 'debris', at: [960, 830], amount: 2.4, color: '70,70,96' }, { type: 'dust', at: [960, 840], amount: 2, color: '220,234,252' }], { shake: 'cataclysm', hitStop: 90, flash: 'invert', scar: { type: 'crater', at: [960, 10], size: 1.6 } }), cue(820, ['bigHit', 'gong'], [{ type: 'debris', at: [1230, 830], amount: 2.4, color: '70,70,96' }, { type: 'ring', at: [1100, 600], amount: 2, color: '214,200,255' }], { shake: 'cataclysm', hitStop: 90, scar: { type: 'crater', at: [1230, 10], size: 1.6 } }), cue(1700, ['hum', 'chain'], [{ type: 'drain', at: 'kaelo.chest', dur: 2000, color: '206,180,255', amount: 1.4 }, { type: 'drain', at: 'vesper.chest', dur: 2000, color: '206,180,255', amount: 1.4 }]), cue(2600, 'bell')],
        },
        // 8. Somebody has to be left behind, so she does it out loud and first.
        (() => {
          const k = act(kaelen(700, { scale: 0.92, turn: -0.4, expression: 'shock' }), 'GUARD_LOW', [5900, 'DASH_LUNGE', 1620, 520, { turn: 0.8, expression: 'angry', ease: 'burst' }]);
          const s = act(soren(980, { scale: 0.94, turn: -0.5 }), 'GUARD_LOW', [5800, 'DASH_LUNGE', 1720, 520, { turn: 0.8, ease: 'burst' }]);
          return {
            duration: 7000, ...BRIDGE, light: { rim: '#ff8a6a', side: -1, brightness: 1 }, ...lens('dutch_combat', 760, { view: -12, y: 410, zoom: 1.08, rot: 5, to: { rot: -2, zoom: 1.14 }, ease: 'inOut' }),
            cast: [mayari(180, { scale: 0.88, pose: 'guard', turn: 0.7 }), act(tala(430, { expression: 'shout', turn: 0.7 }), 'reach', [3600, 'GUARD_LOW', null, 300, { expression: 'angry' }]), k, s],
            line: say('a3e14_s01_tala_01', 'tala', 'open_sky', 'A princess giving a battlefield order over sirens. Fast, bright, not open to discussion.', 'Kaelen, Soren, takbo! Hanapin ninyo si Lira. Amin ang tulay na ito!', 'Kaelen, Soren, run! Find Lira. This bridge is ours!', { at: 500 }),
            cues: [cue(200, 'bell'), cue(1900, 'bell'), cue(3600, ['ignite', 'glint'], { type: 'mandala', at: [430, 430], kingdom: 'fire', dur: 3300, amount: 1 }), cue(5820, ['whoosh', 'step'], [{ type: 'speedlines', dur: 520, angle: 0 }, { type: 'kickup', at: [900, 850], amount: 1.6, angle: 180 }], { shake: 'light' })],
          } satisfies Beat;
        })(),
      ]),
    },
    {
      id: 'ang-korong-bakal',
      title: { tl: 'Ang Korong Bakal', en: 'The Iron Choir' },
      backdrop: { id: 'glacier_fortress_bridge' },
      ambience: 'storm',
      light: { rim: LUNAR, side: 1, brightness: 0.98 },
      beats: staged('glacier_fortress_bridge', twinsFight),
    },
  ],
};
