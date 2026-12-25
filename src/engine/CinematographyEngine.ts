import type { Beat, CameraMoveId, CharacterId, Join, TransitionIn } from '../types/episode';
import { lineOf, placeOf } from './continuity';
import type { FlatBeat } from './PlaybackEngine';
import { ramp } from './math';

/**
 * CINEMATOGRAPHY
 * No shot stands alone. Each one arrives by a named link, is anchored to
 * something the audience already knows, and moves its lens in a named way.
 * A shot may state all three; whatever it leaves out is read from the staging,
 * so the answer always describes what is really on screen.
 */
export interface ShotLink { transitionIn: TransitionIn; spatialAnchor: string; cameraMove: CameraMoveId }

/** What each link does to the picture. The rest of it is sound, or focus. */
export const PICTURE: Record<TransitionIn, Join> = {
  cut: 'cut', action_match: 'match', visual_match_cut: 'echo', j_cut: 'cut', l_cut: 'cut', rack_focus: 'match', dissolve: 'dissolve', black: 'black',
};
const NAMED: Record<Join, TransitionIn> = { cut: 'cut', match: 'action_match', echo: 'visual_match_cut', dissolve: 'dissolve', black: 'black' };

function moveOf(b: FlatBeat): CameraMoveId {
  if (b.cameraMove) return b.cameraMove;
  const c = b.camera;
  if (b.cameraAngle === 'whip_pan_dash' || c?.ease === 'whip') return 'whip_pan';
  const from = c?.from ?? {}; const to = { ...from, ...c?.to };
  const swing = c?.sweep ? Math.abs(c.sweep[1] - c.sweep[0]) : 0;
  const closer = (to.zoom ?? 1) / (from.zoom ?? 1);
  const rise = (from.y ?? 450) - (to.y ?? 450);
  if (b.combat || b.cues?.some((q) => q.tremor)) return 'handheld_tension';
  if (swing >= 12) return 'orbit';
  if (Math.abs(rise) > 90) return rise > 0 ? 'crane_up' : 'crane_down';
  if (Math.abs((to.x ?? 800) - (from.x ?? 800)) > 160) return 'tracking_pan';
  if (closer > 1.03) return 'slow_dolly_in';
  if (closer < 0.97) return 'dolly_out_reveal';
  return 'static_ma_pause';
}

export function linkOf(beats: FlatBeat[], i: number, join: Join): ShotLink {
  const b = beats[i]; const a = beats[i - 1];
  const transitionIn = b.transitionIn ?? (b.early || b.line?.lead ? 'j_cut' : lineOf(beats, i).carried ? 'l_cut' : b.focus ? 'rack_focus' : a && a.combat && b.combat ? 'action_match' : NAMED[join]);
  const here = placeOf(b);
  const kept = (b.cast ?? []).filter((m) => a?.cast?.some((q) => q.who === m.who)).map((m) => m.who);
  const facing = b.view === undefined ? '' : ` seen towards ${((Math.round(b.view) % 360) + 360) % 360}\u00b0`;
  const spatialAnchor = b.spatialAnchor ?? `${here}${facing}${kept.length ? `, holding on ${[...new Set(kept)].join(' and ')}` : a && placeOf(a) === here ? ', same place as before' : ', new place'}`;
  return { transitionIn, spatialAnchor, cameraMove: moveOf(b) };
}

/** RACK FOCUS. How soft one performer (or the place behind them, 'place') is right now, in px. Null: the shot does not pull focus. */
export function softness(b: Beat, who: CharacterId | 'place', t: number): number | null {
  const f = b.focus;
  if (!f) return null;
  const near = f.power ?? 7;
  const list = (v: typeof f.from) => (Array.isArray(v) ? v : [v]);
  const k = ramp(t, f.at, f.dur ?? 900, 'inOut');
  const first = list(f.from).includes(who); const then = list(f.to).includes(who);
  return near * ((first ? 0 : 1) * (1 - k) + (then ? 0 : 1) * k);
}
