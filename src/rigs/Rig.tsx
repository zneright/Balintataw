import { rimFilter, spellOn } from './rim';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { CastMember, Expression, Lighting, PropId, PoseId } from '../types/episode';
import type { Frame, Sweep } from '../engine/PlaybackEngine';
import { VoiceContext, useEngine, useFrame } from '../engine/context';
import { silentCadence } from '../engine/VoiceEngine';
import { H, W, apply, chain, clamp, invert, lerp, project, rotate, scaling, svg, translate, type Mat } from '../engine/math';
import { PIVOT, circled, feetAt, lensFor, squashOf } from '../engine/CameraStage';
import { carryOf } from '../engine/continuity';
import { underfoot } from '../engine/footing';
import { ANKLE, EMPTY, HEAVY, HIP, LIFT, LIGHT, SHIN, THIGH, WeaponInertia, pelvisDrop, solveBody, solveLeg } from '../physics/ArticulatedBodyPhysicsEngine';
import { CHARACTERS } from '../data/characters';
import { mirror } from './poses';
import { flesh, reachFor, type P } from './anatomy';
import { LEVEL, ONWARD, reachAt, tipOf, wristsFor } from './hands';
import { Palette, painted, type Skin } from './finish';
import { headPath, headShade, type HandShape } from './parts';
import { BackHair, hasBack } from './backHair';
import { StrandPaths, StrandSet, type Bone } from './strandArt';
import { PROPS } from './props';

const UPPER = 105;
const FORE = 92;
/** Arms are drawn a touch longer than the art, so the hands hang at mid-thigh. */
const ARM = 1.09;
const HEAVY_PROPS: PropId[] = ['hammer', 'baga', 'bagaHot', 'bagaFrost', 'bagaEclipse', 'solarHammer', 'solarHammerB', 'warHammer', 'warHammerB', 'halberd', 'halberdB', 'lance', 'lanceFrozen', 'lightAxe', 'lightAxeB'];
const LIGHT_PROPS: PropId[] = ['chakram', 'chakramA', 'saber', 'hilt', 'letter', 'vial', 'quill', 'pouch', 'rag', 'cup', 'bread', 'breadB', 'tongs'];
const GHOSTS = 5;
const GHOST_MS = 230;
/** From one angle to another, taking the turn that the limb it hangs on is taking. */
function follow(from: number, goal: number, w: number, limb: number) {
  let d = ((((goal - from) % 360) + 540) % 360) - 180;
  if (Math.abs(limb) > 60 && Math.abs(d) > 40 && Math.sign(d) !== Math.sign(limb)) d += 360 * Math.sign(limb);
  return from + d * w;
}
interface Wrist { x: number; y: number; w: number; k: number }
const CAPPED: Partial<Record<CastMember['who'], string>> = { minerB: '#8e3b2a' };
const BALD = new Set<CastMember['who']>(['daki']);
const HAIR_BACK: Partial<Record<CastMember['who'], string>> = { kaelen: '#1a171e', tala: '#6a1020', zephyr: '#d9bd6a', mayari: '#1b2560', soren: '#dfe3ee', alab: '#1c1210', daki: '#7d5238', lira: '#7a4426' };
/** The arm that puts the weapon where it is aimed: angles for the shoulder, elbow and wrist. */
function aimed(aim: { x: number; y: number; deg: number; on: number; w: number }, at: Mat, root: P, size: number, tip: number, a: { aUp: number; aLo: number; aW: number }) {
  const inv = invert(at);
  const r = (aim.deg * Math.PI) / 180;
  const far = tip * aim.on * ARM * size;
  const hand = apply(inv, aim.x - Math.cos(r) * far, aim.y - Math.sin(r) * far) as P;
  const end = apply(inv, aim.x, aim.y) as P;
  const s = reachFor(root, hand, UPPER * ARM, (FORE + 10) * ARM, -1);
  const line = (Math.atan2(-(end[0] - hand[0]), end[1] - hand[1]) * 180) / Math.PI;
  const up = follow(a.aUp, s.upper, aim.w, 0);
  const fore = follow(a.aUp + a.aLo, s.fore, aim.w, up - a.aUp);
  const blade = follow(a.aUp + a.aLo + a.aW, line, aim.w, up - a.aUp);
  return { aUp: up, aLo: fore - up, aW: blade - fore };
}
/** Eyes are never still: small jumps, held for a moment, a different rhythm for everyone. */
const dart = (time: number, seed: number) => { const n = Math.floor((time + seed * 311) / 1370); const v = Math.sin(n * 91.7 + seed) * 43758.5; const k = v - Math.floor(v); return k < 0.55 ? 0 : (k - 0.775) * 1.1; };

function expressionAt(c: CastMember, t: number): Expression {
  let e: Expression = c.expression ?? 'neutral';
  for (const k of c.keys ?? []) if (k.expression && t >= k.at) e = k.expression;
  return e;
}

/** Brief blinks on an irregular rhythm, offset per character. */
const blink = (time: number, seed: number) => {
  const cycle = (time + seed * 977) % 9700;
  // Now and then twice, quickly.
  for (const at of [0, 3900, 4170, 7300]) if (cycle >= at && cycle < at + 150) return Math.abs(cycle - at - 75) / 75;
  return 1;
};

/** Weapons nobody swings with one hand, and where the second hand goes: px past the first, towards the point. */
const TWO_HANDED: Partial<Record<PropId, number>> = {
  baga: -30, bagaHot: -30, bagaEclipse: -30, pandayEklipse: -30, solarGreatsword: -30, sunSword: -30, cleaver: -26, warHammer: -46, solarHammer: -40,
  halberd: -84, lance: -84, lanceFrozen: -84, vineSpear: -84, tideHalberd: -84, greatspear: -84, barbedLance: -84, hookPole: -80,
};
/** Poses in which the weapon simply hangs from one hand, or the other hand has something else to do. */
const ONE_HAND = new Set<PoseId>(['bestow', 'bestowKneel', 'idle', 'idle_breathe', 'walk_stride', 'rest', 'loom', 'point', 'command', 'offer', 'cough', 'clutch', 'touch', 'reach', 'reachUp', 'sit', 'sitTable', 'sitCup', 'sitDrink', 'sitBreak', 'heelsTable', 'heelsCup', 'heelsEat', 'akimbo', 'sitOffer', 'reachLow', 'throwUp', 'throwOut', 'sitCough', 'heels', 'heelsOffer', 'fallen', 'lounge', 'recoil', 'recoilL', 'fall', 'freefall', 'zero_g', 'curled', 'cradle', 'swing', 'dive', 'jeer', 'laugh', 'grab', 'kneel_exhausted', 'throne', 'sing', 'punchL', 'punchR', 'crossed', 'tray', 'recoil_skid']);
const OPEN = new Set<PoseId>(['bestow', 'bestowKneel', 'reachLow', 'throwOut', 'reach', 'reachUp', 'touch', 'offer', 'sitOffer', 'heelsOffer', 'recoil', 'recoilL', 'fall', 'freefall', 'zero_g', 'shove', 'channel', 'grab', 'sing', 'jeer', 'tray', 'laugh', 'recoil_skid', 'evadeL', 'evadeR']);
const CALM = new Set<PoseId>(['idle', 'idle_breathe', 'walk_stride', 'rest', 'loom', 'kneel', 'sit', 'sitTable', 'heelsTable', 'sitCup', 'heelsCup', 'sitCough', 'heels', 'cough', 'clutch', 'fallen', 'lounge', 'curled', 'cradle', 'kneel_exhausted', 'throne', 'step', 'command', 'dive', 'swing', 'crossed']);
/** What somebody is doing with their body at this moment. */
const poseAtTime = (m: CastMember, t: number): PoseId => { let p = m.pose ?? 'idle'; for (const k of m.keys ?? []) if (k.at <= t && k.pose) p = k.pose; return p; };

export function Rig({ member, light, speaking }: { member: CastMember; light: Lighting; speaking: { from: number; chars: number } | null }) {
  const engine = useEngine();
  const voice = useContext(VoiceContext);
  const id = member.key ?? member.who;
  const props = useMemo(() => new Set(member.props ?? []), [member.props]);
  const art0 = useMemo(() => painted(member.who, props), [member.who, props]);
  const { d } = art0;
  const art = member.imageUrl ?? CHARACTERS[member.who].imageUrl;
  const seed = useMemo(() => [...id].reduce((a, ch) => a + ch.charCodeAt(0), 0), [id]);
  const [expression, setExpression] = useState<Expression>(() => expressionAt(member, 0));

  const svgRef = useRef<SVGSVGElement>(null);
  /** The rim light, rebuilt only when the magic on stage changes colour or side. */
  const dress = useRef<(spell: ReturnType<typeof spellOn>) => string>(() => '');
  const lit = useRef('');
  const g = useRef<Record<string, SVGGElement | null>>({});
  const bind = (k: string) => (el: SVGGElement | null) => { g.current[k] = el; };
  const live = useRef<{ eyes: SVGGElement[]; irises: SVGGElement[]; rest: SVGElement[]; talk: SVGElement[]; jaw: SVGElement[]; beast: SVGElement[]; claw: SVGElement[]; runes: SVGElement[]; flames: SVGElement[]; steam: SVGElement[]; veins: SVGElement[]; orbits: SVGElement[]; prisms: SVGElement[] } | null>(null);
  // Re-query the animated details whenever React may have replaced them.
  useEffect(() => { live.current = null; hands.current = ''; sim.current.behind = null; });
  /** Will their back be seen in this shot? */
  const sweep = engine.beats[engine.getSnapshot().index].camera?.sweep;
  const turns = !!member.away || !!member.keys?.some((k) => k.away) || (!!sweep && Math.max(Math.abs(sweep[0]), Math.abs(sweep[1])) > 24);
  const hands = useRef('');

  const weapon = [...props].flatMap((p) => { const q = PROPS[p]; return q ? [{ ...q, id: p }] : []; });
  const handA = weapon.find((p) => p.slot === 'handA');
  const handB = weapon.find((p) => p.slot === 'handB');
  const back = weapon.find((p) => p.slot === 'back');
  const body = weapon.find((p) => p.slot === 'body');
  const mass = HEAVY_PROPS.some((p) => props.has(p)) ? HEAVY : LIGHT_PROPS.some((p) => props.has(p)) ? LIGHT : EMPTY;

  const at0 = engine.getSnapshot().index;
  /** Still in the pose the last shot was cut in, and hair still swinging from it. */
  const carry = useMemo(() => carryOf(engine.beats, at0, member), [engine, at0, member]);
  const strands = useMemo(() => {
    const set = new StrandSet(d, seed);
    const was = engine.hanging.get(id);
    if (carry && was?.index === at0 - 1) set.adopt(was.hang as ReturnType<StrandSet['hang']>);
    return set;
  }, [d, seed, engine, id, carry, at0]);
  useEffect(() => engine.onCut(() => { engine.hanging.set(id, { index: at0, turn: 0, hang: strands.hang(sim.current.size) }); }), [engine, id, at0, strands]);
  /** Everything the body remembers from the frame before. */
  const sim = useRef({ behind: null as boolean | null, inA: new WeaponInertia(), inB: new WeaponInertia(), sway: 0, swayV: 0, talk: 0, dust: 0, ghost: 0, drip: 0, size: 1, grip: 0, wrists: null as [Wrist, Wrist] | null, cloth: 0, gown: 1, down: [false, false], trail: [] as { el: SVGGElement; mat: Mat; at: number }[] });

  useFrame((f: Frame) => {
    const root = svgRef.current;
    if (!root) return;
    const t = f.time / 1000 + seed;
    const s = solveBody(member, f.elapsed, mass, f.gravity, seed, { heft: d.heft, claw: props.has('drakeArm'), lost: props.has('severed'), current: f.beat.current, carry });
    const e = expressionAt(member, f.elapsed);
    if (e !== expression) setExpression(e);

    // Which way they really face, seen from where the lens has got to. A back is the front drawn mirrored,
    // so a shoulder guard and a sword hand stay on the side they belong to.
    const orbit = ((f.cam.orbit ?? 0) / 180) * Math.PI;
    let flip = 1; let swap = 0;
    if ((orbit || s.front < 0.999) && !art && !d.beast) {
      const heading = (v: number) => Math.atan2(v, s.front * Math.sqrt(Math.max(0.02, 1 - v * v))) + orbit;
      const h = heading(clamp(s.turn, -0.98, 0.98)); const faced = s.turn;
      flip = Math.cos(h) < -0.12 ? -1 : 1;
      s.look = clamp(Math.sin(heading(clamp(s.look, -0.98, 0.98))) * flip, -1, 1); s.turn = Math.sin(h) * flip;
      if (Math.abs(faced) > 0.02) { const u = clamp(0.5 - (s.turn * Math.sign(faced)) / 0.36); swap = u * u * (3 - 2 * u); }
      if (swap > 0) { const other = mirror(s.joints); for (const k of Object.keys(other) as (keyof typeof other)[]) if (typeof other[k] === 'number') s.joints[k] = lerp(s.joints[k], other[k], swap); }
    }
    const behind0 = flip < 0;
    if (behind0 !== sim.current.behind) {
      sim.current.behind = behind0; strands.rehang();
      root.querySelectorAll<SVGGElement>('[data-face]').forEach((n) => { n.style.display = (n.dataset.face === 'back') === behind0 ? '' : 'none'; });
    }
    const j = s.joints;
    const m = sim.current;
    const size = s.scale * d.scale;
    const squash = squashOf(f.beat.cameraAngle);
    const breath = Math.sin(t * 1.9);
    const shiver = member.tremble ? Math.sin(f.time * 0.09 + seed) * member.tremble : 0;
    const gust = Math.sin(t * 1.3) * 0.7 + Math.sin(t * 2.9 + 1) * 0.3;
    const yaw = clamp(s.turn, -1, 1);
    const side = Math.abs(yaw);
    const loose = (j.fA + j.fB) / 2;
    const cam = project(f.cam, member.depth ?? 1);
    const depth = orbit ? (s.x - PIVOT) * Math.sin(orbit) + s.z * Math.cos(orbit) : s.z;
    // The lens passes through nobody: whoever it comes too close to has gone by.
    const D0 = lensFor(f.beat.cameraAngle).D; const past = orbit ? clamp((depth + D0 * 0.52) / (D0 * 0.14)) : 1;
    s.opacity *= past;
    root.style.opacity = String(s.opacity);
    // Whoever walks behind somebody else is painted behind them from that step on.
    root.style.zIndex = String(-Math.round(3000 + depth));
    if ((member.jambs || member.pit) && svgRef.current) {
      // A wall nearer to us than they are covers whatever of them is not in the opening.
      let [lo, hi] = [-50, 150]; let foot = 150;
      if (member.pit && s.y > 852) { const [px, py] = circled(f.cam, lensFor(f.beat.cameraAngle), member.pit.x, 850, member.pit.z); foot = (apply(cam, px, py)[1] / H) * 100; }
      for (const q of member.jambs ?? []) if (q.z < s.z) {
        const [jx, jy] = circled(f.cam, lensFor(f.beat.cameraAngle), q.x, 850, q.z); const at = (apply(cam, jx, jy)[0] / W) * 100;
        if (q.side < 0) lo = Math.max(lo, at); else hi = Math.min(hi, at);
      }
      svgRef.current.style.clipPath = `polygon(${lo}% -50%, ${hi}% -50%, ${hi}% ${foot}%, ${lo}% ${foot}%)`;
      // Through the door and round the corner: gone, down to the last end of a sash.
      const [bx] = circled(f.cam, lensFor(f.beat.cameraAngle), s.x, 850, s.z); const mid = (apply(cam, bx, 850)[0] / W) * 100; const wide = 6 * s.scale * f.cam.zoom;
      if (member.jambs) s.opacity *= clamp(1 - (Math.max(lo - mid, mid - hi) - wide * 0.3) / wide);
      root.style.opacity = String(s.opacity);
    }
    const set = (k: string, mat: Mat) => g.current[k]?.setAttribute('transform', svg(mat));
    /** Puts flesh on two bones: each material's outline, shadow, light and line. */
    const clothe = (k: string, skins: Skin[], a: P, b: P, c: P, cut?: { inkL?: number; inkR?: number }) => {
      const n = g.current[k]?.children;
      if (!n) return;
      skins.forEach((q, i) => {
        const o = flesh(a, b, c, q.build, { from: q.from, to: q.to, ...(q.from === 0 && cut) });
        const kids = n[i].children;
        kids[0].setAttribute('d', o.body); kids[1].setAttribute('d', o.shade); kids[2].setAttribute('d', o.light); kids[3].setAttribute('d', o.ink);
      });
    };

    // Ground frame: soles at y = 0.
    // While the lens circles, whoever swings towards it grows and whoever swings away shrinks.
    // Whoever stands, stands on the floor their size belongs to, whatever height the shot was given.
    const angle = f.beat.cameraAngle;
    const own = member.small ? 850 : angle ? feetAt(angle, s.scale) : s.y;
    const stands = member.stands !== false && !!angle && angle !== 'split_level_vertical' && !member.blur && !s.tilt && loose < 0.4 && (s.z !== 0 || Math.abs(own - s.y) < 60);
    const [ox, oy, near] = circled(f.cam, lensFor(angle), s.x, stands ? own + (s.z !== 0 ? s.y - 850 : 0) : s.y, s.z);
    m.size = size * near;
    // `tilt` turns the ground itself: a body on the ceiling stands, runs and lands there the same way.
    const ring = f.ringing ? Math.sin(f.ringing * 0.13 + seed) * 6 : 0;
    // Too fast for the eye: the drawing itself is pulled out along the line it travels.
    const speed = Math.hypot(s.vx, s.vy);
    const pull = clamp((speed - 1.3) * 0.1, 0, 0.24);
    const heading = (Math.atan2(s.vy, s.vx) * 180) / Math.PI;
    const slope = (s.tilt * Math.PI) / 180;
    const ground: Mat = chain(translate(ox + shiver * near + ring, oy - s.air * near * Math.cos(slope)), rotate(s.tilt), [size * near * flip, 0, 0, size * squash * near, 0, 0]);
    const unground = invert(ground);
    const toLocal = ([x, y]: readonly [number, number]): [number, number] => apply(unground, x, y);

    // --- pelvis and legs ---------------------------------------------------
    const hipSpread = d.legs[0] ? Math.abs(d.legs[0].x) * (1 - 0.32 * side) : 26;
    // Seen end-on, a stride goes into the picture instead of across it.
    const across = orbit ? lerp(1, Math.max(0.4, Math.abs(Math.cos(orbit))), clamp(Math.abs(s.vx) * 6)) : 1;
    const foot = (i: 0 | 1): [number, number] => [((s.feet[i].x - s.x) * across * (s.tilt ? Math.cos(slope) : 1)) / size, -ANKLE - s.feet[i].y / size];
    const planted = ([0, 1] as const).map((i): [number, number] => { const a = foot(i); if (!swap) return a; const b = foot(i ? 0 : 1); return [lerp(a[0], -b[0], swap), lerp(a[1], b[1], swap)]; });
    const rolled = (y: number) => chain(rotate(j.roll, 0, lerp(-HIP, -40, loose)), translate(0, y));
    // Standing and strolling, the leg that carries him is straight: the hips ride as high as it allows.
    const upright = Math.max(clamp(1 - Math.abs(j.dy) / 16, 0, 1), s.strolls); const stand = lerp(Math.max(-14, j.dy), -6, upright) + breath * 0.5;
    const hipsAt = (y: number) => ([-1, 1] as const).map((q) => apply(rolled(y), q * hipSpread, -HIP));
    const drop = (1 - loose) * pelvisDrop(hipsAt(stand), planted);
    const pelvisY = Math.max(stand, lerp(stand, stand + drop, 1 - loose));
    const hips = hipsAt(pelvisY);
    const midX = (hips[0][0] + hips[1][0]) / 2;
    const ahead = yaw >= 0 ? 1 : -1;
    const deep = clamp(side * 1.15, 0.5, 1);
    const legs = ([0, 1] as const).map((i) => {
      const q = i ? 1 : -1;
      const hang = i ? j.fB : j.fA;
      const spread = (((i ? j.legB : j.legA) * q + j.roll * loose) * Math.PI) / 180;
      const reach = (THIGH + SHIN) * 0.93;
      const air: [number, number] = [hips[i][0] + Math.sin(spread) * reach, hips[i][1] + Math.cos(spread) * reach];
      const ankle: [number, number] = [lerp(planted[i][0], air[0], hang), lerp(planted[i][1], air[1], hang)];
      const fold = clamp(yaw * 1.35 + q * 0.34 * (1 - side), -1, 1);
      const toe = yaw * 1.1 + q * 0.4 * (1 - side);
      const leg = { ...solveLeg(hips[i], ankle, fold), toe: Math.sign(toe || q) * clamp(Math.abs(toe), 0.36, 1), pitch: (swap > 0.5 ? s.feet[i ? 0 : 1] : s.feet[i]).pitch * (1 - hang) + hang * (i ? -1 : 1) * 24 };
      // Down on the floor the legs fold in depth, so where knees and ankles are seen is given, not solved.
      const fold2 = (w: number, knee: P, foot: P, pitch: number, toes: number) => {
        if (w <= 0) return;
        leg.knee = [lerp(leg.knee[0], knee[0], w), lerp(leg.knee[1], knee[1], w)]; leg.ankle = [lerp(leg.ankle[0], foot[0], w), lerp(leg.ankle[1], foot[1], w)];
        leg.pitch = lerp(leg.pitch, pitch, w); leg.toe = lerp(leg.toe, toes, w);
      };
      fold2(j.cross, [midX + q * 128 + yaw * 14, -44], [midX - q * 40 + yaw * 10, i ? -20 : -30], -q * 12, -q * 0.8);
      fold2(j.heels, [midX + q * 40 + yaw * 66, -30], [midX + q * 34 - yaw * 74, -20], 0, -ahead * 0.5);
      if (q === ahead) fold2(j.knee, [hips[i][0] + ahead * 146 * deep, -188], [hips[i][0] + ahead * 140 * deep, -ANKLE], 0, ahead * Math.max(0.5, side));
      else fold2(j.knee, [hips[i][0] - ahead * 16, -22], [hips[i][0] - ahead * 146 * deep, -30], ahead * 62, ahead * 0.7);
      return leg;
    });
    // The leg nearer the lens is drawn last.
    (yaw > 0.25 ? [legs[1], legs[0]] : legs).forEach((l, i) => {
      const spec = art0.legs[i];
      if (spec) clothe(`leg${i}`, spec.skins, l.hip, l.knee, l.ankle);
      set(`foot${i}`, chain(translate(...l.ankle), rotate(l.pitch), [l.toe, 0, 0, 1, 0, 0]));
    });

    // --- spine, arms, head ---------------------------------------------------
    const pelvis = rolled(pelvisY - LIFT);
    const world = chain(ground, pelvis);
    const upperBody = chain(translate(yaw * 3, breath * 1.4), rotate(j.torso + breath * 0.35, 0, -372));
    const width: Mat = [1 - 0.17 * side, 0, 0, 1, yaw * 5, 0];
    const sh = d.shoulder * (1 - 0.3 * side);
    const lagA = m.inA.update(j.torso + j.aUp + j.aLo + j.aW, f.dt, handA ? mass : EMPTY);
    const lagB = m.inB.update(j.torso - j.bUp - j.bLo - j.bW, f.dt, handB ? mass : EMPTY);
    // The shoulder blade goes with the arm: a raised arm lifts its own shoulder and brings it in.
    const rise = (a: number) => clamp((Math.abs((((a % 360) + 540) % 360) - 180) - 48) / 100, 0, 1);
    const angles = { aUp: j.aUp + breath * 0.9, aLo: j.aLo + breath * 0.8 + lagA * 0.2, bUp: -j.bUp - breath * 0.9, bLo: -j.bLo - breath * 0.8 + lagB * 0.2 };
    const rootA: P = [-sh + yaw * 4 + rise(j.aUp) * 9, -543 - rise(j.aUp) * 20];
    const rootB: P = [sh + yaw * 4 - rise(j.bUp) * 9, -543 - rise(j.bUp) * 20];
    const doing = poseAtTime(member, f.elapsed);
    if (s.aim && s.aim.w > 0.01 && handA && !art) {
      const [ax, ay] = circled(f.cam, lensFor(angle), s.aim.x, s.aim.y, s.aim.z);
      const v = aimed({ ...s.aim, x: ax, y: ay }, chain(world, upperBody), rootA, size * near, handA.tip ?? 0, { aUp: angles.aUp, aLo: angles.aLo, aW: j.aW + lagA });
      angles.aUp = v.aUp; angles.aLo = v.aLo; j.aW = v.aW - lagA;
    }
    // People talk with a hand. The one further along the way they face comes up from the elbow and marks the words, then drops.
    const busyHand = yaw >= 0 ? handA : handB;
    const chats = !!speaking && speaking.chars > 30 && speaking.chars % 4 !== 0 && (doing === 'idle_breathe' || doing === 'idle') && !busyHand && !s.move && !member.tremble
      && f.elapsed > speaking.from + 260 && f.elapsed < speaking.from + speaking.chars * 58;
    m.talk += ((chats ? 1 : 0) - m.talk) * (f.dt > 0 ? 1 - Math.exp(-f.dt / 210) : 0);
    if (m.talk > 0.01) {
      const mark = Math.sin(t * 2.6) * 0.6 + Math.sin(t * 4.3 + 1) * 0.4;
      const up = 15 + mark * 4; const lo = -74 - mark * 13;
      if (yaw >= 0) { angles.aUp += (up - angles.aUp) * m.talk; angles.aLo += (lo - angles.aLo) * m.talk; } else { angles.bUp += (-up - angles.bUp) * m.talk; angles.bLo += (-lo - angles.bLo) * m.talk; }
    }
    // Hands that have somewhere to be go there: a knee, a cup, a brother's shoulder.
    const short = [1, 1];
    if (!art && !d.beast) {
      const want: (P | null)[] = [...wristsFor(doing, d.shoulder, yaw)];
      const hold = reachAt(member, f.elapsed);
      if (hold) {
        const [who, part] = hold.split('.');
        const spots = (part === 'shoulder' ? ['shoulderA', 'shoulderB'] : [part]).flatMap((k) => engine.anchors.get(`${who}.${k}`) ?? []);
        const inv = invert(chain(world, upperBody));
        const pts: P[] = []; for (let i = 0; i < spots.length; i += 2) pts.push(apply(inv, spots[i] as unknown as number, spots[i + 1] as unknown as number) as P);
        const near1 = pts.sort((p, q) => Math.abs(p[0]) - Math.abs(q[0]))[0];
        if (near1) {
          const k = near1[0] < 0 && !(handA && HEAVY_PROPS.includes(handA.id)) ? 0 : 1; const root = k ? rootB : rootA;
          // The palm lands, not the wrist.
          const far = Math.hypot(near1[0] - root[0], near1[1] - root[1]) || 1; const back2 = Math.min(30, far * 0.3);
          want[k] = [near1[0] - ((near1[0] - root[0]) / far) * back2, near1[1] - ((near1[1] - root[1]) / far) * back2];
        }
      }
      if (handA && (HEAVY_PROPS.includes(handA.id) || s.aim)) want[0] = null;
      if (handB && !LEVEL.has(handB.id) && handB.id !== 'pouch') want[1] = null;
      const [U, L] = [UPPER * ARM, (FORE + 10) * ARM];
      const now = (m.wrists ??= [0, 1].map((i) => ({ x: want[i]?.[0] ?? 0, y: want[i]?.[1] ?? -400, w: want[i] ? 1 : 0, k: 1 })) as [Wrist, Wrist]);
      const q = f.dt > 0 ? 1 - Math.exp(-f.dt / 130) : 1;
      now.forEach((h, i) => {
        const goal = want[i];
        if (goal) { const k = h.w < 0.02 ? 1 : q; h.x += (goal[0] - h.x) * k; h.y += (goal[1] + breath * 1.2 - h.y) * k; }
        h.w += ((goal ? 1 : 0) - h.w) * q;
        const root = i ? rootB : rootA;
        // An arm held out towards us is seen shortened, instead of folding its elbow out to the side.
        const near3 = goal && ONWARD.has(doing) ? clamp((Math.hypot(h.x - root[0], h.y - root[1]) * 1.13) / (U + L), 0.46, 1) : 1;
        h.k += (near3 - h.k) * q; short[i] = h.k;
        if (h.w < 0.01) return;
        const v = reachFor(root, [h.x, h.y], U * h.k, L * h.k, i ? 1 : -1);
        const [up0, lo0] = i ? [angles.bUp, angles.bLo] : [angles.aUp, angles.aLo];
        const to = (from: number, goal2: number) => from + ((((goal2 - from) % 360) + 540) % 360 - 180) * h.w;
        const up = to(up0, v.upper); const fore = to(up0 + lo0, v.fore);
        if (i) { angles.bUp = up; angles.bLo = fore - up; } else { angles.aUp = up; angles.aLo = fore - up; }
      });
      if (handA && LEVEL.has(handA.id)) j.aW = tipOf(doing) - j.torso - angles.aUp - angles.aLo - lagA;
      if (handB && LEVEL.has(handB.id)) j.bW = j.torso + angles.bUp + angles.bLo + lagB;
    }
    // Both hands on a heavy weapon. The first gives way a little, the second reaches the rest, and the blade keeps its line.
    const grip = handA && !handB && !art0.arms.includes(null) ? TWO_HANDED[handA.id] : undefined;
    m.grip += ((grip !== undefined && !ONE_HAND.has(doing) ? 1 : 0) - m.grip) * (f.dt > 0 ? 1 - Math.exp(-f.dt / 70) : 0);
    let held = 0;
    if (grip !== undefined && m.grip > 0.02) {
      const [U, L] = [UPPER * ARM, (FORE + 10) * ARM];
      const hand = apply(chain(translate(...rootA), rotate(angles.aUp), scaling(ARM), translate(0, UPPER), rotate(angles.aLo)), 0, FORE + 10) as P;
      const line = angles.aUp + angles.aLo + j.aW + lagA;
      const r = (line * Math.PI) / 180;
      const second = (h: P): P => [h[0] - Math.sin(r) * grip * ARM, h[1] + Math.cos(r) * grip * ARM];
      const [tx, ty] = second(hand);
      const far = Math.hypot(tx - rootB[0], ty - rootB[1]);
      const over = Math.max(0, far - (U + L) * 0.97);
      // Too far to share: let go rather than tear the arm.
      held = m.grip * clamp((150 - over) / 50, 0, 1);
      if (held > 0.02) {
        const pull = (over / (far || 1)) * held;
        const at1: P = [hand[0] - (tx - rootB[0]) * pull, hand[1] - (ty - rootB[1]) * pull];
        const a = reachFor(rootA, at1, U, L, -1); const b = reachFor(rootB, second(at1), U, L, 1);
        const near2 = (from: number, to: number) => from + ((((to - from) % 360) + 540) % 360 - 180) * held;
        const wasA = angles.aUp + angles.aLo;
        const fa = near2(wasA, a.fore); const fb = near2(angles.bUp + angles.bLo, b.fore);
        angles.aUp = near2(angles.aUp, a.upper); angles.aLo = fa - angles.aUp;
        angles.bUp = near2(angles.bUp, b.upper); angles.bLo = fb - angles.bUp;
        j.aW += wasA - fa;
      }
    }
    const armA = chain(translate(...rootA), rotate(angles.aUp), scaling(ARM));
    const foreA = chain(translate(0, UPPER * short[0]), rotate(angles.aLo), [1, 0, 0, short[0], 0, 0]);
    const armB = chain(translate(...rootB), rotate(angles.bUp), scaling(ARM));
    const foreB = chain(translate(0, UPPER * short[1]), rotate(angles.bLo), [1, 0, 0, short[1], 0, 0]);
    const wrist = chain(translate(0, FORE + 10), rotate(j.aW + lagA));
    const wristB = chain(translate(0, FORE + 10), rotate(-j.bW + lagB));
    const hs = d.headScale ?? 0.88;
    const head = chain(rotate(j.head + Math.sin(t * 0.9) * 0.8 + dart(f.time - 160, seed) * 2.2, 0, -580), translate(s.turn * 5, -580), scaling(hs), translate(0, 580));

    // --- wind and momentum on everything loose ------------------------------
    const flow = f.wind - s.vx * 0.0011;
    if (f.dt > 0) {
      const h = Math.min(32, f.dt);
      m.swayV += (clamp(flow * -26000, -26, 26) - m.sway) * 0.00016 * h - m.swayV * 0.009 * h;
      m.sway += m.swayV * h;
    }
    const at = chain(world, upperBody);
    if (!art && !d.beast) {
      const deg = (mat: Mat) => (Math.atan2(mat[1], mat[0]) * 180) / Math.PI;
      const bones: Partial<Record<string, Bone>> = {};
      const mats = () => ({ head: chain(at, head), torso: at, pelvis: world, foreA: chain(at, armA, foreA), foreB: chain(at, armB, foreB) });
      const all = d.strands?.length || d.capes?.length ? mats() : null;
      if (all) strands.update((b) => (bones[b] ??= { at: (p) => apply(all[b], p[0], p[1]), tilt: deg(all[b]) }), toLocal, { size, turn: yaw, dt: f.dt, time: f.time, wind: flow + (f.beat.current ? Math.sin(f.time * 0.004 + seed) * 0.0006 * f.beat.current : 0), floor: s.tilt || loose > 0.6 ? 1e5 : oy + 6, weight: f.beat.current ? 0.35 : f.gravity, wet: f.wet });
    }

    // Loudness of the actor's recording, or a gentle cadence until there is one.
    const amp = !speaking ? 0 : voice?.speaking ? voice.vocalAmplitude : silentCadence(f.elapsed - speaking.from, speaking.chars);
    const stretch = pull ? chain(translate(0, -330), rotate(heading), [1 + pull, 0, 0, 1 - pull * 0.5, 0, 0], rotate(-heading), translate(0, 330)) : null;
    const seen = stretch ? chain(ground, stretch) : ground;
    set('root', chain(cam, seen));
    /** Where a sole really is on the stage. */
    const sole = (i: 0 | 1) => apply(ground, (s.feet[i].x - s.x) / size, 0);
    if (!member.blur && s.opacity > 0.3 && !s.tilt && !art) {
      const spot = (i: 0 | 1) => { const [x, y] = sole(i); return { x, y: y + s.air * near, lift: s.feet[i].y * near + s.air * near }; };
      engine.footing.push({ feet: [spot(0), spot(1)], size: size * near, weight: (1 - loose) * s.opacity, side: light.side ?? 1, strong: member.silhouette ? 0.5 : 1 });
    }
    g.current.speech?.setAttribute('opacity', (amp * 0.5).toFixed(3));
    if (art) {
      set('art', chain(translate(0, breath * 1.5), rotate(j.torso * 0.35 + gust * 0.25, 0, 0)));
    } else {
      set('pelvis', pelvis);
      set('pelvisTop', pelvis);
      set('upper', upperBody);
      set('upperBack', upperBody);
      set('width', width);
      set('widthOver', width);
      set('widthBody', width);
      for (const k of ['back', 'backOver']) set(k, chain(rotate(gust * 1.2 + m.sway * 0.45 - j.torso * 0.3, 0, -560), [1, 0, m.sway * -0.008, 1, m.sway * -4.5, 0]));
      // Cloth that has run out of height gathers and spreads instead of going through the floor.
      if (!m.cloth && g.current.skirt?.firstChild) { const q = g.current.skirt.getBBox(); m.cloth = Math.max(1, q.y + q.height + 385); }
      const room = clamp((HIP - pelvisY + 34) / (m.cloth || 1), 0.3, 1);
      set('skirt', chain(width, rotate((j.torso * 0.32 + gust * 0.8 + m.sway * 0.4) * room, 0, -385), translate(0, -385), [1 + (1 - room) * 0.75, 0, 0, room, 0, 0], translate(0, 385)));
      // The back of a gown falls from the shoulders, and folds on the floor when she kneels.
      const fall = clamp((570 - 385 + HIP - pelvisY + 34) / 604, 0.35, 1);
      if (Math.abs(fall - (m.gown ?? 1)) > 0.004) { m.gown = fall; svgRef.current?.querySelectorAll<SVGGElement>('[data-gown]').forEach((q) => q.setAttribute('transform', `translate(0 -570) scale(${(1 + (1 - fall) * 0.35).toFixed(3)} ${fall.toFixed(3)}) translate(0 570)`)); }
      set('headBack', head);
      set('head', head); set('headOver', head);
      set('hairBack', chain(translate(-s.turn * 6, 0), rotate(gust * 1.2 + m.sway * 0.25, 0, -690)));
      set('hairFront', chain(translate(s.turn * 3.5, 0), rotate(gust * 0.5 + m.sway * 0.06, 0, -700)));
      set('features', translate(s.turn * 9, 0));
      // The far arm passes behind the chest unless the hand is held in front of it.
      const handAt = (arm: Mat, fore: Mat) => apply(chain(arm, fore), 0, FORE)[0];
      // On a walk it swings back out of sight behind the body.
      const far = s.strolls > 0.05 ? -1 : d.shoulder * 0.85;
      const behind = { A: yaw < -0.3 && Math.abs(handAt(armA, foreA)) > far, B: yaw > 0.3 && Math.abs(handAt(armB, foreB)) > far };
      for (const k of ['F', 'K'] as const) {
        const showA = (k === 'K') === behind.A;
        const showB = (k === 'K') === behind.B;
        const a = g.current[`armA${k}`];
        const b = g.current[`armB${k}`];
        const [wa, wb] = [g.current[`wholeA${k}`], g.current[`wholeB${k}`]];
        if (wa) wa.style.display = showA ? '' : 'none';
        if (wb) wb.style.display = showB ? '' : 'none';
        if (showA && a && art0.arms[0]) clothe(`skinA${k}`, art0.arms[0], apply(armA, 0, 0) as P, apply(armA, 0, UPPER * short[0]) as P, apply(chain(armA, foreA), 0, FORE) as P, { inkL: 0.02, inkR: 0.24 });
        if (showB && b && art0.arms[1]) clothe(`skinB${k}`, art0.arms[1], apply(armB, 0, 0) as P, apply(armB, 0, UPPER * short[1]) as P, apply(chain(armB, foreB), 0, FORE) as P, { inkL: 0.24, inkR: 0.02 });
        if (showA) { set(`armA${k}`, armA); set(`foreA${k}`, foreA); set(`wristA${k}`, wrist); }
        if (showB) { set(`armB${k}`, armB); set(`foreB${k}`, foreB); set(`wristB${k}`, wristB); }
      }

      const shape = (busy: boolean, talks = false): HandShape => (busy ? 'fist' : OPEN.has(doing) || talks ? 'open' : CALM.has(doing) ? 'rest' : 'fist');
      const [tA, tB] = [m.talk > 0.4 && yaw >= 0, m.talk > 0.4 && yaw < 0];
      const hold = shape(!!handA, tA) + shape(!!handB || held > 0.5, tB);
      if (hands.current !== hold) {
        hands.current = hold;
        root.querySelectorAll<SVGGElement>('[data-arm]').forEach((n) => { const want = n.dataset.arm === 'A' ? shape(!!handA, tA) : shape(!!handB || held > 0.5, tB); n.querySelectorAll<SVGGElement>('[data-hand]').forEach((h) => { h.style.display = h.dataset.hand === want ? '' : 'none'; }); });
      }

      // --- what the feet do to the floor, and what speed does to the eye ----
      const ghosts = g.current.ghosts;
      const mine = g.current.figure;
      if (f.dt > 0 && s.opacity > 0.5) {
        m.dust += f.dt;
        if (s.move === 'skid' && Math.abs(s.vx) > 0.18 && m.dust > 34) {
          m.dust = 0;
          for (const i of [0, 1] as const) engine.fire({ at: 0, vfx: { type: 'kickup', at: sole(i), amount: Math.min(1.4, Math.abs(s.vx) * 1.5) * size, angle: s.vx > 0 ? -28 : -152 } });
        } else if (s.move === 'dash' && m.dust > 95) {
          m.dust = 0;
          engine.fire({ at: 0, vfx: { type: 'kickup', at: [ox, oy], amount: 0.8 * size, angle: s.vx > 0 ? -150 : -30 } });
        }
        // The shrine knows whose boots these are: a rune wakes under each one as it takes his weight.
        if (f.beat.backdrop?.runeSteps && member.who === 'kaelen' && loose < 0.5) for (const i of [0, 1] as const) {
          const down = s.feet[i].y < 3;
          if (down && !m.down[i]) engine.fire({ at: 0, vfx: { type: 'rune', at: sole(i), dur: 5200, amount: size } });
          m.down[i] = down;
        }
        // Every step moves a little of the ground.
        else if (!d.heft && loose < 0.5 && !member.blur && (s.move === 'walk' || s.move === 'dash')) for (const i of [0, 1] as const) {
          const down = s.feet[i].y < 3;
          if (down && !m.down[i]) { const u = underfoot(f.beat.locationId ?? f.beat.backdrop?.id ?? f.beat.scene.backdrop.id); engine.fire({ at: 0, vfx: { type: 'kickup', at: sole(i), amount: u.amount * m.size, color: u.color, angle: s.vx > 0 ? -150 : -30 } }); }
          m.down[i] = down;
        }
        // A titan's step is felt before it is heard.
        if (d.heft && loose < 0.5) for (const i of [0, 1] as const) {
          const down = s.feet[i].y < 3;
          if (down && !m.down[i] && s.move && s.move !== 'skid') {
            const how = (s.move === 'dash' ? 1 : 0.7) * d.heft;
            engine.fire({ at: 0, sfx: 'step', gain: 1.5 * how, shake: 0.27 * how, vfx: [{ type: 'kickup', at: sole(i), amount: 1.1 * how * size, angle: -52 }, { type: 'kickup', at: sole(i), amount: 1.1 * how * size, angle: -128 }] });
          }
          m.down[i] = down;
        }
        // Water keeps finding its way down: off the hair, the elbows, the hem.
        m.drip += f.dt * f.wet;
        if (m.drip > 95 && !f.beat.current) {
          m.drip = 0;
          const from = ([[at, 0, -600], [chain(at, armA, foreA), 0, FORE], [chain(at, armB, foreB), 0, FORE], [world, -30, -300], [world, 34, -300]] as const)[Math.floor(Math.random() * 5)];
          engine.fire({ at: 0, vfx: { type: 'drips', at: apply(from[0], from[1] + (Math.random() - 0.5) * 60, from[2]) as [number, number], amount: f.wet } });
        }
        m.ghost += f.dt;
        if (ghosts && mine && speed > (s.dash > 0.35 ? 0.5 : 1.15) && m.ghost > 26) {
          m.ghost = 0;
          const el = mine.cloneNode(true) as SVGGElement;
          el.removeAttribute('filter');
          ghosts.append(el);
          m.trail.push({ el, mat: seen, at: f.elapsed });
          if (m.trail.length > GHOSTS) m.trail.shift()!.el.remove();
        }
      }
      m.trail = m.trail.filter((q, i) => {
        const age = f.elapsed - q.at;
        if (age < 0 || age > GHOST_MS) { q.el.remove(); return false; }
        q.el.setAttribute('transform', svg(chain(cam, q.mat)));
        q.el.setAttribute('opacity', ((0.14 + 0.1 * i) * (1 - age / GHOST_MS)).toFixed(3));
        return true;
      });

      if (!live.current) {
        const q = <T extends Element>(sel: string) => Array.from(root.querySelectorAll<T & Element>(sel)) as unknown as T[];
        live.current = { eyes: q('[data-eye]'), irises: q('[data-iris]'), rest: q('[data-mouth=rest]'), talk: q('[data-mouth=talk]'), jaw: q('[data-jaw]'), beast: q('[data-beast]'), claw: q('[data-claw]'), runes: q('[data-rune]'), flames: q('[data-flame]'), steam: q('[data-steam]'), veins: q('[data-vein]'), orbits: q('[data-orbit]'), prisms: q('[data-prism]') };
      }
      const L = live.current;
      const lid = blink(f.time, seed);
      L.eyes.forEach((n) => n.setAttribute('transform', `scale(1 ${Math.max(0.06, Number(n.dataset.eye) * lid).toFixed(3)})`));
      L.irises.forEach((n) => n.setAttribute('transform', `translate(${((clamp(s.look + dart(f.time, seed), -1.1, 1.1)) * 4 * Number(n.dataset.iris)).toFixed(2)} 0)`));
      const open = amp > 0.07;
      L.rest.forEach((n) => { n.style.display = open ? 'none' : ''; });
      L.talk.forEach((n) => {
        n.style.display = open ? '' : 'none';
        n.setAttribute('transform', `translate(0 ${(-609 + amp * 1.5).toFixed(2)}) scale(${(0.82 + amp * 0.3).toFixed(3)} ${(0.3 + amp * 1.25).toFixed(3)}) translate(0 609)`);
      });
      if (d.face && speaking) {
        const [w, jaw, chin] = d.face.shape;
        const shape: [number, number, number] = [w, jaw, chin + amp * 5];
        L.jaw.forEach((n) => n.setAttribute('d', n.dataset.jaw === 'head' ? headPath(shape) : headShade(shape)));
      }
      L.beast.forEach((n) => n.setAttribute('transform', ({
        gHead: `rotate(${(j.head * 0.6 + Math.sin(t * 0.8) * 2 + s.look * 7).toFixed(2)} 0 -680)`,
        armA: `rotate(${(j.aUp * 0.8 - 6).toFixed(2)} -200 -590)`,
        armB: `rotate(${(-j.bUp * 0.8 + 6).toFixed(2)} 200 -590)`,
        foreA: `rotate(${(j.aLo * 0.55).toFixed(2)} -236 -390)`,
        foreB: `rotate(${(-j.bLo * 0.55).toFixed(2)} 236 -390)`,
        gLegA: `rotate(${(j.legA * 0.8 - 2).toFixed(2)} -90 -300)`,
        gLegB: `rotate(${(-j.legB * 0.8 + 2).toFixed(2)} 90 -300)`,
      })[n.dataset.beast as 'gHead']));
      // The graft: bone pushing outward segment by segment, never quite still.
      L.claw.forEach((n, i) => {
        const g0 = s.graft;
        const [px, py] = (n.dataset.claw ?? '0 0').split(' ').map(Number);
        const throb = 1 + Math.sin(t * 5.2 - i * 0.8) * 0.022 * g0;
        n.setAttribute('transform', `translate(${px} ${py}) scale(${((0.34 + 0.66 * g0) * throb).toFixed(3)} ${((0.4 + 0.6 * g0) / throb).toFixed(3)}) translate(${-px} ${-py})`);
      });
      L.runes.forEach((n, i) => n.setAttribute('opacity', (0.45 + 0.55 * Math.sin(t * 2.4 + i * 0.9)).toFixed(2)));
      L.orbits.forEach((n, i) => n.setAttribute('transform', `rotate(${(t * 26 * Number(n.dataset.orbit) + i * 40).toFixed(2)}) scale(${(1 + Math.sin(t * 1.6 + i) * 0.05).toFixed(3)} 1)`));
      L.prisms.forEach((n) => { n.style.filter = `hue-rotate(${((t * 30) % 360).toFixed(0)}deg) drop-shadow(0 0 5px #cfa8ff)`; });
      // Grafted veins only wake when the fight does.
      const rage = e === 'angry' || e === 'shout' || e === 'pain' ? 0.62 + 0.38 * Math.sin(t * 5.2) : 0.22;
      L.veins.forEach((n) => n.setAttribute('opacity', rage.toFixed(2)));
      L.flames.forEach((n) => n.setAttribute('transform', `translate(0 20) scale(${(1 + Math.sin(t * 17) * 0.09).toFixed(3)} ${(1 + Math.sin(t * 13 + 1) * 0.16).toFixed(3)})`));
      L.steam.forEach((n, i) => { n.setAttribute('transform', `translate(0 ${(-((t * 9 + i * 5) % 14)).toFixed(1)})`); });
    }

    // Publish live points for effects to follow.
    const pt = art ? world : at;
    const pub = (k: string, mat: Mat, x: number, y: number) => engine.anchors.set(`${id}.${k}`, apply(mat, x, y));
    const handM = chain(pt, armA, foreA, wrist);
    const handN = chain(pt, armB, foreB, wristB);
    pub('hand', handM, 0, 0);
    pub('tip', handM, 0, handA?.tip ?? 0);
    pub('handB', handN, 0, 24);
    pub('tipB', handN, 0, handB?.tip ?? 0);
    pub('chest', pt, 0, -470);
    if (!art) { pub('shoulderA', pt, rootA[0], rootA[1]); pub('shoulderB', pt, rootB[0], rootB[1]); pub('forearm', chain(pt, armB, foreB), 0, FORE * 0.6); pub('face', chain(pt, head), s.turn * 14, -622); }
    if (f.dt > 0 && (handA?.tip || handB?.tip) && f.beat.combat) {
      // A blade crosses half the frame between two screens: work out where it was in between.
      const steps = Math.min(8, Math.max(2, Math.ceil(f.dt / 4)));
      const path: { A: Sweep[]; B: Sweep[] } = { A: [], B: [] };
      for (let i = steps - 1; i >= 0; i--) {
        const q = i ? solveBody(member, Math.max(0, f.elapsed - (f.dt * i) / steps), mass, f.gravity, seed, { heft: d.heft, claw: props.has('drakeArm'), lost: props.has('severed'), current: f.beat.current }) : s;
        const at2 = i ? chain(translate(q.x - s.x, q.y - q.air - s.y + s.air), ground, pelvis, translate(0, q.joints.dy - j.dy), chain(translate(yaw * 3, breath * 1.4), rotate(q.joints.torso + breath * 0.35, 0, -372))) : pt;
        const chest = apply(at2, 0, -470);
        for (const k of ['A', 'B'] as const) {
          const tip = (k === 'A' ? handA : handB)?.tip;
          if (!tip) continue;
          const o = q.joints;
          let [oUp, oLo, oW] = [o.aUp + breath * 0.9, o.aLo + breath * 0.8 + lagA * 0.2, o.aW + lagA];
          if (k === 'A' && !i) [oUp, oLo, oW] = [angles.aUp, angles.aLo, j.aW + lagA];
          else if (k === 'A' && q.aim && q.aim.w > 0.01) {
            const [ax, ay] = circled(f.cam, lensFor(angle), q.aim.x, q.aim.y, q.aim.z);
            const v = aimed({ ...q.aim, x: ax, y: ay }, at2, rootA, size * near, tip, { aUp: oUp, aLo: oLo, aW: oW });
            [oUp, oLo, oW] = [v.aUp, v.aLo, v.aW];
          }
          const limb = k === 'A'
            ? chain(at2, translate(-sh + yaw * 4, -545), rotate(oUp), scaling(ARM), translate(0, UPPER), rotate(oLo), translate(0, FORE + 10), rotate(oW))
            : chain(at2, translate(sh + yaw * 4, -545), rotate(-o.bUp - breath * 0.9), scaling(ARM), translate(0, UPPER), rotate(-o.bLo - breath * 0.8 + lagB * 0.2), translate(0, FORE + 10), rotate(-o.bW + lagB));
          path[k].push([...apply(limb, 0, tip), ...apply(limb, 0, 0), ...chest]);
        }
      }
      if (path.A.length) engine.sweeps.set(`${id}.tip`, path.A);
      if (path.B.length) engine.sweeps.set(`${id}.tipB`, path.B);
    }
    pub('head', chain(pt, head), 0, -640);
    pub('feet', ground, 0, 0);

    const spell = member.rim ? null : spellOn(engine.spell, light, engine.anchors.get(`${id}.chest`));
    const wear = dress.current(spell);
    if (wear !== lit.current && svgRef.current) { lit.current = wear; svgRef.current.style.filter = wear; }

    const glowG = g.current.glow;
    if (glowG) {
      glowG.setAttribute('transform', svg(chain(cam, at, head, translate(s.turn * 9, 0))));
      glowG.setAttribute('opacity', (behind0 ? 0 : s.opacity * (0.72 + 0.28 * Math.sin(t * 5))).toFixed(2));
    }
  });

  const soaked = engine.beats[engine.getSnapshot().index].wet;
  const sheen = soaked ? ` brightness(${(1 - 0.12 * (typeof soaked === 'number' ? soaked : soaked.from)).toFixed(2)}) saturate(1.16) contrast(1.05)` : '';
  const { drain = 0 } = engine.beats[at0];
  const grey = drain ? ` saturate(${(1 - drain).toFixed(2)}) brightness(${(1 - drain * 0.3).toFixed(2)})` : '';
  const dim = member.shade ? ` brightness(${(1 - member.shade * 0.72).toFixed(2)}) saturate(${(1 - member.shade * 0.4).toFixed(2)})` : '';
  dress.current = (spell) => sheen + grey + dim + ' ' + rimFilter(member.rim ? { ...light, rim: member.rim, activeLightColor: member.rim } : light, member.silhouette, spell, !engine.beats[at0].combat);
  const flesh0 = (skins: Skin[]) => skins.map((q, i) => (
    <g key={i} strokeLinecap="round" strokeLinejoin="round"><path fill={q.fill} stroke={q.fill} strokeWidth={0.6} /><path fill={q.shade} /><path fill="none" stroke={q.light ?? 'none'} strokeWidth={3} opacity={0.4} /><path fill="none" stroke={q.ink} strokeWidth={2.2} /></g>
  ));
  const arm = (k: 'F' | 'K') => ({
    A: <g ref={bind(`wholeA${k}`)} data-arm="A">{art0.arms[0] && <g ref={bind(`skinA${k}`)}>{flesh0(art0.arms[0])}</g>}<g ref={bind(`armA${k}`)}>{d.upper[0]}<g ref={bind(`foreA${k}`)}>{handA && <g ref={bind(`wristA${k}`)}>{art0.prop(handA.id)}</g>}{d.fore[0]}</g></g></g>,
    B: <g ref={bind(`wholeB${k}`)} data-arm="B">{art0.arms[1] && <g ref={bind(`skinB${k}`)}>{flesh0(art0.arms[1])}</g>}<g ref={bind(`armB${k}`)}>{d.upper[1]}<g ref={bind(`foreB${k}`)}>{handB && <g ref={bind(`wristB${k}`)}>{art0.prop(handB.id)}</g>}{d.fore[1]}</g></g></g>,
  });
  const near = arm('F');
  const far = arm('K');
  const eyeX = d.face ? d.face.shape[0] * 0.46 : 22;

  return (
    <>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" style={{ filter: dress.current(null) }} aria-hidden>
        {speaking && <defs><radialGradient id={`sg-${id}`}><stop offset="0" stopColor={CHARACTERS[member.who].color} stopOpacity={0.9} /><stop offset="1" stopColor={CHARACTERS[member.who].color} stopOpacity={0} /></radialGradient></defs>}
        <defs>
          <Palette of={art0.colours} />
        </defs>
        <g ref={bind('ghosts')} />
        <g ref={bind('root')}>
          {speaking && <g ref={bind('speech')} opacity={0}><ellipse cy={-600} rx={230} ry={250} fill={`url(#sg-${id})`} /></g>}
          {art ? (
            <g ref={bind('art')}><image href={art} x={-450} y={-760} width={900} height={760} preserveAspectRatio="xMidYMax meet" /></g>
          ) : d.beast ? <g ref={bind('pelvis')}><g ref={bind('upper')} transform="translate(0 0)">{d.beast}</g></g> : (
            <g>
              <StrandPaths d={d} set={strands} layer="back" bare={turns && hasBack(member.who)} id={turns ? `cloth-${id}` : undefined} />
              {[0, 1].map((i) => { const leg = art0.legs[i]; return leg && <g key={i}><g ref={bind(`foot${i}`)}>{leg.foot}</g><g ref={bind(`leg${i}`)}>{flesh0(leg.skins)}</g></g>; })}
              <g ref={bind('pelvis')}>
                <g ref={bind('back')}>{d.back}</g>
                <g ref={bind('upperBack')}>
                  {back && <g data-face="front">{art0.prop(back.id)}</g>}
                  <g ref={bind('headBack')}><g ref={bind('hairBack')}>{d.hairBack}</g></g>
                  {far.A}{far.B}
                  <g ref={bind('width')}>{d.torso}</g>
                </g>
                <g ref={bind('skirt')}>{d.skirt}</g>
              </g>
              <StrandPaths d={d} set={strands} layer="mid" bare={turns && hasBack(member.who)} />
              {/* From behind, a cape hangs in front of the body and not behind it. */}
              {turns && <g data-face="back" style={{ display: 'none' }}>{d.capes?.map((c, i) => c.layer === 'back' && <use key={i} href={`#cloth-${id}-${i}`} />)}</g>}
              <g ref={bind('pelvisTop')}>
                <g ref={bind('upper')}>
                  <g ref={bind('head')}>
                    {art0.skull}
                    {d.helm}
                    <g data-face="front">{d.face && <g ref={bind('features')}>{art0.face(expression)}</g>}<g ref={bind('hairFront')}>{d.hairFront}</g></g>
                    {turns && (
                      // The back of the head: the same hair, all the way down to the nape.
                      <g data-face="back" style={{ display: 'none' }}>
                        {BALD.has(member.who)
                          ? <g strokeLinejoin="round" stroke="#0a0709" strokeWidth={4}><path d="M-62 -660 q-20 -8 -16 16 q4 22 20 18 M62 -660 q20 -8 16 16 q-4 22 -20 18" fill={HAIR_BACK[member.who]} /><path d="M-62 -650 C-66 -742 66 -742 62 -650 C60 -606 44 -588 34 -566 L-34 -566 C-44 -588 -60 -606 -62 -650 Z" fill={HAIR_BACK[member.who]} /><path d="M-62 -640 C-40 -622 40 -622 62 -640 C58 -604 44 -590 36 -566 L20 -580 L6 -562 L-10 -580 L-26 -562 L-36 -572 C-46 -590 -58 -604 -62 -640 Z" fill="#b9bcc4" /><path d="M-30 -606 q8 14 4 26 M4 -606 q4 14 0 28 M32 -608 q-4 14 -2 26" fill="none" stroke="#7d818c" strokeWidth={3} /></g>
                          : CAPPED[member.who] ? <g strokeLinejoin="round" stroke="#0a0709" strokeWidth={4}><path d="M-58 -660 C-58 -610 -44 -588 -34 -566 L34 -566 C44 -588 58 -610 58 -660 Z" fill="#8a5a3c" /><path d="M-60 -636 L-50 -612 L-20 -604 L16 -606 L50 -612 L60 -636 Z" fill="#17120f" /><path d="M-66 -640 C-72 -746 72 -746 66 -640 Q0 -622 -66 -640 Z" fill={CAPPED[member.who]} /></g>
                          : hasBack(member.who) ? null : <path d="M-64 -652 C-68 -742 68 -742 64 -652 C62 -606 50 -590 40 -562 L22 -580 L8 -556 L-8 -580 L-24 -556 L-40 -566 C-50 -590 -62 -606 -64 -652 Z M-30 -700 Q-38 -640 -22 -596 M2 -712 Q-4 -650 4 -592 M32 -702 Q38 -640 24 -598" fill={HAIR_BACK[member.who] ?? '#17141c'} stroke="#0a0709" strokeWidth={4} strokeLinejoin="round" />}</g>
                    )}
                  </g>
                  <g ref={bind('widthBody')}>{body && art0.prop(body.id)}</g>
                  {near.B}{near.A}
                  <g data-face="front"><g ref={bind('widthOver')}>{d.over}</g></g>
                  {/* Shoulder plates go all the way over; crests and collars are only in front. */}
                  {turns && d.over && <g data-face="back" style={{ display: 'none' }}><clipPath id={`plates-${id}`}><path d="M-400,-900 H-46 V0 H-400Z M46,-900 H400 V0 H46Z" /></clipPath><g clipPath={`url(#plates-${id})`}>{d.over}</g></g>}
                  {turns && d.back && <g data-face="back" style={{ display: 'none' }}><g ref={bind('backOver')}>{d.back}</g></g>}
                  {turns && hasBack(member.who) && <g data-face="back" style={{ display: 'none' }}><g ref={bind('headOver')}><BackHair who={member.who} /></g></g>}
                  {turns && back && <g data-face="back" style={{ display: 'none' }}>{art0.prop(back.id)}</g>}
                </g>
              </g>
              <StrandPaths d={d} set={strands} layer="front" bare={turns && hasBack(member.who)} />
            </g>
          )}
        </g>
      </svg>
      {member.eyeGlow && !art && (
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" style={{ mixBlendMode: 'screen' }} aria-hidden>
          <defs><radialGradient id={`eg-${id}`}><stop offset="0" stopColor="#fff" /><stop offset=".22" stopColor={member.eyeGlow} /><stop offset="1" stopColor={member.eyeGlow} stopOpacity={0} /></radialGradient></defs>
          <g ref={bind('glow')}>
            {[-1, 1].map((k) => <ellipse key={k} cx={k * eyeX} cy={-638} rx={25} ry={11} fill={`url(#eg-${id})`} />)}
          </g>
        </svg>
      )}
    </>
  );
}
