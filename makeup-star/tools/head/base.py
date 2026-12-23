from lib import *
def curve(x): a=.17; q=np.minimum(x,a); return 2.2*q+4*q*q+np.maximum(x-a,0)*3.2
def front(n):                    # -> image, Z, fg mask, pivot
    im=cv2.imread(f'out/{n}_c.png'); H,W=im.shape[:2]; f=np.load(f'out/{n}_c.npz')['d']; A=np.load(f'out/{n}_lm.npy'); fg=(f<np.median(f[f<1])*2.2).astype(np.float32); d=cv2.resize(np.where(fg>0,f,0),(W,H))/np.maximum(cv2.resize(fg,(W,H)),1e-3); fg=cv2.resize(fg,(W,H))>.5
    dn=np.percentile(d[(np.abs(np.arange(W)-A[1,0])<9)&(np.abs(np.arange(H)-A[1,1])<9)[:,None]] if 0 else d[int(A[1,1])-9:int(A[1,1])+9,int(A[1,0])-9:int(A[1,0])+9],20); z=curve(d-dn); e=curve(np.median([d[int(A[i,1]),int(A[i,0])] for i in (33,263)])-dn); Z=np.where(fg,D+z-e,D+1.55).astype(np.float32); ear=curve(np.median([np.median(d[int(A[i,1])-4:int(A[i,1])+4,int(A[i,0])-4:int(A[i,0])+4]) for i in (234,454)])-dn)-e
    c=np.array([(A[168,0]/W-.5),0,D+ear+.04]); print(n,'nose',round(-e,3),'ear',round(float(ear),3)); return im,Z,fg,c
def backdrop(im,W,H):            # smooth studio backdrop, from the photo's own borders
    a=im.astype(np.float32); h,w=a.shape[:2]; l,r=[np.median(a[int(h*.12):int(h*.6),s],(0,1)) for s in (slice(4,30),slice(-30,-4))]; t,b=[np.median(np.r_[a[int(h*y):int(h*(y+.08)),4:30],a[int(h*y):int(h*(y+.08)),-30:-4]],(0,1)) for y in (.10,.52)]
    x=np.linspace(0,1,W)[None,:,None]; y=np.linspace(0,1,H)[:,None,None]; g=(l*(1-x)+r*x)+(b-t)*(np.clip(y,0,.75)-.35)*1.6; return np.clip(g+cv2.GaussianBlur(np.random.default_rng(5).normal(0,1,(H,W)).astype(np.float32),(0,0),.8)[...,None]*2.5,0,255).astype(np.float32)
