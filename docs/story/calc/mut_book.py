# -*- coding: utf-8 -*-
"""verify_book.py mutasyon sınaması: kasıtlı bozulmuş kopyalarda doğru denetim HATA/UYARI veriyor mu?

Kullanım:  python3 -I mut_book.py <kitap.md> <out_dizini> <parts_dizini>
(aynı bağımsız değişkenler verify_book.py ile aynıdır; geçici dosyalar sistem geçici dizininde açılır ve silinir;
 gerçek out/book_report.json'un üzerine yazılmaz). Çıkış kodu: hepsi yakalandıysa 0, değilse 1.
"""
import os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
if len(sys.argv) != 4:
    print(__doc__)
    sys.exit(2)
BOOK, OUT, PARTS = [os.path.abspath(a) for a in sys.argv[1:4]]
W = tempfile.mkdtemp(prefix="mut_book_")
text = open(BOOK, encoding="utf-8").read()

def sub1(s, old, new, count=1):
    assert s.count(old) >= 1, "mutasyon hedefi yok: %r" % old[:60]
    return s.replace(old, new, count)

def run(book_text, parts_dir=PARTS, tag="m"):
    p = os.path.join(W, tag + ".md")
    open(p, "w", encoding="utf-8").write(book_text)
    env = dict(os.environ, VERIFY_BOOK_NO_REPORT="1")
    r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "verify_book.py"), p, OUT, parts_dir],
                       capture_output=True, text=True, cwd=HERE, env=env)
    flagged = {}
    for ln in r.stdout.splitlines():
        m = re.match(r"^(B\d\d) (HATA|UYARI)", ln)
        if m: flagged[m.group(1)] = m.group(2)
    return flagged

first_table_row = re.search(r"^\| .* \| .* \|$", text, re.M)
MUT = []
MUT.append(("m01 S16 çapası silindi", "B02", sub1(text, '<a id="s16"></a>', '')))
MUT.append(("m02 tanımsız yer tutucu", "B01", sub1(text, "## 1. Yönetici özeti", "{{VAL:yok_boyle_bir_sey}}\n\n## 1. Yönetici özeti")))
# tablo satırı bozma: Perde kataloğu tablosundan bir satırın son hücresini sil
tbl = re.search(r"^(\| `IDLE_ANATOLIA_HIKAYE_KITABI\.md` \| — \| )(.*)( \|)$", text, re.M)
MUT.append(("m03 tablo satırı bir hücre eksik", "B04", text.replace(tbl.group(0), "| `IDLE_ANATOLIA_HIKAYE_KITABI.md` | — |", 1)))
# json blok bozma
jm = re.search(r"```json\n\{\n  \"id\": \"npc_hanci_hagop\",", text)
MUT.append(("m04 json bloğu geçersiz", "B05", text.replace(jm.group(0), "```json\n{\n  \"id\": \"npc_hanci_hagop\",,", 1)))
MUT.append(("m05 e-posta sızıntısı", "B09", sub1(text, "### 0.5 Bu kitabın", "iletişim: ornek.kisi@example.com\n\n### 0.5 Bu kitabın")))
MUT.append(("m06 model adı sızıntısı", "B09", sub1(text, "### 0.5 Bu kitabın", "Bu kitabı Cla" + "ude Son" + "net yazdı.\n\n### 0.5 Bu kitabın")))
MUT.append(("m07 çözülemeyen §-başvuru", "B08", sub1(text, "### 0.5 Bu kitabın", "Ayrıntı için bkz. §99.9.\n\n### 0.5 Bu kitabın")))
MUT.append(("m08 damla iddiası bozuk", "B10", re.sub(r"(§16\.9’daki \d+ damla \*\*\d+–\d+\*\* karakterdir, ortalama ≈ \*\*)(\d+)(\*\*)", lambda m: m.group(1) + "99" + m.group(3), text, count=1)))
MUT.append(("m09 Perde kartı silindi", "B12", sub1(text, "#### P33 · ", "##### P33 · ")))
MUT.append(("m10 olmayan dosya adı", "B13", sub1(text, "### 0.5 Bu kitabın", "Bkz. `hayalet_dosya.json`.\n\n### 0.5 Bu kitabın")))
MUT.append(("m11 wikipedia.com yazım hatası", "B06", sub1(text, "### 0.5 Bu kitabın", "[x](https://tr.wikipedia.com/wiki/Anadolu)\n\n### 0.5 Bu kitabın")))
# kaynakça satırı eksik: §20.5 tablosundan bir satırı sil
row = re.search(r"^\| 100 \| .*$", text, re.M)
MUT.append(("m12 kaynakça satırı silindi", "B15", text.replace(row.group(0) + "\n", "", 1)))
MUT.append(("m13 bayat ifade", "B11", sub1(text, "### 0.5 Bu kitabın", "Toplam 35–53 kişi-günü.\n\n### 0.5 Bu kitabın")))
MUT.append(("m14 tek (çift olmayan) kod çiti", "B05", sub1(text, "### 0.5 Bu kitabın", "```\n\n### 0.5 Bu kitabın")))
MUT.append(("m15 içindekiler bağlantısı kırık", "B03", sub1(text, "](#s7)", "](#s77)")))
MUT.append(("m16 bölüm başlığı tekrarı", "B02", sub1(text, "## 18. ", "## 17. ")))

res = []
for tag, want, mtext in MUT:
    fl = run(mtext, tag=tag.split()[0])
    ok = want in fl
    res.append((tag, want, ok, fl))
    print(("YAKALANDI " if ok else "KAÇTI     "), tag, "→ beklenen", want, "· işaretlenen", fl)

# m17: S17–S19’a yeni (başka yerde geçmeyen) kaynak ekle → parça kopyası
pd = os.path.join(W, "parts_mut")
if os.path.isdir(pd): shutil.rmtree(pd)
shutil.copytree(PARTS, pd)
f = os.path.join(pd, "S18_dlc.md")
s = open(f, encoding="utf-8").read()
open(f, "w", encoding="utf-8").write(s + "\n\nUydurma kaynak: [x](https://example.org/yok-boyle-kaynak-12345)\n")
fl = run(text, parts_dir=pd, tag="m17")
ok = "B07" in fl
res.append(("m17 S18’e yeni kaynak", "B07", ok, fl))
print(("YAKALANDI " if ok else "KAÇTI     "), "m17 S18’e yeni kaynak", "→ beklenen B07 · işaretlenen", fl)

yak = sum(1 for r in res if r[2])
print("\nÖZET: %d/%d mutant yakalandı" % (yak, len(res)))
shutil.rmtree(W, ignore_errors=True)
sys.exit(0 if yak == len(res) else 1)
