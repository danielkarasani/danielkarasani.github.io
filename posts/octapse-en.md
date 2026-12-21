# Octapse: Building a Local-First Notes and Tasks App

*Published on 21 December 2026 · General Topics*

Octapse is a note-taking and task app for Linux and Android. Everything you write stays as ordinary Markdown files in a folder you choose. There is no account, and the app works offline. It is in active development: test builds exist for both platforms, and there is no public download yet.

![Octapse preview card: “Your tasks live inside your notes, and Octapse finds them.”](images/octapse-card.webp)

## Why I Am Building It

Octapse continues the idea behind my [Portable Markdown Editor](portable-markdown-editor.html): notes should be plain files that stay readable without any particular app. Octapse takes that idea from a single-file tool to a full application, and adds the part I missed most: tasks that live inside the notes they belong to, collected automatically into one list.

## What It Does

- **Notes in plain Markdown** with a live-preview editor, `[[links]]` between notes, and backlinks.
- **Tasks written inside notes** (`- [ ]` lines with due dates), gathered into Today and Upcoming views.
- **Full-text search** across the whole folder.
- **Optional modules** planned for the first release, such as Kanban boards, an Eisenhower matrix, a canvas, and mind maps. Each one stays off until it is switched on.
- **No account and no tracking.** The app works without an internet connection.

## Design Rules That Do Not Bend

Four rules shape every decision in the project:

1. **Plain files are the only source of truth.** The search index is a cache that can be deleted and rebuilt at any time.
2. **Edits are minimal and byte-preserving.** Ticking a checkbox changes that one token. Line endings, spacing, and the rest of the file stay exactly as they were, and every write is atomic.
3. **The core makes no network calls.** Anything that uses the network is an optional module that is off until the user enables it.
4. **The core stays lean.** Optional features are separate modules, and the core never depends on them.

## How It Is Built

The app uses a **Tauri 2** shell with a **Rust** core, a **Svelte 5** interface in strict **TypeScript**, the **CodeMirror 6** editor, and **SQLite FTS5** for search. The interface and the core meet only at one typed contract, which is generated from the Rust side.

| Measure (December 2026) | Count |
| :--- | :--- |
| Rust crates in the workspace | 29 |
| Feature modules | 20 |
| Architecture decision records | 59 |
| Continuous-integration workflows | 9 |

Quality is checked by machines before a person looks at it:

- **Compiler-level rules:** `unsafe` code is forbidden, and `unwrap` and `panic` are denied across the Rust workspace.
- **Dependency checks:** licences and security advisories are verified automatically.
- **Performance gates:** the measured code paths run in continuous integration against a generated vault of 100,000 notes.
- **Real-app tests:** the built app is exercised on Linux and on an Android emulator.

## My Role

I am the product owner and architect. I write the specifications and the architecture decisions, define the quality gates, and review every change before it is merged. Most of the implementation is written with AI coding agents that work to those specifications.

For me this is engineering practice applied to software: written requirements, documented decisions, and acceptance checks that a change must pass, whoever or whatever wrote it.

## Status and Links

- **Status:** in active development. Test builds exist for Linux and Android; there is no public download and no release date yet.
- **Website:** [octapse-site.octapse.workers.dev](https://octapse-site.octapse.workers.dev)
- **Translations:** the app's term lists are public at [github.com/danielkarasani/octapse-translations](https://github.com/danielkarasani/octapse-translations).
- **Source code:** private for now.
