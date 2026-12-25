import { useState } from 'react';
import type { Episode } from './types/episode';
import { ARCS } from './data';
import { Home } from './components/Home';
import { Player } from './components/Player';

const RELEASED = ARCS.flatMap((a) => a.episodes).flatMap((s) => s.episode ?? []);

export default function App() {
  const [episode, setEpisode] = useState<Episode | null>(null);
  if (!episode) return <Home onWatch={setEpisode} />;
  const next = RELEASED[RELEASED.indexOf(episode) + 1];
  return <Player key={episode.id} episode={episode} onExit={() => setEpisode(null)} onNext={next && (() => setEpisode(next))} />;
}
