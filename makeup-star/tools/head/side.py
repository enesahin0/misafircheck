# side.py name yaw : render the front photo's surface from the side, mark what the front never saw
import sys; sys.path.insert(0,'f3'); from base import *
n,yaw=sys.argv[1],float(sys.argv[2]); im,Z,fg,C=front(n); H,W=Z.shape; fg=nd.binary_erosion(fg,iterations=3); Pg=unproj(Z); P=Pg.reshape(-1,3); T=gridmesh(Z,fg,.03); M=cam(yaw,0,C); S=proj(xf(M,P),W,H)
Zs=cv2.GaussianBlur(np.where(fg,Z,np.median(Z[fg])),(0,0),2.5); G=unproj(Zs); N=np.cross(np.gradient(G,axis=1),np.gradient(G,axis=0)); N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-12; V=-G/np.linalg.norm(G,axis=-1,keepdims=True); q=np.abs((N*V).sum(-1)).astype(np.float32); q*=np.clip(nd.distance_transform_edt(fg)/8,0,1)
i,b,z=rast(S,T,W,H); att=np.c_[im.reshape(-1,3).astype(np.float32),q.reshape(-1,1)]; r=interp(att,T,i,b); c,q2=r[...,:3],r[...,3]
A=np.load(f'out/{n}_lm.npy'); yy,xx=np.mgrid[0:H,0:W]; near=np.clip(1.5-np.hypot((xx-A[4,0])/(W*.13),(yy-A[4,1]+W*.05)/(W*.17)),0,1).astype(np.float32); near=interp(near.reshape(-1,1),T,i,b)[...,0]; good=(i>=0)&(q2>.45-.19*near); good=nd.binary_opening(good,iterations=3); lb,k=nd.label(good); sz=nd.sum(good,lb,range(1,k+1)); good=np.isin(lb,[j+1 for j in range(k) if sz[j]>14000]); good=nd.binary_opening(good,iterations=9)|(good&(near>.05))
X=np.arange(W)[None]; far=np.zeros((H,W),bool); chin=int(np.load(f'out/{n}_lm.npy')[152,1]); s=1 if yaw<0 else -1
pass
for y in range(H):              # open backdrop in front of the profile
    x=np.where(good[y])[0]
    if y<chin+30:
        if len(x): far[y]=(X[0]>x.max()+7) if s>0 else (X[0]<x.min()-7)
        else: far[y]=(X[0]>W*.62) if s>0 else (X[0]<W*.38)
mask=~good&~far; mask=nd.binary_dilation(mask,iterations=3)&~far; bg=backdrop(im,W,H); f=np.clip(cv2.GaussianBlur(good.astype(np.float32),(0,0),1.2)*2-1,0,1)[...,None]
# rough guess under the mask, so the painter starts from sensible tones
raw=(i>=0)&(q2>.12); w=raw.astype(np.float32); g=np.where(raw[...,None],c,bg); out=np.where(good[...,None],c,g); out=c*f+(1-f)*out; out[far]=bg[far]
tag=f'{n}_{"L" if yaw<0 else "R"}{abs(int(yaw))}'; cv2.imwrite(f'out/{tag}_src.png',np.clip(out,0,255).astype(np.uint8)); cv2.imwrite(f'out/{tag}_m.png',mask.astype(np.uint8)*255); np.savez_compressed(f'out/{tag}_v.npz',M=M,z=np.where(good,z,0).astype(np.float32),q=q2); v=out.copy(); v[mask]=v[mask]*.6+np.array([90,0,90]); cv2.imwrite(f'{tag}_ck.jpg',v)
