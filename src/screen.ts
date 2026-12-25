/** A phone or a tablet: held in the hand, and touched. */
export const TOUCH = typeof window !== 'undefined' && window.matchMedia('(hover: none) and (pointer: coarse)').matches;

type Lockable = ScreenOrientation & { lock?: (to: string) => Promise<void> };
type Whole = HTMLElement & { webkitRequestFullscreen?: () => void };
/** Fill the screen and lie down. Must be called from a tap. Where a browser refuses (iPhones do), the player turns itself instead. */
export async function goWide(el: HTMLElement = document.documentElement) {
  try {
    if (!document.fullscreenElement) { if (el.requestFullscreen) await el.requestFullscreen({ navigationUI: 'hide' }); else (el as Whole).webkitRequestFullscreen?.(); }
    await (screen.orientation as Lockable | undefined)?.lock?.('landscape');
  } catch { /* Not allowed here. */ }
}
export function leaveWide() {
  try { screen.orientation?.unlock?.(); } catch { /* It was never locked. */ }
  if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
}
