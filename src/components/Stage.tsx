import { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { BackdropSpec, Cue, Grade } from '../types/episode';
import { circled, lensFor, motionBlur, paintScars, type LiveScar } from '../engine/CameraStage';
import { softness } from '../engine/CinematographyEngine';
import { joinOf, lineOf, placeOf } from '../engine/continuity';
import { paintFooting } from '../engine/footing';
import { PaintedLight } from '../engine/PaintedLight';
import type { FlatBeat, PlaybackEngine } from '../engine/PlaybackEngine';
import { TOUCH } from '../screen';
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

const listScars = (c: Cue) => (!c.scar ? [] : Array.isArray(c.scar) ? c.scar : [c.scar]);
/** Everything this scene has already broken in this place, oldest first. */
const damageBefore = (engine: PlaybackEngine, b: FlatBeat): LiveScar[] =>
  engine.beats.slice(0, b.index).filter((x) => x.sceneIndex === b.sceneIndex && placeOf(x) === placeOf(b))
    .flatMap((x) => (x.cues ?? []).flatMap((c) => listScars(c).map((scar) => ({ scar, age: b.start - x.start - c.at, view: x.view }))));

/** The whole picture as it is this instant, for the next shot to come out of. */
function still(from: HTMLElement) {
  const copy = from.cloneNode(true) as HTMLElement;
  const was = from.querySelectorAll('canvas');
  copy.querySelectorAll('canvas').forEach((c, i) => { if (was[i].width && was[i].style.display !== 'none' && was[i].style.visibility !== 'hidden') c.getContext('2d')?.drawImage(was[i], 0, 0); });
  return copy;
}
/** How long each way of joining two shots takes: when the old picture is gone, and when it is over. */
const JOIN_MS = { cut: [0, 0], match: [0, 0], echo: [1500, 1500], dissolve: [900, 900], black: [420, 1050] } as const;
let grainUrl = '';
/** Film grain. */
function grain() {
  if (grainUrl) return grainUrl;
  const e = document.createElement('canvas'); e.width = e.height = 220;
  const c = e.getContext('2d')!; const d = c.createImageData(220, 220);
  for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (Math.random() + Math.random() - 1) * 120; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  c.putImageData(d, 0, 0);
  return (grainUrl = e.toDataURL());
}

/** Draw order: scenery > lasting damage > actors > foreground and weather > insert > effects > grade > flash. */
export function Stage() {
  const engine = useEngine();
  const { index } = usePlayback();
  const beat = engine.beats[index];
  const { scene } = beat;
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const set = useRef<HTMLDivElement>(null);
  const oil = useRef<HTMLCanvasElement>(null);
  const layers = useRef<HTMLDivElement>(null);
  const past = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const paint = useRef<PaintedLight | null>(null);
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
    const offCut = engine.onCut((b, seek) => {
      fx.clear();
      const how = seek ? 'cut' : joinOf(engine.beats, b.index);
      // Still the old picture here: React draws the new shot after this.
      past.current?.replaceChildren(...(JOIN_MS[how][1] && layers.current ? [still(layers.current)] : []));
    });
    return () => { offCue(); offCut(); };
  }, [engine, fx]);
  useEffect(() => {
    const p = (paint.current = oil.current && new PaintedLight(oil.current));
    return () => { paint.current = null; p?.dispose(); };
  }, []);

  /** Drawn at the size it is shown, then finer or coarser until the picture runs smoothly. */
  const pace = useRef({ q: 0, cap: TOUCH ? 0.75 : 1, last: 0, slow: 0, n: 0 });
  useFrame((f) => {
    const b = f.beat;
    const pc = pace.current;
    const now = performance.now();
    if (f.dt > 0 && now - pc.last < 200) {
      pc.slow += now - pc.last;
      if (++pc.n === 45) { const ms = pc.slow / 45; if (ms > 25) pc.cap = Math.max(0.5, pc.cap * 0.84); else if (ms < 17.5 && pc.cap < 1) pc.cap = Math.min(1, pc.cap * 1.09); pc.n = pc.slow = 0; }
    }
    pc.last = now;
    const shown = ((back.current?.clientWidth ?? W) * Math.min(TOUCH ? 1.5 : 2, window.devicePixelRatio || 1)) / W;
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
    fx.warp = (x, y, z = 0) => circled(f.cam, lens, x, y, z);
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
      if (!b.card) paintFooting(ctxB, f.cam, lens, engine.footing);
      if (lens.smear) motionBlur(ctxB, lens.smear);
      const done = !b.card && !!paint.current?.paint(back.current!, f.cam, b.combat ? 0.95 : 1.25, b.combat ? 0.2 : 0.3);
      if (oil.current) oil.current.style.visibility = done ? '' : 'hidden';
      back.current!.style.visibility = done ? 'hidden' : '';
      const el = set.current!;
      // When the shot is about the floor, the floor is in focus.
      const soft = softness(b, 'place', f.elapsed) ?? (f.cam.y > 640 ? 0 : lens.blur * (1 - 0.6 * ramp(f.cam.y, 470, 170)));
      // In a fight the room steps back, so that bodies and steel are the brightest things in it.
      const blur = `${soft ? `blur(${(soft * el.clientWidth / W).toFixed(2)}px)` : ''}${b.combat && b.cast?.length ? ` brightness(${(b.room ?? 0.58) * (1 - (b.drain ?? 0) * 0.5)}) saturate(${(b.room === undefined ? 0.55 : 0.9) * (1 - (b.drain ?? 0))})` : ''}`;
      if (el.style.filter !== blur) el.style.filter = blur;
      if (ctxF) {
        paintForeground({ ...shot, ctx: ctxF });
        fx.weather(ctxF, f.cam, f.time, b.card ? ['embers', 'rocks'] : b.ambient ?? b.scene.ambient ?? []);
      }
    }
    engine.footing.length = 0;
    if (ctxT) fx.draw(ctxT, f.cam, f.time);
    const shining = fx.lights();
    engine.spell = radiance.dominant(shining);
    const ctxL = bloom.current?.getContext('2d');
    if (ctxL) radiance.paint(ctxL, f, spec.id, shining, engine.anchors, covered || !!b.card);
    if (insert.current) insert.current.style.transform = b.insert && OVERLAYS.has(b.insert.id) ? '' : `translate(${-(f.cam.x - 800) / 16}%, ${-(f.cam.y - 450) / 9}%) rotate(${f.cam.rot}deg) scale(1.05)`;
    const join = joinOf(engine.beats, b.index);
    const [gone, over] = JOIN_MS[join];
    const old = past.current;
    const kept = !!old?.firstChild;
    if (old && kept) {
      if (f.elapsed >= gone) { old.replaceChildren(); old.style.transform = ''; }
      else old.style.opacity = join === 'dissolve' || join === 'echo' ? String(1 - ramp(f.elapsed, join === 'echo' ? 200 : 0, gone - (join === 'echo' ? 200 : 0))) : '1';
    }
    // Both pictures ride on one push of the lens. Nothing ever slides across the frame.
    const riding = kept && f.elapsed < gone && join === 'echo';
    const sheet = layers.current;
    if (sheet && old && (riding || sheet.style.transform)) {
      const p = riding ? ramp(f.elapsed, 0, gone, 'inOut') : 1;
      const [ex, ey] = b.echo?.at ?? [0.5, 0.5];
      sheet.style.transformOrigin = old.style.transformOrigin = `${ex * 100}% ${ey * 100}%`;
      sheet.style.transform = !riding ? '' : `scale(${(1.14 - 0.14 * p).toFixed(4)})`;
      if (riding) old.style.transform = `scale(${(1 + 0.2 * p).toFixed(4)})`;
    }
    if (glow.current) {
      const on = riding && b.echo;
      glow.current.style.display = on ? '' : 'none';
      if (on) {
        glow.current.style.background = `radial-gradient(circle at ${on.at[0] * 100}% ${on.at[1] * 100}%, rgba(${on.color},.9), rgba(${on.color},.28) 16%, transparent 46%)`;
        glow.current.style.opacity = String(Math.sin(Math.PI * Math.min(1, f.elapsed / gone)) * 0.8);
      }
    }
    if (fade.current) {
      const black = !b.index || (join === 'black' && f.elapsed < over + 200);
      fade.current.style.opacity = !black ? '0' : kept && f.elapsed < gone ? String(ramp(f.elapsed, 0, gone - 40)) : String(1 - ramp(f.elapsed, b.index ? gone : 0, 630));
    }
    if (film.current) { const n = Math.floor(f.time / 83); film.current.style.backgroundPosition = `${(n * 67) % 220}px ${(n * 131) % 220}px`; }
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
  const { line, carried } = lineOf(engine.beats, index);
  const cast = useMemo(() => [...(beat.cast ?? [])].sort((a, b) => (b.z ?? 0) - (a.z ?? 0)), [beat]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <RigDefs />
      <div ref={layers} className="absolute inset-0 isolate">
      <div ref={set} className="absolute inset-0" style={{ zIndex: -9999 }}>
        <canvas ref={back} width={W} height={H} className="absolute inset-0 h-full w-full" />
        <canvas ref={oil} width={W} height={H} className="absolute inset-0 h-full w-full" />
      </div>
      {!beat.card && (!beat.insert || OVERLAYS.has(beat.insert.id)) && cast.map((m) => (HIDES[m.who] ? <BeastRig key={`${index}-${m.key ?? m.who}`} member={m} light={light} /> : (
        <Rig
          key={`${index}-${m.key ?? m.who}`}
          member={m}
          light={light}
          speaking={line?.speaker === m.who && line.style !== 'thought' && line.style !== 'sound' ? { from: carried ? -1e5 : line.at ?? 150, chars: line.tl.length } : null}
        />
      )))}
      <canvas ref={front} width={W} height={H} className="absolute inset-0 h-full w-full" />
      <canvas ref={bloom} width={BLOOM_W} height={BLOOM_H} className="pointer-events-none absolute inset-0 h-full w-full" style={{ mixBlendMode: 'screen' }} />
      {beat.insert && <div ref={insert} className="absolute inset-0"><Insert key={index} spec={beat.insert} /></div>}
      <canvas ref={top} width={W} height={H} className="pointer-events-none absolute inset-0 h-full w-full" />
      {grade.map((g, i) => <div key={i} className="absolute inset-0" style={{ background: g.color, mixBlendMode: g.blend, opacity: g.opacity * (beat.combat ? 0.34 : 1) }} />)}
      <div ref={mono} className="absolute inset-0" style={{ display: 'none' }} />
      <div className="vignette absolute inset-0" />
      </div>
      <div ref={past} className="pointer-events-none absolute inset-0" />
      <div ref={glow} className="pointer-events-none absolute inset-0" style={{ display: 'none', mixBlendMode: 'screen' }} />
      <AnimatePresence>{beat.card && <TitleCardView key={index} card={beat.card} />}</AnimatePresence>
      <div ref={film} className="pointer-events-none absolute inset-0" style={{ backgroundImage: `url(${grain()})`, opacity: 0.1, mixBlendMode: 'overlay' }} />
      <div ref={fade} className="absolute inset-0 bg-black opacity-0" />
      <div ref={flash} className="absolute inset-0 opacity-0" />
      <div className="absolute inset-x-0 top-0 h-[5.5%] bg-black" />
      <div className="absolute inset-x-0 bottom-0 h-[5.5%] bg-black" />
    </div>
  );
}
