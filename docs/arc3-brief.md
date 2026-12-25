We are upgrading our animation precision AND starting **ARC 3: "ANG KUTA NG PUTING KALISKIS" (Episodes 13–18)** inside our "CROWN OF THE SHATTERED FIRMAMENT" React/TypeScript anime engine. Add an Arc 3 tab to the Episode Selector. Keep our existing `VoiceEngine` (`lineId`, `vaDirection`, `acousticEnv`, Studio Mode), anatomical scars, and Arc 1–2 episodes intact.

=== ENGINE UPGRADE: DETERMINISTIC PRECISION MOTION & COMBAT DSL ===
Previous movement animations felt too soft and fights felt too short because keyframes were too vague. Refactor our animation controller to execute a strict, machine-precise `PrecisionBeat` schema on every frame at 60fps:

```ts
interface JointPose {
  pelvisOffsetY: number; // px (+down crouch, -up jump)
  torsoDeg: number;      // forward/back spine lean (-45 to +50)
  headDeg: number;       // chin tuck / look up
  lShoulderDeg: number;  lElbowDeg: number;
  rShoulderDeg: number;  rElbowDeg: number;
  lHipDeg: number;       lKneeDeg: number;
  rHipDeg: number;       rKneeDeg: number;
  weaponDeg: number;     // local wrist rotation
}

interface PrecisionStrike {
  anticipationMs: number; // ALWAYS 100-150ms (snap coil)
  smearMs: number;        // ALWAYS 55-85ms (high-speed arc)
  hitStopMs: number;      // ALWAYS 75-120ms (0 velocity freeze + B&W invert frame)
  followThroughMs: number;// ALWAYS 220-360ms (overshoot + exponential settle)
  smearArc: { startDeg: number; endDeg: number; radiusPx: number; coreColor: string; edgeColor: string };
  cameraKick: { ampPx: number; vectorDeg: number; decayMs: number };
  persistGroundMark?: "crater" | "scorch" | "frost_crack" | "sliced_stone" | "chain_shards";
}

---

````

---

### Arc 3 — Batch 2 Prompt (Episodes 15 & 16 — Prison Break + Boss Fight Part 1)

Paste this **after** Batch 1 finishes. This batch delivers **54+ explicit choreographed combat beats** across the Blood-Loom rescue and Part 1 of the brutal reckoning with High-Inquisitor Vane.

```text
Now let's build **ARC 3, BATCH 2 OF 3 (Episodes 15 & 16)** using our deterministic `PrecisionBeat` Motion DSL, exact `JointPose` presets, `PrecisionStrike` 4-beat pipeline, and `VoiceEngine`. Follow the STRICT ANTI-COMPRESSION RULE: every numbered combat move (`M01`, `M02`...) MUST be its own discrete beat—zero merging or skipping.

=== NEW CHARACTER RIG & MAGICAL LOCATIONS (BATCH 2) ===
1. **HIGH-INQUISITOR VANE (Arc 3 Evolved Boss Rig):** Towering 8.5-head skeletal silhouette. His previously severed right arm is now fully regrown into a horrifying **Choir-Grafted Sovereign Arm**—alabaster-silver dragon scales laced with glowing silver veins stolen from Lira and dark purple Soul-Grafting sutures. Left hand grips a reforged **Twin-Headed `Bakal-Patay` Execution Glaive**.
2. `silver_blood_loom_chamber`: Circular gothic glass-and-silver ritual vault; rotating rings of pale crystal lenses suspending an unconscious Lira at center while thin luminous silver threads siphon her Spirit-Choir aura into floor conduits (`worm_eye_cathedral`, `low_angle_hero`, `dutch_combat`, `clash_lock_closeup`).
3. `spire_glacier_causeway`: Open-air jagged ice-and-obsidian bridge hundreds of feet above the frozen fortress under violet lightning and horizontal blizzard snow (`wide_establishing`, `macro_footwork`, `whip_pan_dash`, `z_depth_rush`, `manga_eye_cutin`, `dutch_combat`).

=== EPISODE 15: "ANG TINIG SA LOOB NG KULUNGAN" (Rescue + 22-Move Chamber Fight) ===
- **Act 1 (Emotional Breach — 6 tight beats):** Kaelen and Soren kick open the iron doors of `silver_blood_loom_chamber`. Seeing Lira suspended inside spinning silver prisms, Kaelen freezes—a brief Memory Erosion echo reminds us he still cannot recall her laugh. Suddenly, Lira's eyes flutter open through the crystal glass and she whispers softly: *"K-Kuya Kaelen...?"* Hearing her real voice breaks the cold numbness in Kaelen's chest. Six elite **Null-Iron Executioners** drop from the ceiling rafters while the Blood-Loom's automated silver defense-chains lash outward!
- **Act 2 — LONG MAIN FIGHT #2: KAELEN & SOREN VS. BLOOD-LOOM EXECUTIONERS (EXACT 22 NUMBERED MOVES — DO NOT SHORTEN):**
  * `M01` (`high_angle_overlook`): Six Executioners drop in a hexagonal ring with heavy curved `Bakal-Patay` cleavers; Blood-Loom defense-chains whip across the floor.
  * `M02` (`DASH_LUNGE`): Kaelen sprints straight at the center crystal; Executioner-1 intercepts with an overhead guillotine chop.
  * `M03` (`clash_lock_closeup`, `hitStopMs: 85`): Kaelen catches the cleaver on *Baga-Talim*'s spine (`CLASH_BRACE`), pivoting low to drive his left leather pauldron into Executioner-1's ribs (`SKID_RECOIL`).
  * `M04` (`whip_pan_dash`): Executioner-2 & 3 scissor-charge Kaelen from behind; Soren slides underneath (`pelvisOffsetY: +32`, `torsoDeg: -38`), sweeping both their ankles out with a low spinning kick!
  * `M05` (`dutch_combat`, `hitStopMs: 80`): Before Executioner-2 hits the floor, Soren slams a heavy Null-Iron gauntlet uppercut into his iron visor, launching him into a crystal conduit pillar.
  * `M06` (`z_depth_rush`): Three automated Blood-Loom crystal lenses fire crackling silver drain-beams straight at Kaelen and Soren.
  * `M07` (`macro_footwork`): Kaelen stomps, raising *Baga-Talim* flat—the hollow core drinks the beam's heat/light into whistling frost-mist (`persistGroundMark: "frost_crack"`).
  * `M08` (`AIR_VAULT`): Executioner-4 leaps off the spinning prism ring swinging a hooked polearm downward at Kaelen's skull.
  * `M09` (`over_shoulder_left`, `hitStopMs: 90`): Soren whips his chain overhead, snagging Executioner-4's polearm mid-air and yanking him sideways straight into Executioner-5!
  * `M10` (`COIL_WINDUP` -> `SLASH_EXTEND`, `hitStopMs: 95`): Kaelen steps through the opening with a 190° horizontal obsidian-frost smear that shatters both Executioners' `Bakal-Patay` weapons simultaneously!
  * `M11` (`dutch_combat`): The wounded Blood-Loom overloads—its central crystal ring speeds up, tightening silver cuffs around Lira's wrists (`extreme_closeup` Lira gasping).
  * `M12` (`DASH_LUNGE`): Executioner-6 tackles Soren from the flank, pinning Soren's back against a draining silver conduit (`CLASH_BRACE`).
  * `M13` (`extreme_closeup`, Tagalog beat): Soren's eyes lock on Kaelen—*"Huwag mo akong pansinin—putulin mo ang kristal ni Lira!"*
  * `M14` (`whip_pan_dash`): Soren headbutts Executioner-6's iron helmet (`hitStopMs: 80`), wraps his chain twice around the guard's neck, and hurls him through the rotating outer glass gear!
  * `M15` (`AIR_VAULT`): Using the collapsing outer gear as a springboard, Kaelen vaults 20 feet straight toward the suspended central prism (`z_depth_rush`).
  * `M16` (`dutch_combat`): Two ceiling defense-chains snap at Kaelen's legs mid-air—Soren throws his detached left gauntlet like a hammer, knocking both chains off-course in mid-air sparks (`hitStopMs: 75`)!
  * `M17` (`COIL_WINDUP` mid-air): Kaelen reverses grip on *Baga-Talim*, aligning Daki's royal ring pommel and the frost-charged edge straight at the prism's central locking rune.
  * `M18` (`manga_eye_cutin`): Kaelen's amber-gold eyes blazing with quiet fury; Lira's hazel eyes opening wide in hope.
  * `M19` (`SLASH_EXTEND`, `hitStopMs: 115`, B&W invert frame): **PRISM SHATTER!** *Baga-Talim* cleaves straight through the Blood-Loom's locking core—exploding the rotating rings into a thousand glittering shards of silver glass!
  * `M20` (`AIR_VAULT` catch): Kaelen catches the falling Lira cleanly against his chest (`pelvisOffsetY: +20` cushioned roll on landing), wrapping his cloak around her shoulders.
  * `M21` (`medium_two_shot`, breathing emotional beat): Lira touches Kaelen's inked linen forearm wraps with trembling fingers—*"Bumalik ka nga, Kuya..."*
  * `M22` (`low_angle_hero`, cliffhanger): The far exit archway onto the blizzard causeway explodes inward in a shockwave of silver-and-purple lightning—High-Inquisitor Vane steps into the breach, flexing his newly regrown glowing Silver Choir-Drake arm.

=== EPISODE 16: "ANG HALIMAW NA MAY PAKPAK NA PILAK" (BOSS FIGHT PART 1 — 32 MOVES) ===
- **Act 1 (Face-Off on the Glacier Causeway — 5 tight beats):** Stepping out onto `spire_glacier_causeway` amid horizontal blizzard winds, Vane mocks Soren's treason and raises his gleaming Silver Choir-Grafted right arm—showing how Lira's stolen resonance now bends both `Bakal-Patay` and monster-flesh to his will. Kaelen pushes Lira behind an ice buttress; Kaelen and Soren take parallel low stances (`GUARD_LOW`).
- **Act 2 — LONG MAIN BOSS FIGHT PART 1: KAELEN & SOREN VS. HIGH-INQUISITOR VANE (EXACT 32 NUMBERED MOVES — DO NOT SHORTEN):**
  * **Phase 1 — Overwhelming Speed & Choir-Grafted Power (M01–M11):**
    - `M01` (`wide_establishing`): Lightning splits the sky; Vane vanishes from standing in a single blurred bound (`DASH_LUNGE`, 5 silver-purple afterimages).
    - `M02` (`z_depth_rush`): Vane's twin-headed `Bakal-Patay` glaive sweeps horizontally across Kaelen's throat at impossible speed!
    - `M03` (`macro_footwork` -> `CLASH_BRACE`, `hitStopMs: 90`): Kaelen ducks 15° and catches the glaive shaft—the shockwave blows snow 40 feet off the bridge (`persistGroundMark: "crater"`).
    - `M04` (`whip_pan_dash`): Soren sprints up Vane's left blind side, whipping his chain around the glaive's rear blade to lock Vane's leverage.
    - `M05` (`dutch_combat`, `hitStopMs: 95`): Vane doesn't flinch—he twists his mutated Silver Choir-Drake right arm backward and catches Soren's whipping chain barehanded, sending a reverse shockwave down the iron links that blasts Soren's ribs (`SKID_RECOIL`)!
    - `M06` (`COIL_WINDUP` -> `SLASH_EXTEND`): Kaelen spins off the clash, unleashing a tight upward diagonal cleave aimed straight at Vane's neck.
    - `M07` (`clash_lock_closeup`, `hitStopMs: 90`): Vane's silver-scaled forearm blocks *Baga-Talim*'s razor edge directly—sparks of black frost and silver light screaming off his scales!
    - `M08` (`extreme_closeup`, Vane sneering): *"Ang talim mo ay lumalamon ng init, panday—ngunit ang bisig ko ay gawa sa awit ng sarili mong kapatid!"*
    - `M09` (`z_depth_rush`, `hitStopMs: 100`): Vane fires a point-blank concussive blast of corrupted silver Choir-sound from his mutated palm straight into Kaelen's chest!
    - `M10` (`SKID_RECOIL`, `persistGroundMark: "sliced_stone"`): Kaelen rockets 30 feet backward across the frozen viaduct, digging *Baga-Talim* deep into obsidian to stop himself from sliding off the cliff.
    - `M11` (`low_angle_hero`): Vane spins the twin-headed glaive overhead in a blazing figure-eight, shattering ice pillars along the causeway.
  * **Phase 2 — Brothers Reunited in Sync (M12–M22):**
    - `M12` (`medium_two_shot`, tight dialogue): Bleeding from the lip, Soren steps beside Kaelen—*"Tulad noong bata tayo sa palihan, Kaelen—ikaw ang martilyo, ako ang sipit!"*
    - `M13` (`manga_eye_cutin`): Twin blazing eyes—childhood bond restored.
    - `M14` (`whip_pan_dash`): Simultaneous dual-flank sprint (`DASH_LUNGE`)—Soren low left, Kaelen high right off a broken pillar (`AIR_VAULT`).
    - `M15` (`dutch_combat`): Vane swings the glaive low to bisect Soren—Soren drops flat on his spine, sliding underneath the whirling steel while kicking snow into Vane's yellow eyes!
    - `M16` (`clash_lock_closeup`, `hitStopMs: 90`): Kaelen drops from above slamming *Baga-Talim* down onto Vane's glaive guard (`CLASH_BRACE`), pinning the polearm downward.
    - `M17` (`macro_footwork`): Soren springs straight up from his slide, snapping his `Bakal-Patay` chain around Vane's right wrist and planting both boots against a cracked stone rail to pull!
    - `M18` (`dutch_combat`): For two brutal seconds, Kaelen pins the left weapon while Soren locks the mutated right arm—trying to force an opening for *Lamig-Salag*.
    - `M19` (`SLASH_EXTEND`, `hitStopMs: 95`): Kaelen slides *Baga-Talim* down Vane's glaive shaft, driving a vicious pommel strike (Daki's golden ring flashing!) straight into Vane's sternum—cracking Vane's white chestplate!
    - `M20` (`SKID_RECOIL`): Vane staggers back two paces, coughing dark violet blood—his eyes erupting with unhinged fury!
    - `M21` (`worm_eye_cathedral`): Vane slams his mutated Choir-Drake palm flat onto the bridge—corrupted silver-purple veins spiderweb outward across 50 feet of ice (`persistGroundMark: "crater"`).
    - `M22` (`wide_establishing`, `hitStopMs: 105`): **CATACLYSMIC CHOIR-ROAR!** A jagged ring of erupted obsidian spikes explodes upward across the causeway, hurling Kaelen sideways and severing Soren's anchor chain in mid-air!
  * **Phase 3 — Soren's Redemption (M23–M32):**
    - `M23` (`high_angle_overlook`): Through blinding snow, Vane sees Lira exposed near the shattered ice buttress—and locks his yellow eyes onto her.
    - `M24` (`z_depth_rush`): Vane vaults past the stunned Kaelen (`AIR_VAULT`), hurtling like a silver-armored meteor straight at Lira with his twin-headed glaive leveled for a clean sweep!
    - `M25` (`extreme_closeup`): Kaelen scrambling up (`KNEEL_BROKEN` -> `DASH_LUNGE`), too far away by ten feet—*"LIRAAAA!!"*
    - `M26` (`whip_pan_dash`): From the opposite side of the broken bridge, **Inquisitor Soren** dives across the lethal line at 100% reckless speed—dropping his guard completely to throw himself directly in front of Lira!
    - `M27` (`manga_eye_cutin`): Soren's calm, finally peaceful gray eyes flashing back to ten years ago—when young Kaelen took a burning beam on his arm to save him.
    - `M28` (`dutch_combat`, `hitStopMs: 120`, full B&W ink Impact Frame): **DEVASTATING CLEAVE!** Vane's `Bakal-Patay` glaive slashes deep diagonally across Soren's white trench coat and chest—a crimson arc spraying across the falling snow as Soren grabs the glaive shaft with both bare hands so the blade stops two inches from Lira's face!
    - `M29` (`clash_lock_closeup`): Soren smiles faintly through bloodied lips directly into Vane's shocked eyes—*"Hindi na... ako... aso mo, Vane..."*
    - `M30` (`SKID_RECOIL`): Vane rips his glaive free, kicking Soren back into Lira's arms as Soren drops to one knee (`KNEEL_BROKEN`), crimson staining the snow around him.
    - `M31` (`low_angle_hero`): Kaelen slides to a halt between Vane and his bleeding brother, knuckles cracking around *Baga-Talim*'s hilt, the circular Eclipse Brand burning white-hot straight through his inked linen wraps!
    - `M32` (`extreme_closeup`, Arc Cliffhanger): Lira presses her trembling hands against Kaelen's shaking back as pure, uncorrupted silver light rises around them both—*"Huwag mong hayaang lamunin ng dilim ang alaala mo, Kuya... ako ang magiging alaala mo ngayon!"*

Output complete, zero-placeholder TypeScript/React code for Episodes 15–16 with full `lineId`, poetic Tagalog, English subtitles, `vaDirection`, and `acousticEnv`.
````

---

Now let's complete **ARC 3, BATCH 3 OF 3 (Episodes 17 & 18)** to deliver the ultimate climax of "ANG KUTA NG PUTING KALISKIS". Keep our deterministic `PrecisionBeat` Motion DSL, exact `JointPose` presets, `PrecisionStrike` 4-beat pipeline, anatomical scars, and `VoiceEngine` intact. STRICT ANTI-COMPRESSION RULE: every numbered combat move (`M01`–`M38`) MUST be compiled as its own discrete animated beat—ZERO merging or skipping!

=== NEW VFX & FINISHER MECHANICS (BATCH 3) ===
1. **Panday-Eklipse (*Eclipse Forging*) Blade Evolution:** When Lira anchors her silver Spirit-Choir harmony into Kaelen's Soul-Cradle, *Baga-Talim*'s hollow obsidian core fills with swirling liquid black-gold starlight rimmed in protective silver flame—canceling memory erosion while amplifying kinetic absorption & zero-gravity cleaves.
2. **Blizzard-Split Shockwave:** Whenever `Panday-Eklipse` swings at full torque, Canvas snow particles within 220px freeze motionless for 90ms before blasting outward radially along the slash vector.
3. **Glacier Core Collapse & Dawn Campfire Locations:**
   - `glacier_collapse_inferno`: The viaduct cracking apart over molten volcanic vents beneath the melting glacier, lit by black-gold Eclipse rings, crimson fire, and violet storm lightning.
   - `northern_pine_campfire`: Quiet, warm amber campfire in a snowy mountain hollow beneath starry pre-dawn skies (`medium_two_shot`, `over_shoulder_left`/`right`, `extreme_closeup`).

=== EPISODE 17: "HULING NINGAS NG KARIMLAN" (SERIES-LONGEST BOSS CLIMAX — 38 NUMBERED MOVES) ===
- **Act 1 (The Choir-Eclipse Pact — 4 tight beats):** Behind Kaelen, Lira presses both hands flat against his back, channeling her pure Spirit-Choir song directly into Kaelen's roaring Eclipse Shard—for the first time, the shattering-glass memory void STOPS, replaced by warm silver light holding Daki's face and his mother's melody intact! *Baga-Talim* rings like a cathedral bell, igniting into **Panday-Eklipse**!
- **Act 2 — ULTIMATE BOSS FIGHT PART 2: PANDAY-EKLIPSE KAELEN & ALLIES VS. HIGH-INQUISITOR VANE (EXACT 38 NUMBERED MOVES — DO NOT SHORTEN):**
  * **Phase 1 — Eclipse Reversal (M01–M12):**
    - `M01` (`worm_eye_cathedral`): Blizzard snow across the entire glacier freezes dead in mid-air as a 60-foot black-gold-and-silver halo expands behind Kaelen.
    - `M02` (`macro_footwork`): Kaelen pivots into Daki's heavy master-blacksmith stance (`GUARD_LOW`); the obsidian bridge cracks cleanly under his boots (`persistGroundMark: "frost_crack"`).
    - `M03` (`DASH_LUNGE`, `whip_pan_dash`): Kaelen vanishes in a streak of 5 black-gold afterimages—crossing 40 feet in `120ms`!
    - `M04` (`z_depth_rush`): Vane barely swings his twin-headed `Bakal-Patay` glaive up in panic (`CLASH_BRACE`).
    - `M05` (`clash_lock_closeup`, `hitStopMs: 105`, B&W invert frame): **BLIZZARD-SPLIT COLLISION!** *Panday-Eklipse* slams into the glaive—not just blocking it, but draining all momentum out of Vane's swing and hurling the 8.5-foot titan skidding 25 feet backward (`SKID_RECOIL`)!
    - `M06` (`dutch_combat`): Enraged, Vane roars and tears off his remaining chestplate—dark purple Soul-Grafting veins erupt across his torso as his silver Choir-Drake arm swells even larger, sprouting jagged silver-obsidian wing-spines!
    - `M07` (`z_depth_rush`): Vane unleashes a blinding 3-hit glaive-and-claw blitz—horizontal cleave left!
    - `M08` (`macro_footwork` -> `COIL_WINDUP`, 160ms): Kaelen ducks cleanly under the steel (`pelvisOffsetY: +32`), snow whipped off his hair streak.
    - `M09` (`clash_lock_closeup`, `hitStopMs: 85`): Vane follows immediately with a crushing downward beast-claw slam—Kaelen catches it on the flat of *Baga-Talim*, absorbing the kinetic shock into his glowing hollow core!
    - `M10` (`dutch_combat`, `hitStopMs: 90`): Vane's third strike—a spinning back-kick into Kaelen's ribs—clips Kaelen's left pauldron, launching him sideways (`SKID_RECOIL`).
    - `M11` (`AIR_VAULT`): Mid-air, Kaelen flips his body weight cleanly, planting one boot against a jagged falling ice spire to launch straight back at Vane!
    - `M12` (`SLASH_EXTEND`, `hitStopMs: 95`): Kaelen releases the stored kinetic energy from M09 in a whistling 210° diagonal Eclipse crescent that slices a deep glowing gash straight across Vane's silver-scaled shoulder!
  * **Phase 2 — Reinforcements & Five-Hero Relentless Pressure (M13–M26):**
    - `M13` (`wide_establishing`): Behind Vane, the bridge gates blow open in crimson fire and glacial water—**Tala, Mayari, and Zephyr** arrive battered from defeating the Twins!
    - `M14` (`whip_pan_dash`): Without slowing down, Zephyr fires a rapid 4-arrow Gale volley pinning Vane's left flank (`hitStopMs: 75`).
    - `M15` (`dutch_combat`): Vane swats the arrows aside with his glaive—only for Tala to burst out from behind the arrow-smoke (`DASH_LUNGE`), spinning twin blazing sun-chakrams directly into Vane's cracked ribs!
    - `M16` (`clash_lock_closeup`, `hitStopMs: 85`): Vane's `Bakal-Patay` polearm extinguishes Tala's outer flame, but Tala kicks off the shaft (`AIR_VAULT`) leaving scorching kinetic sparks across his visor.
    - `M17` (`low_angle_hero`): Mayari sweeps both sleeves upward—a towering 30-foot Tide-Mirror wave of crushed glacier ice slams straight down onto Vane's head!
    - `M18` (`wide_establishing`, `hitStopMs: 100`): Vane erupts out of the ice wave in a screaming sphere of corrupted silver Choir-lightning, cracking the center span of the viaduct (`persistGroundMark: "crater"`)!
    - `M19` (`z_depth_rush`): Vane lunges straight through the rubble at Mayari—raising his monstrous Choir-Drake claw to crush her.
    - `M20` (`whip_pan_dash`, `hitStopMs: 85`): A frayed silver chain shoots across the screen from the snow—wounded **Soren** (propped on one knee by Lira) whips his last unbroken chain-length around Vane's ankle, tripping the titan half a stride!
    - `M21` (`macro_footwork`): That half-second is all Kaelen needs—his boots explode off cracked obsidian (`DASH_LUNGE`, 5 afterimages).
    - `M22` (`COIL_WINDUP` -> `SLASH_EXTEND`, `hitStopMs: 95`): Kaelen slams an upward sweeping slash straight into Vane's mutated wrist, snapping the Choir-Drake claw skyward and saving Mayari!
    - `M23` (`dutch_combat`): Vane counter-swings his twin-headed glaive in a brutal 360° cyclone—forcing Kaelen, Tala, and Mayari into frantic split-second blocks (`CLASH_BRACE`, triple spark fountains!).
    - `M24` (`SKID_RECOIL`): The shockwave tears the outer stone railing off the bridge; Zephyr catches Mayari mid-fall with a Gale updraft (`AIR_VAULT`).
    - `M25` (`extreme_closeup`, Kaelen's blacksmith vision): Time slows to `0.2x`—Kaelen's amber-gold eyes scan Vane's roaring Choir-Grafted arm and reforged glaive, spotting the exact glowing seam where Vane's stolen silver veins clash against his dark purple beast-blood and `Bakal-Patay` steel!
    - `M26` (`extreme_closeup`, Tagalog callout): Kaelen remembers Daki's Lesson One from Episode 1—*"Sa bawat bakal at kasinungalingan... may isang tuldok kung saan nagtatagpo ang init at ang rupok!"*
  * **Phase 3 — The Anvil of the Sixth Eclipse (M27–M38):**
    - `M27` (`manga_eye_cutin`): Rapid 5-strip vertical anime cut-in: Kaelen, Lira, Tala, Mayari, Zephyr (plus Soren tightening the ankle chain!).
    - `M28` (`whip_pan_dash`): Tala unleashes her highest-heat crimson Pyre-Weaving beam directly onto Vane's glaive and mutated shoulder—superheating the pale metal white-hot!
    - `M29` (`dutch_combat`): Mayari immediately wraps Vane's white-hot arm in a roaring spiral of sub-zero glacial water—thermal stress making Vane's scales and glaive groan and fracture (`persistGroundMark: "frost_crack"`)!
    - `M30` (`low_angle_hero`): Vane screams, charging all his remaining corrupted Choir-blood into one apocalyptic downward glaive-and-claw execution slam aimed straight at Kaelen!
    - `M31` (`AIR_VAULT`): Zephyr fires three concentric teal Gale-rings straight in front of Kaelen, creating a blinding wind-tunnel runway directly into Vane's attack!
    - `M32` (`DASH_LUNGE`, `z_depth_rush`): Kaelen sprints straight *through* the wind-rings at supersonic anime speed—6 stacked black-gold-and-silver afterimages trailing behind him, Daki's royal ring gleaming on *Baga-Talim*'s hilt!
    - `M33` (`extreme_closeup`, 280ms): Brief translucent ghost-overlay behind Kaelen's shoulders: **Old Forge-Master Daki** smiling with both hands guiding Kaelen's grip on the sword hilt!
    - `M34` (`COIL_WINDUP`, 130ms): Kaelen drops into the exact anvil-strike pivot from Episode 1—knees coiled, torso twisted, *Panday-Eklipse* blazing pitch-black with a razor-white silver edge!
    - `M35` (`SLASH_EXTEND`, `hitStopMs: 125`, FULL-SCREEN B&W INVERTED SAKUGA IMPACT FRAME): **PANDAY-EKLIPSE: HATINGGABI NG PALIHAN!** Kaelen's single pinpoint upward-to-diagonal cleave hits the exact thermal-rupture seam—SHATTERING Vane's twin-headed `Bakal-Patay` glaive into 30 glowing shards AND severing Vane's corrupted Silver Choir-Grafted arm cleanly at the elbow in a blinding cross of black-gold starlight!
    - `M36` (`wide_establishing`, 450ms): The delayed kinetic shockwave blasts the storm clouds open in a perfect circular eye of clear starry sky overhead!
    - `M37` (`KNEEL_BROKEN`): High-Inquisitor Vane crashes onto his knees amid shattered pale steel—stripped of his weapon, his monstrous arm, and his fanatic authority—before the collapsing viaduct behind him swallows the fortress's blood-alchemy spire in roaring glacial steam.
    - `M38` (`medium_two_shot`, quiet release): Kaelen exhales a single white breath; the black-gold aura dissolves cleanly back into *Baga-Talim*—and he catches his balance without a single drop of blood from his nose.

=== EPISODE 18: "ANG AKLAT NA BINURA NG LANGIT" (Sharp, Resonant Arc 3 Finale — ~20 tight beats) ===
- **Act 1 (The Fortress Falls & The Obsidian Ledger — 9 tight beats):** Escaping the collapsing Blood-Spire aboard the stolen skiff as the Pale Scale's blood-alchemy tower crumbles into the frozen canyon. Soren pulls a fireproof **Obsidian Ledger** from Vane's shattered vault before they lift off—its pages revealing the chilling truth: **The Undying Architect** was never loyal to Alapaap or the Pale Scale; the Architect is already marching on the **Earth Kingdom (Lupa-Bato)** and **Nature Kingdom (Gubat-Diwa)** to claim the remaining Veritas Shards and crack the ancient **Bakunawa** prison beneath the continent!
- **Act 2 (Dawn Campfire — 11 warm, unhurried emotional beats in `northern_pine_campfire`):**
  * Tala and Mayari tend Soren's deep diagonal chest wound—Soren accepts his status as a permanent exile from the Order, quietly handing Kaelen back the broken chain link he kept since Arc 1.
  * Zephyr grins while carving fresh arrows, swearing his bow to the six-person rebellion—*"Limang kaharian ang kalaban natin? Sakto, hindi na nakakabagot!"*
  * Final intimate quiet scene (`over_shoulder_left` -> `extreme_closeup`): Sitting beside the crackling fire, Kaelen slowly unwraps the inked memory-note linen from his left forearm. Lira gently re-ties her faded green ribbon around her own hair, leans her head against Kaelen's shoulder, and begins humming a brand-new, warm lullaby—so even if old echoes faded, they will forge new memories the darkness can never take.
  * Final Cutaway (`worm_eye_cathedral`, ominous 3-second stinger): Beneath the deep southern jungles and earth canyons of Kalayaan, a colossal obsidian serpent eye (**The Bakunawa**) opens a hairline slit inside the cracked planet core as the Undying Architect's prismatic eyes smile from above.
  * End Title Card: **"WAKAS NG IKATLONG YUGTO: ANG KUTA NG PUTING KALISKIS — ITUTULOY SA IKAAPAT NA YUGTO: MGA UGAT NG BAKUNAWA."**

Output complete, runnable TypeScript/React code for Episodes 17–18 cleanly integrated into the Arc 3 Episode Selector with full `VoiceEngine` support.