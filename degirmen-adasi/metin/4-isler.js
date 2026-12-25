// Gündelik işler. kim: R Rüstem, H Halime, T Temel, B Bekir, E Elif. nerede: [x, z], nereye bakıyor: to
// p: hareket (people.js POSE), tool: elindeki, ic: iş sırasında içinden geçen, bazen balonla görünür
const YERI = { dere: { a: [-1.6, -.4], to: [.6, -.6] }, bank: { a: [-2.6, HOUSE.z1 + 1.05], to: [-2.6, 5], y: .79, on: p => { p.z = HOUSE.z1 + .55; }, off: p => { p.z = HOUSE.z1 + 1.1; } }, bank2: { a: [-2.1, HOUSE.z1 + 1.05], to: [-2.1, 5], y: .79, on: p => { p.z = HOUSE.z1 + .55; }, off: p => { p.z = HOUSE.z1 + 1.1; } }, kuyu: { a: [-6.4, 4.05], to: [-6.4, 2.9] }, bahce: { a: [-3.2, 9.4], to: [-2.6, 10.2] }, kumes: { a: [-3.6, 2.9], to: [-2.2, 3.8] }, iskele: { a: [2.35, 6.9], to: [5, 6.6] }, ocak: { a: [-6.2, -5.25], to: [-6.2, -6] }, kutuk: { a: [-10.1, -1.05], to: [-10.1, -2] }, agac: { a: [5.5, -4.4], to: [7.2, -5.6] }, kopru: { a: [.6, .7], to: [.6, 6] }, ip: { a: [-10.05, 2.2], to: [-10.65, 1.5] }, araba: { a: [-9.8, 5.2], to: [-11, 5.2] }, koyun: { a: [9.6, 7.6], to: [10.4, 9] }, tarla: { a: [-6.2, 8.8], to: [-9, 9.4] } };
const is = (id, kim, kos, n, yer, o, ic = []) => ISLER.push({ id, kim, kos, n, ...(YERI[yer] || {}), d: 11, ...o, ic });
// herkes
is('su-ic', 'RHBT', 'gün', 'kuyudan su içiyor', 'kuyu', { p: 'yudum', tool: 'tas', d: 7 }, ['Ohh. Dişim sızladı, demek su soğumaya başlamış.', 'Bir tas daha içeyim, akşama kadar buraya bir daha gelemem.']);
is('yuz-yika', 'RHTBE', 'sabah', 'derede yüzünü yıkıyor', 'dere', { p: 'yika', d: 8, olur: 'damla' }, ['Buz gibi. Uykum suya kaçtı.', 'Kulağımın içine girdi yine, bütün gün lap lap edecek.']);
is('ekmek-ye', 'RBT', 'gün', 'bankta ekmek peynir yiyor', 'bank', { p: 'ye', tool: 'ekmek', d: 13, olur: 'kirinti' }, ['Peynir bugün biraz fazla konuşuyor, dünden kalma herhalde.', 'Kabuğunu Karabaş\'a saklayayım, yoksa akşama kadar yüzüme bakar.']);
is('esne', 'RHB', 'sabah', 'gerinip esniyor', null, { a: [-4.6, .4], to: [0, 6], p: 'gerin', d: 6 }, ['Yatağın yarısı hâlâ sırtımda.', 'Bugün hiçbir şey yapmasam ne olur? Yok, dün de öyle demiştim.']);
is('gune-bak', 'RHTB', 'gün', 'köprüde durup suya bakıyor', 'kopru', { p: 'dayan', d: 12 }, ['Aynı su iki kere geçmiyor diyorlar, bana hep aynı gibi geliyor.', 'Şu yaprak nereye kadar gider acaba, şelaleden sonrasını hiç düşünmedim.']);
is('sigin', 'RHB', 'yağmur', 'saçak altında yağmurun dinmesini bekliyor', 'bank2', { p: 'sit', d: 20 }, ['Dinse de çıksam, dinmese de oturmaya devam etsem, ikisine de razıyım.', 'Damın şu köşesi akıtıyor, geçen yıl da aklıma gelmişti, yağmur dinince unutmuştum.']);
// Rüstem
is('cark-yag', 'R', 'gün', 'çarkın milini yağlıyor', null, { a: [2.1, -3.2], to: [.4, -4.1], p: 'ovala', d: 11 }, ['Yine kuyruk yağı bitmiş. Bu kadar gıcırtıya bir kaşık yağ, tavuk bile daha çok yer.']);
is('cuval-say', 'R', 'gün', 'çuvalları sayıyor', 'araba', { p: 'say', d: 10 }, ['Yedi, sekiz, dokuz. Dün de dokuzdu. O zaman onuncuyu ben mi hayal ettim?', 'Bu çuvalın dibi delik, yolda bütün adaya yem dökmüşüm.']);
is('basak-ov', 'R', 'gün kuru', 'avucunda başak ovup bakıyor', 'tarla', { p: 'incele', d: 9, olur: 'saman' }, ['Dişimde kırıldı. Bir iki güne biçmek lazım.', 'Bu köşesi hep geç kalıyor, ağacın gölgesi vuruyor buraya.']);
is('yaprak-temizle', 'R', 'gün', 'su kanalından yaprak topluyor', null, { a: [-1.4, -1.2], to: [.5, -2.6], p: 'yika', d: 10, olur: 'damla' }, ['Bir yaprak bir şey değil. Yüz yaprak bir araya gelince koca taşı durduruyor.']);
is('sakal-tiras', 'R', 'sabah', 'kovadaki suya bakıp tıraş oluyor', 'kuyu', { p: 'tiras', tool: 'bicak', d: 11 }, ['Bıyığın solu sağından uzun. Kesersem bu sefer sağ uzun kalacak, bırakayım.']);
is('un-silkele', 'R', 'gün kuru', 'üstündeki unu silkeliyor', null, { a: [-4.7, .8], to: [-4.7, 4], p: 'silkele', d: 7, olur: 'un' }, ['Halime görmeden silkeleyeyim, içeride kar yağmış gibi oluyor.']);
is('cit-onar', 'RB', 'gün kuru', 'gevşek kazığı çakıyor', null, { a: [-5.2, 10.4], to: [-4.6, 10.4], p: 'cekic', tool: 'cekic', d: 12 }, ['Bir de şurası. Sonra şurası. Bu çitin sağlam yeri hangisi, ondan başlasaydım.', 'Parmağıma vurdum. Kimse görmedi, demek acımadı.']);
is('tavukla-konus', 'R', 'gün', 'kahverengi tavukla dertleşiyor', 'kumes', { p: 'cok', d: 10 }, ['Bugün de mi yok? Tamam, ben kimseye bir şey demem, sen de deme.', 'Senin yaşında ben de sabahları zor kalkıyorum.']);
// Halime
is('hamur', 'H', 'gün', 'hamur yoğuruyor', null, { a: [-4.3, -3.4], to: [-4.3, -4.4], p: 'yogur', d: 15, olur: 'un' }, ['Bugün hamur inatçı, ben de inatçıyım, bakalım hangimiz yumuşayacak.', 'Elim açıldı. Sabahları önce bunu yoğurup sonra elimi kullanabiliyorum.']);
is('camasir-yika', 'H', 'gün kuru', 'derede çamaşır çitiliyor', 'dere', { p: 'yika', tool: 'bez', d: 15, olur: 'damla' }, ['Bekir\'in gömleği bu. Yakasındaki leke üç yıkamadır bana bakıyor.', 'Suya bir çorap kaçırdım. Teki kaldı. Bu evde kaç tek çorap oldu?']);
is('patates', 'H', 'gün', 'kapı önünde patates soyuyor', 'bank', { p: 'soy', tool: 'bicak', d: 14 }, ['Bunun kabuğunu tek parça çıkarırsam bugün güzel geçecek. Koptu. Neyse, şu patates saymaz.']);
is('yorgan', 'H', 'gün kuru', 'yorganı havalandırıp dövüyor', 'ip', { p: 'dov', tool: 'sopa', d: 11, olur: 'toz' }, ['Al sana. Al. Bu da dünkü lafın için. Yorgana değil Rüstem\'e söylüyorum.', 'İyi geldi bu. Yarın halıyı da döveyim.']);
is('yumurta', 'HE', 'sabah', 'yumurta topluyor', 'kumes', { p: 'topla', tool: 'sepet', carry: 'sepet', d: 9 }, ['Üç tane. Dördüncünün sahibi başka yere bakıyor, suçlu suçlu.']);
is('ot-yol', 'H', 'gün kuru', 'bahçede ot yoluyor', 'bahce', { p: 'topla', d: 13, olur: 'saman' }, ['Dün yoldum bunu. Aynısını. Kökünden gülüyor bana.', 'Belim. Belim de bir ot, yolamıyorum onu da.']);
is('yamala', 'H', 'gün', 'gömlek yamıyor', 'bank2', { p: 'dik', tool: 'bez', d: 14 }, ['Yamanın üstüne yama. Gömleğin kendisi nerede kaldı, bulamıyorum artık.']);
is('sac-tara', 'H', 'sabah', 'saçını tarıyor', 'bank', { p: 'tara', tool: 'tarak', d: 9 }, ['Bir beyaz daha. Sana da bir ad koyayım bari, geçen haftaki Rüstem\'di.']);
is('corba-tat', 'H', 'gün', 'çorbanın tadına bakıyor', 'ocak', { p: 'yudum', tool: 'spoon', d: 8, olur: 'buhar' }, ['Bir şey eksik. Tuz değil. Limon da değil. Annem burada bir şey yapardı, ne yapardı?']);
is('toprak-capala', 'HB', 'gün kuru', 'bahçeyi çapalıyor', 'bahce', { a: [-3.4, 10.4], p: 'capa', tool: 'capa', carry: 'capa', d: 14, olur: 'toprak' }, ['Solucan çıktı, kestim mi seni? Yok, tamsın, git hadi.', 'Burası hep taş. Taş ekseydik zengindik.']);
// Temel
is('ag-onar', 'T', 'gün', 'ağının yırtığını onarıyor', 'bank2', { p: 'dik', tool: 'ag', d: 16 }, ['Bu deliği yapan balık hâlâ benimle dalga geçiyordur.', 'Parmak kendi buluyor ilmeği. Göz hiç lazım olmamış meğer bu işe.']);
is('dizini-ov', 'T', 'gün', 'dizini ovuşturuyor', 'bank', { p: 'dizov', d: 10 }, ['Sağ diz sessiz. Sol konuşuyor ama ona inanan yok.', 'Bu dizle üç gemi batırdım ben, bir merdiveni çıkamıyorum.']);
is('ruzgar-kokla', 'T', 'gün', 'iskelede havayı kokluyor', 'iskele', { p: 'kokla', d: 9 }, ['Yosun kokuyor. Demek su çekilmiş. Bir de mercimek kokuyor, demek yine mercimek.']);
is('kayik-su', 'T', 'gün', 'kayığın suyunu boşaltıyor', null, { a: [2.55, 7.2], to: [3.9, 8.5], p: 'bosalt', tool: 'tas', d: 11, olur: 'damla' }, ['Ben alıyorum, o dolduruyor. Kırk yıldır ne o yoruldu ne ben.']);
is('yem-kaz', 'T', 'gün', 'solucan arıyor', null, { a: [3.8, 10.4], to: [4.2, 11], p: 'topla', d: 10, olur: 'toprak' }, ['Gel kızım gel. İnce uzun, tam lüferlik. Lüfer yok ama olsun, haberi olmasın.']);
is('kestir', 'T', 'öğle', 'ağacın gölgesinde kestiriyor', 'agac', { p: 'uzan', d: 22, olur: 'uyku' }, ['Uyumuyorum. Gözüm dinleniyor.', 'Halat... halatı çek lan...']);
is('su-dinle', 'T', 'gün', 'gözlerini kapatmış dereyi dinliyor', null, { a: [-1.5, 1.8], to: [1.4, 2.4], p: 'dinle', d: 12 }, ['Bir taş yer değiştirmiş. Dün burada iki ses vardı, bugün üç.']);
// Bekir
is('balta-bile', 'B', 'gün', 'baltasını biliyor', 'kutuk', { p: 'bile', tool: 'axe', d: 12, olur: 'kivilcim' }, ['Bıyığımı kesecek kadar olsun. Geçen sefer denedim, kesti, yarısını.']);
is('odun-istif', 'B', 'gün', 'odunları istifliyor', null, { a: [-9.9, -4.4], to: [-8.8, -5.2], carry: 'wood', p: 'grind', d: 9 }, ['Yine en alttaki yamuk. Üstü devrilirse ben görmedim.']);
is('at-yont', 'B', 'gün', 'tahtadan bir şey yontuyor', 'bank2', { p: 'soy', tool: 'bicak', d: 15, olur: 'talas' }, ['Bu kulak olacaktı. Kırıldı. Tamam, kulaksız bir at. Ya da köstebek.', 'Bir de kuyruk. Kuyruk yaparken nefes almayacaksın.']);
is('ise', 'B', 'gün', 'ağacın arkasında işiyor', null, { a: [9, -6.4], to: [11, -7.4], p: 'ise', d: 6 }, ['Bakma lan kuş.', 'Dünya kadar yer var, sinek geldi tam oraya kondu.']);
is('kasin', 'B', 'gün', 'sırtını kütüğe sürtüp kaşınıyor', null, { a: [-9.2, -3.6], to: [-10, 2], p: 'kasin', d: 7 }, ['Şurası. Biraz yukarı. Ah. Bir insanın bir karısı bir de bunun için olmalı.']);
is('kume-temizle', 'B', 'gün kuru', 'kümesin önünü temizliyor', 'kumes', { p: 'sweep', tool: 'broom', carry: 'broom', d: 11, olur: 'toz' }, ['Bu kadarcık hayvandan bu kadar bok nasıl çıkıyor, ben ikisini yan yana koyunca aklım almıyor.']);
is('kopek-sev', 'BE', 'gün', 'Karabaş\'la uğraşıyor', null, { a: [4.6, 1.6], to: [5, 1], p: 'cok', d: 9 }, ['Ver patini. Öbürünü. Aferin, bu da patin zaten.', 'Karnını da mı? İyi, karnını da. Başka emrin?']);
is('kova-tasi', 'BH', 'gün', 'kazana su döküyor', 'ocak', { go: 'kuyudan su taşıyor', carry: 'can', p: 'pour', tool: 'can', d: 7, olur: 'buhar' }, ['Yarısı yolda döküldü. Çiçekler büyüsün, onların da kısmetiymiş.']);
// Elif
is('bebek', 'E', 'gün', 'bez bebeğine ev kuruyor', null, { a: [4.8, -2.4], to: [5.4, -3], p: 'oyna', tool: 'bebek', d: 14 }, ['Burası senin odan, burası da mutfağın. Baban değirmende, akşama gelir, çok konuşmaz.', 'Uyu hadi. Uyumazsan ben de uyuyamam, anne olmak çok yorucu.']);
is('tas-sektir', 'ET', 'gün', 'suya taş sektiriyor', 'iskele', { p: 'at', d: 10, olur: 'sektir' }, ['Tık, tık, lup. Lup sayılmıyor.', 'Bu taş çok güzel, bunu atmayayım. Attım bile.']);
is('bocek', 'E', 'gün kuru', 'bir böceği takip ediyor', null, { a: [3.6, -3.2], to: [4.2, -2.6], p: 'cok', d: 11 }, ['Nereye gidiyorsun? Ben de geliyorum. Hızlı gitme, senin altı ayağın var.', 'Yaprağın altına girdi. Evi orası demek. Kapıyı çalmayayım.']);
is('ziplar', 'E', 'gün', 'köprünün gıcırdayan tahtasında zıplıyor', 'kopru', { run: 1, p: 'cheer', d: 6 }, ['Gacır! Bir daha! Gacır! Dedem duyuyor bunu, biliyorum.']);
is('koyun-besle', 'EH', 'gün', 'koyunlara ot veriyor', 'koyun', { p: 'feed', tool: 'bowl', carry: 'bowl', d: 10, olur: 'saman' }, ['Sırayla. Sen dün iki kere yedin, ben gördüm.', 'Dilin ne kadar sert senin, elimi törpüledin.']);
is('cicek-tac', 'E', 'gün kuru', 'çiçekten taç örüyor', null, { a: [6.2, 3.4], to: [7, 4], p: 'oyna', d: 13 }, ['Bu dedeme. Sakalına takacağım, bıyığı yok çünkü. Var mıydı?']);
is('yagmur-ziplar', 'E', 'yağmur', 'su birikintisinde zıplıyor', null, { a: [-3.6, 1.2], to: [-3.6, 5], run: 1, p: 'cheer', d: 8, olur: 'damla' }, ['Bu birikinti derinmiş! Çizmemin içinde de bir tane oldu!']);
// akşam, ateş başı
is('atese-dal', 'RHTB', 'akşam', 'ateşe dalıp gitmiş', 'ates', { p: 'warm', d: 22 }, ['Şu köz bir eve benziyor. Çöktü. Bir daha bakayım, belki yine yapar.', 'Bugün ne yaptım? Çok iş yaptım. Hangi işti onlar?']);
is('yildiz', 'HTB', 'akşam', 'başını kaldırmış yıldızlara bakıyor', 'ates', { p: 'gokbak', d: 16 }, ['Şu üçü yan yana duran hep vardı, onları bir ben sayıyorum galiba.']);
is('patates-kozle', 'HB', 'akşam', 'közde patates çeviriyor', 'ates', { p: 'karistir', tool: 'sopa', d: 15, olur: 'kivilcim' }, ['Dışı kömür, içi taş. Az daha dursun. Dışı kömür, içi kömür. Geç kaldım.']);
is('yun-or', 'H', 'akşam', 'ateşin ışığında yün örüyor', 'ates', { p: 'dik', tool: 'bez', d: 24 }, ['Kimeydi bu, uzunluğuna bakılırsa ya Bekir\'e ya köprüye.']);
is('ip-coz', 'T', 'akşam', 'ateşin başında ip çözüyor', 'ates', { p: 'dik', tool: 'ag', d: 20 }, ['Bir ucu burada. Öbür ucu da burada. Arası nerede bunun?']);
