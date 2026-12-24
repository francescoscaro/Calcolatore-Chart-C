# Calcolatore Chart C

Web-app per il calcolo di pesi, momenti e baricentri (STA CG e BL CG) con variazioni IN/OUT, basata sul foglio di calcolo della Chart C e sul Form A.

**App online (PWA):** https://francescoscaro.github.io/Calcolatore-Chart-C/

> Strumento di supporto: fanno fede i documenti ufficiali (Chart C, Form A, RFM).

## Funzioni

- Base iniziale: Basic Weight, Basic Long Moment, Basic STA CG, Basic Lateral Moment, Basic BL CG.
- Variazioni IN (aggiunge) / OUT (rimuove) con WGT, LONG MOMENT e LATERAL MOMENT facoltativo (se assente eredita il valore precedente).
- Risultati cumulativi dopo ogni variazione e risultato finale: peso, momento longitudinale, STA CG, momento laterale, BL CG.
- Verifica di coerenza tra STA CG / BL CG inseriti e quelli calcolati (soglia di avviso 1 mm, non bloccante).
- Errori campo per campo; ogni riga deve essere completa (IN/OUT + WGT + LONG MOMENT), il calcolo si ferma alla prima riga non valida.
- Controlli su peso cumulato (deve restare maggiore di zero) e su valori non validi o fuori intervallo.
- Salvataggio automatico della bozza nel browser (`localStorage`); "Azzera tutto" la cancella.
- Funziona offline dopo il primo caricamento (service worker).
- Tema chiaro/scuro automatico in base alle impostazioni del telefono.
- Installabile come app su iPhone/iPad (Safari) e Android (Chrome).

## Installazione sul telefono

- **iPhone/iPad (Safari):** apri il link, tocca **Condividi** → **Aggiungi alla schermata Home**.
- **Android (Chrome):** apri il link, menu **⋮** → **Installa app** / **Aggiungi a schermata Home**.

## Uso

1. Inserisci i cinque valori della base iniziale (i valori STA CG e BL CG sono usati solo come verifica).
2. Per ogni variazione scegli IN o OUT e inserisci WGT, LONG MOMENT e, se disponibile, LATERAL MOMENT del Form A. Il tasto `±` cambia il segno.
3. Trascrivi i risultati nella Chart C ufficiale, sezione BASIC WEIGHT, MOMENT & COG.

## Struttura del progetto

- `index.html` – applicazione completa (HTML, CSS, JavaScript).
- `manifest.webmanifest` – configurazione PWA e icone.
- `sw.js` – service worker per l'uso offline.
- `icon-*.png` – icone app (incluse le versioni `maskable` per Android).

## Privacy

Tutti i calcoli e il salvataggio della bozza avvengono solo sul dispositivo; nessun dato viene inviato a server esterni.

## Licenza e diritti

© 2026 Francesco Scaro. **Tutti i diritti riservati.** Il codice e i contenuti non sono distribuibili, copiabili, modificabili o riutilizzabili senza autorizzazione scritta dell'autore. Nessuna licenza viene concessa.
