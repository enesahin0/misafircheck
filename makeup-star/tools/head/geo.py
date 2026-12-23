# geo.py out/a.png ... -> out/a.npy : relative depth (scale free) from Depth Anything 3 mono
import sys,json,torch,numpy as np,cv2,time,types
sys.path.insert(0,__import__('os').environ.get('DA3_SRC','depth-anything-3/src'))
torch.jit.script=lambda f,*a,**k:f
from depth_anything_3.model.dinov2.dinov2 import DinoV2
from depth_anything_3.model.dpt import DPT
from safetensors.torch import load_file
torch.set_grad_enabled(False); torch.set_num_threads(4)
c=json.load(open('../da3/config.json'))['config']; a=lambda d:{k:v for k,v in d.items() if k!='__object__'}
net,head=DinoV2(**a(c['net'])).eval(),DPT(**a(c['head'])).eval(); sd=load_file('../da3/model.safetensors'); ks=list(sd); 
def part(tag): return {k.split(tag+'.',1)[1]:v for k,v in sd.items() if (tag+'.') in k and k.split(tag+'.')[0] in ('','model.')}
print(ks[:2],net.load_state_dict(part('backbone'),strict=False),head.load_state_dict(part('head'),strict=False))
for f in sys.argv[1:]:
    t=time.time(); im=cv2.cvtColor(cv2.imread(f),cv2.COLOR_BGR2RGB); H,W=im.shape[:2]; w=14*46; h=14*round(H/W*46)
    x=torch.tensor(cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA)/255.).float(); x=((x-torch.tensor([.485,.456,.406]))/torch.tensor([.229,.224,.225])).permute(2,0,1)[None,None]
    with torch.autocast('cpu',dtype=torch.bfloat16): fe,_=net(x,cam_token=None,export_feat_layers=[],ref_view_strategy='saddle_balanced')
    o=head([[y.float() for y in z] for z in fe],h,w,patch_start_idx=0); d=o['depth'].float().squeeze().numpy(); s=o['sky'].float().squeeze().numpy() if 'sky' in o else d*0
    np.savez_compressed(f[:-4]+'.npz',d=d.astype(np.float32),s=s.astype(np.float32)); print(f,d.shape,np.percentile(d,[1,25,50,75,99]).round(3),round(time.time()-t,1),flush=True)
