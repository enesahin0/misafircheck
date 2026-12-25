const { L } = require('./ortak.js');
const G = (g, o, t) => ({ g, ...o, t: L(t) });
// Adada meslekten çok eldeki iş ve geçmiş önemli: geçmiş | sınıf | cins
exports.rol = L(`
adaya ilk gelen|ilk|*
adada doğup büyümüş|doğma|*
sonradan gelip yerleşmiş|gelen|*
bir kış kalıp gidecek|gelen|*
fırtınada karaya vurmuş|gelen|*
adaya evlenerek gelmiş|gelen|*
eskiden marangoz|usta|*
eskiden gemici|usta|*
eskiden çiftçi|usta|*
eskiden aşçı|usta|*
eskiden asker|usta|*
eskiden öğretmen|usta|*
eskiden terzi|usta|*
eskiden demirci|usta|*
eskiden hekim yardımcısı|usta|*
eskiden tüccar|usta|*
eskiden çoban|usta|*
eskiden balıkçı|usta|*
eskiden müzisyen|usta|*
eskiden hırsız, bunu saklıyor|usta|*
eskiden zengin|usta|*
hiçbir işi tam bilmeyen|usta|*
şehirden kaçmış|gelen|*
birinden kaçmış|gelen|*
bir yakınını yitirip gelmiş|gelen|*
söylemediği bir sebeple gelmiş|gelen|*
adadan bir kez gidip dönmüş|doğma|*
adadan gitmek isteyen|doğma|*
adadan hiç çıkmamış|doğma|*
kayıkla uğrayan satıcı|uğrayan|*
kayıkla uğrayan tanıdık|uğrayan|*
evlenip gitmiş, ziyarete gelmiş|uğrayan|*`).map(x => { const [ad, s, c] = x.split('|'); return { ad, s, c }; });
exports.ahlak = [['iyi yürekli', 30], ['sıradan, herkes gibi', 42], ['çıkarını bilir', 12], ['kötü niyetli', 4], ['kötü görünür, iyidir', 7], ['iyi görünür, değildir', 5]];
exports.yore = [['adalı', 40], ['deniz insanı', 20], ['ovalı', 20], ['şehirli', 20]];
exports.iliski = {
  karma: ['aynı evde yaşıyorlar', 'aynı evde yaşıyorlar', 'komşular', 'komşular', 'biri adaya yeni geldi', 'eski dost', 'eski küsler', 'birlikte gelmişlerdi', 'yıllardır komşular', 'biri öbürüne işi öğretiyor'],
  cift: ['yeni evliler', 'yıllardır karı koca', 'biri öbürüne tutkun, öbürü bilmiyor', 'gizli sevgililer', 'barışmaya çalışan karı koca', 'adanın iki yalnızı, yavaş yavaş yakınlaşıyorlar', 'yaşlı çift'],
  aile: ['baba ile yetişkin oğul', 'anne ile yetişkin kız', 'iki yetişkin kardeş', 'dede ile yetişkin torun', 'nine ile yetişkin torun', 'kayınvalide ile gelin', 'kayınpeder ile damat', 'baba ile yetişkin kız'],
  cocuklu: ['anne ile çocuğu', 'baba ile çocuğu', 'dede ile torunu', 'nine ile torunu', 'abla ile küçük kardeşi', 'çocuk ile komşu yetişkin', 'iki çocuk, yanlarında bir büyük'] };
const HER = ['ev içi', 'ev içi', 'mutfak', 'evin önü', 'bahçe', 'tarla', 'kıyı', 'iskele', 'kuyu başı', 'koruluk', 'değirmenin yanı', 'tepe'];
const EV = ['ev içi', 'ev içi', 'mutfak', 'evin önü'];
exports.konu = [
G('ev kurmak', { yer: ['evin önü', 'ev içi', 'tepe'], c: 1 }, `
evin nereye kurulacağı
kapının hangi yöne bakacağı
ilk gece çatısız uyumak
çatının akması
duvarın eğri olması
pencerenin büyüklüğü
eve bir oda daha eklemek
evin gıcırdayan yeri
eşiğe konan ilk taş
evin bir adı olsun mu
ocak ilk yakıldığında dumanın içeri dolması
kendi yatağını yapmak
hangi odanın kimin olacağı
evi yapanın kendini evin sahibi sanması
eski evi sökmek
ev bitince içinde tuhaf hissetmek`),
G('yeni yapılan şeyler', { yer: ['evin önü', 'bahçe', 'kıyı', 'tepe', 'iskele'], c: 1 }, `
dün burada olmayan bir çit
yeni dikilen ağacın yeri
bankın yönünü beğenmemek
yeni köprüyü kullanmaya çekinmek
fenerin ışığının pencereye vurması
kuyunun yanlış yerde olması
patikanın dolaşması
heykelin neye benzediği
yeni şeyi çok sevip herkese göstermek
yeni şeyi istemeyip yerini değiştirmek
yeni şeyi söküp odun yapmak
eski köşeyi özlemek
yeni şeye alışmak
iskelenin uzatılması
salıncağın kime yapıldığı
kümesin eve yakınlığı`),
G('yemek ve sofra', { yer: ['mutfak', 'ev içi', 'evin önü'], c: 1 }, `
her gün balık yemekten bıkmak
son un çuvalı
ilk ekmeğin taş gibi olması
kimin pişireceği
annesinin yemeğine benzetememek
sofrada bir kişinin eksik olması
tuz bitmesi
komşudan ödünç istenen şey
çok pişirip dağıtmak
yemeği yakmak
bir tarifin tartışılması
yeni bir ot denemek
tatlı bir şey özlemek
yemekte konuşulmayan konu
misafire son lokmayı vermek`),
G('ev işleri', { yer: EV, c: 1 }, `
bulaşığın kimin sırası olduğu
çamaşırın rüzgârda uçması
süpürgenin kaybolması
soba külü
yamanmış pantolon
kimsenin yapmak istemediği iş
yer değiştiren eşya
söz verilip yapılmayan iş
evin temizlik günü
odunun ıslak olması
dikiş dikmeyi öğrenmek
unutulan su kabı
evdeki fare`),
G('tarla ve bahçe', { yer: ['tarla', 'bahçe'], c: 1 }, `
toprağın taşlı olması
ilk filiz
ne ekileceği üstüne tartışma
yağmuru beklemek
kuşların tohumu yemesi
en büyük kabak
hasadın az çıkması
hasadın çok çıkması
ağacın ilk meyvesi
yabani ot
solucan
toprağı dinlendirmek
çiçek ekmenin boşuna olup olmadığı
fidanı kırmak ve söyleyememek`),
G('deniz ve balık', { yer: ['kıyı', 'iskele'], c: 1 }, `
kaçan büyük balık
ağın yırtılması
denizin rengi
karaya vuran bir şey
kayığın sızdırması
yüzme öğrenmek
dalganın sesiyle uyumak
kayıkla fazla açılmak
gelgit
balığa hiç çıkmayan biri
denizi sevmemek
şişe içinde kâğıt
martılar
taş sektirmek`),
G('hayvanlar', { yer: ['bahçe', 'evin önü', 'kıyı'], c: 1 }, `
tavukların kaçması
keçinin çamaşırı yemesi
kedinin kimin olduğu
köpeğin birini seçmesi
yumurta saymak
hayvana ad vermek
ad verilen hayvanın kesilip kesilmeyeceği
hasta hayvan
arılar
hayvanın ölümü
yeni doğan kuzu
kuş yuvası
horozun ötme saati`),
G('hava ve mevsim', { yer: HER, c: 1 }, `
fırtına hazırlığı
fırtınadan sonra zararı saymak
ilk kar
adanın kışı
baharın geldiğini neyden anladıkları
sıcakta iş yapmamak
sis varken gelen ses
odunun yetip yetmeyeceği
gökkuşağı
rüzgârın yönü
iki kış önceki soğuk
yıldızlı gece`),
G('yalnızlık ve özlem', { yer: HER, ton: ['sıcak', 'acı', 'gündelik'] }, `
geride bırakılanlar
memleketteki sokak
gelmeyen kayık
konuşacak kimse olmaması
kalabalıkta bile yalnız kalmak
birinin yokluğunda evin sesi
eski adresine mektup yazmak
adaya neden geldiğini anlatmak
dönmek isteyip istemediği
burasının ev olduğunu fark etmek
ölmüş birinin türküsü
kimsenin sormadığı soru`),
G('evlilik ve sevda', { yer: ['ev içi', 'kıyı', 'bahçe', 'iskele', 'tepe'], kadro: 'cift' }, `
beğendiğini söyleyememek
söylemeden yapılan bir iş
küçük bir hediye
unutulan özel gün
kıskançlık
aynı kavgayı onuncu kez etmek
kavgadan sonra ilk söz
evlilik teklifi
birlikte yaşlanmak
aldatma şüphesi
aldattığını itiraf etmek
ayrı uyumaya başlamak
ilk tanıştıkları gün
birinin adadan gitmek istemesi
birbirinin huyuna alışmak
çocuk isteyip istememek
eskisi gibi olmamak
sessiz bir akşam
birinin horlaması`),
G('aile', { yer: EV, kadro: 'aile' }, `
babaya benzemek
annenin fazla karışması
kardeşin kayrılması
evden ayrılıp kendi evini kurmak istemek
adadan gitmek isteyen evlat
yaşlı babanın işi bırakmaması
gelinin usulü ile kaynananın usulü
miras kalan alet
anlatılmamış bir aile sırrı
barışmayan iki kardeş
torunun kime benzediği
babanın gençliği
annenin hastalığı
yıllarca söylenmemiş bir teşekkür`),
G('çocuklarla', { yer: HER, kadro: 'cocuklu', c: 1, cocukSart: 1, ton: ['sıcak', 'gündelik', 'komik'] }, `
çocuğun bitmeyen soruları
ilk adımlar, ilk sözler
kaybolan oyuncak
uykuya direnmek
masal istemek
denizin ötesinde ne olduğu
küçük bir yalan
kırılan testi
ilk kez tek başına bir iş yapmak
karanlıktan korkmak
kardeş kıskançlığı
hayvanlara ad takmak
çamurda oynamak
harf öğrenmek
ilk balık
büyüyünce ne olacağı
yaptığı resmi göstermek
ağaca tırmanmak
dişinin düşmesi
sofrada yaramazlık
büyüğün sırrını ağzından kaçırmak
kendi yaptığı eğri büğrü şey`),
G('komşuluk', { yer: ['evin önü', 'bahçe', 'kuyu başı', 'iskele'], c: 1 }, `
ödünç alınıp geri gelmeyen alet
sınırın nereden geçtiği
gürültü
iyilik yarışı
komşunun usulünü beğenmemek
üç gün selam vermemek
barışmak için bahane
kuyu sırası
komşunun evine habersiz girmek
hasta komşuya çorba
yeni gelen komşu
giden komşunun boş evi
komşunun her şeyi görmesi`),
G('kavga ve kırgınlık', { yer: HER, ton: ['gündelik', 'komik', 'acı', 'karanlık'], sert: 1 }, `
küçük bir şeyden çıkan büyük kavga
verilen sözün tutulmaması
arkadan konuşulduğunu öğrenmek
hakkının yendiğini düşünmek
emanete zarar vermek
yüzüne vurulan geçmiş
ağızdan kaçan ağır söz
sürekli küçümsenmek
bağırmadan edilen kavga
kavgada taraf tutmak zorunda kalmak
özür beklemek
küs yatmak
vurmanın eşiğinden dönmek`),
G('suç ve sırlar', { yer: HER, ton: ['karanlık', 'acı', 'gündelik', 'komik'] }, `
eksilen erzak
kimin yaptığı bilinen ama söylenmeyen hırsızlık
gece kıyıya çıkan kayık
geçmişini saklayan yeni gelen
gömülü bir şey bulmak
yanlış kişiyi suçlamak
bir ölümün kaza olup olmadığı
adadan kovulma lafı
eski bir suçu itiraf etmek
sırrı bilen kişinin susması için istediği şey
bulunan kesenin sahibi`),
G('hastalık, yaşlılık, ölüm', { yer: ['ev içi', 'bahçe', 'tepe', 'kıyı'], ton: ['acı', 'sıcak', 'gündelik'] }, `
ateşi düşmeyen hasta
hekim olmayan yerde yara
eli ayağı eskisi gibi tutmamak
unutmaya başlamak
mezarın yeri
ilk ölümden sonra adanın değişmesi
ölenin sandalyesi
vasiyet
doğum gecesi
iyileşmek ve şaşırmak
kendi ölümünü sakin sakin konuşmak
yas tutan birini yemeğe oturtmak`),
G('iş ve zanaat', { yer: HER, c: 1 }, `
baltanın sapı
bir işi iki kişinin iki türlü yapması
elinden iş gelmemek
öğretmenin sabrı
değirmen taşını döndürmek
yapılan işin beğenilmemesi
yarım kalan iş
tamir mi, yeniden mi
aleti kendi eliyle yapmak
işi bölüşmek
birinin her işe karışması
ilk kez usta denmesi`),
G('dışarısı', { yer: ['iskele', 'kıyı', 'ev içi'], c: 1 }, `
gelen kayığın getirdikleri
satıcıyla pazarlık
dış dünyadan bir haber
adaya yerleşmek isteyen biri
karaya bir günlüğüne gitmek
şehrin gürültüsünü anlatmak
gelen misafirin adayı küçük bulması
gelen misafirin adaya hayran kalması
mektup
evlenip gidenin ziyareti
vedalaşma`),
G('adanın büyümesi', { yer: ['tepe', 'evin önü', 'ev içi', 'iskele'], c: 1 }, `
ada küçük mü, yeter mi
ikinci evin yapılması
kalabalıklaşmaktan hoşlanmamak
ilk çocuğun doğması
kural koymak gerekip gerekmediği
kararı kimin vereceği
ortak ambar
ilk gelenle son gelen arasındaki fark
adaya isim vermek
bir âdetin nasıl başladığı
üç yıl önce buranın boş olması
çocukların burayı bizden farklı bilmesi`),
G('keyif ve oyun', { yer: ['evin önü', 'kıyı', 'ev içi', 'tepe'], c: 1 }, `
sazın sesi
uydurma bir türkü
taş oyunu
kim daha uzağa atar
kimsenin gülmediği şaka
herkesin güldüğü düşme
gün batımını izlemek
kutlama
dans etmek
yalan söyleme yarışması
ateş başında hikâye
hiçbir şey yapmadan oturmak`),
G('hayaller ve düşünceler', { yer: HER, c: 1, ton: ['sıcak', 'gündelik', 'komik', 'acı'] }, `
bir gün yapmak istediği şey
başka bir hayat
adada unutulmak
arkasında ne bırakacağı
tuhaf bir rüya
yıldızların ne olduğu
şans
mutlu olup olmadığını düşünmek
aynı günlerin birbirine benzemesi
değiştiğini fark etmek`)];
exports.is = [
['ev halkından biri', 'mutfak', `ekmek yoğurmak
çorba kaynatmak
balık temizlemek
su kaynatmak
sofra kurmak
bulaşık yıkamak
reçel yapmak
erzak saymak
soğan doğramak
peynir yapmak
ocak yakmak
kurutulmuş ot dizmek
kahvaltı hazırlamak
gece yarısı bir şey atıştırmak`],
['ev halkından biri', 'ev içi', `yatak toplamak
yer süpürmek
yama yapmak
pencere açmak
mum yakmak
sandık karıştırmak
kitap okumak
çorap örmek
masayı onarmak
damlayan çatının altına kap koymak
ocak başında ısınmak
uyuklamak
mektup yazmak
bir eşyanın yerini değiştirmek
ayna karşısında saç taramak
duvara bir şey asmak`],
['adadan biri', 'bahçe', `ot yolmak
sulamak
fide dikmek
domates toplamak
tavuk yemlemek
yumurta toplamak
çamaşır asmak
çit onarmak
yaprak süpürmek
ağaç budamak
meyve toplamak
kümesi kapatmak
çiçek dikmek
gölgede uyumak
keçi sağmak`],
['adadan biri', 'tarla', `toprak sürmek
taş ayıklamak
tohum ekmek
korkuluk dikmek
ekin biçmek
demet bağlamak
harman savurmak
su kanalı açmak
gübre taşımak
çuval taşımak`],
['adadan biri', 'kıyı', `olta atmak
ağ onarmak
midye toplamak
yüzmek
kayığı çekmek
kayığı katranlamak
kıyıya vuran tahtayı toplamak
taş sektirmek
ayaklarını suya sokmak
balık kurutmak
kabuk toplamak
denizi izlemek
iskeleyi onarmak`],
['adadan biri', 'koruluk', `odun kesmek
odun taşımak
mantar toplamak
böğürtlen toplamak
kuş dinlemek
ağaç kabuğu soymak
yaş dal seçmek
patika açmak
fidan sökmek
dinlenmek için kütüğe oturmak`],
['adadan biri', 'değirmenin yanı', `buğday öğütmek
değirmen kanadını onarmak
un elemek
rüzgârı beklemek
çuval dikmek
taşı bilemek`],
['adadan biri', 'evin önü', `kuyudan su çekmek
balta bilemek
tahta rendelemek
kapı menteşesini yağlamak
çatıya çıkmak
kar kürümek
bankta oturmak
sandalye yapmak
merdiven basamağını değiştirmek
köpeğe kemik vermek
saz çalmak
komşuyu çağırmak
fenere yağ koymak
gelen kayığa bakmak
duvarı badanalamak`],
['çocuk', 'evin önü', `taştan kule yapmak
kedi kovalamak
kuyuya taş atıp dinlemek
çamurdan ekmek yapmak
ip atlamak
büyüklerin işine yardım etmeye çalışmak
kelebek kovalamak
kardeşine masal anlatmak
kabuklarını saymak
çubukla yere resim çizmek`]].map(([kim, yer, t]) => ({ kim, yer, t: L(t) }));
exports.olay = L(`
fırtına çatıyı götürür
adaya biri yüzerek gelir
kayık batar, içindeki kurtulur
ilk hasat
hasadın yarısı çürür
evde küçük bir yangın
bir doğum
bir ölüm
bir evlilik
bir ayrılık
biri adadan gizlice gider
giden biri yıllar sonra döner
kuyu kurur
kuyudan bir şey çıkar
kıyıya vuran sandık
kıyıya vuran biri
erzak çalınır
hırsızın kim olduğu anlaşılır
iki komşu sınır yüzünden küser
küsler bir felakette barışır
birinin geçmişi ortaya çıkar
bir satıcı tuhaf bir eşya getirir
kış uzar, odun biter
adada bir hastalık
bir çocuk kaybolur ve sağ salim bulunur
keçi ambarı açar
bir ağaç devrilir
yeni bir âdet doğar
bir âdet bırakılır
büyük bir kutlama
bir şaka fazla ileri gider
kavga elden çıkar
biri birini yaralar
biri suçunu itiraf eder
birine iftira atılır
eski bir mektup bulunur
yeni bir ev yapılır
eski bir ev sökülür
bir oda daha eklenir
yeni yapılan bir şey kimseye beğendirilemez
yeni yapılan bir şey herkesin buluşma yeri olur
biri her gün aynı yere gitmeye başlar
bir sır üç kişiye yayılır
bir hayvan sahibini seçer
deniz donar gibi olur, kimse gelemez
yabancı bir gemi açıkta demirler
geminin insanları kıyıya çıkar
kıyıda gömülü eski bir şey bulunur
bir yaşlı işini gence bırakır
bir genç adadan gitmek ister
adaya dönen torun
unutulan bir doğum günü
gökte görülen tuhaf bir şey
rüyası çıkan biri
bir hafta süren sis
iki kişi aynı kişiyi sever
bir evlilik teklifi geri çevrilir
aldatma ortaya çıkar
kimsenin beklemediği bir bağışlama
bir alet kırılır, iş durur
herkesin birlikte yaptığı büyük iş
bir yalan bütün adayı yönetir
adaya ad konur
kuşlar gelir, ekini basar
balık bolluğu
balık çıkmayan ay
bir çocuk ilk kez okur
eski düşman adaya gelir
adanın en yaşlısı bir hikâye bırakır
bir gece herkes uyanık kalır`);
exports.kivilcim = L(`
değirmenin gıcırtısı
ıslak kum
martı tüyü
kayığın dibindeki su
tuzlu ip
karaya vurmuş tahta
kabuklu bir balık
iskelenin eksik tahtası
fener camındaki is
keçi çıngırağı
tepenin rüzgârı
uzakta bir yelken
denizin köpüğü
kurumaya asılmış balık
kovadaki yengeç
toprak kokan patates
ilk evin kapı tokmağı
bahçe çitindeki boşluk`);
