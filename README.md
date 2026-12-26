# Calcolatore Chart C

Web-app per il calcolo di pesi, momenti e baricentri (STA CG e BL CG) con variazioni IN/OUT, basata sul foglio di calcolo della Chart C e sul Form A.

**App online (PWA):** https://francescoscaro.github.io/Calcolatore-Chart-C/

> Strumento di supporto: fanno fede i documenti ufficiali (Chart C, Form A, RFM).

## Funzioni

- **Base iniziale:** Basic Weight, Basic Long Moment, Basic STA CG, Basic Lateral Moment, Basic BL CG.
- **Variazioni IN / OUT:** si parte da una sola variazione; il tasto “+ Aggiungi variazione” crea le successive. Ogni riga ha WGT, LONG MOMENT, LATERAL MOMENT facoltativo (se assente eredita il valore precedente), N. item facoltativo (riferimento Chart A) e descrizione facoltativa. Il bordo della riga è verde per IN e rosso per OUT.
- **Riordino e modifica:** ↑ / ↓ per spostare una variazione, “Duplica” per copiarla, “Elimina” (con doppio tocco di conferma se la riga è compilata).
- **Tastiera:** Invio passa al campo successivo; sull'ultimo campo (Descrizione dell'ultima variazione) aggiunge una nuova variazione.
- **Risultati cumulativi e finali:** peso, momento longitudinale, STA CG, momento laterale, BL CG dopo ogni variazione e risultato finale.
- **Riepilogo Chart C compilata:** modulo Chart C ricostruito in HTML/SVG con gli stessi campi e le stesse diciture, compilato con base, variazioni (N. item nella colonna IN/OUT, descrizione, carico, totali cumulativi) e paginazione automatica (23 righe per pagina). S/N, REGISTRATION MARKS e SIGNAT. restano da compilare a mano. Su telefono il modulo Chart C si può scorrere in orizzontale per intero, oppure vedere in schede leggibili con gli stessi campi; su schermi larghi compare il modulo esteso.
- **Salva, esporta, stampa:** esporta/importa la bozza in JSON, copia il riepilogo testuale; «Stampa / PDF» su computer apre la stampa del browser (con foglio dedicato), da telefono genera un PDF riepilogativo da stampare, salvare o condividere (su iPhone tramite il menu Condividi, su Android tramite il menu di condivisione o il download).
- **Le mie schede:** salva più configurazioni con un nome nel browser e riaprile quando vuoi.
- **I miei item:** libreria locale facoltativa (etichetta + WGT + momenti) richiamabile con “+ IN” / “+ OUT”.
- **Guida Chart C:** guida in tre passi con glossario ed esempio guidato a numeri fittizi, caricabile nel calcolatore con un tocco.
- **Controlli:** verifica di coerenza tra STA CG / BL CG inseriti e quelli calcolati (soglia 1 mm, non bloccante); errori campo per campo; il calcolo si ferma alla prima riga non valida; peso cumulato sempre maggiore di zero; valori non validi o fuori intervallo.
- **Versione e offline:** versione visibile e stato Online/Offline; funziona offline dopo il primo caricamento (service worker, cache `chartc-v4`).
- **Tema e installazione:** tema chiaro/scuro automatico; installabile come app su iPhone/iPad (Safari) e Android (Chrome).
- **Salvataggio automatico:** la bozza corrente è salvata nel browser (`localStorage`); “Azzera tutto” cancella la bozza ma conserva schede e item.

## Installazione sul telefono

- **iPhone/iPad (Safari):** apri il link, tocca **Condividi** → **Aggiungi alla schermata Home**.
- **Android (Chrome):** apri il link, menu **⋮** → **Installa app** / **Aggiungi a schermata Home**.

## Uso

1. Inserisci i cinque valori della base iniziale (i valori STA CG e BL CG sono usati solo come verifica).
2. Per ogni variazione scegli IN o OUT e inserisci WGT, LONG MOMENT e, se disponibile, LATERAL MOMENT del Form A; puoi aggiungere una descrizione. Il tasto `±` cambia il segno.
3. Controlla i risultati nella sezione 3 e il riepilogo compilato nella sezione 4, poi trascrivi i valori nella Chart C ufficiale, sezione BASIC WEIGHT, MOMENT & COG.

## Struttura del progetto

- `index.html` – applicazione completa (HTML, CSS, JavaScript; include il modulo Chart C ricostruito in SVG).
- `manifest.webmanifest` – configurazione PWA e icone.
- `sw.js` – service worker per l'uso offline (cache `chartc-v4`).
- `icon-*.png` – icone app (incluse le versioni `maskable` per Android).

## Privacy

Tutti i calcoli avvengono sul dispositivo. Bozza, schede salvate e “I miei item” restano solo nel `localStorage` del browser; nessun dato viene precaricato nel codice né inviato a server esterni.

## Licenza e diritti

© 2026 Francesco Scaro. **Tutti i diritti riservati.** Il codice e i contenuti non sono distribuibili, copiabili, modificabili o riutilizzabili senza autorizzazione scritta dell'autore. Nessuna licenza viene concessa.
