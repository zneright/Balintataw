# Crown of the Shattered Firmament

An animated motion-comic player. The scenery, character rigs, effects and ambience are generated in code. The voices are made on this computer with an AI voice model and ship as ordinary sound files.

```
npm install
npm run dev      # http://localhost:5188
npm run build    # typecheck and production build
```

## Structure

```
src/types/episode.ts          the episode data schema
src/data/index.ts             arcs and episode slots (the selector reads this)
src/data/characters.ts        names, subtitle colours, artwork overrides
src/data/shots.ts             reusable cameras, staging, actor()
src/data/plan.ts              scenePlan: where everyone stands in a scene, and shots worked out from it
src/data/moves.ts             shorthand for numbered fight moves
src/data/combat.ts            older fight builder (duels, locks, stand-offs), eye cut-ins
src/data/arc1/                Episodes 1 to 6
src/data/arc2/                Episodes 7 to 12
src/data/arc3/                Episodes 13 to 18
src/data/arc1,2/kit.ts        each arc's costumes, colours and shared effects
src/data/arc*/fights/         the big fights
src/engine/                   story clock, camera maths, scenery, effects, audio
  PrecisionMotion.ts          stances, blow timing, impact freezes, camera kick
  PrecisionFight.ts           numbers the moves and checks that none is missing
  HighFantasyRenderer.ts      light thrown by spells, god rays, grading
  MagicCircleRenderer.ts      the kingdoms' mandalas
  CameraStage.ts              lenses, perspective, lasting battle damage
  *Places.ts                  scenery: stage (Arc 1), sky, court, under (Arcs 2 and 3), dawn, myth (Karimlan and the throne), north (Episodes 13 and 14)
  Score.ts                    original music, one theme per mood, carried across cuts
  PaintedLight.ts             turns the drawn scenery into brush strokes (WebGL); the characters stay clean
  footing.ts                  contact and thrown shadows under every foot
  continuity.ts               what one shot hands to the next: joins, poses, lines, music
  VoiceEngine.ts              voice playback, reverb, loudness for lip-sync
src/physics/                  legs, foot-lock, jumps, weapon weight, chains, rigging, beasts
src/rigs/                     character designs, faces, poses, scars, weapons
src/components/               player, stage, close-up inserts, controls, home
public/audio/                 Tagalog voices; public/audio/en holds the English ones
tools/voices.py               makes the voices
tools/moods.py                what each line feels like
tools/continuity.mjs          lists floating feet, swapped sides, jumps and vanishing props
docs/                         the story briefs the episodes were built from
```

## Voices

Every line is spoken in Tagalog and in English. Press V, or use the "Boses" control, to switch. Subtitles have their own switch (L).

Every line has a `lineId` such as `a1e1_s02_kaelen_01` (made for arc 1, episode 1, scene 2). Ids never change, so a line that has moved to another episode keeps its old number and its voice. The player looks for `voiceUrl` on the line, then `public/audio/<lineId>.mp3` (`public/audio/en/<lineId>.mp3` in English), then `.wav`. With none, the subtitle carries the line and the mouth moves softly.

While a voice plays, music and ambience drop to a third, the mouth and speech glow follow its loudness, and the shot waits until the line is finished. `acousticEnv` (`forge`, `cavern`, `open_sky`, `whisper_mind`) adds the reverb, so voice files should be dry.

### Making voices

The voices come from [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) (Apache 2.0, commercial use allowed), running on this computer. It needs an NVIDIA card with 4 GB. The model and the character voices live in `~/crown-voices`; set `CROWN_VOICES` to keep them elsewhere.

```
~/crown-voices/venv/Scripts/python tools/voices.py lines           # new and changed lines only
~/crown-voices/venv/Scripts/python tools/voices.py lines <lineId>  # redo one line
~/crown-voices/venv/Scripts/python tools/voices.py lines a3        # one arc
~/crown-voices/venv/Scripts/python tools/voices.py check           # what is missing or out of date
```

- Change a line's Tagalog text or `vaDirection` and run `lines`: only that line is made again.
- A line listed in `tools/moods.py` is acted in that mood: the character first records a sample of the mood, the line follows that sample, and the take that carries the most of the feeling is kept. Furious lines are louder, tender ones softer. Lines without a mood follow the calm audition.
- To recast a character, edit their entry in `CAST`, delete their file in `~/crown-voices/cast`, then run `cast` and `lines`.
- A human recording saved under the same name replaces a made one.

## Fights

### Numbered moves

Every numbered move of the choreography is one shot. This is the way to write new fights:

```ts
const moves = precisionFight('Ascent', { whole: true });
export const ascent = moves([
  move('dutch_combat', 1350, { x: 620, view: 0, y: 420, zoom: 1.08 },          // lens, length, framing
    [act(water(1300), 'DASH_LUNGE', [0, null, 640, 190], [200, 'crossB', null, 80])],  // [when, stance, x, how long]
    [hit(245, [500, 440], 180, { stop: 90, blade: 'mayari.tip', mark: 'crater' })],
    { locationId: 'bakunawa_living_spine' }),
]);
moves.atLeast(38);   // the page reports a fight with fewer moves than its brief
```

- Stances: `GUARD_LOW`, `COIL_WINDUP`, `DASH_LUNGE`, `SLASH_EXTEND`, `CLASH_BRACE`, `AIR_VAULT`, `SKID_RECOIL`, `KNEEL_BROKEN`, or any pose in `rigs/poses.ts`.
- `hit` brings the smear along the blade's real path, the impact freeze (kept between 75 and 125 ms), the ink frame, the camera kick and the mark on the ground.
- `echoes(member, 5, -110)` adds afterimages, `rush` adds speed lines, and `gravity: 0.25` on a beat is slow motion.
- Keep standing heads in the frame: the letterbox shows 343 / zoom above and below the camera's `y`. A standing adult's head is near y 215.

### Duels

Fight shots carry `combat: true`: they last 0.8 to 1.8 seconds and move on by themselves, in Step mode too. A line in a fight still holds its shot.

```ts
const f = duel({ who: 'kaelen', props: ['baga'], trail: 'frost' }, { who: 'soren', props: ['chains'], trail: 'chain' });
f.exchange({ x: [560, 1080], dur: 1500, blows: [
  { at: 360, by: 'R', how: 'heavy', swing: 'high' },
  { at: 820, by: 'L', how: 'parry', swing: 'cross' },
] })
```

Each blow brings its own poses, weapon trail, sparks, sound, hit-stop and shake. `shake` takes `light`, `heavy` or `cataclysm`; trails take `fire`, `frost`, `chain`, `solar` and the other styles in `TrailStyle`. "Reduce flashes" turns off the black-and-white impact frames.

One heavy blow outside a duel is a `strike`: 140 ms of wind-up with a glint and a push-in, the painted smear, a black-and-white ink frame with hit-stop, then follow-through, camera kick and shards.

```ts
const hit = strike({ at: 420, where: [858, 392], angle: -6, weight: 'final', style: 'frost', pivot: [668, 420],
  poses: { coil: 'coil_anticipation', land: 'strikeAcross', settle: 'slash_followthrough' },
  scar: [{ type: 'shards', at: [900, 60], from: [858, 392], count: 20 }] });
// cast: keys: hit.keys   cues: ...hit.cues
```

`scar` on any cue leaves a `crater`, `scorch`, `frost` or `shards` on the floor until the scene ends. `kick: { angle, power }` throws the camera one way and `punch: { by, dur }` pushes it in.

## Scenes that hold together

`scenePlan` gives everyone one spot on the floor, once per scene. A shot then says only the lens, the direction, who it is about and how close:

```ts
const home = scenePlan({ kaelen: [980, 40], daki: [330, 200] });     // [across, away from the lens]
home.shot('medium_two_shot', 18, ['kaelen', 'daki'], 'waist', {      // face, bust, waist, full, wide
  kaelen: { looks: 'daki' },
  daki: { looks: 'kaelen', keys: [{ at: 0, to: [560, 60], dur: 2100, move: 'walk' }] },
}, { duration: 6200, join: 'dissolve', line: say(...) })
```

- `join`: `cut`, `match`, `dissolve`, `through` (something dark passes the lens) or `black`. Scenes open from black by themselves.
- Someone seen in two shots in a row starts the second in the pose they ended the first. `carry: false` turns that off.
- `over: 1500` on a line lets its last 1.5 seconds play over the next shot, when that shot has no line.
- `score` on a scene or a shot picks the music; `null` is silence.
- Feet are put on the floor automatically. Use `stands: false` for people on ledges or behind furniture.
- Run `node tools/continuity.mjs a1e1` after changing a scene.

## Places and camera angles

Each beat names its place and its lens. `staged('black_cinder_forge', [...beats])` fills in the place, and `lens` gives the angle with its framing:

```ts
{ ...lens('low_angle_hero', 800, { y: 372, zoom: 1.26 }), cast: [actor('tala', 800, { pose: 'idle_breathe' })] }
```

- Places are listed under `LocationId` in `src/types/episode.ts`. The same set is redrawn in perspective for every angle.
- Story angles: `wide_establishing`, `medium_two_shot`, `low_angle_hero`, `high_angle_overlook`, `over_shoulder_left`, `over_shoulder_right`, `split_level_vertical`, `worm_eye_cathedral`, `extreme_closeup`.
- Fight angles: `macro_footwork`, `whip_pan_dash`, `clash_lock_closeup`, `z_depth_rush`, `manga_eye_cutin`, `dutch_combat`.
- `view` turns the lens to face another side of the place, in degrees: `...lens('over_shoulder_left', 900, { view: 55 })`. Forge: 0 the doors, 50 the furnace, 90 the bellows wall, 180 the round window, -90 the altar and shell screens. Cliff: 0 the drop, 90 and -90 along the road, 180 the town. Plaza: 0 the gate, 180 the forge steps. The actors stay where you put them. Shots of an open door need a `view` near 0.
- `sweep: [from, to]` carries the lens around the actors while the shot runs. Whoever swings nearer grows, so leave headroom.
- Fire, frost and wind in the fights are drawn as okir scrolls (`okir` in `src/engine/paint.ts`), in the tones listed under `WOODBLOCK` in `src/engine/Fx.ts`.
- The scenery is drawn at a lower resolution when the computer falls behind, and sharpens again when it catches up.
- `deep(angle, scale)` stands someone further back, `shoulder(who, side)` makes the blurred near shoulder, and `level('rafters' | 'floor' | 'cellar')` places someone in the cut-open house.

## Movement

Change `x` or `scale` on a key and the legs carry it: planted feet, steps, and dust on a skid. `move` picks `walk`, `dash`, `skid`, `hop` or `glide`; `leap: 190` makes a jump of that height. Heavy weapons lag behind the arm and overshoot. Light ones follow it closely.

## Memory erosion

`erosion: 450` on a cue drains the colour and muffles the sound for 450 ms. In Arc 2, `glitch(at)` from `src/data/arc2/kit.ts` adds that cue with drifting ash, and `lostMemory({ ... })` builds the whole shot: a warm memory frame that burns away.

## Adding an episode

1. Create its data file, for example `2. Import it in `src/data/index.ts` and set `episode` on its slot. A new entry in `ARCS` becomes a new tab on the menu.

An episode is a list of scenes, and a scene is a list of beats (shots). One beat:

```ts
{
  camera: medium(800),                       // or { from, to, dur, ease }
  cast: [actor('kaelen', 800, {
    pose: 'hammerUp', expression: 'angry', turn: 0.4, props: ['hammer'],
    keys: [{ at: 900, pose: 'hammerDown', dur: 130 }],
  })],
  line: say('a1e1_s02_kaelen_01', 'kaelen', 'forge', 'Low and level.', 'Tagalog', 'English'),
  cues: [blow(1030, 'kaelen.tip')],          // spark, hit-stop, invert frame, shake, sound
}
```

- Leave out `duration` and it is worked out from the length of the subtitle.
- Effects can follow a performer: `'alab.tip'`, `'daki.head'`, `.hand`, `.handB`, `.chest`, `.feet`.
- Rigs are never mirrored, so scars and streaks stay on the correct side. Use `turn` (-1 to 1) to face someone.

New characters go in `CharacterId`, `rigs/designs.tsx` and `data/characters.ts`; new places in `BackdropId` and `engine/places.ts`; new close-ups in `InsertId` and `components/Arc2Inserts.tsx`. TypeScript lists anything missing.

## Using your own artwork

Put files in `public/art/`.

- Character everywhere: `imageUrl: '/art/kaelen.png'` in `data/characters.ts` (full body, transparent, feet at the bottom edge).
- Character in one shot: `imageUrl` on that cast member.
- Backdrop: `imageUrl` on a scene's or beat's `backdrop`.

Artwork keeps camera, breathing, lighting and effects. It has no joints, so poses and expressions need one image per shot.

## Controls

Space or click: play/pause in Cinema mode, next beat in Step mode. Arrows: previous/next beat. M: sound. L: subtitle language. V: voice language. F: strike during the forging shot. Esc: back to episodes.

## Bodies and phones

- Arms and legs are single outlines worked out each frame from the joints (`src/rigs/anatomy.ts`); a `Limb` in a design only gives their width and colour.
- `cross`, `heels` and `knee` in a pose fold the legs on the floor. Heavy weapons are held in both hands (`TWO_HANDED` in `src/rigs/Rig.tsx`). Hands are `rest`, `open` or `fist`, chosen by pose.
- On a phone held upright the player turns itself sideways (`.player` in `src/index.css`). Where the browser allows it, "Watch" also goes full screen and locks to landscape (`src/screen.ts`).

## How shots are linked

Every shot has a `transitionIn`, a `spatialAnchor` and a `cameraMove`. State them on the beat, or leave them out and `CinematographyEngine.ts` reads them from the staging.

| `transitionIn` | What happens | Also set |
|---|---|---|
| `continuous_pan` | The lens travels on to the new picture past a post | `panTo`: 1 right, -1 left |
| `action_match` | A straight cut on a movement that carries on | |
| `visual_match_cut` | The light of the old picture becomes the light of the new one | `echo`: where, and its colour |
| `j_cut` | The next shot is heard before it is seen | `early` for sounds, `lead` on the line for a voice |
| `l_cut` | A voice finishes over the next face | `over` on the line before |
| `rack_focus` | Sharpness moves from one person to another, or to the `'place'` | `focus` |

`node tools/continuity.mjs a1e1 --links` prints the link, anchor and camera move of every shot.
