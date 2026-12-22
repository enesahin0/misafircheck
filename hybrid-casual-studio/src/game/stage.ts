/** The single Phaser scene: city background, tubes, fuse rope and fireworks. */
import Phaser from 'phaser';
import { FUSE_MOVES } from '../core/rules';
import { save } from '../services/save';
import { Board, type Area } from './board';
import { paintCity } from './city';
import { Fireworks } from './fireworks';
import { buildAtlas } from './textures';

export const HORIZON = 0.4;

export class Stage extends Phaser.Scene {
  board!: Board;
  fx!: Fireworks;
  dpr = 1; vw = 390; vh = 844;
  onTap: (x: number, y: number) => void = () => {};
  onReady: () => void = () => {};
  /** ambient fireworks on menus and during the finale */
  ambient: 'off' | 'slow' | 'finale' = 'off';
  private nextAmbient = 0;
  private bg!: Phaser.GameObjects.Image;
  private bgKey = '';
  private cityState: [number, number] = [0, 0];
  private aura!: Phaser.GameObjects.Image;
  private rope!: Phaser.GameObjects.Graphics;
  private fuse = { on: false, value: 0, shown: 0 };
  private safeTop = 0;

  constructor() { super('stage'); }

  create(): void {
    buildAtlas(this);
    this.readSize();
    this.cameras.main.setOrigin(0, 0).setZoom(this.dpr);
    this.bg = this.add.image(0, 0, 'a', 'px').setOrigin(0, 0);
    this.aura = this.add.image(0, 0, 'a', 'glow').setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    const sky = this.add.layer(), back = this.add.layer(), mid = this.add.layer(), front = this.add.layer();
    this.rope = this.add.graphics();
    const fxLayer = this.add.layer();
    void sky;
    this.fx = new Fireworks(this, fxLayer);
    this.fx.calm = save.settings.calm;
    this.board = new Board(this, back, mid, front, this.fx, () => this.area(), () => this.skySpot());
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => this.onTap(p.x / this.dpr, p.y / this.dpr));
    this.scale.on('resize', () => this.resized());
    this.onReady();
  }

  private readSize(): void {
    this.dpr = window.devicePixelRatio ? Math.min(window.devicePixelRatio, 2.5) : 1;
    this.vw = window.innerWidth; this.vh = window.innerHeight;
    this.safeTop = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat')) || 0;
  }
  resized(): void {
    this.readSize();
    this.cameras.main.setZoom(this.dpr);
    this.setCity(...this.cityState);
    if (this.board.tubes.length) this.board.layout(false);
  }

  /** Space for the tubes: below the skyline, above the booster bar. */
  area(): Area {
    const w = Math.min(this.vw - 16, 620), top = this.vh * HORIZON - this.vh * 0.045, bottom = this.vh - 104;
    return { x: (this.vw - w) / 2, y: top, w, h: bottom - top };
  }
  skySpot() {
    const top = 138 + this.safeTop, bottom = Math.max(top + 30, this.vh * HORIZON * 0.72);
    return { x: this.vw * (0.2 + Math.random() * 0.6), y: top + Math.random() * (bottom - top) };
  }

  setCity(index: number, lit: number): void {
    this.cityState = [index, lit];
    const k = Math.min(this.dpr, 2), w = Math.ceil(this.vw * k), h = Math.ceil(this.vh * k);
    const key = `city-${index}-${lit.toFixed(2)}-${w}x${h}`;
    if (key !== this.bgKey) {
      const tex = this.textures.createCanvas(key, w, h)!;
      paintCity(tex.getContext(), w, h, index, lit, HORIZON);
      tex.refresh();
      const old = this.bgKey;
      this.bg.setTexture(key).setCrop();
      this.bgKey = key;
      if (old) this.textures.remove(old);
    }
    this.bg.setDisplaySize(this.vw, this.vh).setPosition(0, 0);
    this.aura.setPosition(this.vw / 2, this.vh * 0.7).setScale(this.vw / 110, this.vh / 200);
  }

  shake(power: number): void { if (!save.settings.calm) this.cameras.main.shake(90 + power * 40, 0.0015 + power * 0.0011); }

  setFuse(moves: number): void {
    this.fuse.on = moves > 0; this.fuse.value = moves / FUSE_MOVES;
    if (moves === FUSE_MOVES) this.fuse.shown = Math.max(this.fuse.shown, 0.02);
  }
  setAura(on: boolean): void { this.aura.setTint(0xffb347); this.tweens.add({ targets: this.aura, alpha: on ? 0.42 : 0, duration: 500 }); }

  private drawRope(time: number): void {
    const g = this.rope; g.clear();
    this.fuse.shown += (this.fuse.value * (this.fuse.on ? 1 : 0) - this.fuse.shown) * 0.16;
    if (this.fuse.shown < 0.015) return;
    const a = this.area(), w = Math.min(a.w * 0.8, 330), x0 = (this.vw - w) / 2, y0 = a.y - 5, n = 30;
    const at = (t: number) => ({ x: x0 + w * t, y: y0 + Math.sin(t * 9 + 0.6) * 3.2 });
    const path = (to: number, width: number, color: number, alpha: number) => {
      g.lineStyle(width, color, alpha); g.beginPath();
      const m = Math.max(1, Math.round(n * to));
      for (let i = 0; i <= m; i++) { const p = at((i / m) * to); if (i) g.lineTo(p.x, p.y); else g.moveTo(p.x, p.y); }
      g.strokePath();
    };
    path(1, 5, 0x1a1d4e, 0.75);
    path(this.fuse.shown, 6, 0x6b4a1f, 1);
    path(this.fuse.shown, 3, 0xffd79a, 1);
    for (let i = 1; i < FUSE_MOVES; i++) { const p = at(i / FUSE_MOVES); g.fillStyle(0xffffff, 0.8); g.fillCircle(p.x, p.y, 2.6); }
    const tip = at(this.fuse.shown);
    g.fillStyle(0xfff2c0, 1); g.fillCircle(tip.x, tip.y, 4.5 + Math.sin(time / 40) * 1.3);
    if (Math.random() < 0.6) this.fx.sparks(tip.x, tip.y, Math.random() < 0.5 ? 0xffc04d : 0xffffff, 1, 95, 0.12);
  }

  update(time: number, delta: number): void {
    this.fx.update(Math.min(delta, 50) / 1000);
    this.drawRope(time);
    if (this.ambient !== 'off' && time > this.nextAmbient) {
      const f = this.ambient === 'finale', p = this.skySpot();
      this.nextAmbient = time + (f ? 420 : 1500) + Math.random() * (f ? 300 : 1400);
      this.fx.burst(p.x, p.y, Math.floor(Math.random() * 9), f ? 0.5 : 0.55 + Math.random() * 0.25);
    }
  }
}

export function createGame(parent: HTMLElement): Promise<Stage> {
  return new Promise((ready) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const stage = new Stage();
    stage.onReady = () => ready(stage);
    const game = new Phaser.Game({
      type: Phaser.WEBGL, parent, backgroundColor: '#0a0b2e', scene: stage, banner: false,
      audio: { noAudio: true }, // sound comes from services/audio.ts
      scale: { mode: Phaser.Scale.NONE, width: Math.ceil(window.innerWidth * dpr), height: Math.ceil(window.innerHeight * dpr), zoom: 1 / dpr },
      render: { antialias: true, powerPreference: 'high-performance' },
      input: { activePointers: 1 },
    });
    // Phaser skips the CSS size when zoom is 1 (100 % desktop screens), which stretched the board after a
    // window resize. So the canvas CSS size is always set here.
    const fit = () => {
      const w = window.innerWidth, h = window.innerHeight;
      if (w < 2 || h < 2) return; // hidden window: keep the last good size
      const d = Math.min(window.devicePixelRatio || 1, 2.5);
      game.scale.setZoom(1 / d);
      game.scale.resize(Math.ceil(w * d), Math.ceil(h * d));
      game.canvas.style.width = `${w}px`; game.canvas.style.height = `${h}px`;
      game.scale.refresh(); // re-reads the canvas position so taps land on the right tube
      game.canvas.style.width = `${w}px`; game.canvas.style.height = `${h}px`;
    };
    let timer = 0;
    window.addEventListener('resize', () => { clearTimeout(timer); timer = window.setTimeout(fit, 60); });
  });
}
