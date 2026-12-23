import sys,cv2,numpy as np
n=sys.argv[1]; d=128; c=cv2.imread(f'out/{n}_c0.png').astype(np.float32); H,W=c.shape[:2]
def lay(x,y,w,h,f,mf):
    p=cv2.resize(cv2.imread(f),(w,h),interpolation=cv2.INTER_AREA).astype(np.float32); m=cv2.resize(cv2.imread(mf,0),(w,h)).astype(np.float32)/255; m=np.pad(m,24,mode='edge'); m=np.clip(cv2.GaussianBlur(m,(0,0),3)[24:-24,24:-24]*1.6-.1,0,1)[...,None]; c[y:y+h,x:x+w]=c[y:y+h,x:x+w]*(1-m)+p*m
lay(0,0,W,288,f'out/{n}_top.png',f'out/{n}_top_m.png')
E=dict(amara=[(60,380,256,320),(540,380,256,320)],mina=[(40,440,256,384),(540,440,256,384)])[n]
for i,(x,y,w,h) in enumerate(E): lay(x,y+d,w,h,f'out/{n}_ear{i}.png',f'out/{n}_ear{i}_m.png')
cv2.imwrite(f'out/{n}_c.png',np.clip(c,0,255).astype(np.uint8))
