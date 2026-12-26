// Reels kapağı: tek kare + karartı + solda logo + sağda üç satır ince yazı. Bütün kapaklar aynı düzende durur.
//   node film/kapak.js KARE.png "mustafa/keserli/geceler" kapak.png
//   node film/kapak.js FILM.mp4@72 "mustafa/keserli/geceler" kapak.png      (filmin 72. saniyesi, ffmpeg gerekir)
const { chromium } = require('playwright'), fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const [kare, cumle, cikti] = process.argv.slice(2);
if (!cikti) { console.error('Kullanım: node film/kapak.js KARE.png|FILM.mp4@saniye "bir/iki/üç" kapak.png'); process.exit(1); }
const url = (f, tur) => `data:${tur};base64,` + fs.readFileSync(f).toString('base64'), F = f => url(path.join(__dirname, 'font', f), 'font/woff2');
(async () => {
  const gec = fs.mkdtempSync(path.join(os.tmpdir(), 'kapak-')), m = kare.match(/^(.+\.(?:mp4|mov|webm))@([\d.]+)$/i); let g = kare;
  if (m) { g = path.join(gec, 'kare.png'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', m[2], '-i', m[1], '-frames:v', '1', g]); }
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(`<meta charset=utf-8><style>
    @font-face{font-family:J;font-weight:300;src:url(${F('jost-latin-ext-300-normal.woff2')})}
    @font-face{font-family:J;font-weight:300;src:url(${F('jost-latin-300-normal.woff2')});unicode-range:U+0-FF,U+131}
    body{margin:0;background:#090a0f}canvas{position:absolute;left:0;top:0}#logo{position:absolute;left:84px;top:1316px}
    p{position:absolute;right:84px;top:1330px;margin:0;text-align:right;color:#f2ead8;font:300 74px/1.13 J;letter-spacing:.02em;white-space:nowrap}span{display:block}</style>
    <canvas width=1080 height=1920></canvas><img id=logo src="${url(path.join(__dirname, 'marka/logo.png'), 'image/png')}"><p></p>`);
  await p.evaluate(async ([src, satir]) => {
    const im = new Image(); im.src = src; await im.decode(); const c = document.querySelector('canvas').getContext('2d'), k = Math.max(1080 / im.width, 1920 / im.height);
    c.imageSmoothingEnabled = false; c.drawImage(im, (1080 - im.width * k) / 2, (1920 - im.height * k) / 2, im.width * k, im.height * k);
    const yum = (a, b, y) => { const t = Math.max(0, Math.min(1, (y - a) / (b - a))); return t * t * (3 - 2 * t); }; // altta tam, üstte hafif karartı
    for (let y = 0; y < 1920; y++) { c.fillStyle = `rgba(9,10,15,${Math.max(yum(1040, 1420, y) * .96, (1 - yum(0, 260, y)) * .55)})`; c.fillRect(0, y, 1080, 1); }
    const q = document.querySelector('p'); for (const s of satir) { const e = document.createElement('span'); e.textContent = s; q.append(e); }
    await document.fonts.load('300 74px J', satir.join('')); await document.fonts.ready; await document.querySelector('#logo').decode();
    const i = document.createElement('b'); i.style.cssText = 'display:inline-block;width:0;height:0'; q.lastChild.append(i); const y = i.getBoundingClientRect().bottom; i.remove(); q.style.transform = `translateY(${1573 - y}px)`; // son satır logonun son satırıyla aynı çizgide
    if (q.getBoundingClientRect().left < 380) console.warn('yazı logoya yaklaşıyor');
  }, [url(g, 'image/' + (/jpe?g$/i.test(g) ? 'jpeg' : 'png')), cumle.split('/')]);
  await p.screenshot({ path: cikti }); await b.close(); fs.rmSync(gec, { recursive: true }); console.log(cikti);
})().catch(e => { console.error(e.message); process.exit(1); });
