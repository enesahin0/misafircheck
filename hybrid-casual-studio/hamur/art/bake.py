"""Cookie Mood: every cutter, cookie and the kitchen itself. blender-python bake.py <what> ...  writes <what>.png in the current folder"""
import os,sys
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(HERE,'..','..','tools','art'))
from kit import *
import json
from shapely.geometry import Polygon,Point,box as sbox
from shapely.ops import unary_union
from shapely import affinity
SHAPES=json.load(open(os.path.join(HERE,'..','src','shapes.json'))); EL=math.radians(65); UNIT=int(os.environ.get('PX',160));   # PX=120 is enough for the small two-dough cookies
rng=np.random.default_rng(3)
MANP=[[1.5,.02],[1.98,.18],[2.12,.6],[1.92,1.0],[2.35,1.06],[2.78,1.08],[2.96,1.4],[2.76,1.72],[2.25,1.74],[2.14,2.02],[2.5,2.42],[2.6,2.78],[2.2,2.97],[1.86,2.78],[1.5,2.34],[1.14,2.78],[.8,2.97],[.4,2.78],[.5,2.42],[.86,2.02],[.75,1.74],[.24,1.72],[.04,1.4],[.22,1.08],[.65,1.06],[1.08,1.0],[.88,.6],[1.02,.18]]
def bez(p0,*seg,n=20):
    o=[p0]; 
    for a,b,c in seg:
        p=o[-1]; o+=[tuple((1-t)**3*np.array(p)+3*(1-t)**2*t*np.array(a)+3*(1-t)*t*t*np.array(b)+t**3*np.array(c)) for t in np.linspace(0,1,n)[1:]]
    return o
def cr(P,n=5):
    P=[np.array(p) for p in P]; L=len(P); return [tuple(.5*((2*P[i])+(P[(i+1)%L]-P[i-1])*t+(2*P[i-1]-5*P[i]+4*P[(i+1)%L]-P[(i+2)%L])*t*t+(3*P[i]-P[i-1]-3*P[(i+1)%L]+P[(i+2)%L])*t**3)) for i in range(L) for t in np.linspace(0,1,n+1)[:-1]]
def rnd(p,r): return p.buffer(-r,24).buffer(2*r,24).buffer(-r,24)
def outline(k):
    """cell units, y downwards, sits on the cells of the shape"""
    if k=='dot': return Point(.5,.5).buffer(.44,40)
    if k=='heart': return rnd(Polygon(bez((1,1.93),((.5,1.6),(.04,1.2),(.04,.68)),((.04,0),(.8,-.05),(1,.42)),((1.2,-.05),(1.96,0),(1.96,.68)),((1.96,1.2),(1.5,1.6),(1,1.93)))),.13)
    if k=='star': return rnd(Polygon([(1.5+math.cos(-math.pi/2+i*math.pi/5)*(.80 if i%2 else 1.52),1.58+math.sin(-math.pi/2+i*math.pi/5)*(.80 if i%2 else 1.52)) for i in range(10)]),.10)
    if k=='tree': return rnd(Polygon([(1.5,.0),(2.12,.80),(1.90,.86),(2.95,1.70),(1.80,1.74),(1.80,1.98),(1.20,1.98),(1.20,1.74),(.05,1.70),(1.10,.86),(.88,.80)]),.07)
    if k=='moon': return rnd(Point(.98,1.02).buffer(.95,48).difference(Point(1.42,.52).buffer(.80,48)),.07)
    if k=='man': return Polygon(cr(MANP))
    if k=='carrot':
        b=Polygon(cr([(.5,.72),(.80,.74),(.93,.98),(.86,1.5),(.70,2.2),(.5,2.94),(.30,2.2),(.14,1.5),(.07,.98),(.20,.74)])); g=unary_union([Polygon(cr([(.5+dx*.0,.82),(.5+dx-.13,.40),(.5+dx*1.25,.08),(.5+dx+.13,.40)])) for dx in (-.24,0,.24)]); return rnd(unary_union([b,g]).buffer(.03),.05)
    if k=='candy': return rnd(unary_union([Point(1,.5).buffer(.43,40),Polygon([(.80,.5),(.06,.06),(.16,.5),(.06,.94)]).buffer(.03),Polygon([(1.2,.5),(1.94,.06),(1.84,.5),(1.94,.94)]).buffer(.03)]),.05)
    if k=='crown': return rnd(Polygon([(.10,.10),(.86,1.02),(1.5,.55),(2.14,1.02),(2.90,.10),(2.72,1.93),(.28,1.93)]).union(Point(.14,.20).buffer(.15)).union(Point(2.86,.20).buffer(.15)).union(Point(1.5,.60).buffer(.15)),.07)
def size(k): c=SHAPES[k]['cells']; return max(a for a,_ in c)+1,max(b for _,b in c)+1
def polys(g): return [g] if g.geom_type=='Polygon' else [x for x in getattr(g,'geoms',[]) if x.area>.004]
def centre(k,g): w,h=size(k); return affinity.translate(affinity.scale(g,1,-1,origin=(0,0)),-w/2,h/2)
def ring(co,step=.02):
    from shapely.geometry import LinearRing
    l=LinearRing(co); n=max(16,int(l.length/step)); return [l.interpolate(i/n,normalized=True).coords[0] for i in range(n)]
def slab(m,g,z0,z1,bev,parent=None):
    """solid with a rounded edge, standing on z0"""
    for p in polys(g):
        d=(z1-z0)/2-bev; shape2d(m,ring(p.exterior.coords),max(.001,d),bev,(0,0,(z0+z1)/2),(0,0,0),1,parent,[ring(i.coords) for i in p.interiors])
def wall(m,g,z,h,t,parent=None):
    for p in polys(g):
        c=bpy.data.curves.new('w','CURVE'); c.dimensions='3D'; c.fill_mode='FULL'; c.extrude=h/2; c.bevel_depth=t; c.bevel_resolution=5; R=ring(p.exterior.coords,.03); s=c.splines.new('POLY'); s.points.add(len(R)-1); s.use_cyclic_u=True; s.use_smooth=True
        for q,(x,y) in zip(s.points,R): q.co=(x,y,0,1)
        o=obj(c,None,(0,0,z),parent=parent,smooth=False); c.materials.append(m)
def nmat(a,b,scale=3.2,lo=.42,hi=.62,rough=.8,bump=.25,sss=.0,coat=0,bs=16,spots=None,edge=None,swirl=None):
    """two colours mixed by soft noise, with a fine grain"""
    m=mat(a,rough,coat=coat,sss=sss); n=m.node_tree.nodes; l=m.node_tree.links; B=next(x for x in n if x.type=='BSDF_PRINCIPLED'); tc=n.new('ShaderNodeTexCoord'); 
    def noise(s,d=4): t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=s; t.inputs['Detail'].default_value=d; l.new(tc.outputs['Object'],t.inputs['Vector']); return t.outputs[0]
    def mixc(f,x,y,p,q):
        r=n.new('ShaderNodeMapRange'); r.inputs[1].default_value=p; r.inputs[2].default_value=q; l.new(f,r.inputs[0]); k=n.new('ShaderNodeMix'); k.data_type='RGBA'; l.new(r.outputs[0],k.inputs[0])
        for i,v in ((6,x),(7,y)):
            if isinstance(v,str): k.inputs[i].default_value=(*lin(v),1)
            else: l.new(v,k.inputs[i])
        return k.outputs[2]
    c=mixc(noise(scale),a,b,lo,hi)
    if spots: c=mixc(noise(spots[1],2),c,spots[0],spots[2],spots[2]+.08)
    if swirl:
        w=n.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value=.62; w.inputs['Distortion'].default_value=9; w.inputs['Detail'].default_value=2.2; w.inputs['Detail Scale'].default_value=1.1; mp=n.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,.7); mp.inputs['Location'].default_value=(1.7,.4,0); l.new(tc.outputs['Object'],mp.inputs['Vector']); l.new(mp.outputs['Vector'],w.inputs['Vector']); c=mixc(w.outputs['Fac'],c,swirl,.50,.62)
    if edge: g=n.new('ShaderNodeNewGeometry'); sp=n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Normal'],sp.inputs[0]); c=mixc(sp.outputs[2],edge,c,.15,.98)
    l.new(c,B.inputs['Base Color']); bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.05; l.new(noise(bs,5),bp.inputs['Height']); l.new(bp.outputs['Normal'],B.inputs['Normal']); return m
TONE=''   # '' plain dough, 'c' cocoa, 'm' marbled, 'y' turmeric yellow, 'b' blueberry, 'g' both kneaded together
# light, lighter, edge, (specks: colour, size, how many) for raw and baked; each colour also has its own specks, for eyes that mix colours up
DYE=dict(y=(('#fbd51f','#ffe74a','#e0a80f',('#e58a12',15,.64)),('#f0c01c','#f7d238','#b57a10',('#c96f0e',15,.64))),b=(('#6d92e6','#86a7f0','#4a68bd',('#3d4ea8',7,.63)),('#5a7cd0','#6d8fdd','#3a4f98',('#33418c',7,.63))),g=(('#7cc653','#95d56d','#549a35',('#f6ec7a',12,.64)),('#69ad42','#7ebd55','#45761f',('#e2d45c',12,.64))))
GLAZE=dict(y='#ffdc2e',b='#4f83f2',g='#6fcf3c')   # the icing of a dyed cookie
dyem=lambda k: (lambda d:nmat(d[0],d[1],3,.35,.65,.75 if not k else .62,.18 if not k else .35,.15 if not k else 0,edge=d[2],spots=d[3]))(DYE[TONE][k])
rawm=lambda: dyem(0) if TONE in DYE else nmat('#74452a','#855234',3,.35,.65,.75,.18,.10,edge='#55301a') if TONE=='c' else nmat('#f3cf95','#fae3b8',3,.35,.65,.75,.18,.15,edge='#c99058' if TONE else '#e2ac66',swirl='#7a4629' if TONE else None)
bakedm=lambda: dyem(1) if TONE in DYE else nmat('#6a3a1e','#7d4828',3,.35,.65,.62,.35,.06,edge='#47230f',spots=('#4f2912',9,.66)) if TONE=='c' else nmat('#d98a3a','#eaa755',3,.35,.65,.62,.35,.1,edge='#8f4a1a' if TONE else '#a9581c',spots=('#b5641f',9,.66),swirl='#6a3517' if TONE else None)
ginger=lambda: nmat('#a9581f','#bd6b2b',3,.35,.65,.6,.35,.1,edge='#7a3a12')
ice=lambda c: mat(c,.16,coat=1,sss=.18)
SPR=['#ff5d8f','#ffd23f','#3fc3f0','#6fdc7c','#ffffff']
def sprinkles(g,z,n,seed=1,gap=.13):
    q=np.random.default_rng(seed); x0,y0,x1,y1=g.bounds; P=[]; ms=[mat(c,.3,coat=.8) for c in SPR]; g=g.buffer(-.05)
    for _ in range(4000):
        p=(q.uniform(x0,x1),q.uniform(y0,y1))
        if len(P)<n and g.contains(Point(p)) and all(math.dist(p,o)>gap for o in P): P.append(p); a=q.uniform(0,3.14); d=np.array([math.cos(a),math.sin(a)])*.045; tube(ms[len(P)%5],[(p[0]-d[0],p[1]-d[1],z),(p[0]+d[0],p[1]+d[1],z)],.026)
def pipe(m,pts,z,r=.036,cyc=False): tube(m,[(x,y,z) for x,y in pts],r,cyclic=cyc)
def cutter(k,parent=None):
    g=centre(k,outline(k)); c=mat('#e8854a',.22,1,coat=.4); wall(c,g,.30,.46,.030,parent); wall(mat('#f2a06a',.18,1,coat=.5),g.buffer(.012),.60,.03,.060,parent)
def solid(m,g,H,bev,parent=None):
    """one closed body with a rounded edge; the height comes from the distance to the outline, so thin parts (the foot of the tree) stay whole"""
    from mathutils.geometry import delaunay_2d_cdt
    for p in polys(g):
        P=[]; E=[]; B=p.boundary
        for d in [bev*(1-math.cos(a)) for a in np.linspace(0,math.pi/2,9)]+[bev*1.06]:
            for q in polys(p.buffer(-d,16) if d else p):
                for r in (q.exterior,*q.interiors): c=list(r.simplify(.0006).coords)[:-1]; n=len(P); P+=c; E+=[(n+i,n+(i+1)%len(c)) for i in range(len(c))]
        v,_,f,*_=delaunay_2d_cdt([V((x,y)) for x,y in P],E,[],0,1e-6); v=[tuple(a) for a in v]; f=[t for t in f if p.contains(Point(np.mean([v[i] for i in t],0)))]
        up=[math.sqrt(max(0,bev**2-(bev-min(bev,B.distance(Point(a))))**2)) for a in v]; n=len(v); h=H/2-bev
        V3=[(x,y,h+u) for (x,y),u in zip(v,up)]+[(x,y,-h-u) for (x,y),u in zip(v,up)]; F=[tuple(t) for t in f]+[tuple(i+n for i in reversed(t)) for t in f]
        once={}
        for t in f:
            for a,b in zip(t,(*t[1:],t[0])): once[(a,b)]=1
        F+=[(b,a,a+n,b+n) for a,b in once if (b,a) not in once]          # the side between the two halves
        me=bpy.data.meshes.new('s'); me.from_pydata(V3,[],F); me.materials.append(m); me.shade_smooth(); o=link(bpy.data.objects.new('s',me)); o.location=(0,0,H/2); o.parent=parent
def raw(k,parent=None): solid(rawm(),centre(k,outline(k)).buffer(-.01),.30,.12,parent)
def full(k,parent=None):
    """a cutter with its dough inside: which colour this cutter is for"""
    cutter(k,parent); solid(rawm(),centre(k,outline(k)).buffer(-.035),.50,.06,parent)
def baked(k,plain=False,parent=None,choc=False):
    g0=centre(k,outline(k)); w,h=size(k); H=.36; at=lambda x,y:(x-w/2,h/2-y); W=mat('#fffaf2',.3,coat=.7,sss=.1); solid(bakedm(),g0.buffer(.015),H,.14)
    if plain: return
    if k=='man':
        slab(ice('#5b2c17' if choc else '#fff4e2'),g0.buffer(-.13).buffer(-.03).buffer(.03),H-.05,H+.07,.055); H+=.07; R_=mat('#e8385a',.25,coat=.8); e=W if choc else mat('#2b1610',.15,coat=1)
        for x in (1.30,1.70): sphere(e,(*at(x,.55),H+.02),(.075,.085,.05))
        pipe(R_,[at(1.5+.22*math.cos(a),.66+.17*math.sin(a)) for a in np.linspace(.35,math.pi-.35,9)],H+.01,.03)
        for y,c in ((1.25,'#ee3f5f'),(1.60,'#46b86c'),(1.95,'#3fb4ee')): sphere(mat(c,.15,coat=1),(*at(1.5,y),H+.02),(.10,.10,.07))
        for x in (1.20,1.80): sphere(mat('#ff9d9d',.6),(*at(x,.76),H),(.07,.06,.02))
        return
    top=g0.buffer(-.13).buffer(-.03).buffer(.03); z=H+.07; col='#5b2c17' if choc else GLAZE.get(TONE) or SHAPES[k]['ice']
    if k=='carrot':
        slab(ice(col),centre(k,Polygon(cr([(.5,.88),(.70,.90),(.79,1.06),(.72,1.5),(.60,2.1),(.5,2.72),(.40,2.1),(.28,1.5),(.21,1.06),(.30,.90)]))),H-.05,z,.055); G=ice('#46b86c')
        for dx in (-.21,0,.21): pipe(G,[at(.5+dx*.2,.80),at(.5+dx*.9,.45),at(.5+dx*1.15,.24)],H+.02,.055)
        for y,s in ((1.25,-1),(1.60,1),(1.95,-1)): pipe(mat('#e5751c',.3,coat=.6),[at(.5+s*.20,y),at(.5+s*.05,y+.03)],z-.005,.022)
        return
    slab(ice(col),top,H-.05,z,.055)
    if choc: sprinkles(top,z+.01,int(9*top.area),6,.17); return
    if k=='heart':
        pipe(W,ring(top.buffer(-.13).exterior.coords,.06),z,.026,True)
        for a in range(6): pass
        sphere(W,(*at(.62,.62),z),(.09,.06,.03),(0,0,.6))
    if k=='star': sprinkles(top,z+.01,24,4)
    if k=='dot':
        slab(W,Point(0,0).buffer(.13),z-.03,z+.05,.035); q=[(math.cos(a)*.22,math.sin(a)*.22) for a in np.linspace(0,2*math.pi,9)[:-1]]
        for i,p in enumerate(q): sphere(mat(SPR[i%5],.3,coat=.8),(*p,z+.01),.032)
    if k=='moon':
        for x,y,r in ((.36,.62,.06),(.44,1.05,.085),(.72,1.45,.075),(1.14,1.62,.09),(1.52,1.50,.055),(.30,1.30,.045)): sphere(W,(*at(x,y),z-.005),(r,r,.04))
    if k=='candy':
        for a in np.linspace(0,2*math.pi,6)[:-1]: pipe(W,[(.05*math.cos(a),.05*math.sin(a)),(.18*math.cos(a+.5),.18*math.sin(a+.5)),(.27*math.cos(a+1.15),.27*math.sin(a+1.15))],z,.034)
        for s in (-1,1): 
            for t in (-.13,.13): pipe(W,[(s*.52,t*.6),(s*.76,t*1.5)],z-.005,.020)
    if k=='tree':
        for P in ([at(1.12,.76),at(1.5,.90),at(1.86,.72)],[at(.62,1.50),at(1.4,1.40),at(2.2,1.16)]): pipe(W,P,z,.026)
        for i,(x,y) in enumerate(((1.45,.50),(1.32,1.10),(1.78,1.02),(.95,1.36),(1.60,1.55),(2.15,1.45))): sphere(mat(SPR[(i*2)%5],.2,coat=1),(*at(x,y),z+.01),.062)
    if k=='crown':
        pipe(W,[at(.50,1.55),at(1.5,1.62),at(2.50,1.55)],z,.030)
        for x,y,c in ((.40,.62,'#ffd23f'),(2.60,.62,'#ffd23f'),(1.5,.92,'#ffd23f'),(1.5,1.32,'#ee3f5f'),(.92,1.36,'#3fc3f0'),(2.08,1.36,'#3fc3f0')): sphere(mat(c,.12,coat=1),(*at(x,y),z+.01),(.085,.085,.06))
def drizzle(k):
    """a marbled cookie keeps its swirls: only thin lines of icing and a few sprinkles"""
    from shapely.geometry import LineString
    baked(k,True); g=centre(k,outline(k)); I=g.buffer(-.13); x0,y0,x1,y1=g.bounds; n=max(3,int((x1-x0+y1-y0)/.62)); P=[]
    for i in range(n+1): t=i/n; c=(x0+(x1-x0)*t,y0+(y1-y0)*t); s=1 if i%2 else -1; P.append((c[0]+s*1.5*(y1-y0)/2,c[1]-s*1.5*(x1-x0)/2))
    for col,off in (('#fffaf2',0),):
        m=mat(col,.25,coat=1,sss=.1); q=affinity.translate(LineString(P),off,off).intersection(I)
        for l in ([q] if q.geom_type=='LineString' else [z for z in getattr(q,'geoms',[]) if z.geom_type=='LineString']):
            if l.length>.12: tube(m,[(*l.interpolate(u,normalized=True).coords[0],.375) for u in np.linspace(0,1,max(2,int(l.length/.12)))],.034)
    sprinkles(g.buffer(-.08),.40,int(g.area*3.4),3,.24)
def chips():
    m=mat('#4a2212',.28,coat=.5)
    for i in range(3): a=i*2.1; lathe(m,[(0,-.04),(.09,-.03),(.12,0),(.115,.03),(.06,.09),(.03,.15),(0,.17)],(math.cos(a)*.23,-math.sin(a)*.23,.0),(math.sin(i)*.25,math.cos(i*3)*.25,0))
def cam(w,h,to=(0,0,0),unit=UNIT,spp=64):
    s=bpy.context.scene; d=V((0,-math.cos(EL),math.sin(EL)))*30; camera(tuple(V(to)+d),to,ortho=max(w,h)); s.view_settings.look='None'
def light(k=1):
    world('#fff3df','#c79a72',.55*k); 
    a=area((-9,7,13),(0,0,0),3800*k,2.6,'#ffe3b4'); area((8,-8,10),(0,0,0),900*k,8,'#ffe9dc')
def sprite(f,name,W=4.2,Hh=4.2,spp=30 if UNIT>=160 else 22,shadow=True):
    s=reset(int(W*UNIT),int(Hh*UNIT),spp); light(); f()
    if shadow: g=box(mat('#c98a55',.7),(0,0,-.05),(40,40,.1),0); g.is_shadow_catcher=True
    cam(W,Hh); render(name)
if __name__=='__main__':
    for a in sys.argv[1:]:
        t,k=a.split('_'); TONE=''
        if t[0] in 'cmybg' and t[1:] in ('raw','plain','done','full'): TONE,t=t[0],t[1:]
        if a=='chip_x': SHAPES['x']=0; W,Hh=.9,.9
        else: W,Hh=4.2,4.2
        sprite(dict(cut=lambda:cutter(k),raw=lambda:raw(k),full=lambda:full(k),done=lambda:drizzle(k) if TONE=='m' else baked(k),plain=lambda:baked(k,True),choc=lambda:baked(k,choc=True),chip=lambda:chips())[t],a+'.png',W,Hh)
