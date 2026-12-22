# 08 — Son Hamur

Popati'den tamamen ayrı bir oyun. Kod `hamur/` klasöründe; ortak tek şey geliştirme araçları. Kurucunun kararları: kedi yok, Popati parçası yok, oyunun kalbi hamurun hareketi ve sesi, masa vitrindeki gibi (sıcak ahşap, un, pencere gölgesi, yeşil tepsi).

## Kural

1. Tepsideki bakır kalıbı hamura sürükle, kes. Kurabiye tepsiye uçar.
2. Kalıp sığmayınca artanı yoğur: parçalar birleşir, yeni ve daha küçük bir hamur açılır. **Her yoğurma tam 1 kare hamur yer**; tuşun üstünde yeni hamurun şekli önceden görünür.
3. Çikolatalı siparişler damla olan yerden kesilir ve yoğurmadan önce çıkarılmalıdır.
4. Tepsi dolunca fırına girer. Altın renkte çıkarmak +2 hamur kazandırır; erken ya da geç çıkarmak kaybettirmez.
5. Artan "son hamur" kaba birikir. Kap dolunca poğaçadan kurabiye eve 8 büyük hamur işi pişer ve vitrine konur. Az yoğuran, daha çok hamur artırır. Yıldız, can, altın yok.

## Eksikler listesi (önceki vitrine göre) ve durumu

| Eksik | Yapılan |
|---|---|
| Yoğurma kendi kendine oluyordu | Parmakla bastırılır, çekilir, bırakılır; hamur esner ve titrer. Merdaneyi oyuncu gezdirir. Dokunulmazsa oyun kendisi yapar |
| Ses azdı | 19 ses, çoğu 2–5 farklı kayıtla; yoğurma ve merdane sesi parmağın hızını izler (`hamur/src/dsp.ts`) |
| 3 bölüm vardı | 40 bölüm; en az yoğurma sayısı hesapla kanıtlı (`npm run hamur:levels`) |
| Amaç yoktu | Hamur kabı ve vitrin |
| Fırın yalnız geçişti | Kıvam göstergesi ve çıkarma anı |
| Menü yoktu | Menü tezgâhın kendisi; ortadaki hamurla oynanır, merdaneyle başlanır |

## Teknik

- `rules.ts` kural ve çözücü, `dough.ts` canlı hamur (Three.js yükseklik alanı), `sound.ts` + `dsp.ts` sesler, `main.ts` akış, `text.ts` Türkçe ve İngilizce.
- Çizimler Blender'dan: `hamur/art/` (`bake.py` kurabiye ve kalıplar, `kitchen.py` mutfak, `pack.py` küçültme). `kit.py` için `tools/art/` klasörüne bakar.
- Çalıştırma: `npm run hamur`, tek dosya: `npm run hamur:single`. Testler: `tests/hamur.test.ts`.

## Sırada

Düzeltilen hata (22 Aralık): merdane 60 karede hiç bitmiyordu; yalnız yavaş ortamda denendiği için gözden kaçmıştı. Hareketi artık `roller.ts` içinde ve 9-144 kare arasında testli.

Gerçek telefonda akıcılık ve ses denemesi, 40'tan sonraki bölümler, isim ve marka kontrolü (kontrol edilmedi), reklam ve satın alma (şu an yok; "bir avuç hamur" bedava), Android paketi.

## Genişletme önerisi (kurucu onayı bekliyor)

Kurucu: "bu amaç tam yeterli değil gibi." Bakılan oyunlar: Good Pizza Great Pizza (hikâyeli müşteriler, gün gün ilerleme), Color Block Jam (buz, sandık, zincir, ip gibi engeller), Jamcutter (yanık kabuk, kuru üzüm, kâğıt, ekşi maya tek tek gelir; günlük tahta, sonsuz mod), Gossip Harbor (sipariş yaparak yanmış lokantayı onarma).

1. **Amaç:** kapanmak üzere olan mahalle fırınını ayağa kaldırmak. Kazanç fırın, tezgâh, tabela, vitrin onarır.
2. **Müşteriler:** her siparişin sahibi, kısa sözü ve bazen özel isteği var ("en fazla 1 kere yoğur", "yarısı kakaolu").
3. **Yeni hamurlar, her 10 bölümde bir:** iki renkli kakaolu hamur (yoğurunca ebruli olur; düz renkler önce, ebruli sonra), mayalı hamur (bekledikçe kare kazanır), soğuk tereyağı parçaları (yoğurmadan kesilmez), fındık (üstünden kesilmez).
4. **Mod:** günlük sipariş ve sonsuz gece vardiyası.

Önerilen sıra: 2 + iki renkli hamur, sonra 1, sonra kalanlar.
