import { createContext, useContext, useEffect, useRef, useSyncExternalStore } from 'react';
import type { Frame, PlaybackEngine } from './PlaybackEngine';
import type { VoiceEngine } from './VoiceEngine';

export const EngineContext = createContext<PlaybackEngine | null>(null);

/** Null until the player has unlocked audio. */
export const VoiceContext = createContext<VoiceEngine | null>(null);

export function useEngine() {
  const e = useContext(EngineContext);
  if (!e) throw new Error('useEngine must be used inside <EngineContext.Provider>');
  return e;
}
export function usePlayback() {
  const e = useEngine();
  return useSyncExternalStore(e.subscribe, e.getSnapshot);
}
/** Run a callback on every drawn frame, always seeing the latest props. `late` runs after every performer has moved. */
export function useFrame(fn: (f: Frame) => void, late = false) {
  const e = useEngine();
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => e.onFrame((f) => ref.current(f), late), [e, late]);
}
