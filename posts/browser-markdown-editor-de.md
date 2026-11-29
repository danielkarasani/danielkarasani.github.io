# Warum ich einen portablen Single-File Markdown-Editor entwickelt habe

*Veröffentlicht am 19. Mai 2026*

Wer in restriktiv verwalteten Unternehmensnetzwerken, auf geteilten Universitätsrechnern oder an industriellen Arbeitsplätzen arbeitet, kennt das Problem: Tools wie Obsidian, Joplin oder VS Code lassen sich ohne Administratorrechte oft nicht installieren.

Um genau diese Hürde für meine eigenen technischen Notizen und Dokumentationen zu beseitigen, habe ich den **Portable Browser Markdown Editor** entwickelt – eine vollständige, datenschutzfreundliche Markdown-Arbeitsumgebung in einer einzigen `.html`-Datei.

## Entwicklungsprinzipien

- **Keine Installation & keine Admin-Rechte:** Einfach direkt im Browser öffnen – lokal, vom USB-Stick oder direkt über GitHub Pages.
- **100 % Client-Side & privat:** Kein Backend, kein Account, kein Vendor-Lock-in. Notizen werden lokal im Browser (`localStorage`) gespeichert und jederzeit als Standard-`.md`-Dateien oder gebündeltes `.zip`-Archiv exportiert.
- **Für den produktiven Alltag gebaut:** Größenverstellbare Split-Pane-Live-Vorschau, Multi-Note-Tabs und Seitenleiste, `#Tag`-Filterung, Anpinnen, Suchen & Ersetzen, Tastenkürzel (`Strg+S`, `Strg+B`, `Strg+I`, `Strg+F`) sowie Hell-/Dunkelmodus.

## Direkt ausprobieren

Die Anwendung läuft unmittelbar im Browser ohne Registrierung:

- [Portable Markdown Editor direkt öffnen →](browser-markdown-editor/index.html)
