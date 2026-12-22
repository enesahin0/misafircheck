/** npm run icons -> app icons, splash screens and the Play Store icon + feature graphic, all from one drawing. */
import { mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const shell = (x: number, y: number, s: number, a: string, b: string, d: string, sym: string) => `
  <g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-38" width="100" height="84" rx="27" fill="${d}"/><rect x="-50" y="-46" width="100" height="84" rx="27" fill="url(#${a})"/>
  <rect x="-38" y="-40" width="76" height="20" rx="10" fill="#fff" opacity=".45"/>${sym.replace('FILL', b)}</g>`;
const SYM = {
  heart: '<path d="M0 24C-40-4-20-32 0-12 20-32 40-4 0 24z" fill="#fff"/>',
  star: '<path d="M0-24l7 15 17 2-12 12 3 17L0 14l-15 8 3-17-12-12 17-2z" fill="#fff"/>',
  diamond: '<path d="M0-24L17-2 0 20-17-2z" fill="#fff"/>',
};
const grad = (id: string, a: string, b: string) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/></linearGradient>`;
const defs = `<defs>${grad('r', '#ff9aa0', '#ff4d5e')}${grad('y', '#fff0a8', '#ffd23f')}${grad('b', '#a9e8ff', '#35c3ff')}
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1050"/><stop offset=".6" stop-color="#4b1f86"/><stop offset="1" stop-color="#d9487f"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#fff3c4"/><stop offset=".25" stop-color="#ffc94d" stop-opacity=".75"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient></defs>`;
const burst = (r: number) => Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * 360, long = i % 2 ? 0.74 : 1, col = ['#fff', '#ffd23f', '#ff7ac8', '#6fe0ff'][i % 4];
  return `<g transform="rotate(${a})"><path d="M0 ${-r * 0.24}L${r * 0.05} ${-r * long * 0.9}A${r * 0.05} ${r * 0.05} 0 1 0 ${-r * 0.05} ${-r * long * 0.9}z" fill="${col}"/></g>`;
}).join('');
/** centred on 0,0 inside a box of about 330 units */
const mark = `<circle r="190" cy="-62" fill="url(#glow)"/><g transform="translate(0 -72)">${burst(118)}</g>
  <path d="M-66-14h132v124a62 62 0 01-62 62h-8a62 62 0 01-62-62z" fill="#120d3c" fill-opacity=".82" stroke="#dfe8ff" stroke-width="9"/>
  ${shell(0, 118, 0.98, 'b', '', '#0a78b8', SYM.diamond)}${shell(0, 38, 0.98, 'r', '', '#b81f3a', SYM.heart)}${shell(0, -46, 1.06, 'y', '', '#c98a00', SYM.star)}`;
const svg = (w: number, h: number, body: string) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}${body}</svg>`);

const res = 'android/app/src/main/res';
const full = svg(512, 512, `<rect width="512" height="512" fill="url(#sky)"/><g transform="translate(256 240) scale(1.18)">${mark}</g>`);
const fore = svg(432, 432, `<g transform="translate(216 208) scale(.74)">${mark}</g>`);
const round = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><circle cx="256" cy="256" r="256"/></svg>');
const sizes: Record<string, number> = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
const jobs: Promise<unknown>[] = [];
for (const [d, k] of Object.entries(sizes)) {
  const dir = `${res}/mipmap-${d}`;
  jobs.push(sharp(full).resize(48 * k).png().toFile(`${dir}/ic_launcher.png`));
  jobs.push(sharp(full).composite([{ input: round, blend: 'dest-in' }]).png().toBuffer().then((b) => sharp(b).resize(48 * k).png().toFile(`${dir}/ic_launcher_round.png`)));
  jobs.push(sharp(fore).resize(108 * k).png().toFile(`${dir}/ic_launcher_foreground.png`));
}
for (const dir of readdirSync(res).filter((d) => d.startsWith('drawable') && d !== 'drawable-v24')) {
  const base = dir === 'drawable' ? 'drawable-port-mdpi' : dir, k = sizes[base.split('-')[2]] ?? 1, land = base.includes('land');
  const [w, h] = land ? [480 * k, 320 * k] : [320 * k, 480 * k];
  jobs.push(sharp(svg(w, h, `<rect width="${w}" height="${h}" fill="#1a1050"/><g transform="translate(${w / 2} ${h / 2}) scale(${0.42 * k})">${mark}</g>`)).png({ palette: true }).toFile(`${res}/${dir}/splash.png`));
}
mkdirSync('store', { recursive: true });
jobs.push(sharp(full).png().toFile('store/icon-512.png'));
await Promise.all(jobs);
console.log('icons ready');
