import type { Episode, PropId } from '../../types/episode';
import { DAWN } from '../arc2/kit';
import { bout } from '../bout';
import { teller } from '../tell';
import { CAST3 } from './cast';
import { ARMED2, bird, BOW, EMERALD, garuda, K2, LIT2, M, ship, T, T2, VIOLET, Z } from './gear';
import { TEXT } from './script';

const { line: L, act: A, run: R, now: N, scene, pages: P } = teller('a3e16', TEXT, CAST3);
const LEAF = '#ffe08a'; const SUNFIRE = '#ff8a3a'; const ROOT = '255,206,110';
const PRINCESS: PropId[] = ['uncloaked'];

/** The body is her brother's. Everybody in the room is trying to win without hurting it. */
const throne = bout('Kaelen vs. the vessel', { who: 'kaelen', props: ARMED2, rim: '#9fc4ff', trail: 'eclipse', reach: 330 }, { who: 'dayaw', props: ['falseCirclet', 'greatspear'], rim: '#ffd27a', trail: 'solar', reach: 380 }, { x: [400, 1220], stage: { ambience: 'forge', light: { rim: SUNFIRE, side: 1, brightness: 1 } } });

export const episode16: Episode = {
  id: 'arc3-ep16', number: 16,
  title: { tl: 'Ang Pagkakanulo sa Puno ng Mundo', en: 'The Betrayal at the World-Tree' },
  synopsis: {
    tl: 'Isang reyna ang matagal nang patay. Isang tiyuhin ang luluhod nang buhay. At sa Kabisera ng Apoy, hihiling si Tala na iligtas ang kapatid na pumatay sa kanilang ama.',
    en: 'A queen has been dead for a century. An uncle will kneel alive. And in the Capital of Fire, Tala will ask them to save the brother who has just killed their father.',
  },
  endCard: { kicker: { tl: 'Sa susunod:', en: 'Next:' }, tl: 'Ang Lumubog na Kaharian ng Karimlan', en: 'The Sunken Kingdom of Karimlan', baybayin: 'ᜃᜇᜒᜋ᜔ᜎᜈ᜔' },
  scenes: [
    // ------------------------------------------------------------------ pp. 227-228
    scene({
      id: 'mga-gintong-ugat', title: { tl: 'Ang mga Gintong Ugat', en: 'The Golden Roots' }, card: { kicker: { tl: 'Ikadalawampu\'t Walong Kabanata', en: 'Chapter Twenty-Eight' }, tl: 'Ang Pagkakanulo sa Puno ng Mundo', en: 'The Betrayal at the World-Tree', baybayin: 'ᜉᜓᜈᜓ' },
      backdrop: { id: 'world_tree_sanctum' }, ambience: 'dread', ambient: ['motes'], light: { rim: LEAF, side: 1, brightness: 0.92 }, grade: 'gold', score: 'dread', env: 'cavern', cold: true,
      stand: { kaelen: { at: [560, 0], props: K2, face: 'cold' }, lira: { at: [380, 60], face: 'shock' }, mayari: { at: [160, 20], props: M, face: 'cold' }, hiraya: { at: [820, 60], props: ['vineSpear'], face: 'shock' }, zephyr: { at: [-60, 70], props: Z, face: 'cold' } },
    }, [
      A(5600, ['amihan', 'hiraya', 'kaelen', 'lira'], 'wide', 'worm_eye_cathedral', { amihan: { at: [1240, 40], y: 120, scale: 0.72, turn: -0.7, pose: 'channel', expression: 'cold', eyeGlow: '#ffd060', keys: [{ at: 400, y: 560, pose: 'channel', dur: 4200, ease: 'linear' }] }, hiraya: { looks: 'amihan' }, kaelen: { looks: 'amihan' }, lira: { looks: 'amihan' } }, { cues: [{ at: 300, sfx: ['rumble', 'choir'], tremor: { dur: 5000, power: 0.3 }, vfx: [{ type: 'rootlash', at: [1240, 0], to: 'amihan.chest', dur: 5400, amount: 1.6, color: ROOT }, { type: 'petals', at: [1100, 200], dur: 5000, amount: 1.6 }] }] }),
      N('amihan', { at: [1240, 40], y: 560, scale: 0.72, pose: 'channel', face: 'cold', eyeGlow: '#ffd060' }),
      ...P(`
        227.2 cold/channel >lira @low | The little Singer hears far too well. I no longer need to pretend in front of you. | A child's mouth. The voice is an old man's, and it comes out of the floor.
        227.3 shock/reach >amihan @two | My Queen?! What are those golden roots in your back?! Why are you caging us?! | Thorns are already round her ankles. She has not noticed.
        227.4 smirk/channel >hiraya @bust | Luntian's mind has been dead a long time, Captain. For a hundred years this body has been only one of my eyes. The eye of the Architect of Alapaap! | It has been waiting a hundred years for somebody to tell.
        +227.41 Druida sad/clutch >amihan @face | ...Siya ang nagturo sa akin ng unang awit ko. ...Ikaw pala 'yon? | ...She taught me my very first song. ...That was you? | All the soldier goes out of her voice.
        227.5 angry/point >amihan @low | He's the one who sent Lakan-Gubat to Alapaap! The ruler of Gubat-Lunti is under the Architect's control! | One arm is already in front of his sister.`),
      A(5600, ['kaelen', 'zephyr', 'amihan', 'hiraya', 'lira'], 'wide', 'wide_establishing', { kaelen: { props: ARMED2, turn: 0.85, keys: [{ at: 300, pose: 'coil_anticipation', dur: 250 }, { at: 700, to: [700, 0], pose: 'slash_followthrough', expression: 'shout', dur: 130, ease: 'strike' }, { at: 1800, pose: 'stance_low_guard', dur: 400 }] }, zephyr: { at: [80, 70], props: BOW, turn: 0.85, pose: 'draw', keys: [{ at: 2200, pose: 'loose', expression: 'shout', dur: 80 }] }, amihan: { turn: -0.7, keys: [{ at: 2450, pose: 'shove', dur: 160 }, { at: 3700, pose: 'reachUp', expression: 'smirk', dur: 500 }] }, hiraya: { looks: 'amihan', pose: 'crouch' }, lira: { looks: 'amihan', pose: 'recoil' } }, { combat: true, score: 'battle', cues: [{ at: 300, sfx: 'whoosh', vfx: { type: 'rootlash', at: [1240, 500], to: [560, 600], dur: 600, amount: 1.4, color: ROOT } }, { at: 830, sfx: ['slash', 'shatter'], hitStop: 110, vfx: [{ type: 'slash', at: [720, 560], angle: -24, dur: 420, amount: 2 }, { type: 'debris', at: [760, 600], amount: 1.8 }] }, { at: 2260, sfx: ['bow', 'thunder'], vfx: { type: 'bolt', at: 'zephyr.hand', to: 'amihan.chest', dur: 420, amount: 1.4, color: '140,250,230' } }, { at: 2650, sfx: ['bigHit', 'shatter'], vfx: { type: 'ring', at: [1180, 380], amount: 1.8, color: '120,210,90' } }, { at: 4000, sfx: ['glass', 'sting', 'rumble'], flash: 'white', shake: 'cataclysm', vfx: [{ type: 'shards', at: [1240, 260], amount: 2.6, color: '110,250,140' }, { type: 'aura', at: 'amihan.hand', dur: 1500, amount: 1.4, color: '110,250,140' }] }] }),
      ...P(`227.6 shout/reachUp >kaelen @low | Carry the Stone of Nature to Alapaap! And for you down here, a fire is coming that will burn this whole forest! | The green stone goes up through the ceiling like a swallowed breath.`),
      A(3800, ['amihan', 'hiraya', 'kaelen', 'lira'], 'wide', 'wide_establishing', { amihan: { keys: [{ at: 200, y: -500, pose: 'reachUp', dur: 1700, ease: 'linear' }], leaves: true }, hiraya: { looks: 'kaelen', keys: [{ at: 700, pose: 'kneel', expression: 'pain', dur: 500 }] }, kaelen: { looks: 'hiraya' }, lira: { pose: 'clutch' } }, { backdrop: { shardTaken: true }, cues: [{ at: 200, sfx: ['rumble', 'roar'], shake: 'heavy', tremor: { dur: 3400, power: 0.7 }, vfx: [{ type: 'debris', at: [900, 100], amount: 2.4 }, { type: 'dust', at: [800, 500], amount: 2 }] }] }),
      N('hiraya', { at: [900, 60], props: ['vineSpear'], pose: 'kneel', face: 'pain' }), N('kaelen', { at: [600, 0], props: ARMED2, face: 'angry' }),
      ...P(`
        228.1 pain/kneel >kaelen @two | The forest's veil is gone! And a fleet from Apoy-Bayan is already burning our northern border!! | She feels it in her own skin, tree by tree.
        228.2 angry/point >kaelen @bust | He has sealed the way up! We were used as a distraction again, while the Architect took the Stone of the Forest! | He kicks the root-wall. It is like kicking a mountain.
        228.3 shout/reach >kaelen @two | Brother Kaelen! If we don't calm the rage in the root, inside the dragon's skull, all of Gubat-Lunti will explode, and everyone who lives here with it! | She has both hands over her ears and it isn't helping.
        228.4 cold/command >zephyr @low | We won't let their home be destroyed! Zephyr, Captain, climb out, and help the druids against that fleet! | The orders come out in the right order. A year ago he had never given one.
        228.5 cold/idle_breathe >mayari @group | Lira, Mayari and I will calm the heart of the Balete-Ina, down here! | He has already turned to the skull.
        +228.51 Zephyr sad/reach >hiraya @two | Kapitan. Mamaya na natin siya ipagluluksa. Ngayon, may bahay pa kayong puwedeng iligtas. | Captain. We'll mourn her later. Right now, you still have a home to save. | He holds down a hand. He learned this one himself, only days ago.`),
    ]),
    // ------------------------------------------------------------------ p. 228-229
    scene({
      id: 'puso-ng-balete-ina', title: { tl: 'Ang Puso ng Balete-Ina', en: 'The Heart of the Balete-Ina' }, backdrop: { id: 'world_tree_sanctum', shardTaken: true }, ambience: 'cavern', ambient: ['motes', 'rocks'], light: { rim: '#a8ff9a', side: -1, brightness: 0.95 }, score: 'forest', env: 'cavern', cold: true,
      stand: { kaelen: { at: [980, 0], props: ARMED2, face: 'cold' }, lira: { at: [660, 40], face: 'cold' }, mayari: { at: [330, 30], props: M, face: 'cold' } },
    }, [
      A(6400, ['kaelen', 'lira', 'mayari'], 'wide', 'wide_establishing', { kaelen: { turn: 0.5, keys: [{ at: 400, pose: 'slamUp', dur: 500 }, { at: 1100, pose: 'slamDown', expression: 'shout', dur: 130, ease: 'strike' }, { at: 1500, pose: 'kneel', expression: 'closed', dur: 600 }] }, lira: { turn: 0.6, keys: [{ at: 2300, pose: 'sing', expression: 'closed', dur: 600 }] }, mayari: { turn: 0.6, keys: [{ at: 3300, pose: 'bestow', expression: 'closed', dur: 600 }] } }, { cues: [{ at: 1230, sfx: ['bigHit', 'gravity'], shake: 'heavy', vfx: [{ type: 'ring', at: [1050, 838], amount: 2, color: '255,206,110' }, { type: 'gravity', at: [1060, 700], dur: 4600, amount: 1.2 }] }, { at: 2500, sfx: 'choir', vfx: { type: 'choir', at: 'lira.chest', dur: 3700, amount: 1.6 } }, { at: 3500, sfx: 'swell', vfx: [{ type: 'bestow', at: [1060, 700], to: 'mayari.hand', dur: 2800, amount: 1.2, color: '110,190,255' }, { type: 'petals', at: [900, 200], dur: 2800, amount: 2 }] }] }),
      ...P(`+228.52 Lira warm/sing >kaelen @bust | Hindi siya galit, Kuya. Natatakot lang siya. Matagal na siyang walang kasama. | It isn't angry, Brother. It's only scared. It's been alone for such a long time. | With her eyes shut, patting something none of them can see.`),
      N('lira', { at: [660, 40], pose: 'sing', face: 'warm' }), N('kaelen', { at: [980, 0], props: ARMED2, pose: 'kneel', face: 'shock' }),
    ]),
    scene({
      id: 'ang-katotohanan-ng-bakunawa', title: { tl: 'Ang Katotohanan ng Bakunawa', en: 'The Truth of the Bakunawa' }, backdrop: { id: 'mythic_first_age_vision', era: 'keeper' }, ambience: 'silence', ambient: ['motes'], light: { rim: LEAF, side: 1, brightness: 1.05 }, grade: 'gold', score: 'reading', env: 'cavern', cold: true,
      stand: { mayari: { at: [470, 30], props: M, face: 'shock' }, lira: { at: [740, 60], face: 'warm' }, kaelen: { at: [1050, 0], props: K2, face: 'shock' } },
    }, [
      ...P(`229.1 shock/reachUp >lira @wide | Look! The memory of the tree is showing us what happened, in the First Age! | Whispered. It would be rude to shout in here.`),
      A(5200, ['mayari', 'lira', 'kaelen'], 'wide', 'worm_eye_cathedral', { mayari: { away: true, turn: 0.4 }, lira: { away: true, turn: 0.3 }, kaelen: { away: true, turn: 0.3 } }, { cues: [{ at: 300, sfx: ['choir', 'swell'] }] }),
      ...P(`229.2 warm/idle_breathe >kaelen @two | The tree's song says... the Bakunawa were never monsters that destroy the world! They were the first guardians of Kalayaan! | She is translating as fast as she can, and crying as fast as she can.`),
      A(5000, ['mayari', 'kaelen'], 'full', 'medium_two_shot', { mayari: { turn: 0.6, keys: [{ at: 1400, expression: 'sad', pose: 'clutch', dur: 600 }] }, kaelen: { turn: -0.4, keys: [{ at: 1600, expression: 'angry', dur: 500 }] } }, { alone: true, backdrop: { era: 'betrayal' }, grade: 'crimson', score: 'dread', cues: [{ at: 700, sfx: ['sting', 'roar'], shake: 'heavy', flash: 'ember' }] }),
      ...P(`
        229.3 shock/clutch >kaelen @bust | And the six Veritas Shards... they were never a gift from Bathala-Ulan... | The first prayer she ever learned is about that gift.
        229.4 angry/clutch >mayari @low | ...they are pieces of the Bakunawa's living heart, hacked off by the First King, so that he could be a god! | His hand has gone to his own chest. There is one in there.
        +229.41 Mayari sad/idle_breathe >kaelen @two | Kung gano'n... ang dala-dala natin, hindi biyaya. Ninakaw. | Then... what we've been carrying was never a blessing. It was stolen. | She is holding the blue stone a little away from herself.
        +229.42 Kaelen cold/idle_breathe >mayari @face | Ibabalik natin. | Then we give it back. | It is the first time anybody has said it.`),
      N('kaelen', { at: [1050, 0], props: ARMED2, face: 'cold' }),
      ...P(`229.5 cold/command >mayari @group | The root of the tree is safe. Come on, up to the surface. Zephyr needs us! | The vision is still fading as they run through it.`),
    ]),
    // ------------------------------------------------------------------ p. 230
    scene({
      id: 'bilog-ng-katahimikan', title: { tl: 'Ang Bilog ng Katahimikan', en: 'The Circle of Silence' }, backdrop: { id: 'gubat_diwa_bioluminescent_canopy', skylightAt: -1, things: [ship([420, 2200], 780, 1), ship([1300, 2600], 980, 1)] }, ambience: 'forge', ambient: ['embers', 'ash'], light: { rim: SUNFIRE, side: 1, brightness: 0.98 }, grade: 'crimson', score: 'battle', cold: true, wind: 0.0018,
      stand: { hiraya: { at: [250, 60], props: ['vineSpear'], face: 'angry' }, zephyr: { at: [1330, 60], props: BOW, face: 'angry' } },
    }, [
      A(4600, ['hiraya', 'zephyr'], 'wide', 'wide_establishing', { hiraya: { turn: 0.6, keys: [{ at: 500, pose: 'throwOut', expression: 'shout', dur: 200, ease: 'strike' }, { at: 1800, pose: 'weapon_lock_brace', dur: 400 }] }, zephyr: { turn: -0.6, pose: 'draw', keys: [{ at: 1200, pose: 'loose', dur: 80 }, { at: 2000, pose: 'draw', dur: 400 }, { at: 3000, pose: 'loose', dur: 80 }] } }, { combat: true, cues: [{ at: 300, sfx: ['bigHit', 'ignite'], shake: 'heavy', vfx: [{ type: 'fire', at: [620, 420], dur: 4200, amount: 2 }, { type: 'debris', at: [620, 300], amount: 2 }] }, { at: 1260, sfx: ['bow', 'thunder'], vfx: { type: 'bolt', at: 'zephyr.hand', to: [500, 120], dur: 500, amount: 1.4, color: '140,250,230' } }, { at: 3060, sfx: ['bow', 'thunder'], vfx: { type: 'bolt', at: 'zephyr.hand', to: [900, 60], dur: 500, amount: 1.4, color: '140,250,230' } }] }),
    ]),
    scene({
      id: 'punong-barko-ni-bagwis', title: { tl: 'Ang Punong-Barko ni Bagwis', en: 'Bagwis\'s Flagship' }, backdrop: { id: 'pale_scale_flagship' }, ambience: 'engine', ambient: ['embers'], light: { rim: SUNFIRE, side: -1, brightness: 0.95 }, grade: 'crimson', score: 'battle', cold: true,
      stand: { bagwis: { at: [900, 0], face: 'smirk' }, guard: { at: [380, 60], face: 'cold', looks: 'bagwis' } },
    }, [
      ...P(`230.1 shout/command >guard @low | Burn every branch of Gubat-Lunti! Our Lord already has the Stone of Nature. Nothing is to be left alive here! | A small man, on a very large ship.`),
    ]),
    scene({
      id: 'limampung-bala', title: { tl: 'Limampung Bala', en: 'Fifty Shells' }, backdrop: { id: 'gubat_diwa_bioluminescent_canopy', skylightAt: -1, things: [ship([420, 2200], 780, 1), ship([1300, 2600], 980, 1)] }, ambience: 'forge', ambient: ['embers', 'ash'], light: { rim: '#8fd0ff', side: 1, brightness: 1 }, score: 'battle', cold: true, wind: 0.0016,
      stand: { mayari: { at: [560, 0], props: M, face: 'angry' }, kaelen: { at: [900, 0], props: ARMED2, face: 'cold' }, lira: { at: [330, 90], face: 'shock' }, hiraya: { at: [120, 20], props: ['vineSpear'], face: 'shock' }, zephyr: { at: [1260, 90], props: Z, face: 'cold' } },
    }, [
      ...P(`230.2 angry/bestow >kaelen @low !water | This forest will not burn, as long as I hold the Stone of Water! | The sea comes up out of the ground, because she asked it to.`),
      A(4600, ['mayari', 'kaelen', 'hiraya', 'lira', 'zephyr'], 'wide', 'wide_establishing', { mayari: { turn: 0.5, pose: 'bestow', expression: 'shout' }, kaelen: { turn: 0.6 }, hiraya: { turn: 0.6 }, lira: { turn: 0.5 }, zephyr: { turn: -0.4 } }, { cues: [{ at: 200, sfx: ['splash', 'steam'], shake: 'heavy', vfx: [{ type: 'tide', at: [800, 700], dur: 4000, amount: 3 }, { type: 'steam', at: [900, 300], amount: 3 }] }, { at: 2500, sfx: 'thunder', gain: 0.8 }, { at: 2700, sfx: 'thunder', gain: 0.8 }] }),
      A(4200, 'kaelen', 'waist', 'extreme_closeup', { kaelen: { turn: 0.5, pose: 'idle_breathe', expression: 'cold', keys: [{ at: 1000, expression: 'closed', dur: 800 }] } }, { alone: true, ambience: 'silence', score: null, cues: [{ at: 500, sfx: 'heartbeat' }, { at: 1700, sfx: 'heartbeat' }, { at: 2900, sfx: 'heartbeat' }] }),
      ...P(`230.3 closed/slashAcross >hiraya @low !eclipse | The root of the Balete-Ina taught me what the silence of night really is... ART OF KARIMLAN: CIRCLE OF SILENCE!! | The first half is a whisper. The second half has no echo at all.`),
      A(6400, ['kaelen', 'mayari', 'hiraya', 'lira', 'zephyr'], 'wide', 'wide_establishing', { kaelen: { props: LIT2, turn: 0.6, pose: 'coil_anticipation', eyeGlow: '#ffcf5a', keys: [{ at: 500, pose: 'slash_followthrough', expression: 'cold', dur: 160, ease: 'strike' }, { at: 4200, pose: 'idle_breathe', dur: 900 }] }, mayari: { turn: 0.6, expression: 'shock' }, hiraya: { turn: 0.6, expression: 'shock' }, lira: { turn: 0.6, expression: 'shock' }, zephyr: { turn: -0.5, expression: 'shock' } }, { zoom: 0.9, grade: 'cold', cues: [{ at: 620, sfx: ['gravity', 'sting'], flash: 'invert', hitStop: 200, vfx: [{ type: 'ring', at: [900, 500], amount: 3.4, color: '196,220,255' }, { type: 'mandala', at: [900, 440], kingdom: 'eclipse', dur: 5600, amount: 2.6 }, { type: 'rubble', at: [800, 300], dur: 3400, amount: 2.4 } as never] }, { at: 4300, sfx: ['rumble', 'glass'], shake: 'heavy', vfx: [{ type: 'ashBurst', at: [900, 260], amount: 2.4 }, { type: 'dust', at: [800, 838], amount: 2.6 }] }] }),
      ...P(`230.4 shock/idle_breathe >mayari @two | He stopped fifty burning cannon shells... with one stroke of his sword?! | Ash is coming down where the fire should have been. It settles on her eyelashes.`),
      L('230.5', 'cold', 'idle_breathe', 'The second turning of the Sixth Pillar: the Circle of Silence!', 'The storyteller, not much louder than the ash.', { look: 'wide' }),
    ]),
    // ------------------------------------------------------------------ p. 231
    scene({
      id: 'pagbagsak-ng-mang-aagaw', title: { tl: 'Ang Pagbagsak ng Mang-aagaw', en: 'The Fall of the Usurper' }, card: { kicker: { tl: 'Ikadalawampu\'t Siyam na Kabanata', en: 'Chapter Twenty-Nine' }, tl: 'Ang Pagbagsak ng Mang-aagaw', en: 'The Fall of the Usurper', baybayin: 'ᜊᜄ᜔ᜐᜃ᜔' },
      backdrop: { id: 'pale_scale_flagship' }, ambience: 'engine', ambient: ['embers'], light: { rim: '#8fd0ff', side: 1, brightness: 0.95 }, score: 'battle', cold: true,
      stand: { bagwis: { at: [980, 0], face: 'shock' }, guard: { at: [420, 60], face: 'shock', looks: 'bagwis' } },
    }, [
      ...P(`231.2 shock/recoil >guard @two | W-What kind of monster is that smith?! Pull the flagship back! We return to the Capital of Fire!! | He is walking backwards into his own map table.`),
    ]),
    scene({
      id: 'ihagis-mo-ako', title: { tl: 'Ihagis Mo Ako', en: 'Throw Me' }, backdrop: { id: 'alapaap_golden_clouds' }, ambience: 'storm', ambient: ['embers'], light: { rim: EMERALD, side: 1, brightness: 1 }, grade: 'cold', score: 'battle', cold: true, wind: 0.0026,
      stand: { zephyr: { at: [900, 0], props: BOW, face: 'cold' }, kaelen: { at: [580, 0], props: LIT2, face: 'cold' } },
    }, [
      ...P(`
        231.3 shout/point >kaelen @low !wind | You're not running this time, Uncle Bagwis! Kaelen, throw me at his ship! | He doesn't look back to see if he'll do it.
        231.4 warm/coil_anticipation >zephyr @two | Go and end his twelve years, King Zephyr! | He has never called him that before. He picks his moment.`),
      A(3800, ['kaelen', 'zephyr'], 'wide', 'wide_establishing', { kaelen: { turn: 0.85, pose: 'coil_anticipation', keys: [{ at: 700, pose: 'throwOut', expression: 'shout', dur: 160, ease: 'strike' }] }, zephyr: { at: [760, 0], turn: 0.85, pose: 'crouch', keys: [{ at: 800, to: [2300, 0], y: 100, pose: 'dive', leap: 120, dur: 900, move: 'hop' }], leaves: true } }, { cues: [{ at: 780, sfx: ['whoosh', 'gale', 'gravity'], shake: 'heavy', vfx: [{ type: 'ring', at: [760, 838], amount: 2.4, color: '140,250,220' }, { type: 'speedlines', dur: 2200, color: '140,250,220' }] }] }),
      bird(4200, garuda([200, 900], 900, 0.7, 1.5, { to: [900, 420, 160], at: 100, dur: 2000 }), [{ at: 200, sfx: ['roar', 'gale'], shake: 'heavy' }, { at: 2100, sfx: 'thunder', flash: 'white' }]),
    ]),
    scene({
      id: 'luluhod-ka-nang-buhay', title: { tl: 'Luluhod Ka Nang Buhay', en: 'You Will Kneel Alive' }, backdrop: { id: 'pale_scale_flagship' }, ambience: 'storm', ambient: ['embers'], light: { rim: EMERALD, side: -1, brightness: 1 }, score: 'battle', cold: true, wind: 0.0014,
      stand: { bagwis: { at: [1180, 0], face: 'shock' } },
    }, [
      A(6000, ['zephyr', 'bagwis'], 'wide', 'wide_establishing', { zephyr: { at: [120, 0], y: 200, props: BOW, turn: 0.85, pose: 'freefall', expression: 'cold', keys: [{ at: 200, to: [430, 0], y: 850, pose: 'dive', dur: 800, ease: 'linear' }, { at: 1020, pose: 'crouch', dur: 110 }, { at: 1800, pose: 'draw', expression: 'angry', dur: 500 }, { at: 3100, pose: 'loose', expression: 'shout', dur: 80 }, { at: 4300, pose: 'idle_breathe', expression: 'cold', dur: 700 }] }, bagwis: { looks: 'zephyr', keys: [{ at: 1300, pose: 'shove', expression: 'shout', dur: 220 }, { at: 3250, to: [1360, 0], pose: 'recoil_skid', expression: 'pain', move: 'skid', dur: 700 }, { at: 4300, pose: 'kneel_exhausted', dur: 600 }] } }, { combat: true, cues: [{ at: 100, sfx: ['glass', 'shatter'], vfx: { type: 'shards', at: [200, 300], amount: 2.4, color: '200,240,255' } }, { at: 1020, sfx: 'bigHit', shake: 'heavy', vfx: { type: 'ring', at: [430, 838], amount: 2, color: '140,250,220' } }, { at: 1400, sfx: 'gale', vfx: { type: 'windring', at: 'bagwis.feet', dur: 1700, amount: 1.6 } }, { at: 3150, sfx: ['bow', 'thunder', 'sting'], flash: 'white', hitStop: 160, shake: 'cataclysm', vfx: [{ type: 'bolt', at: 'zephyr.hand', to: 'bagwis.chest', dur: 500, amount: 2.4, color: '140,250,230' }, { type: 'shards', at: [1180, 460], amount: 2, color: '200,230,255' }] }] }),
      N('zephyr', { at: [820, 0], props: BOW, face: 'cold' }), N('bagwis', { at: [1360, 0], pose: 'kneel_exhausted', face: 'pain' }),
      A(4400, ['zephyr', 'bagwis'], 'full', 'medium_two_shot', { zephyr: { at: [820, 0], looks: 'bagwis', pose: 'draw', expression: 'angry', keys: [{ at: 2700, pose: 'idle_breathe', expression: 'sad', dur: 900 }] }, bagwis: { looks: 'zephyr', keys: [{ at: 500, expression: 'closed', dur: 400 }] } }, { ambience: 'silence', score: null, cues: [{ at: 600, sfx: 'heartbeat' }, { at: 1800, sfx: 'heartbeat' }] }),
      ...P(`
        +231.41 Bagwis pain/kneel_exhausted >zephyr @bust | Sige. Tapusin mo. Ganyan ang ginawa ko sa ama mo. | Go on, then. Finish it. That's what I did to your father. | He would honestly rather.
        231.5 cold/idle_breathe >bagwis @low | You will kneel alive, in front of the clans of Hangin-Raya, and answer for what you did to my parents and my sister, Bagwis! | He takes the arrow off the string.
        231.6 pain/kneel_exhausted >zephyr @over | Hrk... lock me up all you like, Amihan-Bata... Emperor Magiting and the Architect already have the stones! They will burn the whole world! | It is all he has left to throw.
        +231.61 Zephyr sad/idle_breathe >bagwis @face | Nahuli na rin ni Lawin si Malakor sa lambak. Magkatabi kayo ng selda. Marami kayong mapag-uusapan. | Lawin has caught Malakor too, down in the valley. You'll have cells side by side. Plenty of time to talk. | It does not feel the way he thought it would. It feels like putting something down.`),
    ]),
    // ------------------------------------------------------------------ p. 232
    scene({
      id: 'pagkatapos-ng-apoy', title: { tl: 'Pagkatapos ng Apoy', en: 'After the Fire' }, backdrop: { id: 'gubat_diwa_bioluminescent_canopy' }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1 }, score: 'forest',
      stand: { hiraya: { at: [1240, 0], props: ['vineSpear'], face: 'sad' }, zephyr: { at: [980, 60], props: Z }, kaelen: { at: [660, 0], props: K2 }, lira: { at: [480, 60], face: 'sad' }, mayari: { at: [220, 30], props: M } },
    }, [
      ...P(`
        +232.51 Druida sad/kneel >kaelen @two | Isang daang taon kaming yumuyuko sa isang multo. Isinayaw pa namin siya tuwing ani. | For a hundred years we bowed to a ghost. We danced for her, every harvest. | A white flower in her hand, for a queen nobody noticed dying.
        +232.52 Lira warm/reach >hiraya @bust | Narinig ko po siya kanina, 'yong totoong Luntian. Nasa mga dahon siya. Hindi po siya galit sa inyo. | I heard her, just now. The real Luntian. She's in the leaves. She isn't angry with any of you. | She puts her hand over the captain's.
        232.1 cold/bow_down >kaelen @group | You saved the Balete-Ina from ruin! From this day, the army of Gubat-Lunti marches with you! | She gets up as somebody else: the one they will follow.`),
      A(3200, ['lira', 'kaelen'], 'full', 'medium_two_shot', { lira: { looks: 'kaelen', keys: [{ at: 500, pose: 'reach', dur: 500 }] }, kaelen: { looks: 'lira', keys: [{ at: 900, pose: 'clutch', expression: 'pain', dur: 400 }, { at: 2100, pose: 'idle_breathe', expression: 'warm', dur: 500 }] } }, { alone: true, score: 'reading', cues: [{ at: 900, sfx: 'heartbeat' }] }),
      ...P(`
        232.2 sad/reach >kaelen @two | Brother Kaelen... you used so much power today. What did the stone take from you this time? | She already knows the look. She has seen him check his pockets for a word.
        232.3 sad/idle_breathe >lira @bust | ...I've forgotten what our old house in Bantay-Bato looks like, Lira. But I still remember you. And I still remember my promise to Tala. | He has been walking through it in his head. There are no walls any more.
        +232.31 Lira sad/clutch >kaelen @face | May mantsa ng uling sa kisame, hugis-manok. Pinagtatawanan natin 'yon tuwing gabi. | There's a soot stain on the ceiling, shaped like a chicken. We used to laugh at it every night. | She begins to give it back to him, one thing at a time.
        +232.32 Kaelen warm/idle_breathe >lira @two | ...Hugis-manok. | ...Shaped like a chicken. | He keeps it very carefully.
        232.4 warm/clutch >kaelen @bust | Now that my own memory is back, I'll tie my song to your mind, Brother. It's my turn to guard your memories! | She has decided. There will be no discussion.`),
      A(4200, ['lira', 'kaelen'], 'waist', 'medium_two_shot', { lira: { looks: 'kaelen', pose: 'bestow', expression: 'closed' }, kaelen: { looks: 'lira', pose: 'kneel', keys: [{ at: 1100, expression: 'closed', dur: 700 }] } }, { alone: true, cues: [{ at: 300, sfx: 'lullaby', vfx: { type: 'bestow', at: 'kaelen.head', to: 'lira.hand', dur: 3700, amount: 0.35, color: '226,236,255' } }] }),
      N('kaelen', { at: [660, 0], props: K2, face: 'neutral' }),
      ...P(`
        232.5 shock/reachUp >kaelen @wide | A dove, from the Capital of Fire! It's from Tala herself! | He has caught it out of the air as gently as an egg.
        232.6 shock/reach >zephyr @low | What does it say?! Is she safe in the palace?! | Three steps in one.`),
    ]),
    // ------------------------------------------------------------------ the letter, as it was written
    scene({
      id: 'habang-isinusulat', title: { tl: 'Habang Isinusulat', en: 'As It Was Written' }, backdrop: { id: 'tala_forge_quarters', night: true }, ambience: 'silence', ambient: ['embers'], light: { rim: SUNFIRE, side: 1, brightness: 0.86 }, grade: 'crimson', score: 'dread', cold: true, env: 'cavern',
      stand: { tala: { at: [820, 40], props: ['uncloaked', 'letter'], face: 'cold' } },
    }, [
      L('233.1', 'cold', 'idle_breathe', 'Kaelen, Mayari, Zephyr. Do not go to Alapaap! All of this is a trap, to bring every army together at the Capital of Fire!', 'Writing fast, hardly breathing. Two days ago, by one candle.', { who: 'Tala', tl: 'Kaelen, Mayari, Zephyr, huwag kayong pupunta sa Alapaap! Bitag ang lahat ng ito, para magtipon ang mga hukbo sa Kabisera ng Apoy!', look: 'bust' }),
      L('233.2', 'sad', 'clutch', 'The poison never fully left Brother Dayaw. The Architect\'s servants are already inside our own palace. I need you, before it is too late!', 'The nib stops on her brother\'s name.', { who: 'Tala', tl: 'Hindi tuluyang nawala ang lason sa isip ni Kuya Dayaw. Nasa loob na mismo ng Palasyo ang mga kampon ng Arkitekto. Kailangan ko kayo, bago mahuli ang lahat!', look: 'face' }),
      A(5200, ['tala', 'dayaw'], 'wide', 'wide_establishing', { tala: { turn: 0.5, keys: [{ at: 1400, turn: -0.7, expression: 'shock', dur: 260 }, { at: 1800, pose: 'recoil', dur: 260 }] }, dayaw: { at: [260, 160], props: ['falseCirclet'], turn: 0.7, eyeGlow: '#ffd060', expression: 'cold', keys: [{ at: 2600, to: [430, 120], pose: 'walk_stride', move: 'walk', dur: 1500, ease: 'linear' }] } }, { cues: [{ at: 1200, sfx: 'door', gain: 0.6 }, { at: 1400, sfx: 'sting' }, { at: 3000, sfx: 'heartbeat' }, { at: 4200, sfx: 'heartbeat' }] }),
      N('dayaw', { at: [430, 120], props: ['falseCirclet'], face: 'cold', eyeGlow: '#ffd060' }), N('tala', { at: [820, 40], props: PRINCESS, face: 'shock' }),
      ...P(`
        +233.21 Dayaw cold/idle_breathe >tala @two | Gising ka pa, bunso? | Still awake, little sister? | The right words. The wrong everything else.
        +233.22 Tala cold/idle_breathe >dayaw @bust | ...Naaalala mo ba 'yong mangga, Kuya? | ...Do you remember the mangoes, Brother? | Lightly, with her hands behind her back, letting go of a dove.
        +233.23 Dayaw cold/loom >tala @face | Anong mangga? | What mangoes? | And now she knows.`),
    ]),
    // ------------------------------------------------------------------ p. 233
    scene({
      id: 'pakanluran', title: { tl: 'Pakanluran', en: 'West' }, backdrop: { id: 'alapaap_sky_galleon_deck', deck: true }, ambience: 'dawn', ambient: ['motes'], light: { rim: DAWN, side: 1, brightness: 1.02 }, score: 'rise', cold: true, wind: 0.0016,
      stand: { kaelen: { at: [780, 0], props: K2, face: 'cold' }, mayari: { at: [1090, 40], props: M }, zephyr: { at: [470, 40], props: Z }, lira: { at: [270, 70] }, hiraya: { at: [1360, 0], props: ['vineSpear'] } },
    }, [
      ...P(`
        233.3 angry/clutch >mayari @low | Tala is in danger, inside her own home. I will not let her fight there alone! | The letter has been folded and unfolded until it is soft.
        233.4 cold/idle_breathe >kaelen @two | Lady Hiraya has sent word as well. The free armies of Lupa-Tibay are ready to meet us on the Middle Plain! | She has been awake all night making it add up.
        233.5 warm/point >hiraya @group | Four kingdoms, Water, Wind, Earth and Forest, marching not to destroy Apoy-Bayan... but to save it from the Architect! | It has never happened before. He can hear how it will sound in the songs.
        233.6 shout/command >zephyr @low | Set sail for the West. We are going to the Capital of Fire!! | He said he would go in, if she could not get out.`),
      { beats: () => [{ duration: 4400, cameraAngle: 'wide_establishing', planned: true, cast: [], light: { rim: DAWN, side: 1, brightness: 1 }, locationId: 'alapaap_golden_clouds', backdrop: { id: 'alapaap_golden_clouds', things: [ship([200, 1300], 240, 1.1, { fly: { to: [700, 1200, 260], dur: 4400 } }), ship([1100, 1900], 460, 1, { color: '#2f56a8', fly: { to: [1500, 1700, 480], dur: 4400 } }), ship([-300, 2300], 640, 1, { color: '#4d7a4a', fly: { to: [200, 2100, 640], dur: 4400 } })] }, camera: { from: { x: 800, y: 420, zoom: 1.04 }, to: { zoom: 1.16 }, ease: 'inOut' }, cues: [{ at: 200, sfx: ['gale', 'swell'] }] }] },
    ]),
    // ------------------------------------------------------------------ p. 234
    scene({
      id: 'pulang-eklipse', title: { tl: 'Ang Pulang Eklipse', en: 'The Red Eclipse' }, card: { kicker: { tl: 'Ikatatlumpung Kabanata', en: 'Chapter Thirty' }, tl: 'Ang Digmaan ng Pulang Eklipse', en: 'The War of the Red Eclipse', baybayin: 'ᜇᜒᜄ᜔ᜋ' },
      backdrop: { id: 'bantay_bato_cliff' }, ambience: 'forge', ambient: ['embers', 'ash'], light: { rim: SUNFIRE, side: 1, brightness: 0.92 }, grade: 'crimson', score: 'dread', wind: 0.0012,
      stand: { bato: { at: [1180, 0], face: 'cold' }, kaelen: { at: [820, 20], props: ARMED2, face: 'cold' }, zephyr: { at: [510, 60], props: BOW }, mayari: { at: [240, 0], props: M }, lira: { at: [660, 130] } },
    }, [
      ...P(`
        234.2 cold/point >kaelen @group | The fighting has begun inside the palace! The soldiers loyal to Princess Tala are up against her own brother Prince Dayaw's men! | She has not even said hello.
        +234.21 Mayari cold/idle_breathe >bato @two | Kapag nagbaril tayo, mga tagarito ang tatamaan. Hindi natin sila kaaway. | If we open fire, it's the people who live here who get hit. They aren't our enemy. | She once watched a palace drown. Never again.
        234.3 cold/coil_anticipation >mayari @low | Then we don't wait outside the wall. We go straight into the throne room! | He is looking at the sun-dome on the roof, the way he used to look at a rivet.`),
    ]),
    scene({
      id: 'sa-timog-na-tagaytay', title: { tl: 'Sa Timog na Tagaytay', en: 'On the Southern Ridge' }, backdrop: { id: 'bantay_bato_plaza_storm' }, ambience: 'storm', ambient: ['ash'], light: { rim: '#cfe0ff', side: -1, brightness: 0.94 }, score: 'pale', cold: true,
      stand: { soren: { at: [900, 0], face: 'cold' }, guard: { at: [430, 60], face: 'neutral', looks: 'soren' } },
    }, [
      ...P(`
        +234.31 Kawal neutral/idle_breathe >soren @two | Kumander, bakit tayo narito? Hindi natin laban 'to. | Commander, why are we here? This isn't our fight. | Honestly asked. He may ask things now.
        +234.32 Soren cold/idle_breathe >guard @bust | Sampung taon tayong lumaban para sa maling tao. Isang araw man lang, piliin natin ang tama. | We fought ten years for the wrong man. For one day, at least, let's choose the right one. | A heel of old bread turns over in his glove.
        234.4 cold/command >guard @low !ice | Kaelen has gone into the mouth of the volcano... ready the vanguard! We go in, and finish the Architect's servants inside the palace! | He says the name easily now.`),
    ]),
    // ------------------------------------------------------------------ pp. 235-237
    scene({
      id: 'bulwagan-ng-araw', title: { tl: 'Ang Bulwagan ng Araw', en: 'The Hall of the Sun' }, backdrop: { id: 'collapsing_shrine_inferno' }, ambience: 'forge', ambient: ['embers'], light: { rim: SUNFIRE, side: 1, brightness: 1 }, score: 'battle', cold: true, env: 'cavern',
      stand: { tala: { at: [720, 0], props: T2, face: 'angry' }, magiting: { at: [1000, 0], props: ['solarGreatsword'], face: 'angry' } },
    }, [
      A(4800, ['tala', 'magiting', 'guard'], 'wide', 'wide_establishing', { tala: { turn: -0.8, pose: 'coil_anticipation', keys: [{ at: 700, pose: 'slashAcross', expression: 'shout', dur: 130, ease: 'strike' }, { at: 2200, pose: 'stance_low_guard', dur: 400 }] }, magiting: { turn: 0.8, pose: 'slamUp', keys: [{ at: 1400, pose: 'slashAcross', expression: 'shout', dur: 150, ease: 'strike' }, { at: 2900, pose: 'stance_low_guard', dur: 400 }] }, guard: { at: [360, 30], turn: 0.8, pose: 'stance_low_guard', keys: [{ at: 860, to: [80, 60], pose: 'recoil', expression: 'pain', move: 'skid', dur: 600 }, { at: 1700, pose: 'fallen', dur: 500 }], leaves: true } }, { combat: true, sweep: [-16, 16], cues: [{ at: 830, sfx: ['slash', 'ignite'], hitStop: 80, vfx: { type: 'slash', at: [480, 520], angle: 12, dur: 420, amount: 1.8, color: '255,130,60' } }, { at: 1550, sfx: ['bigHit', 'ignite'], shake: 'heavy', vfx: [{ type: 'solar', at: [1240, 838], dur: 1300, amount: 2 }, { type: 'debris', at: [1300, 838], amount: 1.6 }] }] }),
      ...P(`235.1 angry/stance_low_guard >magiting @two | I told you, Father. The Architect's roots are already inside your own War Council! | Back to back with him, for the first time in her life.`),
      A(3800, ['magiting', 'tala'], 'full', 'medium_two_shot', { magiting: { turn: 0.6, keys: [{ at: 400, pose: 'recoil', expression: 'pain', dur: 240 }, { at: 1300, pose: 'kneel_exhausted', dur: 700 }] }, tala: { looks: 'magiting', keys: [{ at: 900, expression: 'shock', dur: 260 }, { at: 1500, to: [830, 10], pose: 'reach', move: 'dash', dur: 400 }] } }, { alone: true, ambience: 'silence', score: 'farewell', cues: [{ at: 450, sfx: 'cough' }, { at: 1500, sfx: 'clash', gain: 0.5 }] }),
      N('magiting', { at: [1000, 0], props: [], pose: 'kneel_exhausted', face: 'pain' }), N('tala', { at: [830, 10], props: T, pose: 'kneel', face: 'shock' }),
      ...P(`
        235.2 shock/kneel >magiting @two | Father!! Your lungs... you have the Stone-Lung Sickness too, like General Dakila?! | So it was never the dust of war.
        235.3 sad/kneel_exhausted >tala @bust | For five years now, Tala... the Stone of Fire has been turning my chest to rock, little by little. That is why I took the Stone of the Earth from Lulan-Tubig... | He looks almost relieved to be caught.
        235.4 sad/kneel_exhausted >tala @face | ...I found out there is a worm of the Architect inside every Veritas Shard! I wanted to gather them all, and carry them into Alapaap, and burst with them, before I died. So that none of you would be touched by it! | He had a plan. It was a terrible plan. It was for her.
        +235.41 Tala sad/clutch >magiting @two | Bakit hindi ninyo sinabi sa akin?! Buong buhay ko, akala ko ayaw ninyo sa akin! | Why didn't you tell me?! My whole life, I thought you didn't want me! | Ten years of it, all at once.
        +235.42 Magiting sad/kneel_exhausted >tala @bust | Mas madali raw kasing iwan ang taong galit ka. ...Mali ako, anak. | They say it's easier to lose somebody you're angry with. ...I was wrong, child. | He lifts a hand to her cheek. It is the first time in years.`),
      L('235.5', 'shout', 'reach', 'FATHER, BEHIND YOU... IT\'S BROTHER DAYAW!!', 'It is out before she has understood what she is seeing.', { look: 'low' }),
      A(4600, ['dayaw', 'magiting', 'tala'], 'wide', 'dutch_combat', { dayaw: { at: [1800, 0], props: ['falseCirclet', 'greatspear'], turn: -0.85, eyeGlow: '#ffd060', expression: 'cold', pose: 'dash_lean_blur', keys: [{ at: 300, to: [1290, 0], pose: 'dash_lean_blur', move: 'dash', dur: 500 }, { at: 1050, pose: 'lunge', dur: 110, ease: 'strike' }] }, magiting: { looks: 'dayaw', pose: 'kneel_exhausted', keys: [{ at: 500, turn: -0.6, pose: 'shove', expression: 'shout', dur: 200 }, { at: 1120, turn: 0.6, pose: 'recoil', expression: 'pain', dur: 120 }] }, tala: { looks: 'magiting', keys: [{ at: 720, to: [420, 20], pose: 'recoil_skid', move: 'skid', dur: 700 }] } }, { alone: true, combat: true, rot: 5, score: 'battle', cues: [{ at: 1150, sfx: ['slash', 'bigHit', 'sting'], flash: 'invert', hitStop: 260, shake: 'cataclysm', vfx: [{ type: 'rootlash', at: 'dayaw.hand', to: 'magiting.chest', dur: 2600, amount: 1.6, color: ROOT }, { type: 'fire', at: [1010, 480], dur: 2200, amount: 1.4 }] }] }),
      N('dayaw', { at: [1290, 0], props: ['falseCirclet', 'greatspear'], face: 'cold', eyeGlow: '#ffd060' }), N('magiting', { at: [960, 0], pose: 'kneel_exhausted', face: 'pain' }), N('tala', { at: [420, 20], props: T, face: 'shock' }),
      ...P(`235.6 cold/loom >magiting @low !sun | Your reign is over, Magiting! Give me the Stone of Fire, and the Stone of the Earth!! | It is Dayaw's mouth. Nothing else in it is Dayaw's.`),
      L('236.1', 'shout', 'reach', 'FATHEEEEER!!', 'It takes the glass out of the windows.', { look: 'bust', cues: [{ at: 1500, sfx: ['ignite', 'glass'], shake: 'heavy' }] }),
      A(4600, ['dayaw', 'magiting'], 'wide', 'low_angle_hero', { dayaw: { looks: 'magiting', props: ['falseCirclet', 'greatspear'], keys: [{ at: 400, pose: 'reach', dur: 500 }, { at: 1700, pose: 'reachUp', expression: 'smirk', dur: 600 }] }, magiting: { pose: 'kneel_exhausted', keys: [{ at: 1500, pose: 'fallen', expression: 'closed', dur: 700 }] } }, { score: 'dread', cues: [{ at: 700, sfx: 'hum', vfx: { type: 'heatdraw', at: 'dayaw.hand', to: 'magiting.chest', dur: 1200, amount: 1.6 } }, { at: 1900, sfx: ['ignite', 'sting'], flash: 'ember', shake: 'heavy', vfx: [{ type: 'mandala', at: 'dayaw.hand', kingdom: 'fire', dur: 2600, amount: 1.4 }, { type: 'mandala', at: 'dayaw.feet', kingdom: 'earth', dur: 2600, amount: 1.4 }] }] }),
      N('magiting', { at: [960, 40], pose: 'fallen', face: 'pain' }),
      ...P(`236.2 cold/slashUp >tala @low !sun | You are next, my sister. Nothing will be left of the House of Solis! | He says "my sister" as if reading it off a label.`),
      A(5600, ['tala', 'dayaw', 'kaelen'], 'wide', 'wide_establishing', { dayaw: { turn: -0.85, keys: [{ at: 300, to: [820, 0], pose: 'dash_lean_blur', move: 'dash', dur: 700 }, { at: 1500, pose: 'lunge', dur: 130, ease: 'strike' }, { at: 2200, to: [1180, 0], pose: 'recoil_skid', expression: 'shock', move: 'skid', dur: 800 }] }, tala: { looks: 'dayaw', pose: 'recoil', keys: [{ at: 2900, expression: 'warm', dur: 500 }] }, kaelen: { at: [600, 0], y: -300, props: ARMED2, turn: 0.85, pose: 'freefall', expression: 'shout', keys: [{ at: 600, y: 850, pose: 'dive', dur: 900, ease: 'linear' }, { at: 1510, pose: 'weapon_lock_brace', dur: 90 }, { at: 2150, pose: 'slash_followthrough', dur: 110, ease: 'strike' }, { at: 3300, pose: 'stance_low_guard', expression: 'cold', dur: 500 }] } }, { combat: true, zoom: 0.9, score: 'rise', cues: [{ at: 500, sfx: ['glass', 'shatter'], vfx: { type: 'shards', at: [600, 100], amount: 3, color: '255,200,120' } }, { at: 1560, sfx: ['bigHit', 'clash', 'sting'], flash: 'invert', hitStop: 240, shake: 'cataclysm', vfx: [{ type: 'ring', at: [660, 838], amount: 3, color: '196,220,255' }, { type: 'sparks', at: [720, 460], amount: 3 }, { type: 'debris', at: [600, 838], amount: 2.4 }] }, { at: 2200, sfx: 'slash', vfx: { type: 'slash', at: [820, 480], angle: 14, dur: 420, amount: 2 } }] }),
      N('kaelen', { at: [600, 0], props: ARMED2, face: 'cold' }), N('dayaw', { at: [1250, 0], props: ['falseCirclet', 'greatspear'], face: 'cold', eyeGlow: '#ffd060' }), N('tala', { at: [330, 20], props: T, face: 'warm' }),
      ...P(`
        236.3 warm/stance_low_guard >tala @two | I told you, Tala. I would come back for you, in the Capital of Fire!! | Over his shoulder, with glass still falling round him like snow.
        236.4 sad/clutch >kaelen @bust | Kaelen...!! You came!! | She laughs and sobs in the same breath.`),
      A(4200, ['zephyr', 'mayari', 'lira', 'tala'], 'wide', 'wide_establishing', { zephyr: { at: [40, 60], y: 300, props: BOW, turn: 0.8, pose: 'freefall', keys: [{ at: 200, y: 850, dur: 1000, ease: 'linear' }, { at: 1210, pose: 'crouch', dur: 100 }, { at: 2000, pose: 'draw', expression: 'smirk', dur: 500 }] }, mayari: { at: [-160, 20], y: 300, props: M, turn: 0.8, pose: 'freefall', keys: [{ at: 400, y: 850, dur: 1000, ease: 'linear' }, { at: 1410, pose: 'crouch', dur: 100 }, { at: 2200, pose: 'idle_breathe', dur: 500 }] }, lira: { at: [-340, 60], y: 300, turn: 0.8, pose: 'freefall', keys: [{ at: 500, y: 850, dur: 1000, ease: 'linear' }, { at: 1510, pose: 'crouch', dur: 100 }, { at: 2300, pose: 'idle_breathe', dur: 500 }] }, tala: { looks: 'zephyr' } }, { cues: [{ at: 300, sfx: 'gale', vfx: { type: 'windring', at: [-100, 838], dur: 2600, amount: 1.8 } }] }),
      ...P(`237.1 smirk/draw >tala @two | The whole gang is here, Tala! See to the Emperor. Kaelen and I will handle your brother! | He winks. He is frightened to death.`),
    ]),
    scene({
      id: 'ang-huling-araw', title: { tl: 'Ang Huling Araw ng Emperador', en: 'The Emperor\'s Last Sun' }, backdrop: { id: 'collapsing_shrine_inferno' }, ambience: 'silence', ambient: ['embers'], light: { rim: '#ffd27a', side: 1, brightness: 0.96 }, grade: 'gold', score: 'farewell', cold: true, env: 'cavern',
      stand: { magiting: { at: [900, 40], pose: 'kneel_exhausted', face: 'pain' }, tala: { at: [560, 0], props: PRINCESS, pose: 'kneel', face: 'sad' }, mayari: { at: [1210, 90], props: M, pose: 'bestowKneel', face: 'cold', looks: 'magiting' }, lira: { at: [330, 90], pose: 'sing', face: 'closed', looks: 'magiting' }, kaelen: { at: [90, 0], props: ARMED2, looks: 'magiting' } },
    }, [
      ...P(`
        237.2 warm/kneel_exhausted >kaelen @two | Dakila's ring... so you are the child he saved, out of the seal of time... | He knows that lion. It taught him to hold a sword.
        +237.21 Kaelen sad/bow_down >magiting @over | Lagi niya kayong ikinukuwento. Hindi lang niya sinabing kayo 'yon. | He told stories about you all the time. He just never said it was you. | It's true. There was always "a stubborn boy I used to know".
        +237.22 Magiting warm/kneel_exhausted >kaelen @bust | ...Ano'ng sabi niya? | ...What did he say? | He is asking as a pupil.
        +237.23 Kaelen warm/idle_breathe >magiting @two | Matigas daw ang ulo ninyo. At kayo ang pinakamabuting batang nakilala niya. | That you had a head like a rock. And that you were the best boy he ever knew. | He wouldn't lie to a dying man. He doesn't have to.
        237.3 sad/kneel_exhausted >tala @bust | Forgive me, Tala... I was in such a hurry to save the Empire, I never saw that your own brother had become the Architect's vessel! | Water and song are holding the wound shut. It isn't enough, and all of them know it.
        237.5 warm/offer >tala @two | You are the true Sun of Apoy-Bayan now, Tala... you and your smith, go and cut the chains of the First King... | The gold clasp off his own shoulder. It is hot from him.
        +237.51 Magiting sad/kneel_exhausted >tala @face | At si Dayaw... huwag mong hayaang siya ang magdala nito. Hindi siya ang may gawa. | And Dayaw... don't let him carry this. It wasn't him who did it. | It is his last order. It's the best one he ever gave.
        237.6 sad/kneel >magiting @bust | ...I promise, Father. | She presses his hand to her forehead, the way children do.`),
      A(5200, ['magiting', 'tala'], 'full', 'medium_two_shot', { magiting: { looks: 'tala', keys: [{ at: 900, expression: 'closed', dur: 900 }, { at: 2100, pose: 'fallen', dur: 1300 }] }, tala: { looks: 'magiting', keys: [{ at: 2300, pose: 'bestowKneel', expression: 'closed', dur: 800 }] } }, { alone: true, cues: [{ at: 1000, sfx: 'heartbeat' }, { at: 2600, sfx: 'toll', gain: 0.7, vfx: { type: 'goldSparks', at: [900, 700], amount: 1.6 } }] }),
    ]),
    // ------------------------------------------------------------------ pp. 237-239
    scene({
      id: 'ang-sisidlan', title: { tl: 'Ang Sisidlan', en: 'The Vessel' }, backdrop: { id: 'collapsing_shrine_inferno' }, ambience: 'dread', ambient: ['embers', 'rocks'], light: { rim: '#ffd27a', side: -1, brightness: 1 }, score: 'dread', cold: true, env: 'cavern',
      stand: { dayaw: { at: [1200, 0], props: ['falseCirclet', 'greatspear'], face: 'smirk', eyeGlow: '#ffd060' }, kaelen: { at: [560, 0], props: ARMED2, face: 'angry' }, zephyr: { at: [300, 60], props: BOW, face: 'cold' }, mayari: { at: [80, 0], props: M, face: 'cold' } },
    }, [
      ...P(`237.4 smirk/loom >kaelen @low !sun | Thank you for gathering the stones for me, Magiting! Now that this body holds Fire, Earth and Nature, I will open the way to Alapaap! | A thousand years old, trying on a young man's smile.`),
      A(4600, ['tala', 'kaelen'], 'wide', 'wide_establishing', { tala: { at: [-160, 20], props: T2, turn: 0.85, expression: 'cold', keys: [{ at: 300, to: [780, -20], pose: 'walk_stride', move: 'walk', dur: 3200, ease: 'linear' }] }, kaelen: { looks: 'tala' }, zephyr: { looks: 'tala' }, mayari: { looks: 'tala' } }, { score: 'rise', cues: [{ at: 700, sfx: 'step' }, { at: 1500, sfx: 'step' }, { at: 2300, sfx: 'step' }, { at: 3100, sfx: ['step', 'ignite'], vfx: { type: 'solar', at: 'tala.feet', dur: 1400, amount: 1.2 } }] }),
      N('tala', { at: [780, -20], props: T2, face: 'cold' }),
      ...P(`
        238.1 cold/stance_low_guard >dayaw @low !fire | You took my father's stone and my brother's body, Architect... but the true flame of Apoy-Bayan is in the blood of those who protect it! | The clasp is on her shoulder. She has not wiped her face.
        238.2 shout/slamUp >tala @low !sun | Three Veritas Shards, against the few of you! Crush them!! | The floor stands up behind him.`),
      R(throne.wrap([
        ...throne.face({ ms: 4400 }),
        ...throne.round([['R', 'across', 'back', 'heavy'], ['R', 'over', 'block', 'heavy'], ['R', 'low', 'hop'], ['L', 'rise', 'block']]),
        ...throne.surge('R', 'sun', { stands: true }),
        ...throne.round([['L', 'over', 'block'], ['R', 'across', 'duck'], ['L', 'shoulder', 'back'], ['R', 'over', 'block', 'heavy']], {}),
      ])),
      N('kaelen', { at: [560, 0], props: ARMED2, face: 'pain' }), N('dayaw', { at: [1160, 0], props: ['falseCirclet', 'greatspear'], face: 'cold', eyeGlow: '#ffd060' }), N('tala', { at: [330, 40], props: T2, face: 'angry' }), N('zephyr', { at: [80, 80], props: BOW }), N('mayari', { at: [-120, 0], props: M }),
      A(5200, ['soren', 'dayaw', 'kaelen'], 'wide', 'wide_establishing', { soren: { at: [2000, 60], turn: -0.85, keys: [{ at: 400, to: [1520, 40], pose: 'dash_lean_blur', move: 'dash', dur: 700 }, { at: 1250, pose: 'throwOut', expression: 'shout', dur: 150, ease: 'strike' }, { at: 1900, pose: 'grab', expression: 'angry', dur: 300 }] }, dayaw: { turn: -0.8, pose: 'slamUp', keys: [{ at: 1500, pose: 'recoil', expression: 'shock', dur: 300 }] }, kaelen: { looks: 'dayaw' }, bato: { at: [-420, 40], turn: 0.8, keys: [{ at: 500, to: [-60, 140], pose: 'dash_lean_blur', move: 'dash', dur: 700 }, { at: 1400, pose: 'slamDown', expression: 'shout', dur: 140, ease: 'strike' }] } }, { combat: true, cues: [{ at: 200, sfx: ['door', 'bigHit'], shake: 'heavy' }, { at: 1330, sfx: ['chain', 'freeze'], vfx: [{ type: 'whip', at: 'soren.hand', to: 'dayaw.feet', dur: 3600, hold: true }, { type: 'frostcreep', at: [1500, 838], to: [1160, 838], dur: 1400, amount: 1.6 }] }, { at: 1560, sfx: ['bigHit', 'rumble'], shake: 'heavy', vfx: { type: 'wave', at: [200, 830], angle: 0, dur: 900, amount: 2, color: '255,190,90' } }] }),
      N('soren', { at: [1520, 40], face: 'angry', pose: 'grab' }), N('bato', { at: [-300, 140], face: 'cold' }),
      ...P(`
        238.3 shout/grab >kaelen @two !ice | Our chains will hold that monster's feet, Kaelen! | He digs in both heels. The floor cracks before he does.
        238.4 shout/point >tala @bust | Take back the Stone of the Earth and the Stone of Fire, out of his chest! | One of them was her father's.
        238.5 shout/slashUp >tala @low !eclipse | Now! Let's show the First King what we can do together!! | It isn't a battle cry. It is an invitation.`),
      A(5000, ['mayari', 'zephyr', 'dayaw'], 'wide', 'wide_establishing', { mayari: { at: [560, 60], props: M, turn: 0.85, pose: 'coil_anticipation', keys: [{ at: 500, pose: 'bestow', expression: 'shout', dur: 160 }] }, zephyr: { at: [330, 0], props: ['bowDrawn'], turn: 0.85, pose: 'draw', keys: [{ at: 2300, pose: 'loose', expression: 'shout', dur: 80 }] }, dayaw: { turn: -0.8, pose: 'stance_low_guard', keys: [{ at: 900, pose: 'recoil', expression: 'pain', dur: 200 }, { at: 2600, pose: 'recoil_skid', dur: 260 }] }, kaelen: { at: [90, 40] }, tala: { at: [-100, 60] } }, { alone: true, combat: true, cues: [{ at: 620, sfx: ['splash', 'slash'], vfx: [{ type: 'beam', at: 'mayari.hand', to: 'dayaw.chest', dur: 900, amount: 1.8, color: '120,200,255' }] }, { at: 950, sfx: ['shatter', 'bigHit'], hitStop: 120, shake: 'heavy', vfx: { type: 'shards', at: [1120, 440], amount: 2.4, color: '255,214,120' } }, { at: 2360, sfx: ['bow', 'thunder', 'sting'], flash: 'white', vfx: { type: 'bolt', at: 'zephyr.hand', to: 'dayaw.chest', dur: 600, amount: 2.4, color: '140,250,230' } }, { at: 2650, sfx: ['bigHit', 'shatter'], hitStop: 140, shake: 'cataclysm', vfx: { type: 'shards', at: [1160, 470], amount: 3, color: '255,214,120' } }] }),
      ...P(`
        239.1 shout/bestow >zephyr @bust !water | The monster's right arm is broken! | Gold is coming off him in sheets.
        239.2 shout/loose >kaelen @low !wind | The middle is open for you two, Kaelen, Tala!! | He has no arrows left. He doesn't need one.`),
      N('kaelen', { at: [420, 0], props: LIT2, face: 'cold' }), N('tala', { at: [240, 20], props: T, face: 'sad' }), N('mayari', { at: [-60, 100], props: M }), N('zephyr', { at: [-240, 40], props: Z }), N('bato', { at: [-480, 120] }),
      ...P(`239.3 sad/bestow >kaelen @two !sun | Save my brother with me, Kaelen. Cut the Architect's root, and don't touch Brother Dayaw's heart! | Both palms on the flat of his blade. She is trusting him with the only family she has left.`),
      A(3300, ['kaelen', 'tala', 'dayaw', 'soren'], 'wide', 'wide_establishing', { kaelen: { props: LIT2, turn: 0.85, pose: 'coil_anticipation', eyeGlow: '#ffcf5a', keys: [{ at: 900, to: [960, 0], pose: 'dash_lean_blur', move: 'dash', dur: 420 }, { at: 1400, pose: 'slash_followthrough', expression: 'shout', dur: 120, ease: 'strike' }] }, tala: { turn: 0.85, pose: 'bestow', keys: [{ at: 950, to: [800, 30], pose: 'dash_lean_blur', move: 'dash', dur: 420 }, { at: 1430, pose: 'bestow', expression: 'shout', dur: 120 }] }, dayaw: { turn: -0.8, pose: 'recoil', keys: [{ at: 1550, pose: 'recoil', expression: 'shock', dur: 100 }] }, soren: { pose: 'grab' } }, { combat: true, cues: [{ at: 200, sfx: 'swell', vfx: { type: 'bestow', at: 'kaelen.hand', to: 'tala.hand', dur: 1100, amount: 1.6, color: '255,214,120' } }, { at: 1520, sfx: ['slash', 'gravity', 'plasma', 'sting'], flash: 'invert', hitStop: 320, shake: 'cataclysm', vfx: [{ type: 'slash', at: [1140, 460], angle: -28, dur: 700, amount: 3, color: '255,226,150' }, { type: 'ring', at: [1160, 460], amount: 3.4, color: '255,214,120' }] }, { at: 2400, sfx: ['glass', 'shatter'], vfx: [{ type: 'shards', at: [1160, 420], amount: 3, color: '255,214,120' }, { type: 'ashBurst', at: [1160, 420], amount: 2 }] }] }),
      A(4400, ['kaelen', 'tala', 'dayaw', 'soren'], 'full', 'medium_two_shot', { kaelen: { at: [860, 0], props: ARMED2, turn: 0.85, pose: 'slash_followthrough', keys: [{ at: 1500, pose: 'idle_breathe', expression: 'cold', dur: 900 }] }, tala: { at: [800, 30], props: PRINCESS, turn: 0.85, pose: 'bestow', expression: 'sad', keys: [{ at: 1300, to: [1000, 40], pose: 'reach', move: 'dash', dur: 500 }, { at: 2300, pose: 'kneel', dur: 700 }] }, dayaw: { at: [1160, 0], props: [], turn: -0.8, pose: 'recoil', expression: 'shock', keys: [{ at: 900, pose: 'kneel_exhausted', expression: 'closed', dur: 1100 }] }, soren: { pose: 'idle_breathe', looks: 'dayaw' } }, { alone: true, score: 'farewell', cues: [{ at: 100, sfx: ['glass', 'shatter'], vfx: [{ type: 'shards', at: [1160, 260], amount: 2.6, color: '255,214,120' }, { type: 'goldSparks', at: [1160, 300], amount: 2.4 }] }, { at: 2200, sfx: 'heartbeat' }] }),
      N('dayaw', { at: [1160, 0], props: [], pose: 'kneel_exhausted', face: 'closed' }), N('kaelen', { at: [860, 0], props: ARMED2, face: 'cold' }), N('tala', { at: [1000, 40], props: PRINCESS, pose: 'kneel', face: 'sad' }), N('soren', { at: [1520, 40], face: 'cold' }),
      ...P(`239.4 cold/idle_breathe >dayaw @low !eclipse | Your string on him is cut, Architect!! | He says it past the prince, to whatever is listening.`),
    ]),
    // ------------------------------------------------------------------ p. 240
    scene({
      id: 'malaya-ka-na', title: { tl: 'Malaya Ka Na, Kuya', en: 'You Are Free, Brother' }, backdrop: { id: 'collapsing_shrine_inferno' }, ambience: 'silence', ambient: ['embers', 'motes'], light: { rim: DAWN, side: 1, brightness: 0.98 }, grade: 'gold', score: 'farewell', cold: true, env: 'cavern',
      stand: { tala: { at: [780, 20], props: PRINCESS, pose: 'kneel', face: 'sad' }, dayaw: { at: [980, 30], pose: 'kneel_exhausted', face: 'closed' }, kaelen: { at: [420, 60], props: K2, face: 'sad', looks: 'tala' } },
    }, [
      ...P(`240.1 sad/kneel >dayaw @two | Just breathe, Brother Dayaw... you are free now. All the way free. | She is holding up his head. The circlet is dust in his hair.
        +240.11 Dayaw pain/kneel_exhausted >tala @bust | ...Mangga. Dinalhan mo ako ng mangga. | ...Mangoes. You brought me mangoes. | His first words, and they are his.
        +240.12 Dayaw shock/kneel_exhausted >tala @face | ...Tala. Bakit may dugo ang kamay ko? | ...Tala. Why is there blood on my hands? | He has only just looked down.`),
      A(5200, ['dayaw', 'tala'], 'full', 'medium_two_shot', { dayaw: { turn: 0.7, keys: [{ at: 900, expression: 'shock', dur: 400 }, { at: 2400, pose: 'kneel', expression: 'pain', dur: 500 }] }, tala: { looks: 'dayaw', keys: [{ at: 2900, pose: 'bestowKneel', expression: 'closed', dur: 500 }] } }, { alone: true, cues: [{ at: 900, sfx: 'heartbeat' }, { at: 2300, sfx: 'heartbeat' }, { at: 3700, sfx: 'toll', gain: 0.5 }] }),
      ...P(`
        +240.13 Tala sad/kneel >dayaw @two | Hindi ikaw 'yon. 'Yon ang huling sinabi ni Ama. Hindi ikaw ang may gawa. | It wasn't you. That was the last thing Father said. It wasn't you who did it. | She keeps her promise before the hour is out.
        +240.14 Dayaw sad/kneel_exhausted >tala @bust | ...Sinabi niya 'yon? | ...He said that? | He is twenty-one, and he is about nine.`),
      A(4200, ['tala', 'dayaw', 'kaelen'], 'wide', 'high_angle_overlook', { tala: { looks: 'dayaw', pose: 'bestowKneel', expression: 'closed' }, dayaw: { looks: 'tala', expression: 'closed' }, kaelen: { looks: 'tala', keys: [{ at: 900, pose: 'bow_down', expression: 'closed', dur: 900 }] } }, { cues: [{ at: 400, sfx: 'choir', gain: 0.5 }] }),
    ]),
    scene({
      id: 'lima-sa-anim', title: { tl: 'Lima sa Anim', en: 'Five of Six' }, backdrop: { id: 'bantay_bato_cliff' }, ambience: 'dread', ambient: ['ash'], light: { rim: VIOLET, side: 1, brightness: 0.92 }, grade: 'crimson', score: 'dread', wind: 0.0012,
      stand: { bato: { at: [1240, 0], face: 'cold' }, soren: { at: [980, 60], face: 'cold' }, kaelen: { at: [660, 0], props: K2, face: 'cold' }, tala: { at: [400, 30], props: PRINCESS, face: 'sad' }, zephyr: { at: [160, 70], props: Z }, mayari: { at: [-60, 10], props: M } },
    }, [
      ...P(`
        240.2 cold/offer >kaelen @group | Fire, Water, Wind, Earth and Eclipse. We have five of the six stones! | Her father's stone, heavy in her glove.
        240.3 cold/point >kaelen @two | But the Architect has the Stone of Nature... and look at the sky in the east! | He sees weather coming before anybody.`),
      A(3600, ['bato', 'soren', 'kaelen', 'tala'], 'wide', 'worm_eye_cathedral', { bato: { turn: 0.6, expression: 'shock' }, soren: { turn: 0.6 }, kaelen: { turn: 0.6, expression: 'shock' }, tala: { turn: 0.6, expression: 'shock' } }, { cues: [{ at: 300, sfx: ['thunder', 'gong', 'rumble'], flash: 'ember', shake: 'heavy', tremor: { dur: 3000, power: 0.5 } }] }),
      L('240.4', 'cold', 'loom', 'Thank you for cleaning the old blood out of the kingdoms, children... now I shall begin the Last Harvest!', 'It comes from every cloud at once, warmly.', { insert: { id: 'eyes', who: 'arkitekto' } }),
      ...P(`
        240.5 cold/idle_breathe >tala @low | The First King is starting his rite in Alapaap... but before we face him at the top of the sky, there's one more place we have to go, to learn how to kill him! | He puts his hand on the hilt, and it is already pointing.
        +240.51 Tala cold/idle_breathe >kaelen @two | Ililibing ko muna si Ama. Isang oras lang. | Let me bury my father first. One hour. That's all. | She does not ask it like a princess.
        +240.52 Kaelen sad/reach >tala @bust | Hihintayin ka namin. Kahit gaano katagal. | We'll wait for you. However long it takes. | The sky can burn. It can burn for an hour.`),
    ]),
  ],
};
