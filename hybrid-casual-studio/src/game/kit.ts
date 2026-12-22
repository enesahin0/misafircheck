/** What the board is made of. Every part is a picture modelled and lit in Blender (tools/art), shown on a flat card, so the board and the menus share one style. */
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DoubleSide, Group, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, TextureLoader, type Texture } from 'three';
import frameUrl from '../assets/kit/frame.webp';
import haloUrl from '../assets/kit/halo.webp';
import homeUrl from '../assets/kit/istanbul.webp';
import levelUrl from '../assets/kit/istanbul-level.webp';
import shellsUrl from '../assets/kit/shells.webp';
import slotUrl from '../assets/kit/slot.webp';
import wetUrl from '../assets/kit/wet.webp';
import { TUBE_H } from './textures';

/** What one container shows this frame. `glow` 0..1.7 marks selection, hints and launch; `wet` fades 1 -> 0 when it dries. */
export interface TubeFrame { time: number; glow: number; tint: Color; wet: number }
/** Built in shell units: 1.3 wide, TUBE_H high, origin in the middle. */
export interface TubeSkin { group: Group; update(f: TubeFrame): void }
export interface Rope { x0: number; x1: number; y: number }
export interface Kit {
  shells: { colors: BufferGeometry[]; hidden: BufferGeometry; mat: MeshBasicMaterial; hot: MeshBasicMaterial };
  home: Texture; level: Texture;
  tube(wet: boolean): TubeSkin;
  /** wooden crate around the tubes; sizes in CSS px, corners keep their size */
  crate(w: number, h: number, corner: number): Mesh;
}
/** drawing order on the board, back to front */
export const LAYER = { crate: 0, halo: 1, slot: 2, shell: 3, wet: 5, rope: 6, rocket: 7 };
const COLS = 4, ROWS = 3, CARD = 1.19; // shells.webp: one square per colour, the last one is the hidden shell
const SLOT_W = 1.53, SLOT_H = 4.59;   // slot.webp in shells, including its empty margin

function shellCard(i: number): BufferGeometry {
  const g = new PlaneGeometry(CARD, CARD), uv = g.attributes.uv, x = i % COLS, y = ROWS - 1 - Math.floor(i / COLS);
  for (let k = 0; k < uv.count; k++) uv.setXY(k, (x + uv.getX(k)) / COLS, (y + uv.getY(k)) / ROWS);
  return g;
}
/** Picture whose four corners never stretch. `cut` is the corner's part of the picture. */
export function nineSlice(w: number, h: number, corner: number, cut: number): BufferGeometry {
  const xs = [-w / 2, -w / 2 + corner, w / 2 - corner, w / 2], ys = [h / 2, h / 2 - corner, -h / 2 + corner, -h / 2], us = [0, cut, 1 - cut, 1], pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { pos.push(xs[c], ys[r], 0); uv.push(us[c], 1 - us[r]); if (r < 3 && c < 3) { const a = r * 4 + c; idx.push(a, a + 4, a + 1, a + 1, a + 4, a + 5); } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(idx); return g;
}

export async function loadKit(): Promise<Kit> {
  const loader = new TextureLoader(), load = async (url: string, mip = true) => { const t = await loader.loadAsync(url); t.colorSpace = SRGBColorSpace; t.generateMipmaps = mip; t.minFilter = mip ? LinearMipmapLinearFilter : LinearFilter; t.anisotropy = 4; return t; };
  const [frame, halo, home, level, shells, slot, wet] = await Promise.all([load(frameUrl), load(haloUrl), load(homeUrl, false), load(levelUrl, false), load(shellsUrl), load(slotUrl), load(wetUrl)]);
  const card = (map: Texture) => new MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false, side: DoubleSide });
  const mat = card(shells), hot = card(shells); hot.color.setRGB(2.6, 2.3, 1.7);
  const slotMat = card(slot), frameMat = card(frame), slotGeo = new PlaneGeometry(SLOT_W, SLOT_H), haloGeo = new PlaneGeometry(SLOT_W * 1.5, SLOT_H * 1.17), wetGeo = new PlaneGeometry(SLOT_W, SLOT_H);
  return {
    shells: { colors: Array.from({ length: 9 }, (_, i) => shellCard(i)), hidden: shellCard(9), mat, hot }, home, level,
    tube(isWet) {
      const group = new Group(), haloM = new MeshBasicMaterial({ map: halo, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending, opacity: 0 }), wetM = card(wet);
      const h = new Mesh(haloGeo, haloM), body = new Mesh(slotGeo, slotMat), w = new Mesh(wetGeo, wetM); h.renderOrder = LAYER.halo; body.renderOrder = LAYER.slot; w.renderOrder = LAYER.wet; h.visible = false; w.visible = isWet; group.add(h, body, w);
      return { group, update(f) { h.visible = f.glow > 0.01; haloM.color.copy(f.tint); haloM.opacity = Math.min(1.4, f.glow); w.visible = f.wet > 0.01; wetM.opacity = f.wet; } };
    },
    crate(w, h, corner) { const m = new Mesh(nineSlice(w, h, corner, 0.2), frameMat); m.renderOrder = LAYER.crate; return m; },
  };
}
export const SLOT_ASPECT = TUBE_H;
