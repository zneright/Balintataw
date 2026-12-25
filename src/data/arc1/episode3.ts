import type { Beat, Cue, Episode } from '../../types/episode';
import { impactFrame } from '../../engine/SakugaCombatEngine';
import { kinetic } from '../combat';
import { actor, deep, lens, say, shoulder, staged } from '../shots';
import { drakeHunt } from './fights/drakes';

const QUARTZ = '#8fd8ff';
const GOLD = '#ffcf6a';
const ALYA = { as: { tl: '"Alya"', en: '"Alya"' } };
const steps = (gain: number, ...at: number[]): Cue[] => at.map((t) => ({ at: t, sfx: 'step', gain }));
/** Inside the Seal of Hours. */
const SEAL = { ambience: 'shrine', ambient: ['motes'], gravity: 0.05, light: { rim: GOLD, side: 1, brightness: 0.92 } } as const satisfies Partial<Beat>;

export const episode3: Episode = {
  id: 'arc1-ep3',
  number: 3,
  title: { tl: 'Sa Ilalim ng Ugat ng Basalto', en: 'Beneath the Basalt Root' },
  synopsis: {
    tl: 'Sa ilalim ng pandayan, isang lihim na binabantayan ng bulag at gutom. At sa ilalim ng lihim, isang pagbagsak na nakalimutang bumagsak.',
    en: 'Beneath the forge lies a secret, guarded by things both blind and hungry. And beneath the secret, a fall that forgets to fall.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 4', en: 'To be continued in Episode 4:' }, tl: 'Ang Dambana ng Anim na Korona', en: 'The Shrine of Six Crowns', baybayin: 'ᜇᜋ᜔ᜊᜈ' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'ang-bibig-ng-lagusan',
      title: { tl: 'Ang Bibig ng Lagusan', en: 'The Tunnel Mouth' },
      backdrop: { id: 'basalt_quartz_mines', mouth: true },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: '#ffa04a', side: 1, brightness: 0.86 },
      beats: staged('basalt_quartz_mines', [
        {
          duration: 6000,
          ...lens('wide_establishing', 800, { sweep: [-10, 4], y: 450, zoom: 1.16, to: { y: 425, zoom: 1.04 }, ease: 'inOut' }),
          cast: [
            actor('lira', 560, { pose: 'idle_breathe', expression: 'sad', turn: 0.6 }),
            actor('kaelen', 690, { props: ['bagaBack'], pose: 'idle_breathe', expression: 'sad', turn: 0.8 }),
            actor('daki', 930, { pose: 'idle_breathe', expression: 'warm', turn: -0.8 }),
          ],
          line: say('a1e2_s03_narrator_10', null, 'open_sky', 'The elder, very quiet. This happened before the door came down; let us feel the clock run backward.', 'Bago bumagsak ang pinto ng pandayan, may isa pang pintong isinara.', 'Before the door of the forge came down, there was another door that was closed.', { at: 900 }),
          cues: [{ at: 300, sfx: 'crackle', gain: 0.5 }, { at: 4200, sfx: 'drip' }],
        },
        {
          ...lens('over_shoulder_right', 720, { view: 12, sweep: [6, -2] }),
          cast: [actor('kaelen', 690, { props: ['bagaBack'], pose: 'grab', expression: 'pain', turn: 0.7 }), shoulder('daki', 'right')],
          line: say('a1e2_s03_kaelen_10', 'kaelen', 'cavern', 'Bargaining, fast, already knowing the answer.', 'Tatlo tayong pumasok, Ama. Tatlo tayong lalabas.', 'Three of us came in, Father. Three of us are walking out.', { at: 250 }),
        },
        {
          // All of a smith's weight behind one open hand.
          ...lens('low_angle_hero', 800, { view: -8, sweep: [10, -8], y: 440, zoom: 1.22, to: { x: 740, zoom: 1.12 }, dur: 1500, ease: 'out' }),
          cast: [
            actor('kaelen', 660, { props: ['bagaBack'], pose: 'grab', expression: 'pain', turn: 0.8, keys: [{ at: 760, pose: 'recoil_skid', expression: 'shock', dur: 90, ease: 'linear' }, { at: 770, x: 360, dur: 620, ease: 'out', move: 'skid' }] }),
            actor('daki', 900, { pose: 'coil_anticipation', expression: 'closed', turn: -0.8, keys: [{ at: 520, pose: 'shove', x: 860, expression: 'cold', dur: 240, ease: 'snap' }, { at: 1900, pose: 'loom', expression: 'sad', dur: 900 }] }),
          ],
          line: say('a1e2_s03_daki_10', 'daki', 'cavern', 'The order of a man who has given thousands, spoken to one. It costs him.', 'Takbo. At huwag kang lilingon, kahit marinig mo ako.', 'Run. And do not look back, even if you hear me.', { at: 1300 }),
          cues: [{ at: 520, sfx: 'step', shake: 'light', vfx: { type: 'kickup', at: 'daki.feet', amount: 1.6 } }, { at: 760, sfx: ['punch', 'whoosh'], shake: 'heavy', vfx: { type: 'dust', at: [620, 848], amount: 1 }, scar: { type: 'crater', at: [900, 0], size: 0.5 } }],
        },
        {
          duration: 4200, backdrop: { slabAt: 600 }, ambience: 'silence',
          ...lens('worm_eye_cathedral', 800, { y: 470, zoom: 1.06, to: { y: 450, zoom: 1.2 }, ease: 'inOut' }),
          cast: [actor('daki', 800, { ...deep('worm_eye_cathedral', 0.68), pose: 'reach', expression: 'sad', turn: -0.2, keys: [{ at: 1500, expression: 'warm', dur: 600 }] })],
          cues: [{ at: 600, sfx: ['rumble', 'door'], tremor: { dur: 2200, power: 0.4 }, vfx: { type: 'dust', at: [800, 780], amount: 1.4 } }, { at: 2700, sfx: 'bigHit', shake: 'heavy', vfx: { type: 'dust', at: [800, 780], amount: 1.6 } }],
        },
        {
          // On the forge side: a fist on the stone, and an old man learning how to breathe.
          duration: 4600, locationId: 'black_cinder_forge', backdrop: { mouth: false, trough: true }, ambience: 'silence', light: { rim: '#ffa04a', side: -1, brightness: 0.8 },
          ...lens('low_angle_hero', 800, { view: -20, y: 520, zoom: 1.5, to: { zoom: 1.62 } }),
          cast: [actor('daki', 800, { pose: 'kneel_exhausted', expression: 'closed', turn: 0.3, keys: [{ at: 1500, y: 858, dur: 900 }, { at: 2700, y: 850, dur: 1000 }] })],
          cues: [{ at: 700, sfx: 'punch', gain: 0.35, shake: 0.12 }, { at: 1500, sfx: 'heartbeat', gain: 0.8 }, { at: 2700, sfx: 'heartbeat', gain: 0.6 }, { at: 3900, sfx: 'heartbeat', gain: 0.4 }],
        },
        {
          backdrop: { slabAt: -1 }, ambience: 'cavern', ambient: ['motes'], light: { rim: QUARTZ, side: -1, brightness: 0.8 },
          ...lens('medium_two_shot', 780, { sweep: [-8, 6], y: 440 }),
          cast: [
            actor('kaelen', 860, { props: ['bagaBack'], pose: 'reachUp', expression: 'closed', turn: 0.5 }),
            actor('lira', 660, { pose: 'grab', expression: 'sad', turn: 0.7, keys: [{ at: 1700, turn: -0.6, dur: 500 }] }),
          ],
          line: say('a1e2_s03_lira_10', 'lira', 'cavern', 'She takes his sleeve because he will not move on his own.', 'Kuya... sabi niya, huwag lumingon.', 'Brother... he said not to look back.', { at: 900 }),
          cues: [{ at: 100, sfx: 'punch', gain: 0.35, shake: 0.12 }, { at: 700, sfx: 'heartbeat' }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'butiking-lungga',
      title: { tl: 'Mga Butiking-Lungga', en: 'The Cave-Drakes' },
      card: { tl: 'Sa Ilalim ng Bundok', en: 'Under the Mountain', baybayin: 'ᜎᜓᜅ᜔ᜄ' },
      backdrop: { id: 'basalt_quartz_mines' },
      ambience: 'cavern',
      light: { rim: QUARTZ, side: -1, brightness: 0.88 },
      beats: staged('basalt_quartz_mines', [
        {
          duration: 8200,
          ...lens('wide_establishing', 800, { sweep: [-26, 12], y: 330, zoom: 1.12, to: { y: 450, zoom: 1 }, ease: 'inOut' }),
          cast: [
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'walk_stride', turn: 0.7, look: -0.4, ...deep('wide_establishing', 0.55), keys: [{ at: 0, x: 860, dur: 6200, ease: 'linear', move: 'walk' }, { at: 6200, pose: 'idle_breathe', dur: 500 }] }),
            actor('lira', 560, { pose: 'walk_stride', expression: 'shock', turn: 0.7, look: -0.5, ...deep('wide_establishing', 0.55), keys: [{ at: 0, x: 780, dur: 6200, ease: 'linear', move: 'walk' }, { at: 6200, pose: 'idle_breathe', dur: 500 }] }),
          ],
          line: say('a1e2_s03_lira_01', 'lira', 'cavern', 'Small voice in a large dark. Holding his sleeve.', 'Kuya, bakit may riles dito? Sabi nila, sarado na ang minahang ito.', 'Brother, why are there rails here? They said this mine was closed.', { at: 2600 }),
          cues: [{ at: 200, sfx: 'choir', gain: 0.4 }, ...steps(0.4, 800, 1500, 2200, 2900, 3600), { at: 4300, sfx: 'drip' }, { at: 5600, sfx: 'glint', gain: 0.5 }],
        },
        {
          ...lens('low_angle_hero', 640, { view: 8, sweep: [10, -4], y: 430, zoom: 1.14 }),
          cast: [
            actor('lira', 880, { pose: 'idle_breathe', expression: 'shock', turn: -0.7, look: -0.7 }),
            actor('kaelen', 700, { props: ['bagaBack'], pose: 'kneel', expression: 'cold', turn: -0.7 }),
          ],
          line: say('a1e2_s03_kaelen_12', 'kaelen', 'cavern', 'A smith reading a break in metal. The last word lands late.', 'Putol ang ehe. Hindi ito kinalawang. Kinagat.', 'The axle is sheared through. It did not rust. It was bitten.', { at: 700 }),
          cues: [{ at: 400, sfx: 'step', gain: 0.5 }, { at: 2300, sfx: 'click', gain: 0.4 }],
        },
        {
          // She has been up there the whole time.
          ...lens('worm_eye_cathedral', 1160, { view: -16, sweep: [-8, 8], y: 330, zoom: 1.12, to: { x: 1000, y: 420, zoom: 1.02 }, dur: 1500, ease: 'inOut' }), backdrop: { scaffold: true },
          cast: [
            actor('kaelen', 700, { props: ['bagaBack'], pose: 'guard', expression: 'cold', turn: 0.8 }),
            actor('tala', 1280, { props: ['chakram'], pose: 'crouch', expression: 'neutral', turn: -0.7, y: 330, keys: [{ at: 500, pose: 'midair_acrobatic', dur: 200 }, { at: 560, x: 1010, y: 850, dur: 620, leap: 120, ease: 'linear', move: 'hop' }, { at: 1180, pose: 'crouch', dur: 60, ease: 'linear' }, { at: 1800, pose: 'idle_breathe', dur: 700, ease: 'over' }] }),
          ],
          line: say('a1e2_s03_tala_10', 'tala', 'cavern', 'Conversational, straight out of the landing. She enjoyed that.', 'Ang ingay ninyong maglakad. Dito kayo, may ipapakita ako.', 'You two walk so loudly. Come here, there is something I want you to see.', { ...ALYA, at: 1900 }),
          cues: [{ at: 480, sfx: 'whoosh' }, { at: 1180, sfx: ['step', 'punch'], shake: 'light', vfx: [{ type: 'kickup', at: [1010, 850], amount: 1.6 }, { type: 'dust', at: [1010, 850], amount: 0.7 }] }],
        },
        {
          duration: 5200, cameraAngle: 'extreme_closeup',
          insert: { id: 'crate-stamps' },
          line: say('a1e2_s03_tala_01', 'tala', 'cavern', 'Starts as inspection, ends as fury held behind the teeth.', 'Bakal-Patay. Selyo ng Imperyo. At sa ibabaw nito, selyo ng Kaliskis.', 'Null-Iron. The seal of the Empire. And stamped over it, the seal of the Scale.', { ...ALYA, at: 400 }),
          cues: [{ at: 250, sfx: 'crackle', gain: 0.7 }, { at: 1500, sfx: 'bigHit', shake: 0.35, gain: 0.7 }],
        },
        {
          backdrop: { crates: true }, ...lens('medium_two_shot', 800, { view: -40, sweep: [-5, 7] }),
          cast: [
            actor('tala', 1010, { props: ['flame'], expression: 'angry', turn: -0.6 }),
            actor('kaelen', 590, { props: ['bagaBack'], pose: 'crossed', expression: 'neutral', turn: 0.8 }),
          ],
          line: say('a1e2_s03_tala_02', 'tala', 'cavern', 'Bitter discovery. The word "digmaan" should taste foul.', 'Iisa ang nagbebenta ng sandata sa magkabilang panig. Kalakal lang pala ang digmaang ito.', 'One hand is selling arms to both sides. This war is nothing but trade.', ALYA),
        },
        {
          // Cold steel, near that iron, runs with water like a face.
          backdrop: { crates: true }, ambience: 'silence', ...lens('extreme_closeup', 760, { view: -70, y: 370, zoom: 1.5 }),
          cast: [actor('kaelen', 760, { props: ['baga'], pose: 'offer', expression: 'shock', turn: -0.4, look: -0.5 })],
          line: say('a1e2_s03_kaelen_11', 'kaelen', 'cavern', 'Whispered to the sword, not to anyone in the room.', 'Umiiyak ka na naman. Kilala mo ba ang bakal na ’to?', 'You are weeping again. Do you know this iron?', { at: 700 }),
          cues: [{ at: 0, vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 4200, amount: 0.8 } }, { at: 400, sfx: 'hum', gain: 0.6 }, { at: 1300, sfx: 'drip' }, { at: 2300, sfx: 'drip' }, { at: 3200, sfx: 'drip' }],
        },
        {
          backdrop: { crates: true }, ...lens('over_shoulder_right', 640, { view: 74 }),
          cast: [actor('kaelen', 620, { expression: 'cold', turn: 0.7 }), shoulder('tala', 'right')],
          line: say('a1e2_s03_kaelen_01', 'kaelen', 'cavern', 'Quiet trap. He has just caught her out.', 'Isang tingin mo lang, nakilala mo na ang selyo ng palasyo. Sino ka ba talaga, Alya?', 'One glance, and you knew the palace seal. Who are you really, Alya?'),
        },
        ...drakeHunt,
        {
          ...lens('medium_two_shot', 800, { view: 24, sweep: [6, -6] }),
          cast: [
            actor('kaelen', 640, { props: ['baga'], expression: 'neutral', turn: 0.7, keys: [{ at: 900, expression: 'smirk' }] }),
            actor('tala', 960, { props: ['chakram', 'chakramA'], expression: 'smirk', turn: -0.7 }),
          ],
          line: say('a1e2_s03_tala_05', 'tala', 'cavern', 'Out of breath and grinning before she can stop herself.', 'Hindi na masama, para sa walang ningas.', 'Not bad, for someone with no flame.', ALYA),
          cues: [{ at: 2100, sfx: 'rumble', tremor: { dur: 1400, power: 0.5 }, vfx: { type: 'rocks', dur: 1400 } }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'selyo-ng-oras',
      title: { tl: 'Selyo ng Oras', en: 'The Chrono-Seal' },
      backdrop: { id: 'chrono_seal_abyss', approach: [0.05, 0.12] },
      ambience: 'cavern',
      light: { rim: GOLD, side: 1, brightness: 0.86 },
      beats: staged('chrono_seal_abyss', [
        // The floor has carried enough today.
        kinetic({
          duration: 3000, locationId: 'basalt_quartz_mines', backdrop: { collapseAt: 700 }, light: { rim: QUARTZ, side: -1, brightness: 0.88 },
          ...lens('high_angle_overlook', 800, { sweep: [-6, 12], y: 470, zoom: 1.04, rot: 0, to: { y: 540, zoom: 1.24, rot: 9 }, ease: 'inOut' }),
          cast: [
            actor('lira', 640, { pose: 'recoil', expression: 'shout', turn: 0.6, tremble: 3, keys: [{ at: 1100, pose: 'freefall', dur: 160 }, { at: 1100, y: 1500, scale: 0.8, dur: 900, ease: 'linear', move: 'glide' }] }),
            actor('tala', 1130, { props: ['chakram'], pose: 'recoil', expression: 'shock', turn: -0.6, tremble: 3, keys: [{ at: 1500, pose: 'freefall', dur: 160 }, { at: 1500, y: 1500, scale: 0.8, dur: 900, ease: 'linear', move: 'glide' }] }),
            // He is still standing on stone when he decides.
            actor('kaelen', 960, { props: ['bagaBack'], pose: 'recoil', expression: 'shock', turn: -0.7, tremble: 3, keys: [{ at: 1250, pose: 'dash_lean_blur', x: 860, dur: 260, ease: 'out', move: 'dash' }, { at: 1560, pose: 'dive', expression: 'shout', x: 690, y: 1500, dur: 900, leap: 120, ease: 'linear' }] }),
          ],
          cues: [{ at: 0, sfx: 'rumble', gain: 1.3, tremor: { dur: 2900, power: 0.8 }, vfx: { type: 'rocks', dur: 2900 } }, { at: 700, sfx: ['bigHit', 'shatter'], shake: 'cataclysm', vfx: [{ type: 'dust', at: [800, 850], amount: 2 }, { type: 'debris', at: [800, 840], amount: 2 }] }, { at: 1560, sfx: 'whoosh' }],
        }),
        // Her line holds for one breath.
        kinetic({
          duration: 2100, ...lens('dutch_combat', 820, { view: 30, sweep: [-20, 16], y: 420, zoom: 1.12, rot: -10, to: { rot: 9, zoom: 1.2 } }),
          cast: [actor('tala', 760, { props: ['chakram'], pose: 'swing', expression: 'pain', turn: 0.6, y: 860, scale: 0.86, keys: [{ at: 0, x: 900, y: 820, dur: 1050, ease: 'inOut' }, { at: 1080, pose: 'freefall', expression: 'shock', dur: 200 }, { at: 1080, y: 1300, dur: 900, ease: 'linear' }] })],
          cues: [
            { at: 0, sfx: ['chain', 'clash'], vfx: [{ type: 'whip', at: 'tala.hand', to: [900, -120], dur: 2100, hold: true, breakAt: 1080 }, { type: 'speedlines', angle: 90, dur: 2000, color: '150,170,220' }] },
            { at: 700, sfx: 'chain', shake: 'light' }, { at: 1080, sfx: ['shatter', 'clash'], hitStop: 90, shake: 'heavy', flash: 'invert', vfx: { type: 'sparks', at: [900, 160], amount: 1.4 } },
          ],
        }),
        {
          duration: 3400, ...lens('high_angle_overlook', 800, { sweep: [-24, 24], y: 420, zoom: 1.08, rot: -9, to: { y: 460, zoom: 1.24, rot: 8 } }),
          cast: [
            actor('kaelen', 1080, { props: ['bagaBack'], pose: 'dive', expression: 'shout', scale: 0.8, y: 640, turn: -0.7, tremble: 3, keys: [{ at: 700, x: 830, y: 760, dur: 1100, ease: 'inOut' }, { at: 1800, pose: 'cradle', expression: 'closed', dur: 260, ease: 'snap' }] }),
            actor('lira', 660, { pose: 'freefall', expression: 'shout', scale: 0.8, y: 830, turn: 0.6, tremble: 3, keys: [{ at: 900, x: 780, y: 760, dur: 900, ease: 'inOut' }, { at: 1800, pose: 'curled', expression: 'closed', dur: 260, ease: 'snap' }] }),
          ],
          line: say('a1e2_s04_kaelen_01', 'kaelen', 'cavern', 'Full scream across empty air. The name breaks in the middle.', 'LIRA!', 'LIRA!', { at: 500 }),
          cues: [{ at: 0, sfx: 'whoosh', vfx: { type: 'speedlines', angle: 90, dur: 3300, color: '190,190,230' } }, { at: 1500, sfx: 'whoosh' }, { at: 1850, sfx: 'punch', gain: 0.5, shake: 'light' }],
        },
        { duration: 1500, ambience: 'silence', insert: { id: 'eyes', who: 'kaelen', look: [-0.6, 0], snapAt: 500 }, cues: [{ at: 500, sfx: 'heartbeat', flash: 'invert' }] },
        { duration: 4300, ambience: 'silence', insert: { id: 'time-seal' }, cues: [{ at: 250, sfx: 'freeze', flash: 'ember', shake: 0.5 }, { at: 900, sfx: 'gong', hitStop: 160 }, { at: 1750, sfx: 'glint', gain: 0.4 }, { at: 2600, sfx: 'glint', gain: 0.4 }] },
        {
          // Everything that was falling is waiting.
          duration: 7600, ...SEAL, backdrop: { frozen: true, approach: [0.1, 0.4] },
          ...lens('worm_eye_cathedral', 800, { sweep: [-30, 26], y: 430, zoom: 1.24, rot: 6, to: { y: 400, zoom: 1.02, rot: -2 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1210, { props: ['chakram'], pose: 'zero_g', expression: 'shock', scale: 0.62, y: 720, turn: -0.7, keys: [{ at: 0, y: 650, dur: 7400, ease: 'linear' }] }),
            actor('kaelen', 730, { props: ['bagaBack'], pose: 'cradle', expression: 'pain', scale: 0.74, y: 800, turn: 0.6, keys: [{ at: 0, y: 740, dur: 7400, ease: 'linear' }] }),
            actor('lira', 800, { pose: 'curled', expression: 'shock', scale: 0.74, y: 760, turn: -0.5, keys: [{ at: 0, y: 700, dur: 7400, ease: 'linear' }] }),
          ],
          line: say('a1e2_s04_narrator_01', null, 'open_sky', 'Slow, weightless. Every comma is a stone hanging in the air.', 'At tumigil ang mga bato. Tumigil ang alikabok. Pati ang pagbagsak, nakalimutang bumagsak.', 'And the stones stood still. The dust stood still. Even the falling forgot to fall.', { at: 900 }),
          cues: [{ at: 0, flash: 'white', vfx: { type: 'rubble', at: [800, 430], amount: 1.2 } }, { at: 60, vfx: { type: 'shards', at: [800, 420], amount: 1.4, color: '120,104,160' } }, { at: 200, vfx: { type: 'aura', at: 'kaelen.handB', dur: 7000, amount: 0.45, color: '255,206,100' } }],
        },
        {
          ...SEAL, backdrop: { frozen: true, approach: [0.4, 0.45] }, ...lens('medium_two_shot', 940, { view: 50, sweep: [-10, 8], y: 340, zoom: 1.6 }),
          cast: [actor('tala', 940, { props: ['chakram'], pose: 'zero_g', expression: 'shock', turn: -0.8, y: 830, keys: [{ at: 1500, expression: 'cold' }] })],
          line: say('a1e2_s04_tala_01', 'tala', 'cavern', 'All her training gone. A girl who read forbidden books, seeing one come true.', 'Selyo ng Oras... Limang daang taon nang walang nakagagawa niyan.', 'A Chrono-Seal... No one has cast one in five hundred years.', ALYA),
          cues: [{ at: 0, vfx: { type: 'rubble', at: [900, 430], amount: 0.6 } }],
        },
        {
          ...SEAL, backdrop: { frozen: true, approach: [0.45, 0.5] }, ...lens('extreme_closeup', 700, { view: -40, y: 350, zoom: 1.7 }),
          cast: [actor('kaelen', 700, { props: ['bagaBack'], pose: 'reachUp', expression: 'pain', turn: 0.4, tremble: 2.4 })],
          line: say('a1e2_s04_kaelen_02', 'kaelen', 'cavern', 'Through clenched teeth. Something is using his arm and he cannot stop it.', 'Hindi ako ang gumagawa nito. At hindi ko na... kayang... pigilan.', 'I\'m not the one doing this. And I can\'t... hold it... much longer.'),
          cues: [{ at: 300, vfx: { type: 'aura', at: 'kaelen.handB', dur: 3600, amount: 0.5, color: '255,206,100' } }, { at: 1500, sfx: 'glint', gain: 0.4 }, { at: 2400, sfx: 'crackle' }],
        },
        {
          duration: 8200, ...SEAL, backdrop: { frozen: true, approach: [0.35, 1] },
          ...lens('wide_establishing', 800, { sweep: [16, 0], y: 500, zoom: 1.04, to: { y: 390, zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1010, { silhouette: true, scale: 0.3, y: 560, pose: 'zero_g', turn: -0.6, keys: [{ at: 0, y: 690, dur: 8000, ease: 'linear' }] }),
            actor('kaelen', 780, { props: ['bagaBack'], silhouette: true, scale: 0.3, y: 540, pose: 'cradle', turn: 0.6, keys: [{ at: 0, y: 670, dur: 8000, ease: 'linear' }] }),
            actor('lira', 806, { silhouette: true, scale: 0.3, y: 524, pose: 'curled', turn: -0.5, keys: [{ at: 0, y: 654, dur: 8000, ease: 'linear' }] }),
          ],
          line: say('a1e2_s04_narrator_02', null, 'open_sky', 'Awe, then dread. Name the shrine as if it might answer.', 'At sa pusod ng bundok, nakabitin na parang itim na araw: ang Baligtad na Dambana ng Ikaanim na Eklipse.', 'And in the mountain\'s heart, hung like a black sun: the Inverted Shrine of the Sixth Eclipse.', { at: 1000 }),
          cues: [{ at: 400, sfx: 'gong' }, { at: 3200, sfx: 'choir', gain: 0.5 }, { at: 6900, sfx: 'rumble', gain: 0.6, shake: 0.4 }],
        },
        {
          // Weight comes back all at once.
          duration: 3300, locationId: 'eclipse_shrine_hall', backdrop: { runes: 0.15 }, ambience: 'silence', ambient: ['motes'], gravity: { from: 0.05, to: 1, at: 1100 }, light: { rim: GOLD, side: 1, brightness: 0.84 },
          ...lens('low_angle_hero', 800, { sweep: [10, -6], y: 400, zoom: 1.06, to: { y: 470, zoom: 1.12 }, dur: 1800, ease: 'inOut' }),
          cast: [
            actor('tala', 1160, { props: ['chakram'], pose: 'zero_g', expression: 'shock', turn: -0.7, y: 640, keys: [{ at: 1120, y: 850, dur: 230, ease: 'linear' }, { at: 1340, pose: 'crouch', expression: 'pain', dur: 60, ease: 'linear' }] }),
            actor('kaelen', 640, { props: ['bagaBack'], pose: 'cradle', expression: 'closed', turn: 0.6, y: 660, keys: [{ at: 1120, y: 850, dur: 230, ease: 'linear' }, { at: 1340, pose: 'kneel_exhausted', expression: 'pain', dur: 80, ease: 'linear' }] }),
            actor('lira', 730, { pose: 'curled', expression: 'closed', turn: -0.6, y: 620, keys: [{ at: 1120, y: 850, dur: 230, ease: 'linear' }, { at: 1340, pose: 'crouch', dur: 100 }] }),
          ],
          cues: [{ at: 0, vfx: { type: 'rubble', at: [800, 400], amount: 1.3 } }, { at: 700, sfx: 'glint' }, { at: 1100, sfx: 'shatter', gain: 0.7 }, { ...impactFrame(1350, [800, 800], 90, 'heavy', { sfx: ['rumble'], scar: [{ type: 'crater', at: [640, 0], size: 0.8 }, { type: 'crater', at: [1160, 0], size: 0.6 }] }), tremor: { dur: 1100, power: 0.5 } }],
        },
        {
          // Far above, somebody has followed the hole to its edge.
          locationId: 'basalt_quartz_mines', backdrop: { collapseAt: -1 }, ambience: 'dread', ambient: ['motes'], light: { rim: '#9fb8ea', side: 1, brightness: 0.8 },
          ...lens('high_angle_overlook', 900, { view: 28, sweep: [14, -6], y: 420, zoom: 1.34, to: { x: 800, y: 500, zoom: 1.06 }, ease: 'inOut' }),
          cast: [
            actor('hound', 1500, { ...deep('high_angle_overlook', 0.94), pose: 'loom', turn: -0.6 }),
            actor('soren', 1230, { props: ['chains'], pose: 'idle_breathe', expression: 'cold', turn: -0.7, y: 800, keys: [{ at: 900, pose: 'crouch', dur: 900 }] }),
          ],
          line: say('a1e2_s04_soren_10', 'soren', 'cavern', 'Looking down into the dark. He ought to be reporting this. He is counting how far they fell.', 'Nahulog sila sa lugar na wala sa kahit anong mapa. Ibaba ang mga kadena.', 'They have fallen to a place that is on no map. Lower the chains.', { at: 1700 }),
          cues: [{ at: 700, sfx: 'step', gain: 0.6 }, { at: 1600, sfx: 'chain', gain: 0.6, vfx: { type: 'debris', at: [1040, 830], amount: 0.4 } }, { at: 4300, sfx: ['chain', 'gong'] }],
        },
      ]),
    },
  ],
};
