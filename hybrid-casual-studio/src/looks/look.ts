/** A look decides what the board is made of and what lies behind it. Rules, sizes and animations stay the same. */
import type { BufferGeometry, Color, Group, IUniform, Material, Mesh, Scene } from 'three';
import type { Backdrop } from '../gfx/backdrop';
import type { BurstStyle } from '../gfx/burst';

/** What one container shows this frame. `glow` 0..1.7 marks selection, hints and launch; `wet` fades 1 -> 0 when it dries. */
export interface TubeFrame { time: number; glow: number; tint: Color; boom: Color; wet: number; index: number }
/** Built in shell units: 1.26 wide, 4.62 high, origin in the middle. Shells are 0.93 cubes standing at z = 0. */
export interface TubeSkin { group: Group; update(f: TubeFrame): void }
export interface RackCtx {
  /** shell size in px; every other length here is in CSS px, y grows downwards */
  s: number; cx: number; wide: number; top: number; rowH: number; gap: number; pitch: number; perRow: number[]; areaTop: number; vw: number; vh: number;
  /** Adds a model centred on a screen point. z and the model itself are in shell units. Geometry is freed on the next layout. */
  add(g: BufferGeometry, m: Material | Material[], x: number, y: number, z: number, scale?: number): Mesh;
  /** screen point to scene point */
  world(x: number, y: number): [number, number]; group: Group;
}
export interface RackParts { rope: { x0: number; x1: number; y: number }; update?(time: number, party: number, boom: Color): void; dispose?(): void }
export interface ShellSet { colors: BufferGeometry[]; hidden: BufferGeometry; mat: Material; hot: Material }
export interface CityInfo { index: number; lit: number; vw: number; vh: number; camZ: number; eye: number }
export interface Look {
  id: string;
  /** true: the menus take their colours from the variables in ui/skin.css, set under html[data-look=<id>] */
  skin?: boolean;
  shells: ShellSet;
  /**
   * Full-screen picture behind the rack, as a GLSL fragment shader. It may read:
   * varying vec2 v (0..1, up), sampler2D bg (sky, city, fireworks), float wl (v.y of the shore line), float t, float asp, float aura (0..1 finale),
   * vec3 boom (colour of the latest burst, fades), noise helpers h21, vn, fbm.
   */
  ground: string;
  uniforms?: Record<string, IUniform>;
  /** Called after the city was built or resized. Hide parts of it or add models to back.extra. */
  dress?(back: Backdrop, info: CityInfo): void;
  tube(wet: boolean): TubeSkin;
  rack(c: RackCtx): RackParts;
  light: { key: [string, number]; hemi: [string, string, number]; rim: [string, number]; env: number; bloom: number; /** strength of the coloured light a burst throws on the rack */ flash: number };
  /** what the fireworks of this city are made of */
  burst: BurstStyle;
  /** material of the fuse rope beads; the rope itself keeps its burning shader */
  bead: Material;
  /** extra setup of the front scene, called once when the look is chosen */
  enter?(scene: Scene): void;
}
