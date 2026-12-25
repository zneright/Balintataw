We are building **ARC 3, BATCH 1 OF 3 — Episodes 13 & 14** of "ANG KUTA NG PUTING KALISKIS" inside our "CROWN OF THE SHATTERED FIRMAMENT" React/TypeScript anime engine. Ensure the Arc 3 tab is active in the Episode Selector, and keep our existing `HighFantasyRenderer` (volumetric god rays, additive spell bloom, rotating *okir* magic mandalas, dynamic elemental rim-lighting), `ArticulatedBodyPhysicsEngine`, `CameraStage`, fixed anatomical scars, and `VoiceEngine` (`lineId`, `vaDirection`, `acousticEnv`, Studio Mode) 100% intact.

=== DETERMINISTIC PRECISION MOTION & COMBAT DSL ===
Every combat beat MUST compile cleanly using our 60fps `PrecisionBeat` schema (`JointPose` degree presets + `PrecisionStrike` 4-beat pipeline):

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
  anticipationMs: number; // 100-150ms snap coil
  smearMs: number;        // 55-85ms high-speed arc
  hitStopMs: number;      // 75-120ms 0-velocity freeze + B&W invert frame
  followThroughMs: number;// 220-360ms overshoot + exponential settle
  smearArc: { startDeg: number; endDeg: number; radiusPx: number; coreColor: string; edgeColor: string };
  cameraKick: { ampPx: number; vectorDeg: number; decayMs: number };
  persistGroundMark?: "crater" | "scorch" | "frost_crack" | "sliced_stone" | "chain_shards";
}
````

USE THESE 8 EXACT ANATOMICAL POSE PRESETS (custom overshoot cubic-bezier `0.16, 1, 0.3, 1` — NEVER linear):

* `GUARD_LOW`: `{ pelvisOffsetY: +18, torsoDeg: +22, headDeg: -14, lShoulderDeg: -35, lElbowDeg: -65, rShoulderDeg: +40, rElbowDeg: -95, lHipDeg: -38, lKneeDeg: +58, rHipDeg: +26, rKneeDeg: +42, weaponDeg: -20 }`
* `COIL_WINDUP`: `{ pelvisOffsetY: +28, torsoDeg: -24, headDeg: +18, lShoulderDeg: -75, lElbowDeg: -45, rShoulderDeg: -120, rElbowDeg: -50, lHipDeg: -45, lKneeDeg: +72, rHipDeg: +35, rKneeDeg: +55, weaponDeg: -75 }`
* `DASH_LUNGE`: `{ pelvisOffsetY: +22, torsoDeg: +46, headDeg: -32, lShoulderDeg: +65, lElbowDeg: -25, rShoulderDeg: -80, rElbowDeg: -40, lHipDeg: -58, lKneeDeg: +68, rHipDeg: +52, rKneeDeg: +18, weaponDeg: +15 }` (spawn 3–5 fading motion afterimages)
* `SLASH_EXTEND`: `{ pelvisOffsetY: +14, torsoDeg: +38, headDeg: -22, lShoulderDeg: -60, lElbowDeg: -20, rShoulderDeg: +110, rElbowDeg: -10, lHipDeg: -48, lKneeDeg: +52, rHipDeg: +44, rKneeDeg: +28, weaponDeg: +65 }`
* `CLASH_BRACE`: `{ pelvisOffsetY: +24, torsoDeg: -10, headDeg: +8, lShoulderDeg: +72, lElbowDeg: -48, rShoulderDeg: +82, rElbowDeg: -36, lHipDeg: -42, lKneeDeg: +64, rHipDeg: +38, rKneeDeg: +46, weaponDeg: -5 }` (30Hz `±2px` micro-tremor + directional sparks)
* `AIR_VAULT`: `{ pelvisOffsetY: -65, torsoDeg: +30, headDeg: -15, lShoulderDeg: -95, lElbowDeg: -30, rShoulderDeg: +85, rElbowDeg: -60, lHipDeg: -70, lKneeDeg: +105, rHipDeg: +25, rKneeDeg: +65, weaponDeg: +40 }`
* `SKID_RECOIL`: `{ pelvisOffsetY: +26, torsoDeg: -32, headDeg: +24, lShoulderDeg: +55, lElbowDeg: -40, rShoulderDeg: -45, rElbowDeg: -70, lHipDeg: -62, lKneeDeg: +35, rHipDeg: +18, rKneeDeg: +75, weaponDeg: -50 }` (emit spark/snow rooster-tail from heels)
* `KNEEL_BROKEN`: `{ pelvisOffsetY: +44, torsoDeg: +34, headDeg: +28, lShoulderDeg: +25, lElbowDeg: -30, rShoulderDeg: +45, rElbowDeg: -15, lHipDeg: -75, lKneeDeg: +115, rHipDeg: +10, rKneeDeg: +95, weaponDeg: +85 }`

STRICT ANTI-COMPRESSION RULE:

* NEVER merge, skip, or summarize any numbered combat move (`M01`, `M02`, ...). Every numbered move MUST be compiled as its own discrete beat.
* Include full `lineId`, poetic deep Tagalog dialogue (localized terms: `Bakal-Patay`, `Selyo ng Oras`, `Abong-Araw`, `Panday-Kidlat`), clean English subtitles, `vaDirection`, and `acousticEnv` on every dialogue beat.

=== NEW HIGH-FANTASY LOCATIONS & RIGS (EPISODES 13 & 14) ===

1. `storm_skiff_clouds`: Stolen silver-iron Pale Scale courier skiff slicing through violet storm clouds, freezing sleet, crackling aurora lightning, glowing azure hull-runes (`wide_establishing`, `whip_pan_dash`, `dutch_combat`, `z_depth_rush`, `low_angle_hero`).
2. `glacier_fortress_bridge`: Colossal bone-white gothic cathedral fortress carved inside a split volcanic glacier; giant crackling silver `Bakal-Patay` lightning spires, swirling snow-bloom, narrow obsidian-and-iron viaduct spanning a bottomless ice chasm (`wide_establishing`, `high_angle_overlook`, `macro_footwork`, `clash_lock_closeup`, `manga_eye_cutin`, `dutch_combat`).
3. SKY-HARPIES (3 Winged Pale Scale Scouts): Sleek silver-plated glider wings with barbed grappling hooks and chain-lances.
4. IRON CHOIR TWINS (Warden Kaelo & Warden Vesper): Matching towering 8-head white-and-black heavy Pale Scale juggernauts, faceless silver visor helms, wielding interlocking 7-foot `Bakal-Patay` tower-shields and twin chain-flails.

=== EPISODE 13: "KASUNDUAN NG MGA SUGATAN" (Unhurried Truce + 16-Move Sky-Skiff Fight) ===

* Act 1 (The Rain-Soaked Truce — 10 sharp dramatic beats): Standoff in pouring rain on Alapaap's storm docks. Tala levels her blazing sun-chakram at Soren's throat; Kaelen breaks the wax seal on Lira's trembling letter. Soren proves his rebellion without begging: he unlocks and rips off his own glowing silver Pale Scale obedience collar—leaving a thin seared scar ring around his neck—and hands Kaelen the northern fortress cipher-keys. They board a hijacked Pale Scale courier skiff plunging into the northern blizzard.
* Act 2 — SKY-SKIFF AMBUSH FIGHT (EXACT 16 NUMBERED MOVES — DO NOT SHORTEN):
   * `M01` (`high_angle_overlook`, 400ms): Violet lightning reveals 3 winged Sky-Harpies diving from black thunderheads toward the skiff deck.
   * `M02` (`z_depth_rush`, 350ms): Harpy-1 plunges straight at the lens swinging a barbed chain-lance.
   * `M03` (`macro_footwork`, 220ms): Kaelen's boot stomps wet iron deck plates (`GUARD_LOW`), frost crackling under his heel.
   * `M04` (`clash_lock_closeup`, `hitStopMs: 85`): Kaelen parries Harpy-1's lance with Baga-Talim (`CLASH_BRACE`), obsidian frost running up the iron shaft.
   * `M05` (`whip_pan_dash`, 280ms): Harpy-2 flanks Kaelen's blind side—Soren blurs in (`DASH_LUNGE`) without speaking, snapping his Verlet `Bakal-Patay` whip-chain around Harpy-2's glider wing!
   * `M06` (`dutch_combat`, `hitStopMs: 90`): Soren yanks Harpy-2 face-first into the iron deck rail, showering silver sparks (`SKID_RECOIL`).
   * `M07` (`manga_eye_cutin`, 320ms): Split-screen eye lock—Kaelen (amber-gold) and Soren (cold gray) silently falling back into childhood sparring rhythm.
   * `M08` (`over_shoulder_right`, 380ms): Harpy-3 fires twin weighted grappling nets at the skiff's steering rudder; Zephyr vaults (`AIR_VAULT`) onto the masthead.
   * `M09` (`whip_pan_dash`, 240ms): Zephyr looses two teal Gale-curved bone arrows (spinning teal okir ring) slicing both net-ropes mid-air.
   * `M10` (`dutch_combat`, 300ms): Tala channels crimson fire down her boots, skating across the icy deck (`DASH_LUNGE`) to blast Harpy-1 off Kaelen's sword.
   * `M11` (`clash_lock_closeup`, `hitStopMs: 80`): Harpy-1 counters with a `Bakal-Patay` wing-shield snuffing Tala's flames into black smoke.
   * `M12` (`low_angle_hero`, 260ms): Mayari sweeps both sleeves—freezing sleet spirals out of a lunar-indigo okir mandala into a razor Tide-Mirror ice disk slicing Harpy-1's left wing hinge.
   * `M13` (`COIL_WINDUP` -> `SLASH_EXTEND`, 250ms): Soren whips his chain taut across the deck like a tripwire as Kaelen vaults off Soren's braced gauntlet (`AIR_VAULT`)!
   * `M14` (`z_depth_rush`, `hitStopMs: 110`, B&W invert frame): Kaelen plunges downward cleaving Harpy-1's wing-harness clean in half with a sweeping 200° obsidian-frost smear!
   * `M15` (`whip_pan_dash`, 320ms): Soren slingshots Harpy-2 into Harpy-3 mid-air, knocking both spinning into the storm clouds below.
   * `M16` (`wide_establishing`, 900ms): Thunder fades—ahead through parting whiteout snow and pale volumetric shafts looms the colossal glowing glacier cathedral of KUTA NG PUTING KALISKIS.

=== EPISODE 14: "ANG KUTA NG YELO AT BAKAL" (Catacomb Infiltration + 26-Move Bridge Boss Fight) ===

* Act 1 (Purge Catacombs & The Blockade — 8 sharp beats): Creeping through the ice-carved Purge Catacombs beneath the fortress. Kaelen hears faint weeping inside the `Bakal-Patay` chains lining the frozen walls—confirming they are forged from Karimlan bones. Alarm sirens erupt as they step onto `glacier_fortress_bridge`: the towering Iron Choir Twins (Warden Kaelo & Warden Vesper) slam their 7-foot `Bakal-Patay` tower-shields into the obsidian viaduct, sealing the bridge. Tala orders Kaelen and Soren to sprint ahead for Lira while Tala, Mayari, and Zephyr hold the bridge!
* Act 2 — LONG MAIN FIGHT #1: TALA, MAYARI & ZEPHYR VS. THE IRON CHOIR TWINS (EXACT 26 NUMBERED MOVES — DO NOT SHORTEN):
   * Phase 1 — The Unbreakable Anti-Magic Wall (M01–M09):
      * `M01` (`low_angle_hero`): Kaelo & Vesper lock shields together—a solid wall of white `Bakal-Patay` crackling with anti-magic static.
      * `M02` (`DASH_LUNGE`): Tala sprints forward igniting twin crimson sun-chakram ribbons and a spinning Fire okir mandala.
      * `M03` (`clash_lock_closeup`, `hitStopMs: 90`): Chakrams slam into Kaelo's shield—crimson flames violently snuffed into pitch-black smoke (`SKID_RECOIL`).
      * `M04` (`z_depth_rush`): Vesper whips a spiked chain-flail out from behind Kaelo's shield directly at Tala's ribs!
      * `M05` (`whip_pan_dash`, `hitStopMs: 80`): Mayari snaps a thick luminescent Tide-Mirror water wall up from melted snow, absorbing the flail's kinetic blast in a spray of ice shards.
      * `M06` (`AIR_VAULT`): Zephyr leaps onto the overhead viaduct cable, loosing a 3-arrow Gale-spread over the Twins' shields.
      * `M07` (`dutch_combat`, `hitStopMs: 85`): Kaelo tilts his shield skyward like a roof—all 3 arrows shatter in silver sparks.
      * `M08` (`macro_footwork`): Both Twins stomp in unison (`persistGroundMark: "crater"`), launching a rolling `Bakal-Patay` shock-chain across the bridge floor.
      * `M09` (`SKID_RECOIL`, 350ms): Tala, Mayari, and Zephyr skid backward onto cracked ice—realizing direct magic is completely useless against interlocking `Bakal-Patay`.
   * Phase 2 — Tactical Breakdown & Physics Exploitation (M10–M18):
      * `M10` (`extreme_closeup`, Tagalog dialogue beat): Tala spots condensation freezing around the Twins' knee-joints—"Hindi bakal ang kanilang mga tuhod—yelo at singaw ang wawasak sa kanila!"
      * `M11` (`whip_pan_dash`): Zephyr drops to deck level (`DASH_LUNGE`), firing a non-magical whistling decoy arrow that ricochets off the canyon wall behind the Twins.
      * `M12` (`over_shoulder_left`): Vesper turns 30° to guard the flank, breaking the airtight shield lock by six inches.
      * `M13` (`COIL_WINDUP` -> `SLASH_EXTEND`): Mayari floods the viaduct floor beneath the Twins' heavy armored boots with a surging knee-deep sheet of freezing glacial water!
      * `M14` (`dutch_combat`): Kaelo swings his chain-flail through the water toward Mayari (`z_depth_rush`)—Tala intercepts mid-swing, hooking her physical unlit chakram ring into the flail chain!
      * `M15` (`clash_lock_closeup`, `hitStopMs: 95`): Sparks fly as Tala uses pure martial leverage (`CLASH_BRACE`) to yank Kaelo's arm outward, holding the gap open.
      * `M16` (`AIR_VAULT` + `SLASH_EXTEND`): Tala kicks off Kaelo's breastplate and blasts a roaring downward jet of superheated Pyre-Weaving flame straight into Mayari's flooded ice-water!
      * `M17` (`wide_establishing`, `hitStopMs: 100`): FLASH-BOIL STEAM EXPLOSION! Scalding white steam engulfs the entire bridge, blinding the Twins' narrow visor slits and superheating the iron beneath their `Bakal-Patay` plates!
      * `M18` (`dutch_combat`): Blinded, Vesper swings wildly—his flail accidentally slamming into Kaelo's shoulder plate (`hitStopMs: 85`), staggering both juggernauts.
   * Phase 3 — Three-Kingdom Execution (M19–M26):
      * `M19` (`whip_pan_dash`): Zephyr launches a swirling Gale-vortex upward through the bridge, tearing the steam into a razor-sharp cyclone that exposes the Twins' glowing overheated backs.
      * `M20` (`macro_footwork`): Mayari pivots cleanly, flash-freezing the boiling water around the Twins' ankles into solid jagged pillars of glacial ice—locking their feet in place!
      * `M21` (`COIL_WINDUP`): Tala lands on Zephyr's braced bow-arm; Zephyr unleashes a vertical Gale-ring boost shooting Tala like a crimson comet high above the bridge (`AIR_VAULT`).
      * `M22` (`manga_eye_cutin`): Triple diagonal cut-in: Tala (ruby fire), Mayari (indigo tide), Zephyr (heterochromatic wind).
      * `M23` (`z_depth_rush`): Tala dives straight down spinning like a sawblade of white-hot crimson fire—aiming NOT at the shields, but straight into the frozen iron ankle-joints and unarmored helmet gaps!
      * `M24` (`dutch_combat`, `hitStopMs: 115`, B&W invert frame): SHATTERING IMPACT! Thermal shock blows Kaelo's frozen knee-armor apart; Mayari slams a pressurized water-spear straight through Vesper's chestplate gap simultaneously!
      * `M25` (`SKID_RECOIL`, `persistGroundMark: "sliced_stone"`): Both armored juggernauts crash backward onto the shattered bridge, shields clattering into the chasm below.
      * `M26` (`low_angle_hero`, breathing beat): Chests heaving in falling snow, Tala looks up toward the towering Blood-Spire where a sudden beam of blinding silver Spirit-Choir light pierces the storm clouds—"Kaelen... Soren... bilisan ninyo!"

Build `episode13.ts` and `episode14.ts` completely with zero placeholder comments.
