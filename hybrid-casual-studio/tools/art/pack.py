"""Turns the rendered pictures into the small files the game loads (src/assets/kit). Run in the folder with the renders:
   python3 pack.py <game>/src/assets/kit"""
import sys, os, math, colorsys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageChops
out=sys.argv[1]; os.makedirs(out,exist_ok=True); L=Image.LANCZOS
def put(im,name,q=88): im.save(f'{out}/{name}.webp',quality=q,method=6,alpha_quality=92)
def op(n): return Image.open(n).convert('RGBA')
def smooth(im):
    """the plates come from a height grid, so their outline has small steps"""
    a=np.asarray(im.getchannel('A').filter(ImageFilter.GaussianBlur(2.2))).astype(float); im=im.copy(); im.putalpha(Image.fromarray(np.clip((a-105)*255/90,0,255).astype('uint8'))); return im
def box(im,cut=24): return im.getchannel('A').point(lambda v:255 if v>cut else 0).getbbox()
def centred(im,size,fill=.96):
    """what is visible sits exactly in the middle"""
    im=im.crop(box(im)); k=size*fill/max(im.size); im=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),L); o=Image.new('RGBA',(size,size)); o.alpha_composite(im,((size-im.width)//2,(size-im.height)//2)); return o
def hue(im,deg,sat=1.0,val=1.0):
    h,s,v=im.convert('RGB').convert('HSV').split(); h=h.point(lambda x:(x+int(deg/360*256))%256); s=s.point(lambda x:min(255,int(x*sat))); v=v.point(lambda x:min(255,int(x*val))); r=Image.merge('HSV',(h,s,v)).convert('RGB'); r.putalpha(im.getchannel('A')); return r
def rounded(size,rect,r,fill=255): m=Image.new('L',size,0); ImageDraw.Draw(m).rounded_rectangle(rect,r,fill=fill); return m
have=os.path.exists
# scene
bg=Image.open('bg.png').convert('RGB'); put(bg.resize((828,round(828*bg.height/bg.width)),L),'istanbul',84)
lv=bg.resize((414,round(414*bg.height/bg.width)),L); pad=60; ext=Image.new('RGB',(lv.width+2*pad,lv.height+2*pad)); ext.paste(lv.resize(ext.size),(0,0)); ext.paste(lv,(pad,pad)); lv=ext.filter(ImageFilter.GaussianBlur(9)).crop((pad,pad,pad+lv.width,pad+lv.height)); put(ImageEnhance.Brightness(ImageEnhance.Color(lv).enhance(1.05)).enhance(.80),'istanbul-level',82)
# cats and their closed eyes
for k in range(5):
    if have(f'c{k}.png'):
        c=op(f'c{k}.png'); a=np.asarray(c).astype(float); h,w=a.shape[:2]; y,x=np.mgrid[0:h,0:w]; f=np.clip(np.minimum(np.minimum(x,w-1-x)/(w*.05),(h-1-y)/(h*.05)),0,1); a[...,3]*=f; sh=(a[...,3]<165)&(y>h*.80); g=np.clip(np.minimum(np.minimum(x-w*.04,w*.96-x)/(w*.2),(h*.965-y)/(h*.09)),0,1); a[...,3]=np.where(sh,a[...,3]*g*g*(3-2*g),a[...,3]); c=Image.fromarray(a.astype('uint8')); put(c.resize((720,round(720*h/w)),L),f'cat{k}',84)
    if have(f'b{k}.png'):
        b=op(f'b{k}.png'); put(b.resize((round(720*.52),round(720*.52*b.height/b.width)),L),f'blink{k}',84)
# shells: heart star clover drop / moon flower bolt ring / square hidden
S=192; sheet=Image.new('RGBA',(S*4,S*3)); order=(0,1,6,3,5,4,7,8,2,9)
for n,i in enumerate(order):
    im=centred(op(f'u_s{i}.png'),S,.80); sh=Image.new('RGBA',(S,S),(8,12,48,0)); sh.putalpha(ImageChops.offset(im.getchannel('A'),0,9).filter(ImageFilter.GaussianBlur(7)).point(lambda v:int(v*.55))); sh.alpha_composite(im); sheet.paste(sh,((n%4)*S,(n//4)*S))
    if n<9: put(im.crop(box(im)).resize((88,88),L),f'shell{n}',86)
put(sheet,'shells',90)
slot=smooth(op('p_trough.png')); put(slot,'slot',88); put(smooth(op('p_frame.png')).resize((640,640),L),'frame',88)
w,h=230,537; halo=Image.new('RGBA',(w,h),(255,255,255,0)); halo.putalpha(rounded((w,h),(48,50,w-48,h-50),30).filter(ImageFilter.GaussianBlur(12))); put(halo,'halo',80)
# rain on a wet slot: a matt cover with three big drops
w,h=slot.size; wet=Image.new('RGBA',(w,h),(94,178,240,0)); kx=w/.80; m=rounded((w,h),(round((.80-.60)/2*kx),round(.10*kx),round((.80+.60)/2*kx),h-round(.10*kx)),round(.27*kx),150); wet.putalpha(m); d=centred(op('u_s3.png'),64)
def drop(s):
    q=8*s; g=Image.new('L',(q,q),0); D=ImageDraw.Draw(g); D.ellipse((q*.2,q*.36,q*.8,q*.96),fill=255); D.polygon([(q*.5,q*.02),(q*.225,q*.56),(q*.775,q*.56)],fill=255); return g.resize((s,s),L)
for x,y,s in ((.34,.24,46),(.64,.42,62),(.38,.66,54)):
    g=drop(s); o=Image.new('RGBA',(s,s),(18,92,190,255)); o.putalpha(g.point(lambda v:int(v*.45))); wet.alpha_composite(o,(int(x*w-s/2),int(y*h-s/2)+3)); o=Image.new('RGBA',(s,s),(228,247,255,255)); o.putalpha(g); wet.alpha_composite(o,(int(x*w-s/2),int(y*h-s/2)))
put(wet,'wet',86)
# interface
for n in ('btn_go','btn_blue','btn_gray','btn_small','pill','plus','badge','round','tile','close','well','boost','inset','panel','btn_green','hud','nav','tab','ribbon'):
    im=op(f'u_{n}.png')
    if n in ('plus','close'): c=im.width//2; cy=im.height//2; y=box(im); ImageDraw.Draw(im).ellipse((c-7,cy-7,c+7,cy+7),fill=(250,250,252,255))
    if n not in ('nav','tab'): im=smooth(im)
    if n=='nav': im=im.crop((60,0,120,im.height))
    if n!='panel': im=im.crop(box(im,60))
    else: im=im.crop(box(im,60)).resize((480,491),L)
    print(n,im.size,end=' ')
    put(im,{'btn_green':'btn-play','btn_go':'btn-green','btn_small':'btn-orange'}.get(n,n.replace('_','-')),88)
lg=smooth(op('u_logo.png')); lg=lg.crop(box(lg)); put(lg.resize((860,round(860*lg.height/lg.width)),L),'logo',90)
sg=smooth(op('u_sign_x.png')); sg=sg.crop(box(sg)); put(sg.resize((620,round(620*sg.height/sg.width)),L),'sign',88); print('sign',sg.size,'logo',lg.size)
for n in ('star','gem','coin','gift','globe','bag','ticket','gear','home','rocket','undo','tube','mix','flame','paw','play','ad','shield','pig','lock'):
    im=op(f'i_{n}.png'); im=hue(im,188,1.25,1.12) if n=='undo' else im; o=centred(im,144)
    if n=='tube': ImageDraw.Draw(o).ellipse((92,104,102,114),fill=(52,190,66,255))
    put(o,f'i-{n}',88)
N=1024; ic=bg.crop((60,330,60+800,330+800)).resize((N,N),L).filter(ImageFilter.GaussianBlur(10)); c=op('c1.png'); w=c.width; f=c.crop((int(w*.18),int(w*.17),int(w*.86),int(w*.85))).resize((925,925),L); ic=ic.convert('RGBA'); g=Image.new('L',(N,N),0); ImageDraw.Draw(g).ellipse((90,120,934,1000),fill=190); ic.paste(Image.new('RGBA',(N,N),(255,190,96,255)),(0,0),g.filter(ImageFilter.GaussianBlur(110))); ic.alpha_composite(f,(66,99)); ic.convert('RGB').save('icon.png')
print(sum(os.path.getsize(f'{out}/{f}') for f in os.listdir(out))//1024,'KB')
