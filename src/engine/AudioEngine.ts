import type { AmbienceId, SfxId, ThemeId } from '../types/episode';
import { Score } from './Score';

const OPEN = 20000;

/** Effects and ambience, synthesised at runtime. Human voices are played by VoiceEngine through `voiceBus`. */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private wet!: GainNode;
  /** Everything passes through here. Wide open, except while a memory is being lost. */
  private veil!: BiquadFilterNode;
  /** Ambience beds and music. Ducks under human voices. */
  private bgm!: GainNode;
  /** Where new sounds are routed: straight to the master, or to the ducked bus. */
  private dest!: GainNode;
  private noise!: AudioBuffer;
  private bed: { id: AmbienceId; gain: GainNode; stop: () => void } | null = null;
  private wanted: AmbienceId = 'silence';
  private muted = false;
  private score: Score | null = null;
  private music0!: GainNode;

  /** Must be called from a user gesture. */
  unlock() {
    if (this.ctx) { void this.ctx.resume().catch(() => {}); return; }
    const c = (this.ctx = new AudioContext());
    this.master = c.createGain();
    this.master.gain.value = this.muted ? 0 : 0.8;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 5;
    this.veil = c.createBiquadFilter();
    this.veil.type = 'lowpass';
    this.veil.frequency.value = OPEN;
    this.master.connect(this.veil).connect(comp).connect(c.destination);
    this.bgm = c.createGain();
    this.bgm.connect(this.master);
    this.dest = this.master;
    this.noise = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const ir = c.createBuffer(2, c.sampleRate * 2.4, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const x = ir.getChannelData(ch);
      for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3);
    }
    const rev = c.createConvolver();
    rev.buffer = ir;
    this.wet = c.createGain();
    this.wet.gain.value = 0.32;
    this.wet.connect(rev).connect(this.master);
    this.music0 = c.createGain();
    this.music0.connect(this.master);
    this.score = new Score(c, this.music0);
    this.ambience(this.wanted);
  }
  /** Music. It carries across cuts and only changes when the theme does. */
  music(id: ThemeId | null) { if (this.ctx && this.ctx.state !== 'closed') this.score?.play(id); }
  setMuted(m: boolean) {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.05);
  }
  get voiceBus() { return this.ctx ? { ctx: this.ctx, out: this.master as AudioNode } : null; }
  /** The room sinks to a quarter while someone speaks; the score only steps back, so a scene never loses its feeling. */
  duck(on: boolean) { if (this.ctx && this.ctx.state !== 'closed') this.bgm.gain.setTargetAtTime(on ? 0.25 : 1, this.ctx.currentTime, on ? 0.16 : 0.9); if (this.ctx && this.ctx.state !== 'closed') this.music0.gain.setTargetAtTime(on ? 0.46 : 1.15, this.ctx.currentTime, on ? 0.25 : 1.1); }
  /** Memory erosion: the whole mix, voices included, sinks underwater for `ms`, then surfaces. */
  muffle(ms: number) {
    if (!this.ctx || this.ctx.state === 'closed') return;
    const t = this.ctx.currentTime;
    const f = this.veil.frequency;
    f.cancelScheduledValues(t);
    f.setValueAtTime(OPEN, t);
    f.exponentialRampToValueAtTime(240, t + 0.05);
    f.setValueAtTime(240, t + (ms / 1000) * 0.78);
    f.exponentialRampToValueAtTime(OPEN, t + ms / 1000 + 0.12);
  }
  setRunning(on: boolean) { if (this.ctx) void (on ? this.ctx.resume() : this.ctx.suspend()).catch(() => {}); }
  dispose() {
    this.bed?.stop();
    this.bed = null;
    this.score?.dispose();
    void this.ctx?.close();
    this.ctx = null;
  }

  // --- building blocks -----------------------------------------------------
  private env(peak: number, attack: number, decay: number, at = 0) {
    const c = this.ctx!;
    const g = c.createGain();
    const t = c.currentTime + at;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(this.dest);
    if (this.dest === this.master) g.connect(this.wet);
    return g;
  }
  private tone(f: number, peak: number, decay: number, o: { type?: OscillatorType; to?: number; at?: number; attack?: number } = {}) {
    const c = this.ctx!;
    const { type = 'sine', to, at = 0, attack = 0.004 } = o;
    const osc = c.createOscillator();
    const t = c.currentTime + at;
    osc.type = type;
    osc.frequency.setValueAtTime(f, t);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
    osc.connect(this.env(peak, attack, decay, at));
    osc.start(t);
    osc.stop(t + attack + decay + 0.05);
  }
  private hiss(type: BiquadFilterType, f: number, peak: number, decay: number, o: { to?: number; at?: number; attack?: number; q?: number } = {}) {
    const c = this.ctx!;
    const { to, at = 0, attack = 0.004, q = 0.8 } = o;
    const t = c.currentTime + at;
    const src = c.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const flt = c.createBiquadFilter();
    flt.type = type;
    flt.Q.value = q;
    flt.frequency.setValueAtTime(f, t);
    if (to) flt.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
    src.connect(flt).connect(this.env(peak, attack, decay, at));
    src.start(t, Math.random() * 2);
    src.stop(t + attack + decay + 0.05);
  }
  private gong(f: number, peak: number, decay: number, at = 0) {
    [[1, 1], [2.02, 0.5], [2.74, 0.34], [3.91, 0.2], [5.38, 0.1]].forEach(([r, a], i) =>
      this.tone(f * r, peak * a, decay / (1 + i * 0.7), { at }));
  }

  /** Musical figures and the sounds inside an ambience bed belong to the ducked bus. */
  private under(id: SfxId, g: number) { if (!this.ctx) return; this.dest = this.bgm; this.play(id, g); this.dest = this.master; }
  sfx(id: SfxId, g = 1) { if (id === 'swell' || id === 'sting') { if (!this.muted) this.score?.accent(id, g); } else if (id === 'kulintang' || id === 'lullaby') this.under(id, g); else this.play(id, g); }
  private play(id: SfxId, g: number) {
    if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
    const r = Math.random();
    switch (id) {
      case 'anvil':
        [2110, 3170, 4730, 6620].forEach((f, i) => this.tone(f * (0.985 + r * 0.03), (0.2 * g) / (i + 1), 0.9 / (1 + i * 0.4)));
        this.tone(170, 0.6 * g, 0.12, { to: 60 });
        this.hiss('highpass', 4000, 0.3 * g, 0.05);
        break;
      case 'bigHit':
        this.tone(150, g, 0.7, { to: 28 });
        this.hiss('lowpass', 2400, 0.8 * g, 0.5, { to: 90 });
        break;
      // Steel on steel: a hard edge, a short ring, a little weight.
      case 'clash':
        [1480, 2380, 3790, 5340].forEach((f, i) => this.tone(f * (0.94 + r * 0.12), (0.17 * g) / (i + 1), 0.42 / (1 + i * 0.3), { type: i ? 'sine' : 'triangle' }));
        this.hiss('highpass', 5200, 0.42 * g, 0.07);
        this.tone(210, 0.5 * g, 0.1, { to: 70 });
        break;
      case 'slash': this.hiss('bandpass', 1500 + r * 500, 0.55 * g, 0.15, { to: 6200, attack: 0.03, q: 1.3 }); break;
      case 'punch': this.tone(190, 0.95 * g, 0.2, { to: 44 }); this.hiss('lowpass', 1700, 0.75 * g, 0.12, { to: 240 }); break;
      // Echolocation: dry double clicks with a tail.
      case 'click': [0, 0.09, 0.42, 0.51].forEach((at) => { this.hiss('bandpass', 2300, 0.55 * g, 0.018, { at, q: 6 }); this.tone(900, 0.12 * g, 0.03, { at, to: 420, type: 'square' }); }); break;
      case 'plasma':
        this.tone(118, 0.4 * g, 0.9, { type: 'sawtooth', attack: 0.03, to: 236 });
        this.hiss('bandpass', 3400, 0.5 * g, 0.8, { to: 900, attack: 0.02, q: 3 });
        for (let i = 0; i < 9; i++) this.tone(2400 + Math.random() * 4200, 0.07 * g, 0.05, { at: i * 0.06, type: 'square' });
        break;
      case 'whoosh': this.hiss('bandpass', 380, 0.7 * g, 0.24, { to: 2600, attack: 0.09, q: 1.6 }); break;
      case 'quench':
        this.hiss('highpass', 1800, 0.5 * g, 1.5, { to: 6500, attack: 0.05 });
        this.hiss('lowpass', 500, 0.5 * g, 0.7);
        break;
      case 'frost':
        for (let i = 0; i < 22; i++) this.tone(2600 + Math.random() * 5200, 0.045 * g, 0.12 + Math.random() * 0.5, { at: i * 0.075 + Math.random() * 0.05, type: 'triangle' });
        this.hiss('highpass', 7000, 0.06 * g, 1.8, { attack: 0.6 });
        break;
      case 'cough':
        [0, 0.3, 0.52].forEach((at, i) => {
          this.hiss('bandpass', 620 - i * 60, 0.75 * g, 0.16, { at, to: 280, attack: 0.012, q: 1.8 });
          this.tone(128, 0.28 * g, 0.13, { at, to: 72, type: 'sawtooth' });
        });
        break;
      case 'door':
        this.tone(92, g, 0.4, { to: 34 });
        this.hiss('lowpass', 1500, 0.9 * g, 0.28, { to: 200 });
        this.hiss('bandpass', 900, 0.35 * g, 0.4, { at: 0.12, q: 5 });
        break;
      case 'ignite':
        this.hiss('lowpass', 300, 0.95 * g, 1.7, { to: 1900, attack: 0.18 });
        this.tone(58, 0.5 * g, 1.2, { to: 88, attack: 0.1 });
        break;
      case 'shatter':
        for (let i = 0; i < 26; i++) this.tone(1500 + Math.random() * 6500, 0.1 * g, 0.12 + Math.random() * 0.75, { at: Math.random() * 0.35, type: 'triangle' });
        this.hiss('highpass', 3200, 0.7 * g, 0.5);
        this.tone(200, 0.9 * g, 0.35, { to: 38 });
        break;
      case 'rumble':
        this.hiss('lowpass', 110, 1.3 * g, 2.6, { attack: 0.5 });
        this.tone(36, 0.7 * g, 2.6, { attack: 0.4, to: 29 });
        break;
      case 'bell': [0, 0.62, 1.24].forEach((at) => this.gong(466, 0.24 * g, 1.7, at)); break;
      case 'flare':
        this.hiss('bandpass', 700, 0.5 * g, 1.3, { to: 5200, attack: 0.25, q: 2 });
        this.tone(1100, 0.07 * g, 1.2, { to: 2500, attack: 0.2 });
        break;
      case 'hum':
        [55, 82.6, 110.8, 166].forEach((f, i) => this.tone(f, (0.42 * g) / (i + 1), 2.8, { type: i > 1 ? 'triangle' : 'sawtooth', attack: 0.4, to: f * 1.06 }));
        break;
      case 'chain':
        for (let i = 0; i < 11; i++) this.tone(1700 + Math.random() * 2700, 0.09 * g, 0.09, { at: i * 0.05 + Math.random() * 0.03, type: 'square' });
        break;
      case 'step': this.tone(88, 0.6 * g, 0.12, { to: 42 }); this.hiss('lowpass', 800, 0.24 * g, 0.09); break;
      case 'coins': for (let i = 0; i < 8; i++) this.tone(3100 + Math.random() * 2100, 0.1 * g, 0.24, { at: i * 0.06 + Math.random() * 0.04 }); break;
      case 'heartbeat': [0, 0.24, 1.05, 1.29].forEach((at, i) => this.tone(62, (i % 2 ? 0.55 : 0.85) * g, 0.2, { at, to: 36 })); break;
      case 'gong': this.gong(98, 0.55 * g, 4); break;
      // Eight-gong kulintang figure over an agung pulse.
      case 'kulintang':
        [0, 2, 4, 3, 5, 4, 2, 6, 5, 3, 4, 2, 1, 0].forEach((n, i) => this.gong(262 * [1, 1.09, 1.21, 1.42, 1.6, 1.82, 2.04][n], 0.15 * g, 1.1, i * 0.21));
        [0, 0.84, 1.68, 2.52].forEach((at) => this.gong(82, 0.36 * g, 1.8, at));
        break;
      case 'beam':
        this.tone(420, 0.12 * g, 1.8, { type: 'sawtooth', attack: 0.25, to: 640 });
        this.hiss('bandpass', 2600, 0.24 * g, 1.8, { attack: 0.3, q: 4 });
        break;
      case 'glint': [3136, 4186, 6272].forEach((f, i) => this.tone(f, 0.1 * g, 1.1, { at: i * 0.05 })); break;
      case 'drip': this.tone(1500 + r * 900, 0.12 * g, 0.12, { to: 700 }); this.tone(1200 + r * 500, 0.05 * g, 0.3, { at: 0.16 }); break;
      case 'roar':
        this.tone(96, 0.6 * g, 1.5, { type: 'sawtooth', attack: 0.12, to: 41 });
        this.tone(143, 0.3 * g, 1.2, { type: 'square', attack: 0.1, to: 58 });
        this.hiss('bandpass', 520, 0.9 * g, 1.4, { to: 170, attack: 0.1, q: 1.4 });
        break;
      // A struck rail or a singing bowl: a clean tone that carries.
      case 'toll': [880, 1322, 2210].forEach((f, i) => this.tone(f, (0.26 * g) / (i + 1), 1.9)); this.hiss('highpass', 5000, 0.2 * g, 0.04); break;
      // Sung vowels made of partials: Lira's resonance, not speech.
      case 'choir':
        [392, 493.9, 587.3, 784, 987.8].forEach((f, i) => [-3, 0, 4].forEach((c) => this.tone(f + c, (0.09 * g) / (1 + i * 0.3), 3.2, { type: 'triangle', attack: 0.25 + i * 0.06 })));
        this.hiss('bandpass', 3200, 0.12 * g, 2.6, { attack: 0.4, q: 6 });
        break;
      case 'lullaby': [659, 587, 494, 587, 659, 494, 440, 392].forEach((f, i) => { this.tone(f, 0.13 * g, 0.95, { at: i * 0.46, type: 'triangle' }); this.tone(f * 2, 0.03 * g, 0.5, { at: i * 0.46 }); }); break;
      case 'freeze':
        this.tone(1900, 0.16 * g, 1.3, { to: 70, attack: 0.02 });
        this.hiss('bandpass', 4200, 0.4 * g, 1.2, { to: 160, attack: 0.02, q: 2 });
        for (let i = 0; i < 7; i++) this.tone(2400 - i * 180, 0.07 * g, 0.05, { at: i * i * 0.028, type: 'square' });
        break;
      case 'splash': this.hiss('lowpass', 2800, 0.9 * g, 1.3, { to: 300, attack: 0.03 }); this.hiss('highpass', 2400, 0.3 * g, 0.7, { attack: 0.05 }); break;
      case 'glass': for (let i = 0; i < 18; i++) this.tone(1100 + i * 210 + Math.random() * 90, 0.07 * g, 1.1, { at: i * 0.055 }); this.tone(70, 0.6 * g, 1.6, { attack: 0.4 }); break;
      // A stadium: breath first, then voices piling on.
      case 'crowd':
        this.hiss('bandpass', 700, 0.6 * g, 2.6, { to: 520, attack: 0.35, q: 0.7 });
        this.hiss('bandpass', 1500, 0.32 * g, 2.2, { to: 900, attack: 0.5, q: 1.1 });
        for (let i = 0; i < 16; i++) { const f = 190 + Math.random() * 330; this.tone(f, 0.035 * g, 0.7 + Math.random(), { at: Math.random() * 0.7, attack: 0.2, to: f * 1.15, type: 'sawtooth' }); }
        break;
      case 'thunder':
        this.hiss('highpass', 1800, 0.5 * g, 0.16);
        this.hiss('lowpass', 420, 1.2 * g, 3.2, { to: 60, attack: 0.03 });
        this.tone(52, 0.7 * g, 2.6, { to: 27, attack: 0.05 });
        break;
      case 'bow': this.tone(240, 0.5 * g, 0.16, { to: 92, type: 'triangle' }); this.hiss('bandpass', 1900, 0.6 * g, 0.3, { to: 5200, attack: 0.01, q: 2 }); break;
      case 'gale': this.hiss('bandpass', 260, 0.95 * g, 1.1, { to: 1900, attack: 0.22, q: 1.3 }); this.hiss('bandpass', 900, 0.45 * g, 0.9, { to: 3800, attack: 0.3, q: 4 }); break;
      case 'steam': this.hiss('highpass', 2600, 0.75 * g, 2.1, { to: 900, attack: 0.04 }); this.hiss('lowpass', 900, 0.6 * g, 1.2, { attack: 0.03 }); break;
      // Everything is pulled in, then let go.
      case 'gravity':
        this.tone(30, 0.95 * g, 1.1, { to: 118, attack: 0.55 });
        this.hiss('bandpass', 4200, 0.4 * g, 0.7, { to: 130, attack: 0.02, q: 1.6 });
        this.tone(64, g, 1.6, { at: 0.72, to: 24 });
        break;
      case 'scribble': for (let i = 0; i < 13; i++) this.hiss('bandpass', 2600 + Math.random() * 1800, 0.12 * g, 0.05, { at: i * 0.085 + Math.random() * 0.03, attack: 0.012, q: 2.4 }); break;
      case 'crackle': for (let i = 0; i < 14; i++) this.hiss('bandpass', 900 + Math.random() * 2600, 0.4 * g, 0.03, { at: Math.random() * 0.9, q: 3 }); break;
    }
  }

  // --- ambience beds -------------------------------------------------------
  ambience(id: AmbienceId) {
    this.wanted = id;
    if (!this.ctx || this.bed?.id === id) return;
    const c = this.ctx;
    const old = this.bed;
    if (old) { old.gain.gain.setTargetAtTime(0, c.currentTime, 0.4); window.setTimeout(old.stop, 2200); }
    const out = c.createGain();
    out.gain.value = 0;
    out.gain.setTargetAtTime(1, c.currentTime, 0.7);
    out.connect(this.bgm);
    const live: AudioScheduledSourceNode[] = [];
    let timer = 0;
    let stopped = false;
    const wind = (type: BiquadFilterType, f: number, gain: number, wobble: number, rate: number, q = 0.7) => {
      const s = c.createBufferSource();
      s.buffer = this.noise;
      s.loop = true;
      const flt = c.createBiquadFilter();
      flt.type = type;
      flt.frequency.value = f;
      flt.Q.value = q;
      const g = c.createGain();
      g.gain.value = gain;
      const lfo = c.createOscillator();
      lfo.frequency.value = rate;
      const depth = c.createGain();
      depth.gain.value = wobble;
      lfo.connect(depth).connect(flt.frequency);
      s.connect(flt).connect(g).connect(out);
      s.start(0, Math.random() * 2);
      lfo.start();
      live.push(s, lfo);
    };
    const drone = (f: number, gain: number, type: OscillatorType = 'sine') => {
      const o = c.createOscillator();
      o.type = type;
      o.frequency.value = f;
      const g = c.createGain();
      g.gain.value = gain;
      o.connect(g).connect(out);
      o.start();
      live.push(o);
    };
    const every = (ms: number, fn: () => void) => { timer = window.setInterval(() => { if (c.state === 'running') fn(); }, ms); };
    switch (id) {
      case 'cliff': wind('lowpass', 95, 0.75, 30, 0.07); wind('bandpass', 420, 0.09, 180, 0.11); drone(41, 0.13); break;
      case 'forge': wind('lowpass', 210, 0.32, 60, 0.3); drone(48, 0.06); every(700, () => this.under('crackle', 0.22)); break;
      case 'storm': wind('bandpass', 520, 0.36, 300, 0.17, 2.4); wind('lowpass', 130, 0.65, 50, 0.09); wind('bandpass', 1250, 0.09, 520, 0.23, 5); break;
      case 'plaza': wind('bandpass', 460, 0.25, 260, 0.15, 2.4); drone(55, 0.09, 'sawtooth'); drone(58.3, 0.07); every(5200, () => this.under('bell', 0.3)); break;
      case 'dread': drone(43, 0.24); drone(45.6, 0.18); wind('lowpass', 120, 0.3, 30, 0.1); every(2100, () => this.under('heartbeat', 0.7)); break;
      case 'memory': drone(110, 0.045); drone(164.8, 0.03); wind('lowpass', 420, 0.36, 160, 0.4); every(520, () => this.under('crackle', 0.35)); break;
      case 'cavern': wind('lowpass', 160, 0.4, 50, 0.06); drone(37, 0.13); every(1700, () => this.under('drip', 0.5)); break;
      case 'shrine': drone(55, 0.12); drone(82.7, 0.07); drone(110.6, 0.035); wind('bandpass', 700, 0.05, 300, 0.05, 5); break;
      case 'river': wind('lowpass', 900, 0.4, 300, 0.4); wind('bandpass', 1800, 0.12, 700, 0.7, 1.2); drone(44, 0.08); break;
      case 'dawn': wind('bandpass', 520, 0.1, 200, 0.08); drone(130.8, 0.03); drone(196, 0.022); drone(329.6, 0.01); break;
      case 'sky': wind('bandpass', 640, 0.2, 320, 0.12, 1.6); wind('lowpass', 150, 0.4, 40, 0.07); drone(98, 0.03); break;
      case 'undercloud': drone(32, 0.3); drone(48.3, 0.16); drone(64.9, 0.05, 'sawtooth'); every(3800, () => this.under('gong', 0.25)); break;
      case 'arena': wind('bandpass', 620, 0.24, 160, 0.21, 0.8); wind('bandpass', 1300, 0.09, 420, 0.33, 1.2); drone(65.4, 0.05); every(6200, () => this.under('crowd', 0.35)); break;
      case 'cistern': drone(130.8, 0.05); drone(196.4, 0.035); drone(293.7, 0.014); wind('lowpass', 210, 0.16, 60, 0.05); every(2600, () => this.under('drip', 0.42)); break;
      case 'engine': drone(36, 0.3); drone(54.4, 0.14, 'sawtooth'); drone(72.6, 0.05); wind('lowpass', 190, 0.36, 90, 0.5); every(2400, () => this.under('heartbeat', 0.32)); break;
      case 'brig': drone(58, 0.14); drone(61.2, 0.08); wind('lowpass', 150, 0.55, 60, 0.11); every(5400, () => this.under('thunder', 0.16)); break;
      case 'rainstorm': wind('highpass', 2600, 0.12, 300, 0.2); wind('bandpass', 900, 0.2, 260, 0.13, 0.8); wind('lowpass', 140, 0.55, 40, 0.07); every(4700, () => this.under('thunder', 0.3)); break;
      case 'silence': break;
    }
    this.bed = {
      id, gain: out,
      stop: () => {
        if (stopped) return;
        stopped = true;
        window.clearInterval(timer);
        live.forEach((n) => n.stop());
        out.disconnect();
      },
    };
  }
}
