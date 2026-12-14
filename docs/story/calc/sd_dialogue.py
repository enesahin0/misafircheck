# -*- coding: utf-8 -*-
"""Dikey dilim: Perde 1–3 ve bir yan görev (q_uyku_sivas) tam diyalog olarak.
VERI-SEMALARI §8 (dialogues.json) biçimine dönüştürülür; metin tr sözlüğüne ayrılır.
Kurallar: her satır <= 140 karakter; konuşmacı 'narrator' ya da npc kimliği; seçenek etiketi ton taşır.
[P] = VERI-SEMALARI’nda var, [Ö] = bu kitabın önerdiği yeni alan/etki."""

D = {}


def new(did, short, npc, perde, title, node, start, note="", grp="vs", quest=None, mode=None):
    """grp: 'vs' = dikey dilim, 'ana' = ana hikâye diyalogları (sd_dlg_k*.py); quest: yan görev kimliği; mode: tanik|topluluk|…"""
    D[did] = dict(id=did, short=short, npcId=npc, perde=perde, title=title, nodeId=node, start=start, note=note, nodes={}, order=[], grp=grp, quest=quest, mode=mode)
    return D[did]


def N(d, nid, speaker, text, then=None, ch=None, route=None, eff=None, style=None, scene=None):
    assert nid not in d["nodes"], (d["id"], nid)
    d["nodes"][nid] = dict(id=nid, speaker=speaker, text=text, then=then, ch=ch or [], route=route, eff=eff or [], style=style, scene=scene)
    d["order"].append(nid)


def C(text, nxt, tone=None, cond=None, eff=None, once=False, tk=None, lock=None):
    return dict(text=text, next=nxt, tone=tone, cond=cond, eff=eff or [], once=once, tk=tk, lock=lock)


# ---- etki kurucuları
def rel(npc, v): return {"type": "add_relationship", "npcId": npc, "value": v}                     # [P]
def flag(f): return {"type": "set_world_flag", "flag": f}                                            # [P]
def clue(c): return {"type": "add_clue", "clueId": c}                                                # [P]
def advq(q, st): return {"type": "advance_quest", "questId": q, "toStage": st}                     # [P]
def trait(t, v): return {"type": "add_trait", "trait": t, "value": v}                              # [Ö] (alignment 3 eksen → 4 özellik)
def give(i, n=1): return {"type": "give_item", "itemId": i, "qty": n}                              # [Ö]
def take(i, n=1): return {"type": "take_item", "itemId": i, "qty": n}                              # [Ö]
def gold(n): return {"type": "add_gold", "value": n}                                               # [Ö]
def unlock(n): return {"type": "unlock_node", "nodeId": n}                                         # [Ö]
def startq(q): return {"type": "start_quest", "questId": q}                                        # [Ö]
def pendq(q): return {"type": "pend_quest", "questId": q}                                          # [Ö]
def cue(c): return {"type": "cue", "id": c}                                                        # [Ö] sunum ipucu (ses/animasyon)
def done(p): return {"type": "complete_perde", "perdeId": p}                                       # [Ö]
def toast(k): return {"type": "toast", "textKey": k}                                               # [Ö]


# ---- koşul kurucuları (hepsi [Ö], yalnız minSkill [P])
def c_origin(o): return {"origin": o}
def c_item(i, n=1): return {"hasItem": {"itemId": i, "qty": n}}
def c_flag(f): return {"worldFlag": f}
def c_noflag(f): return {"notWorldFlag": f}
def c_gold(n): return {"minGold": n}
def c_clue(c): return {"hasClue": c}                                                              # [Ö] ipucu koşulu
def c_skill(s, n): return {"minSkill": {s: n}}                                                     # [P] VERI-SEMALARI §7 biçimi
def c_trait(t, n): return {"minTrait": {t: n}}                                                     # [Ö]
def c_rel(npc, n): return {"minRelationship": {npc: n}}                                            # [Ö] S14 §14.2.4 biçimi


def bekle(): return {"type": "cue", "id": "perde_bekliyor"}                                       # [Ö] kapı koşulu eksik: diyalog Perde’yi bitirmeden kapanır


# ---- yan görev tanımı (yalnız ‘ana’ grup: build_dialogue.py ana → quests_ana.json). Başlık, veren, bölge ve Perde bağı
# yan görev kartından (sd_side.py) gelir; burada yalnız aşama yapısı ve bağlı diyaloglar yazılır. q_uyku_sivas (vs) elle yazılıdır.
QD = {}


def quest(qid, short, node, stages, pre=None, cast=()):
    """node: verenin harita düğümü; pre: ek öncüller {'minRelationship': {npc: n}, 'minSkill': {beceri: n}, 'requiresFlags': [bayrak]}
    (storyPerde kartın ‘avail’ alanından üretilir); cast: bu görevin diyaloglarında konuşabilecek NPC’ler (anlatıcı hariç)."""
    assert qid not in QD, qid
    QD[qid] = dict(id=qid, short=short, node=node, stages=list(stages), pre=dict(pre or {}), cast=list(cast))
    return QD[qid]


def stage(sid, obj, req=None, branches=None, flags=(), rep=None, traits=None, items=(), gold=0):
    """Aşama: ya tek `req` (isteğe bağlı flags/rep/traits/items/gold = aşama tamamlanınca) ya da `branches` (any_of).
    Aşama kimliği `st_<sıra>_<ad>`; son aşamadan sonraki sanal aşama `st_<n+1>_done`dır (advance_quest ile varılır)."""
    assert (req is None) != (branches is None), ("stage: ya req ya branches", sid)
    return dict(id=sid, obj=obj, req=req, branches=list(branches or []), flags=list(flags), rep=dict(rep or {}), traits=dict(traits or {}), items=list(items), gold=gold)


def branch(bid, label, req, flags=(), rep=None, traits=None, items=(), gold=0):
    return dict(id=bid, label=label, req=req, flags=list(flags), rep=dict(rep or {}), traits=dict(traits or {}), items=list(items), gold=gold)


# gereksinim kurucuları (VERI-SEMALARI §7 türleri + kitabın dört eki; hepsi [Ö] biçim önerisi)
def r_talk(npc, dlg): return {"type": "talk_npc", "npcId": npc, "dialogueId": dlg}
def r_wait(days): return {"type": "wait_days", "days": days}                                       # [Ö] n simüle gün (yalnız q_kefalet_aydin, q_uyku_mersin)


def r_all(npc, dlg, items=(), gold=0):
    """Eşya ve/veya akçe teslimi + diyalog: items = [(eşya, adet), …]."""
    r = {"type": "all_of"}
    if items:
        r["items"] = [dict(itemId=i, qty=n) for i, n in items]
    if gold:
        r["gold"] = gold
    r["talk"] = dict(npcId=npc, dialogueId=dlg)
    return r


# =====================================================================================================
# PERDE 1 — Pusulanın Döndüğü Gece
# =====================================================================================================
d = new("dlg_sp01_pusula_dondu", "sp01", "npc_hanci_hagop", "sp_01_pusula_dondu", "Pusulanın Döndüğü Gece", "node_sultan_hani", "n01",
        "Köken varyantı (3), Hızır izi 1, Mahmut’un ilk sayımı; kanca: mühürlü zarf.")
N(d, "n01", "narrator", "Fırtına gökyüzünü kapı gibi yere indirmiş. Sultan Hanı’nın kapısını omzunla itip içeri düşersin.",
  route=[dict(cond=c_origin("blacksmithApprentice"), next="n01a"), dict(cond=c_origin("youngCaravaneer"), next="n01b"),
         dict(cond=c_origin("travelingHerbalist"), next="n01c"), dict(cond=None, next="n01a")],
  eff=[cue("han_kapisi_kar"), give("item_pusula_kapagi", 1)], scene=("1", "Han kapısı"))
N(d, "n01a", "narrator", "Murad senin ustandı. Heybendeki kapağı o döktü; çekiç izini karanlıkta bile tanırsın: üç vuruş, bir bekleyiş.", then="n02")
N(d, "n01b", "narrator", "Murad ilk kervan ruhsatının kefiliydi. Kefil ‘öldüğü’ gün ruhsatın da askıya düştü; köşesi hâlâ cebinde.", then="n02")
N(d, "n01c", "narrator", "Murad’ın otlarını yıllarca sen sattın. El yazısını da, mürekkebinin kekik kokusunu da hiç unutmadın.", then="n02")
N(d, "n02", "narrator", "Heybede Murad’ın pirinç pusula kapağı var. Üç yıldır sessiz; iğnesi bir kez bile kıpırdamadı.", then="n03")
N(d, "n03", "npc_hanci_hagop", "Kapıyı kapat evlat. Kış içeri girerse çorbamı o içer, parasını ben ödemem.",
  ch=[C("Önce bir çay, Hagop Usta. Sorularım çaydan sonra.", "n03a", tone="merhamet"),
      C("Han dolu görünüyor. Bir köşe ile bir kâse kaç akçe?", "n03b", tone="kurnazlik"),
      C("Pusulam üç yıl sonra ilk kez kıpırdadı.", "n03c", tone="hikmet")])
N(d, "n03a", "npc_hanci_hagop", "Çay taze. Soru bayat mı taze mi, ona göre. Otur; ocağa yakın, kapıya uzak.", then="n04")
N(d, "n03b", "npc_hanci_hagop", "Köşe bedava, kâse yarım akçe. Dürüstlük bedava değil; onu sonra hesaplarız.", then="n04")
N(d, "n03c", "npc_hanci_hagop", "Pusulalar kıpırdamaz evlat; ya yön gösterir ya paslanır. Göster bakalım.", then="n04")
N(d, "n04", "narrator", "Kapağı avucuna alırsın. Camın altındaki iğne üç yıl sonra ilk kez dönmeye başlar; her turda aynı yere takılır: mahzene.",
  eff=[cue("igne_doner"), clue("clue_pusula_isinir")], then="n05", scene=("2", "Dönen iğne"))
N(d, "n05", "narrator", "Kapağın arkasında Murad’ın yazısı: KİMSEYE GÜVENME. Sözün ardında bir çizik var; biri bir sözcüğü daha kazımış gibi.",
  eff=[clue("clue_kapak_cizik")], then="n06")
N(d, "n06", "narrator", "Hagop elindeki bardağı yavaşça tezgâha bırakır. Yüzündeki renk bardağın içine iner.", then="n07")
N(d, "n07", "npc_hanci_hagop", "Onu açıkta tutma. Bu handa her gece biri saymaya gelir.",
  ch=[C("İğne mahzene dönüyor. Han’ın altında ne var?", "n08", tone="hikmet"),
      C("Anlaşıldı. Gözüm kapıda, elim cebimde.", "n09", tone="kurnazlik")])
N(d, "n08", "npc_hanci_hagop", "Taş.", then="n08b")
N(d, "n08b", "narrator", "Hagop soruyu soruyla karşılamadı. Onu tanıyan biri için bu, bir itirafa en yakın şeydi.", then="n09")
N(d, "n09", "narrator", "Kapağı heybeye indirirsin. Uzun masanın başında biri kısa, usulen bir öksürük bırakır.", then="n10", scene=("3", "Sayım"))
N(d, "n10", "narrator", "Mahmut Efendi kâğıtlarının başında oturuyor. Önündeki mum kırmızı; kokusu, içeri girdiğin andan beri burnunda.", then="n11")
N(d, "n11", "npc_mahmut", "Efendiler, usulen sayım! Ruhsat Heyeti adına. Kefili olmayan yolcu bu gece handa kalamaz; telaşa gerek yok, usulen.", then="n12")
N(d, "n12", "narrator", "On bir yüz aynı anda yere bakar. Köşede, yeşil hırkasını başına çekmiş bir yolcu titriyor; önünde ne kâse var ne bardak.", then="n13")
_c13_borek = C("Hagop Usta, köşedeki yolcuya bir börek ver. Tabağı ben götürürüm.", "n14a", tone="merhamet", tk="dlg.sp01.n13.c1")
_c13_gormezden = C("Sayım bitene dek kimsenin gözüne batma. Kâsene bak.", "n14b", tone="kurnazlik", tk="dlg.sp01.n13.c2")
N(d, "n13", "narrator", "Hagop tezgâhın üstünden sana bakıyor. Bakışı bir soru değil; ama cevabını bekliyor.",
  ch=[_c13_borek, _c13_gormezden, C("Yolcuya dikkatle bak.", "n13h", tone="hikmet")])
N(d, "n13h", "narrator", "Hırkasında tek tanecik kar yok. Bu fırtınadan gelen birinin üstü ıslak olurdu; onunki kupkuru.", then="n13b")
N(d, "n13b", "narrator", "Hagop hâlâ bekliyor.", ch=[_c13_borek, _c13_gormezden])
N(d, "n14a", "npc_hanci_hagop", "Börek benden. Tabağı sen taşı; ben taşırsam sayım memuru bunu ‘hizmet’ diye yazar.", then="n14a2")
N(d, "n14a2", "narrator", "Tabağı köşeye götürürsün. Yolcu başını kaldırmaz; ama tabağa eli değer değmez titremesi durur.", then="n14a3")
N(d, "n14a3", "narrator", "Döndüğünde tabak boş. Kenarında, kış ortasında, taptaze bir yeşil filiz duruyor.",
  eff=[flag("flag_hizir_1"), trait("merhamet", 4), cue("hizir_filiz")], then="n15")
N(d, "n14b", "narrator", "Yolcu başını hırkasına gömer. Ocak yanmaya devam eder; kâsen sıcak, ama bir yerde eksik kalır.",
  eff=[trait("kurnazlik", 2)], then="n15")
N(d, "n15", "narrator", "Mahmut masalar arasında dolaşır, her yüze usulen bir bakar. Sana geldiğinde bir adım yavaşlar.",
  route=[dict(cond=c_flag("flag_hizir_1"), next="n16a"), dict(cond=None, next="n16b")])
N(d, "n16a", "npc_mahmut", "Köşedeki yolcuya tabak taşıyan sizdiniz. Hayırseverlik kayda geçer; hayırseverin kefili de aranır, usulen.", then="n16b")
N(d, "n16b", "npc_mahmut", "Kayıtlarda Murad Usta’nın bir çırağı vardı; kayıtlar eksik. Eksikler usulen tamamlanır: yarın konuşuruz.", then="n17")
N(d, "n17", "npc_mahmut", "Ben kayıtlarımı tamamlayacağım. İyi geceler efendiler; usulen.", then="n17b")
N(d, "n17b", "narrator", "Mahmut mumunu alıp merdivene yürür. Kırmızı mumun kokusu, kendisinden sonra da bir süre salonda kalır.",
  eff=[cue("kirmizi_mum_koku")], then="n18", scene=("4", "Zarf"))
N(d, "n18", "narrator", "Han yavaş yavaş susar. Hagop tezgâhın altından, kekik yeşili mumla mühürlenmiş bir zarf çıkarır.", then="n19")
N(d, "n19", "npc_hanci_hagop", "Üç yıldır bu zarfı sana vermemek için her sabah yeni bir bahane buldum. Pusula döndüğüne göre bahanem bitti.",
  ch=[C("Üç yıl neden bekledin?", "n20a", tone="hikmet"),
      C("Bu zarf sana ağır gelmiş, Hagop Usta.", "n20b", tone="merhamet"),
      C("Ver zarfı.", "n21")])
N(d, "n20a", "npc_hanci_hagop", "Çünkü Murad ‘pusula döndüğünde’ dedi; ne önce ne sonra. Sözümü tuttum; sözün ağırlığı bana ait olsun diye.", then="n21")
N(d, "n20b", "npc_hanci_hagop", "Ağırlık, taşıyan taşıyana kadar ağırdır. Al şunu; bu gece artık senin omzunda.", eff=[rel("npc_hanci_hagop", 2)], then="n21")
N(d, "n21", "npc_hanci_hagop", "Bir de şunu al: Murad’ın bende emaneti, kış harcı. Otuz akçe; faizsiz, bedelsiz. Şimdilik.", eff=[gold(30)], then="n22")
N(d, "n22", "narrator", "Mührü kırmadan avucunda tartarsın: bir örs, üç çizgi. Dışarıda fırtına; içeride kekik kokan bir sessizlik.",
  eff=[done("sp_01_pusula_dondu")])

# =====================================================================================================
# PERDE 2 — Mühürlü Zarf (Karar D02: Han ruhsatı)
# =====================================================================================================
d = new("dlg_sp02_muhurlu_zarf", "sp02", "npc_hanci_hagop", "sp_02_muhurlu_zarf", "Mühürlü Zarf", "node_sultan_hani", "n01",
        "Mektup L1; Karar D02 (3 seçenek); Hagop’un ak damgası; son satır buharla; kanca: Gökçepınar’da Defne.")
N(d, "n01", "narrator", "Han uykuya yatmış; ocak közde. Hagop zarfı tezgâha koyar, mumu yakar. Kekik yeşili mühür çatlar: bir örs, üç çizgi.",
  eff=[cue("zarf_acilis")], then="n02", scene=("1", "Murad’ın mektubu (L1)"))
N(d, "n02", "narrator", "İki sayfa var. Üstteki, Murad’ın bildiğin el yazısıyla.", eff=[clue("clue_murad_el_yazisi")], then="n03")
N(d, "n03", "npc_murad", "Evlat, bunu okuyorsan pusula dönmüştür ve ben yanılmışım: kapıların kazılmasına bir yıl daha vardı sandım.", style="letter", then="n04")
N(d, "n04", "npc_murad", "Ana yola henüz çıkma. Önce Gökçepınar’da Defne’yi bul. Elin demirle konuşuyor; dilini de öğren.", style="letter", then="n05")
N(d, "n05", "npc_murad", "Bozkır Kurtları’na güvenme. Hagop’a güven, ama onu sıkıştırma: sözünün ağırlığı sana değil, ona ait.", style="letter", then="n06")
N(d, "n06", "npc_murad", "‘Kimseye güvenme’ demiştim sana bir zamanlar. Yarısı doğruydu. Öbür yarısını yazmaya vaktim olmadı. — M.", style="letter", then="n07")
N(d, "n07", "narrator", "Hagop mektuba bakmamak için ocağa dönmüş; ama kulakları ikinizin arasında.",
  ch=[C("Mektubu Hagop’a oku.", "n07a", tone="merhamet"),
      C("Mektubu cebine kaldır.", "n07b", tone="kurnazlik")])
N(d, "n07a", "npc_hanci_hagop", "Beni yazmış ha. Kırk yıldır böyle: hem över hem yük bindirir. Sağ ol; sır yalnız taşıyana ağır gelir.", eff=[rel("npc_hanci_hagop", 3)], then="n08")
N(d, "n07b", "npc_hanci_hagop", "Haklısın, mektup senin. Yalnız bil: saklanan her şey bir gün birine sorulur.", then="n08")
N(d, "n08", "narrator", "Kapı bir kez, usulen çalınır. İçeri kar ve kırmızı mum kokusu girer.",
  route=[dict(cond=c_flag("flag_hizir_1"), next="n09a"), dict(cond=None, next="n09b")], eff=[cue("kirmizi_mum_koku")], scene=("2", "Ruhsat tehdidi (Karar D02)"))
N(d, "n09a", "npc_mahmut", "Köşedeki yolcuya tabak taşıyan sizdiniz. Hayırseverlik kayda geçer, usulen.", then="n10")
N(d, "n09b", "npc_mahmut", "Geç saatte kusura bakmayın. Ruhsat sayımında bir eksiklik fark ettim.", then="n10")
N(d, "n10", "npc_mahmut", "Ruhsatınız askıda, yolcu. Kefiliniz Murad Usta üç yıldır hayatta değil. Kefilsiz kervancı bu handa kalamaz.",
  route=[dict(cond=c_origin("blacksmithApprentice"), next="n10a"), dict(cond=c_origin("youngCaravaneer"), next="n10b"),
         dict(cond=c_origin("travelingHerbalist"), next="n10c"), dict(cond=None, next="n10b")])
N(d, "n10a", "npc_mahmut", "Çırak defterinde ‘Murad Usta’nın örsü’ yazılı. Ruhsatsız örs ateşi de kayıt dışıdır.", then="n11")
N(d, "n10b", "npc_mahmut", "Murad Usta kefiliniz idi; kefilin ölümü ruhsatı düşürür. Kanun böyle, ben değil.", then="n11")
N(d, "n10c", "npc_mahmut", "Murad Usta’nın otlarını satıyordunuz. Ruhsatsız ot satışı usulen yasaktır.", then="n11")
N(d, "n11", "npc_mahmut", "Üç yol var: harç altmış akçe; ya han sahibinin kefaleti; ya da ret ve rapor.", then="n12")
N(d, "n12", "npc_mahmut", "Kefalet bir yüktür, bilirsiniz. Yük taşıyanın avucunda iz bırakır.", then="n13")
N(d, "n13", "narrator", "Hagop’un çenesi kasılır. Avuçlarını tezgâhın altına çeker.", then="n14")
N(d, "n14", "npc_mahmut", "Kararınız?",
  ch=[C("Harcı öderim. Makbuzunuzu alayım. (60 akçe)", "n15a", tone="kurnazlik", cond=c_gold(60), lock="[60 akçe gerekir]"),
      C("Hagop Usta’nın kefaletini kabul ederim.", "n15b", tone="merhamet"),
      C("Ruhsatınızı reddediyorum.", "n15c", tone="yigitlik")])
N(d, "n15a", "npc_mahmut", "Makbuz altmış akçe. Mühür usulen kırmızı mumla basılır.", then="n15a2")
N(d, "n15a2", "narrator", "Makbuzun altına kırmızı mum damlar, yapışkan ve sıcak. Kokusu burnunda kalır.",
  eff=[gold(-60), flag("flag_ruhsat_ode"), trait("kurnazlik", 8)], then="n15a3")
N(d, "n15a3", "npc_hanci_hagop", "Altmış akçe… Murad’ın kesesinden Heyet’e. Yarın aynı kesenin üstüne başka bir fatura yazarlar.", then="n16")
N(d, "n15b", "npc_hanci_hagop", "Rızam var. Unutma: sen istemedin, ben verdim.", then="n15b2")
N(d, "n15b2", "narrator", "Hagop avucunu belgeye bastırır. Parmak aralarından süt rengi soluk bir ışık sızar: bir iz belirir, sonra sönmüş gibi yapar.", then="n15b3")
N(d, "n15b3", "npc_mahmut", "Kefalet kayda geçti. Avucunuzdaki iz size aittir, Hagop Usta; ağırlığı da.",
  eff=[flag("flag_ruhsat_hagop_kefil"), rel("npc_hanci_hagop", 10), trait("merhamet", 8)], then="n15b4")
N(d, "n15b4", "npc_hanci_hagop", "Avucum soğuk mu sıcak mı bilmiyorum. Sorarlarsa ‘kınadır’ derim; sen de öyle de.", then="n16")
N(d, "n15c", "npc_mahmut", "Ret kayda geçer: kefilsiz, harçsız, itirazlı. Rapor tutacağım; usulen.", then="n15c2")
N(d, "n15c2", "npc_hanci_hagop", "Evlat, kırk yıllık handa kırk bin rapor gördüm. Biri daha sıradan.",
  eff=[flag("flag_ruhsat_direnis"), flag("flag_konsey_dikkat_1"), trait("yigitlik", 8)], then="n16")
N(d, "n16", "narrator", "Mahmut gider. Kapı kapanırken kırmızı mum kokusu kar kokusuna karışır.", then="n16b", scene=("3", "Buhardaki satır"))
N(d, "n16b", "narrator", "Masadaki mum mühürde parmaksız, düz bir avuç izi kalmış. Yeni bir kalıp değil; eski bir kalıbın tekrarı.",
  eff=[clue("clue_ruhsat_damgasi")], then="n17")
N(d, "n17", "npc_hanci_hagop", "Bir çay daha mı, yoksa mektubun son satırı mı?", then="n18")
N(d, "n18", "narrator", "Mektubu semaverin buharına tutarsın. Sayfanın altında kahverengi, ince bir yazı belirir: ‘Gökçepınar’da Defne. Dağ kekiği götür.’",
  eff=[cue("buhar_satiri")], then="n19")
N(d, "n19", "npc_hanci_hagop", "Çay yalnız bir satırı çıkarır. Gerisi kekik ister. Murad hep böyle yapardı: yarısı bana, yarısı bir şifacıya.", then="n20")
N(d, "n20", "npc_hanci_hagop", "Sor evlat. Cevabı olanı söylerim; olmayanı da söylerim.",
  ch=[C("Murad bizi neden böyle sıraya dizmiş?", "n21a", tone="hikmet", once=True),
      C("Zarfı kim getirdi?", "n21b", tone="kurnazlik", once=True),
      C("Avucun… acıyor mu, Hagop Usta?", "n21c", tone="merhamet", once=True, cond=c_flag("flag_ruhsat_hagop_kefil")),
      C("Sen iyi misin, Hagop Usta?", "n21d", tone="merhamet", once=True, cond=c_noflag("flag_ruhsat_hagop_kefil")),
      C("Yola çıkıyorum.", "n22")])
N(d, "n21a", "npc_hanci_hagop", "Bir kişi saklarsa kaybolur; üç kişi saklarsa ve biri ihanet etmezse kalır. Murad bunu bilirdi.",
  eff=[trait("hikmet", 2)], then="n20")
N(d, "n21b", "npc_hanci_hagop", "Üç yıl önce bir ulak getirdi. Yüzü peçeliydi; kadın mı erkek mi, söylemem. Ayağında yayla çarığı vardı.",
  eff=[clue("clue_pecel_ulak")], then="n20")
N(d, "n21c", "npc_hanci_hagop", "Yük, taşımayı bilene hafif gelir. Ben bilirim; yalnız bil ki başkası da taşırsa daha hafif gelir.",
  eff=[rel("npc_hanci_hagop", 3)], then="n20")
N(d, "n21d", "npc_hanci_hagop", "Kırk yıllık hancıyım; iyi olmayı değil, ayakta kalmayı bilirim. Gerisini gece söyler.", then="n20")
N(d, "n22", "narrator", "Hagop tezgâha bir kese bırakır: altmış akçe. ‘Murad’ın emanetinin kalanı,’ der. ‘Gökçepınar kar altında ama patika açık.’",
  eff=[gold(60), trait("hikmet", 5), done("sp_02_muhurlu_zarf")])

# =====================================================================================================
# PERDE 3 — Gökçepınar’ın Şifalı Mürekkebi (kapı: 4 dağ kekiği)
# =====================================================================================================
d = new("dlg_sp03_kekik_murekkep", "sp03", "npc_defne", "sp_03_kekik_murekkep", "Gökçepınar’ın Şifalı Mürekkebi", "node_gokcepinar", "n01",
        "Eşya kapısı: 4 dağ kekiği (tüketilir); gizli satırlar; Şifaiye mürekkebi; Defne’nin kaçamağı; sq_oltu_muhur teklifi.")
N(d, "n01", "narrator", "Gökçepınar’ın kaynağı kışın bile donmaz; buhar taşların arasından beyaz bir nefes gibi yükselir. Defne kekik demetlerini boy boy diziyor.",
  scene=("1", "Kaynak başı"), then="n02")
N(d, "n02", "npc_defne", "Han ocağı kokuyorsun. Dumanın altında biraz da korku.",
  ch=[C("Defne… seni gördüğüme sevindim.", "n02a", tone="merhamet"),
      C("Hagop’un zarfı geldi. Son satırda senin adın var.", "n02b", tone="hikmet"),
      C("Kekik arıyorsun, ben kekik getirebilirim. Pazarlık?", "n02c", tone="kurnazlik")])
N(d, "n02a", "npc_defne", "Ben de. Önce sevinç, sonra soru: Murad’ın alışkanlığı sende de var.", then="n03")
N(d, "n02b", "npc_defne", "Göster.", then="n03")
N(d, "n02c", "npc_defne", "Pazarlık bitkiyle olmaz. Ama dinlerim.", then="n03")
N(d, "n03", "narrator", "Zarfı uzatırsın. Defne mührü görünce bir an soluğunu tutar; sonra hiçbir şey olmamış gibi kazanı karıştırır.", then="n03b")
N(d, "n03b", "npc_defne", "Önce şunu iç. Zemheri’de ıhlamur şerbeti olmadan kimse kekik başında durmaz.",
  ch=[C("Sen de iç. Elin buz gibi.", "n03c", tone="merhamet"),
      C("Şerbetin bedeli?", "n03d", tone="kurnazlik"),
      C("Elin titriyor, Defne.", "n03e", tone="hikmet")])
N(d, "n03c", "npc_defne", "Alışkınım. Ama içerim; yalnız içilen şerbet tatsız olur.", eff=[rel("npc_defne", 2)], then="n04")
N(d, "n03d", "npc_defne", "Bedeli bir söz: bir gün sakladığın bir şeyi bana da söylersin.", then="n04")
N(d, "n03e", "npc_defne", "Soğuktan. Kekikle konuşan eller böyle titrer.", then="n04")
N(d, "n04", "npc_defne", "Zarf buharda okunur; Murad’ın mürekkebi kekik ister. Dört demet dağ kekiği getirdin mi?",
  ch=[C("Getirdim. (4 dağ kekiği)", "n05", cond=c_item("item_dag_kekigi", 4), lock="[4 dağ kekiği gerekir]", eff=[take("item_dag_kekigi", 4)]),
      C("Henüz değil.", "n04x")])
N(d, "n04x", "npc_defne", "Yamaçta bol. Gün batmadan dön; buhar çabuk soğur.", then=None)
N(d, "n05", "narrator", "Kazana dört demet atarsın. Buhar zarfın üstünde dolaşır; çıplak kâğıttan kekik yeşili bir mürekkep, satır satır yüzer.",
  eff=[cue("buhar_acilim"), clue("clue_kekik_murekkep")], then="n06", scene=("2", "Buharda beliren satırlar"))
N(d, "n06", "npc_murad", "Sandık demirdendir. Eski galerinin üçüncü kirişinin altında. Anahtarı kendin döv; kimse senin yerine dövemez.", style="letter", then="n07")
N(d, "n07", "npc_defne", "Bu mürekkebi tanırım. Şifaiye kâtipleri reçete yazarken kullanır: kekik buharında okunur, nemde kaybolur.", then="n08")
N(d, "n08", "npc_defne", "Hasta kendi kaydını okumasın diye.", then="n09")
N(d, "n09", "npc_defne", "Sor.",
  ch=[C("Murad Şifaiye mürekkebini nereden bilirdi?", "n10a", tone="hikmet", once=True),
      C("Murad’ı en son ne zaman gördün?", "n10b", tone="merhamet", once=True),
      C("Sandığın yeri belli. Anahtarı nasıl dökerim?", "n10c", tone="yigitlik", once=True),
      C("Başka sorum yok.", "n11")], scene=("3", "Şifaiye mürekkebi ve kaçamak yanıt"))
N(d, "n10a", "npc_defne", "Murad her kapıdan geçmiş bir adamdı. Kimin kapısından geçtiğini ben sormadım; o da söylemedi.", then="n09")
N(d, "n10b", "npc_defne", "Üç yıl önce. Cenazesiz bir cenazeydi; ben kekik yaktım.", then="n10b2")
N(d, "n10b2", "narrator", "Murad’ın adını anarken sesi kısılır; sanki ad ağır bir kapıymış ve onu usulca kapatıyor.", then="n09")
N(d, "n10c", "npc_defne", "Sandık kolay, anahtar zor. İki demir külçe, bir parça çam odunu; ocağı sen yakacak, çekici sen sallayacaksın.", then="n10c2")
N(d, "n10c2", "npc_defne", "Dursun Usta’nın örsü bunun için var. Demircilikte sekizinci basamağa çıkmadan kalıp tutmaz.", then="n09")
N(d, "n11", "npc_defne", "Kekik için yüz on akçe: yirmi sekizi kekik, kalanı Murad’ın bende bıraktığı pay. İtiraz yok.",
  eff=[gold(110), trait("hikmet", 7)], then="n12")
N(d, "n12", "npc_defne", "Çamlıbel, Hafik, Şarkışla: üç köy, üç ağız. Murad hepsinden geçti; yol bilirler.",
  eff=[unlock("node_camlibel"), unlock("node_hafik"), unlock("node_sarkisla")], then="n13")
N(d, "n13", "npc_defne", "Bir de… elimde çatlak bir oltu taşı var; üstünde yazı. Çatlağı kapatacak bir oltu taşı getirirsen yazıyı buharda okurum.",
  ch=[C("Bulursam getiririm.", "n13a", tone="merhamet", eff=[startq("sq_oltu_muhur")]),
      C("Şimdilik yolum uzun.", "n13b", eff=[pendq("sq_oltu_muhur")])])
N(d, "n13a", "npc_defne", "Taş da senin kadar sabırlı; acelesi yok.", then="n14")
N(d, "n13b", "npc_defne", "Anlaşıldı. Taş bekler.", then="n14")
N(d, "n14", "narrator", "Zarfı uzatırken parmakları parmaklarına değer ve çabuk çekilir. ‘Sedef’e bakmam lazım,’ der; gözlerini kaçırır.",
  eff=[clue("clue_defne_kacamak_a"), cue("defne_gider")], then="n15")
N(d, "n15", "narrator", "Ardına bakmadan Şifaiye yoluna yürür. Kazanın buharı hâlâ yükseliyor; kekik kokusu bir süre daha yerinde kalır.",
  eff=[done("sp_03_kekik_murekkep")])

# =====================================================================================================
# Yan görev diyalogları — q_uyku_sivas "Sedef’in Annesi" (Perde 6’dan itibaren)
# =====================================================================================================
d = new("dlg_q_uyku_sivas_defne", "uyku_defne", "npc_defne", "sp_06_kapi_tasi", "Sedef’in Annesi — Defne", "node_sivas", "n01",
        "Yan görev teklifi (Tip B). Şifaiye bahçesi; Sedef’in ak damgası; iki şifa iksiri.")
N(d, "n01", "narrator", "Defne, Şifaiye bahçesinin duvarında, elinde boş bir sepetle bekliyor. Yüzü bir yıl yaşlanmış gibi.", then="n02", scene=("1", "Şifaiye bahçesi"))
N(d, "n02", "npc_defne", "Burada bir kız uyuyor: Sedef. On bir yaşında. Annesi her sabah kapıda bekliyor; içeri almıyorlar.", then="n03")
N(d, "n03", "npc_defne", "Sedef’in avucunda soluk bir iz var: süt rengi, mum gibi. Başka uyuyanların avucunda da aynısı, aynı yerde.", then="n04")
N(d, "n04", "npc_defne", "Annesine iki şifa iksiri götür. Kendisi öksürüyor; kızı için kapıda kış geçiriyor.",
  ch=[C("Götürürüm.", "n05", tone="merhamet", eff=[startq("q_uyku_sivas")]),
      C("Önce şu iz: ne bu?", "n04b", tone="hikmet"),
      C("Şimdi değil.", "n04c", eff=[pendq("q_uyku_sivas")])])
N(d, "n04b", "npc_defne", "Ne olduğunu bilmiyorum. Nereden geldiğini biliyorum: kırmızı mumdan. Gerisini kapıdaki kadın anlatır.", then="n04d")
N(d, "n04d", "npc_defne", "Götürür müsün?",
  ch=[C("Götürürüm.", "n05", tone="merhamet", eff=[startq("q_uyku_sivas")]),
      C("Şimdi değil.", "n04c", eff=[pendq("q_uyku_sivas")])])
N(d, "n04c", "npc_defne", "Yarın da kapıda olacak. O hep orada olur.", then=None)
N(d, "n05", "npc_defne", "Bedeli kendin söyle ona. Bu şehirde bedelsiz şeye kimse güvenmiyor.", eff=[advq("q_uyku_sivas", "st_2_hatice")], then=None)

d = new("dlg_q_uyku_sivas_hatice", "uyku_hatice", "npc_hatice", "sp_06_kapi_tasi", "Sedef’in Annesi — Hatice", "node_sivas", "n01",
        "Tema mikro-dersi: bedelsiz iyilik şüphe uyandırır; bedeli açıkça söylemek güveni açar. Tanık bayrağı: flag_tanik_sedef.")
N(d, "n01", "narrator", "Şifaiye’nin demir kapısı. Önünde yün şalına sarınmış bir kadın, kapıya dönük oturuyor. Öksürüğü uzaktan duyulur.", then="n02", scene=("1", "Demir kapının önü"))
N(d, "n02", "npc_hatice", "Bakma bana. Kapı açılmaz, ben de gitmem. Her sabah böyle.",
  ch=[C("Sana şifa getirdim. (2 şifa iksiri)", "n03", tone="merhamet", cond=c_item("item_pot_sifa", 2), lock="[2 şifa iksiri gerekir]"),
      C("Sonra gelirim.", "n02x")])
N(d, "n02x", "npc_hatice", "Gelme de bir şey değişmez; ama gelirsen kapıya bir yer daha var.", then=None)
N(d, "n03", "npc_hatice", "Bedeli ne? Bedeli olmayan şey tuzaktır; bu şehirde öğrendim.",
  ch=[C("Bedeli yok. Sadece iyileş.", "n03a", tone="merhamet"),
      C("Bedeli bir hikâye: kızını bir kez baştan sona anlat. Ben dinlerim.", "n04", tone="hikmet", eff=[take("item_pot_sifa", 2)]),
      C("Bedelini sonra konuşuruz.", "n03c", tone="kurnazlik")])
N(d, "n03a", "npc_hatice", "O zaman almam. Borçla yatmam; kızımı borç yatırdı. Bir bedel söyle, yoksa gidebilirsin.", then="n03")
N(d, "n03c", "npc_hatice", "Sonrası hep pahalı olur. Şimdi söyle ya da götür.", then="n03")
N(d, "n04", "npc_hatice", "Bunu öderim. Otur; kısa değil.", then="n05")
N(d, "n05", "npc_hatice", "Kocam ruhsat harcı için borç aldı; kervanı bir kışta battı. Kefil aradılar, bulunmadı. ‘Aile kefili’ dediler.", then="n06")
N(d, "n06", "npc_hatice", "Sedef on bir yaşında. Elini tutup mühür mumuna bastırdılar. ‘Rıza’ dediler; kızım ağlıyordu.", then="n07")
N(d, "n07", "npc_hatice", "O gece uyudu, uyandıramadım. ‘Uyku hastalığı’ dediler. Şimdi yatak bedelini kapıda ödüyorum.", then="n08")
N(d, "n08", "narrator", "Kadın anlatırken kızını şimdiki zamanla anar: ‘Sedef sarı çiçeği sever. Sedef kediye ad koyar.’ Bir kez bile ‘severdi’ demez.",
  eff=[clue("clue_yatak_bedeli_ismail")], then="n09")
N(d, "n09", "npc_hatice", "Gün gelirse bir yerde, birinin önünde söylerim. Bunu bil: söylemek benim bedelimdir.",
  eff=[flag("flag_tanik_sedef"), rel("npc_hatice", 20), advq("q_uyku_sivas", "st_3_done")], then=None)
