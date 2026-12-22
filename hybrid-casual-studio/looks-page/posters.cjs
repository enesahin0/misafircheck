// node posters.cjs <port> <look...> : pictures for the comparison page, taken from the running game
const { chromium } = require('playwright'); const sharp = require('../node_modules/sharp');
(async () => { const [, , port, ...looks] = process.argv; const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const k of looks) { const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); p.on('pageerror', (e) => console.log(k, e.message));
    await p.addInitScript((k) => { localStorage.setItem('sortacular-save-v1', JSON.stringify({ level: 28, gems: 900, undo: 9, tube: 5, remix: 5, seen: ['t3', 'chain', 'mystery', 'wet'] })); localStorage.setItem('sortacular-quality', '3'); localStorage.setItem('sortacular-look', k); }, k);
    await p.goto(`http://127.0.0.1:${port}/`); await p.waitForFunction(() => window.__app);
    await p.evaluate(() => { const s = __app.stage, f = s.frame.bind(s); s.frame = () => {}; s.autoQuality = false; __app.play(); for (let i = 0; i < 70; i++) { s.time.step(40); s.board.sync(0.04); }
      const h = __app.hintMove(), q = __app.tubePoint(h[0]); s.onTap(q.x, q.y); for (let i = 0; i < 12; i++) { s.time.step(40); s.board.sync(0.04); }
      s.fx.clear(); s.fx.burst(118, 205, 7, 0.62); for (let i = 0; i < 6; i++) s.fx.update(0.04); s.fx.burst(262, 190, 1, 0.8); for (let i = 0; i < 13; i++) s.fx.update(0.04);
      for (const c of s.back.flash.fc.value) c.multiplyScalar(0.3); s.flash.intensity *= 0.2; s.board.boom.multiplyScalar(0.15); s.now = 3; f(0.001, 1); });
    await p.waitForTimeout(300); await sharp(await p.screenshot()).jpeg({ quality: 86 }).toFile(`${__dirname}/poster-${k}.jpg`); await p.close(); }
  await b.close(); })();
