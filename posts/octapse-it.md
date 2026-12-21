# Octapse: Sviluppo di un’App Local-First per Note e Attività

*Pubblicato il 21 Dicembre 2026 · Argomenti Generali*

Octapse è un’app per note e attività per Linux e Android. Tutto ciò che si scrive resta in normali file Markdown, in una cartella scelta dall’utente. Non serve alcun account e l’app funziona offline. È in sviluppo attivo: esistono versioni di prova per entrambe le piattaforme, ma non c’è ancora un download pubblico.

![Scheda di anteprima di Octapse: «Your tasks live inside your notes, and Octapse finds them.»](images/octapse-card.webp)

## Perché la sto sviluppando

Octapse prosegue l’idea del mio [Editor Markdown Portatile](portable-markdown-editor-it.html): le note devono essere semplici file, leggibili anche senza un’app specifica. Octapse porta questa idea da uno strumento in un singolo file a un’applicazione completa e aggiunge ciò che più mi mancava: attività scritte dentro le note a cui appartengono e raccolte automaticamente in un unico elenco.

## Che cosa fa

- **Note in Markdown puro** con editor in anteprima dal vivo, `[[link]]` tra le note e collegamenti inversi.
- **Attività scritte nelle note** (righe `- [ ]` con data di scadenza), raccolte nelle viste «Oggi» e «In arrivo».
- **Ricerca full-text** sull’intera cartella.
- **Moduli opzionali** previsti per la prima versione, come bacheche Kanban, matrice di Eisenhower, canvas e mappe mentali. Ogni modulo resta disattivato finché non viene attivato.
- **Nessun account e nessun tracciamento.** L’app funziona senza connessione a Internet.

## Regole di progetto senza eccezioni

Quattro regole guidano ogni decisione del progetto:

1. **I file semplici sono l’unica fonte dei dati.** L’indice di ricerca è una cache che può essere eliminata e ricostruita in qualsiasi momento.
2. **Le modifiche sono minime e fedeli al byte.** Spuntare una casella cambia solo quel carattere. Fine riga, spaziatura e il resto del file restano identici, e ogni scrittura è atomica.
3. **Il nucleo non effettua chiamate di rete.** Tutto ciò che usa la rete è un modulo opzionale, disattivato finché l’utente non lo abilita.
4. **Il nucleo resta snello.** Le funzioni opzionali sono moduli separati, da cui il nucleo non dipende mai.

## Come è costruita

L’app usa un guscio **Tauri 2** con nucleo in **Rust**, un’interfaccia **Svelte 5** in **TypeScript** rigoroso, l’editor **CodeMirror 6** e **SQLite FTS5** per la ricerca. Interfaccia e nucleo si incontrano soltanto in un contratto tipizzato, generato dal lato Rust.

| Indicatore (dicembre 2026) | Numero |
| :--- | :--- |
| Crate Rust nel workspace | 29 |
| Moduli funzionali | 20 |
| Decisioni architetturali (ADR) | 59 |
| Workflow di integrazione continua | 9 |

La qualità viene verificata in automatico prima della revisione umana:

- **Regole a livello di compilatore:** il codice `unsafe` è vietato, `unwrap` e `panic` sono negati in tutto il workspace Rust.
- **Controlli sulle dipendenze:** licenze e avvisi di sicurezza vengono verificati automaticamente.
- **Soglie di prestazione:** i percorsi di codice misurati vengono eseguiti in integrazione continua su un archivio generato di 100.000 note.
- **Test sull’app reale:** l’app compilata viene provata su Linux e su un emulatore Android.

## Il mio ruolo

Sono product owner e architetto. Scrivo le specifiche e le decisioni architetturali, definisco i controlli di qualità e rivedo ogni modifica prima dell’integrazione. La maggior parte dell’implementazione è scritta con agenti di programmazione basati su IA, che lavorano secondo queste specifiche.

Per me è pratica ingegneristica applicata al software: requisiti scritti, decisioni documentate e verifiche di accettazione che ogni modifica deve superare, chiunque o qualunque cosa l’abbia scritta.

## Stato e link

- **Stato:** in sviluppo attivo. Esistono versioni di prova per Linux e Android; non ci sono ancora un download pubblico né una data di rilascio.
- **Sito web:** [octapse-site.octapse.workers.dev/it](https://octapse-site.octapse.workers.dev/it)
- **Traduzioni:** gli elenchi dei termini dell’app sono pubblici su [github.com/danielkarasani/octapse-translations](https://github.com/danielkarasani/octapse-translations).
- **Codice sorgente:** al momento non pubblico.
