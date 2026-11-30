# ANIIMO SQUADS - Web app React

Questa repository contiene il codice sorgente di **Aniimo Squads**, una web app sviluppata in React per i giocatori di **Aniimo**. L'applicazione permette di creare un proprio database di Aniimo, comporre squadre da 4 slot, confrontarle tra loro e preparare fino a 4 team per le battaglie di gruppo. Nasce dalla conversione in React di una pagina HTML/CSS/JS già esistente (Squad Skills UI).

🌐 **Sito online:** [animo-project.netlify.app](https://animo-project.netlify.app)

![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white) ![JavaScript ES6+](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css&logoColor=white) ![localStorage](https://img.shields.io/badge/Web_Storage-localStorage-475569?style=flat-square) ![Oxlint](https://img.shields.io/badge/Oxlint-1.94-32F3E9?style=flat-square&logoColor=black) ![Tabler Icons](https://img.shields.io/badge/Tabler_Icons-SVG-206BC4?style=flat-square) ![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

---

> 🟡 **Stato del progetto:** in sviluppo. Questo file viene aggiornato a mano a mano che il progetto viene realizzato.

## 📑 Indice

- [Funzionalità](#-funzionalità)
- [Tecnologie Utilizzate](#-tecnologie-utilizzate)
- [Come Eseguire il Progetto Locale](#-come-eseguire-il-progetto-locale)
- [Struttura del progetto](#-struttura-del-progetto)
- [Architettura, Responsive Design e Media Query](#-architettura-responsive-design-e-media-query)
- [Albero del dom](#-albero-del-dom)
- [Validazione dei Campi del Form](#-validazione-dei-campi-del-form)
- [Come funziona](#-come-funziona)
- [Aspetto grafico](#-aspetto-grafico)
- [Convenzioni di codice](#-convenzioni-di-codice)
- [Aggiornamenti](#-aggiornamenti)
- [Realizzato da](#-realizzato-da)

### ✨ Funzionalità

L'applicazione è una single-page app in React, divisa in 4 pagine raggiungibili dall'header:

- **Database**: Griglia di schede con tutti gli Aniimo salvati, ricerca per nome e filtri per elemento e ruolo. Ogni Aniimo si può creare, modificare ed eliminare tramite un form in una finestra modale.
- **Import / Export JSON**: Il database si può importare da un file `.json` e scaricare come `aniimo-database.json` per farne una copia o spostarlo su un altro browser.
- **Squad**: Tabella con 4 slot. Per ogni slot si filtrano gli Aniimo per elemento e ruolo, si sceglie l'Aniimo e le sue skill, con le statistiche (DMG, Energy, CD, tag e descrizione) di trait, skill e ultimate. Il primo slot ha 2 skill e l'ultimate, gli altri 1 skill.
- **Compare**: Due squadre (Squad A e Squad B) affiancate per confrontarle.
- **Raid**: Builder di squadre e fino a 4 team salvati. Ogni team si può modificare, sostituire con la squadra presente nel builder o eliminare.
- **Salvataggio nel browser**: Database, squadre e team vengono salvati nel `localStorage` e ritrovati alla riapertura del sito. Il pulsante **Clear saved data** cancella tutto.
- **Sincronizzazione delle squadre**: Quando un Aniimo viene eliminato o modificato, le squadre e i team che lo usavano vengono aggiornati subito con il primo Aniimo disponibile.

## 🛠️ Tecnologie Utilizzate

- **React 19.3.x**: Componenti, stato (`useState`), effetti (`useEffect`), riferimenti (`useRef`) e un hook personalizzato (`useLocalStorage`).
- **Vite 8.4.x**: Server di sviluppo con aggiornamento istantaneo e build di produzione.
- **JavaScript (ES6+) / JSX**: Logica applicativa, gestione dei dati e degli eventi.
- **CSS3 / Variabili CSS**: Styling personalizzato tramite custom properties, Flexbox, Grid e media query.
- **Web Storage API (`localStorage`)**: Salvataggio dei dati nel browser.
- **Oxlint 1.94**: Controllo della qualità del codice.
- **Tabler Icons**: Icone SVG (licenza MIT) inserite direttamente nel componente `NavIcon`, senza librerie da installare.
- **Netlify**: Hosting del sito, con deploy automatico a ogni push sul ramo `main`.

## 🚀 Come Eseguire il Progetto Locale

Il sito si può provare anche online, senza installare niente, all'indirizzo [animo-project.netlify.app](https://animo-project.netlify.app). Per eseguirlo sul proprio computer:

1. **Clona il repository**:
   ```bash
   git clone https://github.com/lisasciacca/animo-project
   ```

2. **Installa le dipendenze**:
   ```bash
   cd animo-project
   npm install
   ```

3. **Avvia il server di sviluppo**:
   ```bash
   npm run dev
   ```
   Apri nel browser l'indirizzo mostrato nel terminale (di solito `http://localhost:5173/`). Il progetto usa Vite, quindi non va aperto con Live Server né direttamente dal file `index.html`.

4. **Altri comandi** (facoltativi):
   ```bash
   npm run build     # crea la versione di produzione nella cartella dist/
   npm run preview   # mostra in locale la versione di produzione
   npm run lint      # controlla il codice con Oxlint
   ```

---

## 📁 Struttura del progetto

```text
.
├── public/
│   └── favicon.svg            icona della scheda del browser
├── src/
│   ├── components/
│   │   ├── AbilityFields.jsx  campi di un'abilità (trait, skill, ultimate) nel form
│   │   ├── EntryCard.jsx      scheda di un Aniimo nella griglia del Database
│   │   ├── EntryForm.jsx      form per creare e modificare un Aniimo
│   │   ├── Footer.jsx         footer con link alle news, GitHub e copyright
│   │   ├── Modal.jsx          finestra modale riutilizzabile
│   │   ├── NavHeader.jsx      header sticky, menu mobile e intestazione della pagina
│   │   ├── NavIcon.jsx        icone SVG del sito
│   │   ├── SavedComp.jsx      riepilogo di un team salvato nel Raid
│   │   ├── SquadSlot.jsx      righe di uno slot della squadra
│   │   ├── SquadTable.jsx     tabella completa di una squadra
│   │   └── StatCells.jsx      celle con le statistiche di un'abilità
│   ├── hooks/
│   │   └── useLocalStorage.js useState che salva il valore nel localStorage
│   ├── pages/
│   │   ├── ComparePage.jsx    pagina Compare
│   │   ├── HomePage.jsx       pagina Database
│   │   ├── RaidPage.jsx       pagina Raid
│   │   └── pagesConfig.js     nome, icona e descrizione di ogni pagina
│   ├── utils/
│   │   ├── entryForm.js       conversione e validazione dei dati del form
│   │   └── squad.js           funzioni per squadre, filtri e badge
│   ├── App.css                stile dei componenti e media query
│   ├── App.jsx                stato principale e scelta della pagina
│   ├── index.css              variabili CSS e stile di base
│   └── main.jsx               punto di ingresso di React
├── .oxlintrc.json             regole di Oxlint
├── index.html                 pagina HTML che ospita l'app
├── package.json               dipendenze e script npm
├── vite.config.js             configurazione di Vite
└── README.md                  documentazione del progetto
```

---

## 📱 Architettura, Responsive Design e Media Query

L'applicazione è una **Single Page Application**: le pagine non sono file HTML separati, ma componenti che `App.jsx` mostra in base allo stato `currentPage`. Header, intestazione della pagina e footer sono comuni a tutte le pagine. Il layout si adatta alle dimensioni dello schermo con due breakpoint definiti in `App.css`:

- **Mobile (≤600px)**: Header compatto con il titolo e il pulsante ☰ che apre un menu a tendina. Barra del Database con la ricerca a tutta larghezza, schede degli Aniimo una sotto l'altra, spaziature ridotte.
- **Tablet (601px - 900px)**: Link di navigazione sempre visibili nell'header. Le due squadre di Compare e le due colonne del Raid (builder e team salvati) vanno una sotto l'altra.
- **Desktop (>900px)**: Squadre di Compare affiancate, builder e team salvati del Raid su due colonne, griglia del Database con più schede per riga.

Le tabelle delle squadre hanno una larghezza minima e sono inserite in un contenitore `.table-scroll` che scorre in orizzontale: su schermi piccoli scorre solo la tabella e non tutta la pagina. La griglia del Database usa `repeat(auto-fill, minmax(220px, 1fr))`, quindi il numero di colonne si adatta da solo alla larghezza disponibile.

---

## 🌳 Albero del dom

Struttura comune a tutte le pagine:

* **Intestazione (`<header class="site-header">`)**:
  * `.header-bar`: Contiene il titolo del sito, il pulsante `.menu-toggle` (solo mobile) e la navigazione `#site-nav` con i 4 link alle pagine.
* **Intestazione della pagina (`.page-intro`)**:
  * Titolo `<h1>` e descrizione della pagina aperta, presi da `pagesConfig.js`.
* **Contenuto (`<main class="page-content">`)**:
  * Mostra la pagina scelta (vedi sotto).
* **Piè di pagina (`<footer class="site-footer">`)**:
  * A sinistra i link **News** (sito ufficiale di Aniimo) e **GitHub**, a destra il copyright.

Sezioni delle singole pagine:

* **Database** (`HomePage`): barra `.db-toolbar` con ricerca, filtri, import/export e pulsante **New Aniimo**, griglia `.entry-grid` con le schede `EntryCard`.
* **Squad**: tabella `SquadTable` con 4 slot.
* **Compare** (`ComparePage`): due `SquadTable` affiancate, Squad A e Squad B.
* **Raid** (`RaidPage`): `SquadTable` del builder con i pulsanti di conferma e, a destra, i 4 riquadri `SavedComp` dei team salvati.

Finestre modali:

* **`Modal`**: finestra con il form `EntryForm`, aperta dalla pagina Database per creare o modificare un Aniimo.

---

## ✅ Validazione dei Campi del Form

### 1. Regole di Validazione

| Campo | Regola | Cosa viene controllato |
| ----- | ----- | ----- |
| **Name** | obbligatorio | Che non sia vuoto (gli spazi da soli non contano) |
| **Skill** | almeno una obbligatoria | Che almeno una skill abbia un nome |
| **Element, Role** | *nessuna* | Facoltativi. I suggerimenti arrivano da una `<datalist>` |
| **Trait, Ultimate** | *nessuna* | Facoltativi. Vengono salvati solo se hanno un nome |
| **DMG, Energy, CD** | *nessuna* | Se il valore è un numero viene salvato come numero, altrimenti come testo (es. `120%`) |
| **Tags** | *nessuna* | Testo separato da virgole, trasformato in un array |

### 2. Controllo tramite JavaScript (`entryForm.js`)

Il controllo è fatto dalla funzione `validateEntryForm()`, che restituisce un messaggio d'errore oppure `null` se il form è valido:

```javascript
export function validateEntryForm(form) {
  if (!form.name.trim()) return 'Please enter a name.'
  if (!form.skills.some((s) => s.name.trim())) return 'Please add at least one skill with a name.'
  return null
}
```

### 3. Visualizzazione degli Errori

Il messaggio d'errore viene salvato nello stato `error` di `EntryForm` e mostrato in rosso sopra i pulsanti (`.form-error`).

**Sequenza di invio:**
> Clic su **Add Aniimo** / **Save changes** → `preventDefault()` blocca l'invio nativo → `validateEntryForm()` controlla i campi → se c'è un errore, il messaggio compare sotto il form e l'invio si interrompe → se è tutto valido, `formToEntry()` converte i dati, l'Aniimo viene salvato e la finestra modale si chiude.

---

## ⚙️ Come funziona

Il codice è organizzato in **componenti React**: `main.jsx` monta `App`, che contiene lo stato principale e lo passa ai componenti tramite props.

1. **Stato principale (`App.jsx`)**: Il database (`entries`), le squadre (`squads`), i team del Raid (`savedComps`) e il team in modifica (`editingIndex`) usano l'hook `useLocalStorage`, con le chiavi dell'oggetto `STORAGE_KEYS`. Qui ci sono anche le funzioni che modificano i dati: `handleSaveEntry()`, `handleDeleteEntry()`, `handleConfirmRaid()`, `handleReplaceRaid()`, `handleDeleteRaid()` e `syncSquadsWith()`, che dopo ogni modifica al database aggiorna squadre e team.
2. **Salvataggio (`useLocalStorage.js`)**: Funziona come `useState`, ma legge il valore iniziale dal `localStorage` e lo salva a ogni modifica con un `useEffect`. Lettura e scrittura sono dentro `try/catch`, per non bloccare il sito se lo spazio finisce.
3. **Funzioni per le squadre (`squad.js`)**: `createDefaultSquad()` crea una squadra con i primi Aniimo, `filterEntries()` filtra per elemento e ruolo, `resolveSlot()` e `resolveSquad()` sostituiscono con il primo Aniimo disponibile quelli che non esistono più. `sameId()` confronta gli id come stringhe, perché il valore di un `<select>` è sempre una stringa.
4. **Funzioni del form (`entryForm.js`)**: `entryToForm()` e `formToEntry()` convertono i dati tra il formato del database (numeri e array di tag) e quello del form (solo testo). `validateEntryForm()` controlla i campi obbligatori.
5. **Navigazione (`NavHeader.jsx`, `pagesConfig.js`)**: L'header cambia la pagina con `onNavigate`. Su mobile il menu si apre con il pulsante ☰ e si chiude scegliendo una pagina, con Esc o cliccando fuori (`useEffect` + `useRef`).
6. **Database (`HomePage.jsx`)**: Filtra gli Aniimo per nome, elemento e ruolo. Il file JSON viene letto con `file.text()` e `JSON.parse()`, mentre l'export crea un `Blob` e lo scarica con un link temporaneo.
7. **Squadre (`SquadTable.jsx`, `SquadSlot.jsx`)**: Ogni slot salva `entryId`, `selectedSkills`, `filterElement` e `filterRole`. `SquadSlot` passa ogni modifica ad `App` tramite `onChange`, creando sempre un nuovo oggetto senza modificare lo stato esistente.
8. **Raid (`RaidPage.jsx`, `SavedComp.jsx`)**: Mostra il builder e i 4 team salvati, con le azioni di modifica, sostituzione ed eliminazione.
9. **Finestra modale (`Modal.jsx`)**: Si chiude con la X, con Esc o cliccando fuori, e blocca lo scorrimento della pagina sotto finché è aperta.
10. **Formato del JSON**: Il file da importare è un array di oggetti con questa forma:
    ```json
    [
      {
        "id": 1,
        "name": "Blaze",
        "element": "Fire",
        "role": "DPS",
        "trait": { "name": "Hot", "dmg": 10, "energy": 0, "cd": 0, "tags": ["burn"], "descriptor": "..." },
        "skills": [
          { "id": "s1", "name": "Ember", "dmg": 50, "energy": 20, "cd": 3, "tags": ["aoe"], "descriptor": "..." }
        ],
        "ultimate": { "name": "Inferno", "dmg": 300, "energy": 100, "cd": 20, "tags": ["ult"], "descriptor": "..." }
      }
    ]
    ```

---

## 🎨 Aspetto grafico

L'applicazione ha un tema scuro, minimale e piatto, senza ombre né gradienti. Lo sfondo è un blu notte molto scuro (`#0f172a`), le superfici delle schede e delle tabelle sono un blu ardesia (`#1e293b`) con bordi sottili e angoli arrotondati (8px per i controlli, 12px per le schede). Il colore d'accento è un indaco (`#6366f1`), usato per il pulsante principale, la pagina attiva nella navigazione e i campi selezionati, mentre le azioni secondarie usano sfondi grigi trasparenti e quelle di eliminazione un rosso tenue. Gli elementi degli Aniimo hanno badge colorati (rosso per Fire, blu per Water, verde per Grass e così via) e i ruoli piccole etichette dello stesso stile. Il testo principale è quasi bianco (`#f8fafc`), quello secondario grigio-azzurro (`#94a3b8`). Il font è Segoe UI, con gerarchie chiare tra titoli, etichette e testo, e le icone sono le versioni outline di Tabler Icons.

---

## 📝 Convenzioni di codice

- **camelCase** per variabili, funzioni e gestori di eventi: `entries`, `filterEntries()`, `handleSaveEntry()`.
- **PascalCase** per i componenti React: `SquadTable`, `EntryCard`, `NavHeader`.
- **UPPER_SNAKE_CASE** solo per le costanti di configurazione, note prima di eseguire il codice: `PAGES`, `STORAGE_KEYS`, `MAX_TEAMS`, `NEWS_URL`.
- **const** di default, mai `var` e niente `innerHTML`: il DOM viene creato da React tramite JSX.
- **Stato immutabile** Ogni modifica crea un nuovo oggetto o array (`map`, `filter`, spread `...`) invece di modificare quello esistente.
- **Nomi descrittivi, apici singoli e commenti** Nomi in lingua inglese e commenti in italiano.

---

## 🔄 Aggiornamenti

| Versione | Descrizione |
| :--- | :--- |
| **ver. 0.0** | Commit iniziale e impostazione del progetto |
| **ver. 1.0** | Working site |
| └─ **ver. 1.0.1** | Minor fix |

---

## 👥 Realizzato da

| Persona | Ruolo |
| :--- | :--- |
| [Lisa Irene Sciacca](https://github.com/lisasciacca) | README, React, CSS, JavaScript |
