"""Turns the pictures of the street, the seasons and the story into webp for the game. python pack2.py KIND DIR: icons, deco, rooms, scenes, intro, street, hats"""
import sys, os, glob
import numpy as np
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src'); kind,D=sys.argv[1:3]
def out(im,p,q=84,**k): p=os.path.join(S,p); os.makedirs(os.path.dirname(p),exist_ok=True); im.save(p,quality=q,method=6,alpha_quality=90,**k)
def trim(a,b0):
    """only the shadow that the new piece itself throws: the shadow of the room is in the picture of the room already"""
    a=a.astype(float)/255; b=b0.astype(float)/255; al=a[...,3]; s=b[...,3]; dark=a[...,:3].max(-1)<.12; n=1-(1-al)/np.maximum(.02,1-s); n=np.where(dark&(al<.97),np.clip(n,0,.55),al); n=np.where(dark&(n<.05),0,n); a[...,3]=n; return Image.fromarray((a*255+.5).astype('uint8'))
if kind=='icons':
    for f in glob.glob(D+'/ev_*.png'): out(Image.open(f).convert('RGBA').resize((200,200),Image.LANCZOS),'story/'+os.path.basename(f)[:-4]+'.webp',86)
if kind=='hats':
    for f in glob.glob(D+'/gu_*.png'): out(Image.open(f).convert('RGBA'),'crowd/'+os.path.basename(f)[:-4]+'.webp',86)
if kind=='deco':
    N=np.array(Image.open(D+'/st_d_none.png').convert('RGBA')) if os.path.exists(D+'/st_d_none.png') else None
    for f in glob.glob(D+'/st_d_*.png'):
        n=os.path.basename(f)[5:-4]
        if n=='none': continue
        a=np.array(Image.open(f).convert('RGBA')); im=trim(a,N) if N is not None else Image.fromarray(a); W,H=im.size; im=im.resize((1260,1428),Image.LANCZOS) if W!=1260 else im; out(im,f'more/st_d_{n}.webp',82)
        if n in ('pine','lunar','sakura','party','hearts','eggs','bloom','lanterns','world','spooky','harvest'):   # the same garland over the menu
            g=im.crop((280,560,980,632 if n=="pine" else 720)); b=g.getbbox()
            if b: out(g.crop((0,b[1],700,b[3])),f'more/gl_{n}.webp',84)
if kind=='rooms':
    r=Image.open(D+'/st_room.png').convert('RGB'); out(r,'art/st_room.webp',86); o=Image.open(D+'/st_open.png').convert('RGB'); x,y=round(.5476*1260),round(.3866*1428); out(o.crop((x,y,x+277,y+723)),'art/st_open.webp',86)
if kind in ('scenes','intro'):
    for f in glob.glob(D+('/s_*.png' if kind=='scenes' else '/in_*.png')): out(Image.open(f).convert('RGB').resize((900,1260),Image.LANCZOS),('more/' if kind=='scenes' else 'art/')+os.path.basename(f)[:-4]+'.webp',76)
if kind=='street':
    for f in glob.glob(D+'/st_street_*.png'): im=Image.open(f).convert('RGB'); out(im.resize((2600,round(im.height*2600/im.width)),Image.LANCZOS),'more/'+os.path.basename(f)[:-4]+'.webp',78)
