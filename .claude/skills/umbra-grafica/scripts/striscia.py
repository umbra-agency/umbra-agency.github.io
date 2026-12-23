#!/usr/bin/env python3
"""Carosello unito: una striscia sola, tagliata in tavole da 1080×1350. Scorrendo, linea e telefoni passano da una tavola all'altra.

  striscia.py lavoro.json [cartella]    le tavole numerate, più intera.jpg con tutta la striscia
  striscia.py --esempio                 un lavoro da copiare

Schemi: copertina · telefono (la pagina sta a cavallo del taglio) · testo ("blocchi": uno o due) · elenco ("voci") · chiusura.
I campi delle pagine sono quelli di grafica.py: pagina, js, scorri, nomi, attesa, immagine; in più "lingua" e "nascondi" (selettori da togliere).
"riquadro": un ritaglio della pagina sotto il testo: {"pagina":"lead/x","js":"","scorri":0,"zona":[x,y,larghezza,altezza]} in pixel dello schermo da 390, rapporto 2:1.
"sfondo" della chiusura: {"pagina":"lead/x","js":"","nascondi":"header"} oppure {"immagine":"foto.jpg"}.

Per pubblicarlo: tavole nell'ordine dei numeri, formato 4:5 per tutte, senza ingrandire né spostare nessuna tavola."""
import sys, os, re, io, json, asyncio
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import grafica as G
from PIL import Image
ESEMPIO = {"nome": "umbra-tre-cose", "etichetta": "Siti d'esempio", "piede": "Umbra · web design", "tavole": [
    {"schema": "copertina", "sopra": "Siti d'esempio", "titolo": "Quasi tutti i siti|*stanno fermi.*", "testo": "Questi fanno qualcosa.", "invito": "Scorri →"},
    {"schema": "telefono", "sopra": "01 · Dentista", "titolo": "Fa abbassare|*il volume.*", "testo": "Chi ha paura decide prima come andrà la visita.", "pagina": "us/low-street-dental", "lingua": "en-US",
     "riquadro": {"pagina": "us/low-street-dental", "scorri": "#pan", "zona": [20, 110, 350, 170]}, "riga": "Cinque comandi"},
    {"schema": "chiusura", "titolo": "Il vostro|*cosa farebbe?*", "testo": "Diteci che attività avete.", "bottone": "Scrivi DEMO"}]}
async def scatta(b, t, base, port, R, larga, alta, scala):
    if t.get('immagine'): return Image.open(os.path.join(base, t['immagine'])).convert('RGB')
    p = t['pagina']; u = p if p.startswith('http') else f'http://127.0.0.1:{port}/{p.strip("/")}/?nointro'
    if not p.startswith('http') and not (R and os.path.exists(f'{R}/{p.strip("/")}/index.html')): sys.exit(f'Non trovo la pagina {p} nel repo')
    c = await b.new_context(viewport={'width': larga, 'height': alta}, device_scale_factor=scala, is_mobile=larga < 600, has_touch=larga < 600, locale=t.get('lingua', 'it-IT'), timezone_id='Europe/Rome'); g = await c.new_page()
    await g.goto(u, wait_until='load', timeout=30000); await g.add_style_tag(content='.u-tag{display:none!important}' + (t['nascondi'] + '{visibility:hidden!important}' if t.get('nascondi') else '')); await g.wait_for_timeout(1600)
    if t.get('nomi'): await g.evaluate("n=>{const w=document.createTreeWalker(document.body,4);let x;while(x=w.nextNode())for(const k in n)if(x.data.includes(k))x.data=x.data.split(k).join(n[k])}", t['nomi'])
    if t.get('js'): await g.evaluate(t['js'])
    if t.get('scorri') is not None: await g.evaluate("s=>typeof s==='number'?scrollTo(0,s):document.querySelector(s).scrollIntoView()", t['scorri'])
    if t.get('js2'): await g.wait_for_timeout(600); await g.evaluate(t['js2'])
    await g.wait_for_timeout(int(t.get('attesa', 1800))); z = t.get('zona'); im = Image.open(io.BytesIO(await g.screenshot(type='png', **({'clip': dict(zip(('x', 'y', 'width', 'height'), z))} if z else {})))).convert('RGB'); await c.close(); return im
async def main():
    A = sys.argv[1:]
    if not A or A[0] in ('-h', '--help'): print(__doc__); return
    if A[0] == '--esempio': print(json.dumps(ESEMPIO, ensure_ascii=False, indent=1)); return
    D = json.load(open(A[0])); base = os.path.dirname(os.path.abspath(A[0])); n = D.get('nome', 'striscia'); out = A[1] if len(A) > 1 else os.path.join(base, n); os.makedirs(out, exist_ok=True); R = G.radice(); port = G.servi(R) if R else 0
    async with G.async_playwright() as pw:
        b = await G.browser(pw)
        for t in D['tavole']:
            if t['schema'] == 'telefono': t['_src'] = G.uri(await scatta(b, t, base, port, R, 390, 837, 2.4))
            if t.get('riquadro'): z = dict(t['riquadro']); z.setdefault('lingua', t.get('lingua', 'it-IT')); t['_riq'] = G.uri(await scatta(b, z, base, port, R, z.get('larga', 390), z.get('alta', 844), 1400 / z['zona'][2] if z.get('zona') else 2))
            if t.get('sfondo'): t['_sfo'] = G.uri(await scatta(b, dict({'lingua': 'it-IT'}, **t['sfondo']), base, port, R, 1360, 1350, 1))
        g = await b.new_page(viewport={'width': 1080 * len(D['tavole']), 'height': 1350}); er = []; g.on('pageerror', lambda x: er.append(str(x)[:300])); await g.goto(f'file://{G.QUI}/assets/striscia.html'); r = await g.evaluate('d=>striscia(d)', D); await g.wait_for_timeout(300)
        im = Image.open(io.BytesIO(await g.locator('#B').screenshot(type='png'))).convert('RGB'); await b.close()
    for k in range(len(D['tavole'])): im.crop((k * 1080, 0, (k + 1) * 1080, 1350)).save(f'{out}/{n}-{k + 1:02d}.jpg', quality=94, subsampling=0)
    im.resize((im.width * 4 // 10, 540), Image.LANCZOS).save(f'{out}/intera.jpg', quality=88); a = list(r['avvisi'])
    for p_, m_ in ((G.VIETATE, 'parola vuota'), (G.PROMESSE, 'promessa che non si può mantenere')): z = re.search(p_, r['testo'], re.I); a.append(f'{m_}: «{z[0]}»') if z else None
    print(f"{n}: {len(D['tavole'])} tavole in {out}", *(f'\n   → {x}' for x in a), *(['\nERRORI', er[:3]] if er else [])); print('guarda', f'{out}/intera.jpg')
if __name__ == '__main__': asyncio.run(main())
