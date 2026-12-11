"""Rebuild optional audio masters with Python, NumPy, SciPy and ffmpeg."""
import numpy as np,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
rng=np.random.default_rng(404)
rate=24000
scores=[
(38,[0,7,10,9,3,2,-2,0]),(33,[0,12,7,3,2,0,10,7]),(31,[7,8,7,0,12,10,8,7]),
(40,[0,1,7,13,12,8,5,1]),(35,[12,10,5,7,0,-2,2,3]),(34,[1,0,6,7,1,0,3,-1]),
(30,[7,14,15,12,10,7,3,5]),(38,[12,9,5,4,0,5,8,9]),(36,[0,3,7,8,3,12,11,7]),
(32,[0,7,14,19,13,12,6,2]),(37,[7,11,12,14,16,11,7,0]),(31,[0,1,6,3,-2,0,7,6]),(38,[0,3,7,15,14,12,7,5])]
for i,(base,motif) in enumerate(scores):
 beat=[1.6,1.9,2,1.72,1.27,1.33,2.1,1.67,1.23,1.84,2.14,.86,2.25][i]
 n=int(rate*beat*16)
 music=np.zeros((n,2))
 def note(start,pitch,length,level,voice,pan=0):
  t=np.arange(int(length*beat*rate))/rate
  f=440*2**((pitch-69)/12);a=t*f*2*np.pi
  if voice==0:
   v=sum(np.sin(a*r+.08*np.sin(t*7+r))*(1/r**1.5) for r in [1,2.003,2.998,4,5.01,6.99])
   env=np.sin(np.linspace(0,np.pi,len(t)))**1.33
  elif voice==1:
   v=sum(np.sin(a*r)*np.exp(-t*r*.33)/r for r in [1,1.008,2.003,2.71,4.16,6.32])
   env=(1-np.exp(-t*45))*np.exp(-.4*t)
  elif voice==2:
   v=sum(np.sin(a*r+.14*np.sin(29*t)+.18*np.sin(t*3+r))*amp for r,amp in [(1,.7),(1.01,.48),(2,.4),(3,.22),(4,.13),(5,.1)])
   env=np.sin(np.linspace(0,np.pi,len(t)))**1.8
  else:
   v=np.sin(a+12*(1-np.exp(-t*27)))+rng.normal(size=len(t))*.08
   env=np.exp(-t*5)
  v*=level*env
  j=int(start*beat*rate);ix=np.arange(j,j+len(v))%n
  music[ix]+=v[:,None]*[1-pan,1+pan]
 for j,bass in enumerate([0,-5,3,-2]):
  note(j*4-1,base+bass,6,.51,0)
  note(j*4-.5,base+bass+7,5,.24,0,.33)
  note(j*4,base+12+motif[(j*2+2)%8],5,.22,2,-.44)
  if i in (4,5,8,11): note(j*4,base-3,1,.62,3);note(j*4+2.6,base-1,1,.32,3)
 for j,p in enumerate(motif):
  note(j*2,base+24+p,3,.18 if i!=2 else .3,1,(-1)**j*.36)
  if j%3!=2:note(j*2+.63,base+12+p,3,.31,2,(-1)**j*.28)
  if i in (0,3,7,8,12):note(j*2+1.47,base+31+motif[7-j],2,.105,1,.1)
 for ch in range(2):
  t=np.arange(rate*4)/rate;ir=rng.normal(size=len(t))*np.exp(-t*1.6)
  ir=sosfilt(butter(2,3400,fs=rate,output='sos'),ir);ir/=np.linalg.norm(ir)
  wet=fftconvolve(music[:,ch],ir)
  music[:,ch]+=wet[:n]*.5;music[:len(wet)-n,ch]+=wet[n:]*.5
 music=(music/np.max(np.abs(music))*.79*32767).astype('<i2')
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(rate),'-ac','2','-i','-','-b:a','80k',f'media/{i}.mp3'],input=music.tobytes(),check=True)
