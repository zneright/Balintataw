import { useRef, type ReactNode } from 'react';
import type { Frame } from '../engine/PlaybackEngine';
import { useFrame } from '../engine/context';
import { clamp, ramp } from '../engine/math';

/** Parts shared by every full-frame close-up. */
interface GProps { children?: ReactNode; tf?: (t: number, time: number) => string; o?: (t: number, time: number) => number; blend?: boolean }
/** An SVG group whose transform and opacity are recomputed every frame. */
export function G({ children, tf, o, blend }: GProps) {
  const ref = useRef<SVGGElement>(null);
  useFrame((f: Frame) => {
    const n = ref.current;
    if (!n) return;
    if (tf) n.setAttribute('transform', tf(f.elapsed, f.time));
    if (o) n.setAttribute('opacity', clamp(o(f.elapsed, f.time)).toFixed(3));
  });
  return <g ref={ref} style={blend ? { mixBlendMode: 'screen' } : undefined}>{children}</g>;
}
/** A path drawn on by beat time. */
export function Draw({ d, at, dur, ...rest }: { d: string; at: number; dur: number; stroke: string; strokeWidth: number }) {
  const ref = useRef<SVGPathElement>(null);
  useFrame((f) => ref.current?.setAttribute('stroke-dashoffset', String(1 - ramp(f.elapsed, at, dur, 'inOut'))));
  return <path ref={ref} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1} fill="none" strokeLinecap="round" strokeLinejoin="round" {...rest} />;
}
export const Frame16x9 = ({ children, bg = '#070406' }: { children: ReactNode; bg?: string }) => (
  <svg viewBox="0 0 1600 900" className="absolute inset-0 h-full w-full" aria-hidden>
    <defs>
      <radialGradient id="i-ember"><stop offset="0" stopColor="#ffdf9a" /><stop offset=".25" stopColor="#ff8a2c" stopOpacity=".75" /><stop offset="1" stopColor="#ff4a10" stopOpacity="0" /></radialGradient>
      <radialGradient id="i-red"><stop offset="0" stopColor="#d8202a" stopOpacity=".9" /><stop offset="1" stopColor="#6a0814" stopOpacity="0" /></radialGradient>
      <radialGradient id="i-amber"><stop offset="0" stopColor="#e08a20" stopOpacity=".85" /><stop offset="1" stopColor="#7a3a08" stopOpacity="0" /></radialGradient>
      <radialGradient id="i-heat"><stop offset="0" stopColor="#ff6a20" stopOpacity=".8" /><stop offset="1" stopColor="#a02408" stopOpacity="0" /></radialGradient>
      <radialGradient id="i-cold"><stop offset="0" stopColor="#f2fbff" /><stop offset=".3" stopColor="#8fd0ff" stopOpacity=".6" /><stop offset="1" stopColor="#3f7fd0" stopOpacity="0" /></radialGradient>
      <radialGradient id="i-gold"><stop offset="0" stopColor="#fff6d2" /><stop offset=".3" stopColor="#ffc24a" stopOpacity=".7" /><stop offset="1" stopColor="#c06a10" stopOpacity="0" /></radialGradient>
      <radialGradient id="i-crimson"><stop offset="0" stopColor="#fff" /><stop offset=".25" stopColor="#ff5a4a" stopOpacity=".8" /><stop offset="1" stopColor="#b0101c" stopOpacity="0" /></radialGradient>
      <linearGradient id="i-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a8791" /><stop offset=".18" stopColor="#4b4851" /><stop offset="1" stopColor="#15131a" /></linearGradient>
      <linearGradient id="i-blade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a2016" /><stop offset=".45" stopColor="#ff7a24" /><stop offset=".72" stopColor="#ffe0a0" /><stop offset="1" stopColor="#ff8a30" /></linearGradient>
      <linearGradient id="i-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1012" /><stop offset="1" stopColor="#050305" /></linearGradient>
    </defs>
    <rect width={1600} height={900} fill={bg} />
    {children}
  </svg>
);
export const flicker = (time: number, p = 0) => 0.8 + 0.12 * Math.sin(time * 0.012 + p) + 0.08 * Math.sin(time * 0.031 + p);
