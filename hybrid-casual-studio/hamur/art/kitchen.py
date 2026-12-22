"""Son Hamur: counter, tray, pin, bowl, oven, breads, title, paper and wood parts. python kitchen.py <name> ..."""
from bake import *
import sys
WOOD=lambda a='#c98f57',b='#a86a38',sc=1,r=.5:woodm(a,b,sc,r)
def woodm(a,b,sc=1,rough=.5,axis='y',coat=.12,seed=0):
    m=mat(a,rough,coat=coat); n=m.node_tree.nodes; l=m.node_tree.links; B=next(x for x in n if x.type=='BSDF_PRINCIPLED'); tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); k=(7*sc,.55*sc,7*sc) if axis=='y' else (.55*sc,7*sc,7*sc) if axis=='x' else (7*sc,7*sc,.55*sc); mp.inputs['Scale'].default_value=k; mp.inputs['Location'].default_value=(seed*3.1,seed*7.7,seed); oi=n.new('ShaderNodeObjectInfo'); ad=n.new('ShaderNodeVectorMath'); sc_=n.new('ShaderNodeVectorMath'); sc_.operation='SCALE'; sc_.inputs['Scale'].default_value=9; cb=n.new('ShaderNodeCombineXYZ'); l.new(oi.outputs['Random'],cb.inputs[0]); l.new(oi.outputs['Random'],cb.inputs[1]); l.new(cb.outputs[0],sc_.inputs[0]); l.new(tc.outputs['Object'],ad.inputs[0]); l.new(sc_.outputs[0],ad.inputs[1]); l.new(ad.outputs[0],mp.inputs[0])
    t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=1; t.inputs['Detail'].default_value=6; t.inputs['Distortion'].default_value=.6; l.new(mp.outputs[0],t.inputs[0]); r=n.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.32; e[0].color=(*lin(b),1); e[1].position=.68; e[1].color=(*lin(a),1); l.new(t.outputs[0],r.inputs[0])
    hv=n.new('ShaderNodeHueSaturation'); mr=n.new('ShaderNodeMapRange'); mr.inputs[3].default_value=.86; mr.inputs[4].default_value=1.12; l.new(oi.outputs['Random'],mr.inputs[0]); l.new(mr.outputs[0],hv.inputs['Value']); l.new(r.outputs[0],hv.inputs['Color']); l.new(hv.outputs[0],B.inputs['Base Color']); bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.18; bp.inputs['Distance'].default_value=.03; l.new(t.outputs[0],bp.inputs['Height']); l.new(bp.outputs[0],B.inputs['Normal']); return m
def flourmat():
    m=bpy.data.materials.new('fl'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; o=next(x for x in n if x.type=='OUTPUT_MATERIAL'); d=n.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(.90,.87,.82,1); t=n.new('ShaderNodeBsdfTransparent'); mx=n.new('ShaderNodeMixShader'); a=n.new('ShaderNodeVertexColor'); a.layer_name='col'; l.new(a.outputs[0],mx.inputs[0]); l.new(t.outputs[0],mx.inputs[1]); l.new(d.outputs[0],mx.inputs[2]); l.new(mx.outputs[0],o.inputs[0]); return m
def fnoise(X,Y,s,seed):
    from scipy.ndimage import gaussian_filter
    q=np.random.default_rng(seed); o=np.zeros_like(X)
    for i,k in enumerate(s): o+=gaussian_filter(q.normal(size=X.shape),k)*k*2.0*(.6**i)
    return o
def egg(loc,rot,c='#e9b98d',s=.62):
    def f(p): return p
    me=fromb(lambda b:bmesh.ops.create_uvsphere(b,u_segments=64,v_segments=40,radius=1)); v=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',v); v=v.reshape(-1,3); v[:,2]*=np.where(v[:,2]>0,1.36,1.06); me.vertices.foreach_set('co',v.ravel()); return obj(me,mat(c,.5,sss=.12,bump=('n',22,.05)),loc,rot,s)
def bowlshape(m,loc,R=1.5,h=.95,parent=None,band=None):
    P=[(0,0),(R*.42,0),(R*.46,.05),(R*.78,h*.42),(R*.95,h*.85),(R*1.0,h*.94),(R*1.03,h*.99),(R*1.0,h*1.03),(R*.94,h*.98),(R*.90,h*.85),(R*.72,h*.45),(R*.42,.16),(0,.13)]
    return lathe(m,P,loc,parent=parent,seg=128)
def grainwood():
    m=mat('#b0642f',.52,coat=.12); n=m.node_tree.nodes; l=m.node_tree.links; B=next(x for x in n if x.type=='BSDF_PRINCIPLED'); tc=n.new('ShaderNodeTexCoord'); oi=n.new('ShaderNodeObjectInfo'); cb=n.new('ShaderNodeCombineXYZ'); mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=37; l.new(oi.outputs['Random'],mu.inputs[0]); l.new(mu.outputs[0],cb.inputs[0]); l.new(mu.outputs[0],cb.inputs[1]); ad=n.new('ShaderNodeVectorMath'); l.new(tc.outputs['Object'],ad.inputs[0]); l.new(cb.outputs[0],ad.inputs[1])
    def no(sc,d,dist):
        mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=sc; l.new(ad.outputs[0],mp.inputs[0]); t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=1; t.inputs['Detail'].default_value=d; t.inputs['Distortion'].default_value=dist; l.new(mp.outputs[0],t.inputs[0]); return t.outputs[0]
    def ramp(f,a,b,p,q): r=n.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=p; e[0].color=(*lin(b),1); e[1].position=q; e[1].color=(*lin(a),1); l.new(f,r.inputs[0]); return r.outputs[0]
    a=ramp(no((2.2,.10,1),4,.5),'#96502a','#743816',.35,.68); g=no((17,.22,1),5,.35); k=ramp(g,'#ffffff','#8a5a3c',.36,.50); mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=.62; l.new(a,mx.inputs[6]); l.new(k,mx.inputs[7]); l.new(mx.outputs[2],B.inputs['Base Color']); bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.22; bp.inputs['Distance'].default_value=.02; l.new(g,bp.inputs['Height']); l.new(bp.outputs[0],B.inputs['Normal']); return m
def counter():
    # one wide oak worktop: long planks, soft edges
    wd=grainwood()
    for i in range(-3,4): box(wd,(i*2.72+.15,0,-.15),(2.70,34,.3),.02)
    from numpy import linspace
    nx=900; ny=1500; X,Y=np.meshgrid(linspace(-6,6,nx),linspace(-10,10,ny)); d=np.hypot(X/4.3,(Y-.6)/5.4); f=fnoise(X,Y,(62,24,9,3),5); A=np.clip((1.10-d)*.85+f*.80-.08,0,1)*.42; q=np.random.default_rng(8); from scipy.ndimage import gaussian_filter as gf; sp=gf(q.normal(size=A.shape),.9); A*=np.clip(.70+sp/sp.std()*.20,.1,1.2); A*=np.clip((1.5-d)*3,0,1); A=np.clip(A,0,.86)
    me=bpy.data.meshes.new('fl'); co=np.stack([X,Y,np.full_like(X,.004)],-1).reshape(-1,3); J,I=np.mgrid[0:ny-1,0:nx-1]; a=(J*nx+I).ravel(); F=np.stack([a,a+1,a+nx+1,a+nx],1); me.vertices.add(len(co)); me.vertices.foreach_set('co',co.ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index',F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.arange(len(F))*4); me.update(calc_edges=True); c=np.ones((len(co),4)); c[:,:3]=A.reshape(-1,1); me.color_attributes.new('col','FLOAT_COLOR','POINT').data.foreach_set('color',c.ravel()); o=obj(me,flourmat()); o.visible_shadow=False
    for i in range(80): a=q.uniform(0,6.28); r=q.uniform(2.6,4.8); s=q.uniform(.012,.045); sphere(mat('#fff6e6',.9) if i%40==0 else FL,(math.cos(a)*r*.95,math.sin(a)*r*1.15,s*.4),(s,s*q.uniform(.7,1.2),s*.7),seg=10)
def props():
    # top: eggs, sprinkle jar, butter. bottom corners: flour scoop, linen, cinnamon
    for x,y,rz,ry,c in ((-3.05,7.25,.5,1.45,'#e8b98f'),(-2.05,7.75,-.7,1.5,'#f3dcc2'),(-3.15,8.6,1.9,1.4,'#dca377')): egg((x,y,.62),(ry,0,rz),c)
    jar=lathe(mat('#fffdf6',.18,coat=1),[(0,0),(.80,0),(.88,.08),(.90,1.0),(.86,1.12),(.78,1.12),(.78,.7),(0,.7)],(2.75,7.9,0),seg=96); torus(mat('#e85a72',.3,coat=.9),(2.75,7.9,.55),.885,.07); q=np.random.default_rng(2); ms=[mat(c,.35,coat=.8) for c in SPR]
    for i in range(330): a=q.uniform(0,6.28); r=.72*math.sqrt(q.uniform(0,1)); d=q.normal(size=3); d/=np.linalg.norm(d); p=np.array([2.75+r*math.cos(a),7.9+r*math.sin(a),.80+q.uniform(0,.2)+.12*(1-r)]); tube(ms[i%5],[tuple(p-d*.05),tuple(p+d*.05)],.03)
    for i in range(70): x,y=2.0+q.normal()*.55,6.35+q.normal()*.28; a=q.uniform(0,3.14); d=np.array([math.cos(a),math.sin(a),0])*.05; p=np.array([x,y,.03]); tube(ms[i%5],[tuple(p-d),tuple(p+d)],.03)
    # linen with stripes, bottom left
    nx=160; X,Y=np.meshgrid(np.linspace(-2.2,2.2,nx),np.linspace(-1.6,1.6,nx)); Z=.16+.06*np.sin(X*2.3+Y*1.1)*np.sin(Y*1.7)+.05*np.sin(X*5.1-Y*2.2)+.03; me=bpy.data.meshes.new('c'); co=np.stack([X,Y,Z],-1).reshape(-1,3); J,I=np.mgrid[0:nx-1,0:nx-1]; a=(J*nx+I).ravel(); me.from_pydata(co.tolist(),[],np.stack([a,a+1,a+nx+1,a+nx],1).tolist()); me.update(); o=obj(me,mat('#ffffff',.9,vcol=True,bump=('n',90,.25)),(-3.6,-8.3,0),(0,0,.42)); W=A_('#f7efe0'); Bc=A_('#c9473f'); paint(o,lambda p:np.where((((np.abs(p[:,1])>1.18)&(np.abs(p[:,1])<1.32))|((np.abs(p[:,1])>1.40)&(np.abs(p[:,1])<1.46)))[:,None],Bc,W)); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.05
    # cinnamon sticks, bottom right
    for y,rz in ((-7.6,.35),(-8.0,.22),(-7.82,.52)): 
        e=empty((3.35,y,.16 if rz!=.52 else .42),(0,0,rz)); m=nmat('#8a4a22','#a9622f',5,rough=.7,bump=.5)
        for s in (-1,1): tube(m,[(-1.0,s*.09,0),(1.0,s*.09,0)],.115,parent=e)
A_=lambda h:np.array(lin(h))
def pin(parent=None,L=4.3,r=.40):
    w=woodm('#e6b980','#c48e52',1.1,.40,'z',.35); prof=[(0,-L/2)]+[(r-.09+.09*math.sin(a),-L/2+.09-.09*math.cos(a)) for a in np.linspace(0,math.pi/2,7)]+[(r*1.02,0)]+[(r-.09+.09*math.cos(a),L/2-.09+.09*math.sin(a)) for a in np.linspace(0,math.pi/2,7)]+[(0,L/2)]
    lathe(w,prof,(0,0,r),(0,math.pi/2,0),1,parent,96); h=mat('#c8453c',.25,coat=1)
    for s in (-1,1): lathe(h,[(0,0),(.10,0),(.12,.05),(.12,.12),(.17,.25),(.205,.50),(.19,.78),(.13,.92),(0,.95)],(s*L/2,0,r),(0,s*math.pi/2,0),1,parent,64); lathe(mat('#e6a15a',.2,1),[(0,0),(.15,0),(.16,.02),(.16,.07),(.15,.09),(0,.09)],(s*L/2,0,r),(0,s*math.pi/2,0),1,parent,48)
def tray(w=7.6,h=4.3):
    g=lambda a,b,r:Polygon(rr_(a,b,r)); base=g(w,h,.22); m=mat('#1f6a4a',.38,coat=.6); slab(mat('#23704f',.5,coat=.35),base.buffer(-.10),0,.08,.03)
    from shapely.geometry import LinearRing
    slab(m,base.difference(base.buffer(-.24)),0,.34,.05)
def rr_(w,h,r,n=12):
    o=[]
    for cx,cy,a0 in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for t in np.linspace(0,90,n): a=math.radians(a0+t); o.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    return o
def bowl(fill=0):
    m=mat('#fff8ea',.2,coat=1,sss=.05); bowlshape(m,(0,0,0)); 
    torus(mat('#d9483f',.25,coat=1),(0,0,.945),1.475,.075)
    if fill:
        k=fill/4; r=.62+.62*k; z=.05+.62*k
        o=blob([((0,0,z*.65),(r,r,.30+.34*k)),((.25*r,.1*r,z*.75),(r*.6,r*.6,.30+.34*k)),((-.3*r,-.12*r,z*.72),(r*.55,r*.55,.30+.36*k))],rawm(),.035,14)
def shapetext(t,m,size,z0,z1,bev,off,loc,parent=None,sp=1.0,ls=.86):
    c=bpy.data.curves.new('t','FONT'); c.body=t; c.font=bpy.data.fonts.load(os.path.join(HERE,'grand.ttf')); c.size=size; c.extrude=max(.001,(z1-z0)/2-bev); c.bevel_depth=bev; c.bevel_resolution=6; c.offset=off; c.align_x='CENTER'; c.align_y='CENTER'; c.space_character=sp; c.space_line=ls; c.resolution_u=16; o=obj(c,None,(loc[0],loc[1],(z0+z1)/2),parent=parent,smooth=False); c.materials.append(m); return o
def glyph(ch,size):
    """outline of one letter as a polygon, centred, `size` tall"""
    from fontTools.ttLib import TTFont
    from fontTools.pens.recordingPen import DecomposingRecordingPen
    f=TTFont(os.path.join(HERE,'grand.ttf')); gs=f.getGlyphSet(); p=DecomposingRecordingPen(gs); gs[f.getBestCmap()[ord(ch)]].draw(p); R=[]; c=[]
    for op,ar in p.value:
        if op=='moveTo': c=[ar[0]]
        elif op=='lineTo': c.append(ar[0])
        elif op=='qCurveTo':
            q=list(ar); P=c[-1]
            for i in range(len(q)-1):
                e=q[i+1] if i==len(q)-2 else tuple((np.array(q[i])+np.array(q[i+1]))/2); c+=[tuple((1-t)**2*np.array(P)+2*(1-t)*t*np.array(q[i])+t*t*np.array(e)) for t in np.linspace(0,1,9)[1:]]; P=e
        elif op=='curveTo': c=c[:-1]+bez(c[-1],tuple(ar),n=14)
        elif op=='closePath' and len(c)>2: R.append(Polygon(c).buffer(0))
    R.sort(key=lambda g:-g.area); g=R[0]
    for h in R[1:]: g=g.difference(h) if g.contains(h.representative_point()) else g.union(h)
    k=size/f['OS/2'].sCapHeight; g=affinity.scale(g,k,k,origin=(0,0)); x0,y0,x1,y1=g.bounds; return affinity.translate(g,-(x0+x1)/2,-size/2)
def title(a,b):
    """each letter is its own iced cookie, laid by hand on the counter"""
    for word,y,cols,S in ((a,1.30,('#ff6fa5','#fff3e0'),1.55),(b,-1.00,('#fff3e0','#ff6fa5'),1.85)):
        G=[glyph(ch,S) for ch in word]; ws=[g.bounds[2]-g.bounds[0]+.42 for g in G]; x=-sum(ws)/2-.03*(len(G)-1)
        for i,(g,w) in enumerate(zip(G,ws)):
            e=empty((x+w/2,y+(.07,-.06,.05,-.04,.06)[i%5],0),(0,0,math.radians((-4,3,-2,5,-4)[i%5]))); x+=w+.06; c=cols[i%2]
            slab(bakedm(),g.buffer(.20,24),0,.40,.14,e); top=g.buffer(.045,24).buffer(-.05).buffer(.05); slab(ice(c),top,.33,.48,.055,e)
            q=np.random.default_rng(i+len(word)); ms=[mat(cc,.3,coat=.8) for cc in SPR if cc!=c]; n=0; x0,y0,x1,y1=top.bounds; I=top.buffer(-.09); P=[]
            for _ in range(900):
                p=(q.uniform(x0,x1),q.uniform(y0,y1))
                if n<11 and I.contains(Point(p)) and all(math.dist(p,o)>.2 for o in P): P.append(p); a_=q.uniform(0,3.14); d=np.array([math.cos(a_),math.sin(a_),0])*.052; v=np.array([*p,.49]); tube(ms[n%len(ms)],[tuple(v-d),tuple(v+d)],.031,parent=e); n+=1
def loaf(parts,a='#d98a3a',b='#eaa755',e='#8f4614',vox=.03,sm_=8,**k): return blob(parts,nmat(a,b,2.6,.35,.65,.5,.35,.08,coat=.25,edge=e,spots=('#a8561a',5,.66)),vox,sm_,**k)
def seeds(ev,n,m,R,s=(.05,.03,.018),seed=1):
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); e=ev.evaluated_get(dg); q=np.random.default_rng(seed); c=0
    for _ in range(n*8):
        if c>=n: break
        x,y=q.uniform(-R,R,2); ok,l,no,_i=e.ray_cast((x,y,5),(0,0,-1))
        if ok and no.z>.35: o=sphere(m,tuple(l),s,(0,0,q.uniform(0,3.14)),seg=10); o.rotation_euler=(no.to_track_quat('Z','Y')@Euler((0,0,q.uniform(0,3.14))).to_quaternion()).to_euler(); c+=1
def bread(k):
    ses=mat('#f8e6b8',.5,sss=.1)
    if k=='pogaca':
        for x,y in ((-.72,.45),(.74,.42),(0,-.55)): o=loaf([((x,y,.32),(.72,.68,.42))],'#e79a3e','#f3b861','#b5651d'); seeds(o,34,mat('#1d1512',.4),1.6,(.045,.028,.02),3)
    if k=='simit':
        P=[(math.cos(t)*1.12+math.cos(t*13)*.0,math.sin(t)*1.12,.33) for t in np.linspace(0,2*math.pi,72,endpoint=False)]; o=loaf([((x+math.cos(a)*.15*math.cos(ph),y+math.sin(a)*.15*math.cos(ph),z+.12*math.sin(ph)),(.24,.24,.24)) for i,(x,y,z) in enumerate(P) for a in (i/72*2*math.pi,) for ph in (a*8,a*8+math.pi)],'#b8651f','#cf7c2c','#7a3a10',sm_=3); seeds(o,430,ses,1.6,(.055,.034,.02))
    if k=='baget':
        for s,yy in ((0,.42),(1,-.42)):
            e=empty((0,yy,0),(0,0,.42)); o=loaf([((x,0,.30),(.36,.34*math.sqrt(max(.1,1-(x/1.75)**2)),.32*math.sqrt(max(.1,1-(x/1.75)**2)))) for x in np.linspace(-1.55,1.55,22)],parent=e)
            for x in np.linspace(-1.05,1.05,5): sphere(nmat('#f6d79c','#f0c27a',6),(x,0,.545),(.30,.075,.09),(0,0,.55),e)
    if k=='kruvasan':
        T=np.linspace(-1,1,13); 
        for i,t in enumerate(T): a=t*1.75; r=.20+.42*(1-abs(t))**.75; loaf([((math.sin(a)*1.05,math.cos(a)*1.05-.45,.05+r*.75),(.17+.10*(1-abs(t)),r,r*.95),(0,0,-a))],'#d4822f','#eeb05a','#8a4312',.03,5)
    if k=='corek':
        for s in range(3):
            ph=s*2*math.pi/3; loaf([((x,math.sin(x*3.0+ph)*.42*(1-(abs(x)/1.75)**3*.6),.34+.15*math.cos(x*6.0+2*ph)),(.24,.27*(1-(abs(x)/1.85)**4*.6),.25)) for x in np.linspace(-1.6,1.6,56)],'#b9641f','#d98a35','#7a3a10',.03,5)
        for o in [o for o in bpy.data.objects if o.type=='MESH']: seeds(o,45,ses,1.7)
    if k=='pide':
        o=loaf([((0,0,.16),(1.45,1.35,.25))]+[((math.cos(a)*1.25,math.sin(a)*1.15,.24),(.24,.24,.23)) for a in np.linspace(0,6.283,40)]+[((x,y,.30),(.19,.19,.13)) for x in np.arange(-1.0,1.01,.40) for y in np.arange(-.9,.91,.36) if (x/1.12)**2+(y/1.02)**2<1],'#df9238','#efb45e','#a05316',.03,6); seeds(o,130,ses,1.5); seeds(o,40,mat('#1d1512',.4),1.4,(.04,.026,.02),8)
    if k=='ekmek':
        o=loaf([((0,0,.55),(1.35,1.22,.72))],'#b5651f','#d08335','#6e330d'); fl=mat('#fff3df',.95)
        for i,x in enumerate((-.52,0,.52)): 
            for q,(m,w,h) in enumerate(((nmat('#f3d093','#e7b368',6),.13,.10),)): blob([((x+t*.10,t*(.72-.12*abs(i-1)),1.245-.36*(x*.75)**2-.42*(t*.62)**2),(w*(1-abs(t)**3)+.02,.10,h)) for t in np.linspace(-1,1,15)],m,.025,4)
        seeds(o,260,fl,1.2,(.03,.03,.008),5)
    if k=='ev':
        g=ginger(); W=mat('#fffaf2',.3,coat=.7,sss=.1); box(g,(0,0,.62),(1.9,1.4,1.24),.06)
        shape2d(g,[(-.95,0),(.95,0),(0,.95)],.62,.06,(0,0,1.22),parent=None)
        for s in (-1,1):
            e=empty((s*.55,0,1.70),(0,math.radians(s*45),0)); box(g,(0,0,.06),(1.62,1.72,.14),.05,parent=e); box(ice('#fff6ec'),(0,0,.15),(1.56,1.66,.09),.045,parent=e)
            for i in range(3):
                for j in range(4): sphere(mat(('#ee3f5f','#46b86c','#ffd23f','#3fc3f0','#b06cf0')[(i*2+j)%5],.15,coat=1),(-.52+i*.50,-.60+j*.40,.22),(.10,.10,.08),parent=e)
        F=-.72; tube(W,[(-.27,F,0.02),(-.27,F,.55),(0,F,.80),(.27,F,.55),(.27,F,.02)],.05); shape2d(mat('#ee3f5f',.2,coat=1),[(-.20,.02),(.20,.02),(.20,.52),(0,.70),(-.20,.52)],.02,.02,(0,F-.01,0)); sphere(mat('#ffd23f',.2,coat=1),(.10,F-.06,.34),.04)
        for s in (-1,1): box(mat('#ffd98a',.3,emit=.6),(s*.62,F,.68),(.30,.04,.34),.02); [box(W,(s*.62,F-.03,.68),z,.015) for z in ((.05,.04,.38),(.36,.04,.05))]; tube(W,[(s*.62-.18,F,.49),(s*.62+.18,F,.49),(s*.62+.18,F,.87),(s*.62-.18,F,.87)],.035,cyclic=True)
        sphere(mat('#ee3f5f',.15,coat=1),(0,F,1.55),(.13,.07,.13)); tube(W,[(-.95,F,1.27),(-.5,F-.02,1.23),(0,F,1.27),(.5,F-.02,1.23),(.95,F,1.27)],.045); box(g,(.62,.25,2.25),(.30,.30,.62),.04); sphere(W,(.62,.25,2.58),(.21,.21,.10))
def oven():
    """enamel oven door seen from the front; the window stays open so the game can show the tray"""
    e=mat('#f4ead6',.25,coat=1); c=mat('#e8854a',.2,1,coat=.4); dk=mat('#241a18',.5); W,H=7.6,13.2
    win=Polygon(rr_(6.5,6.6,.7)); body=Polygon(rr_(W+3,H+8,.2)).difference(win)
    for p in polys(body): shape2d(e,ring(p.exterior.coords,.1),.18,.05,(0,0,0),holes=[ring(i.coords,.04) for i in p.interiors])
    door=Polygon(rr_(7.35,7.75,.95)).difference(Polygon(rr_(6.62,6.72,.75)))
    for p in polys(door): shape2d(mat('#4f8f8a',.22,coat=1),ring(p.exterior.coords,.05),.16,.10,(0,-.28,0),holes=[ring(i.coords,.04) for i in p.interiors])
    def rim(w,h,r,t,y,m): tube(m,[(x,y,z) for x,z in rr_(w,h,r,8)],t,cyclic=True)
    rim(6.62,6.72,.75,.085,-.52,c); rim(7.42,7.82,.98,.055,-.42,c)
    # handle under the window
    tube(c,[(-2.5,-1.02,-4.45),(2.5,-1.02,-4.45)],.17); 
    for s in (-1,1): cyl(c,(s*2.35,-.70,-4.45),.15,.7,.04,(math.pi/2,0,0)); sphere(c,(s*2.55,-1.02,-4.45),.22)
def knob():
    lathe(mat('#e8854a',.2,1,coat=.4),[(0,0),(.95,0),(1.0,.05),(1.0,.12),(.95,.16),(0,.16)],(0,0,0),(math.pi/2,0,0),seg=96); lathe(mat('#fff8ea',.2,coat=1),[(0,.1),(.86,.1),(.88,.14),(.86,.2),(.70,.26),(0,.26)],(0,0,0),(math.pi/2,0,0),seg=96)
def cavity():
    d=nmat('#5a3425','#7a4630',2,rough=.6); box(d,(0,3.4,0),(9,.2,9),0); box(d,(0,1.5,-3.7),(9,4,.2),0); box(d,(0,1.5,3.7),(9,4,.2),0)
    for s in (-1,1): box(d,(s*3.6,1.5,0),(.2,4,9),0)
    st=mat('#9b8b80',.3,1)
    for x in np.linspace(-3.2,3.2,15): tube(st,[(x,-.5,-1.95),(x,3.3,-1.35)],.035)
    hot=mat('#ff6a1c',.5,emit=2.6,ecol='#ff5410')
    for z in (3.15,): tube(hot,[(-2.9,2.4,z),(2.9,2.4,z),(2.9,1.6,z),(-2.9,1.6,z),(-2.9,.8,z),(2.9,.8,z)],.075)
    for s in (-1,1): point((s*2.4,.6,2.2),900,.4,'#ff8a35')
    point((0,-.4,-2.8),900,.5,'#ff6a20')
def paper(w,h):
    # order slip: cream paper, zigzag tear at the foot, a blue top line
    z=[( -w/2+.05,h/2-.05),(w/2-.05,h/2-.05)]; n=int(w/.22); z+=[(w/2-.05-(w-.1)*i/n,-h/2+(.05 if i%2 else .15)) for i in range(n+1)]; g=Polygon(z); slab(mat('#fff8e6',.85,bump=('n',6,.10)),g,.03,.055,.006)
def plaque(w,h,c1,c2,tc=None):
    g=Polygon(rr_(w,h,min(h/2-.001,.42))); slab(woodm(c1,c2,.8,.42,'x',.4) if tc is None else mat(tc,.22,coat=1),g,0,.30,.11); 
    wall(mat('#fff1d8',.4,coat=.5) if tc else mat('#7a4522',.5),g.buffer(-.15),.293,.004,.018)
def disc(c): lathe(mat('#e8854a',.2,1,coat=.4),[(0,0),(.88,0),(.93,.06),(.93,.16),(.88,.22),(0,.22)],seg=96); lathe(mat(c,.2,coat=1),[(0,.1),(.77,.1),(.79,.2),(.74,.27),(0,.30)],seg=96)
def icon(k):
    d=mat('#fff3df',.4,coat=.6); w=mat('#fffaf0',.3,coat=.8,sss=.05) if k=='hat' else mat('#8a4420',.3,coat=.8); z=.12
    if k=='undo': pts=[(math.cos(a)*.62,math.sin(a)*.62-.05,z) for a in np.linspace(-2.2,1.75,20)]; tube(w,pts,.15); x,y,_=pts[-1]; shape2d(w,[(-.45,0),(.18,.45),(.18,-.45)],.10,.06,(x-.10,y+.03,z),(0,0,math.radians(8)))
    if k=='hat': blob([((-.42,.12,.25),(.42,.40,.32)),((.42,.12,.25),(.42,.40,.32)),((0,.36,.30),(.50,.45,.36)),((0,-.1,.22),(.55,.35,.28))],w,.03,8); slab(w,Polygon(rr_(1.15,.52,.12)).buffer(0),.02,.42,.1); bpy.data.objects[-1].location.y=-.52; tube(mat('#e85a72',.3,coat=.8),[(-.56,-.50,.42),(.56,-.50,.42)],.045)
    if k=='sound' or k=='mute':
        shape2d(w,[(-.85,.25),(-.50,.25),(-.10,.62),(-.10,-.62),(-.50,-.25),(-.85,-.25)],.12,.08,(0,0,.2),(0,0,0))
        if k=='sound': [tube(w,[(.10+math.cos(a)*r,math.sin(a)*r,.2) for a in np.linspace(-.85,.85,12)],.085) for r in (.30,.62)]
        else: [tube(w,[(.25,s*.32,.2),(.85,-s*.32,.2)],.095) for s in (-1,1)]
    if k=='shop':
        box(w,(0,-.22,.2),(1.45,.95,.3),.05); box(d,(-.30,-.30,.36),(.55,.45,.06),.03); box(d,(.42,-.36,.36),(.38,.66,.06),.03)
        for i in range(5): m=mat('#ee3f5f',.3,coat=.8) if i%2==0 else w; box(m,(-.68+i*.34,.38,.42),(.335,.42,.16),.05); sphere(m,(-.68+i*.34,.16,.44),(.168,.13,.09))
    if k=='back': tube(w,[(.30,.55,.2),(-.30,0,.2),(.30,-.55,.2)],.16)
    if k=='lump': blob([((0,0,.38),(.72,.66,.44)),((.28,.1,.40),(.45,.45,.36)),((-.3,-.12,.36),(.42,.42,.36))],rawm(),.03,12)
def shopf():
    w=woodm('#9a5a30','#6e3a1a',.45,.5,'x'); b=woodm('#7c4522','#57300f',.4,.6,'z'); t=woodm('#b0703c','#7f4a22',.45,.42,'x',.3); k=1/math.cos(math.radians(20))
    for i in range(-4,5): box(b,(i*1.5,1.6,0),(1.48,.2,36),.03)
    for s in (-1,1): box(t,(s*5.75,.2,0),(.7,2.6,40),.08)
    for i in range(4): z=(7.92-3.96*(i+1)+.62)*k; box(t,(0,.25,z-.16),(10.9,2.5,.32),.07); box(w,(0,-.92,z-.42),(10.9,.12,.36),.04)
    box(t,(0,0,-8.35*k),(12.6,3.0,.5),.08); box(b,(0,-.6,-11.5*k),(12.6,1.2,6.4),.1)
    r=mat('#d9483f',.45,coat=.3); c=mat('#fff3e0',.45,coat=.3)
    for i in range(10): 
        m=r if i%2==0 else c; x=-5.85+i*1.30; e=empty((x,-1.0,11.2*k),(math.radians(-52),0,0)); box(m,(0,0,0),(1.29,.10,5.2),.03,parent=e); lathe(m,[(0,-.09),(.62,-.09),(.645,0),(.62,.09),(0,.09)],(x,-3.05,9.62*k),(math.pi/2,0,0))
    for x in (-3,3): cyl(mat('#e8854a',.2,1),(x,-.8,8.55*k),.05,1.0,.01); sphere(mat('#fff0c8',.4,emit=9,ecol='#ffd890'),(x,-.8,8.0*k),(.26,.26,.30)); point((x,-1.3,7.4*k),420,.4,'#ffcf8a')
def front(w,h,spp=40):
    s=bpy.context.scene; s.view_settings.look='None'; camera((0,-20,0),(0,0,0),ortho=max(w,h))
def flight(): world('#fff3df','#c79a72',.6); area((-6,-9,9),(0,0,0),1500,3,'#ffe9c4'); area((7,-9,0),(0,0,0),350,6,'#ffe2cf')
def sheet(name,f,w,h,unit=UNIT,spp=30,shadow=True): 
    s=reset(int(w*unit),int(h*unit),spp); light(); f()
    if shadow: g=box(mat('#c98a55',.7),(0,0,-.05),(60,60,.1),0); g.is_shadow_catcher=True
    cam(w,h); render(name+'.png')
BR=('pogaca','simit','baget','kruvasan','corek','pide','ekmek','ev')
if __name__=='__main__':
    for a in sys.argv[1:]:
        FL=None
        if a=='counter':
            s=reset(1170,2640,int(44),False); light(1.0); FL=mat('#fff6e6',.9); counter(); props(); cam(1170,2640); bpy.context.scene.camera.data.ortho_scale=17.4
            # window bars throw their shadow over the table
            bk=mat('#000000',1)
            for x,y,ln,rz in ((.25,2.0,15,0),(0,-6.6,30,63),(2.0,-1.6,30,63)): b=box(bk,(x-2.08,y+1.61,3.0),(.42,ln,.1),0,(0,0,math.radians(rz))); b.visible_camera=False
            [setattr(o.data,'size',1.0) for o in bpy.data.objects if o.type=='LIGHT' and o.data.size<3]
            k=float(__import__('os').environ.get('K',1)); s.render.resolution_x=int(1170*k); s.render.resolution_y=int(2640*k); render('counter.png')
        elif a=='pin': sheet('pin',pin,7.8,2.2)
        elif a=='tray': sheet('tray',tray,8.4,5.0)
        elif a[:4]=='bowl': sheet(a,lambda:bowl(int(a[4:])),4.8,4.4)
        elif a=='title_tr': sheet(a,lambda:title('SON','HAMUR'),12.2,5.8,110)
        elif a=='title_en': sheet(a,lambda:title('LAST','DOUGH'),12.2,5.8,110)
        elif a[:3]=='br_': s=reset(560,520,34); light(); bread(a[3:]); g=box(mat('#c98a55',.7),(0,0,-.05),(60,60,.1),0); g.is_shadow_catcher=True; cam(1,1); q=bpy.context.scene.camera; el=math.radians(42); q.location=(0,-30*math.cos(el),30*math.sin(el)+.55); q.rotation_euler=(V((0,0,.55))-q.location).to_track_quat('-Z','Y').to_euler(); q.data.ortho_scale=3.9; render(a+'.png')
        elif a=='oven': s=reset(1140,2000,36); flight(); oven(); front(7.6,2000/150); render('oven.png')
        elif a=='shop': s=reset(1170,2640,30,False); world('#fff3df','#7a4a2c',.45); area((-7,-14,12),(0,0,0),2600,4,'#ffe3b8'); area((8,-14,-4),(0,0,0),1100,8,'#ffd9b0'); shopf(); s.view_settings.look='None'; e_=math.radians(20); camera((0,-40*math.cos(e_),40*math.sin(e_)),(0,0,0),ortho=26.4); render('shop.png')
        elif a=='knob': s=reset(330,330,36); flight(); knob(); front(2.2,2.2); render('knob.png')
        elif a=='cavity': s=reset(760,770,40,False); world('#2a1510','#1a0d0a',.3); cavity(); camera((0,-16,1.2),(0,0,0),70); bpy.context.scene.camera.data.lens=78; render('cavity.png')
        elif a=='slip': sheet('slip',lambda:paper(4.2,3.4),4.8,3.8)
        elif a=='tag': sheet('tag',lambda:paper(2.2,1.5),2.6,1.8)
        elif a=='plank': sheet('plank',lambda:plaque(4.0,1.35,'#e0b27a','#c08a4e'),4.5,1.9)
        elif a=='red': sheet('red',lambda:plaque(4.0,1.35,0,0,'#d9483f'),4.5,1.9)
        elif a=='green': sheet('green',lambda:plaque(4.0,1.35,0,0,'#4c9a7c'),4.5,1.9)
        elif a[:4]=='disc': sheet(a,lambda:disc({'t':'#4c9a7c','r':'#d9483f','c':'#f0dcb6'}[a[5:]]),2.3,2.3)
        elif a[:3]=='ic_': sheet(a,lambda:icon(a[3:]),2.3,2.1,120,shadow=False)
