import { rimFilter, spellOn } from './rim';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { CastMember, Expression, Lighting, PropId } from '../types/episode';
import type { Frame, Sweep } from '../engine/PlaybackEngine';
import { VoiceContext, useEngine, useFrame } from '../engine/context';
import { silentCadence } from '../engine/VoiceEngine';
import { H, W, apply, chain, clamp, invert, lerp, project, rotate, scaling, svg, translate, type Mat } from '../engine/math';
import { circled, lensFor, squashOf } from '../engine/CameraStage';
import { ANKLE, EMPTY, HEAVY, HIP, LIFT, LIGHT, SHIN, THIGH, WeaponInertia, pelvisDrop, solveBody, solveLeg } from '../physics/ArticulatedBodyPhysicsEngine';
import { CHARACTERS } from '../data/characters';
import { DESIGNS } from './designs';
import { Features, Foot, Shin, Skull, Thigh, headPath, headShade } from './parts';
import { StrandPaths, StrandSet, type Bone } from './strandArt';
import { PROPS } from './props';

const UPPER = 105;
const FORE = 92;
/** Arms are drawn a touch longer than the art, so the hands hang at mid-thigh. */
const ARM = 1.09;
const HEAVY_PROPS: PropId[] = ['hammer', 'baga', 'bagaHot', 'bagaFrost', 'bagaEclipse', 'solarHammer', 'solarHammerB', 'warHammer', 'warHammerB', 'halberd', 'halberdB', 'lance', 'lanceFrozen', 'lightAxe', 'lightAxeB'];
const LIGHT_PROPS: PropId[] = ['chakram', 'chakramA', 'saber', 'hilt', 'letter', 'vial', 'quill', 'pouch', 'rag'];
const GHOSTS = 5;
const GHOST_MS = 230;

function expressionAt(c: CastMember, t: number): Expression {
  let e: Expression = c.expression ?? 'neutral';
  for (const k of c.keys ?? []) if (k.expression && t >= k.at) e = k.expression;
  return e;
}

/** Brief blinks on an irregular rhythm, offset per character. */
const blink = (time: number, seed: number) => {
  const cycle = (time + seed * 977) % 4300;
  return cycle < 130 ? Math.abs(cycle - 65) / 65 : 1;
};

export function Rig({ member, light, speaking }: { member: CastMember; light: Lighting; speaking: { from: number; chars: number } | null }) {
  const engine = useEngine();
  const voice = useContext(VoiceContext);
  const id = member.key ?? member.who;
  const props = useMemo(() => new Set(member.props ?? []), [member.props]);
  const d = useMemo(() => DESIGNS[member.who](props), [member.who, props]);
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
  useEffect(() => { live.current = null; });

  const weapon = [...props].map((p) => PROPS[p]);
  const handA = weapon.find((p) => p?.slot === 'handA');
  const handB = weapon.find((p) => p?.slot === 'handB');
  const back = weapon.find((p) => p?.slot === 'back');
  const body = weapon.find((p) => p?.slot === 'body');
  const mass = HEAVY_PROPS.some((p) => props.has(p)) ? HEAVY : LIGHT_PROPS.some((p) => props.has(p)) ? LIGHT : EMPTY;

  const strands = useMemo(() => new StrandSet(d, seed), [d, seed]);
  /** Everything the body remembers from the frame before. */
  const sim = useRef({ inA: new WeaponInertia(), inB: new WeaponInertia(), sway: 0, swayV: 0, dust: 0, ghost: 0, drip: 0, down: [false, false], trail: [] as { el: SVGGElement; mat: Mat; at: number }[] });

  useFrame((f: Frame) => {
    const root = svgRef.current;
    if (!root) return;
    const t = f.time / 1000 + seed;
    const s = solveBody(member, f.elapsed, mass, f.gravity, seed, { heft: d.heft, claw: props.has('drakeArm'), lost: props.has('severed'), current: f.beat.current });
    const e = expressionAt(member, f.elapsed);
    if (e !== expression) setExpression(e);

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
    root.style.opacity = String(s.opacity);
    const set = (k: string, mat: Mat) => g.current[k]?.setAttribute('transform', svg(mat));

    // Ground frame: soles at y = 0.
    // While the lens circles, whoever swings towards it grows and whoever swings away shrinks.
    const [ox, oy, near] = circled(f.cam, lensFor(f.beat.cameraAngle), s.x, s.y);
    // `tilt` turns the ground itself: a body on the ceiling stands, runs and lands there the same way.
    const ring = f.ringing ? Math.sin(f.ringing * 0.13 + seed) * 6 : 0;
    // Too fast for the eye: the drawing itself is pulled out along the line it travels.
    const speed = Math.hypot(s.vx, s.vy);
    const pull = clamp((speed - 1.3) * 0.1, 0, 0.24);
    const heading = (Math.atan2(s.vy, s.vx) * 180) / Math.PI;
    const slope = (s.tilt * Math.PI) / 180;
    const ground: Mat = chain(translate(ox + shiver * near + ring, oy - s.air * near * Math.cos(slope)), rotate(s.tilt), [size * near, 0, 0, size * squash * near, 0, 0]);
    const unground = invert(ground);
    const toLocal = ([x, y]: readonly [number, number]): [number, number] => apply(unground, x, y);

    // --- pelvis and legs ---------------------------------------------------
    const hipSpread = d.legs[0] ? Math.abs(d.legs[0].x) * (1 - 0.32 * side) : 26;
    const planted = ([0, 1] as const).map((i): [number, number] => [((s.feet[i].x - s.x) * (s.tilt ? Math.cos(slope) : 1)) / size, -ANKLE - s.feet[i].y / size]);
    const rolled = (y: number) => chain(rotate(j.roll, 0, lerp(-HIP, -40, loose)), translate(0, y));
    const stand = Math.max(-14, j.dy) + breath * 0.8;
    const hipsAt = (y: number) => ([-1, 1] as const).map((q) => apply(rolled(y), q * hipSpread, -HIP));
    const drop = (1 - loose) * pelvisDrop(hipsAt(stand), planted);
    const pelvisY = Math.max(stand, lerp(stand, stand + drop, 1 - loose));
    const hips = hipsAt(pelvisY);
    const legs = ([0, 1] as const).map((i) => {
      const q = i ? 1 : -1;
      const hang = i ? j.fB : j.fA;
      const spread = (((i ? j.legB : j.legA) * q + j.roll * loose) * Math.PI) / 180;
      const reach = (THIGH + SHIN) * 0.93;
      const air: [number, number] = [hips[i][0] + Math.sin(spread) * reach, hips[i][1] + Math.cos(spread) * reach];
      const ankle: [number, number] = [lerp(planted[i][0], air[0], hang), lerp(planted[i][1], air[1], hang)];
      const fold = clamp(yaw * 1.35 + q * 0.34 * (1 - side), -1, 1);
      const toe = yaw * 1.1 + q * 0.4 * (1 - side);
      return { ...solveLeg(hips[i], ankle, fold), toe: Math.sign(toe || q) * clamp(Math.abs(toe), 0.36, 1), pitch: s.feet[i].pitch * (1 - hang) + hang * (i ? -1 : 1) * 24 };
    });
    // The leg nearer the lens is drawn last.
    (yaw > 0.25 ? [legs[1], legs[0]] : legs).forEach((l, i) => {
      set(`thigh${i}`, chain(translate(...l.hip), rotate(l.thigh), [1, 0, 0, l.thighLen / THIGH, 0, 0]));
      set(`shin${i}`, chain(translate(...l.knee), rotate(l.shin), [1, 0, 0, l.shinLen / SHIN, 0, 0]));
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
    const armA = chain(translate(-sh + yaw * 4, -545), rotate(j.aUp + breath * 0.9), scaling(ARM));
    const foreA = chain(translate(0, UPPER), rotate(j.aLo + breath * 0.8 + lagA * 0.2));
    const armB = chain(translate(sh + yaw * 4, -545), rotate(-j.bUp - breath * 0.9), scaling(ARM));
    const foreB = chain(translate(0, UPPER), rotate(-j.bLo - breath * 0.8 + lagB * 0.2));
    const wrist = chain(translate(0, FORE + 10), rotate(j.aW + lagA));
    const wristB = chain(translate(0, FORE + 10), rotate(-j.bW + lagB));
    const hs = d.headScale ?? 0.88;
    const head = chain(rotate(j.head + Math.sin(t * 0.9) * 0.8, 0, -580), translate(s.turn * 5, -580), scaling(hs), translate(0, 580));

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
    g.current.speech?.setAttribute('opacity', (amp * 0.5).toFixed(3));
    const shade = g.current.shade;
    if (shade) {
      const [a, b] = [legs[0].ankle[0], legs[1].ankle[0]];
      const high = s.air / size;
      shade.setAttribute('transform', `translate(${((a + b) / 2).toFixed(1)} ${(high + 4).toFixed(1)}) scale(${((Math.abs(b - a) / 2 + 74) / 100 * (1 - Math.min(0.5, high / 500))).toFixed(3)} 1)`);
      shade.setAttribute('opacity', ((1 - loose) * (1 - Math.min(0.75, high / 260))).toFixed(2));
    }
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
      set('back', chain(rotate(gust * 1.2 + m.sway * 0.45 - j.torso * 0.3, 0, -560), [1, 0, m.sway * -0.008, 1, m.sway * -4.5, 0]));
      set('skirt', chain(width, rotate(j.torso * 0.32 + gust * 0.8 + m.sway * 0.4, 0, -385)));
      set('headBack', head);
      set('head', head);
      set('hairBack', chain(translate(-s.turn * 6, 0), rotate(gust * 1.2 + m.sway * 0.25, 0, -690)));
      set('hairFront', chain(translate(s.turn * 3.5, 0), rotate(gust * 0.5 + m.sway * 0.06, 0, -700)));
      set('features', translate(s.turn * 9, 0));
      // The far arm passes behind the chest unless the hand is held in front of it.
      const handAt = (arm: Mat, fore: Mat) => apply(chain(arm, fore), 0, FORE)[0];
      const behind = { A: yaw < -0.3 && Math.abs(handAt(armA, foreA)) > d.shoulder * 0.85, B: yaw > 0.3 && Math.abs(handAt(armB, foreB)) > d.shoulder * 0.85 };
      for (const k of ['F', 'K'] as const) {
        const showA = (k === 'K') === behind.A;
        const showB = (k === 'K') === behind.B;
        const a = g.current[`armA${k}`];
        const b = g.current[`armB${k}`];
        if (a) a.style.display = showA ? '' : 'none';
        if (b) b.style.display = showB ? '' : 'none';
        if (showA) { set(`armA${k}`, armA); set(`foreA${k}`, foreA); set(`wristA${k}`, wrist); }
        if (showB) { set(`armB${k}`, armB); set(`foreB${k}`, foreB); set(`wristB${k}`, wristB); }
      }

      // --- what the feet do to the floor, and what speed does to the eye ----
      const ghosts = g.current.ghosts;
      const mine = g.current.figure;
      if (f.dt > 0 && s.opacity > 0.5) {
        m.dust += f.dt;
        if (s.move === 'skid' && Math.abs(s.vx) > 0.18 && m.dust > 34) {
          m.dust = 0;
          for (const i of [0, 1] as const) engine.fire({ at: 0, vfx: { type: 'kickup', at: [s.feet[i].x, s.y], amount: Math.min(1.4, Math.abs(s.vx) * 1.5) * size, angle: s.vx > 0 ? -28 : -152 } });
        } else if (s.move === 'dash' && m.dust > 95) {
          m.dust = 0;
          engine.fire({ at: 0, vfx: { type: 'kickup', at: [s.x, s.y], amount: 0.8 * size, angle: s.vx > 0 ? -150 : -30 } });
        }
        // The shrine knows whose boots these are: a rune wakes under each one as it takes his weight.
        if (f.beat.backdrop?.runeSteps && member.who === 'kaelen' && loose < 0.5) for (const i of [0, 1] as const) {
          const down = s.feet[i].y < 3;
          if (down && !m.down[i]) engine.fire({ at: 0, vfx: { type: 'rune', at: [s.feet[i].x, s.y], dur: 5200, amount: size } });
          m.down[i] = down;
        }
        // A titan's step is felt before it is heard.
        if (d.heft && loose < 0.5) for (const i of [0, 1] as const) {
          const down = s.feet[i].y < 3;
          if (down && !m.down[i] && s.move && s.move !== 'skid') {
            const how = (s.move === 'dash' ? 1 : 0.7) * d.heft;
            engine.fire({ at: 0, sfx: 'step', gain: 1.5 * how, shake: 0.27 * how, vfx: [{ type: 'kickup', at: [s.feet[i].x, s.y], amount: 1.1 * how * size, angle: -52 }, { type: 'kickup', at: [s.feet[i].x, s.y], amount: 1.1 * how * size, angle: -128 }] });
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
      L.irises.forEach((n) => n.setAttribute('transform', `translate(${(s.look * 4 * Number(n.dataset.iris)).toFixed(2)} 0)`));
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
          const limb = k === 'A'
            ? chain(at2, translate(-sh + yaw * 4, -545), rotate(o.aUp + breath * 0.9), scaling(ARM), translate(0, UPPER), rotate(o.aLo + breath * 0.8 + lagA * 0.2), translate(0, FORE + 10), rotate(o.aW + lagA))
            : chain(at2, translate(sh + yaw * 4, -545), rotate(-o.bUp - breath * 0.9), scaling(ARM), translate(0, UPPER), rotate(-o.bLo - breath * 0.8 + lagB * 0.2), translate(0, FORE + 10), rotate(-o.bW + lagB));
          path[k].push([...apply(limb, 0, tip), ...apply(limb, 0, 0), ...chest]);
        }
      }
      if (path.A.length) engine.sweeps.set(`${id}.tip`, path.A);
      if (path.B.length) engine.sweeps.set(`${id}.tipB`, path.B);
    }
    pub('head', chain(pt, head), 0, -640);
    pub('feet', ground, 0, 0);

    const spell = spellOn(engine.spell, light, engine.anchors.get(`${id}.chest`));
    const wear = dress.current(spell);
    if (wear !== lit.current && svgRef.current) { lit.current = wear; svgRef.current.style.filter = wear; }

    const glowG = g.current.glow;
    if (glowG) {
      glowG.setAttribute('transform', svg(chain(cam, at, head, translate(s.turn * 9, 0))));
      glowG.setAttribute('opacity', (s.opacity * (0.72 + 0.28 * Math.sin(t * 5))).toFixed(2));
    }
  });

  const soaked = engine.beats[engine.getSnapshot().index].wet;
  const sheen = soaked ? ` brightness(${(1 - 0.12 * (typeof soaked === 'number' ? soaked : soaked.from)).toFixed(2)}) saturate(1.16) contrast(1.05)` : '';
  const lens = member.blur ? ` blur(${member.blur}px)` : '';
  dress.current = (spell) => sheen + ' ' + rimFilter(light, member.silhouette, spell) + lens;
  const arm = (k: 'F' | 'K') => ({
    A: <g ref={bind(`armA${k}`)}>{d.upper[0]}<g ref={bind(`foreA${k}`)}>{handA && <g ref={bind(`wristA${k}`)}>{handA.art}</g>}{d.fore[0]}</g></g>,
    B: <g ref={bind(`armB${k}`)}>{d.upper[1]}<g ref={bind(`foreB${k}`)}>{handB && <g ref={bind(`wristB${k}`)}>{handB.art}</g>}{d.fore[1]}</g></g>,
  });
  const near = arm('F');
  const far = arm('K');
  const eyeX = d.face ? d.face.shape[0] * 0.46 : 22;

  return (
    <>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" style={{ filter: dress.current(null) }} aria-hidden>
        {speaking && <defs><radialGradient id={`sg-${id}`}><stop offset="0" stopColor={CHARACTERS[member.who].color} stopOpacity={0.9} /><stop offset="1" stopColor={CHARACTERS[member.who].color} stopOpacity={0} /></radialGradient></defs>}
        <defs><radialGradient id="contact"><stop offset=".35" stopColor="#000" stopOpacity=".62" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
        <g ref={bind('ghosts')} />
        <g ref={bind('root')}>
          <g ref={bind('shade')} opacity={0}><ellipse rx={100} ry={15} fill="url(#contact)" /></g>
          {speaking && <g ref={bind('speech')} opacity={0}><ellipse cy={-600} rx={230} ry={250} fill={`url(#sg-${id})`} /></g>}
          {art ? (
            <g ref={bind('art')}><image href={art} x={-450} y={-760} width={900} height={760} preserveAspectRatio="xMidYMax meet" /></g>
          ) : d.beast ? <g ref={bind('pelvis')}><g ref={bind('upper')} transform="translate(0 0)">{d.beast}</g></g> : (
            <g ref={bind('figure')}>
              <StrandPaths d={d} set={strands} layer="back" />
              {[0, 1].map((i) => { const leg = d.legs[i]; return leg && <g key={i}><g ref={bind(`foot${i}`)}><Foot {...leg} /></g><g ref={bind(`shin${i}`)}><Shin {...leg} /></g><g ref={bind(`thigh${i}`)}><Thigh {...leg} /></g></g>; })}
              <g ref={bind('pelvis')}>
                <g ref={bind('back')}>{d.back}</g>
                <g ref={bind('upperBack')}>
                  {back?.art}
                  <g ref={bind('headBack')}><g ref={bind('hairBack')}>{d.hairBack}</g></g>
                  {far.A}{far.B}
                  <g ref={bind('width')}>{d.torso}</g>
                </g>
                <g ref={bind('skirt')}>{d.skirt}</g>
              </g>
              <StrandPaths d={d} set={strands} layer="mid" />
              <g ref={bind('pelvisTop')}>
                <g ref={bind('upper')}>
                  <g ref={bind('head')}>
                    {d.portrait ? d.portrait.skull : d.face && <Skull f={d.face} neckW={d.neckW} />}
                    {d.helm}
                    {d.face && <g ref={bind('features')}>{d.portrait ? d.portrait.features(expression) : <Features f={d.face} expression={expression}>{d.marks}</Features>}</g>}
                    <g ref={bind('hairFront')}>{d.hairFront}</g>
                  </g>
                  <g ref={bind('widthBody')}>{body?.art}</g>
                  {near.B}{near.A}
                  <g ref={bind('widthOver')}>{d.over}</g>
                </g>
              </g>
              <StrandPaths d={d} set={strands} layer="front" />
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
