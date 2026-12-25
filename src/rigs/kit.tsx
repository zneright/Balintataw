import type { ReactNode } from 'react';
import type { Expression } from '../types/episode';
import type { StrandPhysics } from '../physics/ArticulatedBodyPhysicsEngine';
import { INK, curvy, type FaceSpec, type LegSpec, type Pt, type Tone } from './parts';

type Bone = 'head' | 'torso' | 'pelvis' | 'foreA' | 'foreB';
/** Behind the whole body, between legs and arms, or over everything. */
type StrandLayer = 'back' | 'mid' | 'front';
/** One spring-damped lock, ribbon or chain. `dir` is its rest direction in degrees: 0 = screen-right, 90 = down. */
export interface Strand extends StrandPhysics {
  from: Bone; at: Pt; dir: number; layer: StrandLayer;
  /** Width at the root and at the tip. */
  w: [number, number];
  /** Extra swell halfway along, for a lock that starts and ends thin. */
  belly?: number;
  fill: string; light?: string;
  /** Outline, when it should be finer than the body's. */
  ink?: [colour: string, width: number];
  kind?: 'lock' | 'ribbon' | 'chain';
  /** Added to `dir`, and to the root's x, as the character turns fully screen-right. */
  yaw?: number; shift?: number;
  /** Hangs from gravity instead of following the bone's tilt. */
  hang?: boolean;
}
/** A sheet of cloth held up along its top edge; each column is its own strand. */
export interface Cape extends Omit<StrandPhysics, 'len'> {
  from: Bone; layer: StrandLayer; cols: { at: Pt; dir: number; len: number }[];
  fill: string; shade: string; hem?: string;
  /** Outline colour. */
  ink?: string;
}

/**
 * A character design: proportions plus artwork for each slot of the shared
 * skeleton. Body art uses rig units with the soles at y=0 and the crown near
 * y=-700; arm art is drawn from its joint downward.
 */
export interface Design {
  scale: number;
  shoulder: number;
  headScale?: number;
  /** Mass of a titan: 1 shakes the floor with every step. */
  heft?: number;
  neckW?: number;
  face?: FaceSpec;
  /** A head with its own drawing in place of the shared skull and features. `face` still says where the eyes are. */
  portrait?: { skull: ReactNode; features: (e: Expression) => ReactNode };
  /** Null for robes that reach the floor. */
  legs: [LegSpec | null, LegSpec | null];
  /** Simulated hair, cloth and chains. */
  strands?: Strand[];
  capes?: Cape[];
  /** Not a person: one drawing with its own animated groups replaces every slot. */
  beast?: ReactNode;
  /** Hangs behind everything and sways: cloaks, coat tails. */
  back?: ReactNode;
  torso: ReactNode;
  /** Hangs from the waist, in front of the legs, and sways. */
  skirt?: ReactNode;
  upper: [ReactNode, ReactNode];
  fore: [ReactNode, ReactNode];
  hairBack?: ReactNode;
  hairFront?: ReactNode;
  /** Scars and moles: move with the facial features. */
  marks?: ReactNode;
  /** Replaces the face entirely (helmets). */
  helm?: ReactNode;
  /** Above the arms: pauldrons, collars. */
  over?: ReactNode;
}

export const tone = (base: string, shade: string, light?: string): Tone => ({ base, shade, light });
export const Lock = ({ pts, fill, bow, sw = 2.4 }: { pts: Pt[]; fill: string; bow?: number; sw?: number }) => (
  <path d={curvy(pts, bow)} fill={fill} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
);
