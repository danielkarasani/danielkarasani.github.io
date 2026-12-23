# Octapse: Building a Local-First Notes and Tasks App

*Published on 21 December 2026 · General Topics*

Octapse is a note-taking and task app for Linux and Android. Everything you write stays as ordinary Markdown files in a folder you choose. There is no account, and the app works offline. It is in active development: test builds exist for both platforms, and there is no public download yet.

![Design preview of Octapse: a weekly plan with tasks in the desktop window and the same note on a phone](images/octapse-mockup-en.webp)

*Design preview. Real screenshots will follow once the app is finished.*

## Why I Am Building It

I am passionate about personal knowledge management: note-taking apps, productivity suites, and everything around them. Yet no app fully satisfied me. Some were missing features I needed; others felt heavy and slow. So I decided to build my own.

Octapse continues the idea behind my [Portable Markdown Editor](portable-markdown-editor.html): notes should be plain files that stay readable without any particular app. It adds the part I missed most: tasks that live inside the notes they belong to, collected automatically into one list.

## What It Does

- **Notes in plain Markdown** with a live-preview editor, `[[links]]` between notes, and backlinks.
- **Tasks written inside notes** (`- [ ]` lines with due dates), gathered into Today and Upcoming views.
- **Full-text search** across the whole folder.
- **Optional modules** planned for the first release, such as Kanban boards, an Eisenhower matrix, a canvas, and mind maps. Each one stays off until it is switched on.
- **No account and no tracking.** The app works without an internet connection.

![Design preview of two Octapse notes: a lecture note with a formula and a sketch, and an engineering note with a table and a chart](images/octapse-mockup-notes-en.webp)

*Design preview: formulas, sketches, and tables inside ordinary notes.*

## Design Rules That Do Not Bend

Four rules shape every decision in the project:

1. **Plain files are the only source of truth.** The search index is a cache that can be deleted and rebuilt at any time.
2. **Edits are minimal and byte-preserving.** Ticking a checkbox changes that one token. Line endings, spacing, and the rest of the file stay exactly as they were, and every write is atomic.
3. **The core makes no network calls.** Anything that uses the network is an optional module that is off until the user enables it.
4. **The core stays lean.** Optional features are separate modules, and the core never depends on them.

## How It Is Built

The app is built with **Tauri 2** and a **Rust** core, a **Svelte 5** interface in **TypeScript**, the **CodeMirror 6** editor, and **SQLite FTS5** for search. Tauri uses the web view that is already on the device instead of shipping a whole browser with the app, which helps to keep it light.

Automatic checks guard the quality: tests of the code, licence and security checks of the libraries it uses, speed checks against a generated folder of 100,000 notes, and tests of the real app on Linux and on an Android emulator.

## My Role

Octapse is my idea. I decide what the app should do, which rules it has to follow, and what comes next.

I am not an experienced programmer in modern, efficient languages such as Rust, so I started the project with AI: the code is written with Claude Code, following the direction I set. For me this is engineering practice applied to software: clear requirements, documented decisions, and checks that every version has to pass.

## Status and Links

- **Status:** in active development. Test builds exist for Linux and Android; there is no public download and no release date yet.
- **Website:** [octapse-site.octapse.workers.dev](https://octapse-site.octapse.workers.dev)
- **Translations:** the app's term lists are public at [github.com/danielkarasani/octapse-translations](https://github.com/danielkarasani/octapse-translations).
- **Source code:** private for now.
