import { useRef } from 'react';
import { CHARACTERS } from '../data/characters';
import { useEngine, useFrame, usePlayback } from '../engine/context';
import { lineOf } from '../engine/continuity';
import { ramp } from '../engine/math';

export type SubMode = 'tl' | 'en' | 'both';

export function Subtitles({ mode, raised }: { mode: SubMode; raised: boolean }) {
  const engine = useEngine();
  const { index } = usePlayback();
  const { line, carried } = lineOf(engine.beats, index);
  const box = useRef<HTMLDivElement>(null);
  // Timed by the story clock, so subtitles stay in step through pauses and scrubbing.
  useFrame((f) => {
    if (box.current) box.current.style.opacity = String(carried ? 1 - ramp(f.elapsed, line!.over!, 350) : ramp(f.elapsed, f.beat.line?.at ?? 150, 200));
  });
  const style = line?.style ?? (line?.speaker ? 'dialogue' : 'narration');
  const who = line?.speaker ? CHARACTERS[line.speaker] : null;
  const name = line?.as ?? who?.name;
  const lang: 'tl' | 'en' = mode === 'en' ? 'en' : 'tl';
  const soft = style === 'narration' || style === 'thought';

  return (
    <div className={`pointer-events-none absolute inset-x-0 flex justify-center px-[8cqw] transition-[bottom] duration-300 ${raised ? 'lifted bottom-[17%]' : 'bottom-[7.5%]'}`} aria-live="polite">
        {line && (
          <div
            key={index} ref={box} style={{ opacity: 0 }} className="subtitle max-w-[76cqw] text-center"
          >
            {name && style !== 'sound' && <p className="mb-[0.2cqw] text-[clamp(11px,1.45cqw,24px)] font-bold" style={{ color: who?.color }}>{name[lang]}</p>}
            {mode !== 'en' && <p lang="tl" className={`text-[clamp(14px,2.5cqw,42px)] font-bold leading-[1.18] text-balance text-white ${soft ? 'italic' : ''}`}>{style === 'sound' ? `[${line.tl}]` : line.tl}</p>}
            {mode !== 'tl' && (
              <p lang="en" className={`leading-[1.22] text-balance ${mode === 'both' ? 'mt-[0.4cqw] text-[clamp(12px,1.75cqw,30px)] font-medium text-[#ffdf9f]' : 'text-[clamp(14px,2.5cqw,42px)] font-bold text-white'} ${soft ? 'italic' : ''}`}>{style === 'sound' ? `[${line.en}]` : line.en}</p>
            )}
          </div>
        )}
    </div>
  );
}
