from kit import *
from cat import cat,rocket,sparkler
from icons import rr,star,gold,circ
from ui import text,shellmesh,sign
import sys
rng=np.random.default_rng(7)
def tex_img(path,rough=.25,coat=.8,scale=(1,1,1)):
    m=mat('#ffffff',rough,coat=coat); n=m.node_tree.nodes; l=m.node_tree.links; t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(path); tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=scale; l.new(tc.outputs['Object'],mp.inputs[0]); l.new(mp.outputs[0],t.inputs[0]); l.new(t.outputs[0],next(x for x in n if x.type=='BSDF_PRINCIPLED').inputs['Base Color']); return m
def tulip(parent,loc,c,h=.7,lean=0,sc=1):
    e=empty(loc,(0,lean,rng.uniform(0,6)),sc,parent); g=mat('#3fa34d',.5,sss=.2); m=mat(c,.4,coat=.4,sss=.3); tube(g,[(0,0,0),(.02,0,h*.5),(0,0,h)],.024,parent=e)
    for i in range(6): a=i*math.pi/3; sphere(m,(math.cos(a)*.065,math.sin(a)*.065,h+.12),(.085,.075,.19),(math.sin(a)*-.16,math.cos(a)*.16,0),e,24)
    for s in (-1,1): blob([((s*(.03+.22*t),0,.02+.55*t-.25*t*t),(.055*math.sin(math.pi*min(1,t*.85+.12))+.01,.02,.06)) for t in np.linspace(0,1,8)],g,.02,4,None,e)
def pot(parent,loc,c,sc=1): return lathe(mat(c,.5,coat=.5),[(0,0),(.26,0),(.30,.03),(.38,.46),(.44,.48),(.45,.58),(.41,.61),(.37,.58),(.35,.50),(0,.50)],loc,scale=sc,parent=parent)
def bulbline(p0,p1,sag,n):
    P=[V(p0).lerp(V(p1),t)-V((0,0,sag*4*t*(1-t))) for t in np.linspace(0,1,n)]; tube(mat('#2a2140',.6),[tuple(p) for p in P],.014); cols=['#ffd27a','#ff9a5a','#ffe6a0','#ffb45a']
    for i,p in enumerate(P[1:-1]): cyl(mat('#3a3050',.5),tuple(p-V((0,0,.06))),.034,.07,.01); sphere(mat('#fff0c8',.4,emit=5.5,ecol=cols[i%4]),tuple(p-V((0,0,.16))),(.066,.066,.085),seg=20)
def ferry(loc,rz,sc):
    e=empty(loc,(0,0,rz),sc); w=mat('#fdfaf2',.45,coat=.3); k=mat('#20242e',.5); y=mat('#f6b51e',.4,coat=.6)
    def hull(z0,z1,k0,k1,m): 
        o=[(x*k0,yy*k0) for x,yy in [(-2,-.42),(1.3,-.42),(2.05,0),(1.3,.42),(-2,.42)]]; shape2d(m,o,(z1-z0)/2,.03,(0,0,(z0+z1)/2),(0,0,0),parent=e)
    hull(0,.28,1,1,k); hull(.28,.42,1.02,1,w); box(w,(-.25,0,.62),(2.9,.72,.40),.05,parent=e); box(w,(-.35,0,1.0),(2.3,.62,.32),.05,parent=e); box(w,(.55,0,1.30),(.5,.46,.28),.05,parent=e); box(mat('#d4472f',.5),(-.35,0,1.19),(2.45,.74,.05),.02,parent=e); box(mat('#d4472f',.5),(-.25,0,.83),(3.05,.82,.05),.02,parent=e)
    g=mat('#ffe2a0',.4,emit=2.2,ecol='#ffc05a')
    for i in range(9): box(g,(-1.45+i*.30,-.37,.64),(.17,.03,.17),.02,parent=e)
    for i in range(7): box(g,(-1.25+i*.30,-.32,1.02),(.16,.03,.14),.02,parent=e)
    cyl(y,(-.45,0,1.55),.17,.62,.03,parent=e); cyl(k,(-.45,0,1.80),.175,.12,.02,parent=e)
def firework(loc,R,c,n=130,emit=9,seed=0):
    q=np.random.default_rng(seed); A=mat(c,.5,emit=emit,ecol=c); B=mat('#ffffff',.5,emit=emit*1.6,ecol='#fff1d8'); e=empty(loc)
    for i in range(n):
        d=q.normal(size=3); d/=np.linalg.norm(d); r=R*q.uniform(.80,1.05); p=lambda t:tuple(d*r*(1-(1-t)**2)-np.array([0,0,R*.26*t*t])); t0=q.uniform(.28,.5); tube(A,[p(t0*.6),p(t0),p((t0+1)/2),p(1)],R*.0062,parent=e,taper=[.05,.35,.8,1.0]); tube(B,[p(.86),p(1)],R*.0075,parent=e,taper=[.3,1])
    point(loc,900*R*R/4,R*.3,c)
def cini(path='cini.png'):
    from PIL import Image,ImageDraw,ImageFilter
    N=512; im=Image.new('RGB',(N*2,N*2),'#fbf8ef'); d=ImageDraw.Draw(im); B='#1c4fb0'; T='#12a09a'; R='#dd3a2a'
    def pet(cx,cy,a,l,w,c,o=0):
        pts=[(cx+math.cos(a)*(o+l*t)-math.sin(a)*w*math.sin(math.pi*t)**.8*s,cy+math.sin(a)*(o+l*t)+math.cos(a)*w*math.sin(math.pi*t)**.8*s) for s,ts in ((1,np.linspace(0,1,24)),(-1,np.linspace(1,0,24))) for t in ts]; d.polygon(pts,fill=c)
    for ox in (0,N):
        for oy in (0,N):
            c=(ox+N/2,oy+N/2); 
            for i in range(8): pet(*c,i*math.pi/4,150,34,B if i%2==0 else T,34)
            for i in range(8): pet(*c,i*math.pi/4+math.pi/8,96,17,R,44)
            d.ellipse([c[0]-40,c[1]-40,c[0]+40,c[1]+40],fill=R); d.ellipse([c[0]-22,c[1]-22,c[0]+22,c[1]+22],fill='#fbf8ef')
            for qx in (0,1):
                for qy in (0,1):
                    k=(ox+qx*N,oy+qy*N); d.ellipse([k[0]-92,k[1]-92,k[0]+92,k[1]+92],fill=B); d.ellipse([k[0]-70,k[1]-70,k[0]+70,k[1]+70],fill='#fbf8ef'); d.ellipse([k[0]-44,k[1]-44,k[0]+44,k[1]+44],fill=T)
            d.rectangle([ox,oy,ox+N,oy+N],outline='#cfc6b0',width=7)
    im.resize((N,N),Image.LANCZOS).save(path)
def sky(mode):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; n=w.node_tree.nodes; l=w.node_tree.links; bg=next(x for x in n if x.type=='BACKGROUND'); tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); r=n.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; st=[(.0,'#ff9f6b'),(.10,'#ff8f86'),(.24,'#b86fc4'),(.42,'#5b56c9'),(.75,'#2a3399')]
    e[0].position,e[0].color=st[0][0],(*lin(st[0][1]),1); e[1].position,e[1].color=st[-1][0],(*lin(st[-1][1]),1)
    for p,c in st[1:-1]: q=e.new(p); q.color=(*lin(c),1)
    l.new(tc.outputs['Generated'],sp.inputs[0]); l.new(sp.outputs[2],r.inputs[0]); l.new(r.outputs[0],bg.inputs[0]); lp=n.new('ShaderNodeLightPath'); mx=n.new('ShaderNodeMapRange'); mx.inputs[3].default_value=.42; mx.inputs[4].default_value=1.0; l.new(lp.outputs['Is Camera Ray'],mx.inputs[0]); l.new(mx.outputs[0],bg.inputs[1])
def terrace(level=False):
    sky(0); cini()
    # floor: warm clay tiles, laid one by one
    cl=[mat(c,.6,coat=.12,bump=('n',9,.08)) for c in ('#d9824e','#cf7443','#e08e59','#c96c3d','#d67c48')]; box(mat('#8a5a42',.8),(0,-2.5,-.09),(16,19,.1),0)
    me=[fromb(lambda b:bmesh.ops.create_cube(b,size=1)) for _ in cl]
    for a,m in zip(me,cl): a.materials.append(m)
    for i in range(-9,10):
        for j in range(-11,6):
            o=link(bpy.data.objects.new('t',me[int(rng.integers(5))])); o.scale=(.74,.74,.10); o.location=(i*.78+(j%2)*.39,j*.78+.4,-.03+rng.uniform(-.008,.008)); q=o.modifiers.new('b','BEVEL'); q.width=.035; q.segments=2
    # low wall with glazed tiles and a stone top
    tm=tex_img('cini.png',.18,1,(1/.86,1/.86,1)); 
    for i in range(-7,8): 
        me2=fromb(lambda b:bmesh.ops.create_grid(b,x_segments=1,y_segments=1,size=.5)); 
        o=box(mat('#ffffff',.18,coat=1),(i*.86,3.55,.62),(.84,.10,.84),.03); mm=mat('#ffffff',.16,coat=1); n=mm.node_tree.nodes; l=mm.node_tree.links; t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load('//cini.png' if False else __import__('os').path.abspath('cini.png'),check_existing=True); tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/.84,1/.84,1/.84); mp.inputs['Location'].default_value=(.5,.5,.5); mp.vector_type='POINT'; cb=n.new('ShaderNodeSeparateXYZ'); cj=n.new('ShaderNodeCombineXYZ'); l.new(tc.outputs['Object'],mp.inputs[0]); l.new(mp.outputs[0],cb.inputs[0]); l.new(cb.outputs[0],cj.inputs[0]); l.new(cb.outputs[2],cj.inputs[1]); l.new(cj.outputs[0],t.inputs[0]); l.new(t.outputs[0],next(x for x in n if x.type=='BSDF_PRINCIPLED').inputs['Base Color']); o.data.materials.clear(); o.data.materials.append(mm)
    st=mat('#f1dfc6',.6,coat=.1,bump=('n',5,.12)); box(st,(0,3.60,1.14),(14,.52,.20),.06); box(st,(0,3.58,.10),(14,.30,.22),.05)
    # Bosphorus and soft hills far behind
    wm=mat('#3f86c9',.3,.0,emit=.42,ecol='#5a6fd0',bump=('n',60,.35)); obj(fromb(lambda b:bmesh.ops.create_grid(b,x_segments=1,y_segments=1,size=1)),wm,(0,64,-3.4),scale=(120,60,1))
    for x,y,w,h,c in ((-26,96,30,7.5,'#8d74c9'),(14,104,38,9,'#a07ccb'),(44,92,26,7,'#8a70c4'),(-52,100,26,10,'#9a7acb')): sphere(mat(c,.9,emit=.55,ecol=c),(x,y,-4),(w,8,h))
    ferry((-4.9,33,-3.2),.10,1.2)
    # clouds
    cm=mat('#ffd3d8',.9,sss=.5)
    for x,y,z,s in ((-9.5,46,14.5,1.5),(10,52,19,1.9),(-13,60,25,1.7),(4,70,8.2,1.4)): blob([((dx*s,0,dz*s),(r*s,r*s*.8,r*s*.85)) for dx,dz,r in ((-2.3,-.1,.8),(-1.2,.35,1.15),(.2,.75,1.45),(1.5,.3,1.1),(2.5,-.1,.75),(.3,-.1,1.1))],cm,.16,5,None,None,(x,y,z))
    if level: return
    # crate of rockets
    wd=mat('#c98446',.6,coat=.15,bump=('wood',1.6,.25)); wk=mat('#a5632e',.6,coat=.15,bump=('wood',1.6,.25)); C=empty((-1.72,1.35,0),(0,0,math.radians(18)))
    for z in (.18,.50,.82): 
        for y in (-.55,.55): box(wd,(0,y,z),(1.5,.09,.28),.03,parent=C)
        for x in (-.72,.72): box(wd,(x,0,z),(.09,1.1,.28),.03,parent=C)
    for x in (-.66,.66): box(wk,(x,-.62,.5),(.17,.07,1.02),.025,parent=C); 
    shape2d(mat('#e2362b',.45,coat=.5),star(.27,.14,rnd=.07),.02,.02,(0,-.62,.50),parent=C)
    for i,(x,y,c) in enumerate(((-.42,.05,'#e23a2e'),(-.05,.22,'#2f6bff'),(.36,.0,'#19a868'),(-.2,-.25,'#8f45ff'),(.18,-.2,'#ff8a1c'),(.5,.3,'#ff4fa0'))): rocket(C,(x,y,1.18+.12*(i%3)),(rng.uniform(-.12,.12),rng.uniform(-.22,.22),rng.uniform(0,3)),.92,c)
    # mortar and loose shells
    M=empty((1.95,1.55,0),(0,math.radians(9),0)); lathe(mat('#2c4fc4',.35,coat=.9),[(0,0),(.46,0),(.52,.06),(.52,1.28),(.60,1.33),(.60,1.50),(.54,1.55),(.42,1.55),(.42,.4),(0,.4)],parent=M,seg=96)
    for z in (.30,1.05): torus(gold(),(0,0,z),.525,.05,parent=M)
    shape2d(mat('#ffd34d',.3,.3,coat=.8),star(.25,.13,rnd=.07),.03,.03,(0,-.535,.68),parent=M)
    for i,p,rz in ((0,(1.40,.28,.33),.35),(3,(2.02,.42,.33),-.35),(1,(1.72,.36,.93),.1)): shellmesh(i,None,p,.335,(0,(0,.0,.08)[i%3],rz*.6))
    # tea and simit on a little stool
    S=empty((-1.55,-.35,0)); lathe(wk,[(0,.50),(.50,.50),(.54,.54),(.54,.60),(.50,.64),(0,.64)],parent=S)
    for a in (.5,2.6,4.7): tube(wk,[(math.cos(a)*.30,math.sin(a)*.30,.52),(math.cos(a)*.44,math.sin(a)*.44,.0)],.05,parent=S)
    lathe(mat('#fbf7ec',.25,coat=1),[(0,.65),(.17,.65),(.24,.69),(.23,.70),(.15,.67),(0,.67)],(.20,-.12,0),parent=S); prof=[(0,.0),(.085,.0),(.10,.02),(.10,.10),(.075,.17),(.085,.25),(.125,.35)]; lathe(mat('#d8541a',.05,coat=1,emit=.25,ecol='#e0561a'),prof[:-1]+[(.115,.32),(0,.32)],(.20,-.12,.68),scale=1.25,parent=S); lathe(mat('#ffffff',.02,trans=1),[(.10,.10),(.078,.17),(.088,.25),(.13,.36)],(.20,-.12,.68),scale=1.27,parent=S)
    si=torus(mat('#b8651f',.55,coat=.25,bump=('n',14,.35)),(-.18,.02,.71),.175,.068,parent=S); 
    for k in range(90): a=rng.uniform(0,6.28); b=rng.uniform(-.2,3.1); sphere(mat('#f7dfae',.6),(-.18+(.175+.071*math.cos(b))*math.cos(a),.02+(.175+.071*math.cos(b))*math.sin(a),.71+.071*math.sin(b)),(.015,.009,.007),(0,0,a),S,8)
    # tulips
    for (x,y,s,pc,cs) in ((-2.75,2.65,1.15,'#1fa39c',('#ff4a3a','#ffb52e','#ff4a3a')),(2.95,2.6,1.2,'#f2f0e6',('#ff5fa8','#ff4a3a','#ffffff')),(2.55,-.35,.80,'#1c63c4',('#ffb52e','#ff4a3a'))):
        pot(None,(x,y,0),pc,s)
        for i,c in enumerate(cs): tulip(None,(x+(i-len(cs)/2+.5)*.22*s,y+rng.uniform(-.08,.08),.5*s),c,.62+.12*(i%2),(i-1)*.13,s*.95)
    # lamps
    for x in (-3.15,3.15): cyl(wk,(x,3.45,2.5),.06,5.2,.02)
    bulbline((-3.15,3.4,4.95),(3.15,3.4,4.95),.62,13); bulbline((-3.15,3.4,4.95),(-1.5,-3.2,5.6),.35,8); bulbline((3.15,3.4,4.95),(1.7,-3.2,5.6),.35,8)
    # seagull on the wall
    G=empty((1.62,3.55,1.26),(0,0,math.radians(200)),.62); w=mat('#ffffff',.6,sss=.1); gr=mat('#9fb0c8',.6); blob([((0,0,.42),(.26,.42,.25)),((0,.30,.62),(.17,.18,.24)),((0,.38,.85),(.19,.20,.18)),((0,-.42,.40),(.12,.25,.09))],w,.025,8,None,G); 
    for s in (-1,1): sphere(gr,(s*.20,-.10,.46),(.09,.42,.19),(-.1,0,0),G); sphere(mat('#15131c',.1,coat=1),(s*.115,.53,.90),.03,parent=G); tube(mat('#f39a1e',.5),[(s*.1,0,.2),(s*.1,.02,.0)],.022,parent=G)
    lathe(mat('#f7a01e',.4,coat=.5),[(.055,0),(.04,.12),(0,.22)],(0,.55,.83),(math.radians(-100),0,0),parent=G)
def studio(level=False):
    area((-4.5,-6,7),(0,.5,1.2),1000,2.4,'#fff1de'); area((5,4.5,5.5),(0,.5,1.5),620,2.2,'#ff9a70'); area((-5,5,5),(0,.5,1.5),420,2.5,'#8fa8ff'); area((2,-8,2.5),(0,.5,1.4),170,5,'#ffe2c4')
    camera((0,-13.8,3.7),(0,1.2,2.72),50,dof=(14,.9)) if not level else camera((0,-13.8,5.0),(0,1.2,5.2),50,dof=(5,.35)); s=bpy.context.scene; s.view_settings.exposure=-.05; s.view_settings.look='None'
CROP=dict(cat=(0,1,.34,.87),face=(.24,.76,.48,.64)) # left, right, top, bottom as part of the picture
def mascot(k,name,scale,spp,part):
    """one cat alone on a clear ground that only keeps its shadow"""
    import kitty; kitty.BLINK=part=='face'; kitty.DENS=.85; s=reset(int(1170*scale),int(2532*scale),spp,True); c=s.cycles; c.max_bounces=10; c.transmission_bounces=8; c.adaptive_threshold=.03; s.cycles_curves.shape='RIBBONS'; s.cycles_curves.subdivisions=2; sky(0)
    if part=='cat': f=box(mat('#d9824e',.7),(0,-2.5,-.05),(16,19,.1),0); f.is_shadow_catcher=True
    R=kitty.cat(k,None,(.10,.10,0),(0,0,math.radians(-5)),1.06); rocket(R,(-.47,-1.0,.88),(math.radians(-6),math.radians(-24),0),.68)
    if kitty.CATS[k]['hold']=='spark': sparkler(R,(1.17,-.62,1.58),(math.radians(-8),math.radians(12),0))
    studio(); fl=[o for o in bpy.data.objects if o.type=='LIGHT']; fl[-1].visible_glossy=False; l,q,t,b=CROP[part]; d=s.render; d.use_border=d.use_crop_to_border=True; d.border_min_x,d.border_max_x,d.border_min_y,d.border_max_y=l,q,1-b,1-t; render(name)
def shot(name,scale,spp,level=False,bare=False):
    s=reset(int(1170*scale),int(2532*scale),spp,False); s.cycles.sample_clamp_indirect=4; terrace(level)
    if bare: studio(level); render(name); return
    if not level:
        R=cat(None,(.12,.15,0),(0,0,math.radians(-7)),1.02); sparkler(R,(1.10,-.42,2.10),(math.radians(-8),math.radians(10),0)); rocket(R,(-.44,-.80,1.12),(math.radians(-10),math.radians(-24),0),.95)
        firework((-5.4,40,14.2),3.5,'#ff5a7e',120,5,1); firework((6.0,46,17.0),4.6,'#ffc24a',140,5,2); firework((-3.2,60,28),6.2,'#7fd4ff',150,4.5,3)
    area((-4.5,-6,7),(0,.5,1.2),1000,2.4,'#fff1de'); area((5,4.5,5.5),(0,.5,1.5),620,2.2,'#ff9a70'); area((-5,5,5),(0,.5,1.5),420,2.5,'#8fa8ff'); area((2,-8,2.5),(0,.5,1.4),170,5,'#ffe2c4')
    camera((0,-13.8,3.7),(0,1.2,2.72),50,dof=(14,.9)) if not level else camera((0,-13.8,5.0),(0,1.2,5.2),50,dof=(5,.35)); s.view_settings.exposure=-.05; s.view_settings.look='None'; render(name)
if __name__=='__main__' and sys.argv[1]=='mascot': mascot(int(sys.argv[2]),sys.argv[3],float(sys.argv[4]),int(sys.argv[5]),sys.argv[6])
elif __name__=='__main__' and sys.argv[1]=='bare': shot(sys.argv[2],float(sys.argv[3]),int(sys.argv[4]),bare=True)
elif __name__=='__main__': shot(sys.argv[1],float(sys.argv[2]),int(sys.argv[3]),len(sys.argv)>4)
