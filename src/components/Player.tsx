import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Episode } from '../types/episode';
import { AudioEngine } from '../engine/AudioEngine';
import { EngineContext, VoiceContext, usePlayback } from '../engine/context';
import { themeOf } from '../engine/continuity';
import { PlaybackEngine, type FlatBeat } from '../engine/PlaybackEngine';
import { VoiceEngine, type VoiceLang } from '../engine/VoiceEngine';
import { TOUCH, goWide, leaveWide } from '../screen';
import { useStored } from '../useStored';
import { Controls } from './Controls';
import { Stage } from './Stage';
import { warmForge } from '../engine/stagePlaces';
import { Subtitles, type SubMode } from './Subtitles';

const NEXT_SUB: Record<SubMode, SubMode> = { both: 'tl', tl: 'en', en: 'both' };

interface Props { episode: Episode; onExit: () => void; onNext?: () => void }
export function Player({ episode, onExit, onNext }: Props) {
  const engine = useMemo(() => new PlaybackEngine(episode), [episode]);
  useEffect(() => {
    const at = episode.scenes.find((s) => s.backdrop.id === 'black_cinder_forge');
    return at && warmForge(!!at.backdrop.night);
  }, [episode]);
  if (import.meta.env.DEV) (window as unknown as { crown: PlaybackEngine }).crown = engine;
  return <EngineContext.Provider value={engine}><PlayerView engine={engine} onExit={onExit} onNext={onNext} /></EngineContext.Provider>;
}

function PlayerView({ engine, onExit, onNext }: { engine: PlaybackEngine } & Omit<Props, 'episode'>) {
  const snap = usePlayback();
  const [subs, setSubs] = useStored<SubMode>('subs', 'both');
  const [muted, setMuted] = useStored('muted', false);
  const [lang, setLang] = useStored<VoiceLang>('voice', 'tl');
  const [calm, setCalm] = useStored('calm', window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [voice, setVoice] = useState<VoiceEngine | null>(null);
  const [awake, setAwake] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const audio = useRef<AudioEngine | null>(null);
  const idle = useRef(0);

  // Mounting follows the click on "Watch", so audio may start here.
  useEffect(() => {
    const a = new AudioEngine();
    audio.current = a;
    a.unlock();
    const bed = (b: FlatBeat) => a.ambience(b.card ? 'silence' : b.ambience ?? b.scene.ambience);
    const music = (b: FlatBeat) => a.music(themeOf(engine.beats, b.index));
    bed(engine.beats[0]);
    music(engine.beats[0]);
    const bus = a.voiceBus!;
    const v = new VoiceEngine(bus.ctx, bus.out, (on) => a.duck(on));
    setVoice(v);
    engine.hold = v.holds;
    const speak = (b: FlatBeat, seek = false) => v.cue(b.line, engine.position() - b.start, engine.beats.slice(b.index + 1).filter((x) => x.line && x.line.style !== 'sound').slice(0, 2).map((x) => x.line!), seek);
    speak(engine.beats[0]);
    const offs = [
      engine.onCue((c) => { if (c.erosion) a.muffle(c.erosion); if (c.sfx) (Array.isArray(c.sfx) ? c.sfx : [c.sfx]).forEach((s) => a.sfx(s, c.gain ?? 1)); }),
      engine.onCut(bed),
      engine.onCut(music),
      engine.onCut(speak),
      engine.onLead((b) => v.lead(b.line!)),
      engine.onFrame((f) => v.tick(f.elapsed, engine.getSnapshot().playing)),
      engine.start(),
    ];
    engine.play();
    return () => { offs.forEach((f) => f()); engine.hold = null; v.dispose(); a.dispose(); };
  }, [engine]);
  useEffect(() => { voice?.setLang(lang); }, [voice, lang]);
  useEffect(() => { audio.current?.setMuted(muted); }, [muted]);
  useEffect(() => { audio.current?.setRunning(snap.playing); }, [snap.playing]);
  useEffect(() => { engine.calm = calm; }, [engine, calm]);

  const wake = useCallback(() => {
    setAwake(true);
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => setAwake(false), 2600);
  }, []);
  useEffect(() => { wake(); return () => window.clearTimeout(idle.current); }, [wake]);

  const act = useCallback(() => (snap.mode === 'step' ? engine.advance : engine.toggle)(), [engine, snap.mode]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.ctrlKey || e.metaKey || e.altKey || el.tagName === 'SELECT') return;
      const k = e.key.toLowerCase();
      if (k === ' ' && el.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) act(); }
      else if (k === 'arrowright') engine.next();
      else if (k === 'arrowleft') engine.prev();
      else if (k === 'm') setMuted((m) => !m);
      else if (k === 'v') setLang((v) => (v === 'tl' ? 'en' : 'tl'));
      else if (k === 'l') setSubs((s) => NEXT_SUB[s]);
      else if (k === 'escape' && !document.fullscreenElement) onExit();
      else return;
      if (k !== ' ') wake();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [act, engine, onExit, setLang, setMuted, setSubs, wake]);

  const show = awake || !snap.playing;
  const fullscreen = () => { if (document.fullscreenElement) leaveWide(); else void goWide(TOUCH ? undefined : root.current ?? undefined); };
  // A finger has no way to hover: the first tap brings the controls, the next one stops the picture.
  const tap = () => { if (!TOUCH || show || snap.mode === 'step') act(); wake(); };

  return (
    <VoiceContext.Provider value={voice}>
    <div ref={root} className={`player fixed bg-black ${show ? '' : 'cursor-none'}`} onPointerMove={(e) => { if (e.pointerType === 'mouse' || show) wake(); }}>
      <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <div className="stage relative overflow-hidden" onClick={tap}>
        <Stage />
        <Subtitles mode={subs} raised={show} />
        {snap.mode === 'step' && snap.held && !snap.ended && <p className="held absolute bottom-[1.4%] right-[3%] text-[clamp(11px,1.3cqw,20px)] text-[#ffcf7a]">{TOUCH ? 'Pindutin para magpatuloy' : 'Space o click para magpatuloy'}</p>}
        {snap.ended && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-black/70" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-wrap justify-center gap-3">
              {onNext && <button type="button" className="btn-primary" onClick={onNext}>Susunod na episode</button>}
              <button type="button" className={onNext ? 'btn-quiet' : 'btn-primary'} onClick={engine.play}>Panooring muli</button>
              <button type="button" className="btn-quiet" onClick={onExit}>Mga episode</button>
            </div>
          </div>
        )}
      </div>
      <Controls visible={show} subs={subs} onSubs={setSubs} lang={lang} onLang={setLang} muted={muted} onMuted={() => setMuted((m) => !m)} calm={calm} onCalm={() => setCalm((c) => !c)} onExit={onExit} onFullscreen={fullscreen} />
      </div>
    </div>
    </VoiceContext.Provider>
  );
}
