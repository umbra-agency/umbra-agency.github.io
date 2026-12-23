---
name: umbra-grafica
description: Fa le grafiche del repo e del profilo (post, caroselli, storie, copertine, banner, anteprime dei link) con le pagine vere dentro il telefono. Da usare per ogni immagine da pubblicare e per rifarne una che non convince.
---

# Grafiche

Uno script scrive i testi nelle misure giuste, mette le pagine vere dentro il telefono e controlla gli errori.

```bash
G=.claude/skills/umbra-grafica/scripts/grafica.py
python3 $G --esempio > /tmp/lavoro.json      # poi si cambia
python3 $G /tmp/lavoro.json                  # immagini più foglio.jpg
```

## I caroselli si fanno uniti

Matteo li vuole come una striscia sola: scorrendo, la linea e i telefoni passano da una tavola all'altra.

```bash
python3 .claude/skills/umbra-grafica/scripts/striscia.py --esempio > /tmp/lavoro.json
python3 .claude/skills/umbra-grafica/scripts/striscia.py /tmp/lavoro.json    # tavole numerate più intera.jpg
```

Lo script ferma i testi a cavallo di un taglio. Chi pubblica carica le tavole in ordine, tutte 4:5, senza ingrandirne o spostarne nessuna: basta poco e la linea si spezza. `grafica.py` resta per i post singoli, le storie, le copertine e i caroselli di un cliente.

Schemi e campi: `references/schemi.md`. Misure e zone coperte dalle app: `references/formati.md`.

1. **Una cosa sola**: chi la vede e cosa deve fare dopo. Se le cose sono due, sono due grafiche.
2. **Testi prima**: una frase per tavola, 30 parole al massimo. La prima si regge da sola. L'ultima ha una sola azione.
3. **Vero**: niente promesse di risultati; un numero ha la fonte sotto; le pagine con marchi inventati hanno scritto «Sito d'esempio».
4. **Stile**: `umbra` è solo nero, argento ed eclissi, senza persone nelle foto. Per un cliente si usano i suoi colori e caratteri, mai questo stile.
5. **Guardare** `foglio.jpg` in piccolo, poi ogni tavola intera. Gli avvisi si sistemano togliendo parole.

I lavori e le immagini non si salvano in questo repo, salvo quelle che servono a una pagina.
