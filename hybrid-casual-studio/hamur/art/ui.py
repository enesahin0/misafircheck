"""The bakery front that frames the game: awning, counter base, signs, panels, new icons. python ui.py <name> ..."""
from kitchen import *
RED,CREAM,MINT='#e8262b','#fff8ea','#4fbdab'   # cherry, milk, mint
def awn(top=2.6):
    """a striped awning, seen from the front; hangs over the top of the screen"""
    n=9; w=1.06; c=[mat(RED,.6,coat=.12,bump=('n',60,.06)),mat(CREAM,.65,coat=.1,bump=('n',60,.06))]
    for i in range(n):
        x=(i-(n-1)/2)*w; g=unary_union([sbox(-w/2+.004,-.62,w/2-.004,top),affinity.scale(Point(0,-.62).buffer(w/2-.004,40),1,.92)]); m=c[i%2]
        slab(m,affinity.translate(g,x,0),.10,.40,.13)
        for y,z,r in ((1.35,.33,1.5),(-.62,.33,.36))[top>3:]: sphere(m,(x,y,z),(w*.40,r,.13))
    tube(mat('#e8854a',.2,1,coat=.4),[(-5,-.28,.50),(5,-.28,.50)],.055)
def base():
    """the front of the counter, under the tray"""
    m=mat(MINT,.35,coat=.6); d=mat('#43ae9d',.4,coat=.5)
    for i in range(-10,11): box(m if i%2 else d,(i*.52,-1.2,.10),(.505,3.4,.22),.07)
    box(mat(CREAM,.35,coat=.6),(0,.62,.24),(11,.42,.44),.13); tube(mat('#e8854a',.2,1,coat=.4),[(-5.4,.36,.36),(5.4,.36,.36)],.05)
def panel(w,h,r=.55,rim=RED,face=CREAM):
    g=Polygon(rr_(w,h,r)); slab(mat(rim,.25,coat=1),g,0,.34,.13); slab(mat(face,.55,coat=.2,bump=('n',9,.05)),g.buffer(-.20),.20,.37,.05); wall(mat('#e8854a',.2,1,coat=.4),g.buffer(-.20),.345,.004,.030)
def sign(): panel(3.6,1.05,.36); 
def pill(): panel(2.6,.96,.47,'#ffb9a6','#fffaf0')
def icon2(k):
    w=mat('#fffaf0',.3,coat=.8,sss=.05); br=mat('#c4483a',.3,coat=.8); z=.2
    if k=='play': shape2d(w,ring(rnd(Polygon([(-.42,.62),(.66,0),(-.42,-.62)]).buffer(.08),.05).exterior.coords),.10,.10,(0,0,z),(0,0,0))
    if k=='home':
        g=rnd(unary_union([Polygon([(-.92,.0),(0,.84),(.92,.0),(.60,.0),(.60,-.70),(-.60,-.70),(-.60,.0)])]),.07); slab(br,g,0,.3,.07); slab(w,Polygon(rr_(.38,.62,.10)).buffer(0).union(sbox(-.19,-.31,.19,0)),.2,.34,.03); bpy.data.objects[-1].location.y=-.38
    if k=='gear':
        g=Point(0,0).buffer(.60,40)
        for i in range(8): g=g.union(affinity.rotate(Polygon([(-.20,.4),(.20,.4),(.13,.86),(-.13,.86)]),i*45,origin=(0,0)))
        slab(br,rnd(g,.05),0,.3,.07); slab(w,Point(0,0).buffer(.25,30),.2,.34,.03)
    if k in('heart','heart0','fast','ask'):   # lives, and what kind of order it is
        P=[(16*math.sin(t)**3/19.,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/19.) for t in np.linspace(0,2*math.pi,90)[:-1]]; g=Polygon(P).buffer(-.30,32).buffer(.335,32).simplify(.002)
        if k[:5]=='heart': slab(mat('#f0263a',.16,coat=1) if k=='heart' else mat('#ecc9b4',.6),g,0,.40,.15)
        else: slab(mat('#ffc52e' if k=='fast' else '#3fb7a2',.25,coat=1),Point(0,0).buffer(.86,48),0,.26,.10)
        if k=='fast': slab(w,Point(0,0).buffer(.62,40),.18,.32,.03); [tube(mat('#c4242a',.3,coat=.8),[(0,0,.38),b],.07) for b in ((0,.42,.38),(.30,-.17,.38))]
        if k=='ask': tube(w,[(-.27,.24,.34),(-.22,.42,.34),(0,.50,.34),(.23,.40,.34),(.25,.17,.34),(.05,-.02,.34),(0,-.22,.34)],.105); sphere(w,(0,-.50,.33),(.125,.125,.09))
    if k=='check': slab(mat('#3fae6a',.25,coat=1),rnd(__import__('shapely').geometry.LineString([(-.60,.02),(-.18,-.42),(.62,.52)]).buffer(.19),.04),0,.34,.10)
    if k=='cookie':
        slab(bakedm(),Point(0,0).buffer(.80,48),0,.36,.15); q=mat('#4a2414',.25,coat=.7)
        for x,y,r in ((-.36,.30,.16),(.24,.42,.14),(.02,-.04,.15),(.46,-.10,.13),(-.42,-.28,.13),(.10,-.50,.15)): sphere(q,(x,y,.36),(r,r,.10))
    if k=='knead':
        blob([((0,-.02,.30),(.46,.42,.32)),((.16,.10,.30),(.30,.28,.26))],rawm(),.03,12); a=mat(RED,.3,coat=.9)
        for s in (0,math.pi):
            P=[(math.cos(t)*.80,math.sin(t)*.80,.14) for t in np.linspace(s+.35,s+2.35,16)]; tube(a,P,.085); x,y,_=P[-1]; shape2d(a,[(-.24,0),(.10,.25),(.10,-.25)],.05,.04,(x,y,.14),(0,0,s+2.35-math.pi/2))
    if k=='flame':
        f=lambda K,c,z0: slab(mat(c,.3,coat=.6),rnd(Polygon(bez((0,-.80),((.55,-.80),(.80,-.35),(.56,.10)),((.46,.28),(.34,.22),(.30,.08)),((.34,.45),(.10,.80),(-.16,.92)),((-.06,.55),(-.30,.40),(-.48,.10)),((-.76,-.40),(-.50,-.80),(0,-.80)))),.05) if K==1 else affinity.translate(affinity.scale(Polygon(bez((0,-.80),((.50,-.80),(.60,-.35),(.36,.0)),((.2,.2),(.1,.4),(0,.6)),((-.1,.4),(-.2,.2),(-.36,.0)),((-.60,-.35),(-.50,-.80),(0,-.80)))),K,K,origin=(0,-.80)),0,.08),z0,z0+.22,.08)
        f(1,'#f0572a',0); f(.62,'#ffc23a',.16)
    if k=='buzz':
        slab(br,Polygon(rr_(.78,1.3,.16)),0,.3,.08); slab(w,Polygon(rr_(.52,.86,.05)),.2,.33,.03)
        for s in (-1,1): tube(br,[(s*.62,.32,.2),(s*.74,.11,.2),(s*.62,-.11,.2),(s*.74,-.32,.2)],.065)
    if k in('coin','star','star0'):
        gold,deep=('#ffc52e','#f09a12') if k!='star0' else ('#f6d9c4','#e6bda2')
        if k=='coin':
            slab(mat(deep,.22,coat=1),Point(0,0).buffer(.90,64),0,.30,.10); slab(mat(gold,.2,coat=1),Point(0,0).buffer(.88,64).difference(Point(0,0).buffer(.68,64)),.16,.44,.08); slab(mat('#ffd95e',.3,coat=.8),Point(0,0).buffer(.72,64),.2,.34,.03)
            slab(mat(deep,.22,coat=1),rnd(Polygon(bez((0,-.44),((-.16,-.30),(-.46,-.10),(-.46,.13)),((-.46,.40),(-.10,.44),(0,.20)),((.10,.44),(.46,.40),(.46,.13)),((.46,-.10),(.16,-.30),(0,-.44)))),.03),.26,.46,.07)
        else:
            g=lambda q:rnd(Polygon([(q*math.cos(math.pi/2+i*math.pi/5)*(.50 if i%2 else 1),q*math.sin(math.pi/2+i*math.pi/5)*(.50 if i%2 else 1)-.04) for i in range(10)]),.15); slab(mat(deep,.25,coat=1),g(1.02),0,.32,.09); slab(mat(gold,.2,coat=1),g(.86),.14,.44,.09)
    if k=='seal':
        # red wax pressed with the stamp of the bakery: a golden heart
        P=[(math.cos(t)*(.90+.045*math.sin(5*t+.6)+.03*math.sin(3*t+2)),math.sin(t)*(.90+.045*math.sin(5*t+.6)+.03*math.sin(3*t+2))) for t in np.linspace(0,6.283,90)[:-1]]
        m=mat('#d3202a',.24,coat=1,sss=.05); slab(m,Polygon(P),0,.30,.14); d=Point(0,0).buffer(.68,48); slab(m,d.difference(d.buffer(-.10)),.24,.42,.05)
        slab(mat('#ffc94a',.25,coat=1),rnd(Polygon(bez((0,-.44),((-.16,-.30),(-.46,-.10),(-.46,.13)),((-.46,.40),(-.10,.44),(0,.20)),((.10,.44),(.46,.40),(.46,.13)),((.46,-.10),(.16,-.30),(0,-.44)))),.03),.26,.44,.07)
def tall():
    """the same awning with long stripes for the shop window; it also reaches far above the screen, so it can swing in from there"""
    awn(9); [setattr(o,'location',o.location-V((0,1.45,0))) for o in bpy.data.objects if o.type in ('MESH','CURVE') and o.parent is None]
def hand():
    """a baker's white glove that points: shows a move when nobody touches the dough"""
    w=mat('#fffaf0',.55,coat=.25); r=mat(RED,.4,coat=.5)
    def lim(a,b,k,z=.45): tube(w,[(*a,z),(*b,z)],k); sphere(w,(*a,z),(k,k,k)); sphere(w,(*b,z),(k,k,k))
    lim((-.42,.95),(-.36,-.35),.27); sphere(w,(.02,-.72,.42),(.74,.68,.44))
    for i,x in enumerate((.10,.46,.74)): lim((x,.10-.10*i),(x-.03,-.55),.235-.015*i,.62)
    lim((-.92,-.10),(-.45,-.62),.225,.50); tube(r,[(-.42,-1.42,.45),(.46,-1.42,.45)],.27); sphere(r,(-.42,-1.42,.45),(.27,.27,.27)); sphere(r,(.46,-1.42,.45),(.27,.27,.27))
W2=dict(hand=(hand,3.0,3.8,90,True),awn=(awn,9.4,3.1,22,True),awnshop=(tall,9.4,6.0,22,True),base=(base,9.4,2.6,22,True),board=(lambda:panel(4.4,4.4),4.9,4.9,26,True),sign=(sign,4.1,1.6,30,True),signg=(lambda:panel(3.6,1.05,.36,'#f0ab2a'),4.1,1.6,30,True),pill=(pill,3.0,1.4,30,True),mint=(lambda:plaque(4.0,1.35,0,0,MINT),4.5,1.9,30,True),cream=(lambda:plaque(4.0,1.35,0,0,'#fff0d2'),4.5,1.9,30,True))
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a[:3]=='ic_': sheet(a,lambda:icon2(a[3:]),2.3,2.1,120,shadow=False)
        else: f,w,h,spp,sh=W2[a]; sheet(a,f,w,h,spp=spp,shadow=sh)
