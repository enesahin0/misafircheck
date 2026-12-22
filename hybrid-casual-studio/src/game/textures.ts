/** Colours, symbols and sizes shared by the 3D scene and the HTML interface. */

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

export const SHELL = 96;                 // shell picture size in the interface
export const TUBE_W = 1.26, TUBE_H = 4.62; // tube size measured in shells
export const STEP = 0.94;                // vertical distance between shells

export function symbolPath(c: CanvasRenderingContext2D, kind: string, r: number): void {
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
    case 'ring': c.arc(0, 0, r * 0.95, 0, Math.PI * 2); c.closePath(); c.moveTo(r * 0.5, 0); c.arc(0, 0, r * 0.5, 0, Math.PI * 2, true); break;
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

/** Same symbols for the HTML interface. */
export function shellDataUrl(i: number): string {
  const cv = document.createElement('canvas'); cv.width = cv.height = SHELL;
  drawShell(cv.getContext('2d')!, i < 0 ? null : PAINTS[i]);
  return cv.toDataURL();
}
