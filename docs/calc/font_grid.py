import sys, math
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from functools import reduce
f = TTFont(sys.argv[1])
gs = f.getGlyphSet()
cmap = f.getBestCmap()
def coords(ch):
    pen = DecomposingRecordingPen(gs); gs[cmap[ord(ch)]].draw(pen)
    pts = []
    for op, args in pen.value:
        for a in args:
            if isinstance(a, tuple) and len(a) == 2: pts.append(a)
    return pts
allx, ally = [], []
for ch in 'EHIOTLFAMNZ0123456789ğşıİçöü':
    for (x,y) in coords(ch):
        allx.append(round(x)); ally.append(round(y))
gx = reduce(math.gcd, [abs(v) for v in allx if v])
gy = reduce(math.gcd, [abs(v) for v in ally if v])
print('gcd of x coords:', gx, ' gcd of y coords:', gy)
ys = sorted(set(ally)); xs = sorted(set(allx))
print('distinct y values (first 30):', ys[:30])
print('distinct x values (first 30):', xs[:30])
print('OS/2 capHeight', f['OS/2'].sCapHeight, 'xHeight', f['OS/2'].sxHeight, 'asc', f['hhea'].ascent, 'desc', f['hhea'].descent)
