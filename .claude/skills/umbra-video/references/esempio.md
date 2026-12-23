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
{"file":"/tmp/gira/dentista.wav","dura":12.2,"bpm":100,"forza":0.85,
 "trapano":{"k":[1,1,1,0.98]},"tappeto":[[3.6,4.9,0]],"base":[4.8,7.79],"tagli":[2.4,4.8,7.2],
 "tocchi":[5.4,6.4],"zitto":[[7.84,9.2]],"fine":9.6}
```

In `k` va un valore per fotogramma, da 0 a 1: `(angolo+135)/270`. Il pulsante rosso ferma tutto: anche la musica, di colpo.

**3. reel.json** (monta.py)

Quattro inquadrature da 2,4 secondi e la finale. `dentista-pc` è la stessa storia girata a 1440×907, con la manopola che parte 0,6 secondi prima.

```json
{"nome":"reel-dentista","etichetta":"Concept site · fictional brand","cartella":"/tmp/gira/pronti","copertina":0.95,"suono":"/tmp/gira/dentista.wav",
 "telefono":500,"pillola":"DM us *PREVIEW* · it’s free",
 "scene":[
  {"clip":"dentista","da":0.55,"dura":2.4,"alone":"rgba(255,98,66,.22)","titoli":[{"t":0,"h":"A dentist’s site|*that starts loud.*"}]},
  {"clip":"dentista","da":2.25,"dura":2.4,"alone":"rgba(255,98,66,.22)","monitor":{"clip":"dentista-pc","da":1.65},"titoli":[{"t":0,"h":"Patients turn it|*down themselves.*"}]},
  {"clip":"dentista","da":5.6,"dura":2.4,"vista":"vicina","fuoco":[0.5,0.5],"zoom":1.5,"titoli":[{"t":0,"h":"Then they set|*everything else.*"}]},
  {"clip":"dentista","da":9.0,"dura":2.4,"vista":"vicina","fuoco":[0.5,0.62],"zoom":1.45,"titoli":[{"t":0,"h":"And it stops|*when they say so.*"}]},
  {"fine":true,"dura":2.6,"titolo":"See yours|*before you pay.*","bottone":"DM us “PREVIEW”","nota":"Free preview · no strings","etichetta":"Umbra · web design"}]}
```

I tempi del suono si contano sul video montato, non sulla ripresa: il tocco sul pulsante rosso, che nella ripresa è a 9,6, qui cade a 7,2 + (9,6 − 9,0) = 7,8.

`alone` è la luce dietro il telefono, del colore della pagina.

**Per il titolare**, la stessa ripresa senza telefono e senza testi:

```json
{"nome":"video-dentista","stile":"pieno","cartella":"/tmp/gira/pronti","suono":"/tmp/gira/dentista.wav","scene":[{"clip":"dentista","dura":9.5}]}
```
