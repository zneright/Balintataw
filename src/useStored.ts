import { useEffect, useState } from 'react';

/** useState that remembers its value between visits. */
export function useStored<T>(key: string, initial: T) {
  const id = `crown:${key}`;
  const [v, set] = useState<T>(() => {
    try { const s = localStorage.getItem(id); return s === null ? initial : (JSON.parse(s) as T); } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(id, JSON.stringify(v)); } catch { /* private browsing: keep it in memory */ } }, [id, v]);
  return [v, set] as const;
}
