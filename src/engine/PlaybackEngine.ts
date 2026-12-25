import type { Beat, Cue, Episode, FlashKind, Scene, ShakeTier } from '../types/episode';
import { FLOOR, PIVOT, framing, lensFor } from './CameraStage';
import { poseAt } from '../physics/ArticulatedBodyPhysicsEngine';
import { TAU, cameraAt, clamp, ramp, type Cam } from './math';

export type PlayMode = 'cinema' | 'step';

export interface FlatBeat extends Beat {
  duration: number;
  index: number;
  scene: Scene;
  sceneIndex: number;
  start: number;
}
export type Sweep = [tipX: number, tipY: number, handX: number, handY: number, chestX: number, chestY: number];
export interface Footing {
  /** Each sole in stage coordinates, and how far it is off the ground. */
  feet: { x: number; y: number; lift: number }[];
  /** Body size here, 1 = an ordinary adult on the actors' mark. */
  size: number;
  /** How much of their weight is on the floor. */
  weight: number;
  /** Which side the light is on, and how strongly it throws a shadow. */
  side: number; strong: number;
}
export interface Frame {
  /** Story time in ms. Stops on pause and hit-stop, so everything drawn from it freezes together. */
  time: number;
  dt: number;
  /** Real time during a hit-stop, 0 otherwise: the world is frozen but the struck still shudder. */
  ringing: number;
  elapsed: number;
  beat: FlatBeat;
  cam: Cam;
  flash: { kind: FlashKind; alpha: number; ink?: string } | null;
  /** Strength of the memory-erosion glitch, 0..1. */
  erosion: number;
  /** Push on hair and cloth, px per ms squared. Negative blows screen-left. */
  wind: number;
  /** The weight of the world: 1 normal, near 0 inside the Seal of Hours. */
  gravity: number;
  /** How soaked everyone is, 0..1. */
  wet: number;
}
export interface Snapshot { index: number; playing: boolean; mode: PlayMode; held: boolean; ended: boolean; rev: number }

const CARD_MS = { series: 7200, act: 3000, end: 7000 };
const SHAKE: Record<ShakeTier, number> = { light: 0.34, heavy: 0.7, cataclysm: 1 };
const FLASH_MS: Record<FlashKind, number> = { invert: 80, white: 520, ember: 380 };

/** Reading time for the longer of the two subtitle tracks, and never shorter than the last cue. */
const autoDuration = (b: Beat) => {
  const read = b.combat && !b.line ? 900 : b.line ? Math.max(2800, 1300 + Math.max(b.line.tl.length, b.line.en.length) * 56 + (b.line.at ?? 0)) : 3200;
  return Math.max(read, ...(b.cues ?? []).map((c) => c.at + 400));
};

export function flatten(ep: Episode): FlatBeat[] {
  const out: FlatBeat[] = [];
  let start = 0;
  const push = (scene: Scene, sceneIndex: number, b: Beat, duration: number) => {
    const cues = b.cues && [...b.cues].sort((x, y) => x.at - y.at);
    out.push({ ...b, cues, duration, index: out.length, scene, sceneIndex, start });
    start += duration;
  };
  ep.scenes.forEach((scene, si) => {
    if (scene.card) push(scene, si, { card: { ...scene.card, variant: 'act' }, cues: [{ at: 120, sfx: 'gong' }] }, CARD_MS.act);
    scene.beats.forEach((b) => push(scene, si, b, (b.combat && b.line ? Math.max(b.duration ?? 0, 700 + (b.line.at ?? 0) + b.line.tl.length * 58) : b.duration) ?? (b.card ? CARD_MS[b.card.variant] : autoDuration(b))));
  });
  const last = ep.scenes.length - 1;
  push(ep.scenes[last], last, {
    card: { ...ep.endCard, variant: 'end' },
    ambience: 'silence',
    cues: [{ at: 80, sfx: ['gong', 'bigHit'] }, { at: 900, sfx: 'kulintang' }],
  }, CARD_MS.end);
  return out;
}

/** Weight comes back all at once, and leaves like a held breath. */
export function weightOf(b: Beat, t: number) {
  const g = b.gravity ?? 1;
  if (typeof g === 'number') return g;
  return g.from + (g.to - g.from) * ramp(t, g.at, g.to > g.from ? 90 : 700);
}

export function wetOf(b: Beat, t: number) {
  const w = b.wet ?? 0;
  if (typeof w === 'number') return w;
  return w.from + (w.to - w.from) * ramp(t, w.at, w.dur ?? 1800);
}

/** Lenses that are aimed at one thing and must stay on it. */
const CLOSE = new Set<string>(['extreme_closeup', 'macro_footwork', 'manga_eye_cutin', 'clash_lock_closeup']);

/** Carries the lens around one spot or one person: they keep their size and their place in the frame while the world turns behind them. */
function circle(cam: Cam, beat: FlatBeat, elapsed: number) {
  const { round } = beat.camera!; const { hy, D } = lensFor(beat.cameraAngle);
  const who = typeof round === 'string' ? beat.cast?.find((m) => m.who === round) : undefined;
  if (typeof round === 'string' && !who) return;
  const s = who ? poseAt(who, elapsed).s : { x: round![0] as number, z: round![1] as number };
  const start = who ? { x: who.x, z: who.z ?? 0 } : s;
  const a = ((cam.orbit ?? 0) / 180) * Math.PI;
  const X = PIVOT + (s.x - PIVOT) * Math.cos(a) - s.z * Math.sin(a); const Z = (s.x - PIVOT) * Math.sin(a) + s.z * Math.cos(a);
  const k0 = D / Math.max(D * 0.3, D + start.z); const k = D / Math.max(D * 0.3, D + Z);
  const up = (hy + (FLOOR - hy) * k0 - cam.y) / k0;
  // Somebody on the move is kept in the middle, with a little more room ahead of them.
  cam.x = X + (who && Math.abs(s.x - start.x) + Math.abs(s.z - start.z) + Math.abs(cam.x - start.x) > 300 ? 0 : cam.x - start.x);
  cam.y = hy + (FLOOR - hy) * k - up * k;
  cam.zoom *= k0 / k;
}

export class PlaybackEngine {
  readonly beats: FlatBeat[];
  readonly total: number;
  /** Live world positions published by the rigs, e.g. "alab.tip". */
  readonly anchors = new Map<string, [number, number]>();
  /** The path of each blade since the last frame, by tip anchor: tip, hand and chest, oldest first. */
  readonly sweeps = new Map<string, Sweep[]>();
  /** Where everyone's feet are this frame, for the shadows on the floor. Written by the rigs, emptied by the stage. */
  readonly footing: Footing[] = [];
  /** How hair and cloth hung when the last shot was cut, by performer. */
  readonly hanging = new Map<string, { index: number; turn: number; hang: unknown }>();
  /** The strongest spell on stage, for the rim light on every body. Written by the stage after each frame. */
  spell: { x: number; y: number; rgb: string } | null = null;
  /** Reduced flashing and shake. */
  calm = false;
  /** While this returns true the beat waits: set by the voice engine so no actor is cut off. */
  hold: (() => boolean) | null = null;

  private index = 0;
  private elapsed = 0;
  private time = 0;
  private playing = false;
  private mode: PlayMode = 'cinema';
  private held = false;
  private ended = false;
  private nextCue = 0;
  private led = -1;
  private freeze = 0;
  private inked = -1e6;
  private trauma = 0;
  private tremor = { left: 0, power: 0 };
  private flash: { kind: FlashKind; left: number; ink?: string; total: number } | null = null;
  private erosion: { left: number; total: number } | null = null;
  private kick = { x: 0, y: 0, age: 1e6, decay: 120 };
  /** The lens chasing the fight, always a little late. */
  private chase = 0;
  private jolt = 1e6;
  private punch: { by: number; dur: number; left: number } | null = null;
  private gust = 0;
  private raf = 0;
  private last = 0;
  private snap: Snapshot;
  private subs = new Set<() => void>();
  private frameSubs = new Set<(f: Frame) => void>();
  private lateSubs = new Set<(f: Frame) => void>();
  private cueSubs = new Set<(c: Cue) => void>();
  private leadSubs = new Set<(b: FlatBeat) => void>();
  private cutSubs = new Set<(b: FlatBeat, seek: boolean) => void>();

  constructor(ep: Episode) {
    this.beats = flatten(ep);
    const l = this.beats[this.beats.length - 1];
    this.total = l.start + l.duration;
    this.snap = this.makeSnap(0);
  }

  // --- subscriptions -------------------------------------------------------
  subscribe = (fn: () => void) => { this.subs.add(fn); return () => { this.subs.delete(fn); }; };
  getSnapshot = () => this.snap;
  onFrame = (fn: (f: Frame) => void, late = false) => { const to = late ? this.lateSubs : this.frameSubs; to.add(fn); return () => { to.delete(fn); }; };
  onCue = (fn: (c: Cue) => void) => { this.cueSubs.add(fn); return () => { this.cueSubs.delete(fn); }; };
  /** The next shot's voice is due, ahead of its picture. */
  onLead = (fn: (b: FlatBeat) => void) => { this.leadSubs.add(fn); return () => { this.leadSubs.delete(fn); }; };
  onCut = (fn: (b: FlatBeat, seek: boolean) => void) => { this.cutSubs.add(fn); return () => { this.cutSubs.delete(fn); }; };

  // --- transport -----------------------------------------------------------
  start() {
    this.last = performance.now();
    const loop = (now: number) => { this.tick(now); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(this.raf);
  }
  play = () => { if (this.ended) this.go(0, 0, true); this.playing = true; this.emit(); };
  pause = () => { this.playing = false; this.emit(); };
  toggle = () => (this.playing ? this.pause() : this.play());
  setMode = (m: PlayMode) => { this.mode = m; this.held = false; this.emit(); };
  next = () => {
    if (this.index < this.beats.length - 1) this.go(this.index + 1, 0, false);
    else { this.ended = true; this.playing = false; this.emit(); }
  };
  advance = () => { if (this.ended) { this.play(); return; } this.playing = true; this.next(); };
  prev = () => this.go(Math.max(0, this.elapsed > 1200 ? this.index : this.index - 1), 0, true);
  seek = (ms: number) => {
    const t = clamp(ms, 0, this.total - 1);
    const b = [...this.beats].reverse().find((x) => x.start <= t) ?? this.beats[0];
    this.go(b.index, t - b.start, true);
  };
  position = () => this.beats[this.index].start + Math.min(this.elapsed, this.beats[this.index].duration);

  /** Fire a cue from outside the script (interactive hammer strikes). */
  fire = (c: Cue) => this.dispatch(c);

  /** Run the story clock forward synchronously: exact frames for checks or export, whatever the display rate. */
  advanceBy = (ms: number) => {
    const was = this.playing;
    this.playing = true;
    for (let t = 0; t < ms; t += 16) this.tick(this.last + 16);
    this.playing = was;
    this.last = performance.now();
  };

  private go(index: number, elapsed: number, seek: boolean) {
    this.index = index;
    if (seek) this.led = -1;
    this.elapsed = elapsed;
    this.held = this.ended = false;
    this.freeze = 0;
    this.flash = null;
    this.erosion = null;
    this.tremor.left = 0;
    this.punch = null;
    this.gust = 0;
    this.chase = 0;
    if (seek) { this.trauma = 0; this.kick.age = 1e6; }
    this.anchors.clear();
    this.sweeps.clear();
    this.spell = null;
    const cues = this.cues();
    this.nextCue = cues.findIndex((c) => c.at >= elapsed);
    if (this.nextCue < 0) this.nextCue = cues.length;
    this.cutSubs.forEach((f) => f(this.beats[index], seek));
    this.emit();
  }
  private cues() { return this.beats[this.index].cues ?? []; }

  private tick(now: number) {
    const real = clamp(now - this.last, 0, 100);
    this.last = now;
    let dt = this.playing ? real : 0;
    if (this.playing) {
      if (this.flash) { this.flash.left -= real; if (this.flash.left <= 0) this.flash = null; }
      if (this.erosion) { this.erosion.left -= real; if (this.erosion.left <= 0) this.erosion = null; }
      this.trauma = Math.max(0, this.trauma - real / 900);
      this.tremor.left = Math.max(0, this.tremor.left - real);
      this.kick.age += real;
      this.jolt += real;
      this.gust *= Math.exp(-real / 260);
      if (this.punch) { this.punch.left -= real; if (this.punch.left <= 0) this.punch = null; }
      if (this.freeze > 0) { this.freeze -= real; dt = 0; }
    }
    this.elapsed += dt;
    this.time += dt;
    const cues = this.cues();
    while (dt > 0 && this.nextCue < cues.length && cues[this.nextCue].at <= this.elapsed) this.dispatch(cues[this.nextCue++]);
    // J-cut: what comes next is heard before it is seen. In Step mode nobody knows when that will be.
    const next = this.beats[this.index + 1];
    if (dt > 0 && next && this.mode === 'cinema' && this.led !== next.index) {
      const left = this.beats[this.index].duration - this.elapsed;
      const ahead = Math.max(next.early?.ms ?? 0, next.line?.lead ?? 0);
      if (ahead && left <= ahead) {
        this.led = next.index;
        if (next.early) this.dispatch({ at: 0, sfx: next.early.sfx, gain: next.early.gain });
        if (next.line?.lead) this.leadSubs.forEach((f) => f(next));
      }
    }
    if (dt > 0 && this.elapsed >= this.beats[this.index].duration && !this.hold?.()) {
      // A fight is one held breath: Step mode stops at the talk, not between blows.
      if (this.mode === 'cinema' || this.beats[this.index].combat) this.next();
      else if (!this.held) { this.held = true; this.emit(); }
    }
    this.render(dt);
  }

  private render(dt: number) {
    const beat = this.beats[this.index];
    const cam = cameraAt(beat.camera ?? (beat.insert && beat.insert.id !== 'eye-cutin' ? undefined : framing(beat.cameraAngle)), this.elapsed, beat.duration);
    if (beat.camera?.round) circle(cam, beat, this.elapsed);
    // Handheld drift: the frame is never perfectly still.
    const t = this.time / 1000;
    cam.x += Math.sin(t * 0.53) * 5 + Math.sin(t * 0.91 + 1) * 3;
    cam.y += Math.cos(t * 0.47) * 4;
    if (this.punch) {
      // Leans in slowly while the blow is wound up, and lets go all at once.
      const k = 1 - this.punch.left / this.punch.dur;
      cam.zoom *= 1 + this.punch.by * (k < 0.82 ? k / 0.82 : (1 - k) / 0.18);
    }
    if (beat.combat && !beat.camera?.locked && !beat.insert && !CLOSE.has(beat.cameraAngle ?? '')) {
      let n = 0; let mid = 0;
      for (const m of beat.cast ?? []) { const p = this.anchors.get(`${m.key ?? m.who}.chest`); if (p && !m.blur && p[0] > -200 && p[0] < 1800) { mid += p[0]; n++; } }
      if (n) this.chase += (clamp((mid / n - cam.x) * 0.34, -120, 120) - this.chase) * (1 - Math.exp(-dt / 130));
      cam.x += this.chase;
      // Room for the whole blade: a cut that leaves the frame is a cut nobody sees.
      cam.zoom = Math.max(1, cam.zoom * 0.86);
      cam.y += (Math.max(cam.y, 486) - cam.y) * 0.8;
    }
    if (this.jolt < 420 && !this.calm) {
      // The whole frame is knocked closer, and off its level, for as long as the blow rings.
      const e = Math.exp(-this.jolt / 105);
      cam.zoom *= 1 + 0.075 * e;
      cam.rot += 1.7 * e * Math.cos(this.jolt * 0.024) * (this.kick.x > 0 ? 1 : -1);
    }
    if (this.kick.age < 700) {
      const k = this.kick.age;
      const e = Math.exp(-k / this.kick.decay) * Math.cos(k * 0.019) * (this.calm ? 0.25 : 1);
      cam.x += this.kick.x * e;
      cam.y += this.kick.y * e;
    }
    if (!this.calm) {
      const tremor = this.tremor.left > 0 ? this.tremor.power * Math.min(1, this.tremor.left / 400) : 0;
      const k = Math.min(1, this.trauma * this.trauma + tremor * 0.3);
      if (k > 0.001) {
        const n = this.last / 1000;
        cam.x += k * 46 * Math.sin(n * 61) * Math.cos(n * 23);
        cam.y += k * 38 * Math.sin(n * 53 + 2);
        cam.rot += k * 2.2 * Math.sin(n * 41);
      }
    }
    const fl = this.flash;
    const flash = fl ? { kind: fl.kind, alpha: fl.kind === 'invert' ? 1 : clamp(fl.left / FLASH_MS[fl.kind]) * (fl.kind === 'ember' ? 0.7 : 1), ...(fl.ink && fl.left < fl.total * 0.5 && { ink: fl.ink }) } : null;
    const er = this.erosion;
    // In at once, held, and gone inside the last quarter.
    const erosion = er ? clamp((er.total - er.left) / 60) * clamp(er.left / (er.total * 0.25)) : 0;
    const f: Frame = { time: this.time, dt, ringing: this.freeze > 0 ? this.last : 0, elapsed: this.elapsed, beat, cam, flash, erosion, wind: this.windAt(beat, t), gravity: weightOf(beat, this.elapsed), wet: wetOf(beat, this.elapsed) };
    this.sweeps.clear();
    this.frameSubs.forEach((s) => s(f));
    this.lateSubs.forEach((s) => s(f));
  }

  /** Steady air for the weather, plus whatever the last explosion is still pushing. */
  private windAt(b: FlatBeat, t: number) {
    const air = b.ambient ?? b.scene.ambient ?? [];
    const place = b.locationId ?? b.backdrop?.id ?? b.scene.backdrop.id;
    const steady = air.includes('storm') ? -0.00062 : air.includes('rain') ? -0.0004 : place.includes('forge') ? 0.00007 : -0.00011;
    return (steady + (b.wind ?? 0)) * (0.72 + 0.28 * Math.sin(t * 0.9) + 0.2 * Math.sin(t * 2.3 + 1)) + this.gust;
  }

  private dispatch(c: Cue) {
    if (c.kick) {
      const a = (c.kick.angle / 360) * TAU;
      this.kick = { x: -Math.cos(a) * 74 * c.kick.power, y: -Math.sin(a) * 60 * c.kick.power, age: 0, decay: Math.max(30, (c.kick.decay ?? 360) / 3) };
    }
    if (c.punch) this.punch = { ...c.punch, left: c.punch.dur };
    for (const v of c.vfx ? (Array.isArray(c.vfx) ? c.vfx : [c.vfx]) : []) {
      const push = { blaze: 0.0006, firestorm: 0.0012, wave: 0.0014, impact: 0.0013, gale: 0.0019, steam: 0.0009, ashBurst: 0.0006, choir: 0.001 }[v.type as 'blaze'];
      if (push) this.gust = push * Math.min(1.6, v.amount ?? 1) * (v.angle !== undefined ? Math.sign(Math.cos((v.angle / 360) * TAU)) || 1 : -1);
    }
    if (c.shake) this.trauma = Math.min(1, this.trauma + (typeof c.shake === 'string' ? SHAKE[c.shake] : c.shake));
    if (c.shake === 'cataclysm') this.tremor = { left: 1100, power: 0.9 };
    if (c.tremor) this.tremor = { left: c.tremor.dur, power: c.tremor.power };
    // Ink frames are punctuation: a second one straight after the first says nothing.
    const again = c.flash === 'invert' && this.time - this.inked < 1500;
    if (c.flash === 'invert' && !again) this.inked = this.time;
    if (c.flash && !this.calm && !again) { const left = c.flash === 'invert' && c.hitStop ? c.hitStop : FLASH_MS[c.flash]; this.flash = { kind: c.flash, left, total: left, ink: c.ink }; }
    if (c.hitStop) { this.freeze = c.hitStop; if (c.hitStop >= 70) this.jolt = 0; }
    if (c.erosion) this.erosion = { left: c.erosion, total: c.erosion };
    this.cueSubs.forEach((f) => f(c));
  }
  private makeSnap(rev: number): Snapshot {
    return { index: this.index, playing: this.playing, mode: this.mode, held: this.held, ended: this.ended, rev };
  }
  private emit() { this.snap = this.makeSnap(this.snap.rev + 1); this.subs.forEach((f) => f()); }
}
