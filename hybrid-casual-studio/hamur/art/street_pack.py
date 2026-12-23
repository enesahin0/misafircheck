"""Cuts the renders of street.py to their pictures: python street_pack.py <folder with st_*.png> <hamur/src>
-> src/art/st_*.webp (with shadow), src/art/pi_*.webp (the piece alone, for the cards) and src/street.json (left, top, width, height in parts of the scene)"""
import sys,glob,os,json
import numpy as np
from PIL import Image
D,S=sys.argv[1],sys.argv[2]; o={}; CARDS='cam saksi tahta kapi isik cicek bank lamba cati masa bisiklet balon dev'.split()
def cut(im,t=0):
    x0,y0,x1,y1=im.getchannel('A').point(lambda v:255 if v>t else 0).getbbox(); return max(0,x0-2),max(0,y0-2),min(im.width,x1+2),min(im.height,y1+2)
for f in sorted(glob.glob(D+'/st_*.png')):
    n=os.path.basename(f)[3:-4]; im=Image.open(f)
    if n=='bg': im.convert('RGB').save(f'{S}/art/st_bg.webp',quality=80,method=6); continue
    a=np.asarray(im.convert('RGBA')).astype(float); h,w=a.shape[:2]; A=a[...,3]; y,x=np.mgrid[0:h,0:w]; e=np.clip(np.minimum(x,w-1-x)/(w*.07),0,1)*np.clip((h-1-y)/(h*.04),0,1); solid=np.clip((A-205)/40,0,1)
    B=a.copy(); B[...,3]=np.where(solid>0,A,np.clip(A-9,0,255)*255/246*e); im=Image.fromarray(B.round().astype('uint8'))   # a shadow ends softly, never at the edge of the picture
    x0,y0,x1,y1=cut(im); im.crop((x0,y0,x1,y1)).save(f'{S}/art/st_{n}.webp',quality=86,method=6,alpha_quality=90); o[n]=[round(v,5) for v in (x0/w,y0/h,(x1-x0)/w,(y1-y0)/h)]
    if n in CARDS or n.startswith(('duvar_','tente_')):
        a[...,3]=solid*255; p=Image.fromarray(a.round().astype('uint8')); p=p.crop(cut(p,120)); p.thumbnail((300,220),Image.LANCZOS); p.save(f'{S}/art/pi_{n}.webp',quality=86,method=6)
json.dump(o,open(S+'/street.json','w'),separators=(',',':')); print(len(o),sum(os.path.getsize(p) for p in glob.glob(S+'/art/st_*')+glob.glob(S+'/art/pi_*'))//1024,'KB')
