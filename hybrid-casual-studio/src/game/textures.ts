/** Every sprite is drawn in code into one atlas: crisp, tiny, and a single texture for the GPU. */
import type Phaser from 'phaser';

export interface Paint { hex: number; css: string; dark: string; light: string; symbol: string }
/** Colour-blind friendly: every colour also has its own symbol and its own firework shape. */
export const PAINTS: Paint[] = [
  { hex: 0xff4d5e, css: '#ff4d5e', dark: '#b81f3a', light: '#ff9aa0', symbol: 'heart' },
  { hex: 0xffd23f, css: '#ffd23f', dark: '#c98a00', light: '#fff0a8', symbol: 'star' },
  { hex: 0x35d07f, css: '#35d07f', dark: '#0f8a55', light: '#a4f3c4', symbol: 'triangle' },
  { hex: 0x35c3ff, css: '#35c3ff', dark: '#0a78b8', light: '#a9e8ff', symbol: 'diamond' },
  { hex: 0x9a68ff, css: '#9a68ff', dark: '#5a2fc0', light: '#cfb6ff', symbol: 'moon' },
  { hex: 0xff7ac8, css: '#ff7ac8', dark: '#c23a8b', light: '#ffc4e6', symbol: 'flower' },
  { hex: 0xff8a2b, css: '#ff8a2b', dark: '#b8500a', light: '#ffc793', symbol: 'bolt' },
  { hex: 0xeaf2ff, css: '#eaf2ff', dark: '#93a4c8', light: '#ffffff', symbol: 'ring' },
  { hex: 0x3f66ff, css: '#3f66ff', dark: '#1c34ad', light: '#a1b4ff', symbol: 'square' },
];

export const SHELL = 96;                 // shell size in the atlas
export const TUBE_W = 1.26, TUBE_H = 4.62; // tube size measured in shells
export const STEP = 0.94;                // vertical distance between shells

function symbolPath(c: CanvasRenderingContext2D, kind: string, r: number): void {
  c.beginPath();
  const poly = (n: number, rot: number, inner = 0) => {
    const k = inner ? n * 2 : n;
    for (let i = 0; i < k; i++) {
      const a = rot + (i / k) * Math.PI * 2, q = inner && i % 2 ? r * inner : r;
      c.lineTo(Math.cos(a) * q, Math.sin(a) * q);
    }
    c.closePath();
  };
  switch (kind) {
    case 'heart':
      c.moveTo(0, r * 0.9);
      c.bezierCurveTo(-r * 1.5, -r * 0.1, -r * 0.8, -r * 1.15, 0, -r * 0.4);
      c.bezierCurveTo(r * 0.8, -r * 1.15, r * 1.5, -r * 0.1, 0, r * 0.9);
      break;
    case 'star': poly(5, -Math.PI / 2, 0.48); break;
    case 'triangle': poly(3, -Math.PI / 2); break;
    case 'diamond': c.moveTo(0, -r); c.lineTo(r * 0.72, 0); c.lineTo(0, r); c.lineTo(-r * 0.72, 0); c.closePath(); break;
    case 'moon': c.arc(0, 0, r * 0.95, 0.6, Math.PI * 2 - 0.6); c.quadraticCurveTo(-r * 0.25, 0, r * 0.784, r * 0.536); c.closePath(); break;
    case 'flower': for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2; c.moveTo(Math.cos(a) * r * 0.5 + r * 0.44, Math.sin(a) * r * 0.5); c.arc(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, r * 0.44, 0, 7); } break;
    case 'bolt': [[0.25, -1], [-0.6, 0.15], [-0.05, 0.15], [-0.25, 1], [0.6, -0.2], [0.05, -0.2]].forEach(([x, y]) => c.lineTo(x * r, y * r)); c.closePath(); break;
    case 'ring': c.arc(0, 0, r * 0.95, 0, 7); c.arc(0, 0, r * 0.5, 0, 7, true); break;
    case 'square': c.roundRect(-r * 0.78, -r * 0.78, r * 1.56, r * 1.56, r * 0.25); break;
  }
}

function drawShell(c: CanvasRenderingContext2D, p: Paint | null): void {
  const s = SHELL, body = p ?? { css: '#414a78', dark: '#232a52', light: '#7a86bd', symbol: '?' };
  const g = c.createLinearGradient(0, 3, 0, s - 3);
  g.addColorStop(0, body.light); g.addColorStop(0.28, body.css); g.addColorStop(0.72, body.css); g.addColorStop(1, body.dark);
  c.fillStyle = body.dark; c.beginPath(); c.roundRect(3, 6, s - 6, s - 9, 27); c.fill();
  c.fillStyle = g; c.beginPath(); c.roundRect(3, 3, s - 6, s - 13, 26); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(6, 6, s - 12, s - 20, 23); c.stroke();
  c.save(); c.translate(s / 2, s / 2 - 1);
  if (p) {
    symbolPath(c, p.symbol, 21); c.fillStyle = body.dark; c.globalAlpha = 0.9; c.fill();
    c.globalAlpha = 1; c.translate(0, -2.5); symbolPath(c, p.symbol, 20); c.fillStyle = p.symbol === 'ring' ? '#5d6f9c' : '#fff'; c.fill();
  } else {
    c.fillStyle = '#fff'; c.globalAlpha = 0.85; c.font = '700 52px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, 2);
  }
  c.restore();
  const hi = c.createLinearGradient(0, 8, 0, 34);
  hi.addColorStop(0, 'rgba(255,255,255,.65)'); hi.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = hi; c.beginPath(); c.roundRect(14, 8, s - 28, 20, 12); c.fill();
}

export function buildAtlas(scene: Phaser.Scene): void {
  if (scene.textures.exists('a')) return;
  const tex = scene.textures.createCanvas('a', 1024, 1024)!;
  const c = tex.getContext();
  const put = (name: string, x: number, y: number, w: number, h: number, draw: () => void) => {
    c.save(); c.translate(x, y); draw(); c.restore();
    tex.add(name, 0, x, y, w, h);
  };
  PAINTS.forEach((p, i) => put(`s${i}`, (i % 9) * 100, 0, SHELL, SHELL, () => drawShell(c, p)));
  put('hidden', 900, 0, SHELL, SHELL, () => drawShell(c, null));

  const tw = Math.round(SHELL * TUBE_W), th = Math.round(SHELL * TUBE_H);
  const outline = (inset: number) => { c.beginPath(); c.roundRect(inset, inset + 6, tw - inset * 2, th - inset * 2 - 18, [14, 14, 40, 40]); };
  put('tubeBack', 0, 110, tw, th, () => {
    outline(4); const g = c.createLinearGradient(0, 0, tw, 0);
    g.addColorStop(0, 'rgba(150,175,255,.30)'); g.addColorStop(0.5, 'rgba(70,90,170,.20)'); g.addColorStop(1, 'rgba(150,175,255,.26)');
    c.fillStyle = 'rgba(14,18,52,.55)'; c.fill(); c.fillStyle = g; c.fill();
  });
  put('tubeFront', 140, 110, tw, th, () => {
    outline(4); c.strokeStyle = 'rgba(205,220,255,.75)'; c.lineWidth = 4; c.stroke();
    const g = c.createLinearGradient(8, 0, 34, 0); g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.beginPath(); c.roundRect(11, 26, 16, th - 92, 9); c.fill();
    const rim = c.createLinearGradient(0, 0, 0, 20); rim.addColorStop(0, '#ffe3a3'); rim.addColorStop(1, '#c78a2c');
    c.fillStyle = rim; c.beginPath(); c.roundRect(0, 2, tw, 17, 8); c.fill();
    c.fillStyle = rim; c.beginPath(); c.roundRect(tw * 0.2, th - 17, tw * 0.6, 13, 6); c.fill();
  });
  put('tubeGlow', 280, 100, tw + 40, th + 40, () => {
    c.shadowColor = '#fff'; c.shadowBlur = 18; c.strokeStyle = '#fff'; c.lineWidth = 7;
    c.beginPath(); c.roundRect(20, 22, tw, th - 12, [16, 16, 42, 42]); c.stroke();
  });
  put('wet', 460, 110, tw, th, () => {
    outline(2); const g = c.createLinearGradient(0, 0, 0, th);
    g.addColorStop(0, 'rgba(60,150,235,.72)'); g.addColorStop(1, 'rgba(20,70,170,.80)'); c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(190,232,255,.9)'; c.lineWidth = 3; c.stroke();
    const drop = (x: number, y: number, r: number, a: number) => { c.globalAlpha = a; c.fillStyle = '#dff5ff'; c.beginPath(); c.moveTo(x, y - r * 1.5); c.bezierCurveTo(x + r * 1.5, y + r * 0.2, x + r, y + r * 1.2, x, y + r * 1.2); c.bezierCurveTo(x - r, y + r * 1.2, x - r * 1.5, y + r * 0.2, x, y - r * 1.5); c.fill(); };
    drop(tw / 2, th * 0.45, 25, 0.96); drop(tw * 0.28, th * 0.22, 9, 0.55); drop(tw * 0.72, th * 0.7, 11, 0.55); drop(tw * 0.3, th * 0.78, 7, 0.45); drop(tw * 0.74, th * 0.28, 6, 0.45); c.globalAlpha = 1;
  });
  put('streak', 620, 110, 64, 16, () => {
    const g = c.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.75, 'rgba(255,255,255,.9)'); g.addColorStop(1, '#fff');
    c.fillStyle = g; c.beginPath(); c.moveTo(0, 8); c.quadraticCurveTo(48, 1, 60, 3); c.arc(56, 8, 6, -1.2, 1.2); c.quadraticCurveTo(48, 15, 0, 8); c.fill();
  });
  put('dot', 620, 140, 32, 32, () => {
    const g = c.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(0.3, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, 32, 32);
  });
  put('glow', 700, 110, 256, 256, () => {
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.25, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, 256, 256);
  });
  put('rocket', 620, 190, 40, 72, () => {
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(20, 0); c.quadraticCurveTo(38, 22, 32, 56); c.lineTo(8, 56); c.quadraticCurveTo(2, 22, 20, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(8, 44); c.lineTo(0, 68); c.lineTo(12, 58); c.fill(); c.beginPath(); c.moveTo(32, 44); c.lineTo(40, 68); c.lineTo(28, 58); c.fill();
  });
  put('px', 620, 280, 8, 8, () => { c.fillStyle = '#fff'; c.fillRect(0, 0, 8, 8); });
  tex.refresh();
}

/** Same symbols for the HTML interface. */
export function shellDataUrl(i: number): string {
  const cv = document.createElement('canvas'); cv.width = cv.height = SHELL;
  drawShell(cv.getContext('2d')!, i < 0 ? null : PAINTS[i]);
  return cv.toDataURL();
}
