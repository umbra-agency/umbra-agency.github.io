#!/usr/bin/env python3
"""Filma una pagina mentre un dito la usa. L'orologio della pagina lo muove lo script, un fotogramma alla volta:
il video esce liscio anche se il computer è lento e le scene 3D sono pesanti.

  python3 gira.py storia.json                    tutti i fotogrammi, in /tmp/gira/<nome>/
  python3 gira.py storia.json --prova 0.5,2,4.5  solo quei secondi, in un foglio da guardare: /tmp/gira/<nome>-prova.jpg

La storia:
{"nome":"dentista","pagina":"lead/low-street-dental","durata":10,
 "azioni":[{"t":0.8,"arco":"#ma","da":135,"a":-135,"dura":2.4},      il dito gira intorno al centro (gradi, 0 = in alto)
           {"t":4.0,"scorri":"#desk","dura":1.1},                     porta l'elemento in alto (o un numero di pixel); "scarto":-20 per lasciare aria
           {"t":5.6,"tocca":"[data-v=pond]"},                         un tocco; "punto":[.5,.5] dentro l'elemento
           {"t":7.0,"trascina":"#cv","da":[.2,.5],"a":[.8,.5],"dura":1.5},
           {"t":9.0,"js":"document.body.classList.add('x')"}],
           "morbido":false su scorri, trascina e arco: velocità costante, per far leggere quello che cambia strada facendo
 "segna":"document.querySelector('#ma').getAttribute('aria-valuenow')"}   un valore letto a ogni fotogramma (serve per il suono)

Campi in più: "data" "2027-01-08T11:20" (la pagina crede che sia quel giorno), "larga" 390, "alta" 844, "scala" 1.6, "fps" 30, "lingua" "it-IT", "prima" (js da eseguire prima di girare),
"nomi" {"Nome vero":"Nome inventato"}, "dito" false per non mostrarlo, "avvio" secondi di pagina prima del primo fotogramma (1.5).
"""
import sys,os,json,asyncio,io,math,time,threading,functools,http.server,socketserver,shutil
import signal
if hasattr(signal,'SIGPIPE'):signal.signal(signal.SIGPIPE,signal.SIG_DFL)
from playwright.async_api import async_playwright

def radice():
    d=os.path.dirname(os.path.abspath(__file__))
    while d!='/':
        if os.path.isdir(os.path.join(d,'lead','lib')):return d
        d=os.path.dirname(d)
    return os.environ.get('UMBRA_REPO') or os.getcwd()
R=radice()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
class Srv(socketserver.ThreadingTCPServer):
    daemon_threads=True
    def handle_error(s,*a):pass
GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars','--font-render-hinting=none','--autoplay-policy=no-user-gesture-required']

# L'orologio finto: performance.now, Date, requestAnimationFrame, timer e animazioni CSS vanno avanti solo con __passo(ms)
OROLOGIO=r"""(()=>{if(window.__passo)return;let T=0,id=1;const D0=Date.now(),RD=Date;let raf=[];const tm=new Map();
Object.defineProperty(performance,'now',{value:()=>T,configurable:true});
class VD extends RD{constructor(...a){if(a.length)super(...a);else super(D0+T)}static now(){return D0+T}}window.Date=VD;
window.requestAnimationFrame=f=>{const i=id++;raf.push([i,f]);return i};window.cancelAnimationFrame=i=>{raf=raf.filter(r=>r[0]!==i)};
window.setTimeout=(f,d,...a)=>{const i=id++;tm.set(i,{t:T+Math.max(0,+d||0),f,a});return i};window.setInterval=(f,d,...a)=>{const i=id++;tm.set(i,{t:T+Math.max(1,+d||1),p:Math.max(1,+d||1),f,a});return i};
window.clearTimeout=window.clearInterval=i=>{tm.delete(i)};
Element.prototype.setPointerCapture=function(){};Element.prototype.releasePointerCapture=function(){};
const an=new WeakMap();
window.__passo=dt=>{const fine=T+dt;for(let n=0;n<4000;n++){let b=null,bi=0;for(const [i,x] of tm)if(x.t<=fine&&(!b||x.t<b.t)){b=x;bi=i}if(!b)break;T=Math.max(T,b.t);if(b.p)b.t+=b.p;else tm.delete(bi);try{typeof b.f==='function'?b.f(...b.a):(0,eval)(b.f)}catch(e){console.error(e)}}
 T=fine;const q=raf;raf=[];for(const r of q)try{r[1](T)}catch(e){console.error(e)}
 for(const a of document.getAnimations()){let s=an.get(a);if(!s){s={da:+a.currentTime||0,t0:T-dt};an.set(a,s);try{a.pause()}catch(e){}}const c=s.da+(T-s.t0)*(a.playbackRate||1);let fn=Infinity;try{fn=a.effect.getComputedTiming().endTime}catch(e){}try{if(c>=fn){a.finish()}else a.currentTime=c}catch(e){}}};
})()"""
DITO=r"""(()=>{const d=document.createElement('div');d.id='__dito';d.style.cssText='position:fixed;left:0;top:0;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;z-index:2147483647;pointer-events:none;opacity:0;background:radial-gradient(circle,rgba(255,255,255,.72) 0 38%,rgba(255,255,255,.34) 62%,rgba(255,255,255,.16));box-shadow:0 0 0 1.5px rgba(255,255,255,.75),0 0 0 3.5px rgba(20,16,24,.3),0 8px 22px rgba(0,0,0,.4)';document.documentElement.appendChild(d);
window.__metti=(x,y,g,o)=>{d.style.transform='translate('+x+'px,'+y+'px) scale('+(g?.8:1)+')';d.style.opacity=o}})()"""
NOMI=r"""n=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){let t=x.nodeValue;for(const k in n)t=t.split(k).join(n[k]);if(t!==x.nodeValue)x.nodeValue=t}}"""
def io3(x):return 4*x*x*x if x<.5 else 1-(-2*x+2)**3/2
def piana(x):return x-math.sin(2*math.pi*x)/(2*math.pi)*.6                # parte e arriva dolce, in mezzo è costante
def out(x):return 1-(1-x)**3

async def gira(S,prova=None):
    W,A,sc,fps=S.get('larga',390),S.get('alta',844),S.get('scala',1.6),S.get('fps',30)
    N=int(round(S['durata']*fps));az=sorted(S.get('azioni',[]),key=lambda a:a['t']);nome=S['nome'];D='/tmp/gira/'+nome
    if prova is None:shutil.rmtree(D,ignore_errors=True);os.makedirs(D)
    else:os.makedirs('/tmp/gira',exist_ok=True)
    srv=Srv(('127.0.0.1',0),functools.partial(H,directory=R));threading.Thread(target=srv.serve_forever,daemon=True).start()
    pag=S['pagina'];url=pag if pag.startswith('http') else 'http://127.0.0.1:%d/%s'%(srv.server_address[1],pag.strip('/')+('' if pag.endswith('.html') else '/'));url+=('&' if '?' in url else '?')+'nointro'
    segni=[];err=[];foto={}
    async with async_playwright() as p:
        li=S.get('lingua','it-IT')                                    # le date si scrivono come sul telefono di chi guarda
        b=await p.chromium.launch(args=GL+['--lang='+li],env=dict(os.environ,LANGUAGE=li.replace('-','_'),LANG=li.replace('-','_')+'.UTF-8'));c=await b.new_context(viewport={'width':W,'height':A},device_scale_factor=sc,is_mobile=W<600,has_touch=W<600,locale=S.get('lingua','it-IT'),timezone_id=S.get('fuso','Europe/Rome'))
        oro=OROLOGIO
        if S.get('data'):                                            # la pagina crede che sia quel giorno: utile per i video da mandare più avanti
            import datetime,zoneinfo
            ms=int(datetime.datetime.fromisoformat(S['data']).replace(tzinfo=zoneinfo.ZoneInfo(S.get('fuso','Europe/Rome'))).timestamp()*1000);oro=oro.replace('D0=Date.now()','D0=%d'%ms)
        await c.add_init_script(oro);g=await c.new_page()
        g.on('pageerror',lambda e:err.append(str(e)[:160]));g.on('console',lambda m:err.append(m.text[:160]) if m.type=='error' and 'favicon' not in m.text else None)
        await g.goto(url,wait_until='load')
        try:await g.wait_for_load_state('networkidle',timeout=8000)
        except Exception:pass
        await g.add_style_tag(content='.u-tag,.u-intro{display:none!important}html{scroll-behavior:auto!important}');await g.evaluate('document.fonts.ready')
        if S.get('nomi'):await g.evaluate(NOMI,S['nomi'])
        await g.evaluate(DITO)
        for _ in range(int(S.get('avvio',1.5)*30)):await g.evaluate('__passo(33.34)')
        if S.get('prima'):
            await g.evaluate(S['prima'])
            for _ in range(20):await g.evaluate('__passo(33.34)')
        async def ret(sel):
            r=await g.evaluate("s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height]}",sel)
            if not r:raise SystemExit('Non trovo «%s» nella pagina'%sel)
            return r
        d={'x':W*.62,'y':A*1.04,'o':0,'giu':False};corr=None;cop=[]   # il dito; l'azione in corso
        AV=.42;mani=[a for a in az if any(k in a for k in('tocca','trascina','arco'))]
        def punto(a,r,q):
            if 'arco' in a:
                an=math.radians(a['da']+(a['a']-a['da'])*q);ra=min(r[2],r[3])/2*a.get('raggio',.78);return r[0]+r[2]/2+math.sin(an)*ra,r[1]+r[3]/2-math.cos(an)*ra
            if 'trascina' in a:return r[0]+r[2]*(a['da'][0]+(a['a'][0]-a['da'][0])*q),r[1]+r[3]*(a['da'][1]+(a['a'][1]-a['da'][1])*q)
            u=a.get('punto',[.5,.5]);return r[0]+r[2]*u[0],r[1]+r[3]*u[1]
        def dura(a):return a.get('dura',.14 if 'tocca' in a else 1.0)
        t0=time.time();voglio=None if prova is None else {int(round(t*fps)):t for t in prova}
        for k in range(N if voglio is None else max(voglio)+1):
            t=k/fps
            for a in az:                                                  # scorrimenti e script
                if 'scorri' in a and a['t']<=t<=a['t']+dura(a)+1/fps:
                    if '_da' not in a:
                        a['_da']=await g.evaluate('scrollY');v=a['scorri']
                        a['_a']=float(v) if isinstance(v,(int,float)) else a['_da']+(await ret(v))[1]+a.get('scarto',0)
                        a['_a']=max(0,min(a['_a'],await g.evaluate('document.documentElement.scrollHeight-innerHeight')))
                    y=a['_da']+(a['_a']-a['_da'])*(io3 if a.get('morbido',True) else piana)(min(1,(t-a['t'])/dura(a)));await g.evaluate("y=>{scrollTo(0,y);dispatchEvent(new Event('scroll'));document.dispatchEvent(new Event('scroll'))}",y)
                if 'js' in a and not a.get('_ok') and t>=a['t']:a['_ok']=1;await g.evaluate(a['js'])
            pr=next((a for a in mani if t<=a['t']+dura(a)+1/fps),None)     # il dito: si avvicina, preme, va, lascia
            if pr:
                s=pr['t']
                if t>=s-AV and '_r' not in pr:pr['_r']=await ret(pr.get('tocca') or pr.get('trascina') or pr.get('arco'));pr['_v']=(d['x'],d['y'])
                if '_r' in pr:
                    if t<s:
                        x1,y1=punto(pr,pr['_r'],0);q=out(max(0,(t-(s-AV))/AV));d['x']=pr['_v'][0]+(x1-pr['_v'][0])*q;d['y']=pr['_v'][1]+(y1-pr['_v'][1])*q;d['o']=min(1,d['o']+.16)
                    else:
                        if 'tocca' in pr:pr['_r']=pr['_r'] if d['giu'] else await ret(pr['tocca'])
                        q=min(1,(t-s)/dura(pr));q=(io3 if pr.get('morbido',True) else piana)(q);d['x'],d['y']=punto(pr,pr['_r'],q);await g.mouse.move(d['x'],d['y'])
                        if not d['giu'] and not pr.get('_su'):await g.mouse.down();d['giu']=True
                        if t>=s+dura(pr) and d['giu']:await g.mouse.up();d['giu']=False;pr['_su']=1
                else:d['o']=max(0,d['o']-(.05 if s-t>1.1 else 0))
            else:d['o']=max(0,d['o']-.07)
            if S.get('dito',True):await g.evaluate('v=>__metti(...v)',[d['x'],d['y'],d['giu'],round(d['o'],3)])
            await g.evaluate('ms=>__passo(ms)',1000/fps)
            if S.get('segna'):segni.append(await g.evaluate(S['segna']))
            if voglio is None or k in voglio:
                buf=await g.screenshot(type='jpeg',quality=91)
                if voglio is None:open('%s/f%05d.jpg'%(D,k),'wb').write(buf)
                else:foto[k]=buf
            if voglio is None and k and k%90==0:print('%s %d/%d  %.0f s'%(nome,k,N,time.time()-t0),flush=True)
        await b.close()
    if err:print('ERRORI',nome,sorted(set(err))[:5])
    if voglio is None:
        json.dump({'nome':nome,'fps':fps,'n':N,'segni':segni,'azioni':[{q:v for q,v in a.items() if q[0]!='_'} for a in az]},open(D+'/tempi.json','w'));print('%s: %d fotogrammi in %.0f s → %s'%(nome,N,time.time()-t0,D))
    else:
        from PIL import Image,ImageDraw
        im=[Image.open(io.BytesIO(foto[k])).convert('RGB') for k in sorted(foto)];h=760;im=[i.resize((round(i.width*h/i.height),h)) for i in im];o=Image.new('RGB',(sum(i.width+8 for i in im),h+22),'#777');x=0
        for i,k in zip(im,sorted(foto)):o.paste(i,(x,22));ImageDraw.Draw(o).text((x+4,5),'%.1f s'%(k/fps),fill='#fff');x+=i.width+8
        o.save('/tmp/gira/%s-prova.jpg'%nome,quality=84);print('guarda /tmp/gira/%s-prova.jpg'%nome,o.size,'%.0f s'%(time.time()-t0))
    if segni and voglio is not None:print('segni',[segni[k] for k in sorted(foto)])
if __name__=='__main__':
    if len(sys.argv)<2 or sys.argv[1] in('-h','--help'):print(__doc__);sys.exit()
    S=json.load(open(sys.argv[1]));pv=None
    if '--prova' in sys.argv:pv=[float(x) for x in sys.argv[sys.argv.index('--prova')+1].split(',')]
    asyncio.run(gira(S,pv))
