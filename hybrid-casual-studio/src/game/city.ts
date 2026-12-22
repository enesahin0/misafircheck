/** World tour: night skylines drawn in code. The more shows you finish, the more windows light up. */
import { makeRng } from '../core/rng';

type C = CanvasRenderingContext2D;
export interface City { id: string; sky: [string, string, string]; landmark: (c: C, lit: string) => void }

const rect = (c: C, x: number, y: number, w: number, h: number) => c.fillRect(x, y, w, h);
const poly = (c: C, pts: number[]) => { c.beginPath(); for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); };
const dome = (c: C, x: number, y: number, r: number, k = 1) => { c.beginPath(); c.ellipse(x, y, r, r * k, 0, Math.PI, 0); c.fill(); };
const line = (c: C, w: number, pts: number[]) => { c.lineWidth = w; c.beginPath(); for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.stroke(); };

/** Landmarks: origin = ground centre, up is negative, about 100 units tall. */
export const CITIES: City[] = [
  { id: 'newyork', sky: ['#0a0b2e', '#2a1a5e', '#c0467a'], landmark: (c) => { rect(c, -20, -52, 40, 52); rect(c, -15, -76, 30, 26); rect(c, -9, -90, 18, 15); poly(c, [-4, -90, 4, -90, 0, -122]); rect(c, -58, -66, 22, 66); poly(c, [-58, -66, -47, -90, -36, -66]); rect(c, 38, -84, 20, 84); poly(c, [38, -84, 58, -84, 58, -98]); } },
  { id: 'london', sky: ['#081230', '#1d2c63', '#8a5a9c'], landmark: (c) => { rect(c, -40, -78, 15, 78); poly(c, [-43, -78, -22, -78, -32.5, -108]); rect(c, -25, -26, 62, 26); for (let i = 0; i < 6; i++) poly(c, [-20 + i * 10, -26, -14 + i * 10, -26, -17 + i * 10, -34]); c.lineWidth = 2.5; c.beginPath(); c.arc(66, -36, 32, 0, 7); c.stroke(); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI; line(c, 1, [66 + Math.cos(a) * 32, -36 + Math.sin(a) * 32, 66 - Math.cos(a) * 32, -36 - Math.sin(a) * 32]); } line(c, 3, [52, 0, 66, -36, 80, 0]); } },
  { id: 'paris', sky: ['#120a33', '#43205f', '#e07a6a'], landmark: (c) => { poly(c, [-34, 0, -20, 0, -9, -34, 9, -34, 20, 0, 34, 0, 15, -36, 8, -66, 3, -104, 0, -118, -3, -104, -8, -66, -15, -36]); rect(c, -17, -39, 34, 5); rect(c, -10, -69, 20, 4); rect(c, -6, -100, 12, 4); } },
  { id: 'sanfrancisco', sky: ['#0b1030', '#3b2358', '#f08a5d'], landmark: (c) => { for (const x of [-52, 52]) { rect(c, x - 6, -100, 4, 100); rect(c, x + 2, -100, 4, 100); for (const y of [-96, -72, -48]) rect(c, x - 6, y, 12, 5); } rect(c, -130, -26, 260, 5); c.lineWidth = 2.5; c.beginPath(); c.moveTo(-130, -40); c.quadraticCurveTo(-85, -40, -52, -98); c.quadraticCurveTo(0, 38, 52, -98); c.quadraticCurveTo(85, -40, 130, -40); c.stroke(); for (let i = -4; i <= 4; i++) line(c, 0.8, [i * 10, -24, i * 10, -32 - i * i * 2.9]); } },
  { id: 'rome', sky: ['#170a2c', '#5a2350', '#f29a5b'], landmark: (c, lit) => { poly(c, [-66, 0, -66, -34, -50, -36, -50, -58, 40, -58, 48, -40, 66, -34, 66, 0]); c.fillStyle = lit; for (let r = 0; r < 2; r++) for (let i = 0; i < 10; i++) { const x = -58 + i * 12.5; if (r && (x < -48 || x > 34)) continue; c.beginPath(); c.arc(x, -14 - r * 25, 3.6, Math.PI, 0); c.rect(x - 3.6, -14 - r * 25, 7.2, 8); c.fill(); } } },
  { id: 'istanbul', sky: ['#0c0b34', '#3a1d68', '#ea6f7f'], landmark: (c) => { rect(c, -42, -26, 84, 26); dome(c, 0, -34, 27); rect(c, -27, -36, 54, 10); dome(c, -30, -26, 13); dome(c, 30, -26, 13); line(c, 2, [0, -60, 0, -72]); for (const x of [-62, -48, 48, 62]) { rect(c, x - 2.5, -84, 5, 84); rect(c, x - 4, -62, 8, 3); poly(c, [x - 3, -84, x + 3, -84, x, -102]); } } },
  { id: 'berlin', sky: ['#07132c', '#22305e', '#7f6fb0'], landmark: (c) => { poly(c, [-5, 0, 5, 0, 2, -78, -2, -78]); c.beginPath(); c.arc(0, -80, 10, 0, 7); c.fill(); poly(c, [-2.5, -88, 2.5, -88, 0, -126]); rect(c, 34, -32, 58, 6); poly(c, [36, -32, 90, -32, 82, -40, 44, -40]); for (let i = 0; i < 6; i++) rect(c, 36 + i * 10, -26, 4.5, 26); } },
  { id: 'barcelona', sky: ['#1a0b30', '#6b2656', '#ffae5e'], landmark: (c) => { for (const [x, h, w] of [[-30, 82, 6], [-15, 98, 7], [15, 98, 7], [30, 82, 6], [0, 118, 9]]) { c.beginPath(); c.moveTo(x - w, 0); c.quadraticCurveTo(x - w, -h * 0.7, x, -h); c.quadraticCurveTo(x + w, -h * 0.7, x + w, 0); c.fill(); } rect(c, -42, -26, 84, 26); } },
  { id: 'tokyo', sky: ['#0d0a35', '#2f1b6d', '#ff5f8f'], landmark: (c) => { poly(c, [-28, 0, -18, 0, 0, -44, 18, 0, 28, 0, 7, -58, 3, -96, 0, -120, -3, -96, -7, -58]); rect(c, -11, -60, 22, 8); rect(c, -6, -88, 12, 5); poly(c, [46, 0, 116, 0, 88, -42, 76, -42]); } },
  { id: 'rio', sky: ['#07183a', '#16456e', '#ff9f7a'], landmark: (c) => { c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(-30, -14, -16, -62); c.quadraticCurveTo(0, -76, 14, -62); c.quadraticCurveTo(34, -10, 76, 0); c.fill(); rect(c, -2.5, -96, 5, 32); rect(c, -14, -91, 28, 4); c.beginPath(); c.arc(0, -99, 3.4, 0, 7); c.fill(); c.beginPath(); c.moveTo(66, 0); c.quadraticCurveTo(76, -54, 92, -54); c.quadraticCurveTo(108, -50, 116, 0); c.fill(); } },
  { id: 'sydney', sky: ['#081433', '#1f3a72', '#c879a8'], landmark: (c) => { const sail = (x: number, w: number, h: number) => { c.beginPath(); c.moveTo(x, -10); c.quadraticCurveTo(x + w * 0.15, -h * 0.8, x + w, -h); c.quadraticCurveTo(x + w * 0.8, -h * 0.4, x + w * 1.05, -10); c.fill(); }; rect(c, -52, -11, 100, 11); sail(-48, 24, 36); sail(-32, 34, 54); sail(-10, 38, 66); sail(18, 22, 38); c.lineWidth = 3; c.beginPath(); c.ellipse(108, -14, 46, 44, 0, Math.PI, 0); c.stroke(); rect(c, 60, -17, 96, 4); } },
  { id: 'dubai', sky: ['#120b36', '#4c2468', '#ff8f6b'], landmark: (c) => { poly(c, [-16, 0, -16, -34, -11, -34, -11, -62, -7, -62, -7, -88, -3, -88, -3, -112, 0, -138, 3, -112, 3, -78, 7, -78, 7, -50, 11, -50, 11, -22, 16, -22, 16, 0]); c.beginPath(); c.moveTo(52, 0); c.lineTo(52, -74); c.quadraticCurveTo(92, -40, 86, 0); c.fill(); } },
];

export const cityOf = (level: number) => Math.floor((level - 1) / 10);
export const cityAt = (index: number) => CITIES[index % CITIES.length];

/** Paints sky, stars, skyline and water. `lit` 0..1 controls how many windows glow. */
export function paintCity(c: C, w: number, h: number, index: number, lit: number, horizon = 0.4, scale = Math.min(w, h * 0.62) / 390): void {
  const city = cityAt(index), rng = makeRng(index * 977 + 5), base = h * horizon, k = scale;
  const g = c.createLinearGradient(0, 0, 0, base);
  g.addColorStop(0, city.sky[0]); g.addColorStop(0.62, city.sky[1]); g.addColorStop(1, city.sky[2]);
  c.fillStyle = g; c.fillRect(0, 0, w, base + 2);
  for (let i = 0; i < 90; i++) {
    c.globalAlpha = 0.25 + rng() * 0.65; c.fillStyle = '#fff';
    const r = (rng() < 0.12 ? 1.5 : 0.8) * k;
    c.beginPath(); c.arc(rng() * w, rng() * base * 0.8, r, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  const glow = c.createRadialGradient(w / 2, base, 0, w / 2, base, w * 0.75);
  glow.addColorStop(0, `rgba(255,190,130,${0.18 + lit * 0.34})`); glow.addColorStop(1, 'rgba(255,190,130,0)');
  c.fillStyle = glow; c.fillRect(0, 0, w, base);

  const layer = (color: string, minH: number, maxH: number, windows: boolean) => {
    for (let x = -10; x < w;) {
      const bw = (16 + rng() * 24) * k, near = Math.abs(x + bw / 2 - w / 2) < 74 * k;
      const bh = (minH + rng() * (maxH - minH)) * k * (near && windows ? 0.42 : 1);
      c.fillStyle = color; c.fillRect(x, base - bh, bw + 0.6, bh);
      if (windows) for (let yy = base - bh + 5 * k; yy < base - 4 * k; yy += 6.5 * k) for (let xx = x + 3 * k; xx < x + bw - 4 * k; xx += 6 * k) {
        const roll = rng(), on = roll < 0.1 + lit * 0.62;
        c.fillStyle = on ? (roll < 0.05 ? '#9fe4ff' : '#ffd98a') : 'rgba(255,255,255,.05)';
        c.globalAlpha = on ? 0.55 + rng() * 0.45 : 1; c.fillRect(xx, yy, 2.7 * k, 3.3 * k); c.globalAlpha = 1;
      }
      x += bw + (rng() < 0.2 ? 4 * k : 0);
    }
  };
  c.globalAlpha = 0.5; layer(city.sky[1], 34, 84, false); c.globalAlpha = 1;
  layer('#0d1030', 18, 62, true);
  c.save(); c.translate(w / 2, base); c.scale(k * 1.12, k * 1.12);
  c.shadowColor = `rgba(255,214,140,${0.25 + lit * 0.75})`; c.shadowBlur = (6 + lit * 22) * k;
  const lm = lit >= 1 ? '#ffcf7d' : '#1b1f4d';
  c.fillStyle = lm; c.strokeStyle = lm;
  city.landmark(c, lit > 0.3 ? '#ffe2a0' : '#0a0d2a');
  c.restore();

  const water = c.createLinearGradient(0, base, 0, h);
  water.addColorStop(0, '#2b2560'); water.addColorStop(0.16, '#171a4a'); water.addColorStop(1, '#090b28');
  c.fillStyle = water; c.fillRect(0, base, w, h - base);
  for (let i = 0; i < 70; i++) {
    const y = base + rng() ** 2 * (h - base) * 0.55, l = (8 + rng() * 34) * k;
    c.globalAlpha = (0.05 + lit * 0.16) * rng() + 0.03; c.fillStyle = rng() < 0.5 ? '#ffc98a' : city.sky[2];
    c.fillRect(rng() * w - l / 2, y, l, 1.4 * k);
  }
  c.globalAlpha = 1;
}
