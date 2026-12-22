/**
 * Stress test: taps like an impatient player and checks after every pause that what is on
 * screen matches the rules. Needs Playwright and a running `npm run preview`.
 *   node tools/monkey.mjs <level> <seconds> [cityId]
 */
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const level = +(process.argv[2] ?? 20), seconds = +(process.argv[3] ?? 25), url = process.env.URL ?? 'http://127.0.0.1:4173/';
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await (await b.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true })).newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(String(e)));
await p.addInitScript((k) => k && localStorage.setItem('sortacular-pin', k), process.argv[4]);
await p.addInitScript((l) => localStorage.setItem('sortacular-save-v1', JSON.stringify({ level: l, gems: 9000, undo: 50, tube: 9, remix: 9, seen: ['t3', 'chain', 'mystery', 'wet'] })), level);
await p.goto(url); await p.waitForFunction(() => window.__app); await p.waitForTimeout(500);
// Software drawing is far slower than any phone; this test is about positions, so skip the picture itself.
await p.evaluate(() => { const s = window.__app.stage; s.autoQuality = false; s.comp.render = s.back.render = () => {}; });
await p.click('[data-a=play]'); await p.waitForTimeout(700);
const end = Date.now() + seconds * 1000; let checks = 0, taps = 0, wins = 0, fails = 0;
while (Date.now() < end) {
  for (let i = 0; i < 14; i++) {
    const pt = await p.evaluate(() => { const a = window.__app, n = a.stage.board.tubes.length; if (a.mode !== 'play' || !n) return null; const h = Math.random() < 0.45 ? a.hintMove() : null; if (h) { const x = a.tubePoint(h[0]), y = a.tubePoint(h[1]); return [x, y]; } return [a.tubePoint(Math.floor(Math.random() * n))]; });
    if (!pt) break;
    for (const q of pt) { await p.touchscreen.tap(q.x, q.y); taps++; }
    await p.waitForTimeout(Math.random() * 110);
  }
  if (Math.random() < 0.25) await p.evaluate(() => window.__app.booster(['undo', 'tube', 'remix'][Math.floor(Math.random() * 3)]));
  await p.waitForTimeout(1500);
  const r = await p.evaluate(() => {
    const a = window.__app, s = a.state, v = a.stage.board.tubes, bad = [];
    const total = s.tubes.reduce((x, t) => x + t.length, 0);
    if (total !== (s.total - s.launched) * 4) bad.push('shell count');
    s.tubes.forEach((t, i) => {
      if (v[i].shells.length !== t.length) bad.push(`tube ${i} shows ${v[i].shells.length}, rules say ${t.length}`);
      else t.forEach((c, j) => { const f = v[i].shells[j].kind; if (f !== (c & 16 ? 'hidden' : `s${c & 15}`)) bad.push(`tube ${i}/${j} ${f} vs ${c}`); if (Math.abs(v[i].shells[j].x - v[i].x) > 3) bad.push(`tube ${i}/${j} off centre`); });
      if (v[i].busy) bad.push(`tube ${i} stuck busy`);
    });
    if (s.moves < 0) bad.push('negative moves');
    return { bad, mode: a.mode, modal: document.querySelector('.modal')?.className ?? '' };
  });
  checks++;
  if (r.bad.length) errors.push(...r.bad);
  if (r.modal.includes('win')) { wins++; await p.click('[data-a=next]'); await p.waitForTimeout(900); const ad = await p.$('.mock-ad'); if (ad) await p.waitForTimeout(2500); }
  else if (r.modal.includes('fail')) { fails++; await p.click(Math.random() < 0.5 ? '[data-a=again]' : '[data-a=gems], [data-a=again]'); await p.waitForTimeout(700); }
  else if (r.modal) await p.click('.modal [data-a=close]').catch(() => {});
}
console.log(JSON.stringify({ level, taps, checks, wins, fails, errors: [...new Set(errors)].slice(0, 12) }));
await b.close();
process.exit(errors.length ? 1 : 0);
