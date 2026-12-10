#!/usr/bin/env python3
"""backlog_check.py <rapor.md>

Raporun §14.2 tablosundan (T01…T58) şunları denetler ve yazdırır:
  * her T## tam bir kez tanımlı mı, T01…T58 kesintisiz mi
  * bağımlılıklar tanımlı kimliklere mi gidiyor, döngü var mı
  * "Dalga" sütunu, bağımlılıklardan yeniden hesaplanan dalgayla aynı mı
  * kritik yollar (süre orta değeriyle) ve toplam süre (alt–üst)
Salt okunur. Kod 0 = sorun yok, 1 = sorun var.
"""
import re, sys
from functools import lru_cache

text = open(sys.argv[1], encoding='utf-8').read().split('\n')

# §14.2 başlığını bul
start = next((i for i, l in enumerate(text) if re.match(r'^###\s+14\.2\b', l)), None)
if start is None:
    sys.exit('HATA: "### 14.2" başlığı bulunamadı')

def cells(row):
    parts = re.split(r'(?<!\\)\|', row.strip())
    if parts and parts[0].strip() == '':
        parts = parts[1:]
    if parts and parts[-1].strip() == '':
        parts = parts[:-1]
    return [p.strip() for p in parts]

def num(s):
    return float(s.replace(',', '.'))

rows = []
for l in text[start + 1:]:
    if re.match(r'^#{2,3}\s', l):          # bir sonraki başlık
        break
    m = re.match(r'^\|\s*\*\*(T\d\d)\*\*\s*\|', l)
    if not m:
        continue
    c = cells(l)
    if len(c) != 7:
        sys.exit(f'HATA: {m.group(1)} satırı {len(c)} sütunlu (7 beklenir)')
    tid, title, line, ref, dur, deps, wave = c
    tid = tid.strip('*')
    dd = re.findall(r'T\d\d', deps)
    lo_hi = re.split(r'[–-]', dur)
    lo = num(lo_hi[0])
    hi = num(lo_hi[-1])
    rows.append(dict(id=tid, title=title, line=line, lo=lo, hi=hi, deps=dd, wave=int(wave)))

problems = []
ids = [r['id'] for r in rows]
for n in range(1, 59):
    k = f'T{n:02d}'
    if ids.count(k) != 1:
        problems.append(f'{k}: {ids.count(k)} kez tanımlı (1 beklenir)')
extra = sorted(set(ids) - {f'T{n:02d}' for n in range(1, 59)})
if extra:
    problems.append('aralık dışı kimlik: ' + ', '.join(extra))
byid = {r['id']: r for r in rows}
for r in rows:
    for d in r['deps']:
        if d not in byid:
            problems.append(f"{r['id']}: tanımsız bağımlılık {d}")
        if d == r['id']:
            problems.append(f"{r['id']}: kendine bağımlı")

# döngü ve dalga
state = {}
def visit(k, stack):
    if state.get(k) == 2:
        return
    if state.get(k) == 1:
        problems.append('DÖNGÜ: ' + ' → '.join(stack + [k]))
        return
    state[k] = 1
    for d in byid[k]['deps']:
        if d in byid:
            visit(d, stack + [k])
    state[k] = 2
for k in byid:
    visit(k, [])

if not any(p.startswith('DÖNGÜ') for p in problems):
    @lru_cache(None)
    def wave(k):
        ds = [d for d in byid[k]['deps'] if d in byid]
        return 0 if not ds else 1 + max(wave(d) for d in ds)
    for k, r in byid.items():
        if wave(k) != r['wave']:
            problems.append(f"{k}: tablodaki dalga {r['wave']} ≠ hesaplanan {wave(k)}")

    @lru_cache(None)
    def best(k):
        r = byid[k]
        mid = (r['lo'] + r['hi']) / 2
        ds = [d for d in r['deps'] if d in byid]
        if not ds:
            return mid, (k,)
        sub = max((best(d) for d in ds), key=lambda x: x[0])
        return sub[0] + mid, sub[1] + (k,)
    paths = sorted({best(k) for k in byid}, key=lambda x: -x[0])
    print('tanımlı iş sayısı:', len(rows))
    waves = {}
    for k, r in byid.items():
        waves.setdefault(wave(k), []).append(k)
    for w in sorted(waves):
        print(f'Dalga {w}: {len(waves[w])} iş: ' + ' '.join(sorted(waves[w])))
    lo = sum(r['lo'] for r in rows)
    hi = sum(r['hi'] for r in rows)
    print(f'toplam süre (kişi-günü, alt–üst): {lo:g} – {hi:g}')
    print('kritik yollar (orta değer toplamı):')
    for t, p in paths[:3]:
        print(f'  {t:g} gün: ' + ' → '.join(p))

if problems:
    print('SORUN:')
    for p in problems:
        print(' -', p)
    sys.exit(1)
print('HATA YOK')
