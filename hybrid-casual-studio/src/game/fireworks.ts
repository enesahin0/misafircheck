/** Lightweight firework system: one pooled set of sprites, additive blending, a shape per colour. */
import Phaser from 'phaser';
import { PAINTS } from './textures';

interface P { img: Phaser.GameObjects.Image; vx: number; vy: number; life: number; max: number; drag: number; g: number; size: number; streak: boolean; twinkle: boolean }
type V = [number, number];

/** Velocity patterns, unit scale. */
function pattern(i: number): V[] {
  const out: V[] = [], T = Math.PI * 2, r = Math.random;
  const ring = (n: number, q: number, rot = 0) => { for (let k = 0; k < n; k++) { const a = rot + (k / n) * T; out.push([Math.cos(a) * q, Math.sin(a) * q]); } };
  switch (PAINTS[i].symbol) {
    case 'heart': for (let k = 0; k < 46; k++) { const t = (k / 46) * T; out.push([(16 * Math.sin(t) ** 3) / 17, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17]); } break;
    case 'star': for (let k = 0; k < 10; k++) { const p = (j: number): V => { const a = -T / 4 + (j / 10) * T, q = j % 2 ? 0.44 : 1.08; return [Math.cos(a) * q, Math.sin(a) * q]; }; const a = p(k), b = p(k + 1); for (let m = 0; m < 5; m++) out.push([a[0] + ((b[0] - a[0]) * m) / 5, a[1] + ((b[1] - a[1]) * m) / 5]); } break;
    case 'triangle': for (let arm = 0; arm < 3; arm++) for (let k = 0; k < 16; k++) { const a = (arm / 3) * T + k * 0.13, q = 0.15 + k * 0.062; out.push([Math.cos(a) * q, Math.sin(a) * q]); } break;
    case 'diamond': for (let k = 0; k < 8; k++) { const a = (k / 8) * T; for (let m = 1; m <= 6; m++) out.push([Math.cos(a) * m * 0.18, Math.sin(a) * m * 0.18]); } break;
    case 'moon': for (let k = 0; k < 30; k++) { const a = 0.75 + (k / 29) * (T - 1.5); out.push([Math.cos(a), Math.sin(a)]); } for (let k = 0; k < 20; k++) { const a = 1.0 + (k / 19) * (T - 2); out.push([0.42 + Math.cos(a) * 0.72, Math.sin(a) * 0.78]); } break;
    case 'flower': for (let k = 0; k < 54; k++) { const a = (k / 54) * T, q = 0.45 + 0.6 * Math.abs(Math.cos(2.5 * a)); out.push([Math.cos(a) * q, Math.sin(a) * q]); } break;
    case 'bolt': for (let k = 0; k < 46; k++) { const a = -r() * Math.PI, q = 0.5 + r() * 0.6; out.push([Math.cos(a) * q, Math.sin(a) * q * 0.9 - 0.15]); } break;
    case 'ring': ring(30, 1); ring(18, 0.52, 0.1); break;
    default: for (let k = 0; k < 52; k++) { const a = r() * T, q = Math.sqrt(r()) * 1.05; out.push([Math.cos(a) * q, Math.sin(a) * q]); }
  }
  return out;
}

export class Fireworks {
  private live: P[] = [];
  private free: Phaser.GameObjects.Image[] = [];
  private flashes: Phaser.GameObjects.Image[] = [];
  /** softer flashes and no shake, for photosensitive players */
  calm = false;
  constructor(private scene: Phaser.Scene, private layer: Phaser.GameObjects.Layer, private max = 900) {}

  get count() { return this.live.length; }

  private spawn(frame: string, x: number, y: number, tint: number, o: Partial<P>): void {
    if (this.live.length >= this.max) return;
    let img = this.free.pop();
    if (!img) { img = this.scene.add.image(0, 0, 'a', frame).setBlendMode(Phaser.BlendModes.ADD); this.layer.add(img); }
    img.setFrame(frame).setPosition(x, y).setTint(tint).setAlpha(1).setVisible(true).setRotation(0);
    this.live.push({ img, vx: 0, vy: 0, life: 0, max: 1, drag: 2, g: 60, size: 1, streak: false, twinkle: false, ...o });
  }

  burst(x: number, y: number, color: number, scale = 1): void {
    const tint = PAINTS[color].hex, speed = 225 * scale, willow = PAINTS[color].symbol === 'bolt';
    for (const [px, py] of pattern(color)) {
      const j = 0.96 + Math.random() * 0.08;
      this.spawn('streak', x, y, tint, { vx: px * speed * j, vy: py * speed * j, max: (willow ? 1.7 : 1.15) + Math.random() * 0.35, drag: 1.9, g: willow ? 95 : 48, size: 0.26 * scale, streak: true });
    }
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * 6.28, q = Math.random() * speed * 0.8;
      this.spawn('dot', x, y, 0xffffff, { vx: Math.cos(a) * q, vy: Math.sin(a) * q, max: 1.3 + Math.random() * 0.7, drag: 2.2, g: 40, size: 0.16 * scale, twinkle: true });
    }
    this.flash(x, y, tint, scale);
  }

  private flash(x: number, y: number, tint: number, scale: number): void {
    const f = this.flashes.pop() ?? (() => { const i = this.scene.add.image(0, 0, 'a', 'glow').setBlendMode(Phaser.BlendModes.ADD); this.layer.add(i); return i; })();
    f.setPosition(x, y).setTint(tint).setVisible(true).setAlpha(this.calm ? 0.22 : 0.85).setScale(0.5 * scale);
    this.scene.tweens.add({ targets: f, scale: 2.2 * scale, alpha: 0, duration: this.calm ? 700 : 480, ease: 'Quad.easeOut', onComplete: () => { f.setVisible(false); this.flashes.push(f); } });
  }

  /** small sparks: landing dust, tap feedback, fuse */
  sparks(x: number, y: number, tint: number, n = 8, speed = 90, size = 0.14, up = false): void {
    for (let i = 0; i < n; i++) {
      const a = up ? -Math.PI / 2 + (Math.random() - 0.5) * 1.6 : Math.random() * 6.28, q = speed * (0.4 + Math.random() * 0.8);
      this.spawn('dot', x, y, tint, { vx: Math.cos(a) * q, vy: Math.sin(a) * q, max: 0.35 + Math.random() * 0.3, drag: 2.5, g: 160, size });
    }
  }

  /** rocket flies up with a trail, then calls `done` at the top */
  rocket(x: number, y: number, tx: number, ty: number, color: number, ms: number, done: () => void): void {
    const tint = PAINTS[color].hex;
    const r = this.scene.add.image(x, y, 'a', 'rocket').setTint(tint).setScale(0.42).setBlendMode(Phaser.BlendModes.ADD);
    this.layer.add(r);
    this.scene.tweens.add({
      targets: r, y: ty, duration: ms, ease: 'Cubic.easeIn',
      onUpdate: (_t: unknown, _o: unknown, _k: unknown, _c: unknown) => {
        const p = (y - r.y) / Math.max(1, y - ty);
        r.x = x + (tx - x) * p * p; r.rotation = Math.atan2(tx - x, y - ty) * p;
        this.spawn('dot', r.x + (Math.random() - 0.5) * 5, r.y + 14, Math.random() < 0.5 ? 0xffd9a0 : tint, { vx: (Math.random() - 0.5) * 24, vy: 60 + Math.random() * 60, max: 0.42, drag: 1, g: 40, size: 0.2 });
      },
      onComplete: () => { r.destroy(); done(); },
    });
  }

  update(dt: number): void {
    const keep: P[] = [];
    for (const p of this.live) {
      p.life += dt;
      const t = p.life / p.max;
      if (t >= 1) { p.img.setVisible(false); this.free.push(p.img); continue; }
      const d = Math.exp(-p.drag * dt);
      p.vx *= d; p.vy = p.vy * d + p.g * dt;
      p.img.x += p.vx * dt; p.img.y += p.vy * dt;
      const fade = t < 0.55 ? 1 : 1 - (t - 0.55) / 0.45;
      if (p.streak) {
        const v = Math.hypot(p.vx, p.vy);
        p.img.rotation = Math.atan2(p.vy, p.vx);
        p.img.setScale(p.size * (0.7 + v / 95), p.size * (1.25 - t * 0.5));
        p.img.alpha = fade;
      } else {
        p.img.setScale(p.size * (1 - t * 0.5) * 2);
        p.img.alpha = p.twinkle ? fade * (Math.random() < 0.4 ? 0.25 : 1) : fade;
      }
      keep.push(p);
    }
    this.live = keep;
  }
  clear(): void { for (const p of this.live) { p.img.setVisible(false); this.free.push(p.img); } this.live = []; }
}
