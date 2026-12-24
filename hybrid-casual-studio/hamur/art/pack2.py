"""Turns the pictures of the street, the seasons and the story into webp for the game. python pack2.py KIND DIR: icons, deco, rooms, scenes, intro, street, hats"""
import sys, os, glob
import numpy as np
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src'); kind,D=sys.argv[1:3]
def out(im,p,q=84,**k): p=os.path.join(S,p); os.makedirs(os.path.dirname(p),exist_ok=True); im.save(p,quality=q,method=6,alpha_quality=90,**k)
def trim(a,b0):
    """only the shadow that the new piece itself throws: the shadow of the room is in the picture of the room already"""
    a=a.astype(float)/255; b=b0.astype(float)/255; al=a[...,3]; s=b[...,3]; dark=a[...,:3].max(-1)<.12; n=1-(1-al)/np.maximum(.02,1-s); n=np.where(dark&(al<.97),np.clip(n,0,.55),al); n=np.where(dark&(n<.05),0,n); a[...,3]=n; return Image.fromarray((a*255+.5).astype('uint8'))
def tidy(n,a):
    """nothing runs into anything else on the wall, no grey shine under the tree (pixels of the 1260 x 1428 room)"""
    if n=='pine':
        z=a[1080:].astype(float)/255; c=z[...,:3]; q=(z[...,3]<.97)&(c.max(-1)-c.min(-1)<.22); z[...,3]=np.where(q,np.clip(z[...,3]*(1-c.max(-1)),0,1),z[...,3]); c[q]=0; a[1080:]=(z*255+.5).astype('uint8')
    if n in ('pine','lights'): a[655:698,690:945]=0                       # the lights beside the door begin at its frame
    if n=='train': t=a[:566].copy(); a[:566]=np.roll(t,8,1); a[:566,712:]=0             # the last wagon was half behind the lamp
    if n=='snow': a[:,892:896]=0; a[:,721:726]=0; a[1155:]=0
    if n in ('clock','plant'):
        im=Image.fromarray(a); boxes=[(860,420,980,586,.8,.8,920,0)] if n=='clock' else [(290,560,400,830,.78,1,320,0),(640,560,715,830,.72,1,676,0)]
        for x0,y0,x1,y1,kx,ky,cx,_ in boxes:
            g=im.crop((x0,y0,x1,y1)); im.paste((0,0,0,0),(x0,y0,x1,y1)); w,h=round((x1-x0)*kx),round((y1-y0)*ky); g=g.resize((w,h),Image.LANCZOS); im.paste(g,(round(cx-(cx-x0)*kx),y1-h))
        a=np.array(im)
    return a
if kind=='icons':
    for f in glob.glob(D+'/ev_*.png'): out(Image.open(f).convert('RGBA').resize((200,200),Image.LANCZOS),'story/'+os.path.basename(f)[:-4]+'.webp',86)
if kind=='hats':
    for f in glob.glob(D+'/gu_*.png'): out(Image.open(f).convert('RGBA'),'crowd/'+os.path.basename(f)[:-4]+'.webp',86)
if kind=='deco':
    N=np.array(Image.open(D+'/st_d_none.png').convert('RGBA')) if os.path.exists(D+'/st_d_none.png') else None
    for f in glob.glob(D+'/st_d_*.png'):
        n=os.path.basename(f)[5:-4]
        if n=='none': continue
        a=np.array(Image.open(f).convert('RGBA')); a=tidy(n,a) if a.shape[1]==1260 else a; im=trim(a,N) if N is not None else Image.fromarray(a); W,H=im.size; im=im.resize((1260,1428),Image.LANCZOS) if W!=1260 else im; out(im,f'more/st_d_{n}.webp',82)
        if n=='pine':   # a warm, short shadow on the light floor
            g=np.array(im).astype(float); q=(g[...,:3].max(-1)<30)&(g[...,3]<250); q[:1060]=False; fade=np.clip((1262-np.arange(len(g)))/80,0,1)[:,None]*np.ones(g.shape[1]); g[q]=np.c_[np.tile((120,60,45),(q.sum(),1)),g[...,3][q]*fade[q]]; im=Image.fromarray(g.astype('uint8')); out(im,f'more/st_d_{n}.webp',82)
        if n=='snow':   # what lies outside, for the open door, which is wider than its pane
            g=np.array(im); d=np.zeros_like(g); d[780:990,846:872]=g[780:990,846:872]; d[780:990,872:898]=g[780:990,846:872][:,::-1]; d[780:990,747:760]=g[780:990,747:760]; d[780:990,734:747]=g[780:990,747:760][:,::-1]; out(Image.fromarray(d),'more/st_d_snowd.webp',84)
        if n in ('pine','lunar','sakura','party','hearts','eggs','bloom','lanterns','world','spooky','harvest'):   # the same garland over the menu
            g=im.crop((280,560,980,632 if n=="pine" else 720)); b=g.getbbox()
            if b: out(g.crop((0,b[1],700,b[3])),f'more/gl_{n}.webp',84)
if kind=='rooms':
    r=Image.open(D+'/st_room.png').convert('RGB'); out(r,'art/st_room.webp',86); o=Image.open(D+'/st_open.png').convert('RGB'); x,y=round(.5476*1260),round(.3866*1428); out(o.crop((x,y,x+277,y+723)),'art/st_open.webp',86)
if kind in ('scenes','intro'):
    for f in glob.glob(D+('/s_*.png' if kind=='scenes' else '/in_*.png')): out(Image.open(f).convert('RGB').resize((900,1260),Image.LANCZOS),('more/' if kind=='scenes' else 'art/')+os.path.basename(f)[:-4]+'.webp',76)
def patch(im):
    """a doubled brick at the edge of the park"""
    W,H=im.size; x0,x1,y0,y1=int(W*.194),int(W*.212),int(H*.955),int(H*.985); g=im.crop((x0+int(W*.028),y0,x1+int(W*.028),y1)); im.paste(g,(x0,y0))
if kind=='street':
    for f in glob.glob(D+'/st_street_*.png'): im=Image.open(f).convert('RGB'); patch(im); out(im.resize((2600,round(im.height*2600/im.width)),Image.LANCZOS),'more/'+os.path.basename(f)[:-4]+'.webp',78)
