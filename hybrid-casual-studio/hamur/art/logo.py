"""COOKIE MOOD: puffy letters, the two O of MOOD are cookies with a mood; and the glossy menu buttons. python logo.py <name> ..."""
from ui import *
SUN='#ffc814'
def face(x,y,z,k,mood,e):
    """a small face on a cookie of radius k"""
    bk=mat('#2a120b',.06,coat=1); wh=mat('#ffffff',.2,emit=.6); pk=mat('#ff8f86',.6,sss=.2); P=lambda a,b,c=0:(x+a*k,y+b*k,z+c)
    if mood=='happy':
        for s in (-1,1): sphere(bk,P(s*.33,.14),(.13*k,.175*k,.07),parent=e); sphere(wh,P(s*.33+.045,.21,.06),(.045*k,.05*k,.02),parent=e)
        g=Polygon([(x-.30*k,y-.13*k)]+[(x+.30*k*math.cos(t),y-.13*k+.33*k*math.sin(t)) for t in np.linspace(math.pi,2*math.pi,24)]); slab(bk,rnd(g.buffer(.02),.02),z-.03,z+.05,.02,e); slab(mat('#ff6a6a',.4,coat=.6),g.buffer(-.02).intersection(Point(x,y-.50*k).buffer(.20*k)),z,z+.07,.01,e)
    else:
        sphere(bk,P(-.33,.14),(.13*k,.175*k,.07),parent=e); sphere(wh,P(-.285,.21,.06),(.045*k,.05*k,.02),parent=e)
        tube(bk,[P(.33+.17*math.cos(t),.08+.13*math.sin(t),.03) for t in np.linspace(.15,math.pi-.15,12)],.05*k,parent=e)          # the wink
        tube(bk,[P(.02+.25*math.cos(t),-.12+.20*math.sin(t),.03) for t in np.linspace(math.pi+.1,2*math.pi-.25,14)],.045*k,parent=e); slab(mat('#ff6a6a',.4,coat=.6),affinity.rotate(Polygon(rr_(.17*k,.24*k,.08*k)),18,origin=(0,0)).buffer(0).__class__([(px+x+.16*k,py+y-.33*k) for px,py in affinity.rotate(Polygon(rr_(.17*k,.24*k,.08*k)),18,origin=(0,0)).exterior.coords]),z-.02,z+.06,.02,e)
    for s in (-1,1): sphere(pk,P(s*.56,-.08),(.13*k,.09*k,.03),parent=e)
def cookieO(x,y,r,mood,bite,rot):
    e=empty((x,y,0),(0,0,rot)); q=np.random.default_rng(5 if bite else 9); T=np.linspace(0,2*math.pi,90,endpoint=False); g=rnd(Polygon([(math.cos(t)*r*(1+.018*math.sin(5*t+bite)),math.sin(t)*r*(1+.018*math.sin(5*t+bite))) for t in T]),.03)
    if bite: g=rnd(g.difference(unary_union([Point(r*.98*math.cos(a),r*.98*math.sin(a)).buffer(r*.23,24) for a in (.55,.85,1.13)])),.03)
    slab(nmat('#f2b25e','#dc8f3c',3,rough=.6,bump=.25),g,.30,.98,.26,e); ch=mat('#5a2a16',.22,coat=.9); P=[]; I=g.buffer(-.16)
    for _ in range(4000):
        p=(q.uniform(-r,r),q.uniform(-r,r)); u,v=p[0]/r,p[1]/r
        if len(P)<9 and I.contains(Point(p)) and (abs(u)>.62 or v>.45 or v<-.58) and not(abs(u)>.4 and abs(v+.08)<.16) and all(math.dist(p,o)>.36 for o in P): P.append(p); sphere(ch,(*p,.98),(q.uniform(.09,.14),q.uniform(.09,.13),.07),parent=e)
    face(0,-.02,.985,r,mood,e); return affinity.translate(affinity.rotate(g,math.degrees(rot),origin=(0,0)),x,y)
def logo():
    L=[]; lay=[]
    def word(t,size,y,k,m,sp):
        G=[glyph(c,size).buffer(.05,16) for c in t]; W=sum(g.bounds[2]-g.bounds[0] for g in G)+sp*(len(G)-1); x=-W/2
        for g in G: w=g.bounds[2]-g.bounds[0]; cx=x+w/2; h=affinity.translate(affinity.rotate(g,math.degrees(-2*k*cx),origin=(0,0)),cx,y-k*cx*cx); L.append(h); slab(m,h,.62,1.10,.13); x+=w+sp
    word('COOKIE',1.35,1.62,.030,mat('#ffffff',.18,coat=1,sss=.05),.16)
    yl=mat(SUN,.18,coat=1)
    for ch,x,r in (('M',-3.45,4),('D',3.40,-6)): g=affinity.translate(affinity.rotate(glyph(ch,2.05).buffer(.07,16),r,origin=(0,0)),x,-1.05); L.append(g); slab(yl,g,.62,1.16,.16)
    L.append(cookieO(-1.10,-1.05,1.16,'happy',0,.10)); L.append(cookieO(1.28,-1.05,1.16,'wink',1,-.12))
    U=unary_union(L); b=U.buffer(.40,24).buffer(-.10,24); b=Polygon(b.exterior) if b.geom_type=='Polygon' else b
    slab(mat('#a5141c',.3,coat=.8),b.buffer(.03),0,.34,.10); slab(mat(RED,.18,coat=1),b,.22,.60,.15)
def bigbtn(txt):
    """a red glossy sweet with a white rim"""
    slab(mat('#d8a48a',.4,coat=.4),Polygon(rr_(6.5,1.98,.98)),-.0,.20,.08); slab(mat('#ffffff',.2,coat=1),Polygon(rr_(6.5,1.94,.96)),.12,.46,.15); g=Polygon(rr_(6.05,1.50,.74)); slab(mat('#a5141c',.3,coat=.8),g,.36,.56,.05); slab(mat(RED,.14,coat=1),affinity.translate(g.buffer(-.02),0,.05),.46,.86,.22)
    G=[rnd(glyph(c,.86).buffer(.03,16),.035) for c in txt]; sp=.11; W=sum(g.bounds[2]-g.bounds[0] for g in G)+sp*(len(G)-1); x=-W/2; w_=mat('#ffffff',.2,coat=1); U=[]
    for c,g in zip(txt,G):
        w=g.bounds[2]-g.bounds[0]; dy=-.13 if c=='Ş' else 0; h=affinity.translate(g,x+w/2,.07+dy); U.append(h); x+=w+sp
    slab(mat('#96101a',.3,coat=.6),affinity.translate(unary_union(U).buffer(.05),0,-.05),.80,.94,.03)
    for h in U: slab(w_,h,.86,1.10,.06)
def rndbtn(k):
    c=Point(0,0); slab(mat('#d8a48a',.4,coat=.4),c.buffer(1.05,64),0,.2,.08); slab(mat('#ffffff',.16,coat=1),c.buffer(1.03,64),.10,.50,.20); wall(mat(RED,.2,coat=1),c.buffer(.86,64),.50,.004,.045)
    e=empty((0,0,.47),(0,0,0),.62); n0=set(bpy.data.objects); icon2('gear') if k=='gear' else icon('shop')
    for o in bpy.data.objects:
        if o not in n0 and o.parent is None: o.parent=e
N=dict(title=(logo,11.0,7.0,110),play_tr=(lambda:bigbtn('BAŞLA'),7.0,2.7,130),play_en=(lambda:bigbtn('PLAY'),7.0,2.7,130),rnd_gear=(lambda:rndbtn('gear'),2.6,2.5,130),rnd_shop=(lambda:rndbtn('shop'),2.6,2.5,130))
if __name__=='__main__':
    for a in sys.argv[1:]: f,w,h,u=N[a]; sheet(a,f,w,h,unit=u,spp=30)
