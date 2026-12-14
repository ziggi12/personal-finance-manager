# La tua finanza – prima versione

Questa è una prima PWA prototipale, realizzata per iniziare a testare l'interfaccia e la registrazione manuale dei movimenti.

## Contenuto
- `index.html`: applicazione completa lato browser.
- `manifest.webmanifest`: impostazioni installazione PWA.
- `sw.js`: cache offline di base.

## Come provarla
Apri `index.html` in un browser per una prova locale. Alcune funzioni PWA, soprattutto installazione e service worker, richiedono un indirizzo HTTPS.

Per installarla su Android:
1. Pubblica i tre file su un hosting statico HTTPS (ad esempio GitHub Pages o Cloudflare Pages).
2. Apri l'indirizzo con Chrome su Android.
3. Dal menu di Chrome seleziona "Installa app" oppure "Aggiungi a schermata Home".

## Attenzione: versione prototipale
- I dati sono salvati in `localStorage` sul dispositivo/browser.
- Non c'è sincronizzazione tra dispositivi né collegamento a Revolut.
- L'inserimento rapido in linguaggio naturale usa un riconoscimento molto semplice a regole, non un modello AI.
- Il motore di allocazione è una bozza dimostrativa: non deve essere usato per trasferire denaro o prendere decisioni d'investimento senza una successiva validazione.
- Esegui backup frequenti dalla sezione Impostazioni.
- Non inserire credenziali bancarie, password o dati di carte.

La prossima versione dovrà aggiungere: spese ricorrenti e future, calendario delle scadenze, budget variabili, debiti, liquidità iniziale, gestione corretta dei trasferimenti in uscita e in entrata, test del motore di allocazione e protezione/backup più robusti.
