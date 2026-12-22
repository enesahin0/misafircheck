/** npm run icons -> app icons, splash screens and the Play Store icon + feature graphic, all from one picture (tools/icon-art.png). */
import { mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const res = 'android/app/src/main/res';
/** photo of the 3D scene, see tools/icon-art.mjs; Android may crop the outer sixth on every side */
const art = 'tools/icon-art.png';
const fore = await sharp(art).resize(432, 432).png().toBuffer();
const full = await sharp(art).extract({ left: 142, top: 142, width: 740, height: 740 }).resize(512, 512).png().toBuffer();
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
  const d = Math.round(150 * k), r = Math.round(34 * k), clip = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${d}" height="${d}"><rect width="${d}" height="${d}" rx="${r}"/></svg>`);
  const logo = await sharp(full).resize(d, d).composite([{ input: clip, blend: 'dest-in' }]).png().toBuffer();
  jobs.push(sharp({ create: { width: Math.round(w), height: Math.round(h), channels: 3, background: '#1a1050' } }).composite([{ input: logo }]).png({ palette: true }).toFile(`${res}/${dir}/splash.png`));
}
mkdirSync('store', { recursive: true });
jobs.push(sharp(full).png().toFile('store/icon-512.png'));
await Promise.all(jobs);
console.log('icons ready');
