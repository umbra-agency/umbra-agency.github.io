#!/usr/bin/env python3
"""Il suono dei video, fatto tutto da codice: nessun campione, nessun brano di altri.

  python3 suono.py colonna.json        → scrive il WAV indicato in "file"

{"file":"/percorso/traccia.wav","dura":13.5,"bpm":100,
 "base":[4.8,9.6],                       da quando a quando va il ritmo (togliere il campo: niente ritmo)
 "tappeto":[[0,4.6,0]],                  accordi lunghi: da, a, quale accordo (0–3)
 "tagli":[2.4,4.8],                      soffio sui cambi di scena
 "tocchi":[6.2,7.2],                     un suono piccolo a ogni tocco del dito
 "vetro":[5.4,6.1],                      tintinnio
 "legno":[1.2,1.8],                      colpetto secco (gli anni che passano)
 "bussa":[0.7,1.1,1.6],                   nocche su una porta
 "rullo":[[2.1,1.1]],                    fruscio che dura (parete dipinta)
 "mare":[0,6.5],                         onde
 "trapano":{"fps":30,"k":[1,1,0.9]},     il fischio del trapano, con il volume letto dalla pagina
 "zitto":[[9.6,10.7]],                   silenzio secco, senza sfumare
 "fine":11.1}                            la scheda finale: colpo basso e campane
"""
import numpy as np, wave, sys, json
import signal
if hasattr(signal,'SIGPIPE'):signal.signal(signal.SIGPIPE,signal.SIG_DFL)
SR=44100
rng=np.random.default_rng(7)
N={'F2':87.31,'G2':98.0,'A2':110.0,'C3':130.81,'D3':146.83,'E3':164.81,'F3':174.61,'G3':196.0,'A3':220.0,'B3':246.94,'C4':261.63,'D4':293.66,'E4':329.63,'G4':392.0,'A4':440.0,'B4':493.88,'C5':523.25,'D5':587.33,'E5':659.25,'G5':783.99,'A5':880.0}
CH=[(['A2','E3','G3','B3','C4'],55.0,['A4','C5','E5','B4']),(['F2','C3','E3','A3','C4'],43.65,['A4','C5','E5','C5']),(['C3','G3','D4','E4'],65.41,['G4','C5','E5','D5']),(['G2','D3','G3','B3','D4'],49.0,['G4','B4','D5','B4'])]
def ar(n): return np.arange(n)/SR
def kick():
    t=ar(int(.55*SR));f=52+150*np.exp(-t/.03);ph=2*np.pi*np.cumsum(f)/SR;return (.75*np.sin(ph)+.3*np.sin(2*ph)*np.exp(-t/.06)+.12*np.sin(3*ph)*np.exp(-t/.03))*np.exp(-t/.15)*np.minimum(1,t/.002)
def sub(f,dur):
    t=ar(int(dur*SR));e=np.minimum(1,t/.05)*np.clip((dur-t)/.25,0,1);return (.55*np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.3*np.sin(6*np.pi*f*t)+.14*np.sin(8*np.pi*f*t))*e
def hat(d=.05):
    n=int(d*4*SR);x=rng.normal(0,1,n);x=np.diff(x,prepend=0);x=np.diff(x,prepend=0);return x*np.exp(-ar(n)/d)*.12
def pluck(f,dur=.9):
    t=ar(int(dur*SR));x=np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t/.09)+.2*np.sin(6*np.pi*f*t)*np.exp(-t/.05);return x*np.exp(-t/.22)*np.minimum(1,t/.004)
def bell(f,dur=3.2,br=1.0):
    t=ar(int(dur*SR));m=np.sin(2*np.pi*f*3.01*t)*np.exp(-t/.5)*1.6*br;return (np.sin(2*np.pi*f*t+m)+.4*np.sin(2*np.pi*f*2.005*t)*np.exp(-t/.7))*np.exp(-t/1.1)*np.minimum(1,t/.003)
def pad(names,dur,att=.9,rel=1.3):
    n=int(dur*SR);t=ar(n);Lc=np.zeros(n);Rc=np.zeros(n)
    for nm in names:
        f=N[nm]
        for det,pan in ((-.005,-.7),(0,0),(.005,.7)):
            ff=f*(1+det);x=sum(np.sin(2*np.pi*ff*k*t+k*1.3+pan)/k**1.7 for k in range(1,6));Lc+=x*(1-pan)/2;Rc+=x*(1+pan)/2
    env=np.clip(np.minimum(t/att,(dur-t)/rel),0,1);tr=1+.07*np.sin(2*np.pi*.21*t)
    return np.stack([Lc,Rc],1)*(env*tr)[:,None]/(len(names)*2.2)
def sweep(dur,up=True,lo=200,hi=7000):
    n=int(dur*SR);x=rng.normal(0,1,(n,2));y=np.zeros((n,2));s=np.zeros(2);p=np.linspace(0,1,n)
    fc=lo*(hi/lo)**(p if up else 1-p);a=1-np.exp(-2*np.pi*fc/SR)
    for i in range(n):
        s+=a[i]*(x[i]-s);y[i]=s
    hp=y-np.vstack([np.zeros((1,2)),y[:-1]])*.92
    e=(p**2.2 if up else (1-p)**1.6)*np.minimum(1,(1-p)/.03 if up else 1)
    return hp*e[:,None]*.5
def whoosh(dur):
    n=int(dur*SR);x=rng.normal(0,1,(n,2));y=np.zeros((n,2));s=np.zeros(2);p=np.linspace(0,1,n)
    fc=250+2300*np.sin(np.pi*p)**2;a=1-np.exp(-2*np.pi*fc/SR)
    for i in range(n):
        s+=a[i]*(x[i]-s);y[i]=s
    pan=np.linspace(-.8,.8,n);e=np.sin(np.pi*p)**2
    return np.stack([y[:,0]*(1-pan)/2,y[:,1]*(1+pan)/2],1)*e[:,None]*.55
def pop(f0=520,f1=980):
    t=ar(int(.16*SR));f=f0+(f1-f0)*np.minimum(1,t/.05);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.04)*np.minimum(1,t/.002)
def boom():
    t=ar(int(2.4*SR));f=38+70*np.exp(-t/.06);return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.7)+rng.normal(0,1,len(t))*np.exp(-t/.05)*.15)*np.minimum(1,t/.003)
class Mix:
    def __init__(s,dur): s.n=int(dur*SR);s.b={k:np.zeros((s.n,2)) for k in ('pad','drum','mel','fx')};s.w=np.zeros((s.n,2));s.k=[]
    def add(s,bus,x,t,g=1.0,pan=0.0,send=0.0):
        i=int(t*SR)
        if i>=s.n: return
        if i<0: x=x[-i:];i=0
        x=x[:s.n-i]
        st=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.414*g if x.ndim==1 else x*g
        s.b[bus][i:i+len(x)]+=st;s.w[i:i+len(x)]+=st*send
    def out(s,path,fade=.7,zitto=()):
        t=ar(s.n);duck=np.ones(s.n)
        for tk in s.k:
            i=int(tk*SR);m=min(s.n-i,int(.5*SR))
            if m>0: duck[i:i+m]*=1-.55*np.exp(-ar(m)/.16)
        dry=s.b['pad']*duck[:,None]+s.b['drum']+s.b['mel']+s.b['fx']
        irn=int(2.6*SR);ir=rng.normal(0,1,(irn,2))*np.exp(-ar(irn)/.62)[:,None];k=np.ones(12)/12
        ir=np.stack([np.convolve(ir[:,c],k,'same') for c in (0,1)],1);ir[:int(.012*SR)]=0
        M=1<<int(np.ceil(np.log2(s.n+irn)));wet=np.stack([np.fft.irfft(np.fft.rfft(s.w[:,c],M)*np.fft.rfft(ir[:,c],M),M)[:s.n] for c in (0,1)],1)
        wet/=max(1e-9,np.abs(wet).max());y=dry+wet*.5*np.abs(s.w).max()
        y*=.15/max(1e-9,np.sqrt((y**2).mean()));y=np.tanh(y*1.25)/np.tanh(1.25)*.92
        y*=min(1.0,.89/max(1e-9,float(np.abs(y).max())));y*=np.clip(t/.03,0,1)[:,None]*np.clip((s.n/SR-t)/fade,0,1)[:,None]
        for z0,z1 in zitto: y*=np.where((t>=z0)&(t<z1),np.maximum(0,1-(t-z0)/.012),1)[:,None]
        with wave.open(path,'wb') as w:
            w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes())
        return float(np.abs(y).max()),float(np.sqrt((y**2).mean()))
def groove(m,t0,t1,bpm,arp=True,hats=True,start_chord=0,lvl=1.0):
    beat=60/bpm;bar=beat*4;nb=int(np.ceil((t1-t0)/bar))
    for b in range(nb):
        tb=t0+b*bar;names,root,ap=CH[(start_chord+b)%4];d=min(bar,t1-tb)
        if d<=.2: break
        m.add('pad',pad(names,d+1.1,att=.25 if b else .5,rel=1.2),tb,.85*lvl,send=.35)
        m.add('drum',sub(root,d),tb,.3*lvl)
        for q in range(8):
            tq=tb+q*beat/2
            if tq>=t1-.05: break
            if q in (0,4): m.add('drum',kick(),tq,.7*lvl if q==0 else .55*lvl);m.k.append(tq)
            if hats and q%2==1: m.add('drum',hat(.035),tq,.5*lvl,pan=.3 if q%4==1 else -.3,send=.1)
            if arp:
                f=N[ap[q%4]]*(2 if q in (3,6) else 1);x=pluck(f)
                m.add('mel',x,tq,.34*lvl,pan=-.45,send=.5);m.add('mel',x,tq+beat*.75,.15*lvl,pan=.55,send=.6);m.add('mel',x,tq+beat*1.5,.075*lvl,pan=-.55,send=.6)
def final(m,t,chord=0):
    m.add('fx',boom(),t,.8);m.k.append(t)
    for i,nm in enumerate(('A3','E4','A4','C5','E5')): m.add('mel',bell(N[nm],3.4,.8),t+.012*i,.3,pan=(-.6,.5,-.2,.6,0)[i],send=.9)
    m.add('pad',pad(CH[chord][0],max(.5,m.n/SR-t+.2),att=.4,rel=1.6),t,.9,send=.5)
def filtra(x,fc):                                                    # passa-basso che si muove (due poli), fc: un valore per campione
    a=1-np.exp(-2*np.pi*np.clip(fc,20,16000)/SR);y=np.zeros(len(x));s=z=0.0
    for i in range(len(x)):
        s+=a[i]*(x[i]-s);z+=a[i]*(s-z);y[i]=z
    return y
def trapano(k,fps):
    n=int(len(k)/fps*SR);t=ar(n);v=np.interp(t,np.arange(len(k))/fps,np.clip(k,0,1));q=26*np.sin(2*np.pi*8.5*t)+14*np.sin(2*np.pi*2.3*t);m=2**(q/1200)
    f1=np.cumsum(2740*m)/SR;f2=np.cumsum(5490*m)/SR;saw=2*(f1%1)-1;tri=2*np.abs(2*(f2%1)-1)-1;r=rng.normal(0,1,n);r=np.diff(r,prepend=0)
    return filtra(.34*saw+.62*tri+.12*np.sin(2*np.pi*f2*1.497)+.16*r,520+9500*v**1.3)*v**1.6
def mare(d):
    n=int(d*SR);t=ar(n);o=[]
    for p in (0,1.3):
        x=rng.normal(0,1,n);on=.5+.5*np.sin(2*np.pi*.17*t+p);on2=.5+.5*np.sin(2*np.pi*.29*t+2+p);o.append(filtra(x,260+900*on**2)*(.5+1.0*on)+np.diff(filtra(x,np.full(n,5200.)),prepend=0)*2.0*on2**3)
    return np.stack(o,1)*np.clip(np.minimum(t/.6,(d-t)/.9),0,1)[:,None]
def legno(f=900):
    t=ar(int(.12*SR));return (np.sin(2*np.pi*f*t)*np.exp(-t/.012)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t/.006)+rng.normal(0,1,len(t))*np.exp(-t/.002)*.3)*np.minimum(1,t/.0008)
def bussa():
    t=ar(int(.3*SR));return (np.sin(2*np.pi*128*t)*np.exp(-t/.05)+.7*np.sin(2*np.pi*214*t)*np.exp(-t/.032)+.35*np.sin(2*np.pi*415*t)*np.exp(-t/.014)+rng.normal(0,1,len(t))*np.exp(-t/.004)*.35)*np.minimum(1,t/.0006)
def rullo(d):
    n=int(d*SR);t=ar(n);p=t/d;x=rng.normal(0,1,n);y=filtra(x,900+1500*np.sin(np.pi*p)+500*np.sin(2*np.pi*3.4*t));y-=filtra(y,np.full(n,260.));return y*np.sin(np.pi*p)**.6*(.75+.25*np.sin(2*np.pi*3.4*t))
def colonna(C):
    m=Mix(C['dura']);B=C.get('bpm',100)
    for a,b,k in C.get('tappeto',[]): m.add('pad',pad(CH[k][0],b-a+.8,att=min(.9,(b-a)/3),rel=.9),a,.85,send=.5);m.add('drum',sub(CH[k][1],b-a),a,.16)
    if C.get('base'): groove(m,C['base'][0],C['base'][1],B,lvl=C.get('forza',.9),start_chord=C.get('accordo',0))
    for c in C.get('tagli',[]): m.add('fx',whoosh(.5),c-.42,.36,send=.25)
    for i,c in enumerate(C.get('tocchi',[])): m.add('mel',pop(520 if i%2==0 else 430,940 if i%2==0 else 760),c,.42,pan=.3 if i%2 else -.3,send=.5)
    for i,c in enumerate(C.get('vetro',[])): m.add('mel',bell(N[('E5','A5','G5','D5')[i%4]]*2,1.8,.35),c,.16,pan=(-.4,.4,-.1,.2)[i%4],send=.9)
    L_=C.get('legno',[])
    for i,c in enumerate(L_): m.add('mel',legno(560+30*i),c,.62,pan=-.25+.5*(i%2),send=.45)
    for c in C.get('bussa',[]): m.add('drum',bussa(),c,.9,send=.35)
    for c,d in C.get('rullo',[]): m.add('fx',rullo(d),c,.5,pan=-.2,send=.15)
    if C.get('mare'): m.add('fx',mare(C['mare'][1]-C['mare'][0]),C['mare'][0],.5)
    if C.get('trapano'): m.add('fx',trapano(C['trapano']['k'],C['trapano'].get('fps',30)),0,.62)
    if C.get('fine') is not None: m.add('fx',sweep(.5,True,300,5000),C['fine']-.5,.3,send=.3);final(m,C['fine'])
    pk,rms=m.out(C['file'],zitto=C.get('zitto',[]));print(C['file'],'durata %.2f'%(m.n/SR),'picco %.2f'%pk,'rms %.3f'%rms)
if __name__=='__main__':
    if len(sys.argv)<2 or sys.argv[1] in('-h','--help'):print(__doc__);sys.exit()
    colonna(json.load(open(sys.argv[1])))
