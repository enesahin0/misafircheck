"""python crowd_pack.py <folder with gu_*.png> <folder with st_*.png> <game>/src"""
import sys,os,glob
from PIL import Image
g,s,out=sys.argv[1:]; os.makedirs(out+'/crowd',exist_ok=True)
for f in sorted(glob.glob(g+'/gu_*.png')): Image.open(f).convert('RGBA').save(f'{out}/crowd/{os.path.basename(f)[:-4]}.webp',quality=84,method=6,alpha_quality=92)
if os.path.exists(s+'/st_wall.png'): w=Image.open(s+'/st_wall.png').convert('RGB'); w.save(out+'/art/st_wall.webp',quality=84,method=6)
if os.path.exists(s+'/st_case.png'): c=Image.open(s+'/st_case.png').convert('RGBA'); b=c.getchannel('A').point(lambda v:255 if v>60 else 0).getbbox(); print('case',c.size,b); c.crop(b).save(out+'/art/st_case.webp',quality=86,method=6,alpha_quality=92)
print(sum(os.path.getsize(p) for p in glob.glob(out+'/crowd/*'))//1024,'KB')
