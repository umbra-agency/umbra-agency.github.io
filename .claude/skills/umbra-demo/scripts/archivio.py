#!/usr/bin/env python3
"""Cerca nelle demo già fatte: idea, caratteri e 3D. Serve per partire da una che c'è e per non ripetersi.

  archivio.py pizzeria treviso     tutte le demo che contengono almeno una parola (prima quelle con più parole)
  archivio.py --3d                 solo quelle con una scena 3D
  archivio.py --caratteri          i caratteri già usati, dal più al meno, e quelli mai usati"""
import os, re, sys, collections, unicodedata
def radice():
    d = os.environ.get('ROOT') or os.getcwd()
    while d != '/':
        if os.path.exists(f'{d}/lead/lib/u2.js'): return d
        d = os.path.dirname(d)
    d = '/home/claude/umbra-agency.github.io'
    return d if os.path.exists(f'{d}/lead/lib/u2.js') else sys.exit('Repo non trovato: usa ROOT=/percorso')
R = radice(); n = lambda s: unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()
V = []
for base in ('lead', 'supercar', 'centro', 'h'):
    for q, _, f in os.walk(f'{R}/{base}'):
        if 'index.html' not in f or '/lib' in q: continue
        if base == 'h' and q.count('/') - R.count('/') < 3: continue
        s = open(f'{q}/index.html', errors='replace').read(400000)
        if 'lib/u2' not in s: continue
        g = lambda p: (re.search(p, s) or [None, ''])[1]
        V.append(dict(p=os.path.relpath(q, R), t=g(r'<title>(.*?)</title>'), i=g(r'data-umbra="([^"]+)"'), d=g(r'og:description" content="([^"]+)"'), tre='U.three' in s, sh='U.shader' in s, m=os.path.getmtime(f'{q}/index.html'),
            f=sorted(set(re.findall(r'lib/fonts/([a-z0-9-]+?)-(?:normal|italic|\d+-normal|\d+-italic)\.woff2', s)))))
A = sys.argv[1:]
if A == ['--caratteri']:
    c = collections.Counter(x for v in V for x in v['f']); tutti = {re.sub(r'-(normal|italic|\d+-normal|\d+-italic)$', '', f[:-6]) for f in os.listdir(f'{R}/lead/lib/fonts') if f.endswith('.woff2')}
    print('PIÙ USATI:', ', '.join(f'{k} {x}' for k, x in c.most_common(30))); print('\nMAI USATI:', ', '.join(sorted(tutti - set(c)))); sys.exit()
if not A: sys.exit(__doc__)
tre = '--3d' in A; P = [n(a) for a in A if not a.startswith('--')]; O = []
for v in V:
    if tre and not v['tre']: continue
    x = n(' '.join([v['p'], v['t'], v['i'], v['d']])); k = sum(p in x for p in P)
    if k or not P: O.append((k, v['m'], v))
O.sort(key=lambda z: (-z[0], -z[1])); print(len(V), 'demo lette,', len(O), 'trovate')
for k, _, v in O[:25]: print(f"\n{v['p']}  {'3D' if v['tre'] else 'shader' if v['sh'] else ''}\n  {v['t']}\n  idea: {v['i'] or '-'} · caratteri: {', '.join(v['f']) or '-'}")
