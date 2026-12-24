"""The shapes and doughs that only the stall has: python more_pack.py <folder with the renders> <game>/src  -> src/more/*.webp (small, the page is one file)"""
import sys,os,glob
import numpy as np
from PIL import Image,ImageFilter
g,out=sys.argv[1],sys.argv[2]+'/more'; os.makedirs(out,exist_ok=True)
def fade(im,k=.04): a=np.asarray(im).astype(float); h,w=a.shape[:2]; y,x=np.mgrid[0:h,0:w]; a[...,3]*=np.clip(np.minimum(np.minimum(x,w-1-x)/(w*k),np.minimum(y,h-1-y)/(h*k)),0,1); a[...,3][a[...,3]<5]=0; return Image.fromarray(a.astype('uint8'))
def soft(im):
    """on a white button a strong shadow looks like a dirty square: only a light one close to the ball stays"""
    a=np.asarray(im).astype(float); al=a[...,3]/255; body=np.asarray(Image.fromarray(((al>.93)*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1))).astype(float)/255
    near=np.asarray(Image.fromarray((body*255).astype('uint8')).filter(ImageFilter.GaussianBlur(im.width*.045))).astype(float)/255
    a[...,3]=255*np.maximum(np.minimum(al,body),al*np.clip(near*1.1,0,1)*.42); return fade(Image.fromarray(a.clip(0,255).astype('uint8')),.03)
for f in sorted(glob.glob(g+'/*_*.png')):
    n=os.path.basename(f)[:-4]; t=n.split('_')[0]; im=fade(Image.open(f).convert('RGBA'))
    if t=='raw': a=np.asarray(im).astype(float); a[...,:3]*=np.array([.977,.904,.781]); im=Image.fromarray(a.clip(0,255).astype('uint8')); n='h'+n   # the darker dough of the stall, as in honey.py
    if t=='ball': w,h=im.size; im=soft(im.crop((int(w*.20),int(h*.10),int(w*.87),int(h*.90)))); im=im.resize((200,round(200*im.height/im.width)),Image.LANCZOS)
    elif t.endswith('raw'): im=im.resize((400,400),Image.LANCZOS)
    else: im=im.resize((480,480),Image.LANCZOS)
    im.save(f'{out}/{n}.webp',quality=82,method=6,alpha_quality=88)
print(len(glob.glob(out+'/*')),sum(os.path.getsize(p) for p in glob.glob(out+'/*'))//1024,'KB')
