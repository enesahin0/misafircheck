# Kutucuk önizleyici: alttan açılan diyalog kutusunu telefonda oynatılabilir tek HTML dosyasına çevirir.
# Kullanım:  python3 -I docs/story/onizleme/build_onizleme.py <çıktı.html>      (Pillow gerekir)
# UYARI: içindeki P53 "YENİ" metni kullanıcı tarafından REDDEDİLEN pilottur (şerbet/kefil saçması);
#        yalnız mekanizma içindir, metni örnek alma. Yeni sahne için aşağıdaki NEW bölümünü değiştir.
#        Portreler docs/figures/set_audit_portraits.png'den kırpılır; arka plan yer tutucudur.
# -*- coding: utf-8 -*-
"""Tek sahnelik kutucuk önizlemesi: Sırrın Sofrası (P53). Eski metin veriden, yeni metin elle.
Portreler projenin kendi set_audit_portraits.png sayfasından kırpılır (152x152)."""
import json, base64, io, os, sys
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..") + os.sep
OUT = os.path.dirname(os.path.abspath(__file__)) + os.sep   # template.html burada

# ---- portreler (set_audit sayfasındaki 2. satır: local_dursun, …, local_zeynep, rare_belkis)
sheet = Image.open(ROOT + "figures/set_audit_portraits.png").convert("RGB")
cells = {"ali": (4, 192), "selin": (484, 192), "belkis": (644, 192)}
portraits = {}
for k, (x, y) in cells.items():
    buf = io.BytesIO()
    sheet.crop((x, y, x + 152, y + 152)).save(buf, "PNG", optimize=True)
    portraits[k] = "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()

# ---- ESKİ: ana diyalogdan olduğu gibi (n35c → n41)
D = {d["id"]: d for d in json.load(open(ROOT + "story/data/dialogues_ana.json", encoding="utf-8"))}
T = json.load(open(ROOT + "story/data/tr_dialogue_ana.json", encoding="utf-8"))
T = T.get("tr", T)
d = D["dlg_sp53_sirrin_sofrasi"]
WHO = {"belkis": "belkis", "akdeniz_kaya_kardesi": "ali", "akdeniz_defne_kuzeni": "selin", "narrator": "cap"}
old_ids = ["n35c", "n35c2", "n35c3", "n35c4", "n35c5", "n35c6", "n36", "n36b", "n37a", "n38", "n39",
           "n40", "n40m", "n40h", "n40y", "n40k", "n41"]
tones = {"n35c5": None}
old = {}
for nid in old_ids:
    nd = d["nodes"][nid]
    sp = WHO[nd["speaker"].replace("npc_", "")]
    node = {"w": sp, "t": T[nd["textKey"]]}
    ch = [c for c in nd.get("choices", []) if c["textKey"] != "common.continue"]
    cont = [c for c in nd.get("choices", []) if c["textKey"] == "common.continue"]
    if ch:
        node["c"] = [{"t": T[c["textKey"]], "tone": c.get("tone") or "hikmet", "n": c["next"]} for c in ch]
    elif cont:
        node["n"] = cont[0]["next"] if cont[0]["next"] in old_ids else None
    else:                                   # route düğümü (n36b): bayraklı yol n37a
        node["n"] = "n37a"
    old[nid] = node

# ---- YENİ: kutucuk için yazılmış (aynı olaylar, aynı seçenekler; kısa, düz konuşma)
Q = "‘"; q = "’"
new = {
 "b1": dict(w="belkis", t="Oyumu veremem. Sana verdiğim iş bitmedi.", n="b2"),
 "b2": dict(w="belkis", t="Çekimserim. Deftere ‘katılmadı’ yazsınlar. Şerbeti verdim, kapıyı tam açmadım.", n="b3"),
 "b3": dict(w="ali", t="Duydum. Çekimser kalmak da bir sözdür, misafir. Bu sofrada kimseden hesap sorulmaz.", n="k1"),
 "k1": dict(w="cap", t="Pusulada Belkıs’ın ışığı ne yanıyor ne sönüyor.", c=[
     dict(t="Seni zorlamam. Şerbet de bir iyilik sayılır.", tone="merhamet", n="r1a"),
     dict(t="Çekimser ‘karşı’ demek değil. Öyle yazılsın.", tone="hikmet", n="r1b")]),
 "r1a": dict(w="belkis", t="Şerbet oy sayılmaz ama iyilik sayılır. Kabul ediyorum.", n="s1"),
 "r1b": dict(w="belkis", t="Yazarlarsa yazarlar. Karşı olmadığımı ben biliyorum, taş da biliyor.", n="s1"),
 "s1": dict(w="selin", t="Ben de söz vereyim: tarifi tezgâhlarımda bedava dağıtırım. İlk kâse Defne’ye.", n="s2"),
 "s2": dict(w="selin", t="Ona ‘ne yapıyorsun?’ diye değil, ‘nasıl yardım edeyim?’ diye soracağım.", n="k2"),
 "k2": dict(w="cap", t="Ali kazanın yanına çömelip elini havada gezdiriyor.", n="a1"),
 "a1": dict(w="ali", t="Dördüncü gün sana anlatmıştım, misafir. Bu sefer Belkıs da Selin de duysun.", n="a2"),
 "a2": dict(w="ali", t="Konsey kefili deftere yazar, kapıyı yazmaz. Kara Kış’tan sonra kâtipler ikinci kez geldi.", n="a3"),
 "a3": dict(w="ali", t="‘Kapı açık kalabilir,’ dediler, ‘ama bir kefil avucunu bassın.’", n="a4"),
 "a4": dict(w="ali", t="Ben ‘basmam’ dedim. Oğlum benden önce davrandı: ‘Baba, kapı açık kalsın.’", n="a5"),
 "a5": dict(w="ali", t="Avucunu bastı. Üçüncü gün uyudu.", n="a6"),
 "a6": dict(w="ali", t="Kapıyı açık tuttum ama bedelini söylemedim. Oğlumu sattım mı, misafir? Hâlâ bilmiyorum.", c=[
     dict(t="Ona kimse ‘istiyor musun?’ diye sormadı. Bu yük sana da haksız bindi.", tone="merhamet", n="r2a"),
     dict(t="Kapıyı kâğıt değil, oğlun açık tuttu. Suç onda değil, kâğıtta.", tone="hikmet", n="r2b"),
     dict(t="O kâğıdı bastıran eli Muhakeme’de bulacağım.", tone="yigitlik", n="r2c"),
     dict(t="Kâğıtta hangi mühür vardı? Muhakeme’de işe yarar.", tone="kurnazlik", n="r2d")]),
 "r2a": dict(w="ali", t="Sormadılar… Bunu bir kez duymak, yirmi dört kışa değdi.", n="e1"),
 "r2b": dict(w="ali", t="Suç kâğıtta… Bir daha söyle, misafir; kulağım alışsın.", n="e1"),
 "r2c": dict(w="ali", t="Bul. Ama önce şerbeti götürelim. Hesap sormak yarına kalır.", n="e1"),
 "r2d": dict(w="ali", t="Kırmızıydı, altında ad yoktu. Balmumu, mürekkep, soğuk bir el kokusu kaldı bende.", n="e1"),
 "e1": dict(w="ali", t="Bir kâse şerbet götüreceğim.", n="e2"),
 "e2": dict(w="ali", t="Yirmi dört yıldır yoğurt suyuyla yaşıyor. İlk kez tatlı bir şey tadacak.", n=None),
}
for k, v in new.items():
    assert len(v["t"]) <= 100, (k, len(v["t"]))
    for c in v.get("c", []):
        assert len(c["t"]) <= 90, (k, c["t"])

data = {
    "portraits": portraits,
    "names": {"belkis": "Belkıs", "ali": "Ali", "selin": "Selin"},
    "title": {"h": "Sırrın Sofrası", "s": "Gülek Hanı’nın arkası · alçak sofra"},
    "eski": {"start": "n35c", "nodes": old},
    "yeni": {"start": "b1", "nodes": new},
}
tpl = open(OUT + "template.html", encoding="utf-8").read()
html = tpl.replace("__DATA__", json.dumps(data, ensure_ascii=False).replace("</", "<\\/"))
open(sys.argv[1], "w", encoding="utf-8").write(html)
print("yazıldı", len(html) // 1024, "KB; eski", len(old), "düğüm; yeni", len(new), "düğüm")
