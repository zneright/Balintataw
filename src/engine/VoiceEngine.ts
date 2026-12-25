import type { AcousticEnv, Line } from '../types/episode';
import { clamp } from './math';

/**
 * Plays the characters' voices. Every line is a finished audio file, made ahead
 * of time by tools/voices.py; nothing is synthesised in the browser. A line
 * without a file is silent, and the subtitles carry it.
 *
 * Tagalog lives in /audio/<lineId>.mp3 and English in /audio/en/<lineId>.mp3. A line that
 * is not recorded in the chosen language is played in the other one rather than dropped.
 */
export type VoiceLang = 'tl' | 'en';
interface Clip { el: HTMLAudioElement; url: string }
interface Current { line: Line; offset: number; clip: Clip | null; started: boolean; done: boolean; /** Heard before its shot is seen. */ early?: boolean }

interface Room {
  /** Tail length in seconds, and how sharply it decays. */
  secs: number; decay: number;
  /** Gap before the first reflection, in ms. */
  pre: number;
  /** 0 = bright stone, 1 = dull. Rises along the tail. */
  damp: number;
  /** Discrete early reflections: [ms, level]. */
  early: [number, number][];
  /** Fades in instead of starting hard: a voice inside the head. */
  swell?: boolean;
  dry: number; wet: number;
  /** Rumble cut and air cut, in Hz. */
  low: number; high: number;
}
const ROOMS: Record<AcousticEnv, Room> = {
  forge: { secs: 0.75, decay: 4, pre: 7, damp: 0.5, early: [[11, 0.5], [19, 0.35], [31, 0.25]], dry: 1, wet: 0.2, low: 85, high: 11000 },
  cavern: { secs: 3.4, decay: 2.6, pre: 46, damp: 0.72, early: [[62, 0.45], [118, 0.3], [205, 0.22]], dry: 0.92, wet: 0.42, low: 80, high: 9500 },
  open_sky: { secs: 0.5, decay: 6, pre: 18, damp: 0.35, early: [[240, 0.16]], dry: 1, wet: 0.09, low: 110, high: 14000 },
  storm_plaza: { secs: 1.6, decay: 3.4, pre: 30, damp: 0.6, early: [[88, 0.3], [171, 0.2]], dry: 1, wet: 0.2, low: 110, high: 10500 },
  whisper_mind: { secs: 2.1, decay: 2.2, pre: 0, damp: 0.3, early: [], swell: true, dry: 0.8, wet: 0.6, low: 170, high: 7200 },
};

function impulse(ctx: BaseAudioContext, r: Room) {
  const rate = ctx.sampleRate;
  const pre = (r.pre / 1000) * rate;
  const buf = ctx.createBuffer(2, Math.ceil(pre + r.secs * rate), rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < d.length - pre; i++) {
      const k = i / (d.length - pre);
      const a = 1 - Math.min(0.97, r.damp * (0.55 + 0.6 * k));
      lp += a * (Math.random() * 2 - 1 - lp);
      d[Math.floor(pre + i)] = lp * Math.pow(1 - k, r.decay) * (r.swell ? Math.min(1, k * 7) : 1);
    }
    r.early.forEach(([ms, g], i) => { const at = Math.floor(((ms + (ch ? i + 1 : 0)) / 1000) * rate); if (at < d.length) d[at] += g; });
  }
  return buf;
}

async function fetchAudio(url: string): Promise<Blob | null> {
  try {
    const r = await fetch(url);
    // Dev servers and SPA hosts answer a missing file with the app's own HTML page.
    if (!r.ok || (r.headers.get('content-type') ?? '').includes('text/html')) return null;
    return await r.blob();
  } catch { return null; }
}

export class VoiceEngine {
  /** Live loudness of the voice, 0..1. Drives mouths, jaws and the speech glow. */
  vocalAmplitude = 0;

  private clips = new Map<string, Promise<Clip | null>>();
  private rooms = new Map<AcousticEnv, AudioNode>();
  private analyser: AnalyserNode;
  private samples: Float32Array<ArrayBuffer>;
  private cur: Current | null = null;
  private lang: VoiceLang = 'tl';
  private wasSpeaking = false;
  private loudest = 0.05;
  /** Last playhead position, and when it last moved: a stalled clip must never hold the story. */
  private head = { at: 0, since: 0 };

  constructor(private ctx: AudioContext, private out: AudioNode, private onSpeaking: (on: boolean) => void) {
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 1024;
    this.samples = new Float32Array(this.analyser.fftSize);
  }

  /** True while an actor is audible. */
  get speaking() { const c = this.cur; return this.ctx.state === 'running' && !!c?.clip && c.started && !c.done && !c.clip.el.paused; }
  /** A beat may not cut away in the middle of a sentence, nor on its very last syllable. */
  holds = () => {
    const c = this.cur;
    if (c?.early) return false;
    if (this.speaking && c?.line.over && c.clip && c.clip.el.duration - c.clip.el.currentTime < c.line.over / 1000) return false;
    return this.speaking || performance.now() < this.breath;
  };
  private breath = 0;

  /** The picture has cut to a new line (or to none). `elapsed` is where in the beat we landed. */
  cue(line: Line | undefined, elapsed: number, upcoming: Line[] = [], seek = false) {
    if (this.cur?.early && this.cur.line === line && !seek) { this.cur.early = false; upcoming.forEach((l) => void this.clip(l)); return; }
    // The end of a sentence may be heard over the next face.
    if (!line && !seek && this.cur?.line.over && this.speaking) { upcoming.forEach((l) => void this.clip(l)); return; }
    this.cur?.clip?.el.pause();
    this.cur = null;
    this.breath = 0;
    if (line && line.style !== 'sound') {
      const c: Current = { line, offset: Math.max(0, elapsed - (line.at ?? 150)) / 1000, clip: null, started: false, done: false };
      this.cur = c;
      this.load(c);
    }
    upcoming.forEach((l) => void this.clip(l));
  }

  /** J-cut: the next shot's voice starts now. Never over somebody who is still talking. */
  lead(line: Line) {
    if (this.speaking) return;
    this.breath = 0;
    this.cur = { line, offset: 0, clip: null, started: false, done: false, early: true };
    this.load(this.cur);
  }

  /** Once per drawn frame. */
  tick(elapsed: number, playing: boolean) {
    const c = this.cur;
    if (c?.clip && !c.done) {
      const { el } = c.clip;
      if (!playing) el.pause();
      else if (!c.started) {
        if (c.early || c.line.lead || elapsed >= (c.line.at ?? 150)) {
          c.started = true;
          if (c.offset < (el.duration || Infinity)) { el.currentTime = c.offset; this.play(c); } else c.done = true;
        }
      } else if (el.ended) { c.done = true; this.breath = performance.now() + 260; }
      else if (el.paused) this.play(c);
      else if (el.currentTime !== this.head.at) this.head = { at: el.currentTime, since: performance.now() };
      else if (this.ctx.state === 'running' && performance.now() - this.head.since > 1500) { el.pause(); c.done = true; }
    }

    const on = this.speaking;
    if (on !== this.wasSpeaking) { this.wasSpeaking = on; this.onSpeaking(on); }
    this.measure(on);
  }

  /** Switch language. A line that is being spoken starts again in the new one. */
  setLang(lang: VoiceLang) {
    if (lang === this.lang) return;
    this.lang = lang;
    const c = this.cur;
    if (!c) return;
    c.clip?.el.pause();
    const again: Current = { line: c.line, offset: 0, clip: null, started: false, done: false };
    this.cur = again;
    this.load(again);
  }

  dispose() {
    this.cur = null;
    [...this.clips.keys()].forEach((id) => this.drop(id));
  }

  private measure(on: boolean) {
    let target = 0;
    // Nobody in the old picture mouths the words of the next one.
    if (on && !this.cur?.early) {
      this.analyser.getFloatTimeDomainData(this.samples);
      let sum = 0;
      for (const v of this.samples) sum += v * v;
      const rms = Math.sqrt(sum / this.samples.length);
      // Follow each speaker's own level, so a whisper moves the mouth as much as a loud one.
      this.loudest = Math.max(rms, this.loudest * 0.997, 0.02);
      target = clamp((rms / this.loudest - 0.08) * 1.25);
    }
    this.vocalAmplitude += (target - this.vocalAmplitude) * (target > this.vocalAmplitude ? 0.55 : 0.28);
    if (this.vocalAmplitude < 0.002) this.vocalAmplitude = 0;
  }
  private play(c: Current) { this.head = { at: -1, since: performance.now() }; c.clip!.el.play().catch(() => { if (this.cur === c && c.clip?.el.paused) c.done = true; }); }
  private load(c: Current) {
    void this.clip(c.line).then((clip) => { if (this.cur === c) { c.clip = clip; c.started = c.done = false; } });
  }
  private clip(line: Line) {
    const key = `${this.lang}/${line.lineId}`;
    let p = this.clips.get(key);
    if (!p) { p = this.find(line, this.lang); this.clips.set(key, p); }
    return p;
  }
  private async find(line: Line, lang: VoiceLang): Promise<Clip | null> {
    const root = `${import.meta.env.BASE_URL}audio/`;
    const files = { tl: [line.voiceUrl, `${root}${line.lineId}.mp3`, `${root}${line.lineId}.wav`], en: [`${root}en/${line.lineId}.mp3`, `${root}en/${line.lineId}.wav`] };
    let blob: Blob | null = null;
    for (const url of [...files[lang], ...files[lang === 'tl' ? 'en' : 'tl']]) if (!blob && url) blob = await fetchAudio(url);
    if (!blob || this.ctx.state === 'closed') return null;
    const url = URL.createObjectURL(blob);
    const el = new Audio(url);
    el.preload = 'auto';
    const node = this.ctx.createMediaElementSource(el);
    node.connect(this.analyser);
    node.connect(this.room(line.acousticEnv));
    await new Promise<void>((ok) => { el.onloadedmetadata = el.onerror = () => ok(); if (el.readyState > 0) ok(); });
    return el.error ? null : { el, url };
  }
  private drop(id: string) {
    void this.clips.get(id)?.then((c) => { if (c) { c.el.pause(); URL.revokeObjectURL(c.url); } });
    this.clips.delete(id);
  }

  private room(env: AcousticEnv) {
    let input = this.rooms.get(env);
    if (!input) {
      const r = ROOMS[env];
      const c = this.ctx;
      const low = c.createBiquadFilter();
      low.type = 'highpass'; low.frequency.value = r.low;
      const high = c.createBiquadFilter();
      high.type = 'lowpass'; high.frequency.value = r.high;
      const dry = c.createGain();
      dry.gain.value = r.dry;
      const wet = c.createGain();
      wet.gain.value = r.wet;
      const verb = c.createConvolver();
      verb.buffer = impulse(c, r);
      low.connect(high);
      high.connect(dry).connect(this.out);
      high.connect(verb).connect(wet).connect(this.out);
      this.rooms.set(env, (input = low));
    }
    return input;
  }
}

/**
 * The soft visual cadence used when a line has no recording yet: syllables
 * swelling and falling inside phrases, as a pure function of beat time.
 */
export function silentCadence(ms: number, chars: number) {
  const len = chars * 52;
  if (ms <= 0 || ms >= len) return 0;
  const phrase = clamp(Math.sin((ms / 1500) * Math.PI * 2 - 0.9) * 1.6 + 1.15);
  const syllable = Math.pow(Math.abs(Math.sin(ms * 0.0127)), 1.5) * (0.62 + 0.38 * Math.sin(ms * 0.0041 + 1));
  return clamp(phrase * syllable * Math.min(1, (len - ms) / 200)) * 0.62;
}
