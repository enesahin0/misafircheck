from kit import *
from ui import field,shellmesh,brass
from icons import rr
import sys
def board(cols,lay,W=3.62,Hh=5.1):
    """crate with glazed troughs; units: 100 css px"""
    s=reset(int(W*300),int(Hh*300),int(sys.argv[2]) if len(sys.argv)>2 else 40); s.view_settings.exposure=.12
    wd=mat('#c98446',.5,coat=.35,bump=('wood',1.5,.22)); w,h=W-.14,Hh-.2; box(mat('#24357f',.75,coat=.1),(0,.10,.02),(w-.2,.10,h-.2),.05)
    for x in (-1,1): box(wd,(x*(w/2-.11),-.06,.02),(.22,.34,h),.055)
    for z in (-1,1): box(wd,(0,-.08,.02+z*(h/2-.11)),(w,.34,.22),.055)
    for x in (-1,1):
        for z in (-1,1):
            shape2d(brass(),rr(.40,.40,.09),.03,.035,(x*(w/2-.17),-.27,.02+z*(h/2-.17))); sphere(brass(),(x*(w/2-.17),-.335,.02+z*(h/2-.17)),(.055,.035,.055))
    tw,th=.68,2.16; res=170; X,Z=np.meshgrid(np.linspace(-tw/2-.03,tw/2+.03,int((tw+.06)*res)),np.linspace(th/2+.03,-th/2-.03,int((th+.06)*res))); r=.30; qx=np.abs(X)-tw/2+r; qz=np.abs(Z)-th/2+r; t=-(np.minimum(np.maximum(qx,qz),0)+np.hypot(np.maximum(qx,0),np.maximum(qz,0))-r)
    rw=.075; q=np.clip(t/rw,0,1); H=np.where(t<rw,.14*np.sqrt(np.clip(1-(2*q-1)**2,0,1))+.02,.02); mi=(t[:-1,:-1]>rw).astype(int); rim=mat('#5f8cff',.25,coat=1); hole=mat('#0f1a4d',.6,coat=.2)
    for n,(cx,cz,st) in enumerate(lay):
        field(tw+.06,th+.06,H,t>0,[rim,hole],None,mi,(cx,.02,cz))
        for k,c in enumerate(st): shellmesh(c,None,(cx,-.20,cz-th/2+.345+k*.49),.256)
    world('#e6edff','#8a84bd',.75); area((-3,-6,7),(0,0,0),620,2.6,'#fff6e6'); area((4,-5,1),(0,0,0),110,4,'#ffe0c8'); area((0,-4,6),(0,0,0),120,5); camera((0,-14,0),(0,0,0),ortho=max(W,Hh)); render(sys.argv[1])
def trough(name,tw=.68,th=2.28,W=.80,Hh=2.40):
    """one empty slot"""
    s=reset(int(W*300),int(Hh*300),40); s.view_settings.exposure=.12; res=200; X,Z=np.meshgrid(np.linspace(-W/2,W/2,int(W*res)),np.linspace(Hh/2,-Hh/2,int(Hh*res))); r=.30; qx=np.abs(X)-tw/2+r; qz=np.abs(Z)-th/2+r; t=-(np.minimum(np.maximum(qx,qz),0)+np.hypot(np.maximum(qx,0),np.maximum(qz,0))-r)
    rw=.075; q=np.clip(t/rw,0,1); H=np.where(t<rw,.14*np.sqrt(np.clip(1-(2*q-1)**2,0,1))+.02,.02); field(W,Hh,H,t>0,[mat('#5f8cff',.25,coat=1),mat('#0f1a4d',.6,coat=.2)],None,(t[:-1,:-1]>rw).astype(int)); light(max(W,Hh)); render(name)
def light(o): world('#e6edff','#8a84bd',.75); area((-3,-6,7),(0,0,0),620,2.6,'#fff6e6'); area((4,-5,1),(0,0,0),110,4,'#ffe0c8'); area((0,-4,6),(0,0,0),120,5); camera((0,-14,0),(0,0,0),ortho=o)
if __name__=='__main__':
    if sys.argv[1]=='trough': trough('p_trough.png')
    elif sys.argv[1]=='frame':
        sys.argv[1:]=['p_frame.png','40']; _r=render; render=lambda p:None; W=2.4; board(4,[],W,W); light(W); _r('p_frame.png')
    else: xs=[-1.14,-.38,.38,1.14]; board(4,[(xs[0],1.18,[0,1,0,4]),(xs[1],1.18,[3,3,5]),(xs[2],1.18,[1,1,1]),(xs[3],1.18,[6,4,3,0]),(xs[0],-1.14,[5,2,6]),(xs[1],-1.14,[2,5,4,2]),(xs[2],-1.14,[]),(xs[3],-1.14,[4,6,2,6])],Hh=5.1)
