from kit import *
from icons import rr,star,gold,circ,SH,sym
import sys
from PIL import Image,ImageDraw,ImageFilter
def text(s,m,size,depth,bev,font,loc=(0,0,0),rot=(math.pi/2,0,0),parent=None,offset=0,space=1):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.font=bpy.data.fonts.load(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),font)); c.size=size; c.extrude=depth; c.bevel_depth=bev; c.bevel_resolution=5; c.offset=offset; c.align_x='CENTER'; c.align_y='CENTER'; c.space_character=space; o=obj(c,None,loc,rot,1,parent,False); c.materials.append(m); return o
_SH={}
def shellmesh(i,parent=None,loc=(0,0,0),scale=1,rot=(0,0,0)):
    """soft candy cushion with the sign pressed out of its front"""
    if i in _SH: o=link(bpy.data.objects.new('s',_SH[i])); o.location=loc; o.rotation_euler=rot; o.scale=(scale,)*3; o.parent=parent; return o
    c,k=SH[i]; N=512; im=Image.new('L',(N,N),0); q=lambda p:((p[0]/2.2+.5)*N,(.5-p[1]/2.2)*N); dr=ImageDraw.Draw(im)
    if k=='ask':
        from PIL import ImageFont; dr.text((N/2,N*.5),'?',font=ImageFont.truetype('titan.ttf',330),fill=255,anchor='mm')
    else: dr.polygon([q((x*1.02,y*1.02)) for x,y in sym(k)],fill=255)
    if k=='ring': dr.ellipse([*q((-.24,.24)),*q((.24,-.24))],fill=0)
    if k=='bolt': im=im.filter(ImageFilter.GaussianBlur(9)).point(lambda v:255 if v>118 else 0)
    ink='#6f7fae' if k=='ring' else '#fff9ee'; A=np.array(im.filter(ImageFilter.GaussianBlur(4)),float)/255; B=np.array(im.filter(ImageFilter.GaussianBlur(9)),float)/255
    me=fromb(lambda b:bmesh.ops.create_uvsphere(b,u_segments=260,v_segments=200,radius=1)); n=len(me.vertices); co=np.empty(n*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
    p=3.4; r=(np.abs(co[:,0])**p+np.abs(co[:,1])**2.4+np.abs(co[:,2])**p)**(-1/p); co=co*r[:,None]; co[:,1]*=.62
    ix=np.clip(((co[:,0]/2.2+.5)*N).astype(int),0,N-1); iz=np.clip(((.5-co[:,2]/2.2)*N).astype(int),0,N-1); f=(co[:,1]<-.1); h=B[iz,ix]*f; co[:,1]-=h*.075; me.vertices.foreach_set('co',co.ravel()); me.update()
    base=np.array(lin(c)); col=np.ones((n,4)); t=A[iz,ix]*f; rim=np.clip(B[iz,ix]*2,0,1)*f*(1-t); body=base*(1-.38*rim[:,None]); col[:,:3]=body*(1-t[:,None])+np.array(lin(ink))*t[:,None]; a=me.color_attributes.new('col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',col.ravel())
    _SH[i]=me; return obj(me,mat('#ffffff',.27,coat=1,sss=.10,vcol=True),loc,rot,scale,parent)
# --- flat parts: 1 unit = 100 css px, rendered three times as large
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter
def field(w,h,H,inside,mats,colf=None,midx=None,loc=(0,0,0),rot=(0,0,0),parent=None):
    """height picture (seen from the front) turned into a solid relief; `inside` cuts the outline"""
    ny,nx=H.shape; X,Z=np.meshgrid(np.linspace(-w/2,w/2,nx),np.linspace(h/2,-h/2,ny)); co=np.stack([X,-H,Z],-1).reshape(-1,3); keep=(inside[:-1,:-1]&inside[1:,:-1]&inside[:-1,1:]&inside[1:,1:]); j,i=np.nonzero(keep); a=j*nx+i; F=np.stack([a,a+nx,a+nx+1,a+1],1)
    me=bpy.data.meshes.new('f'); me.vertices.add(len(co)); me.vertices.foreach_set('co',co.ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index',F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.arange(len(F))*4); me.update(calc_edges=True)
    for m in mats: me.materials.append(m)
    if midx is not None: me.polygons.foreach_set('material_index',midx[j,i].astype(np.int32))
    if colf is not None: c=np.ones((len(co),4)); c[:,:3]=colf.reshape(-1,3); me.color_attributes.new('col','FLOAT_COLOR','POINT').data.foreach_set('color',c.ravel())
    return obj(me,None,loc,rot,1,parent)
def rsdf(w,h,r,W,Hh,res=170):
    X,Z=np.meshgrid(np.linspace(-W/2,W/2,int(W*res)),np.linspace(Hh/2,-Hh/2,int(Hh*res))); qx=np.abs(X)-w/2+r; qz=np.abs(Z)-h/2+r; return -(np.minimum(np.maximum(qx,qz),0)+np.hypot(np.maximum(qx,0),np.maximum(qz,0))-r),X,Z
def plate(w,h,r,rim,face,rimw=.055,face2=None,shine=True,depth=.07,lo=None,skirt=None,dome=.05):
    """rounded metal rim, groove, softly domed enamel that is lighter at the top"""
    r=min(r,h/2-1e-3,w/2-1e-3); W,Hh=w+.06,h+.06; t,X,Z=rsdf(w,h,r,W,Hh); q=np.clip(t/rimw,0,1); ridge=depth*np.sqrt(np.clip(1-(2*q-1)**2,0,1)); u=np.clip((t-rimw)/.075,0,1); f=.015+depth*.95*np.sqrt(1-(1-u)**2)+dome*(1-np.clip(np.abs(2*X/w),0,1)**4)*(1-np.clip(np.abs(2*Z/h),0,1)**2); H=np.where(t<rimw,ridge,f)+.05; H=np.where(t<0,0,H)
    hi,low=np.array(lin(face)),np.array(lin(lo or face)); k=np.clip((Z/(h-2*rimw)+.5),0,1)[...,None]; k=k*k*(3-2*k); col=low*(1-k)+hi*k; field(W,Hh,H,t>0,[rim,mat('#ffffff',.26,coat=1,vcol=True,sss=.04)],col,(t[:-1,:-1]>rimw).astype(int))
    if skirt: t2=t; field(W,Hh,np.where(t2>0,.05*np.sqrt(np.clip(1-(1-np.clip(t2/.06,0,1))**2,0,1)),0),t2>0,[mat(skirt,.4,.3)],loc=(0,.03,-.085))
cream=lambda:'#fffaf0'; navy=lambda:mat('#233a8f',.35,coat=.7); brass=lambda:mat('#ffb52e',.22,.75,coat=.5)
def btn(w,h,c,c2,r=.24,sk='#8a4d12'): return lambda: plate(w,h-.09,r,brass(),c2,.06,lo=c,skirt=sk,dome=.12)
def pill(w,h): return lambda: plate(w,h,h/2,navy(),'#fffaf0',.045,lo='#f3dfbd')
def nav():
    shape2d(navy(),rr(4.4,1.5,.10),.10,.05,(0,0,-.42)); box(brass(),(0,-.10,.33),(4.4,.10,.075),.03)
def tab(): shape2d(mat('#3f6bff',.32,coat=.9),rr(1.02,1.3,.2),.06,.06,(0,0,-.10))
def logo():
    # Popati: chunky letters, a paw instead of the o, a spark above the i
    from PIL import ImageFont
    W,Hh,res=3.9,1.75,300; nx,ny=int(W*res),int(Hh*res); S=2; f=ImageFont.truetype('titan.ttf',int(1.04*res*S)); word='Popat\u0131'; tilt=(-7,0,5,-4,4,7); jump=(.02,-.05,.03,-.02,.05,.0); wd=[f.getlength(c)*.965 for c in word]; px=W/2*res*S-sum(wd)/2; L=Image.new('L',(nx*S,ny*S),0); paw=None; dot=None; base=(Hh/2+.30)*res*S
    for c,wi,a,j in zip(word,wd,tilt,jump):
        cx=px+wi/2; arch=-.10*(((cx/(res*S))-W/2)/(W/2))**2; y=base-(j+arch)*res*S
        if c=='o': paw=((cx/(res*S))-W/2,Hh/2-(y/(res*S))+.292)
        else: t=Image.new('L',L.size,0); ImageDraw.Draw(t).text((cx,y),c,font=f,fill=255,anchor='ms'); t=t.rotate(a,Image.BICUBIC,center=(cx,y-.27*res*S)); L.paste(255,(0,0),t)
        if c=='\u0131': dot=((cx/(res*S))-W/2+.06,Hh/2-(y/(res*S))+.79)
        px+=wi
    X,Z=np.meshgrid(np.linspace(-W/2,W/2,nx),np.linspace(Hh/2,-Hh/2,ny)); A=np.array(L.resize((nx,ny),Image.LANCZOS))>127; O=np.hypot(X-paw[0],Z-paw[1])<.312; ang=np.arctan2(Z-dot[1],X-dot[0]); D=np.hypot(X-dot[0],Z-dot[1])<.185*(1-.30*np.abs(np.cos(2.5*(ang-math.pi/2)))**1.0*0-.34*(1-np.abs(np.cos(2.5*(ang-math.pi/2)))))
    def lift(m,grow,r,base,mt,colf=None,loc=(0,0,0)):
        d=np.where(m,edt(m),-edt(~m))/res+grow; k=np.clip(d/r,0,1); hh=r*np.sqrt(1-(1-k)**2); hh=gaussian_filter(hh,4)*.5+gaussian_filter(hh,9)*.5 if r>.09 else hh; field(W,Hh,np.where(d>0,base+hh,0),d>0,[mt],colf,loc=loc)
    al=A|O|D; lift(al,.13,.07,.0,mat('#161d57',.35,coat=.8),loc=(0,.02,-.075)); lift(al,.12,.07,.05,mat('#2b45c4',.3,coat=1))
    g=lambda hi,lo,z0,z1: (lambda k: np.array(lin(lo))*(1-k)+np.array(lin(hi))*k)(np.clip((Z-z0)/(z1-z0),0,1)[...,None])
    for m,hi,lo,sd,z0,z1 in ((A,'#ffe85c','#ff9a14','#b3261f',-.38,.48),(O,'#ff8fc0','#f0387f','#8a1650',paw[1]-.31,paw[1]+.31),(D,'#ffffff','#ffe9b0','#b3261f',dot[1]-.2,dot[1]+.2)):
        lift(m,.028,.05,.13,mat(sd,.4,coat=.6),loc=(0,0,-.055)); lift(m,.010,.095,.17,mat('#ffffff',.2,coat=1,vcol=True,sss=.03),g(hi,lo,z0,z1))
    w=mat('#fff6e8',.35,coat=.8,sss=.1); sphere(w,(paw[0],-.30,paw[1]-.08),(.128,.05,.097))
    for x,z in ((-.167,.047),(-.062,.144),(.062,.144),(.167,.047)): sphere(w,(paw[0]+x,-.30,paw[1]+z),(.048,.045,.061),(0,math.radians(x*90),0))
def sign(word='İstanbul'):
    b=mat('#1650b8',.25,coat=1); w=mat('#fbf7ec',.22,coat=1); t=mat('#19a7a3',.25,coat=1); r=mat('#e23a2e',.3,coat=1)
    def cart(w0,h0,k): return [(x,z) for x,z in [(-w0+k,-h0),(w0-k,-h0),(w0-k*.72,-h0+k*.62),(w0,0),(w0-k*.72,h0-k*.62),(w0-k,h0),(-w0+k,h0),(-w0+k*.72,h0-k*.62),(-w0,0),(-w0+k*.72,-h0+k*.62)]]
    shape2d(b,cart(1.46,.46,.36),.10,.05); shape2d(t,cart(1.38,.40,.33),.08,.03,(0,-.05,0)); shape2d(w,cart(1.33,.36,.31),.08,.03,(0,-.08,0)); word and text(word,b,.60,.05,.018,'berk.ttf',(0,-.20,-.01))
    for s in (-1,1):
        for a in (-24,0,24): sphere(r,(s*1.10+math.sin(math.radians(a))*.075,-.20,.02+math.cos(math.radians(a))*.06-.03),(.045,.03,.10),(0,math.radians(a),0))
        tube(mat('#1d8f5a',.4,coat=.6),[(s*1.10,-.19,-.03),(s*1.10,-.19,-.20)],.016); 
P={'btn_green':(3.44,1.02,btn(3.3,.88,'#17a02f','#7ceb55',.28)),'btn_small':(1.5,.74,btn(1.4,.58,'#f0660c','#ffc04a',.19)),'pill':(1.3,.5,pill(1.16,.38)),'round':(.72,.80,lambda:plate(.60,.60,.30,brass(),'#5a8cff',.05,lo='#2447d6',skirt='#7a4210')),'tile':(.86,.92,lambda:plate(.74,.72,.2,navy(),'#fffaf0',.045,lo='#f3dfbd',skirt='#142058')),'plus':(.34,.34,lambda:(plate(.28,.28,.14,mat('#ffffff',.3),'#62e05a',.03,lo='#1fa233'),box(mat('#ffffff',.4),(0,-.2,0),(.15,.05,.05),.015),box(mat('#ffffff',.4),(0,-.2,0),(.05,.05,.15),.015))),'badge':(.34,.34,lambda:plate(.28,.28,.14,mat('#ffffff',.3),'#ff5a5a',.03,lo='#e01228')),'nav':(4.2,1.0,nav),'tab':(1.2,1.1,tab),'logo':(3.9,1.75,logo),'sign_en':(3.2,1.25,lambda:sign('Istanbul')),'sign_x':(3.2,1.25,lambda:sign('')),'btn_blue':(1.5,.74,btn(1.4,.58,'#2447d6','#5a8cff',.19)),'btn_gray':(1.5,.74,btn(1.4,.58,'#8a93b5','#c6cde2',.19,'#4a5170')),'btn_go':(1.5,.74,btn(1.4,.58,'#17a02f','#7ceb55',.19)),'panel':(2.4,2.4,lambda:plate(2.3,2.3,.34,navy(),'#fffaf0',.07,lo='#fbeed6',skirt='#142058',dome=.0)),'well':(1.0,1.0,lambda:plate(.9,.9,.17,mat('#d9bf92',.6),'#f8e9cc',.025,lo='#f3e0bd',depth=.02,dome=0)),'close':(.52,.56,lambda:(plate(.44,.44,.22,mat('#ffffff',.3),'#ff6a5a',.035,lo='#d81f2f',skirt='#7c1420'),[box(mat('#ffffff',.4),(0,-.22,0),(.24,.05,.065),.02,(0,math.radians(a),0)) for a in (45,-45)])),'sign':(3.2,1.25,sign),'hud':(3.1,.92,lambda:plate(2.96,.72,.2,brass(),'#4a78f2',.05,lo='#223fae',skirt='#7a4210')),'inset':(1.0,.62,lambda:plate(.9,.5,.14,mat('#1b2c70',.4,coat=.5),'#fffaf0',.03,lo='#f3dfbd',depth=.03)),'boost':(.92,.98,lambda:plate(.80,.78,.22,brass(),'#5a8cff',.055,lo='#2447d6',skirt='#7a4210')),'ribbon':(2.4,.5,lambda:plate(2.3,.40,.2,brass(),'#ff5a44',.035,lo='#c41f1f'))}
def lights():
    world('#e6edff','#9c93c4',.8); area((-3,-6,7),(0,0,0),520,3.5,'#fff8ea'); area((4,-5,2),(0,0,0),110,4,'#ffe6d0'); area((0,-3,6),(0,0,0),160,5,'#ffffff')
if __name__=='__main__':
    for k in sys.argv[1:] or [*P,*[f's{i}' for i in range(7)]]:
        if k[0]=='s' and k[1:].isdigit(): reset(224,224,40).view_settings.exposure=.2; lights(); shellmesh(int(k[1:])); camera((0,-12,0),(0,0,0),ortho=2.12)
        else: w,h,f=P[k]; reset(int(w*300),int(h*300),28).view_settings.exposure=.25; lights(); f(); camera((0,-12,0),(0,0,0),ortho=max(w,h))
        render(f'u_{k}.png')
