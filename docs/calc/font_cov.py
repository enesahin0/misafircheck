import sys, re, glob, unicodedata, collections
from fontTools.ttLib import TTFont

font_path, src_glob = sys.argv[1], sys.argv[2]
f = TTFont(font_path)
cmap = f.getBestCmap()
print('glyphs:', len(f.getGlyphOrder()), ' cmap entries:', len(cmap))
if 'fvar' in f:
    for a in f['fvar'].axes:
        print('axis', a.axisTag, a.minValue, a.defaultValue, a.maxValue)
print('unitsPerEm', f['head'].unitsPerEm)

tr = 'çÇğĞıİöÖşŞüÜâÂîÎûÛ'
print('Turkish letters missing:', [c for c in tr if ord(c) not in cmap] or 'none')

cnt = collections.Counter()
for p in glob.glob(src_glob, recursive=True):
    t = open(p, encoding='utf-8').read()
    for ch in t:
        if ord(ch) > 127:
            cnt[ch] += 1
rows = []
for ch, n in cnt.most_common():
    cat = unicodedata.category(ch)
    ok = ord(ch) in cmap
    rows.append((ch, 'U+%04X' % ord(ch), unicodedata.name(ch, '?'), cat, n, ok))
print('\nNon-ASCII chars in Dart sources (excluding Turkish letters):')
for ch, cp, name, cat, n, ok in rows:
    if ch in tr: continue
    print(f'{ch}  {cp}  {name[:38]:38s} {cat}  x{n:<4d} {"OK" if ok else "MISSING"}')
