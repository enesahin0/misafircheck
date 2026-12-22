"""The first order box and the sign it brings: tabela0 (old board), tabela1 (new sign with bulbs), kutu (tea box). python order.py <name> ..."""
from ui import *
DOWN=-1.75   # the hanging signs sit low in their picture; the ropes run up to its top edge
def old():
    """one thick plank on two ropes"""
    y=DOWN; w=woodm('#c08a55','#94653a',.9,.8,'x',0); g=Polygon(rr_(4.75,1.45,.20)); slab(w,affinity.translate(g,0,y),.05,.40,.09); wall(mat('#7a4f2c',.8),affinity.translate(Polygon(rr_(4.35,1.05,.12)),0,y),.395,.004,.020)
    r=mat('#e2bd84',.85); d=mat('#5a3a20',.7)
    for x in (-1.95,1.95):
        cyl(d,(x,y+.40,.41),.13,.03,.01)
        for q in (0,math.pi): tube(r,[(x+.045*math.cos(t*9+q),y+.40+t,.46+.045*math.sin(t*9+q)) for t in np.linspace(0,5.4,170)],.052)
        sphere(r,(x,y+.38,.47),(.125,.115,.10))
def new():
    """cherry red, cream face, a gold rim with little lamps, a cookie on each side and a steaming cup on top"""
    gold=mat('#f3b640',.18,1,coat=.5); g=Polygon(rr_(5.5,1.75,.62)).union(affinity.translate(Point(0,0).buffer(.86,40),0,.78)); g=rnd(g,.18)
    slab(mat('#a5141c',.3,coat=.8),g.buffer(.06),0,.30,.10); slab(mat(RED,.18,coat=1),g,.18,.52,.14); wall(gold,g.buffer(-.13),.52,.02,.035)
    slab(mat('#fff8ea',.35,coat=.6),Polygon(rr_(4.15,1.02,.42)),.44,.60,.06)
    L=mat('#fff3c4',.2,emit=3.2,ecol='#ffdf8a'); R=ring(g.buffer(-.13).exterior.coords,.02); n=26
    for i in range(n): x,y=R[int(i*len(R)/n)]; cyl(gold,(x,y,.50),.10,.07,.02) if False else sphere(gold,(x,y,.53),(.105,.105,.05)); sphere(L,(x,y,.58),(.078,.078,.075))
    w=mat('#ffffff',.2,coat=1,sss=.05); y0=1.02                                          # the cup, seen a little from above
    slab(w,rnd(Polygon([(-.34,y0+.20),(.34,y0+.20),(.24,y0-.22),(-.24,y0-.22)]),.07),.50,.80,.08); slab(mat('#c9762e',.2,coat=1),affinity.scale(Point(0,y0+.17).buffer(.27,24),1,.22),.79,.83,.01); tube(w,[(.30+.17*math.sin(t),y0+.02+.12*math.cos(t),.66) for t in np.linspace(0,math.pi,10)],.045)
    for s in (-.11,.11): tube(mat('#fff6e6',.6),[(s+.035*math.sin(t*2.4),y0+.27+t*.10,.80) for t in np.linspace(0,2.4,12)],.022)
def hung():
    """the new sign on two golden rods"""
    new(); [setattr(o,'location',o.location+V((0,DOWN,0))) for o in bpy.data.objects if o.type in ('MESH','CURVE') and o.parent is None]
    m=mat('#f3b640',.18,1,coat=.5)
    for x in (-1.75,1.75): tube(m,[(x,DOWN+.7,.25),(x,DOWN+6.2,.25)],.065); sphere(m,(x,DOWN+.95,.26),(.15,.12,.12))
def cookie_(x,y,z,r,e=None):
    slab(nmat('#f2b25e','#dc8f3c',3,rough=.6,bump=.25),affinity.translate(Point(0,0).buffer(r,30),x,y),z,z+.2,.08,e)
    for a,d in ((.3,.55),(1.7,.5),(2.9,.6),(4.1,.45),(5.3,.6),(0,0)): sphere(mat('#5a2a16',.22,coat=.9),(x+math.cos(a)*r*d,y+math.sin(a)*r*d,z+.2),(.07,.07,.05),parent=e)
def kutu():
    """a white cake box with a red lid and a bow, a cup of tea beside it"""
    w=mat('#fffaf2',.4,coat=.3); r=mat(RED,.25,coat=.8); d=mat('#c4181f',.4,coat=.4); g=mat('#ffd23f',.25,coat=.8)
    slab(w,affinity.translate(rnd(Polygon(rr_(2.6,1.9,.16)),.1),-.35,.1),0,1.0,.08); slab(r,affinity.translate(rnd(Polygon(rr_(2.8,2.1,.2)),.1),-.35,.1),.92,1.32,.10)
    slab(g,affinity.translate(sbox(-.17,-1.07,.17,1.07),-.35,.1),1.28,1.37,.03); slab(g,affinity.translate(sbox(-1.42,-.17,1.42,.17),-.35,.1),1.28,1.37,.03); slab(g,sbox(-.52,-.99,-.18,-.86),0,1.3,.02)
    for s in (-1,1):
        for q in range(1): tube(g,[(-.35+s*(.08+.62*math.sin(t)),.1+.36*math.sin(2*t)*.9+.1*math.sin(t),1.42+.30*math.sin(t)) for t in np.linspace(0,math.pi,22)],.085)
        tube(g,[(-.35+s*.05,.05,1.45),(-.35+s*.28,-.30,1.46),(-.35+s*.42,-.66,1.42)],.08)
    sphere(g,(-.35,.1,1.50),(.17,.15,.13))
    c=mat('#ffffff',.15,coat=1,sss=.05); x,y=1.45,-.62; lathe(c,[(0,0),(.62,.02),(.72,.10),(.60,.08),(0,.06)],(x,y,0)); lathe(c,[(0,.06),(.24,.07),(.40,.28),(.47,.62),(.43,.62),(.36,.30),(0,.14)],(x,y,.02)); cyl(mat('#b9581c',.08,coat=1),(x,y,.50),.42,.02,.004); tube(c,[(x+.42+.24*math.sin(t),y,.36+.17*math.cos(t)) for t in np.linspace(0,math.pi,12)],.055)
    lathe(r,[(.455,.0),(.475,.0),(.480,.05),(.46,.05)],(x,y,.50))
N=dict(tabela0=(old,5.4,6.0,120),tabela1=(new,6.2,3.9,150),tabela2=(hung,6.2,6.2,120),kutu=(kutu,4.6,3.9,110))
if __name__=='__main__':
    for a in sys.argv[1:]: f,w,h,u=N[a]; sheet(a,f,w,h,unit=u,spp=24)
