# Un reel dall'inizio alla fine

La pagina è `us/low-street-dental/`: un dentista inventato, con una manopola che abbassa il rumore.

**1. storia.json** (gira.py)

```json
{"nome":"dentista","pagina":"us/low-street-dental","lingua":"en-US","durata":11.4,
 "azioni":[{"t":1.0,"arco":"#ma","da":132,"a":-134,"dura":2.9},
  {"t":4.7,"scorri":"#pan","scarto":-14,"dura":1.0},
  {"t":6.2,"tocca":".ce:nth-of-type(2) .ar"},{"t":7.2,"tocca":".ce:nth-of-type(3) .ar"},
  {"t":8.2,"scorri":"#pan","scarto":412,"dura":0.9},{"t":9.6,"tocca":".ce.s .ar"}],
 "segna":"parseFloat(document.getElementById('ma').style.getPropertyValue('--a'))"}
```

`segna` scrive in `tempi.json` l'angolo della manopola a ogni fotogramma: da lì nasce il volume del fischio.

**2. colonna.json** (suono.py)

```json
{"file":"/tmp/gira/dentista.wav","dura":13.8,"bpm":100,"forza":0.62,
 "trapano":{"k":[1,1,1,0.98]},"tappeto":[[4.0,5.2,0]],"base":[4.8,9.62],
 "tocchi":[6.2,7.2],"zitto":[[9.66,10.75]],"fine":11.2}
```

In `k` va un valore per fotogramma, da 0 a 1: `(angolo+135)/270`. Il pulsante rosso ferma tutto: anche la musica, di colpo.

**3. reel.json** (monta.py)

```json
{"nome":"reel-dentista","etichetta":"Concept site · fictional brand","cartella":"/tmp/gira/pronti","copertina":0.9,"suono":"/tmp/gira/dentista.wav",
 "scene":[{"clip":"dentista","dura":11.2,"alone":"rgba(255,98,66,.2)",
   "titoli":[{"t":0,"h":"A dentist’s site|*that starts loud.*"},{"t":4.5,"h":"Patients set|*the whole visit.*"},{"t":9.75,"h":"And it stops|*when they say so.*"}]},
  {"fine":true,"dura":2.6,"titolo":"See yours|*before you pay.*","bottone":"DM us “PREVIEW”","nota":"Free preview · no strings","etichetta":"Umbra · web design"}]}
```

`alone` è la luce dietro il telefono, del colore della pagina.

**Per il titolare**, la stessa ripresa senza telefono e senza testi:

```json
{"nome":"video-dentista","stile":"pieno","cartella":"/tmp/gira/pronti","suono":"/tmp/gira/dentista.wav","scene":[{"clip":"dentista","dura":9.5}]}
```
