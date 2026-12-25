import { useMemo, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { useEngine, useFrame, usePlayback } from '../engine/context';
import { clamp } from '../engine/math';
import type { VoiceLang } from '../engine/VoiceEngine';
import type { SubMode } from './Subtitles';

const clock = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;
const I = {
  play: 'M7 4.5v15l12-7.5z', pause: 'M8 5v14M16 5v14', prev: 'M18 5.5v13L8.5 12zM6 5v14', next: 'M6 5.5v13l9.5-6.5zM18 5v14',
  on: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11', off: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', back: 'M15 5l-7 7 7 7',
  gear: 'M4 7h9M19 7h1M4 17h1M11 17h9M16 4.5v5M8 14.5v5',
};

function Btn({ label, onClick, children, pressed }: { label: string; onClick: () => void; children: ReactNode; pressed?: boolean }) {
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={pressed} onClick={onClick} className="grid h-10 min-w-10 place-items-center rounded-sm px-2 text-[#efe3d6] transition hover:bg-white/10 hover:text-[#ffcf7a] active:scale-95">
      {children}
    </button>
  );
}
function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-sm bg-white/8 p-0.5">
      {options.map(([v, text]) => (
        <button key={v} type="button" role="radio" aria-checked={v === value} onClick={() => onChange(v)} className={`h-8 whitespace-nowrap rounded-[3px] px-2.5 text-sm font-medium transition ${v === value ? 'bg-[#d5581f] text-white' : 'text-[#c9bbae] hover:text-white'}`}>{text}</button>
      ))}
    </div>
  );
}

function Scrubber() {
  const engine = useEngine();
  const { index } = usePlayback();
  const bar = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const [hover, setHover] = useState<{ x: number; title: string } | null>(null);
  const scenes = useMemo(() => {
    const out: { start: number; end: number; title: string }[] = [];
    engine.beats.forEach((b) => {
      if (!out[b.sceneIndex]) out[b.sceneIndex] = { start: b.start, end: 0, title: b.scene.title.tl };
      out[b.sceneIndex].end = b.start + b.duration;
    });
    return out;
  }, [engine]);

  useFrame(() => {
    const p = engine.position();
    if (fill.current) fill.current.style.width = `${(p / engine.total) * 100}%`;
    if (time.current) time.current.textContent = `${clock(p)} / ${clock(engine.total)}`;
    bar.current?.setAttribute('aria-valuenow', String(Math.round(p / 1000)));
  });
  const ms = (e: PointerEvent) => {
    const r = bar.current!.getBoundingClientRect();
    // On a phone held upright the player lies on its side, and so does the bar.
    return clamp(r.height > r.width ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width) * engine.total;
  };
  const move = (e: PointerEvent) => {
    const t = ms(e);
    setHover({ x: (t / engine.total) * 100, title: scenes.find((s) => t < s.end)?.title ?? '' });
    if (e.buttons & 1) engine.seek(t);
  };
  const current = scenes[engine.beats[index].sceneIndex];

  return (
    <div className="flex items-center gap-4">
      <div
        ref={bar} role="slider" tabIndex={0} aria-label="Posisyon sa episode" aria-valuemin={0} aria-valuemax={Math.round(engine.total / 1000)} aria-valuenow={0} aria-valuetext={current.title}
        className="group relative flex h-6 flex-1 cursor-pointer touch-none items-center"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); engine.seek(ms(e)); }} onPointerMove={move} onPointerLeave={() => setHover(null)}
      >
        <div className="relative h-1 w-full overflow-hidden bg-white/20 transition-[height] group-hover:h-2">
          <div ref={fill} className="absolute inset-y-0 left-0 bg-[#ef7a2a]" />
        </div>
        {scenes.slice(1).map((s) => <span key={s.start} className="absolute h-3 w-[3px] bg-[#0a0708]" style={{ left: `${(s.start / engine.total) * 100}%` }} />)}
        {hover && <span className="pointer-events-none absolute bottom-6 -translate-x-1/2 whitespace-nowrap rounded-sm bg-black/90 px-2 py-1 text-sm text-[#f4e9dc]" style={{ left: `${clamp(hover.x, 8, 92)}%` }}>{hover.title}</span>}
      </div>
      <span ref={time} className="w-24 shrink-0 text-right text-sm tabular-nums text-[#c9bbae]" />
    </div>
  );
}

export interface ControlsProps {
  visible: boolean; subs: SubMode; onSubs: (m: SubMode) => void; lang: VoiceLang; onLang: (l: VoiceLang) => void; muted: boolean; onMuted: () => void;
  calm: boolean; onCalm: () => void; onExit: () => void; onFullscreen: () => void;
}
export function Controls(p: ControlsProps) {
  const engine = useEngine();
  const { playing, mode, index } = usePlayback();
  const scene = engine.beats[index].scene;
  const [open, setOpen] = useState(false);
  return (
    <div className={`controls absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/85 to-transparent pt-10 transition-opacity duration-300 ${p.visible ? 'opacity-100' : 'pointer-events-none opacity-0 focus-within:pointer-events-auto focus-within:opacity-100'}`}>
      <Scrubber />
      <div className="mt-1 flex items-center gap-x-3 gap-y-1 [@container_player_(min-height:521px)]:flex-wrap">
        <div className="flex items-center">
          <Btn label="Bumalik sa mga episode" onClick={p.onExit}><Icon d={I.back} /></Btn>
          <Btn label="Nakaraang tagpo (←)" onClick={engine.prev}><Icon d={I.prev} /></Btn>
          <Btn label={playing ? 'Ihinto' : 'Ituloy'} onClick={engine.toggle}><Icon d={playing ? I.pause : I.play} /></Btn>
          <Btn label="Susunod na tagpo (→)" onClick={engine.next}><Icon d={I.next} /></Btn>
        </div>
        <select
          aria-label="Pumili ng eksena" value={scene.id} onChange={(e) => { const b = engine.beats.find((x) => x.scene.id === e.target.value); if (b) engine.seek(b.start); e.currentTarget.blur(); }}
          className="h-9 min-w-0 max-w-60 rounded-sm bg-white/8 px-2 text-sm text-[#efe3d6] [&>option]:bg-[#150e10]"
        >
          {[...new Map(engine.beats.map((b) => [b.scene.id, b.scene])).values()].map((s) => <option key={s.id} value={s.id}>{s.title.tl}</option>)}
        </select>
        <div className="ml-auto flex items-center gap-x-3 gap-y-1 [@container_player_(min-height:521px)]:flex-wrap">
          <div className="settings flex flex-wrap items-center gap-x-3 gap-y-1" data-open={open}>
          <Segmented label="Paraan ng panonood" value={mode} onChange={engine.setMode} options={[['cinema', 'Cinema'], ['step', 'Step']]} />
          <div className="flex items-center gap-1.5" title="Wika ng boses (V)"><span className="text-sm text-[#c9bbae]">Boses</span><Segmented label="Wika ng boses" value={p.lang} onChange={p.onLang} options={[['tl', 'Tagalog'], ['en', 'English']]} /></div>
          <div className="flex items-center gap-1.5" title="Subtitle (L)"><span className="text-sm text-[#c9bbae]">Subtitle</span><Segmented label="Subtitle" value={p.subs} onChange={p.onSubs} options={[['tl', 'Tagalog'], ['en', 'English'], ['both', 'Both']]} /></div>
          <button type="button" aria-pressed={p.calm} onClick={p.onCalm} title="Bawasan ang kislap at pagyanig" className={`h-9 rounded-sm px-2.5 text-sm font-medium transition ${p.calm ? 'bg-[#d5581f] text-white' : 'bg-white/8 text-[#c9bbae] hover:text-white'}`}>Reduce flashes</button>
          </div>
          <div className="flex">
            <div className="gear"><Btn label="Mga setting" pressed={open} onClick={() => setOpen((o) => !o)}><Icon d={I.gear} /></Btn></div>
            <Btn label={p.muted ? 'Buksan ang tunog (M)' : 'Patayin ang tunog (M)'} pressed={p.muted} onClick={p.onMuted}><Icon d={p.muted ? I.off : I.on} /></Btn>
            <Btn label="Fullscreen" onClick={p.onFullscreen}><Icon d={I.full} /></Btn>
          </div>
        </div>
      </div>
    </div>
  );
}
