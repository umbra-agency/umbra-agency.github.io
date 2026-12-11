"""Alleggerisce il sito prima della pubblicazione su GitHub Pages (il repository non cambia).
1) Le demo di nozze/ in radice diventano pagine di rimando a /nozze/<nome>/ (prima erano copie intere, ~540 MB),
   con gli stessi titolo e anteprima per WhatsApp.
2) I JPEG sopra i 150 KB si ricomprimono: lato lungo massimo 2000 px, qualità 80; si tiene la versione nuova
   solo se pesa almeno il 10% in meno.
Uso: python3 alleggerisci.py _site nozze"""
import os, sys, re, html
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageOps

SITE, NOZZE = sys.argv[1], sys.argv[2]
BASE = "https://umbra-agency.github.io"

def stub(name):
    dst = os.path.join(SITE, name)
    if os.path.exists(dst):
        return 0
    src = os.path.join(NOZZE, name, "index.html")
    if not os.path.isfile(src):
        return 0
    head = open(src, encoding="utf-8", errors="ignore").read(200000)
    head = head.split("</head>", 1)[0]
    target = f"/nozze/{name}/"
    t = re.search(r"<title>(.*?)</title>", head, re.S)
    metas = []
    for m in re.finditer(r"<meta\s[^>]*?(?:property|name)=[\"'](?:og:[^\"']+|twitter:[^\"']+|description)[\"'][^>]*>", head, re.I):
        tag = m.group(0)
        def absol(mm):
            url = mm.group(2)
            if re.match(r"^(https?:)?//", url):
                return mm.group(0)
            full = BASE + (url if url.startswith("/") else target + url.lstrip("./"))
            return mm.group(1) + full + mm.group(3)
        if re.search(r"og:image|twitter:image|og:url", tag, re.I):
            tag = re.sub(r"(content=[\"'])([^\"']*)([\"'])", absol, tag)
        metas.append(tag)
    os.makedirs(dst)
    with open(os.path.join(dst, "index.html"), "w", encoding="utf-8") as f:
        f.write('<!doctype html><html lang="it"><head><meta charset="utf-8">'
                '<meta name="viewport" content="width=device-width,initial-scale=1">'
                + (f"<title>{t.group(1).strip()}</title>" if t else "")
                + "".join(metas)
                + f'<link rel="canonical" href="{BASE}{target}">'
                + f'<meta http-equiv="refresh" content="0;url={target}">'
                + f"<script>location.replace('{target}'+location.search+location.hash)</script>"
                + f'</head><body><a href="{target}">Apri la pagina</a></body></html>')
    return 1

def jpg(p):
    try:
        s = os.path.getsize(p)
        if s < 150_000:
            return 0
        im = Image.open(p)
        icc = im.info.get("icc_profile")
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "L"):
            im = im.convert("RGB")
        if max(im.size) > 2000:
            im.thumbnail((2000, 2000), Image.LANCZOS)
        tmp = p + ".tmp"
        kw = dict(quality=80, optimize=True, progressive=True)
        if icc:
            kw["icc_profile"] = icc
        im.save(tmp, "JPEG", **kw)
        n = os.path.getsize(tmp)
        if n < s * 0.9:
            os.replace(tmp, p)
            return s - n
        os.remove(tmp)
    except Exception:
        try:
            os.remove(p + ".tmp")
        except OSError:
            pass
    return 0

if __name__ == "__main__":
    names = sorted(d for d in os.listdir(NOZZE) if os.path.isdir(os.path.join(NOZZE, d)))
    print("rimandi nozze in radice:", sum(stub(n) for n in names))
    files = [os.path.join(r, f) for r, _, fs in os.walk(SITE) for f in fs if f.lower().endswith((".jpg", ".jpeg"))]
    with ProcessPoolExecutor() as ex:
        saved = sum(ex.map(jpg, files, chunksize=32))
    print(f"jpeg: {len(files)} file, risparmiati {saved/1e6:.0f} MB")
