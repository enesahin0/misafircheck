"""python room_pack.py <folder of room_bake.py> <folder with ca_*.png> <hamur/src>
-> src/oda.bin (all 3D models), src/art/oda_*.webp (what is painted on them), src/art/os_*.webp (shadows), src/art/pi_*.webp (cards)"""
import sys,glob,os,json,struct
import numpy as np
from PIL import Image,ImageFilter
B,C,S=sys.argv[1:4]; H={}; D=b''; T=0
def add(a):
    global D
    o=len(D); D+=a.tobytes(); D+=b'\0'*(-len(D)%4); return o
def mesh(z,g=''):
    global T
    p,n,uv,m,t=(z[g+k] for k in('p','n','uv','m','t'))
    lo,ex=p.min(0),np.maximum(p.max(0)-p.min(0),1e-4)
    R=np.zeros(len(p),dtype=[('p','<u2',4),('n','i1',4),('u','<u2',2),('m','u1',4)]); R['p'][:,:3]=np.round((p-lo)/ex*65535); R['n'][:,:3]=np.round(n*127); R['u']=np.round(np.clip(uv,0,1)*65535); R['m'][:,:3]=np.round(np.clip(m,0,1)*255)
    U,i=np.unique(R,return_inverse=True); i=i.ravel()[t]; T+=len(i)//3; assert len(U)<65536
    return dict(o=add(U),v=len(U),i=add(i.astype('<u2')),c=len(i),lo=[round(float(v),4) for v in lo],ex=[round(float(v),4) for v in ex])
for f in sorted(glob.glob(B+'/m_*.npz')):
    n=os.path.basename(f)[2:-4]; z=np.load(f); H[n]=dict(b=[round(float(v),3) for v in (*z['lo'],*z['hi'])],m=mesh(z)); 
    if 'g_p' in z: H[n]['g']=mesh(z,'g_')
    a=np.asarray(Image.open(f'{B}/t_{n}.png').convert('RGB')).astype(float)
    for lim in (30,22,16): b=np.asarray(Image.fromarray(a.round().astype('uint8')).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(.8))).astype(float); w=np.clip(1.5-np.abs(a-b).max(2,keepdims=True)/lim,0,1); a=a*(1-w)+b*w   # takes the grain out, leaves the edges
    if n in('hali','kutu','kapak'): k=np.clip((70-a.max(2,keepdims=True))/40,0,1); a=a*(1-k)+np.array((205,188,165))*k   # sides that lie on the floor are black, but they are seen when it is rolled up or opened
    im=Image.fromarray(a.round().astype('uint8'))
    im.save(f'{S}/art/oda_{n}.webp',quality=84,method=6)
for f in sorted(glob.glob(B+'/s_*.png')):
    n,w=os.path.basename(f)[2:-4].rsplit('_',1)
    if n=='hali': continue   # it lies flat
    a=np.asarray(Image.open(f).convert('RGBA').getchannel('A').filter(ImageFilter.GaussianBlur(1.6))).astype(float); h,q=a.shape; y,x=np.mgrid[0:h,0:q]; bx=json.load(open(f[:-3]+'json'))
    a=np.clip(a-7,0,255); lim=dict(floor=(-4,-5,4,5),back=(-4,0,4,4.3)).get(w); k=40; F=np.ones_like(a)
    for e,dist in enumerate((x,h-1-y,q-1-x,y)):
        if lim is None or abs(bx[e]-lim[e])>.01: F=np.minimum(F,np.clip(dist/(k*.5),0,1))   # fades out, but not where the room ends
    im=Image.fromarray((a*F).round().astype('uint8')); im.save(f'{S}/art/os_{n}_{w}.webp',quality=70,method=6); H[n].setdefault('s',{})[w]=bx
for f in glob.glob(C+'/ca_*.png'):
    im=Image.open(f).convert('RGBA'); im=im.crop(im.getchannel('A').point(lambda v:255 if v>90 else 0).getbbox()); im.thumbnail((300,220),Image.LANCZOS); im.save(f'{S}/art/pi_{os.path.basename(f)[3:-4]}.webp',quality=86,method=6)
j=json.dumps(H,separators=(',',':')).encode(); j+=b' '*(-len(j)%4); open(S+'/oda.bin','wb').write(struct.pack('<I',len(j))+j+D)
print(len(H),'models',T,'triangles',(len(j)+len(D))//1024,'KB; pictures',sum(os.path.getsize(p) for k in('oda_','os_','pi_') for p in glob.glob(S+'/art/'+k+'*'))//1024,'KB')
