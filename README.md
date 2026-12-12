# Bloom House · web app per caffè

**Prova online:** dopo aver attivato GitHub Pages (vedi sotto) l'app è su `https://<tuo-utente>.github.io/<nome-repo>/`.

Progetto d'esame: una **web app** per un caffè. I clienti si registrano, ordinano dal
tavolo e vedono il **preconto**. Le comande vanno da sole al **Bar** (caffè e bevande), in
**Pizzeria** (pizze) e in **Cucina** (primi e dolci). La **Cassa** gestisce solo i soldi: conti, pagamenti e scontrini.
HTML, CSS e JavaScript puri, nessuna installazione.

## File

```
index.html     la web app per il browser (computer e tablet): apertura, lato cliente e lato staff
mobile.html    la stessa app pensata prima per il telefono (si installa come app; sul computer si vede dentro un telefono)
sito.html      landing page del caffè (usa menu-dati.js, sito.js, sito.css)
manifest.webmanifest, sw.js, images/app/   per installare l'app sul telefono e aprirla anche offline
menu-dati.js   il menu: caffè, bevande, primi, pizze e dolci, con prezzi, foto, descrizioni e opzioni
images/menu/   una foto per ogni prodotto
images/site/   foto della landing e della schermata di apertura
```

## La web app (index.html e mobile.html)

Le due pagine hanno le stesse funzioni. `index.html` è per il browser del computer; se la apri da un telefono ti porta da sola a `mobile.html` (per restare sulla versione web aggiungi `?web` all'indirizzo). `mobile.html` è pensata prima per il telefono: sul computer la vedi al centro, dentro la sagoma di un telefono.

Nella schermata di apertura:

- **Menu** (tazza con il cuore): senza login, con lo stesso stile scuro e oro dell'Area lavoro. Prima del menu il cliente
  sceglie **Solo menu** (guarda senza ordinare), **Ordino al tavolo** (tastierino con il numero) oppure **Da portare via**
  (l'ordine prende un numero d'asporto A1–A6, sala "Asporto" nell'Area lavoro, e si ritira alla cassa).
  Carrello, ordini e preconto sono **separati per tavolo o asporto**: cambiando tavolo (pulsante in alto) non si vedono
  gli ordini del tavolo di prima.
  Il **carrello** è sempre visibile: pannello a destra sul computer, barra in basso sul telefono; ogni riga si può
  modificare (quantità e opzioni, anche le creazioni del Lab) o rimuovere. Il cliente può scrivere il suo nome nel carrello. Menu con foto, carrello,
  invio dell'ordine, stato dei piatti in tempo reale, preconto (IVA e alla romana),
  chiedi il conto, chiama il cameriere. Si apre direttamente anche con `index.html#cliente`
  oppure, da un QR code sul tavolo, con `index.html?tavolo=7`. Con il QR code il tavolo è già impostato.
- **Primi** (10 piatti di pasta) e **Pizze** (10 pizze), con foto e opzioni (tipo di pasta o impasto, aggiungi, togli).
  I primi vanno in **Cucina**, le pizze in **Pizzeria**.
- **Bevande**: 18 bevande con foto (tè e tisane, chai, cioccolata calda, spremuta, smoothie, limonata, tè freddo,
  aranciata, acqua, spritz, gin tonic, cocktail, birra, vino) con le loro opzioni (limone, miele, ghiaccio, latte…).
  Vanno al **Bar**; le bevande alcoliche hanno IVA al 22%.
- **Lab** (ultima scheda del menu cliente, solo per i clienti: non compare nell'Area lavoro): quattro laboratori. *Caffè*: il cliente crea il suo caffè passo per passo
  (caffè, latte, panna, amaro o alcol, tazza, tocco finale) e vede la tazza cambiare in tempo reale,
  con nome e prezzo. Va al **Bar** come gli altri caffè. Le opzioni e i prezzi sono in `menu-dati.js`
  (gruppi `stBase`, `stMilk`, `stPanna`, `stAlcol`, `stTazza`, `stExtra`).
  *Bevanda*: base (tè, tisana, cioccolata, limonata, tè freddo, succo, smoothie, tonica, prosecco), frutta ed erbe,
  dolcezza, latte o panna, alcol, caldo/freddo/frozen e bicchiere; riconosce Mojito, Spritz e Gin tonic. Va al **Bar**
  (gruppi `lb...`).
  *Primo*: formato di pasta (spaghetti, tagliatelle, penne, rigatoni, fusilli, farfalle, ravioli, gnocchi), sugo,
  aggiunte e servizio, con il piatto disegnato dall'alto; riconosce Amatriciana, Arrabbiata, ai gamberi. Va in **Cucina** (gruppi `lp...`).
  *Pizza*: impasto, base (rossa, bianca, pesto), formaggio, condimenti e taglio; riconosce Margherita, Diavola,
  Capricciosa e altre. Va in **Pizzeria** (gruppi `lz...`).
- **Galleria** (la cornice al centro): le opere dell’artista con prezzo, tecnica e misure, filtri (in sala adesso,
  in vendita, vendute), la foto della parete di oggi e il pulsante “Mi interessa” (la richiesta arriva allo staff).
  Si apre anche con `index.html#galleria`. Le 8 immagini in `images/galleria/` sono **immagini a scopo didattico, diritti dei rispettivi autori** (fonte: Pinterest): servono solo a mostrare come funziona la galleria in questo progetto d'esame. Titoli, misure e prezzi sono inventati. Le foto delle opere vere si caricano da *Impostazioni → Galleria* oppure si mettono in `images/galleria/`; con l'interruttore “Nota immagini di esempio” la nota sparisce. Il titolare cambia foto, titoli, prezzi, toglie la nota e carica
  la foto della parete da *Impostazioni → Galleria*.
- **Area lavoro** (tazza di espresso): scegli chi sei (cameriere, cassa, cucina, pizzeria, titolare) e inserisci il PIN.

| Sezione | PIN di prova | Cosa vede |
|---|---|---|
| Cameriere (Marco, Sara, Luca) | 1111, 1212, 1313 | Tavoli, ordini, prenotazioni |
| Cassa (Giulia) | 2222 | Solo **Cassa** e **Pagamenti**: conti dei singoli tavoli, conto in autonomia, sconti, incassi. In *Pagamenti* vede i conti **da pagare** e i **pagati** di oggi; può ristampare o **annullare uno scontrino** con il motivo: l'RT emette un *documento di annullo* (o di *reso* se non è di oggi) con il numero e la data dello scontrino originale. Prima di inviare un importo al terminale vede l'**anteprima dello scontrino** con il logo e può scegliere **Non stampare** (scontrino solo digitale, trasmesso comunque). Non vede Tavoli, Comande, Prenotazioni, Report e Impostazioni |
| Cucina | 3333 | Solo le comande della cucina (primi e dolci) |
| Pizzeria | 4444 | Solo le comande della pizzeria (le pizze) |
| Titolare (Antonio) | 0000 | Tutto |

Cliente di prova: `cliente@demo.it`, password `demo123`.

## Dove vanno le comande

| Categoria | Postazione |
|---|---|
| Caffè, Bevande | Bar |
| Primi | Cucina |
| Pizze | Pizzeria |
| Dolci | Cucina |

Si cambia in `menu-dati.js` (campo `station` in `CATS`).

## Come provarlo

1. Apri la cartella in VS Code e installa l'estensione **Live Server**.
2. Tasto destro su `index.html` (web) o `mobile.html` (telefono) → **Open with Live Server**.
3. Per vedere tutto il flusso apri due schede: `index.html#cliente` (cliente) e `index.html`
   con la cucina (3333), la pizzeria (4444) o la cassa (2222). Quando il cliente invia l'ordine, la comanda
   compare subito nell'altra scheda; quando la cucina segna "Tutto pronto", il cliente lo vede.

## Dati e limiti

Prototipo front-end: ordini, clienti e tavoli sono nel `localStorage` del browser
(chiave `tc-demo-v5`), quindi cliente e staff si vedono solo nello stesso browser.
Le password dei clienti sono solo offuscate: un prodotto vero ha bisogno di server,
database e login sicuro. Per ricominciare: il tasto ↺ nella schermata di apertura.

Foto: [Unsplash](https://unsplash.com) (licenza Unsplash, uso gratuito).

## Versione mobile (app installabile)

Apri `mobile.html` dal telefono:

- **Android (Chrome):** premi *Installa app* (oppure menu ⋮ → *Aggiungi a schermata Home*).
- **iPhone (Safari):** premi *Condividi* → *Aggiungi alla schermata Home*.

L'app si apre a tutto schermo con l'icona Bloom House e funziona anche senza internet. L'installazione funziona solo da un indirizzo https, come GitHub Pages.

## Pubblicare su GitHub Pages

1. Nel repository vai su **Settings → Pages**.
2. In *Build and deployment* scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, poi **Save**.
3. Dopo uno o due minuti l'app è online:
   - web: `https://<tuo-utente>.github.io/<nome-repo>/`
   - mobile: `https://<tuo-utente>.github.io/<nome-repo>/mobile.html`
   - sito del caffè: `https://<tuo-utente>.github.io/<nome-repo>/sito.html`

Il file `.nojekyll` dice a GitHub di pubblicare i file così come sono.

## Crediti

- **Galleria:** immagini a scopo didattico, diritti dei rispettivi autori (fonte: Pinterest). Non sono opere dell'autrice del progetto e non sono in vendita. Se sei l'autore di una di queste immagini e vuoi che venga tolta, apri una *issue* e la rimuoviamo subito.

- Alcune foto del menu sono di [Unsplash](https://unsplash.com) (licenza Unsplash).
- Font: Cormorant Garamond, Manrope, Jost e Josefin Sans da Google Fonts.
