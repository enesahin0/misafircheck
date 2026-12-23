// z-buffer: v = nv*3 (sx,sy,z) ; t = nt*3 ; out id (-1 none), b (bary 2), z
#include <math.h>
void rast(const float*v,const int*t,int nt,int W,int H,int*id,float*b,float*zb){
 for(int i=0;i<W*H;i++){id[i]=-1;zb[i]=1e30f;}
 for(int k=0;k<nt;k++){const float*A=v+3*t[3*k],*B=v+3*t[3*k+1],*C=v+3*t[3*k+2]; if(A[2]<=0||B[2]<=0||C[2]<=0)continue;
  float d=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]); if(fabsf(d)<1e-9f)continue;
  float x0=fminf(A[0],fminf(B[0],C[0])),x1=fmaxf(A[0],fmaxf(B[0],C[0])),y0=fminf(A[1],fminf(B[1],C[1])),y1=fmaxf(A[1],fmaxf(B[1],C[1]));
  int X0=x0<0?0:(int)x0,X1=x1>W-1?W-1:(int)x1,Y0=y0<0?0:(int)y0,Y1=y1>H-1?H-1:(int)y1;
  for(int y=Y0;y<=Y1;y++)for(int x=X0;x<=X1;x++){float px=x+.5f,py=y+.5f;
   float u=((px-A[0])*(C[1]-A[1])-(C[0]-A[0])*(py-A[1]))/d,w=((B[0]-A[0])*(py-A[1])-(px-A[0])*(B[1]-A[1]))/d; if(u<-1e-5f||w<-1e-5f||u+w>1.00001f)continue;
   float iz=(1-u-w)/A[2]+u/B[2]+w/C[2],z=1/iz; int i=y*W+x; if(z<zb[i]){zb[i]=z;id[i]=k;b[2*i]=u/B[2]*z;b[2*i+1]=w/C[2]*z;}}}}
// fuse a depth map into a tsdf. P = 3x4 world->cam, f: X = (px/W-.5)*Z/D
void fuse(float*T,float*Wt,int nx,int ny,int nz,const float*o,float vs,const float*P,float D,const float*dep,const float*wm,int W,int H,float tr){
 #pragma omp parallel for
 for(int k=0;k<nz;k++)for(int j=0;j<ny;j++)for(int i=0;i<nx;i++){float x=o[0]+i*vs,y=o[1]+j*vs,z=o[2]+k*vs;
  float X=P[0]*x+P[1]*y+P[2]*z+P[3],Y=P[4]*x+P[5]*y+P[6]*z+P[7],Z=P[8]*x+P[9]*y+P[10]*z+P[11]; if(Z<=0)continue;
  float px=(X/Z*D+.5f)*W-.5f,py=Y/Z*D*W+H*.5f-.5f; int a=(int)floorf(px),c=(int)floorf(py); if(a<0||c<0||a>=W-1||c>=H-1)continue; float fx=px-a,fy=py-c; int q=c*W+a;
  int n=fy>.5f?(fx>.5f?q+W+1:q+W):(fx>.5f?q+1:q); float w=wm[n]; int m0=(k*ny+j)*nx+i; if(w<0){T[m0]=(T[m0]*Wt[m0]+.4f)/(Wt[m0]+.4f); Wt[m0]+=.4f; continue;} if(w==0){ if(dep[n]-Z>tr*3){T[m0]=(T[m0]*Wt[m0]+.1f)/(Wt[m0]+.1f); Wt[m0]+=.1f;} continue;}
  float d0=dep[q],d1=dep[q+1],d2=dep[q+W],d3=dep[q+W+1],lo=fminf(fminf(d0,d1),fminf(d2,d3)),hi=fmaxf(fmaxf(d0,d1),fmaxf(d2,d3)); float d=hi-lo<tr*.7f?(d0*(1-fx)+d1*fx)*(1-fy)+(d2*(1-fx)+d3*fx)*fy:dep[n];
  float s=d-Z; if(s<-tr)continue; s=s>tr?1:s/tr; float w2=w*(s<0?1+s*.8f:1); if(s>=1)w2*=.25f; int m=(k*ny+j)*nx+i; T[m]=(T[m]*Wt[m]+s*w2)/(Wt[m]+w2); Wt[m]+=w2;}}
