# Octapse: Entwicklung einer Local-First-App für Notizen und Aufgaben

*Veröffentlicht am 21. Dezember 2026 · Allgemeine Themen*

Octapse ist eine App für Notizen und Aufgaben unter Linux und Android. Alles Geschriebene bleibt als gewöhnliche Markdown-Datei in einem frei gewählten Ordner. Es gibt kein Benutzerkonto, und die App funktioniert offline. Sie befindet sich in aktiver Entwicklung: Für beide Plattformen existieren Testversionen, einen öffentlichen Download gibt es noch nicht.

![Octapse-Vorschaukarte: „Your tasks live inside your notes, and Octapse finds them.“](images/octapse-card.webp)

## Warum ich Octapse entwickle

Octapse führt den Gedanken meines [portablen Markdown-Editors](portable-markdown-editor-de.html) weiter: Notizen sollen einfache Dateien sein, die auch ohne eine bestimmte App lesbar bleiben. Octapse überträgt diesen Gedanken von einem Single-File-Werkzeug auf eine vollständige Anwendung und ergänzt, was mir am meisten gefehlt hat: Aufgaben, die in den zugehörigen Notizen stehen und automatisch in einer Liste zusammengeführt werden.

## Was die App kann

- **Notizen in reinem Markdown** mit Live-Vorschau, `[[Links]]` zwischen Notizen und Rückverweisen.
- **Aufgaben direkt in Notizen** (`- [ ]`-Zeilen mit Fälligkeitsdatum), gesammelt in den Ansichten „Heute“ und „Demnächst“.
- **Volltextsuche** über den gesamten Ordner.
- **Optionale Module**, die für die erste Version geplant sind, etwa Kanban-Boards, eine Eisenhower-Matrix, ein Canvas und Mindmaps. Jedes Modul bleibt ausgeschaltet, bis es aktiviert wird.
- **Kein Konto und kein Tracking.** Die App funktioniert ohne Internetverbindung.

## Entwurfsregeln ohne Ausnahme

Vier Regeln prägen jede Entscheidung im Projekt:

1. **Einfache Dateien sind die einzige Datenquelle.** Der Suchindex ist ein Cache, der jederzeit gelöscht und neu aufgebaut werden kann.
2. **Änderungen sind minimal und bytegenau.** Das Abhaken einer Checkbox ändert genau dieses eine Zeichen. Zeilenenden, Abstände und der Rest der Datei bleiben unverändert, und jeder Schreibvorgang ist atomar.
3. **Der Kern stellt keine Netzwerkverbindungen her.** Alles, was das Netzwerk nutzt, ist ein optionales Modul und bleibt aus, bis es eingeschaltet wird.
4. **Der Kern bleibt schlank.** Optionale Funktionen sind eigene Module, von denen der Kern nie abhängt.

## Technischer Aufbau

Die App besteht aus einer **Tauri-2**-Hülle mit **Rust**-Kern, einer **Svelte-5**-Oberfläche in striktem **TypeScript**, dem Editor **CodeMirror 6** und **SQLite FTS5** für die Suche. Oberfläche und Kern begegnen sich ausschließlich an einem typisierten Vertrag, der aus der Rust-Seite generiert wird.

| Kennzahl (Dezember 2026) | Anzahl |
| :--- | :--- |
| Rust-Crates im Workspace | 29 |
| Funktionsmodule | 20 |
| Architekturentscheidungen (ADRs) | 59 |
| CI-Workflows | 9 |

Die Qualität wird maschinell geprüft, bevor ein Mensch die Änderung ansieht:

- **Regeln auf Compiler-Ebene:** `unsafe`-Code ist verboten, `unwrap` und `panic` sind im gesamten Rust-Workspace untersagt.
- **Abhängigkeitsprüfungen:** Lizenzen und Sicherheitshinweise werden automatisch kontrolliert.
- **Performance-Prüfungen:** Die gemessenen Codepfade laufen in der Continuous Integration gegen einen generierten Bestand von 100.000 Notizen.
- **Tests an der echten App:** Die gebaute App wird unter Linux und in einem Android-Emulator geprüft.

## Meine Rolle

Ich bin Product Owner und Architekt. Ich schreibe die Spezifikationen und Architekturentscheidungen, lege die Qualitätsprüfungen fest und prüfe jede Änderung vor dem Zusammenführen. Der größte Teil der Implementierung entsteht mit KI-Coding-Agenten, die nach diesen Spezifikationen arbeiten.

Für mich ist das Ingenieurpraxis, angewandt auf Software: schriftliche Anforderungen, dokumentierte Entscheidungen und Abnahmeprüfungen, die jede Änderung bestehen muss, unabhängig davon, wer oder was sie geschrieben hat.

## Stand und Links

- **Stand:** in aktiver Entwicklung. Für Linux und Android existieren Testversionen; es gibt noch keinen öffentlichen Download und keinen Veröffentlichungstermin.
- **Website:** [octapse-site.octapse.workers.dev/de](https://octapse-site.octapse.workers.dev/de)
- **Übersetzungen:** Die Begriffslisten der App sind öffentlich unter [github.com/danielkarasani/octapse-translations](https://github.com/danielkarasani/octapse-translations).
- **Quellcode:** derzeit nicht öffentlich.
