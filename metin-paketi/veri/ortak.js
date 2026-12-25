// İki evrenin ortak malzemesi. Satır başına bir öğe.
const L = s => s.trim().split('\n').map(x => x.trim()).filter(Boolean);
exports.L = L;
exports.huy = `sabırsız|sabırlı
ürkek|gözü pek
ağırbaşlı|neşeli
kalın derili|alıngan
tembel|yerinde duramayan
kolay yalan söyleyen|dürüst
alçakgönüllü|gururlu
eli sıkı|cömert
kıskanmayan|kıskanç
uysal|inatçı
dağınık|titiz
katı yürekli|merhametli
ailesine uzak|ailesine düşkün
köküne bağlı|özgürlüğüne düşkün
mala aldırmaz|mal canlısı
el âlemi takmaz|itibarına düşkün
yeniliğe açık|eski usulcü
içi rahat|kuruntulu
karamsar|iyimser
hesapsız|hesapçı
kendini tutan|dürtüsel
çabuk unutan|kinci
ayakları yerde|hayalci
meraksız|meraklı`.split('\n').map(x => x.split('|'));
exports.hal = L(`
yorgun
aç
uykusuz
çakırkeyif
keyfi yerinde
canı sıkkın
aceleci
üşümüş
bir şeye gücenmiş
içi içine sığmıyor
dalgın
başı ağrıyor
utanıyor
bir haber bekliyor
yeni kavga etmiş
yolu kaybetmiş gibi
kendinden memnun
sıcaktan bunalmış
bir şeyi unuttuğunu biliyor, neyi unuttuğunu bilmiyor
sözünü tutamamış
yeni iyileşmiş
gece kötü rüya görmüş
eline para geçmiş
beş parasız
kimseyle konuşmak istemiyor
konuşacak birini arıyor
bugün kendine söz vermiş
özlemiş
kuşkulu
rahatlamış`);
exports.istek = L(`
para istemek ama bir türlü diyememek
haklı çıkmak
affedilmek
yalnız kalmak
yalnız kalmamak
karşısındakini güldürmek
bir sırrı ağzından kaçırmamak
bir sırrı artık söylemek
övülmek
bir işi ona yıkmak
gitmesini engellemek
gitmek için bahane bulmak
gerçeği öğrenmek
gerçeği duymamak
borcunu unutturmak
borcunu hatırlatmak
kendini kanıtlamak
yardım istemek ama güçlü görünmek
karşısındakini denemek
eski bir hatırayı paylaşmak
kötü haberi yumuşatmak
kötü haberi bir an önce söylemek
özür dilemek ama kelimeyi söylememek
özür duymak
bir şeyi ucuza almak
bir şeyi pahalıya satmak
konuyu değiştirmek
konunun peşini bırakmamak
birini korumak
birini şikâyet etmek
akıl danışmak
akıl vermek
kızgınlığını saklamak
kızgınlığını göstermek
hayran olduğunu belli etmemek
ne kadar korktuğunu belli etmemek
bir sözü geri almak
bir söz koparmak
eskisi gibi olmak
işini bitirip yatmak
bir yanlışı düzeltmek
bir yanlışı başkasının üstüne atmak
adını temize çıkarmak
teşekkür etmek, beceremiyor
birinin iyi olduğundan emin olmak
kendi hikâyesini anlatmak
karşısındakinin hikâyesini dinlemek
bir şeyi merak ettiğini belli etmeden sormak
oyunu kazanmak
bir an unutmak
sıcak bir yer
adil bir pay
bir şeyi son kez görmek
karşısındakini vazgeçirmek
karşısındakini yüreklendirmek
bildiğini öğretmek
bilmediğini belli etmeden öğrenmek
barışı bozmamak
susmak
sadece oturmak`);
// konuya nereden girileceği
exports.aci = L(`
ilk kez başına gelen biri anlatıyor
yanlış bildiği bir şey düzeltiliyor, o da kabul ediyor
yanlış bildiği düzeltiliyor ama inat ediyor
yanlış bir bilgi fark edilmeden öbürüne de geçiyor
çocukluğundan bir hatırayla açılıyor
bir pazarlığın içinde geçiyor
biri abartıyor, öbürü bunu biliyor
biri küçümsüyor, öbürü çok önemsiyor
iki kişi aynı olayı farklı hatırlıyor
biri akıl istiyor, aldığı akla uymayacağı belli
biri öğretiyor, öğrenen ondan iyi yapıyor
suçu kimin olduğu konuşuluyor
kimsenin dile getirmediği şey ortada duruyor
biri şaka yapıyor, öbürü ciddiye alıyor
biri ciddi söylüyor, öbürü şaka sanıyor
eski bir borç araya giriyor
ölmüş biri anılıyor
iyi bir haberin içinden kötü bir haber çıkıyor
kötü bir haberin içinden iyi bir şey çıkıyor
biri yalan söylüyor, dinleyen yalanı seviyor
biri doğru söylüyor, kimse inanmıyor
kulak misafiri olan biri lafa karışıyor
elde iş varken, iş durmadan konuşuluyor
beklerken, vakit geçsin diye konuşuluyor
biri yeni bir kelime kullanıyor, öbürü soruyor
bir benzetme uzadıkça uzuyor
biri gururundan ihtiyacını saklıyor, öbürü anlıyor
küçük bir iyilik geri ödeniyor
küçük bir kötülük geri dönüyor
biri fikrini değiştiriyor, sebebini de söylüyor
biri fikrini değiştirdiğini saklıyor
yıllar önce verilmiş bir söz hatırlanıyor
iki usul, iki gelenek karşılaştırılıyor
paranın hesabı yapılıyor
zamanın geçtiği fark ediliyor
biri öbürünün işini hafife alıyor
biri kendi işiyle övünüyor
biri kendi hatasını anlatıyor, güldürüyor
biri kendi hatasını anlatıyor, kimse gülmüyor
bir bahis tutuluyor
bir kural tartışılıyor
biri uyarıyor, uyarısı geç kalmış
biri fazla soru soruyor
biri cevap yerine başka şey anlatıyor
bir eşyanın geçmişi anlatılıyor
bir alışkanlığın sebebi soruluyor
bir yara izi ya da sakatlık konuyu açıyor
birinin memleketi konuyu açıyor
yağmur, soğuk ya da sıcak konuyu açıyor
bir koku ya da tat konuyu açıyor
bir ses duyuluyor, konu oradan açılıyor
biri bir karar arifesinde
karar verilmiş, sonucu konuşuluyor
biri pişman
biri pişman olması gerektiğini biliyor ama değil
biri başkasının ağzından konuşuyor, aslında kendisi
kıskançlık konunun altında yatıyor
hayranlık konunun altında yatıyor
korku konunun altında yatıyor
yoksulluk konunun altında yatıyor
yalnızlık konunun altında yatıyor
iki kişi aynı şeyi istiyor
iki kişi birbirini yanlış anlıyor, sonunda çözülüyor
iki kişi birbirini yanlış anlıyor, hiç çözülmüyor
yaşlı olan gençten öğreniyor
genç olan yaşlıdan öğreniyor
işin püf noktası anlatılıyor
batıl bir inanç işin içine giriyor
bir yabancının gözünden tuhaf görünüyor
herkesin bildiği şeyi biri yeni duyuyor
bir söylenti konuya karışıyor
bir teklif yapılıyor ve geri çevriliyor
bir teklif yapılıyor ve kabul ediliyor
yarım kalmış eski bir konuşma sürüyor
son konuşmaları olabilir, biri bunu biliyor
ilk konuşmaları, birbirlerini tartıyorlar
üçüncü kişi araya girmese iş büyüyecek
üçüncü kişi araya girdiği için iş büyüyor
teselli etmeye çalışan daha beter ediyor
hiçbir şey söylemeyerek teselli ediyor
gündelik bir iş birden anlam kazanıyor
büyük bir mesele gündelik bir işe indirgeniyor
biri susmayı öğrenmiş
biri konuşmayı yeni öğreniyor
gizli bir hayal ağızdan kaçıyor
bir adalet duygusu uyanıyor
kurnazlık yapılıyor ve işe yarıyor
kurnazlık yapılıyor ve ters tepiyor
birinin sabrı taşıyor
biri beklenmedik biçimde nazik
biri beklenmedik biçimde sert
bir teşekkür yerini buluyor
bir özür yerini bulmuyor`);
exports.bicim = L(`
sohbet
bir kişi uzun uzun anlatıyor, öbürleri araya giriyor
pazarlık
tartışma
öğretme, gösterme
dertleşme
dedikodu
şakalaşma
sorgu, sıkıştırma
haber verme
yanlış anlama
itiraf
barışma
vedalaşma
hatıra anlatma
iş bölüşme
nasihat ve karşılığı
övünme ve sönme
kararsızlık
iki kişinin üçüncü kişi hakkında konuşması`);
exports.son = L(`
soru cevapsız kalır
biri kalkıp gider
araya iş girer, konu yarım kalır
gülüşürler
küs ayrılırlar
anlaşırlar, ama tam değil
beklenmedik bir iyilikle biter
kimse bir şey demez
biri başta söylediğinin tersini yapar
konu başka yere kayar
biri konuşmanın aslında ne hakkında olduğunu anlar, söylemez
bir söz verilir
bir şey öğrenilir ve hemen kullanılır
bir şey öğrenilir ama yanlış anlaşılır
biri fikrini korur, öbürü de
en sessiz kişi son sözü söyler
sıradan bir cümleyle biter
küçük bir hareketle biter
kapı çalar ya da biri seslenir
baştaki konuya dönülür, ama artık başka anlam taşır
yarına bırakılır
biri hak verir, sesini alçaltır`);
exports.gorev = [ // [ad, zorunlu etki türü, ağırlık]
  ['biri bir şey öğrenir ya da yanlış öğrenir', 'öğrenir', 26], ['iki kişinin arası değişir', 'ilişki', 24], ['biri bunu unutmayacak', 'hatırlar', 18],
  ['bir haber ya da söylenti el değiştirir', 'haber', 14], ['biri bir şeye niyetlenir ya da karar verir', 'niyet', 10], ['bir söz verilir', 'söz', 5], ['bir sır açılır ya da saklandığı sezilir', 'sır', 3] ];
exports.kivilcim = L(`
çatlak bir testi
ıslak yün kokusu
kopuk bir düğme
yanmış ekmek kabuğu
bir teki kayıp eldiven
paslı bir anahtar
dibi görünen yağ küpü
yamalı bir yorgan
çentikli bir bıçak
soğumuş bir tas çorba
kurutulmuş bir çiçek
tırnağın altındaki toprak
duman kokan bir ceket
gıcırdayan bir basamak
ipi kısa kalan kova
küflü peynir
yeni yontulmuş tahta kokusu
sırtı eğri bir sandalye
bir avuç ceviz
camdaki sinek
dikişi sökük bir çuval
tuz lekeli çizmeler
örümcek ağı
bir kırlangıç yuvası
kırık bir tarak
yarısı yenmiş elma
tütün kesesi
eski bir çan
bir çift çocuk ayakkabısı
sönmek üzere bir mum
ıslık
topal bir köpek
dişlenmiş bir kaşık
kabuk bağlamış diz
ayak sesleri
taşa kazınmış bir harf
bir tutam saç
buğulu cam
yere düşen bir kaşık
ağzı bağlı bir çömlek
rüzgârda çarpan kapı
dolunay
karınca yolu
yeni sağılmış süt
nane
sarımsak kokan eller
kesik bir parmak
kuru öksürük
mavi bir boncuk
fazladan konmuş bir tabak
bir kovadaki yüz yansıması
gölgesi uzayan ağaç
nasır
bir avuç kiraz çekirdeği
eski bir şapka
çamurlu etek ucu
bal mumu
kedinin getirdiği fare
sabun köpüğü
yarım kalmış bir kazak
uzaktaki tek ışık
sıcak taş
kapı eşiğindeki kar
iğne deliği
incir sütü
terazinin eksik ağırlığı
ters giyilmiş bir hırka
ağlayan bir dana
kömürle çizilmiş bir resim
balık pulu
çürük bir diş
pencere kenarındaki yumurta
bir tutam tuz
kırık ayna parçası
yeni biçilmiş ot
paslı çivi
üç kez düğümlenmiş ip
ekşimiş hamur
çocukluktan kalma bir ninni
yanlış ilikli gömlek
küçük bir çakı
isli bir tencere
yaprağa sarılı peynir
ayakkabıya kaçmış taş
eski bir takvim çentiği
kuyunun yankısı
güneşte unutulan yağ
el değmemiş bir armağan
kurumuş mürekkep
kar altında kalmış lahana
çift sarılı yumurta
süpürge sapı
kanat sesi
bir avuç un
ıslak saman
tek kürek
taşınan bir beşik
boynuz tarak
esneyen bir kedi
sırtta taşınan odun
çalınmış bir çan sesi
sıcak küle gömülü patates
tepside kalan son lokma
yağmur sonrası solucanlar
burun çekişi
gözlüksüz okunamayan bir yazı
yere dökülen süt
yeni bir çift çorap
kırık tekerlek
titreyen el
avuç içinde ısınan taş
ters duran merdiven
cam gibi buz
arı vızıltısı
bir tabak zeytin
paslanmış kilit
sararmış bir mektup
çocuğun sorduğu tuhaf bir soru
bir kulaç ip
eski bir şarkının unutulan sözü
sis
yıldız kayması
taze boya
yanık merhemi
eğri çakılmış çivi`);
// Üçlü diziler: aynı kişiler, üç ayrı zaman. Öğrenmenin yolu.
exports.dizi = L(`
sövmenin herkese selam sayılmadığını|görgü
birinin susmasının kabul etmek olmadığını|insan
hangi mantarın yenmediğini|doğa
güvendiği kişinin sözünü tutmadığını|insan
işin acele ettikçe uzadığını|iş
bir aletin nasıl tutulduğunu|iş
özür dilemenin küçülmek olmadığını|kendisi
bağırdığında kimsenin onu dinlemediğini|kendisi
yabancı bilinen birinin aslında kendisine benzediğini|önyargı
herkesin inandığı bir şeyin yanlış olduğunu|inanç
doğru sandığı bir şeyin yanlış çıktığını, ama inkâr ettiğini|inanç
bir hayvana nasıl yaklaşılacağını|doğa
paranın her şeyi çözmediğini|insan
parasızlığın insanı nasıl değiştirdiğini|insan
kendisine yapılan iyiliğin bir bedeli olduğunu|insan
karşılıksız iyiliğin de olabildiğini|insan
yalanın nasıl yakalandığını|insan
şakanın nerede bittiğini|görgü
başkasının yasında ne denmeyeceğini|görgü
sofrada nasıl oturulduğunu|görgü
kapının neden çalındığını|görgü
havanın bozacağını neyden anlayacağını|doğa
yarayı neyle temizleyeceğini|iş
ekmeğin neden kabarmadığını|iş
okumanın ne işe yaradığını|kendisi
harfleri|iş
hesap yapmayı|iş
yüzmeyi|iş
sevdiğini belli etmenin bir yolunu|kendisi
sevilmediğini kabul etmeyi|kendisi
kıskançlığının kendisini küçülttüğünü|kendisi
babasına benzediğini|kendisi
annesinin neden öyle davrandığını|insan
küstüğü kişiyi özlediğini|kendisi
uyarıların neden yapıldığını|tehlike
hileli olduğu belli bir oyunda kazanılmayacağını|tehlike
yalnız yola çıkılmayacağını|tehlike
korktuğu şeyin o kadar da korkunç olmadığını|tehlike
korkmadığı şeyden korkması gerektiğini|tehlike
bir işi bitirmeden övünmemeyi|kendisi
başkasının işinin göründüğünden zor olduğunu|insan
bir usulün sebebini|iş
bir yemeğin nasıl yapıldığını|iş
içkinin derdi yalnızca ertelediğini|kendisi
dinlemenin konuşmaktan zor olduğunu|kendisi
sır tutmanın ağırlığını|insan
bir kelimenin gerçek anlamını|söz
adının nasıl çağrılmasını istediğini söylemeyi|kendisi
hayır demeyi|kendisi
yardım istemeyi|kendisi
çok konuşanın çok bilmediğini|insan
sessiz birinin ne bildiğini|insan
kimin güvenilir olduğunu yavaş yavaş|insan
bir haksızlığa ses çıkarmayı|kendisi
bir haksızlığa ses çıkarmanın bedelini|tehlike
affetmenin unutmak olmadığını|kendisi
her sorunun yumrukla çözülmediğini|görgü
bazı insanların uyarıdan anlamadığını|insan
küçük bir yalanın nasıl büyüdüğünü|insan
çocuğa nasıl davranılacağını|insan
yaşlandığını|kendisi
ustasını geçtiğini|iş
ustasının da yanıldığını|insan
kaybolan şeyin geri gelmeyeceğini|kendisi
yeni bir yere alışmayı|kendisi
memleketinin eskisi gibi olmadığını|kendisi
bir uğursuzluğun uğursuzluk olmadığını|inanç
fırtınayı türkünün çağırmadığını|inanç
bir otun ağrıyı kestiğini|doğa
birinin yüzünden aklından geçeni okumayı|insan
pazarlığın nasıl yapıldığını|iş
kendi emeğine değer biçmeyi|kendisi
kıyaslanmanın ne kadar can yaktığını|insan
sabahın akşamdan akıllı olduğunu|kendisi`).map(x => x.split('|'));
exports.vakit = ['sabah erken', 'öğleden önce', 'öğle', 'ikindi', 'akşam', 'gece', 'gece yarısından sonra'];
exports.mevsim = ['ilkbahar', 'yaz', 'sonbahar', 'kış'];
exports.hava = ['yağmur', 'kar', 'fırtına', 'sis', 'kavuran sıcak', 'ayaz', 'dolunay'];
exports.tepki = L(`
anlamaz, sonradan öğrenir
güler, kendi memleketinde bu selamdır
bir, iki uyarır, üçüncüde ayağa kalkar
uyarmadan vurur
o an susar, aylar sonra karşılığını verir
yüzüne güler, arkasından herkese anlatır
ince bir cevap verir, öbürü geç anlar
üzülür, kimseye göstermez
büyüğe şikâyet eder
özür bekler
aynı dille karşılık verir, sonra ikisi de güler
hayatında ilk kez birinin tepki verdiğini gören küfreden şaşırır`);
// iş ve olayların kıvrımı
exports.kivrim = L(`
her şey yolunda gider, güzelliği de budur
alet kırılır
yarıda biri çağırır
biri yardıma gelir, iş uzar
biri yardıma gelir, iş kısalır
yapan kişinin aklı başka yerde
iş bitince başka bir iş çıkar
beklenmedik bir şey bulunur
bir hayvan işe karışır
hava işi bozar
ilk kez yapan biri yapıyor
son kez yapan biri yapıyor
bahse girilmiş
gizlice yapılıyor
küs iki kişi birlikte yapmak zorunda
malzeme eksik, bir çare bulunur
ustası izliyor
kimse izlemiyor sanıyor, biri izliyor
iş yarım kalır
çok iyi olur, kimse fark etmez
çok iyi olur, herkes fark eder
kötü olur, saklanır
kötü olur, gülünür
küçük bir yaralanma olur
yaparken bir şarkı mırıldanır
yaparken birini hatırlar
yeni bir usul denenir, tutar
yeni bir usul denenir, tutmaz
acele edilir, bedeli ödenir
sırası gelmeyen biri yapar
karşılığında bir şey istenir
karşılıksız yapılır
eski bir alışkanlıkla başka türlü yapılır
iki kişi ayrı usulü savunur
iş başkasına öğretilir
yorgunluktan uyuyakalır
yanlış anlaşılıp başka şey yapılır
geç kalınmıştır
gereğinden erken yapılır
birinin gönlünü almak için yapılır`);
exports.gercek = [['sıradan bir sebebi var', 35], ['biri insanları kandırıyor', 25], ['yanlış anlaşılma', 15], ['doğru, ama abartılmış', 15], ['cidden öyle, sebebi hiç açıklanmaz', 10]];
// adım satırında kullanılabilecek hareketler; her birinin görüntüsü olacak
exports.eylem = L(`yürü koş dur otur kalk eğil uzan yat uyu uyan bak dinle konuş fısılda bağır gül ağla sarıl it vur düş kaç saklan bekle ver al tut bırak taşı koy aç kapat çek yak söndür dök doldur iç ye pişir karıştır kes doğra kaz ek sula topla biç süpür sil yıka as dik onar çak yont say yaz oku çal söyle danset tımarla bağla çöz bin in ara bul göster titre öksür`.replace(/ /g, '\n'));
