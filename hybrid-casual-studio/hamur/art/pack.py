"""Turns the renders into the game's small files. python pack.py <game>/src/art  (run in the folder with the renders)"""
import sys,os,glob
import numpy as np
from PIL import Image
out=sys.argv[1]; os.makedirs(out,exist_ok=True); L=Image.LANCZOS
def put(im,n,q=86): im.save(f'{out}/{n}.webp',quality=q,method=6,alpha_quality=90)
def fade(im,k=.05):
    a=np.asarray(im).astype(float); h,w=a.shape[:2]; y,x=np.mgrid[0:h,0:w]; f=np.clip(np.minimum(np.minimum(x,w-1-x)/(w*k),np.minimum(y,h-1-y)/(h*k)),0,1); a[...,3]*=f; a[...,3][a[...,3]<5]=0; return Image.fromarray(a.astype('uint8'))
for f in sorted(glob.glob('*.png')):
    n={'chip_x':'chip'}.get(f[:-4],f[:-4])
    if n in ('v','spec'): continue
    im=Image.open(f)
    if n in ('counter','shop'): im=im.convert('RGB').resize((900,round(900*im.height/im.width)),L); put(im,n,84); continue
    if n=='ov_wall': put(im.convert('RGB').resize((800,1600),L),n,82); continue
    if n=='ov_eye': im=im.resize((200,240),L); put(im,n); continue
    if n=='cavity': put(im.convert('RGB').resize((600,608),L),n,82); continue
    if n=='logo': continue   # only there to check the logo in one piece
    if n[:3] in ('cf_','ck_'): put(im.convert('RGBA'),n,90); continue   # all on the same square, laid over each other
    im=im.convert('RGBA'); W={'cut':560,'raw':560,'plain':560,'done':560,'choc':560,'craw':480,**{t+'full':460 for t in ('','c','m','y','b','g')},'mraw':480,'cplain':480,'mplain':480,'cdone':480,'mdone':480,'yraw':480,'yplain':480,'ydone':480,'braw':480,'bplain':480,'bdone':480,'graw':480,'gplain':480,'gdone':480,'face':240,'who':360,'glad':360,'awn':1000,'awnshop':1000,'hand':240,'base':1000,'board':600,'sign':520,'signg':520,'tabela':700,'kutu':330,'mint':600,'cream':600,'tray':1100,'pin':900,'oven':1000,'knob':240,'br':360,'title':1000,'bowl':300,'slip':760,'plank':600,'red':600,'disc':200,'ic':150,'chip':130,'pill':420,'ov':900,'tm':560,'play':900,'rnd':260}.get(n.split('_')[0].rstrip('0123456789'),600)
    if n not in ('oven','awn','awnshop','base','ov_door','ov_open','tm_hand') and n[:4] not in ('who_','glad','face'): im=fade(im,.04)
    if n.startswith('title'): b=im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox(); im=im.crop((max(0,b[0]-10),max(0,b[1]-10),min(im.width,b[2]+10),min(im.height,b[3]+14))); im=fade(im,.025)
    if im.width>W: im=im.resize((W,round(W*im.height/im.width)),L)
    put(im,n)
print(sum(os.path.getsize(p) for p in glob.glob(out+'/*'))//1024,'KB',len(glob.glob(out+'/*')))
