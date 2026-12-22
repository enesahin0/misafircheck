/** npx tsx hamur/tools/icons.ts <icon.png> -> the launcher icons of the Android app, all from the one picture made by art/appicon.py */
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
const art = process.argv[2]!, res = `${import.meta.dirname}/../android/app/src/main/res`, full = await sharp(art).extract({ left: 142, top: 142, width: 740, height: 740 }).toBuffer();
const clip = (d: number, r: number) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${d}" height="${d}"><rect width="${d}" height="${d}" rx="${r}"/></svg>`);
for (const [n, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  const dir = `${res}/mipmap-${n}`, d = 48 * k; mkdirSync(dir, { recursive: true });
  for (const [f, r] of [['ic_launcher', d * 0.2], ['ic_launcher_round', d / 2]] as const) await sharp(await sharp(full).resize(d).toBuffer()).composite([{ input: clip(d, r), blend: 'dest-in' }]).png().toFile(`${dir}/${f}.png`);
  await sharp(art).resize(108 * k).png().toFile(`${dir}/ic_launcher_foreground.png`);
}
