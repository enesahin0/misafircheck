#!/usr/bin/env python3
"""report_check.py <rapor.md> [docs_kökü]   (salt okunur; sorunları listeler, kod 1 ile çıkar)"""
import sys, re, json, os
from collections import Counter

path = sys.argv[1]
root = sys.argv[2] if len(sys.argv) > 2 else os.path.dirname(os.path.abspath(path))
text = open(path, encoding='utf-8').read()
lines = text.split('\n')
problems = []
def bad(kind, ln, msg):
    problems.append((kind, ln, msg))

# --- kod çiti dengesi ve çit içi/dışı ayrımı
fence = False
outside = []        # (satır_no, satır) çit dışı
blocks = []         # (başlangıç_satır, dil, [satırlar])
cur = None
for no, ln in enumerate(lines, 1):
    if ln.lstrip().startswith('```'):
        if not fence:
            fence = True
            cur = (no, ln.strip()[3:].strip(), [])
        else:
            fence = False
            blocks.append(cur)
            cur = None
        continue
    if fence:
        cur[2].append(ln)
    else:
        outside.append((no, ln))
if fence:
    bad('FENCE', cur[0], 'kapanmayan kod çiti')

# --- başlıklar ve çapalar
heads = {}
for no, ln in outside:
    m = re.match(r'^(#{2,6})\s+(\d+(?:\.\d+)*)[.\s]', ln)
    if m:
        heads.setdefault(m.group(2), no)
anchors = Counter()
for no, ln in outside:
    for m in re.finditer(r'<a id="([^"]+)"></a>', ln):
        anchors[m.group(1)] += 1
for a, c in anchors.items():
    if c > 1:
        bad('ANCHOR', 0, f'çapa yinelenmiş: {a} ×{c}')
for no, ln in outside:
    for m in re.finditer(r'\]\(#([^)\s]+)\)', ln):
        if m.group(1) not in anchors:
            bad('TOC', no, f'çapa yok: #{m.group(1)}')
for n in range(0, 16):
    if f's{n}' not in anchors:
        bad('ANCHOR', 0, f'çapa eksik: s{n}')
    if n >= 1 and str(n) not in heads:
        bad('HEAD', 0, f'üst bölüm başlığı yok: {n}')

# --- § başvuruları
EXCL = re.compile(r'(GDD|TEKNIK|GORSEL-REHBER|DUNYA|HIKAYE|HİKÂYE|HIKAYE|GAME_DESIGN|REHBER|ECONOMY|EKONOMI|BALANCE|TASARIM)[^|§\n]{0,40}$')
ref_fail = []
for no, ln in outside:
    for m in re.finditer(r'§(\d+(?:\.\d+){0,3})', ln):
        sec = m.group(1)
        pre = ln[max(0, m.start() - 60):m.start()]
        if EXCL.search(pre):
            continue
        if sec not in heads:
            ref_fail.append((no, sec, ln[max(0, m.start() - 50):m.end() + 20].replace('\n', ' ')))
for no, sec, ctx in ref_fail:
    bad('REF', no, f'§{sec} başlığı yok | …{ctx}…')

# --- JSON blokları
for no, lang, body in blocks:
    if lang.lower() == 'json':
        try:
            json.loads('\n'.join(body))
        except Exception as e:
            bad('JSON', no, f'geçersiz JSON: {e}')

# --- tablolar: sütun sayısı
def cells(row):
    r = row.strip()
    parts = re.split(r'(?<!\\)\|', r)
    if parts and parts[0].strip() == '':
        parts = parts[1:]
    if parts and parts[-1].strip() == '':
        parts = parts[:-1]
    return len(parts)

tbl_start = None
hdr = None
for idx, (no, ln) in enumerate(outside):
    is_row = ln.strip().startswith('|')
    prev_is_row = idx > 0 and outside[idx - 1][1].strip().startswith('|') and outside[idx - 1][0] == no - 1
    if is_row and not prev_is_row:
        hdr = cells(ln)
        tbl_start = no
    elif is_row and prev_is_row:
        c = cells(ln)
        if c != hdr:
            bad('TABLE', no, f'sütun sayısı {c} ≠ başlık {hdr} (tablo başı satır {tbl_start}) | {ln.strip()[:90]}')

# --- görseller ve yerel bağlantılar
for no, ln in outside:
    for m in re.finditer(r'!\[[^\]]*\]\(([^)\s]+)\)', ln):
        p = m.group(1)
        if not re.match(r'https?://', p) and not os.path.exists(os.path.join(root, p)):
            bad('IMG', no, f'görsel yok: {p}')
    for m in re.finditer(r'(?<!!)\[[^\[\]]*\]\(((?:figures|data|calc)/[^)\s]+)\)', ln):
        p = m.group(1)
        if not os.path.exists(os.path.join(root, p)):
            bad('LINK', no, f'dosya yok: {p}')

# --- kimlik aralıkları
RANGES = {'A': 17, 'B': 14, 'C': 16, 'D': 7, 'E': 10, 'U': 13, 'HB': 13, 'HK': 15, 'ML': 13, 'R': 14, 'V': 14, 'T': 58}
for no, ln in outside:
    for m in re.finditer(r'(?<![A-Za-z0-9_/.#-])(A|B|C|D|E|U|HB|HK|ML|R|V|T)-?(\d{2})(?![\d])', ln):
        pre, num = m.group(1), int(m.group(2))
        raw = m.group(0)
        if pre == 'T' and '-' in raw:
            continue
        if pre != 'T' and '-' not in raw:
            continue
        if num == 0 or num > RANGES[pre]:
            # T## yalnızca T01..T58; diğerleri seri sınırları
            bad('ID', no, f'aralık dışı kimlik: {raw} | {ln.strip()[:80]}')

# --- açık karar numaraları (#1..#19) ve yer tutucular
for no, ln in outside:
    if re.search(r'\{\{|\}\}|TODO|FIXME|XXX|TBD', ln) and 'applicationId' not in ln:
        bad('PLACEHOLDER', no, ln.strip()[:100])
    if re.search(r'[\w.+-]+@[A-Za-z][\w-]*(?:\.[A-Za-z][\w-]*)*\.[A-Za-z]{2,}', ln):
        bad('PRIVATE', no, 'e-posta benzeri desen: ' + ln.strip()[:80])
    if re.search(r'AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY-----', ln):
        bad('SECRET', no, 'anahtar/jeton benzeri desen')

# --- özet
kinds = Counter(k for k, _, _ in problems)
for k, ln, msg in problems[:200]:
    print(f'[{k}] satır {ln}: {msg}')
print('---')
print('başlık sayısı:', len(heads), '| çapa:', len(anchors), '| kod bloğu:', len(blocks), '| JSON blok:',
      sum(1 for b in blocks if b[1].lower() == 'json'))
print('sorun özeti:', dict(kinds) if kinds else 'YOK')
sys.exit(1 if problems else 0)
