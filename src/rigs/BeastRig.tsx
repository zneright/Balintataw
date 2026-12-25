import { rimFilter, spellOn } from './rim';
import { useMemo, useRef } from 'react';
import type { CastMember, Lighting } from '../types/episode';
import type { Frame } from '../engine/PlaybackEngine';
import { useEngine, useFrame } from '../engine/context';
import { H, W, apply, chain, clamp, invert, project, rotate, svg, translate, type Mat } from '../engine/math';
import { circled, lensFor, squashOf } from '../engine/CameraStage';
import { StrandSim, solveBeast, type Vec } from '../physics/ArticulatedBodyPhysicsEngine';
import { INK } from './parts';
import { HIDES, type Hide } from './creatures';

/**
 * CAVE-DRAKE
 * Nothing here is a finished picture of a monster: the hide is skinned every
 * frame over the skeleton that solveBeast() returns, and the skull, the spine
 * crystals and the bolted Null-Iron plates ride on its bones. Drawn facing
 * screen-left; `turn` flips it.
 */
type P = [number, number];
const f1 = (v: number) => v.toFixed(1);
/** A smooth closed skin over a row of bones, `r[i]` thick at bone i. `lift` slides it towards the back. */
function skin(pts: P[], r: number[], from = -1, to = 1) {
  const up: P[] = [];
  const down: P[] = [];
  const n = pts.length - 1;
  pts.forEach(([x, y], i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l;
    const ny = (b[0] - a[0]) / l;
    up.push([x + nx * r[i] * to, y + ny * r[i] * to]);
    down.unshift([x + nx * r[i] * from, y + ny * r[i] * from]);
  });
  const ring = [...up, ...down];
  let d = `M${f1((ring[0][0] + ring[ring.length - 1][0]) / 2)},${f1((ring[0][1] + ring[ring.length - 1][1]) / 2)}`;
  ring.forEach((q, i) => { const z = ring[(i + 1) % ring.length]; d += ` Q${f1(q[0])},${f1(q[1])} ${f1((q[0] + z[0]) / 2)},${f1((q[1] + z[1]) / 2)}`; });
  return `${d}Z`;
}
const mid = (a: P, b: P, u = 0.5): P => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const angle = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

const PLATES = [0.16, 0.4, 0.64, 0.88];
const CRYSTALS: [u: number, size: number][] = [[0.06, 0.85], [0.28, 1.25], [0.5, 1.6], [0.72, 1.35], [0.94, 1]];

export function BeastRig({ member, light }: { member: CastMember; light: Lighting }) {
  const engine = useEngine();
  const id = member.key ?? member.who;
  const hide: Hide = HIDES[member.who] ?? HIDES.drake!;
  const seed = useMemo(() => [...id].reduce((a, c) => a + c.charCodeAt(0), 0), [id]);
  const root = useRef<SVGSVGElement>(null);
  const dress = useRef<(spell: ReturnType<typeof spellOn>) => string>(() => '');
  const lit = useRef('');
  const n = useRef<Record<string, SVGElement | null>>({});
  const bind = (k: string) => (el: SVGElement | null) => { n.current[k] = el; };
  const tail = useMemo(() => new StrandSim({ n: 9, len: hide.kind === 'hound' ? 190 : 430, stiffness: 0.0002, damping: 0.007, gravity: 0.00042, wind: 0.2 }, seed), [seed]);
  const past = useRef({ landed: null as number | null, snap: 0, v: 0, last: null as number | null });

  useFrame((f: Frame) => {
    const el = root.current;
    if (!el) return;
    const wear = dress.current(spellOn(engine.spell, light, engine.anchors.get(`${id}.chest`)));
    if (wear !== lit.current) { lit.current = wear; el.style.filter = wear; }
    const s = solveBeast(member, f.elapsed, f.time, seed);
    const j = s.joints;
    const cam = project(f.cam, member.depth ?? 1);
    const [ox, oy, near] = circled(f.cam, lensFor(f.beat.cameraAngle), s.x, s.y);
    const size = s.scale * near;
    const way = s.turn < 0 ? 1 : -1;
    // Turning about is seen as the body foreshortening for an instant.
    const face = way * Math.max(0.3, Math.min(1, Math.abs(s.turn) * 2.4));
    const shiver = member.tremble ? Math.sin(f.time * 0.09 + seed) * member.tremble : 0;
    const ground: Mat = chain(translate(ox + shiver, oy - s.air * near), rotate(s.tilt), [size * face, 0, 0, size * squashOf(f.beat.cameraAngle), 0, 0]);
    const body = chain(ground, rotate(-j.roll, 0, -(j.hip + j.sh) / 2));
    el.style.opacity = String(s.opacity);
    el.style.zIndex = String(-Math.round(3000 + (member.z ?? 0)));
    const set = (k: string, a: string, v: string) => n.current[k]?.setAttribute(a, v);
    set('root', 'transform', svg(chain(cam, body)));
    set('shade', 'transform', svg(chain(cam, translate(ox, oy), rotate(s.tilt), [size * 3.1 * (1 - Math.min(0.5, s.air / 600)), 0, 0, size * 1.5, 0, 0])));
    set('shade', 'opacity', (1 - Math.min(0.8, s.air / 320)).toFixed(2));

    const at = ([a, h]: Vec): P => [-a, -h];
    const spine = s.spine.map(at);
    const breath = 1 + Math.sin(f.time * 0.0021 + seed) * 0.025;
    // Rump, ribs, shoulders, then a neck like a tree root.
    const girth = [92, 104 * breath, 112 * breath, 116 * breath, 104, 74, 62];
    const rump: P = [spine[0][0] + 74, spine[0][1] + 6];
    set('hide', 'd', skin([rump, ...spine], [52, ...girth]));
    set('belly', 'd', skin([rump, ...spine], [52, ...girth], 0.98, 0.28));
    set('flank', 'd', skin(spine.slice(0, 5), girth.slice(0, 5), 0.24, 0.1));

    // --- legs: skinned from joint to claw --------------------------------------
    s.legs.forEach((l, i) => {
      const [a, k, w, toe] = [at(l.root), at(l.knee), at(l.paw), at(l.toe)];
      const big = l.fore ? 1 : 1.16;
      const thick = [66 * big, 60 * big, 40, 33, 27, 25, 20];
      set(`leg${i}`, 'd', skin([a, mid(a, k, 0.55), k, mid(k, w, 0.5), w, mid(w, toe, 0.6), toe], thick));
      set(`legShade${i}`, 'd', skin([a, mid(a, k, 0.55), k, mid(k, w, 0.5), w], thick.slice(0, 5), -0.95, -0.25));
      set(`claws${i}`, 'transform', `translate(${f1(toe[0])} ${f1(toe[1])}) rotate(${f1(clamp(angle(w, toe) - 180 + 14, -70, 90))})`);
    });

    // --- tail: a real strand hung off the pelvis -------------------------------
    const root0 = apply(body, rump[0] + 14, rump[1] + 4);
    const aim = apply(body, rump[0] + 114, rump[1] + 4 - Math.tan((j.tail * Math.PI) / 180) * 100 + Math.sin(f.time * 0.0016 + seed) * 16);
    tail.update(root0[0], root0[1], Math.atan2(aim[1] - root0[1], aim[0] - root0[0]), size, f.dt, f.time, f.wind * 0.3, Math.abs(s.tilt) < 20 ? oy - 14 * size : 1e5, f.gravity);
    const back = invert(body);
    const tp = tail.p.map(([x, y]) => apply(back, x, y) as P);
    set('tail', 'd', skin([rump, ...tp], [56, ...tp.map((_, i) => 48 * Math.pow(1 - i / tp.length, 0.8) + 4)]));
    set('tailShade', 'd', skin([rump, ...tp], [54, ...tp.map((_, i) => 46 * Math.pow(1 - i / tp.length, 0.8) + 4)], 0.96, 0.3));

    // --- what is bolted to and growing out of the back ---------------------------
    const along = (u: number): [P, number] => { const q = Math.min(3.999, u * 4); const i = Math.floor(q); return [mid(spine[i], spine[i + 1], q - i), angle(spine[i + 1], spine[i])]; };
    CRYSTALS.forEach(([u, k], i) => { const [[x, y], r] = along(u); set(`cry${i}`, 'transform', `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) translate(0 -98) scale(${k})`); });
    PLATES.forEach((u, i) => { const [[x, y], r] = along(u); set(`plate${i}`, 'transform', `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) translate(0 -68)`); });
    if (hide.kind === 'wraith') set('wing', 'transform', `translate(${f1(spine[3][0])} ${f1(spine[3][1] - 40)}) rotate(${f1(-8 + Math.sin(f.time * 0.012 + seed) * 26)}) scale(1.5)`);
    CRYSTALS.forEach((_, i) => set(`glow${i}`, 'opacity', (0.45 + 0.55 * Math.sin(f.time * 0.0024 + i * 0.9 + seed)).toFixed(2)));

    // --- skull and jaw: the head whips after the neck -----------------------------
    const base = spine[6];
    const lead = angle(spine[6], spine[5]);
    const m = past.current;
    if (f.dt > 0) {
      const w = m.last === null ? 0 : clamp((lead - m.last) / f.dt, -1.2, 1.2);
      for (let left = Math.min(48, f.dt); left > 0; left -= 8) { const h = Math.min(8, left); m.v += ((-w * 34 - m.snap) * 0.0007 - m.v * 0.022) * h; m.snap += m.v * h; }
      m.last = lead;
    }
    const roar = Math.sin(f.time * 0.034) * (j.jaw > 28 ? 2.2 : 0.7);
    const skull = chain(translate(base[0], base[1]), rotate(-s.skull * 0.5 + lead * 0.35 + m.snap), translate(236, 356));
    set('head', 'transform', svg(skull));
    set('jaw', 'transform', `rotate(${f1(-j.jaw - roar)} -252 -346)`);

    if (f.dt > 0 && s.landed !== null && s.landed !== m.landed) {
      // Only a landing that has just happened shakes the room.
      if (f.elapsed - s.landed < 60) {
        const power = Math.min(1.4, s.scale * 1.2);
        engine.fire({ at: 0, sfx: ['bigHit', 'step'], shake: 'heavy', kick: { angle: 90, power: power * 0.8 }, vfx: [{ type: 'dust', at: [s.x, s.y], amount: 1.3 * power }, { type: 'debris', at: [s.x - s.turn * 90, s.y - 10], amount: 0.9 * power }, { type: 'kickup', at: [s.x + 130, s.y], amount: 1.4, angle: -30 }, { type: 'kickup', at: [s.x - 130, s.y], amount: 1.4, angle: -150 }] });
      }
      m.landed = s.landed;
    }
    const pub = (k: string, mat: Mat, x: number, y: number) => engine.anchors.set(`${id}.${k}`, apply(mat, x, y));
    const head = chain(body, skull);
    const paw = at(s.legs[1].toe);
    const off = at(s.legs[3].toe);
    pub('head', head, -330, -370);
    pub('tip', head, -450, -330);
    pub('chest', body, spine[4][0], spine[4][1]);
    pub('hand', body, paw[0], paw[1]);
    pub('handB', body, off[0], off[1]);
    pub('tipB', body, off[0], off[1]);
    pub('feet', ground, 0, 0);
  });

  dress.current = (spell) => rimFilter(light, member.silhouette, spell);
  const leg = (i: number, far: boolean) => (
    <g key={i}>
      <path ref={bind(`leg${i}`)} fill={far ? hide.shade : hide.base} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path ref={bind(`legShade${i}`)} fill={INK} opacity={far ? 0.4 : 0.26} />
      <g ref={bind(`claws${i}`)}>
        <path d="M14,-20 C-10,-30 -34,-18 -44,-2 C-30,12 0,18 18,14Z" fill={far ? hide.shade : hide.base} stroke={INK} strokeWidth={4} />
        <path d="M-26,-18 C-52,-20 -70,-4 -76,18 C-60,8 -46,6 -30,4Z M-34,-6 C-54,0 -62,14 -62,30 C-48,18 -34,14 -22,10Z M-6,-26 C-28,-34 -52,-30 -64,-16 C-46,-16 -30,-12 -16,-8Z" fill="#e6dccb" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      </g>
    </g>
  );
  return (
    <svg ref={root} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" style={{ filter: dress.current(null) }} aria-hidden>
      <defs><radialGradient id="contact"><stop offset=".35" stopColor="#000" stopOpacity=".62" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
      <g ref={bind('shade')}><ellipse rx={100} ry={15} fill="url(#contact)" /></g>
      <g ref={bind('root')}>
        {leg(2, true)}{leg(3, true)}
        <path ref={bind('tail')} fill={hide.base} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <path ref={bind('tailShade')} fill={hide.shade} />
        {CRYSTALS.map((_, i) => (
          <g key={i} ref={bind(`cry${i}`)}><path d="M-22,24 L-12,-36 L2,-54 L18,-24 L24,24Z M10,24 L26,-22 L40,24Z" fill="#3c3a48" stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d="M-22,24 L-12,-36 L2,-54 L0,24Z" fill={hide.kind === 'hound' ? 'url(#prism)' : '#6a6880'} /><path ref={bind(`glow${i}`)} d="M-6,16 L0,-38 L10,16Z" fill={hide.glow} /></g>
        ))}
        {hide.kind === 'wraith' && <g ref={bind('wing')}><path d="M0,0 L60,-170 L190,-330 L176,-210 L300,-270 L236,-150 L350,-150 L230,-60 L120,20Z" fill="#2a1420" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M10,-10 L190,-330 M30,-20 L300,-270 M50,-10 L350,-150" stroke="#e6dccb" strokeWidth={11} strokeLinecap="round" /><path d="M60,-60 L160,-210 M90,-50 L230,-180" stroke={hide.glow} strokeWidth={6} opacity={0.9} /></g>}
        <path ref={bind('hide')} fill={hide.base} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path ref={bind('belly')} fill={hide.shade} />
        <path ref={bind('flank')} fill={INK} opacity={0.3} />
        {PLATES.map((_, i) => (
          <g key={i} ref={bind(`plate${i}`)}>
            <path d="M-46,-32 L40,-36 L50,30 L-4,46 L-52,24Z" fill={hide.kind === 'wraith' ? '#cbbfa8' : hide.kind ? '#221c26' : '#4d5463'} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M-46,-32 L40,-36 L42,-22 L-47,-17Z" fill={hide.kind === 'wraith' ? '#f4ecd8' : '#9aa5b9'} /><path d="M8,-34 L40,-36 L50,30 L16,40Z" fill={hide.kind === 'wraith' ? '#8a7c68' : '#2c313c'} />{hide.kind && <path d="M-40,14 L-10,2 L6,20 L40,6" stroke={hide.glow} strokeWidth={7} fill="none" />}
            <circle cx={-34} cy={12} r={5} fill="#aeb8ca" stroke={INK} strokeWidth={1.8} /><circle cx={34} cy={16} r={5} fill="#7b8598" stroke={INK} strokeWidth={1.8} />
          </g>
        ))}
        {leg(0, false)}{leg(1, false)}
        <g ref={bind('head')}>
          {hide.kind === 'hound' ? (
            <>
              {/* A war-hound: blunt muzzle, cropped ears, a collar of prism that was not its idea. */}
              <path d="M-178,-452 L-150,-548 L-112,-470 L-96,-520 L-82,-430 L-140,-380Z" fill={hide.shade} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-160,-460 L-148,-520 L-128,-468Z" fill={hide.glow} opacity={0.7} />
              <g ref={bind('jaw')}>
                <path d="M-214,-350 C-280,-318 -350,-306 -408,-320 C-416,-284 -350,-250 -216,-268Z" fill={hide.shade} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-226,-338 C-290,-312 -350,-306 -394,-312 C-360,-292 -290,-286 -226,-306Z" fill="#8a2a1c" />
                {[-396, -366, -336, -306].map((x, i) => <path key={x} d={`M${x},${-314 + i * 2} l7,${i ? -26 : -46} l15,${i ? 28 : 46}Z`} fill="#efe6d6" stroke={INK} strokeWidth={2.4} />)}
              </g>
              <path d="M-160,-440 C-200,-478 -262,-476 -298,-440 C-340,-436 -396,-428 -426,-404 C-444,-384 -440,-350 -420,-334 C-360,-336 -300,-330 -236,-312 C-196,-290 -160,-296 -146,-330 C-136,-370 -140,-416 -160,-440Z" fill={hide.base} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d="M-150,-350 C-230,-368 -330,-366 -434,-358 C-434,-344 -430,-338 -420,-334 C-360,-336 -300,-330 -236,-312 C-196,-290 -160,-296 -146,-330Z" fill={hide.shade} />
              <path d="M-426,-404 C-446,-402 -452,-380 -436,-372 L-406,-384Z" fill="#0a0709" stroke={INK} strokeWidth={3} />{[-412, -384, -356, -326, -298].map((x, i) => <path key={x} d={`M${x},-336 l8,${i === 1 ? 44 : 24} l14,${i === 1 ? -44 : -24}Z`} fill="#efe6d6" stroke={INK} strokeWidth={2.4} />)}
              <path d="M-316,-438 C-280,-470 -226,-476 -186,-452 L-206,-424 L-256,-416Z" fill="#221c26" stroke={INK} strokeWidth={4} /><path d="M-300,-416 L-246,-432 L-252,-404 L-290,-400Z" fill={hide.glow} stroke={INK} strokeWidth={4} /><path d="M-270,-426 L-266,-402" stroke={INK} strokeWidth={6} />
              <path d="M-410,-396 L-360,-404 L-340,-384 M-220,-404 L-196,-372 L-214,-344 L-180,-318" stroke={hide.glow} strokeWidth={5} fill="none" />
              <path d="M-156,-440 L-96,-452 L-74,-392 L-86,-320 L-136,-300 L-160,-340Z" fill="#33303c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />{[-432, -388, -342].map((y, i) => <path key={y} d={`M${-138 + i * 6},${y} l30,-18 l22,26 l-26,22Z`} fill="url(#prism)" stroke={INK} strokeWidth={3} />)}
            </>
          ) : (
            <>
          <g ref={bind('jaw')}>
            <path d="M-226,-352 C-300,-318 -390,-312 -452,-332 C-444,-292 -340,-258 -232,-276Z" fill={hide.shade} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-240,-338 C-310,-314 -380,-312 -434,-324 C-390,-304 -300,-300 -240,-314Z" fill="#7a1f2a" />
            {[-436, -408, -380, -352, -324, -298].map((x, i) => <path key={x} d={`M${x},${-324 + (i % 2) * 3} l6,${-24 - (i === 0 ? 14 : 0)} l14,${27 + (i === 0 ? 14 : 0)}Z`} fill="#efe6d6" stroke={INK} strokeWidth={2} />)}
          </g>
          <path d="M-190,-424 C-236,-440 -300,-442 -384,-412 C-430,-392 -470,-370 -474,-350 C-470,-334 -456,-332 -440,-334 C-380,-338 -320,-336 -258,-322 C-226,-296 -196,-286 -178,-300 C-160,-340 -166,-400 -190,-424Z" fill={hide.base} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M-190,-344 C-260,-362 -390,-356 -472,-350 C-470,-334 -456,-332 -440,-334 C-380,-338 -320,-336 -258,-322 C-226,-296 -196,-286 -178,-300Z" fill={hide.shade} />
          {[-450, -422, -394, -366, -338, -310].map((x, i) => <path key={x} d={`M${x},-336 l${10 - (i === 0 ? 4 : 0)},${30 + (i === 0 ? 16 : (i % 2) * 6)} l12,${-30 - (i === 0 ? 16 : (i % 2) * 6)}Z`} fill="#efe6d6" stroke={INK} strokeWidth={2} />)}
          {hide.kind && <><path d="M-352,-404 Q-316,-430 -270,-412 Q-300,-386 -346,-392Z" fill={hide.glow} stroke={INK} strokeWidth={4} /><path d="M-316,-418 L-306,-392" stroke={INK} strokeWidth={6} /><path d="M-446,-366 L-404,-384 L-384,-362 L-340,-372 M-240,-416 L-222,-380 L-240,-350 L-214,-322" stroke={hide.glow} strokeWidth={5} fill="none" /></>}
          {hide.kind === 'wraith' && <path d="M-470,-356 L-504,-420 L-436,-392 L-424,-470 L-380,-410 L-330,-480 L-316,-424Z" fill="#e6dccb" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
          {/* Skin has grown over the eye sockets. */}
          {!hide.kind && <path d="M-338,-402 q28,-20 60,-6 q-12,24 -52,20Z" fill={hide.shade} stroke={INK} strokeWidth={3} />}{!hide.kind && <path d="M-330,-395 l44,-5 M-324,-388 l32,-2" stroke={INK} strokeWidth={2} />}
          <path d="M-392,-408 C-360,-430 -300,-446 -250,-438 C-290,-428 -350,-412 -386,-394Z" fill="#4a4450" stroke={INK} strokeWidth={3} />
          <path d="M-460,-362 q8,-6 14,2" stroke={INK} strokeWidth={4} fill="none" />
          {[0, 1, 2].map((i) => <ellipse key={i} cx={-430 + i * 22} cy={-374 - i * 9} rx={5} ry={7} fill={hide.glow} stroke={INK} strokeWidth={1.6} />)}
          {/* Horned frill: hearing organs, always half raised. */}
          <path d="M-246,-432 C-218,-500 -160,-522 -96,-538 C-124,-488 -134,-440 -178,-400Z M-206,-408 C-160,-452 -118,-458 -66,-460 C-98,-420 -126,-384 -176,-366Z M-186,-370 C-150,-392 -116,-392 -76,-386 C-106,-356 -140,-336 -176,-332Z" fill="#4a4450" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
          <path d="M-226,-440 C-196,-484 -156,-504 -118,-520 M-190,-412 C-156,-438 -124,-446 -90,-450" stroke={hide.glow} strokeWidth={3} fill="none" opacity={0.5} />
            </>
          )}
        </g>
      </g>
    </svg>
  );
}
