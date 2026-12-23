#!/usr/bin/env python3
"""Fa post, caroselli, storie, copertine e banner da un file JSON.

  grafica.py lavoro.json [cartella]     una immagine per tavola, più foglio.jpg con tutte in piccolo
  grafica.py lavoro.json --solo 3       rifà solo la tavola 3
  grafica.py --esempio                  stampa un lavoro d'esempio da copiare
  grafica.py --caratteri parola         cerca un carattere tra quelli del repo

Gli schemi e i campi sono in references/schemi.md."""
import sys, os, re, io, json, glob, base64, signal, asyncio, threading, functools, http.server, socketserver, unicodedata
if hasattr(signal, 'SIGPIPE'): signal.signal(signal.SIGPIPE, signal.SIG_DFL)
from PIL import Image, ImageDraw
from playwright.async_api import async_playwright
QUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FORMATI = {  # nome: larghezza, altezza, forma, scala
    'post': (1080, 1350, 'alto', 1), 'storia': (1080, 1920, 'storia', 1), 'quadrato': (1080, 1080, 'alto', .8), 'link': (1200, 630, 'largo', .62),
    'youtube': (1280, 720, 'largo', .7), 'copertina-fb': (1640, 720, 'largo', .7), 'banner': (1920, 640, 'largo', .63)}
ESEMPIO = {"nome": "umbra-prova", "formato": "post", "stile": "umbra", "tavole": [
    {"schema": "copertina", "sopra": "Per chi ha un locale", "titolo": "Il sito nuovo *prima di pagarlo.*", "pagina": "lead/umbra-usa", "etichetta": "Sito d'esempio"},
    {"schema": "numero", "numero": "1", "titolo": "Si apre, o se ne vanno.", "testo": "Chi cerca dal telefono decide in un paio di secondi."},
    {"schema": "elenco", "titolo": "Cosa trovate *dentro*", "voci": ["Foto e testi vostri", "Il bottone per scrivervi", "Privacy e cookie a posto"]},
    {"schema": "chiusura", "titolo": "Volete vedere *il vostro?*", "testo": "Una parola e il nome dell'attività.", "bottone": "Scrivi DEMO"}]}
GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', '--allow-file-access-from-files']
VIETATE = r"\b(eccellenz\w+|soluzion\w+|innovativ\w+|esperienza unica|valore aggiunto|a 360|scopri di più|non solo|porta il tuo business|next level|game.?changer|elevate|unlock|seamless)\b"
PROMESSE = r"(clienti garantit|contatti garantit|primi? (posto )?su google|raddoppi|triplic|\+\s?\d+\s?% (di )?(clienti|vendite|contatti)|risultati garantit)"

def radice():
    if os.environ.get('ROOT'): return os.environ['ROOT']
    d = os.getcwd()
    while d != '/':
        if os.path.exists(f'{d}/lead/lib/u2.js'): return d
        d = os.path.dirname(d)
    d = '/home/claude/umbra-agency.github.io'
    return d if os.path.exists(f'{d}/lead/lib/u2.js') else None
def lum(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]; return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
def contrasto(a, b): x, y = sorted((lum(a), lum(b)), reverse=True); return (x + .05) / (y + .05)
def carattere(nome):
    R = radice(); f = []
    if R: f = sorted(glob.glob(f'{R}/lead/lib/fonts/{nome}-normal.woff2') + glob.glob(f'{R}/lead/lib/fonts/{nome}-*-normal.woff2') + glob.glob(f'{R}/lead/lib/fonts/{nome}-italic.woff2') + glob.glob(f'{R}/lead/lib/fonts/{nome}-*-italic.woff2'))
    if not f: sys.exit(f'Carattere «{nome}» non trovato. Cercalo con: grafica.py --caratteri parola')
    o = []
    for x in f:
        m = re.search(r'-(\d{3})-(normal|italic)\.woff2$', x); o.append(f"@font-face{{font-family:'{nome}';src:url(file://{x});font-weight:{m[1] if m else '100 900'};font-style:{'italic' if x.endswith('italic.woff2') else 'normal'}}}")
    return ''.join(o)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def servi(d):
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    s = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(H, directory=d)); threading.Thread(target=s.serve_forever, daemon=True).start(); return s.server_address[1]
async def browser(pw):
    for x in (None, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'):
        try: return await pw.chromium.launch(executable_path=x, args=GL) if x else await pw.chromium.launch(args=GL)
        except Exception: continue
    sys.exit('Manca Chromium: python3 -m playwright install chromium')
def uri(im, q=92): b = io.BytesIO(); im.convert('RGB').save(b, 'JPEG', quality=q); return 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()
def telefono(im):
    """im: foto della pagina a 390 di larghezza. Sopra ci va la barra dell'ora, del colore del bordo alto."""
    im = im.convert('RGB'); r = im.crop((0, 0, im.width, 3)).resize((1, 1)).getpixel((0, 0)); h = '#%02x%02x%02x' % r; return dict(src=uri(im), bar=h, scuro=lum(h) < .4)
async def pagina(b, t, base, port, R):
    if t.get('immagine'):
        im = Image.open(os.path.join(base, t['immagine'])); w, a = im.size; a2 = round(w * 2.022); return telefono(im.crop((0, 0, w, min(a, a2))))
    p = t['pagina']; u = p if p.startswith('http') else f'http://127.0.0.1:{port}/{p.strip("/")}/?nointro'
    if not p.startswith('http') and not (R and os.path.exists(f'{R}/{p.strip("/")}/index.html')): sys.exit(f'Non trovo la pagina {p} nel repo')
    c = await b.new_context(viewport={'width': 390, 'height': 789}, device_scale_factor=2.6, is_mobile=True, has_touch=True, locale='it-IT', timezone_id='Europe/Rome'); pg = await c.new_page()
    try: await pg.goto(u, wait_until='load', timeout=25000)
    except Exception as e: sys.exit(f'La pagina non si apre da qui: {u}\n{str(e).splitlines()[0]}\nUsa "immagine": "schermata.png".')
    await pg.add_style_tag(content='.u-tag{display:none!important}'); await pg.wait_for_timeout(1500)
    if t.get('nomi'): await pg.evaluate("n=>{const w=document.createTreeWalker(document.body,4);let x;while(x=w.nextNode())for(const k in n)if(x.data.includes(k))x.data=x.data.split(k).join(n[k])}", t['nomi'])
    if t.get('js'): await pg.evaluate(t['js'])
    if t.get('scorri'):
        s = t['scorri']; await pg.evaluate("s=>typeof s==='number'?scrollTo(0,s):document.querySelector(s).scrollIntoView()", s)
    await pg.wait_for_timeout(int(t.get('attesa', 1300))); im = Image.open(io.BytesIO(await pg.screenshot(type='png'))); await c.close(); return telefono(im)

async def main():
    A = sys.argv[1:]
    if not A: sys.exit(__doc__)
    if A[0] == '--esempio': print(json.dumps(ESEMPIO, ensure_ascii=False, indent=1)); return
    if A[0] == '--caratteri':
        R = radice() or sys.exit('Repo non trovato'); n = sorted({re.sub(r'-(normal|italic|\d+-normal|\d+-italic)$', '', os.path.basename(f)[:-6]) for f in glob.glob(f'{R}/lead/lib/fonts/*.woff2')}); print(', '.join(x for x in n if len(A) < 2 or A[1].lower() in x)); return
    if not os.path.exists(A[0]): sys.exit(f'Non trovo {A[0]}')
    try: L = json.load(open(A[0]))
    except json.JSONDecodeError as e: sys.exit(f'{A[0]} non è un JSON valido: riga {e.lineno}, {e.msg}')
    base = os.path.dirname(os.path.abspath(A[0])); solo = int(A[A.index('--solo') + 1]) if '--solo' in A else 0
    out = next((a for a in A[1:] if not a.startswith('--') and not a.isdigit()), None) or os.path.join(base, L.get('nome', 'grafica')); os.makedirs(out, exist_ok=True)
    if L.get('formato', 'post') not in FORMATI: sys.exit('Formati: ' + ', '.join(FORMATI))
    W, Alt, forma, k = FORMATI[L.get('formato', 'post')]; st = L.get('stile', 'umbra'); C = dict(vw=round(W / k), vh=round(Alt / k), k=k, forma=forma, stile='umbra'); ff = ''; avv = []
    if isinstance(st, dict):
        fo, te, ac = st['fondo'], st['testo'], st['accento']; sa = st.get('su_accento', '#ffffff'); se = st.get('secondario', te); chiaro = lum(fo) > .4
        ff = carattere(st['titoli']) + (carattere(st['corpo']) if st['corpo'] != st['titoli'] else '')
        C.update(stile='cliente', nome=st.get('nome', ''), chiaro=chiaro, corsivo=st.get('corsivo', False), css=f"--fondo:{fo};--t:{te};--t2:{se};--t3:{se};--acc:{ac};--acct:{sa};--l:{te}26;--ft:'{st['titoli']}',serif;--fc:'{st['corpo']}',sans-serif;--fm:'{st['corpo']}',sans-serif;--wt:{st.get('peso', 600)};")
        for n, a, b_, m in (('testo sul fondo', te, fo, 4.5), ('testo secondario sul fondo', se, fo, 4.5), ('accento sul fondo', ac, fo, 3), ('scritta sul bottone', sa, ac, 4.5)):
            if contrasto(a, b_) < m: avv.append(f'contrasto basso, {n}: {contrasto(a, b_):.1f} (minimo {m})')
    T = L['tavole']; R = radice(); port = servi(R) if R else 0; piccole = []; usate = {}
    async with async_playwright() as pw:
        b = await browser(pw); c = await b.new_context(viewport={'width': W, 'height': Alt}, device_scale_factor=1); pg = await c.new_page(); er = []; pg.on('pageerror', lambda x: er.append(str(x)[:300]))
        await pg.goto(f'file://{QUI}/assets/tavola.html');
        if ff: await pg.add_style_tag(content=ff)
        for i, t in enumerate(T):
            t = dict(t); s = t.get('schema', 'titolo'); f = []
            if solo and i + 1 != solo: continue
            if s in ('telefono', 'copertina') and (t.get('pagina') or t.get('immagine')): f = [await pagina(b, t, base, port, R)]
            elif s == 'confronto': f = [await pagina(b, t[x], base, port, R) for x in ('sinistra', 'destra')]
            elif s in ('foto', 'griglia'):
                for q in ([t['foto']] if isinstance(t['foto'], str) else t['foto']):
                    p, e = (q, '') if isinstance(q, str) else (q[0], q[1] if len(q) > 1 else '')
                    if not os.path.exists(os.path.join(base, p)): sys.exit(f'Tavola {i + 1}: non trovo la foto {p}')
                    im = Image.open(os.path.join(base, p)); usate.setdefault(p, []).append(i + 1)
                    if s == 'foto' and min(im.width / W, im.height / Alt) < .95: avv.append(f'tavola {i + 1}: la foto {p} è {im.width}×{im.height}, si vedrà sgranata')
                    if max(im.size) > 2600: im.thumbnail((2600, 2600))
                    f.append(dict(src=uri(im), et=e))
            t['_foto'] = f; r = await pg.evaluate('([t,C,i,n])=>monta(t,C,i,n)', [t, C, i, len(T)]); await pg.wait_for_timeout(80)
            nome = f"{L.get('nome', 'grafica')}-{i + 1:02d}.jpg" if len(T) > 1 else f"{L.get('nome', 'grafica')}.jpg"; await pg.screenshot(path=f'{out}/{nome}', type='jpeg', quality=93, clip={'x': 0, 'y': 0, 'width': W, 'height': Alt})
            tx = r['testo']; a = list(r['avvisi'])
            if any(unicodedata.category(ch) == 'So' for ch in tx): a.append('c’è un’emoji o un simbolo')
            for p_, m_ in ((VIETATE, 'parola vuota'), (PROMESSE, 'promessa che non si può mantenere')):
                z = re.search(p_, tx, re.I); a.append(f'{m_}: «{z[0]}»') if z else None
            if '!' in tx: a.append('punto esclamativo')
            print(f"{nome}  {s:10} titolo {r['misura']} · {r['parole']} parole", *(f'\n   → {x}' for x in a)); piccole.append((nome, Image.open(f'{out}/{nome}').convert('RGB')))
        if er: print('ERRORI', er[:4])
        await b.close()
    for p, q in usate.items():
        if len(q) > 1: avv.append(f'la foto {p} è usata in più tavole: {q}')
    S = [t.get('schema', 'titolo') for t in T]
    for i in range(2, len(S)):
        if S[i] == S[i - 1] == S[i - 2] and S[i] not in ('numero', 'telefono'): avv.append(f'tre tavole uguali di fila ({S[i]}): cambiarne una')
    if len(T) > 1 and S[-1] != 'chiusura' and not T[-1].get('bottone'): avv.append('l’ultima tavola non dice cosa fare')
    print(*(f'→ {x}' for x in avv), sep='\n') if avv else None
    tw = 300 if W <= Alt else 620; th = round(tw * Alt / W); col = min(len(piccole), 5 if W <= Alt else 2); o = Image.new('RGB', (col * (tw + 12) + 12, -(-len(piccole) // col) * (th + 12) + 12), '#8a8a8a')
    for i, (n, im) in enumerate(piccole): o.paste(im.resize((tw, th), Image.LANCZOS), (12 + i % col * (tw + 12), 12 + i // col * (th + 12)))
    o.save(f'{out}/foglio.jpg', quality=86); print('guarda', f'{out}/foglio.jpg')
if __name__ == '__main__': asyncio.run(main())
