// Kullanım: node render_cards.js <html> <pdf>
// A4 sayfalara basar; her kart/kutu için taşma ve sayfa sayısı denetimi yapar.
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const [htmlPath, pdfPath] = process.argv.slice(2);
  if (!htmlPath || !pdfPath) { console.error('kullanım: node render_cards.js <html> <pdf>'); process.exit(2); }
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.resolve(htmlPath), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const info = await page.evaluate(() => {
    const mm = v => +(v * 25.4 / 96).toFixed(2);
    const res = { pages: document.querySelectorAll('.page').length, overflow: [], tight: [], fonts: [] };
    // kartlar ve kutular: içerik kutudan taşıyor mu? (scrollHeight > clientHeight)
    document.querySelectorAll('.card, .tile').forEach(el => {
      const over = el.scrollHeight - el.clientHeight;
      const name = (el.id || el.className) + ' | ' + (el.querySelector('h3') ? el.querySelector('h3').textContent : '');
      if (over > 0.5) res.overflow.push({ name, over_mm: mm(over) });
      // boşluk: gövde/ses kutusu ile şerit arasındaki serbest dikey alan (taşarsa eksi)
      const strip = el.querySelector('.stripw');
      if (strip) {
        const body = el.querySelector('.say') || el.querySelector('.rows');
        const gap = strip.getBoundingClientRect().top - body.getBoundingClientRect().bottom;
        res.tight.push({ name: name.slice(0, 44), slack_mm: over > 0.5 ? -mm(over) : mm(gap) });
      }
    });
    // sayfa taşması
    document.querySelectorAll('.page').forEach((pg, i) => {
      const pr = pg.getBoundingClientRect();
      pg.querySelectorAll('*').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        if (r.bottom > pr.bottom + 1 || r.right > pr.right + 1) {
          if (!el.closest('.hero') && !el.closest('.kilim')) res.overflow.push({ name: 'sayfa ' + (i + 1) + ' dışı: ' + el.tagName + '.' + el.className, over_mm: mm(Math.max(r.bottom - pr.bottom, r.right - pr.right)) });
        }
      });
    });
    res.fonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight + ' ' + f.style);
    return res;
  });
  console.log(JSON.stringify({ pages: info.pages, loadedFonts: info.fonts.length, overflowCount: info.overflow.length }));
  info.overflow.slice(0, 40).forEach(o => console.log('TAŞMA', JSON.stringify(o)));
  const tight = info.tight.sort((a, b) => a.slack_mm - b.slack_mm);
  console.log('EN SIKIŞIK KARTLAR (gövde ile şerit arası serbest alan, mm; eksi = taşma):');
  tight.slice(0, 14).forEach(t => console.log('  ', String(t.slack_mm).padStart(6), t.name));
  console.log('Kart sayısı:', tight.length, '| medyan serbest alan:', tight[Math.floor(tight.length / 2)].slack_mm);
  await page.pdf({ path: pdfPath, width: '210mm', height: '297mm', printBackground: true, preferCSSPageSize: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
  await browser.close();
})();
