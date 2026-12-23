# Meccaniche: cosa si può far fare a una pagina

Una meccanica è quello che chi apre la pagina **fa con le dita**. Il sito intorno viene dopo. Prima di usarne una guardare `archivio.py <settore> <città>`: due attività della stessa zona e dello stesso settore non ricevono la stessa.

I link partono da `https://umbra-agency.github.io/`.

| Meccanica | Va bene per | Esempio | Fatta con |
|---|---|---|---|
| **Cosa c'è adesso**: la pagina cambia con l'ora o il giorno | forni, bar, mercati, orari complicati | `lead/forno-ghilardi-fillungo/`, `lead/porato-bakery/` | `new Date()`, scena che cambia |
| **Componi e vedi**: ogni risposta cambia l'oggetto, alla fine c'è la richiesta scritta | torte, taco, bomboniere, mobili | `lead/porato-bakery/#torta`, `lead/la-hacienda-legnano/#taco` | `B.passi` + 3D o SVG + `B.msg` |
| **Il nome del cliente sopra**: etichetta, targhetta, invito | cantine, matrimoni, regali | `lead/cordella-2027/`, `lead/la-casa-di-jasmine-2027/` | texture da canvas |
| **Si entra solo se**: bussare, parola d'ordine, tessera | cocktail bar, locali a tema, club | `lead/il-clan-nervi/` | stati e animazione |
| **Fai qualcosa con le mani e portalo via**: ritagliare, colorare, diploma | aperture, famiglie, feste | `lead/la-hacienda-legnano/#taglio`, `h/fattoria-il-bruco/giro/` | canvas, salva o condividi |
| **La vetrina che gira**: pochi oggetti, ognuno con la sua storia | antiquari, gioiellieri, artigiani | `lead/history-vintage-store/` | 3D con cambio oggetto |
| **La serata ora per ora**: si trascina il tempo e cambia la luce | ville, hotel, ristoranti con terrazza | `lead/gioiello-del-tirreno-2027/` | `B.giro` |
| **I tavoli**: si dispongono gli ospiti e la pianta arriva pronta | matrimoni, eventi, ristoranti | `lead/gioiello-del-tirreno-2027/` | `B.piano` |
| **E se piove?**: la paura detta per prima, con la risposta | location all'aperto, sport, gite | `lead/parco-dei-platani-2027/` | confronto prima/dopo |
| **Fai tu il cliente**: il titolare percorre la strada dall'annuncio alla richiesta che gli arriva | chi compra un servizio, non un sito | `lead/cesarini-due-mesi/` | telefono finto, `B.passi` |
| **Dal caos all'ordine**: entrano messaggi alla rinfusa, esce il file che usa già | negozi in diretta, magazzini, segreterie | `lead/biancabi-store-easyfatt/` | coda animata, file scaricabile |
| **Abbassa il volume**: la paura si vede e si sente, poi si spegne con un gesto | dentisti, studi medici, aerei, tatuaggi | `us/low-street-dental/` | manopola 3D, suono da codice, carattere che dimagrisce |
| **Prepara la visita**: cinque comandi, e il racconto di come andrà si riscrive | cliniche, spa, parrucchieri, chi riceve su appuntamento | `us/low-street-dental/#desk` | tavolo di comandi 3D, scheda da salvare |
| **La luce giusta**: lo stesso oggetto in tre momenti della giornata | gioielli, tessuti, ottici, vernici | `us/maren-vale/` | pietra calcolata raggio per raggio, tre ambienti |
| **La misura con una moneta**: il telefono diventa un metro | anelli, bracciali, cornici, occhiali | `us/maren-vale/#size` | SVG in millimetri tarato su una moneta |
| **Il tempo che passa scorrendo**: anni in un dito | distillerie, cantine, formaggi, restauri | `us/copper-fenn/` | `U.pin`, vetro che piega lo sfondo |
| **Sposta il sole**: si sceglie l'ora guardando com'è | barche, terrazze, ville, stabilimenti | `us/halyard-and-co/` | mare con riflesso, cielo a orari |
| **La carta fa i conti**: si toccano le tappe, esce il programma con gli orari | escursioni, barche, tour, NCC | `us/halyard-and-co/#day` | SVG, distanze vere, avviso se si fa tardi |
| **La meridiana**: si sposta l'ombra su un giorno, e sotto cambiano date e pagamenti | preventivi, consegne, lavori con una scadenza, prenotazioni | `lead/proposta/#esempio` | ombra calcolata, la stessa luce su tutta la pagina |
| **Lui ti risponde**: a ogni scelta un parere, con la voce del titolare | arredatori, sarti, fioristi, chef | `us/ottoline-moss/` | stanza 3D, regole scritte a mano |
| **Il garage**: mezzo in 3D, date, preventivo in tre tocchi | noleggi, officine, barche | `lead/supercar/stz-luxury-rent/` | 3D + `B.cal` |

## Scegliere tra tre idee

Scriverne tre in una riga l'una, poi dare un punto per ogni sì:

1. Si capisce in tre secondi, senza leggere?
2. Può succedere solo a loro, con i loro dati veri?
3. Finisce in qualcosa che gli serve: una richiesta scritta bene, un tavolo, una data?
4. Il titolare la farebbe vedere a qualcuno?
5. È diversa dalle ultime tre demo fatte?

Sotto quattro punti si cerca ancora. A pari punti vince quella che si fa in meno tempo.

## Per gli americani

Le basi in inglese stanno in `us/<nome>/`, non in `lead/`: il link lo leggono loro. Marchi inventati, `BIZ={…}` in cima allo script per cambiarle in fretta. La vetrina con tutte e cinque è `us/five/`.
