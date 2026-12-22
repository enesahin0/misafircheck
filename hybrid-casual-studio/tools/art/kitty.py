"""five fluffy mascots, real hair strands. python kitty.py <0-4> out.png scale samples hairs"""
from kit import *
from scipy.spatial import cKDTree
A=lambda h:np.array(lin(h))
nz=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
DENS=1.0; BLINK=False
def hairmat():
    m=bpy.data.materials.new('hair'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; out=next(x for x in n if x.type=='OUTPUT_MATERIAL')
    a=n.new('ShaderNodeAttribute'); a.attribute_name='col'; hi=n.new('ShaderNodeHairInfo')
    mr=n.new('ShaderNodeMapRange'); mr.inputs[3].default_value=.84; mr.inputs[4].default_value=1.22; l.new(hi.outputs['Intercept'],mr.inputs[0])
    mu=n.new('ShaderNodeVectorMath'); mu.operation='SCALE'; l.new(a.outputs['Color'],mu.inputs[0]); l.new(mr.outputs[0],mu.inputs['Scale'])
    h=n.new('ShaderNodeBsdfHairPrincipled'); h.parametrization='COLOR'; h.inputs['Roughness'].default_value=.38; h.inputs['Radial Roughness'].default_value=.75; h.inputs['Random Roughness'].default_value=.2; l.new(mu.outputs[0],h.inputs['Color'])
    d=n.new('ShaderNodeBsdfDiffuse'); l.new(mu.outputs[0],d.inputs[0]); x=n.new('ShaderNodeMixShader'); x.inputs[0].default_value=.45; l.new(h.outputs[0],x.inputs[1]); l.new(d.outputs[0],x.inputs[2]); l.new(x.outputs[0],out.inputs[0]); return m
def strands(P,N,D,L,C,parent,o=None,rad=.0042,clump=.45,grav=.12,seed=1,k=6,cl=22,wob=.10,m=None):
    rng=np.random.default_rng(seed); n=len(P); D=nz(D+rng.normal(size=(n,3))*wob); t=np.linspace(0,1,k)[None,:,None]; L=L*rng.uniform(.72,1.1,n)
    Q=P[:,None]+L[:,None,None]*(D[:,None]*t+N[:,None]*.10*np.sin(t*math.pi)+np.array([0,0,-grav])*t**2)
    ce=rng.choice(n,max(1,n//cl),replace=False); i=cKDTree(P[ce]).query(P)[1]; G=Q[ce][i]; near=np.exp(-(np.linalg.norm(P-P[ce][i],axis=1)/.10)**2)[:,None,None]
    Q+= (G-Q)*clump*near*t**1.6; C=C*(1+rng.normal(size=(n,1))*.07)*(1+(rng.normal(size=len(ce))*.07)[i][:,None]); C=np.clip(C,0,.96)
    cu=bpy.data.hair_curves.new('h'); cu.add_curves([k]*n); cu.position_data.foreach_set('vector',Q.astype('f4').ravel())
    r=cu.attributes.get('radius') or cu.attributes.new('radius','FLOAT','POINT'); r.data.foreach_set('value',np.tile(rad*np.linspace(1,.0,k)**.7+rad*.12,n).astype('f4'))
    a=cu.attributes.new('col','FLOAT_COLOR','CURVE'); a.data.foreach_set('color',np.c_[C,np.ones(n)].astype('f4').ravel()); cu.materials.append(m or HM); h=link(bpy.data.objects.new('h',cu)); h.parent=parent
    if o: h.location=o.location; h.rotation_euler=o.rotation_euler; h.scale=o.scale
    return h
def fur(o,n,length,flow,lift=.45,seed=1,**kw):
    """length(p,n)->len (0 = bald), flow(p,n)->direction"""
    me=o.data; n=int(n*DENS); me.calc_loop_triangles(); nv=len(me.vertices); v=np.empty(nv*3); me.vertices.foreach_get('co',v); v=v.reshape(-1,3); vn=np.empty(nv*3); me.vertices.foreach_get('normal',vn); vn=vn.reshape(-1,3); c=np.empty(nv*4); me.color_attributes['col'].data.foreach_get('color',c); c=c.reshape(-1,4)[:,:3]
    T=np.empty(len(me.loop_triangles)*3,int); me.loop_triangles.foreach_get('vertices',T); T=T.reshape(-1,3); ar=np.linalg.norm(np.cross(v[T[:,1]]-v[T[:,0]],v[T[:,2]]-v[T[:,0]]),axis=1); rng=np.random.default_rng(seed); f=rng.choice(len(T),n,p=ar/ar.sum()); a,b=rng.random((2,n)); s=a+b>1; a[s]=1-a[s]; b[s]=1-b[s]; w=np.stack([1-a-b,a,b],1)[:,:,None]; T=T[f]
    P=(v[T]*w).sum(1); N=nz((vn[T]*w).sum(1)); C=(c[T]*w).sum(1); L=length(P,N); k=L>.004; P,N,C,L=P[k],N[k],C[k],L[k]; F=flow(P,N); F=nz(F-N*(F*N).sum(1,keepdims=True)); li=lift(P) [:,None] if callable(lift) else lift
    return strands(P,N,nz(F+N*li),L,C,o.parent,o,seed=seed,**kw)
def lerp(a,b,r0,r1,n): return [(tuple(np.array(a)*(1-t)+np.array(b)*t),r0*(1-t)+r1*t) for t in np.linspace(0,1,n)]
def bow(m,parent,loc,s=1,knot=None):
    g=empty(loc,(math.radians(-8),0,0),s,parent)
    for k in (-1,1): blob([((k*(.08+.30*t),-.02,.02*t),(.07,.055+.045*t,.07+.13*t)) for t in np.linspace(0,1,8)],m,.016,10,None,g)
    sphere(knot or m,(0,-.06,0),(.10,.085,.10),parent=g); return g
def scarf(m,R):
    torus(m,(0,-.05,1.20),.52,.125,(math.radians(9),0,0),R,(1.06,.98,1)); sphere(m,(0,-.68,1.10),(.12,.10,.10),parent=R)
    for s in (-1,1): blob([((s*(.04+.26*t),-.03*t,-.04-.24*t),(.07+.055*t,.036,.075+.045*t)) for t in np.linspace(0,1,8)],m,.016,8,None,R,(0,-.71,1.10),(math.radians(-14),0,0))
def goggles(H):
    brass=mat('#e9a93a',.22,1); leather=mat('#6b3518',.55,bump=('n',30,.15)); G=empty((0,0,.50),(math.radians(-16),0,0),1,H); torus(leather,(0,.0,0),.845,.05,(0,0,0),G,(1.0,.90,1.4))
    for s in (-1,1):
        g=empty((s*.265,-.80,.07),(math.radians(-20),0,s*.24),.98,G); lathe(brass,[(.17,.0),(.255,.0),(.27,.03),(.27,.12),(.245,.15),(.205,.15),(.19,.12),(.19,.05)],(0,0,0),(math.radians(90),0,0),1,g); lathe(leather,[(.0,-.10),(.25,-.10),(.262,.0),(0,.0)],(0,0,0),(math.radians(90),0,0),1,g)
        sphere(mat('#1fa0c9',.05,coat=1,metal=.3),(0,-.10,0),(.195,.07,.195),(0,0,0),g); sphere(mat('#ffffff',.3,emit=1.5),(-.07,-.165,.08),(.045,.008,.028),(0,.7,0),g)
    cyl(brass,(0,-.89,.10),.032,.16,.012,(0,math.radians(90),0),G)
def eyes(H,cols,S):
    W=mat('#ffffff',.08,coat=1,vcol=True); K=A('#0a0709'); WH=A('#fffaf2'); rim=mat('#2a1512',.6)
    for s,ic in zip((-1,1),cols):
        I=A(ic); Lt=np.clip(I*1.25+.03,0,1); Dk=I*.10; I=I*.55; q=empty((s*.385,-.700,-.075),(math.radians(2),math.radians(-s*4),s*.30),.84,H); sphere(rim,(0,.03,.004),(.277,.2,.306),(0,0,0),q,64); e=sphere(W,(0,0,0),(.262,.205,.292),(0,0,0),q,220)
        def ce(p):
            x,y,z=p.T; x=x+s*.035; d=np.hypot(x,(z+.01)*1.03); a=np.arctan2(z,x); c=np.tile(WH*.95,(len(p),1)); fib=.5+.5*np.sin(a*46+np.sin(a*17)*2); g=mix(mix(np.tile(Dk*1.6+I*.35,(len(p),1)),np.tile(I,(len(p),1)),sm(.45,-.05,z)),np.tile(Lt,(len(p),1)),sm(.0,-.72,z)*.85); g=g*(1-.16*fib*sm(.5,.8,d))[:,None]
            g=mix(g,np.tile(Dk*.5,(len(p),1)),sm(.74,1.0,d)); c=mix(c,g,sm(1.2,1.1,d)); return mix(c,np.tile(K,(len(p),1)),sm(.90,.56,np.hypot(x*1.02,z-.10)))
        paint(e,ce)
        for z0,no,sd in ((-2,(0,0,1),71),) if BLINK else ((S.get('lidz',.955),(-s*.04,-.05,1),71),(-.80,(-s*.12,.10,-1),81)):
            lid=sphere(mat('#ffffff',.8,vcol=True),(0,.002,.002),(.284,.220,.314),(math.radians(-4),0,0),q,96); bm=bmesh.new(); bm.from_mesh(lid.data); bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,z0),plane_no=no,clear_inner=True); bm.to_mesh(lid.data); bm.free(); lid.data.update(); up=1 if z0>0 or BLINK else -1
            paint(lid,lambda p:S['head'](np.array([[s*.385,-.70,.24 if up>0 else -.34]]*len(p)))); fur(lid,9000 if BLINK else 4200,lambda p,n:np.full(len(p),.05),lambda p,n:np.c_[p[:,0]*.6,0*p[:,0]-.1,up*np.ones(len(p))],.32,sd+s,clump=.2,grav=0)
        if BLINK: tube(mat('#3a1c14',.6),[(x,-.262*math.sqrt(1-(x/.31)**2)-.015,-.05-.075*(1-(x/.23)**2)) for x in np.linspace(-.23,.23,7)],.016,parent=q,taper=[.4,1,1.2,1.3,1.2,1,.4]); continue
        hl=mat('#ffffff',.3,emit=2.6)
        w=-.03; sphere(hl,(w-.055,-.180,.105),(.080,.02,.088),(math.radians(-28),0,0),q); sphere(hl,(w+.095,-.184,-.10),(.034,.012,.036),(0,0,0),q)
def cat(k,parent=None,loc=(0,0,0),rot=(0,0,0),scale=1,tilt=5):
    global HM; HM=hairmat(); S=CATS[k]; R=empty(loc,rot,scale,parent); H=empty((0,-.10,1.88),(math.radians(-3),math.radians(tilt),math.radians(3)),1,R); sk=mat('#ffffff',.8,vcol=True); ln=S['len']; PK=A(S.get('pink','#f39a97')); neckL=S.get('neck',1)
    # body
    bc=S['body']; B=blob([((0,0,.80),(.56,.48,.62)),((0,-.08,.52),(.66,.56,.46)),((0,-.02,1.15),(.46,.42,.34))],sk,.032,16,bc,R)
    def bl(p,n): x,y,z=p.T; return ln*(.13+.12*sm(.35,.95,z)*sm(.0,-.35,y)+.03*sm(.9,.3,z))*np.where((z>1.02)&(S.get('acc')!='none'),neckL*.6,1)
    fur(B,95000,bl,lambda p,n:np.c_[p[:,0]*.5,p[:,1]*.2,-np.ones(len(p))],.42,1,clump=S['clump'])
    # legs with paw pads
    pad=mat(S.get('pads','#f29a9c'),.42,coat=.35,sss=.25)
    for s in (-1,1):
        lg=lerp((s*.36,-.12,.27),(s*.60,-.72,.25),.27,.225,7)+[((s*.63,-.86,.29),(.255,.19,.285))]; ax=np.array([s*.24,-.60,0]); f0=np.array([s*.63,-.86,.29])
        L=blob(lg,sk,.028,12,lambda p,s=s,f0=f0:S['limb'](np.linalg.norm(p-f0,axis=1)/.36,p,s,'leg'),R)
        fur(L,34000,lambda p,n:ln*np.where((n[:,1]<-.75)&(p[:,1]<-.95),.035,.09),lambda p,n,ax=ax:ax+n*0+np.array([0,0,-.15]),.42,3+s,clump=S['clump']*.4)
        q=empty((s*.635,-1.052,.27),(0,0,s*.12),1,R); sphere(pad,(0,0,-.045),(.112,.05,.088),(0,0,0),q)
        for j,(px,pz) in enumerate(((-.135,.075),(-.05,.145),(.05,.145),(.135,.075))): sphere(pad,(px,.012,pz),(.042,.04,.05),(0,math.radians(-px*180),0),q)
    # arms
    def arm(ps,seed,s):
        P0=np.array([q[0] for q in ps]); f0=P0[-1]; o=blob(ps,sk,.026,12,lambda p:S['limb'](np.linalg.norm(p-f0,axis=1)/.36,p,s,'arm'),R); T=np.gradient(P0,axis=0); tr=cKDTree(P0)
        fur(o,30000,lambda p,n:ln*(.065+.05*sm(.2,.5,np.linalg.norm(p-f0,axis=1))),lambda p,n:nz(T[tr.query(p)[1]])+np.array([0,0,-.25]),.40,seed,clump=S['clump']*.4)
    arm(lerp((.44,-.08,1.06),(.86,-.28,1.16),.18,.165,6)+lerp((.86,-.28,1.16),(1.13,-.44,1.45),.165,.17,6)+[((1.17,-.47,1.52),(.21,.19,.21))],11,1)
    arm(lerp((-.44,-.10,1.04),(-.72,-.45,.80),.18,.165,6)+lerp((-.72,-.45,.80),(-.44,-.76,.86),.165,.17,6)+[((-.38,-.80,.88),(.20,.19,.20))],12,-1)
    q=empty((1.18,-.655,1.53),(math.radians(4),math.radians(12),.05),.86,R)
    if S.get('wave',True) and S['hold']!='spark':
        sphere(pad,(0,0,-.04),(.10,.04,.078),(0,0,0),q)
        for px,pz in ((-.125,.065),(-.045,.13),(.045,.13),(.125,.065)): sphere(pad,(px,.012,pz),(.037,.034,.044),(0,0,0),q)
    # tail
    P0=[V(p) for p in ((.30,.35,.30),(.88,.48,.22),(1.32,.42,.42),(1.42,.40,.90),(1.20,.42,1.22))]
    def cr(t): i=min(int(t),len(P0)-2); f=t-i; a,b,c,d=P0[max(i-1,0)],P0[i],P0[i+1],P0[min(i+2,len(P0)-1)]; return .5*((2*b)+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3)
    tt=np.linspace(0,3.999,44); TP=np.array([cr(t) for t in tt]); TT=np.gradient(TP,axis=0); tr=cKDTree(TP); T=blob([(tuple(p),.12+.03*math.sin(t/4*math.pi)) for p,t in zip(TP,tt)],sk,.028,8,lambda p:S['tail'](tr.query(p)[1]/43,p),R)
    fur(T,42000,lambda p,n:ln*(.10+S.get('plume',.10)*np.sin(np.clip(tr.query(p)[1]/43*1.1,0,1)*math.pi*.8)),lambda p,n:TT[tr.query(p)[1]],.62,21,clump=S['clump'],grav=.05)
    # head
    fold=S.get('fold',False)
    if fold: ear=lambda s:[((s*(.54+.12*t),-.02-.42*t,.80+.12*math.sin(t*2.9)-.10*t),(.27*(1-t)+.05,.10,.075*(1-t)+.05),(0,s*.45,0)) for t in np.linspace(0,1,9)]
    else: ear=lambda s:[((s*(.53+.13*t),.02,.54+.55*t),(.31*(1-t)**.85+.075,.13*(1-t)+.05,.12),(0,s*.25,0)) for t in np.linspace(0,1,12)]
    ei=lambda x,z:np.sqrt(((np.abs(x)-.615)/.155)**2+((z-.83)/.23)**2)
    def hc(p):
        c=S['head'](p); x,y,z=p.T
        if not fold: c=mix(c,np.tile(PK,(len(p),1)),sm(1.1,.8,ei(x,z))*sm(.02,-.05,y))
        return c
    hd=blob([((0,0,.04),(.91,.84,.92)),((0,.05,.30),(.70,.66,.70)),((-.44,-.16,-.22),(.48,.52,.42)),((.44,-.16,-.22),(.48,.52,.42)),((-.115,-.80,-.345),(.17,.15,.135)),((.115,-.80,-.345),(.17,.15,.135)),((0,-.68,-.53),(.21,.18,.12)),((0,-.76,-.20),(.13,.16,.14))]+ear(-1)+ear(1),sk,.028,10,hc,H)
    if not fold:
        n=len(hd.data.vertices); v=np.empty(n*3); hd.data.vertices.foreach_get('co',v); v=v.reshape(-1,3); v[:,1]+=.075*sm(1.15,.5,ei(v[:,0],v[:,2]))*sm(.02,-.05,v[:,1]); hd.data.vertices.foreach_set('co',v.ravel()); hd.data.update()
    def hl(p,n):
        x,y,z=p.T; ax=np.abs(x); f=sm(-.05,-.45,y); mz=np.sqrt((x/.40)**2+((z+.33)/.28)**2); L=.105+.0*x; L=L+(.13+S.get('ruff',0))*sm(.60,.95,ax)*sm(.15,-.2,z)*sm(-.75,-.35,y)+.03*sm(.2,.6,z)
        ey=np.sqrt(((ax-.385)/.243)**2+((z+.07)/.262)**2); L=L*(1-f*.80*sm(1.55,.95,ey)); L=np.where((ey<.96)&(y<-.3),0,L); L=L*(1-f*.72*sm(1.25,.75,mz)); L=np.where((np.hypot(x/.10,(z+.215)/.07)<1)&(y<-.7),0,L)
        e=ei(x,z); er=sm(.50,.62,z)*sm(.30,.40,ax); L=L*(1-.42*er)
        if not fold: L=np.where((e<1)&(y<.12)&(n[:,1]<0),.03,L)
        L=ln*L
        if S.get('hat')=='goggles': L=np.where((np.abs(z-.50-y*.29)<.10),np.minimum(L,.02),L)
        return L
    fur(hd,150000,hl,lambda p,n:nz(p-np.array([0,-.95,-.12]))+np.c_[0*p[:,0],0*p[:,0],-.35*sm(.55,.95,np.abs(p[:,0]))*sm(.3,-.1,p[:,2])],lambda p:.34+.22*sm(.6,.95,np.abs(p[:,0])),31,clump=S['clump'],grav=.10)
    if not fold:
        rng=np.random.default_rng(5); n=int(4200*max(DENS,.6))
        for s in (-1,1):
            t=rng.random(n); P=np.c_[s*(.37+.40*t),np.full(n,-.10)+rng.normal(size=n)*.02,.625+.035*np.sin(t*3.1)+rng.normal(size=n)*.02]; D=nz(np.c_[s*(.02+.42*(t-.35)),np.full(n,-.32),np.ones(n)]); strands(P,np.tile([0,-1.,0],(n,1)),D,(.40-.36*np.abs(t-.42))*np.ones(n)*(.85+.15*ln),np.tile(A(S.get('tuft','#fff3e2')),(n,1)),H,clump=.7,cl=60,grav=.0,seed=int(6+s),wob=.13)
    eyes(H,S['eyes'],S); blob([((-.048,0,.018),(.062,.05,.040)),((.048,0,.018),(.062,.05,.040)),((0,0,-.022),(.045,.045,.042))],mat(S.get('nose','#ec7f86'),.28,coat=.8,sss=.2),.009,6,None,H,(0,-.955,-.215))
    lip=mat(S.get('lip','#6b2a22'),.5)
    if S.get('mouth','open')=='open':
        sphere(mat('#5a1220',.5),(0,-.885,-.445),(.150,.10,.128),(.25,0,0),H); sphere(mat('#f0707c',.35,coat=.5,sss=.2),(0,-.935,-.512),(.092,.055,.05),(.25,0,0),H)
    tube(lip,[(-.235,-.93,-.335),(-.19,-.965,-.395),(-.10,-1.0,-.42),(0,-.985,-.345),(.10,-1.0,-.42),(.19,-.965,-.395),(.235,-.93,-.335)],.0105,parent=H,taper=[.5,1,1.1,1.1,1.1,1,.5]); tube(lip,[(0,-.99,-.25),(0,-.992,-.30),(0,-.985,-.35)],.0095,parent=H)
    wh=mat(S.get('whisk','#ffffff'),.35)
    for s in (-1,1):
        for j in (-1,0,1): tube(wh,[(s*.22,-.95,-.335+j*.04),(s*.72,-1.02,-.30+j*.09),(s*1.20,-.86,-.36+j*.17)],.0062,parent=H,taper=[1.3,1,.2])
    S['dress'](R,H); return R
def fez(H): pass
def tophat(H):
    g=empty((.30,-.12,.80),(math.radians(-6),math.radians(16),0),.86,H); b=mat('#2b2350',.55,sss=.05); lathe(b,[(0,.0),(.46,.0),(.50,.03),(.49,.06),(.30,.07),(.285,.10),(.30,.30),(.345,.60),(.33,.64),(0,.645)],parent=g); lathe(mat('#e23a3a',.45,coat=.4),[(.29,.08),(.308,.09),(.322,.23),(.30,.235)],parent=g)
    st=[(math.cos(i*math.pi/5+math.pi/2)*(.13 if i%2==0 else .058),math.sin(i*math.pi/5+math.pi/2)*(.13 if i%2==0 else .058)) for i in range(10)]; shape2d(mat('#ffc63a',.3,coat=.8),st,.02,.014,(0,-.335,.18),parent=g)
def nazar(R):
    c=mat('#2458c9',.4,coat=.6); torus(c,(0,-.05,1.20),.53,.062,(math.radians(9),0,0),R,(1.06,.98,1.3)); g=empty((0,-.70,1.00),(math.radians(-10),0,0),1,R); torus(mat('#e9a93a',.22,1),(0,.02,.15),.045,.013,(math.radians(90),0,0),g)
    for r,y,h in ((.145,0,'#1b3fae'),(.105,-.035,'#ffffff'),(.072,-.055,'#5cc3f2'),(.038,-.075,'#10122a')): sphere(mat(h,.12,coat=1),(0,y,0),(r,.045,r),(0,0,0),g)
# ---- coats (colour functions; p is in the part's own space)
T1=lambda p,c:np.tile(A(c),(len(p),1))
def tabby(O,O2,C):
    def body(p): x,y,z=p.T; c=mix(T1(p,O),T1(p,O2),sm(.45,.8,np.sin(z*13+np.abs(x)*3.2))*sm(-.15,.15,y+np.abs(x)*.55)*.8); return mix(c,T1(p,C),sm(1.15,.85,np.sqrt((x/.40)**2+((z-.72)/.62)**2))*sm(.0,-.22,y))
    def limb(d,p,s,w): c=mix(T1(p,O),T1(p,O2),sm(.4,.8,np.sin(d*8+1))*.7); return mix(c,T1(p,C),sm(.95,.70,d))
    def tail(t,p): return mix(mix(T1(p,O),T1(p,O2),sm(.2,.7,np.sin(t*38))*.8),T1(p,C),sm(.80,.88,t))
    def head(p):
        x,y,z=p.T; ax=np.abs(x); c=T1(p,O); s1=sm(.075,.045,ax)*sm(.26,.34,z); s2=sm(.065,.035,np.abs(ax-.22-.12*(z-.4)))*sm(.30,.38,z); c=mix(c,T1(p,O2),np.maximum(s1,s2)*sm(.35,.0,y)*.85); c=mix(c,T1(p,O2),sm(.4,.8,np.sin(z*20+1.2))*sm(.74,.88,ax)*sm(.12,.0,z)*sm(-.45,-.3,z)*.8); c=mix(c,T1(p,O2),sm(.55,.8,np.sin(z*11))*sm(.1,.4,y)*.7)
        c=mix(c,T1(p,C),sm(1.10,.85,np.sqrt((x/.50)**2+((z+.42)/.30)**2))*sm(-.2,-.45,y)); return mix(c,T1(p,C),sm(1.15,.7,np.sqrt((x/.10)**2+((z+.02)/.28)**2))*sm(-.4,-.6,y))
    return dict(body=body,limb=limb,tail=tail,head=head)
def van(W,O):
    def head(p): x,y,z=p.T; return mix(T1(p,W),T1(p,O),sm(.0,.10,z-.42+.35*np.exp(-(x/.13)**2)*-1+.10*np.sin(x*9))*sm(.06,.16,np.abs(x)))
    return dict(body=lambda p:mix(T1(p,W),T1(p,O),sm(1.1,.9,np.sqrt(((p[:,0]-.5)/.26)**2+((p[:,2]-.75)/.22)**2))*sm(-.30,-.1,p[:,1])),limb=lambda d,p,s,w:T1(p,W),tail=lambda t,p:mix(mix(T1(p,O),T1(p,'#d97a2c'),sm(.3,.8,np.sin(t*30))*.5),T1(p,O),sm(.8,.9,t)),head=head)
def plain(G,G2): return dict(body=lambda p:mix(T1(p,G),T1(p,G2),sm(.45,.2,np.abs(p[:,0]))*sm(0,-.3,p[:,1])*.6),limb=lambda d,p,s,w:mix(T1(p,G),T1(p,G2),sm(1,.6,d)*.5),tail=lambda t,p:T1(p,G),head=lambda p:mix(T1(p,G),T1(p,G2),sm(1.1,.7,np.sqrt((p[:,0]/.45)**2+((p[:,2]+.38)/.30)**2))*sm(-.2,-.5,p[:,1])*.7))
def point(C,B):
    def head(p):
        x,y,z=p.T; ax=np.abs(x); m=np.maximum(sm(1.15,.75,np.sqrt((x/.60)**2+((z+.10)/.34)**2)),0)*sm(-.2,-.5,y); w=sm(1.1,.75,np.sqrt((x/.33)**2+((z+.42)/.24)**2)); bl=sm(.13,.05,ax)*sm(-.45,-.6,y)*sm(-.3,-.1,z); e=sm(.55,.70,z)*sm(.28,.42,ax); c=mix(T1(p,C),T1(p,B),np.maximum(m*.85,e)); return mix(c,T1(p,'#fff8ee'),np.maximum(w*sm(-.2,-.5,y),bl))
    return dict(body=lambda p:mix(T1(p,C),T1(p,'#fff8ee'),sm(.5,.2,np.abs(p[:,0]))*sm(0,-.3,p[:,1])),limb=lambda d,p,s,w:mix(mix(T1(p,C),T1(p,B),sm(2.0,1.3,d)*.75),T1(p,'#fff8ee'),sm(.95,.72,d)),tail=lambda t,p:mix(T1(p,C),T1(p,B),sm(.05,.4,t)),head=head)
def tux(K,W):
    def head(p): x,y,z=p.T; b=np.abs(x)-.05-.55*np.clip(-z-.02,0,1)**.9; return mix(T1(p,K),T1(p,W),sm(.05,-.03,b)*sm(-.35,-.55,y)*sm(.42,.25,z))
    return dict(body=lambda p:mix(T1(p,K),T1(p,W),sm(1.1,.92,np.sqrt((p[:,0]/.36)**2+((p[:,2]-.75)/.60)**2))*sm(0,-.2,p[:,1])),limb=lambda d,p,s,w:mix(T1(p,K),T1(p,W),sm(.95,.78,d)),tail=lambda t,p:mix(T1(p,K),T1(p,W),sm(.80,.86,t)),head=head)
red=lambda c='#d92b2b':mat(c,.62,sss=.1,bump=('n',60,.12))
CATS=[dict(tabby('#f08a2c','#b9500f','#fff1dc'),eyes=('#3aa655','#3aa655'),len=1.0,clump=.5,hat='goggles',hold='spark',dress=lambda R,H:(goggles(H),scarf(red(),R))),
 dict(van('#fffdf8','#e8944a'),eyes=('#2f8fe0','#e39a1e'),len=1.45,clump=.6,ruff=.05,plume=.16,hold='rocket',dress=lambda R,H:nazar(R)),
 dict(plain('#8d9ab2','#c3cbd8'),eyes=('#e58a12','#e58a12'),len=.78,clump=.3,fold=True,hold='rocket',pads='#8d7f93',nose='#6d6478',mouth='smile',dress=lambda R,H:scarf(red('#f2b21c'),R)),
 dict(point('#f6e6cf','#7a4e38'),eyes=('#3f97ea','#3f97ea'),len=1.35,clump=.55,ruff=.05,plume=.17,hold='spark',nose='#b8696a',tuft='#fff3e2',dress=lambda R,H:bow(red('#8a4fd8'),R,(0,-.70,1.13),1.0)),
 dict(tux('#33313f','#fffaf2'),eyes=('#c48a1c','#c48a1c'),len=.95,clump=.45,hold='rocket',tuft='#c9c3d6',pink='#d98a92',dress=lambda R,H:(tophat(H),bow(red(),R,(0,-.70,1.13),1.0)))]
BG=['#7f8fe0','#5fb0c4','#e58f9c','#a9d8c4','#f0b45c']
if __name__=='__main__':
    from cat import rocket,sparkler
    k=int(sys.argv[1]); sc=float(sys.argv[3]); DENS=float(sys.argv[5]) if len(sys.argv)>5 else 1.0; s=reset(int(1000*sc),int(1150*sc),int(sys.argv[4]),False); c=s.cycles; c.max_bounces=10; c.transmission_bounces=8; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; s.cycles_curves.shape='RIBBONS'; s.cycles_curves.subdivisions=2
    world('#dfe8ff','#a99bc0',.55); R=cat(k,rot=(0,0,math.radians(-5))); S=CATS[k]
    rocket(R,(-.47,-1.0,.88),(math.radians(-6),math.radians(-24),0),.68); 
    if S['hold']=='spark': sparkler(R,(1.17,-.62,1.58),(math.radians(-8),math.radians(12),0))
    bgm=mat(BG[k],.95,emit=.16); pts=[(-60,0),(6,0)]+[(6+4*math.sin(a),4-4*math.cos(a)) for a in np.linspace(0,math.pi/2,14)[1:]]+[(10,40)]; me=bpy.data.meshes.new('f'); me.from_pydata([(x,y,z) for y,z in pts for x in (-40,40)],[],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pts)-1)]); obj(me,bgm)
    area((-3.2,-5,5.5),(0,0,1.4),520,2.6,'#fff2e2'); area((3.6,2.6,4.2),(0,0,1.9),560,1.8,'#ffd9b8'); area((-3.8,2.8,3.4),(0,0,1.6),420,1.8,'#c4d4ff'); fl=area((1.8,-7,1.3),(0,0,1.3),330,4.5,'#ffe9d4'); fl.visible_glossy=False
    camera((0,-13,2.0),(.10,0,1.42),108); render(sys.argv[2])
