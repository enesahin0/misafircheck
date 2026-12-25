"""The six pictures of the story (src/tale.ts): whole scenes with the people really standing in them, so feet, shadows and distances are right.
Nothing is placed by eye: stand/person set things down on their lowest point, clash() says what runs into what.
python tale.py street window first dark key home -> in_1 .. in_6.png (key needs in_3.png)"""
import crowd
from bake import *
import london; from london import brick
from crowd import P
from mathutils.bvhtree import BVHTree
SPP=int(os.environ.get('SPP','40')); RES=float(os.environ.get('RES','1')); GROUND=-3.9
# ---------- setting things down ----------
def new(f):
    """what f() makes, without the helpers that only hide things in crowd.py"""
    a=set(bpy.data.objects); f(); return [o for o in bpy.data.objects if o not in a]
def verts(obs,faces=True):
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); V_=[];F_=[];n=0
    for o in obs:
        if o.type not in ('MESH','CURVE') or o.hide_render: continue
        e=o.evaluated_get(dg); me=e.to_mesh(); q=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',q); m=np.array(e.matrix_world); V_.append(q.reshape(-1,3)@m[:3,:3].T+m[:3,3])
        if faces: me.calc_loop_triangles(); t=np.empty(len(me.loop_triangles)*3,dtype=np.int32); me.loop_triangles.foreach_get('vertices',t); F_.append(t.reshape(-1,3)+n)
        n+=len(me.vertices); e.to_mesh_clear()
    return np.concatenate(V_),(np.concatenate(F_) if faces else None)
def tree_(obs): v,f=verts(obs); return BVHTree.FromPolygons(v.tolist(),f.tolist(),all_triangles=True)
def down(root,obs,z,gap=0): v,_=verts(obs,False); root.location.z+=z+gap-float(v[:,2].min()); return root
SEEN={}
def note(name,obs): SEEN.setdefault(name,[]).extend(obs); return obs
def clash(*pairs):
    T={}
    for a,b in pairs:
        for n in (a,b):
            if n not in T: T[n]=tree_(SEEN[n])
        k=len(T[a].overlap(T[b])); print('CLASH' if k else 'clear',a,b,k)
def stand(k,c,at,s,name='cookie'):
    """a cookie that stands leaning back a little, on its lowest point"""
    root=empty(at); q=empty((0,0,0),(math.radians(74),0,0),s,root)
    def f(): g=centre(k,outline(k)); solid(bakedm(),g,.36,.14,q); slab(ice(c),g.buffer(-.15),.31,.43,.055,q)
    o=note(name,new(f)); down(root,o,at[2]); return root
def lay(c,at): note('donuts',new(lambda:(torus(bakedm(),(at[0],at[1],at[2]+.13),.19,.13),torus(ice(c),(at[0],at[1],at[2]+.17),.19,.115))))
# ---------- people ----------
ARMS={}; NOD=[0,0,0]
def _hold(o):
    for x in (o if isinstance(o,(list,tuple)) else [o]): x.hide_render=True
def walk(pts,n=18):
    p=[np.array(q,float) for q in pts]; p=[2*p[0]-p[1]]+p+[2*p[-1]-p[-2]]; o=[]
    for i in range(1,len(p)-2):
        for t in np.linspace(0,1,n//(len(pts)-1)+1)[:-1]: a,b,c,d=p[i-1:i+3]; o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o+[p[-2]]
def _torso(mt,g=0,sleeve=True,long=0):
    B=crowd.body(g,long)
    if sleeve:
        for s in (-1,1): B+=[(tuple(p),(.215+g*.7,)*3) for p in walk([(s*.62,.03,-.27)]+ARMS[s][:-1])] if s in ARMS else [(p,(.225-.035*i/15+g*.7,)*3) for i,p in enumerate(crowd.arm(s))]
    return blob(B,mt,.04,8)
def _fold(mt): pass   # real light shows the arms well enough
def _hand(mt):
    for s in (-1,1):
        if s in ARMS: a,b=(np.array(x,float) for x in ARMS[s][-2:]); d=(b-a)/np.linalg.norm(b-a); blob([(tuple(b),(.20,.185,.20)),(tuple(b+d*.14),(.16,.145,.16)),(tuple(b+np.array((-s*.15,-.09,.02))),(.075,.075,.105))],mt,.028,6)
        else: blob([((s*1.10,-.09,-1.93),(.175,.165,.20)),((s*.99,-.20,-1.90),(.075,.075,.115))],mt,.028,6)
_arm0=crowd.arm
def _arm(s,n=16):
    """bare arms and short sleeves follow the pose too"""
    if s not in ARMS: return _arm0(s,n)
    w=np.array(walk([(s*.62,.03,-.27)]+ARMS[s])); t=np.linspace(0,len(w)-1,n); return [tuple(np.array([np.interp(q,range(len(w)),w[:,i]) for i in range(3)])) for q in t]
crowd.arm=_arm
crowd.hold=_hold; crowd.torso=_torso; crowd.fold=_fold; crowd.hand=_hand; crowd.H_=lambda: empty((0,0,1.33),NOD)
def tint(ms,c,pat=None):
    C=lin(c)
    for m in ms:
        n=m.node_tree.nodes; l=m.node_tree.links; b=next((x for x in n if x.type=='BSDF_PRINCIPLED'),None)
        if not b: continue
        i=b.inputs['Base Color']; v=i.default_value; q=[v[k]*C[k] for k in range(3)]; i.default_value=(*q,1)
        if pat:
            tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=2.1; fr=n.new('ShaderNodeMath'); fr.operation='FRACT'; gt=n.new('ShaderNodeMath'); gt.operation='GREATER_THAN'; gt.inputs[1].default_value=.5; mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.inputs[6].default_value=(*q,1); mx.inputs[7].default_value=(*lin(pat),1)
            l.new(tc.outputs['Object'],sp.inputs[0]); l.new(sp.outputs[2],mu.inputs[0]); l.new(mu.outputs[0],fr.inputs[0]); l.new(fr.outputs[0],gt.inputs[0]); l.new(gt.outputs[0],mx.inputs[0]); l.new(mx.outputs[2],i)
def person(name,parts,at,k=1,yaw=0,arms=None,nod=0,look=0,ground=GROUND+.004,back=False):
    global NOD; ARMS.clear(); ARMS.update(arms or {}); NOD=[math.radians(nod),0,math.radians(look)]; root=empty((at[0],at[1],0),(0,0,math.radians(yaw)),k); made=[]
    for p in parts:
        n,c,pat=(tuple(p)+(None,None))[:3] if isinstance(p,(tuple,list)) else (p,None,None); a=set(bpy.data.materials); o=new(P[n]); bpy.context.view_layer.update()
        if c: tint([x for x in bpy.data.materials if x not in a],c,pat)
        turn=empty((0,0,0),(0,0,math.pi),1,root) if back and n=='l_shoes' else root
        for x in o:
            if not x.parent: x.parent=turn
        made+=o
    ARMS.clear(); note(name,made); down(root,made,ground); return root
def sweep(root,r=1.0):
    """no fallen leaf under or through a shoe"""
    bpy.context.view_layer.update(); q=root.matrix_world.translation
    for o in list(SEEN['shop']):
        if o.type=='MESH' and max(o.dimensions)<.7 and o.matrix_world.translation.z<GROUND+.15 and (o.matrix_world.translation.xy-q.xy).length<r*root.scale.x: SEEN['shop'].remove(o); bpy.data.objects.remove(o)
def spot(root,p): bpy.context.view_layer.update(); return root.matrix_world@V(p)
def face(l,iris,brow,lash=False): return {'glad':['e_glad',('b_glad',brow),'m_laugh'],'calm':[('e_iris',iris),'e_pup',('b_calm',brow),'m_smile'],'sad':[('e_iris',iris),'e_pup',('b_sad',brow),'m_flat']}[l]+(['e_lash'] if lash and l!='glad' else [])
SK='#f9d0b4'; KID='#fbd9c3'
def master(l): return [('l_pants','#3b3f55'),('l_shoes','#4a322a'),('hands',SK),'c_jacket',('skinb',SK),'x_cheek','x_old']+face(l,'#3f7fc0','#d5cdc4')+['c_hair','c_hat']
def child(l): return [('l_pants','#3f5f94'),('l_shoes','#8a4a2c'),('hands',KID),('knit','#f5b93d','#fff3dc'),('skin',KID),'x_cheek','x_freck']+face(l,'#7a4a26','#5a3018')+[('h_short','#6b3d20'),('a_beanie','#e8505b')]
def granny(l): return [('l_skirt','#5b6fa8'),('l_shoes','#7a3b30'),('hands','#dfa07a'),('knit','#a8405a'),('skin','#dfa07a'),'x_cheek','x_old']+face(l,'#4a2d1a','#cfc8c2',True)+[('h_curl','#d9d2cb'),('a_round','#c8963c')]
def girl(l): return [('l_bare','#fbd9c3'),('l_skirt','#ef7fa4'),('l_shoes','#e8505b'),('hands','#fbd9c3'),('knit','#4f9ec4','#fff6e6'),('skin','#fbd9c3'),'x_cheek','x_freck']+face(l,'#4f8f4c','#a0401f',True)+[('h_two','#c9502a')]
def set_(w=1000,h=1400): s=reset(int(w*RES),int(h*RES),SPP,False); s.view_settings.look='None'; SEEN.clear(); return s
def eye(at,to,tall,dof=None): c=camera(at,to,dof=dof); c.data.sensor_fit='VERTICAL'; c.data.sensor_height=36; c.data.lens=36*(V(to)-V(at)).length/tall; c.data.clip_end=300; return c
def hold_(root,p,k,c,s,name,yaw=0,lift=.30):
    """a cookie in a hand: it stands on the palm"""
    q=spot(root,p); stand(k,c,(q.x,q.y-.10,q.z+lift),s,name)
def tree(x,y,k=1,c='#7cc66a'): tube(mat('#8a5a34',.8),[(x,y,GROUND),(x,y,GROUND+1.8*k)],.18*k); blob([((x+dx*k,y,GROUND+dz*k),r*k) for dx,dz,r in ((0,2.8,1.05),(-.7,2.3,.8),(.72,2.35,.8),(.1,3.6,.7))],mat(c,.85),.07*k,8)
# ---------- the shop from outside ----------
def front(dark=0):
    """the shop seen from the street, y=0 is its wall, the ground is at -3.9"""
    box(mat('#4a5a9c' if dark else '#a9e0f7',1,emit=.35 if dark else .55),(0,22,8),(60,.2,40),0); wall_=brick('#eeb79b'); trim=mat('#fffaf0',.45); red=mat('#e2333b',.4,coat=.5); wood=mat('#c98544',.6,bump=('wood',1,.12)); glass=mat('#26305a' if dark else '#ffe6b0',.15,coat=1,emit=0 if dark else .55); gold=mat('#e9b13a',.25,1)
    for x in (-9.6,9.6):
        box(mat('#bfe3d2' if x<0 else '#cfc4f2',.8),(x,2.4,3),(7.4,3,13.8),.1)
        for z in (0,5.2): box(trim,(x*.86,.95,z),(2.0,.2,2.6),.08); box(mat('#26305a',.2,coat=1) if dark else mat('#8fd0ee',.2,coat=1),(x*.86,.86,z),(1.6,.12,2.2),.05)
    box(wall_,(0,1.2,2.6),(10.6,2,13),.15); box(red,(0,.9,9.3),(11.2,2.8,.6),.2); box(trim,(0,.1,8.85),(10.9,.5,.3),.1)
    for x in (-3,0,3): box(trim,(x,.15,7.0),(1.9,.2,2.5),.08); box(mat('#26305a',.2,coat=1) if dark else mat('#8fd0ee',.2,coat=1),(x,.05,7.0),(1.55,.12,2.15),.05); box(trim,(x,0,7.0),(.1,.12,2.2),.03); box(red,(x,-.1,5.65),(2.0,.5,.35),.08)
    # window and door
    box(trim,(-1.75,.12,-.6),(6.2,.25,5.0),.12); box(glass,(-1.75,.0,-.6),(5.7,.12,4.5),.05); box(trim,(-1.75,-.06,-.6),(.14,.12,4.5),.04); box(wood,(-1.75,-.35,-3.15),(6.5,.9,.3),.08); box(red,(3.35,.1,-.75),(2.9,.35,6.4),.12); box(glass,(3.35,-.06,.2),(2.0,.12,3.7),.05); cyl(gold,(4.5,-.3,-1.2),.08,.9,.03)
    if not dark:
        for i in range(4): stand(('heart','star','moon','heart')[i],('#ff6fa5','#ffc93e','#8f9bff','#fffaf0')[i],(-3.9+i*1.42,-.42,-2.995),.52)
        box(mat('#fff3e0',.5),(-1.75,-.3,-1.0),(5.3,.5,.12),.04); [lay(('#ff9cc0','#fffaf0','#7a4326')[i%3],(-3.9+i*.72,-.32,-.935)) for i in range(7)]
    elif dark:
        for i in range(5): box(mat('#7c5638',.8,bump=('wood',1,.2)),(-1.75+.1*math.sin(i*5),-.22,-2.5+i*.95),(6.1,.14,.42),.05,(0,math.radians((-2,3,-1.5,2,-3)[i]),0))
        q=empty((3.35,-.3,.55),(math.radians(0),math.radians(-7),0)); box(mat('#fff3e0',.6),(0,0,0),(1.5,.1,.9),.06,parent=q); [tube(mat('#7a4320',.6),[(s_*.45,0,.45),(0,.05,1.1)],.025,parent=q) for s_ in (-1,1)]
        tube(mat('#b9342f',.5),[(-.42,-.09,-.2),(.42,-.09,.2)],.06,parent=q); tube(mat('#b9342f',.5),[(-.42,-.09,.2),(.42,-.09,-.2)],.06,parent=q)
    # awning
    for i in range(11): c=red if i%2==0 else trim; x=-4.75+i*.95; box(c,(x,-1.15,3.05),(.95,3.0,.16),.05,(math.radians(24),0,0)); cyl(c,(x,-2.52,2.32),.475,.14,.05,(math.pi/2,0,0))
    # sign with a cookie
    q=empty((0,-.15,4.55),(math.radians(4),0,0)); box(wood,(0,0,0),(4.6,.35,1.5),.3,parent=q); w=empty((0,-.22,0),(math.pi/2,0,0),.62,q)
    for x,z in ((-1.9,1),(0,1.25),(1.9,1)): e=empty((x*1.1,0,0),(0,0,0),z*.9,w); solid(bakedm(),Point(0,0).buffer(.8,40),.34,.13,e); [sphere(mat('#4a2212',.3,coat=.5),(.42*math.cos(a)*r_,.42*math.sin(a)*r_,.34),(.11,.11,.07),parent=e) for a,r_ in ((.3,1),(1.7,1.1),(2.9,.9),(4.1,1.15),(5.3,1),(0,.05))]
    # pavement, pots, a lamp
    box(mat('#6f7296' if dark else '#c9a88d',.9),(0,-14,-4.06),(60,34,.3),0); q=np.random.default_rng(5); [box(mat(c,.8),(x+(j%2)*.9,-.95-j*1.5,-3.96),(1.76,1.46,.12),.05) for j in range(12) for x in np.arange(-11.7,11.8,1.8) for c in [(('#8d8fb0','#8487aa','#9698b8') if dark else ('#f3dfca','#ecd3ba','#f7e6d3'))[q.integers(3)]]]
    for x in (-5.6,5.75): lathe(mat('#c0504a',.6),[(0,0),(.45,0),(.62,.95),(.55,1.0),(0,.9)],(x,-1.2,-3.9)); blob([((x+.4*math.cos(a),-1.2+.3*math.sin(a),-2.6+.3*(i%3)),(.34,.3,.42)) for i,a in enumerate(np.linspace(0,6.28,9))],mat('#8a7a4e' if dark else '#5fae58',.8),.05,5)
    if dark:
        q=np.random.default_rng(3); [sphere(mat(('#c98544','#b5642a','#d9a441')[i%3],.8),(q.uniform(-5,5),q.uniform(-11,-1.8),-3.87),(.26,.15,.03),(0,0,q.uniform(0,3))) for i in range(26)]

# ---------- 1: the best loved shop of the street ----------
def street():
    set_(); world('#ffffff','#efcfb2',.55); area((-9,-16,15),(0,-2,-1),4200,3.2,'#ffe6bd'); area((9,-14,6),(0,0,0),700,7,'#ffe9dc'); note('shop',new(lambda:front(0)))
    a=person('granny',granny('glad'),(-2.75,-4.6),.80,8,{1:[(1.10,-.45,-.95),(.80,-.92,-.75),(.72,-1.10,-.66)]}); hold_(a,(.72,-1.15,-.66),'heart','#ff6fa5',.40,'c1',lift=.12)
    b=person('master',master('glad'),(.35,-3.6),.90,-3,{-1:[(-1.30,-.10,-.75),(-1.62,-.30,-.05),(-1.70,-.34,.22)]})
    c=person('girl',girl('glad'),(3.0,-5.2),.62,-12,{-1:[(-1.10,-.45,-.95),(-.80,-.92,-.75),(-.72,-1.10,-.66)]}); hold_(c,(-.72,-1.15,-.66),'star','#ffc93e',.36,'c2',lift=.12)
    tree(-7.6,-4.5,1.15); clash(('granny','master'),('master','girl'),('granny','shop'),('master','shop'),('girl','shop'))
    eye((0,-34,5.6),(0,0,1.35),14.4); render('in_1.png')
# ---------- 0: where it is: London ----------
def london_():
    set_(); world('#fff4e2','#f2cfae',.60); area((-22,-26,26),(0,6,0),21000,4,'#ffe0ae'); area((18,-20,12),(0,8,0),2500,9,'#ffe4e8'); L=london; W_=mat('#fffaf0',.45); red=mat('#e2333b',.4,coat=.5)
    box(mat('#a9e0f7',1,emit=.55),(0,75,20),(220,.2,120),0); [blob([((x+dx*k,70,z+dz*k),r*k) for dx,dz,r in ((0,0,1.6),(-1.8,-.3,1.1),(1.9,-.2,1.2),(.7,.7,1.2))],mat('#ffffff',1,emit=.55),.2,8) for x,z,k in ((-10,23,1.5),(9,28,1.2),(1,18.5,.9))]
    box(mat('#8fcf72',.95),(0,48,-1),(120,34,2),.1); box(mat('#74c4e8',.12,coat=1,bump=('n',1.4,.35)),(0,20,-1.2),(120,24,.4),0); box(mat('#d9c0a0',.9),(0,0,-.6),(120,16,1.2),.05)
    # the far bank: the clock tower, the wheel, houses and trees between them
    L.tower(6.4,42,0,1.0); L.wheel(-6.9,42,0,6.6); q=np.random.default_rng(4)
    for i in range(9):
        x=-15+i*3.6
        if 3.0<x<8.4: continue
        h=q.uniform(3.6,5.4); box(brick(('#e3a07f','#f0d2a4','#cf8f78','#ead9c2')[i%4]),(x,45,h/2),(3.4,2.4,h),.06); box(mat('#5f7396',.6),(x,45,h+.3),(3.7,2.8,.6),.2); [box(mat('#bfe9fb',.3,emit=.2),(x+a,43.7,1.2+b*1.5),(.62,.1,.9),.05) for a in (-.95,0,.95) for b in range(int(h/1.7))]
    [blob([((x,39.5+q.uniform(-1,1),q.uniform(.7,1.0)),q.uniform(.9,1.3)) for _ in range(1)],mat(('#6fbf5a','#7cc66a')[i%2],.85),.08,8) for i,x in enumerate(np.arange(-14,15,1.9)) if not 3.6<x<7.6]
    # the bridge with a bus
    st=mat('#efdcc0',.7); box(st,(0,21,3.0),(80,4.6,.7),.1); [box(st,(0,21+s*2.2,3.75),(80,.3,.9),.08) for s in (-1,1)]; g=Polygon([(-40,0),(40,0),(40,3.8),(-40,3.8)])
    for c in range(-3,4): g=g.difference(affinity.scale(Point(c*9.0,0).buffer(1,40),3.7,2.75))
    slab(st,g,-1.9,1.9,.08,empty((0,21,-1.0),(math.pi/2,0,0))); L.bus(-3.2,20.6,3.36,.92); L.cab(5.6,20.4,3.36,.86); [ (tube(mat('#3a3f5c',.4),[(x,18.75,3.9),(x,18.75,6.4)],.08),sphere(mat('#ffe9b0',.4,emit=2),(x,18.75,6.6),.30)) for x in (-9.4,1.6,9.4)]
    # the little street on this side; the one with the red stripes is the bakery
    for x,c,a,h in ((-5.0,'#cfe6c4','#58b368',5.0),(0,'#eeb79b','#e2333b',5.8),(5.0,'#cfc4f2','#4a90d9',4.8)):
        w=mat(a,.45,coat=.4); box(brick(c,.8,.62,.26),(x,2,h/2),(4.7,3.4,h),.08); box(w,(x,2,h+.2),(5.0,3.8,.45),.15); L.chimney(x-1.25,2.4,h+.4,.62); L.chimney(x+1.35,2.4,h+.4,.62)
        for d in (-1.35,0,1.35): box(W_,(x+d,.26,h-1.15),(.98,.12,1.25),.05); box(mat('#9fdcf5',.2,coat=1,emit=.2),(x+d,.2,h-1.15),(.78,.10,1.05),.03); box(W_,(x+d,.16,h-1.15),(.05,.06,1.05),.01)
        box(W_,(x-.65,.24,1.35),(2.7,.14,1.95),.05); box(mat('#ffe2a0',.3,emit=.9),(x-.65,.18,1.35),(2.45,.1,1.7),.03); box(w,(x+1.55,.2,1.2),(1.15,.2,2.4),.06); box(mat('#ffe2a0',.3,emit=.7),(x+1.55,.08,1.55),(.75,.08,1.2),.03)
        [ (box(w if i%2==0 else W_,(x-2.1+i*.525,-.42,2.72),(.525,1.35,.09),.03,(math.radians(26),0,0)),cyl(w if i%2==0 else W_,(x-2.1+i*.525,-1.02,2.38),.262,.08,.03,(math.pi/2,0,0))) for i in range(9)]
    q_=empty((0,.1,3.35),(math.pi/2,0,0)); box(mat('#c98544',.6),(0,0,0),(1.9,.62,.2),.1,parent=q_); [ (cyl(bakedm(),(u,0,.16),.23,.12,.05,parent=q_),[sphere(mat('#4a2212',.3),(u+.12*math.cos(a),.12*math.sin(a),.23),.04,parent=q_) for a in (0,1.6,3.1,4.7)]) for u in (-.6,0,.6)]
    L.smoke(1.35,2.4,7.6,.75); L.phonebox(-2.55,-1.75,0,.52); L.postbox(2.55,-1.75,0,.56); [ (lathe(mat('#c0504a',.6),[(0,0),(.22,0),(.30,.42),(0,.40)],(x,-.75,0)),blob([((x,-.75,.72),.34)],mat('#5fae58',.8),.05,6)) for x in (-7.0,7.0)]
    # a short lens, a little from above, so that near and far both fit
    c=camera((0,-30,17),(0,12,6.6)); c.data.sensor_fit='VERTICAL'; c.data.sensor_height=36; c.data.lens=36*42/24.5; c.data.clip_end=400; render('in_0.png')
# ---------- 2: the child at the window ----------
def window():
    set_(); world('#ffffff','#f0d9c0',.62); area((-6,-10,9),(0,0,0),1300,4,'#ffe9c4'); area((5,-9,3),(0,0,-1),350,5,'#ffe4d6'); area((-5,14,14),(0,6,0),2600,4,'#fff0d0')
    blue=mat('#a5dcf2',.75); red=mat('#e2333b',.35,coat=.6); wood=mat('#d99a5c',.5,bump=('wood',.8,.10)); white=mat('#fffaf0',.3,coat=.8); trim=mat('#fffaf0',.45)
    def room_():
        for a,b,c,d in ((-9,-3.6,-6,9),(3.6,9,-6,9),(-3.6,3.6,4.2,9),(-3.6,3.6,-6,-2.2)): box(blue,((a+b)/2,.3,(c+d)/2),(b-a,.4,d-c),.004)
        box(trim,(0,-.02,-3.05),(18,.30,.24),.06); [box(mat('#c6ebf8',.7),(x,.02,-4.9),(1.72,.20,3.2),.08) for x in np.arange(-9,9.1,1.8)]
        for x in (-3.6,3.6): box(red,(x,.08,1.0),(.42,.60,6.3),.1)
        for z in (-2.2,4.2): box(red,(0,.1,z),(7.7,.74,.44),.1)
        for i in range(9): cyl(red if i%2==0 else trim,(-3.4+i*.85,-.42,3.95),.44,.12,.04,(math.pi/2,0,0))
        for s_ in (-1,1):
            for i in range(5): tube(mat('#ff9db0',.85),[(s_*(3.30-.33*i),-.22,3.9),(s_*(3.32-.24*i),-.24,2.7),(s_*(3.34-.10*i),-.22,1.55),(s_*(3.36-.14*i),-.22,.75)],.20)
            box(mat('#e8607e',.6),(s_*3.12,-.24,1.5),(.72,.50,.20),.08)
        box(wood,(0,-1.25,-2.36),(12,2.6,.30),.10)
    note('shop',new(room_)); T0=-2.204
    for x,k,c in ((-2.45,'heart','#ff6fa5'),(0,'star','#ffc93e'),(2.45,'moon','#8f9bff')):
        note('plates',new(lambda: lathe(white,[(0,0),(.52,0),(.42,.08),(.12,.18),(.12,.34),(.3,.42),(1.08,.46),(1.13,.55),(1.08,.53),(0,.50)],(x,-1.35,T0))))
        for i,dx in enumerate((-.42,.42,0)): stand(k,c,(x+dx,-1.05-.32*(i==2),T0+.545),.40,'on')
    note('back',new(lambda: (box(mat('#bfe9ff',1,emit=.8),(0,40,10),(90,.2,60),0), box(mat('#f1dcc6',.85),(0,14.8,-4.05),(50,28,.3),0))))
    import stall; stall.houses(24,1.15,GROUND,x0=-13,n=7); tree(-5.2,9,1.1); london.bus(1.9,18.5,GROUND+.1,1.0); london.phonebox(4.1,10.5,GROUND+.1,.92)
    p=person('child',child('glad'),(0,1.62),.86,0,{s:[(s*1.32,-.40,-.55),(s*1.34,-.86,.02),(s*1.30,-1.02,.34)] for s in (-1,1)},nod=4)
    clash(('child','shop'),('on','child'),('plates','shop')); eye((0,-22,2.2),(0,0,.75),12.2); render('in_2.png')
# ---------- 3: the first cookie, made together ----------
def first():
    set_(); world('#ffffff','#f3dcc2',.55); area((-7,-9,10),(0,0,0),1700,3.5,'#ffe6bd'); area((7,-9,4),(0,0,0),420,6,'#ffe4d6'); blue=mat('#a5dcf2',.75); red=mat('#e2333b',.35,coat=.6); wood=mat('#d99a5c',.5,bump=('wood',.8,.10)); trim=mat('#fffaf0',.4,coat=.3); gold=mat('#e9b13a',.25,1)
    def room_():
        box(blue,(0,6.2,3),(30,.4,20),.004); box(trim,(0,5.9,-1.4),(30,.3,.2),.05); [box(mat('#c6ebf8',.7),(x,5.93,-2.7),(.74,.14,2.4),.04) for x in np.arange(-12,12.1,.8)]
        [box(mat('#fff3e2' if (i+j)%2 else '#f6b9ad',.4,coat=.4),((i+.5)*1.9,-10+(j+.5)*1.9,-4.0),(1.88,1.88,.2),.02) for i in range(-6,6) for j in range(9)]
        # window with the sky, shelves with jars
        box(red,(-3.9,5.9,2.9),(3.6,.5,3.8),.12); box(mat('#c9efff',.9,emit=.9),(-3.9,5.66,2.9),(3.0,.1,3.2),.02); box(red,(-3.9,5.6,2.9),(.16,.14,3.3),.04); box(red,(-3.9,5.6,2.9),(3.1,.12,.16),.04)
        box(wood,(3.7,5.4,4.1),(4.6,1.2,.16),.05)
        for i in range(5): c=('#ee5f7c','#ffd23f','#7cc66a','#8f9bff','#f79646')[i]; cyl(mat(c,.35,coat=.8),(2.0+i*.86,5.4,4.18+.40),.34,.80,.10); cyl(mat('#fff8ec',.4),(2.0+i*.86,5.4,4.18+.88),.36,.16,.05)
        # the oven, warm
        box(red,(3.9,4.2,-.9),(3.9,2.6,6.0),.45); box(trim,(3.9,2.84,-.75),(3.1,.2,2.5),.25); box(mat('#ff9a2a',.3,emit=.9),(3.9,2.72,-.6),(2.3,.12,1.4),.2); tube(gold,[(2.9,2.55,.55),(3.9,2.35,.55),(4.9,2.55,.55)],.09); [cyl(gold,(3.0+i*.6,2.84,1.35),.17,.2,.05,(math.pi/2,0,0)) for i in range(4)]
    def more(): # a lamp over the table
        tube(mat('#7a4320',.5),[(.2,1.0,12),(.2,1.0,5.6)],.04); lathe(red,[(0,.55),(.14,.52),(.40,.40),(1.0,.0),(.94,.0),(.34,.36),(0,.45)],(.2,1.0,5.1)); sphere(mat('#fff3c4',.5,emit=4),(.2,1.0,5.18),.24)
    note('room',new(room_)); note('room',new(more)); point((3.9,1.8,-.5),45,.5,'#ff9a3a')
    TOP=-1.42
    def table_(): box(wood,(0,-1.2,TOP-.16),(8.4,3.6,.32),.12); [box(mat('#fffaf0',.5),(x,y,(TOP-.32+GROUND)/2),(.4,.4,TOP-.33-GROUND),.06) for x in (-3.8,3.8) for y in (-2.6,.2)]; box(mat('#fffaf0',.5),(0,-2.72,TOP-.66),(7.4,.14,.62),.04)
    note('table',new(table_))
    def stool_(): cyl(mat('#f08a9a',.7),(-1.75,1.75,-2.45),.92,.26,.1); [cyl(wood,(-1.75+u*.55,1.75+v*.55,(-2.58+GROUND)/2),.09,-2.58-GROUND,.02) for u in (-1,1) for v in (-1,1)]
    note('stool',new(stool_))
    a=person('master',master('glad'),(1.45,1.65),.95,-6,{-1:[(-1.12,-.62,-.90),(-.72,-1.42,-1.02),(-.62,-1.66,-.99)],1:[(1.12,-.62,-.90),(.74,-1.42,-1.02),(.64,-1.66,-.99)]},nod=5,look=-14)
    b=person('child',child('glad'),(-1.75,1.70),.66,8,{1:[(1.05,-.60,-1.10),(.86,-1.30,-1.28),(.80,-1.52,-1.30)],-1:[(-1.34,-.55,-.62),(-1.46,-1.00,-.02),(-1.50,-1.10,.22)]},look=12,ground=-2.315)
    h=spot(b,(-1.50,-1.10,.22)); stand('heart','#ff6fa5',(h.x,h.y-.12,h.z+.14),.50,'held')
    # dough with a hole where the cookie came from, cutter, pin, flour, sprinkles
    def things():
        blob([((1.45+.62*math.cos(a)*(1+.08*math.sin(3*a)),-1.62+.62*math.sin(a),TOP+.10),(.55,.42,.13)) for a in np.arange(12)*math.pi/6]+[((1.45,-1.62,TOP+.10),(.95,.60,.12))],mat('#efc27e',.6,sss=.1),.035,8)
        r_=empty((-1.2,-2.25,TOP+.24),(0,math.pi/2,math.radians(8))); cyl(wood,(0,0,0),.24,1.7,.06,parent=r_); [cyl(red,(0,0,s*1.12),.10,.55,.05,parent=r_) for s in (-1,1)]
        lathe(trim,[(0,.0),(.36,.0),(.62,.52),(.58,.55),(.34,.10),(0,.10)],(-3.15,-1.4,TOP)); blob([((-3.15,-1.4,TOP+.42),(.50,.50,.16))],mat('#fffdf8',.95),.03,4)
        cyl(trim,(3.25,-1.35,TOP+.24),.40,.48,.06); q=np.random.default_rng(1); [sphere(mat(('#ff6fa5','#ffc93e','#7cc66a','#8f9bff')[i%4],.4),(3.25+.30*math.cos(t)*r_2,-1.35+.30*math.sin(t)*r_2,TOP+.50),.06) for i,(t,r_2) in enumerate(zip(q.uniform(0,6.28,40),q.uniform(0,1,40)))]
        for i in range(60): sphere(mat('#fffdf8',.95),(q.uniform(-3.6,3.6),q.uniform(-2.7,-.6),TOP+.012),(.05,.05,.012),seg=10)
    for o in new(things): note('pin' if o.parent else 'dough' if o.type=='MESH' and o.location.length<.01 and len(o.data.vertices)>3000 else 'things',[o])
    print({k:len(v) for k,v in SEEN.items()})
    clash(('master','table'),('child','table'),('master','child'),('child','stool'),('master','room'),('child','room'),('held','child'),*([('pin','dough'),('pin','things'),('dough','things')] if 'dough' in SEEN else [])); eye((0,-24,4.6),(0,0,.55),12.8); render('in_3.png')
# ---------- 4: the oven went cold ----------
def dark():
    set_(); world('#5b6fb5','#8a6a92',.42); area((-9,-16,15),(0,-2,-1),1500,3.2,'#a9baff'); area((9,-14,6),(0,0,0),260,7,'#c5b5ff'); note('shop',new(lambda:front(1)))
    a=person('master',master('sad'),(.75,-3.9),.90,4,nod=9,look=-6); b=person('girl',girl('sad'),(-2.6,-5.0),.62,22,nod=5); sweep(a); sweep(b)
    def lamp(): m_=mat('#3a3f5c',.4,.4); cyl(m_,(3.75,-4.7,GROUND+.145),.34,.28,.05); tube(m_,[(3.75,-4.7,GROUND+.2),(3.75,-4.7,2.6)],.09); lathe(m_,[(0,.50),(.12,.48),(.55,.06),(.50,.04),(0,.10)],(3.75,-4.7,3.25)); lathe(mat('#ffe2a0',.4,emit=5),[(0,0),(.24,.02),(.42,.62),(0,.62)],(3.75,-4.7,2.65))
    note('lamp',new(lamp)); point((3.2,-5.7,2.7),520,.3,'#ffc070'); clash(('master','girl'),('master','shop'),('master','lamp'),('girl','shop')); eye((0,-34,5.6),(0,0,1.35),14.4); render('in_4.png')
# ---------- 5: the letter ----------
def key():
    """the letter on the table: an envelope, a key with a heart, a card"""
    s=reset(1000,1400,int(os.environ.get('SPP','44')),False); s.view_settings.look='None'; light(1.0); W=mat('#d99a5c',.55,bump=('wood',.7,.12))
    for i in range(7): box(W,(-7.2+i*2.4,0,-.2),(2.36,24,.3),.04)
    P=empty((-.45,2.0,0),(0,0,math.radians(5))); box(mat('#fff1d6',.8),(0,0,.05),(6.2,4.3,.08),.03,parent=P); shape2d(mat('#ffe3bd',.8),[(-3.05,2.1),(3.05,2.1),(0,-.55)],.02,.03,(0,0,.13),(0,0,0),parent=P); q=empty((0,-.35,.17),(0,0,0),.62,P); slab(mat('#d9323f',.3,coat=.8),Point(0,0).buffer(.95,40),0,.18,.08,q); slab(mat('#b8202c',.3,coat=.8),affinity.scale(centre('heart',outline('heart')),.55,.55,origin=(0,0)),.16,.26,.04,q)
    C=empty((.2,-3.1,0),(0,0,math.radians(-7))); box(mat('#fffaf0',.8),(0,0,.09),(5.4,3.6,.05),.02,parent=C)
    for i,l in enumerate((3.6,4.1,2.4)): tube(mat('#8a6a5a',.8),[(-2.1,1.15-.55*i,.13)]+[(-2.1+l*t,1.15-.55*i+.07*math.sin(t*30+i),.13) for t in np.linspace(.03,1,60)],.028,parent=C)
    # a picture from long ago: the child, the master and the first cookie
    F_=empty((1.75,-4.35,.13),(0,0,math.radians(8))); box(mat('#fffdf6',.5),(0,0,.03),(3.3,3.5,.06),.03,parent=F_); ph=mat('#ffffff',.45,coat=.4); n=ph.node_tree.nodes; im=n.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(os.path.abspath('in_3.png')); im.extension='EXTEND'; ph.node_tree.links.new(im.outputs[0],next(x for x in n if x.type=='BSDF_PRINCIPLED').inputs['Base Color'])
    me=bpy.data.meshes.new('p'); me.from_pydata([(-1.4,-1.1,0),(1.4,-1.1,0),(1.4,1.45,0),(-1.4,1.45,0)],[],[(0,1,2,3)]); u=me.uv_layers.new(); [setattr(u.data[i],'uv',c) for i,c in enumerate(((.02,.27),(.98,.27),(.98,.895),(.02,.895)))]; obj(me,ph,(0,0,.066),parent=F_)
    gold=mat('#ffc23a',.3,.35,coat=1); K=empty((-1.2,-1.0,.42),(math.radians(4),0,math.radians(-28)),1.25); G=empty((0,0,0),(0,0,0),1,K); torus(gold,(-1.35,0,0),.52,.13,(0,0,0),G); tube(gold,[(-.85,0,0),(1.7,0,0)],.13,parent=G); [box(gold,(x,-.32,0),(.24,.52,.2),.05,parent=G) for x in (1.15,1.55)]
    tube(mat('#e2333b',.6),[(-1.75,.05,0),(-2.2,.5,-.05),(-2.75,.75,-.12),(-3.0,.35,-.15),(-2.6,.0,-.12),(-1.85,-.05,.05)],.05,parent=G)
    camera((0,-9,20),(0,-.7,0),ortho=12.6); render('in_5.png')
# ---------- 6: back in the street ----------
def home():
    set_(); world('#fff3e0','#f3c7a6',.55); area((-12,-12,9),(0,-2,-1),4600,3,'#ffd08a'); area((9,-14,7),(0,0,0),700,7,'#ffd9e4'); note('shop',new(lambda:front(2)))
    a=person('master',master('glad'),(2.05,-4.1),.88,-8,{1:[(1.36,-.10,-.62),(1.62,-.22,.30),(1.62,-.26,.62)]})
    b=person('you',[('l_pants','#3f5f94'),('l_shoes','#8a4a2c'),('hands',KID),('b_torso','#f5b93d','#fff3dc'),('b_head',KID),('b_short','#6b3d20'),('a_beanie','#e8505b')],(-1.45,-5.9),.80,0,{-1:[(-1.32,.05,-.80),(-1.52,.0,-.05),(-1.55,-.02,.24)]},back=True)
    h=spot(b,(-1.55,-.02,.24)); gold=mat('#ffc23a',.3,.35,coat=1); K=empty((h.x,h.y-.02,h.z+1.02),(math.pi/2,-math.pi/2,0),.42); note('key',new(lambda:(torus(gold,(1.35,0,0),.50,.13,parent=K),tube(gold,[(.85,0,0),(-1.7,0,0)],.13,parent=K),[box(gold,(x,-.32,0),(.24,.52,.2),.05,parent=K) for x in (-1.15,-1.55)])))
    sweep(a); sweep(b); tree(7.4,-5.5,1.1); clash(('master','you'),('master','shop'),('you','shop')); eye((0,-34,5.6),(0,0,1.35),14.4); render('in_6.png')
if __name__=='__main__':
    for a in sys.argv[1:]: {'london':london_,'street':street,'window':window,'first':first,'dark':dark,'key':key,'home':home}[a]()
