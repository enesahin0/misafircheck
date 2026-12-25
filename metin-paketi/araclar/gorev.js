// node araclar/gorev.js <dalga> <sıra> [goz]  : bir yazıcının tam görevini basar
const { yol, json, TUR, planYolu, ciktiYolu, path } = require('./ortak.js'); const [, , dn, i, goz] = process.argv, L = json(yol('cikti', 'dalga', String(dn).padStart(3, '0') + '.json')), g = L && L[+i];
if (!g) { console.log('Böyle bir görev yok. Bir şey yapma, "yok" diye bitir.'); process.exit(0); }
const t = g.p.slice(0, 2), [ev, ad] = TUR[t], plan = json(planYolu(g.p)), dosya = path.relative(yol(), ciktiYolu(g.p)).replace(/\\/g, '/'), KUF = ['yok', '1 hafif', '2 sert', '3 en ağır, sansürsüz'];
const kisi = k => `  ${k.k || 'Anlatan'}: ${[k.yas === 'çocuk' ? `ÇOCUK, ${k.yil} yaşında` : null, k.konum, k.rol === 'çocuk' ? null : k.rol, k.cins === 'K' ? 'kadın' : 'erkek', k.yas === 'çocuk' ? null : k.yas, k.yore && `${k.yore} ağzı`].filter(Boolean).join(', ')}. Huy: ${k.huy.join(' ve ')}. Hal: ${k.hal}.${k.ahlak ? ` Yapı: ${k.ahlak}.` : ''}${k.istek ? ` İstek: ${k.istek}.` : ''}`;
const kosul = s => [s.vakit, s.mevsim, s.hava, s.dunya, s.donem].filter(Boolean).join(', ');
function kart(s) { const R = [`@${s.id}`];
  if (s.tur === 'diyalog') { if (s.dizi) R.push(`  DİZİ ${s.dizi.sira}/3, ${s.dizi.zaman}. ${s.dizi.ne}. Ortam konusu: ${s.ortam}.`); R.push(`  Konu: ${s.konu}. Açı: ${s.aci}.`, `  Boy: ${s.boy}. Tat: ${s.ton}. Biçim: ${s.bicim}. Yer: ${s.yer}. Küfür: ${KUF[s.kufur]}.${s.tepki ? ` Tepki: ${s.tepki}.` : ''}`, `  Aralarındaki: ${s.iliski}.${kosul(s) ? ` Koşul: ${kosul(s)}.` : ''}${s.gercek ? ` Gerçeği (kimse bilmez): ${s.gercek}.` : ''}`, `  Ne değişir: ${s.gorev} (etki: ${s.etki}). Son: ${s.son}. Kıvılcım: ${s.kivilcim}.`); }
  if (s.tur === 'iş') R.push(`  İş: ${s.is}. Kıvrım: ${s.kivrim}. Yer: ${s.yer}. Tat: ${s.ton}.${kosul(s) ? ` Koşul: ${kosul(s)}.` : ''}${s.kivilcim ? ` Kıvılcım: ${s.kivilcim}.` : ''}${s.ikinci ? ' İkinci kişi {B} katılır.' : ''}`);
  if (s.tur === 'olay') R.push(`  Olay: ${s.olay}. Açı: ${s.aci}. Yer: ${s.yer}. Tat: ${s.ton}. Küfür: ${KUF[s.kufur]}.${kosul(s) ? ` Koşul: ${kosul(s)}.` : ''} Kıvılcım: ${s.kivilcim}.${s.soru ? ' OYUNCUYA SORULUR.' : ''}`);
  if (s.tur === 'haber') R.push(`  ZİNCİR ${s.zincir}, aşama: ${s.asama}. ${s.kaynak}: ${s.tohum}. Yorum: ${s.yorum}. Gerçeği: ${s.gercek}. Tat: ${s.ton}. Kıvılcım: ${s.kivilcim}.`, kisi(s.anlatan));
  for (const k of s.kisiler || []) R.push(kisi(k)); return R.join('\n'); }
const belge = `belgeler/1-YAZIM.md, belgeler/2-BICIM.md, belgeler/${ev === 'han' ? '3-HAN' : '4-ADA'}.md, belgeler/ORNEKLER.txt, varsa cikti/DERS.md ve cikti/YASAK.md`;
if (goz) console.log(`GÖREV: ikinci göz. Paket ${g.p} (${ev}, ${ad}).
1. Şunları oku: belgeler/5-GOZ.md, ${belge}.
2. ${dosya} dosyasını oku, aşağıdaki kartlarla karşılaştır.
3. Zayıf parçaları dosyanın içinde yeniden yaz. İyi olana dokunma.
4. Çalıştır: node araclar/denetle.js ${g.p}   TEMİZ çıkana kadar düzelt.`);
else if (g.mod === 'düzelt') console.log(`GÖREV: onarım. Paket ${g.p} (${ev}, ${ad}).
1. Şunları oku: ${belge}.
2. ${dosya} dosyasını oku. Yalnız aşağıdaki kimlikleri baştan, bambaşka bir fikirle yeniden yaz. Kelime değiştirip geçme. Öbürlerine dokunma. Dosyada hiç yoksa sırasına ekle.
3. Çalıştır: node araclar/denetle.js ${g.p}   TEMİZ çıkana kadar düzelt.
${Object.entries(g.idler).map(([id, s]) => `- ${id}: ${s.join('; ')}`).join('\n')}`);
else console.log(`GÖREV: yazım. Paket ${g.p} (${ev}, ${ad}, ${plan.length} parça).
1. Şunları oku: ${belge}.
2. Aşağıdaki ${plan.length} kartın hepsini, bu sırayla, kendi kelimelerinle yaz. Yazmak için program ya da şablon kullanma, her birini tek tek düşün.
3. Hepsini tek dosyaya yaz: ${dosya}   (biçim: belgeler/2-BICIM.md)
4. Çalıştır: node araclar/denetle.js ${g.p}   TEMİZ çıkana kadar düzelt. Uyarıları da oku, pakette ikiden fazlaysa azalt.`);
console.log(`\nKARTLAR\n\n${plan.filter(s => g.mod !== 'düzelt' || g.idler[s.id]).map(kart).join('\n\n')}`);
