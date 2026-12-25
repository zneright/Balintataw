import type { Beat, CastMember, Episode } from '../../types/episode';
import { smear, strike } from '../../engine/SakugaCombatEngine';
import { scenePlan } from '../plan';
import { actor, deep, hammering, lens, level, say, shoulder, staged } from '../shots';
import { angLamat } from './more';

const EMBER = '#ff8a3c';
const MOON = '#9fb8ea';
const WHITE = '#dfeaff';
const ALYA = { as: { tl: '"Alya"', en: '"Alya"' } };
const duetStrikes = [1500, 2700, 3900, 5100, 6100, 7100, 8000, 9100];
const steps = (gain: number, ...at: number[]) => at.map((t) => ({ at: t, sfx: 'step' as const, gain }));
/** Boots and Null-Iron: how Soren sounds before he is seen. */
const tread = (gain: number, ...at: number[]) => at.map((t) => ({ at: t, sfx: ['step', 'chain'] as ('step' | 'chain')[], gain }));
const memory = {
  locationId: 'burning-village', ambience: 'memory', ambient: ['ash', 'embers'], grade: 'sepia', light: { rim: '#ffd08a', side: 1, brightness: 1 },
} as const satisfies Partial<Beat>;
/** Everyone in the house, on their own floor. Nobody but us can see all three. */
const house = (o: { soren?: Partial<CastMember> } = {}) => [
  actor('soren', 940, { ...level('floor'), props: ['chains'], pose: 'loom', expression: 'cold', turn: -0.7, ...o.soren }),
  actor('kaelen', 700, { ...level('floor'), pose: 'rest', expression: 'cold', turn: 0.7 }),
  actor('daki', 580, { ...level('floor'), pose: 'crossed', expression: 'neutral', turn: 0.8 }),
  actor('lira', 760, { ...level('cellar'), props: ['bagaBack'], pose: 'heels', expression: 'shock', turn: 0.4, look: 0.5, tremble: 0.8, shade: 0.55 }),
  actor('tala', 800, { ...level('rafters'), props: ['hood', 'chakram'], pose: 'heels', expression: 'cold', turn: 0.5, shade: 0.72, eyeGlow: '#ff3a48' }),
];

/** One boot between the shoulder blades. */
const stomp = strike({
  at: 1500, where: [800, 650], angle: 80, weight: 'final', style: 'steel', pivot: [860, 430], radius: 10, sweep: 1, x: 850,
  poses: { coil: 'stomp', land: 'loom', settle: 'command' }, sfx: ['bigHit', 'step'],
  vfx: [{ type: 'mud', at: [800, 720], amount: 2 }], scar: [{ type: 'crater', at: [760, 10], size: 1.2 }],
});

/** The night before they were to leave. Kaelen on the left, whoever comes in at the doors on the right. */
const night = scenePlan({ kaelen: [400, 40], daki: [-60, 230], tala: [750, 900], lira: [700, 120] });
const sealed = scenePlan({ kaelen: [440, 40], tala: [1060, 60], lira: [1500, -420], daki: [750, 900] }, { kaelen: { props: ['bagaBack'], pose: 'idle_breathe' }, tala: { pose: 'idle_breathe' } });
/** The way out: a hole behind the trough, and four people round it. */
const lagusan = scenePlan({ daki: [470, 60], kaelen: [760, 60], lira: [900, 200], tala: [1080, 120], vane: [760, 1000] });
/** The questioning. The house stands on the left, the uniform on the right, the doors behind them all. */
const asked = scenePlan({ daki: [480, 40], kaelen: [180, 150], lira: [800, 120], tala: [1100, 60], soren: [750, 930], hound: [1340, 420] });
/** The near lip of the hole in the floor, as this lens has it. */
const under = (view: number, [X, Z]: [number, number] = [760, 58]) => { const a = (view / 180) * Math.PI; return { x: 800 + (X - 800) * Math.cos(a) - Z * Math.sin(a), z: (X - 800) * Math.sin(a) + Z * Math.cos(a) }; };
const inHouse = { locationId: 'black_cinder_forge', backdrop: { night: true, soldiers: false, doorsOpenAt: undefined }, ambience: 'dread', ambient: ['embers'], light: { rim: EMBER, side: 1, brightness: 0.92 } } as const satisfies Partial<Beat>;
const shut = { doorsOpenAt: undefined } as const;

export const episode2: Episode = {
  id: 'arc1-ep2',
  number: 2,
  title: { tl: 'Ang Nakakubling Baga at ang Puting Aso', en: 'The Hidden Ember and the White Hound' },
  synopsis: {
    tl: 'Isang dayo ang dinala ng unos. Isang aso ng Imperyo ang nakakilala sa mukhang matagal na niyang inilibing.',
    en: 'The storm delivers a stranger. And a hound of the Empire recognizes a face he buried long ago.',
  },
  endCard: { kicker: { tl: 'Itutuloy sa Episode 3', en: 'To be continued in Episode 3:' }, tl: 'Sa Ilalim ng Ugat ng Basalto', en: 'Beneath the Basalt Root', baybayin: 'ᜎᜓᜅ᜔ᜄ' },
  scenes: [
    // ------------------------------------------------------------------ 1
    {
      id: 'dayo-sa-unos',
      title: { tl: 'Ang Dayo sa Unos', en: 'The Ash-Storm Stranger' },
      card: { tl: 'Ang Dayo sa Unos', en: 'The Ash-Storm Stranger', baybayin: 'ᜂᜈᜓᜐ᜔' },
      backdrop: { id: 'black_cinder_forge', night: true, doorsOpenAt: -1 },
      ambience: 'forge',
      ambient: ['embers'],
      light: { rim: MOON, side: -1, brightness: 0.86 },
      beats: staged('black_cinder_forge', [
        {
          duration: 7200, locationId: 'bantay_bato_cliff', ambient: ['ash', 'storm'], ambience: 'storm',
          ...lens('wide_establishing', 640, { sweep: [-8, 8], y: 400, zoom: 1.06, rot: 1, to: { x: 1000, y: 430, zoom: 1.5, rot: -0.5 }, ease: 'inOut' }),
          
          cues: [{ at: 200, sfx: 'whoosh', gain: 0.7 }, { at: 2600, sfx: 'whoosh', gain: 0.6 }, { at: 5000, sfx: 'whoosh', gain: 0.6 }],
        },
        {
          // One figure, walking into the wind that everyone else has run from.
          duration: 5600, locationId: 'bantay_bato_cliff', backdrop: { ledge: true }, ambient: ['ash', 'storm'], ambience: 'storm',
          ...lens('low_angle_hero', 620, { view: 85, sweep: [-12, 8], y: 420, zoom: 1.04, rot: -2, to: { x: 860, y: 400, zoom: 1.12, rot: 1 } }),
          cast: [actor('tala', 330, { props: ['hood'], silhouette: true, eyeGlow: '#ff3a48', pose: 'walk_stride', turn: 0.8, keys: [{ at: 0, x: 1000, dur: 5500, ease: 'linear' }] })],
          cues: [{ at: 300, sfx: 'whoosh', gain: 0.8 }, { at: 2400, sfx: 'whoosh', vfx: { type: 'gale', dur: 1500, amount: 0.8, angle: 180 } }, ...steps(0.5, 500, 1200, 1900, 2600, 3300, 4000, 4700)],
        },
        {
          duration: 2700, locationId: 'bantay_bato_cliff', backdrop: { ledge: true }, ambient: ['ash', 'storm'], ambience: 'storm',
          ...lens('macro_footwork', 760, { view: -30, y: 742, zoom: 2.1 }),
          cast: [actor('tala', 560, { props: ['hood'], pose: 'walk_stride', turn: 0.8, keys: [{ at: 0, x: 900, dur: 2600, ease: 'linear' }] })],
          cues: [500, 1200, 1900].map((at) => ({ at, sfx: 'step' as const, gain: 0.8, vfx: { type: 'kickup' as const, at: [600 + at * 0.13, 848] as [number, number], amount: 0.7, angle: 190 } })),
        },
        // Nobody opened it. The storm did.
        // Inside, three people are packing a whole life into one bag.
        night.shot('wide_establishing', 16, ['kaelen', 'lira', 'daki'], 'full', {
          lira: { pose: 'offer', expression: 'sad', looks: 'kaelen', keys: [{ at: 700, pose: 'rest', dur: 800 }] },
          kaelen: { props: ['bagaBack'], pose: 'reachLow', expression: 'neutral', turn: 0.3, keys: [{ at: 1500, pose: 'idle_breathe', looks: 'lira', dur: 900 }] },
          daki: { pose: 'crossed', expression: 'cold', looks: [750, 980] },
        }, {
          backdrop: shut, light: { rim: EMBER, side: 1, brightness: 0.92 }, score: 'farewell', zoom: 0.9, push: 0.1, spatialAnchor: 'The storm outside becomes a sound on the roof',
          line: say('a1e2_s00_lira_01', 'lira', 'forge', 'Small, folding a shirt twice.', 'Kuya, iiwan na ba talaga natin ang pandayan ngayong gabi? Paano ang mga gamit ni Tandang Daki?', 'Brother, are we really leaving the forge tonight? What about Old Daki\'s tools?', { at: 900 }),
          cues: [{ at: 0, sfx: 'whoosh', gain: 0.35 }, { at: 700, sfx: 'crackle', gain: 0.5 }],
        }),
        night.shot('medium_two_shot', -12, ['kaelen', 'lira'], 'waist', {
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'warm', looks: 'lira', keys: [{ at: 700, pose: 'touch', reach: 'lira.shoulder', dur: 700 }] },
          lira: { at: [600, 90], pose: 'rest', expression: 'sad', looks: 'kaelen' },
        }, {
          backdrop: shut, light: { rim: EMBER, side: 1, brightness: 0.92 },
          line: say('a1e2_s00_kaelen_08', 'kaelen', 'forge', 'Gentle and completely certain.', 'Ang mahalaga, mailayo kita bago mag-umaga, Lira. Walang halaga ang bakal kung mapapahamak ka.', 'What matters is getting you far away before dawn, Lira. Steel is worth nothing if you come to harm.', { at: 700 }),
        }),
        // Three beats of iron on wood.
        night.shot('wide_establishing', -24, ['daki', 'kaelen'], 'full', {
          daki: { pose: 'crossed', expression: 'shock', looks: [750, 980], keys: [{ at: 1700, expression: 'cold', pose: 'offer', dur: 400 }] },
          lira: { pose: 'recoil', expression: 'shock', looks: [750, 980], keys: [{ at: 1500, to: [120, 330], pose: 'walk_stride', dur: 1700, move: 'walk' }] },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'shock', looks: [750, 980], keys: [{ at: 2600, expression: 'cold', to: [520, 200], pose: 'walk_stride', dur: 1600, move: 'walk' }] },
        }, {
          backdrop: shut, light: { rim: EMBER, side: 1, brightness: 0.88 }, ambience: 'dread', score: null, early: { sfx: 'door', ms: 500, gain: 0.7 },
          line: say('a1e2_s00_tala_04', 'tala', 'open_sky', 'Through a thick door and a storm. Controlled, not begging.', 'Buksan ninyo ang pinto... kailangan ko ng panday. Magbabayad ako ng purong ginto.', 'Open the door... I need a smith. I will pay in pure gold.', { as: { tl: 'Dayo', en: 'Stranger' }, at: 1800 }),
          cues: [{ at: 300, sfx: 'door', gain: 0.7 }, { at: 800, sfx: 'door', gain: 0.7 }, { at: 2900, sfx: 'whoosh', gain: 0.4 }],
        }),
        // He lifts the bar himself, and pulls.
        night.shot('wide_establishing', -14, ['kaelen', 'lira'], 'full', {
          kaelen: { props: ['bagaBack', 'hammer'], pose: 'walk_stride', expression: 'cold', looks: [750, 980], keys: [{ at: 0, to: [600, 800], dur: 2300, ease: 'linear', move: 'walk' }, { at: 2350, pose: 'grab', dur: 400 }, { at: 3300, pose: 'rest', to: [470, 700], dur: 700, move: 'skid' }] },
          lira: { at: [120, 330], pose: 'rest', expression: 'shock', looks: 'daki' },
        }, {
          duration: 4300, ambience: 'dread', backdrop: { doorsOpenAt: 3300 }, zoom: 0.92, to: { on: 'kaelen', size: 'full', dur: 2600 }, spatialAnchor: 'From the knock to the hand that answers it',
          cues: [...steps(0.5, 300, 850, 1400, 1950), { at: 2500, sfx: 'chain', gain: 0.6 }, { at: 3280, sfx: ['door', 'whoosh'], gain: 0.9, shake: 0.3, vfx: [{ type: 'ashBurst', at: [770, 560], amount: 1.4 }, { type: 'gale', dur: 1000, amount: 0.7 }] }],
        }),
        night.shot('wide_establishing', 0, ['kaelen', 'tala'], 'full', {
          tala: { at: [750, 1010], props: ['hood'], silhouette: true, eyeGlow: '#ff3a48', turn: 0.1, pose: 'idle_breathe', keys: [{ at: 1900, to: [1080, 260], pose: 'walk_stride', dur: 3000, ease: 'inOut', move: 'walk' }] },
          kaelen: { at: [470, 700], props: ['bagaBack', 'hammer'], pose: 'idle_breathe', expression: 'cold', looks: 'tala', keys: [{ at: 2300, to: [430, 220], pose: 'walk_stride', dur: 2300, move: 'walk' }, { at: 4650, pose: 'idle_breathe', looks: 'tala', dur: 400 }] },
        }, {
          duration: 6000, ambience: 'storm', ambient: ['storm'], backdrop: { doorsOpenAt: -1 }, zoom: 0.95, score: 'dread', spatialAnchor: 'From the hand on the door to who was knocking',
          cues: [{ at: 0, sfx: 'whoosh', gain: 0.8, vfx: { type: 'gale', dur: 1500, amount: 0.7 } }, { at: 500, sfx: 'glint', gain: 0.5 }, ...steps(0.6, 2200, 2900, 3600, 4300)],
        }),
        night.shot('medium_two_shot', 14, 'tala', 'bust', {
          tala: { at: [1060, 120], props: ['hood'], expression: 'cold', looks: 'kaelen', pose: 'idle_breathe' },
        }, {
          duration: 8900, backdrop: { doorsOpenAt: -1 }, ambience: 'storm', sweep: [-8, 8],
          line: say('a1e1_s05_tala_01', 'tala', 'forge', 'Cool and contained. Tired from the road and refusing to show it.', 'Pasensya na sa abala sa gitna ng unos... pero kayo lang ang bukas na pandayan sa buong bayan.', 'Forgive me for disturbing you in the middle of the storm... but yours is the only forge still open in the whole town.', { as: { tl: 'Dayo', en: 'Stranger' }, at: 900 }),
          cues: [{ at: 0, sfx: 'whoosh', gain: 0.3 }],
        }),
        night.shot('medium_two_shot', 22, ['kaelen', 'tala'], 'waist', {
          kaelen: { props: ['bagaBack', 'hammer'], pose: 'idle_breathe', expression: 'cold', looks: 'tala' },
          tala: { props: ['hood'], pose: 'idle_breathe', expression: 'cold', looks: 'kaelen' },
        }, {
          duration: 6400, backdrop: { doorsOpenAt: -1 },
          line: say('a1e2_s00_kaelen_05', 'kaelen', 'forge', 'Polite, final. He wants the door shut again.', 'Nagsasara na kami, binibini. Humanap ka na lang ng iba bukas.', 'We are closing, miss. Find someone else tomorrow.', { at: 900 }),
        }),
        night.shot('medium_two_shot', 34, ['kaelen', 'tala'], 'waist', {
          kaelen: { props: ['bagaBack', 'hammer'], pose: 'idle_breathe', expression: 'neutral', looks: 'tala', keys: [{ at: 2300, look: 1, expression: 'shock' }] },
          tala: { props: ['hood', 'chakram'], expression: 'neutral', looks: 'kaelen', keys: [{ at: 1300, pose: 'reach', dur: 700 }] },
        }, {
          duration: 8300, backdrop: shut, cues: [{ at: 0, sfx: 'door', gain: 0.4 }, { at: 1900, sfx: 'glint', vfx: { type: 'goldSparks', at: 'tala.handB', amount: 0.2 } }],
          line: say('a1e1_s05_tala_02', 'tala', 'forge', 'She does not wait for permission. Dry urgency.', 'Hindi na ako aabot ng bukas kung bungi ang mga sandata ko. Tingnan mo muna bago mo ako ipagtabuyan.', 'I will not live to see tomorrow with chipped weapons. Look at them first, before you send me away.', { as: { tl: '"Alya"', en: '"Alya"' }, at: 700 }),
        }),
        night.shot('extreme_closeup', -18, 'kaelen', 'bust', {
          kaelen: { props: ['bagaBack', 'hammer'], pose: 'idle_breathe', expression: 'neutral', looks: 'tala', keys: [{ at: 1500, expression: 'cold' }] },
        }, {
          duration: 11400, backdrop: shut,
          line: say('a1e2_s00_kaelen_06', 'kaelen', 'whisper_mind', 'A craftsman, caught. Quiet awe and quiet suspicion.', 'Aserong-Araw... hindi ito karaniwang bakal ng hukbo. Sa palasyo ng Apoy-Bayan lang marunong gumawa ng ganito.', 'Sun-steel... and not the common steel of the army. Work like this is done only inside the royal palace of Apoy-Bayan.', { at: 600, style: 'thought' }),
        }),
        night.shot('medium_two_shot', 26, ['kaelen', 'tala'], 'waist', {
          kaelen: { props: ['bagaBack', 'chakramA'], pose: 'offer', expression: 'cold', looks: 'tala' },
          tala: { props: ['hood', 'chakram'], pose: 'crossed', expression: 'neutral', looks: 'kaelen' },
        }, {
          backdrop: shut,
          line: say('a1e2_s00_kaelen_09', 'kaelen', 'forge', 'His thumb on the notch. Sharp, not hostile.', 'Ano ang pangalan mo, manlalakbay? At anong klaseng halimaw sa bundok ang kayang bumungi sa aserong-araw?', 'What is your name, traveler? And what kind of mountain beast can chip sun-steel?', { at: 500 }),
        }),
        night.shot('extreme_closeup', 30, 'tala', 'bust', {
          tala: { props: ['hood', 'chakram'], pose: 'idle_breathe', expression: 'smirk', looks: 'kaelen' },
        }, {
          duration: 8900, backdrop: shut,
          line: say('a1e1_s05_tala_03', 'tala', 'forge', 'A half-beat too quick on the name. Then something colder, remembered.', 'Tawagin mo na lang akong Alya. At ang bumungi riyan ay isang bagay na hindi dapat gumagala sa hangganan ng Imperyo.', 'Just call me Alya. And what chipped it is something that should not be roaming the Empire\'s border.', { as: { tl: '"Alya"', en: '"Alya"' }, at: 500 }),
        }),
        // One good eye, across the room, on the gold in her hair.
        night.shot('extreme_closeup', -10, 'daki', 'bust', {
          daki: { pose: 'crossed', expression: 'cold', looks: 'tala', keys: [{ at: 900, expression: 'shock', dur: 300 }, { at: 3200, expression: 'cold', dur: 600 }] },
        }, {
          alone: true, backdrop: shut, push: 0.1, spatialAnchor: 'From the golden pin in her hair to the only man in the room who knows whose it is',
          line: say('a1e2_s00_daki_04', 'daki', 'whisper_mind', 'Recognition, hidden at once behind an old man\'s face.', 'Ang gintong aguhilya ng Bahay-Solis... ano ang ginagawa ng prinsesa ng Apoy-Bayan sa liblib na lugar na ito?', 'The golden hairpin of the House of Solis... what is the princess of Apoy-Bayan doing in a remote hell like this?', { style: 'thought', at: 700 }),
          cues: [{ at: 700, sfx: 'glint', gain: 0.6 }],
        }),
        {
          // The hood comes down.
          backdrop: { doorsOpenAt: undefined, anvil: true }, light: { rim: EMBER, side: 1 },
          ...lens('medium_two_shot', 810, { view: 180, y: 430, zoom: 1.12 }),
          cast: [
            actor('kaelen', 600, { y: 905, props: ['hammer'], pose: 'idle_breathe', expression: 'neutral', turn: 0.6 }),
            actor('tala', 1020, { y: 900, pose: 'idle_breathe', expression: 'neutral', turn: -0.6 }),
          ],
          line: say('a1e1_s05_kaelen_03', 'kaelen', 'forge', 'Matter-of-fact, a craftsman naming his price.', 'Dalawampung minuto. Iyan lang ang maibibigay ko sa iyo, Alya. Pagkatapos kong patagin ang talim na ito, kailangan mo nang umalis.', 'Twenty minutes. That is all I can give you, Alya. Once I have evened this blade, you have to go.', {}),
        },
        { duration: 8700, insert: { id: 'eyes', who: 'tala', look: [0.4, -0.2], snapAt: 900 }, line: say('a1e1_s05_tala_04', 'tala', 'whisper_mind', 'Watching him cross the room. A fighter reading a fighter.', 'Walang ningas sa dibdib niya... pero kung tumayo siya, parang beteranong mandirigma.', 'There is no flame of prana in his chest... yet he stands like a veteran warrior.', { as: { tl: '"Alya"', en: '"Alya"' }, style: 'thought' }), cues: [{ at: 900, sfx: 'glint', gain: 0.6 }] },
        {
          backdrop: { doorsOpenAt: undefined, anvil: true }, light: { rim: EMBER, side: 1 },
          ...lens('medium_two_shot', 660, { view: 180, y: 400, zoom: 1.4 }),
          cast: [actor('kaelen', 640, { props: ['hammer'], pose: 'hammerUp', expression: 'neutral', turn: 0.3, keys: hammering([900, 2100]) })],
          line: say('a1e2_s00_kaelen_10', 'kaelen', 'forge', 'Through a clenched jaw, a little out of breath.', 'Ang tigas ng ulo ng bakal na ito. Ayaw bumigay sa karaniwang baga.', 'This steel is stubborn. It will not give in to ordinary coals.', { at: 2300 }),
          cues: [900, 2100].map((t) => ({ at: t, sfx: 'anvil' as const, shake: 0.2, vfx: { type: 'sparks' as const, at: [700, 520] as [number, number], amount: 0.6 } })),
        },
        {
          backdrop: { doorsOpenAt: undefined, anvil: true }, light: { rim: '#ff5a48', side: 1 },
          ...lens('extreme_closeup', 1000, { view: 90, y: 300, zoom: 1.8 }),
          cast: [actor('tala', 1000, { pose: 'idle_breathe', expression: 'neutral', turn: -0.5, keys: [{ at: 900, pose: 'bestow', expression: 'closed', dur: 800, ease: 'over' }] })],
          line: say('a1e2_s00_tala_05', 'tala', 'forge', 'Quiet, almost shy of it. Then she lifts her hand.', 'Ang aserong-araw ay panday sa hininga ng maharlika. Tulungan kita.', 'Sun-steel is forged with a royal\'s breath. Let me help you.', { ...ALYA, at: 400 }),
          cues: [{ at: 2300, sfx: 'ignite', gain: 0.6, vfx: { type: 'bestow', at: [560, 560], to: 'tala.hand', dur: 6000, amount: 0.8 } }],
        },
        {
          // Past his shoulder: she lights the blade, he answers with iron.
          duration: 6200, backdrop: { doorsOpenAt: undefined, anvil: true }, grade: 'crimson', light: { rim: '#ff5a48', side: 1, brightness: 1.05 },
          ...lens('over_shoulder_left', 900, { view: 60, y: 400, zoom: 1.24, to: { x: 930, zoom: 1.34 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1010, { y: 900, pose: 'idle_breathe', expression: 'cold', turn: -0.7, keys: [{ at: 500, pose: 'bestow', dur: 600, ease: 'over' }] }),
            shoulder('kaelen', 'left', { props: ['hammer'], pose: 'hammerUp', keys: hammering([2300, 3500, 4700]) }),
          ],
          cues: [
            { at: 900, sfx: 'beam', vfx: { type: 'bestow', at: [720, 560], to: 'tala.hand', dur: 5300, amount: 1.1 } }, { at: 1000, vfx: { type: 'gale', dur: 1200, amount: 0.35, angle: 0 } },
            ...[2300, 3500, 4700].map((t) => ({ at: t, sfx: 'anvil' as const, shake: 0.3, hitStop: 50, kick: { angle: 90, power: 0.25 }, vfx: [{ type: 'goldSparks' as const, at: [720, 560] as [number, number], amount: 1.2 }, { type: 'shadowSparks' as const, at: [720, 560] as [number, number], amount: 1.2 }] })),
          ],
        },
        {
          duration: 10400, insert: { id: 'duet', strikes: duetStrikes },
          cues: [
            { at: 300, sfx: 'beam' }, { at: 2400, sfx: 'beam', gain: 0.7 }, { at: 4600, sfx: 'beam', gain: 0.8 }, { at: 6800, sfx: 'beam' },
            { at: 1500, sfx: 'kulintang', gain: 0.8 }, { at: 5100, sfx: 'kulintang' },
            ...duetStrikes.map((t, i) => ({
              at: t, sfx: 'anvil' as const, hitStop: 80, shake: i === 7 ? 0.8 : 0.32, flash: i === 7 ? ('invert' as const) : undefined,
              vfx: [{ type: 'goldSparks' as const, at: [884, 424] as [number, number], amount: i === 7 ? 2.4 : 1 }, { type: 'shadowSparks' as const, at: [884, 424] as [number, number], amount: i === 7 ? 2.4 : 1.1 }],
            })),
          ],
        },
        {
          duration: 7600, backdrop: { doorsOpenAt: undefined, anvil: true }, grade: 'crimson', light: { rim: '#ffb04a', side: 1, brightness: 1.05 },
          ...lens('extreme_closeup', 640, { view: 180, y: 300, zoom: 1.9 }),
          cast: [actor('kaelen', 640, { props: ['hammer'], expression: 'angry', turn: 0.5, eyeGlow: '#ffb52e', pose: 'hammerUp', keys: hammering([900, 2200, 3500, 4800, 6100]) })],
          line: say('a1e2_s00_kaelen_07', 'kaelen', 'whisper_mind', 'Quiet respect, one worker for another.', 'Ang linis ng apoy niya. Walang nasasayang na init... ibang-iba sa mayabang na opisyal kanina.', 'Her fire is so clean. No heat is wasted... nothing like that arrogant officer today.', { style: 'thought', at: 400 }),
          cues: [900, 2200, 3500, 4800, 6100].map((t) => ({ at: t, sfx: 'anvil' as const, shake: 0.35, hitStop: 60, vfx: [{ type: 'goldSparks' as const, at: [700, 470] as [number, number], amount: 1.3 }, { type: 'gale' as const, dur: 700, amount: 0.3, angle: 180 }] })),
        },
        {
          duration: 11000, backdrop: { doorsOpenAt: undefined, anvil: true }, grade: 'crimson', light: { rim: '#ff5a48', side: 1, brightness: 1 },
          ...lens('dutch_combat', 780, { view: 120, sweep: [-26, 24], y: 420, zoom: 1.16, rot: -6, to: { x: 840, y: 415, zoom: 1.24, rot: 5 }, ease: 'inOut' }),
          cast: [
            actor('tala', 1010, { y: 900, pose: 'bestow', expression: 'cold', turn: -0.7, eyeGlow: '#ff3a48' }),
            actor('kaelen', 520, { y: 915, props: ['hammer'], expression: 'angry', turn: 0.4, eyeGlow: '#ffb52e', pose: 'hammerUp', keys: hammering([900, 1900, 2900, 3900]) }),
          ],
          line: say('a1e1_s05_tala_05', 'tala', 'whisper_mind', 'Awe she would never say aloud.', 'Bawat hampas niya, sakto sa pagitan ng tibok ng apoy ko... kahit ang mga panday sa Kabisera, hindi nakakasabay nang ganito!', 'Every blow of his hammer falls exactly between the beats of my fire... not even the smiths of the Capital can keep up like this!', { as: { tl: '"Alya"', en: '"Alya"' }, style: 'thought' }),
          cues: [
            { at: 0, sfx: 'beam', gain: 0.7, vfx: [{ type: 'bestow', at: [740, 556], to: 'tala.hand', dur: 11000, amount: 1.1 }, { type: 'gale', dur: 5000, amount: 0.25, angle: 180 }] },
            ...[900, 1900, 2900, 3900].map((t) => ({ at: t, sfx: 'anvil' as const, shake: 0.25, hitStop: 50, vfx: [smear(t, [640, 470], 80, 'fire', { sweep: 130, radius: 240, dur: 140 }).vfx as never, { type: 'goldSparks' as const, at: [740, 556] as [number, number] }, { type: 'shadowSparks' as const, at: [740, 556] as [number, number] }] })),
          ],
        },
        {
          // Afterwards. Neither of them wants to be the first to speak.
          duration: 10400, backdrop: { doorsOpenAt: undefined, anvil: true }, light: { rim: EMBER, side: 1 },
          ...lens('medium_two_shot', 810, { view: 150, sweep: [-10, 10], y: 430, zoom: 1.12, to: { zoom: 1.22 }, ease: 'inOut' }),
          cast: [
            actor('kaelen', 640, { y: 905, props: ['hammer'], pose: 'kneel_exhausted', expression: 'closed', turn: 0.4, keys: [{ at: 1700, pose: 'idle_breathe', expression: 'neutral', dur: 1000 }, { at: 4300, expression: 'smirk' }] }),
            actor('tala', 1000, { y: 900, props: ['chakram'], pose: 'rest', expression: 'neutral', turn: -0.5, keys: [{ at: 2600, look: -0.6 }, { at: 3800, expression: 'warm' }] }),
          ],
          line: say('a1e2_s00_tala_03', 'tala', 'forge', 'Turning it in her hand. Honestly impressed, and not used to it.', 'Kahanga-hanga. Walang-Ningas ka, pero mas kilala mo pa ang bakal kaysa sa mga pantas ng apoy.', 'Remarkable. For a Flameless, you know steel better than the magistrates of fire.', { at: 2700, as: { tl: '"Alya"', en: '"Alya"' } }),
          cues: [{ at: 900, sfx: 'crackle', gain: 0.6 }, { at: 1900, sfx: 'glint', gain: 0.4 }],
        },
        sealed.shot('extreme_closeup', -14, 'kaelen', 'bust', {
          kaelen: { props: ['bagaBack'], pose: 'rest', expression: 'neutral', looks: 'tala' },
        }, { duration: 7300, backdrop: shut, light: { rim: EMBER, side: 1 }, push: 0.08, line: say('a1e2_s00_kaelen_04', 'kaelen', 'forge', 'Even. It is not aimed at her. It lands on her anyway.', 'Hindi nagsisinungaling ang bakal, Alya. Hindi tulad ng mga taong may suot na korona.', 'Steel does not lie, Alya. Unlike people who wear crowns.', { at: 600 }) }),
        sealed.shot('extreme_closeup', 34, 'tala', 'bust', {
          tala: { props: ['chakram'], pose: 'idle_breathe', expression: 'smirk', looks: 'kaelen' },
        }, {
          backdrop: shut, light: { rim: EMBER, side: 1 },
          line: say('a1e2_s00_tala_06', 'tala', 'forge', 'One eyebrow up. Amused, and warning him at the same time.', 'Mukhang malalim ang galit mo sa Imperyo, panday. Mag-iingat ka sa pananalita mo...', 'You seem to hold a deep grudge against the Empire, smith. Be careful how you speak...', { ...ALYA, at: 500 }),
        }),
      ]),
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'mga-puting-aso',
      title: { tl: 'Ang mga Puting Aso', en: 'The White Hounds' },
      card: { tl: 'Ang mga Puting Aso', en: 'The White Hounds', baybayin: 'ᜀᜐᜓ' },
      backdrop: { id: 'bantay_bato_plaza_storm', soldiers: true },
      ambience: 'plaza',
      ambient: ['storm'],
      light: { rim: WHITE, side: 1, brightness: 0.92 },
      beats: staged('bantay_bato_plaza_storm', [
        {
          duration: 5200, locationId: 'black_cinder_forge', insert: { id: 'blade-hum' }, ambience: 'dread',
          line: { ...say('a1e1_s06_kaelen_01', 'kaelen', 'forge', 'Startled, holding it with both hands.', 'A-Ano ito?! Bakit nanginginig ang talim?!', 'W-What is this?! Why is the blade trembling?!', { at: 1300 }), at: 1300 },
          cues: [{ at: 50, sfx: 'hum', tremor: { dur: 4400, power: 0.45 } }, { at: 2300, sfx: 'hum', gain: 1.1 }],
        },
        {
          // It drags at his arms like a dog on a leash, towards the door.
          duration: 3800, locationId: 'black_cinder_forge', backdrop: { night: true, frost: 0.7, frostAt: 300 }, ambient: ['embers'], ambience: 'dread', light: { rim: '#a9dcff', side: 1, brightness: 0.95 },
          ...lens('dutch_combat', 800, { view: 45, sweep: [-22, 22], y: 420, zoom: 1.2, rot: -7, to: { zoom: 1.32, rot: -3 } }),
          cast: [actor('kaelen', 760, { props: ['baga'], pose: 'stance_low_guard', expression: 'shock', turn: 0.6, tremble: 5, keys: [{ at: 900, x: 840, dur: 420, ease: 'out', move: 'skid' }, { at: 1000, expression: 'pain' }, { at: 2400, pose: 'weapon_lock_brace', dur: 420 }] })],
          cues: [
            { at: 0, sfx: 'hum', gain: 1.2, tremor: { dur: 3600, power: 0.5 }, vfx: { type: 'frostMist', at: 'kaelen.tip', dur: 3700, amount: 1.2 } },
            { at: 900, sfx: ['whoosh', 'frost'], vfx: { type: 'kickup', at: [820, 850], amount: 1.2, angle: 200 } }, { at: 2000, sfx: 'frost', gain: 0.7 }, { at: 3000, sfx: 'bell', gain: 0.7 },
          ],
        },
        // From the kusina, barefoot, straight out of her sleep.
        sealed.shot('wide_establishing', 30, ['kaelen', 'tala'], 'full', {
          kaelen: { props: ['baga'], pose: 'stance_low_guard', expression: 'shock', looks: 'lira' },
          tala: { pose: 'idle_breathe', expression: 'cold', looks: 'lira', keys: [{ at: 1100, expression: 'angry', looks: [750, 980], pose: 'stance_low_guard', dur: 300 }] },
          lira: { at: [1700, -300], expression: 'shock', pose: 'walk_stride', turn: -0.85, tremble: 1.2, keys: [{ at: 0, to: [1400, 60], dur: 1500, ease: 'out', move: 'walk' }, { at: 1500, pose: 'recoil', dur: 400 }] },
        }, {
          ...inHouse, duration: 6600, zoom: 0.86, to: { on: ['kaelen', 'tala', 'lira'], size: 'full', dur: 1500 }, spatialAnchor: 'The sword pulls toward the doors, and the girl runs in from the kitchen',
          line: say('a1e1_s06_lira_01', 'lira', 'forge', 'Bursting in, breathless, trying not to cry.', 'Kuya! Ang buong kalsada sa labas... napupuno ng mga puting baluti!', 'Brother! The whole street outside... it is filling with white armor!', { at: 1200 }),
          cues: [{ at: 0, sfx: 'bell', gain: 1.1 }, ...steps(0.5, 250, 650, 1050), { at: 2100, sfx: 'flare', flash: 'white' }, { at: 2600, sfx: 'bell' }, { at: 4900, sfx: 'bell' }],
        }),
        // Three faces at the slats.
        sealed.shot('medium_two_shot', 24, ['kaelen', 'tala'], 'waist', {
          tala: { at: [1090, 80], pose: 'idle_breathe', expression: 'angry', looks: [750, 980] },
          kaelen: { at: [560, 60], props: ['bagaBack'], pose: 'idle_breathe', expression: 'cold', looks: [750, 980] },
          daki: { at: [830, 300], pose: 'rest', expression: 'cold', looks: [750, 980] },
          lira: { at: [1450, 260], pose: 'rest', expression: 'shock', looks: 'kaelen' },
        }, {
          ...inHouse,
          line: say('a1e1_s06_tala_02', 'tala', 'forge', 'Tight and controlled. She is counting them.', 'Ang Orden ng Puting Kaliskis... bakit isang buong batalyon ng mga Inkisisyon ang narito?!', 'The Order of the Pale Scale... why is a whole battalion of Inquisitors here?!', { ...ALYA, at: 700 }),
          cues: [...tread(0.5, 300, 1000, 1700, 2400, 3100)],
        }),
        {
          backdrop: { shutters: true, soldiers: true },
          ...lens('high_angle_overlook', 800, { y: 440, zoom: 1.02, to: { zoom: 1.14 }, ease: 'inOut' }),
          cast: [
            actor('hound', 980, { props: ['halberd'], pose: 'point', turn: -0.6, ...deep('high_angle_overlook', 0.7) }),
            actor('minerB', 560, { pose: 'recoil', expression: 'shock', turn: 0.6, tremble: 1.6, ...deep('high_angle_overlook', 0.62) }),
            actor('miner', 400, { pose: 'kneel', expression: 'shock', turn: 0.6, tremble: 1.2, ...deep('high_angle_overlook', 0.6) }),
          ],
          line: say('a1e1_s06_hound_01', 'hound', 'open_sky', 'Barked across a square, through a helm.', 'Lumabas ang lahat sa mga tahanan ninyo! Ang sinumang magtago ay ituturing na erehe at pupugutan agad!', 'Everyone out of your homes! Whoever hides will be judged a heretic and beheaded on the spot!', { at: 300 }),
          cues: [{ at: 200, sfx: 'flare', vfx: { type: 'flare', at: [1180, 180], dur: 5600 } }, ...steps(1, 900, 1700, 2500)],
        },
        {
          duration: 10100, backdrop: { shutters: true },
          ...lens('high_angle_overlook', 800, { y: 420, zoom: 1.0, to: { y: 405, zoom: 1.12 }, ease: 'inOut' }),
          cast: [
            actor('alab', 640, { props: ['hilt'], pose: 'recoil', expression: 'shout', ...deep('high_angle_overlook', 0.64), turn: 0.9, tremble: 1.5, keys: [{ at: 9600, pose: 'recoil_skid', dur: 260 }] }),
            actor('vane', 1090, { props: ['halberd'], pose: 'command', expression: 'cold', turn: -0.7, ...deep('high_angle_overlook', 0.66), keys: [{ at: 6900, x: 880, dur: 2400, ease: 'linear', move: 'walk' }] }),
          ],
          line: say('a1e1_s06_alab_01', 'alab', 'open_sky', 'Outrage wrapped in rank. He really believes it will work.', 'Kapitan Vane! Ang Bantay-Bato ay sakop ng Imperyo ng Apoy-Bayan! Wala kayong karapatang magdeklara ng batas-militar nang walang pahintulot ko!', 'Captain Vane! Bantay-Bato belongs to the Empire of Apoy-Bayan! You have no right to declare martial law without my leave!', {}),
          cues: [{ at: 300, sfx: 'flare', vfx: { type: 'flare', at: [1180, 180], dur: 5600 } }, ...steps(1, 7200, 8000, 8800)],
        },
        {
          duration: 3800,
          ...lens('high_angle_overlook', 800, { y: 455, zoom: 1.0, to: { x: 810, y: 455, zoom: 1.08 }, dur: 1500, ease: 'inOut' }),
          cast: [
            actor('alab', 720, { props: ['hilt'], pose: 'kneel_exhausted', expression: 'shout', turn: 0.9, tremble: 2, keys: [{ at: 1500, pose: 'fallen', expression: 'pain', dur: 70, ease: 'linear' }] }),
            actor('vane', 920, { props: ['halberd'], pose: 'command', expression: 'cold', turn: -0.6, keys: stomp.keys }),
          ],
          cues: [...stomp.cues.filter((c) => !JSON.stringify(c.vfx ?? '').includes('smear')), { at: 2700, sfx: 'chain', gain: 0.3 }],
        },
        {
          ...lens('low_angle_hero', 800, { sweep: [-14, 14], y: 345, zoom: 0.96, rot: 2, to: { zoom: 1.03, rot: 0.5, y: 310 } }),
          cast: [
            actor('hound', 330, { props: ['halberd'], pose: 'idle', ...deep('low_angle_hero', 0.8), depth: 0.85 }),
            actor('hound', 1270, { key: 'hound2', props: ['halberd'], pose: 'idle', ...deep('low_angle_hero', 0.8), depth: 0.85 }),
            actor('vane', 800, { props: ['halberd'], pose: 'command', expression: 'cold', eyeGlow: '#f0cf2e' }),
          ],
          line: say('a1e1_s06_vane_01', 'vane', 'open_sky', 'Cavernous, unhurried. A sermon, not a shout.', 'Sa ilalim ng Kasunduan ng Vespera, kapag may naramdamang ipinagbabawal na mahika ng Karimlan, ang Orden ang batas!', 'Under the Vespera Accord, wherever the forbidden magic of Karimlan is felt, the Order is the law!', {}),
          cues: [{ at: 200, sfx: 'gong', gain: 0.8 }, { at: 300, vfx: { type: 'flare', at: [480, 120], dur: 5000 } }],
        },
        {
          ...lens('extreme_closeup', 800, { view: 60, y: 165, zoom: 1.9 }),
          cast: [actor('vane', 800, { props: ['halberd'], pose: 'command', expression: 'angry', turn: 0.2 })],
          line: say('a1e1_s06_vane_02', 'vane', 'open_sky', 'Clipped orders. The last words are said almost tenderly.', 'Walang kikilos! Ihaharap ang lahat ng kabataan sa Dugo-Salamin sa pagsikat ng araw upang hanapin ang sisidlan ng dilim!', 'No one moves! At sunrise every child will stand before the Blood-Mirror, until we find the vessel of darkness!', {}),
        },
        {
          duration: 7800,
          ...lens('worm_eye_cathedral', 760, { view: 150, sweep: [-10, 12], y: 420, zoom: 1.0, to: { x: 700, y: 345, zoom: 1.06 }, ease: 'inOut' }),
          cast: [
            actor('vane', 1040, { props: ['halberd'], pose: 'command', expression: 'cold', turn: -0.6, ...deep('worm_eye_cathedral', 0.9) }),
            actor('soren', 860, { props: ['chains'], expression: 'closed', turn: -0.3, ...deep('worm_eye_cathedral', 0.7), keys: [{ at: 700, x: 560, ...deep('worm_eye_cathedral', 1), dur: 2900, ease: 'inOut', move: 'walk' }, { at: 4000, expression: 'cold' }] }),
          ],
          line: say('a1e1_s06_vane_03', 'vane', 'open_sky', 'An owner calling a dog to heel.', 'Tenyente Soren! Suyurin ang bawat pandayan at bodega. Dalhin sa harap ko ang sinumang nagtatago sa dilim.', 'Lieutenant Soren! Search every forge and storehouse. Bring me anyone who hides in the dark.', {}),
          cues: [...tread(0.7, 900, 1650, 2400, 3150), { at: 3700, vfx: { type: 'dust', at: [560, 850], amount: 0.5 } }],
        },
        {
          // The scar over the nose, pale as thread.
          duration: 7000, ambience: 'silence',
          ...lens('extreme_closeup', 560, { view: -70, y: 252, zoom: 2.2, to: { y: 232, zoom: 3.1 }, ease: 'inOut' }),
          line: say('a1e1_s06_soren_01', 'soren', 'open_sky', 'No warmth, no hurry. A statue that has learned to speak.', 'Masusunod, Kapitan. Walang makakatakas sa paningin ng Orden.', 'As you command, Captain. No one escapes the eyes of the Order.', { at: 2200 }),
          cast: [actor('soren', 560, { props: ['chains'], pose: 'loom', expression: 'closed', turn: -0.35, keys: [{ at: 1500, expression: 'cold', turn: 0.1, dur: 220, ease: 'snap' }] })],
          cues: [{ at: 400, sfx: 'heartbeat', gain: 0.7 }, { at: 1500, sfx: 'glint', vfx: { type: 'flare', at: [566, 205], dur: 800, color: '240,244,255' } }, { at: 2400, sfx: 'heartbeat' }],
        },
        {
          duration: 7600, locationId: 'black_cinder_forge', ambience: 'dread', insert: { id: 'eyes', who: 'kaelen', look: [0.5, 0], snapAt: 700 },
          line: say('a1e1_s06_kaelen_03', 'kaelen', 'whisper_mind', 'One breath. A name he has not dared to say for ten years.', 'Ang pilat na iyon sa pagitan ng mga mata niya... hindi ako maaaring magkamali... Soren?!', 'That scar between his eyes... I cannot be mistaken... Soren?!', { at: 700, style: 'thought' }),
          cues: [{ at: 0, sfx: 'heartbeat' }, { at: 700, sfx: 'glint', gain: 0.5 }, { at: 1500, sfx: 'heartbeat' }],
        },
        {
          // Before the fire. Two boys on a wall.
          duration: 9200, ...memory,
          ...lens('wide_establishing', 810, { y: 520, zoom: 1.2, to: { y: 500, zoom: 1.36 }, ease: 'inOut' }),
          cast: [
            actor('kaelenKid', 720, { pose: 'rest', expression: 'warm', turn: 0.7, keys: [{ at: 3300, turn: 0, expression: 'shock', dur: 300 }] }),
            actor('sorenKid', 910, { pose: 'offer', expression: 'warm', turn: -0.7, keys: [{ at: 1700, pose: 'reach', dur: 500 }, { at: 3300, turn: 0.6, expression: 'shock', dur: 300 }] }),
          ],
          line: say('a1e1_s06_kaelen_04', 'kaelen', 'whisper_mind', 'Ten years of looking, in one breath. The end of it is anger, because the other thing hurts more.', 'Sampung taon kong itinanong ang pangalan niya sa bawat manlalakbay... pero bakit suot niya ang baluti ng mga kumuha sa kanya?!', 'For ten years I asked every traveler for news of him... so why is he wearing the armor of the people who took him?!', { at: 500, style: 'thought' }),
          cues: [{ at: 0, flash: 'white', sfx: 'lullaby', gain: 0.5 }, { at: 3300, sfx: 'rumble', gain: 0.6, tremor: { dur: 2600, power: 0.2 } }, { at: 4200, sfx: 'ignite', gain: 0.6 }],
        },
        {
          duration: 4600, ...memory,
          ...lens('dutch_combat', 800, { y: 520, zoom: 1.34, rot: -4, to: { y: 490, zoom: 1.5, rot: 4 } }),
          cast: [
            actor('kaelenKid', 680, { pose: 'reach', expression: 'shout', turn: 0.8, tremble: 2 }),
            actor('sorenKid', 930, { pose: 'point', expression: 'shout', turn: -0.8, tremble: 2 }),
          ],
          line: say('a1e1_s06_sorenKid_01', 'sorenKid', 'open_sky', 'A ten-year-old screaming over fire. Raw, full voice.', 'Kaelen! Huwag mong bitawan ang kamay ko!', 'Kaelen! Don\'t let go of my hand!'),
          cues: [{ at: 0, sfx: 'ignite', gain: 0.6 }],
        },
        {
          duration: 3800, ...memory,
          ...lens('worm_eye_cathedral', 800, { y: 540, zoom: 1.6, rot: 2, to: { x: 800, y: 470, zoom: 1.06, rot: 0 }, dur: 2100, ease: 'out' }),
          cast: [
            actor('hound', 1170, { silhouette: true, eyeGlow: '#ffffff', pose: 'loom', scale: 1.08, y: 870, keys: [{ at: 200, x: 1360, dur: 2900, move: 'walk' }] }),
            actor('kaelenKid', 680, { pose: 'reach', expression: 'shout', turn: 0.8, tremble: 3, keys: [{ at: 200, x: 520, dur: 2200, move: 'skid' }, { at: 2600, pose: 'kneel', dur: 500 }] }),
            actor('sorenKid', 930, { pose: 'reach', expression: 'pain', turn: -0.8, tremble: 3, keys: [{ at: 200, x: 1160, dur: 2800, move: 'skid' }] }),
          ],
          line: say('a1e1_s06_kaelenKid_01', 'kaelenKid', 'open_sky', 'A child\'s whole world being pulled away. Let it tear.', 'SOREN!', 'SOREN!'),
          cues: [{ at: 150, sfx: 'bigHit', shake: 0.7, vfx: { type: 'speedlines', dur: 900, color: '255,214,150' } }, { at: 3450, flash: 'white' }],
        },
        // His hand is on the bolt before he has decided anything.
        sealed.shot('wide_establishing', 14, ['kaelen', 'daki'], 'full', {
          kaelen: { props: ['bagaBack'], pose: 'walk_stride', expression: 'shock', looks: [750, 980], keys: [{ at: 0, to: [700, 300], dur: 1300, move: 'walk' }, { at: 1300, pose: 'reach', looks: 'daki', dur: 500 }] },
          daki: { pose: 'rest', expression: 'shock', looks: 'kaelen' }, tala: { pose: 'idle_breathe', expression: 'cold', looks: 'kaelen' }, lira: { pose: 'rest', expression: 'shock', looks: 'kaelen' },
        }, {
          ...inHouse, spatialAnchor: 'Out of the smoke of ten years ago, and straight at the door',
          line: say('a1e1_s06_kaelen_05', 'kaelen', 'forge', 'Joy, all at once, the first in ten years. He sounds like a child.', 'Buhay si Soren! Ama, si Soren ang namumuno sa mga kawal sa labas... matutulungan niya tayong iligtas si Lira!', 'Soren is alive! Father, Soren is leading the soldiers outside... he can help us save Lira!', { at: 600 }),
        }),
        sealed.shot('medium_two_shot', 6, ['kaelen', 'daki'], 'waist', {
          daki: { at: [930, 300], pose: 'grab', reach: 'kaelen.shoulder', expression: 'angry', looks: 'kaelen' },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'shock', looks: 'daki' },
        }, {
          ...inHouse, cues: [{ at: 100, sfx: 'punch', gain: 0.4, shake: 0.15 }],
          line: say('a1e1_s06_daki_01', 'daki', 'forge', 'Hard, hushed. Dragging him back from the edge.', 'Huwag kang hangal, Kaelen! Tingnan mong mabuti ang mga mata niya!', 'Don\'t be a fool, Kaelen! Look closely at his eyes!', { at: 400 }),
        }),
        {
          backdrop: { soldiers: true }, spatialAnchor: 'Through the slats, ten feet away',
          ...lens('medium_two_shot', 800, { view: -20, sweep: [-6, 6], y: 430, zoom: 1.16 }),
          cast: [
            actor('minerB', 620, { pose: 'kneel', expression: 'pain', turn: 0.8, tremble: 1.6, keys: [{ at: 700, pose: 'reach', dur: 600 }, { at: 3400, pose: 'kneel', dur: 600 }] }),
            actor('soren', 1010, { props: ['chains'], pose: 'loom', expression: 'cold', turn: -0.6 }),
          ],
          line: say('a1e1_s06_minerB_01', 'minerB', 'open_sky', 'An old father on his knees. His voice gives out.', 'Maawa kayo, Ginoo! May sakit ang anak ko!', 'Have mercy, my lord! My child is sick!', { as: { tl: 'Matandang Minero', en: 'Old Miner' }, at: 500 }),
        },
        {
          backdrop: { soldiers: true },
          ...lens('extreme_closeup', 1010, { view: 24, y: 250, zoom: 1.9 }),
          cast: [actor('soren', 1010, { props: ['chains'], pose: 'loom', expression: 'cold', turn: -0.4, look: -0.5 })],
          line: say('a1e1_s06_soren_03', 'soren', 'open_sky', 'A prayer he was made to learn. Nothing behind it.', 'Ang awa sa laman ay kahinaan ng kaluluwa. Kung malinis ang dugo niya, mabubuhay siya sa pagsusuri.', 'Mercy for the flesh is a weakness of the soul. If his blood is clean, he will live through the test.', { at: 500 }),
        },
        sealed.shot('extreme_closeup', -16, 'kaelen', 'bust', {
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'shock', looks: [750, 980], keys: [{ at: 2200, expression: 'sad', dur: 700 }, { at: 6400, expression: 'closed', dur: 500 }] },
        }, {
          ...inHouse, push: 0.12,
          line: say('a1e1_s06_tala_03', 'tala', 'forge', 'Low, beside his ear. She takes no pleasure in saying it.', 'Ang mga batang kinukuha ng Puting Kaliskis ay hinuhugasan ng alaala at laman. Ang kaibigang kilala mo noon ay matagal nang patay, panday.', 'The children the Pale Scale takes are washed of memory and flesh. The friend you once knew has long been dead, smith.', { ...ALYA, at: 600 }),
        }),
        {
          duration: 3300, insert: { id: 'chains' }, ambience: 'dread',
          cues: [{ at: 850, sfx: 'chain', shake: 0.2 }, { at: 1400, sfx: 'chain', gain: 0.8 }, { at: 1900, sfx: 'hum', gain: 0.7 }],
        },
        {
          // Every link leans the same way.
          duration: 6200, ambience: 'dread',
          line: say('a1e1_s06_soren_02', 'soren', 'open_sky', 'Stopped in mid-step. Very quiet.', '...Ang pandayang iyan. Buksan ninyo.', '...That forge. Open it.', { at: 2500 }),
          ...lens('low_angle_hero', 620, { view: 35, sweep: [-20, -2], y: 385, zoom: 1.12, to: { x: 560, y: 350, zoom: 1.28 }, ease: 'inOut' }),
          cast: [actor('soren', 600, { props: ['chains'], expression: 'closed', turn: 0.4, pose: 'loom', keys: [{ at: 900, expression: 'cold', turn: -0.8, dur: 180, ease: 'snap' }, { at: 1900, pose: 'reach', dur: 700 }] })],
          cues: [{ at: 0, sfx: 'chain', gain: 0.6 }, { at: 900, sfx: ['heartbeat', 'chain'] }, { at: 1000, vfx: { type: 'gale', dur: 2600, amount: 0.5, angle: 180 } }, { at: 2300, sfx: 'hum', gain: 0.7 }],
        },
        {
          duration: 3400, ambience: 'silence', insert: { id: 'eyes', who: 'soren', look: [-0.85, 0], snapAt: 1100 },
          cues: [{ at: 1100, sfx: ['bigHit', 'glint'], flash: 'invert', hitStop: 140, shake: 0.6 }, { at: 1240, vfx: { type: 'focuslines', dur: 2000 } }],
        },
      ]),
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'pagsisiyasat',
      title: { tl: 'Ang Pagsisiyasat', en: 'The Interrogation' },
      card: { tl: 'Ang Pagsisiyasat', en: 'The Interrogation', baybayin: 'ᜐᜒᜌᜐᜆ᜔' },
      backdrop: { id: 'black_cinder_forge', night: true, trough: true },
      ambience: 'dread',
      ambient: ['embers'],
      light: { rim: EMBER, side: 1, brightness: 0.88 },
      beats: staged('black_cinder_forge', [
        { duration: 3600,
          locationId: 'bantay_bato_plaza_storm', backdrop: { soldiers: true }, ambience: 'plaza', ambient: ['ash'], grade: 'cold',
          ...lens('wide_establishing', 880, { view: 180, y: 430, zoom: 1.3, to: { x: 800, y: 440, zoom: 1.02 }, ease: 'out' }),
          
          cues: [{ at: 300, sfx: 'bell', gain: 0.6 }, ...steps(0.9, 1600, 2300, 3000)],
        },
        asked.shot('medium_two_shot', 18, ['daki', 'lira'], 'full', {
          daki: { pose: 'reach', expression: 'cold', looks: 'lira', keys: [{ at: 5200, pose: 'rest', looks: [750, 980], dur: 500 }] },
          lira: { expression: 'shock', pose: 'rest', looks: 'daki', tremble: 1.4, keys: [{ at: 2400, expression: 'sad' }] },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'angry', looks: [750, 980] },
          tala: { pose: 'idle_breathe', expression: 'cold', looks: [750, 980] },
        }, {
          duration: 10100, zoom: 0.92, spatialAnchor: 'From every door in the town to this one',
          line: say('a1e2_s01_daki_01', 'daki', 'forge', 'Fast, low, military. An old general surfacing in a tired smith.', 'Kaelen, alisin mo ang espada sa likod mo! Lira, sa ilalim ng sahig, isama mo ito! Kapag nakita nila iyan, tapos na tayong lahat!', 'Kaelen, take that sword off your back! Lira, under the floor, and take it with you! If they see it, it is the end of us all!', { at: 700 }),
          cues: steps(0.7, 200, 800),
        }),
        // She goes down through the boards on her own feet, and the old man's boot slides the plank home.
        asked.shot('wide_establishing', 24, ['daki', 'lira'], 'full', {
          lira: { props: ['bagaBack'], pit: under(24), pose: 'idle_breathe', expression: 'shock', looks: 'daki', keys: [{ at: 1500, to: [760, 150], pose: 'walk_stride', dur: 1000, move: 'walk' }, { at: 2700, pose: 'crouch', dur: 350 }, { at: 3100, y: 1180, pose: 'heels', dur: 1100, ease: 'inOut' }, { at: 4300, y: 1700, dur: 300 }], leaves: true },
          daki: { pose: 'walk_stride', expression: 'cold', looks: [760, 150], keys: [{ at: 0, to: [520, 190], dur: 800, move: 'walk' }, { at: 850, pose: 'reachLow', dur: 420 }, { at: 1500, pose: 'offer', looks: 'lira', dur: 500 }, { at: 4300, pose: 'shove', looks: [760, 150], dur: 300 }, { at: 5300, to: [480, 40], pose: 'walk_stride', dur: 900, move: 'walk' }, { at: 6200, pose: 'crossed', looks: [750, 980], dur: 400 }] },
          kaelen: { pose: 'idle_breathe', expression: 'cold', looks: [750, 980] },
          tala: { pose: 'idle_breathe', expression: 'cold', looks: 'lira' },
        }, { duration: 6800, zoom: 0.9, backdrop: { things: [{ kind: 'hatch', at: [760, 150], openAt: 1000, shutAt: 4500 }] }, cues: [...steps(0.5, 200, 600, 1700, 2200), { at: 1000, sfx: 'door', gain: 0.4 }, { at: 3500, sfx: 'step', gain: 0.4 }, { at: 4850, sfx: 'door', gain: 0.6, vfx: { type: 'dust', at: [760, 838, 150], amount: 0.8 } }, { at: 5900, sfx: 'heartbeat', gain: 0.6 }] }),
        // One look at the roof, the hood goes up, and the fire takes her there.
        asked.shot('low_angle_hero', 30, 'tala', 'full', {
          tala: { props: ['hood'], pose: 'idle_breathe', expression: 'cold', looks: 'kaelen', keys: [{ at: 700, look: -0.8, dur: 300 }, { at: 1700, pose: 'crouch', dur: 420 }, { at: 2200, pose: 'reachUp', y: 420, dur: 260, ease: 'out' }, { at: 2460, y: -260, dur: 420, ease: 'linear' }], leaves: true },
        }, {
          alone: true, duration: 3300, zoom: 0.84,
          cues: [{ at: 2200, sfx: ['whoosh', 'ignite'], gain: 0.7, vfx: [{ type: 'kickup', at: 'tala.feet', amount: 1.6 }, { type: 'fire', at: 'tala.feet', dur: 500, amount: 1 }] }],
        }),
        {
          // Up on the tie-beam: down flat behind it, and the fire goes out of her eyes last.
          duration: 3900, ...lens('split_level_vertical', 860, { y: 210, zoom: 2.05, to: { y: 200, zoom: 2.3 }, ease: 'inOut' }),
          cast: [actor('tala', 860, { ...level('rafters'), y: 330, props: ['hood', 'chakram'], pose: 'crouch', expression: 'cold', turn: 0.5, shade: 0.3, eyeGlow: '#ff3a48', keys: [{ at: 0, y: 300, dur: 260, ease: 'out' }, { at: 900, pose: 'heels', look: 0.9, dur: 700 }] })],
          cues: [{ at: 240, sfx: 'step', gain: 0.4, vfx: { type: 'dust', at: [860, 336], amount: 0.5 } }, { at: 2500, sfx: 'heartbeat', gain: 0.5 }],
        },
        // Two men, alone in a big room, looking at their own doors.
        asked.shot('wide_establishing', 4, ['daki', 'kaelen'], 'wide', {
          daki: { pose: 'crossed', expression: 'neutral', looks: [750, 980] },
          kaelen: { pose: 'idle_breathe', expression: 'cold', looks: [750, 980] },
        }, { duration: 4200, ambience: 'silence', score: null, zoom: 0.8, push: 0.1, cues: [...tread(0.4, 700, 1400, 2100, 2800), { at: 3500, sfx: 'heartbeat' }] }),
        asked.shot('wide_establishing', 0, ['daki', 'soren'], 'full', {
          hound: { at: [860, 1000], silhouette: true, opacity: 0, eyeGlow: '#dfe9ff', pose: 'idle', keys: [{ at: 560, opacity: 1, dur: 200 }, { at: 1500, to: [1340, 420], dur: 1900, move: 'walk' }] },
          soren: { at: [750, 1010], props: ['chains'], expression: 'cold', opacity: 0, turn: 0.15, keys: [{ at: 900, opacity: 1, dur: 400 }, { at: 1500, to: [1040, 120], pose: 'walk_stride', dur: 3300, ease: 'inOut', move: 'walk' }, { at: 4800, pose: 'loom', looks: 'daki', dur: 500 }] },
          daki: { pose: 'crossed', expression: 'neutral', looks: 'soren' },
          kaelen: { pose: 'idle_breathe', expression: 'cold', looks: 'soren' },
        }, {
          duration: 6000, backdrop: { doorsOpenAt: 500 }, light: { rim: MOON, side: -1, brightness: 0.94 }, zoom: 0.8,
          cues: [{ at: 480, sfx: ['door', 'bigHit'], shake: 0.7, vfx: { type: 'dust', at: [770, 640], amount: 1.4 } }, ...tread(0.9, 1700, 2400, 3100, 3800, 4500)],
        }),
        {
          // The whole house at once: the question upstairs, the answer under it, and the knife above.
          duration: 6800,
          ...lens('split_level_vertical', 800, { y: 465, zoom: 1.02, to: { y: 700, zoom: 1.9, x: 790 }, ease: 'inOut' }),
          cast: house(),
          
          cues: [{ at: 500, sfx: 'heartbeat', gain: 0.5 }, ...tread(0.6, 4300, 5100), { at: 5150, vfx: { type: 'dust', at: [900, 650], amount: 0.5 } }],
        },
        {
          duration: 3900, insert: { id: 'floorboards' }, ambience: 'silence',
          cues: [{ at: 700, sfx: 'step', shake: 0.15 }, { at: 2000, sfx: 'step', shake: 0.2 }, { at: 2900, sfx: 'heartbeat' }],
        },
        {
          duration: 3000, insert: { id: 'eyes', who: 'lira', look: [0, 0.6], snapAt: 900 }, ambience: 'silence', grade: 'dim',
          cues: [{ at: 300, sfx: 'heartbeat' }, { at: 900, sfx: 'step', gain: 0.5 }, { at: 1500, sfx: 'heartbeat' }, { at: 2300, sfx: 'heartbeat', gain: 0.6 }],
        },
        {
          duration: 5200, light: { rim: EMBER, side: 1, brightness: 0.86 },
          ...lens('split_level_vertical', 800, { y: 590, zoom: 1.6, to: { y: 235, zoom: 1.62, x: 800 }, dur: 2200, ease: 'inOut' }),
          cast: house({ soren: { keys: [{ at: 300, x: 860, dur: 1700, ease: 'linear', move: 'walk' }] } }),
          
          cues: [...tread(0.5, 500, 1300), { at: 2900, sfx: 'glint', gain: 0.6, vfx: { type: 'flare', at: 'tala.handB', dur: 700, color: '255,214,120' } }],
        },
        // He walks right up to the boy, and stops looking at the sword.
        asked.shot('wide_establishing', 12, ['kaelen', 'soren'], 'full', {
          soren: { props: ['chains'], pose: 'idle_breathe', expression: 'cold', looks: 'kaelen', keys: [{ at: 500, to: [660, 40], pose: 'walk_stride', dur: 2400, ease: 'inOut', move: 'walk' }, { at: 3000, pose: 'loom', dur: 700 }] },
          kaelen: { pose: 'idle_breathe', expression: 'cold', looks: 'soren' },
          daki: { at: [480, 300], pose: 'rest', expression: 'cold', looks: 'soren' },
        }, { duration: 5400, ambience: 'silence', score: null, push: 0.14, cues: [...tread(0.6, 700, 1400, 2100, 2800), { at: 3700, sfx: 'heartbeat' }, { at: 4600, sfx: 'heartbeat' }] }),
        {
          duration: 7400, ambience: 'silence',
          line: say('a1e2_s01_kaelen_02', 'kaelen', 'whisper_mind', 'Holding completely still. Grief under the fear.', 'Nasa harap ko na siya... pero parang nakatingin ako sa isang bangkay na gawa sa yelo.', 'He is right in front of me... and it is like looking at a corpse made of ice.', { style: 'thought', at: 700 }),
          ...lens('extreme_closeup', 540, { view: -100, y: 262, zoom: 1.9, to: { x: 525, y: 226, zoom: 3 }, ease: 'inOut' }),
          cast: [actor('kaelen', 540, { expression: 'cold', turn: 0.7 })],
          cues: [{ at: 900, sfx: 'glint', gain: 0.5, vfx: { type: 'flare', at: [512, 190], dur: 800, color: '240,244,255' } }, { at: 1500, sfx: 'heartbeat' }],
        },
        {
          duration: 4200, ambience: 'silence', insert: { id: 'eyes', who: 'soren', look: [-0.7, -0.15], snapAt: 700, twitch: true },
          cues: [{ at: 700, sfx: 'heartbeat' }, { at: 860, sfx: 'glint', gain: 0.35 }, { at: 1700, sfx: 'heartbeat' }, { at: 2700, sfx: 'heartbeat' }],
        },
        {
          duration: 1700, ...memory,
          ...lens('medium_two_shot', 690, { y: 480, zoom: 1.75, to: { zoom: 1.9 } }),
          cast: [actor('kaelenKid', 690, { expression: 'warm', turn: 0.5 })],
          cues: [{ at: 0, flash: 'white' }, { at: 1600, flash: 'white' }],
        },
        asked.shot('extreme_closeup', 28, 'soren', 'bust', {
          soren: { props: ['chains'], pose: 'loom', expression: 'cold', looks: 'kaelen', keys: [{ at: 2700, look: -0.9 }] },
        }, {
          duration: 8500, push: 0.08,
          line: say('a1e2_s01_soren_03', 'soren', 'forge', 'One hairline crack in the ice. He covers it at once.', 'Ikaw. Parang kilala ko ang amoy ng uling sa balat mo... nagkita na ba tayo sa mga kampo ng pagsasanay?', 'You. The smell of coal on your skin is familiar... have we met before, in the training camps?', { at: 900 }),
        }),
        asked.shot('extreme_closeup', -20, 'kaelen', 'bust', {
          kaelen: { pose: 'idle_breathe', expression: 'neutral', looks: 'soren', keys: [{ at: 2000, expression: 'cold' }] },
        }, {
          duration: 9000, push: 0.08,
          line: say('a1e2_s01_kaelen_01', 'kaelen', 'forge', 'Steady by force. He is asking a question with his eyes, not his voice.', '...Hindi po, Panginoong Inkisisyon. Panday lang po ako. Hindi pa po ako nakakalabas ng Bantay-Bato.', '...No, Lord Inquisitor. I am only a humble smith who has never left Bantay-Bato.', { at: 800 }),
        }),
        asked.shot('medium_two_shot', 14, ['kaelen', 'soren'], 'waist', {
          soren: { props: ['chains'], pose: 'touch', reach: 'kaelen.forearm', expression: 'cold', looks: 'kaelen' },
          kaelen: { pose: 'idle_breathe', expression: 'pain', looks: 'soren', keys: [{ at: 1200, expression: 'cold', dur: 400 }] },
        }, {
          push: 0.1, cues: [{ at: 100, sfx: ['chain', 'punch'], gain: 0.6, shake: 0.15 }, { at: 5200, sfx: ['chain', 'hum'], gain: 0.6 }],
          line: say('a1e2_s01_soren_07', 'soren', 'forge', 'Feeling for a pulse, finding a question. Curious rather than accusing.', 'Walang ningas sa pulso mo. Isa kang Walang-Ningas... pero bakit kumalansing ang kadena ko sa tapat ng pandayang ito?', 'There is no flame in your pulse. You are a Flameless... then why did I feel my chains stir in front of this forge?', { at: 700 }),
        }),
        // Daki comes in between them, as if by accident.
        asked.shot('medium_two_shot', 16, ['kaelen', 'daki', 'soren'], 'waist', {
          daki: { pose: 'walk_stride', expression: 'neutral', looks: 'soren', keys: [{ at: 0, to: [620, 40], dur: 900, move: 'walk' }, { at: 1000, pose: 'offer', dur: 600 }] },
          soren: { props: ['chains'], pose: 'loom', expression: 'cold', looks: 'daki', keys: [{ at: 300, to: [1040, 90], dur: 900, move: 'walk' }] },
          kaelen: { at: [260, 130], pose: 'idle_breathe', expression: 'cold', looks: 'soren' },
        }, {
          duration: 12500,
          line: say('a1e2_s01_daki_03', 'daki', 'forge', 'Bowed and helpful, a little dim. A master strategist playing a fool.', 'Pasensya na po, Ginoo! Nagtutunaw po kami ng batong-balani mula sa lumang minahan. Madalas po nitong hatakin ang bakal ng mga dumadaang kawal.', 'Forgive us, my lord! We are smelting lodestone from the old mine. It often pulls at the iron weapons of passing soldiers.', { at: 1100 }),
          cues: steps(0.5, 300, 800),
        }),
        {
          // One breath in which he could still say the other thing.
          duration: 3800, ambience: 'silence',
          ...lens('split_level_vertical', 830, { y: 540, zoom: 1.5, to: { zoom: 1.7, x: 880, y: 520 } }),
          cast: house({ soren: { x: 900, expression: 'closed', turn: -0.4, keys: [{ at: 2300, expression: 'cold', turn: 0.4, dur: 300 }] } }),
          cues: [{ at: 500, sfx: 'heartbeat' }, { at: 1500, sfx: 'heartbeat' }, { at: 2500, sfx: 'chain', gain: 0.4 }],
        },
        asked.shot('medium_two_shot', 26, ['soren', 'hound'], 'waist', {
          soren: { props: ['chains'], expression: 'cold', pose: 'idle_breathe', looks: 'daki', keys: [{ at: 700, looks: 'hound', dur: 600 }] },
          hound: { at: [1420, 200], pose: 'loom', looks: 'soren' },
        }, {
          duration: 7800, light: { rim: MOON, side: -1, brightness: 0.94 },
          line: say('a1e2_s01_soren_04', 'soren', 'forge', 'Official, final. He lets the excuse pass, and does not say why.', 'Kukumpiskahin ng Orden ang lahat ng batong-balani bukas.', 'The Order will confiscate all of this lodestone tomorrow.', { at: 1200 }),
        }),
        // The soldier goes first. The officer has one more thing to say, and says it to the floor.
        asked.shot('wide_establishing', 8, ['kaelen', 'daki', 'soren'], 'full', {
          hound: { pose: 'walk_stride', turn: -0.3, keys: [{ at: 0, to: [760, 1060], dur: 2300, move: 'walk' }], leaves: true },
          soren: { props: ['chains'], pose: 'walk_stride', expression: 'closed', turn: -0.6, keys: [{ at: 300, to: [620, 100], dur: 1500, move: 'walk' }, { at: 1800, pose: 'loom', dur: 400 }] },
          kaelen: { pose: 'idle_breathe', expression: 'cold', looks: 'soren' },
          daki: { at: [40, 260], pose: 'crossed', expression: 'cold', looks: 'soren' },
        }, { duration: 3200, backdrop: { doorsOpenAt: -1 }, light: { rim: MOON, side: 1, brightness: 0.92 }, cues: [...tread(0.6, 500, 1100, 1700), ...steps(0.5, 400, 900, 1400, 1900)] }),
        asked.shot('medium_two_shot', 14, ['kaelen', 'soren'], 'bust', {
          soren: { props: ['chains'], pose: 'loom', expression: 'closed', turn: 0.4, look: -0.8 },
          kaelen: { pose: 'idle_breathe', expression: 'cold', looks: 'soren', keys: [{ at: 2900, expression: 'shock' }] },
        }, {
          duration: 13200, ambience: 'silence', backdrop: { doorsOpenAt: -1 }, light: { rim: MOON, side: 1, brightness: 0.92 }, push: 0.1,
          line: say('a1e2_s01_soren_06', 'soren', 'forge', 'To the boy alone. A warning that sounds like a threat.', 'At ikaw, binata... humarap ka sa plasa pagsikat ng araw. Kung may itinatago ka pang iba sa bahay na ito, isama mo sila, kung ayaw mong sunugin ko sila nang buhay.', 'And you, young man... present yourself in the plaza at first light. If you are hiding anyone else in this house, bring them, unless you want me to burn them alive.', { at: 900 }),
        }),
        asked.shot('wide_establishing', 4, ['kaelen', 'soren'], 'full', {
          soren: { props: ['chains'], pose: 'walk_stride', expression: 'cold', turn: 0.4, keys: [{ at: 200, to: [760, 1080], dur: 3900, ease: 'linear', move: 'walk' }], leaves: true },
          kaelen: { pose: 'idle_breathe', expression: 'shock', looks: [760, 980] },
          daki: { pose: 'rest', expression: 'cold', looks: [760, 980] },
        }, { duration: 5600, backdrop: { doorsOpenAt: -1 }, light: { rim: MOON, side: 1, brightness: 0.92 }, zoom: 0.86, cues: [...tread(0.6, 500, 1200, 1900, 2600, 3300), { at: 4300, sfx: 'door', gain: 0.6 }] }),
      ]),
    },
    angLamat,
    // ------------------------------------------------------------------ 4
    {
      id: 'lihim-na-lagusan',
      title: { tl: 'Ang Lihim na Lagusan', en: 'The Smugglers\' Way' },
      backdrop: { id: 'black_cinder_forge', night: true, trough: true },
      ambience: 'dread',
      ambient: ['embers'],
      light: { rim: EMBER, side: 1, brightness: 0.9 },
      beats: staged('black_cinder_forge', [
        // The boards come up before the footsteps are gone.
        lagusan.shot('medium_two_shot', 10, ['kaelen', 'lira'], 'full', {
          kaelen: { at: [620, 200], pose: 'kneel', expression: 'shock', looks: 'lira', keys: [{ at: 500, pose: 'kneel', expression: 'sad', dur: 500 }] },
          lira: { at: [900, 200], props: ['bagaBack'], pit: { x: 900, z: 108 }, y: 1240, pose: 'reachUp', expression: 'shock', looks: 'kaelen', keys: [{ at: 700, y: 850, pose: 'heels', dur: 1200, ease: 'inOut' }] },
          daki: { pose: 'crossed', expression: 'cold', looks: [750, 980] },
        }, {
          backdrop: { things: [{ kind: 'hatch', at: [900, 200], openAt: 150 }] }, spatialAnchor: 'The door has hardly shut, and he is already on his knees at the boards',
          line: say('a1e2_s02_kaelen_03', 'kaelen', 'forge', 'All the calm gone out of him at once.', 'Lira! Ayos ka lang ba? Hindi ka ba nasaktan?', 'Lira! Are you all right? You are not hurt?', { at: 700 }),
          cues: [{ at: 100, sfx: 'door', gain: 0.4, vfx: { type: 'dust', at: [860, 838], amount: 0.5 } }],
        }),
        lagusan.shot('extreme_closeup', -14, 'lira', 'bust', {
          lira: { props: ['bagaBack'], pose: 'heels', expression: 'sad', looks: 'kaelen', tremble: 1.6, keys: [{ at: 1200, expression: 'warm' }, { at: 2600, expression: 'sad' }] },
        }, {
          line: say('a1e2_s02_lira_02', 'lira', 'forge', 'Trying a smile that will not hold still.', 'Ayos lang ako, Kuya... pero nanginginig pa rin ang mga tuhod ko.', 'I\'m all right, Brother... but my knees are still shaking.', { at: 500 }),
        }),
        // Then the roof lets go of her.
        lagusan.shot('wide_establishing', -6, ['kaelen', 'tala', 'daki'], 'full', {
          daki: { pose: 'crossed', expression: 'cold', looks: [750, 980] },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'shock', looks: [750, 980], keys: [{ at: 1200, looks: 'tala', dur: 300 }] },
          lira: { pose: 'rest', expression: 'sad', looks: 'daki' },
          tala: { y: 420, pose: 'midair_acrobatic', expression: 'neutral', turn: -0.6, keys: [{ at: 700, y: 850, dur: 300, ease: 'linear' }, { at: 1000, pose: 'crouch', dur: 90 }, { at: 1600, pose: 'idle_breathe', looks: 'kaelen', dur: 600 }] },
        }, {
          duration: 12300, zoom: 0.86, sweep: [-6, 6],
          line: say('a1e2_s02_tala_01', 'tala', 'forge', 'Straight out of the landing. Practical, already looking for the way out.', 'Masuwerte ka pa rin, panday. Pero nilagyan na nila ng selyo ang pinto sa harap. Bantay-sarado na ang lahat ng daan sa itaas.', 'You are lucky, smith. But they have sealed the front door. Every road above the ground is guarded now.', { ...ALYA, at: 2500 }),
          cues: [{ at: 1000, sfx: 'step', shake: 0.15, vfx: { type: 'kickup', at: [1080, 850], amount: 1.2 } }],
        }),
        // Iron under stone, and an old man's whole back behind it.
        lagusan.shot('wide_establishing', -14, ['daki', 'kaelen', 'lira'], 'full', {
          daki: { at: [330, 150], props: ['warHammer'], pose: 'walk_stride', expression: 'cold', turn: -0.7, keys: [{ at: 0, to: [270, 200], dur: 600, move: 'walk' }, { at: 700, pose: 'coil_anticipation', dur: 700 }, { at: 1500, pose: 'weapon_lock_brace', expression: 'pain', dur: 500 }, { at: 2300, to: [180, 200], dur: 1600, ease: 'inOut', move: 'skid' }, { at: 4300, pose: 'rest', looks: 'kaelen', dur: 900 }] },
          kaelen: { at: [620, 100], props: ['bagaBack'], pose: 'idle_breathe', expression: 'shock', looks: 'daki' },
          lira: { at: [800, 160], pose: 'rest', expression: 'shock', looks: 'daki' },
          tala: { at: [980, 120], pose: 'idle_breathe', expression: 'cold', looks: [750, 980] },
        }, {
          duration: 14800, backdrop: { tunnelAt: 2300 }, zoom: 0.92,
          line: say('a1e2_s02_daki_04', 'daki', 'forge', 'Through his teeth as the stone moves. Orders, but each one costs him.', 'Hindi tayo dadaan sa itaas. Ginamit ng mga lumang minero ang lagusang ito noong digmaan. Sa ilalim ng minahan ang tuloy nito, palabas sa kabilang lambak.', 'We are not going above the ground. The old miners used this tunnel in the time of the war. It runs through the depths of the mine and out into the far valley.', { at: 2900 }),
          cues: [{ at: 1500, sfx: 'chain', gain: 0.4 }, { at: 2300, sfx: ['rumble', 'door'], tremor: { dur: 1800, power: 0.35 }, vfx: { type: 'dust', at: [200, 760], amount: 1.4 } }, { at: 4100, vfx: { type: 'gale', dur: 1800, amount: 0.4, angle: 0 } }],
        }),
        lagusan.shot('medium_two_shot', 16, ['kaelen', 'tala'], 'waist', {
          tala: { pose: 'idle_breathe', expression: 'cold', looks: 'kaelen', keys: [{ at: 1200, pose: 'point', dur: 500 }, { at: 5200, pose: 'idle_breathe', expression: 'neutral', dur: 500 }] },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'neutral', looks: 'tala' },
        }, {
          backdrop: { tunnelAt: -1 }, spatialAnchor: 'She does not go near the hole: she is looking at the furnace',
          line: say('a1e2_s02_tala_07', 'tala', 'forge', 'Quick and practical. It is the nearest she comes to a goodbye.', 'Mauna na kayo sa lagusan. Sa daanan ng usok ng pugon ako lalabas, at ililigaw ko ang mga bantay sa bubong.', 'You go first, by the tunnel. I will leave by the furnace\'s smoke shaft, and lead the guards on the roof astray.', { ...ALYA, at: 700 }),
        }),
        lagusan.shot('wide_establishing', 34, ['tala', 'kaelen'], 'full', {
          tala: { props: ['hood'], pose: 'idle_breathe', expression: 'cold', looks: [1420, 420], keys: [{ at: 100, to: [1400, 330], pose: 'dash_lean_blur', move: 'dash', dur: 900 }, { at: 1150, pose: 'crouch', dur: 260 }, { at: 1500, pose: 'reachUp', y: 380, dur: 260, ease: 'out' }, { at: 1760, y: -420, dur: 460, ease: 'linear' }], leaves: true },
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'shock', looks: [1420, 420] },
        }, {
          duration: 3400, backdrop: { tunnelAt: -1 }, zoom: 0.8,
          cues: [...steps(0.5, 200, 480, 760), { at: 1500, sfx: ['whoosh', 'ignite'], vfx: [{ type: 'fire', at: 'tala.feet', dur: 600, amount: 1.2 }, { type: 'kickup', at: 'tala.feet', amount: 1.4 }] }, { at: 2300, sfx: 'door', gain: 0.3, vfx: { type: 'dust', at: [1400, 620], amount: 1 } }],
        }),
        lagusan.shot('extreme_closeup', -24, 'kaelen', 'bust', {
          kaelen: { props: ['bagaBack'], pose: 'idle_breathe', expression: 'pain', looks: 'daki' },
        }, { duration: 5100, backdrop: { tunnelAt: -1 }, line: say('a1e2_s02_kaelen_01', 'kaelen', 'forge', 'Hurrying him, and starting to understand.', 'Halika na po, Ama! Bakit hindi pa kayo pumapasok?!', 'Come on, Father! Why aren\'t you going in?!', { at: 700 }) }),
        lagusan.shot('medium_two_shot', -10, ['daki', 'kaelen'], 'waist', {
          daki: { pose: 'walk_stride', expression: 'warm', looks: 'kaelen', keys: [{ at: 0, to: [410, 130], dur: 900, move: 'walk' }, { at: 1000, pose: 'touch', reach: 'kaelen.shoulder', dur: 700 }] },
          kaelen: { props: ['bagaBack'], pose: 'rest', expression: 'sad', looks: 'daki' },
        }, {
          duration: 10500, backdrop: { tunnelAt: -1 }, push: 0.12,
          line: say('a1e2_s02_daki_02', 'daki', 'forge', 'Gentle at last. A sad smile he does not hide.', 'Mabagal na ako para sa inyo, Kaelen. Kailangang may maiwan dito para iligaw ang mga aso ni Vane kapag bumalik sila.', 'I am too slow for you, Kaelen. Someone has to stay and mislead Vane\'s hounds when they come back.', { at: 1400 }),
        }),
        // She holds on until she cannot.
        lagusan.shot('medium_two_shot', -4, ['daki', 'lira'], 'full', {
          daki: { pose: 'rest', expression: 'warm', looks: 'lira' },
          lira: { at: [700, 60], pose: 'grab', expression: 'sad', looks: 'daki', tremble: 1 },
          kaelen: { at: [120, 240], props: ['bagaBack'], pose: 'rest', expression: 'sad', looks: 'lira' },
        }, {
          duration: 6800, backdrop: { tunnelAt: -1 }, spatialAnchor: 'The boy is already at the hole. The girl is not',
          line: say('a1e2_s02_daki_06', 'daki', 'forge', 'Holding her close, saying it to the boy over her head. An order, and a plea.', 'Iligtas mo si Lira, at huwag kang lilingon pabalik!', 'Save Lira, and do not look back!', { at: 1300 }),
        }),
        {
          // What he lifts next has not left the wall in twenty years.
          duration: 6600, planned: true, steady: true, backdrop: { trough: true, tunnelAt: -1 }, ambience: 'silence', light: { rim: '#ffc24a', side: 1, brightness: 0.95 },
          ...lens('low_angle_hero', 800, { view: -20, sweep: [-8, 8], y: 520, zoom: 1.25, to: { y: 372, zoom: 1.06 }, dur: 2700, ease: 'inOut' }),
          cast: [actor('daki', 800, { props: ['warHammer', 'warHammerB'], pose: 'kneel', expression: 'closed', turn: 0.2, keys: [{ at: 1500, pose: 'coil_anticipation', dur: 900 }, { at: 2700, pose: 'loom', expression: 'cold', dur: 900, ease: 'over' }] })],
          
          cues: [{ at: 300, sfx: 'rumble', gain: 0.4 }, { at: 1600, sfx: 'chain', gain: 0.5 }, { at: 2700, sfx: ['toll', 'step'], shake: 0.35, vfx: [{ type: 'kickup', at: [800, 850], amount: 1.8 }, { type: 'goldSparks', at: 'daki.tip', amount: 0.5 }], scar: { type: 'crater', at: [800, 0], size: 0.6 } }],
        },
      ]),
    },
  ],
};
