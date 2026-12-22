/** Draws the tubes and plays every move animation. Holds no rules: it only shows what rules.ts decided. */
import Phaser from 'phaser';
import { CAP, canPour, colorOf, isHidden, topGroup, type MoveResult, type State } from '../core/rules';
import { audio } from '../services/audio';
import { buzz } from '../services/haptics';
import { PAINTS, SHELL, STEP, TUBE_H, TUBE_W } from './textures';
import type { Fireworks } from './fireworks';

type Img = Phaser.GameObjects.Image;
interface TubeView { x: number; y: number; back: Img; front: Img; glow: Img; wet: Img; shells: Img[]; busy: number }
export interface Area { x: number; y: number; w: number; h: number }

export class Board {
  tubes: TubeView[] = [];
  private s = 44; // shell size on screen
  private selected = -1;
  private state!: State;
  private hint: Phaser.Tweens.Tween | null = null;
  constructor(
    private scene: Phaser.Scene, private back: Phaser.GameObjects.Layer, private mid: Phaser.GameObjects.Layer,
    private front: Phaser.GameObjects.Layer, private fx: Fireworks, private area: () => Area,
    private skySpot: () => { x: number; y: number },
  ) {}

  /** (Re)creates all sprites from the state. */
  show(state: State, intro: boolean): void {
    this.clear();
    this.state = state;
    state.tubes.forEach((_, i) => this.makeTube(i));
    this.layout(false);
    if (intro) this.tubes.forEach((t, i) => {
      const parts = [t.back, t.front, t.wet, ...t.shells];
      parts.forEach((o) => { const y = o.y; o.y = y + 260; const a = o.alpha; o.alpha = 0; this.scene.tweens.add({ targets: o, y, alpha: a, delay: i * 38, duration: 420, ease: 'Back.easeOut' }); });
    });
  }
  clear(): void {
    this.hint?.remove(); this.hint = null;
    for (const t of this.tubes) [t.back, t.front, t.glow, t.wet, ...t.shells].forEach((o) => { this.scene.tweens.killTweensOf(o); o.destroy(); });
    this.tubes = []; this.selected = -1;
  }

  private img(layer: Phaser.GameObjects.Layer, frame: string): Img { const i = this.scene.add.image(0, 0, 'a', frame); layer.add(i); return i; }
  private makeTube(i: number): void {
    const t: TubeView = {
      x: 0, y: 0, busy: 0, back: this.img(this.back, 'tubeBack'), front: this.img(this.front, 'tubeFront'),
      glow: this.img(this.back, 'tubeGlow').setAlpha(0), wet: this.img(this.front, 'wet').setVisible(this.state.soaked[i]),
      shells: this.state.tubes[i].map((s) => this.img(this.mid, isHidden(s) ? 'hidden' : `s${colorOf(s)}`)),
    };
    this.tubes[i] = t;
  }

  /** Computes size and position of every tube for the current screen. */
  layout(animate: boolean): void {
    const a = this.area(), slots = this.state.slots;
    const rows = Math.max(...slots.map((s) => s.row)) + 1;
    const perRow = Array.from({ length: rows }, (_, r) => slots.filter((s) => s.row === r).length);
    const cols = Math.max(...perRow);
    const gapX = 0.2, gapY = 0.55;
    this.s = Math.min(a.w / (cols * (TUBE_W + gapX)), a.h / (rows * TUBE_H + (rows - 1) * gapY + 0.6), 64);
    const pitch = Math.min((TUBE_W + gapX) * this.s * 1.25, a.w / cols);
    const rowH = TUBE_H * this.s, total = rows * rowH + (rows - 1) * gapY * this.s;
    const top = a.y + (a.h - total) * 0.5 + 0.2 * this.s;
    this.tubes.forEach((t, i) => {
      const { row, col } = slots[i];
      t.x = a.x + a.w / 2 + (col - (perRow[row] - 1) / 2) * pitch;
      t.y = top + row * (rowH + gapY * this.s) + rowH / 2;
      const k = this.s / SHELL;
      for (const o of [t.back, t.front, t.glow, t.wet]) {
        o.setScale(k);
        if (animate) this.scene.tweens.add({ targets: o, x: t.x, y: t.y, duration: 260, ease: 'Cubic.easeOut' }); else o.setPosition(t.x, t.y);
      }
      t.shells.forEach((o, j) => {
        const p = this.spot(i, j); o.setScale(k);
        if (animate) this.scene.tweens.add({ targets: o, x: p.x, y: p.y, duration: 260, ease: 'Cubic.easeOut' }); else o.setPosition(p.x, p.y);
      });
    });
  }
  private spot(tube: number, height: number) {
    const t = this.tubes[tube];
    return { x: t.x, y: t.y + (TUBE_H / 2 - 0.72 - height * STEP) * this.s };
  }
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

  select(i: number): void {
    this.deselect();
    this.selected = i;
    const t = this.tubes[i], n = topGroup(this.state.tubes[i]);
    t.shells.slice(-n).forEach((o, k) => {
      const h = t.shells.length - n + k;
      this.scene.tweens.add({ targets: o, y: this.spot(i, h).y - this.s * 0.5, duration: 130, ease: 'Back.easeOut' });
    });
    t.glow.setTint(PAINTS[colorOf(this.state.tubes[i].at(-1)!)].hex);
    this.scene.tweens.add({ targets: t.glow, alpha: 0.95, duration: 110 });
    this.tubes.forEach((u, j) => { if (j !== i && canPour(this.state, i, j) && this.state.tubes[j].length) { u.glow.setTint(0xffffff); this.scene.tweens.add({ targets: u.glow, alpha: 0.32, duration: 160 }); } });
  }
  deselect(): void {
    if (this.selected < 0) return;
    const i = this.selected, t = this.tubes[i];
    this.selected = -1;
    if (t) t.shells.forEach((o, h) => this.scene.tweens.add({ targets: o, y: this.spot(i, h).y, duration: 110, ease: 'Quad.easeOut' }));
    this.tubes.forEach((u) => this.scene.tweens.add({ targets: u.glow, alpha: 0, duration: 120 }));
  }
  /** Tutorial / idle nudge. */
  pulse(i: number | null): void {
    this.hint?.remove(); this.hint = null;
    this.tubes.forEach((t, j) => { if (j !== this.selected) t.glow.setAlpha(0); });
    if (i === null || !this.tubes[i]) return;
    const g = this.tubes[i].glow.setTint(0xffe08a);
    this.hint = this.scene.tweens.add({ targets: g, alpha: { from: 0.25, to: 1 }, duration: 520, yoyo: true, repeat: -1 });
  }
  shake(i: number): void {
    const t = this.tubes[i];
    if (t.busy) return;
    for (const o of [t.back, t.front, t.wet, ...t.shells]) this.scene.tweens.add({ targets: o, x: { from: t.x - 5, to: t.x }, duration: 260, ease: 'Elastic.easeOut' });
  }

  /** Plays a pour that already happened in the rules. `after` runs when the last shell has landed. */
  pour(from: number, to: number, r: MoveResult, chainBefore: number, after: () => void): void {
    const a = this.tubes[from], b = this.tubes[to];
    this.selected = -1;
    this.tubes.forEach((u) => { this.scene.tweens.killTweensOf(u.glow); u.glow.setAlpha(0); });
    const moving = a.shells.splice(a.shells.length - r.count, r.count).reverse();
    const start = b.shells.length;
    b.shells.push(...moving);
    a.busy++; b.busy++;
    const up = Math.min(this.rim(from), this.rim(to)) - this.s * 0.25;
    moving.forEach((o, k) => {
      const end = this.spot(to, start + k), p0 = { x: o.x, y: o.y }, wait = k * 62, dur = 250 + Math.min(120, Math.abs(end.x - p0.x) * 0.25);
      this.scene.tweens.killTweensOf(o);
      this.front.add(o); // fly over everything
      const st = { t: 0 };
      this.scene.tweens.add({
        targets: st, t: 1, duration: dur, delay: wait, ease: 'Sine.easeInOut',
        onUpdate: () => {
          const t = st.t;
          if (t < 0.28) { o.y = p0.y + (up - p0.y) * (t / 0.28); o.x = p0.x; }
          else if (t < 0.72) { const q = (t - 0.28) / 0.44; o.x = p0.x + (end.x - p0.x) * q; o.y = up - Math.sin(q * Math.PI) * this.s * 0.5; o.rotation = Math.sin(q * Math.PI) * 0.16 * Math.sign(end.x - p0.x || 1); }
          else { const q = (t - 0.72) / 0.28; o.x = end.x; o.rotation = 0; o.y = up + (end.y - up) * q * q; }
        },
        onComplete: () => {
          o.setPosition(end.x, end.y); o.rotation = 0; this.mid.add(o);
          const k0 = this.s / SHELL;
          this.scene.tweens.add({ targets: o, scaleX: { from: k0 * 1.16, to: k0 }, scaleY: { from: k0 * 0.78, to: k0 }, duration: 230, ease: 'Back.easeOut' });
          audio.land(start + k, chainBefore);
          buzz('tick');
          this.fx.sparks(end.x, end.y + this.s * 0.3, PAINTS[r.color].hex, 5, 60, 0.1);
          if (k === moving.length - 1) { a.busy--; b.busy--; after(); }
        },
      });
    });
    if (r.revealed) {
      const top = a.shells.at(-1)!;
      this.scene.time.delayedCall(170, () => {
        audio.reveal();
        const k0 = this.s / SHELL, color = colorOf(this.state.tubes[from].at(-1) ?? 0);
        this.scene.tweens.add({ targets: top, scaleX: 0, duration: 90, yoyo: true, onYoyo: () => top.setFrame(`s${color}`), onComplete: () => top.setScale(k0) });
        this.fx.sparks(top.x, top.y, 0xffffff, 7, 70, 0.1);
      });
    }
  }

  /** Tube squeezes, its shells fuse into a rocket, the rocket bursts in the sky. */
  launch(i: number, r: MoveResult, onBoom: (x: number, y: number) => void): void {
    const t = this.tubes[i], k0 = this.s / SHELL, sky = this.skySpot();
    const gone = t.shells.splice(0, t.shells.length);
    t.busy++;
    t.glow.setTint(PAINTS[r.color].hex).setAlpha(1);
    this.scene.tweens.add({ targets: [t.back, t.front], scaleY: k0 * 0.93, scaleX: k0 * 1.05, duration: 90, yoyo: true, ease: 'Quad.easeOut' });
    gone.forEach((o, h) => {
      this.scene.tweens.killTweensOf(o);
      o.setTint(0xffffff).setTintMode(Phaser.TintModes.ADD);
      this.scene.tweens.add({ targets: o, y: this.rim(i), scaleX: k0 * 0.45, alpha: 0, delay: 40 + (CAP - h) * 22, duration: 170, ease: 'Cubic.easeIn', onComplete: () => o.destroy() });
    });
    const rise = Math.max(250, 380 - r.chain * 18);
    audio.whistle(r.chain, 0.13 + rise / 1000);
    this.scene.time.delayedCall(130, () => {
      buzz('light');
      this.fx.sparks(t.x, this.rim(i), 0xffc870, 16, 170, 0.2, true);
      this.scene.tweens.add({ targets: t.glow, alpha: 0, duration: 260 });
      t.busy--;
      this.fx.rocket(t.x, this.rim(i), sky.x, sky.y, r.color, rise, () => onBoom(sky.x, sky.y));
    });
  }
  /** Shockwave ring reaches soaked neighbours and dries them. */
  dry(list: number[]): void {
    for (const i of list) {
      const w = this.tubes[i].wet;
      this.scene.time.delayedCall(240, () => {
        audio.splash(); buzz('medium');
        this.fx.sparks(this.tubes[i].x, this.tubes[i].y, 0x9fe0ff, 26, 190, 0.2);
        this.scene.tweens.add({ targets: w, alpha: 0, scale: w.scale * 1.18, duration: 260, onComplete: () => w.setVisible(false) });
      });
    }
  }
  addTube(i: number): void {
    this.makeTube(i);
    this.tubes[i].back.setAlpha(0); this.tubes[i].front.setAlpha(0);
    this.layout(true);
    const t = this.tubes[i];
    [t.back, t.front, t.glow, t.wet].forEach((o) => { this.scene.tweens.killTweensOf(o); o.setPosition(t.x, t.y); });
    this.scene.tweens.add({ targets: [t.back, t.front], alpha: 1, duration: 300 });
    this.fx.sparks(t.x, t.y, 0xffe08a, 24, 160, 0.18);
  }
  /** Used after undo and remix: swirl out, then rebuild from the state. */
  rebuild(state: State, swirl: boolean): void {
    if (!swirl) { this.show(state, false); return; }
    const c = this.area(), cx = c.x + c.w / 2, cy = c.y + c.h / 2;
    this.tubes.forEach((t) => { t.busy++; t.shells.forEach((o) => this.scene.tweens.add({ targets: o, x: cx, y: cy, rotation: 5, scale: 0.12, duration: 330, ease: 'Cubic.easeIn' })); });
    this.scene.time.delayedCall(350, () => {
      this.show(state, false);
      this.fx.sparks(cx, cy, 0xcfb6ff, 30, 260, 0.22);
      this.tubes.forEach((t) => t.shells.forEach((o) => { const { x, y, scale } = o; o.setPosition(cx, cy).setScale(0.1); this.scene.tweens.add({ targets: o, x, y, scale, duration: 380, ease: 'Back.easeOut' }); }));
    });
  }
}
