import { useState } from 'react';
import type { Episode } from './types/episode';
import { ARCS } from './data';
import { Home } from './components/Home';
import { Player } from './components/Player';
import { TOUCH, goWide, leaveWide } from './screen';

const RELEASED = ARCS.flatMap((a) => a.episodes).flatMap((s) => s.episode ?? []);

export default function App() {
  const [episode, setEpisode] = useState<Episode | null>(null);
  const watch = (e: Episode) => { if (TOUCH) void goWide(); setEpisode(e); };
  if (!episode) return <Home onWatch={watch} />;
  const next = RELEASED[RELEASED.indexOf(episode) + 1];
  return <Player key={episode.id} episode={episode} onExit={() => { if (TOUCH) leaveWide(); setEpisode(null); }} onNext={next && (() => setEpisode(next))} />;
}
