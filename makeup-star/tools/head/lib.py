import numpy as np,cv2,ctypes,os,scipy.ndimage as nd
L=ctypes.CDLL(os.path.dirname(os.path.abspath(__file__))+'/rast.so'); fp=np.ctypeslib.ndpointer(np.float32,flags='C'); ip=np.ctypeslib.ndpointer(np.int32,flags='C'); ci,cf=ctypes.c_int,ctypes.c_float
L.rast.argtypes=[fp,ip,ci,ci,ci,ip,fp,fp]; L.fuse.argtypes=[fp,fp,ci,ci,ci,fp,cf,fp,cf,fp,fp,ci,ci,cf]
D=4.5                         # camera distance in image widths; plane Z=D is one image width wide
def cam(yaw,pit,C):           # world(=front camera) -> camera orbiting around C
    a,b=np.radians([yaw,pit]); Ry=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); Rx=np.array([[1,0,0],[0,np.cos(b),-np.sin(b)],[0,np.sin(b),np.cos(b)]]); R=Rx@Ry; return np.c_[R,C-R@C].astype(np.float32)
def xf(P,V): return (V@P[:,:3].T+P[:,3]).astype(np.float32)
def proj(V,W,H): return np.stack([(V[:,0]/V[:,2]*D+.5)*W,V[:,1]/V[:,2]*D*W+H/2,V[:,2]],-1).astype(np.float32)
def unproj(Z): H,W=Z.shape; x=((np.arange(W)+.5)/W-.5)[None]*Z/D; y=((np.arange(H)+.5)-H/2)[:,None]/W*Z/D; return np.dstack([x,y,Z]).astype(np.float32)
def rast(S,T,W,H):
    i=np.empty((H,W),np.int32); b=np.zeros((H,W,2),np.float32); z=np.empty((H,W),np.float32); L.rast(np.ascontiguousarray(S,np.float32),np.ascontiguousarray(T,np.int32),len(T),W,H,i,b,z); return i,b,z
def interp(A,T,i,b): t=T[np.maximum(i,0)]; w=np.dstack([1-b.sum(-1),b])[...,None]; r=(A[t]*w).sum(2); r[i<0]=0; return r
def gridmesh(Z,ok,jump):      # triangles over a depth map, cut at depth steps
    H,W=Z.shape; I=np.arange(H*W).reshape(H,W); q=[I[:-1,:-1],I[:-1,1:],I[1:,:-1],I[1:,1:]]; z=Z.ravel(); o=ok.ravel(); T=np.r_[np.stack([q[0],q[1],q[2]],-1).reshape(-1,3),np.stack([q[1],q[3],q[2]],-1).reshape(-1,3)]; zt=z[T]; return T[o[T].all(1)&(zt.max(1)-zt.min(1)<jump)].astype(np.int32)
def normals(V,T): n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); N=np.zeros_like(V); [np.add.at(N,T[:,i],n) for i in range(3)]; return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-12)
def sample(im,x,y,o=1): return np.dstack([nd.map_coordinates(im[...,c],[y-.5,x-.5],order=o,mode='nearest') for c in range(im.shape[2])]) if im.ndim==3 else nd.map_coordinates(im,[y-.5,x-.5],order=o,mode='nearest')
