# Librerie condivise (`lead/lib/`)

Indice: scheletro della pagina · u2 (regia, scroll, 3D) · b4 (domande e messaggio) · gli altri file · trappole

Percorso dalle pagine in `lead/<nome>/`: `../lib/`. Da cartelle più profonde (`h/<nome>/giro/`): `../../../lead/lib/`.

## Scheletro della pagina

```html
<!DOCTYPE html><html lang="it"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Nome del locale · La promessa in cinque parole</title>
<meta property="og:title" content="…"><meta property="og:description" content="…">
<meta property="og:image" content="https://umbra-agency.github.io/lead/NOME/og.jpg">
<meta name="theme-color" content="#…"><link rel="icon" href="data:,">
<link rel="stylesheet" href="../lib/u2.css"><link rel="stylesheet" href="../lib/b4.css">
<style>
@font-face{font-family:T;src:url(../lib/fonts/NOME-400-normal.woff2) format("woff2");font-display:swap}      /* statico */
@font-face{font-family:C;src:url(../lib/fonts/NOME-normal.woff2) format("woff2");font-weight:100 900;font-display:swap} /* variabile */
:root{--pad:clamp(20px,5vw,84px);--bi:#…;--bs:#…;--bl:…;--ba:#…;--bat:#…;--bm:…}
[hidden]{display:none!important}
</style></head>
<body data-umbra="una frase su cosa è" data-note="Anteprima di Umbra per X. Da dove vengono i dati veri. Cosa è d'esempio.">
<script>window.UMBRA_INTRO={name:"Nome",sub:"La promessa"}</script><script src="../lib/intro3d.js"></script>
<!-- sezioni -->
<aside class="u-end"><div class="u-end__in"><div class="u-end__m"><i></i>umbra</div><h2>Una frase per il titolare.</h2>
<ul><li><b>Cosa</b>Perché gli serve.</li><li>…</li><li>…</li></ul>
<div class="u-end__f"><span>Anteprima di Umbra per X, città.</span><a href="https://umbragency.it">umbragency.it</a></div></div></aside>
<script src="../lib/three.min.js"></script><script src="../lib/u2.js"></script><script src="../lib/b4.js"></script>
<script>(function(){'use strict'; /* la pagina */ })();</script>
</body></html>
```

- `three.min.js` solo se c'è una scena 3D. Per l'inglese: `<html lang="en">` e `UMBRA_INTRO={…,lang:"en"}`.
- `?nointro` in fondo all'indirizzo salta l'intro: serve per le prove.
- L'etichetta «Anteprima Umbra» sta in basso a sinistra: nelle sezioni a tutto schermo lasciare 66 px liberi in fondo.
- Caratteri: `scripts/archivio.py --caratteri` dice quali sono già troppo usati. Controllare il nome del file con `ls lead/lib/fonts | grep nome`.

## u2.js → `U`

| Cosa | Come |
|---|---|
| Scena 3D | `U.three(canvas,{alpha,fov,exposure,dpr,shadows})` → `{T,renderer,scene,camera,render,frame(fn(t))}`. Si ferma da sola fuori vista. Ritorna `null` senza WebGL: sempre `if(U3){…}` |
| Riflessi | `scene.environment=U.env(T,renderer,'#cielo','#terra',[[x,y,z,largh,alt,forza],…])` |
| Frammento a tutto schermo | `U.shader(canvas,frag,{uniforms,alpha,dpr})` → `{set(k,v),draw}`; dentro ci sono `u_res`, `u_time` |
| Traccia che resta ferma | `U.pin(elemento,cb(t))`: `t` da 0 a 1, anche come `--t` nel CSS |
| Avanzamento nella finestra | attributo `data-p` → variabile `--p` |
| Entrata una volta | attributo `data-in` → classe `in`; nell'hero `.ln`, `.li`, `.fx` con `--i` |
| Conti | `U.clamp(v,a,z)`, `U.lerp(a,z,t)`, `U.map(v,a,z)`, `U.ease(t)`, `U.out(t)`, `U.reduce` |
| Vai a | `U.scrollTo(elemento)` |

`html.on-dark` quando una sezione con `data-dark` è in alto.

**Chi non ha il 3D** (telefoni vecchi, browser con la grafica spenta) vede `html.nogl`. `prova.py scena lead/nome` fotografa ogni canvas 3D con un `id` e aggiunge `data-foto`: `u2.js` mette la foto al posto della scena. Le etichette che seguono la scena vanno nascoste con `.nogl .etichetta{display:none}`.

## b4.js → `B` (dopo u2.js)

```js
var P=B.passi($('ps'),{gruppi:[
  {id:'q',t:'Per quanti?',tipo:'cursore',min:6,max:40,val:14,f:function(v){return v+' persone'}},
  {id:'f',t:'Fuori',op:[{v:'panna',t:'Panna'},{v:'rosa',t:'Rosa',s:'riga sotto',p:'+5 €'}],val:'panna'},   // una scelta
  {id:'s',t:'Sopra',tipo:'piu',op:[…],val:['a','b'],max:3},                                              // più scelte
  {id:'n',t:'Quanti?',tipo:'num',min:1,max:20,val:4,u:'coperti'},
  {id:'d',t:'Per quando?',tipo:'data',val:B.iso(data),min:B.iso(new Date())},
  {id:'t',t:'Cosa scriviamo?',tipo:'testo',val:'Auguri',len:22},                                          // 'area' per testi lunghi
  {id:'x',t:'Solo se…',tipo:'testo',se:function(st){return st.f==='rosa'}}
],on:function(st,id){ridisegna(st);if(m)m.agg()}});
P.st.f; P.set('f','rosa');

var m=B.msg($('mg'),{wa:'393331234567',nome:'Nome locale',sotto:'riga piccola',testo:function(){return 'Buongiorno, …'}}); m.agg();
```
`B.msg`: `wa` apre WhatsApp, `sms` i messaggi, `mail`+`ogg` la posta; `invia` cambia la scritta del bottone.
Colori dei componenti nelle variabili `--bi` testo, `--bs` fondo campi, `--bl` linee, `--ba` acceso, `--bat` testo su acceso, `--bm` testo secondario.

Pronti anche: `B.cal` calendario con date occupate, `B.piano` sala con i tavoli da spostare, `B.conto` totale con le voci, `B.giro` linea del tempo da trascinare, `B.confronto` prima/dopo, `B.storia` testo a tappe con lo scroll. Prima di usarli leggere la loro firma: `grep -n "B.piano=" lead/lib/b4.js`.
Utili: `B.eur(n)`, `B.usd(n)`, `B.data(d,{g:1,a:1})` (giorno e anno), `B.iso(d)`, `B.dt('2027-01-08')`, `B.copia(testo,bottone)`, `B.waLink(num,testo)`, `B.vista(el,fn)`, `B.anima(el,da,a,ms,fmt)`, `B.riduci`.

## Gli altri file

- `intro3d.js`: l'intro con i puntini. Obbligatoria nelle pagine per i lead.
- `annunci.js`: dieci annunci per imprese edili disegnati su canvas (`ANN.lista`, `ANN.disegna(id,canvas,T,'4:5'|'9:16')`).
- `qrcode.js`: codici QR.
- `cielo.js`: sole e luna veri per un posto e una data (tramonto, ora blu, fase, quando sorge). Ore italiane, oppure il fuso che si passa: `CIELO.fai(lat,lon,'America/New_York')`. Esempio intero: `lead/luna/`, in inglese `lead/moon/` (stesso `luna.js`, cambia la lingua della pagina).

## Trappole già pagate

| Succede | Perché | Si evita |
|---|---|---|
| Il link dà 404 | la prima cartella non è nell'elenco di `.github/workflows/pages.yml` | `scripts/pubblica.sh` si ferma da solo; usare `lead/` |
| `…is not defined` e metà pagina ferma | variabile dichiarata in un'altra funzione | `prova.py passi` stampa l'errore |
| Testi del colore sbagliato, bottone trasparente dentro una traccia che resta ferma | `U.pin` scrive `--t` (da 0 a 1) sull'elemento e `data-p` scrive `--p`: un colore con lo stesso nome salta | chiamare i colori in un altro modo, per esempio `--tx` |
| `Cannot read properties of undefined (reading 'st')` | `B.passi` chiama `on` anche mentre si costruisce, prima che la variabile esista | prima riga della funzione: `if(!P)return` |
| Un blocco nascosto si vede | `display:grid` vince su `hidden` | `[hidden]{display:none!important}` |
| L'immagine di anteprima dice «oggi siamo a…» | è una foto di oggi, resta per sempre | per `og` mettere un titolo che vale ogni giorno |
| Titolo tagliato sui telefoni stretti | `overflow:hidden` lo nasconde e lo scroll sembra a posto | `prova.py stress` guarda anche a 360 px |
| Il primo schermo è vuoto e le etichette stanno in un angolo | il browser non ha WebGL | `prova.py scena`, poi `prova.py senza3d` per guardarla |
| `it-IT` scrive 1290 senza punto | il separatore parte da 10.000 | `B.eur` |
