# Why I Built a Single-File Portable Markdown Editor

*Published on May 19, 2026*

If you have ever worked in corporate IT environments, shared university workstations, or locked-down industrial computers, you know the frustration: installing dedicated note-taking software like Obsidian, Joplin, or VS Code is often blocked by missing administrator rights.

To solve this friction for my own engineering notes and technical documentation workflows, I built the **Portable Browser Markdown Editor** — a complete, privacy-first Markdown workspace packaged into a single standalone `.html` file.

## Design Principles

- **Zero Installation & No Admin Rights:** Open the file directly in any modern browser — from a local folder, USB stick, or directly via GitHub Pages.
- **100% Client-Side & Private:** No backend servers, no accounts, and no vendor lock-in. Notes persist locally in browser `localStorage` and export cleanly as standard `.md` files or bundled `.zip` archives.
- **Engineered for Daily Productivity:** Resizable split-pane live preview, multi-note tabs and collapsible sidebar, `#tag` filtering, note pinning, Find & Replace, auto-pairing, keyboard shortcuts (`Ctrl+S`, `Ctrl+B`, `Ctrl+I`, `Ctrl+F`), and Light/Dark themes.

## Try It Live

You can launch the standalone web app directly in your browser without creating an account:

- [Launch Portable Markdown Editor Live →](browser-markdown-editor/index.html)
