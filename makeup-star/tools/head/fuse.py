# fuse.py name view... : one closed skin around the head. Seen from a point between the ears every part of it lies at one distance, so the whole head is a single
# height map: relief from whichever picture sees a spot best, an ordinary skull where none does, solved together so that nothing can crack
import sys; sys.path.insert(0,'f3'); from base import *
import fast_simplification as fs, json
n,views=sys.argv[1],sys.argv[2:]; im,Z,fg,C=front(n); H,W=Z.shape
def qual(Z,ok):
    G=unproj(cv2.GaussianBlur(np.where(ok,Z,np.median(Z[ok])),(0,0),2.)); N=np.cross(np.gradient(G,axis=1),np.gradient(G,axis=0)); N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-12; V=-G/np.linalg.norm(G,axis=-1,keepdims=True); e=np.clip((nd.distance_transform_edt(ok)-2)/7,0,1); return (np.abs((N*V).sum(-1))*e).astype(np.float32)
I=np.eye(4)[:3].astype(np.float32)
lm_=np.load(f'out/{n}_lm.npy'); lb_,k_=nd.label(fg); body=nd.binary_erosion(nd.binary_fill_holes(lb_==1+int(np.argmax(nd.sum(fg,lb_,range(1,k_+1))))),iterations=3); cx=float(lm_[168,0]); BY=4; nr=H//BY
def widen(Zs,ok,M,zr,v):         # depth guessed from the side flattens ears and hair; bring them out along the line of sight until, seen from the front, they reach the photograph's outline
    s=-1 if v[0]=='L' else 1; e=np.where(body,(np.arange(W)[None]-cx)*s,0).max(1); e=nd.gaussian_filter1d(nd.median_filter(e,25),5)[BY//2::BY][:nr]; R=M[:,:3]; t=M[:,3]
    zg=cv2.GaussianBlur((nd.binary_erosion(zr>0,iterations=2)).astype(np.float32),(0,0),2)>.5; X=np.arange(W)[None]; far=np.where(zg.any(1),np.where(zg,X,W).min(1) if s<0 else np.where(zg,X,-1).max(1),np.nan)
    i_=np.isfinite(far); far=np.interp(np.arange(H),np.where(i_)[0],far[i_]); lo,hi=int(lm_[10,1]),int(lm_[152,1]); far=nd.gaussian_filter1d(nd.median_filter(np.r_[far[:0],far],61),14)
    ramp=np.clip(((far[:,None]-X)*(1 if s<0 else -1)+5)/165.,0,1); ramp=ramp*ramp*(3-2*ramp); g=slice(1,None,3); okg=(ok&(Zs<D+.9))[g,g]; rp=ramp[g,g][okg]; Pd=(unproj(np.ones_like(Zs)*D)/D)[g,g][okg]; z0=Zs[g,g][okg]; a=np.zeros(nr); top=np.where(e>.72*e[int(lo/BY):int(hi/BY)].max())[0].min(); bot=int(min(H*.80,hi+H*.07)/BY)
    def ext(a):
        P=((Pd*z0[:,None]-t)@R); r=np.clip(((P[:,1]/P[:,2]*D*W+H/2)/BY).astype(int),0,nr-1); d=a[r]*rp; P=((Pd*(z0-d)[:,None]-t)@R); u=((P[:,0]/P[:,2]*D+.5)*W-cx)*s; r=np.clip(((P[:,1]/P[:,2]*D*W+H/2)/BY).astype(int),0,nr-1); m=np.zeros(nr); o_=np.argsort(u); m[r[o_]]=u[o_]; return nd.median_filter(m,5)
    m0=ext(a)
    for _ in range(40):
        k=(e-ext(a))/(W*.62); k[:top]=k[top]; k[bot:]=k[bot-1]; a=np.clip(nd.gaussian_filter1d(a+.7*k,9.),-.06,.5)
    m1=ext(a); print(v,'side reaches',np.abs(e-m0)[top:bot].mean().round(1),'->',np.abs(e-m1)[top:bot].mean().round(1),'px, moved',a[top:bot].min().round(3),a[top:bot].max().round(3)); P=((unproj(Zs).reshape(-1,3)-t)@R); r=np.clip((P[:,1]/P[:,2]*D*W+H/2)/BY-.5,0,nr-1); return (Zs-np.interp(r,np.arange(nr),a).reshape(H,W)*ramp).astype(np.float32),ramp
cams=[I]; info={}; keep=[]
for v in views:
    M=np.load(f'out/{n}_{v}_v.npz')['M']; zr=np.load(f'out/{n}_{v}_v.npz')['z']; f=np.load(f'out/{n}_{v}.npz')['d']; ok=(f<np.median(f[f<1])*2.2); f0=np.where(ok,f,0).astype(np.float32); m=cv2.resize(ok.astype(np.float32),(W,H)); d=cv2.resize(f0,(W,H))/np.maximum(m,1e-3); ok=m>.6
    b=nd.binary_erosion((zr>0)&ok,iterations=6); yy=np.arange(H)[:,None]; x=d[b]; y=zr[b]; A=np.stack([x**2,x,np.ones_like(x)],-1); wt=np.ones(len(x))
    for _ in range(6): co=np.linalg.lstsq(A*wt[:,None],y*wt,rcond=None)[0]; r=y-A@co; wt=1/(1+(r/.012)**2)
    a=co[0]*d**2+co[1]*d+co[2]; dmax=np.percentile(x,99.5); lin=co[0]*dmax**2+co[1]*dmax+co[2]+(2*co[0]*dmax+co[1])*(d-dmax); a=np.where(d>dmax,lin,a) if co[0]!=0 else a
    # the leftover disagreement is smooth: spread it from where both surfaces are known
    res=np.where(b,np.clip(zr-a,-.12,.12),0).astype(np.float32); acc=np.zeros((H,W),np.float32); aw=np.zeros((H,W),np.float32)
    for s,k in ((8,1.),(25,.08),(70,.006),(160,.0008)): acc+=k*cv2.GaussianBlur(res,(0,0),s); aw+=k*cv2.GaussianBlur(b.astype(np.float32),(0,0),s)
    Zs=(a+acc/np.maximum(aw,1e-9)).astype(np.float32); print(v,'fit',co.round(3),'rms before',np.sqrt((res[b]**2).mean()).round(4),'overlap',b.mean().round(3))
    Zs,ramp=widen(Zs,ok,M,zr,v); keep.append((M,Zs.copy(),ok.copy(),ramp))
    cams.append(M); info[v]=Zs

from scipy.sparse import coo_matrix,diags; from scipy.sparse.linalg import spsolve,cg
A=lm_; u_=.65/15.3; chin=(A[152,1]-H/2)/W; ey=(A[33,1]+A[263,1]-H)/2/W; O=np.array([C[0],ey+.02,D+.33],np.float32); YB=.70
# shoulders are no part of a ball: squeeze them to the width of the neck while solving, let them out again after
bodyo=nd.binary_opening(body,np.ones((3,3)),iterations=9); hwid=[np.where(bodyo,(np.arange(W)[None]-C[0]*0-cx)*s,0).max(1) for s in (-1,1)]; nk=slice(int(A[152,1]-H*.02),int(A[152,1]+H*.12)); GY=[]; NK=[]
for e_ in hwid: m_=np.argmin(np.where(e_[nk]>40,e_[nk],9e9))+nk.start; g_=np.where(np.arange(H)>m_,np.maximum(np.maximum.accumulate(np.where(np.arange(H)>=m_,e_,0))/e_[m_],1),1); g_=nd.gaussian_filter1d(g_,10); GY.append(g_); NK.append(e_[m_]/W*(D+.36)/D); print('neck half width cm',round(e_[m_]/W*(D+.36)/D/u_,1),'row',m_)
def sq(P,inv=False):
    row=np.clip(P[:,1]/P[:,2]*D*W+H/2,0,H-1) if not inv else np.clip(P[:,1]/(D+.30)*D*W+H/2,0,H-1); row=np.clip(P[:,1]/(D+.30)*D*W+H/2,0,H-1); X=P[:,0]-C[0]; g=np.where(X<0,np.interp(row,np.arange(H),GY[0]),np.interp(row,np.arange(H),GY[1])); Q=P.copy(); Q[:,0]=C[0]+(X*g if inv else X/g); return Q
def dirs(tw,th): t=((np.arange(tw)+.5)/tw*2-1)*np.pi; p=((np.arange(th)+.5)/th-.5)*np.pi; t,p=np.meshgrid(t,p); return np.dstack([np.cos(p)*np.sin(t),np.sin(p),-np.cos(p)*np.cos(t)]).astype(np.float32)
def shell(P,q,F_,tw,th):          # surface -> distance and quality seen from O
    d=sq(P)-O; r=np.linalg.norm(d,axis=1); t=(np.arctan2(d[:,0],-d[:,2])/np.pi+1)/2*tw; p=(np.arcsin(np.clip(d[:,1]/r,-1,1))/np.pi+.5)*th; tt=t[F_]; F_=F_[tt.max(1)-tt.min(1)<tw/4]; i,b,_=rast(np.stack([t,p,10-r],1).astype(np.float32),F_.astype(np.int32),tw,th); a=interp(np.c_[r,q].astype(np.float32),F_,i,b); return np.where(i>=0,a[...,0],np.nan),np.where(i>=0,a[...,1],0)
# ordinary anatomy, sized by the photograph's outline
ytop=(np.where(body.sum(1)>60)[0].min()-H/2)/W*(D+.25)/D; hw_=np.percentile(np.where(body[:int(A[152,1])],np.abs(np.arange(W)[None]-cx),0).max(1),90)/W*(D+.33)/D; bun=json.load(open('f3/bun.json')).get(n)
ZN=float(np.median(Z[int(A[152,1]+H*.03):int(A[152,1]+H*.07),int(cx)-30:int(cx)+30])); print('neck front',ZN-D)
def prior(tw,th):
    d=dirs(tw,th); ez=.33; yb=(A[2,1]-H/2)/W+1.5*u_; ry=(yb-ytop)/2; yc=ytop+ry; r=np.zeros((th,tw),np.float32)
    def ell(c,ax):
        c=np.array(c)-O; ax=np.array(ax); a=((d/ax)**2).sum(-1); b=((d*c)/ax**2).sum(-1); k=((c/ax)**2).sum()-1; q=b*b-a*k; return np.where(q>0,(b+np.sqrt(np.maximum(q,0)))/a,0)
    r=np.maximum(r,ell([C[0],yc,D+ez],[hw_,ry,10.2*u_])); z0=ZN+5.6*u_                       # skull
    c=np.array([C[0],0,z0])-O; ax=np.array([np.mean(NK)*.93,5.7*u_]); dd=d[...,[0,2]]/ax; cc=c[[0,2]]/ax; a=(dd**2).sum(-1); b=(dd*cc).sum(-1); rn=(b+np.sqrt(np.maximum(b*b-a*((cc**2).sum()-1),0)))/np.maximum(a,1e-6); r=np.where(d[...,1]>.15,np.maximum(r,np.minimum(rn,(YB+.02-O[1])/np.maximum(d[...,1],.05))),r)      # neck
    if bun: r=np.maximum(r,ell([C[0],ey+bun[0],D+ez+10.2*u_+bun[1]],[bun[2]]*3))
    return np.minimum(cv2.GaussianBlur(cv2.copyMakeBorder(r,60,60,0,0,cv2.BORDER_REPLICATE),(0,0),tw/42)[60:-60],(YB-O[1])/np.maximum(d[...,1],.05))
ov=np.zeros((H,W),np.uint8); cv2.fillPoly(ov,[A[[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109],:2].astype(np.int32)],1); inner=np.clip((nd.distance_transform_edt(ov)-14)/30,0,1).astype(np.float32); jw_=np.clip((np.arange(H)[:,None]-A[[61,291],1].mean())/50,0,1)*np.clip(1-(np.abs(np.arange(W)[None]-cx)-W*.21)/40,0,1); inner=np.maximum(inner,jw_*np.clip((nd.distance_transform_edt(ov)-3)/5,0,1)).astype(np.float32)
# depth guessed from one photograph runs soft across the jaw line: keep the chin at its own depth right up to its edge, and the neck at its own up to there
jy=int(A[[61,291],1].mean()); lowr=np.arange(H)[:,None]>jy; di=nd.distance_transform_edt(ov); do=nd.distance_transform_edt(1-ov); BI,BO=26,16; Zs_=cv2.GaussianBlur(Z,(0,0),4); gy_,gx_=np.gradient(Zs_); iy,ix=nd.distance_transform_edt(di<BI,return_distances=False,return_indices=True); yy,xx=np.mgrid[0:H,0:W]; ext=Z[iy,ix]+np.clip(gx_[iy,ix]*(xx-ix)+gy_[iy,ix]*(yy-iy),-.01,.05)+.02*((BI-di)/BI).clip(0,1)**2; t=np.clip((np.arange(H)[:,None]-jy)/60,0,1); Z0=Z.copy(); Z=np.where(lowr&(ov>0)&(di<BI),Z*(1-t)+ext*t,Z)
iy,ix=nd.distance_transform_edt(~((do>=BO)&fg),return_distances=False,return_indices=True); mid=np.clip(1-(np.abs(np.arange(W)[None]-cx)-W*.20)/50,0,1); Z=np.where(lowr&(ov==0)&(do<BO)&fg,Z*(1-t*mid)+Z0[iy,ix]*t*mid,Z).astype(np.float32); print('jaw step',np.median((Z[int(A[152,1])+8:int(A[152,1])+12]-Z[int(A[152,1])-8:int(A[152,1])-4])[:,int(cx)-40:int(cx)+40]).round(3))
FM=gridmesh(Z,nd.binary_erosion(fg,iterations=3),.05); FP=unproj(Z).reshape(-1,3); FQ=np.c_[qual(Z,fg).ravel(),inner.ravel()]; SM=[]
for M,Zs,ok,ramp in keep: SM.append((((unproj(Zs).reshape(-1,3)-M[:,3])@M[:,:3]).astype(np.float32),(qual(Zs,ok)*np.clip(ramp*2.5,0,1)*np.clip((chin*W+H/2+30-np.arange(H)[:,None])/60,0,1)).ravel(),gridmesh(Zs,nd.binary_erosion(ok,iterations=5)&(Zs<D+1),.05)))
def level(tw,th,x0):
    rf,qf=shell(FP,FQ[:,0],FM,tw,th); _,qi=shell(FP,FQ[:,1],FM,tw,th); src=[np.log(prior(tw,th))]; sc=[np.full((th,tw),.30,np.float32)]; src.append(np.log(np.nan_to_num(rf,nan=1))); sc.append(np.where(np.isfinite(rf),qf+qi*3,0)); 
    for P,q,T in SM: r,q=shell(P,q,T,tw,th); src.append(np.log(np.nan_to_num(r,nan=1))); sc.append(np.where(np.isfinite(r),q,0))
    sc=np.array(sc); src=np.array(src); lab=sc.argmax(0); pick=lambda a,l:np.take_along_axis(a,l[None],0)[0]; val=pick(src,lab); wd=np.where(lab==0,.004,np.where(lab==1,.004+1.*np.clip(qi,0,1)**2,.006))*(600/tw)**2; idx=np.arange(tw*th).reshape(th,tw); lim=.035*600/tw; es,gs=[],[]
    for ax in (0,1):
        nb=lambda a:np.roll(a,-1,1) if ax else a[1:]; cu=lambda a:a if ax else a[:-1]; l0,l1=cu(lab),nb(lab); ga=[nb(src[k])-cu(src[k]) for k in range(len(src))]; ok2=[(nb(sc[k])>0)&(cu(sc[k])>0) for k in range(len(src))]; g=np.zeros(l0.shape); c=np.zeros(l0.shape)
        for k in range(len(src)):
            for l in (l0,l1): m=(l==k)&ok2[k]; g+=np.where(m,ga[k],0); c+=m
        es.append(np.stack([cu(idx).ravel(),nb(idx).ravel()],1)); gs.append(np.clip(np.where(c>0,g/np.maximum(c,1),0),-lim,lim).ravel())
    e=np.concatenate(es); g=np.concatenate(gs); N_=tw*th; B=coo_matrix((np.r_[np.ones(len(e)),-np.ones(len(e))],(np.r_[np.arange(len(e))]*1 if 0 else np.r_[np.arange(len(e)),np.arange(len(e))],np.r_[e[:,1],e[:,0]])),shape=(len(e),N_)).tocsr(); Q=(B.T@B+diags(wd.ravel())).tocsc(); y=B.T@g+wd.ravel()*val.ravel()
    x=spsolve(Q,y) if x0 is None else cg(Q,y,x0=cv2.resize(x0.astype(np.float32),(tw,th),interpolation=cv2.INTER_CUBIC).ravel(),rtol=1e-6,maxiter=160,M=diags(1/Q.diagonal()))[0]
    return x.reshape(th,tw),lab
x,_=level(480,320,None); x,lab=level(1440,960,x); bd=np.zeros(lab.shape,np.float32); bd[:,1:]+=lab[:,1:]!=lab[:,:-1]; bd[1:]+=lab[1:]!=lab[:-1]; _,qi=shell(FP,FQ[:,1],FM,1440,960); bd=np.clip(cv2.GaussianBlur((bd>0).astype(np.float32),(0,0),18)*11,0,1)*(1-np.clip(qi*2,0,1)); x=x.astype(np.float32); x=x*(1-bd)+cv2.GaussianBlur(x,(0,0),15)*bd; r=np.exp(x); d=dirs(1440,960); yy_=O[1]+d[...,1]*r
Sq=proj((O+d*r[...,None]).reshape(-1,3).astype(np.float32),W,H); io=nd.map_coordinates(cv2.GaussianBlur(ov.astype(np.float32),(0,0),9),[np.clip(Sq[:,1],0,H-1),np.clip(Sq[:,0],0,W-1)],order=1).reshape(r.shape)*(d[...,2]<.2); hm=np.clip((ey-.035-yy_)/.05,0,1)*np.clip(1-1.2*io,0,1); hm=cv2.GaussianBlur(hm.astype(np.float32),(0,0),6); x=x*(1-hm)+cv2.GaussianBlur(x,(0,0),20)*hm       # hair is a smooth mass; its strands are in the picture
um=np.exp(-((yy_-chin-.035)/.075)**2)*np.clip(-d[...,2]*3-.2,0,1)*(1-np.clip((io-.75)*4,0,1)); um=cv2.GaussianBlur(um.astype(np.float32),(0,0),6); x=x*(1-um)+cv2.GaussianBlur(x,(0,0),3)*um; r=np.exp(x); th,tw=r.shape      # calm the joins
idx=np.arange(tw*th).reshape(th,tw); a,b,c,e=idx[:-1],np.roll(idx,-1,1)[:-1],idx[1:],np.roll(idx,-1,1)[1:]; F=np.r_[np.stack([a,c,b],-1).reshape(-1,3),np.stack([b,c,e],-1).reshape(-1,3)].astype(np.int32)
# what is left between this outline and the photograph's: scale it away, everywhere but on the face
th_=np.linspace(-np.pi,np.pi,721)[:-1]; R=np.arange(1,640,.5); cy=(ey+.02)*W+H/2; ry_,rx_=cy+np.sin(th_)[:,None]*R[None],cx+np.cos(th_)[:,None]*R[None]; inb=(ry_>=0)&(ry_<H*.90)&(rx_>=0)&(rx_<W); ray=np.clip(ry_,0,H-1).astype(int),np.clip(rx_,0,W-1).astype(int); rad=lambda m:np.where(m[ray]&inb,R[None],1.).max(1); fgr=nd.binary_dilation(body,iterations=2); rp=nd.gaussian_filter1d(nd.median_filter(rad(nd.binary_opening(fgr,np.ones((3,3)),iterations=9)),9,mode='wrap'),2,mode='wrap')
for it in range(9):
    V=(O+d*r[...,None]).reshape(-1,3).astype(np.float32); Vq=V; V=sq(V,True).astype(np.float32); S=proj(V,W,H); i,_,z=rast(S,F,W,H); on=i>=0; q=nd.gaussian_filter1d(nd.maximum_filter1d(np.where(cy+np.sin(th_)*rp<A[[132,361],1].mean()+H*.035,np.clip(rp/rad(on),.85,1.18),1),9,mode='wrap'),16,mode='wrap')
    if it==8: break
    ti=(np.arctan2(S[:,1]-cy,S[:,0]-cx)+np.pi)/(2*np.pi)*720; f=np.interp(ti,np.arange(721),np.r_[q,q[0]]); lat=np.hypot(d[...,0],d[...,1]).ravel(); s=np.clip((lat-.45)/.4,0,1)*np.clip((chin*W+H/2+40-S[:,1])/60,0,1); s=s*s*(3-2*s)*np.clip(1.15-1.4*np.maximum(d[...,2].ravel(),0),0,1); s=s*(1-np.clip((S[:,1]-(ey-.17)*W-H/2)/150,0,1)*(1-np.clip((V[:,2]-D-.07)/.13,0,1))); inn=nd.map_coordinates(inner,[np.clip(S[:,1],0,H-1),np.clip(S[:,0],0,W-1)],order=1)*(d[...,2].ravel()<0); r=r*(1+cv2.GaussianBlur(((f-1)*s*(1-inn)).reshape(th,tw).astype(np.float32),(0,0),4))
# the corner of the jaw, row by row, without touching the neck behind it
for it in range(3):
    S=proj(V,W,H)
    for s_,e_,nk_ in zip((-1,1),hwid,NK):
        fr=(V[:,2]<D+.27)&((S[:,0]-cx)*s_>40); rr=np.clip(S[:,1].astype(int),0,H-1); m_=np.zeros(H); np.maximum.at(m_,rr[fr],((S[:,0]-cx)*s_)[fr]); m_=nd.maximum_filter1d(m_,5); nkp=nk_*D/(D+.36)*W; y0=int(A[[132,361],1].mean()+H*.012); yy=np.arange(H); ed=np.where((yy>y0)&(e_<nkp*1.06))[0]; y1=ed.min() if len(ed) else y0+60; gp=np.where((yy>y0-25)&(yy<y1),np.clip(e_-m_,0,30),0); gp=nd.gaussian_filter1d(gp*np.clip((y1-yy)/50,0,1),9); u__=(S[:,0]-cx)*s_; t=np.clip(1-(np.interp(S[:,1],yy,m_)-u__)/70,0,1); t=t*t*(3-2*t)*np.clip((D+.30-V[:,2])/.06,0,1)*(u__>40); V[:,0]+=(s_*np.interp(S[:,1],yy,gp)*t*V[:,2]/D/W).astype(np.float32)
S=proj(V,W,H); i,_,z=rast(S,F,W,H); on=i>=0
print('outline off',(on^body)[:int(H*.8)].mean().round(4),'parts',np.bincount(lab.ravel())/lab.size)
keepv=(d[...,1].ravel()*r.ravel()+O[1])<YB-.004; F=F[keepv[F].any(1)]; ud=np.unique(F); mp=np.zeros(len(V),np.int32); mp[ud]=np.arange(len(ud)); V=V[ud]; F=mp[F]
V,F=fs.simplify(V,F.astype(np.int32),target_count=120000); V=V.astype(np.float32); F=F.astype(np.int32); N=normals(V,F); s=np.sign((N*(V-O)).sum(1).mean()); F=F if s>0 else F[:,::-1].copy(); N*=s
Zf_=np.where(on,z,D+1.55).astype(np.float32); out={}
for v,M in zip(views,cams[1:]): i,_,z=rast(proj(xf(M,V),W,H),F,W,H); out['Z_'+v]=np.where(i>=0,z,D+3).astype(np.float32)
np.savez_compressed(f'out/{n}_mesh.npz',V=V,F=F,N=N.astype(np.float32),V0=V,C=C,cams=np.array(cams),Z=Zf_,**out); print('mesh',V.shape,F.shape)
