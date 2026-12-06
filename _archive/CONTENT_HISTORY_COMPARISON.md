# Content, Phrasing & Footer ("Footprint") History Across All Backup Versions

This document catalogs every meaningful variation in personal details, footers, titles, taglines, quotes, bio paragraphs, work experience bullet points, skills, certifications, and case study copy across all archived snapshots in `Backup/` prior to removing `Backup/` from `main`.

> [!NOTE]
> Moved from `archive/` to `_archive/` in Dec 2026 so Jekyll (`build_type: legacy`, no `.nojekyll`) excludes it from the deployed site while keeping it on `main` for AI context. Sensitive personal data (home street address, phone/WhatsApp, IELTS TRF ID) has been scrubbed from this document.
>
> **History refs:** `Backup/` history remains in `git log -- Backup/`; pre-audit snapshots are also tagged at `v-archive-2026-12-06` and branch `archive/pre-audit-2026-12` (`62ebf3d`), though those pre-PR #3 refs contain unredacted legacy contact/asset data.

---

## Snapshot Timeline

| Snapshot | Description |
| :--- | :--- |
| **`design-1`** | Early HTML5 UP template draft (`Backup/20260517_1513/drafts/design-1/index.html`) |
| **`draft-a` – `draft-f`** | Early single-page layout/copy experiments (`Backup/20260517_1513/drafts/draft-*.html`) |
| **`draft_260515`** | May 15, 2026 EN backup (`Backup/20260517_1513/drafts/index-backup_260515.html`) |
| **`20260517_1513`** | May 17, 2026 snapshot (`EN`/`DE`/`IT` index + `EN` sub-pages) |
| **`20260521_1318`** | May 21, 2026 snapshot (all 12 pages) |
| **`Astro` / `20260523`** | May 23, 2026 Astro migration build (`Backup/Astro/dist` & `Backup/20260523_1500_astro-backup/dist`) |
| **`CURRENT`** | Live site prior to this remediation |

---

## 1. Footers ("Footprint"), Availability Status & Contact Lines

### Social Links Evolution
- **`design-1`**: `Github`, `LinkedIn`, `Email`
- **`draft_260515` & `20260517_1513`**: `LinkedIn`, `GitHub`, `Email` (no WhatsApp yet; `20260517` `index-de`/`index-it` even omitted `Email`)
- **`20260521_1318` → `CURRENT (pre-PR #3)`**: `LinkedIn`, `GitHub`, `Email`, `WhatsApp` (`[REDACTED WHATSAPP URL]`)
- **`PR #3` (`3b89a24`)**: Removed `WhatsApp` link, phone number, and home street address from public site HTML/JSON-LD/footer; kept `LinkedIn`, `GitHub`, `Email`, and city-level location (`Meran (BZ)` / `Merano (BZ)`).

### Availability Line (Green Dot Status)
- **Absent** in `design-1`, `draft-a..f`, `draft_260515`, `20260517_1513`
- **Added in `20260521_1318` → `CURRENT`**:
  - **EN:** `Available for projects in Merano, South Tyrol and beyond.`
  - **DE:** `Verfügbar für Projekte in Meran, Südtirol und darüber hinaus.`
  - **IT (index / air-analyzer / blog):** `Disponibile per progetti a Merano, Alto Adige e oltre.`
  - **IT (`about-it.html` variant):** `Disponibile per progetti a Merano, in Alto Adige e oltre.` *(notice extra "in")*

### Address / Contact Line
| Version | Text |
| :--- | :--- |
| **`draft_260515`, `20260517_1513` (EN/DE)** | `[REDACTED STREET], 39012 Meran (BZ) \| [REDACTED PHONE]` *(German "Meran", no email)* |
| **`20260517_1513` (IT)** | `[REDACTED STREET], 39012 Merano (BZ) \| [REDACTED PHONE]` |
| **`20260521_1318` → `CURRENT (pre-PR #3)` (EN/IT)** | `[REDACTED STREET], 39012 Merano (BZ) \| [REDACTED PHONE] \| daniel.karasani@gmail.com` |
| **`20260521_1318`, `CURRENT (pre-PR #3) index/about/air-analyzer` (DE)** | `[REDACTED STREET], 39012 Meran (BZ) \| [REDACTED PHONE] \| daniel.karasani@gmail.com` |
| **`Astro` (DE) & `CURRENT (pre-PR #3) blog-de.html`** | `[REDACTED STREET], 39012 Merano (BZ) \| [REDACTED PHONE] \| daniel.karasani@gmail.com` *(slipped to Italian "Merano")* |
| **`PR #3` (`3b89a24`)** | `Meran (BZ) \| daniel.karasani@gmail.com` (DE) / `Merano (BZ) \| daniel.karasani@gmail.com` (EN/IT) *(street & phone removed globally)* |

### Tagline & Copyright Line Variations
| Version | EN | DE | IT |
| :--- | :--- | :--- | :--- |
| **`design-1`** | `© Daniel Karasani. All rights reserved. \| Official Website of Daniel Karasani, Engineer.` | — | — |
| **`draft-a`** | `© 2026 Daniel Karasani. All rights reserved. 100% Custom Engineering Portfolio.` | — | — |
| **`draft-b`** | `© 2026 Daniel Karasani. All rights reserved.` | — | — |
| **`draft-c..f`, `draft_260515`, `20260517_1513`** | `© 2026 Daniel Karasani. Designed & Engineered for Performance.` | `© 2026 Daniel Karasani. Designed & Engineered for Performance.` | `© 2026 Daniel Karasani. Designed & Engineered for Performance.` |
| **`20260521_1318`** | `© 2026 Daniel Karasani. Designed & Engineered for Performance.` | `© 2026 Daniel Karasani. Designed & Engineered for Performance.` | `© 2026 Daniel Karasani. Progettato e ingegnerizzato per massime prestazioni.` |
| **`Astro`** | `Designed & Engineered for Performance.`<br>`Built by Daniel Karasani © 2026. All rights reserved.` | `Entworfen und konstruiert für höchste Leistung.`<br>`Entwickelt von Daniel Karasani © 2026. All rights reserved.` | `Progettato e ingegnerizzato per massime prestazioni.`<br>`Sviluppato da Daniel Karasani © 2026 . All rights reserved.` |
| **`CURRENT` (`index*`, `air-analyzer*`)** | `Designed & Engineered for Performance.`<br>`Built by Daniel Karasani © 2026. All rights reserved.` | `Entworfen und konstruiert für höchste Leistung.`<br>`Entwickelt von Daniel Karasani © 2026. Alle Rechte vorbehalten.` | `Progettato e ingegnerizzato per massime prestazioni.`<br>`Sviluppato da Daniel Karasani © 2026. Tutti i diritti riservati.` |
| **`CURRENT` (`blog-de` / `blog-it`)** | *(same as above)* | `Designed & Engineered for Performance.`<br>`Erstellt von Daniel Karasani © 2026. Alle Rechte vorbehalten.` *(used "Erstellt" instead of "Entwickelt")* | `Progettato & Ingegnerizzato per le Prestazioni.`<br>`Realizzato da Daniel Karasani © 2026. Tutti i diritti riservati.` *(used "Realizzato" instead of "Sviluppato")* |

---

## 2. Page Titles, Logos & Hero Taglines / Quotes

### Navbar Logo Text
- **`draft_260515` – `20260521_1318`**: `Daniel.`
- **`Astro` → `CURRENT`**: `Daniel Karasani.` (collapses last name on `≤ 768px`)

### Page `<title>` History
- **Homepage EN:**
  - `design-1`: `Daniel Karasani | Industrial Engineer & Automation Specialist`
  - `draft-a`, `draft-b`: `Daniel Karasani | Industrial Engineer`
  - `draft-c`: `Daniel Karasani | Industrial & Mechanical Engineer`
  - `draft-d`, `draft-e`: `Daniel Karasani | Industrial Mechanical Engineer & Automation`
  - `draft-f`, `draft_260515`, `20260517`, `20260521`, `Astro`: `Daniel Karasani | Industrial Mechanical Engineer`
  - `CURRENT`: `Daniel Karasani | Industrial & Mechanical Engineering Portfolio (Student)`
- **Homepage DE:**
  - `20260517`, `20260521`: `Daniel Karasani | Industrie- und Maschineningenieurwesen`
  - `CURRENT`: `Daniel Karasani | Industrie- und Maschineningenieurwesen Portfolio (Student)`
- **Homepage IT:**
  - `20260517`, `20260521`: `Daniel Karasani | Ingegneria Industriale e Meccanica`
  - `CURRENT`: `Daniel Karasani | Ingegneria industriale meccanica Portfolio (Studente)`
- **Sub-pages (`20260517` / `20260521` before commit `2fb3b0f` flattened all titles):**
  - `about.html`: `About Daniel Karasani | The Full Story` (`20260517`) → `About Daniel Karasani | Industrial Mechanical Engineer` (`20260521`)
  - `about-de.html`: `Über Daniel Karasani | Industrieller Maschinenbauingenieur` (`20260521`)
  - `about-it.html`: `Chi Sono | Daniel Karasani | Ingegnere Meccanico Industriale` (`20260521`)
  - `air-analyzer.html`: `Air Analyzer Case Study | Daniel Karasani` (`20260517`/`20260521`) / `Air Analyzer: Precision Indoor Air Quality Monitoring` (`Astro`)
  - `air-analyzer-de.html`: `Air Analyzer Fallstudie | Daniel Karasani` (`20260521`) / `Air Analyzer: Präzise Überwachung der Raumluftqualität` (`Astro`)
  - `air-analyzer-it.html`: `Caso di Studio Air Analyzer | Daniel Karasani` (`20260521`) / `Air Analyzer: Monitoraggio di Precisione della Qualità dell'Aria Interna` (`Astro`)
  - `blog.html` / `blog-de.html` / `blog-it.html`: `Blog | Daniel Karasani` (`20260521`) / `The Logic Log`, `Das Logik-Logbuch`, `Il Diario della Logica` (`Astro`)

### Hero Tagline, Headline & Quote Variants
- **Hero Tagline (EN):**
  - `draft-d` – `draft-f`: `Bridging Technology & Business`
  - `draft_260515` – `20260521`: `Ind. & Mechanical Engineering Student @ unibz`
  - `Astro`: `Industrial & Mechanical Engineering Student @ unibz`
  - `CURRENT`: `Industrial and Mechanical Engineering Student @ unibz`
- **Hero Tagline (DE):**
  - `20260517`: `Student für Industrie- & Maschineningenieurwesen @ unibz`
  - `20260521`: `Student des Industrie- & Maschineningenieurwesens @ unibz`
  - `Astro`: `Student des Wirtschaftsingenieurwesens @ unibz` *(note: "Wirtschaftsingenieurwesen" vs "Industrie- und Maschineningenieurwesen")*
  - `CURRENT`: `Student des Industrie- und Maschineningenieurwesens @ unibz`
- **Hero Tagline (IT):**
  - `20260517`, `20260521`, `Astro`: `Studente di Ingegneria Industriale e Meccanica @ unibz`
  - `CURRENT`: `Studente di Ingegneria industriale meccanica @ unibz`
- **Hero Quote (EN):**
  - `draft-c`: `"Progress is born in the mind and manifests in performance."`
  - `draft-d` → `CURRENT`: `"Progress begins in the mind and reveals itself in performance."`
- **Hero Intro Paragraph (DE / IT `Astro` vs `CURRENT`):**
  - **DE (`Astro`):** `...verliere aber nie die geschäftliche Realität aus den Augen.`
  - **DE (`CURRENT`):** `...verliere aber nie die unternehmerische Realität aus den Augen.`
  - **IT (`Astro`):** `Prospero all'incrocio tra elettronica, digitalizzazione ed economia...`
  - **IT (`CURRENT`):** `Lavoro all'incrocio tra elettronica, digitalizzazione ed economia...`

---

## 3. Bio & "Who I Am" Narrative Variants

- **`design-1` / `draft-a` (Earlier Bio Style — Removed):**
  > *"Welcome to the official portfolio of Daniel Karasani. As a dedicated Industrial Engineer, I combine a strong foundation in Electronics and Automation (TFO Meran) with advanced Industrial Engineering principles. I am passionate about leveraging open-source technology, streamlining systems, and continuous personal growth. I hold a C1 English certification from unibz and bring an international, efficiency-driven mindset to my engineering projects."*
- **`draft-b` (Removed):**
  > *"I combine a strong foundation in Electronics and Automation from TFO Meran with advanced Industrial Engineering principles. My professional philosophy is built on streamlining complex systems, ensuring data privacy, and continuous improvement."*
- **`draft-d` – `draft-f` (Slightly Shorter End of Paragraph 2):**
  - Ended with `...add real value.` (current version ends with `...add real value through innovation.`)
- **DE "Wer ich bin" (`Astro` vs `CURRENT`):**
  - **`Astro`:** *"Ich war schon immer davon fasziniert, wie Dinge funktionieren, aber noch mehr davon, wie man sie besser machen kann. Als angehender Ingenieur betrachte ich die Welt mit analytischer Neugier, aber ich erde meine Ideen in pragmatischer Ausführung."* / Quote: *"Ich glaube, dass die besten Ingenieurleistungen nicht nur die Technologie, sondern auch das Unternehmen voranbringen."*
  - **`CURRENT`:** *"Mich hat schon immer fasziniert, wie Dinge funktionieren, aber noch mehr treibt mich die Frage an, wie man sie verbessern kann. Als angehender Ingenieur betrachte ich die Welt mit analytischer Neugier, verankere meine Ideen jedoch stets in der pragmatischen Umsetzung."* / Quote: *"Ich glaube, dass exzellentes Engineering nicht nur die Technologie vorantreibt, sondern das gesamte Unternehmen."*
- **IT "Chi Sono" (`Astro` vs `CURRENT`):**
  - **`Astro` Quote:** *"Credo che la migliore ingegneria non spinga avanti solo la tecnologia, ma spinga avanti l'azienda."*
  - **`CURRENT` Quote:** *"Credo che la migliore ingegneria non porti avanti solo la tecnologia, ma faccia progredire l'intera azienda."*
- **`about.html` punctuation (`20260517` vs `CURRENT`):**
  - `20260517` used em-dashes: `I approach every project—from a single sensor module to an enterprise-wide maintenance software rollout—with the same question:`
  - `CURRENT` uses commas: `I approach every project, from a single sensor module to an enterprise-wide maintenance software rollout, with the same question:`

---

## 4. Work Experience Bullet Points & Details Removed or Shortened Since Early Drafts

### Dr. Schär
- **Corporate Technical Project Manager (EN `draft_260515` — removed in later versions):**
  - *"Steered technology projects utilizing internal project management tools, identifying performance optimizations and automation investments."*
- **Corporate Technical Project Manager (EN `draft-c` — alternative wording):**
  - *"Managed technology projects using internal PM tools and authored technical system specifications."*
  - *"Optimized and stabilized engineering processes for plant managers."*
  - *"Standardized and developed cross-plant technology guidelines."*
- **Corporate Technical Project Intern (EN `draft_260515` — removed in later versions):**
  - *"Optimized various standard documents by integrating form-control elements."* *(note: this bullet IS still in your PDF CV!)*
- **Location naming drift:**
  - `20260517` / `20260521` / `Astro` IT used `Postal, Italia` consistently; `CURRENT` IT accidentally changed the top two roles to `Burgstall, Italia` while keeping `Postal, Italia` on the Intern role.
  - `Astro` DE used `Burgstall, Italien` consistently; `CURRENT` DE accidentally used `Postal, Italien` on the Intern role.

### IDAL BAU of Karasani Fatos
- **Detailed EN bullets from `draft_260515` (shortened in `CURRENT`):**
  - `draft_260515`: *"Support daily administrative operations of a self-employed construction business, ensuring smooth workflow **and timely completion of office tasks**."*
  - `draft_260515`: *"Prepare and send quotes, price calculations, and invoices using MS Office 365, **improving document accuracy**."*
  - `draft_260515`: *"Maintain an organized digital and physical filing system, **ensuring easy access to records and contracts**."*
  - `draft_260515` *(4th bullet, completely dropped in `CURRENT`, still in your PDF CV)*: **"Coordinate scheduling and manage email communication with clients, suppliers, and partners."**
- **IT wording (`20260517`/`20260521` vs `CURRENT`):**
  - Earlier: *"Supporto alle operazioni amministrative quotidiane di un'impresa edile."* / *"Preparazione preventivi, calcoli dei prezzi e fatturazione tramite MS Office 365."*
  - Current: *"Supporto alle operazioni amministrative quotidiane di un'impresa edile indipendente."* / *"Creazione di preventivi, calcoli dei prezzi e fatture (MS Office 365)."* + 3rd bullet *"Mantenimento di un sistema di archiviazione organizzato."*
- **Anomalous date in `Astro` DE/IT:** `Astro` mistakenly showed `Sep 2017 - Aug 2020` under IDAL BAU (already fixed in `CURRENT`).

### Technical Traineeships (Zoeschg GmbH & Frigotherm Ferrari)
- **Zoeschg GmbH (EN `draft_260515` — 2nd bullet dropped in `CURRENT`, still in PDF CV):**
  - **"Maintained and installed electrical systems, smart lighting systems, and electric charging stations."**
- **Frigotherm Ferrari (EN `draft_260515` — fuller title & 2nd bullet dropped in `CURRENT`, still in PDF CV):**
  - Title was `Refrigeration Technician | Frigotherm Ferrari GmbH` (shortened to `Refrigeration Tech | Frigotherm Ferrari`)
  - Dropped bullet: **"Performed basic maintenance, service, and troubleshooting tasks, learning the fundamentals of thermodynamics and HVAC operations."**
- **Date drift:** `20260517`/`20260521`/`Astro` had `Jul 2019 - Aug 2019` (`Lug 2019 - Ago 2019`) matching your CV; `CURRENT` DE/IT slipped to `Jun`/`Giu 2019`.

---

## 5. Education, Certifications, Skills & Call-To-Action Changes

### Education
- `draft_260515`: `Free University of Bolzano (unibz)` → `CURRENT`: `Free University of Bolzano`
- `draft_260515` – `Astro`: `TFO "Oskar von Miller" Merano` (double quotes) → `CURRENT` EN: `TFO 'Oskar von Miller' Merano` (single quotes; DE/IT still use double quotes)

### Certifications (More Detailed Labels in `draft_260515`)
| `draft_260515` (Longer) | `CURRENT` (Shortened) |
| :--- | :--- |
| `🤖 Career Essentials in Generative AI (Microsoft & LinkedIn)` | `🤖 Career Essentials in Generative AI` |
| `🛡️ Specific Health & Safety Training (ATECO Sectors C, F, H, J)` | `🛡️ Specific Health & Safety Training (ATECO C, F, H, J)` |
| `⛑️ Occupational Health & Safety (General Basic Training)` | `⛑️ Occupational Health & Safety (Basic)` |

### Skills Removed Since `draft_260515`
- **`Maple`** was listed as a skill tag in `draft_260515` and removed in `20260517_1513` onward.
- **`design-1` Competence Tags (early draft):** `Open-Source Tools`, `Data Privacy`, `Markdown`, `Problem Solving`, `Continuous Learning`.

### Call-To-Action ("Let's build something great.") Variants
- **`draft-c`:** *"Interested in Industrial Engineering, IoT, process optimization, or digital transformation? Let's connect and discuss how we can build better systems together."*
- **`design-1`:** *"Whether you want to discuss a potential project, an engineering role, or just talk about open-source tech and automation, feel free to reach out to me."*
- **`CURRENT` (EN):** *"Whether you have a specific project in mind, need advice[s], or just want to discuss the future of industrial engineering, I'm always open to connecting. Based in South Tyrol, serving globally."*
- **`Astro` (DE):** *"Lassen Sie uns gemeinsam Großartiges erschaffen."* / *"...Zukunft des Wirtschaftsingenieurwesens..."* → **`CURRENT` (DE):** *"Lassen Sie uns gemeinsam Großes aufbauen."* / *"...Zukunft des Industrie- und Maschineningenieurwesens..."*
- **`Astro` (IT):** *"Che tu abbia in mente..."* (informal *tu*, *"ingegneria gestionale"*) → **`CURRENT` (IT):** *"Che abbiate in mente..."* (formal *voi*, *"ingegneria industriale"*)

---

## 6. Case Study (`air-analyzer*.html`) & Blog (`blog*.html`) Wording Variants

- **Air Analyzer EN (`Astro` vs `CURRENT`):**
  - Tagline: `State Exam Project (Matura) TFO Merano` (`Astro`) vs `TFO Merano Matura Project` (`CURRENT`)
  - Intro: `connection to the outdoors` / `essential air metrics` / `tangible and actionable` (`Astro`) vs `connection to nature` / `essential air parameters` / `actionable` (`CURRENT`)
  - Section headings: `Troubleshooting & Bottlenecks`, `Scaling Projections` (`Astro`) vs `Overcoming Bottlenecks`, `Scale Projections` (`CURRENT`)
  - Technical wording: `clock prescaler` (`Astro`) vs `clock scaling` (`CURRENT`); `Work Packages` (`Astro`) vs `Working Packages` (`CURRENT`)
- **Air Analyzer DE (`Astro` vs `CURRENT`):**
  - `H1`: `Air Analyzer: Präzise Überwachung der Raumluftqualität` (`Astro`) vs `Air Analyzer: Präzise Raumluftüberwachung` (`CURRENT`)
  - Intro: `klimaschädliche Gewohnheiten` / `greifbar und kontrollierbar` (`Astro`) vs `gesundheitsschädliche Gewohnheiten` / `greifbar und veränderbar` (`CURRENT`)
  - Technical wording: `Takt-Vorteilers` (`Astro`) vs `Takt-Skalierung` (`CURRENT`); `Kommerzielle Machbarkeit & Projektmanagement` (`Astro`) vs `Wirtschaftlichkeit & Projektmanagement` (`CURRENT`); `Stückliste (BOM)` (`Astro`) vs `BOM (Stückliste)` (`CURRENT`)
- **Blog IT (`20260521` vs `CURRENT`):**
  - `20260521`: Tagline `Approfondimenti e Ricerca Ingegneristica`, Title `The Logic Log`
  - `CURRENT`: Tagline `Approfondimenti di Ingegneria e Ricerca`, Title `Il Diario della Logica`

---

## 7. December 2026 Audit & Overhaul (`62ebf3d` → `3b89a24`, PR `#3`)

Merged via Pull Request `#3` (`3b89a24`, `2026-12-06T23:39:11Z`, branch `fix/bugs-i18n-privacy-fx-toggle`, commits `4e329d3` & `0f05525` on top of `62ebf3d`):

### Privacy, Redaction & Repo Cleanup
- Removed home street address, phone number, WhatsApp link, and IELTS TRF number from public HTML, JSON-LD, and footer lines; retained city-level `Meran (BZ)` / `Merano (BZ)`, `daniel.karasani@gmail.com`, and `View Certificate (PDF)` pCloud credential links.
- Removed unredacted `archive/` directory and legacy `robots.txt` disallow pointers (`archive/` + `manifest.json` cleanup); superseded by this Jekyll-excluded, PII-free `_archive/` folder.

### AR Maintenance Visuals (NDA / Trademark Replacement)
- Replaced 4 confidential/trademarked AI AR renders with open-source, public-domain, and original assets:
  - `images/ar-maintenance-framework.svg` (`960×600` diagram)
  - `images/ar-hololens-public-domain.webp` (U.S. Air Force / DVIDS Public Domain `#8079273`, `960×640`)
  - `images/ar-automation-public-domain.webp` (Wikimedia Commons CC0 1.0 `Robot_arm_operates_machine_in_factory_setting.jpg`, `960×640`)

### Education Timeline & JSON-LD Schema
- Updated `unibz` B.Sc. entry (`Sep 2021 – Expected Mar 2027 · Dual-Study Track (4 yrs @ Dr. Schär)`) and added planned M.Sc. `Wirtschaftsingenieurwesen` at `TU Wien` (`2027`, by Autumn 2027 at the latest).
- Updated structured data (`JSON-LD`) so `affiliation` references `unibz` and `alumniOf` references `TFO`.
- Preserved `"Available for projects and collaborations..."`, kept `beta.html`, and left `Daniel_Karasani_CV.pdf` untouched pending manual CV revision.

### UX Toggle, Localization & Bug Fixes
- Added `#fx-toggle` button in navbar so animated/gimmick effects stay ON by default while allowing visitors (and `prefers-reduced-motion` browsers) to switch them off.
- Standardized formal German (`Sie`) and Italian (`Lei`) phrasing across pages (including tab-leave titles) and synced `posts/` + `blog-posts.json`.
- Compressed `images/daniel-karasani-industrial-engineer.webp` (`1.84 MB` → `29.1 KB`, removed `.jpg`), updated `404.html`, `script.js`, `styles.css`, `sw.js` (`?v=13`), `sitemap.xml`, `scripts/build_site.js`, and `scripts/verify_integrity.js`.
