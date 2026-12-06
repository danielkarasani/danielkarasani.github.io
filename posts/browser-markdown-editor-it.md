# Perché ho sviluppato un Editor Markdown Portatile in un Singolo File

*Pubblicato il 19 Maggio 2026*

Chi lavora in ambienti IT aziendali con policy restrittive, postazioni universitarie condivise o PC industriali conosce bene il limite: installare strumenti dedicati come Obsidian, Joplin o VS Code è spesso impossibile senza privilegi di amministratore.

Per eliminare questo attrito nella gestione quotidiana dei miei appunti tecnici e della documentazione, ho realizzato il **Portable Browser Markdown Editor**: un ambiente di scrittura completo, orientato alla privacy e racchiuso in un unico file `.html` autonomo.

## Principi di Progettazione

- **Zero Installazione e Nessun Privilegio Admin:** si apre direttamente in qualsiasi browser moderno, in locale, da chiavetta USB o online su GitHub Pages.
- **100% Client-Side e Privato:** nessun server esterno, nessun account e nessun vendor lock-in. Le note restano salvate nel `localStorage` del browser e possono essere esportate come file `.md` standard o in un archivio `.zip`.
- **Pensato per la Produttività Quotidiana:** anteprima live affiancata ridimensionabile, gestione multi-nota a schede e barra laterale, filtri per `#tag`, note in evidenza, Trova e Sostituisci, scorciatoie da tastiera (`Ctrl+S`, `Ctrl+B`, `Ctrl+I`, `Ctrl+F`) e tema Chiaro/Scuro.

## Demo Online

È possibile avviare l'applicazione direttamente dal browser senza alcuna registrazione:

- [Avviare il Portable Markdown Editor →](browser-markdown-editor/index.html)
