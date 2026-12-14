// Kullanım: node render.js <html_yolu> <pdf_yolu>
// HTML'i A4'e basar; içerik taşması varsa uyarır.
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const [htmlPath, pdfPath] = process.argv.slice(2);
  if (!htmlPath || !pdfPath) { console.error('kullanım: node render.js <html> <pdf>'); process.exit(2); }
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.resolve(htmlPath), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  // taşma denetimi: .page içindeki en alt öğenin alt kenarı sayfa yüksekliğini aşıyor mu?
  const info = await page.evaluate(() => {
    const pg = document.querySelector('.page');
    const foot = document.querySelector('.foot');
    const kids = [...pg.children];
    let contentBottom = 0;
    for (const k of kids) {
      if (k === foot) continue;
      contentBottom = Math.max(contentBottom, k.getBoundingClientRect().bottom + parseFloat(getComputedStyle(k).marginBottom || 0));
    }
    const footTop = foot.getBoundingClientRect().top;
    const mm = v => +(v * 25.4 / 96).toFixed(1);
    const fams = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight + ' ' + f.style);
    return { pageH_mm: mm(pg.getBoundingClientRect().height), scrollH_mm: mm(pg.scrollHeight), contentBottom_mm: mm(contentBottom), footTop_mm: mm(footTop), loaded: fams.length };
  });
  console.log(JSON.stringify(info));
  await page.pdf({ path: pdfPath, width: '210mm', height: '297mm', printBackground: true, preferCSSPageSize: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
  await browser.close();
})();
