export const meta = {
  name: 'yaz',
  description: 'Sıradaki dalgayı yazar ya da sıradaki dile uyarlar, ikinci göz geçirir, denetler. Bitene kadar tekrar tekrar çalıştırılır.',
  phases: [{ title: 'Sıra' }, { title: 'Yazım' }, { title: 'Kapanış' }]
}
const istenen = parseInt(typeof args === 'string' || typeof args === 'number' ? args : args && args.adet) || 60
const adet = Math.min(istenen, 300) // bir çalıştırmada 1000 yazıcı sınırı var, paket başına en çok iki yazıcı

phase('Sıra')
const sira = await agent(
  `In the working folder run this command exactly once: node araclar/siradaki.js ${adet}
It may take long, set the timeout to 10 minutes. Its last line is a JSON object. Return those values unchanged. Do nothing else and write no files.`,
  { label: 'sıra', schema: { type: 'object', required: ['dil', 'dalga', 'yeni', 'duzelt', 'kalanPaket', 'dilBitti', 'bitti'], properties: { dil: { type: 'string' }, dalga: { type: 'integer' }, yeni: { type: 'integer' }, duzelt: { type: 'integer' }, kalanPaket: { type: 'integer' }, dilBitti: { type: 'boolean' }, bitti: { type: 'boolean' } } } })
if (!sira) return { hata: 'Sıra alınamadı. /yaz komutunu yeniden çalıştır.' }
if (sira.bitti) return { ...sira, mesaj: 'Bütün diller bitti. node araclar/topla.js çalıştır.' }
if (sira.dilBitti) return { ...sira, mesaj: `${sira.dil} bitti. node araclar/topla.js ${sira.dil} çalıştır, sonra /yaz ile sıradaki dile geç.` }

const en = sira.dil === 'en'
const SONUC = { type: 'object', required: ['paket', 'temiz'], properties: { paket: { type: 'string' }, temiz: { type: 'boolean' }, not: { type: 'string' } } }
const is = (i, goz) => `You are one of the writers of this world. In the working folder run:
node araclar/gorev.js ${sira.dalga} ${i}${goz ? ' goz' : ''}
Carry out the task it prints, completely, from start to end. If the output is long, make sure you have read all of it. Really read the documents it names.
Write the texts yourself, never write a program to produce them. Change only the packet file you were given.
Don't finish before the checker says CLEAN. If it isn't clean after six tries, return temiz: false and say why in not.`

phase('Yazım')
const n = sira.yeni + sira.duzelt
const gozGerek = i => i < sira.yeni && (en || sira.yeni < 10 || i % 4 === 0) // İngilizcede her pakete, uyarlamada dörtte birine ikinci göz
log(`Dalga ${sira.dalga} (${sira.dil}): ${sira.yeni} yeni paket, ${sira.duzelt} onarım. Geriye kalan: ${sira.kalanPaket}`)
const sonuc = await pipeline(Array.from({ length: n }, (_, i) => i),
  i => agent(is(i, false), { label: `${sira.dil} yaz ${i + 1}/${n}`, phase: 'Yazım', schema: SONUC }),
  (r, i) => r && gozGerek(i) ? agent(is(i, true), { label: `${sira.dil} göz ${i + 1}/${n}`, phase: 'Yazım', schema: SONUC }) : r)
const temiz = sonuc.filter(r => r && r.temiz).length

phase('Kapanış')
const kapanis = await agent(en
  ? `Wave ${sira.dalga} is finished. You are the chief editor of these texts. In order:
1. Run: node araclar/denetle.js --hepsi   (timeout 10 minutes)
2. Read: belgeler/1-WRITING.md, belgeler/5-REVIEW.md, and cikti/en/DERS.md if it exists
3. Run: node araclar/ornek.js 25   and read the 25 pieces the way a reader would.
4. Look at cikti/en/tekrar.json and cikti/en/YASAK.md.
5. Rewrite cikti/en/DERS.md (40 lines at most). The next writers will read it. Only concrete problems you really saw, and the cure: which joke, opening, ending, gesture or image is worn out, which kind of person always sounds the same, whether swearing is being softened, whether scenes are empty. Delete lessons that no longer apply. Say in two lines what is going well. Put no sample sentences in it, they get copied.
Don't touch the packet files. Return a short summary in Turkish.`
  : `Wave ${sira.dalga} of the adaptation into "${sira.dil}" is finished. You are its chief editor and a native speaker. In order:
1. Read: belgeler/6-ADAPTING.md, belgeler/lang/${sira.dil}.md, and cikti/${sira.dil}/DERS.md if it exists
2. Run: node araclar/ornek.js 15 ${sira.dil}   and read the pieces first without looking at the English.
3. Rewrite cikti/${sira.dil}/DERS.md (30 lines at most) for the next adapters: what sounds translated, which word is rendered too stiffly or too politely, whether swearing is being softened, which recurring words must always be rendered the same way. Delete what no longer applies.
Don't touch the packet files. Return a short summary in Turkish.`,
  { label: 'baş editör', schema: { type: 'object', required: ['ozet'], properties: { ozet: { type: 'string' }, enBuyukSorun: { type: 'string' } } } })
return { dil: sira.dil, dalga: sira.dalga, temiz, toplam: n, kalanPaket: sira.kalanPaket - sira.yeni, kapanis }
