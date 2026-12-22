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
    c,k=SH[i]; N=512; im=Image.new('L',(N,N),0); q=lambda p:((p[0]/2.2+.5)*N,(.5-p[1]/2.2)*N); ImageDraw.Draw(im).polygon([q((x*1.02,y*1.02)) for x,y in sym(k)],fill=255); A=np.array(im.filter(ImageFilter.GaussianBlur(4)),float)/255; B=np.array(im.filter(ImageFilter.GaussianBlur(9)),float)/255
    me=fromb(lambda b:bmesh.ops.create_uvsphere(b,u_segments=260,v_segments=200,radius=1)); n=len(me.vertices); co=np.empty(n*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
    p=3.4; r=(np.abs(co[:,0])**p+np.abs(co[:,1])**2.4+np.abs(co[:,2])**p)**(-1/p); co=co*r[:,None]; co[:,1]*=.62
    ix=np.clip(((co[:,0]/2.2+.5)*N).astype(int),0,N-1); iz=np.clip(((.5-co[:,2]/2.2)*N).astype(int),0,N-1); f=(co[:,1]<-.1); h=B[iz,ix]*f; co[:,1]-=h*.075; me.vertices.foreach_set('co',co.ravel()); me.update()
    base=np.array(lin(c)); col=np.ones((n,4)); t=A[iz,ix]*f; rim=np.clip(B[iz,ix]*2,0,1)*f*(1-t); body=base*(1-.38*rim[:,None]); col[:,:3]=body*(1-t[:,None])+np.array(lin('#fff9ee'))*t[:,None]; a=me.color_attributes.new('col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',col.ravel())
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
    from PIL import ImageFont
    W,Hh,res=3.7,2.2,260; nx,ny=int(W*res),int(Hh*res); F=ImageFont.truetype('lilita0.ttf',int(1.08*res)); L=[Image.new('L',(nx*2,ny*2),0) for _ in range(2)]
    for im,(s,z,x,ang) in zip(L,(('Sort',.50,-.10,3.5),('acular',-.44,.02,3.5))):
        f=ImageFont.truetype('lilita0.ttf',int(1.10*res*2)); d=ImageDraw.Draw(im); wd=[f.getlength(c)+res*.035*2 for c in s]; px=(W/2+x)*res*2-sum(wd)/2
        for c,wi in zip(s,wd): d.text((px,(Hh/2-z)*res*2),c,font=f,fill=255,anchor='lm',stroke_width=0); px+=wi
        im.paste(im.rotate(ang,Image.BICUBIC,center=(nx,ny)))
    A=[np.array(im.resize((nx,ny),Image.LANCZOS))>127 for im in L]; X,Z=np.meshgrid(np.linspace(-W/2,W/2,nx),np.linspace(Hh/2,-Hh/2,ny))
    def lift(m,grow,r,base,mt,colf=None,loc=(0,0,0)):
        d=np.where(m,edt(m),-edt(~m))/res+grow; k=np.clip(d/r,0,1); hh=r*np.sqrt(1-(1-k)**2); hh=gaussian_filter(hh,3.2)*.55+gaussian_filter(hh,7)*.45 if r>.09 else hh; field(W,Hh,np.where(d>0,base+hh,0),d>0,[mt],colf,loc=loc)
    al=A[0]|A[1]; lift(al,.135,.07,.0,mat('#16205c',.35,coat=.8),loc=(0,.02,-.07)); lift(al,.125,.07,.05,mat('#2f49c8',.3,coat=1))
    g=lambda hi,lo,z0,z1: (lambda k: np.array(lin(lo))*(1-k)+np.array(lin(hi))*k)(np.clip((Z-z0)/(z1-z0),0,1)[...,None])
    for m,hi,lo,sd,z0,z1 in ((A[0],'#ffffff','#cfe0ff','#7f1d8a',.1,.95),(A[1],'#ffe14a','#ff8a12','#a3201c',-.85,.1)):
        lift(m,.03,.05,.13,mat(sd,.4,coat=.6),loc=(0,0,-.05)); lift(m,.012,.095,.17,mat('#ffffff',.2,coat=1,vcol=True,sss=.03),g(hi,lo,z0,z1))
def sign():
    b=mat('#1650b8',.25,coat=1); w=mat('#fbf7ec',.22,coat=1); t=mat('#19a7a3',.25,coat=1); r=mat('#e23a2e',.3,coat=1)
    def cart(w0,h0,k): return [(x,z) for x,z in [(-w0+k,-h0),(w0-k,-h0),(w0-k*.72,-h0+k*.62),(w0,0),(w0-k*.72,h0-k*.62),(w0-k,h0),(-w0+k,h0),(-w0+k*.72,h0-k*.62),(-w0,0),(-w0+k*.72,-h0+k*.62)]]
    shape2d(b,cart(1.46,.46,.36),.10,.05); shape2d(t,cart(1.38,.40,.33),.08,.03,(0,-.05,0)); shape2d(w,cart(1.33,.36,.31),.08,.03,(0,-.08,0)); text('İstanbul',b,.60,.05,.018,'berk.ttf',(0,-.20,-.01))
    for s in (-1,1):
        for a in (-24,0,24): sphere(r,(s*1.10+math.sin(math.radians(a))*.075,-.20,.02+math.cos(math.radians(a))*.06-.03),(.045,.03,.10),(0,math.radians(a),0))
        tube(mat('#1d8f5a',.4,coat=.6),[(s*1.10,-.19,-.03),(s*1.10,-.19,-.20)],.016); 
P={'btn_green':(3.44,1.02,btn(3.3,.88,'#17a02f','#7ceb55',.28)),'btn_small':(1.5,.74,btn(1.4,.58,'#f0660c','#ffc04a',.19)),'pill':(1.3,.5,pill(1.16,.38)),'round':(.72,.80,lambda:plate(.60,.60,.30,brass(),'#5a8cff',.05,lo='#2447d6',skirt='#7a4210')),'tile':(.86,.92,lambda:plate(.74,.72,.2,navy(),'#fffaf0',.045,lo='#f3dfbd',skirt='#142058')),'plus':(.34,.34,lambda:(plate(.28,.28,.14,mat('#ffffff',.3),'#62e05a',.03,lo='#1fa233'),box(mat('#ffffff',.4),(0,-.2,0),(.15,.05,.05),.015),box(mat('#ffffff',.4),(0,-.2,0),(.05,.05,.15),.015))),'badge':(.34,.34,lambda:plate(.28,.28,.14,mat('#ffffff',.3),'#ff5a5a',.03,lo='#e01228')),'nav':(4.2,1.0,nav),'tab':(1.2,1.1,tab),'logo':(3.7,2.2,logo),'sign':(3.2,1.25,sign),'hud':(3.1,.92,lambda:plate(2.96,.72,.2,brass(),'#4a78f2',.05,lo='#223fae',skirt='#7a4210')),'inset':(1.0,.62,lambda:plate(.9,.5,.14,mat('#1b2c70',.4,coat=.5),'#fffaf0',.03,lo='#f3dfbd',depth=.03)),'boost':(.92,.98,lambda:plate(.80,.78,.22,brass(),'#5a8cff',.055,lo='#2447d6',skirt='#7a4210')),'ribbon':(2.4,.5,lambda:plate(2.3,.40,.2,brass(),'#ff5a44',.035,lo='#c41f1f'))}
def lights():
    world('#e6edff','#9c93c4',.8); area((-3,-6,7),(0,0,0),520,3.5,'#fff8ea'); area((4,-5,2),(0,0,0),110,4,'#ffe6d0'); area((0,-3,6),(0,0,0),160,5,'#ffffff')
if __name__=='__main__':
    for k in sys.argv[1:] or [*P,*[f's{i}' for i in range(7)]]:
        if k[0]=='s' and k[1:].isdigit(): reset(224,224,40).view_settings.exposure=.2; lights(); shellmesh(int(k[1:])); camera((0,-12,0),(0,0,0),ortho=2.12)
        else: w,h,f=P[k]; reset(int(w*300),int(h*300),28).view_settings.exposure=.25; lights(); f(); camera((0,-12,0),(0,0,0),ortho=max(w,h))
        render(f'u_{k}.png')
