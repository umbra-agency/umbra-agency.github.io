---
name: umbra-video
description: Filma una pagina mentre un dito la usa e ne fa un video verticale con il suono, per un Reel, una storia o un messaggio al titolare. Da usare quando serve un video, un reel, una registrazione o un'anteprima animata di una demo o di un sito.
---

# Video delle pagine

La pagina viene filmata un fotogramma alla volta, con l'orologio fermo tra uno e l'altro: scorre liscia anche se la scena 3D è pesante e il computer è lento. Un dito finto la usa come farebbe una persona.

```bash
V=.claude/skills/umbra-video/scripts
python3 $V/gira.py storia.json --prova 0.5,2,4     # solo quei secondi, in un foglio da guardare
python3 $V/gira.py storia.json                     # tutti i fotogrammi in /tmp/gira/<nome>/
python3 $V/suono.py colonna.json                   # la traccia, fatta da codice
python3 $V/monta.py reel.json --prova 0.5,4,11     # com'è montato
python3 $V/monta.py reel.json                      # il video e la copertina
```

`--help` su ogni script elenca i campi. Un esempio intero: `references/esempio.md`.

## Come si fa

1. **La mossa.** Quale gesto della pagina si capisce senza audio e senza leggere? È quello, e sta nei primi due secondi. Se non c'è, prima si sistema la pagina.
2. **La storia.** Al massimo tre momenti in 9–11 secondi: il gesto, la sorpresa, il risultato. Tra un tocco e l'altro almeno 1,2 secondi. Lo scorrimento non è un momento.
3. **La prova.** Otto secondi scelti con `--prova`. Si guarda se il dito tocca davvero la cosa giusta e se quello che cambia è dentro lo schermo mentre cambia.
4. **I titoli.** Due righe, massimo sei parole. Dicono cosa sta succedendo, non quanto è bello. Il primo si regge da solo. Cambiano quando cambia il momento.
5. **Il suono.** Segue i gesti: un tocco, un colpetto, un silenzio. Nell'app si può sempre cambiare con un brano della libreria.
6. **Il controllo.** Guardare sei fotogrammi del file finito, non dell'anteprima. Dire a Matteo che la musica non è stata ascoltata: si controllano solo i volumi.

## Dove va

| Uso | Come |
|---|---|
| Reel, storia | telefono al centro, titoli sopra, scheda finale con una sola azione. In basso restano liberi 250 pixel: li copre l'app |
| Messaggio al titolare | `"stile":"pieno"`: solo la sua pagina, 8–10 secondi, niente testi di Umbra. Sotto i 16 MB passa ovunque |
| Dentro una pagina | senza audio, 540 di larghezza, `-crf 27`, con la prima immagine a parte e il caricamento quando entra nello schermo |

Un mare o un bicchiere che si riempie si montano avanti e poi indietro: il giro non si vede.

Le pagine fatte per un'attività vera **non vanno sul profilo** senza il suo sì: si usano quelle con i marchi inventati, e c'è scritto «Concept» o «Sito d'esempio».

## Errori già fatti

| Si vedeva | Era | Rimedio |
|---|---|---|
| Video sgranato | la cattura rapida di Chrome esce a 390 pixel | `page.screenshot`, che tiene la scala |
| Schermo vuoto dopo lo scorrimento | il ritaglio si misura dall'inizio della pagina, non dallo schermo | niente ritaglio |
| Contorno nero intorno a quello che si tocca | `:focus-visible` anche col dito | nella pagina: contorno solo dopo un tasto (`.kb`) |
| Il dito tocca il vuoto | l'elemento era sotto lo schermo | prima `scorri`, poi `tocca` |
| Il cursore parte da un'altra parte | `da` non era dove stava il pallino | leggere il valore: (valore − min) / (max − min) |
| Colori spenti nel video | conversione senza la matrice giusta | già sistemata in `monta.py`: non togliere i campi `bt709` |
