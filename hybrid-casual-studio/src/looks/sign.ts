/** The name of every city as a sign in the city's own material, in the language of the player. Drawn once per city on two pictures: what is there, and what glows. */
import { CustomBlending, LinearMipmapLinearFilter, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, SRGBColorSpace, CanvasTexture, ShaderMaterial, Color } from 'three';
import { makeRng } from '../core/rng';

type C = CanvasRenderingContext2D;
/** Size of the picture. The sign itself stays inside 900 x 290 around (CX, CY); below it the posts disappear behind the board. */
const W = 1024, H = 460, CX = W / 2, CY = 190, FOOT = 335;
export const SIGN = { w: W, h: H, inner: 900, top: 45, foot: FOOT };

const files = import.meta.glob('../assets/signs/*.woff2', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const loading = new Map<string, Promise<unknown>>();
/** Loads the letters of one city; the files hold only the letters that its names need. */
function letters(id: string): Promise<unknown> {
  let p = loading.get(id); if (p) return p;
  const one = (file: string, range?: string) => { const url = files[`../assets/signs/${file}.woff2`]; if (!url) return Promise.resolve(); const f = new FontFace(`sign-${id}`, `url(${url})`, range ? { unicodeRange: range } : {}); return f.load().then((x) => { document.fonts.add(x); }); };
  p = Promise.all([one(id, 'U+0-FF'), one(`${id}-x`, 'U+100-2FF')]).catch(() => {}); loading.set(id, p); return p;
}

const canvas = (): C => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d')!; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = x.lineCap = 'round'; return x; };
const ramp = (c: C, y0: number, y1: number, ...cols: string[]) => { const g = c.createLinearGradient(0, y0, 0, y1); cols.forEach((v, i) => g.addColorStop(i / (cols.length - 1), v)); return g; };

/** One line of lettering, measured and centred. */
class Word {
  size: number; y: number; width: number; top: number; bottom: number;
  constructor(readonly text: string, readonly font: string, maxW: number, maxH: number, cy = CY, readonly space = 0) {
    const c = probe; c.font = `200px ${font}`; set(c, space * 200); const m = c.measureText(text), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    this.size = 200 * Math.min(maxW / w, maxH / h); const k = this.size / 200; this.width = w * k; this.y = cy + ((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2) * k; this.top = this.y - m.actualBoundingBoxAscent * k; this.bottom = this.y + m.actualBoundingBoxDescent * k; this.off = ((m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2) * k;
  }
  private off: number;
  use(c: C): void { c.font = `${this.size}px ${this.font}`; set(c, this.space * this.size); }
  fill(c: C, style: string | CanvasGradient, dx = 0, dy = 0): void { this.use(c); c.fillStyle = style; c.fillText(this.text, CX + this.off + dx, this.y + dy); }
  line(c: C, style: string | CanvasGradient, w: number, dx = 0, dy = 0): void { this.use(c); c.strokeStyle = style; c.lineWidth = w; c.strokeText(this.text, CX + this.off + dx, this.y + dy); }
  /** every letter with its middle */
  each(cb: (ch: string, x: number, w: number, i: number) => void): void { const c = probe; this.use(c); const all = c.measureText(this.text).width; let x = CX - all / 2; [...this.text].forEach((ch, i) => { const w = c.measureText(ch).width; if (ch !== ' ') cb(ch, x + w / 2, w, i); x += w; }); }
}
const set = (c: C, px: number) => { if ('letterSpacing' in c) (c as C & { letterSpacing: string }).letterSpacing = `${px}px`; };
let probeC: C | null = null; const probe = new Proxy({} as C, { get: (_, k) => { probeC ??= canvas(); const v = (probeC as unknown as Record<PropertyKey, unknown>)[k]; return typeof v === 'function' ? v.bind(probeC) : v; }, set: (_, k, v) => { probeC ??= canvas(); (probeC as unknown as Record<PropertyKey, unknown>)[k] = v; return true; }, has: (_, k) => { probeC ??= canvas(); return k in probeC; } });

/** Draws on its own sheet, then paints over it without leaving the shape. */
function shape(draw: (c: C) => void, over?: (c: C) => void): HTMLCanvasElement { const c = canvas(); draw(c); if (over) { c.globalCompositeOperation = 'source-atop'; over(c); } return c.canvas; }
/** Rounded light and shade along the edges, as if the shape were moulded. */
function mould(src: HTMLCanvasElement, light: string, dark: string, r: number): HTMLCanvasElement {
  const hole = canvas(); hole.fillRect(0, 0, W, H); hole.globalCompositeOperation = 'destination-out'; hole.drawImage(src, 0, 0);
  return shape((c) => c.drawImage(src, 0, 0), (c) => { for (const [col, d, b] of [[dark, -0.55, 1.1], [light, 0.5, 0.7]] as const) { c.shadowColor = col; c.shadowBlur = r * b; c.shadowOffsetX = r * d * 0.7; c.shadowOffsetY = r * d; c.drawImage(hole.canvas, 0, 0); } });
}
const shade = (c: C, src: HTMLCanvasElement, dx: number, dy: number, blur: number, col: string) => { c.save(); c.shadowColor = col; c.shadowBlur = blur; c.shadowOffsetX = dx; c.shadowOffsetY = dy; c.drawImage(src, 0, 0); c.restore(); };
const box = (c: C, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const posts = (c: C, xs: number[], w: number, a: string, b: string, y = CY) => { for (const x of xs) { const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, b); g.addColorStop(0.35, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(x - w / 2, y, w, H - y); } };
/** a glowing tube along the letters */
function neon(w: Word, c: C, g: C, tube: string, core: string, width: number): void {
  w.line(c, 'rgba(8,6,26,.55)', width * 3.4, 5, 9); w.line(c, tube, width); w.line(c, core, width * 0.45);
  for (const [b, a] of [[70, 0.9], [26, 0.9]] as const) { g.save(); g.shadowColor = tube; g.shadowBlur = b; g.globalAlpha = a; w.line(g, tube, width); g.restore(); } w.line(g, core, width * 0.5);
}
/** warm bulbs with their glow */
function bulb(c: C, g: C, x: number, y: number, r: number, col = '#ffe2a0'): void { c.fillStyle = '#7a4a1c'; c.beginPath(); c.arc(x, y + r * 0.25, r * 1.25, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); g.save(); g.shadowColor = '#ffb347'; g.shadowBlur = r * 3.2; g.fillStyle = col; g.beginPath(); g.arc(x, y, r * 0.9, 0, 7); g.fill(); g.restore(); }

type Draw = (text: string, c: C, g: C) => void;
const caps = (s: string) => s.toLocaleUpperCase(document.documentElement.lang || 'en');
const SIGNS: Record<string, Draw> = {
  // comic book title, tilted, with printed dots
  newyork(text, c) {
    const w = new Word(caps(text), 'sign-newyork', 800, 220, CY, 0.03); c.save(); c.translate(CX, CY); c.rotate(-0.045); c.translate(-CX, -CY);
    w.line(c, '#11122b', 58, 14, 16); w.line(c, '#fff9ea', 46); w.line(c, '#11122b', 26); for (let i = 14; i > 0; i--) w.fill(c, '#c4122f', i, i);
    const f = shape((x) => w.fill(x, ramp(x, w.top, w.bottom, '#fff04a', '#ffc811', '#ff7d12')), (x) => { x.fillStyle = '#ff5a1f'; for (let j = 0; j < 26; j++) for (let i = 0; i < 90; i++) { const y = w.bottom - j * 9, r = 5.4 * (1 - j / 17); if (r > 0.6) { x.beginPath(); x.arc(CX - 470 + (i + (j % 2) / 2) * 10.5, y, r, 0, 7); x.fill(); } } });
    c.drawImage(f, 0, 0); w.line(c, '#11122b', 5); c.restore();
  },
  // one thin pink neon thread
  paris(text, c, g) {
    const w = new Word(text, 'sign-paris', 640, 260, CY - 4); posts(c, [CX - 190, CX + 190], 9, '#e9b8c8', '#8d5a7a', CY + 86); c.save(); c.shadowColor = 'rgba(46,6,58,.95)'; c.shadowBlur = 46; w.line(c, 'rgba(46,6,58,.55)', 46); w.line(c, 'rgba(46,6,58,.35)', 46); c.restore(); neon(w, c, g, '#ff4fa0', '#fff0f7', 11);
    const swash = (x: C) => { x.beginPath(); x.moveTo(CX - 250, CY + 118); x.bezierCurveTo(CX - 90, CY + 78, CX + 60, CY + 142, CX + 255, CY + 96); x.stroke(); };
    c.strokeStyle = 'rgba(8,6,26,.5)'; c.lineWidth = 20; swash(c); c.strokeStyle = '#ffd98a'; c.lineWidth = 7; swash(c); g.save(); g.shadowColor = '#ffb347'; g.shadowBlur = 30; g.strokeStyle = '#ffcf7a'; g.lineWidth = 7; swash(g); swash(g); g.restore();
  },
  // painted Iznik tile
  istanbul(text, c) {
    const w = new Word(text, 'sign-istanbul', 600, 165, CY), hw = Math.min(440, w.width / 2 + 120), hh = 126;
    const plate = (x: C, o: number) => { const a = hw - o, b = hh - o; x.beginPath(); x.moveTo(CX - a, CY); x.quadraticCurveTo(CX - a + 34, CY - 26, CX - a + 40, CY - b * 0.62); x.quadraticCurveTo(CX - a + 78, CY - b * 0.62, CX - a + 92, CY - b); x.lineTo(CX + a - 92, CY - b); x.quadraticCurveTo(CX + a - 78, CY - b * 0.62, CX + a - 40, CY - b * 0.62); x.quadraticCurveTo(CX + a - 34, CY - 26, CX + a, CY); x.quadraticCurveTo(CX + a - 34, CY + 26, CX + a - 40, CY + b * 0.62); x.quadraticCurveTo(CX + a - 78, CY + b * 0.62, CX + a - 92, CY + b); x.lineTo(CX - a + 92, CY + b); x.quadraticCurveTo(CX - a + 78, CY + b * 0.62, CX - a + 40, CY + b * 0.62); x.quadraticCurveTo(CX - a + 34, CY + 26, CX - a, CY); };
    posts(c, [CX - hw * 0.6, CX + hw * 0.6], 20, '#c8693a', '#7a3a22', CY + 90);
    const p = shape((x) => { plate(x, 0); x.fillStyle = '#1c3fae'; x.fill(); }, (x) => { plate(x, 9); x.strokeStyle = '#26b7b3'; x.lineWidth = 7; x.stroke(); plate(x, 22); x.fillStyle = '#f5f8fb'; x.fill(); plate(x, 31); x.strokeStyle = '#1c3fae'; x.lineWidth = 3; x.stroke(); });
    shade(c, mould(p, 'rgba(255,255,255,.55)', 'rgba(6,14,70,.55)', 9), 5, 12, 16, 'rgba(8,8,40,.6)');
    // a tulip on both sides
    for (const e of [-1, 1]) { c.save(); c.translate(CX + e * (hw - 82), CY + 6); c.rotate(e * 0.32); c.strokeStyle = '#17866f'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 60); c.lineTo(0, 4); c.stroke(); c.fillStyle = '#17866f'; c.beginPath(); c.ellipse(13, 32, 7, 27, 0.5, 0, 7); c.ellipse(-13, 36, 7, 23, -0.5, 0, 7); c.fill(); c.fillStyle = '#e03c2b'; c.strokeStyle = '#1c2f86'; c.lineWidth = 3; for (const [x, r] of [[-11, -0.3], [11, 0.3], [0, 0]]) { c.beginPath(); c.ellipse(x, -22, 11, 32, r, 0, 7); c.fill(); c.stroke(); } c.restore(); }
    w.line(c, '#26b7b3', 15); w.line(c, '#f5f8fb', 7); w.fill(c, ramp(c, w.top, w.bottom, '#2c5be0', '#132c86'));
  },
  // arcade cabinet lettering
  tokyo(text, c, g) {
    const w = new Word(caps(text), 'sign-tokyo', 700, 130, CY), px = w.size / 8; posts(c, [CX - 200, CX + 200], px, '#c8bdf0', '#5a4a9a', CY + 80);
    const hw = w.width / 2 + px * 3, hh = 104, step = (x: C, o: number) => { const a = hw - o, b = hh - o; x.fillRect(CX - a + px, CY - b, 2 * a - 2 * px, 2 * b); x.fillRect(CX - a, CY - b + px, 2 * a, 2 * b - 2 * px); };
    c.fillStyle = 'rgba(8,4,30,.55)'; c.save(); c.translate(8, 14); step(c, 0); c.restore(); c.fillStyle = '#ff5fb0'; step(c, 0); c.fillStyle = '#a5307f'; c.fillRect(CX - hw + px, CY + hh - px * 0.6, 2 * hw - 2 * px, px * 0.6); c.fillStyle = '#1a0f4a'; step(c, px * 0.75);
    w.fill(c, '#2b5be8', px * 0.5, px * 0.55); w.fill(c, ramp(c, w.top, w.bottom, '#ffffff', '#ffffff', '#ffe45f', '#ff9a3c'));
    g.save(); g.shadowColor = '#ff5fc0'; g.shadowBlur = 34; w.fill(g, 'rgba(255,190,120,.55)'); g.restore();
  },
  // fat letters rolled from clay, each a little askew
  cappadocia(text, c) {
    const w = new Word(text, 'sign-cappadocia', 860, 210, CY), cols = ['#ef9a5c', '#f0c07a', '#e47a5a', '#d9a0a8', '#f3d9b0'], rng = makeRng(5); posts(c, [CX - w.width * 0.3, CX + w.width * 0.3], 26, '#b98a5c', '#7a5438', CY + 60);
    w.each((ch, x, _, i) => { const tilt = (rng() - 0.5) * 0.15, up = (rng() - 0.5) * 16, put = (q: C, col: string, line: number) => { w.use(q); q.save(); q.translate(x, w.y); q.rotate(tilt); q.translate(0, up); q.fillStyle = q.strokeStyle = col; q.lineWidth = line; q.strokeText(ch, 0, 0); q.fillText(ch, 0, 0); q.restore(); };
      shade(c, shape((q) => put(q, '#6d2f4a', w.size * 0.05 + 15)), 5, 11, 13, 'rgba(60,24,50,.6)'); c.drawImage(mould(shape((q) => put(q, cols[i % 5], w.size * 0.05)), 'rgba(255,244,220,.75)', 'rgba(110,44,40,.75)', w.size * 0.085), 0, 0); });
  },
  // the opal glass panel of a telephone box
  london(text, c, g) {
    const w = new Word(caps(text), '"sign-london"', 660, 92, CY + 8, 0.06), hw = w.width / 2 + 84, hh = 88; posts(c, [CX - hw + 26, CX + hw - 26], 30, '#d8242f', '#7d0e18', CY);
    const f = shape((x) => { x.beginPath(); x.moveTo(CX - hw, CY + hh); x.lineTo(CX - hw, CY - hh + 24); x.quadraticCurveTo(CX, CY - hh - 62, CX + hw, CY - hh + 24); x.lineTo(CX + hw, CY + hh); x.closePath(); x.fillStyle = '#d01f2c'; x.fill(); });
    shade(c, mould(f, 'rgba(255,170,150,.7)', 'rgba(70,0,12,.75)', 11), 5, 13, 16, 'rgba(6,8,30,.65)');
    box(c, CX - hw + 24, CY - 48, 2 * hw - 48, 112, 5); c.fillStyle = '#8d1420'; c.fill(); box(c, CX - hw + 32, CY - 40, 2 * hw - 64, 96, 3); c.fillStyle = ramp(c, CY - 40, CY + 56, '#f4e6c6', '#e9cf9c'); c.fill();
    box(g, CX - hw + 32, CY - 40, 2 * hw - 64, 96, 3); g.save(); g.shadowColor = '#ffca78'; g.shadowBlur = 24; g.fillStyle = 'rgba(255,214,140,.16)'; g.fill(); g.restore(); g.save(); g.globalCompositeOperation = 'destination-out'; w.line(g, '#000', 3); w.fill(g, '#000'); g.restore();
    w.line(c, '#08070f', 2.5); w.fill(c, '#08070f'); c.fillStyle = '#f2b84a'; c.beginPath(); c.moveTo(CX - 30, CY - 62); c.lineTo(CX - 36, CY - 92); c.lineTo(CX - 17, CY - 78); c.lineTo(CX, CY - 100); c.lineTo(CX + 17, CY - 78); c.lineTo(CX + 36, CY - 92); c.lineTo(CX + 30, CY - 62); c.fill();
  },
  // cut into a marble beam
  rome(text, c) {
    const w = new Word(caps(text), 'sign-rome', 620, 128, CY + 6, 0.12), hw = Math.max(270, w.width / 2 + 96), hh = 92, rng = makeRng(8);
    for (const e of [-1, 1]) { posts(c, [CX + e * (hw - 62)], 74, '#f2e2c8', '#b08f72', CY + 60); c.fillStyle = 'rgba(120,84,70,.4)'; for (let i = -2; i <= 2; i++) c.fillRect(CX + e * (hw - 62) + i * 14 - 2, CY + 90, 4, H); }
    const s = shape((x) => { x.fillStyle = ramp(x, CY - hh, CY + hh, '#fbf0dd', '#ecd6b8'); x.fillRect(CX - hw, CY - hh + 24, 2 * hw, 2 * hh - 38); x.fillRect(CX - hw - 24, CY - hh, 2 * hw + 48, 26); x.fillRect(CX - hw - 12, CY + hh - 18, 2 * hw + 24, 18); }, (x) => { x.lineWidth = 3; for (let i = 0; i < 9; i++) { x.strokeStyle = `rgba(150,110,96,${0.1 + rng() * 0.14})`; let a = CX - hw + rng() * hw * 2, b = CY - hh; x.beginPath(); x.moveTo(a, b); for (let j = 0; j < 6; j++) { a += (rng() - 0.35) * 70; b += 36; x.lineTo(a, b); } x.stroke(); } x.fillStyle = 'rgba(120,80,70,.35)'; x.fillRect(CX - hw, CY - hh + 26, 2 * hw, 7); });
    shade(c, mould(s, 'rgba(255,255,255,.9)', 'rgba(120,74,66,.6)', 8), 4, 12, 16, 'rgba(40,16,30,.6)'); w.fill(c, 'rgba(255,255,255,.95)', 3, 4); w.fill(c, ramp(c, w.top, w.bottom, '#6e2f26', '#b8543a'));
  },
  // knitted scarf: the letters are read off stitch by stitch
  reykjavik(text, c) {
    const cols = Math.min(74, 8 + text.length * 6.6) | 0, rows = 19, sw = 860 / 74, sh = 13.2, probeText = document.createElement('canvas'); probeText.width = cols; probeText.height = rows; const p = probeText.getContext('2d', { willReadFrequently: true })!;
    p.font = '11px sign-reykjavik'; p.textAlign = 'center'; p.fillStyle = '#fff'; p.fillText(caps(text), cols / 2 + 0.5, 13.6); const d = p.getImageData(0, 0, cols, rows).data, x0 = CX - (cols * sw) / 2, y0 = CY - (rows * sh) / 2;
    c.fillStyle = 'rgba(8,16,50,.5)'; box(c, x0 + 2, y0 + 12, cols * sw + 6, rows * sh + 8, 12); c.fill();
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const on = d[(j * cols + i) * 4 + 3] > 105, edge = j < 2 || j > rows - 3, zig = edge && (j === 0 || j === rows - 1 ? i % 2 === 0 : i % 4 < 2); c.strokeStyle = on ? '#fdf6e6' : edge ? (zig ? '#fdf6e6' : '#2c5a94') : '#cf4038'; c.lineWidth = sw * 0.5; const x = x0 + (i + 0.5) * sw, y = y0 + (j + 0.5) * sh;
      c.beginPath(); c.moveTo(x - sw * 0.28, y - sh * 0.36); c.lineTo(x - sw * 0.06, y + sh * 0.34); c.moveTo(x + sw * 0.28, y - sh * 0.36); c.lineTo(x + sw * 0.06, y + sh * 0.34); c.stroke(); c.strokeStyle = 'rgba(20,16,50,.22)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y - sh * 0.4); c.lineTo(x, y + sh * 0.4); c.stroke();
    }
    c.strokeStyle = '#fdf6e6'; c.lineWidth = 4; for (const e of [0, 1]) for (let j = 0; j < rows; j++) { const x = e ? x0 + cols * sw : x0, y = y0 + (j + 0.5) * sh; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (e ? 22 : -22), y + 5 * Math.sin(j * 2)); c.stroke(); }
  },
  // carnival letters full of bulbs
  rio(text, c, g) {
    const w = new Word(text, 'sign-rio', 620, 262, CY); posts(c, [CX - w.width * 0.25, CX + w.width * 0.25], 18, '#ffcf4a', '#a5671c', CY + 60);
    w.line(c, 'rgba(20,6,50,.5)', 44, 7, 14); w.line(c, '#ffd43a', 42); w.line(c, '#0c8a55', 30); w.line(c, '#fff4cc', 12); w.fill(c, ramp(c, w.top, w.bottom, '#ff5fae', '#ff2f86', '#d81a6a'));
    // bulbs follow the green rim
    const m = shape((x) => w.line(x, '#fff', 30)), inner = shape((x) => w.line(x, '#fff', 15)), a = m.getContext('2d')!.getImageData(0, 0, W, H).data, b = inner.getContext('2d')!.getImageData(0, 0, W, H).data, put: [number, number][] = [];
    for (let y = 20; y < H - 20; y += 3) for (let x = 40; x < W - 40; x += 3) { const o = (y * W + x) * 4 + 3; if (a[o] > 200 && b[o] < 40 && put.every(([u, v]) => (u - x) ** 2 + (v - y) ** 2 > 560)) put.push([x, y]); } put.forEach(([x, y]) => bulb(c, g, x, y, 5.6));
  },
  // three layers of cut paper
  prague(text, c) {
    const w = new Word(text, 'sign-prague', 700, 235, CY); for (const [col, lw, d] of [['#7a63c8', 62, 12], ['#f0b65a', 38, 6], ['#fff6e2', 15, 0]] as const) shade(c, shape((x) => { w.line(x, col, lw, d * 0.6, d * 1.2); w.fill(x, col, d * 0.6, d * 1.2); }), 4, 8, 12, 'rgba(10,6,40,.55)');
    c.save(); w.fill(c, '#2d2559'); c.restore();
  },
  // rainbow outlines of the seventies
  sanfrancisco(text, c) {
    const parts = text.split(' '), two = parts.length > 1, ws = two ? parts.map((p, i) => new Word(p, 'sign-sanfrancisco', i ? 740 : 420, i ? 138 : 104, i ? CY + 62 : CY - 76)) : [new Word(text, 'sign-sanfrancisco', 760, 200)];
    ws.forEach((w) => w.line(c, 'rgba(30,8,30,.5)', 62, 6, 13)); for (const [col, lw] of [['#2f9c94', 62], ['#e8542a', 48], ['#ffa83a', 34], ['#ffe2a0', 20], ['#4a1c22', 7]] as const) ws.forEach((w) => w.line(c, col, lw)); ws.forEach((w) => w.fill(c, ramp(c, w.top, w.bottom, '#fff6dc', '#ffe0a8')));
  },
  // a royal cartouche on papyrus
  cairo(text, c) {
    const w = new Word(caps(text), 'sign-cairo', 600, 118, CY + 2, 0.05), hw = w.width / 2 + 92, hh = 100, rng = makeRng(3); posts(c, [CX - hw * 0.55, CX + hw * 0.55], 24, '#e8b64a', '#8a5a1c', CY + 70);
    const p = shape((x) => { box(x, CX - hw, CY - hh, hw * 2, hh * 2, hh); x.fillStyle = '#e9b13e'; x.fill(); x.fillRect(CX + hw - 6, CY - hh * 0.8, 26, hh * 1.6); }); shade(c, mould(p, 'rgba(255,246,190,.9)', 'rgba(120,60,10,.75)', 11), 5, 12, 16, 'rgba(20,8,30,.6)');
    const s = shape((x) => { box(x, CX - hw + 20, CY - hh + 20, hw * 2 - 40, hh * 2 - 40, hh - 20); x.fillStyle = '#f3dfae'; x.fill(); }, (x) => { x.lineWidth = 2; for (let i = 0; i < 80; i++) { x.strokeStyle = `rgba(150,104,40,${0.08 + rng() * 0.12})`; const y = CY - hh + rng() * hh * 2, z = CX - hw + rng() * hw * 2; x.beginPath(); if (i % 2) { x.moveTo(CX - hw, y); x.lineTo(CX + hw, y + 4); } else { x.moveTo(z, CY - hh); x.lineTo(z + 3, CY + hh); } x.stroke(); } }); c.drawImage(mould(s, 'rgba(255,255,255,0)', 'rgba(110,60,16,.45)', 9), 0, 0);
    w.line(c, 'rgba(255,248,220,.8)', 6, 2, 3); w.fill(c, ramp(c, w.top, w.bottom, '#2b57c4', '#14327e')); for (const [e, col] of [[-1, '#c8432b'], [1, '#c8432b']] as const) { c.fillStyle = col; c.beginPath(); c.arc(CX + e * (hw - 52), CY, 13, 0, 7); c.fill(); }
  },
  // letters of broken tiles
  barcelona(text, c) {
    const w = new Word(text, 'sign-barcelona', 830, 210, CY), cols = ['#d8452e', '#1c7fb8', '#e08a1c', '#1f9384', '#3a55bc', '#d8452e', '#1c7fb8'], rng = makeRng(21), pts: [number, number, string][] = [], G = 25, mid: number[] = []; w.each((_, x) => mid.push(x)); posts(c, [CX - w.width * 0.3, CX + w.width * 0.3], 26, '#e6c79c', '#9a7450', CY + 60);
    for (let j = -1; j < H / G + 1; j++) for (let i = -1; i < W / G + 1; i++) { const x = (i + 0.15 + rng() * 0.7) * G, near = mid.reduce((q, m, l) => (Math.abs(m - x) < Math.abs(mid[q] - x) ? l : q), 0), t = rng(); pts.push([x, (j + 0.15 + rng() * 0.7) * G, `#${new Color(cols[near % cols.length]).lerp(new Color(t < 0.5 ? '#ffffff' : '#10204a'), Math.abs(t - 0.5) * 0.6).getHexString()}`]); }
    const f = shape((x) => { w.line(x, '#000', 12); w.fill(x, '#000'); }, (x) => { const n = Math.ceil(W / G) + 3, im = x.createImageData(W, H), rgb = pts.map((p) => new Color(p[2]).convertLinearToSRGB()); for (let y = 0; y < H; y++) for (let q = 0; q < W; q++) { const ci = Math.floor(q / G) + 1, cj = Math.floor(y / G) + 1; let m1 = 1e9, m2 = 1e9, b = 0; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const k = (cj + dj) * n + ci + di, p = pts[k]; if (!p) continue; const d = (p[0] - q) ** 2 + (p[1] - y) ** 2; if (d < m1) { m2 = m1; m1 = d; b = k; } else if (d < m2) m2 = d; } const e = Math.sqrt(m2) - Math.sqrt(m1), o = (y * W + q) * 4, v = rgb[b], l = e < 2.6 ? 0 : e < 5 ? 0.86 : 1; im.data[o] = l ? v.r * 255 * l : 236; im.data[o + 1] = l ? v.g * 255 * l : 222; im.data[o + 2] = l ? v.b * 255 * l : 196; im.data[o + 3] = 255; } const t = canvas(); t.putImageData(im, 0, 0); x.drawImage(t.canvas, 0, 0); });
    w.line(c, 'rgba(16,20,50,.5)', 40, 6, 13); w.line(c, '#5c2f2a', 48); const rim = shape((x) => w.line(x, '#fbf1dc', 34)); c.drawImage(mould(rim, 'rgba(255,255,255,.8)', 'rgba(130,84,60,.7)', 8), 0, 0); c.drawImage(f, 0, 0);
  },
  // golden handwriting
  vienna(text, c, g) {
    const w = new Word(text, 'sign-vienna', 760, 285, CY); posts(c, [CX - w.width * 0.22, CX + w.width * 0.22], 9, '#f5d489', '#8a6428', CY + 70); w.line(c, 'rgba(6,10,8,.6)', 22, 5, 10); w.line(c, '#6e4a16', 13); w.line(c, '#d9a441', 7); w.fill(c, ramp(c, w.top, w.bottom, '#fff6d2', '#f7d37e', '#d99a34', '#ffe9a8'));
    g.save(); g.shadowColor = '#ffb84a'; g.shadowBlur = 34; w.fill(g, 'rgba(255,205,110,.35)'); g.restore();
  },
  // one plain block for every letter
  berlin(text, c) {
    const s = caps(text), n = [...s].length, u = Math.min(150, 860 / n), h = 168, x0 = CX - (u * n) / 2, cols: [string, string][] = [['#e23b2e', '#fff6e2'], ['#f3ead6', '#14151c'], ['#f2b41f', '#14151c'], ['#2a5fd0', '#fff6e2'], ['#14151c', '#f2b41f']]; posts(c, [x0 + u * 0.5, x0 + u * (n - 0.5)], 16, '#23242c', '#14151c');
    c.fillStyle = 'rgba(6,6,20,.5)'; c.fillRect(x0 + 10, CY - h / 2 + 14, u * n, h); const w = new Word(s, 'sign-berlin', 2000, 104, CY);
    [...s].forEach((ch, i) => { const [a, b] = cols[i % 5], y = CY - h / 2 + (i % 2 ? 0 : 0), x = x0 + i * u; c.fillStyle = a; c.fillRect(x, y, u + 0.5, h); c.fillStyle = 'rgba(0,0,0,.13)'; c.beginPath(); if (i % 3 === 0) { c.moveTo(x, y + h); c.lineTo(x + u, y + h); c.lineTo(x + u, y); } else if (i % 3 === 1) c.arc(x + u / 2, y + h, u / 2, Math.PI, 0); else c.rect(x, y + h * 0.78, u, h * 0.22); c.fill(); w.use(c); c.fillStyle = b; c.fillText(ch, x + u / 2, w.y); });
  },
  // hand painted surfboard
  sydney(text, c) {
    const w = new Word(text, 'sign-sydney', 560, 170, CY - 4), hw = 446, hh = 118, b = (x: C, o: number) => { x.beginPath(); x.moveTo(CX - hw + o * 1.6, CY); x.bezierCurveTo(CX - hw * 0.72, CY - hh * 1.25 + o, CX + hw * 0.5, CY - hh * 1.3 + o, CX + hw - o * 1.6, CY); x.bezierCurveTo(CX + hw * 0.5, CY + hh * 1.3 - o, CX - hw * 0.72, CY + hh * 1.25 - o, CX - hw + o * 1.6, CY); };
    posts(c, [CX - 230, CX + 230], 24, '#d9b98a', '#8a6844', CY + 50); const s = shape((x) => { b(x, 0); x.fillStyle = '#fbf3e0'; x.fill(); }, (x) => { x.fillStyle = '#ff7a5c'; x.fillRect(CX + 306, 0, 26, H); x.fillStyle = '#1f9f9c'; x.fillRect(CX + 340, 0, 200, H); x.fillStyle = '#1f9f9c'; x.fillRect(0, 0, CX - 340, H); x.fillStyle = '#ff7a5c'; x.fillRect(CX - 332, 0, 26, H); x.fillStyle = 'rgba(150,104,60,.5)'; x.fillRect(0, CY - 1.5, W, 3); });
    shade(c, mould(s, 'rgba(255,255,255,.9)', 'rgba(60,60,80,.55)', 12), 6, 13, 18, 'rgba(8,24,50,.55)'); w.line(c, '#fbf3e0', 20); w.line(c, '#f2b84a', 9, 4, 6); w.fill(c, ramp(c, w.top, w.bottom, '#1f8f98', '#15606e'));
  },
  // enamel shop sign with a row of bulbs
  copenhagen(text, c, g) {
    const w = new Word(text, 'sign-copenhagen', 660, 128, CY), hw = w.width / 2 + 84, hh = 96; posts(c, [CX - hw * 0.6, CX + hw * 0.6], 18, '#8a5a34', '#4a2c18', CY + 70); const p = shape((x) => { box(x, CX - hw, CY - hh, hw * 2, hh * 2, 34); x.fillStyle = '#c8372f'; x.fill(); }, (x) => { box(x, CX - hw + 26, CY - hh + 26, hw * 2 - 52, hh * 2 - 52, 18); x.fillStyle = '#fdf0d6'; x.fill(); });
    shade(c, mould(p, 'rgba(255,214,190,.8)', 'rgba(80,10,10,.65)', 10), 5, 13, 18, 'rgba(12,14,30,.6)'); w.fill(c, '#c8372f', 3, 4); w.fill(c, '#1f3f46'); const n = Math.round(hw / 23); for (let i = 0; i <= n; i++) for (const e of [-1, 1]) bulb(c, g, CX - hw + 34 + ((hw * 2 - 68) * i) / n, CY + e * (hh - 13), 5.8);
  },
  // gold on an eight-sided lattice frame
  dubai(text, c, g) {
    const w = new Word(caps(text), 'sign-dubai', 600, 128, CY + 2, 0.06), hw = w.width / 2 + 104, hh = 104, o = (x: C, d: number) => { const a = hw - d, b = hh - d, q = 46 - d * 0.4; x.beginPath(); x.moveTo(CX - a + q, CY - b); x.lineTo(CX + a - q, CY - b); x.lineTo(CX + a, CY - b + q); x.lineTo(CX + a, CY + b - q); x.lineTo(CX + a - q, CY + b); x.lineTo(CX - a + q, CY + b); x.lineTo(CX - a, CY + b - q); x.lineTo(CX - a, CY - b + q); x.closePath(); };
    posts(c, [CX - hw * 0.62, CX + hw * 0.62], 16, '#f2c08a', '#8a5a4a', CY + 80); const p = shape((x) => { o(x, 0); x.fillStyle = '#eab07c'; x.fill(); }, (x) => { o(x, 13); x.fillStyle = '#2b1550'; x.fill(); }); shade(c, mould(p, 'rgba(255,244,214,.9)', 'rgba(90,34,40,.7)', 8), 5, 12, 18, 'rgba(12,4,40,.6)');
    c.save(); o(c, 15); c.clip(); c.strokeStyle = 'rgba(234,176,124,.28)'; c.lineWidth = 3; for (let i = -30; i < 31; i++) { c.beginPath(); c.moveTo(CX + i * 34 - 110, CY - 110); c.lineTo(CX + i * 34 + 110, CY + 110); c.moveTo(CX + i * 34 + 110, CY - 110); c.lineTo(CX + i * 34 - 110, CY + 110); c.stroke(); } c.restore();
    w.line(c, '#2b1550', 16); w.fill(c, '#7a3f2c', 3, 5); w.fill(c, ramp(c, w.top, w.bottom, '#fff4cf', '#ffd890', '#e69f58', '#ffe6b0')); g.save(); g.shadowColor = '#ffb46a'; g.shadowBlur = 30; w.fill(g, 'rgba(255,206,140,.30)'); g.restore();
  },
  // one paper flag for every letter
  mexico(text, c) {
    const lines = text.length > 12 ? [text.slice(0, text.lastIndexOf(' ')), text.slice(text.lastIndexOf(' ') + 1)] : [text], cols = ['#ff2f7e', '#ff9a1f', '#17a894', '#8a45d0', '#f2c21f', '#2f7fe0'], one = lines.length === 1;
    lines.forEach((l, r) => { const s = [...caps(l)], u = Math.min(118, 890 / s.length), h = one ? Math.min(168, u * 1.62) : 116, y0 = one ? CY - h / 2 - 6 : CY - 132 + r * 138, x0 = CX - (u * s.length) / 2, sag = (x: number) => 16 * Math.sin(((x - x0) / (u * s.length)) * Math.PI);
      c.strokeStyle = '#fff2d8'; c.lineWidth = 5; c.beginPath(); for (let x = x0 - 40; x <= x0 + u * s.length + 40; x += 12) c.lineTo(x, y0 + sag(x)); c.stroke(); const k = Math.min(u * 0.92, h * 0.62);
      s.forEach((all, i) => { if (all === ' ') return; const ch = all === 'İ' ? 'I' : all, x = x0 + (i + 0.5) * u, y = y0 + sag(x), col = cols[(i + r * 2) % 6], f = shape((q) => { q.fillStyle = col; q.beginPath(); q.moveTo(x - u * 0.46, y); q.lineTo(x + u * 0.46, y); q.lineTo(x + u * 0.46, y + h * 0.88); const n = 5; for (let j = 0; j < n; j++) { const a = x + u * 0.46 - ((j + 0.5) * u * 0.92) / n; q.arc(a, y + h * 0.88, (u * 0.46) / n, 0, Math.PI); } q.closePath(); q.fill(); q.globalCompositeOperation = 'destination-out'; for (let j = 0; j < 5; j++) { q.beginPath(); q.arc(x - u * 0.34 + j * u * 0.17, y + h * 0.09, u * 0.045, 0, 7); q.arc(x - u * 0.34 + j * u * 0.17, y + h * 0.86, u * 0.045, 0, 7); q.fill(); } });
        shade(c, f, 4, 9, 10, 'rgba(20,6,40,.55)'); c.font = `${k}px sign-mexico`; const m = probe; m.font = c.font; const wd = m.measureText(ch).width, fit = Math.min(1, (u * 0.8) / wd); c.save(); c.translate(x, y + h * 0.49); c.scale(fit, 1); c.fillStyle = '#fff6e0'; c.fillText(ch, 0, k * 0.36); if (ch !== all) { c.beginPath(); c.arc(0, -k * 0.47, k * 0.085, 0, 7); c.fill(); } c.restore(); }); });
  },
  // calm harbour neon in two thin lines
  singapore(text, c, g) {
    const w = new Word(caps(text), 'sign-singapore', 780, 122, CY, 0.09); posts(c, [CX - w.width * 0.36, CX + w.width * 0.36], 8, '#8a86c8', '#3a3670', CY + 86); neon(w, c, g, '#4fc8ff', '#f2fcff', 8);
    for (const [y, col] of [[CY + 92, '#b48aff'], [CY - 92, '#b48aff']] as const) { const l = (x: C) => { x.beginPath(); x.moveTo(CX - w.width / 2, y); x.lineTo(CX + w.width / 2, y); x.stroke(); }; c.strokeStyle = 'rgba(8,6,26,.5)'; c.lineWidth = 17; l(c); c.strokeStyle = '#e6d8ff'; c.lineWidth = 5; l(c); g.save(); g.shadowColor = col; g.shadowBlur = 26; g.strokeStyle = col; g.lineWidth = 6; l(g); l(g); g.restore(); }
  },
};

/** The sign as one flat picture, for cards. */
export async function signPicture(id: string, name: string): Promise<HTMLCanvasElement> {
  await letters(id); const c = canvas(), g = canvas(); (SIGNS[id] ?? SIGNS.singapore)(name, c, g); c.globalCompositeOperation = 'destination-out'; c.fillStyle = ramp(c, FOOT - 24, FOOT + 12, 'rgba(0,0,0,0)', '#000'); c.fillRect(0, FOOT - 24, W, H);
  c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.6; c.drawImage(g.canvas, 0, 0); return c.canvas;
}
/** The sign in the sky behind the board. */
export class CitySign {
  mesh: Mesh; private m: ShaderMaterial; private key = ''; private want = 1; private show = 0; private base: CanvasTexture | null = null; private glow: CanvasTexture | null = null;
  constructor() {
    this.m = new ShaderMaterial({ depthTest: false, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: { base: { value: null }, glow: { value: null }, k: { value: 1 }, a: { value: 0 }, boom: { value: new Color(0) } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 v;uniform sampler2D base,glow;uniform float k,a;uniform vec3 boom;void main(){vec4 b=texture2D(base,v),g=texture2D(glow,v);vec3 c=b.rgb;float y=min(c.r,min(c.g,c.b));c+=(y<.04?sqrt(y/6.25):y+.04)-y;c*=1.+boom*.35;gl_FragColor=vec4(c*b.a+g.rgb*g.a*k,b.a)*a;}' });
    this.mesh = new Mesh(new PlaneGeometry(W, H), this.m); this.mesh.renderOrder = -50; this.mesh.frustumCulled = false; this.mesh.visible = false;
  }
  /** Draws the sign of a city. Nothing is shown until its letters have arrived. */
  set(id: string, name: string): void {
    const key = `${id}|${name}`; if (key === this.key) return; this.key = key; this.mesh.visible = false; this.show = 0;
    void letters(id).then(() => {
      if (this.key !== key) return; const c = canvas(), g = canvas(); (SIGNS[id] ?? SIGNS.singapore)(name, c, g); this.base?.dispose(); this.glow?.dispose();
      const tex = (x: C) => { const t = new CanvasTexture(x.canvas); t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 4; return t; };
      this.m.uniforms.base.value = this.base = tex(c); this.m.uniforms.glow.value = this.glow = tex(g); this.mesh.visible = true;
    });
  }
  /** `foot`: the line the sign stands on, in CSS px from the middle of the scene; `px`: CSS px per picture pixel */
  place(x: number, foot: number, px: number): void { this.mesh.scale.set(px, px, 1); this.mesh.position.set(x, foot + (FOOT - H / 2) * px, -20); }
  hide(on: boolean): void { this.want = on ? 0 : 1; }
  update(dt: number, now: number, lit: number, boom: Color): void {
    this.show += (this.want - this.show) * (1 - Math.exp(-9 * dt)); const u = this.m.uniforms; u.a.value = this.show; (u.boom.value as Color).copy(boom);
    const buzz = Math.sin(now * 1.7) > 0.985 ? 0.55 : 1; u.k.value = (0.55 + 0.65 * lit) * buzz * (1 + Math.min(0.8, boom.r + boom.g + boom.b) * 0.5);
  }
}
