# Schemi e campi

```json
{"nome":"umbra-tavolo-vuoto","formato":"post","stile":"umbra","tavole":[ … ]}
```

I file escono in una cartella con quel nome: `umbra-tavolo-vuoto-01.jpg`, `-02.jpg`…

Valgono per tutte le tavole: `sopra` (riga piccola in alto), `titolo`, `testo`, `bottone`, `etichetta` («Sito d'esempio»), `piede` (al posto di «Scorri» e del numero), `misura` (forza la grandezza del titolo).
Nei testi: `*parola*` in corsivo argento (o nel colore del cliente), `|` va a capo.

| Schema | Quando | Campi suoi |
|---|---|---|
| `copertina` | la prima tavola | `pagina` o `immagine`: con il telefono. Senza: titolo grande e basta |
| `titolo` | una frase forte | – |
| `numero` | punti in fila | `numero` |
| `dato` | un numero che pesa | `dato`, `fonte` (obbligatoria se viene da fuori) |
| `elenco` | condizioni, cosa c'è dentro | `voci`: righe, oppure `["titolo","riga sotto"]`. Da 3 a 6 |
| `telefono` | far vedere una pagina | `pagina` o `immagine` |
| `confronto` | prima e dopo, due mondi | `sinistra`, `destra` (con `pagina` o `immagine`), `etichette` |
| `griglia` | per chi lavoriamo, un lavoro in 4–9 foto | `foto`: `[["file.jpg","Etichetta"],…]` |
| `foto` | un posto bello | `foto`, `punto` («50% 30%»: cosa resta al centro) |
| `chat` | la domanda che arriva sempre | `chi`, `battute`: `[["loro","…"],["noi","…"]]` |
| `chiusura` | l'ultima | `bottone` |

## La pagina dentro il telefono

```json
{"schema":"telefono","titolo":"Prende l'ordine *già scritto.*","testo":"Misura, gusto, scritta e giorno.",
 "pagina":"lead/nome-pagina","scorri":"#ordine","js":"document.querySelector('button').click()","attesa":1500,
 "nomi":{"Nome vero":"Nome inventato"},"etichetta":"Sito d'esempio"}
```

- `pagina`: cartella del repo, senza metterla online. Anche un indirizzo intero, se da qui si apre.
- `scorri`: pixel, o l'elemento da portare in alto. `js`: un'azione prima della foto. `attesa`: millisecondi dopo.
- `nomi`: sostituisce i testi. Non tocca le scritte dentro il 3D e le immagini: controllarle a occhio.
- `immagine`: una schermata verticale già pronta, al posto della pagina.

## Stile di un cliente

```json
"stile":{"nome":"Pasticceria Ortensia","fondo":"#143A34","testo":"#FFF6E8","secondario":"#C9D3C4","accento":"#F2A9B5","su_accento":"#143A34",
         "titoli":"fraunces","peso":500,"corpo":"figtree","corsivo":true}
```

I caratteri sono quelli in `lead/lib/fonts` del repo: `grafica.py --caratteri parola` li cerca. Con `corsivo:true` la parola tra asterischi è in corsivo, se il carattere ce l'ha. Lo script avvisa se il contrasto è basso.

## Avvisi

`NON CI STA`, `titolo di N righe`, `N parole`: si accorcia. `foto sgranata`: serve una foto larga almeno come la tavola. `parola vuota`, `promessa`: si riscrive.

## Carosello unito (`striscia.py`)

```json
{"nome":"umbra-siti","etichetta":"Siti d'esempio","piede":"Umbra · web design","tavole":[ … ]}
```

| Schema | Campi suoi |
|---|---|
| `copertina` | `sopra`, `titolo`, `testo`, `invito` («Scorri →») |
| `telefono` | i campi della pagina, più `riquadro` (un ritaglio sotto il testo) e `riga` (la scritta nel riquadro: solo se lì sotto non c'è già del testo) |
| `testo` | `blocchi`: uno o due, ognuno con `sopra`, `titolo`, `testo` |
| `elenco` | `titolo`, `voci` |
| `chiusura` | `titolo`, `testo`, `bottone`, `sotto`, `sfondo` (una pagina o una foto che entra in dissolvenza dalla tavola prima) |

Il telefono sta sul taglio a sinistra della sua tavola, quindi la prima pagina si vede già dalla copertina. Da cinque a otto tavole. Alternare i colori delle pagine: due verdi di fila sembrano la stessa cosa.
`zona` del riquadro: `[x, y, larghezza, altezza]` in pixel dello schermo da 390, due volte più largo che alto. `js` si esegue prima di scorrere, `js2` dopo.
