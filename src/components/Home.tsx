import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { ARCS } from '../data';
import type { Arc, Episode } from '../types/episode';
import { paintBackdrop, paintForeground } from '../engine/backdrops';
import { Fx } from '../engine/Fx';
import { flatten } from '../engine/PlaybackEngine';
import { H, W } from '../engine/math';

/** The arc's own place, alive behind the menu. */
function LiveScene({ arc }: { arc: Arc }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current!.getContext('2d')!;
    const fx = new Fx(new Map());
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const draw = (now: number) => {
      const t = still ? 4000 : now;
      const cam = { x: 800 + Math.sin(t * 0.00012) * 70, y: 440 + Math.cos(t * 0.0001) * 16, zoom: 1.05, rot: 0 };
      const shot = { ctx, cam, time: t, elapsed: t, spec: arc.backdrop };
      paintBackdrop(shot);
      paintForeground(shot);
      fx.weather(ctx, cam, t, arc.ambient ?? []);
      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [arc]);
  return <canvas ref={ref} width={W} height={H} className="absolute inset-0 h-full w-full object-cover" aria-hidden />;
}

const minutes = (e: Episode) => { const l = flatten(e).at(-1)!; return Math.round((l.start + l.duration) / 60000); };

/** Coming back from an episode, or tomorrow, the menu opens on the arc you left. */
const KEY = 'crown.arc';
const lastArc = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

export function Home({ onWatch }: { onWatch: (e: Episode) => void }) {
  const [arc, setArc] = useState<Arc>(() => ARCS.find((a) => a.id === lastArc()) ?? ARCS[0]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const first = arc.episodes.find((s) => s.episode)?.episode;
  const open = (a: Arc) => {
    setArc(a);
    try { localStorage.setItem(KEY, a.id); } catch { /* Private windows may refuse storage; the tab still switches. */ }
  };
  const onKey = (e: KeyboardEvent) => {
    const i = ARCS.indexOf(arc);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ARCS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + ARCS.length) % ARCS.length;
    open(ARCS[n]);
    tabs.current[n]?.focus();
  };
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#050406]">
      <LiveScene arc={arc} />
      <div className="home-shade absolute inset-0" />
      <div className="relative mx-auto flex min-h-dvh max-w-[1500px] flex-col justify-end gap-10 px-6 py-10 sm:px-12 lg:flex-row lg:items-end lg:justify-between">
        <motion.header className="max-w-3xl" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <h1 className="ember-text font-display text-[clamp(2.6rem,6.4vw,6rem)] font-extrabold leading-[0.98]">Crown of the Shattered Firmament</h1>
          {first && (
            <>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#f0e4d8]">{first.synopsis.tl}</p>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-[#c5b5a7]">{first.synopsis.en}</p>
              <button type="button" className="btn-primary mt-8" onClick={() => onWatch(first)}>Panoorin ang Episode {first.number}</button>
            </>
          )}
        </motion.header>
        <nav aria-label="Mga episode" className="w-full shrink-0 lg:w-96">
          <div role="tablist" aria-label="Mga yugto" className="mb-4 flex gap-1 rounded-md bg-black/45 p-1" onKeyDown={onKey}>
            {ARCS.map((a, i) => (
              <button
                key={a.id} ref={(n) => { tabs.current[i] = n; }} id={`tab-${a.id}`} type="button" role="tab" aria-selected={a === arc} aria-controls="arc-panel" tabIndex={a === arc ? 0 : -1}
                onClick={() => open(a)}
                className={`relative flex-1 rounded px-4 py-2.5 font-display text-lg font-semibold transition-colors ${a === arc ? 'text-[#1b0d06]' : 'text-[#f4e9dc] hover:bg-white/10'}`}
              >
                {a === arc && <motion.span layoutId="arc-tab" className="absolute inset-0 rounded bg-[#ffb45a]" transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} />}
                <span className="relative">Arc {a.number}</span>
              </button>
            ))}
          </div>
          <div id="arc-panel" role="tabpanel" aria-labelledby={`tab-${arc.id}`}>
            {arc.title && <h2 className="mb-3 px-2 font-display text-xl font-semibold leading-snug text-[#f4e9dc]">{arc.title.tl}<span className="block font-sans text-sm font-normal text-[#c5b5a7]">{arc.title.en}</span></h2>}
            <ul>
              {arc.episodes.map((s) => {
                const title = s.episode?.title ?? s.title;
                const body = (
                  <>
                    <span className="w-8 font-display text-2xl font-bold">{s.number}</span>
                    <span className="flex-1">
                      <span className="block font-semibold leading-snug">{title?.tl ?? 'Paparating'}</span>
                      <span className="block text-sm opacity-75">{s.episode ? `${title?.en}, ${minutes(s.episode)} min` : title ? 'Paparating' : 'Coming soon'}</span>
                    </span>
                  </>
                );
                return (
                  <li key={s.number} className="border-t border-white/15 last:border-b">
                    {s.episode
                      ? <button type="button" onClick={() => onWatch(s.episode!)} className="flex w-full items-center gap-3 px-2 py-3 text-left text-[#ffd48a] transition hover:bg-[#d5581f]/30">{body}</button>
                      : <div className="flex items-center gap-3 px-2 py-3 text-[#a5988e]">{body}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </main>
  );
}
