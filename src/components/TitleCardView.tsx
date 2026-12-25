import { motion } from 'framer-motion';
import type { Beat } from '../types/episode';

type Card = NonNullable<Beat['card']>;

/** The series title breaks along fault lines, then grinds back almost into place. */
function Fractured({ lines, className }: { lines: string[]; className: string }) {
  const slabs = [
    { clip: 'polygon(-5% -20%,38% -20%,31% 120%,-5% 120%)', x: -160, y: 34, r: -4, rest: [-3, 3] },
    { clip: 'polygon(38% -20%,71% -20%,66% 120%,31% 120%)', x: 24, y: -90, r: 3, rest: [0, -3] },
    { clip: 'polygon(71% -20%,105% -20%,105% 120%,66% 120%)', x: 170, y: 46, r: 5, rest: [4, 2] },
  ];
  const text = lines.map((l) => <span key={l} className="block">{l}</span>);
  return (
    <h1 className={`relative ${className}`} aria-label={lines.join(' ')}>
      <span className="invisible" aria-hidden>{text}</span>
      {slabs.map((s, i) => (
        <motion.span
          key={i} aria-hidden className="ember-text absolute inset-0" style={{ clipPath: s.clip }}
          initial={{ opacity: 0, x: s.x, y: s.y, rotate: s.r }} animate={{ opacity: 1, x: s.rest[0], y: s.rest[1], rotate: 0 }}
          transition={{ delay: 0.5 + i * 0.12, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >{text}</motion.span>
      ))}
    </h1>
  );
}

export function TitleCardView({ card }: { card: Card }) {
  const big = card.variant !== 'act';
  return (
    <motion.div className="absolute inset-0 flex flex-col items-center justify-center text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      {card.baybayin && (
        <motion.p
          className="baybayin pointer-events-none absolute text-[26cqw] leading-none text-[#d5581f]" aria-hidden
          initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 0.2, scale: 1 }} transition={{ duration: 3, ease: 'easeOut' }}
        >{card.baybayin}</motion.p>
      )}
      {card.variant === 'series' ? (
        <>
          <Fractured lines={['Crown of the', 'Shattered Firmament']} className="font-display text-[7.4cqw] font-extrabold leading-[1.02]" />
          <motion.div className="mt-[3cqw]" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, duration: 0.8 }}>
            {card.kicker && <p className="text-[1.5cqw] text-[#d9a45c]">{card.kicker.tl}</p>}
            <p className="mt-[0.4cqw] font-display text-[3cqw] font-semibold text-[#f4e9dc]">{card.tl}</p>
            <p className="text-[1.6cqw] text-[#b7a79b]">{card.en}</p>
          </motion.div>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="relative px-[8cqw]">
          {card.kicker && <p className="mb-[1cqw] text-[1.8cqw] text-[#d9a45c]">{card.kicker.tl}</p>}
          <p className={`ember-text font-display font-extrabold leading-[1.05] text-balance ${big ? 'text-[5.4cqw]' : 'text-[6cqw]'}`}>{card.tl}</p>
          <p className="mt-[1cqw] text-[1.9cqw] text-[#c4b3a6]">{card.kicker && big ? `${card.kicker.en} ${card.en}` : card.en}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
