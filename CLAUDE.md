# anatoliapix: değişmeyen stil

Kullanıcının kalıcı kararı: **her içerik aynı stilde ve aynı ayarda çıkar.** Aşağıdakiler yeni sahnede de yeni filmde de geçerlidir, kullanıcı açıkça istemeden değişmez. Yanıtlar Türkçe, kısa ve sade.

1. **Piksel:** dikey karede ekran genişliği her zaman **240 piksel** (`k: [4.5]`, 1080 / 4,5). Büyük göstermek için `k` yükseltilmez, pikseller irileşir ve stil bozulur.
2. **Küçük mekân** (oda, salon, sınıf) kareyi doldursun diye sahneye `yogun: 2` yazılır; `k` yine 4,5 kalır. Örnek: `sahneler/gazino.js`, `sahneler/okul.js`.
3. **İnsanlar yuvarlak hatlı:** `yogun` sahnede baş, saç, omuz ve çanta kutu değil `m.yumru`, `m.halka`, `m.sac` ile kurulur.
4. **Açı tek:** hep aynı izometrik bakış, baştan sona tek geniş plan. Yakınlaşma ve kesme yok.
5. **Işık loş:** karanlık içinde birkaç sıcak ışık, uzaklaştıkça söner.
   - **İç mekân** (salon, sınıf, gazino): ana mekân aydınlık, çevresi karanlık ve soluk. Geçiş yumuşak: ışık kenardan dışarı taşar, uzaklaştıkça kararır (`odak`, `odakM`; örnek `sahneler/salon.js`).
   - **Dış mekân** (dinlenme tesisi, çeşme, otogar): bu odak karartması kullanılmaz. Işık kendi kaynaklarından gelir (lamba, tabela, pencere, ay, gün), saat ve havaya göre kurulur. Örnek dinlenme tesisi.
6. **Referans verildiyse ona sadık kal,** kafadan nesne ekleme.
7. **Sıra:** önce durağan görsel, onaydan sonra video. Video her zaman üçlü gider: video, kapak, açıklama.

Ölçü örneği dinlenme tesisi videosudur (`film/planlar/tesis-guz-genis.json`). Yeni sahnenin görselini göndermeden önce onun karesiyle yan yana koy: piksel boyu ve netlik aynı görünmeli.

Ayrıntı: film için `yonetmen`, sahne ve motor için `izometrik-piksel-motoru` skill'i.
