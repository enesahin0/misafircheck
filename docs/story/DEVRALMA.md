# Devralma notu — yeni oturum için (DENETÇİ rolü)

Kullanıcı yeni oturumda yazan yapay zekâyı (Gemini) MCP ile bağlayacak. Bu belge, o oturumun sohbet geçmişi olmadan işe doğru başlaması içindir. Önce bunu, sonra `YAZIM_AYARI.md`'yi oku.

## 1. Durum

- Proje: **Idle Anatolia** (pixel-art idle/macera, Flutter, yalnız Türkçe). Oyun burada geliştirilmiyor; burada yalnız hikâye ve diyalog metni üretiliyor. Dal: `claude/pixel-game-analysis-design-s4btii`, PR yok.
- 60 ana Perde diyaloğu (P04–P63) ve 10 yan görev taslağı **yazıldı ama oyun metni olarak kullanılamıyor**: atasözü/vecize gibi konuşma, soyut kavramlar (kefil, ahit, mühür, bedel, rıza), anlatıcı ve sinematik satırlar, kitap üslubu. Ölçüm: kutu ve seçeneklerin %77'si `calc/kontrol_yazim.py` kurallarını çiğniyor. Betik "0 hata" demişti ama o betikler yalnız yapıyı denetler; **metni hiçbir insan okumamıştı.**
- Kök neden: hikâye olay örgüsü olarak değil "güven" üzerine soyut bir tez olarak kurulmuş (altı kapı = altı kavram, her karakter bir kavramın sözcüsü). Kullanıcı hikâyeyi üç kez anlatılınca da anlamadı.
- Hazır olanlar: `YAZIM_AYARI.md` (yazara tek talimat + düz hikâye taslağı), `calc/kontrol_yazim.py` (biçim denetimi), `onizleme/` (kutucuk önizleyici), eski iskelet (Perde sırası, bayraklar, eşyalar, görev zinciri, 32 karakter kartı, `calc/` zinciri).
- Yan görev taslakları (`3e98d4b`) aynı kötü dilde ve "TASLAK" diye etiketli. Kullanıcı isterse `git revert 3e98d4b`.

## 2. Kullanıcının kararları ve kırmızı çizgileri

- **Gemini yazar, sen denetlersin.** Kullanıcı sana Gemini'yi MCP ile bağlayacak; aracı `ToolSearch` ile bul. Araç yoksa bunu söyle, **uydurma çıktı üretme.**
- Oyun kitap değil. Metin = ekranın altından açılan, portreli kısa konuşma kutuları + seçimler. **Animasyon, sinematik, fizik yok.** Oyuncu işleri: git, topla, getir/götür, üret, konuş, seç, bekle (savaş bile böyle). Hepsi idle döngünün üstüne biner (günde 20–30 dk).
- **Onaysız toplu üretim yok.** Bir seferde tek sahne; kullanıcı görüp onaylamadan sonraki yok. Eski diyalogları kullanıcı onayı olmadan yeniden yazmaya **başlama.**
- Kullanıcı 60 sahneyi okuyamaz: her Kısımdan **bir** sahneyi kutucuk önizlemesinde oynayıp onaylar.
- Anadolu havası kelimeyle değil yer, yemek, meslek ve isimle verilir; atasözü, soyut kavram ve eski kurum kelimeleri yok.
- Gizlilik: kullanıcının e-postası **hiçbir yere** (repo, Gemini, betik) yazılmaz. Gemini'ye yalnız `YAZIM_AYARI.md` ve o sahnenin kısa özeti gider. Repoya model kimliği yazılmaz (commit sonundaki iki ortak satır hariç).
- Konuşma: Türkçe, kısa, sade; telefondan okuyor. Çok soru sorma, bir soruyu sona koy. Özeti şişirme; "0 hata" demek "iyi" demek değildir, bunu açıkça ayır.

## 3. İlk işler (sırayla)

1. Kullanıcıya sor: `YAZIM_AYARI.md` §2'deki **düz hikâye anlaşılıyor mu?** Cevap "evet" olmadan Gemini'ye sahne yazdırma. "Hayır"sa hiçbir metne dokunmadan kurguyu birlikte sadeleştir.
2. Gemini aracını bul ve bağlantıyı küçük bir çağrıyla dene.
3. **Pilot:** P53 "Sırrın Sofrası" (`dlg_sp53_sirrin_sofrasi`; Belkıs çekimser kalır, Ali oğlunun hikâyesini anlatır, Selin). Eski hâli `data/dialogues_ana.json` içinde; yalnız sahne özetini düz Türkçeyle çıkar (kim, ne istiyor, ne oluyor, hangi bayrak/eşya) ve Gemini'ye `YAZIM_AYARI.md` ile birlikte ver.
4. Gelen sahne kartını `python3 -I docs/story/calc/kontrol_yazim.py --kart <dosya>` ile denetle (**GEÇTİ** gerekir), sonra **kendin oku**: "kim ne istiyor" tek cümlede çıkıyor mu, düz hikâyeyle çelişiyor mu?
5. Kullanıcıya kutucuk önizlemesiyle göster: `python3 -I docs/story/onizleme/build_onizleme.py <çıktı.html>` (şimdilik P53'e sabit; kartı okuyacak biçimde genelleştirmek gerekir). Onay gelmeden devam etme.

## 4. Açık kararlar (kullanıcıdan)

- Düz hikâye (§2) anlaşılıyor mu, yoksa kurgunun kendisi mi değişecek?
- `kontrol_yazim.py` içindeki `YASAK` (ahit, rıza, damga, şerbet) ve `KISITLI` (kefil, mühür, bedel, konsey) listeleri bir öneridir; kullanıcı onaylayınca belgeyle birlikte güncellenir.
- Yan görev taslakları geri alınsın mı?

## 5. Bilinen eksikler

- Sahne kartı → proje JSON'u çeviricisi yok (kart ancak onaylanınca çevrilir; bayrak/eşya/görev kimlikleri `calc/build_dialogue.py` zincirinden geçmeli).
- Önizleyici kartı doğrudan okumuyor; arka plan yer tutucu, portre eşlemesi yalnız Ali/Selin/Belkıs için.
- `data/yan_gorevler.json`, `sd_side.py`'deki iki kart düzeltmesiyle senkron değil (zincir yeniden çalıştırılmadı); kitap ve README yan görevler için güncellenmedi.
- `kontrol_yazim.py` anlamsızlığı göremez; vecize/kişileştirme denetimi yalnız kaba desenlerdir.
