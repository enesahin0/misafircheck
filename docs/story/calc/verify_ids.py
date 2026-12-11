#!/usr/bin/env python3
"""verify_ids.py — Kitap metnindeki `kod` biçimli kimliklerin veri paketinde gerçekten var olup olmadığını denetler.
Kullanım: python3 -I verify_ids.py <markdown_dosyasi> <out_dir> <canon_dir>
- Kayıt defteri: out/data/*.json ve canon/*.json içindeki tüm string değerler + anahtarlar (özyinelemeli) + canon JSONL.
- Metindeki `...` içindeki, bilinen önek taşıyan simgeler denetlenir.
Çıkış kodu: bilinmeyen kimlik varsa 1.
"""
import json, re, sys, os, glob

PREFIX = r'(?:flag|clue|fs|q|sq|sp|sk|dlg|npc|item|node|d|act\d+|wevt|dlc|st|rg|enemy|recipe)'
ID_RE = re.compile(r'^' + PREFIX + r'_[a-z0-9_]+$')

def walk(o, acc):
    if isinstance(o, dict):
        for k, v in o.items():
            if isinstance(k, str): acc.add(k)
            walk(v, acc)
    elif isinstance(o, list):
        for v in o: walk(v, acc)
    elif isinstance(o, str):
        acc.add(o)
        for t in re.findall(r'[a-z][a-z0-9]*_[a-z0-9_]+', o):
            acc.add(t)

def load_registry(out_dir, canon_dir):
    acc = set()
    files = glob.glob(os.path.join(out_dir, 'data', '*.json')) + glob.glob(os.path.join(canon_dir, '*.json'))
    for f in files:
        try:
            walk(json.load(open(f, encoding='utf-8')), acc)
        except Exception as e:
            print('UYARI: okunamadi', f, e, file=sys.stderr)
    for f in glob.glob(os.path.join(canon_dir, '*.jsonl')):
        for line in open(f, encoding='utf-8'):
            line = line.strip()
            if line:
                try: walk(json.loads(line), acc)
                except Exception: pass
    return acc

# Bilerek veride olmayan kimlikler (metin bunu açıkça söyler):
#  - kanon `st_*` adımlarının hedeflediği ama npcs.json'da bulunmayan eski kimlikler (bulgu N-1)
#  - VERI-SEMALARI'nda tanımlı ama kodda uygulanmamış görev türü adı
#  - metinde "yalnız örnektir" diye belirtilen kimlik
BY_DESIGN = {
    'npc_kervanci_mehmet', 'npc_kaptan_eleni',   # N-1: kanonun yanlış hedefi; kitap npc_mehmet / npc_eleni kullanır
    'item_triggered',                             # VERI-SEMALARI §7 görev türü (planlı)
    'item_zeytinyagi',                            # §14.2.4 JSON örneğinde "yalnız örnek" kimlik
}


def main():
    md, out_dir, canon_dir = sys.argv[1:4]
    text = open(md, encoding='utf-8').read()
    reg = load_registry(out_dir, canon_dir)
    # `st_7` gibi kısaltmalar: kanonda `st_7_...` adımı varsa geçerli
    steps = [t for t in reg if re.match(r'^st_\d+_', t)]
    reg |= {'st_%s' % re.match(r'^st_(\d+)_', s).group(1) for s in steps}
    reg |= BY_DESIGN
    toks = set()
    for m in re.finditer(r'`([^`\n]+)`', text):
        t = m.group(1).strip()
        if ID_RE.match(t): toks.add(t)
    unknown = sorted(t for t in toks if t not in reg)
    print(f'{os.path.basename(md)}: {len(toks)} kimlik simgesi, {len(unknown)} bilinmeyen')
    for u in unknown: print('  ?', u)
    sys.exit(1 if unknown else 0)

if __name__ == '__main__':
    main()
