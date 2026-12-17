"""Original ambient bed: low drone, sparse sine pulses and scene arrivals.
No samples and no third-party music, so there is no external licence to clear."""
import math, random, struct, wave
from pathlib import Path
SR=48000; DUR=45.0; N=int(SR*DUR); rng=random.Random(20261213)
out=Path(__file__).resolve().parent.parent/'assets'/'bgm-original.wav'
scene_starts=[0,4.89,10.29,15.64,21.21,26.79,29.81,35.93,40.59]
notes=[220,261.63,329.63,392,493.88,587.33]
pulses=[]
t=1.2
while t<43:
    pulses.append((t,rng.choice(notes)*(2 if rng.random()<.25 else 1),rng.uniform(-.55,.55)))
    t+=rng.choice([1.5,2.0,2.5,3.0])
frames=bytearray(); noise=0.0
for i in range(N):
    t=i/SR
    fade=min(1,t/1.4,(DUR-t)/2.2)
    # A minor drone with slow movement; intentionally below the narration.
    v=.055*math.sin(2*math.pi*55*t)+.032*math.sin(2*math.pi*82.41*t+math.sin(t*.21))+.018*math.sin(2*math.pi*110*t+1.3)
    v*= .82+.18*math.sin(2*math.pi*.07*t)
    l=r=v
    for start,freq,pan in pulses:
        d=t-start
        if 0<=d<2.4:
            env=(1-math.exp(-d*18))*math.exp(-d*2.0)
            tone=.052*env*(math.sin(2*math.pi*freq*d)+.28*math.sin(2*math.pi*freq*2*d))
            l+=tone*(1-pan*.45); r+=tone*(1+pan*.45)
    for j,start in enumerate(scene_starts):
        d=t-start
        if 0<=d<1.5: # soft arrival, stronger when the tunnel forms
            amp=.10 if j==4 else .055
            tone=amp*math.exp(-d*3.2)*math.sin(2*math.pi*(660 if j%2 else 440)*d)
            l+=tone; r+=tone
        if -0.7<=d<0.25: # filtered-noise breath into each camera move
            noise=noise*.965+rng.uniform(-1,1)*.035
            env=math.sin((d+.7)/.95*math.pi)**2
            l+=noise*env*.10; r+=noise*env*.085
    l=max(-.92,min(.92,l*fade)); r=max(-.92,min(.92,r*fade))
    frames+=struct.pack('<hh',int(l*32767),int(r*32767))
with wave.open(str(out),'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(frames)
print(out, out.stat().st_size)
