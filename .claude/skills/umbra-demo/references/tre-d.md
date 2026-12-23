# 3D: ricette provate

Indice: quale scena · base · telefono · forme · scritte · carta ritagliata · plastico · tessuto · cambio oggetto · movimento · numeri di partenza · errori già fatti

`three.min.js` del repo è la versione **r128**. Le guide nuove parlano di versioni molto più avanti: `useLegacyLights`, `outputColorSpace`, `Timer`, `PCFShadowMap` qui non valgono. Qui si usa `outputEncoding=T.sRGBEncoding` e i colori vanno convertiti a mano.

## Quale scena

Prima chiedersi: **che oggetto riconosce il titolare in un secondo?** La bottiglia con la sua etichetta, il pane sul tagliere, il furgone, la porta del locale. Un oggetto suo, al centro, che si può toccare. Mai geometrie astratte che girano.

Se l'oggetto è fatto di facce note (persone, animali veri, piatti fotografati), il 3D fatto a mano sembra finto: meglio foto vere, disegno piatto o carta ritagliata.

## Base

```js
var U3=window.THREE&&U.three($('cv'),{alpha:true,fov:24,exposure:1,dpr:1.75,shadows:true});
if(U3){(function(){
 var T=U3.T,sc=U3.scene,cam=U3.camera,cv=$('cv'),RM=U.reduce;
 function C(h){return new T.Color(h).convertSRGBToLinear()}                          // SEMPRE per ogni colore
 function M(h,r,x){return new T.MeshPhysicalMaterial(Object.assign({color:C(h),roughness:r,envMapIntensity:.7},x||{}))}
 sc.environment=U.env(T,U3.renderer,'#fff1e2','#7a3a2a',[[-7,8,5,9,6,4],[9,4,3,3,10,2.4],[0,10,2,10,5,2.6]]);
 var su=new T.DirectionalLight(0xfff2dc,1.3);su.position.set(-4,9,6);su.castShadow=true;
 su.shadow.mapSize.set(2048,2048);['left','bottom'].forEach(function(k){su.shadow.camera[k]=-5});['right','top'].forEach(function(k){su.shadow.camera[k]=5});
 su.shadow.bias=-.0008;su.shadow.normalBias=.02;su.shadow.radius=4;sc.add(su);
 var terra=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.2}));terra.rotation.x=-Math.PI/2;terra.receiveShadow=true;sc.add(terra);  // solo l'ombra, il fondo è il CSS
 var K=new T.Group();sc.add(K);
 var pt=0;U3.frame(function(t){var dt=Math.min(.05,t-pt);pt=t;var a=cv.clientWidth/cv.clientHeight,tel=cv.clientWidth<821;
  cam.position.set(0,4.6,tel?13.4/Math.max(.66,a):12.4);cam.lookAt(0,1.1,0);});
})()}
```

Il fondo resta CSS (`alpha:true`), così colore e sezione vanno d'accordo. Muro o stanza veri solo se le ombre ci devono cadere sopra.

## Telefono

- Ramo `cv.clientWidth<821`: la larghezza comanda, quindi la distanza si divide per il rapporto (`d/Math.max(.62,a)`).
- Guardare i quattro bordi: oggetto intero, etichette comprese. Se la scena è larga, spostarla verso la cosa scelta invece di rimpicciolirla.
- Trascinare senza bloccare lo scroll: `touch-action:pan-y` sul canvas, `pointerdown` sul canvas, `pointermove`/`pointerup` sulla finestra.
- `dpr` 1.75 al massimo. Una scena pesante e una leggera per pagina, non tre pesanti.

## Forme

```js
function tornio(p,m,n){var g=new T.Mesh(new T.LatheGeometry(p.map(function(q){return new T.Vector2(q[0],q[1])}),n||90),m);g.castShadow=g.receiveShadow=true;return g} // piatti, bottiglie, torte, monete
new T.ExtrudeGeometry(shape,{depth:.5,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:4,curveSegments:24})  // taglieri, isole, insegne
new T.TubeGeometry(new T.CatmullRomCurve3(punti),200,.03,10)                                                              // fili, manici, strade
/* superficie libera con colore per punto: pane, stoffa, foglie */
function sup(nu,nv,f){var p=[],c=[],ix=[];for(var j=0;j<=nv;j++)for(var i=0;i<=nu;i++){var q=f(i/nu,j/nv);p.push(q[0],q[1],q[2]);c.push(q[3].r,q[3].g,q[3].b);if(i<nu&&j<nv){var a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}
 var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();return g}
```
Gli spigoli vivi tradiscono il computer: smusso sempre, anche piccolo. Un po' di irregolarità con `Math.sin(s*127.1)*43758.5453` (casuale ma sempre uguale).

## Scritte e disegni sugli oggetti

Canvas 2D → `new T.CanvasTexture(c)` con `encoding=T.sRGBEncoding` e `anisotropy=8`. Il testo che arriva dal modulo si ridisegna sul canvas e poi `texture.needsUpdate=true`. Prima aspettare il carattere: `document.fonts.load('400 100px Nome').then(ridisegna)`. Far restringere il carattere finché il testo ci sta.

## Carta ritagliata con le ombre vere (muro della Hacienda)

Texture con i buchi (`globalCompositeOperation='destination-out'`), poi
`new T.MeshStandardMaterial({map:t,alphaTest:.5,side:T.DoubleSide})` e, perché **anche l'ombra** abbia i buchi,
`mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:t,alphaTest:.5})`.
Nelle lettere intagliate le parti interne cadono: rimettere una strisciolina verticale su A B D O P Q R 0 4 6 8 9.

## Plastico con i nomi (Porato)

Case, alberi e strada in un gruppo ruotato di `-.42`, camera alta. I nomi sono `<span>` HTML sopra il canvas: `v.set(x,y,z).applyMatrix4(gruppo.matrixWorld).project(cam)` → `translate`. Case e alberi tenuti lontani dalla strada misurando la distanza dalla curva.

## Tessuto e carta al vento

Un piano 14×10 mosso a mano: per ogni punto `y=attacco-s*cos(th)`, `z=s*sin(th)+increspatura*v`, poi `computeVertexNormals()`. Fino a 15 pezzi va liscio. `frustumCulled=false`. Il vento cresce con mouse e scroll e poi si spegne: `vento*=Math.exp(-dt*.9)`.

## Acqua con il riflesso vero (`us/halyard-and-co/`)

La scena si disegna due volte: prima da una camera specchiata sotto il pelo dell'acqua, a mezza misura, in un `WebGLRenderTarget`; poi da quella vera. Il piano dell'acqua legge quella foto con le coordinate dello schermo, spostate dal rumore delle onde. Il cielo è un gradiente con quattro o cinque orari e si mescola tra i due più vicini.

## Pietra tagliata (`us/maren-vale/`)

Niente trasparenza di three.js: uno shader segue il raggio dentro la pietra per 5–6 rimbalzi contro i piani delle sfaccettature, con tre indici diversi per rosso, verde e blu. Le facce si calcolano dal taglio (tondo, ovale, smeraldo, goccia). Il colore viene da un ambiente per ogni luce: più contrasto ha l'ambiente, più la pietra brilla.

## Vetro che piega quello che c'è dietro (`us/copper-fenn/`)

Lo sfondo con il numero grande è un canvas 2D. Il vetro lo rilegge spostando le coordinate in base alla normale, di più verso i bordi. Il liquido è un tornio a parte, con il menisco e un anello chiaro in alto. Uno shader dentro un altro vetro vuole `depthTest:false`.

## Stanza da comporre (`us/ottoline-moss/`)

La finestra è un buco vero nel muro: così il sole cade sul pavimento da solo. Tessuti, legni e tappeti sono texture disegnate su canvas e tenute in memoria la prima volta. Il colore nuovo della parete entra a strisce, come con il rullo: `onBeforeCompile` con una soglia per colonna. Mobili morbidi: superellissoidi, non scatole smussate.

## Manopole e cursori (`us/low-street-dental/`)

Una linea fatta girare (`SplineCurve`, 120 × 480 punti) con le scanalature tagliate nel raggio. Piano dell'ombra trasparente (`ShadowMaterial` con il colore scuro della pagina). La camera guarda da sotto in su di 20–25 gradi. Ogni oggetto si mette al centro del suo riquadro HTML lanciando un raggio: le scritte restano testo vero. Senza WebGL gli stessi comandi li disegna il CSS, e funzionano.

## Un oggetto che esce dalla pagina (`lead/proposta/`)

La pagina è il muro: l'oggetto ci sta appeso sopra, senza riquadro intorno.

- Un solo triangolo a tutto schermo con lo shader. Il piano è lo sfondo della pagina: il colore si calcola in JS e va sia nello shader sia in `--muro`, così non si vede dove finisce il disegno.
- **Proiezione obliqua**, non prospettiva: un punto alto `z` si sposta di `z*(vx,vy)`. Quello che è inciso sul muro resta dritto e nitido, l'oggetto sembra uscire. `vx` che cambia scorrendo dà la profondità.
- L'ombra di un'asta è una distanza fra due rette (`rs()`): niente mappa delle ombre, e la penombra cresce da sola con la distanza.
- Le incisioni si disegnano su una tela 2D alla misura vera e si leggono come profondità: la luce radente le scava.
- **Tutta la pagina prende la stessa luce**: `--tx` è la tangente dell'angolo del sole. Ogni riquadro ha `--h`, la sua altezza dal muro, e `.al` ne fa l'ombra. Quello scelto si alza.
- Senza WebGL la stessa meridiana è disegnata piatta. Se la scheda grafica non risponde al primo colpo si riprova con una tela nuova: una tela già usata in 2D non torna in 3D.

## Cambio oggetto

`tr` da 0 a 1; l'oggetto cambia a metà, mentre è di taglio o piccolo. Mai comparire da `scale(0)`: partire da .9 con opacità. Uscita più veloce dell'entrata.

## Movimento

- `x+=(meta-x)*(1-Math.exp(-dt*k))` per tutto quello che insegue: uguale a 30 e a 120 fotogrammi.
- Fermo non è mai del tutto fermo: `sin(t*.4)*.35` di oscillazione, che si ferma quando si trascina.
- Un momento solo per pagina: la busta che si apre, il foglio che si spiega. Il resto sta tranquillo.
- Con `U.reduce` si va dritti alla fine.

## Numeri di partenza

| | |
|---|---|
| fov | 22–26 (oggetti), 18–22 (plastici) |
| sole | 1.1–1.5, più luce del cielo .5–.7 |
| ruvidità | glassa .15, ceramica .2, crosta .55, carta .92, intonaco 1 |
| ombra | larga quanto la scena, non di più: 2048 px su 10 unità |

## Errori già fatti

| Si vedeva | Era | Rimedio |
|---|---|---|
| Colori slavati, crosta quasi bianca | troppa luce con ACES | colore di partenza più scuro e saturo, sole sotto 1.5 |
| Colori spenti | manca `convertSRGBToLinear()` | funzione `C()` per tutti |
| L'orologio mostra la schiena | verso della forma | guardare il primo fotogramma, non quello dopo la rotazione |
| Oggetti tagliati ai lati sul telefono | stessa distanza del computer | distanza divisa per il rapporto |
| Uvetta che galleggia | punti messi a caso fuori dalla superficie | metterli con la stessa funzione della superficie, o toglierli |
| Ombra a macchie sull'oggetto | `bias` | `bias -.0008`, `normalBias .02` |

## Sette ricette del 23/12, già pronte da copiare

**Nome inciso a fuoco** (`lead/barbino-giuria/tre.js`, `cucchiara`). Il nome si disegna una volta in un canvas: rosso il segno, verde l'alone. Nel materiale una riga lo scopre da sinistra a destra, e il fronte è incandescente. Così si aggiorna un numero per fotogramma, non una texture.
```glsl
float o=(floor((1.-q.y)*righe)+q.x)/righe, f=smoothstep(o,o+.018,P);          // P va da 0 a 1.06
brace=m.r*f*(1.-smoothstep(0.,.13,P-o)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.011,.004),m.r*f*.95);
```
Faville e fumo partono dal punto `x=fract(P*righe)`, `riga=floor(P*righe)`.

**Morso, taglio, foro** (`pampepato`, stesso file). Dentro il frammento `if(distance(vO,centro)<raggio*k)discard;` con due o tre sfere, materiale a due facce e, quando `!gl_FrontFacing`, il colore dell'interno. `k` da 0 a 1 fa entrare i denti. Serve `customProgramCacheKey`, altrimenti due materiali si scambiano lo shader.

**Polvere da togliere col dito** (`lead/torre-fornello-2027/`). Etichetta e polvere in due canvas; il dito cancella la polvere con `globalCompositeOperation='destination-out'` nel punto UV dato dal raggio, poi si ricompone. Sopra l'etichetta un `div` invisibile con `touch-action:none`: il resto della scena lascia scorrere la pagina.

**Disegno ad acquerello con il contorno a penna** (`lead/ca-vecchia-2027/portico.js`). `MeshLambertMaterial` con una sola macchia grigia per tutti, niente tone mapping, uscita lineare. Contorno: lo stesso oggetto visto da dietro, gonfiato lungo le normali (`BackSide`, spessore che cresce con la distanza); per le scatole `EdgesGeometry`. Regge otto oggetti fatti di forme semplici, e nasconde che sono semplici.

**Luna e sole veri** (`lead/lib/cielo.js`). `CIELO.fai(lat,lon)` dà posizione, fase, tramonto, ora blu, quando la luna sorge e cala, e il minuto in cui passa sopra un punto dell'orizzonte. Confrontato con `ephem` in cinque posti e sette date: un minuto di errore al massimo.

**Mare aperto con la luna che sorge** (`lead/luna/luna.js`). Cielo, stelle, disco con la fase giusta, scia nell'acqua, pontile con le candele: basta cambiare quello che sta sul pontile. Due cose da tenere: l'altezza sopra i 13 gradi va compressa, se no la luna esce dal quadro; la camera si gira verso la luna mentre è ancora 6 gradi sotto l'orizzonte, se no il momento più bello succede mentre sta girando. Il disco è grande quattro volte il vero, ed è giusto così: al vero sarebbe un puntino.

**Oggetti che arrivano in scena.** Cadono in mezzo secondo, un rimbalzo piccolo, poi fermi. La camera ci va da sola e torna indietro dopo tre secondi e mezzo: chi guarda capisce dove è andato quello che ha toccato.

Nomi da non usare per le variabili dello shader quando c'è `envMap`: `m0`–`m6`, `v0`–`v6`, `r0`–`r6`. Sono già macro di three r128 e l'errore che esce («no matching overloaded function») non lo dice.
