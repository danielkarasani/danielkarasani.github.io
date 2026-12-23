# Octapse: Entwicklung einer Local-First-App für Notizen und Aufgaben

*Veröffentlicht am 21. Dezember 2026 · Allgemeine Themen*

Octapse ist eine App für Notizen und Aufgaben unter Linux und Android. Alles Geschriebene bleibt als gewöhnliche Markdown-Datei in einem frei gewählten Ordner. Es gibt kein Benutzerkonto, und die App funktioniert offline. Sie befindet sich in aktiver Entwicklung: Für beide Plattformen existieren Testversionen, einen öffentlichen Download gibt es noch nicht.

![Designvorschau von Octapse: ein Wochenplan mit Aufgaben im Desktop-Fenster und dieselbe Notiz auf dem Smartphone](images/octapse-mockup-de.webp)

*Designvorschau. Echte Screenshots folgen, sobald die App fertig ist.*

## Warum ich Octapse entwickle

Persönliches Wissensmanagement ist meine Leidenschaft: Notiz-Apps, Produktivitäts-Suiten und alles, was dazugehört. Dennoch hat mich keine App ganz überzeugt. Manchen fehlten Funktionen, die ich brauche, andere wirkten schwerfällig und langsam. Deshalb habe ich beschlossen, meine eigene zu entwickeln.

Octapse führt den Gedanken meines [portablen Markdown-Editors](portable-markdown-editor-de.html) weiter: Notizen sollen einfache Dateien sein, die auch ohne eine bestimmte App lesbar bleiben. Dazu kommt, was mir am meisten gefehlt hat: Aufgaben, die in den zugehörigen Notizen stehen und automatisch in einer Liste zusammengeführt werden.

## Was die App kann

- **Notizen in reinem Markdown** mit Live-Vorschau, `[[Links]]` zwischen Notizen und Rückverweisen.
- **Aufgaben direkt in Notizen** (`- [ ]`-Zeilen mit Fälligkeitsdatum), gesammelt in den Ansichten „Heute“ und „Demnächst“.
- **Volltextsuche** über den gesamten Ordner.
- **Optionale Module**, die für die erste Version geplant sind, etwa Kanban-Boards, eine Eisenhower-Matrix, ein Canvas und Mindmaps. Jedes Modul bleibt ausgeschaltet, bis es aktiviert wird.
- **Kein Konto und kein Tracking.** Die App funktioniert ohne Internetverbindung.

![Designvorschau zweier Octapse-Notizen: eine Vorlesungsnotiz mit Formel und Skizze sowie eine technische Notiz mit Tabelle und Diagramm](images/octapse-mockup-notes-de.webp)

*Designvorschau: Formeln, Skizzen und Tabellen in gewöhnlichen Notizen.*

## Entwurfsregeln ohne Ausnahme

Vier Regeln prägen jede Entscheidung im Projekt:

1. **Einfache Dateien sind die einzige Datenquelle.** Der Suchindex ist ein Cache, der jederzeit gelöscht und neu aufgebaut werden kann.
2. **Änderungen sind minimal und bytegenau.** Das Abhaken einer Checkbox ändert genau dieses eine Zeichen. Zeilenenden, Abstände und der Rest der Datei bleiben unverändert, und jeder Schreibvorgang ist atomar.
3. **Der Kern stellt keine Netzwerkverbindungen her.** Alles, was das Netzwerk nutzt, ist ein optionales Modul und bleibt aus, bis es eingeschaltet wird.
4. **Der Kern bleibt schlank.** Optionale Funktionen sind eigene Module, von denen der Kern nie abhängt.

## Technischer Aufbau

Die App besteht aus **Tauri 2** mit einem **Rust**-Kern, einer **Svelte-5**-Oberfläche in **TypeScript**, dem Editor **CodeMirror 6** und **SQLite FTS5** für die Suche. Tauri nutzt die Web-Ansicht, die auf dem Gerät bereits vorhanden ist, statt einen ganzen Browser mitzuliefern. Das hilft, die App schlank zu halten.

Automatische Prüfungen sichern die Qualität: Tests des Codes, Lizenz- und Sicherheitsprüfungen der verwendeten Bibliotheken, Geschwindigkeitsprüfungen mit einem generierten Ordner von 100.000 Notizen sowie Tests der echten App unter Linux und in einem Android-Emulator.

## Meine Rolle

Die Idee zu Octapse stammt von mir. Ich entscheide, was die App können soll, welchen Regeln sie folgt und was als Nächstes kommt.

In modernen, effizienten Sprachen wie Rust bin ich kein erfahrener Programmierer. Deshalb habe ich das Projekt mit KI begonnen: Der Code entsteht mit Claude Code nach meinen Vorgaben. Für mich ist das Ingenieurpraxis, angewandt auf Software: klare Anforderungen, dokumentierte Entscheidungen und Prüfungen, die jede Version bestehen muss.

## Stand und Links

- **Stand:** in aktiver Entwicklung. Für Linux und Android existieren Testversionen; es gibt noch keinen öffentlichen Download und keinen Veröffentlichungstermin.
- **Website:** [octapse-site.octapse.workers.dev/de](https://octapse-site.octapse.workers.dev/de)
- **Übersetzungen:** Die Begriffslisten der App sind öffentlich unter [github.com/danielkarasani/octapse-translations](https://github.com/danielkarasani/octapse-translations).
- **Quellcode:** derzeit nicht öffentlich.
