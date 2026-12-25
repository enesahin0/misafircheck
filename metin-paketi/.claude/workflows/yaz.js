export const meta = {
  name: 'yaz',
  description: 'Sıradaki dalgayı yazar, ikinci göz geçirir, denetler. Bitene kadar tekrar tekrar çalıştırılır.',
  phases: [{ title: 'Sıra' }, { title: 'Yazım' }, { title: 'Kapanış' }]
}
const istenen = parseInt(typeof args === 'string' || typeof args === 'number' ? args : args && args.adet) || 60
const adet = Math.min(istenen, 300) // bir çalıştırmada 1000 yazıcı sınırı var, paket başına iki yazıcı

phase('Sıra')
const sira = await agent(
  `Çalışma klasöründe şu komutu bir kez çalıştır: node araclar/siradaki.js ${adet}
Uzun sürebilir, zaman sınırını 10 dakika ver. Son satırında bir JSON basar. O değerleri aynen döndür. Başka hiçbir şey yapma, dosya yazma.`,
  { label: 'sıra', schema: { type: 'object', required: ['dalga', 'yeni', 'duzelt', 'kalanPaket', 'bitti'], properties: { dalga: { type: 'integer' }, yeni: { type: 'integer' }, duzelt: { type: 'integer' }, kalanPaket: { type: 'integer' }, bitti: { type: 'boolean' } } } })
if (!sira) return { hata: 'Sıra alınamadı. /yaz komutunu yeniden çalıştır.' }
if (sira.bitti) return { ...sira, mesaj: 'Yazılacak bir şey kalmadı. node araclar/topla.js çalıştır.' }

const SONUC = { type: 'object', required: ['paket', 'temiz'], properties: { paket: { type: 'string' }, temiz: { type: 'boolean' }, not: { type: 'string' } } }
const is = (i, goz) => `Sen bu dünyanın yazarlarından birisin. Çalışma klasöründe şu komutu çalıştır:
node araclar/gorev.js ${sira.dalga} ${i}${goz ? ' goz' : ''}
Bastığı görevi baştan sona, eksiksiz uygula. Çıktı uzunsa hepsini okuduğundan emin ol. Adı geçen belgeleri gerçekten oku.
Metinleri kendin yaz, üretmek için program yazma. Yalnız sana verilen paket dosyasını değiştir.
Denetleyici TEMİZ demeden bitirme. Altı denemede temizlenmiyorsa temiz: false döndür ve sebebini not et.`

phase('Yazım')
const n = sira.yeni + sira.duzelt
log(`Dalga ${sira.dalga}: ${sira.yeni} yeni paket, ${sira.duzelt} onarım. Geriye kalan: ${sira.kalanPaket}`)
const sonuc = await pipeline(Array.from({ length: n }, (_, i) => i),
  i => agent(is(i, false), { label: `yaz ${i + 1}/${n}`, phase: 'Yazım', schema: SONUC }),
  (r, i) => r && i < sira.yeni ? agent(is(i, true), { label: `göz ${i + 1}/${n}`, phase: 'Yazım', schema: SONUC }) : r)
const temiz = sonuc.filter(r => r && r.temiz).length

phase('Kapanış')
const kapanis = await agent(
  `Dalga ${sira.dalga} bitti. Sen bu metinlerin baş editörüsün. Sırayla:
1. Çalıştır: node araclar/denetle.js --hepsi   (zaman sınırı 10 dakika)
2. Oku: belgeler/1-YAZIM.md, belgeler/5-GOZ.md, varsa cikti/DERS.md
3. Çalıştır: node araclar/ornek.js 25   ve çıkan 25 parçayı bir okur gibi oku.
4. cikti/tekrar.json ve cikti/YASAK.md dosyalarına bak.
5. cikti/DERS.md dosyasını yeniden yaz (en çok 40 satır). Sonraki yazıcılar okuyacak. Yalnız gerçekten gördüğün, somut sorunlar ve çareleri: hangi espri, açılış, son, hareket, benzetme yıprandı, hangi insan türü hep aynı ağızla konuşuyor, küfür yumuşatılıyor mu, sahneler boş mu. Artık geçerli olmayan dersi sil. İyi giden şeyi de iki satırla yaz. Bu dosyaya örnek cümle koyma, kopyalanır.
Paket dosyalarına dokunma. Kısa bir özet döndür.`,
  { label: 'baş editör', schema: { type: 'object', required: ['ozet'], properties: { ozet: { type: 'string' }, enBuyukSorun: { type: 'string' } } } })
return { dalga: sira.dalga, temiz, toplam: n, kalanPaket: sira.kalanPaket - sira.yeni, kapanis }
