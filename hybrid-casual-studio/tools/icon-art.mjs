/**
 * Photographs the real 3D scene for the app icon (needs Playwright and `npm run preview`).
 *   node tools/icon-art.mjs   ->  tools/icon-art.png, then run `npm run icons`
 */
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 400, height: 400 } });
await p.addInitScript(() => { localStorage.setItem('sortacular-save-v1', JSON.stringify({ level: 9 })); localStorage.setItem('sortacular-quality', '3'); });
await p.goto(process.env.URL ?? 'http://127.0.0.1:4173/'); await p.waitForFunction(() => window.__app);
const data = await p.evaluate(() => {
  const s = window.__app.stage, draw = s.frame.bind(s); s.frame = () => {}; s.autoQuality = false; s.ambient = 'off'; s.fx.clear();
  s.fit(700, 700, 2.85); s.setCity(0, 0.8); s.back.snap();
  // Icons must read at 48 pixels: plain sky, three big shells, one big burst.
  for (const o of [s.back.near, s.back.far, s.back.haze, s.back.mark, s.back.lamps]) o.visible = false;
  s.board.show({ tubes: [[2, 3, 0, 1]], soaked: [false], slots: [{ row: 0, col: 0 }] }, false);
  s.board.rack.visible = false; const t = s.board.tubes[0], top = t.shells[3]; top.lift = 0.62; top.roll = -0.12;
  s.now = 0; const u = s.back.u; u.hor.value = -0.1; u.a.value.set('#0d0838'); u.b.value.set('#3a1590'); u.c.value.set('#7a1f9c'); const bx = t.x, by = top.y - 0.62 * s.board.s;
  const step = (n) => { for (let i = 0; i < n; i++) s.fx.update(0.03); };
  s.fx.burst(bx, by, 7, 0.9); step(4); s.fx.burst(bx, by, 1, 0.95); step(9);
  t.glow.tint.set('#ffb347'); t.glow.a = 0.3; s.bloom.strength = 0.13; s.back.flash.fc.value.forEach((c, i) => c.set(i ? '#000' : '#ff8a2a')); s.back.flash.fp.value[0].set(bx / 700, 1 - by / 700, 0, 0); s.fx.live.forEach((q) => { q.m.uniforms.px.value *= 1.25; }); s.flash.intensity = 0; s.board.boom.multiplyScalar(0.1);
  draw(0.001, 1); s.rope.visible = false; s.beads.forEach((m) => { m.visible = false; });
  s.water.uniforms.wl.value = 0; s.back.render(s.r, s.cam, 0, 1); s.comp.render(0);
  const c = document.createElement('canvas'), k = 2.85, w = 270, y = by - 108; c.width = c.height = 1024; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(s.r.domElement, (t.x - w / 2) * k, y * k, w * k, w * k, 0, 0, 1024, 1024);
  return c.toDataURL('image/png').split(',')[1];
});
writeFileSync(new URL('./icon-art.png', import.meta.url), Buffer.from(data, 'base64')); await b.close();
