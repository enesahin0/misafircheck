"""The raw plain cookies in the darker dough of the stall: python honey.py <game>/src/art"""
import sys,glob,os
import numpy as np
from PIL import Image
for f in glob.glob(sys.argv[1]+'/raw_*.webp'):
    a=np.asarray(Image.open(f).convert('RGBA')).astype(float); a[...,:3]*=np.array([.977,.904,.781]); Image.fromarray(a.clip(0,255).astype('uint8')).save(os.path.join(sys.argv[1],'h'+os.path.basename(f)),quality=86,method=6,alpha_quality=90)
