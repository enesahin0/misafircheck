const { L } = require('./ortak.js');
const G = (g, o, t) => ({ g, ...o, t: L(t) });
// rol | sınıf | K, E ya da * (ikisi de)
exports.rol = L(`
hancı|han|*
aşçı|han|*
aşçı yamağı|han|*
garson|han|*
garson|han|*
temizlikçi|han|*
seyis|han|*
ozan|han|*
eğlence kızı|han|K
her akşam aynı sandalyede oturan yaşlı içkici|han|*
çiftçi|toprak|*
ırgat|toprak|*
çoban|toprak|*
bağcı|toprak|*
değirmenci|toprak|*
sütçü|toprak|K
yumurtacı|toprak|*
bahçıvan|toprak|*
arıcı|toprak|*
toprak ağası|toprak|*
topraksız köylü|toprak|*
muhtar|toprak|*
demirci|zanaat|*
nalbant|zanaat|*
marangoz|zanaat|*
taş ustası|zanaat|*
çömlekçi|zanaat|*
dokumacı|zanaat|*
terzi|zanaat|*
kunduracı|zanaat|*
derici|zanaat|*
fıçıcı|zanaat|*
mum ustası|zanaat|*
fırıncı|zanaat|*
kasap|zanaat|*
boyacı|zanaat|*
kuyumcu|zanaat|*
camcı|zanaat|*
saz ustası|zanaat|*
araba ustası|zanaat|*
çilingir|zanaat|*
çırak|zanaat|*
kalfa|zanaat|*
oduncu|orman|*
kömürcü|orman|*
avcı|orman|*
kürk tuzakçısı|orman|*
ormanda tek başına yaşayan|orman|*
ot toplayan|orman|*
madenci|maden|*
maden ustabaşısı|maden|*
madenci eşi|maden|K
taş ocağı işçisi|maden|*
balıkçı|deniz|*
gemici|deniz|*
emekli kaptan|deniz|*
gemi marangozu|deniz|*
fener bekçisi|deniz|*
tuzcu|deniz|*
tüccar|yol|*
çerçi|yol|*
kervancı|yol|*
arabacı|yol|*
haberci|yol|*
postacı|yol|*
kiralık koruma|yol|*
at tüccarı|yol|*
kumaş tüccarı|yol|*
baharatçı|yol|*
gezgin berber|yol|*
cambaz|sahne|*
gezgin tiyatrocu|sahne|*
kukla oynatıcısı|sahne|*
falcı|sahne|*
masalcı|sahne|*
ayı oynatmaktan vazgeçmiş gezgin|sahne|*
dansçı|sahne|*
şair|sahne|*
asker|asker|*
yaşlı asker|asker|*
asker kaçağı|asker|*
sakat dönmüş asker|asker|*
yüzbaşı|asker|*
sınır nöbetçisi|asker|*
paralı asker|asker|*
okçu|asker|*
asker yazıcısı|asker|*
düşmüş şövalye|asker|*
ordu aşçısı|asker|*
hekim|bilgi|*
gezgin şifacı|bilgi|*
ebe|bilgi|K
kâtip|bilgi|*
öğretmen|bilgi|*
öğrenci|bilgi|*
harita çizen|bilgi|*
kitapçı|bilgi|*
yıldızlara bakan|bilgi|*
arzuhalci|bilgi|*
her şeyi bildiğini sanan|bilgi|*
ocak bekçisi|inanç|*
yeminini bozmuş ocak bekçisi|inanç|*
ocak yolcusu|inanç|*
yas tutan|inanç|*
mezarcı|inanç|*
adak adamış biri|inanç|*
vergi memuru|devlet|*
yargıç|devlet|*
gardiyan|devlet|*
mahkûm|devlet|*
saray hizmetkârı|devlet|*
elçi|devlet|*
kol gezen muhafız|devlet|*
köprü bekçisi|devlet|*
sınır memuru|devlet|*
cellat|devlet|*
casus|devlet|*
soylu|soylu|*
soylunun küçük evladı|soylu|*
çökmüş zengin|soylu|*
kâhya|soylu|*
oda hizmetçisi|soylu|*
soylunun koruması|soylu|*
kılık değiştirmiş önemli biri|soylu|*
hırsız|karanlık|*
yankesici|karanlık|*
dolandırıcı|karanlık|*
zarcı|karanlık|*
eşkıya|karanlık|*
kaçakçı|karanlık|*
tefeci|karanlık|*
at hırsızı|karanlık|*
sahte hekim|karanlık|*
sahte ocak yolcusu|karanlık|*
tetikçi|karanlık|*
hapisten yeni çıkmış|karanlık|*
eski eşkıya, artık değil|karanlık|*
dilenci|kıyı|*
sahte dilenci|kıyı|*
evsiz|kıyı|*
göçmen|kıyı|*
yangında her şeyini yitirmiş|kıyı|*
dul|kıyı|*
kardeşini arayan|kıyı|*
evden kaçmış genç yetişkin|kıyı|*
hayatını anlatmayan yabancı|kıyı|*
çamaşırcı|kıyı|K
çöpçü, eskici|kıyı|*
sağır ya da dilsiz biri|kıyı|*
kör biri|kıyı|*
yeni evli|aile|*
nişanlı|aile|*
çocuklu yolcu|aile|*
torununu görmeye giden|aile|*
hamile yolcu|aile|K
gelin adayı aramaya çıkmış anne|aile|K
kızını evlendirmeye götüren baba|aile|E
ikizlerden biri|aile|*
ömrünün son yolculuğuna çıkmış|aile|*`).map(x => { const [ad, s, c] = x.split('|'); return { ad, s, c }; });
exports.ahlak = [['iyi yürekli', 24], ['sıradan, herkes gibi', 34], ['çıkarını bilir', 16], ['kötü niyetli', 9], ['kötü görünür, iyidir', 9], ['iyi görünür, değildir', 8]];
exports.yore = [['Taçkale', 14], ['Kırkgemi', 14], ['dağlı', 10], ['Sağır Orman', 9], ['Tozlu', 9], ['Eğridere', 14], ['Körocak', 9], ['Kurtgeçit', 8], ['yol insanı', 9], ['Öteyaka', 4]];
exports.iliski = {
  karma: ['ilk kez karşılaşıyorlar', 'ilk kez karşılaşıyorlar', 'ilk kez karşılaşıyorlar', 'handa tanıştılar', 'eski dost', 'yol arkadaşı', 'biri öbürünün müşterisi', 'aynı işi yapan iki rakip', 'biri öbürüne borçlu', 'eski düşman', 'uzak akraba', 'komşu köylerden', 'yıllar sonra karşılaşıyorlar', 'biri öbürünü tanıdı, belli etmiyor'],
  calisan: ['yıllardır aynı handa çalışıyorlar', 'biri yeni başladı', 'iyi geçinirler', 'bugün araları limoni', 'biri öbürüne işi öğretiyor', 'kardeş gibiler', 'birbirlerine güvenmiyorlar'],
  cift: ['yeni evliler', 'yirmi yıllık karı koca', 'gizli sevgililer', 'eski sevgililer', 'nişanlılar', 'biri öbürüne tutkun, öbürü bilmiyor', 'ayrılmak üzere olan karı koca', 'yaşlı çift'],
  aile: ['baba ile yetişkin oğul', 'anne ile yetişkin kız', 'iki kardeş', 'dede ile yetişkin torun', 'kayınvalide ile gelin', 'amca ile yeğen', 'üvey kardeşler', 'baba ile yetişkin kız'],
  cocuklu: ['anne ile çocuğu', 'baba ile çocuğu', 'dede ile torunu', 'nine ile torunu', 'yolcu çocuk ile han çalışanı', 'çırak çocuk ile ustası', 'kardeşler, biri çocuk', 'çocuk ile tanımadığı bir yolcu'] };
const S = ['salon'], M = ['mutfak', 'kiler'], A = ['ahır'], B = ['bahçe', 'kuyu başı'], O = ['oda', 'üst kat koridoru'], K = ['kapı önü'], H = ['hamam'], HER = ['salon', 'salon', 'salon', 'salon', 'mutfak', 'bahçe', 'ahır', 'kapı önü', 'oda'];
exports.konu = [
G('yemek', { yer: ['salon', 'salon', 'mutfak'], c: 1 }, `
çorbanın tuzu
herkesin annesinin yaptığı ama kimsenin tutturamadığı yemek
son kalan et parçası
hiç yemediği bir yemeği ilk kez tatmak
ekmeğin bayat mı taze mi olduğu
yolda ne yenir, neyle doyulur
bir tabağı geri göndermek
aç gelip aç olduğunu saklamak
yemeğe başlamadan önce yapılan âdet
mantarlı yemeğe güvenmemek
sofraya fazladan tabak koymak
kendine bir yemeği yasaklamış biri
kıtlık zamanı ne yediklerini anlatmak
hangi memleketin peyniri daha iyi
çok yiyen birinin herkesi şaşırtması`),
G('içki ve kahve', { yer: S, kucuk: 0 }, `
şarabın sulandırılıp sulandırılmadığı
içince değişen biri
içkiyi bırakmaya çalışan biri
bira köpüğü üstüne ciddi bir tartışma
kahvenin yeni bir şey olması, alışamamak
çayı kaç şekerle, neyle içtikleri
ilk sarhoşluğu anlatmak
kadeh kaldırırken kimin adını anmak
bir fıçının dibini görmek
içki borcu
ayıkken söyleyemediğini içince söylemek
tek başına içenin masasına oturmak`),
G('oda ve uyku', { yer: ['oda', 'üst kat koridoru', 'salon'], c: 1 }, `
oda kalmamış, ne yapılacak
horlayan oda arkadaşı
yastığın altında bulunan şey
gece duyulan bir ses
oda fiyatı pazarlığı
aynı odayı paylaşmak zorunda kalan iki yabancı
hep aynı odayı isteyen müşteri
kapalı duran, kimseye verilmeyen oda
rüya anlatmak
uyuyamayan birinin gece yarısı aşağı inmesi
battaniye yetmemesi
penceresi yola bakan oda ile bahçeye bakan oda
sabah uyandırılmayı istemek`),
G('yol', { yer: ['salon', 'kapı önü', 'ahır'], c: 1 }, `
hangi yol daha güvenli
çamura saplanan araba
yolda kaybolmak
yıkılan köprü yüzünden uzayan yol
kaç gündür yolda oldukları
yol arkadaşının birden ortadan kaybolması
yolda rastlanan tuhaf bir şey
yanlış levha
nereye gittiğini söylemek istemeyen yolcu
yolda ölen biri ve ona kazılan mezar
ayakları su toplamış yaya
gece mi yola çıkmalı, sabah mı
ilk kez köyünden çıkan biri
her yıl aynı yolu yapan biri
varılacak yerin artık orada olmaması
dönüş yolunun daha uzun gelmesi`),
G('hayvanlar', { yer: ['ahır', 'ahır', 'bahçe', 'kapı önü'], c: 1 }, `
topallayan at
sahibini kaybetmiş köpek
at satın alırken nereye bakılır
hanın kedisi
inatçı katır
atını satmak zorunda kalan biri
bir hayvanın yasını tutmak
kurt sesi
tavuğun yumurtlamaması
hayvanın insandan önce sezmesi
yaşlı atı kesmek mi, bakmak mı
nal düşmesi
huysuz atın yalnız bir kişiye sakin durması
kuşun içeri girmesi
sürüden bir koyunun eksik çıkması`),
G('para ve borç', { yer: S }, `
veresiye istemek
hesabı kimin ödeyeceği
eksik para üstü
sahte para
borcunu yıllar sonra ödemeye gelen biri
faizle borç almanın sonu
kesesini çaldıran biri
bir eşyayı rehin bırakmak
fiyatların yükselmesi
küçük bir servet bulmak
miras kavgası
bahşişin az ya da çok olması
parasını nerede sakladığını ağzından kaçırmak
emeğinin karşılığını alamayan işçi
zenginken yoksullaşmak
herkese yemek ısmarlayan yabancı`),
G('iş ve zanaat', { yer: ['salon', 'salon', 'kapı önü'], c: 1 }, `
işin en zor kısmı
usta ile çırak arasındaki kırgınlık
baba mesleğini istememek
yaptığı işin kimse tarafından görülmemesi
kendi yaptığı bir eşyaya yıllar sonra rastlamak
kötü iş yapan rakibin daha çok kazanması
işten kalma bir sakatlık
meslek sırrını sormak
kadın diye, genç diye, yabancı diye iş verilmemesi
son işini yapıp bırakmak
bir işi reddetmek
yanlış ölçü
işinin kokusunun üstüne sinmesi
eli titremeye başlayan usta
gece rüyasında bile çalışmak
siparişin sahibi gelmemesi`),
G('toprak ve hasat', { yer: ['salon', 'salon', 'kapı önü', 'bahçe'], rolS: ['toprak'], c: 1 }, `
yağmur yağmaması
tarlayı ağaya kaptırmak
hasatta yardımlaşma
tohumluk buğdayı yemek zorunda kalmak
sınır taşının yerinin değişmesi
çekirge, dolu, don
toprağı bırakıp gitmek
yeni bir tohum denemek
öküzün ölmesi
tarlada bulunan eski bir şey
ağacın kimin olduğu
verginin hasattan çok olması
şehirlinin köyü, köylünün şehri anlamaması
su sırası kavgası`),
G('orman', { yer: S, rolS: ['orman'], c: 1 }, `
ormanda kaybolmak ve ormanın kuralları
avda vurulan hayvana üzülmek
yaralı bir hayvanı iyileştirmek
ormanda yaşayan birinden söz etmek
ağacın hangi yönünde yosun olur
zehirli bitkiler
kesilmemesi gereken ağaç
geceyi ormanda geçirmek
tuzağa yanlış hayvanın düşmesi
ormanın sessizliği
kömür ocağının başında aylarca yalnız kalmak
ormanda insan izi bulmak`),
G('maden', { yer: S, rolS: ['maden'] }, `
göçükten sağ çıkmak
göçükte kalan arkadaş
madenin havası, öksürük
karanlıkta zamanı anlamak
yevmiyenin kesilmesi
işi bırakıp yürüyen madenciler
yer altında duyulan sesler
oğlunun madene inmesini istememek
ilk inişi anlatmak
küçük bir altın damarı söylentisi`),
G('deniz', { yer: S, rolS: ['deniz'], c: 1 }, `
denizi hiç görmemiş birine denizi anlatmak
fırtınada atılan yük
batan gemi
uzak ülkelerin âdetleri
kıyıda bekleyenler
balığın kokusu
karada uyuyamamak
gemide yapılan hırsızlığın cezası
harita ve yıldızla yön bulmak
denizde ölene ne yapılır
bir limanda bırakılan sevgili
yüzme bilmeyen gemici`),
G('asker ve savaş', { yer: ['salon', 'salon', 'ahır', 'kapı önü'], rolS: ['asker'], ton: ['gündelik', 'komik', 'acı', 'karanlık', 'sıcak'] }, `
eve dönmek ve kimsenin onu tanımaması
savaşı anlatmak istememek
savaşı fazla anlatmak
düşman askeriyle paylaşılan bir an
asker yazılmak
kaçmak mı, kalmak mı
ölen arkadaşın eşyasını ailesine götürmek
emre uymamak
nöbette uyumak
savaştan zengin olanlar
ordunun köyden geçmesi
kolunu, bacağını yitirmiş birinin şakaları
komutanın hatası
savaşın neden çıktığını kimsenin bilmemesi
askerden mektup gelmemesi
barıştan sonra işsiz kalan asker
aynı cephede karşı karşıya durmuş iki kişinin bir masada buluşması`),
G('saray ve yönetim', { yer: S }, `
kralı hiç görmemiş insanların kralı tarif etmesi
yeni bir ferman
vergiyi kimin ödediği, kimin ödemediği
sarayda çalışmanın nasıl bir şey olduğu
rüşvet
adil bir yargıç
haksız bir hüküm
isyan lafı edenin susturulması
soylunun köylüyle aynı masaya oturması
krala yazılan dilekçe
eski kral mı iyiydi, yenisi mi
tahta kimin oturacağı üstüne iddia
kapıdaki muhafızın düşündükleri
bir memurun utandığı görevi
saraydan kovulmak`),
G('suç', { yer: S, ton: ['gündelik', 'komik', 'karanlık', 'acı'] }, `
masada eksilen kese
hırsızın neden çaldığını anlatması
çalıntı malı satmaya çalışmak
eski suç ortağıyla karşılaşmak
aranan birine benzetilmek
aranan birini tanımak
eşkıyaya haraç vermek
eşkıya hakkında anlatılan iyi bir hikâye
dolandırıldığını anlamak
dolandırıcının dolandırılması
hileli zar
idam seyretmiş birinin suskunluğu
hapiste geçen yıllar
suçu başkasının üstlenmesi
bir cinayetin kimin işi olduğu
namuslu yaşamaya çalışan eski suçlu
kaçak mal taşımak
kötü bir teklifi geri çevirmek`),
G('kavga ve gerginlik', { yer: ['salon', 'salon', 'kapı önü', 'ahır'], sert: 1, ton: ['gündelik', 'komik', 'karanlık', 'acı'] }, `
yer kapma
yan bakma
dökülen içki
memleketine laf edilmesi
annesine, babasına laf edilmesi
türkünün yarıda kesilmesi
oyunda hile suçlaması
sıra bekletilmek
eski bir hesabın açılması
sarhoşun sataşması
birinin sırtına vurulan şaka
bıçağın masaya konması
iki kişiyi ayırmaya çalışmak
kavgadan sonra kırılanları toplamak
dayak yiyenin ertesi sabahı
kavga etmemeyi seçmek
sövgünün dozu
özür beklemek`),
G('gönül işleri', { yer: ['salon', 'bahçe', 'kapı önü', 'ahır'], kadro: 'cift', kucuk: 0 }, `
ilk görüşte beğenmek
beğendiğini söyleyememek
beğendiğini yanlış kişiye söylemek
istenmediğini anlamak
yolcuya gönül vermek
bekleyen bir nişanlı
başkasıyla evlenmek zorunda kalmak
eski sevgiliyi yeni eşiyle görmek
aldatıldığını öğrenmek
aldattığını saklamak
birlikte kaçma planı
kavgadan sonra ilk konuşma
evlilik teklifi
evliliğin yirminci yılında hâlâ öğrenilen bir huy
sevdiğini uğurlamak
aynı kişiyi seven iki arkadaş
sevgisini iş yaparak gösteren biri
yaşlılıkta gelen sevda
söylenen küçük bir yalanın büyümesi`),
G('eğlence kızları ve masaları', { yer: S, kadro: 'eglence', kucuk: 0 }, `
masada yalnızca konuşmak isteyen müşteri
sohbetin de bir bedeli olduğu
haddini aşan müşterinin yerine oturtulması
dans etmeyi öğretmek
biriktirilen para ve ne için biriktirildiği
memlekete yazılan mektupta ne iş yaptığını saklamak
müşterinin anlattığı sırrın ağırlığı
iki eğlence kızının birbirini kollaması
bu işi bırakmayı düşünmek
işini küçümseyene verilen cevap
bir müşterinin saygısı
yorgun bir gecenin sonu
elbisenin yaması
eski bir tanıdığın onu burada görmesi`),
G('aile', { yer: HER, kadro: 'aile' }, `
babanın hiç söylemediği şey
kardeşler arasında kayırma
evden kaçış ve dönüş
yaşlı anaya babaya kimin bakacağı
gelin ile kaynana
ölmüş ananın yemeği, sözü, türküsü
üvey olmak
kardeşinin borcunu ödemek
miras kalan tek eşya
yıllar sonra barışmak
ailenin istemediği evlilik
babasının suçunu öğrenmek
aile mesleğinin son kişisi olmak
birlikte çıkılan ilk yolculuk`),
G('çocuklarla', { yer: ['salon', 'bahçe', 'ahır', 'mutfak'], kadro: 'cocuklu', c: 1, cocukSart: 1, ton: ['sıcak', 'gündelik', 'komik'] }, `
çocuğun bitmeyen soruları
kaybolan oyuncak
atı sevmek istemek
gece karanlığından korkmak
yemek beğenmemek
çocuğun duyduğu bir sözü yanlış yerde tekrarlaması
dökülen süt
masal istemek
ilk düşen diş
yıldızları saymak
bir hayvanı saklayıp eve götürmek istemek
çocuğun büyükleri utandıran dürüstlüğü
yolculuktan sıkılmak
bir ustanın yanında ilk iş
kardeşiyle paylaşmak
harf öğrenmek
kar topu
kaybolup bulunan çocuk`),
G('yas ve ölüm', { yer: ['salon', 'bahçe', 'oda', 'kapı önü'], ton: ['acı', 'sıcak', 'karanlık'] }, `
ölen birinin adını ilk kez anmak
mezar yerini bilmemek
ölenin eşyalarını ne yapacağını bilmemek
yasın bitmesinden utanmak
yas tutamadığını itiraf etmek
son sözler
handa ölen bir yolcu
ölümü çocuğa nasıl söylemeli diye danışmak
yıllar sonra aynı yere gelmek
kendi ölümünü hesaplayan hasta
geç kalınmış bir cenaze
ölen birinin borcunu ödemek
kimsenin ağlamadığı bir cenaze`),
G('hastalık ve beden', { yer: ['salon', 'oda', 'mutfak'], rolS: ['bilgi', 'han', 'kıyı'], c: 1 }, `
çekilecek diş
ateşli bir yolcu
bulaşıcı mı değil mi
işe yarayan kocakarı ilacı
işe yaramayan pahalı ilaç
yarayı dikmek
yaşlanan gözler
sakatlığa alışmak
hekime inanmamak
doğum için sıcak su
bir hastayı handa istemeyenler
baş ağrısına bulunan elli çare
nasır, bel, diz`),
G('hava ve mevsim', { yer: HER, c: 1 }, `
kar yolu kapattı
yağmurda mahsur kalmak
sıcaktan uyuyamamak
fırtınanın geleceğini kimin bileceği
ilk kar
bahar temizliği
sisin içinde yön bulmak
yıldırım düşen ağaç
kışın uzun sürmesi
rüzgârın huyu
gölgede yer kapmak
buz tutan kuyu`),
G('söylentiler ve tuhaf şeyler', { yer: ['salon', 'salon', 'ahır'], soylenti: 1 }, `
ormanda yürüyen ışık
geleceği bildiği söylenen biri
el sürünce iyileştiren çocuk
hanın hayaleti
konuşan kuyu
ejderha öldürdüğünü söyleyen şövalye
ay tutulmasının neye yorulduğu
lanetli bir eşya
kralın aslında öldüğü
eski yıkıntıda gömülü hazine
kurt adam sanılan yalnız adam
madende duyulan vuruşlar
rüyanın çıkması
fala inanmamak ama yine de dinlemek
büyücü diye kovulan kadın
göğe bakıp görülen tuhaf bir şey`),
G('inanç ve âdet', { yer: ['salon', 'kapı önü', 'mutfak'], c: 1 }, `
ocağa tükürmemek
eşikte durmamak
Ocak Gecesi hazırlığı
Ad Gecesi kimin adını söyleyeceği
adağını yerine getirmek
yeminini bozmak
yedi yıl susan bekçiler
inancını yitirmek
başka bir yerin âdetine gülmek ve utanmak
uğur getiren eşya
kötü rüyayı suya anlatmak
misafir olmanın kuralları`),
G('müzik, masal, oyun', { yer: S, c: 1 }, `
herkesin başka sözle bildiği türkü
istenmeyen türküyü istemek
masalın sonunu beğenmemek
ozanla dinleyicinin atışması
kendi hikâyesini türküde duymak
bilek güreşi
satranç gibi ağır bir oyun
taş oyununda öğretilen bir numara
bilmece
sesi güzel birinin söylemekten çekinmesi
sazın telinin kopması
yalan söyleme yarışması
dans etmeyi bilmemek`),
G('han çalışanları arasında', { yer: ['mutfak', 'mutfak', 'kiler', 'bahçe', 'ahır', 'salon'], kadro: 'calisan' }, `
bugün kimin geç kaldığı
kırılan tabağın sahibi
bahşişi bölüşmek
zor müşteriyi birbirine atmak
hancının bugünkü huysuzluğu
işe yeni başlayana oyun oynamak
izin istemek
ayaküstü yenen yemek
gizli gizli ağlayan arkadaş
ücretin gecikmesi
biri gitmeyi düşünüyor
sabah hazırlığı
gece kapanış sohbeti
bulaşık sırası
müşterileri adıyla değil huyuyla anmak
hanın eski günleri
hastalanan arkadaşın işini yapmak
kapıda bekleyen eski bir çalışan
kilerde sayım
aynı lafı her gün söyleyen müşteri`),
G('hancının işi', { yer: S, kadro: 'han' }, `
müşterinin hesabı beğenmemesi
kavga çıkaran müşteriyi göndermek
hanı satın almak isteyen biri
kaçağa kapıyı açıp açmamak
parası olmayan yolcu
hanın ününün nerelere kadar gittiği
memurların sayımı
başka bir hanla kıyaslanmak
iş isteyen biri
unutulan eşya
kapanış saati
salonun bir iş için istenmesi
hanın eski sahibini soran yabancı
yangın korkusu
kalabalıkta herkese yetişmek`),
G('temizlik, çamaşır, hamam', { yer: ['hamam', 'bahçe', 'kuyu başı', 'üst kat koridoru'], ton: ['gündelik', 'komik', 'sıcak', 'acı'] }, `
çıkmayan leke
çamaşırda bulunan şey
aylardır yıkanmamış yolcu
sabunun azlığı
çamurlu çizmeyle içeri girmek
kuyu başında dedikodu
yırtığı görmezden gelmek
yıkanırken çalınan kıyafet
kimin süpürdüğünü kimsenin bilmemesi
yatağa dökülen şarap
bit telaşı`),
G('geçmiş ve pişmanlık', { yer: ['salon', 'salon', 'bahçe', 'ahır'] }, `
yapmadığı bir şeyin pişmanlığı
yaptığı bir şeyin pişmanlığı
gençliğinde olmak istediği kişi
adını değiştirmek
eski evinin önünden geçmek
birine yaptığı haksızlığı düzeltmeye çalışmak
geri dönemeyeceği bir yer
affetmediği biri
kimseye anlatmadığı bir kahramanlık
korkaklığını itiraf etmek
yıllar sonra cevabı bulunan soru
bir gün geri döneceğim diye verilmiş söz`),
G('hayaller', { yer: ['salon', 'bahçe', 'kapı önü'], c: 1, ton: ['sıcak', 'gündelik', 'komik', 'acı'] }, `
bir gün açacağı dükkân
görmek istediği yer
hayalini küçümseyen biri
hayaline kavuşup sevinememek
kendi evinin planını çizmek
zengin olsa ne yapacağı
okumayı öğrenmek istemek
adının anılmasını istemek
hiç hayali olmadığını söyleyen biri
vazgeçilmiş bir hayalin yeniden açılması`),
G('yabancılar ve önyargı', { yer: S, ton: ['gündelik', 'acı', 'sıcak', 'karanlık', 'komik'] }, `
Öteyakalı olduğu anlaşılan biri
şivesine gülünmesi
dağlılar hakkında söylenenler
yabancının âdetini yanlış anlamak
ilk kez başka memleketten biriyle konuşmak
yoksul görünüşlünün hor görülmesi
zengin görünüşlüden nefret edilmesi
eşkıya sanılan namuslu biri
kitap okuyanla alay etmek
sakatlığa bakmamaya çalışırken daha çok bakmak
savaştan sonra eski düşmanla komşu olmak`),
G('dostluk', { yer: HER, c: 1, ton: ['sıcak', 'gündelik', 'komik', 'acı'] }, `
yıllardır görmediği dostu tanıyamamak
dostunun kötü yola girmesi
dostuna acı gerçeği söylemek
dostundan borç istemek
küs iki dostu barıştırmak
yolda kurulan dostluk
dostunun başarısını kıskanmak
aynı şakaya kırk yıl gülmek
iyilik yapıp saklamak
bir dostu uğurlamak
yaşlı ile gencin dostluğu
hiç konuşmadan oturabilen iki kişi`),
G('mektup ve haber', { yer: ['salon', 'kapı önü'], ton: ['gündelik', 'sıcak', 'acı', 'komik'] }, `
okuma bilmeyene mektup okumak
mektupta yazanı yumuşatarak okumak
gelmeyen mektup
yanlış kişiye gelen mektup
birine mektup yazdırmak
eski tarihli bir haber
haberi getiren kişiye kızmak
haberin ağızdan ağıza değişmesi
duyuru tahtasındaki kâğıt
sevindirici haberi verecek kimse bulamamak`),
G('bahçe ve ağaçlar', { yer: B, c: 1, ton: ['sıcak', 'gündelik', 'komik', 'acı'] }, `
meyvesini vermeyen ağaç
domatesi kimin yediği
gölgede uyuyakalan yolcu
ağaca kazınmış isimler
fide dikmek ve büyüdüğünü görememek
kuyunun suyu
arı sokması
ilk filiz
çiçeğe ad vermek
bahçedeki yeni bir şeyi beğenmemek
yaprak süpürmenin boşuna olduğu`)];
// Gündelik işler: yapan | yer | işler
exports.is = [
['aşçı', 'mutfak', `hamur yoğurmak
ekmek pişirmek
çorba kaynatmak
et doğramak
balık ayıklamak
soğan soymak
tencere ovmak
turşu kurmak
peynir mayalamak
reçel kaynatmak
baharat dövmek
ocağa odun atmak
kilerden erzak çıkarmak
yemeğin tadına bakmak
sebze ayıklamak
tavuk yolmak
et tütsülemek
yağ eritmek
kazan taşımak
mercimek ayıklamak
yumurta kırmak
bıçak bilemek
çalışanlara sofra kurmak
artan yemeği ayırmak`],
['garson', 'salon', `sipariş almak
tepsi taşımak
masayı silmek
bardak dizmek
dökülen içkiyi temizlemek
hesap toplamak
mum yakmak
yeni geleni karşılamak
masaları birleştirmek
boş tabakları toplamak
sarhoşu oturtmak
bir kavgayı lafla dağıtmak
sandalye düzeltmek
şarap doldurmak
unutulan eşyayı sahibine yetiştirmek
kilerden fıçı yuvarlamak
veresiye defterine yazdırmak
kapıyı kapatıp soğuğu kesmek`],
['temizlikçi', 'üst kat', `oda süpürmek
çarşaf değiştirmek
yastık havalandırmak
merdiven silmek
cam silmek
yatak altından eşya çıkarmak
mum artıklarını toplamak
kapı kolunu parlatmak
kova taşımak
döşek dövmek
unutulan eşyayı sandığa koymak
toz almak
halı çırpmak
fare deliğini tıkamak`],
['seyis', 'ahır', `at tımarlamak
yem vermek
saman taşımak
nal kontrol etmek
eyer onarmak
atı yürütmek
su doldurmak
ahırı süpürmek
huysuz atı sakinleştirmek
araba yıkamak
tekerlek yağlamak
gelen atı içeri almak
giden atı eyerlemek
samanlıktan yolcu uyandırmak
fener asmak
doğum yapan kısrağın başında beklemek`],
['hancı', 'salon', `kasayı saymak
fıçıyı yoklamak
hanın kapısını açmak
ocağı beslemek
müşteri selamlamak
oda anahtarı vermek
veresiye defterine bakmak
kırık sandalyeyi onarmak
tabelayı düzeltmek
sorun çıkaranı kapıya götürmek
tedarikçiyle pazarlık etmek
gece mumları söndürmek
duyuru tahtasına kâğıt asmak
bir yolcunun derdini dinlemek
bahçeyi dolaşmak
çalışanların ücretini vermek`],
['ozan', 'salon', `saz akort etmek
türkü söylemek
yeni bir türkü denemek
kopan teli değiştirmek
istek almak
şapka dolaştırmak
masadan masaya dolaşmak
sessizce söz yazmak
dansa ritim tutmak
sesini dinlendirmek için ıhlamur içmek`],
['eğlence kızı', 'salon', `müşteriyle sohbet etmek
dans etmek
türküye eşlik etmek
dertli birini dinlemek
elbise yamamak
saç taramak
oyuna katılmak
haddini aşanı uzaklaştırmak
parasını saymak
arkadaşının saçını örmek
bahçede ayaklarını dinlendirmek
aynanın karşısında prova yapmak`],
['yaşlı içkici', 'salon', `sandalyesine yerleşmek
kapıya bakmak
kadehini doldurtmak
kendi kendine konuşmak
masada uyuyakalmak
eski parasını saymak
bir gence öğüt vermek
pencereden havaya bakmak
ekmeğini bölmek`],
['yolcu', 'salon', `ocak başında ısınmak
çizmelerini kurutmak
çorba içmek
ekmeğini suya bandırmak
heybesini karıştırmak
harita açmak
mektup yazmak
masada uyuklamak
zar oynamak
taş oyunu oynamak
bilek güreşi yapmak
arkadaşını beklemek
yarasını sarmak
kesesini saymak
kahve içmek
su istemek
duyuru tahtasını okumak
yan masaya laf atmak
yemeğini paylaşmak
türküye katılmak
ayağını ovmak
eşyasının başında nöbet tutmak
oda pazarlığı yapmak
şapkasını kurutmak`],
['yolcu', 'bahçe', `kuyudan su içmek
yüzünü yıkamak
gölgede uyumak
çamaşır yıkamak
armut koparmak
yıldızlara bakmak
atını sulamak
çiçek koklamak
kedi sevmek
nefes almaya çıkmak
yağmuru izlemek
taş sektirmek
ağaca adını kazımak
bankta mektup okumak`],
['yolcu', 'oda', `yatağı yoklamak
pencereyi açmak
eşyasını yerleştirmek
kapıyı içeriden tutmak
çorap yamamak
günlük tutmak
mum yakıp sessizce oturmak
uyuyamayıp dolaşmak
sabah toplanmak
yastığın altına bir şey saklamak
gömlek kurutmak`],
['yolcu', 'kapı önü', `yük indirmek
yük bağlamak
vedalaşmak
yol sormak
havaya bakmak
araba beklemek
tekerlek değiştirmek
kapıda bekleyen köpeği beslemek
çizmesinin çamurunu kazımak
yola çıkmak`],
['bir han çalışanı', 'bahçe', `sebze sulamak
domates toplamak
ot yolmak
yumurta toplamak
tavuk yemlemek
çamaşır asmak
çamaşır toplamak
odun kırmak
odun istiflemek
yaprak süpürmek
kuyudan su çekmek
çit onarmak
fide dikmek
kümesi temizlemek
kar kürümek
buzlu yola kül dökmek
hamamın suyunu ısıtmak
arı kovanına bakmak
armutları sepete dizmek
kompost çukurunu karıştırmak`],
['bir zanaatçı', 'kapı önü', `kopan kayışı dikmek
tabelayı boyamak
çatıya kiremit koymak
kapı menteşesini değiştirmek
at nallamak
fıçı çemberlemek
sandalye yapmak
bıçak bileyip satmak
baca temizlemek
pencere camı takmak
yol levhasını doğrultmak
sergi açıp mal göstermek`]].map(([kim, yer, t]) => ({ kim, yer, t: L(t) }));
// Handa olan olaylar (sonucu sabit değil)
exports.olay = L(`
aranan biri handa saklanır, muhafızlar kapıdadır
kar üç gün yolu kapatır
iki düşman aile aynı gece aynı salonda
bir doğum başlar
yaşlı bir yolcu uyanmaz
kasadaki para eksik çıkar
ocak neredeyse söner
küçük bir yangın çıkar
kavga büyür, masa kırılır
yargıç salonda mahkeme kurar
bir düğün alayı mahsur kalır
kılık değiştirmiş önemli biri tanınır
vergi memuru fıçıları sayar
bir yolcu parasını ödeyemez, çalışmayı önerir
kervan bütün odaları kapatır
ozanla başka bir ozan atışır
bir sandık sahipsiz kalır
sahipsiz sandığın sahibi gelir
hanın kedisi kaybolur
kuyunun suyu bulanır
kilerde fare istilası
bir müşteri zehirlendiğini sanır
sahte hekim iş tutar
asker toplayanlar gelir
yaralı bir asker kapıya düşer
bir anne oğlunu sorar
nişanlısından kaçan biri sığınır
kovalayan nişanlı gelir
iki yolcu aynı eşyanın kendisinin olduğunu söyler
zar masasında büyük kayıp
bir hırsız suçüstü yakalanır
yanlış kişi hırsız sanılır
eşkıya haraç ister
eşkıya kimseye dokunmadan yemek yer
falcının dediği çıkar
fırtına çatıyı uçurur
ahırda bir at doğurur
bir at çalınır
gizli bir mektup düşer, biri bulur
yıllar önce kaybolmuş biri çıkagelir
bir çalışan işi bırakır
yeni bir çalışan denenir
hanın yemeği bir soyluya beğendirilmeye çalışılır
bir kervancı hastalanır, bulaşmasından korkulur
gezgin tiyatro salonda oyun kurar
oyunun içinde bir gerçek söylenir
sarhoş biri herkesin sırrını söyler
bir çift barışır
bir çift ayrılır
borcunu ödemeye gelen biri
bir çocuk kaybolur ve sağ salim bulunur
elçi ile köylü aynı masada kalır
kitap yüzünden aranan bir yolcu
bahçede eski bir şey bulunur
kapalı odadan ses gelir
ordunun öncüleri yer ayırtır
kralın geçeceği söylenir, geçmez
kralın geçmeyeceği söylenir, geçer
hanı satın alma teklifi
rakip han dedikodu yayar
bir yolcu ömür boyu yemeğinin parasını peşin verir
Ocak Gecesi kutlaması
Ad Gecesi, adlar söylenir
Uzun Sofra kurulur
Eşik Günü kapılar boyanır
herkesin sustuğu bir akşam
bir şaka fazla ileri gider
dilenci sanılan biri zengin çıkar
zengin sanılan biri beş parasız çıkar
mahkûm ile muhafızı yemek yer
mahkûm kaçar
mahkûm kaçabilecekken kaçmaz
bir köpek kapıdan ayrılmaz
kara haber gelir
müjde gelir
kıtlıkta kapıya yığılanlar
göçmen aileler bahçede geceler
su baskını kileri vurur
bir çalışan hastalanır
bir çalışanın akrabası gelir
bir çalışanın sırrı sezilir
salonda karanlık, bütün mumlar biter
fazla pişen yemek komşulara dağıtılır
bir yolcu hanın adını kötüler
bir ressam hanı çizer
bilek güreşinde beklenmedik kazanan
müşteriler greve giden madencilerle ekmeğini böler
bir silah yemekte masaya konur
gece yarısı üç kez çalınan kapı
bir yolcu kendi mezar taşını taşıyordur
kaçak mal kilerde bulunur
bir rüya yüzünden yola çıkmayan yolcu
iki yalancı birbirine yakalanır
hanın eski sahibinin torunu gelir
sabah odasında olmayan yolcu
salonda unutulan bir defter
bir müzik aleti kırılır
bir hediye yanlış kişiye verilir
çalınan şey geri konur
komşu köyler arasında yumurta savaşı
bir kuş içeri girer, uğur mu değil mi tartışılır
dondurucu gecede kapıya bırakılan köpek yavruları
eski bir asker komutanını tanır`);
// Dışarıdan haber zincirleri: kaynak | tohum
exports.haber = L(`
Taçkale|kral bir ay görünmüyor
Taçkale|yeni bir vergi
Taçkale|sarayda bir zehirlenme şüphesi
Taçkale|kraliçenin kaybolan yüzüğü
Taçkale|büyük kütüphanede yangın
Taçkale|bir yargıcın görevden alınması
Taçkale|ekmek fiyatına isyan
Taçkale|bir kule yıkılır
Taçkale|soylular arasında düello
Taçkale|saray aşçısı aranıyor
Taçkale|kralın evleneceği söylenen kişi
Taçkale|idam edilecek birinin affı
Taçkale|yabancı elçinin getirdiği garip hediye
Taçkale|turnuva
Taçkale|bir dilencinin prens çıkması
Taçkale|loncaların kavgası
Taçkale|çan çalması gereken saatte çalmıyor
Taçkale|gece bekçilerinin gördüğü şey
Kırkgemi|kayıp gemi geri döndü, mürettebatı yok
Kırkgemi|tuz tekeli
Kırkgemi|uzak ülkeden gelen tuhaf bir meyve
Kırkgemi|limana vuran balina
Kırkgemi|korsan söylentisi
Kırkgemi|zar evine baskın
Kırkgemi|fener bekçisinin ortadan kaybolması
Kırkgemi|bir tüccarın batması
Kırkgemi|yeni bir hastalık şüphesiyle bekletilen gemi
Kırkgemi|rıhtım işçilerinin iş bırakması
Kırkgemi|denizden çıkan heykel
Kırkgemi|en zengin tüccarın evlenmesi
Kırkgemi|sahte harita satan biri
Kırkgemi|büyük fırtına
Sağır Orman|avcılar ayak izi buldu, neye ait olduğu bilinmiyor
Sağır Orman|eşkıya tahsildarın yolunu kesti
Sağır Orman|kaybolan bir oduncu
Sağır Orman|geceleri yürüyen ışık
Sağır Orman|kurtlar köye indi
Sağır Orman|ormanda kurulan gizli köy
Sağır Orman|büyük yangın
Sağır Orman|kesilen kutsal ağaç
Sağır Orman|ormandan çıkan ve konuşmayan biri
Sağır Orman|hazine arayanlar
Sağır Orman|avcılarla kömürcülerin kavgası
Kurtgeçit|sınırda vurulan nöbetçi
Kurtgeçit|barış görüşmesi
Kurtgeçit|asker toplanacağı söylentisi
Kurtgeçit|kaçak geçiren bir çete
Kurtgeçit|sınırın iki yanından bir çiftin evlenmesi
Kurtgeçit|geçidi kapatan çığ
Kurtgeçit|komutanın emre uymaması
Kurtgeçit|esir değişimi
Kurtgeçit|kaleye sığınan Öteyakalı köylüler
Kurtgeçit|iki taraf askerlerinin top oynaması
Geçsu|köprünün yeniden yapılması
Geçsu|nehrin taşması
Geçsu|tarlada bulunan eski savaş eşyası
Geçsu|yıkık köprüde duyulan sesler
Geçsu|kayıkçının ücreti iki katına çıkarması
Geçsu|nehirden çıkan sandık
Körocak|madende göçük
Körocak|madencilerin yürüyüşü
Körocak|yeni bir damar bulundu
Körocak|madende çocuk çalıştırılmasına karşı çıkan ustabaşı
Körocak|öksürük hastalığı
Körocak|maden sahibinin kaçması
Körocak|duvardan gelen vuruşlar
Körocak|yer altında bulunan eski oda
Tozlu|ağa ile köylülerin davası
Tozlu|köyün kuyusunun kuruması
Tozlu|köye yağan garip renkli yağmur
Tozlu|yüz yaşındaki kadının evlenmesi
Tozlu|köyler arası güreşte kavga
Tozlu|tarlaya çöken çekirge
Eğridere|değirmenin yanması
Eğridere|iki komşunun on yıllık davası
Eğridere|kasapta bulunan altın yüzük
Eğridere|köyün delisi bilinen adamın haklı çıkması
Eğridere|düğünde kaybolan gelin
Eğridere|rekor büyüklükte kabak
Eğridere|muhtarın eşeğinin çalınması
Eğridere|kuyudan konuşan ses
Suskunlar|bekçilerin sessizliğini bozması
Suskunlar|ocağın renginin değişmesi
Suskunlar|yeni başrahip seçimi
Suskunlar|bekçiliğe kabul edilen tartışmalı biri
Suskunlar|adak paralarının kaybolması
Yollar|köprü bekçisinin rüşveti
Yollar|kervan soygunu
Yollar|yolda kurulan sahte denetim noktası
Yollar|gezici hastalık, köyler kapılarını kapatıyor
Yollar|herkese iyilik yapıp ad vermeyen biri
Yollar|yol kesen kimsesiz askerler
Yollar|gezgin tiyatronun yasaklanan oyunu
Yollar|bir falcının tutan üç kehaneti
Yollar|kaybolan haberci
Yollar|iki hanın müşteri kavgası
Yollar|sahte para dolaşıyor
Yollar|göç eden aileler
Öteyaka|Öteyaka'da taht kavgası
Öteyaka|Öteyaka'da kıtlık
Öteyaka|Öteyakalı bir hekimin salgını durdurması
Öteyaka|Öteyaka'nın bizi nasıl anlattığı
Öteyaka|kaçıp gelen bir Öteyakalı soylu`).map(x => x.split('|'));
exports.asama = ['ilk duyuluş', 'büyüyor', 'doruk', 'sonuç', 'aylar sonra yankısı'];
exports.kivilcim = L(`
veresiye defteri
boş bir şarap fıçısı
ocaktaki kor
kapıdaki zil
duyuru tahtasındaki yırtık kâğıt
bardağın dibindeki tortu
mum isi
masaya kazınmış bir isim
eyer kokusu
koridordaki ayak sesi
zar sesi
kırık saz teli
tezgâhtaki çentik
unutulmuş bir şemsiye
yol tozu
dışarıda kişneyen at
süpürülmüş bir köşe
Dört Numara'nın kapısı
armut ağacı
mühür kırığı
paslı bir miğfer
yarısı içilmiş kadeh
kapı aralığından giren soğuk
bir çuval mercimek
nal izi`);
