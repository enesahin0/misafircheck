# Tanıtım dosyaları

Hikâye kitabını (`../IDLE_ANATOLIA_HIKAYE_KITABI.md`) okumamış birine oyunu anlatmak için üç sade dosya. Üçü de kitaptan ve `../data/` paketinden türetilmiştir; yeni bir hikâye kararı içermez.

| Dosya | Ne işe yarar |
|---|---|
| `Kervanin_Golgesi_Tek_Sayfa.pdf` | Tek A4 sayfa. Hikâyeyi bilmeyen birine etkileyici ve net biçimde anlatmak için |
| `Kervanin_Golgesi_Karakter_Kartlari.pdf` | 8 sayfa A4. Karakter Kitabı’ndaki 32 kartın sade Türkçe, tasarımlı hâli (kim, neye inanır, neyi saklar, hangi Perde’lerde görünür) |
| `Kervanin_Golgesi_Karakter_Kartlari.md` | Aynı kartların Markdown hâli (arama, kopyalama, sürüm farkı için) |

> **Sınır.** Kart ve sayfa metinlerini ben yazdım; hiçbir insan okumadı. Kartlardaki olgular (Perde numaraları, ilişkiler, yaş, iz sayıları) `../data/` ile `capraz_denetim.py`’den geçirildi; bu yalnız **iç tutarlılık** demektir, anlatının iyi olduğunu göstermez. Oyun derlenmedi, çalıştırılmadı.

## Yeniden üretmek

PDF’ler `kaynak/` altındaki betiklerden çıkar; ara dosyalar (`*.html`, `fonts/`) git’e girmez, her çalıştırmada yeniden kurulur.

```bash
cd docs/story/tanitim/kaynak
npm install                     # yazı tipleri (@fontsource) ve playwright; ayrıca Chromium: npx playwright install chromium
                                # yazı tipleri başka yerdeyse: FONTSOURCE=/yol/node_modules/@fontsource

cd tek_sayfa
python3 -I make.py              # onepager.html
node render.js onepager.html ../../Kervanin_Golgesi_Tek_Sayfa.pdf

cd ../karakter_kartlari
python3 -I capraz_denetim.py    # kart ↔ yazılı diyalog denetimi (uyuşmazlıkta çıkış kodu 1)
python3 -I build_cards.py       # cards.html + ../../Kervanin_Golgesi_Karakter_Kartlari.md
node render_cards.js cards.html ../../Kervanin_Golgesi_Karakter_Kartlari.pdf
```

`render*.js` her sayfada taşma ölçer ve sayfa sayısını yazar (tek sayfa: 1, kartlar: 8; taşma 0 olmalı). Yazı tipleri **Fraunces** ve **Source Sans 3**’tür (SIL Open Font License 1.1); PDF’lere gömülür, `kaynak/` altına yazı tipi dosyası konmaz.

## Kaynak klasörü

| Yol | İçerik |
|---|---|
| `kaynak/tek_sayfa/` | `template.html` (tek sayfanın metni ve tasarımı), `make.py` (mühür/kilim deseni + yazı tipleri), `render.js` |
| `kaynak/karakter_kartlari/` | `cards_text.py` (el yazısı kart metinleri), `cards.css`, `build_cards.py` (veriden HTML + Markdown), `render_cards.js`, `capraz_denetim.py` |
| `kaynak/fontlar.py` | İki betiğin paylaştığı yazı tipi yükleyici |
| `kaynak/package.json` | Yalnız bu klasör için geliştirme bağımlılıkları; oyuna girmez |

## Veri değişirse

`build_cards.py` şunları okur: `../data/karakter_kitabi.json`, `perde_catalog.json`, `alti_kapi.json`, `dialogues_ana.json`, `dialogues_vs.json` ve `tr_dialogue_*.json`. Perde listeleri, ilk karşılaşma sırası ve bağ/iz verisi buradan gelir; sade Türkçe kart metinleri ise `cards_text.py` içinde **elle yazılıdır** — bir kartın olgusu değişmişse (ör. bir karakterin hangi Perde’de ilk göründüğü) önce `capraz_denetim.py` uyarır, metni ise elle düzeltmeniz gerekir. Diyalog veya kadro değişince sırayla `capraz_denetim.py`, `build_cards.py` ve `render_cards.js`’yi yeniden çalıştırın.

Yan görev diyalogları (kimliği `dlg_q_…` ile başlayanlar) kartlardaki “sahne Perde’leri” listesine **sayılmaz**; `capraz_denetim.py` onları ayrı raporlar.
