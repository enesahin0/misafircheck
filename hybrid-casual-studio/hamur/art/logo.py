"""COOKIE MOOD: puffy letters, the two O of MOOD are cookies with a mood; and the glossy menu buttons. python logo.py <name> ..."""
from ui import *
SUN='#ffc814'
PARTS=('eyel','eyer','arcl','arcr','cheeks','laugh','tongue','smile','ooh')
def part(n,x,y,z,k,e=None):
    """one piece of a face on a cookie of radius k; the logo in the game swaps and moves them, so the cookies live"""
    bk=mat('#2a120b',.06,coat=1); wh=mat('#ffffff',.2,emit=.6); red=mat('#ff6a6a',.4,coat=.6); P=lambda a,b,c=0:(x+a*k,y+b*k,z+c); s=-1 if n[-1]=='l' else 1
    def line(pts,w): tube(bk,pts,w,parent=e); [sphere(bk,pts[i],w*1.01,parent=e) for i in (0,-1)]
    if n[:3]=='eye': sphere(bk,P(s*.33,.14),(.13*k,.175*k,.07),parent=e); sphere(wh,P(s*.33+.045/k,.21,.06),(.045*k,.05*k,.02),parent=e)
    if n[:3]=='arc': line([P(s*.33+.17*math.cos(t),.08+.13*math.sin(t),.03) for t in np.linspace(.15,math.pi-.15,12)],.05*k)          # a closed, smiling eye
    if n=='cheeks': [sphere(mat('#ff8f86',.6,sss=.2),P(s*.56,-.08),(.13*k,.09*k,.03),parent=e) for s in (-1,1)]
    if n=='laugh':
        g=Polygon([(x-.30*k,y-.13*k)]+[(x+.30*k*math.cos(t),y-.13*k+.33*k*math.sin(t)) for t in np.linspace(math.pi,2*math.pi,24)]); slab(bk,rnd(g.buffer(.02),.02),z-.03,z+.05,.02,e); slab(red,g.buffer(-.02).intersection(Point(x,y-.50*k).buffer(.20*k)),z,z+.07,.01,e)
    if n in ('tongue','smile'): line([P(.02+.25*math.cos(t),-.12+.20*math.sin(t),.03) for t in np.linspace(math.pi+.1,2*math.pi-.25,14)],.045*k)
    if n=='tongue': # it starts under the line of the mouth and never shows above it
        tg=affinity.translate(affinity.rotate(Polygon(rr_(.18*k,.32*k,.09*k)),16,origin=(0,0)),x+.15*k,y-.32*k).difference(affinity.translate(affinity.scale(Point(0,0).buffer(1,48),.25*k,.20*k,origin=(0,0)),x+.02*k,y-.12*k)); slab(red,max(polys(tg),key=lambda a:a.area),z-.02,z+.055,.02,e)
    if n=='ooh': g=affinity.scale(Point(x,y-.25*k).buffer(1,40),.115*k,.135*k); slab(bk,g,z-.03,z+.05,.02,e); slab(red,g.buffer(-.02).intersection(Point(x,y-.38*k).buffer(.10*k)),z,z+.065,.01,e)
def face(x,y,z,k,mood,e):
    for n in ('eyel','eyer','laugh','cheeks') if mood=='happy' else ('eyel','arcr','tongue','cheeks'): part(n,x,y,z,k,e)
# the chips of the app icon, placed by hand so they look thrown on: x, y (part of the radius), size; the logo keeps its own even ones
ICON=((-.60,.54,1.3),(-.36,.76,.6),(.07,.47,.85),(-.83,-.27,.7),(-.28,-.78,1.25),(.60,-.56,1.0),(.77,-.36,.55))
def cookieO(x,y,r,mood,bite,rot,chips=None):
    e=empty((x,y,0),(0,0,rot)); q=np.random.default_rng(5 if bite else 9); T=np.linspace(0,2*math.pi,90,endpoint=False); g=rnd(Polygon([(math.cos(t)*r*(1+.018*math.sin(5*t+bite)),math.sin(t)*r*(1+.018*math.sin(5*t+bite))) for t in T]),.03)
    if bite: g=rnd(g.difference(unary_union([Point(r*.98*math.cos(a),r*.98*math.sin(a)).buffer(r*.23,24) for a in (.55,.85,1.13)])),.03)
    o=empty((0,0,.30),(0,0,0)); o.parent=e; solid(nmat('#f2b25e','#dc8f3c',3,rough=.6,bump=.25),g,.68,.26,o); ch=mat('#5a2a16',.22,coat=.9)
    P=[]; I=g.buffer(-.16)
    for _ in range(0 if chips else 4000):
        p=(q.uniform(-r,r),q.uniform(-r,r)); u,v=p[0]/r,p[1]/r
        if len(P)<9 and I.contains(Point(p)) and (abs(u)>.62 or v>.45 or v<-.58) and not(abs(u)>.4 and abs(v+.08)<.16) and all(math.dist(p,o)>.36 for o in P): P.append(p); sphere(ch,(*p,.98),(q.uniform(.09,.14),q.uniform(.09,.13),.07),parent=e)
    for u,v,k in chips or (): a=q.uniform(-.8,.8); sphere(ch,(u*r,v*r,.975),(.125*k*r/1.16,q.uniform(.095,.118)*k*r/1.16,.075),(0,0,a),parent=e)
    if mood: face(0,-.02,.985,r,mood,e)
    return affinity.translate(affinity.rotate(g,math.degrees(rot),origin=(0,0)),x,y)
puff=lambda m,g,z0,z1,bev: solid(m,g,z1-z0,bev,empty((0,0,z0),(0,0,0)))   # one closed body: no dark dots in sharp corners
def letterE(size):
    """the E of the font has hardly any room between its bars; this one keeps its slant and gets two clear gaps"""
    a=glyph('E',size).bounds; w,h=a[2]-a[0]+.10,size+.06; x0,y0=-w/2,-h/2; bar=h*.245; gap=(h-3*bar)/2; g=Polygon([(x0+.05,y0+h),(x0+w,y0+h-.03),(x0+w-.02,y0+h-bar-.02),(x0+w*.50,y0+h-bar),(x0+w*.50,y0+2*bar-bar+gap+bar),(x0+w*.88,y0+bar+gap+bar-.01),(x0+w*.88,y0+bar+gap+.01),(x0+w*.50,y0+bar+gap),(x0+w*.50,y0+bar),(x0+w-.02,y0+bar+.02),(x0+w-.03,y0+.02),(x0,y0)])
    return g.buffer(-.03).buffer(.06,16).buffer(-.03,16)
def logo(whole=True):
    """DOUGH over TYCOON; the two O are what the chapter bakes: cookies in London, pizzas in Rome. whole=False: they are left out, the game puts the living ones there"""
    L=[]; yl=mat(SUN,.18,coat=1); wt=mat('#ffffff',.18,coat=1,sss=.05); G=[glyph(c,1.72).buffer(.055,16) for c in 'DOUGH']; sp=.17; W=sum(g.bounds[2]-g.bounds[0] for g in G)+sp*4; x=-W/2
    for g in G: w=g.bounds[2]-g.bounds[0]; cx=x+w/2; h=affinity.translate(affinity.rotate(g,math.degrees(-.05*cx),origin=(0,0)),cx-(g.bounds[0]+g.bounds[2])/2,1.62-.028*cx*cx); L.append(h); puff(wt,h,.62,1.10,.13); x+=w+sp
    for ch,cx,y,r in LINE:
        g=glyph(ch,1.66).buffer(.055,16); g=affinity.translate(affinity.rotate(affinity.translate(g,-(g.bounds[0]+g.bounds[2])/2,0),r,origin=(0,0)),cx,y); L.append(g); puff(yl,g,.62,1.16,.15)
    n0=set(bpy.data.objects); L.append(cookieO(*O1[:2],O1[2],'happy',0,.06)); L.append(cookieO(*O2[:2],O2[2],'wink',1,-.06))
    for o in list(bpy.data.objects):
        if not whole and o not in n0: bpy.data.objects.remove(o)
    print([[round(v,2) for v in g.bounds] for g in L]); U=unary_union(L); b=U.buffer(.40,24).buffer(-.10,24); b=Polygon(b.exterior) if b.geom_type=='Polygon' else b
    slab(mat('#a5141c',.3,coat=.8),b.buffer(.03),0,.34,.10); slab(mat(RED,.18,coat=1),b,.22,.60,.15)
LINE=(('T',-4.34,-.98,5),('Y',-3.00,-.86,3),('C',-1.55,-.78,2),('N',4.09,-.92,-5)); O1=(.22,-.76,.96); O2=(2.22,-.80,.96)
def mood(whole=True):
    """whole=False: the cookies are left out; the game puts the living ones there, with a soft shadow of their own"""
    L=[]; lay=[]
    def word(t,size,y,k,m,sp):
        G=[letterE(size) if c=='E' else glyph(c,size).buffer(.05,16) for c in t]; W=sum(g.bounds[2]-g.bounds[0] for g in G)+sp*(len(G)-1); x=-W/2
        for g in G: w=g.bounds[2]-g.bounds[0]; cx=x+w/2; h=affinity.translate(affinity.rotate(g,math.degrees(-2*k*cx),origin=(0,0)),cx,y-k*cx*cx); L.append(h); puff(m,h,.62,1.10,.13); x+=w+sp
    word('COOKIE',1.35,1.62,.030,mat('#ffffff',.18,coat=1,sss=.05),.16)
    yl=mat(SUN,.18,coat=1)
    for ch,x,r in (('M',-3.45,4),('D',3.40,-6)): g=affinity.translate(affinity.rotate(glyph(ch,2.05).buffer(.07,16),r,origin=(0,0)),x,-1.05); L.append(g); puff(yl,g,.62,1.16,.16)
    n0=set(bpy.data.objects); L.append(cookieO(-1.10,-.82,1.16,'happy',0,.10)); L.append(cookieO(1.28,-.82,1.16,'wink',1,-.12))
    for o in list(bpy.data.objects):
        if not whole and o not in n0: bpy.data.objects.remove(o)
    U=unary_union(L); b=U.buffer(.40,24).buffer(-.10,24); b=Polygon(b.exterior) if b.geom_type=='Polygon' else b
    slab(mat('#a5141c',.3,coat=.8),b.buffer(.03),0,.34,.10); slab(mat(RED,.18,coat=1),b,.22,.60,.15)
def letter(c,size):
    """a puffy letter that keeps its counters: they are opened a little, because the rounded edge eats into them"""
    from shapely.geometry import LineString
    g=glyph('S' if c=='Ş' else c,size); o=unary_union([Polygon(p.exterior) for p in polys(g)]).buffer(.03,16); o=o.buffer(-.045,16).buffer(.045,16)
    if c=='Ş': o=o.union(LineString([(.02,-.40),(.04,-.59),(-.045,-.665)]).buffer(.074,16)).buffer(.012,16).buffer(-.012,16)
    I=[Polygon(i).buffer(-.012).buffer(.040,16) for p in polys(g) for i in p.interiors]; return o.difference(unary_union(I)) if I else o
def bigbtn(txt):
    """a red glossy sweet with a white rim"""
    slab(mat('#d8a48a',.4,coat=.4),Polygon(rr_(6.5,1.98,.98)),-.0,.20,.08); slab(mat('#ffffff',.2,coat=1),Polygon(rr_(6.5,1.94,.96)),.12,.46,.15); g=Polygon(rr_(6.05,1.50,.74)); slab(mat('#a5141c',.3,coat=.8),g,.36,.56,.05); slab(mat(RED,.14,coat=1),affinity.translate(g.buffer(-.02),0,.05),.46,.86,.22)
    G=[letter(c,.86) for c in txt]; sp=.11; W=sum(g.bounds[2]-g.bounds[0] for g in G)+sp*(len(G)-1); x=-W/2; w_=mat('#ffffff',.2,coat=1); U=[]
    for c,g in zip(txt,G):
        w=g.bounds[2]-g.bounds[0]; h=affinity.translate(g,x-g.bounds[0],.05); U.append(h); x+=w+sp
    slab(mat('#96101a',.3,coat=.6),affinity.translate(unary_union(U).buffer(.03),0,-.05),.80,.94,.03)
    for h in U: puff(w_,h,.84,1.10,.075)
def rndbtn(k):
    c=Point(0,0); slab(mat('#d8a48a',.4,coat=.4),c.buffer(1.05,64),0,.2,.08); slab(mat('#ffffff',.16,coat=1),c.buffer(1.03,64),.10,.50,.20); wall(mat(RED,.2,coat=1),c.buffer(.86,64),.50,.004,.045)
    e=empty((0,0,.47),(0,0,0),.62); n0=set(bpy.data.objects); icon2('gear') if k=='gear' else icon('shop')
    for o in bpy.data.objects:
        if o not in n0 and o.parent is None: o.parent=e
N=dict(mood=(mood,11.0,7.0,110),title=(lambda:logo(False),11.0,7.0,110),logo=(logo,11.0,7.0,110),play_tr=(lambda:bigbtn('BAŞLA'),7.0,2.7,130),play_en=(lambda:bigbtn('PLAY'),7.0,2.7,130),rnd_gear=(lambda:rndbtn('gear'),2.6,2.5,130),rnd_shop=(lambda:rndbtn('shop'),2.6,2.5,130))
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a=='faces': [sheet('cf_'+p,lambda:part(p,0,-.02,.985,1.16),2.9,2.9,unit=110,spp=30,shadow=False) for p in PARTS]
        elif a=='bodies': [sheet('ck_'+n,lambda:cookieO(0,0,1.16,None,b,0),2.9,2.9,unit=110,spp=40,shadow=False) for n,b in (('a',0),('b',1))]
        else: f,w,h,u=N[a]; sheet(a,f,w,h,unit=u,spp=30)
