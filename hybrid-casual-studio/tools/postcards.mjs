/**
 * Photographs the stops of the tour in the running game (needs Playwright + `npm run preview`).
 *   node tools/postcards.mjs <cityId...>   album picture src/assets/cities/<id>.webp and big picture looks-page/<id>.jpg
 */
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import sharp from 'sharp';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.URL ?? 'http://127.0.0.1:4173/', b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
mkdirSync('src/assets/cities', { recursive: true }); mkdirSync('looks-page', { recursive: true });
for (const id of process.argv.slice(2)) {
  const p = await b.newPage({ locale: 'tr-TR', viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.6 }); p.on('pageerror', (e) => console.log(id, e.message));
  await p.addInitScript((k) => { localStorage.setItem('sortacular-save-v1', JSON.stringify({ level: 28, gems: 900, undo: 9, tube: 5, remix: 5, seen: ['t3', 'chain', 'mystery', 'wet'] })); localStorage.setItem('sortacular-quality', '3'); localStorage.setItem('sortacular-pin', k); }, id);
  await p.goto(url); await p.waitForFunction(() => window.__app);
  await p.evaluate(() => {
    const s = __app.stage, f = s.frame.bind(s); s.frame = () => {}; s.autoQuality = false; __app.play(); s.setCity(s.city[0], 0.7); s.back.snap();
    for (let i = 0; i < 70; i++) { s.time.step(40); s.board.sync(0.04); }
    s.fx.clear(); s.fx.burst(112, 190, 7, 0.55); for (let i = 0; i < 6; i++) s.fx.update(0.04); s.fx.burst(275, 178, 1, 0.75); for (let i = 0; i < 13; i++) s.fx.update(0.04);
    for (const c of s.back.flash.fc.value) c.multiplyScalar(0.3); s.flash.intensity *= 0.2; s.board.boom.multiplyScalar(0.15); s.now = 3; window.shot = () => f(0.001, 1); shot();
  });
  await p.waitForTimeout(250); await p.evaluate(() => { for (let i = 0; i < 3; i++) shot(); const g = __app.stage.sign; g.show = 1; shot(); });
  await p.waitForTimeout(250); await sharp(await p.screenshot()).jpeg({ quality: 82 }).toFile(`looks-page/${id}.jpg`);
  // the album picture has no sign: the game puts it there in the language of the player
  await p.addStyleTag({ content: '#ui{visibility:hidden}' }); await p.evaluate(() => { const g = __app.stage.sign; g.place = () => {}; g.mesh.position.x = 1e6; shot(); });
  await sharp(await p.screenshot({ clip: { x: 0, y: 96, width: 390, height: 487 } })).resize(320, 400).webp({ quality: 74 }).toFile(`src/assets/cities/${id}.webp`);
  await p.close(); console.log(id);
}
await b.close();
