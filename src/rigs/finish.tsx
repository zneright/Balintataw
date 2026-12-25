import { Children, Fragment, cloneElement, isValidElement, type ReactNode } from 'react';
import type { CharacterId, Expression, PropId } from '../types/episode';
import { DESIGNS } from './designs';
import type { Design } from './kit';
import { armBuild, bootBuild, legBuild, type Build } from './anatomy';
import { Features, Fist, Foot, INK, Limb, Skull, type LegSpec, type Tone } from './parts';
import { PROPS } from './props';

/**
 * FINISH
 * The clean-up pass over a character drawing: flat, clear colour with only a
 * breath of light in it, and black ink turned to a dark tint of whatever it
 * surrounds. The places behind are painted; the people are not, so they stay
 * readable. Done once per character and kept.
 */
type RGB = [number, number, number];
const parse = (v: unknown): RGB | null => {
  if (typeof v !== 'string' || v[0] !== '#') return null;
  const h = v.length === 4 ? [...v.slice(1)].map((c) => c + c).join('') : v.slice(1, 7);
  return h.length === 6 ? [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB : null;
};
const hex = (c: RGB) => `#${c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')}`;
const mix = (a: RGB, b: RGB, k: number) => a.map((v, i) => v + (b[i] - v) * k) as RGB;
const lum = (c: RGB) => (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255;
const LIGHT: RGB = [255, 214, 164];
const DUSK: RGB = [34, 18, 52];
const PEN = parse(INK)!;
/** The line round a shape: its own colour, gone dark. */
export const penOf = (fill: unknown) => { const c = parse(fill); return c ? hex(mix(mix(c, PEN, 0.72), DUSK, 0.2)) : '#241318'; };
const idOf = (h: string) => `pt${h.slice(1).toLowerCase()}`;
const paintOf = (fill: unknown, used: Set<string>) => { const c = parse(fill); if (!c || lum(c) < 0.03) return fill as string; const h = hex(c); used.add(h); return `url(#${idOf(h)})`; };
const isPen = (stroke: unknown) => { const c = parse(stroke); return !!c && lum(c) < 0.06; };

const SHAPES = new Set(['path', 'ellipse', 'circle', 'rect', 'polygon']);

type LimbSpec = { w0: number; w1: number; len: number; tone: Tone; bulge?: number };
/** Filled with every plain limb the painter meets, when it is an arm being painted: those are drawn by the rig instead. */
let taken: LimbSpec[] | null = null;
let flipped = false;
function walk(node: ReactNode, used: Set<string>): ReactNode {
  if (Array.isArray(node)) return node.map((n) => walk(n, used));
  if (!isValidElement<Record<string, unknown>>(node)) return node;
  const { type, props } = node;
  if (type === Limb && taken) { taken.push(props as unknown as LimbSpec); return null; }
  // A left hand is a right hand turned over.
  if (type === Fist && flipped) return <g key={node.key} transform="scale(-1 1)">{walk((Fist as (p: unknown) => ReactNode)(props), used)}</g>;
  if (typeof type === 'function') return <Fragment key={node.key}>{walk((type as (p: unknown) => ReactNode)(props), used)}</Fragment>;
  // Eyes and mouths are already drawn with the finest pen.
  if (props['data-eye'] !== undefined || props['data-mouth'] !== undefined) return node;
  if (typeof type === 'string' && SHAPES.has(type)) {
    const next: Record<string, unknown> = {};
    const ink = isPen(props.stroke);
    const filled = parse(props.fill);
    if (filled) next.fill = paintOf(props.fill, used);
    if (ink) {
      next.stroke = penOf(props.fill);
      const w = Number(props.strokeWidth ?? 1);
      next.strokeWidth = w > 1.5 ? w * 0.78 : w * 0.9;
      if (!filled) next.opacity = Number(props.opacity ?? 1) * 0.82;
    }
    return cloneElement(node, next);
  }
  if (type === 'defs' || props.children === undefined) return node;
  return cloneElement(node, undefined, ...Children.toArray(props.children as ReactNode).map((c) => walk(c, used)));
}

/** One stretch of a limb in one material. */
export interface Skin { build: Build; from: number; to: number; fill: string; shade: string; light?: string; ink: string }
export interface Painted {
  d: Design;
  /** Flesh or sleeve of each arm; null where the arm is something else (a claw, a stump). */
  arms: (Skin[] | null)[];
  legs: ({ skins: Skin[]; foot: ReactNode } | null)[];
  skull: ReactNode;
  face: (e: Expression) => ReactNode;
  prop: (p: PropId) => ReactNode;
  colours: string[];
}
const kept = new Map<string, Painted>();
export function painted(who: CharacterId, props: Set<PropId>): Painted {
  const key = `${who}|${[...props].sort().join()}`;
  let p = kept.get(key);
  if (p) return p;
  const used = new Set<string>();
  const raw = DESIGNS[who](props);
  const go = (n: ReactNode) => walk(n, used);
  const skin = (tone: Tone, build: Build, from: number, to: number): Skin => ({ build, from, to, fill: paintOf(tone.base, used), shade: paintOf(tone.shade, used), light: tone.light && paintOf(tone.light, used), ink: penOf(tone.base) });
  const arms: Painted['arms'] = []; const upper: ReactNode[] = []; const fore: ReactNode[] = [];
  for (const i of [0, 1] as const) {
    flipped = i === 1;
    taken = [];
    upper[i] = go(raw.upper[i]); const a = taken[0];
    taken = [];
    fore[i] = go(raw.fore[i]); const b = taken[0] as LimbSpec | undefined;
    taken = null;
    if (!a || !b) { upper[i] = go(raw.upper[i]); fore[i] = go(raw.fore[i]); arms[i] = null; flipped = false; continue; }
    flipped = false;
    const build = armBuild(a.w0, a.w1, a.bulge ?? 3, b.w0, b.w1, b.bulge ?? 3);
    arms[i] = a.tone.base === b.tone.base ? [skin(a.tone, build, 0, 2)] : [skin(b.tone, build, 1, 2), skin(a.tone, build, 0, 1.1)];
  }
  const legs = raw.legs.map((l: LegSpec | null) => {
    if (!l) return null;
    const top = 1 + Math.min(0.92, Math.max(0.06, (198 + (l.bootTop ?? -140)) / 172));
    return { skins: [skin(l.tone, legBuild(l.w), 0, 2), skin(l.boot, bootBuild(l.w, top), top, 2)], foot: go(<Foot {...l} />) };
  });
  const d: Design = {
    ...raw, back: go(raw.back), torso: go(raw.torso), skirt: go(raw.skirt), hairBack: go(raw.hairBack), hairFront: go(raw.hairFront), marks: go(raw.marks), helm: go(raw.helm), over: go(raw.over), beast: raw.beast,
    upper: upper as Design['upper'], fore: fore as Design['fore'],
    strands: raw.strands?.map((s) => (s.kind === 'chain' ? s : { ...s, fill: paintOf(s.fill, used), ink: [penOf(s.fill), (s.ink?.[1] ?? 2.3) * 0.6] })),
    capes: raw.capes?.map((c) => ({ ...c, fill: paintOf(c.fill, used), shade: paintOf(c.shade, used), ink: penOf(c.fill) })),
  };
  const faces = new Map<Expression, ReactNode>();
  const face = (e: Expression) => {
    if (!raw.face) return null;
    if (!faces.has(e)) faces.set(e, go(raw.portrait ? raw.portrait.features(e) : <Features f={raw.face} expression={e}>{raw.marks}</Features>));
    return faces.get(e);
  };
  // Every mood is painted now, so that its colours are among the ones handed out.
  (['neutral', 'angry', 'smirk', 'shock', 'warm', 'pain', 'shout', 'closed', 'cold', 'sad'] as const).forEach(face);
  const held = new Map([...props].filter((q) => PROPS[q]).map((q) => [q, go(PROPS[q]!.art)] as const));
  p = {
    d, face, skull: go(raw.portrait ? raw.portrait.skull : raw.face && <Skull f={raw.face} neckW={raw.neckW} />),
    legs, arms,
    prop: (q) => held.get(q) ?? null, colours: [...used],
  };
  kept.set(key, p);
  return p;
}

/** Gradients for one character's colours. The same colour has the same name everywhere, so repeats are harmless. */
export const Palette = ({ of }: { of: string[] }) => (
  <>
    {of.map((h) => {
      const c = parse(h)!; const k = lum(c);
      return (
        <linearGradient key={h} id={idOf(h)} x1=".25" y1="0" x2=".7" y2="1">
          <stop offset="0" stopColor={hex(mix(c, LIGHT, 0.03 + k * 0.05))} /><stop offset=".42" stopColor={h} /><stop offset="1" stopColor={hex(mix(c, DUSK, 0.14))} />
        </linearGradient>
      );
    })}
  </>
);
