# close-ups of forehead, cheeks+nose and chin at double size: true pores instead of enlarged ones
import sys,json,cv2,numpy as np
D={'defne':("a 27 year old Turkish woman with light olive skin",64),'amara':("a 29 year old Nigerian woman with deep dark brown skin",128),'mina':("a 26 year old Korean woman with fair skin",128)}
for n in sys.argv[1:]:
    desc,sh=D[n]; R=json.load(open(f'out/{n}_rect.json')); I=cv2.imread(f'out/{n}_c.png'); ex,ey,ew,eh=R['eye']; ey+=sh; lx,ly,lw,lh=R['lip']; ly+=sh; J=[]; Q={}
    A=np.load(f'out/{n}_lm.npy'); x0=int(round(A[168,0]-272)); y1=ey+eh-26; y2=ly+34; top=int(A[10,1])-10; bot=int(A[152,1])+22
    for k,(y,h) in dict(fore=(top,ey+30-top),mid=(y1,y2-y1),chin=(ly+lh-60,bot-(ly+lh-60))).items():
        h=int(np.ceil(h/8)*8); w=544; r=[x0,y,w,h]; Q[k]=r; cv2.imwrite(f'out/{n}_{k}_src.png',cv2.resize(I[y:y+h,x0:x0+w],(w*2,h*2),interpolation=cv2.INTER_LANCZOS4)); m=np.zeros((h*2,w*2),np.uint8); m[16:-16,16:-16]=255; cv2.imwrite(f'out/{n}_{k}_m.png',m)
        what=dict(fore='forehead, hairline and eyebrows',mid='nose, nostrils and both cheeks',chin='chin and jaw below the lips')[k]
        J.append(dict(n=f'{n}_{k}',p=f"Extreme close-up macro beauty photograph of {desc}, the {what}, bare natural skin without makeup, crisp visible pores, fine vellus hair, subtle freckles and tiny natural imperfections, delicate moist sheen, soft studio light, razor sharp focus, 100mm macro, unretouched.",w=w*2,h=h*2,s=24,img=f'out/{n}_{k}_src.png',mask=f'out/{n}_{k}_m.png',k=.36,steps=4))
    json.dump(Q,open(f'out/{n}_bands.json','w')); json.dump(J,open(f'jobs/4_skin_{n}.json','w')); print(n,Q)
