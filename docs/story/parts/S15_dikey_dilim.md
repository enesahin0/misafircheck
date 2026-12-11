<a id="s15"></a>
## 15. Dikey dilim — P1–P3 ve bir yan görev, tam diyalogla

> **Bu bölüm kitabın “çalışan örneğidir.”** Altmış üç Perde’nin hepsini diyalog olarak yazmak aylar sürer; ama *bir dilimi uçtan uca, tüm dallarıyla* yazmak kitabın vaadini sınar: Perde kartı → sahne → diyalog düğümü → veri → doğrulayıcı. Dilim **kitabın geri kalanının kalitesini garanti etmez**; yalnız **biçimi ve yöntemi** kanıtlar.

### 15.1 Dilim neye yarar?

1. **Yazarlara hedef:** ritim, ton, köken varyantı, dört tonlu seçenek, ipucu sunumu, kapanış kancası — hepsi *çalışan veriyle* gösterilir (§17.10’daki atölye süreci bu dilimle denenir).
2. **Geliştiriciye test girdisi:** diyalog çalışma zamanını (WP-4) {{VAL:dlg_nodes}} düğümlük, gerçek bir veriyle sınarsınız; düğüm modeli kanonun `DialogueLine` modelinden *daha zengindir*, bu yüzden “asgari çalışma zamanı” burada tanımlanır (§14.2.5).
3. **Doğrulayıcılara gerçek veri:** D01–D13 denetimleri (aşağıda) kâğıt üstünde değil, *bu* düğümlerde koşar.
4. **Gerçek ilk deneyim:** P1–P3 ve yan görev birlikte oyuncunun **ilk ≈ {{VAL:dlg_read_min}} dakikasıdır** (salt metin okuma süresi; zanaat ve yolculuk dahil değildir).

### 15.2 Kapsam

{{GEN:dilim_ozet}}

Toplam **{{VAL:dlg_nodes}} düğüm, {{VAL:dlg_choices}} oyuncu seçeneği, ≈ {{VAL:dlg_words}} sözcük** (tüm dallar dahil; bir oyuncunun tek yolculukta okuyacağı kısım daha azdır). İlk üç ana diyalog, kendi Perde’lerinin sözcük bütçesinin **≥ %50’sini** karşılar (D13). Yan görev **`q_uyku_sivas`** (“Sedef’in Annesi”) iki NPC diyaloğundan oluşur: Defne’nin şifaiye bahçesi ve Hatice’nin demir kapısı; görev yapısı `quests_vs.json` içindedir ve §14.2.4’teki *`npc_offered`* türünü örnekler.

### 15.3 Gösterim ve biçim

Aşağıdaki metin, `dialogues_vs.json`’un **okunabilir dökümüdür** (betik tarafından üretilir; elle yazılmamıştır):

| Gösterim | Anlamı |
|---|---|
| `n03` | Düğüm kimliği (diyalog içinde benzersiz) |
| *italik cümle* | Anlatıcı (`speaker: "narrator"`) |
| **Hagop:** “…” | NPC konuşması (`speaker: "npc_…"`) |
| `▸ [Merhamet]` “…” | Oyuncu seçeneği + **ton etiketi** (Merhamet / Kurnazlık / Hikmet / Yiğitlik); ton, oyuncunun *kimliğini* ölçer, doğru/yanlış değildir |
| `→ n04` | Sonraki düğüm |
| `↳ etki:` | Düğümün **efektleri** (kapalı sözlük, §14.6): `ipucu`, `bayrak`, `özellik`, `ilişki`, `akçe`, `eşya`, `düğüm aç`, `görev`, `Perde tamam`, `cue` |
| `↳ yönlendirme:` | **Koşullu `route`**: ilk eşleşen kazanır; sonuncusu koşulsuz varsayılandır (D08) |

Aynı verinin ham JSON’u — köken varyantı ve efektlerle birlikte açılış düğümü (`n01`) — şudur:

{{GEN:dilim_json_ornek}}

**Bu örnekte görülenler.** (1) *Efekt* düğümün kendisine bağlıdır (`cue`: sahne sunumu; `give_item`: pusula kapağı). (2) `route` **oyuncuya sormaz**; kökene göre sessizce üç kısa düğümden birine gider, sonra **aynı düğümde birleşir** (`n02`). (3) `choices: []` — seçeneği olmayan düğüm `route` ile yürür; seçenek isteyen düğüm `choices` taşır. (4) `textKey` yalnızca anahtardır; metin `tr_dialogue_vs.json`’dadır (§14.7).

### 15.4 Tam diyaloglar

{{GEN:dilim}}

### 15.5 Dilimin doğrulaması

{{GEN:dilim_dogrulama}}

**Ne doğrulandı:** grafın bütünlüğü (her düğüm ulaşılır, her düğümden çıkış vardır), kapalı sözlük, sınırlar (≤ 140 / ≤ 90 karakter), D02 seçeneklerinin karar tablosuyla özdeşliği, “Konsey” adının erken sızmaması, sözcük bütçesi.
**Ne doğrulanmadı:** *tonun iyi olduğu*, **mizahın tuttuğu**, seslerin ayırt edildiği (yalnız yazım listesiyle, §17.11), seçeneklerin *oyuncuya anlamlı hissettirdiği*, metnin küçük ekranda sığdığı (T9). Bunlar **okuma/oyun testi** işidir.

### 15.6 Dilimden çıkan yazım kalıpları (şablon olarak kullanın)

Aşağıdaki sekiz kalıp *dilimde gerçekten kullanılmıştır*; kalan 60 Perde’yi yazarken aynı kalıpları tekrar kullanmak hem maliyeti hem tutarsızlığı düşürür.

| # | Kalıp | Dilimde nerede | Neden işe yarar |
|---|---|---|---|
| 1 | **Köken varyantı → birleşme**: `route` kökene göre 3 kısa düğüm, sonra tek düğüm | `dlg_sp01_pusula_dondu` `n01` | Üç köken için üç sahne yazmak yerine **üç cümle**; maliyet ≈ +2 düğüm |
| 2 | **Tona göre cevap, sonra birleşme** (“şişe boynu”) | `n03` → `n03a/b/c` → `n04` | Dallanma *oyuncuya bir cevap borçlanır*, ama akış tek kalır; her ton ≈ +1 düğüm |
| 3 | **Kapılı seçenek + `lockedTextKey`** | `dlg_sp02_muhurlu_zarf` `n14` (≥ 60 akçe), `dlg_sp03_kekik_murekkep` `n04` (4 kekik) | Oyuncu *neden seçemediğini* okur; kapalı seçenek gizlenmez |
| 4 | **Karar = bayrak + özellik + ilişki** | D02: `dlg_sp02_muhurlu_zarf` `n14` (üç ton) → her dalın efekt düğümü (`flag_ruhsat_*`, özellik, ilişki) | Kararın hem *dünyada* (bayrak) hem *kişide* (özellik, ilişki) izi vardır (E-03) |
| 5 | **Aynı konuya iki tutum, bayrakla** | `dlg_sp02_muhurlu_zarf` `n20` `c3`/`c4`: `flag_ruhsat_hagop_kefil` var/yok | Önceki karar sonraki sahnede *farklı bir satır* üretir (yankı, ucuz) |
| 6 | **`once: true` ile “tüket” seçenek** | `dlg_sp03_kekik_murekkep` `n09`; `dlg_sp02_muhurlu_zarf` `n20` | Aynı soru tekrar sorulmaz; sahne döngüye girmez (D03) |
| 7 | **İpucu: sunum ≠ veri** | `cue` + `add_clue` iki ayrı efekt | Sunum (kar, ışık, ses) oyuna, ipucu Defter’e; ikisi bağımsız değişir |
| 8 | **Perde bitişi = `complete_perde` + kanca** | Her ana diyaloğun son düğümü | Ödül/açılım *Perde kartından* gelir (V14–V16); diyalog yalnızca *tetikler* |

> **Yazım notu.** Dilimin her sahnesi bir **amaç + engel + taktik** üçlüsüne dayanır (K3, §6.15); Hagop’un “soruyu soruyla yanıtlaması” ve Mahmut’un “usulen”i **ses imzasıdır** (§6.16). Başka bir karakter ya da Perde yazarken *kartı* (§6.10–§6.11) ve *sahne kartını* (§6.15) açın; dilimi *taklit* etmeyin, **kalıbını** alın.
