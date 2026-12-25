// node araclar/gorev.js <dalga> <sıra> [goz]  : bir yazıcının tam görevini basar
const { DIL, yol, json, TUR, planYolu, ciktiYolu, path } = require('./ortak.js'); const [, , dn, i, goz] = process.argv, L = json(yol('cikti', 'dalga', String(dn).padStart(3, '0') + '.json')), g = L && L[+i];
if (!g) { console.log('There is no such task. Do nothing and finish with "none".'); process.exit(0); }
const dil = g.dil || 'en', t = g.p.slice(0, 2), [ev, ad] = TUR[t], plan = json(planYolu(g.p)), yer = d => path.relative(yol(), ciktiYolu(g.p, d)).replace(/\\/g, '/'), dosya = yer(dil), KUF = ['0 none', '1 mild', '2 hard', '3 the heaviest, uncensored'];
const kisi = k => `  ${k.k || 'Teller'}: ${[k.yas === 'child' ? `CHILD, ${k.yil} years old` : null, k.konum, k.rol === 'child' ? null : k.rol, k.cins === 'F' ? 'female' : 'male', k.yas === 'child' ? null : k.yas, k.yore && `talks like ${k.yore}`].filter(Boolean).join(', ')}. Nature: ${k.huy.join(' and ')}. Mood: ${k.hal}.${k.ahlak ? ` Character: ${k.ahlak}.` : ''}${k.istek ? ` Want: ${k.istek}.` : ''}`;
const kosul = s => [s.vakit, s.mevsim, s.hava, s.dunya, s.donem].filter(Boolean).join(', '), kos = s => kosul(s) ? ` Conditions: ${kosul(s)}.` : '';
function kart(s) { const R = [`@${s.id}`];
  if (s.tur === 'dialogue') { if (s.dizi) R.push(`  SERIES ${s.dizi.sira}/3, ${s.dizi.zaman}. ${s.dizi.ne}. What the talk is about on the surface: ${s.ortam}.`); R.push(`  Subject: ${s.konu}. Angle: ${s.aci}.`, `  Length: ${s.boy}. Taste: ${s.ton}. Form: ${s.bicim}. Place: ${s.yer}. Swearing: ${KUF[s.kufur]}.${s.tepki ? ` Reaction: ${s.tepki.startsWith("the one") ? "" : "the other one "}${s.tepki}.` : ''}`, `  Between them: ${s.iliski}.${kos(s)}${s.gercek ? ` Truth (nobody knows it): ${s.gercek}.` : ''}`, `  What changes: ${s.gorev} (effect: ${s.etki}). Ending: ${s.son}. Spark: ${s.kivilcim}.`); }
  if (s.tur === 'chore') R.push(`  Chore: ${s.is}. Twist: ${s.kivrim}. Place: ${s.yer}. Taste: ${s.ton}.${kos(s)}${s.kivilcim ? ` Spark: ${s.kivilcim}.` : ''}${s.ikinci ? ' A second person {B} joins in.' : ''}`);
  if (s.tur === 'event') R.push(`  Event: ${s.olay}. Angle: ${s.aci}. Place: ${s.yer}. Taste: ${s.ton}. Swearing: ${KUF[s.kufur]}.${kos(s)} Spark: ${s.kivilcim}.${s.soru ? ' ASK THE PLAYER.' : ''}`);
  if (s.tur === 'news') R.push(`  CHAIN ${s.zincir}, stage: ${s.asama}. ${s.kaynak}: ${s.tohum}. Angle: ${s.yorum}. Truth: ${s.gercek}. Taste: ${s.ton}. Spark: ${s.kivilcim}.`, kisi(s.anlatan));
  for (const k of s.kisiler || []) R.push(kisi(k)); return R.join('\n'); }
const belge = `belgeler/1-WRITING.md, belgeler/2-FORMAT.md, belgeler/${ev === 'inn' ? '3-INN' : '4-ISLAND'}.md, belgeler/EXAMPLES.txt, and if they exist cikti/en/DERS.md and cikti/en/YASAK.md`;
const denet = `node araclar/denetle.js ${g.p}${dil === 'en' ? '' : ' ' + dil}`, idler = g.idler ? Object.entries(g.idler).map(([id, s]) => `- ${id}: ${s.join('; ')}`).join('\n') : '';
if (dil !== 'en') { const D = DIL[dil], bel = `belgeler/6-ADAPTING.md, belgeler/lang/${dil}.md, sections 5 to 7 of belgeler/1-WRITING.md, belgeler/${ev === 'inn' ? '3-INN' : '4-ISLAND'}.md, and if it exists cikti/${dil}/DERS.md`;
  if (goz) console.log(`TASK: second eye for ${D}. Packet ${g.p} (${ev}, ${ad}).
1. Read: ${bel}.
2. Read ${dosya} from start to end as a native speaker who has never seen the English. Mark everything that sounds translated, stiff, too polite or softened, every flat joke, every wrong ending or form of address.
3. Then compare with ${yer('en')}: is any meaning lost or wrong?
4. Rewrite what you marked, directly in the file. Leave the good ones alone.
5. Run: ${denet}   and fix until it says CLEAN.`);
  else if (g.mod === 'fix') console.log(`TASK: repair in ${D}. Packet ${g.p} (${ev}, ${ad}).
1. Read: ${bel}.
2. Read ${yer('en')} (the English) and ${dosya} (the ${D}). Rewrite only the IDs below. If one is missing, add it in its place.
3. Run: ${denet}   and fix until it says CLEAN.
${idler}`);
  else console.log(`TASK: adapt into ${D}. Packet ${g.p} (${ev}, ${ad}, ${plan.length} pieces).
1. Read: ${bel}.
2. Read the English packet to the end: ${yer('en')}. The cards below tell you who is talking.
3. Write all ${plan.length} pieces anew in ${D}, one by one, as if they had been written in it. No program, no word-for-word translation.
4. Write them to a single file: ${dosya}   (same lines as the English, without the steps lines)
5. Run: ${denet}   and fix until it says CLEAN.`); }
else if (goz) console.log(`TASK: second eye. Packet ${g.p} (${ev}, ${ad}).
1. Read: belgeler/5-REVIEW.md, ${belge}.
2. Read ${dosya} and compare it with the cards below.
3. Rewrite the weak pieces directly in the file. Don't touch the good ones.
4. Run: ${denet}   and fix until it says CLEAN.`);
else if (g.mod === 'fix') console.log(`TASK: repair. Packet ${g.p} (${ev}, ${ad}).
1. Read: ${belge}.
2. Read ${dosya}. Rewrite only the IDs below from scratch, with a completely different idea. Swapping a few words is not enough. Don't touch the others. If one is missing from the file, add it in its place.
3. Run: ${denet}   and fix until it says CLEAN.
${idler}`);
else console.log(`TASK: writing. Packet ${g.p} (${ev}, ${ad}, ${plan.length} pieces).
1. Read: ${belge}.
2. Write all ${plan.length} cards below, in this order, in your own words. Use no program and no template, think each one through by itself.
3. Write them all to a single file: ${dosya}   (format: belgeler/2-FORMAT.md)
4. Run: ${denet}   and fix until it says CLEAN. Read the warnings too, and if there are more than two in the packet, cut them down.`);
console.log(`\nCARDS\n\n${plan.filter(s => g.mod !== 'fix' || g.idler[s.id]).map(kart).join('\n\n')}`);
