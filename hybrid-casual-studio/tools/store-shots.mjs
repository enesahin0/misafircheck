/**
 * Makes the Play Store pictures from the real running game (needs Playwright + `npm run preview`).
 *   node tools/store-shots.mjs            all pictures
 *   node tools/store-shots.mjs chain      only one: board | chain | mystery | win | tour | feature
 */
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import sharp from 'sharp';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.URL ?? 'http://127.0.0.1:4173/', only = process.argv[2];
mkdirSync('store', { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const font = readFileSync('node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2').toString('base64');
const face = `<style>@font-face{font-family:F;src:url(data:font/woff2;base64,${font})}*{margin:0;box-sizing:border-box}body{font-family:F;color:#fff}</style>`;

async function game(save) {
  const p = await (await b.newContext({ viewport: { width: 405, height: 720 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, locale: 'en-US' })).newPage();
  await p.addInitScript((s) => { localStorage.setItem('sortacular-quality', '3'); localStorage.setItem('sortacular-save-v1', JSON.stringify(s)); }, { gems: 340, seen: ['t3', 'chain', 'mystery', 'wet'], ...save });
  await p.goto(url); await p.waitForFunction(() => window.__app); await p.evaluate(() => { window.__app.stage.autoQuality = false; }); await p.waitForTimeout(2500);
  return p;
}
async function until(p, chain) {
  for (let i = 0; i < 70; i++) {
    const m = await p.evaluate(() => { const a = window.__app; if (a.mode !== 'play') return null; const h = a.hintMove(); return h && [a.tubePoint(h[0]), a.tubePoint(h[1])]; });
    if (!m) return;
    const before = await p.evaluate(() => window.__app.state.launched);
    for (const q of m) { await p.touchscreen.tap(q.x, q.y); await p.waitForTimeout(40); }
    await p.waitForTimeout(chain ? 1100 : 900);
    const s = await p.evaluate(() => window.__app.state);
    if (chain && s.chain >= chain && s.launched > before) { await p.waitForFunction(() => window.__app.stage.fx.live.some((q) => q.t > 0.45 && q.t < 1), null, { timeout: 20000, polling: 40 }); return; }
  }
}
async function frame(name, title, shot) {
  const p = await (await b.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
  await p.setContent(`${face}<body style="width:1080px;height:1920px;background:linear-gradient(#5a2fc0,#c0467a 60%,#ff8a2b);text-align:center;overflow:hidden">
    <h1 style="height:250px;display:grid;place-items:center;font-size:84px;line-height:1;padding:26px 60px 0;text-shadow:0 6px 0 #0004">${title}</h1>
    <img src="data:image/png;base64,${shot.toString('base64')}" style="width:900px;height:1600px;margin-top:14px;border-radius:56px;border:12px solid #fff;box-shadow:0 30px 80px #0008"></body>`);
  await p.waitForTimeout(200);
  await sharp(await p.screenshot()).removeAlpha().png({ compressionLevel: 9 }).toFile(`store/${name}.png`);
}
const jobs = {
  board: async () => { const p = await game({ level: 18 }); await p.click('[data-a=play]'); await p.waitForTimeout(4500); await frame('screenshot-2-board', 'Sort four of a kind', await p.screenshot()); },
  chain: async () => { const p = await game({ level: 35 }); await p.click('[data-a=play]'); await p.waitForTimeout(4000); await until(p, 5); await frame('screenshot-1-chain', 'Chain rockets, win moves back', await p.screenshot()); },
  mystery: async () => { const p = await game({ level: 118 }); await p.click('[data-a=play]'); await p.waitForTimeout(4500); await frame('screenshot-3-mystery', 'Mystery shells, soaked tubes', await p.screenshot()); },
  win: async () => { const p = await game({ level: 90 }); await p.click('[data-a=play]'); await p.waitForTimeout(4000); await p.evaluate(() => window.__app.stage.setQuality(0)); await until(p, 0); await p.waitForSelector('.modal.win', { timeout: 40000 }); await p.evaluate(() => window.__app.stage.setQuality(3)); await p.waitForTimeout(4000); await frame('screenshot-4-city', 'Every city is a new world', await p.screenshot()); },
  tour: async () => { const p = await game({ level: 64, stars: Array(63).fill(3) }); await p.click('[data-a=album]'); await p.waitForTimeout(2500); await frame('screenshot-5-tour', 'Your world firework tour', await p.screenshot()); },
  feature: async () => {
    const g = await game({ level: 105 }); await g.click('[data-a=play]'); await g.waitForTimeout(4000); await g.evaluate(() => window.__app.stage.setQuality(0)); await until(g, 3); await g.evaluate(() => window.__app.stage.setQuality(3)); await until(g, 4); await g.addStyleTag({ content: '.hud header,.hud .tag,.points{visibility:hidden}' });
    const shot = (await g.screenshot({ clip: { x: 0, y: 60, width: 405, height: 330 } })).toString('base64');
    const icon = readFileSync('store/icon-512.png').toString('base64');
    const p = await (await b.newContext({ viewport: { width: 1024, height: 500 } })).newPage();
    await p.setContent(`${face}<body style="width:1024px;height:500px;overflow:hidden;background:linear-gradient(120deg,#1a1050,#5a2fc0 60%,#d9487f);position:relative">
      <img src="data:image/png;base64,${shot}" style="position:absolute;right:-20px;top:0;height:500px;-webkit-mask:linear-gradient(90deg,transparent,#000 28%)">
      <div style="position:absolute;left:54px;top:70px"><img src="data:image/png;base64,${icon}" style="width:132px;border-radius:30px;box-shadow:0 10px 30px #0007"><h1 style="margin-top:22px;font-size:84px;line-height:.92;color:#ffc94d;text-shadow:0 5px 0 #b8500a"><span style="color:#fff;text-shadow:0 5px 0 #5a2fc0">Sort</span>acular</h1><p style="margin-top:14px;font-size:33px">Sort. Launch. Chain.</p></div></body>`);
    await p.waitForTimeout(200);
    await sharp(await p.screenshot()).removeAlpha().png().toFile('store/feature-1024x500.png');
  },
};
for (const [k, f] of Object.entries(jobs)) if (!only || only === k) { await f(); console.log(k, 'ok'); }
await b.close();
