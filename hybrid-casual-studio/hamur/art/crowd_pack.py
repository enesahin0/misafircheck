"""python crowd_pack.py <folder with gu_*.png> <folder with st_*.png> <game>/src"""
import sys,os,glob
from PIL import Image
g,s,out=sys.argv[1:]; os.makedirs(out+'/crowd',exist_ok=True)
for f in sorted(glob.glob(g+'/gu_*.png')): Image.open(f).convert('RGBA').save(f'{out}/crowd/{os.path.basename(f)[:-4]}.webp',quality=84,method=6,alpha_quality=92)
if os.path.exists(s+'/st_room.png') and os.path.exists(s+'/st_open.png'):
    from PIL import ImageChops
    a,b=(Image.open(f'{s}/st_{n}.png').convert('RGB') for n in ('room','open')); W,H=a.size; a.save(out+'/art/st_room.webp',quality=86,method=6)
    x=ImageChops.difference(a,b).convert('L').point(lambda v:255 if v>26 else 0).crop((int(W*.55),0,int(W*.80),H)).getbbox(); o=int(W*.55); q=(x[0]+o-3,x[1]-3,x[2]+o+3,x[3]+3); b.crop(q).save(out+'/art/st_open.webp',quality=86,method=6); print("DOOR = { left: '%.2f%%', top: '%.2f%%', width: '%.2f%%' }"%(q[0]/W*100,q[1]/H*100,(q[2]-q[0])/W*100))
for n in ('in_shop','in_dark','in_street','in_win','in_key'):
    if os.path.exists(f'{s}/{n}.png'): i=Image.open(f'{s}/{n}.png'); (i if n=='in_win' else i.convert('RGB')).save(f'{out}/art/{n}.webp',quality=82,method=6,alpha_quality=90)
if os.path.exists(s+'/st_case.png'): c=Image.open(s+'/st_case.png').convert('RGBA'); b=c.getchannel('A').point(lambda v:255 if v>60 else 0).getbbox(); print('case',c.size,b); c.crop(b).save(out+'/art/st_case.webp',quality=86,method=6,alpha_quality=92)
print(sum(os.path.getsize(p) for p in glob.glob(out+'/crowd/*'))//1024,'KB')
