---
name: umbra-demo
description: Costruisce, migliora, prova e pubblica le pagine di questo repo (anteprime di siti, strumenti interattivi, scene 3D). Da usare per ogni pagina nuova in lead/ o h/, per rifare una pagina, per il controllo grafico e prima di pubblicare.
---

# Pagine di umbra-agency.github.io

Una pagina qui è **una cosa che si usa** dal telefono, fatta con i dati veri di un'attività, con il sito intorno.

## Prima

- `main` = online. `git pull` prima di scrivere: ci lavorano più sessioni.
- Cartelle **nuove** sempre, dentro `lead/`. Le pagine esistenti non si toccano senza un sì del proprietario.
- Viene pubblicato solo quello che è elencato in `.github/workflows/pages.yml`: una cartella fuori da lì dà 404.

## Passi

Gli script si lanciano dalla radice del repo: `S=.claude/skills/umbra-demo/scripts`.

1. `python3 $S/archivio.py <settore> <città>`: cosa c'è già di simile. Si parte da lì, o si evita di ripetersi.
2. Tre idee in una riga l'una, scelte con le cinque domande di `references/idee.md`.
3. Direzione visiva in cinque righe, con `references/gusto.md`. Se tolto il nome non si capisce di chi è, è generica.
4. Costruire dallo scheletro di `references/librerie.md`, prima a 390 px. Per scene e oggetti: `references/tre-d.md`. La pagina parte piena, ogni scelta cambia subito qualcosa, alla fine c'è un messaggio pronto.
5. Provare e **guardare le immagini**:

```bash
python3 $S/prova.py passi   lead/nome "||azione1||azione2" 390 844
python3 $S/prova.py provini lead/nome md 8
python3 $S/prova.py stress  lead/nome
python3 $S/prova.py og      lead/nome
python3 $S/prova.py scena   lead/nome     # se c'è il 3D: la foto per chi non ce l'ha
python3 $S/prova.py senza3d lead/nome
```

6. `bash $S/pubblica.sh "Nome: cosa fa la pagina" lead/nome`, poi aprire il link vero dopo circa cinque minuti.

## Prima di dire che è finita

- Primo schermo del telefono: oggetto intero, titolo non sopra l'oggetto, bottone visibile.
- L'azione principale fatta fino in fondo e il messaggio finale riletto ad alta voce.
- Quello che è d'esempio è dichiarato in `data-note`. Niente inventato presentato come vero.
- `noindex`, intro e `og.jpg` ci sono. Con il 3D c'è anche la foto di riserva.

Una trappola nuova si aggiunge alla tabella di `references/librerie.md` o `references/tre-d.md`, nello stesso commit. Se si può controllare da soli, si aggiunge il controllo a `scripts/prova.py`.
