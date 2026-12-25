import { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { BackdropSpec, Cue, Grade } from '../types/episode';
import { circled, lensFor, motionBlur, paintScars, type LiveScar } from '../engine/CameraStage';
import type { FlatBeat, PlaybackEngine } from '../engine/PlaybackEngine';
import { useEngine, useFrame, usePlayback } from '../engine/context';
import { Fx } from '../engine/Fx';
import { BLOOM_H, BLOOM_W, HighFantasyRenderer } from '../engine/HighFantasyRenderer';
import { H, W, ramp } from '../engine/math';
import { paintBackdrop, paintForeground, type Shot } from '../engine/backdrops';
import { BeastRig } from '../rigs/BeastRig';
import { Rig } from '../rigs/Rig';
import { HIDES } from '../rigs/creatures';
import { RigDefs } from '../rigs/designs';
import { Insert, OVERLAYS } from './Inserts';
import { TitleCardView } from './TitleCardView';

const GRADES: Record<Grade, { color: string; blend: 'color' | 'multiply' | 'soft-light'; opacity: number }[]> = {
  none: [],
  sepia: [{ color: '#9a5f28', blend: 'color', opacity: 0.88 }, { color: '#e0a860', blend: 'soft-light', opacity: 0.5 }],
  cold: [{ color: '#5b78b8', blend: 'soft-light', opacity: 0.6 }],
  crimson: [{ color: '#c01c22', blend: 'soft-light', opacity: 0.7 }],
  gold: [{ color: '#ffb84a', blend: 'soft-light', opacity: 0.45 }],
  dim: [{ color: '#2a2436', blend: 'multiply', opacity: 0.62 }],
};

const placeOf = (b: FlatBeat) => b.locationId ?? b.backdrop?.id ?? b.scene.backdrop.id;
const listScars = (c: Cue) => (!c.scar ? [] : Array.isArray(c.scar) ? c.scar : [c.scar]);
/** Everything this scene has already broken in this place, oldest first. */
const damageBefore = (engine: PlaybackEngine, b: FlatBeat): LiveScar[] =>
  engine.beats.slice(0, b.index).filter((x) => x.sceneIndex === b.sceneIndex && placeOf(x) === placeOf(b))
    .flatMap((x) => (x.cues ?? []).flatMap((c) => listScars(c).map((scar) => ({ scar, age: b.start - x.start - c.at, view: x.view }))));

/** Draw order: scenery > lasting damage > actors > foreground and weather > insert > effects > grade > flash. */
export function Stage() {
  const engine = useEngine();
  const { index } = usePlayback();
  const beat = engine.beats[index];
  const { scene } = beat;
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const top = useRef<HTMLCanvasElement>(null);
  const bloom = useRef<HTMLCanvasElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const mono = useRef<HTMLDivElement>(null);
  const insert = useRef<HTMLDivElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const fx = useMemo(() => new Fx(engine.anchors, engine.sweeps), [engine]);
  const radiance = useMemo(() => new HighFantasyRenderer(), []);
  const damage = useMemo(() => damageBefore(engine, beat), [engine, beat]);

  useEffect(() => {
    const offCue = engine.onCue((c) => fx.cue(engine.calm && c.vfx ? { ...c, vfx: (Array.isArray(c.vfx) ? c.vfx : [c.vfx]).filter((v) => v.type !== 'impact') } : c));
    const offCut = engine.onCut(() => fx.clear());
    return () => { offCue(); offCut(); };
  }, [engine, fx]);

  /** Drawn at the size it is shown, then finer or coarser until the picture runs smoothly. */
  const pace = useRef({ q: 0, cap: 1, last: 0, slow: 0, n: 0 });
  useFrame((f) => {
    const b = f.beat;
    const pc = pace.current;
    const now = performance.now();
    if (f.dt > 0 && now - pc.last < 200) {
      pc.slow += now - pc.last;
      if (++pc.n === 45) { const ms = pc.slow / 45; if (ms > 25) pc.cap = Math.max(0.5, pc.cap * 0.84); else if (ms < 17.5 && pc.cap < 1) pc.cap = Math.min(1, pc.cap * 1.09); pc.n = pc.slow = 0; }
    }
    pc.last = now;
    const shown = ((back.current?.clientWidth ?? W) * Math.min(2, window.devicePixelRatio || 1)) / W;
    pc.q = Math.max(0.4, Math.min(1, shown) * pc.cap);
    const pen = (c: HTMLCanvasElement | null, wipe: boolean) => {
      const ctx = c?.getContext('2d');
      if (!c || !ctx) return null;
      const w = Math.round(W * pc.q);
      if (c.width !== w) { c.width = w; c.height = Math.round(H * pc.q); }
      ctx.setTransform(pc.q, 0, 0, pc.q, 0, 0);
      if (wipe) ctx.clearRect(0, 0, W, H);
      return ctx;
    };
    const spec: BackdropSpec = b.card ? { id: 'void', color: b.card.variant === 'act' ? '120,40,20' : '150,34,26' } : { ...b.scene.backdrop, ...b.backdrop, ...(b.locationId && { id: b.locationId }) };
    const lens = lensFor(b.cameraAngle);
    const covered = !!b.insert && !OVERLAYS.has(b.insert.id);
    fx.warp = (x, y) => { const [a, c] = circled(f.cam, lens, x, y); return [a, c]; };
    fx.weight = f.gravity;
    fx.update(f.dt);
    const ctxB = pen(back.current, false);
    const ctxF = pen(front.current, true);
    // Only a full-frame insert needs effects on a sheet of their own.
    const split = !!b.insert;
    if (top.current) top.current.style.display = split ? '' : 'none';
    const ctxT = split ? pen(top.current, true) : ctxF;
    if (ctxB && !covered) {
      const shot: Shot = { ctx: ctxB, cam: f.cam, time: f.time, elapsed: f.elapsed, spec, lens, split: b.cameraAngle === 'split_level_vertical', view: b.view ?? 0 };
      paintBackdrop(shot);
      if (!b.card && b === beat) {
        const live = (b.cues ?? []).flatMap((c) => (c.at <= f.elapsed ? listScars(c).map((scar) => ({ scar, age: f.elapsed - c.at, view: b.view })) : []));
        paintScars(ctxB, f.cam, lens, [...damage.map((d) => ({ ...d, age: d.age + f.elapsed })), ...live], f.time, b.view);
      }
      fx.floor(ctxB, f.cam, Math.max(0.12, Math.min(0.62, (850 - lens.hy) / 1500)));
      if (lens.smear) motionBlur(ctxB, lens.smear);
      const el = back.current!;
      // When the shot is about the floor, the floor is in focus.
      const soft = f.cam.y > 640 && spec.runeSteps ? 0 : lens.blur;
      const blur = soft ? `blur(${(soft * el.clientWidth / W).toFixed(2)}px)` : '';
      if (el.style.filter !== blur) el.style.filter = blur;
      if (ctxF) {
        paintForeground({ ...shot, ctx: ctxF });
        fx.weather(ctxF, f.cam, f.time, b.card ? ['embers', 'rocks'] : b.ambient ?? b.scene.ambient ?? []);
      }
    }
    if (ctxT) fx.draw(ctxT, f.cam, f.time);
    const shining = fx.lights();
    engine.spell = radiance.dominant(shining);
    const ctxL = bloom.current?.getContext('2d');
    if (ctxL) radiance.paint(ctxL, f, spec.id, shining, engine.anchors, covered || !!b.card);
    if (insert.current) insert.current.style.transform = b.insert && OVERLAYS.has(b.insert.id) ? '' : `translate(${-(f.cam.x - 800) / 16}%, ${-(f.cam.y - 450) / 9}%) rotate(${f.cam.rot}deg) scale(1.05)`;
    const before = engine.beats[b.index - 1];
    const opens = !before || !!before.card || !!b.card;
    if (fade.current) fade.current.style.opacity = opens ? String(1 - ramp(f.elapsed, 0, 700)) : '0';
    const mn = mono.current;
    if (mn) {
      mn.style.display = f.erosion > 0 ? '' : 'none';
      if (f.erosion > 0) mn.style.backdropFilter = `grayscale(${f.erosion}) brightness(${1 - f.erosion * 0.22}) contrast(${1 + f.erosion * 0.18}) blur(${(f.erosion * 1.6).toFixed(1)}px)`;
    }
    const fl = flash.current;
    if (fl) {
      const impact = f.flash?.kind === 'invert';
      fl.style.display = f.flash ? '' : 'none';
      fl.style.opacity = f.flash ? String(f.flash.alpha) : '0';
      // Impact frame: the drawing drops to raw black and white ink for 80 ms.
      fl.style.backdropFilter = impact ? 'grayscale(1) contrast(7) brightness(1.5) invert(1)' : 'none';
      // Its second half floods with the colour of whoever landed it.
      fl.style.mixBlendMode = impact && f.flash?.ink ? 'multiply' : 'normal';
      fl.style.background = impact ? f.flash?.ink ?? 'transparent' : f.flash?.kind === 'ember' ? '#ff9a3c' : '#fff';
    }
  }, true);

  const light = { ...scene.light, ...beat.light };
  // The fire stays where it is: seen from the other side of the room it lights the other cheek.
  if (Math.cos(((beat.view ?? 0) * Math.PI) / 180) < -0.2 && beat.light?.side === undefined) light.side = light.side === -1 ? 1 : -1;
  const grade = GRADES[beat.grade ?? scene.grade ?? 'none'];
  const line = beat.line;

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <RigDefs />
      <canvas ref={back} width={W} height={H} className="absolute inset-0 h-full w-full" />
      {!beat.card && (!beat.insert || OVERLAYS.has(beat.insert.id)) && beat.cast?.map((m) => (HIDES[m.who] ? <BeastRig key={`${index}-${m.key ?? m.who}`} member={m} light={light} /> : (
        <Rig
          key={`${index}-${m.key ?? m.who}`}
          member={m}
          light={light}
          speaking={line?.speaker === m.who && line.style !== 'thought' && line.style !== 'sound' ? { from: line.at ?? 150, chars: line.tl.length } : null}
        />
      )))}
      <canvas ref={front} width={W} height={H} className="absolute inset-0 h-full w-full" />
      <canvas ref={bloom} width={BLOOM_W} height={BLOOM_H} className="pointer-events-none absolute inset-0 h-full w-full" style={{ mixBlendMode: 'screen' }} />
      {beat.insert && <div ref={insert} className="absolute inset-0"><Insert key={index} spec={beat.insert} /></div>}
      <canvas ref={top} width={W} height={H} className="pointer-events-none absolute inset-0 h-full w-full" />
      {grade.map((g, i) => <div key={i} className="absolute inset-0" style={{ background: g.color, mixBlendMode: g.blend, opacity: g.opacity }} />)}
      <div ref={mono} className="absolute inset-0" style={{ display: 'none' }} />
      <div className="vignette absolute inset-0" />
      <AnimatePresence>{beat.card && <TitleCardView key={index} card={beat.card} />}</AnimatePresence>
      {/* Scene changes fade up from black; cuts inside a scene are hard. */}
      <div ref={fade} className="absolute inset-0 bg-black opacity-0" />
      <div ref={flash} className="absolute inset-0 opacity-0" />
      <div className="absolute inset-x-0 top-0 h-[5.5%] bg-black" />
      <div className="absolute inset-x-0 bottom-0 h-[5.5%] bg-black" />
    </div>
  );
}
