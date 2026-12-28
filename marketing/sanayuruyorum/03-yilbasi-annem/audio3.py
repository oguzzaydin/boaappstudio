import numpy as np, wave
sr=44100;D=14.0;N=int(sr*D);o=np.zeros(N+sr)
def f(m): return 440*2**((m-69)/12)
def add(t,s,v=1):
    i=int(t*sr); s=s[:len(o)-i]; o[i:i+len(s)]+=s*v
def tone(m,d,kind='tri',dec=4):
    t=np.arange(int(sr*d))/sr;p=(t*f(m))%1
    w=2*np.abs(2*p-1)-1 if kind=='tri' else np.where(p<.25,1,-1)*.5 if kind=='pul' else np.sin(2*np.pi*p)
    return w*np.exp(-dec*t)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.02)
rng=np.random.default_rng(3)
def noise(d,dec,k):
    x=rng.standard_normal(int(sr*d)); x=np.convolve(x,np.ones(k)/k,'same'); return x*np.exp(-dec*np.arange(len(x))/sr)

# quiet home, walk, knocks, door, letter, end
for t0,m in ((0,45),(0,57),(.5,60),(1.0,64)): add(t0,tone(m,1.6,'tri',2),.16)
for i in range(20):
    t0=1.8+i*.14; add(t0,noise(.05,70,14),.55); add(t0,tone([60,64,67,72,76,72,67,64][i%8]+(12 if i>=12 else 0),.35,'tri',6),.17)
for m in (45,52): add(1.7,tone(m,2.8,'tri',1),.18)
for k in range(3):
    t0=4.9+.3*k; add(t0,noise(.09,45,30),2.4); add(t0,tone(38,.12,'sin',28),.8)
add(6.0,noise(.35,9,60),.7)
for i,m in enumerate([72,76,79,84]): add(6.4+i*.09,tone(m,1.4,'tri',2.4),.18)
add(7.9,noise(.3,10,8),.10)
for i,(m,r) in enumerate([(69,53),(72,53),(76,55),(74,55),(72,48),(76,48),(79,48)]): add(8.25+i*.42,tone(m,1.1,'tri',2.5),.18); add(8.25+i*.42,tone(r,.9,'tri',3),.16)
for m in (48,60,64,67,72,76): add(11.3,tone(m,2.4,'tri',1.5),.13)
for i,m in enumerate((79,84,88)): add(11.7+i*.12,tone(m,1.6,'tri',2.2),.12)
o=o[:N]; e=int(.09*sr)
for d,g in ((.19,.22),(.31,.13)): 
    k=int(d*sr); y=np.zeros(N); y[k:]=o[:-k]; o=o+g*y
o[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr)); o=np.tanh(o*1.3); o*=.85/np.abs(o).max()
w=wave.open('a3.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
