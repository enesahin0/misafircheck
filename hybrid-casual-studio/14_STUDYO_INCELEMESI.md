# 14 — Stüdyo incelemesi: Cookie Mood

23 Aralık. Kurucu istedi: "Ünlü bir mobil stüdyonun patronusun, oyunu ekibine incelet." 14 uzman ajan aynı ekran görüntülerine, koda ve ölçümlere baktı. Raporların tamamı `15_EKIP_RAPORLARI.md` içinde.

**Sınır:** kimse oyunu gerçek telefonda tutmadı, sesi duymadı. Oyuncu paneli canlandırmadır. Gerçek oyuncu verisi hiç yok.

## Karar

**Ortalama 5,6 / 10. Devam, ama reklama para yok.** Hamur, krema ve dünya güzel. Eksik olan: oyuncunun kendi seçimi, 12. bölümden sonra yenilik ve yarın dönmek için sebep. Önce bunlar yapılır, sonra 5-8 gerçek kişiye oynatılır. Büyük karar o zaman verilir.

| Alan | Puan | Tek cümle |
|---|---|---|
| Test | 7 | Çökme yok, ama yarım bölüm korunmuyor |
| Arayüz | 7 | Tutarlı ve büyük düğmeler, birkaç kart bozuk |
| Görsellik | 6,5 | Dünya tek elden, hamurun kendisi iştah açmıyor |
| Oynanış | 6 | Kesme gerçek oyun, öbür adımlarda karar yok |
| Oyun hissi | 6 | Merdane titreşimsiz, bölümde ~21 sn el boş |
| Ses | 6 | Kayıtlar temiz, krema sesi kopuk, alarm sert |
| Metin ve hikâye | 6 | Aşçı sıcak, "Kötü" sert, hikâye tek cümle |
| Oyuncu paneli | 6 | İlk 10 dakika güzel, sonra tekrar |
| Oyuncu tutma | 5 | Yarın açmak için sebep yok |
| Ekonomi | 5 | Dükkân yarı yolda bitiyor |
| Teknik | 5 | Sağlam temel, telefonda boşuna çalışıyor |
| Mağaza kuralları | 5 | Evrak ve lisans sayfası yok |
| Bölüm dengesi | 4 | 33-56 arası yenilik yok |
| Pazar | 4 | Kalabalık pazar, asıl farkımız geç geliyor |

## Birbirinden habersiz aynı şeyi söyleyenler

1. **Dükkân 24-30. bölümde bitiyor** (5 uzman). Fiyatlar ayarlanırken test, kurabiye yerine tepsi saymış (`tests/hamur-street.test.ts:6`); hata bizimdi. Sonra binlerce para boşta kalıyor.
2. **Yarım bölüm sormadan siliniyor** (5 uzman; test sorumlusu oynayarak doğruladı).
3. **Süslemede seçim yok** (4 uzman; üçü "tek değişiklik" olarak bunu seçti). Kalp hep pembe. Süsleme bölümün en uzun işi.
4. **32. bölümden sonra yeni bir şey yok** (3 uzman).
5. **`.gift` taşması** (5 uzman; 12., 32. bölüm ve hediye kutusunda doğrulandı).
6. **Fırın saati ileride fazla hızlı** (3 uzman): yeşil 0,42 saniyeye iniyor.
7. **"Kötü" damgası sakin oyuna uymuyor** (3 uzman).

## Yapılacaklar, sırayla

### Paket 1: hatalar ve küçük işler
- [ ] Yarım bölüm: ev ve geri tuşu önce sorsun; kesme, pişirme ve her süslemeden sonra kayıt; menüde "Devam et".
- [ ] Arka plandan dönünce hamur kaybolmasın; kimse dokunmazken çizim dursun (`dough.ts:114`).
- [ ] `.gift` kuralı `.pal .gift` olsun; 12, 32 ve kutu kartı denensin.
- [ ] İki bilmecede hangisi önce çözülürse çözülsün doğru sayılsın. Hafıza siparişindeki bedava kopya kapansın.
- [ ] Dükkân fiyatları gerçek kurabiye sayısıyla yeniden: hedef bitiş 45-50. bölüm.
- [ ] Saatin hızı 1,7'de dursun, sonuç dokunduğu anda belli olsun.
- [ ] "Kötü" yerine yumuşak söz; iki şekle uyan bilmeceler ve yer adları düzelsin (tablo `15_`, hikâye ve metin).
- [ ] Merdanenin her çekişine titreşim ve ses; kalıp 1 saniye kilitli kalmasın; her başarıda aynı ezgi çalmasın.
- [ ] Alarm kısılsın, krema sesi kesintisiz aksın.

### Paket 2: oyunu değiştirenler
- [ ] **Krema rengini oyuncu seçer.** Puanı etkilemez. Yeni renkler parayla açılır.
- [ ] **Süsleme kısalır:** şeker her kurabiyede değil; ilk kurabiyeden sonra bekleme 1 saniyeden kısa.
- [ ] **Mermer hamur 2-3. bölümde** bir kez tadımlık gelir. Bizi ayıran şey bu; reklamın ve mağazanın da ilk sözü olur.
- [ ] **13-20 ve 33-56 dolar:** damla çikolatalı hamur, tek dev kurabiye, serbest gün, dinlenme bölümleri.
- [ ] **Hamurun görünüşü:** daha sıcak krem, temiz kesik kenar, sade un ve masa.
- [ ] Menüde sıradaki hedef: eşyanın resmi ve dolan çubuk.

### Paket 3: yarın dönmek için
- [ ] **Kurabiye defteri:** oyuncunun kendi süslediği kurabiyelerin resmi, 8 şekil × renkler.
- [ ] **Dinlenen hamur:** akşam yoğur, bez ört, yarın kabarmış bul. Seri, sayaç, suçluluk yok.
- [ ] Aşçının küçük hikâyesi: açılış cümlesi ve beş yıldız sözü.
- [ ] Hafif müzik ve mutfak sesi, ayrı düğmeyle.

### Yayından önce şart
- [ ] `TRIAL = false` (menüde basılı tutunca her şeyi silen deneme kartı açık).
- [ ] Gizlilik sayfası, lisans yazıları, yaş kararı (öneri 13+), marka araması, imzalı paket.
- [ ] İzinli ve isimsiz ölçüm, çökme raporu.
- [ ] Ucuz bir Android telefonda 20 dakikalık deneme.

## Ekibe katılmadığım yerler

- **Her bölüme zorunlu yoğurma:** bölümü uzatır. Yoğurmayı ceza gibi yazan cümleleri değiştirmek önce denensin.
- **Hamura biçim verme, ebruli kalınlığı seçme:** iyi fikirler, ama Paket 2 gerçek oyuncuda denenmeden sıraya girmez.
- **İkinci mekân (bahçe, çay köşesi):** pahalı. Renkler ve defter parayı aynı işe yarar hâle getirir.
- **Reklam ve satın alma:** gerçek oyuncu dönmeden konuşulmaz. Kural şimdiden belli: bölüm içinde ve arasında zorla reklam yok.
