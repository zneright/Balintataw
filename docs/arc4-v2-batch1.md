<pasted_content id="7ac1">
We are launching a MASSIVE, UNRUSHED, HIGH-FANTASY OVERHAUL of **ARC 4: "MGA UGAT NG BAKUNAWA" (expanded to 10 full episodes: Episodes 19–28 across 5 batches)** inside our "CROWN OF THE SHATTERED FIRMAMENT" React/TypeScript anime engine. Keep our existing `ArticulatedBodyPhysicsEngine`, deterministic `PrecisionBeat` Motion DSL, fixed anatomical scars, `CameraStage`, and `VoiceEngine` (`lineId`, `vaDirection`, `acousticEnv`, Studio Mode) 100% intact.

=== UPGRADE 1: TRUE HIGH-FANTASY VISUAL & LIGHTING ENGINE (`HighFantasyRenderer`) ===
Make the entire visuals feel unmistakably like lush, breathtaking EPIC HIGH FANTASY (pre-colonial Southeast Asian mythology meets Ufotable / Black Clover):
1. **Volumetric God Rays & Additive Bloom Canvas Layer:**
   - Render a dedicated top lighting canvas using `ctx.globalCompositeOperation = 'lighter'` for real radiant bloom around every spell, enchanted blade, shard, and sky-rift.
   - Add animated sweeping **Volumetric God Rays** (sunbeams, emerald canopy shafts, blood-eclipse aurora beams) with drifting illuminated dust/pollen motes (`depthZ` parallax across 3 speeds).
2. **Rotating *Okir* Celestial Spell Mandalas (`MagicCircleRenderer`):**
   - Whenever any character channels mid-to-high magic, render multi-layered rotating geometric spell arrays behind their hands/feet featuring intricate pre-colonial *okir* filigree curves, six-pointed solar/eclipse rings, and pulsing rune glyphs colored to their kingdom (Crimson Gold = Fire, Moon Indigo = Water, Storm Teal = Wind, Terracotta Amber = Earth, Bioluminescent Emerald = Nature, Midnight Gold-Silver = Eclipse/Choir).
3. **Dynamic Elemental Rim-Lighting on Articulated Bodies:**
   - Pass `activeLightColor` and `lightAngleDeg` from the current scene/spell into every character rig so every arm, torso, cloak, and hair polygon receives a crisp, luminous specular rim-highlight matching the active magic on screen.
4. **Enchanted Weapon & Aura Upgrades:**
   - *Baga-Talim* constantly trails whisper-thin frost crystals and dark-gold starlight motes; Tala's chakrams orbit floating ember rings; Mayari's sleeves shimmer with water caustics; Lakan's gauntlets glow with molten tectonic veins; Hiraya's spear blooms glowing emerald firefly petals.

=== STRICT ANTI-RUSH & ANTI-COMPRESSION RULES ===
- Do NOT rush confrontations! Give ideological clashes, betrayals, and royal debates 12–18 rich cinematic beats with camera cuts (`over_shoulder_left`/`right`, `extreme_closeup`, `low_angle_hero`), breathing pauses, and layered emotional Tagalog dialogue before swords clash.
- NEVER merge or skip any numbered combat move (`M01`, `M02`, ...). Every numbered move MUST compile as its own discrete `PrecisionBeat` with explicit `JointPose`, `PrecisionStrike`, `hitStopMs`, and `cameraKick`.

=== NEW ARTICULATED CHARACTER RIGS (BATCH 1) ===
1. **DATU LAKAN (20M — Earth Heir of Lupa-Bato):** Towering 8-head powerhouse build, bronze-tan skin with luminous ochre tectonic war-paint, woven stone-bead headband, sleeveless terracotta-and-basalt ceremonial armor with *okir* gold trim, twin massive **Obsidian Tectonic Cestus Gauntlets**.
2. **CORRUPTED PRINCE DAYAW (Arc 4 Boss Rig):** Existing Dayaw rig crowned with a floating, jagged **False Prismatic Solar Circlet** radiating unstable violet-white halos, eyes burning crazed crimson-gold, wielding a colossal radiant **Solar Greatsword**.
3. **TECTONIC SIEGE-HOUNDS (3 Armored Earth-Beasts):** Articulated quadruped magma-and-obsidian hounds plated in Architect prism-shards.
4. **THE UNDYING ARCHITECT (Floating High-Fantasy Silhouette):** Draped in levitating tattered gold-and-ash astral robes, orbiting golden astrolabe rings behind their back, face veiled in deep shadow save two luminous prismatic eyes.

=== NEW HIGH-FANTASY LOCATIONS (BATCH 1) ===
1. `lupa_bato_golden_terraces`: Breathtaking vertical sky-canyon carved into cascading ochre-and-gold stone terraces, giant hanging crystal aqueducts pouring sunlit waterfalls into abyssal mist, towering megalithic Earth-Vault Gate inlaid with glowing amber *okir* runes, drifting golden canyon dust and rising crimson siege smoke (`wide_establishing`, `high_angle_overlook`, `low_angle_hero`, `over_shoulder_left`/`right`, `dutch_combat`, `z_depth_rush`, `worm_eye_cathedral`).

=== EPISODE 19: "ANG SUGAT NG LUPA-BATO" (Unhurried Worldbuilding & Sibling Confrontation — ~30 beats) ===
- **Act 1 (The Grand Terraces of Earth — 10 atmospheric beats):** Sweeping `wide_establishing` arrival over `lupa_bato_golden_terraces` bathed in golden god rays—shattered by rising columns of crimson fire! The stolen Pale Scale skiff dives through waterfall mist toward the smoking megalithic Earth-Vault Gate where a battered Datu Lakan stands alone over fallen Earth warriors.
- **Act 2 (The Sibling Confrontation — 16 unhurried dramatic beats):** Tala leaps down ahead of everyone (`AIR_VAULT` -> `low_angle_hero`) to stand squarely between Datu Lakan and her older brother, **Corrupted Prince Dayaw**. Do NOT jump straight into fighting—play out the heartbreaking ideological clash across alternating `over_shoulder` and `extreme_closeup` shots:
  * Dayaw accuses Tala of siding with the cursed Sixth Bloodline and a traitorous Pale Scale dog (Soren), revealing how the Architect's whispers fed his deepest fear—that Emperor Magiting secretly favored Tala over him.
  * Tala tries desperately to reach her brother beneath the glowing False Solar Circlet, exposing the truth about the Architect manipulating both Apoy-Bayan and the Pale Scale.
  * Kaelen steps beside Tala and Lakan (`GUARD_LOW`); Dayaw's False Circlet flares with violent prismatic static, drowning out Tala's voice—*"Kung apoy ang wawasak sa nakaraan, susunugin ko ang buong bundok na ito!"*
- **Act 3 (Siege Eruption Cliffhanger — 4 beats):** Dayaw slams his Solar Greatsword into the terrace; an *okir* crimson-violet magic mandala explodes across the cliffside as three armored Tectonic Siege-Hounds erupt straight out of the golden bedrock!

=== EPISODE 20: "ANG KORONA NG HUWAD NA ARAW" (32-Move Siege Battle + First Architect Confrontation) ===
- **Act 1 — LONG MAIN FIGHT #1: TALA, KAELEN, SOREN & DATU LAKAN VS. CORRUPTED DAYAW & SIEGE-HOUNDS (EXACT 32 NUMBERED MOVES — DO NOT SHORTEN):**
  * **Phase 1 — Overwhelming False-Sun Onslaught (M01–M10):**
    - `M01` (`wide_establishing`): Dayaw ignites a blazing 50-foot crimson-violet solar aura; golden god rays warp into distorted violet heat-haze.
    - `M02` (`DASH_LUNGE`, `whip_pan_dash`): Dayaw blurs across the terrace swinging a colossal horizontal wave of white-crimson flame straight at Tala!
    - `M03` (`clash_lock_closeup`, `hitStopMs: 90`): Tala crosses both sun-chakrams (`CLASH_BRACE`)—her *okir* Fire mandala shatters against Dayaw's boosted blade, launching her skidding 20 feet (`SKID_RECOIL`, `persistGroundMark: "scorch"`).
    - `M04` (`z_depth_rush`): All three armored Tectonic Siege-Hounds lunge simultaneously through falling waterfall mist toward Kaelen, Soren, and Lakan!
    - `M05` (`macro_footwork` -> `COIL_WINDUP`): Datu Lakan stomps hard—a giant amber **Earth Mandala** blooms under his boots as twin slabs of glowing basalt erupt upward (`persistGroundMark: "crater"`)!
    - `M06` (`dutch_combat`, `hitStopMs: 95`): Lakan slams both Obsidian Cestus Gauntlets into Hound-1's jaw mid-air, blasting magma sparks across the canyon!
    - `M07` (`whip_pan_dash`): Hound-2 pounces at Lira & Mayari's flank near the skiff—Soren blurs in (`DASH_LUNGE`), wrapping his Verlet `Bakal-Patay` chain twice around Hound-2's hind leg and slamming it into a stone aqueduct pillar (`hitStopMs: 85`)!
    - `M08` (`AIR_VAULT`): Hound-3 leaps high off the cliffside diving straight at Kaelen (`z_depth_rush`).
    - `M09` (`COIL_WINDUP` -> `SLASH_EXTEND`, `hitStopMs: 95`): Kaelen sprints up Lakan's raised basalt ramp and drives a whistling downward *Lamig-Salag* frost-cleave straight through Hound-3's prismatic neck-collar, shattering it into dark ice!
    - `M10` (`low_angle_hero`): Dayaw rises 15 feet aloft on twin jets of ragged crimson fire, forming a swirling miniature sun (*Huwad na Tanghaling-Tapat*) overhead!
  * **Phase 2 — Brothers & Sisters Clashing Through Flame (M11–M22):**
    - `M11` (`worm_eye_cathedral`): Dayaw hurls the roaring white-crimson fire sphere downward—vaporizing a waterfall aqueduct in a blinding steam-and-bloom shockwave (`hitStopMs: 100`)!
    - `M12` (`CLASH_BRACE`): Datu Lakan throws up a massive curved obsidian dome shielding Tala, Kaelen, and Soren—his arms trembling as glowing cracks race across the stone!
    - `M13` (`whip_pan_dash`): Bursting straight out of the crumbling dome's smoke (`DASH_LUNGE`, 4 afterimages), Kaelen sprints directly into Dayaw's blinding flame corridor!
    - `M14` (`dutch_combat`, `hitStopMs: 85`): Dayaw swings low; Kaelen vaults cleanly over the greatsword (`AIR_VAULT`) while Soren whips a silver chain from below to snag Dayaw's armored ankle!
    - `M15` (`clash_lock_closeup`, `hitStopMs: 90`): Dayaw violently burns through Soren's grip with an explosive flame burst, sending Soren rolling across cracked terraces (`SKID_RECOIL`).
    - `M16` (`z_depth_rush`): Dayaw locks onto Kaelen mid-descent, driving a devastating overhead solar guillotine chop!
    - `M17` (`macro_footwork` -> `CLASH_BRACE`, `hitStopMs: 100`): Kaelen lands grounded and catches the Solar Greatsword flush along *Baga-Talim*'s hollow obsidian core—visibly siphoning ragged violet-crimson fire into spiraling frost crystals!
    - `M18` (`extreme_closeup`, Kaelen locking eyes with Tala): *"Tala! Hindi apoy ng Apoy-Bayan ang bumubulag sa kanya—ang korona sa noo niya ang sumisipsip ng kanyang isip!"*
    - `M19` (`DASH_LUNGE`): Tala ignites pure, uncorrupted golden-crimson fire—her *okir* mandala spinning cleanly—and sprints straight up Kaelen's crouched back as a launchpad (`AIR_VAULT`)!
    - `M20` (`dutch_combat`): Dayaw tries to wrench his greatsword free to block Tala, but Kaelen freezes the blade-lock solid with *Lamig-Salag* for one critical heartbeat!
    - `M21` (`manga_eye_cutin`): Tear-lit ruby eyes of a younger sister locked onto the tormented golden-red eyes of her brother!
    - `M22` (`SLASH_EXTEND`, `hitStopMs: 120`, FULL B&W -> GOLD INVERT IMPACT FRAME): **FALSE CROWN SHATTER!** Tala spins mid-air, scissoring both sun-chakrams cleanly across Dayaw's brow—slicing the False Prismatic Circlet in half without drawing a drop of his blood and exploding the Architect's curse into drifting violet glass shards!
  * **Phase 3 — The Unreachable God at the Earth Vault (M23–M32):**
    - `M23` (`KNEEL_BROKEN`): Freed from the curse, Dayaw collapses to his knees gasping in horror as his ragged violet flames extinguish completely; Tala catches him by the shoulders.
    - `M24` (`worm_eye_cathedral`, eerie silence): Every waterfall and flame on the terrace suddenly turns dead silent—the massive 60-foot megalithic Earth-Vault Doors behind Lakan dissolve silently into floating streams of golden dust!
    - `M25` (`wide_establishing`): Descending effortlessly out of the radiant breach with rotating golden astrolabe rings behind their back stands **The Undying Architect**, cradling the pulsing ochre **Earth Veritas Shard** in one pale gloved palm!
    - `M26` (`extreme_closeup`, unhurried chilling confrontation — 3 voice-acted beats): The Architect addresses Kaelen, Tala, and Lakan with eerie, courteous calm—revealing they never needed Dayaw to win, only to keep the Earth Heir busy outside the Vault while they unlocked the seal from within.
    - `M27` (`DASH_LUNGE`): Roaring in grief for his kingdom's relic, Datu Lakan launches a colossal twin-gauntlet tectonic mountain-breaker straight at the Architect!
    - `M28` (`dutch_combat`, `hitStopMs: 95`): Without lowering their other arm, the Architect lifts two fingers—a rotating hexagonal **Prism Mandala** freezes Lakan's flying boulders mid-air and fires them straight back at double velocity!
    - `M29` (`whip_pan_dash`): Kaelen (`DASH_LUNGE`) and Soren leap in front of Lakan—Kaelen cleaving the lead boulder in half while Lakan braces against the shockwave (`CLASH_BRACE`, `persistGroundMark: "crater"`)!
    - `M30` (`z_depth_rush`): Kaelen sprints straight through the falling stone dust swinging *Baga-Talim* full-torque at the Architect's shadowed throat!
    - `M31` (`clash_lock_closeup`, `hitStopMs: 105`): *Baga-Talim* stops dead an inch from the Architect's cloak against an invisible refractive air-wall—the Architect gently taps the flat of Kaelen's blade with one finger, blasting Kaelen skidding 30 feet backward (`SKID_RECOIL`)!
    - `M32` (`worm_eye_cathedral`, Episode Cliffhanger): Rising into a blinding rainbow column of volumetric god rays toward the eastern jungles (*"Isa na lang ang natitirang haligi sa lupa, anak ng Karimlan..."*), the Architect vanishes—while a tearful, humbled Dayaw swears to fly back to Apoy-Bayan and unite their father's true Sky-Armada as Lakan joins Kaelen's squad racing east to **Gubat-Diwa**.

Output complete, runnable TypeScript/React code for `HighFantasyRenderer` and Episodes 19–20 cleanly wired into Arc 4.
