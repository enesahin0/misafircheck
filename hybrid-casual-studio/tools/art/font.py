"""Popati Sans = Lilita One (SIL Open Font License) plus the Turkish letters it lacks. Renamed because the licence reserves the original name.
   python3 tools/art/font.py   (needs fonttools and brotli)"""
import glob, math
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.boundsPen import BoundsPen
f=TTFont(glob.glob('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2')[0]); gs=f.getGlyphSet(); cm=f.getBestCmap()
def contours(ch):
    p=DecomposingRecordingPen(gs); gs[cm[ord(ch)]].draw(p); out=[]; cur=[]
    for op in p.value:
        cur.append(op)
        if op[0] in('closePath','endPath'): out.append(cur); cur=[]
    return out
def bounds(cs):
    b=BoundsPen(None); [getattr(b,o)(*a) for c in cs for o,a in c]; return b.bounds
def move(cs,dx,dy,k=1): return [[(o,tuple((x*k+dx,y*k+dy) for x,y in a)) for o,a in c] for c in cs]
def mid(b): return (b[0]+b[2])/2
ced=[c for c in contours('ç') if bounds([c])[1]<-5]            # may be drawn in one piece with the c
def breve(cx,y,w,h,t):
    """a chunky smile with round ends"""
    n=14; o=[(cx+w/2*math.cos(math.pi+math.pi*i/n),y+h+h*math.sin(math.pi+math.pi*i/n)) for i in range(n+1)]; i_=[(cx+(w/2-t)*math.cos(math.pi+math.pi*i/n),y+h+(h-t)*math.sin(math.pi+math.pi*i/n)) for i in range(n,-1,-1)]
    pts=o+i_; return [[('moveTo',(pts[0],))]+[('lineTo',(p,)) for p in pts[1:]]+[('closePath',())]]
def tail(cx,y,u):
    """cedilla"""
    pts=[(-.07,.03),(.09,.03),(.07,-.04),(.15,-.08),(.17,-.16),(.12,-.235),(.0,-.265),(-.13,-.24),(-.10,-.165),(-.01,-.175),(.035,-.155),(.02,-.12),(-.05,-.105)]
    return [[('moveTo',((cx+pts[0][0]*u,y+pts[0][1]*u),))]+[('lineTo',((cx+a*u,y+b*u),)) for a,b in pts[1:]]+[('closePath',())]]
U=f['head'].unitsPerEm; dot=max(contours('i'),key=lambda c:bounds([c])[1]); new={}
for ch,base,extra in (('ğ','g','b'),('Ğ','G','b'),('ş','s','c'),('Ş','S','c'),('İ','I','d')):
    cs=contours(base); b=bounds(cs); cx=mid(b)
    if extra=='b': cs=cs+breve(cx,b[3]+.035*U,.34*U,.13*U,.085*U)
    if extra=='c': cs=cs+(move(ced,cx-mid(bounds(ced)),0) if ced else tail(cx,b[1],U))
    if extra=='d': d=bounds([dot]); cs=cs+move([dot],cx-mid(d),b[3]+.035*U-d[1])
    new[ch]=(cs,gs[cm[ord(base)]].width)
order=f.getGlyphOrder()
for ch,(cs,w) in new.items():
    name=f'uni{ord(ch):04X}'; order=order+[name]; xs=[a for c in cs for o,p in c for a,_ in p]
    if 'glyf' in f: pen=TTGlyphPen(None); [getattr(pen,o)(*a) for c in cs for o,a in c]; f['glyf'][name]=pen.glyph()
    else:
        pen=T2CharStringPen(w,None); [getattr(pen,o)(*a) for c in cs for o,a in c]; top=f['CFF '].cff.topDictIndex[0]; c=pen.getCharString(top.Private,top.GlobalSubrs); top.CharStrings.charStringsIndex.append(c); top.CharStrings.charStrings[name]=len(top.CharStrings.charStringsIndex)-1
    f['hmtx'][name]=(w,round(min(xs)))
    for t in f['cmap'].tables:
        if t.isUnicode(): t.cmap[ord(ch)]=name
f.setGlyphOrder(order)
for n in f['name'].names:
    if n.nameID in(1,3,4,6,16): n.string='PopatiSans' if n.nameID==6 else 'Popati Sans'
for a in('hhea','OS/2'): pass
hi=round(bounds(new['İ'][0])[3]); f['OS/2'].usWinAscent=max(f['OS/2'].usWinAscent,hi)
f.flavor='woff2'; f.save('src/assets/popati-sans.woff2'); print('ced',len(ced),len(order))
