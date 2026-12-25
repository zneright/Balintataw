import type { JointPose } from '../engine/PrecisionMotion';
/**
 * EPISODE DATA SCHEMA
 * An episode is pure data: Episode > Scene > Beat. The engine never needs to
 * change when a new episode is added; see README.md for the authoring guide.
 *
 * World space is 1600 x 900. The camera looks at (800, 450) at zoom 1.
 * All times are milliseconds from the start of the beat.
 */
export interface Bilingual { tl: string; en: string }

export type CharacterId =
  | 'kaelen' | 'daki' | 'lira' | 'tala' | 'alab' | 'soren' | 'vane'
  | 'miner' | 'minerB' | 'hound' | 'kaelenKid' | 'sorenKid' | 'zephyr' | 'arkitekto' | 'drake' | 'drakeB'
  // Arc 2.
  | 'mayari' | 'dayaw' | 'champion' | 'assassin' | 'golem'
  // The court of Alapaap.
  | 'envoyEarth' | 'envoyNature' | 'attendant' | 'guard'
  // The crowns and their servants: the Earth's heir, the High Chancellor, the old chieftain and the usurpers of the Wind, the Queen of the Sea, the false druid, a free captain.
  | 'bato' | 'alonzo' | 'lawin' | 'malakor' | 'bagwis' | 'reyna' | 'gubat' | 'kapitan' | 'dalaya'
  // Arcs 3 and 4.
  | 'harpy' | 'warden' | 'executioner' | 'lakan' | 'hiraya' | 'amihan' | 'reaper' | 'siegeHound' | 'wraith' | 'panther' | 'fireKing' | 'waterQueen' | 'magiting' | 'karimlan' | 'bathala';
/** Everyone who can be given a line, including voices that never appear on stage. */
export type SpeakerId = CharacterId | 'ina' | 'haligi';

export type Expression =
  | 'neutral' | 'angry' | 'smirk' | 'shock' | 'warm' | 'pain' | 'shout' | 'closed' | 'cold' | 'sad';

export type PoseId =
  | 'idle' | 'guard' | 'crossed' | 'hammerUp' | 'hammerDown' | 'strikeAcross' | 'slashUp' | 'slashUpL' | 'slashAcross'
  | 'point' | 'offer' | 'cough' | 'clutch' | 'jeer' | 'laugh' | 'recoil' | 'fallen' | 'command' | 'stomp' | 'kick'
  // `bestow`: both arms held out, palms forward, giving power to somebody.
  | 'bestow' | 'bestowKneel'
  | 'reach' | 'reachUp' | 'channel' | 'tray' | 'loom' | 'step'
  // At table: hands resting on it, round a cup, drinking, breaking bread. `akimbo`: fists on the hips.
  | 'sitTable' | 'sitCup' | 'sitDrink' | 'sitBreak' | 'heelsTable' | 'heelsCup' | 'heelsEat' | 'akimbo' | 'bow_down' | 'reachLow' | 'throwUp' | 'throwOut'
  | 'kneel' | 'touch' | 'sit' | 'sitOffer' | 'sitCough' | 'heels' | 'heelsOffer' | 'fall' | 'crouch' | 'lounge' | 'slamUp' | 'slamDown' | 'sing' | 'lunge' | 'rest'
  // Combat. The letter is the way the body faces: parryR guards against someone on the right.
  | 'parryL' | 'parryR' | 'thrustL' | 'thrustR' | 'sweepL' | 'sweepR' | 'punchL' | 'punchR' | 'evadeL' | 'evadeR' | 'recoilL' | 'crossB' | 'slide' | 'grab'
  | 'draw' | 'loose' | 'aimDown' | 'throne' | 'swing' | 'dive'
  // Weighted acting poses. These mirror themselves to face the way the performer turns.
  | 'idle_breathe' | 'walk_stride' | 'stance_low_guard' | 'coil_anticipation' | 'dash_lean_blur' | 'slash_followthrough'
  | 'weapon_lock_brace' | 'midair_acrobatic' | 'recoil_skid' | 'kneel_exhausted'
  // Off the ground: falling, hanging without weight, holding someone, being held, and shoving with the whole back.
  | 'freefall' | 'zero_g' | 'cradle' | 'curled' | 'shove';
/** Whole-body states of a four-legged beast (Cave-Drakes). Set with `beast` in place of `pose`. */
export type BeastPoseId = 'stand' | 'stalk' | 'listen' | 'haunch_coil' | 'pounce' | 'bite_snap' | 'gape' | 'claw_slam' | 'wall_crawl' | 'rear_up' | 'reel' | 'slain';

export type PropId =
  | 'hammer' | 'warHammer' | 'warHammerB' | 'baga' | 'bagaBack' | 'saber' | 'hilt' | 'chakram' | 'halberd' | 'flame' | 'torch' | 'tray' | 'pouch' | 'hood' | 'chains'
  | 'tongs' | 'cup' | 'bread' | 'breadB' | 'rag' | 'chakramA' | 'bagaEclipse' | 'solarHammer' | 'solarHammerB' | 'halberdB' | 'net' | 'cuffs' | 'impaled' | 'ribbon' | 'lightAxe' | 'lightAxeB' | 'halberdStump'
  // Costume and body states.
  /** `wristRibbon`: Lira's green ribbon on Kaelen's wrist. `uncloaked`: Tala without her cloak, as the Princess. `link`: a snapped chain link. */
  | 'wristRibbon' | 'uncloaked' | 'link'
  | 'brand' | 'brandLit' | 'halo' | 'general' | 'drakeArm' | 'severed' | 'wound' | 'noRibbon' | 'noChains'
  /** `seated`: the Architect on the throne. `hollow`: the Sentinel with its heart gone. */
  | 'seated' | 'hollow'
  // Arc 2. `notes`: Kaelen's memory wraps. `tide`: Mayari's water halo. `chainsOut`: the Champion drops the pretence.
  | 'bagaFrost' | 'bagaHot' | 'lance' | 'lanceFrozen' | 'lanceBroken' | 'bow' | 'bowDrawn' | 'bowBack' | 'crossbow' | 'letter' | 'vial' | 'quill'
  | 'notes' | 'hiltRing' | 'tide' | 'ringStolen' | 'chainsOut' | 'cracked' | 'frosted'
  // Arc 3, the way north. Soren's `collar`, lit, and the `collarScar` it leaves. Sky-Harpies: a folded `wingShield`, one wing gone (`wingCut`), both (`unharnessed`). Wardens: the shield in front or overhead, plates glowing, knees gone.
  | 'collar' | 'collarScar' | 'brokenCollar' | 'cipherKeys' | 'barbedLance' | 'wingShield' | 'wingCut' | 'unharnessed'
  | 'towerShield' | 'shieldRoof' | 'chainFlail' | 'blackPlate' | 'overheated' | 'shattered'
  // Arc 3. Vane: the grafted silver arm, his chestplate cracked, then gone, and the spines that grow. `slashed`: Soren's wound, `bandaged`: after it is dressed.
  | 'pandayEklipse' | 'cleaver' | 'hookPole' | 'twinGlaive' | 'choirArm' | 'torn' | 'wingSpines' | 'slashed' | 'bandaged' | 'choirCuffs' | 'ledger'
  // Arc 4. The Architect: `rings`, four `halos`, the hood `porcelain` torn, `bleeding`, `keeper` before the fall, `avatar` after it. `living`: a king in the vision, not his echo.
  | 'falseCirclet' | 'solarGreatsword' | 'penitent' | 'vineSpear' | 'moonStaff' | 'scythes' | 'sunSword' | 'tideHalberd' | 'living'
  | 'rings' | 'halos' | 'greatspear' | 'porcelain' | 'bleeding' | 'keeper' | 'avatar' | 'shardEarth' | 'shardNature';

export type BackdropId =
  | 'bantay-bato' | 'forge' | 'forge-door' | 'plaza' | 'burning-village' | 'void'
  | 'tunnel' | 'chasm' | 'shrine' | 'river' | 'ridge' | 'skyport' | 'undercloud' | 'alapaap'
  // Built in perspective: these answer to `cameraAngle`.
  | 'bantay_bato_cliff' | 'black_cinder_forge' | 'forge_kusina' | 'bantay_bato_plaza_storm'
  | 'basalt_quartz_mines' | 'chrono_seal_abyss' | 'eclipse_shrine_hall' | 'eclipse_altar_sanctum'
  | 'collapsing_shrine_inferno' | 'underground_river_waterfall' | 'bantay_bato_ridge_cairn' | 'coral_bridge_and_pasig_ulap' | 'alapaap_golden_clouds' | 'architect_under_roots_tease'
  // Arc 2.
  | 'moon_cistern_sanctuary' | 'alapaap_storm_docks'
  | 'alapaap_sky_galleon_deck' | 'alapaap_grand_gate' | 'tala_forge_quarters' | 'pale_scale_flagship_brig'
  | 'alapaap_sky_docks' | 'moon_cistern' | 'five_crowns_colosseum' | 'architect_under_roots' | 'pale_scale_flagship'
  // Arc 3.
  | 'storm_skiff_clouds' | 'purge_catacombs' | 'glacier_fortress_bridge'
  | 'silver_blood_loom_chamber' | 'spire_glacier_causeway' | 'glacier_collapse_inferno' | 'northern_pine_campfire'
  // Arc 4.
  | 'lupa_bato_golden_terraces' | 'gubat_diwa_bioluminescent_canopy' | 'emerald_council_hollow' | 'mythic_first_age_vision' | 'world_tree_sanctum'
  | 'blood_eclipse_armada_sky' | 'bakunawa_living_spine';

/** Where the lens is. Changes the horizon, the perspective of the set, the depth of field and the default framing. */
export type CameraAngle =
  | 'wide_establishing' | 'medium_two_shot' | 'low_angle_hero' | 'high_angle_overlook' | 'over_shoulder_left' | 'over_shoulder_right'
  | 'split_level_vertical' | 'worm_eye_cathedral' | 'extreme_closeup'
  // Fight tempo.
  | 'macro_footwork' | 'whip_pan_dash' | 'clash_lock_closeup' | 'z_depth_rush' | 'manga_eye_cutin' | 'dutch_combat';

export type InsertId =
  | 'salabat' | 'forging' | 'quench' | 'ash-blood' | 'signet-ring' | 'eyes' | 'thermal-flaw' | 'duet' | 'blade-hum' | 'chains'
  | 'floorboards' | 'crate-stamps' | 'brand' | 'time-seal' | 'rune-steps' | 'mural' | 'eclipse-shard' | 'memory'
  | 'blast-shaft' | 'ribbon' | 'ring-palm' | 'blade-oath'
  | 'eye-cutin' | 'standoff' | 'footwork' | 'tongs' | 'xcleave' | 'chain-crack' | 'drake-maw' | 'soul-cradle'
  // Arc 2.
  | 'blueprint' | 'memory-notes' | 'ring-snatch' | 'flame-drink' | 'tide-mirror' | 'choir-vial' | 'thermal-shock' | 'bolt-sight' | 'bolt-split' | 'four-way' | 'lira-letter'
  // Arc 3: a seal of green wax breaking, and a collar coming off.
  | 'wax-seal' | 'collar-rip'
  // Arc 3: one tall strip of eyes for each name in `faces`.
  | 'strips';

export type AmbienceId = 'cliff' | 'forge' | 'storm' | 'plaza' | 'dread' | 'memory' | 'silence'
  | 'cavern' | 'shrine' | 'river' | 'dawn' | 'sky' | 'undercloud'
  | 'arena' | 'cistern' | 'engine' | 'brig' | 'rainstorm';

/** The space a voice is heard in. Picks the reverb laid over the actor's dry recording. */
export type AcousticEnv = 'forge' | 'cavern' | 'open_sky' | 'storm_plaza' | 'whisper_mind';

export type SfxId =
  /** The orchestra by itself: a climb, and what it climbs to. */
  | 'swell' | 'sting'
  | 'anvil' | 'bigHit' | 'whoosh' | 'quench' | 'frost' | 'cough' | 'door' | 'ignite' | 'shatter' | 'rumble'
  | 'bell' | 'flare' | 'hum' | 'chain' | 'step' | 'coins' | 'heartbeat' | 'gong' | 'kulintang' | 'beam' | 'glint' | 'crackle'
  | 'drip' | 'roar' | 'toll' | 'choir' | 'lullaby' | 'freeze' | 'splash' | 'glass'
  | 'clash' | 'slash' | 'punch' | 'click' | 'plasma'
  | 'crowd' | 'thunder' | 'bow' | 'gale' | 'steam' | 'gravity' | 'scribble';

export type VfxId =
  | 'sparks' | 'goldSparks' | 'shadowSparks' | 'shards' | 'ring' | 'speedlines' | 'focuslines' | 'fire'
  | 'rocks' | 'frostMist' | 'dust' | 'flare' | 'aura' | 'ashBurst' | 'mud' | 'choir' | 'solar'
  // Combat: weapon smears, a single cut in the air, a thrown chain, a wave along the floor, and what they break.
  | 'trail' | 'slash' | 'whip' | 'wave' | 'blaze' | 'firestorm' | 'drain' | 'grind' | 'debris'
  // Sakuga: a painted swing, the ink of an impact frame, grit off a boot.
  | 'smear' | 'impact' | 'kickup'
  // Stones that hang while there is no weight and slam down with it, and a floor rune waking under a boot.
  | 'rubble' | 'rune'
  // Water: a body going in or coming out, and what runs off it afterwards.
  | 'splash' | 'drips'
  // Arc 2: the picture burning away to black ash, wind, water, scalding steam, an arrow from `at` to `to`, and an Eclipse pull.
  | 'erode' | 'gale' | 'tide' | 'steam' | 'bolt' | 'gravity'
  // Rings on still water, heat pulled from `to` into `at`, ice running from `at` to `to`, steam that fills an arena, a standing ring of wind, a root thrown from `at` to `to`.
  | 'ripple' | 'heatdraw' | 'frostcreep' | 'steamveil' | 'windring' | 'rootlash'
  // High fantasy: a turning spell-circle, a ray of bent light, a sun made by hand, and what a forest lets fall.
  | 'mandala' | 'beam' | 'sun' | 'petals'
  // Blizzard-Split: snow within 220 px stops for 90 ms, then goes the way the blade went. And Soren's gauntlet, thrown from `at` to `to`.
  | 'snowsplit' | 'gauntlet'
  // The Smithy Duel: Apoy-Ulupong, the Burning Crown, fire drunk by a wrapped sword, and the blue spark that comes of it.
  | 'serpent' | 'colossus' | 'siphon' | 'bluevein' | 'thrown'
  // Power given: a stream out of each palm of `to` ("tala.hand"), gathering at `at`.
  | 'bestow';
/** What a weapon leaves behind it in the air. */
export type TrailStyle = 'steel' | 'fire' | 'crimson' | 'frost' | 'chain' | 'solar' | 'plasma' | 'soul' | 'eclipse';
/** Named strengths of camera kick. */
export type ShakeTier = 'light' | 'heavy' | 'cataclysm';

export type Ambient = 'ash' | 'storm' | 'embers' | 'rocks' | 'motes' | 'rain';
export type Grade = 'none' | 'sepia' | 'cold' | 'crimson' | 'dim' | 'gold';
export type FlashKind = 'invert' | 'white' | 'ember';

/** Where an effect happens: a world point, or a live point on a cast member ("alab.tip", "daki.head"). */
export type At = [x: number, y: number, z?: number] | `${string}.${'head' | 'hand' | 'handB' | 'tip' | 'tipB' | 'chest' | 'feet'}`;

export interface CameraShot { x?: number; y?: number; zoom?: number; rot?: number }
export interface CameraMove {
  /** Framed to the inch: the fight tempo neither follows the bodies nor pulls back to fit them. */
  locked?: true;
  /** Circle the actors, in degrees, over the whole beat: [where it starts, where it ends]. Positive swings the lens to look right. */
  sweep?: [from: number, to: number];
  /** What the circling lens turns around and keeps where it was in the frame: a spot on the floor, or somebody, who is then followed wherever they go. Without it, the middle of the stage. */
  round?: [x: number, z: number] | CharacterId;
  from: CameraShot;
  to?: CameraShot;
  /** Duration of the move; defaults to the whole beat. */
  dur?: number;
  /** `over` passes its mark and settles back; `whip` winds back before it goes. */
  ease?: 'linear' | 'inOut' | 'out' | 'snap' | 'over' | 'whip' | 'strike' | 'burst';
}

/** Anything about a performer that can be keyframed inside a beat. */
export interface Performance {
  x?: number; y?: number; scale?: number; opacity?: number;
  /** Floor distance beyond the actors' plane, away from the lens (negative = nearer). Size and feet follow from it, so `y` and `scale` stay at 850 and 1. */
  z?: number;
  pose?: PoseId;
  /** Four-legged performers only. */
  beast?: BeastPoseId;
  /** The surface they stand on, degrees: 0 the floor, 90 a wall on screen-left, -90 on screen-right, 180 the ceiling. */
  tilt?: number;
  expression?: Expression;
  /** -1 looks screen-left, +1 screen-right. Rigs are never mirrored, so scars and streaks stay on the correct side. */
  turn?: number;
  /** Their back is to the lens: `turn` then says which way they are going from us. */
  away?: boolean;
  look?: number;
  /** A hand goes to this point of somebody and stays on it, whatever they do: `kaelen.face`, `daki.shoulder`, `kaelen.forearm`. Until the next pose. */
  reach?: `${CharacterId}.${'face' | 'shoulder' | 'forearm' | 'handB'}`;
  /** Lungs giving out, 0..1: the spine folds, the arms lose what they hold and the knees go. */
  falter?: number;
  /** How far a grafted beast-arm has grown, 0..1.4. It drags the whole body over to its side. Default 1. */
  graft?: number;
}
export interface PerformanceKey extends Performance {
  at: number; dur?: number; ease?: CameraMove['ease'];
  /** How a change of `x` is carried by the legs. Worked out from the pose and speed when omitted. */
  move?: 'walk' | 'dash' | 'skid' | 'hop' | 'glide';
  /** Peak height of a jump lasting this key, in px. */
  leap?: number;
  /** A gale under the soles in mid-leap: when (0..1 of the key) and how high the second jump goes, px. See `galeLeap`. */
  boost?: { at: number; up: number };
  /** Weapon hand: puts the weapon exactly here. `at` is a point on the stage, `deg` the way the weapon points from the hand (0 right, -90 up), `on` how far along it that point lies. The arm is solved from it, so two weapons can really meet. */
  aim?: { at: [x: number, y: number, z?: number]; deg: number; on?: number };
  /** Exact joint angles instead of a named pose. See PrecisionMotion. */
  joints?: JointPose;
  /** This key is the strike itself: hips first, blade last. Named attack poses know it already. */
  blow?: boolean;
  /** How long the overshoot rings after it, ms. */
  follow?: number;
}

export interface CastMember extends Performance {
  who: CharacterId;
  /** Needed only when the same character id appears twice in one beat. */
  key?: string;
  x: number;
  props?: PropId[];
  /** Tremble strength in px. */
  tremble?: number;
  /** Glowing eyes, any CSS colour. */
  eyeGlow?: string;
  silhouette?: boolean;
  /** Sides of a doorway they pass: once they are beyond one, the wall outside it hides them. x and z as for the performer. */
  jambs?: { x: number; z: number; side: -1 | 1 }[];
  /** The near lip of a hole they are climbing into: below it the floor hides them. */
  pit?: { x: number; z: number };
  /** How far they are from the light, 0..1: somebody hiding. */
  shade?: number;
  /** Their own edge light, so two bodies are told apart at a glance. */
  rim?: string;
  /** Close to the lens, outside the place the floor shadow reaches. People are never drawn out of focus. */
  blur?: number;
  /** Parallax depth: 1 = main plane, lower = further away. */
  depth?: number;
  /** Final artwork for this shot. Overrides the character-level imageUrl. */
  imageUrl?: string;
  keys?: PerformanceKey[];
  /** `scale` is how big they are, not how far away: a child, or a giant, with their feet on the same floor as everybody. */
  small?: boolean;
  /** False for anyone whose height is set by hand: on a ledge, a stair, a throne, in the air. Everyone else is put down on the floor their size belongs to. */
  stands?: false;
}

/** Whose magic it is; every colour of a spell-circle follows from it. */
export type Kingdom = 'fire' | 'water' | 'wind' | 'earth' | 'nature' | 'eclipse' | 'falseSun' | 'prism';
/** VOLUMETRIC GOD RAYS over a scene or a shot. `from` is the source on screen. */
export interface RaySpec { kind: 'gold' | 'emerald' | 'eclipse' | 'prism' | 'moon'; power?: number; from?: [x: number, y: number] }

export interface VfxCue {
  /** Mandala: whose, and whether it lies on the floor or hangs in front of the body instead of behind it. */
  kingdom?: Kingdom;
  flat?: boolean;
  front?: boolean;
  type: VfxId;
  at?: At;
  dur?: number;
  amount?: number;
  color?: string;
  /** Direction in degrees, 0 = right, -90 = up. */
  angle?: number;
  style?: TrailStyle;
  /** Serpent: the way it flies, points on the stage. */
  way?: [x: number, y: number, z: number][];
  /** Painted powers: how much of this one was already over when the shot began, ms. */
  since?: number;
  /** Drawn behind the bodies. */
  behind?: boolean;
  /** Where a whip lands. */
  to?: At;
  /** Whip: coil the end round this performer's blade and keep it there. */
  wrap?: string;
  /** Whip: it stays taut to the end of its time instead of being pulled back. */
  hold?: boolean;
  /** Whip: black-gold cracks run along it from this moment, and at `breakAt` every link comes apart. */
  crackAt?: number;
  breakAt?: number;
  /** Whip: a spiked iron ball of this `radius` rides on the end of it. */
  /** Smear: how far the blade travels, in degrees (negative = anticlockwise), and how long it is. */
  sweep?: number;
  radius?: number;
  /** Smear: the weapon it is drawn from, e.g. "kaelen.tip". Found by itself when somebody armed stands at the pivot. */
  blade?: string;
  /** Smear: exact colours, any CSS colour. */
  ink?: { core: string; edge: string };
}

/** `at` is on the floor: x across the stage, z away from the lens (0 = the actors' line). `from` is where shards fly from. */
export interface BattleScar { /** `tongs`: the smith's own, knocked out of the air, lying where they fell. */ type: 'crater' | 'scorch' | 'frost' | 'shards' | 'slice' | 'tongs' | 'blood'; /** Lying on something raised: how high its top is. */ up?: number; at: [x: number, z: number]; size?: number; from?: [x: number, y: number]; count?: number }

export interface Cue {
  at: number;
  sfx?: SfxId | SfxId[];
  gain?: number;
  vfx?: VfxCue | VfxCue[];
  /** One-off camera kick, 0..1 or a named tier. */
  shake?: number | ShakeTier;
  /** Sustained tremor. */
  tremor?: { dur: number; power: number };
  /** 'invert' is the 80 ms black-and-white impact frame. */
  flash?: FlashKind;
  /** Impact frame in two halves: black and white first, then flooded with this colour. */
  ink?: string;
  /** Freeze the whole picture for this many ms. */
  hitStop?: number;
  /** The camera is knocked along this direction (degrees) and recovers. */
  kick?: { angle: number; power: number; /** How long it takes to die away, ms. */ decay?: number };
  /** Short push-in that lets go again, for anticipation. */
  punch?: { by: number; dur: number };
  /** Damage that stays on this location's floor until the scene ends. */
  scar?: BattleScar | BattleScar[];
  /**
   * MEMORY EROSION GLITCH. For this many ms (450 is the standard) the picture
   * loses its colour, black ash eats into it and every sound goes underwater,
   * voices included.
   */
  erosion?: number;
}

export interface Line extends Bilingual {
  /** Names the recording: /audio/<lineId>.mp3 or .wav. Format: a1e1_s02_kaelen_01. */
  lineId: string;
  /** Overrides the default file location. */
  voiceUrl?: string;
  acousticEnv: AcousticEnv;
  /** Acting cue: directs the voice made by tools/voices.py. */
  vaDirection: string;
  /** What the voice reads, when it must differ from the subtitle (a name it would mispronounce). */
  say?: string;
  /** Omitted for the narrator. */
  speaker?: SpeakerId;
  /** Display name, when it differs from the character's own (disguises, crowds). */
  as?: Bilingual;
  style?: 'dialogue' | 'narration' | 'thought' | 'sound';
  at?: number;
  /** The picture may cut away while this many ms are still to be said: the line finishes over the next shot, which has none of its own. */
  over?: number;
  /** J-cut: the voice begins this many ms before the picture cuts to its shot. Only when the shot before has fallen silent. */
  lead?: number;
}

export interface Lighting {
  rim?: string; side?: -1 | 1; brightness?: number;
  /** The magic on screen, and where it shines from in degrees (0 = screen-right, -90 = above). Spells set both by themselves; these pin them for a shot. */
  activeLightColor?: string; lightAngleDeg?: number;
}

/** A thing the scene needs, standing on the floor plan at [X, Z]. `lit`: how strongly it glows, or how much of it is awake. */
export interface Furniture { kind: 'obelisk' | 'hammock' | 'ringDoor' | 'guardians' | 'tablet' | 'mapTable' | 'cage' | 'ballista' | 'campfire' | 'bed' | 'grave' | 'sapling' | 'capsule' | 'hatch' | 'manta' | 'corvette' | 'garuda'; at: [X: number, Z: number]; size?: number; lit?: number; color?: string; openAt?: number; /** `hatch`: when the boards go back over it. */ shutAt?: number; flip?: true; /** Off the ground: this high. `fly`: where it is going, and how high, over this long. */ up?: number; fly?: { to: [X: number, Z: number, up: number]; at?: number; dur: number } }

export interface BackdropSpec {
  id: BackdropId;
  /** Final artwork. Replaces the procedural painting; particles and lighting still apply. */
  imageUrl?: string;
  night?: boolean;
  /** The vaults under Alapaap: lamplit marble where the northern catacombs are ice. */
  marble?: boolean;
  anvil?: boolean;
  /** The anvil as a thing in the room, on the floor at [X, Z], whichever way the lens looks. */
  anvilAt?: [X: number, Z: number];
  /** Forge: how far the sun has gone outside the high arches, 0..1. */
  dusk?: number;
  /** Forge: the actors' floor lies this far down the hall, towards its empty end. */
  down?: number;
  /** The smith's tongs are lying on that anvil. */
  tongs?: boolean;
  /** The kitchen table: whose cups are standing on it, and how many buns are left. */
  meal?: { cups?: CharacterId[]; bread?: number; kettle?: boolean };
  /** Time at which the doors fly open. Negative = already open, omitted = shut. */
  doorsOpenAt?: number;
  /** What has been put in the room for this scene. */
  things?: Furniture[];
  /** View through the forge's wooden shutters. */
  shutters?: boolean;
  soldiers?: boolean;
  color?: string;
  /** Forge: a roof beam at y = 700 for someone hiding above the lamplight. */
  rafters?: boolean;
  /** Forge: how far Baga-Talim's cold has pushed the furnace light out of the room, 0..1. */
  frost?: number;
  /** Forge: the frost starts to creep at this time. Omitted = already there. */
  frostAt?: number;
  /** Forge: the water trough, and when it is levered off the tunnel mouth. Negative = already open. */
  trough?: boolean;
  tunnelAt?: number;
  /** Cliff: the ledge road the performers stand on, and torches winding down the pass. */
  ledge?: boolean;
  torches?: boolean;
  /** Tunnel: smuggled crates in shot. */
  crates?: boolean;
  /** Chasm: boulders hang still, and how close the shrine is (0..1, animated from-to over the beat). */
  frozen?: boolean;
  approach?: [from: number, to: number];
  /** Shrine: rune light, 0..1. */
  runes?: number;
  /** Sanctum: the Veritas Shard is in Kaelen now. Its altar stands empty and dark. */
  taken?: boolean;
  /** Shrine: a hole blown in the vault. */
  breach?: boolean;
  /** Shrine: a Sovereign's statue falls across the hall at this time. Negative = already down. */
  statueAt?: number;
  /** Wall of Solar Ash glass rising in front of the actors. Negative = already up. */
  glassAt?: number;
  /** A stone column on the actors' plane. `breakAt`: it is cut through at this time and comes down. */
  pillar?: { x: number; breakAt?: number; cutY?: number; tone?: 'basalt' | 'obsidian' };
  /** All light in the place dies at this time. Negative = already dark. */
  blackoutAt?: number;
  /** Mines: the narrow smugglers' mouth, and when its basalt slab grinds shut. Negative = shut. */
  mouth?: boolean;
  slabAt?: number;
  /** Mines: Tala's scaffold on the actors' line; its deck is at y = 330. */
  scaffold?: boolean;
  /** Mine: the overturned ore cart is between us and whoever is behind it. */
  cover?: boolean;
  /** Mines: the floor gives way at this time. Negative = gone. */
  collapseAt?: number;
  /** Shrine: the runes answer Kaelen's boots and nobody else's. */
  runeSteps?: boolean;
  /** Undercloud: the sixth orb ignites at this time. */
  orbAt?: number;
  /** Sky-port seen from the galleon's deck. */
  deck?: boolean;
  /** Sky-docks: the storm has arrived. */
  rain?: boolean;
  /** Sky-docks and galleon: high in the rigging, with a yard for a floor (y = 850). */
  rigging?: boolean;
  /** Galleon, aloft: one taut rope for a floor, or the bowsprit over nothing at all (its tip is at x = 1250). */
  rope?: boolean;
  bowsprit?: boolean;
  /** Galleon: how hard she is heeling over, degrees. Swings between the two values during the beat. */
  heel?: [from: number, to: number];
  /** Grand Gate: the banquet, after sunset. Balcony: up on the Water Spire, looking down at the square. */
  banquet?: boolean;
  balcony?: boolean;
  /** Brig: the locked medical bay beyond the door. */
  bay?: boolean;
  /** Sky-docks: the plaza before the Grand Gate. The Water balcony's floor is at x 1300+, y 330 (depth 0.45). */
  gate?: boolean;
  /** Sky-docks: the Order's diplomatic airship is moored here. */
  airship?: boolean;
  /** Moon-cistern: the Tide-Mirror rises at this time. Negative = already up. */
  mirrorAt?: number;
  /** Colosseum: seen from the royal box, or from the roof above the stands. */
  stands?: boolean;
  rampart?: boolean;
  /** Colosseum: the floor splits over the abyss at this time. Negative = already split. */
  crackAt?: number;
  /** Colosseum: how broken the floor already is. 1: hairlines. 2: wide cracks with light in them. 3: the slabs fall away from `crackAt`. */
  fracture?: 1 | 2 | 3;
  /** Colosseum: the last day of Alapaap. Nobody in the stands, some of the stands gone, and a black sun. */
  empty?: boolean;
  /** ...and the morning after it: the same ruin under a clean sky. */
  cleared?: boolean;
  /** Cistern: which year the Tide-Mirror shows. */
  vision?: 'six' | 'pact' | 'fall' | 'marrow';
  /** Storm docks: the flagship is alongside; its ramp comes down at this time (negative = down). */
  flagship?: boolean;
  rampAt?: number;
  /** Storm docks: up on the command bridge, over the pier. */
  bridge?: boolean;
  /** Under-roots: golden pipes torn open by the Sentinel. */
  smashed?: boolean;
  /** Under-roots: the harvesting engine, front and centre, at this power (0..1). */
  engine?: number;
  throne?: boolean;
  orbs?: boolean;
  /** Under-roots: eyes open in the dark at this time. Negative = already open. */
  eyesAt?: number;
  /** Under-roots: running along the golden pipes while they fall. */
  pipes?: boolean;
  /** Under-roots: the roof blows out to the storm at this time. Negative = already open. */
  breachAt?: number;
  /** River: false inside the mountain, true outside in the pine valley under the falls. */
  valley?: boolean;
  /** Ridge: how many stones the cairn has, and whether his hammer stands in it. */
  cairn?: number;
  /** Ridge: after the war. No ships, and the mountain is green. */
  peace?: boolean;
  hammer?: boolean;
  /** Loom: the wheels race, or lie in pieces. */
  overload?: boolean;
  loomBroken?: boolean;
  /** Fortress bridge: the sirens; glacial water over the paving, then the same water frozen round two pairs of ankles; the Blood-Spire lights. */
  alarm?: boolean;
  floodAt?: number;
  iceAt?: number;
  beamAt?: number;
  /** Causeway: the snow stops in the air; a halo of black gold opens; the storm is blown apart; the span is broken. */
  stillAt?: number;
  haloAt?: number;
  clearAt?: number;
  spanBroken?: boolean;
  /** Terraces: under attack; under the False Sun; one aqueduct gone; the Earth-Vault dissolves at this time. */
  siege?: boolean;
  falseSun?: boolean;
  aqueductBroken?: boolean;
  vaultAt?: number;
  /** Terraces, forest and tree: every light and every water has stopped. */
  hushed?: boolean;
  /** Forest and tree: the green glass overhead breaks at this time. */
  skylightAt?: number;
  bridgeDown?: boolean;
  /** World-Tree: the Nature Shard is gone; the whole hall splits at this time. */
  shardTaken?: boolean;
  splitAt?: number;
  /** First Age: which chapter of it. */
  era?: 'oath' | 'pillars' | 'keeper' | 'conduits' | 'betrayal' | 'bones';
  /** Armada: the serpent (false hides it), when it rises, when it roars, the fleet, its guns, the falling spears, the boiling sea, and when the sun goes out. */
  serpent?: boolean;
  riseAt?: number;
  roarAt?: number;
  fleet?: boolean;
  firing?: boolean;
  spears?: boolean;
  boil?: number;
  eclipseAt?: number;
  /** Armada: on the flagship's deck, or in the open sky with no floor at all. */
  shipDeck?: boolean;
  aloft?: boolean;
  /** Spine: how steeply it climbs, in degrees; its chains are off; the flat of its brow; or only its eye, opening at this time. */
  pitch?: number;
  freed?: boolean;
  brow?: boolean;
  serpentEye?: number;
  /** Bridge and docks: standing on the cliffside docks instead of the bridge. */
  docks?: boolean;
  /** Flagship: seen through the cell bars; the alchemist's bench. */
  bars?: boolean;
  lab?: boolean;
}

export interface InsertSpec {
  id: InsertId;
  /** Hammer impact times, for the forging inserts. */
  strikes?: number[];
  who?: CharacterId;
  /** Standoff: the eyes in the lower half. */
  rival?: CharacterId;
  /** Strips: who, from left to right. */
  faces?: CharacterId[];
  /** Start this far into the insert's own animation. */
  skip?: number;
  /** Eye direction before and after `snapAt`. */
  look?: [from: number, to: number];
  snapAt?: number;
  /** Eyes: the lid twitches after the snap. */
  twitch?: boolean;
  /** Which picture a multi-part insert shows: 'memory-notes' (3 = reading them all back) and 'tide-mirror'. */
  page?: number;
  /** Mural: start on the sixth figure. */
  sixth?: boolean;
}

export interface TitleCard extends Bilingual { kicker?: Bilingual; baybayin?: string }

/**
 * How a shot is joined to the one before it. `cut`: straight. `match`: straight, on an action that carries on.
 * `echo`: the light of the old picture becomes the light of the new one.
 * `dissolve`: the old picture melts away. `black`: out, a breath, and in again.
 */
export type Join = 'cut' | 'match' | 'echo' | 'dissolve' | 'black';
/** The link from the shot before, in the language of film. See CinematographyEngine. */
export type TransitionIn = 'cut' | 'action_match' | 'visual_match_cut' | 'j_cut' | 'l_cut' | 'rack_focus' | 'dissolve' | 'black';
export type CameraMoveId = 'slow_dolly_in' | 'dolly_out_reveal' | 'crane_up' | 'crane_down' | 'orbit' | 'tracking_pan' | 'handheld_tension' | 'whip_pan' | 'static_ma_pause';
/** The music: whose hearth, whose shadow, whose kingdom. */
export type ThemeId = 'reading' | 'rise' | 'ash' | 'hearth' | 'cinder' | 'pale' | 'dread' | 'battle' | 'farewell' | 'sky' | 'water' | 'earth' | 'forest' | 'eclipse';

export interface Beat {
  /** Omitted: `cut` inside a scene, `black` where a new one opens. */
  join?: Join;
  /** How this shot is linked to the last one, what carries the eye across, and how the lens moves. Read from the staging when left out. */
  transitionIn?: TransitionIn;
  spatialAnchor?: string;
  cameraMove?: CameraMoveId;
  /** Echo: the light both pictures share: where it is in the frame, 0..1, and its colour. */
  echo?: { at: [x: number, y: number]; color: string };
  /** J-cut: sounds of this shot that are heard before it is seen, `ms` ahead of the cut. */
  early?: { sfx: SfxId | SfxId[]; ms: number; gain?: number };
  /** Rack focus: who is sharp first, and who afterwards. 'place' is the scenery. */
  focus?: { from: CharacterId | 'place' | CharacterId[]; to: CharacterId | 'place' | CharacterId[]; at: number; dur?: number; power?: number };
  /** False: nobody carries the pose of the shot before into this one. */
  carry?: false;
  /** Music from here on, until another beat or scene changes it. null: silence. */
  score?: ThemeId | null;
  /** God rays for this shot; null puts out the ones the place has by itself. */
  rays?: RaySpec | null;
  /** Omit to derive it from the length of the subtitle. */
  duration?: number;
  /** Staged from a floor plan, which has already put in everyone the lens can see. */
  planned?: true;
  /** The lens may not be sent round this shot. */
  steady?: boolean;
  /** Fight tempo: runs straight on to the next beat, in Step mode too. A voiced line still finishes first. */
  combat?: boolean;
  /** How bright the room stays behind a fight, 0..1. */
  room?: number;
  /** How much of the colour has gone out of everything but the magic, 0..1. */
  drain?: number;
  /** Number of this move in its fight: M01, M02... */
  move?: string;
  /** The place and the lens for this shot. `locationId` overrides the scene's backdrop. */
  locationId?: BackdropId;
  cameraAngle?: CameraAngle;
  /**
   * Which way the lens looks inside a solid place, in degrees. The actors stay where they are put; the place turns behind them.
   * Forge: 0 the doors, 50 the furnace, 90 the bellows wall, 180 the round window, -90 the altar and its shell screens.
   * Cliff: 0 out over the drop, 90 and -90 along the ledge road, 180 back at the town. Plaza: 0 the gate, 180 the forge steps.
   */
  view?: number;
  camera?: CameraMove;
  cast?: CastMember[];
  line?: Line;
  cues?: Cue[];
  insert?: InsertSpec;
  backdrop?: Partial<BackdropSpec>;
  light?: Lighting;
  grade?: Grade;
  ambient?: Ambient[];
  ambience?: AmbienceId;
  /** The weight of the world: 1 is normal, 0.05 is the Seal of Hours. Give a change to have it return (or leave) mid-shot. */
  gravity?: number | { from: number; to: number; at: number };
  /** Added to the air of the place, px per ms squared: 0.0005 is a mountain breeze, 0.0012 an open deck. Positive blows screen-right. */
  wind?: number;
  /** How soaked everyone is, 0..1. Hair and cloth cling, hang and drip. Give a change to have it dry (or drench) mid-shot. */
  wet?: number | { from: number; to: number; at: number; dur?: number };
  /** Everyone off the ground is in a river: the strength of the water carrying them, 0..1. */
  current?: number;
  card?: TitleCard & { variant: 'series' | 'act' | 'end' };
}

export interface Scene {
  id: string;
  title: Bilingual;
  /** Title card shown before the scene. */
  card?: TitleCard;
  backdrop: BackdropSpec;
  ambience: AmbienceId;
  ambient?: Ambient[];
  light?: Lighting;
  rays?: RaySpec;
  grade?: Grade;
  /** Music for the scene. Omitted: chosen from the place and the mood. */
  score?: ThemeId | null;
  beats: Beat[];
}

export interface Episode {
  id: string;
  number: number;
  title: Bilingual;
  synopsis: Bilingual;
  scenes: Scene[];
  endCard: TitleCard;
}

export interface EpisodeSlot { number: number; title?: Bilingual; episode?: Episode }
export interface Arc {
  id: string; number: number; title?: Bilingual; episodes: EpisodeSlot[];
  /** The living picture behind the menu while this arc's tab is open. */
  backdrop: BackdropSpec;
  ambient?: Ambient[];
}
