Now we begin the final season, **ARC 4: "MGA UGAT NG BAKUNAWA" (Episodes 19–24)** inside our "CROWN OF THE SHATTERED FIRMAMENT" React/TypeScript anime engine. Add an Arc 4 tab to the Episode Selector. Keep our deterministic `PrecisionBeat` Motion DSL, exact `JointPose` presets, fixed anatomical scars, and `VoiceEngine` (`lineId`, `vaDirection`, `acousticEnv`, Studio Mode) 100% intact. STRICT ANTI-COMPRESSION RULE: every numbered combat move (`M01`, `M02`...) MUST be compiled as its own discrete animated beat—ZERO merging or skipping.

=== NEW ARTICULATED CHARACTER RIGS (FULL HIERARCHICAL SKELETONS) ===
1. **DATU LAKAN (20M — Earth Kingdom Heir of Lupa-Bato):** Broad, powerhouse 8-head martial frame, bronze-tan skin with geometric ochre tectonic war-paint on cheeks and shoulders, short dark hair bound in a woven stone-bead headband, heavy sleeveless terracotta-and-basalt mantle, wielding twin massive **Obsidian Tectonic Cestus Gauntlets**.
2. **DIWATA HIRAYA (19F — Guardian of Gubat-Diwa):** Lithe, agile 7.5-head frame, long dark-emerald-tinted braided hair woven with glowing golden firefly-blossoms, amber-green eyes, layered pre-colonial leaf-weave armor over forest silk, wielding a **Living Vine-Spear** that sprouts razor thorns on demand.
3. **CORRUPTED PRINCE DAYAW (Arc 4 Boss Variant):** Our existing Dayaw rig now wearing a jagged glowing **False Prismatic Solar Circlet** gifted by the Architect—eyes flaring unstable white-crimson, flames burning dangerously hot and ragged.
4. **PRISM-REAPER VANGUARD (Architect's Assassin Rig):** Sleek 7.5-head faceless mirror-chrome sentinel draped in floating crystal cape-shards wielding twin **Refraction Scythes** that bend and reflect elemental beams.

=== NEW ANGLE-MATCHED MAGICAL LOCATIONS (ARC 4, BATCH 1) ===
1. `lupa_bato_canyon_terraces`: Colossal red-ochre stone rice-terrace fortress carved into towering vertical canyon cliffs, massive carved megalithic Earth-Gates, swirling canyon dust, burning Imperial siege smoke (`wide_establishing`, `low_angle_hero`, `macro_footwork`, `clash_lock_closeup`, `dutch_combat`, `z_depth_rush`).
2. `gubat_diwa_canopy`: Gargantuan bioluminescent rainforest where ancient trees rise 500 feet into mist; glowing turquoise moss bridges, drifting golden pollen-spores, multi-level branch-to-branch combat depth (`wide_establishing`, `worm_eye_cathedral`, `whip_pan_dash`, `high_angle_overlook`, `dutch_combat`).

=== EPISODE 19: "ANG BUNDOK NG LUPA-BATO" (Tight Arrival + 24-Move Canyon Siege Fight) ===
- **Act 1 (The Siege of Earth — 6 tight beats):** The stolen skiff races south over the red terraces of `lupa_bato_canyon_terraces`—already engulfed in crimson fire! Prince Dayaw, misled by the Architect's whispering False Solar Circlet into believing Earth is harboring traitors, leads a rogue strike force supported by monstrous **Tectonic Siege-Hounds** right at the Earth Vault gates where Datu Lakan stands battered alone. Tala vaults off the skiff ahead of everyone to confront her own brother!
- **Act 2 — LONG FIGHT #1: TALA, KAELEN & DATU LAKAN VS. CORRUPTED DAYAW & SIEGE-HOUNDS (EXACT 24 NUMBERED MOVES — DO NOT SHORTEN):**
  * **Phase 1 — Sibling Clash of Flames (M01–M08):**
    - `M01` (`AIR_VAULT` -> `low_angle_hero`): Tala lands between Lakan and Dayaw, twin sun-chakrams spinning (`persistGroundMark: "scorch"`).
    - `M02` (`over_shoulder_right`, sharp Tagalog beat): Dayaw sneers under his pulsing False Circlet—*"Traydor ng Bahay-Solis! Tabi sa landas ng tunay na tagapagmana!"*
    - `M03` (`DASH_LUNGE`, `whip_pan_dash`): Dayaw explodes forward in jagged white-crimson flames swinging a broad royal fire-greatsword.
    - `M04` (`clash_lock_closeup`, `hitStopMs: 90`): Tala crosses both sun-chakrams (`CLASH_BRACE`)—Dayaw's artificially boosted flame burns so violently it singes her sleeves (`SKID_RECOIL`).
    - `M05` (`z_depth_rush`): Two armored Tectonic Siege-Hounds burst out of the canyon rock straight at Datu Lakan and Kaelen!
    - `M06` (`macro_footwork` -> `COIL_WINDUP`): Datu Lakan plants both boots deep into red sandstone (`pelvisOffsetY: +26`), slamming his twin Obsidian Cestus Gauntlets into the ground!
    - `M07` (`dutch_combat`, `hitStopMs: 95`, `persistGroundMark: "crater"`): A jagged wedge of solid basalt erupts upward like a ramp, flipping Hound-1 upside down mid-leap!
    - `M08` (`AIR_VAULT` -> `SLASH_EXTEND`, `hitStopMs: 90`): Kaelen sprints up Lakan's stone ramp (`DASH_LUNGE`) and drives a downward *Lamig-Salag* obsidian frost-cleave straight through Hound-1's stone collar!
  * **Phase 2 — Shattering the False Crown (M09–M17):**
    - `M09` (`whip_pan_dash`): Dayaw unleashes a sweeping 180° wall of roaring crimson-white fire forcing Tala backward toward the canyon drop (`SKID_RECOIL`).
    - `M10` (`dutch_combat`): Hound-2 lunges at Kaelen's blind side—Soren drops from the skiff rope above (`AIR_VAULT`), whipping his chain around Hound-2's jaws and slamming it into Lakan's waiting tectonic uppercut (`hitStopMs: 95`)!
    - `M11` (`DASH_LUNGE`): Kaelen sprints to flank Dayaw alongside Tala (`GUARD_LOW`).
    - `M12` (`z_depth_rush`): Dayaw roars, swinging a blinding overhead solar-arc straight down at Kaelen's skull!
    - `M13` (`clash_lock_closeup`, `hitStopMs: 95`): Kaelen catches the fire-greatsword on *Baga-Talim*'s hollow core (`CLASH_BRACE`)—siphoning the unstable prismatic heat off Dayaw's blade in spiraling ribbons of frost and gold sparks!
    - `M14` (`extreme_closeup`, Kaelen shouting): *"Tala! Ang korona sa noo niya—hindi apoy ng Apoy-Bayan iyan, gawa iyan ng Arkitekto!"*
    - `M15` (`macro_footwork`): Tala pivots cleanly off Kaelen's braced shoulder (`AIR_VAULT`), spiraling straight over Dayaw's locked sword!
    - `M16` (`manga_eye_cutin`): Tala's fierce, tear-glinting ruby eyes locked onto Dayaw's crazed golden-red eyes.
    - `M17` (`SLASH_EXTEND`, `hitStopMs: 115`, B&W invert frame): **CROWN SHATTER!** Tala whips both sun-chakrams in a razor scissor-arc that clips the False Prismatic Circlet cleanly off Dayaw's forehead without spilling his blood—exploding the false artifact into violet glass dust!
  * **Phase 3 — Too Late for the Earth Vault (M18–M24):**
    - `M18` (`KNEEL_BROKEN`): Freed from the circlet's mental haze, Dayaw drops to his knees clutching his skull in horror as his unstable flames vanish.
    - `M19` (`worm_eye_cathedral`): Behind them, the towering megalithic Earth-Vault doors silently turn into glowing golden dust—not smashed by force, but dissolved from within!
    - `M20` (`wide_establishing`): Hovering in the dark breach stands the shadowed silhouette of **The Undying Architect**, holding the pulsing ochre **Earth Veritas Shard** effortlessly in one hand!
    - `M21` (`DASH_LUNGE`): Datu Lakan roars and launches a furious tectonic boulder-barrage straight at the Architect!
    - `M22` (`dutch_combat`, `hitStopMs: 90`): Without moving a foot, the Architect raises two fingers—the boulders freeze mid-air and reverse direction, forcing Kaelen and Lakan to brace (`CLASH_BRACE`) as the canyon wall collapses behind them!
    - `M23` (`low_angle_hero`): The Architect vanishes upward in a beam of prismatic light toward the eastern jungle canopy (*"Dalawa na lang ang kulang..."*).
    - `M24` (`over_shoulder_left`, sharp emotional beat): Tala grips her shaken brother Dayaw's shoulder—ordering him to fly back to Apoy-Bayan and rally Emperor Magiting's true armada, while Datu Lakan joins Kaelen's squad racing east to `Gubat-Diwa`.

=== EPISODE 20: "ANG GUBAT NA SUMISIGAW" (Living Jungle + 26-Move Vertical Canopy Fight) ===
- **Act 1 (Into the Glowing Canopy — 6 tight beats):** Arriving at the towering bioluminescent trees of `gubat_diwa_canopy` where the forest itself is trembling—roots pulsing black-gold as the Architect's vanguard hunts **Diwata Hiraya** across the 500-foot branches. Zephyr spots mirrored flashes zipping between massive boughs: the **Prism-Reaper Vanguard** has Hiraya cornered on a suspended moss-bridge!
- **Act 2 — LONG FIGHT #2: ZEPHYR, MAYARI, SOREN & HIRAYA VS. PRISM-REAPER VANGUARD (EXACT 26 NUMBERED MOVES — DO NOT SHORTEN):**
  * **Phase 1 — The Mirror Trap (M01–M09):**
    - `M01` (`high_angle_overlook`): Three mirrored **Prism-Reapers** drop vertically through glowing canopy mist like falling shards of glass (`AIR_VAULT`).
    - `M02` (`whip_pan_dash`): Hiraya spins her Living Vine-Spear (`GUARD_LOW`), whipping thorny emerald vines across the moss-bridge to block Reaper-1's dual Refraction Scythes (`hitStopMs: 80`).
    - `M03` (`z_depth_rush`): Reaper-2 blurs horizontally across a tree trunk (`DASH_LUNGE`), slicing clean through Hiraya's vines in a flash of chrome sparks.
    - `M04` (`whip_pan_dash`): Zephyr drops from a high bough loosing a swirling Gale-piercer arrow straight at Reaper-2's back!
    - `M05` (`clash_lock_closeup`, `hitStopMs: 90`): Reaper-2 turns its mirror-cape—INSTANTLY REFRACTING Zephyr's wind-arrow right back at him at double speed!
    - `M06` (`AIR_VAULT` dodge): Zephyr twists mid-air (`torsoDeg: -42`), his brass goggles grazed as the reflected arrow splits a giant branch behind him!
    - `M07` (`low_angle_hero`): Mayari sweeps a razor Tide-Mirror water-crescent across the bridge—Reaper-3 catches it on its twin scythes and blasts the water straight back as scalding prismatic steam!
    - `M08` (`SKID_RECOIL`): Mayari and Hiraya slide backward onto the edge of the 500-foot drop.
    - `M09` (`extreme_closeup`, Soren reading the enemy): *"Sinasalamin nila ang daloy ng prana! Walang mahika—pisikal na bakal at ugat ang babasag sa salamin!"*
  * **Phase 2 — Vertical 3D Canopy Warfare (M10–M18):**
    - `M10` (`macro_footwork`): Soren kicks straight off a giant branch (`DASH_LUNGE`), diving vertically downward through three layers of canopy vines without a shred of magic!
    - `M11` (`dutch_combat`, `hitStopMs: 95`): Soren's raw `Bakal-Patay` gauntlet punches dead-center into Reaper-1's chrome chestplate—NO magic to refract, shattering the mirror-plate in jagged spiderweb cracks!
    - `M12` (`whip_pan_dash`): Reaper-2 & 3 scissor-dive vertically down the giant tree trunk (`z_depth_rush`) to cut Soren's chain.
    - `M13` (`AIR_VAULT`): Hiraya leaps off the bridge, driving her Living Vine-Spear into the massive bark to sprout an instant 30-foot spiral of thick iron-hard living roots trapping Reaper-2's ankles!
    - `M14` (`COIL_WINDUP` -> `SLASH_EXTEND`): Zephyr switches to raw bone-tipped arrows with ZERO wind-prana—firing a rapid 3-shot physical ricochet off three tree trunks (`hitStopMs: 80` per crack) shattering Reaper-2's visor!
    - `M15` (`clash_lock_closeup`): Reaper-3 vaults free (`AIR_VAULT`) swinging both scythes straight at Mayari's throat (`CLASH_BRACE` against Hiraya's spear shaft).
    - `M16` (`macro_footwork`): Mayari doesn't fire magic at Reaper-3—instead she coats the mossy tree bark *under* Reaper-3's boots in frictionless thin ice!
    - `M17` (`dutch_combat`): Reaper-3's right boot slips violently (`torsoDeg: -38`), ruining its mirror-cape angle!
    - `M18` (`whip_pan_dash`, `hitStopMs: 95`): Soren swings down on a thorny vine like a pendulum, looping his heavy `Bakal-Patay` chain around Reaper-3's neck and slamming it into Reaper-1 mid-air!
  * **Phase 3 — Shattering the Prism (M19–M26):**
    - `M19` (`wide_establishing`): All three cracked Reapers regroup in mid-air, linking their mirror-capes into a blinding triangular prism cannon aimed straight at the World-Tree Sanctum below!
    - `M20` (`low_angle_hero`): From the upper canopy steps Kaelen (`AIR_VAULT`) alongside Datu Lakan—Kaelen unsheathing *Baga-Talim* with Lira's silver resonance humming softly on the edge.
    - `M21` (`COIL_WINDUP`): Datu Lakan plants himself on a massive horizontal branch and catches Kaelen's boot in both tectonic gauntlets—acting as a human catapult!
    - `M22` (`manga_eye_cutin`): Four-way diagonal cut-in: Soren, Hiraya, Zephyr, and Kaelen launching straight down like a black-gold meteor!
    - `M23` (`z_depth_rush`): Hiraya's vines bind the Reapers' outer triangle for one heartbeat; Zephyr shoots a physical bone arrow straight through the center prism gap to crack its alignment (`hitStopMs: 85`)!
    - `M24` (`SLASH_EXTEND`, `hitStopMs: 120`, full B&W invert frame): **ECLIPSE SHATTER!** Kaelen plunges straight through the triangular formation—*Baga-Talim* absorbing the entire mirror-beam into pitch-black silence and shattering all three chrome Reapers into harmless falling silver rain!
    - `M25` (`AIR_VAULT` landing): Kaelen, Soren, Zephyr, Mayari, Lakan, and Hiraya land together around the glowing trunk of the World-Tree (`medium_two_shot`).
    - `M26` (`worm_eye_cathedral`, cliffhanger): Inside the hollow emerald heart of the World-Tree, the **Nature Veritas Shard** suddenly hums in sync with Lira's chest and Kaelen's sword—projecting the forgotten face of the Undying Architect 400 years ago!

Output complete, runnable TypeScript/React code for Episodes 19–20 cleanly wired into Arc 4 with full `VoiceEngine` support.