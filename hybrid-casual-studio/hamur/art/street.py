"""The bakery seen from the street: it starts worn out and the player buys it new, piece by piece.
Every piece is drawn in the same picture and cut out, so the game only needs the place of the cut (src/street.json).
python street.py <name> ...   (Q=.4 small previews; 'all' = every piece)"""
from order import *
SW,SH=10.4,14.4; PX=110
def P(x0,y0,x1,y1,r=.1): return affinity.translate(Polygon(rr_(x1-x0,y1-y0,r)),(x0+x1)/2,(y0+y1)/2)
GR=-4.7   # where the house meets the pavement
def line(p,w): return __import__('shapely').geometry.LineString(p).buffer(w)
CR='#fff8ea'
# ---------- the street ----------
def cloud(x,y,s):
    m=mat('#ffffff',.8,sss=.1,emit=.25,ecol='#ffffff')
    for a,b,r in ((-1.0,-.05,.45),(-.35,.18,.68),(.45,.08,.58),(1.05,-.10,.38)): sphere(m,(x+a*s,y+b*s,-1.2),(r*s,r*s*.85,.12))
def bush(x,y,r,c='#6cbf5e',z=-.6):
    q=np.random.default_rng(int(abs(x*31+y*7))); m=nmat(c,'#4fa64c',2.2,rough=.75,bump=.5)
    for i in range(9): a=i*.7; k=0 if i==0 else r*.62; sphere(m,(x+math.cos(a)*k,y+math.sin(a)*k*.9,z+q.uniform(0,.15)),(r*q.uniform(.5,.66),)*2+(r*.4,))
def bg():
    box(mat('#8fd3f5',.9,emit=.35,ecol='#8fd3f5'),(0,6,-1.6),(40,40,.1),0)
    for x,y,s in ((-5.4,8.6,1.2),(4.6,7.2,1.0),(1.0,10.8,1.5),(-2.2,5.9,.8),(6.6,10.2,1.1)): cloud(x,y,s)
    for x,y,r in ((-6.6,-1.6,2.2),(-8.2,-.4,2.4),(-5.4,-3.6,1.3),(6.4,-1.9,2.1),(8.0,-.6,2.5),(5.3,-3.5,1.3)): bush(x,y,r)
    for x in (-6.3,6.3): tube(woodm('#a06a3e','#7c4c2a',1,.7),[(x,GR,-.9),(x,-2.4,-.9)],.28)
    q=np.random.default_rng(4); T=[mat(c,.7,coat=.05,bump=('n',6,.10)) for c in ('#f3d9bd','#ecceb0','#f7e2ca')]; box(mat('#c99f7c',.9),(0,-16,-.32),(40,22.7,.4),0)
    for r in range(12):
        for k in range(-7,8): box(T[q.integers(3)],(k*1.5+(r%2)*.75,GR-.62-r*1.06,-.13),(1.43,.99,.2),.07,(0,0,math.radians(q.uniform(-.5,.5))))
    box(mat('#fff1dc',.5,coat=.2),(0,GR-.05,-.10),(40,.22,.34),.06)
# ---------- walls ----------
WALLC=dict(sari=('#ffd672','#ffcb58'),pembe=('#ffb3bf','#fc9fae'),nane=('#a6e3cd','#8dd8be'),mavi=('#a5cdf6','#8dbdf0'))
def corner(c=CR):
    m=mat(c,.4,coat=.4)
    for s in (-1,1): slab(m,P(s*4.12-.24,GR,s*4.12+.24,3.4,.08),0,.42,.07)
    slab(m,P(-4.5,3.12,4.5,3.52,.10),0,.52,.09)
def wall_new(k):
    a,b=WALLC[k]; m=[mat(a,.45,coat=.3),mat(b,.45,coat=.3)]
    for i in range(14): box(m[i%2],(0,-4.35+i*.56,.10),(8.3,.55,.22),.06,(math.radians(-2.5),0,0))
    corner(); st=[mat(c,.6,coat=.1,bump=('n',7,.12)) for c in ('#e3a98c','#d99a7d','#edb99e')]
    for r in range(2):
        for i in range(-5,6): x=i*.84+(r%2)*.42; g=sbox(x-.40,GR+r*.36,x+.40,GR+.33+r*.36).intersection(sbox(-4.4,-9,4.4,9)); (g.is_empty or slab(st[(i*3+r)%3],g.buffer(-.05).buffer(.05),.1,.40,.06))
def wall_old():
    m=nmat('#d8c6ae','#bca488',.8,.40,.62,rough=.9,bump=.35); slab(m,P(-4.3,GR,4.3,3.4,.05),0,.22,.03)
    br=[mat(c,.85,bump=('n',9,.3)) for c in ('#b5694c','#a65a40','#c27a5b')]; q=np.random.default_rng(3)
    for cx,cy,rx,ry in ((-3.2,2.1,1.0,.62),(3.5,-1.4,.62,1.0),(-2.7,-3.9,1.25,.62),(3.3,2.5,.7,.4)):       # the plaster came off
        hole=Polygon([(cx+math.cos(t)*rx*q.uniform(.75,1.15),cy+math.sin(t)*ry*q.uniform(.75,1.15)) for t in np.linspace(0,6.28,15)[:-1]]).buffer(-.05).buffer(.08).intersection(sbox(-4.2,GR,4.2,3.3)); slab(mat('#8b6a55',.95),hole,.2,.235,.005)
        for r in range(-6,7):
            for k in range(-4,5):
                g=affinity.translate(sbox(-.22,-.095,.22,.095),cx+k*.48+(r%2)*.24,cy+r*.225).intersection(hole.buffer(-.02))
                if not g.is_empty and g.area>.02: slab(br[q.integers(3)],g,.22,.29,.02)
    d=mat('#7d6551',.95)
    for p in ([(-.4,3.2),(-.2,2.8),(-.45,2.5),(-.2,2.1),(-.3,1.8)],[(-.45,2.5),(-.8,2.3),(-.9,2.05)],[(4.0,1.4),(3.6,1.1),(3.75,.8),(3.4,.4)],[(.8,-3.0),(.95,-3.5),(.75,-3.9),(.9,-4.4)]): tube(d,[(x,y,.225) for x,y in p],.022)
    c=nmat('#cbb9a0','#a8947b',1.4,rough=.9,bump=.3)
    for s in (-1,1): slab(c,P(s*4.12-.24,GR,s*4.12+.24,3.4,.05),0,.36,.05)
    slab(c,P(-4.5,3.12,4.5,3.46,.05),0,.46,.05)
# ---------- roof ----------
def tiles(ms,seed=0,rough=False):
    q=np.random.default_rng(seed); E=[(4.95,3.42),(4.05,5.15)]
    for r in range(5):
        y=5.0-r*.40; w=4.05+(5.15-y)*.52
        n=int(w*2/.62)+1; st=w*2/n
        for i in range(n):
            if rough and q.random()<.10 and 0<r<5: continue
            x=-w+st*(i+.5); a=q.uniform(-.09,.09) if rough else 0; g=affinity.rotate(P(x-st*.485,y-.52,x+st*.485,y+.12,.20),math.degrees(a)); slab(ms[q.integers(len(ms))],g,.30+r*.05,.48+r*.05,.07)
def roof_old():
    slab(mat('#6d5140',.9),Polygon([(-4.75,3.3),(4.75,3.3),(4.0,5.1),(-4.0,5.1)]),.1,.30,.03); tiles([nmat(a,b,2,rough=.9,bump=.3) for a,b in (('#a08a7c','#85705f'),('#94796a','#7b6254'),('#aa9788','#8f7b6b'))],5,True)
    g=nmat('#a58a78','#8a6f5e',2,rough=.9,bump=.3); slab(g,P(2.35,4.7,3.25,6.0,.05),0,.62,.06); slab(g,affinity.rotate(P(2.2,5.85,3.40,6.15,.05),4),0,.74,.06)
def roof_new():
    slab(mat('#b43a2c',.7),Polygon([(-4.75,3.3),(4.75,3.3),(4.0,5.1),(-4.0,5.1)]),.1,.30,.03); tiles([mat(c,.35,coat=.5) for c in ('#e8553f','#e04a36','#ee6650')],5); slab(mat(CR,.4,coat=.5),P(-4.2,5.0,4.2,5.32,.15),.3,.72,.11)
    r=mat(RED,.3,coat=.7); c=mat(CR,.35,coat=.5); slab(c,P(2.35,4.7,3.25,6.05,.08),0,.66,.10); slab(r,P(2.18,5.9,3.42,6.26,.12),0,.80,.11)
# ---------- window ----------
WIN=(-3.55,-2.55,.45,.35)
def window():
    x0,y0,x1,y1=WIN; g=P(x0,y0,x1,y1,.16); slab(mat('#ffce7d',.6,emit=.55,ecol='#ffb95e'),g,.05,.12,.02); w=woodm('#eab072','#d2935a',.8,.4,'x')
    for i in range(6): slab(mat('#f9c98f' if i%2 else '#fbd29d',.7,emit=.55,ecol='#ffc27a'),sbox(x0+.1+i*.64,y0+.1,x0+.72+i*.64,y1-.1),.1,.14,.01)
    for y in (y0+.42,y0+1.16): slab(w,P(x0+.1,y-.1,x1-.1,y+.02,.03),.12,.45,.03)
    fr=mat('#fffaf0',.3,coat=.7); slab(fr,P(x0-.18,y0-.18,x1+.18,y1+.18,.22).difference(P(x0+.06,y0+.06,x1-.06,y1-.06,.12)),.1,.58,.09); slab(fr,P(x0-.36,y0-.40,x1+.36,y0-.10,.10),.1,.78,.10); point(((x0+x1)/2,y1-.5,1.0),90,.6,'#ffc98a')
def planks():
    """dirty glass, nailed shut"""
    x0,y0,x1,y1=WIN; slab(nmat('#6f6a60','#4d4a45',1.1,rough=.5,bump=.1),P(x0,y0,x1,y1,.1),.30,.42,.02); slab(nmat('#b8a68e','#93816b',1.6,rough=.9,bump=.3),P(x0-.2,y0-.2,x1+.2,y1+.2,.2).difference(P(x0+.06,y0+.06,x1-.06,y1-.06,.1)),.3,.66,.07); slab(nmat('#b8a68e','#93816b',1.6,rough=.9,bump=.3),P(x0-.38,y0-.42,x1+.38,y0-.08,.08),.1,.86,.08)
    n=mat('#5a5048',.4,.8); cx=(x0+x1)/2
    for i,(y,a) in enumerate(((-.12,5),(-1.0,-7),(-1.95,3.5))):
        slab(woodm('#a88462','#7c5c40',.9,.85,'x',0,i+1),affinity.rotate(P(cx-2.25,y-.24,cx+2.25,y+.24,.03),a),.62,.84,.03)
        for s in (-2.0,2.0): t=math.radians(a); sphere(n,(cx+s*math.cos(t),y+s*math.sin(t),.86),(.06,.06,.03))
# ---------- door ----------
DX=2.3
def door_old():
    w=[woodm('#94755a','#6b4f39',.9,.9,'y',0,i) for i in range(4)]; slab(nmat('#a8947b','#86735d',1.4,rough=.9,bump=.3),P(DX-1.05,GR,DX+1.05,-.35,.06),.1,.50,.05); slab(mat('#3a2a20',.9),P(DX-.86,GR+.02,DX+.86,-.55,.04),.3,.52,.01)
    for i in range(4): slab(w[i],affinity.rotate(P(DX-.84+i*.42,GR+.10+(i==2)*.22,DX-.44+i*.42,-.60-(i==1)*.16,.03),(0,.6,-.8,0)[i]),.5,.62,.03)
    for y in (-1.3,-3.7): slab(w[1],affinity.rotate(P(DX-.80,y-.14,DX+.80,y+.14,.03),-2),.6,.74,.03)
    sphere(mat('#6d6258',.5,.8),(DX+.55,-2.6,.72),(.11,.11,.09)); slab(mat('#8d7f70',.9),P(DX-1.2,GR-.22,DX+1.2,GR+.06,.05),0,.7,.05)
def door_new():
    fr=mat('#fffaf0',.3,coat=.7); r=mat(RED,.22,coat=1); r2=mat('#c81d22',.3,coat=.8); go=mat('#f3b640',.18,1,coat=.5); arch=lambda k,top:P(DX-k,GR,DX+k,top,.12)
    slab(fr,arch(1.08,-.32),.1,.52,.09); slab(r,arch(.86,-.56),.35,.66,.08); g=Point(DX,-1.55).buffer(.55,40); slab(fr,g.buffer(.12).difference(g.buffer(-.02)),.6,.80,.05); slab(mat('#ffcf86',.15,coat=1,emit=.7,ecol='#ffbb62'),g,.6,.70,.02); slab(fr,line([(DX,-2.05),(DX,-1.05)],.035).union(line([(DX-.5,-1.55),(DX+.5,-1.55)],.035)),.66,.76,.02)
    for s in (-1,1): slab(r2,P(DX+s*.40-.32,-4.35,DX+s*.40+.32,-2.62,.08),.6,.72,.05)
    tube(go,[(DX+.62,-2.55,.78),(DX+.70,-2.85,.90),(DX+.62,-3.15,.78)],.06); slab(mat('#e9b58c',.7),P(DX-1.25,GR-.26,DX+1.25,GR+.06,.08),0,.74,.08)
    lf=mat('#4faa55',.5,coat=.3); q=np.random.default_rng(1)                              # a wreath with a bow
    slab(mat('#b9563f',.9,bump=('n',30,.3)),P(DX-.8,GR-.72,DX+.8,GR-.30,.08),-.05,.06,.03)
def bow(x,y,z,s,m):
    for k in (-1,1): tube(m,[(x+k*(.08+.62*math.sin(t))*s,y+.36*math.sin(2*t)*.9*s,z+.2*math.sin(t)*s) for t in np.linspace(0,math.pi,18)],.085*s*1.3)
    sphere(m,(x,y,z+.06),(.15*s,.14*s,.12*s))
# ---------- awning ----------
def awning_old():
    r=nmat('#9b8a78','#766755',2,rough=.6); tube(r,[(-4.3,.72,.9),(4.3,.72,.9)],.07)
    for x in (-4.0,0,4.0): tube(r,[(x,1.25,.2),(x,.72,.9)],.06)
    c=[nmat(a,b,1.2,rough=.95,bump=.3) for a,b in (('#b58a7c','#9c7265'),('#cfc0a8','#b5a48b'))]; q=np.random.default_rng(6)
    for i,x in enumerate((-3.75,-3.05,-2.35,1.9,2.6)): ln=q.uniform(.55,1.15); g=Polygon([(x-.34,1.25),(x+.34,1.25),(x+.34,.72-ln*.6),(x+.12,.72-ln*.35),(x-.05,.72-ln*.75),(x-.34,.72-ln*.45)]); slab(c[i%2],rnd(g,.02),.82,.90,.02)
def awning(col):
    n=9; w=1.0; c=[mat(col,.55,coat=.15,bump=('n',60,.05)),mat(CR,.6,coat=.12,bump=('n',60,.05))]
    for i in range(n):
        x=(i-(n-1)/2)*w; g=unary_union([sbox(x-w/2+.004,-.12,x+w/2-.004,1.42),affinity.scale(Point(x,-.12).buffer(w/2-.004,40),1,.80)]); slab(c[i%2],g,.55,1.15,.14)
    slab(mat(CR,.35,coat=.6),P(-4.62,1.26,4.62,1.58,.12),.2,1.10,.12); tube(mat('#f0b24a',.2,1,coat=.4),[(-4.5,.10,1.22),(4.5,.10,1.22)],.045)
AW=dict(kirmizi=RED,nane='#2fae95',mavi='#3b86dd',mor='#9a5fd0')
# ---------- things to buy ----------
def flower(x,y,z,s,c,seed=0):
    m=mat(c,.45,coat=.4,sss=.1); a0=seed*.7
    for i in range(5): a=a0+i*1.2566; sphere(m,(x+math.cos(a)*.13*s,y+math.sin(a)*.13*s,z),(.105*s,.105*s,.06*s))
    sphere(mat('#ffd23f',.4,coat=.5),(x,y,z+.05*s),(.075*s,.075*s,.05*s))
FC=('#ff6f91','#ffffff','#ff4d5e','#ffb13d','#c987f0')
def green(x,y,w,h,z,n,seed):
    q=np.random.default_rng(seed); ms=[mat(c,.5,coat=.25) for c in ('#5bb552','#48a04a','#76c863')]
    for i in range(n): a,b=q.uniform(-1,1),q.uniform(-1,1); sphere(ms[i%3],(x+a*w,y+b*h*(1-.5*a*a),z+q.uniform(-.1,.12)),(q.uniform(.13,.21),q.uniform(.10,.16),.10))
def pots():
    for s,x in ((0,.72),(1,3.88)):
        g=Polygon([(x-.44,-4.35),(x+.44,-4.35),(x+.32,-5.25),(x-.32,-5.25)]); slab(mat('#e98a5c',.45,coat=.3),rnd(g,.05),.4,1.15,.16); slab(mat('#f29a6c',.4,coat=.4),P(x-.52,-4.50,x+.52,-4.22,.10),.35,1.22,.10); green(x,-3.75,.44,.46,.85,46,s+2); q=np.random.default_rng(s+9)
        for i,(a,b) in enumerate(((-.32,-.05),(.05,.28),(.34,-.02),(-.06,-.18),(.24,.42),(-.28,.38))): flower(x+a,-3.72+b,1.06,1.15,FC[(i+s*2)%5],i)
def flowerbox():
    slab(woodm('#e9b27a','#cd8f56',.8,.4,'x',.3),P(-3.45,-3.72,.35,-3.17,.10),.7,1.25,.10); q=np.random.default_rng(3)
    for i in range(9): green(-3.2+i*.41,-3.07,.24,.20,1.1,12,i+20)
    for i in range(12): flower(-3.3+i*.32,-2.99+.13*math.sin(i*2.1),1.30,1.05,FC[(i*2)%5],i)
    for i in range(6): tube(mat('#48a04a',.5),[(-3.1+i*.63,-3.22,1.28),(-3.05+i*.63,-3.47,1.36),(-3.12+i*.63,-3.72-.12*(i%2),1.32)],.035); green(-3.09+i*.63,-3.55,.05,.16,1.34,4,i+50)
def board_():
    """a board on the pavement with a cookie in chalk"""
    w=woodm('#d9995c','#b97640',.8,.5,'y',.3); g=Polygon([(-1.02,-6.25),(.42,-6.25),(.28,-4.35),(-.88,-4.35)]); slab(w,rnd(g,.05),.55,.85,.07); slab(mat('#33443f',.9,bump=('n',20,.08)),affinity.translate(rnd(Polygon([(-.86,-6.05),(.26,-6.05),(.14,-4.53),(-.74,-4.53)]),.03),0,0),.80,.88,.01); c=mat('#fff6e6',.95,emit=.3,ecol='#ffffff'); x,y=-.30,-5.12
    tube(c,[(x+.36*math.cos(t),y+.36*math.sin(t),.89) for t in np.linspace(0,6.283,40)],.028)
    for a,b in ((-.15,.12),(.12,.17),(.02,-.05),(.18,-.12),(-.14,-.18)): sphere(c,(x+a,y+b,.89),(.05,.05,.02))
    for yy,wd in ((-5.70,.36),(-5.88,.24)): tube(c,[(x-wd,yy,.89),(x-wd*.3,yy+.02,.89),(x+wd*.3,yy-.02,.89),(x+wd,yy,.89)],.026)
    for xx in (-.80,.20): slab(w,P(xx-.09,-6.50,xx+.09,-6.15,.04),.4,.8,.04)
def lights():
    wire=mat('#6b4a36',.7); bulbs=[mat(c,.2,coat=1,emit=1.6,ecol=c) for c in ('#ffd45e','#ff7a6e','#7fd6ff','#a7e87a')]; k=0
    for a,b in ((-4.2,-1.4),(-1.4,1.4),(1.4,4.2)):
        f=lambda t:(a+(b-a)*t,4.72-.60*4*t*(1-t),.95); tube(wire,[f(t) for t in np.linspace(0,1,20)],.024)
        for t in np.linspace(.10,.90,6): x,y,z=f(t); cyl(wire,(x,y-.06,z),.055,.05,.02); sphere(bulbs[k%4],(x,y-.19,z+.02),(.105,.14,.105)); k+=1
def bench():
    w=woodm('#e7a566','#c98348',.8,.45,'x',.3); i_=mat('#3d8f80',.35,coat=.6)
    for x in (-3.35,-1.25): slab(i_,P(x-.10,-5.62,x+.10,-3.62,.08),.6,.95,.06)
    for y in (-3.80,-4.12,-4.44): slab(w,P(-3.62,y-.13,-.98,y+.13,.08),.9,1.10,.06)
    slab(w,P(-3.72,-4.98,-.88,-4.66,.09),.9,1.75,.09); slab(w,P(-3.72,-5.18,-.88,-4.98,.06),.9,1.62,.05)
    slab(mat('#ff8fa0',.7,coat=.15,bump=('n',25,.1)),affinity.rotate(P(-3.40,-4.75,-2.60,-3.95,.20),8),1.2,1.62,.18); slab(mat('#ffe08a',.7,coat=.15,bump=('n',25,.1)),affinity.rotate(P(-2.0,-4.75,-1.25,-4.02,.20),-9),1.2,1.62,.18)
def lamp():
    m=mat('#2f7d70',.3,coat=.8); g=mat('#f3b640',.2,1,coat=.4); x=-4.66; tube(m,[(x,-5.5,.9),(x,.9,.9)],.085); slab(m,P(x-.34,-5.75,x+.34,-5.35,.10),.5,1.2,.10); slab(m,P(x-.22,-5.40,x+.22,-4.95,.08),.6,1.1,.08); sphere(g,(x,-3.0,.92),(.14,.09,.12))
    slab(mat('#ffe9a8',.15,coat=1,emit=2.4,ecol='#ffd77a'),rnd(Polygon([(x-.24,1.0),(x+.24,1.0),(x+.36,1.75),(x-.36,1.75)]),.04),.6,1.15,.10); slab(m,P(x-.32,.86,x+.32,1.04,.06),.5,1.25,.05); slab(m,rnd(Polygon([(x-.46,1.72),(x+.46,1.72),(x+.12,2.10),(x-.12,2.10)]),.04),.5,1.3,.06); sphere(g,(x,2.20,.9),(.10,.12,.10))
    for s in (-1,1): tube(m,[(x+s*.24,1.0,1.18),(x+s*.36,1.75,1.18)],.03)
def cafe():
    """a small round table with coffee and cookies, two chairs"""
    r=mat(RED,.28,coat=.8); c=mat(CR,.3,coat=.7); i_=mat('#3d8f80',.35,coat=.6); x,y=3.35,-5.95
    for s in (-1,1):
        q=x+s*1.02; slab(r,rnd(P(q-.38,y+.05,q+.38,y+1.02,.30).difference(P(q-.22,y+.25,q+.22,y+.84,.18)),.04),.5,.80,.07); slab(r,P(q-.44,y-.22,q+.44,y+.10,.12),.5,1.25,.10)
        for d in (-.32,.32): tube(i_,[(q+d,y-.15,.9),(q+d*1.15,y-1.05,.9)],.05)
    tube(i_,[(x,y,1.2),(x,y-1.05,1.2)],.09); slab(i_,P(x-.42,y-1.22,x+.42,y-1.02,.08),.9,1.5,.07); slab(c,affinity.scale(Point(x,y+.12).buffer(.86,48),1,.40),1.15,1.42,.11); slab(r,affinity.scale(Point(x,y+.12).buffer(.86,48),1,.40),1.05,1.22,.06)
    w=mat('#ffffff',.2,coat=1)
    for s,xx in ((-1,x-.42),(1,x+.44)): slab(w,rnd(Polygon([(xx-.17,y+.48),(xx+.17,y+.48),(xx+.12,y+.20),(xx-.12,y+.20)]),.04),1.4,1.72,.07); slab(mat('#8a4a22',.2,coat=1),affinity.scale(Point(xx,y+.46).buffer(.13,24),1,.25),1.70,1.74,.01); tube(w,[(xx+s*(.15+.09*math.sin(t)),y+.34+.07*math.cos(t),1.56) for t in np.linspace(0,math.pi,10)],.028)
    slab(w,affinity.scale(Point(x,y+.12).buffer(.28,30),1,.42),1.4,1.47,.02)
    for a,b in ((-.10,.17),(.11,.18),(0,.28)): slab(nmat('#f2b25e','#dc8f3c',3,rough=.6,bump=.25),affinity.scale(Point(x+a,y+b).buffer(.14,24),1,.62),1.48,1.58,.04)
def bike():
    """the delivery bicycle with a box of cookies"""
    r=mat(RED,.22,coat=1); k=mat('#3a3340',.6); s_=mat('#e8ecef',.2,1); g=mat('#f3b640',.2,1,coat=.4); w=woodm('#e3a262','#c4804a',.8,.5,'x',.3); A,B=(-4.15,-6.45),(-1.75,-6.45); z=1.2
    for c in (A,B):
        torus(k,(*c,z),.62,.075); torus(s_,(*c,z),.54,.03); sphere(g,(*c,z+.05),(.10,.10,.08))
        for i in range(8): a=i*math.pi/8; tube(s_,[(c[0]-.54*math.cos(a),c[1]-.54*math.sin(a),z),(c[0]+.54*math.cos(a),c[1]+.54*math.sin(a),z)],.011)
    a,b,c,d=(-3.05,-6.50),(-3.45,-5.55),(-2.15,-5.55),(-2.10,-5.30); T=lambda p,q,e=.065:tube(r,[(*p,z+.1),(*q,z+.1)],e)
    T(A,a);T(A,b);T(a,b);T(a,c);T(b,c);T(B,d,.06); sphere(g,(*a,z+.15),(.15,.15,.08)); tube(r,[(*d,z+.1),(-2.15,-5.05,z+.1),(-2.42,-4.95,z+.2)],.055); tube(k,[(-2.36,-4.97,z+.2),(-2.62,-4.92,z+.25)],.08); slab(mat('#7a3f2a',.5,coat=.4),P(-3.75,-5.44,-3.15,-5.24,.09),z-.1,z+.35,.08); tube(r,[(*b,z+.1),(-3.47,-5.3,z+.1)],.05)
    slab(w,P(-1.98,-5.72,-.92,-5.02,.06),z-.3,z+.45,.06); slab(mat(CR,.4,coat=.4),P(-1.88,-5.62,-1.02,-5.12,.05),z+.40,z+.48,.02); cookie_(-1.45,-5.37,z+.44,.19); 
    for x in (-1.75,-1.35,-1.08): cookie_(x,-4.95+.05*math.sin(x*9),z-.05,.17)
    slab(w,P(-4.62,-5.72,-3.92,-5.58,.04),z-.1,z+.4,.04)
def low(f,d):
    def g():
        f()
        for o in bpy.data.objects:
            if o.type in ('MESH','CURVE') and o.parent is None: o.location=o.location+V((0,d,0))
    return g
def giant():
    """the big smiling cookie on the roof"""
    x,y,r=-.55,6.02,1.12; g=nmat('#f4b660','#df9440',2.2,rough=.55,bump=.22,coat=.2)
    for s in (-1,1): tube(mat('#c8453c',.3,coat=.6),[(x+s*.62,5.15,.5),(x+s*.55,5.5,.6)],.09)
    slab(g,Point(x,y).buffer(r,64),.4,1.0,.24); d=mat('#5a2a16',.2,coat=1)
    for a,k,s in ((.45,.80,.12),(1.25,.78,.10),(2.0,.80,.12),(2.75,.82,.10),(3.6,.80,.12),(4.3,.80,.10),(5.0,.80,.12),(5.75,.82,.10),(1.6,.42,.09)): sphere(d,(x+math.cos(a)*r*k,y+math.sin(a)*r*k,1.0),(s,s,.08))
    e=mat('#2a1510',.08,coat=1); wh=mat('#ffffff',.2,emit=.6)
    for s in (-1,1): sphere(e,(x+s*.36,y+.10,1.02),(.13,.17,.08)); sphere(wh,(x+s*.36+.04,y+.17,1.09),(.045,.05,.03)); sphere(mat('#ff8f86',.6),(x+s*.60,y-.16,1.01),(.15,.10,.03))
    tube(e,[(x+.30*math.sin(t),y-.20-.17*math.cos(t),1.04) for t in np.linspace(-1.25,1.25,14)],.042)
def balloons():
    st=mat('#fff6e6',.7); o=(-3.55,5.15)
    for x,y,c in ((-4.15,6.35,'#ff5b6e'),(-3.05,6.55,'#ffd23f'),(-3.62,7.05,'#5cc8f2')): tube(st,[(o[0],o[1],.6),((o[0]+x)/2+.05,(o[1]+y)/2-.2,.7),(x,y-.50,.75)],.016); m=mat(c,.12,coat=1,sss=.15); sphere(m,(x,y,.75),(.42,.50,.36)); sphere(m,(x,y-.52,.75),(.06,.05,.05)); sphere(mat('#ffffff',.2,emit=.4),(x-.15,y+.20,1.06),(.07,.11,.02))
def sign_():
    slab(woodm('#a98867','#7d6046',.9,.8,'x',0),P(-2.35,1.72,2.35,2.78,.10),.2,.62,.09)
def sign2():
    slab(mat('#a5141c',.3,coat=.8),P(-2.62,1.62,2.62,2.84,.42),.2,.55,.10); slab(mat(RED,.18,coat=1),P(-2.56,1.68,2.56,2.78,.40),.4,.72,.12); slab(mat(CR,.35,coat=.6),P(-2.22,1.86,2.22,2.60,.30),.62,.78,.05); L=mat('#fff3c4',.2,emit=2.8,ecol='#ffdf8a'); g=mat('#f3b640',.18,1,coat=.5); R=ring(P(-2.40,1.78,2.40,2.68,.36).exterior.coords,.02); n=30
    for i in range(n): x,y=R[int(i*len(R)/n)]; sphere(g,(x,y,.72),(.075,.075,.04)); sphere(L,(x,y,.75),(.055,.055,.055))
N={'bg':bg,'duvar0':wall_old,'cati0':roof_old,'cati':roof_new,'cam':window,'cam0':planks,'kapi0':door_old,'kapi':door_new,'tente0':awning_old,'saksi':pots,'cicek':flowerbox,'tahta':low(board_,-.12),'isik':lights,'bank':low(bench,-.12),'lamba':lamp,'masa':low(cafe,-.40),'bisiklet':low(bike,-.42),'dev':giant,'balon':balloons,'levha0':sign_,'levha':sign2,**{'duvar_'+k:(lambda k=k:wall_new(k)) for k in WALLC},**{'tente_'+k:(lambda k=k:awning(AW[k])) for k in AW}}
# where shadows may fall: height, and the part of the scene that is there to catch them (never the sky)
ALL=(-30,-30,30,30); LOW=(-30,-30,30,GR+.05); WALL=(-4.3,GR,4.3,3.3)
CATCH={'bg':None,'dev':None,'balon':None,'cati0':(.2,WALL),'cati':(.2,WALL),'cam':(.03,WALL),'cam0':(.2,WALL),'kapi0':(.2,WALL),'kapi':(.2,WALL),'tente0':(.3,WALL),'levha0':(.2,WALL),'levha':(.2,WALL),'isik':(.60,(-4.4,3.2,4.4,5.1)),'cicek':(.3,WALL),'duvar0':(-.05,LOW)}
def draw(n):
    w,h=(16,28) if n=='bg' else (SW,SH); u=PX*Q*(.62 if n=='bg' else 1); s=reset(int(w*u),int(h*u),24 if Q==1 else 12,n!='bg'); light(); N[n]()
    q=CATCH.get(n) or ({'duv':CATCH['duvar0'],'ten':(.3,WALL)}.get(n[:3]) if '_' in n else None) or (None if n in CATCH else (-.05,ALL))
    if q: z,(a,b,c,d)=q; g=box(mat('#e2a873',.7),((a+c)/2,(b+d)/2,z-.05),(c-a,d-b,.1),0); g.is_shadow_catcher=True
    cam(w,h); render('st_'+n+'.png')
if __name__=='__main__':
    for a in (N if sys.argv[1:]==['all'] else sys.argv[1:]): draw(a)
