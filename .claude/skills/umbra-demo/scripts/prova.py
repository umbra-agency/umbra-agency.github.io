#!/usr/bin/env python3
"""Prova una pagina del repo senza metterla online.

  prova.py provini <cartella> [m|d|md] [scatti] ["js"]      foglio provini telefono e computer, errori, scroll orizzontale
  prova.py passi   <cartella> "js1||js2||js3" [largh alt]   una foto dopo ogni azione (vuoto = solo guardare)
  prova.py stress  <cartella>                               riempie i campi con i dati peggiori e guarda cosa si rompe
  prova.py og      <cartella> ["js"]                        fa og.jpg 1200x630, l'immagine che si vede su WhatsApp

La cartella parte dalla radice del repo: lead/nome-locale. Le immagini finiscono in /tmp/prova.
ATTESA=ms cambia la pausa tra i passi (di serie 1500). ROOT=percorso se il repo non viene trovato da solo."""
import sys, os, io, math, asyncio, threading, functools, http.server, socketserver
from PIL import Image
from playwright.async_api import async_playwright

def radice():
    if os.environ.get('ROOT'): return os.environ['ROOT']
    d = os.getcwd()
    while d != '/':
        if os.path.exists(f'{d}/lead/lib/u2.js'): return d
        d = os.path.dirname(d)
    for d in ('/home/claude/umbra-agency.github.io', os.path.expanduser('~/umbra-agency.github.io')):
        if os.path.exists(f'{d}/lead/lib/u2.js'): return d
    sys.exit('Repo non trovato: mettiti nella sua cartella o usa ROOT=/percorso')

ROOT = radice(); OUT = '/tmp/prova'; os.makedirs(OUT, exist_ok=True)
GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars']
FUORI = '''()=>{const W=innerWidth,o=[];if(document.documentElement.scrollWidth>W+1)document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();
 if(r.right>W+2&&r.width>0&&getComputedStyle(e).position!=='fixed'){let p=e.parentElement,c=false;while(p&&p!==document.body){if(/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX)){c=true;break}p=p.parentElement}
 if(!c)o.push(e.tagName.toLowerCase()+'.'+(e.className.baseVal??e.className)+' '+Math.round(r.right))}});return [document.documentElement.scrollWidth,o.slice(0,6)]}'''
TAGLIATI = '''()=>{const o=[];document.querySelectorAll('h1,h2,h3,p,span,b,button,a,small,td,li,output').forEach(e=>{if(!e.textContent.trim()||e.children.length>3)return;const s=getComputedStyle(e);
 if((s.overflowX==='hidden'||s.textOverflow==='ellipsis')&&e.scrollWidth>e.clientWidth+2)o.push('tagliato: '+e.textContent.trim().slice(0,46));
 if(e.children.length||s.position==='fixed'||s.visibility==='hidden'||+s.opacity===0)return;let p=e,sc=false;while(p&&p!==document.body){const q=getComputedStyle(p);if(/auto|scroll/.test(q.overflowX)||p.getAttribute('aria-hidden')==='true')sc=true;p=p.parentElement}if(sc)return;
 const g=document.createRange();g.selectNodeContents(e);const r=[...g.getClientRects()].reduce((m,x)=>Math.max(m,x.right),0);if(r>innerWidth-3)o.push('tocca il bordo destro: '+e.textContent.trim().slice(0,46))});return [...new Set(o)].slice(0,10)}'''
PEGGIO = '''()=>{const nomi=["Maria Antonietta Di Gianfilippo","Jo","Osteria della Buona Accoglienza"];let k=0;const f=(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};
 document.querySelectorAll('input,textarea').forEach(e=>{const t=e.type;if(t==='range')f(e,e.max);else if(t==='number')f(e,e.max||'1284');else if(t==='date')f(e,e.max||'2027-09-29');else if(['text','search',''].includes(t)||e.tagName==='TEXTAREA'){let v=nomi[k++%3];if(e.maxLength>0)v=v.slice(0,e.maxLength);f(e,v)}});
 document.querySelectorAll('.b-g--piu .b-o[aria-pressed=false]').forEach(b=>b.click());return k+' campi riempiti'}'''

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def servi():
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    s = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT))
    threading.Thread(target=s.serve_forever, daemon=True).start(); return s.server_address[1]
async def browser(pw):
    for x in (None, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'):
        try: return await pw.chromium.launch(executable_path=x, args=GL) if x else await pw.chromium.launch(args=GL)
        except Exception: continue
    sys.exit('Manca Chromium: python3 -m playwright install chromium')
async def apri(b, port, cart, W, Hh, scala=1.0, tel=False):
    c = await b.new_context(viewport={'width': W, 'height': Hh}, device_scale_factor=scala, is_mobile=tel, has_touch=tel, locale='it-IT', timezone_id='Europe/Rome')
    pg = await c.new_page(); er = []
    pg.on('console', lambda x: er.append(x.text[:220]) if x.type == 'error' and 'ERR_TUNNEL' not in x.text else None)
    pg.on('pageerror', lambda x: er.append('ERRORE JS: ' + str(x)[:300]))
    pg.on('requestfailed', lambda r: er.append('MANCA: ' + r.url.split('127.0.0.1')[-1][:120]) if '127.0.0.1' in r.url else None)
    pg.on('response', lambda r: er.append('404: ' + r.url.split('127.0.0.1')[-1][:120]) if r.status == 404 and '127.0.0.1' in r.url else None)
    await pg.goto(f'http://127.0.0.1:{port}/{cart.strip("/")}/?nointro', wait_until='load'); await pg.wait_for_timeout(1700)
    return c, pg, er
def griglia(ims, cols, tw, f):
    w, h = ims[0].size; th = round(tw * h / w); r = math.ceil(len(ims) / cols)
    o = Image.new('RGB', (cols * (tw + 8), r * (th + 8)), '#888')
    for i, im in enumerate(ims): o.paste(im.resize((tw, th), Image.LANCZOS), (i % cols * (tw + 8) + 4, i // cols * (th + 8) + 4))
    o.save(f, quality=84); print('   guarda', f, o.size)
async def scatto(pg): return Image.open(io.BytesIO(await pg.screenshot(type='jpeg', quality=84))).convert('RGB')
async def rapporto(pg, er, W, chi):
    ov = await pg.evaluate(FUORI); h = await pg.evaluate('document.documentElement.scrollHeight')
    print(f'[{chi}] altezza {h} · larghezza {ov[0]} su {W} {"ESCE: " + str(ov[1]) if ov[0] > W + 1 else "ok"} · errori {len(er)}', er[:6] or ''); return h

async def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    cmd, cart = sys.argv[1], sys.argv[2].strip('/'); A = sys.argv[3:]; att = int(os.environ.get('ATTESA', '1500')); port = servi(); nome = cart.replace('/', '_')
    if not os.path.exists(f'{ROOT}/{cart}/index.html'): sys.exit(f'Non trovo {cart}/index.html in {ROOT}')
    async with async_playwright() as pw:
        b = await browser(pw)
        if cmd == 'provini':
            modi = A[0] if A else 'md'; n = int(A[1]) if len(A) > 1 else 8; js = A[2] if len(A) > 2 else ''
            for m in modi:
                W, Hh = (390, 844) if m == 'm' else (1440, 900)
                c, pg, er = await apri(b, port, cart, W, Hh, 1.5 if m == 'm' else 1, m == 'm')
                await pg.add_style_tag(content='.u-tag{display:none!important}')
                if js: print('js →', str(await pg.evaluate(js))[:900]); await pg.wait_for_timeout(att)
                h = await rapporto(pg, er, W, 'telefono' if m == 'm' else 'computer'); t = await pg.evaluate(TAGLIATI); print('  ', t) if t else None; ims = []
                for i in range(n):
                    await pg.evaluate(f'scrollTo(0,{round(i * max(0, h - Hh) / max(1, n - 1))})'); await pg.wait_for_timeout(420); ims.append(await scatto(pg))
                griglia(ims, min(n, 6 if m == 'm' else 3), 330 if m == 'm' else 640, f'{OUT}/{nome}_{m}.jpg'); await c.close()
        elif cmd == 'passi':
            J = (A[0] if A else '').split('||'); W = int(A[1]) if len(A) > 1 else 1440; Hh = int(A[2]) if len(A) > 2 else 860; tel = W < 600
            c, pg, er = await apri(b, port, cart, W, Hh, 1, tel); ims = []
            for i, j in enumerate(J):
                if j.strip():
                    try:
                        r = await pg.evaluate(j)
                        if r is not None: print(f'passo {i} →', str(r)[:400])
                    except Exception as e: print(f'passo {i} NON RIUSCITO:', str(e).split('\n')[0][:260])
                await pg.wait_for_timeout(att); ims.append(await scatto(pg))
            await rapporto(pg, er, W, 'passi'); griglia(ims, min(len(ims), 4 if tel else 2), 480 if tel else 960, f'{OUT}/passi.jpg')
        elif cmd == 'stress':
            for W, Hh, tel in ((360, 740, True), (1440, 900, False)):
                c, pg, er = await apri(b, port, cart, W, Hh, 1, tel); await pg.add_style_tag(content='.u-tag{display:none!important}')
                print(await pg.evaluate(PEGGIO)); await pg.wait_for_timeout(att); h = await rapporto(pg, er, W, f'stress {W}'); print('  ', await pg.evaluate(TAGLIATI) or 'nessun testo tagliato'); ims = []
                for i in range(6):
                    await pg.evaluate(f'scrollTo(0,{round(i * max(0, h - Hh) / 5)})'); await pg.wait_for_timeout(380); ims.append(await scatto(pg))
                griglia(ims, 6 if tel else 3, 320 if tel else 620, f'{OUT}/stress_{W}.jpg'); await c.close()
        elif cmd == 'og':
            c, pg, er = await apri(b, port, cart, 1200, 630); await pg.add_style_tag(content='.u-tag{display:none!important}'); await pg.wait_for_timeout(900)
            if A: await pg.evaluate(A[0]); await pg.wait_for_timeout(att)
            f = f'{ROOT}/{cart}/og.jpg'; await pg.screenshot(path=f, type='jpeg', quality=84); k = os.path.getsize(f) // 1024; print('guarda', f, k, 'KB', '· SOSPETTA: quasi vuota' if k < 18 else '', er[:3] or '')
        else: sys.exit(__doc__)
        await b.close()
asyncio.run(main())
