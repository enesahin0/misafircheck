#!/usr/bin/env node
// Masadaki "ana video" şeridinin kareleri: her yerin ilk 180 saniyesinden 10 saniyede bir kare -> film/anlar/<sahne>.jpg
//   node film/anlar.js            hepsi          node film/anlar.js tesis koy     yalnız bunlar
// Bir sahnenin akışı değişince yeniden çalıştır.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), K = path.resolve(__dirname, '..'), H = path.join(__dirname, 'anlar');
(async () => {
  fs.mkdirSync(H, { recursive: true }); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ac = async () => { const p = await b.newPage({ viewport: { width: 200, height: 200 } }); p.setDefaultTimeout(0); p.on('pageerror', e => console.error('Sayfa hatası:', e.message)); await p.route('**fonts.g**', r => r.abort()); await p.addInitScript(() => { window.KAYIT = window.TEST = 1; }); await p.goto('file://' + K + '/yonetmen.html'); return p; };
  const ilk = await ac(), L = process.argv.length > 2 ? process.argv.slice(2) : await ilk.evaluate(() => Object.keys(SAHNE)), N = Math.max(1, Math.min(4, require('os').cpus().length - 1, L.length));
  await Promise.all(Array.from({ length: N }, async (_, n) => {
    const p = n ? await ac() : ilk; for (let s; (s = L.shift());) {
      const t = Date.now(), r = await p.evaluate(s => { const F = window.F = new Film(OYUN, document.getElementById('kare')), c = { ...FILM.bosCekim(s), sure: 200, k: [4.6] }, o = document.createElement('canvas'), x = o.getContext('2d'); F.plan = { boy: '16:9', altyazi: false, cekimler: [c] }; F.boyut(.34); o.width = 18 * 176; o.height = 110; x.imageSmoothingQuality = 'high'; for (let i = 0; i < 18; i++) { c.an = i * 10 + (i ? 0 : .5); F.bas(0, 0); F.duz = 1; F.dt = 0; F.ciz(); const h = F.cv.height, w = h * 1.6; x.drawImage(F.cv, (F.cv.width - w) / 2, 0, w, h, i * 176, 0, 176, 110); } return o.toDataURL('image/jpeg', .84); }, s);
      fs.writeFileSync(path.join(H, s + '.jpg'), Buffer.from(r.split(',')[1], 'base64')); console.log(s, ((Date.now() - t) / 1000).toFixed(1) + ' sn');
    }
  })); await b.close();
})();
