# Octapse: Sviluppo di un’App Local-First per Note e Attività

*Pubblicato il 21 Dicembre 2026 · Argomenti Generali*

Octapse è un’app per note e attività per Linux e Android. Tutto ciò che si scrive resta in normali file Markdown, in una cartella scelta dall’utente. Non serve alcun account e l’app funziona offline. È in sviluppo attivo: esistono versioni di prova per entrambe le piattaforme, ma non c’è ancora un download pubblico.

![Anteprima del design di Octapse: un piano settimanale con attività nella finestra desktop e la stessa nota sul telefono](images/octapse-mockup-it.webp)

*Anteprima del design. Gli screenshot reali arriveranno quando l’app sarà pronta.*

## Perché la sto sviluppando

Sono appassionato di gestione della conoscenza personale: app per note, suite di produttività e tutto ciò che vi ruota attorno. Eppure nessuna app mi ha soddisfatto del tutto. Ad alcune mancavano funzioni di cui ho bisogno, altre mi sembravano pesanti e lente. Così ho deciso di svilupparne una mia.

Octapse prosegue l’idea del mio [Editor Markdown Portatile](portable-markdown-editor-it.html): le note devono essere semplici file, leggibili anche senza un’app specifica. A questa idea aggiunge ciò che più mi mancava: attività scritte dentro le note a cui appartengono e raccolte automaticamente in un unico elenco.

## Che cosa fa

- **Note in Markdown puro** con editor in anteprima dal vivo, `[[link]]` tra le note e collegamenti inversi.
- **Attività scritte nelle note** (righe `- [ ]` con data di scadenza), raccolte nelle viste «Oggi» e «In arrivo».
- **Ricerca full-text** sull’intera cartella.
- **Moduli opzionali** previsti per la prima versione, come bacheche Kanban, matrice di Eisenhower, canvas e mappe mentali. Ogni modulo resta disattivato finché non viene attivato.
- **Nessun account e nessun tracciamento.** L’app funziona senza connessione a Internet.

![Anteprima del design di due note in Octapse: una nota di lezione con formula e schizzo e una nota tecnica con tabella e grafico](images/octapse-mockup-notes-it.webp)

*Anteprima del design: formule, schizzi e tabelle dentro normali note.*

## Regole di progetto senza eccezioni

Quattro regole guidano ogni decisione del progetto:

1. **I file semplici sono l’unica fonte dei dati.** L’indice di ricerca è una cache che può essere eliminata e ricostruita in qualsiasi momento.
2. **Le modifiche sono minime e fedeli al byte.** Spuntare una casella cambia solo quel carattere. Fine riga, spaziatura e il resto del file restano identici, e ogni scrittura è atomica.
3. **Il nucleo non effettua chiamate di rete.** Tutto ciò che usa la rete è un modulo opzionale, disattivato finché l’utente non lo abilita.
4. **Il nucleo resta snello.** Le funzioni opzionali sono moduli separati, da cui il nucleo non dipende mai.

## Come è costruita

L’app è costruita con **Tauri 2** e un nucleo in **Rust**, un’interfaccia **Svelte 5** in **TypeScript**, l’editor **CodeMirror 6** e **SQLite FTS5** per la ricerca. Tauri usa il componente web già presente sul dispositivo invece di includere un intero browser, il che aiuta a mantenere l’app leggera.

Controlli automatici tutelano la qualità: test del codice, verifiche di licenze e sicurezza delle librerie utilizzate, prove di velocità su una cartella generata di 100.000 note e test dell’app reale su Linux e su un emulatore Android.

## Il mio ruolo

L’idea di Octapse è mia. Decido che cosa deve fare l’app, quali regole deve seguire e quali sono i prossimi passi.

Non sono un programmatore esperto in linguaggi moderni ed efficienti come Rust, perciò ho avviato il progetto con l’aiuto dell’IA: il codice è scritto con Claude Code, secondo la direzione che stabilisco. Per me è pratica ingegneristica applicata al software: requisiti chiari, decisioni documentate e verifiche che ogni versione deve superare.

## Stato e link

- **Stato:** in sviluppo attivo. Esistono versioni di prova per Linux e Android; non ci sono ancora un download pubblico né una data di rilascio.
- **Sito web:** [octapse-site.octapse.workers.dev/it](https://octapse-site.octapse.workers.dev/it)
- **Traduzioni:** gli elenchi dei termini dell’app sono pubblici su [github.com/danielkarasani/octapse-translations](https://github.com/danielkarasani/octapse-translations).
- **Codice sorgente:** al momento non pubblico.
