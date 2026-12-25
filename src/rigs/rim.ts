import type { Lighting } from '../types/episode';

/** RIM LIGHT. A bright edge on the side the light is on. In a fight it is one hard line with ink on the other side; in a scene it is laid on softly, and the far edge sinks into the room. */
export function rimFilter(light: Lighting, silhouette: boolean | undefined, spell?: { rgb: string; dx: number; dy: number } | null, soft = false) {
  const side = light.side ?? 1;
  const pinned = light.lightAngleDeg !== undefined ? (light.lightAngleDeg * Math.PI) / 180 : null;
  const dx = spell ? spell.dx * 4.4 : pinned !== null ? Math.cos(pinned) * 4 : side * 3;
  const dy = spell ? spell.dy * 3.4 : pinned !== null ? Math.sin(pinned) * 3.4 : -1;
  const rim = spell ? `rgb(${spell.rgb})` : light.activeLightColor ?? light.rim ?? '#ff8a3c';
  const line = `drop-shadow(${dx.toFixed(1)}px ${dy.toFixed(1)}px 0 ${rim})`;
  if (soft) {
    const near = `drop-shadow(${(dx * 0.55).toFixed(1)}px ${(dy * 0.6).toFixed(1)}px .7px color-mix(in srgb, ${rim} 78%, transparent))`;
    return silhouette ? `brightness(.09) ${near}` : `brightness(${((light.brightness ?? 0.94) + (spell ? 0.05 : 0)).toFixed(2)}) ${near} drop-shadow(${(-dx * 0.7).toFixed(1)}px 2px 3px rgba(10,4,14,.55))`;
  }
  return silhouette ? `brightness(.07) ${line}` : `brightness(${((light.brightness ?? 0.92) + (spell ? 0.05 : 0)).toFixed(2)}) ${line} drop-shadow(${(-dx * 0.8).toFixed(1)}px 1.8px 0 #060304)`;
}
/** The spell on stage as one body sees it, stepped to sixteenths of a turn so the filter only changes when the light really moves. */
export function spellOn(spell: { x: number; y: number; rgb: string } | null, light: Lighting, at?: [number, number]) {
  if (!spell || !at || light.activeLightColor) return null;
  const a = Math.round(Math.atan2(spell.y - at[1], spell.x - at[0]) / (Math.PI / 8)) * (Math.PI / 8);
  return { rgb: spell.rgb, dx: Math.cos(a), dy: Math.sin(a) };
}
