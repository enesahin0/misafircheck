"""The inside of the bakery as one real room: every thing stands on the floor, on a table or on a wall, in its own place.
python room.py check            true sizes: stops if two things run into each other, float or stick out of the room; tells what hides what on the screen
python room.py whole old        the finished room / the first day in one picture (to compare the layers with)
python room.py <layer>|cards    od_<layer>.png in its place in the room, with its shadow / ca_<piece>.png for the cards. Q=.5 small previews
Then room_pack.py cuts them for the game."""
import json
from oven import *
from shapely.geometry import MultiPoint
import oven as OV
CR='#fff8ea'; MINT2='#5cc7b2'; FU={}
def grab(f,loc=(0,0,0),rot=0,sc=1,parent=None,pre=None):
    """builds something at the origin, then puts it where it belongs as one piece"""
    n0=set(bpy.data.objects); f(); new=[o for o in bpy.data.objects if o not in n0]; e=empty(loc,(0,0,math.radians(rot)),sc,parent); k=e if pre is None else empty((0,0,0),pre,1,e)
    for o in new:
        if o.parent is None: o.parent=k
    return e
def kids(e): return [c for o in e.children for c in [o,*kids(o)]]
# ---------- breads: made once, then copied ----------
TP={}
def light(k):
    """simit, plait and pide seen from far away: the ones in the window are far too heavy for a whole room"""
    q=np.random.default_rng(5); ses=mat('#f8e6b8',.5); dot=lambda x,y,z:sphere(ses,(x,y,z),(.055,.034,.025),(0,0,q.uniform(0,3)),seg=8); T=np.linspace(0,2*math.pi,49)[:-1]
    if k=='simit':
        m=nmat('#b8651f','#cf7c2c',4,rough=.45)
        for h in (0,math.pi): tube(m,[(math.cos(t)*(1.12+.15*math.cos(8*t+h)),math.sin(t)*(1.12+.15*math.cos(8*t+h)),.33+.13*math.sin(8*t+h)) for t in T],.25,cyclic=True)
        for i in range(70): t=q.uniform(0,6.283); a=q.uniform(-.7,.7); dot(math.cos(t)*(1.12+a*.32),math.sin(t)*(1.12+a*.32),.70-.16*abs(a))
    if k=='corek':
        m=nmat('#b9641f','#d98a35',3,rough=.4)
        for h in range(3): ph=h*2*math.pi/3; tube(m,[(x,math.sin(x*3+ph)*.42*(1-(abs(x)/1.75)**3*.6),.34+.15*math.cos(x*6+2*ph)) for x in np.linspace(-1.6,1.6,28)],.27,taper=[1-.45*abs(x)**4 for x in np.linspace(-1,1,28)])
        for i in range(40): dot(q.uniform(-1.5,1.5),q.uniform(-.35,.35),.72)
    if k=='pide':
        m=nmat('#df9238','#efb45e',3,rough=.45); sphere(m,(0,0,.18),(1.35,1.25,.26)); torus(m,(0,0,.26),1.18,.24)
        for a in np.arange(-.75,.76,.375):
            for b in np.arange(-.75,.76,.375):
                if a*a+b*b<.75: sphere(m,(a,b,.40),(.17,.17,.12),seg=16)
        for i in range(45): t=q.uniform(0,6.283); u=q.uniform(.1,1.2); dot(math.cos(t)*u,math.sin(t)*u,.49)
def clear(c='#e4f7ff',a=.13): m=mat(c,.12); i=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED').inputs; i['Alpha'].default_value=a; i['Specular IOR Level'].default_value=.15; return m
def bake_all(names):
    for k in names:
        n0=set(bpy.data.objects); (light if k in ('simit','corek','pide') else bread)(k); TP[k]=[o for o in bpy.data.objects if o not in n0]
        for o in TP[k]: o.location.z+=0 if o.parent else 0; o.hide_render=True
def lay(k,x,y,z,s=.17,r=0,parent=None):
    e=empty((x,y,z),(0,0,math.radians(r)),s,parent); mp={}
    for o in TP[k]: c=o.copy(); c.hide_render=False; bpy.context.scene.collection.objects.link(c); mp[o]=c
    for o,c in mp.items(): c.parent=mp.get(o.parent,e)
    return e
def cook(x,y,z,r=.13,c='#f2b25e',p=None):
    cyl(mat(c,.6,bump=('n',8,.2)),(x,y,z+.03),r,.06,.025,parent=p)
    for a,d in ((.4,.55),(2.3,.5),(4.4,.6)): sphere(mat('#5a2a16',.22,coat=.9),(x+math.cos(a)*r*d,y+math.sin(a)*r*d,z+.06),(.022,.022,.016),parent=p)
# ---------- furniture; front = -y, stands on z = 0 ----------
def f_oven(old=False):
    if old: OV.RED='#8a7568'; OV.WHITE='#b9ab98'
    def g():
        ov_body(); ov_door()
        for s in (-1,1): sphere(mat('#23130e',.06,coat=1),(s*1.0,1.12,1.52),(.27,.36,.12)); sphere(mat('#ffffff',.2,emit=.6),(s*1.0+.09,1.26,1.62),(.09,.10,.04))
        lump(mat(OV.RED,.16,coat=1),R(5.5,6.1,1.25,0,-.15),-1.75,.2,.3); lump(mat(OV.WHITE,.22,coat=1),R(5.76,.70,.33,0,2.42),-1.8,.2,.25)
        for s in (-1,1): lump(mat(OV.WHITE,.22,coat=1),R(.66,.8,.27,s*1.75,-3.35),-1.6,-.9,.2)
    grab(g,(0,-.10,3.76*.43),0,.43,pre=(math.pi/2,0,0)); OV.RED='#e8262b'; OV.WHITE='#fffdf8'
def body(w,d,h,c=MINT2,top='#eab072',n=None):
    m=mat(c,.35,coat=.6); wh=mat(CR,.35,coat=.6); box(m,(0,0,.14+(h-.14-.14)/2),(w-.10,d-.12,h-.28),.05); box(mat('#7a5238',.6),(0,.03,.07),(w-.22,d-.26,.14),.02); n=n or max(1,round(w/1.0)); p=(w-.24)/n
    for i in range(n): x=-w/2+.12+p*(i+.5); box(wh,(x,-d/2+.045,.14+(h-.28)/2),(p-.10,.05,h-.48),.025); sphere(mat('#f3b640',.18,1,coat=.5),(x,-d/2+.0,h-.42),.045)
    box(woodm(top,'#d2935a',.8,.4,'x'),(0,0,h-.07),(w,d,.14),.05)
def f_counter(w=3.0): body(w,1.15,1.5)
def f_mixer(c=RED):
    m=mat(c,.2,coat=1); st=mat('#dfe3e8',.18,1); lump_=lambda *a:box(*a)
    box(m,(.10,0,.07),(.95,.52,.14),.07); box(m,(.42,0,.45),(.26,.34,.75),.11); sphere(m,(.10,0,.88),(.58,.22,.21)); cyl(st,(-.18,0,.66),.09,.12,.02); bowlshape(st,(-.18,0,.14),.30,.40); sphere(mat('#ffffff',.3,coat=.5),(.45,-.20,.86),(.05,.03,.05))
def f_table():
    w=woodm('#f0b87c','#dba062',.8,.4,'x'); l=mat(CR,.35,coat=.6); box(w,(0,0,1.33),(2.9,1.5,.16),.06); box(l,(0,0,1.18),(2.6,1.2,.16),.03); box(w,(0,0,.42),(2.5,1.1,.09),.03)
    for x in (-1.2,1.2):
        for y in (-.52,.52): box(l,(x,y,.60),(.20,.20,1.2),.05)
    blob([((0,0,.17),(.42,.36,.20)),((.14,.06,.18),(.26,.24,.19))],nmat('#f7e3bd','#edd2a2',3,rough=.7,bump=.1),.025,10,loc=(-.10,.12,1.40)); grab(lambda:pin(L=4.0),(.05,-.44,1.41),4,.26); bowlshape(mat(RED,.22,coat=1),(.98,.22,1.41),.30,.26); sphere(mat('#fffaf0',.95),(.98,.22,1.56),(.25,.25,.12)); grab(lambda:cutter('heart'),(-1.02,.25,1.41),20,.19); grab(lambda:cutter('star'),(-.98,-.34,1.41),0,.15)
    for x,c in ((-.75,'#fff8ea'),(.05,MINT2),(.8,RED)): bowlshape(mat(c,.25,coat=1),(x,0,.47),.30,.30)
def f_rack():
    s_=mat('#cfd6dc',.25,1)
    for x in (-.62,.62):
        for y in (-.42,.42): tube(s_,[(x,y,.16),(x,y,3.05)],.035); sphere(mat('#4a4a52',.5),(x,y,.09),.09)
        tube(s_,[(x,-.42,3.05),(x,.42,3.05)],.035)
    for i,z in enumerate((.42,1.02,1.62,2.22,2.82)):
        box(mat('#e6eaee',.25,1),(0,0,z),(1.20,.80,.05),.02); q=[(x,y) for y in (-.2,.18) for x in (-.40,-.02,.36)]
        if i in (1,3): lay(('kruvasan','pogaca')[i//2%2],-.32,0,z+.03,.17,20); lay(('kruvasan','pogaca')[i//2%2],.30,0,z+.03,.17,-10)
        else: [cook(x,y,z+.025) for x,y in q]
def glass(loc,size): o=box(clear(a=.07),loc,size,.01); o.visible_shadow=False
SLOT=lambda i,w=3.0:(-w/2+.12+(w-.24)/4*(i%4+.5),-.02,.95+(.685 if i<4 else .01)+.03)
def f_case(w=3.0):
    body(w,1.25,.95,RED,CR); z0=.95; h=1.35; fr=mat(CR,.3,coat=.7); wd=mat('#ffd9a8',.5); m=mat('#ffe9c8',.5,emit=.35,ecol='#ffdca0')
    box(m,(0,.50,z0+h/2),(w-.10,.05,h),.01); box(fr,(0,0,z0+h),(w,1.2,.10),.04)
    for x in (-w/2+.05,w/2-.05):
        for y in (-.55,.53): box(fr,(x,y,z0+h/2),(.09,.09,h),.03)
    glass((0,-.56,z0+h/2),(w-.18,.02,h-.06)); glass((-w/2+.05,0,z0+h/2),(.02,1.0,h-.06)); glass((w/2-.05,0,z0+h/2),(.02,1.0,h-.06)); box(wd,(0,.12,z0+.66),(w-.16,.72,.045),.015)
    for x in np.linspace(-w/2+.6,w/2-.6,max(2,int(w/1.1))): point((x,-.35,z0+h-.12),7,.12,'#ffe2b4')
    for i in range(8): x,y,z=SLOT(i,w); cyl(mat('#ffffff',.25,coat=.8),(x,y,z-.015),.31,.03,.012)
def f_loaf(i): k=BREADS[i]; x,y,z=SLOT(i); lay(k,x,y,z,.155 if k!='ev' else .14,0 if k in('ev','baget','corek') else 12)
BREADS=['pogaca','simit','baget','kruvasan','corek','pide','ekmek','ev']   # the order in which they are won
def f_till():
    m=mat(MINT2,.25,coat=1); w=mat(CR,.3,coat=.7); g=mat('#f3b640',.2,1,coat=.5); box(m,(0,0,.16),(.72,.56,.32),.06); box(m,(0,.10,.42),(.60,.30,.32),.08,(math.radians(-18),0,0)); box(w,(0,.16,.70),(.50,.08,.22),.04); box(g,(0,-.29,.13),(.60,.03,.14),.012)
    for i in range(3):
        for j in range(2): sphere(w,(-.17+i*.17,-.09+j*.045,.40+j*.12),(.05,.035,.04))
def f_cafe():
    r=mat(RED,.28,coat=.8); c=mat(CR,.3,coat=.7); i_=mat('#3d8f80',.35,coat=.6); w=mat('#ffffff',.2,coat=1); cyl(i_,(0,0,.05),.42,.10,.04); cyl(i_,(0,0,.62),.07,1.1,.02); cyl(r,(0,0,1.20),.80,.08,.03); cyl(c,(0,0,1.26),.80,.08,.03)
    for s in (-1,1):
        x=s*1.28; cyl(r,(x,0,.76),.38,.13,.05)
        for a in range(4): q=math.pi/4+a*math.pi/2; tube(i_,[(x+math.cos(q)*.26,math.sin(q)*.26,.72),(x+math.cos(q)*.33,math.sin(q)*.33,.02)],.04)
        tube(r,[(x+s*.30,-.30,.80),(x+s*.38,-.30,1.45),(x+s*.40,0,1.68),(x+s*.38,.30,1.45),(x+s*.30,.30,.80)],.055); tube(r,[(x+s*.37,-.27,1.28),(x+s*.40,.27,1.28)],.04)
    for x,y in ((-.38,-.18),(.40,.14)): lathe(w,[(0,0),(.09,0),(.13,.06),(.15,.20),(.135,.20),(.12,.07),(0,.03)],(x,y,1.31)); cyl(mat('#8a4a22',.2,coat=1),(x,y,1.47),.125,.01,.003); cyl(w,(x,y,1.305),.20,.02,.008); torus(w,(x+.17,y,1.41),.055,.018,(math.pi/2,0,0))
    cyl(w,(0,.05,1.31),.25,.02,.008); [cook(a,b,z,.11) for a,b,z in ((-.09,.03,1.32),(.10,.08,1.32),(.0,.02,1.38))]
def f_plant():
    lathe(mat('#e98a5c',.45,coat=.3),[(0,0),(.26,0),(.30,.03),(.38,.55),(.44,.57),(.45,.68),(.40,.70),(.36,.62),(0,.60)]); q=np.random.default_rng(4); ms=[mat(c,.5,coat=.3) for c in ('#4fb05a','#62c069','#3f9a4d')]
    for i in range(20): a=i*2.4; t=.25+.6*(i/20); u=q.uniform(.75,1.05); d=V((math.cos(a)*t,math.sin(a)*t,1.1-.5*t)).normalized(); o=sphere(ms[i%3],tuple(V((0,0,.62))+d*.52*u),(.13,.045,.46*u)); o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
def sack(x,y,s,r):
    m=nmat('#efdcb6','#e0c594',3,rough=.95,bump=.3); e=empty((x,y,0),(0,0,r),s); blob([((0,0,.42),(.42,.32,.42)),((0,0,.18),(.44,.34,.18)),((0,0,.72),(.34,.24,.22)),((0,0,.98),(.20,.13,.12)),((-.16,0,1.05),(.10,.09,.10)),((.16,0,1.05),(.10,.09,.10))],m,.03,8,parent=e); tube(mat(RED,.6),[(.20*math.cos(t),.14*math.sin(t),.90) for t in np.linspace(0,6.28,16)[:-1]],.03,parent=e,cyclic=True)
    grab(lambda:shape2d(mat(RED,.6),[(math.cos(t)*.0+.012*16*math.sin(t)**3,.012*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in np.linspace(0,6.28,40)[:-1]],.01,.005),(0,-.345,.45),0,.8,e)
def f_sacks(): sack(-.36,0,.95,.12); sack(.46,.03,.78,-.2)
def f_chalk():
    w=woodm('#d9995c','#b97640',.8,.5,'z'); b=mat('#33443f',.9); c=mat('#fff6e6',.95,emit=.3,ecol='#ffffff')
    for s in (-1,1):
        e=empty((0,s*.26,0),(math.radians(-s*13),0,0)); box(w,(0,0,.74),(.98,.07,1.44),.03,parent=e)
        if s<0: box(b,(0,-.035,.80),(.82,.02,1.12),.005,parent=e); tube(c,[(.24*math.cos(t),-.05,.98+.24*math.sin(t)) for t in np.linspace(0,6.283,30)],.018,parent=e); [sphere(c,(x,-.05,.98+z),(.035,.01,.035),parent=e) for x,z in ((-.1,.08),(.08,.1),(.02,-.06),(-.09,-.09),(.12,-.07))]; [tube(c,[(-q,-.05,z),(q,-.05,z)],.018,parent=e) for z,q in ((.58,.24),(.44,.17))]
def f_crate():
    w=[woodm('#a88462','#7c5c40',.9,.9,'x',0,i) for i in range(3)]
    for y in (-.38,.38): [box(w[i%3],(0,y,.105+i*.26),(1.05,.07,.21),.02) for i in range(3)]
    for x in (-.49,.49): [box(w[i%3],(x,0,.105+i*.26),(.07,.70,.21),.02) for i in range(3)]
    box(w[0],(0,0,.10),(.95,.7,.05),.01)
# ---------- on the wall; back = y 0, front = -y, z from its own bottom ----------
def w_shelf(w=2.6,things=('jar','ekmek','jar2','simit')):
    b=woodm('#f0b87c','#dba062',.8,.4,'x'); box(b,(0,-.30,.05),(w,.60,.10),.03)
    for x in (-w/2+.3,w/2-.3): box(mat(CR,.35,coat=.6),(x,-.16,-.12),(.09,.32,.28),.03)
    p=w/len(things)
    for i,k in enumerate(things):
        x=-w/2+p*(i+.5)
        if k[:3]=='jar': c={'jar':'#ff7f9c','jar2':'#ffd23f','jar3':'#8a4a22','jar4':'#6fd0f2'}[k]; cyl(mat(c,.35,coat=.4),(x,-.30,.32),.18,.42,.04); cyl(clear(a=.18),(x,-.30,.36),.21,.52,.05); cyl(mat(RED if i%2 else MINT2,.25,coat=1),(x,-.30,.66),.21,.10,.03)
        else: lay(k,x,-.30,.10,.165,0)
def w_clock(): r=(math.pi/2,0,0); cyl(mat(RED,.2,coat=1),(0,-.07,.55),.55,.14,.05,r); cyl(mat('#fffdf8',.3,coat=.6),(0,-.145,.55),.45,.02,.005,r); k=mat('#3a2018',.4); [sphere(k,(.37*math.cos(a),-.16,.55+.37*math.sin(a)),(.028,.012,.028)) for a in np.linspace(0,6.283,13)[:-1]]; tube(k,[(0,-.17,.55),(0,-.17,.84)],.022); tube(k,[(0,-.17,.55),(.19,-.17,.44)],.028); sphere(mat(RED,.2,coat=1),(0,-.17,.55),.045)
def w_window(old=False):
    f=mat(CR if not old else '#a99a85',.3,coat=.7); box(mat('#9adcff',.2,emit=1.0,ecol='#a8e0ff') if not old else mat('#6f7a78',.5),(0,-.03,1.0),(1.9,.04,1.8),.01)
    if not old: [sphere(mat('#ffffff',.8,emit=.6),(x,-.05,z),(r,.01,r*.6)) for x,z,r in ((-.4,1.35,.28),(-.15,1.42,.22),(.5,.9,.24))]
    for x in (-1.0,0,1.0): box(f,(x,-.08,1.0),(.13 if x else .08,.14,2.0),.03)
    for z in (0,1.0,2.0): box(f,(0,-.08,z),(2.13,.14,.13 if z!=1.0 else .08),.03)
    box(f,(0,-.18,-.08),(2.4,.36,.12),.04)
    if old: [box(woodm('#a88462','#7c5c40',.9,.9,'x',0,i),(0,-.19,.6+i*.8),(2.3,.06,.26),.02,(0,math.radians((8,-11)[i]),0)) for i in range(2)]
    else:
        for s in (-1,1): c=mat(RED if s else CR,.8); [box(mat(RED if i%2 else CR,.8),(s*(1.12-i*.14),-.22,1.28),(.15,.10,1.66),.05) for i in range(3)]
        tube(mat('#f3b640',.2,1),[(-1.3,-.24,2.16),(1.3,-.24,2.16)],.035)
def w_picture(): box(woodm('#d9995c','#b97640',.8,.5,'x'),(0,-.05,.45),(1.0,.10,.9),.03); box(mat('#fff3df',.7),(0,-.10,.45),(.82,.02,.72),.005); grab(lambda:cookie_(0,0,0,.24),(0,-.12,.45),0,1,pre=(math.pi/2,0,0))
def w_door(old=False):
    fr=mat(CR if not old else '#a99a85',.3,coat=.7); r=mat(RED if not old else '#7d6551',.22 if not old else .9,coat=0 if old else 1); box(fr,(0,-.07,1.62),(1.72,.16,3.26),.05); box(r,(0,-.14,1.52),(1.40,.12,3.02),.05); q=(math.pi/2,0,0)
    if not old: cyl(fr,(0,-.20,2.25),.45,.07,.02,q); cyl(mat('#a8e0ff',.15,emit=.8,ecol='#a8e0ff'),(0,-.225,2.25),.36,.05,.01,q); [box(mat('#c81d22',.3,coat=.8),(s*.32,-.20,.80),(.48,.05,1.05),.03) for s in (-1,1)]
    sphere(mat('#f3b640',.18,1,coat=.5),(.55,-.27,1.45),.085)
def hang(z,c=RED):
    """a lamp that hangs from the ceiling"""
    tube(mat('#6b4a36',.6),[(0,0,.55),(0,0,3.4)],.022); lathe(mat(c,.22,coat=1),[(.10,.62),(.16,.56),(.44,.20),(.46,.14),(.42,.16),(.12,.52),(.06,.56)]); sphere(mat('#fff3c4',.2,emit=4,ecol='#ffe09a'),(0,0,.20),.15); point((0,0,-.05),70,.25,'#ffd9a0')
def rug(w,d,c=MINT2): g=Polygon(rr_(w,d,.35)); slab(mat(CR,.95,bump=('n',30,.2)),g,0,.03,.01); slab(mat(c,.95,bump=('n',30,.2)),g.buffer(-.14),.02,.045,.01); slab(mat(CR,.95,bump=('n',30,.2)),g.buffer(-.34),.03,.055,.01)
# ---------- the room ----------
def seen(r,lim=.09):
    """how much of a thing is hidden on the screen by something in front of it: nothing important may be covered"""
    from bpy_extras.object_utils import world_to_camera_view as wv
    s=bpy.context.scene; c=s.camera; bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); L=[]; cl=c.matrix_world.translation; f=-(c.matrix_world.to_3x3()@V((0,0,1)))
    for n,e,on in r.L:
        P=[]
        for k in kids(e):
            if k.type in('MESH','CURVE'): o=k.evaluated_get(dg); me=o.to_mesh(); q=[o.matrix_world@v.co for v in list(me.vertices)[::max(1,len(me.vertices)//60)]]; o.to_mesh_clear(); P+=q
        U=[wv(s,c,p) for p in P]; L.append((n,on,MultiPoint([(u.x*s.render.resolution_x,u.y*s.render.resolution_y) for u in U]).convex_hull,sum(u.z for u in U)/len(U)))
    for a in L:
        for b in L:
            if a is b or b[3]>=a[3] or a[1]==b[0] or b[1]==a[0] or 'hali' in (a[0],b[0]): continue
            k=a[2].intersection(b[2]).area/a[2].area
            if k>lim: print(f'BAD {b[0]} hides {k:.0%} of {a[0]} on the screen')
def pts(k,dg):
    o=k.evaluated_get(dg); me=o.to_mesh(); q=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',q); m=np.array(o.matrix_world); o.to_mesh_clear(); q=q.reshape(-1,3)@m[:3,:3].T+m[:3,3]; return np.array([q.min(0),q.max(0)])
WALLC={'mavi':'#a9dcf5','sari':'#ffdc8c','pembe':'#ffc0c8','nane':'#aee6d2'}; FLOORC={'pembe':'#f6b9a0','mavi':'#9ecbea','nane':'#97d8c4','sari':'#ffd27a'}
class Room:
    def __init__(s,W,D,H,old=False): s.W,s.D,s.H,s.old,s.L=W,D,H,old,[]
    def shell(s,left=True,right=True,wall_='mavi',floor_='pembe'):
        W,D,H,old=s.W,s.D,s.H,s.old; s.parts={}; n0=set(bpy.data.objects); q=np.random.default_rng(2); C=('#fff1dc',FLOORC[floor_]) if not old else ('#c3b29c','#a08a77'); n=int(W); T=[mat(c,.35 if not old else .9,coat=.35 if not old else 0) for c in C]
        for i in range(int(W)):
            for j in range(int(D)): box(T[(i+j)%2],(-W/2+i+.5,-D/2+j+.5,-.10+(q.uniform(-.03,.0) if old else 0)),(.985,.985,.2),.025,(0,0,math.radians(q.uniform(-1.5,1.5)) if old else 0))
        box(mat('#c98f63' if not old else '#7d6551',.6),(0,0,-.32),(W+.02,D+.02,.26),.05); s.parts['floor']=set(bpy.data.objects)-n0; a,b,c=(WALLC[wall_],'#fff8ea','#8fcbea') if not old else ('#b9ad98','#9c8d78','#a89a85')
        def wall(L):
            """drawn along x, front = -y"""
            box(nmat(a,c,.5,rough=.9,bump=.05) if old else mat(a,.7),(0,.13,H/2-.2),(L+.02,.26,H+.4),.03); m=mat(b,.4,coat=.4) if not old else nmat(b,'#85755f',1,rough=.9); k=int(L*2)
            for i in range(k):
                if not (old and i in (3,10)): box(m,(-L/2+(i+.5)*L/k,-.03,.62),(L/k-.02,.08,1.24),.025)
            box(m,(0,-.06,1.28),(L,.14,.12),.04); box(m,(0,-.06,.09),(L,.13,.18),.04); box(m,(0,.10,H),(L+.1,.38,.16),.05)
        s.sides={'B':grab(lambda:wall(W),(0,D/2,0))}
        if left: s.sides['L']=grab(lambda:wall(D),(-W/2,0,0),90)
        if right: s.sides['R']=grab(lambda:wall(D),(W/2,0,0),-90)
        s.parts['wall']=set(bpy.data.objects)-n0-s.parts['floor']
        s.box=(-W/2-.01,-D/2-.01,-.01,W/2+.01,D/2+.01,H+.1)
    def put(s,name,f,x,y,z=0,rot=0,on=None): e=grab(f,(x,y,z),rot); s.L.append((name,e,on)); return e
    def back(s,name,f,x,z): return s.put(name,f,x,s.D/2-.12,z)
    def left(s,name,f,y,z): return s.put(name,f,-s.W/2+.12,y,z,90)
    def check(s):
        bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); B={}; bad=[]
        for n,e,on in s.L:
            A=np.concatenate([pts(k,dg) for k in kids(e) if k.type in('MESH','CURVE')]); B[n]=(A.min(0),A.max(0),on)
            lo,hi=B[n][:2]; print(f'{n:9s} x {lo[0]:.2f}..{hi[0]:.2f}  y {lo[1]:.2f}..{hi[1]:.2f}  z {lo[2]:.2f}..{hi[2]:.2f}')
            if any(lo[i]<s.box[i]-.02 for i in (0,1)) or any(hi[i]>s.box[i+3]+.02 for i in (0,1)): bad.append(n+' sticks out of the room')
        K=list(B); base=lambda n:e_[n]
        for n,(lo,hi,on) in B.items():
            if on=='floor' and abs(lo[2])>.03: bad.append(f'{n} does not stand on the floor ({lo[2]:.2f})')
            if on in B:
                l2,h2,_=B[on]
                if not all(l2[i]-.02<=lo[i] and hi[i]<=h2[i]+.02 for i in (0,1)): bad.append(f'{n} hangs over the edge of {on}')
        for i,a in enumerate(K):
            for b in K[i+1:]:
                if B[a][2]==b or B[b][2]==a or 'hali' in (a,b): continue
                o=np.minimum(B[a][1],B[b][1])-np.maximum(B[a][0],B[b][0])
                if (o>.01).all(): bad.append(f'{a} runs into {b} by {o.round(2)}')
        for b in bad: print('BAD',b)
        assert not bad or os.environ.get('DRAFT'),'fix the places first'
def sun(k=1): world('#ffffff','#f3cdb4',.62*k); area((7,-9,13),(0,0,0),2600*k,3.0,'#fff0da'); area((-9,-12,8),(0,0,1),700*k,8,'#fff4ee')
def f_plank():
    """the first day: a board on two crates to work on"""
    for x in (-.82,.82): grab(f_crate,(x,0,0),90,.95)
    box(woodm('#a88462','#7c5c40',.9,.9,'x',0,3),(0,0,.86),(2.9,1.15,.10),.02); blob([((0,0,.15),(.36,.32,.17))],nmat('#f7e3bd','#edd2a2',3,rough=.7,bump=.1),.03,8,loc=(.1,0,.91))
def f_crates():
    """the first day: the shop counter is two old crates"""
    for x,k in ((-.75,0),(.75,8)): grab(f_crate,(x,0,0),k,1.12)
    box(woodm('#a88462','#7c5c40',.9,.9,'x',0,5),(0,0,1.0),(2.7,1.0,.09),.02)
def f_bowls(): f_counter(3.4); grab(lambda:bowlshape(mat(RED,.22,coat=1),(0,0,0),.40,.38),(1.0,.05,1.5)); sphere(mat('#fffaf0',.95),(1.0,.05,1.75),(.34,.34,.16))
def f_giant():
    """the big smiling cookie"""
    g=nmat('#f4b660','#df9440',2.2,rough=.55,bump=.22,coat=.2); d=mat('#5a2a16',.2,coat=1); w=woodm('#f0b87c','#dba062',.8,.4,'x'); r=.95; box(w,(0,0,.10),(1.5,.8,.20),.06); [box(mat(RED,.25,coat=1),(q*.42,0,.25),(.22,.62,.22),.06) for q in (-1,1)]
    e=empty((0,0,.22+r),(math.radians(80),0,0)); P=lambda x,y,z:(x,y,z); cyl(g,(0,0,0),r,.40,.17,parent=e,seg=96)
    for a,k,q in ((.45,.80,.10),(1.25,.78,.085),(2.0,.80,.10),(2.75,.82,.085),(3.6,.80,.10),(4.3,.80,.085),(5.0,.80,.10),(5.75,.82,.085),(1.6,.42,.08)): sphere(d,(math.cos(a)*r*k,math.sin(a)*r*k,.185),(q,q,.06),parent=e)
    k=mat('#2a1510',.08,coat=1); wh=mat('#ffffff',.2,emit=.6)
    for q in (-1,1): sphere(k,(q*.30,.09,.20),(.115,.15,.06),parent=e); sphere(wh,(q*.30+.035,.15,.255),(.04,.045,.025),parent=e); sphere(mat('#ff8f86',.6),(q*.52,-.12,.195),(.13,.085,.02),parent=e)
    tube(k,[(.25*math.sin(t),-.16-.15*math.cos(t),.21) for t in np.linspace(-1.25,1.25,14)],.036,parent=e)
def f_gift():
    """the box a new thing comes in, one unit big, open at the top; the game stretches it"""
    m=mat('#fff4e0',.35,coat=.5); r=mat(RED,.3,coat=.8)
    for a in range(4): grab(lambda:(box(m,(0,-.47,.45),(1.0 if a%2==0 else .88,.06,.90),.02 if a%2==0 else 0),box(r,(0,-.49,.45),(.20,.055,.905),.012)),(0,0,0),a*90)
    box(m,(0,0,.03),(.94,.94,.06),.01)
def f_lid():
    m=mat(RED,.3,coat=.8); c=mat('#fff4e0',.35,coat=.5); box(m,(0,0,.07),(1.10,1.10,.16),.03); box(c,(0,0,.075),(.21,1.112,.165),.02); box(c,(0,0,.075),(1.112,.21,.165),.02)
    for s in (-1,1): tube(c,[(s*.36*math.sin(t)*math.cos(t*.5)*1.1,0,.17+.30*math.sin(t*.5)**2+.05*math.sin(t)) for t in np.linspace(.05,math.pi*1.0,18)],.055); tube(c,[(s*.05,-.02,.18),(s*.20,-.16,.21),(s*.33,-.30,.175)],.045)
    sphere(c,(0,-.01,.21),(.10,.09,.085))
def f_roller():
    """lies along x and paints upwards; the sleeve takes the colour of the paint"""
    t=mat('#f4f4f4',.55,coat=.5,bump=('n',26,.08)); cyl(t,(0,0,0),.21,1.5,.07,(0,math.pi/2,0)); w=mat('#dfe5ea',.2,.9); k=mat('#3a2a26',.4)
    for s in (-1,1): cyl(k,(s*.765,0,0),.13,.04,.01,(0,math.pi/2,0))
    tube(w,[(.76,0,0),(.92,0,0),(.94,-.06,-.03),(.94,-.32,-.22),(.86,-.38,-.27),(.08,-.40,-.29),(0,-.44,-.34),(0,-.58,-.55)],.035); grab(lambda:cyl(mat(RED,.25,coat=1),(0,0,-.40),.095,.80,.05),(0,-.58,-.52),0); bpy.data.objects[-1].rotation_euler=(math.radians(-38),0,0)
LOOSE={'kutu':f_gift,'kapak':f_lid,'rulo':f_roller}   # not part of the room: they only come to bring something new
def w_sign(gold):
    """the name board; the letters are written by the game"""
    q=(math.pi/2,0,0); e=empty((0,-.02,.45),q); n0=set(bpy.data.objects)
    def slab_(*a):
        slab(*a)
        for o in set(bpy.data.objects)-n0:
            if o.parent is None and o is not e: o.parent=e
    if not gold: slab_(woodm('#a98867','#7d6046',.9,.8,'x',0),Polygon(rr_(3.1,.80,.08)),0,.16,.05); return
    slab_(mat(RED,.18,coat=1),Polygon(rr_(3.3,.96,.34)),0,.22,.08); slab_(mat(CR,.35,coat=.6),Polygon(rr_(2.86,.62,.24)),.16,.26,.03); L=mat('#fff3c4',.2,emit=2.6,ecol='#ffdf8a'); R=list(Polygon(rr_(3.08,.79,.29)).exterior.coords); P=[Polygon(rr_(3.08,.79,.29)).exterior.interpolate(i/24,True) for i in range(24)]
    for p in P: sphere(L,(p.x,p.y,.235),(.05,.05,.05),parent=e)
# ---------- where everything stands: name -> (what, x, y, z, stands on) ; W = on the back wall, L = on the left wall ----------
W_,D_,H_=8,10,4.4; K=D_/2
AT={'levha0':(lambda:w_sign(0),-2.0,'W',3.42),'levha':(lambda:w_sign(1),-2.0,'W',3.38),'raf':(lambda:w_shelf(3.4,('jar','jar3','jar2','jar','jar4')),1.95,'W',3.0),'cam0':(lambda:w_window(True),'L',.64,1.7),'cam':(w_window,'L',.64,1.7),
 'firin0':(lambda:f_oven(True),-2.0,K-.84,0),'firin':(f_oven,-2.0,K-.84,0),'tezgah':(f_bowls,1.95,K-.75,0),'mikser':(f_mixer,1.0,K-.75,1.5,'tezgah'),'cuval':(f_sacks,2.95,2.55,0),'masa0':(f_plank,-1.55,.85,0),'masa':(f_table,-1.55,.85,0),'vitrin0':(f_crates,1.95,-1.35,0),'vitrin':(f_case,1.95,-1.35,0),'kasa':(f_till,2.95,-1.35,2.36,'vitrin'),
 'hali':(lambda:rug(3.6,2.0),-1.75,-3.1,0),'kafe':(f_cafe,-1.75,-3.1,0),'cicek':(f_plant,-3.17,-1.42,0),'dev':(f_giant,2.45,-4.1,0),**{f'ek{i}':(lambda i=i:f_loaf(i),1.95,-1.35,0,'vitrin') for i in range(8)}}
FIRST=['levha0','cam0','firin0','masa0','vitrin0']; LAST=['levha','raf','cam','firin','tezgah','mikser','cuval','masa','vitrin',*[f'ek{i}' for i in range(8)],'kasa','hali','kafe','cicek','dev']
def stand(r,n):
    f,x,y,*q=AT[n]
    if y=='W': return r.back(n,f,x,q[0])
    if x=='L': return r.left(n,f,y,q[0])
    return r.put(n,f,x,y,q[0],on=q[1] if len(q)>1 else 'floor')
FW,FH=8.9,11.9
def eye(w):
    s=bpy.context.scene; camera((0,-22,21),(0,.35,1.5),lens=1); c=s.camera.data; c.sensor_width=36; c.lens=36*s.camera.location.length/max(FW,FH); s.render.resolution_x=int(w); s.render.resolution_y=int(w*FH/FW); s.view_settings.look='None'
def start(old=False,wall_='mavi',floor_='pembe'):
    q=float(os.environ.get('Q',1)); w=1080*q; reset(int(w),int(w),32 if q==1 else 12); sun(.85 if old else 1); r=Room(W_,D_,H_,old); r.shell(wall_=wall_,floor_=floor_); eye(w); return r
def screen(P):
    from bpy_extras.object_utils import world_to_camera_view as wv; s=bpy.context.scene; bpy.context.view_layer.update(); return [(lambda u:(u.x,1-u.y))(wv(s,s.camera,V(p))) for p in P]
def whole(old):
    r=start(old); 
    if not old: bake_all(BREADS)
    for n in (FIRST if old else LAST): stand(r,n)
    r.check(); seen(r)
    if not old:
        a,b=screen([(-4,K,H_),(4,K,1.35)]); P=dict(zip(('sign','smoke','glow','tag','floor'),screen([(-2.0,K-.4,3.86),(-1.72,K-.95,3.45),(-2.0,K-2.2,.95),(1.95,-1.98,.98),(-4,K,0)]))); P['wall']=[*a,*b]; json.dump({k:[round(q,4) for q in v] for k,v in P.items()},open('points.json','w'))
def layer(n):
    """one thing in its place; the room itself only catches the shadow"""
    k,_,c=n.partition('_'); old=n in('duvar0','zemin0') or n in FIRST; r=start(old,**({'wall_':c} if k=='duvar' and c else {'floor_':c} if k=='zemin' and c else {}))
    if k[:5] in('duvar','zemin'):
        for o in r.parts['floor' if k[:5]=='duvar' else 'wall']: o.is_holdout=True
    else:
        if n[:2]=='ek': bake_all([BREADS[int(n[2:])]])
        for q in r.parts.values():
            for o in q: o.is_shadow_catcher=True
        b=AT[n][4] if len(AT[n])>4 else None
        if b:
            e=stand(r,b); r.L.pop()
            for o in kids(e):
                if n[:2]=='ek' and o.type=='MESH' and (o.matrix_world.translation.z>2.2 or 0): o.is_holdout=True
                else: o.is_shadow_catcher=True
        e=stand(r,n); bpy.context.view_layer.update()
        if n[:2]=='ek':
            for o in bpy.data.objects:
                if o.visible_shadow is False: o.hide_render=True
            for o in [o for o in bpy.data.objects if o.type=='MESH' and o.is_shadow_catcher]:
                if (o.matrix_world@V(o.bound_box[1])).z>2.15 and o.matrix_world.translation.z>2.1: o.is_shadow_catcher=False; o.is_holdout=True
        dg=bpy.context.evaluated_depsgraph_get(); A=np.concatenate([pts(o,dg) for o in kids(e) if o.type in('MESH','CURVE')]); lo,hi=A.min(0),A.max(0); m=1.3 if n[:2]!='ek' else .1; U=screen([(x,y,z) for x in (lo[0]-m,hi[0]+m) for y in (lo[1]-m,hi[1]+m) for z in (max(0,lo[2]-m),hi[2]+.1)]); s=bpy.context.scene.render; s.use_border=True; s.border_min_x=max(0,min(u[0] for u in U)); s.border_max_x=min(1,max(u[0] for u in U)); s.border_min_y=max(0,1-max(u[1] for u in U)); s.border_max_y=min(1,1-min(u[1] for u in U))
    render(f'od_{n}.png')
def patch(c): 
    for i in range(3):
        for j in range(3): box(mat(('#fff1dc',FLOORC[c])[(i+j)%2],.35,coat=.35),(i-1,j-1,0),(.97,.97,.2),.04)
def panel(c): box(mat(WALLC[c],.7),(0,0,1.7),(2.6,.2,1.9),.05); box(mat(CR,.4,coat=.4),(0,-.03,.85),(2.6,.26,.14),.04); [box(mat('#fff8ea',.4,coat=.4),(-1.3+.26+i*.52,0,.42),(.49,.22,.74),.03) for i in range(5)]
CARDS={'cam':(w_window,1.0,3.0),'masa':(f_table,.75,3.4),'firin':(f_oven,1.75,4.3),'vitrin':(f_case,1.15,3.9),'cuval':(f_sacks,.55,1.9),'raf':(lambda:w_shelf(2.4,('jar','jar3','jar2')),.32,2.9),'tezgah':(lambda:f_counter(2.4),.75,3.0),'mikser':(f_mixer,.58,1.6),'kasa':(f_till,.42,1.2),'hali':(lambda:rug(2.6,1.7),0,3.1),'cicek':(f_plant,.78,2.15),'kafe':(f_cafe,.80,3.6),'dev':(f_giant,1.1,2.7),**{'zemin_'+c:(lambda c=c:patch(c),0,3.9) for c in FLOORC},**{'boya_'+c:(lambda c=c:panel(c),1.3,3.3) for c in WALLC}}
def card(n):
    f,z,h=CARDS[n]; reset(330,250,24); bpy.context.scene.view_settings.look='None'; sun(); grab(f,(0,0,0),-20 if n not in('raf','cam','dev') else -8); camera((0,-20,9 if n!='hali' and n[:5]!='zemin' else 20),(0,0,z),ortho=h*1.05); render(f'ca_{n}.png')
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a in('check','whole','old'):
            if a=='check': os.environ['Q']='.3'
            whole(a=='old')
            if a!='check': render(f'od__{a}.png')
        elif a=='cards': [card(n) for n in CARDS]
        elif a[:5]=='card:': card(a[5:])
        else: layer(a)
