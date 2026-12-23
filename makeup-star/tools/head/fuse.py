# fuse.py name view... : depth of every painted side view, pulled onto the front surface, then one closed skin
import sys; sys.path.insert(0,'f3'); from base import *
from skimage.measure import marching_cubes
import fast_simplification as fs
n,views=sys.argv[1],sys.argv[2:]; im,Z,fg,C=front(n); H,W=Z.shape
def qual(Z,ok):
    G=unproj(cv2.GaussianBlur(np.where(ok,Z,np.median(Z[ok])),(0,0),2.)); N=np.cross(np.gradient(G,axis=1),np.gradient(G,axis=0)); N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-12; V=-G/np.linalg.norm(G,axis=-1,keepdims=True); e=np.clip((nd.distance_transform_edt(ok)-2)/7,0,1); return (np.abs((N*V).sum(-1))*e).astype(np.float32)
vs=.0062; o=np.array([-.74,-.76,D-.32],np.float32); dims=np.ceil(np.array([1.48,1.54,1.34])/vs).astype(int); nx,ny,nz=[int(v) for v in dims]; T=np.zeros(nx*ny*nz,np.float32); Wt=np.zeros_like(T); T[:]=1
I=np.eye(4)[:3].astype(np.float32); q=qual(Z,fg); wq=lambda q,ok,a,g: np.where(~nd.binary_dilation(ok,iterations=2),-1,np.where(q>a,np.clip((q-a)/.35,0,1)**1.5*g+.02,0)).astype(np.float32); w=wq(q,fg,.18,1.6); L.fuse(T,Wt,nx,ny,nz,o,vs,I.ravel().copy(),D,Z,w,W,H,.030)
cams=[I]; info={}
for v in views:
    M=np.load(f'out/{n}_{v}_v.npz')['M']; zr=np.load(f'out/{n}_{v}_v.npz')['z']; f=np.load(f'out/{n}_{v}.npz')['d']; ok=(f<np.median(f[f<1])*2.2); f0=np.where(ok,f,0).astype(np.float32); m=cv2.resize(ok.astype(np.float32),(W,H)); d=cv2.resize(f0,(W,H))/np.maximum(m,1e-3); ok=m>.6
    b=nd.binary_erosion((zr>0)&ok,iterations=6); yy=np.arange(H)[:,None]; x=d[b]; y=zr[b]; A=np.stack([x**2,x,np.ones_like(x)],-1); wt=np.ones(len(x))
    for _ in range(6): co=np.linalg.lstsq(A*wt[:,None],y*wt,rcond=None)[0]; r=y-A@co; wt=1/(1+(r/.012)**2)
    a=co[0]*d**2+co[1]*d+co[2]; dmax=np.percentile(x,99.5); lin=co[0]*dmax**2+co[1]*dmax+co[2]+(2*co[0]*dmax+co[1])*(d-dmax); a=np.where(d>dmax,lin,a) if co[0]!=0 else a
    # the leftover disagreement is smooth: spread it from where both surfaces are known
    res=np.where(b,np.clip(zr-a,-.12,.12),0).astype(np.float32); acc=np.zeros((H,W),np.float32); aw=np.zeros((H,W),np.float32)
    for s,k in ((8,1.),(25,.08),(70,.006),(160,.0008)): acc+=k*cv2.GaussianBlur(res,(0,0),s); aw+=k*cv2.GaussianBlur(b.astype(np.float32),(0,0),s)
    Zs=(a+acc/np.maximum(aw,1e-9)).astype(np.float32); print(v,'fit',co.round(3),'rms before',np.sqrt((res[b]**2).mean()).round(4),'overlap',b.mean().round(3))
    qs=qual(Zs,ok); ws=wq(qs,ok,.20,1.); Zs[~ok]=D+3; L.fuse(T,Wt,nx,ny,nz,o,vs,M.ravel().astype(np.float32).copy(),D,Zs,ws,W,H,.030); cams.append(M); info[v]=Zs
vol=T.reshape(nz,ny,nx); wv=Wt.reshape(nz,ny,nx); kz,jy,ix=np.ogrid[0:nz,0:ny,0:nx]; x_=o[0]+ix*vs-C[0]; y_=o[1]+jy*vs; z_=o[2]+kz*vs-D; A=np.load(f'out/{n}_lm.npy'); chin=(A[152,1]-H/2)/W; ey=(A[33,1]+A[263,1]-H)/2/W
e_=np.sqrt((x_/.43)**2+((y_-(ey-.06))/.50)**2+((z_-.17)/.42)**2)-1; b_=np.sqrt((x_/.23)**2+((z_-.27)/.24)**2)-1; sh_=np.sqrt((x_/.60)**2+(np.maximum(chin+.42-y_,0)/.34)**2+((z_-.26)/.34)**2)-1      # nobody saw the back: a plain skull, neck and shoulders stand in
prior=np.minimum(np.minimum(e_,np.where(y_>ey,b_,9)),sh_).astype(np.float32); vol=np.where(wv==0,np.clip(prior/.12,-1,1),vol); conf=nd.gaussian_filter(np.clip(wv/.35,0,1)*(np.abs(vol)<.98),1.2); conf=np.clip(conf*1.6,0,1); vol=conf*nd.gaussian_filter(vol,.7)+(1-conf)*nd.gaussian_filter(vol,3.2)   # seen: as measured; unseen: whatever no camera could look through, rounded off
vol[-2:]=1; vol[:2]=1; vol[:,:,:2]=1; vol[:,:,-2:]=1; vol[:,-2:]=1; V,F,_,_=marching_cubes(vol,0); V=V[:,::-1]*vs+o; print('raw',V.shape,F.shape)
# largest piece only
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
_,lb=connected_components(coo_matrix((np.ones(len(F)*2),(np.r_[F[:,0],F[:,1]],np.r_[F[:,1],F[:,2]])),shape=(len(V),)*2),directed=False); big=np.bincount(lb).argmax(); F=F[lb[F[:,0]]==big]
V=V.astype(np.float32); V,F=fs.simplify(V,F.astype(np.int32),target_count=min(110000,len(F)-1)); V=V.astype(np.float32); F=F.astype(np.int32); N=normals(V,F); s=np.sign((N*(V-(C+[0,0,.05]))).sum(1).mean()); F=F if s>0 else F[:,::-1].copy(); N*=s
np.savez_compressed(f'out/{n}_mesh.npz',V=V,F=F,N=N.astype(np.float32),C=C,cams=np.array(cams),Z=Z,**{'Z_'+k:v for k,v in info.items()}); print('mesh',V.shape,F.shape)
