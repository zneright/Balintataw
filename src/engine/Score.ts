import type { ThemeId } from '../types/episode';

/**
 * SCORE
 * Original music, played live by the browser: low strings, a cello, voices
 * without words, kulintang and agung. Kaelen and Lira's lullaby is the seed of
 * most of it: whole at the hearth, slowed and darkened when they have to leave.
 * It crosses every cut, and sinks under the actors with the rest of the bus.
 */
type Note = [beat: number, midi: number, beats: number];
interface Theme {
  bpm: number; bar: number;
  /** One chord a bar, low to high, MIDI. */
  chords: number[][];
  /** String colour: cut-off in Hz, and how loud. */
  strings: [cut: number, gain: number];
  voices?: number;
  /** Melody over all the bars together. */
  cello?: Note[]; kulintang?: Note[];
  /** Agung strokes, in beats of each bar. */
  agung?: number[];
  drums?: [beat: number, power: number][];
  /** The tune in full: horns, high strings, or a nose flute. */
  horns?: Note[]; violins?: Note[]; flute?: Note[];
  /** Two-stringed lute, picking through the chord: one step an entry, in beats. */
  lute?: number;
  /** The phrase from which each part joins in, so that a theme grows for as long as it is left to play. */
  from?: Partial<Record<'horns' | 'violins' | 'flute' | 'cello' | 'voices' | 'drums' | 'ostinato' | 'agung' | 'kulintang' | 'lute', number>>;
  /** A bowed figure repeated under everything, as steps above the chord's root. */
  ostinato?: { steps: number[]; every: number; gain: number };
}
// The lullaby, in G.
const LULLABY: Note[] = [[0, 76, 2], [2, 74, 1], [3, 71, 3], [6, 74, 2], [8, 76, 2], [10, 71, 1], [11, 69, 2], [13, 67, 3]];
/** Kaelen's own line: the lullaby's first three notes, standing up. */
const KAELEN: Note[] = [[0, 64, 1.5], [1.5, 62, 0.5], [2, 59, 2], [4, 62, 1.5], [5.5, 64, 0.5], [6, 67, 2], [8, 71, 1.5], [9.5, 69, 0.5], [10, 67, 2], [12, 66, 1], [13, 67, 1], [14, 62, 2]];
const slow = (n: Note[], k: number, by = 0): Note[] => n.map(([b, m, l]) => [b * k, m + by, l * k]);

const THEMES: Record<ThemeId, Theme> = {
  ash: { bpm: 54, bar: 4, chords: [[38, 45, 53, 57], [36, 43, 52, 55], [34, 41, 50, 53], [33, 40, 49, 52]], strings: [620, 0.9], voices: 0.5, agung: [0], cello: [[0, 62, 3], [3, 65, 1], [4, 64, 3], [7, 60, 1], [8, 58, 4], [12, 57, 3]], flute: [[1, 74, 2], [3, 77, 1], [4, 76, 3], [9, 74, 1], [10, 70, 2], [12, 69, 3]], violins: [[0, 74, 4], [4, 72, 4], [8, 70, 4], [12, 69, 4]], from: { flute: 1, violins: 2, voices: 1 } },
  hearth: { bpm: 66, bar: 4, chords: [[43, 50, 59, 62], [40, 47, 55, 59], [36, 43, 55, 60], [38, 45, 54, 57]], strings: [780, 0.62], lute: 0.5, flute: LULLABY, cello: [[16, 55, 4], [20, 52, 4], [24, 48, 4], [28, 50, 4]], violins: slow(LULLABY, 1), kulintang: [[1, 83, 1], [5, 79, 1], [9, 84, 1], [13, 78, 1]], from: { violins: 2, kulintang: 1, cello: 1 } },
  cinder: { bpm: 84, bar: 4, chords: [[40, 47, 52], [40, 47, 55], [36, 43, 52], [38, 45, 54]], strings: [560, 0.7], agung: [0, 2.5], kulintang: [[0, 64, 1], [1.5, 67, 1], [2, 66, 1], [3.5, 71, 1], [5, 69, 1], [6, 67, 2], [9, 64, 1], [10.5, 62, 1], [12, 59, 2]], horns: slow(KAELEN, 1, -12), violins: KAELEN, from: { horns: 1, violins: 2 } },
  pale: { bpm: 60, bar: 4, chords: [[40, 47, 52, 59], [41, 48, 53, 60], [40, 47, 52, 59], [39, 46, 51, 58]], strings: [900, 0.75], voices: 1, drums: [[0, 0.8], [2, 0.4], [2.5, 0.4], [3, 0.6]], cello: [[0, 64, 3], [3, 65, 1], [4, 64, 4], [9, 71, 2], [11, 70, 5]], horns: [[0, 52, 4], [4, 53, 4], [8, 52, 4], [12, 51, 4]], from: { horns: 1 } },
  dread: { bpm: 48, bar: 4, chords: [[33, 34, 40], [33, 39, 40], [32, 33, 39], [33, 34, 45]], strings: [380, 0.9], voices: 0.35, drums: [[0, 0.5], [0.5, 0.3]] },
  battle: { bpm: 138, bar: 4, chords: [[40, 47, 52], [40, 47, 52], [36, 43, 48], [38, 45, 50]], strings: [1100, 0.5], agung: [0, 1.5, 3], drums: [[0, 1], [0.75, 0.5], [1.5, 0.8], [2, 0.6], [2.75, 0.5], [3, 0.9], [3.5, 0.6]], ostinato: { steps: [12, 12, 15, 12, 19, 12, 17, 15], every: 0.5, gain: 0.5 }, kulintang: [[0, 76, 0.5], [0.5, 79, 0.5], [1.5, 78, 0.5], [2.5, 83, 1], [8, 76, 0.5], [8.5, 74, 0.5], [9.5, 71, 0.5], [10.5, 74, 1]], horns: [[0, 52, 1.5], [1.5, 55, 0.5], [2, 53, 2], [4, 52, 1.5], [5.5, 59, 2.5], [8, 60, 1.5], [9.5, 59, 0.5], [10, 55, 2], [12, 57, 2], [14, 54, 2]], violins: [[0, 76, 2], [2, 77, 2], [4, 76, 4], [8, 79, 2], [10, 78, 2], [12, 74, 4]], from: { horns: 1, violins: 2, kulintang: 1 } },
  /** The fight as Kaelen hears it: a pulse, one held string, his tune not yet daring to finish. */
  reading: { bpm: 92, bar: 4, chords: [[40, 47, 54], [40, 47, 55], [36, 43, 54], [38, 45, 52]], strings: [520, 0.7], drums: [[0, 0.7], [0.5, 0.35], [2, 0.5]], ostinato: { steps: [12, 19, 14, 19], every: 0.5, gain: 0.4 }, violins: [[0, 83, 8], [8, 84, 4], [12, 81, 4]], cello: KAELEN.slice(0, 6).map(([b, m, l]): Note => [b, m - 12, l]), from: { violins: 0, cello: 1 } },
  /** And this is it finished: his tune, with everybody playing. */
  rise: { bpm: 126, bar: 4, chords: [[40, 47, 52, 59], [36, 43, 52, 55], [43, 50, 55, 59], [38, 45, 50, 57]], strings: [1500, 0.8], voices: 1.4, agung: [0, 2], drums: [[0, 1], [1, 0.6], [1.5, 0.7], [2, 0.9], [3, 0.7], [3.5, 0.9]], ostinato: { steps: [12, 15, 19, 15, 24, 19, 15, 19], every: 0.5, gain: 0.55 }, horns: KAELEN, violins: KAELEN.map(([b, m, l]): Note => [b, m + 12, l]) },
  farewell: { bpm: 52, bar: 4, chords: [[40, 47, 55, 59], [36, 43, 52, 55], [43, 50, 55, 59], [35, 42, 50, 54]], strings: [700, 0.85], voices: 0.4, cello: slow(LULLABY, 1, -12), violins: slow(LULLABY, 1), flute: [[17, 71, 2], [19, 74, 1], [20, 76, 4], [25, 74, 2], [27, 71, 4]], lute: 1, kulintang: [[24, 76, 2], [26, 71, 2], [29, 67, 3]], from: { violins: 1, flute: 1, voices: 1 } },
  sky: { bpm: 72, bar: 4, chords: [[41, 48, 57, 60], [43, 50, 59, 62], [45, 52, 60, 64], [36, 43, 55, 60]], strings: [980, 0.7], voices: 0.6, kulintang: [[0, 77, 1], [1, 79, 1], [2, 84, 2], [6, 81, 1], [8, 79, 1], [9, 77, 1], [10, 72, 3]] },
  water: { bpm: 56, bar: 4, chords: [[37, 44, 53, 56], [42, 49, 54, 58], [35, 42, 51, 54], [40, 47, 56, 59]], strings: [640, 0.6], voices: 0.7, kulintang: [[0, 80, 2], [3, 77, 2], [6, 75, 2], [9, 73, 2], [12, 68, 3]] },
  earth: { bpm: 64, bar: 4, chords: [[36, 43, 52, 55], [41, 48, 53, 57], [43, 50, 55, 59], [36, 43, 48, 52]], strings: [660, 0.95], agung: [0, 2], drums: [[0, 0.5], [2, 0.4]], cello: [[0, 60, 2], [2, 64, 2], [4, 65, 3], [8, 67, 3], [12, 64, 4]] },
  forest: { bpm: 60, bar: 5, chords: [[38, 45, 53, 57], [36, 43, 53, 57], [43, 50, 53, 58], [38, 45, 50, 57]], strings: [720, 0.6], voices: 0.5, kulintang: [[0, 74, 1], [1, 77, 1], [2.5, 81, 1], [6, 79, 1], [7.5, 77, 1], [11, 74, 1], [16, 69, 2]] },
  eclipse: { bpm: 50, bar: 4, chords: [[36, 43, 51, 55], [37, 44, 49, 56], [36, 43, 51, 55], [34, 41, 50, 53]], strings: [520, 0.9], voices: 1, agung: [0], cello: [[4, 60, 2], [6, 61, 2], [8, 60, 4], [12, 58, 4]] },
};
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export class Score {
  private playing: { id: ThemeId; out: GainNode; bar: number; next: number } | null = null;
  private timer: number;
  private room: ConvolverNode;
  private noise: AudioBuffer;
  constructor(private ctx: AudioContext, private bus: AudioNode) {
    // A long hall, so that notes hand over to each other.
    const ir = ctx.createBuffer(2, ctx.sampleRate * 3.6, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < d.length; i++) { const k = i / d.length; lp += (0.5 - 0.42 * k) * (Math.random() * 2 - 1 - lp); d[i] = lp * Math.pow(1 - k, 2.6); } }
    this.room = ctx.createConvolver(); this.room.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = 0.55; this.room.connect(wet).connect(bus);
    this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const n = this.noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    this.timer = window.setInterval(() => this.ahead(), 180);
  }
  /** Change of theme: the old one is let go slowly, the new one comes in under it. */
  play(id: ThemeId | null) {
    if (this.playing?.id === id || (!id && !this.playing)) return;
    const c = this.ctx; const old = this.playing;
    if (old) { old.out.gain.cancelScheduledValues(c.currentTime); old.out.gain.setTargetAtTime(0, c.currentTime, id === 'battle' ? 0.25 : 1.1); window.setTimeout(() => old.out.disconnect(), 9000); }
    this.playing = null;
    if (!id) return;
    const out = c.createGain();
    out.gain.value = 0;
    out.gain.setTargetAtTime(id === 'battle' ? 0.62 : 0.8, c.currentTime + (old ? 0.3 : 0), id === 'battle' ? 0.2 : 1.4);
    out.connect(this.bus); out.connect(this.room);
    this.playing = { id, out, bar: 0, next: c.currentTime + 0.15 };
    this.ahead();
  }
  dispose() { window.clearInterval(this.timer); this.playing = null; }

  private ahead() {
    const p = this.playing;
    if (!p || this.ctx.state !== 'running') return;
    if (p.next < this.ctx.currentTime - 1) p.next = this.ctx.currentTime + 0.1;
    while (p.next < this.ctx.currentTime + 0.9) { this.bar(THEMES[p.id], p.bar++, p.next, p.out); const t = THEMES[p.id]; p.next += (t.bar * 60) / t.bpm; }
  }
  private bar(t: Theme, n: number, at: number, out: GainNode) {
    const beat = 60 / t.bpm; const long = t.bar * beat;
    const chord = t.chords[n % t.chords.length];
    const swell = 0.85 + 0.15 * Math.sin(n * 0.9);
    const phrase = Math.floor(n / t.chords.length);
    const plays = (k: keyof NonNullable<Theme['from']>) => phrase >= (t.from?.[k] ?? 0);
    chord.forEach((m, i) => this.bow(m, at, long, (0.05 * t.strings[1] * swell) / (1 + i * 0.12), Math.min(2400, t.strings[0] * (1 + Math.min(3, phrase) * 0.16)), out, i % 2 ? 0.35 : -0.3));
    if (t.lute && plays('lute')) { const up = [0, 2, 3, 2, 1, 2, 3, 1]; for (let b = 0, i = 0; b < t.bar; b += t.lute, i++) this.string(chord[up[i % up.length] % chord.length] + 12, at + b * beat + Math.random() * 0.014, 0.05 * (i % 4 ? 0.7 : 1), out); }
    if (t.voices && plays('voices')) for (const m of chord.slice(-2)) this.sing(m + 12, at, long, 0.012 * t.voices, out);
    if (plays('agung')) t.agung?.forEach((b) => this.gong(chord[0] < 38 ? chord[0] + 12 : chord[0], at + b * beat, 0.09, 3.4, out));
    if (plays('drums')) t.drums?.forEach(([b, p]) => this.drum(at + b * beat, p, out));
    if (t.ostinato && plays('ostinato')) { const o = t.ostinato; for (let b = 0, i = 0; b < t.bar; b += o.every, i++) this.pluck(chord[0] + o.steps[(i + (n % 2) * 4) % o.steps.length], at + b * beat, o.every * beat * 0.9, 0.06 * o.gain, out); }
    // Melodies run over the whole phrase, and every other time round they rest.
    const len = t.chords.length * t.bar; const from = (n % t.chords.length) * t.bar; const turn = Math.floor(n / t.chords.length);
    const melody = (notes: Note[] | undefined, play: (m: number, at: number, d: number) => void) => {
      if (!notes) return;
      const total = Math.max(len, Math.ceil(notes[notes.length - 1][0] / len + 0.01) * len);
      const here = ((turn * len) % total) + from;
      for (const [b, m, l] of notes) if (b >= here && b < here + t.bar) play(m, at + (b - here) * beat, l * beat);
    };
    if (plays('horns')) melody(t.horns, (m, w, d) => this.horn(m, w, d, 0.075, out));
    if (plays('violins')) melody(t.violins, (m, w, d) => this.section(m, w, d, 0.05, out));
    if (plays('flute') && turn % 2 === (t.from?.flute ?? 0) % 2) melody(t.flute, (m, w, d) => this.flute(m, w, d, 0.07, out));
    if ((turn % 2 === 0 || t.bpm > 100) && plays('kulintang')) melody(t.kulintang, (m, w) => this.gong(m, w + Math.random() * 0.012, 0.045, 1.9, out));
    if (turn % 3 !== 2 && plays('cello')) melody(t.cello, (m, w, d) => this.cello(m, w, d, 0.055, out));
  }

  private gain(at: number, peak: number, attack: number, hold: number, release: number, to: AudioNode) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(peak, at + attack);
    g.gain.setValueAtTime(peak, at + Math.max(attack, hold)); g.gain.linearRampToValueAtTime(0, at + Math.max(attack, hold) + release);
    g.connect(to);
    return g;
  }
  private osc(type: OscillatorType, f: number, at: number, end: number, to: AudioNode, cents = 0) {
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.automationRate = 'k-rate'; o.detune.automationRate = 'k-rate'; o.frequency.value = f; o.detune.value = cents; o.connect(to); o.start(at); o.stop(end); return o;
  }
  private low(cut: number, to: AudioNode, q = 0.4) { const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.automationRate = 'k-rate'; f.Q.automationRate = 'k-rate'; f.detune.automationRate = 'k-rate'; f.gain.automationRate = 'k-rate'; f.frequency.value = cut; f.Q.value = q; f.connect(to); return f; }
  /** Section strings: three desks, never quite together. */
  private bow(m: number, at: number, d: number, peak: number, cut: number, out: AudioNode, pan = 0) {
    const g = this.gain(at, peak, d * 0.32, d * 0.8, d * 0.55, this.seat(pan, out)); const f = this.low(cut * 0.7, g);
    // The bow leans in, and eases off.
    f.frequency.setValueAtTime(cut * 0.7, at); f.frequency.linearRampToValueAtTime(cut * 1.25, at + d * 0.55); f.frequency.linearRampToValueAtTime(cut * 0.7, at + d * 1.35);
    for (const c of [-7, 1, 8]) this.osc('sawtooth', hz(m), at, at + d * 1.4, f, c + Math.random() * 2);
  }
  /** A place in the orchestra, left to right. */
  private seat(pan: number, out: AudioNode) { const p = this.ctx.createStereoPanner(); p.pan.value = pan; p.connect(out); return p; }
  /** The violins together, sliding into each note a little late. */
  private section(m: number, at: number, d: number, peak: number, out: AudioNode) {
    const g = this.gain(at, peak, Math.min(0.4, d * 0.35), d * 0.9, 0.7, this.seat(-0.35, out)); const f = this.low(2300, g, 0.6);
    const end = at + d + 0.9; const vib = this.ctx.createOscillator(); const deep = this.ctx.createGain();
    vib.frequency.value = 5.6; deep.gain.setValueAtTime(0, at); deep.gain.linearRampToValueAtTime(9, at + Math.min(0.7, d)); vib.connect(deep); vib.start(at); vib.stop(end);
    for (const c of [-9, -2, 5, 11]) { const o = this.osc('sawtooth', hz(m), at, end, f, c); o.frequency.setValueAtTime(hz(m - 0.35), at); o.frequency.exponentialRampToValueAtTime(hz(m), at + 0.12); deep.connect(o.detune); }
  }
  /** Horns: dark when they breathe in, bright at the height of the note. */
  private horn(m: number, at: number, d: number, peak: number, out: AudioNode) {
    const g = this.gain(at, peak, Math.min(0.16, d * 0.3), d * 0.82, 0.4, this.seat(0.25, out)); const f = this.low(320, g, 0.8);
    f.frequency.setValueAtTime(320, at); f.frequency.linearRampToValueAtTime(1500, at + Math.min(0.3, d * 0.5)); f.frequency.linearRampToValueAtTime(520, at + d + 0.3);
    for (const [k, c] of [[0, -4], [0, 5], [-12, 0]]) this.osc('sawtooth', hz(m + k), at, at + d + 0.5, f, c);
  }
  /** Tongali, the nose flute: nearly a pure tone, with the breath left in. */
  private flute(m: number, at: number, d: number, peak: number, out: AudioNode) {
    const seat = this.seat(0.12, out); const g = this.gain(at, peak, 0.11, d * 0.85, 0.35, seat); const end = at + d + 0.45;
    const o = this.osc('sine', hz(m), at, end, g); this.osc('triangle', hz(m), at, end, this.low(1600, g));
    o.frequency.setValueAtTime(hz(m - 0.7), at); o.frequency.exponentialRampToValueAtTime(hz(m), at + 0.09);
    const vib = this.ctx.createOscillator(); const deep = this.ctx.createGain(); vib.frequency.value = 4.6; deep.gain.setValueAtTime(0, at); deep.gain.linearRampToValueAtTime(14, at + Math.min(1, d)); vib.connect(deep).connect(o.detune); vib.start(at); vib.stop(end);
    const air = this.ctx.createBufferSource(); air.buffer = this.noise; air.loop = true; const b = this.ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = hz(m) * 2; b.Q.value = 3; air.connect(b).connect(this.gain(at, peak * 0.22, 0.05, d * 0.7, 0.3, seat)); air.start(at); air.stop(end);
  }
  /** Kudyapi, plucked. */
  private string(m: number, at: number, peak: number, out: AudioNode) {
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(peak, at + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, at + 1.5); g.connect(this.seat(-0.15, out));
    const f = this.low(3200, g, 0.5); f.frequency.setValueAtTime(3200, at); f.frequency.exponentialRampToValueAtTime(420, at + 0.5);
    this.osc('sawtooth', hz(m), at, at + 1.55, f, 3); this.osc('triangle', hz(m), at, at + 1.55, f, -3);
  }
  /** One gesture from the whole orchestra. `swell` climbs for a second and a half and stops dead; `sting` is what it was climbing to. */
  accent(kind: 'swell' | 'sting', power = 1) {
    if (this.ctx.state !== 'running') return;
    const c = this.ctx; const at = c.currentTime + 0.02; const out = c.createGain(); out.gain.value = 0.9 * power; out.connect(this.bus); out.connect(this.room);
    if (kind === 'swell') {
      const g = c.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.11, at + 1.55); g.gain.linearRampToValueAtTime(0, at + 1.66); g.connect(out);
      const f = this.low(300, g, 0.7); f.frequency.setValueAtTime(300, at); f.frequency.exponentialRampToValueAtTime(3600, at + 1.55);
      for (const m of [40, 47, 52, 53, 59]) for (const d of [-8, 7]) this.osc('sawtooth', hz(m), at, at + 1.7, f, d);
      const n = c.createBufferSource(); n.buffer = this.noise; n.loop = true; n.connect(f); n.start(at); n.stop(at + 1.7);
    } else {
      for (const m of [28, 40, 47, 52, 55]) this.horn(m, at, 1.1, 0.1, out);
      for (const m of [64, 71, 76]) this.sing(m, at, 2.2, 0.018, out);
      this.drum(at, 2, out); this.drum(at + 0.09, 1.2, out); this.gong(40, at, 0.16, 5, out);
    }
    window.setTimeout(() => out.disconnect(), 8000);
  }
  private cello(m: number, at: number, d: number, peak: number, out: AudioNode) {
    const g = this.gain(at, peak, Math.min(0.35, d * 0.3), d * 0.85, 0.5, out); const f = this.low(1300, g, 1);
    const end = at + d + 0.7; const vib = this.ctx.createOscillator(); const deep = this.ctx.createGain();
    vib.frequency.value = 5.1; deep.gain.setValueAtTime(0, at); deep.gain.linearRampToValueAtTime(11, at + Math.min(0.9, d)); vib.connect(deep); vib.start(at); vib.stop(end);
    for (const [t, c] of [['sawtooth', 0], ['triangle', 4]] as const) deep.connect(this.osc(t, hz(m), at, end, f, c).detune);
  }
  /** "Ah", far away: two formants over a soft tone. */
  private sing(m: number, at: number, d: number, peak: number, out: AudioNode) {
    const g = this.gain(at, peak * 6, d * 0.4, d * 0.75, d * 0.5, out);
    for (const [fr, q] of [[700, 5], [1150, 7]]) { const b = this.ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = fr; b.Q.value = q; b.connect(g); for (const c of [-9, 6]) this.osc('sawtooth', hz(m), at, at + d * 1.35, b, c); }
  }
  private gong(m: number, at: number, peak: number, ring: number, out: AudioNode) {
    [[1, 1], [2.01, 0.45], [2.74, 0.3], [4.1, 0.13]].forEach(([r, a], i) => {
      const g = this.ctx.createGain(); const t = Math.max(at, this.ctx.currentTime); const l = ring / (1 + i * 0.8);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak * a, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + l); g.connect(out);
      this.osc('sine', hz(m) * r, t, t + l + 0.05, g);
    });
  }
  private pluck(m: number, at: number, d: number, peak: number, out: AudioNode) { const g = this.gain(at, peak, 0.015, 0.03, d, out); this.osc('sawtooth', hz(m), at, at + d + 0.1, this.low(900, g, 1.2)); }
  private drum(at: number, p: number, out: AudioNode) {
    const g = this.gain(at, 0.2 * p, 0.005, 0.01, 0.42, out); const o = this.osc('sine', 92, at, at + 0.5, g); o.frequency.setValueAtTime(92, at); o.frequency.exponentialRampToValueAtTime(41, at + 0.22);
    const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.connect(this.low(520, this.gain(at, 0.09 * p, 0.003, 0.004, 0.12, out))); s.start(at, Math.random() * 0.5, 0.2);
  }
}
