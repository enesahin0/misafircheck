# mina: mend the two side pictures: even out the cheek's light, neck taken from the good side, both repainted lightly
import cv2,json,numpy as np,scipy.ndimage as nd
def lower(im,x0,x1,y0,y1,dy,sc,flip):   # the ear as painted sits too high: set it down where the front photograph has it
    W,H=832,1248; X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32)); cx,cy=(x0+x1)/2,(y0+y1)/2; mv=cv2.remap(im,(X-cx)/sc+cx,(Y-dy-cy)/sc+cy,cv2.INTER_CUBIC)
    sk=(im[...,2]-im[...,0]>30)&(im[...,2]>70); b=np.zeros((H,W),bool); b[y0:y1,x0:x1]=1; e=nd.binary_fill_holes(nd.binary_closing(sk&b,iterations=3)); e=nd.binary_opening(e,iterations=3); lb,k=nd.label(e); e=lb==1+int(np.argmax(nd.sum(e,lb,range(1,k+1)))); em=cv2.remap(e.astype(np.float32),(X-cx)/sc+cx,(Y-dy-cy)/sc+cy,cv2.INTER_LINEAR)
    base=im.copy(); hole=nd.binary_dilation(e,iterations=6)&(Y<y0+130); up=cv2.remap(im,X+(-1 if flip else 1)*-0.,Y-150,cv2.INTER_LINEAR); hw=cv2.GaussianBlur(hole.astype(np.float32),(0,0),4)[...,None]; base=base*(1-hw)+up*hw
    a=cv2.GaussianBlur(nd.binary_erosion(em>.5,iterations=2).astype(np.float32),(0,0),2)[...,None]; return base*(1-a)+mv*a, nd.binary_dilation(hole|(em>.3)|e,iterations=9)
W,H=832,1248; L=cv2.imread('out/mina_L42.png').astype(np.float32); R=cv2.imread('out/mina_R42.png').astype(np.float32)
L,eL=lower(L,160,272,484,686,55,1.07,0); R,eR=lower(R,596,692,476,690,55,1.07,1)
def face(k):
    m=cv2.resize(cv2.imread(f'out/mina_{k}_m.png',0),(W,H),interpolation=cv2.INTER_NEAREST)<128; y=np.arange(H)[:,None]; m&=(y<1022); lb,_=nd.label(nd.binary_opening(m,iterations=4)); c=(500,480) if k=='L42' else (330,480); f=lb==lb[c[1],c[0]]; return nd.binary_fill_holes(f)
X,Y=np.meshgrid(np.arange(W),np.arange(H)); bl=lambda x,s: cv2.GaussianBlur(x.astype(np.float32),(0,0),s)
f=face('L42'); lum=np.log(L.mean(2)+4); ins=nd.binary_erosion(f,iterations=10); far=nd.distance_transform_edt(~f)
hz=(Y>470)&(X<560)&(Y<1015)
A=bl(lum*ins,14)/(bl(ins,14)+1e-4); hair=lum<np.log(95); P=(~f)&(far>10)&(far<60)&~hair; lc=np.log(L+4); A3=np.stack([bl(lc[...,i]*ins,14)/(bl(ins,14)+1e-4) for i in range(3)],-1); B3=np.stack([bl(lc[...,i]*P,14)/(bl(P,14)+1e-4) for i in range(3)],-1); B=B3.mean(-1)
edge=(far>0)&(far<2)&hz&(bl(P,14)>.03)&(bl(ins,14)>.03); h=np.clip(A3-B3,0,.8)*edge[...,None]; print('step',np.median(h[edge],0).round(3),edge.sum())
_,ix=nd.distance_transform_edt(~edge,return_indices=True); hh=np.stack([bl(h[...,i][ix[0],ix[1]],18) for i in range(3)],-1); d=nd.distance_transform_edt(~edge); jl=np.interp(np.arange(W),[0,190,230,310,390,460,500,832],[600,690,780,890,975,1010,1040,1040]); under=1/(1+np.exp((Y-jl)/9)); g=np.clip(1-d/190,0,1); g=g*g*(3-2*g); soft=np.clip(far/16,0,1); out=L*np.exp(hh*(g*soft*under*(X<560)*(~f))[...,None])
seam=(np.abs(nd.distance_transform_edt(f)-far)<16)&hz; b=np.stack([bl(out[...,i],9) for i in range(3)],-1); s=bl(seam,6)[...,None]; out=out*(1-s)+b*s
m0=eL; cv2.imwrite('out/mina_L42c_src.png',np.clip(out,0,255).astype(np.uint8)); m=((far>0)&(X>262-0*Y)&(Y>560)&(X<520)&(Y<1060)&(d<230))|seam|((Y>990)&(X>262)&(X<660))|eL; cv2.imwrite('out/mina_L42c_m.png',np.clip(bl(m,5)*255,0,255).astype(np.uint8))
f=face('R42'); mL=out[:,::-1]; line=np.interp(np.arange(W),[0,330,370,440,520,600,640,832],[1040,1040,1016,985,900,800,700,640]); low=(Y>line)&~f; low=nd.binary_opening(low,iterations=2); a=bl(low,5)[...,None]
sk=((mL[...,2]-mL[...,0])>38); k=1-bl(sk,5)[...,None]*np.array([.24,.22,.18]); o2=R*(1-a)+mL*k*a; o2=np.where(f[...,None],R,o2)
cv2.imwrite('out/mina_R42c_src.png',np.clip(o2,0,255).astype(np.uint8)); cv2.imwrite('out/mina_R42c_m.png',np.clip(bl((nd.binary_dilation(low,iterations=10)|eR),4)*255,0,255).astype(np.uint8))
J={j['n']:j for j in json.load(open('jobs/3_side.json'))}; o=[]
for k,s in (('L42',.62),('R42',.62)): j=dict(J['mina_'+k]); j.update(n=f'mina_{k}c',img=f'out/mina_{k}c_src.png',mask=f'out/mina_{k}c_m.png',k=s,s=77,steps=6); o.append(j)
json.dump(o,open('f3/2_a.json','w'))
v=[cv2.imread(f'out/mina_{k}c_{t}.png') for k in ('L42','R42') for t in ('src','m')]; cv2.imwrite('ab.png',cv2.resize(np.hstack(v),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
