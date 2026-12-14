# Yazım Ayarı — metni yazana talimat, denetleyene ölçü

Bu belge iki iş görür: **(1)** diyalog metnini yazan yapay zekâya (YAZAR) verilen tek talimat, **(2)** denetleyen yapay zekânın (DENETÇİ) kullandığı ölçü. Kurallar aynıdır; sayısal eşikler `calc/kontrol_yazim.py` içindedir ve bu belgeyle birebir tutar.

Neden var: ilk 60 Perde diyaloğu yapı olarak denetlendi ama **okunmadı**; oyuncuya görünen metin atasözü gibi, soyut kelimelerle, kitap gibi yazılmış çıktı. Ölçüm (`kontrol_yazim.py`, tüm ana diyaloglar): kutu ve seçeneklerin **%77'si** aşağıdaki kurallardan en az birini çiğniyor, yalnız %23'ü uyuyor.

## 0. Başlama kapısı — önce bunu oku

1. **Düz hikâye (§2) kullanıcı tarafından onaylanmadan tek satır diyalog yazma.**
2. **Bir seferde yalnız bir sahne** yaz. Kullanıcı onaylamadan sonrakine geçme. Toplu üretim yok.
3. Sahneyi vermeden önce §3'teki kuralları kendin tek tek kontrol et. Betik çıktısı **uydurma**: betiği DENETÇİ çalıştırır ve **GEÇTİ** vermeden sahne kabul edilmez.
4. `IDLE_ANATOLIA_HIKAYE_KITABI.md`, `diyaloglar/` ve `data/dialogues_ana.json` eski dille yazılmıştır: **okuma, taklit etme.** Her sahne için DENETÇİ sana kısa bir *sahne özeti* verir (§5); kimlikleri ve bayrakları o verir, sen uydurma.

## 1. Oyun ve metnin yeri

- **Idle Anatolia:** pixel-art idle/macera oyunu. Oyuncu bir zanaatkâr; günde 20–30 dakika oynar. Asıl iş üretim, ticaret, yolculuk.
- Hikâye bu döngünün **üstüne biner**: oyuncu oynarken ekranın altından bir **konuşma kutusu** açılır, yanında konuşanın portresi durur. Oyuncu "Devam" der ya da seçenek seçer.
- Oyun **kitap değildir.** Oyuncu olayın içindedir. Okunacak paragraf, anlatıcı, sahne betimi yoktur.
- **Animasyon, sinematik, fizik, aksiyon sahnesi yoktur ve yazılmaz.** Savaş bile bir "şunu getir / şuraya git" görevi ve birkaç kutuyla anlatılır.
- Oyuncunun yaptığı işler yalnız şunlardır: **git, topla, getir/götür, üret, konuş, seç, bekle.**

## 2. Düz hikâye — TASLAK v0, KULLANICI ONAYI BEKLİYOR

Hikâye yalnız bu kelimelerle anlatılır; başka kavram uydurulmaz.

Sen bir zanaatkârsın. Ustan Murad üç yıl önce öldü sanılıyordu. Bir fırtına gecesi onun kırık pusulası kendiliğinden dönmeye başlıyor ve ustanın notu geliyor: *"Altı şehir, bir mühür. Kimseye güvenme."*

Bu dünyada büyülü bir mühür var: onunla verilen söz gerçekten bağlar. Söze kefil olan kişi, söz yerine gelene kadar uykuya yatar.

24 yıl önce büyük bir kıtlıkta Zümrüt adlı bir kadın herkesi doyurmak için böyle bir söz verdi. Altı gönüllü kefil oldu; içlerinde Zümrüt'ün kızı Nare ve Murad'ın karısı var. Söz "herkes doyana kadar" diyordu, bitiş tarihi yazılmamıştı. Murad uyarmıştı, Zümrüt dinlememişti. Altı kişi 24 yıldır uyuyor.

Zümrüt hatasını kabul edemedi. Kurduğu örgüt bunu paraya çevirdi: bir borcun kefili, borç ödenmeyince uykuya yatıyor. Örgüt buna "uyku hastalığı" deyip yatak parası alıyor, sigorta satıyor.

Murad ölmedi, yeraltında saklanıyor. Mührü altı parçaya bölüp altı güvenilir kişiye bırakmış.

Sen altı şehri geziyorsun. Her yerde bir ustalık sınavı veriyor, bir kişinin güvenini kazanıp parçasını alıyorsun. Sonunda altı kişiyle örgütün karşısına çıkıyor ve mührü ne yapacağına karar veriyorsun.

## 3. Kutu kuralları

| # | Kural | Eşik | Sonuç |
|---|---|---|---|
| K1 | Kutu uzunluğu (hedef 60–90) | ≤ 110 karakter | aşarsa HATA |
| K1 | Seçenek uzunluğu (hedef ≤ 60) | ≤ 70 uyarı, > 90 HATA | |
| K2 | Kutuda cümle | ≤ 2 | aşarsa HATA |
| K3 | Cümlede kelime | ≤ 14 | aşarsa UYARI |
| K4 | Noktalı virgül (`;`) | hiç | varsa HATA |
| K5 | Anlatıcı kutusu | yok; zorunluysa ≤ 60 karakter, jest/hareket/koku/ışık yok | uzun ya da betimse HATA, kısaysa UYARI |
| K6 | Yasak kelimeler | ahit, rıza, damga, şerbet | geçerse HATA |
| K7 | Kısıtlı kelimeler | kefil, mühür, bedel, konsey: kutuda en çok 1, sahnede en çok 3 | aşarsa UYARI |
| K8 | Vecize kalıbı (`…-dır.`, `olmaz ama … olur`) | hiç | varsa UYARI |
| K9 | Sahnede kutu | ≤ 14 (hedef 4–8) | aşarsa UYARI |

K6 ve K7 listeleri bir öneridir; kullanıcı değiştirirse `kontrol_yazim.py` başındaki `YASAK` ve `KISITLI` ile bu tablo birlikte güncellenir.

**Üslup:**
- Bir kutu = **tek kişi, tek düşünce**, bir iki kısa cümle. Bugünkü günlük Türkçe.
- Karakter **ne istediğini, neyi bildiğini, neyi saklayacağını** söyler. Felsefe yapmaz, ders vermez.
- Yasak: atasözü, vecize, özdeyiş, benzetme yığını, "bilge" konuşma, kişileştirme ("taş susar", "yürek sayar"), soyut isim yığını.
- Yasak: anlatıcı, betim, jest ve hareket tarifi ("çömelip", "gülümseyerek", "ışık vurur"). Duygu konuşmayla verilir: "Korkuyorum." "Sana güvenmiyorum."
- Karakterleri **kelime seçimiyle** ayır (meslek, yaş, memleket); tekrarlanan slogan cümlesiyle değil.
- **Anadolu havası** yer adı, yemek, meslek, kişi adı ve gündelik eşyayla gelir. Eski kurum ve hukuk kelimeleri (kâtip, ahit, ruhsat heyeti) yok; gerekirse bugünkü karşılığını yaz (yemin, sözleşme, yetkili, memur).
- Oyuncunun bilmediği kavramı kullanma. Yeni bir terim ilk geçtiğinde konuşan bir cümleyle açıklar. Sahnede en çok bir özel terim.

## 4. Kötü → iyi (mevcut metinden gerçek örnekler)

| Kötü (eski metin) | Sorun | İyi |
|---|---|---|
| "Şerbet oy olmaz ama yürek olur. Kabul ettim; yılan yüreği sayar." | anlamsız vecize, `;`, şerbet–oy–yürek ilgisiz | "Oy vermiyorum. Ama sana yardım ederim." |
| "Oyumu veremem. Yılan söz yürümeden oy yürütmez; yarım söz yarım oydur, yarım oy ahdi bozar." | vecize, `;`, ahit | "Oyumu vermem. Sana verdiğim işi bitirmem lazım." |
| "Ali kazanın yanına çömelip elini havada gezdiriyor." | animasyon/jest | (sil) |
| "Demirciler Sokağı'nın dibinde tek ocak sabahtan beri yanıyor. Çekiç üç kez iner, bir kez bekler; sonra yine üç." | anlatıcı betimi, `;` | "Dursun: Gel, ocak yanıyor. Kilidini ben bakayım." |
| "Anahtarsız sandığa varmak sandığa küsmektir." | vecize | "Anahtarsız sandığı açamazsın. Önce anahtarı bul." |

## 5. Sahne kartı — YAZAR'ın teslim biçimi

DENETÇİ her sahne için şunu verir: **Perde, yer, kim var, kim ne istiyor, olması gerekenler** (hangi görev/eşya/bayrak). YAZAR bunu aşağıdaki **sahne kartı** olarak yazar. Biçim bilerek basittir; DENETÇİ onu proje JSON'una çevirir.

```
# S-ÖRNEK Un kuyruğu
Yer: Sivas, fırın
Kim var: Fırıncı Hatice
Amaç: Hatice un istiyor; getirirsen ucuza ekmek veriyor.
Görev: 10 un getir → 5 ekmek

Hatice: Bugün un gelmedi. Fırın yarın yanmaz.
Hatice: 10 çuval un getirirsen sana 5 ekmek veririm.
? Getiririm.
Hatice: Sağ ol. Değirmen köprünün yanında.
? Karşılığında para isterim.
Hatice: Peki. İki akçe de ekleyeyim.
```

- `# başlık` sahneyi açar. `Yer:`, `Kim var:`, `Amaç:`, `Görev:`, `Ödül:`, `Not:` üst bilgidir, oyuncuya görünmez.
- `Ad: metin` bir kutudur. `? metin` bir seçenektir; ondan sonraki kutular o seçeneğin cevabıdır, ilk `?`'ten önceki kutular ortak kısımdır.
- Görevde yalnız §1'deki işler olur. Sahne bir görev, bir bilgi ya da bir karar bırakmadan bitmez.

## 6. Denetim — kabul üç kapıdan geçer

1. **Betik:** `python3 -I docs/story/calc/kontrol_yazim.py --kart sahne.md` → **GEÇTİ**. Betik yalnız biçimi ve kelime desenlerini görür; cümlenin anlamlı olup olmadığını göremez.
2. **DENETÇİ okur:** sahnenin "kim, ne istiyor, ne oluyor" özeti tek cümlede çıkıyor mu; §2 ile çelişki var mı; kimlik, bayrak, eşya ve görev zinciri proje denetiminden (`calc/build_dialogue.py`) geçiyor mu.
3. **Kullanıcı oynar:** her Kısımdan **bir** sahneyi kutu önizlemesinde oynayıp onaylar ya da reddeder. 60 sahneyi okumak gerekmez.

Üçü olmadan sahne "bitti" sayılmaz.

## 7. Sıra

YAZAR yazar → DENETÇİ denetler → kullanıcı karar verir. İlk adım §2'nin onayıdır, ikincisi aynı pilot sahnenin (P53 Sırrın Sofrası) bu kurallarla yeniden yazılması, üçüncüsü Kısım Kısım ilerlemedir. Eldeki iskelet (Perde sırası, bayraklar, eşyalar, görev zinciri, 32 karakter kartı, betikler) korunur; değişen yalnız oyuncuya görünen metindir.
