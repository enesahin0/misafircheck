// Ekran görüntüsü: node goruntu.js SAYFA.html ÇIKTI_ÖNEKİ 720x720 "OYUN.masa('lamba');OYUN.advance(1.5)" "OYUN.advance(1)" ...
// Her ifade bir kare üretir. Playwright ve Chromium gerekir.
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const [, , sayfa, cikti, boy, ...adim] = process.argv, [width, height] = boy.split('x').map(Number);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width, height } }); p.on('pageerror', e => console.log('HATA', e.message));
  await p.addInitScript(() => { window.TEST = 1; }); await p.goto('file://' + path.resolve(sayfa)); await p.addStyleTag({ content: 'header,nav{display:none!important}' });
  for (let i = 0; i < adim.length; i++) {
    const gl = await p.evaluate(s => { const g = OYUN; eval(s); g.resize(); g.render(); g.R.gl.finish(); return g.R.gl.getError(); }, adim[i]);
    await p.screenshot({ path: `${cikti}${i}.png` }); console.log(`${cikti}${i}.png`, 'gl hatası', gl);
  }
  await b.close();
})();
