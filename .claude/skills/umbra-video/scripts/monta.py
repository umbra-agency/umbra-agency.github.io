#!/usr/bin/env python3
"""Monta le riprese di gira.py in un video verticale 1080×1920 e ci mette il suono.

  python3 monta.py reel.json                     → <cartella>/<nome>.mp4 e <nome>-copertina.jpg
  python3 monta.py reel.json --prova 0.5,3,6     → /tmp/gira/<nome>-montaggio.jpg
  python3 monta.py reel.json --copertina 3.6     → rifà solo la copertina, da quel secondo

{"nome":"umbra-reel-dentista","etichetta":"Concept work","cartella":"/percorso/uscita","copertina":2.4,
 "scene":[{"clip":"dentista","da":0,"dura":9,"nota":"Concept site, fictional brand",
           "titoli":[{"t":0,"h":"A dentist’s site|*that starts loud.*"},{"t":4.5,"h":"…"}],
           "camera":[[0,1],[4,1.06,-10]]},
          {"fine":true,"dura":2.4,"titolo":"See yours|*before you pay.*","bottone":"DM us “PREVIEW”","nota":"Free preview"}],
 "suono":"/percorso/traccia.wav"}

clip: il nome della storia girata. da: da che secondo della ripresa si parte. velo: velocità (1 = com'è).
vista: "vicina" ingrandisce un punto ("fuoco":[0.5,0.6], "zoom":1.75). monitor: {"clip":"dentista-pc","da":0} mette lo schermo grande dietro il telefono.
giostra: [["dentista",20],["barca",120]] al posto di clip: i telefoni girano, ognuno fermo su quel fotogramma. timbro: {"t":1.2,"h":"Concept","rosso":true}.
"pillola":"DM us *PREVIEW* · it’s free" resta in basso fino alla scheda finale (con "telefono":500).
titoli: | va a capo, *…* in corsivo argento. camera: [secondo, ingrandimento, spostamento in verticale].
"stile":"pieno" toglie telefono e testi: resta la pagina a tutto schermo, per il video da mandare al titolare ("firma": riga in fondo).
"""
import sys,os,json,asyncio,io,subprocess,threading,http.server,socketserver,time
import signal
if hasattr(signal,'SIGPIPE'):signal.signal(signal.SIGPIPE,signal.SIG_DFL)
from playwright.async_api import async_playwright
Q=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));A=os.path.join(Q,'assets')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def translate_path(s,p):
        p=p.split('?')[0].split('#')[0].lstrip('/')
        return '/tmp/gira/'+p[5:] if p.startswith('gira/') else os.path.join(A,p[2:] if p.startswith('a/') else p)
class Srv(socketserver.ThreadingTCPServer):
    daemon_threads=True
    def handle_error(s,*a):pass
async def main(D,prova):
    srv=Srv(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start();fps=D.setdefault('fps',30);err=[]
    for s in D['scene']:
        if 'clip' in s:
            f=[x for x in os.listdir('/tmp/gira/'+s['clip']) if x.endswith('.jpg')] if os.path.isdir('/tmp/gira/'+s['clip']) else []
            if not f and prova is None:raise SystemExit('Manca la ripresa «%s»: prima gira.py'%s['clip'])
            s['max']=max(0,len(f)-1)
        if 'monitor' in s:s['monitor']['max']=max(0,len([x for x in os.listdir('/tmp/gira/'+s['monitor']['clip']) if x.endswith('.jpg')])-1)
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--font-render-hinting=none','--hide-scrollbars']);W=1080
        if D.get('stile')=='pieno':                                        # la forma del telefono, non 9:16: la pagina non si deforma
            from PIL import Image
            w,h=Image.open('/tmp/gira/%s/f00000.jpg'%D['scene'][0]['clip']).size;W=round(1920*w/h/2)*2
        g=await b.new_page(viewport={'width':W,'height':1920});g.on('pageerror',lambda e:err.append(str(e)[:160]))
        await g.goto('http://127.0.0.1:%d/montaggio.html'%srv.server_address[1]);r=await g.evaluate('d=>monta(d)',D);dur=r['dur']
        for a in r['avvisi']:print('TITOLO FUORI MISURA:',a)
        if prova is not None:
            from PIL import Image
            im=[]
            for t in prova:await g.evaluate('t=>seek(t)',t);im.append(Image.open(io.BytesIO(await g.screenshot(type='jpeg',quality=88))).convert('RGB').resize((W*768//1920,768)))
            o=Image.new('RGB',(440*len(im),768),'#777')
            for i,m in enumerate(im):o.paste(m,(i*440,0))
            o.save('/tmp/gira/%s-montaggio.jpg'%D['nome'],quality=86);print('guarda /tmp/gira/%s-montaggio.jpg'%D['nome'],'durata %.2f'%dur)
        elif '--copertina' in sys.argv:
            u=os.path.join(D.get('cartella','.'),D['nome']);await g.evaluate('t=>seek(t)',float(sys.argv[sys.argv.index('--copertina')+1]));await g.screenshot(path=u+'-copertina.jpg',type='jpeg',quality=92);print(u+'-copertina.jpg')
        else:
            C=D.get('cartella','.');os.makedirs(C,exist_ok=True);u=os.path.join(C,D['nome']);N=int(round(dur*fps));t0=time.time()
            su=D.get('suono');cmd=['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-']+(['-i',su] if su else [])+['-vf','scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf',str(D.get('crf',18)),'-profile:v','high','-level','4.2','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv']+(['-c:a','aac','-b:a','192k','-shortest'] if su else [])+['-movflags','+faststart',u+'.mp4']
            ff=subprocess.Popen(cmd,stdin=subprocess.PIPE)
            for k in range(N):
                await g.evaluate('t=>seek(t)',k/fps);ff.stdin.write(await g.screenshot(type='jpeg',quality=95))
                if k and k%120==0:print('%s %d/%d  %.0f s'%(D['nome'],k,N,time.time()-t0),flush=True)
            ff.stdin.close();ff.wait();await g.evaluate('t=>seek(t)',D.get('copertina',min(2.5,dur/3)));await g.screenshot(path=u+'-copertina.jpg',type='jpeg',quality=92)
            print('%s.mp4  %.1f s  %.1f MB  fatto in %.0f s'%(u,dur,os.path.getsize(u+'.mp4')/1e6,time.time()-t0))
        await b.close()
    if err:print('ERRORI',sorted(set(err))[:5])
if __name__=='__main__':
    if len(sys.argv)<2 or sys.argv[1] in('-h','--help'):print(__doc__);sys.exit()
    asyncio.run(main(json.load(open(sys.argv[1])),[float(x) for x in sys.argv[sys.argv.index('--prova')+1].split(',')] if '--prova' in sys.argv else None))
