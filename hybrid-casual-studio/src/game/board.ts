/** Draws the tubes and plays every move animation. Holds no rules: it only shows what rules.ts decided. */
import { Color, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, type Object3D, type Scene, type ShaderMaterial } from 'three';
import { CAP, canPour, colorOf, isHidden, topGroup, type MoveResult, type State } from '../core/rules';
import { ease, type Clock } from '../gfx/clock';
import { BULBS, HALO, brass, brassGeometry, bulbGeometry, dropGeometry, dropMaterial, glassGeometry, glassMaterial, haloMaterial, knobGeometry, plank, shells, socketGeometry, waterGeometry, waterMaterial, wood } from '../gfx/props';
import { audio } from '../services/audio';
import { buzz } from '../services/haptics';
import { PAINTS, STEP, TUBE_H, TUBE_W } from './textures';
import type { Fireworks } from './fireworks';

/** One shell. x and y are CSS pixels, like taps; `sync` moves the model there. */
interface ShellView { kind: string; mesh: Mesh; x: number; y: number; z: number; sx: number; sy: number; roll: number; spin: number; lift: number }
interface TubeView { x: number; y: number; dx: number; k: number; sq: number; body: Group; glass: ShaderMaterial; halo: ShaderMaterial; glow: { a: number; tint: Color }; water: Mesh; drop: Mesh; wet: number; shells: ShellView[]; busy: number }
export interface Area { x: number; y: number; w: number; h: number }
const haloPlane = new PlaneGeometry(...HALO);

export class Board {
  tubes: TubeView[] = [];
  private s = 44; // shell size on screen
  private selected = -1;
  private state!: State;
  private hint: { stop: () => void } | null = null;
  private rack = new Group();
  private bulbs: InstancedMesh | null = null;
  private sockets: InstancedMesh | null = null;
  private wood = wood();
  private time = 0;
  /** where the fuse rope hangs: left end, right end, height */
  rope = { x0: 0, x1: 0, y: 0 };
  /** 0..1 party mode of the string lights */
  party = 0;
  boom = new Color(0);
  constructor(private scene: Scene, private clock: Clock, private fx: Fireworks, private area: () => Area, private skySpot: () => { x: number; y: number }, private toWorld: (x: number, y: number) => [number, number]) { scene.add(this.rack); }

  /** (Re)creates everything from the state. */
  show(state: State, intro: boolean): void {
    this.clear();
    this.state = state;
    state.tubes.forEach((_, i) => this.makeTube(i));
    this.layout(false);
    if (intro) this.tubes.forEach((t, i) => {
      const y = t.y; t.y = y + 40; t.k = 0.001; this.clock.to(t, { y, k: 1 }, { ms: 360, delay: 60 + i * 34, ease: ease.outBack });
      t.shells.forEach((o, j) => { const oy = o.y; o.y = oy - 320; o.sx = o.sy = 0.001; o.spin = 3; this.clock.to(o, { y: oy, sx: 1, sy: 1, spin: 0 }, { ms: 420, delay: 210 + i * 34 + j * 40, ease: ease.outCubic }); });
    });
  }
  clear(): void {
    this.hint?.stop(); this.hint = null;
    for (const t of this.tubes) { this.clock.kill(t); this.clock.kill(t.glow); t.shells.forEach((o) => this.drop(o)); this.scene.remove(t.body); t.body.traverse((o) => { const m = (o as Mesh).material as ShaderMaterial | undefined; if (m?.isShaderMaterial) m.dispose(); }); }
    this.tubes = []; this.selected = -1; this.clearRack();
  }
  private clearRack(): void { this.rack.traverse((o: Object3D) => { const m = o as Mesh; if (m.isMesh && m.userData.own) m.geometry.dispose(); }); this.rack.clear(); this.bulbs?.dispose(); this.sockets?.dispose(); this.bulbs = null; }
  private drop(o: ShellView): void { this.clock.kill(o); this.scene.remove(o.mesh); }

  private makeShell(s: number): ShellView {
    const kind = isHidden(s) ? 'hidden' : `s${colorOf(s)}`, mesh = new Mesh(isHidden(s) ? shells.hidden : shells.colors[colorOf(s)], shells.mat);
    mesh.castShadow = mesh.receiveShadow = true; this.scene.add(mesh);
    return { kind, mesh, x: 0, y: 0, z: 0, sx: 1, sy: 1, roll: 0, spin: 0, lift: 0 };
  }
  private makeTube(i: number): void {
    const body = new Group(), glass = glassMaterial(), halo = haloMaterial(), wet = this.state.soaked[i];
    const h = new Mesh(haloPlane, halo); h.position.z = -0.75; h.renderOrder = -1;
    const back = new Mesh(glassGeometry, glass.clone()); (back.material as ShaderMaterial).side = 1; (back.material as ShaderMaterial).uniforms.glow = glass.uniforms.glow; back.renderOrder = 1;
    const metal = new Mesh(brassGeometry, brass); metal.castShadow = metal.receiveShadow = true;
    const water = new Mesh(waterGeometry, waterMaterial()), drop = new Mesh(dropGeometry, dropMaterial), front = new Mesh(glassGeometry, glass); water.renderOrder = 3; front.renderOrder = 4; drop.position.set(0, 0.15, 0.72); drop.renderOrder = 5;
    water.visible = drop.visible = wet;
    body.add(h, back, metal, water, drop, front); this.scene.add(body);
    this.tubes[i] = { x: 0, y: 0, dx: 0, k: 1, sq: 0, busy: 0, body, glass, halo, glow: { a: 0, tint: new Color('#fff') }, water, drop, wet: wet ? 1 : 0, shells: this.state.tubes[i].map((s) => this.makeShell(s)) };
  }

  /** Computes size and position of every tube for the current screen. */
  layout(animate: boolean): void {
    const a = this.area(), slots = this.state.slots;
    const rows = Math.max(...slots.map((s) => s.row)) + 1;
    const perRow = Array.from({ length: rows }, (_, r) => slots.filter((s) => s.row === r).length);
    const cols = Math.max(...perRow);
    const gapX = 0.2, gapY = 0.72;
    this.s = Math.min(a.w / (cols * (TUBE_W + gapX) + 0.5), a.h / (rows * TUBE_H + (rows - 1) * gapY + 1.2), 66);
    const s = this.s, pitch = Math.min((TUBE_W + gapX) * s * 1.22, (a.w - s * 0.5) / cols);
    const rowH = TUBE_H * s, total = rows * rowH + (rows - 1) * gapY * s;
    const top = a.y + (a.h - total - 1.2 * s) * 0.5 + 0.65 * s;
    this.tubes.forEach((t, i) => {
      const { row, col } = slots[i], x = a.x + a.w / 2 + (col - (perRow[row] - 1) / 2) * pitch, y = top + row * (rowH + gapY * s) + rowH / 2;
      const moved = animate && t.x; this.clock.kill(t); t.k = 1; t.dx = 0; t.sq = 0;
      if (moved) this.clock.to(t, { x, y }, { ms: 260, ease: ease.outCubic }); else { t.x = x; t.y = y; }
      t.shells.forEach((o, j) => { const p = this.spotAt(x, y, j); this.clock.kill(o); Object.assign(o, { sx: 1, sy: 1, roll: 0, spin: 0, lift: 0, z: 0 }); if (moved) this.clock.to(o, p, { ms: 260, ease: ease.outCubic }); else { o.x = p.x; o.y = p.y; } });
    });
    this.buildRack(a, perRow, pitch, top, rowH, gapY * s);
  }
  /** Wooden shelves with brass posts and a string of warm bulbs; the fuse rope hangs between the posts. */
  private buildRack(a: Area, perRow: number[], pitch: number, top: number, rowH: number, gap: number): void {
    this.clearRack();
    const s = this.s, cx = a.x + a.w / 2, wide = Math.max(...perRow) * pitch + 0.22 * s, own = (g: any, m: any, x: number, y: number, z: number, k = s) => { const o = new Mesh(g, m), [wx, wy] = this.toWorld(x, y); o.position.set(wx, wy, z * s); o.scale.setScalar(k); o.castShadow = o.receiveShadow = true; o.userData.own = true; this.rack.add(o); return o; };
    const spots: [number, number][] = [], th = 0.3;
    perRow.forEach((n, r) => {
      const y = top + r * (rowH + gap) + rowH, w = wide; own(plank(w / s, th, 1.7), this.wood, cx, y + (th / 2 + 0.01) * s, 0);
      const c = Math.max(5, Math.round(w / s / 0.62)); for (let i = 0; i < c; i++) spots.push([cx - w / 2 + ((i + 0.5) / c) * w, y + (th + 0.1 + 0.05 * Math.sin((i / (c - 1)) * Math.PI * Math.max(2, n))) * s]);
    });
    const px = wide / 2 - 0.02 * s, yTop = Math.max(a.y - 6, top - 0.75 * s), yBot = top + perRow.length * (rowH + gap) + 3.2 * s;
    for (const q of [-1, 1]) { const h = (yBot - yTop) / s; own(plank(0.24, h, 0.24, 0.05), this.wood, cx + q * px, (yTop + yBot) / 2, -0.82); const k = own(knobGeometry, brass, cx + q * px, yTop - 0.08 * s, -0.82); k.userData.own = false; }
    this.rope = { x0: cx - px, x1: cx + px, y: yTop + 0.16 * s };
    const m = new Matrix4(), n = spots.length; this.bulbs = new InstancedMesh(bulbGeometry, new MeshBasicMaterial(), n); const sockets = this.sockets = new InstancedMesh(socketGeometry, brass, n);
    spots.forEach(([x, y], i) => { const [wx, wy] = this.toWorld(x, y); m.makeScale(s, s, s).setPosition(wx, wy, 0.86 * s); this.bulbs!.setMatrixAt(i, m); this.bulbs!.setColorAt(i, BULBS[i % 4]); m.setPosition(wx, wy + 0.1 * s, 0.86 * s); sockets.setMatrixAt(i, m); });
    this.bulbs.frustumCulled = sockets.frustumCulled = false; this.rack.add(this.bulbs, sockets);
  }
  private spotAt(x: number, y: number, height: number) { return { x, y: y + (TUBE_H / 2 - 0.72 - height * STEP) * this.s }; }
  private spot(tube: number, height: number) { const t = this.tubes[tube]; return this.spotAt(t.x, t.y, height); }
  private rim(tube: number) { return this.tubes[tube].y - (TUBE_H / 2 + 0.35) * this.s; }

  tubeAt(x: number, y: number): number {
    let best = -1, bd = Infinity;
    this.tubes.forEach((t, i) => {
      const dx = Math.abs(x - t.x), dy = Math.abs(y - t.y);
      if (dx < this.s * 0.9 && dy < this.s * (TUBE_H / 2 + 0.45) && dx + dy * 0.2 < bd) { bd = dx + dy * 0.2; best = i; }
    });
    return best;
  }
  isBusy(i: number): boolean { return this.tubes[i].busy > 0; }
  position(i: number) { return { x: this.tubes[i].x, y: this.rim(i) }; }
  private glow(t: TubeView, a: number, ms: number, tint?: number): void { this.clock.kill(t.glow); if (tint !== undefined) t.glow.tint.set(tint); this.clock.to(t.glow, { a }, { ms }); }

  select(i: number): void {
    this.deselect();
    this.selected = i;
    const t = this.tubes[i], n = topGroup(this.state.tubes[i]);
    t.shells.slice(-n).forEach((o) => { this.clock.kill(o); this.clock.to(o, { lift: 0.85, sx: 1, sy: 1 }, { ms: 150, ease: ease.outBack }); });
    this.glow(t, 0.95, 110, PAINTS[colorOf(this.state.tubes[i].at(-1)!)].hex);
    this.tubes.forEach((u, j) => { if (j !== i && canPour(this.state, i, j) && this.state.tubes[j].length) this.glow(u, 0.42, 160, 0xfff0c8); });
  }
  deselect(): void {
    if (this.selected < 0) return;
    const t = this.tubes[this.selected];
    this.selected = -1;
    if (t) t.shells.forEach((o) => { if (o.lift) { this.clock.kill(o); this.clock.to(o, { lift: 0 }, { ms: 120, ease: ease.outQuad }); } });
    this.tubes.forEach((u) => this.glow(u, 0, 120));
  }
  /** Tutorial / idle nudge. */
  pulse(i: number | null): void {
    this.hint?.stop(); this.hint = null;
    this.tubes.forEach((t, j) => { if (j !== this.selected) { this.clock.kill(t.glow); t.glow.a = 0; } });
    if (i === null || !this.tubes[i]) return;
    const g = this.tubes[i].glow; g.tint.set(0xffd27a); g.a = 0.2;
    this.hint = this.clock.to(g, { a: 1 }, { ms: 520, loop: true, ease: ease.inOutSine });
  }
  shake(i: number): void {
    const t = this.tubes[i];
    if (t.busy) return;
    t.dx = -6; this.clock.to(t, { dx: 0 }, { ms: 380, ease: ease.outElastic });
  }

  /** Plays a pour that already happened in the rules. `after` runs when the last shell has landed. */
  pour(from: number, to: number, r: MoveResult, chainBefore: number, after: () => void): void {
    const a = this.tubes[from], b = this.tubes[to], s = this.s;
    this.selected = -1;
    this.tubes.forEach((u) => { this.clock.kill(u.glow); u.glow.a = 0; });
    const moving = a.shells.splice(a.shells.length - r.count, r.count).reverse();
    const start = b.shells.length;
    b.shells.push(...moving);
    a.busy++; b.busy++;
    const up = Math.min(this.rim(from), this.rim(to)) - s * 0.25;
    moving.forEach((o, k) => {
      const end = this.spot(to, start + k); this.clock.kill(o); o.y -= o.lift * s; o.lift = 0; o.sx = o.sy = 1;
      const p0 = { x: o.x, y: o.y }, dir = Math.sign(end.x - p0.x || 1), st = { t: 0 };
      this.clock.to(st, { t: 1 }, {
        ms: 250 + Math.min(120, Math.abs(end.x - p0.x) * 0.25), delay: k * 62, ease: ease.inOutSine,
        step: () => {
          const t = st.t;
          if (t < 0.28) { o.y = p0.y + (up - p0.y) * (t / 0.28); o.x = p0.x; }
          else if (t < 0.72) { const q = (t - 0.28) / 0.44; o.x = p0.x + (end.x - p0.x) * q; o.y = up - Math.sin(q * Math.PI) * s * 0.55; o.roll = -dir * q * Math.PI * 2; o.z = Math.sin(q * Math.PI) * s * 0.9; }
          else { const q = (t - 0.72) / 0.28; o.x = end.x; o.roll = 0; o.z = 0; o.y = up + (end.y - up) * q * q; }
        },
        done: () => {
          o.x = end.x; o.y = end.y; o.roll = 0; o.z = 0; o.sx = 1.13; o.sy = 0.76;
          this.clock.to(o, { sx: 1, sy: 1 }, { ms: 260, ease: ease.outBack });
          b.sq = 0.05; this.clock.to(b, { sq: 0 }, { ms: 240, ease: ease.outElastic });
          audio.land(start + k, chainBefore);
          buzz('tick');
          this.fx.sparks(end.x, end.y + s * 0.3, PAINTS[r.color].hex, 7, 90, 0.12);
          if (k === moving.length - 1) { a.busy--; b.busy--; after(); }
        },
      });
    });
    if (r.revealed) {
      const top = a.shells.at(-1)!;
      this.clock.after(170, () => {
        audio.reveal();
        const color = colorOf(this.state.tubes[from].at(-1) ?? 0), swap = () => { if (top.kind !== 'hidden') return; top.kind = `s${color}`; top.mesh.geometry = shells.colors[color]; };
        this.clock.to(top, { spin: Math.PI * 2 }, { ms: 340, ease: ease.outCubic, step: (t) => { if (t > 0.18) swap(); }, done: () => { swap(); top.spin = 0; } });
        this.fx.sparks(top.x, top.y, 0xffe2a0, 12, 110, 0.12);
      });
    }
  }

  /** The tube squeezes, its shells flash white-hot and become a rocket that bursts in the sky. */
  launch(i: number, r: MoveResult, onBoom: (x: number, y: number) => void): void {
    const t = this.tubes[i], sky = this.skySpot(), gone = t.shells.splice(0, t.shells.length), rimY = this.rim(i);
    t.busy++;
    this.clock.kill(t.glow); t.glow.tint.set(PAINTS[r.color].hex); t.glow.a = 1.7;
    this.clock.to(t, { sq: 0.13 }, { ms: 90, yoyo: true, ease: ease.outQuad });
    gone.forEach((o, h) => {
      this.clock.kill(o); o.mesh.material = shells.hot; o.mesh.castShadow = false;
      this.clock.to(o, { y: rimY, sx: 0.4, sy: 0.7 }, { ms: 110, delay: 20 + (CAP - h) * 11, ease: ease.inCubic, done: () => this.drop(o) });
    });
    const rise = Math.max(250, 380 - r.chain * 18);
    audio.whistle(r.chain, 0.13 + rise / 1000);
    this.clock.after(130, () => {
      buzz('light');
      this.fx.sparks(t.x, rimY, 0xffb050, 30, 240, 0.2, true); this.fx.puff(t.x, rimY, 8);
      this.glow(t, 0, 300);
      t.busy--;
      this.fx.rocket(t.x, rimY, sky.x, sky.y, r.color, rise, () => onBoom(sky.x, sky.y), this.s * 0.8);
    });
  }
  /** The blast reaches soaked neighbours and dries them. */
  dry(list: number[]): void {
    for (const i of list) {
      const t = this.tubes[i];
      this.clock.after(240, () => {
        audio.splash(); buzz('medium');
        this.fx.sparks(t.x, t.y, 0x7fd4ff, 34, 260, 0.2); this.fx.puff(t.x, t.y - this.s, 9, 0xd8efff);
        this.clock.to(t, { wet: 0 }, { ms: 320, done: () => { t.water.visible = t.drop.visible = false; } });
      });
    }
  }
  addTube(i: number): void {
    this.makeTube(i);
    this.layout(true);
    const t = this.tubes[i]; t.k = 0.001;
    this.clock.to(t, { k: 1 }, { ms: 420, ease: ease.outBack });
    this.fx.sparks(t.x, t.y, 0xffe08a, 34, 230, 0.18);
  }
  /** Used after undo and remix: swirl out, then rebuild from the state. */
  rebuild(state: State, swirl: boolean): void {
    if (!swirl) { this.show(state, false); return; }
    const c = this.area(), cx = c.x + c.w / 2, cy = c.y + c.h / 2;
    this.tubes.forEach((t) => { t.busy++; t.shells.forEach((o) => { this.clock.kill(o); this.clock.to(o, { x: cx, y: cy, roll: 5, spin: 6, sx: 0.12, sy: 0.12, z: this.s }, { ms: 340, ease: ease.inCubic }); }); });
    this.clock.after(360, () => {
      if (!this.tubes.length) return; // the player left the level meanwhile
      this.show(state, false);
      this.fx.sparks(cx, cy, 0xcfb6ff, 40, 320, 0.22);
      this.tubes.forEach((t) => t.shells.forEach((o) => { const { x, y } = o; Object.assign(o, { x: cx, y: cy, sx: 0.1, sy: 0.1, spin: -5, z: this.s }); this.clock.to(o, { x, y, sx: 1, sy: 1, spin: 0, z: 0 }, { ms: 420, ease: ease.outBack }); }));
    });
  }

  /** Moves the models to where the numbers above say they are. */
  sync(dt: number): void {
    this.time += dt; const s = this.s, time = this.time, bulb = new Color();
    this.tubes.forEach((t, i) => {
      const [x, y] = this.toWorld(t.x + t.dx, t.y), k = s * Math.max(0.001, t.k), foot = (t.sq * TUBE_H * k) / 2;
      t.body.position.set(x, y - foot, 0); t.body.scale.set(k * (1 + t.sq * 0.6), k * (1 - t.sq), k * (1 + t.sq * 0.6));
      t.halo.uniforms.alpha.value = t.glow.a; (t.halo.uniforms.tint.value as Color).copy(t.glow.tint); (t.glass.uniforms.glow.value as Color).copy(t.glow.tint).multiplyScalar(t.glow.a * 0.55); (t.glass.uniforms.boom.value as Color).copy(this.boom);
      if (t.water.visible) { const m = t.water.material as ShaderMaterial; m.uniforms.t.value = time + i; m.uniforms.alpha.value = t.wet; const g = 1 + (1 - t.wet) * 0.2; t.water.scale.set(g, 1, g); t.drop.scale.setScalar(Math.max(0.001, t.wet * (1 + Math.sin(time * 3 + i) * 0.05))); t.drop.rotation.y = time; }
      t.shells.forEach((o, j) => this.place(o, t.dx, i, j, y, t.k));
    });
    if (this.bulbs) { for (let i = 0; i < this.bulbs.count; i++) { const wave = 0.5 + 0.5 * Math.sin(time * (this.party > 0.5 ? 9 : 1.6) - i * 0.9); this.bulbs.setColorAt(i, bulb.copy(BULBS[i % 4]).multiplyScalar(1.15 + wave * (0.45 + 2.2 * this.party))); } this.bulbs.instanceColor!.needsUpdate = true; }
  }
  private place(o: ShellView, dx: number, i: number, j: number, _ty: number, _k: number): void {
    const s = this.s, [x, y] = this.toWorld(o.x + dx, o.y - o.lift * s), up = o.lift * 2;
    o.mesh.position.set(x, y, o.z + Math.min(0.8, o.lift) * s); o.mesh.scale.set(s * o.sx, s * o.sy, s * o.sx);
    o.mesh.rotation.set(0, o.spin + Math.sin(this.time * 4 + j) * 0.16 * up + Math.sin(i * 7.3 + j * 3.1) * 0.05, o.roll + Math.sin(this.time * 5 + j) * 0.05 * up);
  }
}
