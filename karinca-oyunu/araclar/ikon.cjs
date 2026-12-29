// Uygulama simgelerini üretir: node araclar/ikon.cjs (Playwright gerekir).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const res = path.join(__dirname, '../android/app/src/main/res');
const karinca = `<g stroke="#1c120c" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M47 50 34 43 27 30M46 54 30 55 21 63M48 58 37 68 33 81M61 50 74 43 81 30M62 54 78 55 87 63M60 58 71 68 75 81M50 29 43 18 35 19M58 29 65 18 73 19"/></g>
<g fill="#1c120c"><ellipse cx="54" cy="34" rx="10" ry="9"/><ellipse cx="54" cy="52" rx="7.5" ry="12"/><ellipse cx="54" cy="66" rx="3.5" ry="4"/><ellipse cx="54" cy="79" rx="11" ry="13"/></g>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  const bas = async (dosya, boy, ic, seffaf) => {
    await p.setViewportSize({ width: boy, height: boy });
    await p.setContent(`<style>body{margin:0}svg{display:block}</style><svg width="${boy}" height="${boy}" viewBox="0 0 108 108">${ic}</svg>`);
    await p.screenshot({ path: dosya, omitBackground: seffaf });
  };
  for (const [ad, k] of [['mdpi', 1], ['hdpi', 1.5], ['xhdpi', 2], ['xxhdpi', 3], ['xxxhdpi', 4]]) {
    const d = `${res}/mipmap-${ad}`;
    const zemin = r => `<rect x="14" y="14" width="80" height="80" rx="${r}" fill="#e0a044"/><g transform="translate(16.2 16.2) scale(.7)">${karinca}</g>`;
    await bas(`${d}/ic_launcher.png`, 48 * k, `<g transform="translate(-13.5 -13.5) scale(1.25)">${zemin(18)}</g>`, true);
    await bas(`${d}/ic_launcher_round.png`, 48 * k, `<g transform="translate(-13.5 -13.5) scale(1.25)">${zemin(40)}</g>`, true);
    await bas(`${d}/ic_launcher_foreground.png`, 108 * k, `<g transform="translate(16.2 16.2) scale(.7)">${karinca}</g>`, true);
  }
  fs.writeFileSync(`${res}/values/ic_launcher_background.xml`, '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#E0A044</color>\n</resources>\n');
  await b.close();
})();
