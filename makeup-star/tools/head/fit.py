import sys; sys.path.insert(0,'f3'); from lib import *
import mediapipe as mp
O=mp.tasks.vision.FaceLandmarkerOptions(base_options=mp.tasks.BaseOptions(model_asset_path='models/face.task'),num_faces=1); det=mp.tasks.vision.FaceLandmarker.create_from_options(O)
for n in sys.argv[1:]:
    im=cv2.imread(f'out/{n}_c.png'); H,W=im.shape[:2]; r=det.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(im,cv2.COLOR_BGR2RGB))); A=np.array([[p.x*W,p.y*H,p.z*W] for p in r.face_landmarks[0]]); np.save(f'out/{n}_lm.npy',A)
    d=np.load(f'out/{n}_c.npz')['d']; d=cv2.resize(d,(W,H)); g=d[np.clip(A[:,1].astype(int),0,H-1),np.clip(A[:,0].astype(int),0,W-1)]; ok=g<.5; ids=np.arange(478)
    core=[i for i in (1,4,5,6,168,9,10,33,263,133,362,61,291,0,17,152,50,280,205,425,199,200,151) if ok[i]]
    print(n,'k all',np.polyfit(g[ok],A[ok,2]/W,1),'k core',np.polyfit(g[core],A[core,2]/W,1)); f=lambda a,b:((g[b]-g[a]).round(4),((A[b,2]-A[a,2])/W).round(4),((A[b,2]-A[a,2])/W/(g[b]-g[a])).round(2)); print(' nose-lip corner',f(1,61),'nose-eye',f(1,33),'nose-nasion',f(1,168),'nose-chin',f(1,152),'nose-forehead',f(1,10),'nose-side',f(1,234),f(1,454),'lip-corner',f(0,61))
    print(' face width/W',(A[454,0]-A[234,0])/W)
