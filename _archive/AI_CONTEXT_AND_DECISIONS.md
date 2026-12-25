# AI Context, Repository Guardrails & Decision Log

> [!NOTE]
> This file lives inside `_archive/` so GitHub Pages (`build_type: legacy`, Jekyll, no `.nojekyll`) automatically **excludes it from the live static site**, while keeping full engineering context available on `main` for future AI sessions and maintainers.

---

## 1. Repository Build & Verification Pipeline

- **Generator:** [`scripts/build_site.js`](../scripts/build_site.js) generates all **14 HTML files** (`index`, `about`, `air-analyzer`, `blog` across `EN` / `DE` / `IT`, plus `beta.html` and `404.html`) and [`sitemap.xml`](../sitemap.xml).
  - Since the December 2026 audit it also generates the privacy pages and **one static article page per post and language** (`<slug>.html`, `<slug>-de.html`, `<slug>-it.html`) from [`blog-posts.json`](../blog-posts.json) and `posts/*.md`, using the small Markdown renderer inside the script (no dependencies). Unsupported Markdown stops the build.
  - Always edit templates/copy in `scripts/build_site.js` and re-run `node scripts/build_site.js` instead of editing generated HTML files manually.
- **PWA / Cache Versioning:** Static assets and [`sw.js`](../sw.js) use cache version query parameters (see `scripts/build_site.js` for the current number).
- **Automated Checks (CI + pre-commit):**
  ```bash
  node scripts/verify_js_syntax.js
  node scripts/verify_css_syntax.js
  node scripts/verify_structural_sync.js
  node scripts/verify_integrity.js
  ```
  - `verify_structural_sync.js` verifies structural parity across 12 localized HTML pages + `sw.js` and ignores `_archive/`.

---

## 2. Owner Preferences (Keep Unless Explicitly Instructed)

- **Interactive FX & Motion (`#fx-toggle`):** Keep visual effects (preloader, typewriter, cursor halo, tilt/animations) **ON by default** so the portfolio feels distinctive; the navbar `#fx-toggle` button lets visitors disable them (and visitors with `prefers-reduced-motion` start with minimal FX). Do not strip effects outright without asking Daniel first.
- **Language Register:** Maintain formal **German (`Sie`)** and formal **Italian (`Lei`)** across body copy, UI controls, and tab-leave titles.
- **Availability Line:** Keep `"Available for projects and collaborations..."` across hero/profile sections.
- **Education & Career Trajectory:**
  - **B.Sc. (`unibz`):** `Sep 2021 – Expected Mar 2027 · Dual-Study Track (Dr. Schär)` (4 yrs total at Dr. Schär: `1 yr Internship 2021–2022` + `3 yrs Dual-Study 2022–2025`).
  - **Planned M.Sc.:** `Wirtschaftsingenieurwesen` at `TU Wien` starting `2027` (Autumn 2027 at the latest).
  - **JSON-LD Schema:** Keep `unibz` under `affiliation` (current enrollment) and `TFO` under `alumniOf` until B.Sc. graduation.
- **Beta Lab (`beta.html`):** Keep `beta.html` in place unless Daniel explicitly chooses to unpublish/remove it.
- **Credentials & CV PDF:**
  - External pCloud `"View Certificate (PDF)"` links (including Bilingualism C1) are intentional and verified.
  - **The CV and the full Air Analyser documentation are not published** (owner decision, 23 Dec 2026). The site shows a greyed-out label and a contact link; Daniel hands the files over on request. Do not add either PDF, or a pCloud link to them, back to the repository or the site. Extracts from the Air Analyser documentation (figures, text) may be used if they show no personal data of third parties and no contact details.
  - Never edit Daniel's CV itself; offer suggestions only.

---

## 3. Strict Privacy, NDA & Trademark Boundaries

**Never re-introduce any of the following into `main`, `scripts/`, HTML, JSON-LD, or `_archive/`:**

1. **Home street address** — publish city-level location only (`Meran (BZ)` in DE; `Merano (BZ)` in EN/IT).
2. **Phone number or `wa.me` WhatsApp links** — keep contact via `daniel.karasani@gmail.com`, LinkedIn, and GitHub.
3. **Plaintext IELTS TRF ID** — never print credential test reference numbers publicly.
4. **Dr. Schär plant imagery or confidential documentation** — the Dr. Schär logo is allowed in the experience timeline to identify the employer (owner decision, 23 Dec 2026), always together with the trademark notice below the timeline and section 8 of the privacy pages. Do not alter the logo, do not use it elsewhere, and do not add ® or ™ signs whose status has not been checked. Internal AR maintenance diagrams/docs are confidential; only cleared open-source/public-domain/abstract visuals belong on the repo:
   - `images/ar-maintenance-framework.svg` (`960×600` diagram)
   - `images/ar-hololens-public-domain.webp` (U.S. Air Force / DVIDS Public Domain `#8079273`, `960×640`)
   - `images/ar-automation-public-domain.webp` (Wikimedia Commons CC0 1.0 `Robot_arm_operates_machine_in_factory_setting.jpg`, `960×640`)
5. **Arbeitszeugnis personal details (GDPR):** Never publish Daniel's date/place of birth or his supervisor's personal name on the public site or in `_archive/`; keep the reference excerpt attributed solely to `Dr. Schär AG` with full certificate/contact available on request.

> [!WARNING]
> Legacy pre-audit snapshot refs (`archive/pre-audit-2026-12` branch and `v-archive-2026-12-06` tag at `d9e25d6`) and git commit history prior to `f5934c4` contain unredacted legacy copy/assets. Never copy old files from those refs back onto `main` without stripping PII and confidential visuals first.

---

## 4. Key Git Milestones

| Ref / Commit | Meaning |
| :--- | :--- |
| `d9e25d6` (`archive/pre-audit-2026-12`, `v-archive-2026-12-06`) | Pre-audit repository state prior to December 2026 overhaul |
| `f5934c4` | Removed legacy `archive/` folder, fixed street address leak, compressed portrait WebP (`1.84 MB` → `29.1 KB`), fixed DE/IT register & language auto-redirect, fixed `404.html` & scroll-spy, added `#fx-toggle` |
| `1a75b32` | Replaced branded AR renders with open-source/public-domain/SVG visuals, added Expected Mar 2027 + TU Wien M.Sc. plan, removed IELTS TRF ID & phone/WhatsApp |
| `5457471` (`PR #3`) | Merged `fix/bugs-i18n-privacy-fx-toggle` into `main` (`2026-12-06T23:39:11Z`) and deployed to GitHub Pages |

Companion textual diff history across legacy backups and `PR #3` lives in [`CONTENT_HISTORY_COMPARISON.md`](./CONTENT_HISTORY_COMPARISON.md).

---

## 5. Planned Next Phases (Deferred Backlog)

1. **Proof & Technical Case Studies (High Impact):**
   - Rewrite Dr. Schär EAM / IFS Ultimo & Power BI experience as an NDA-safe, metric-backed summary/case study (after company clearance).
   - Add 1–2 real `unibz` engineering projects (e.g., ANSYS, visTABLE, Lean, FMEA) so claimed tools have visible evidence.
   - Re-link or pair once Daniel uploads his revised `Daniel_Karasani_CV.pdf`.
2. **Homepage Scannability & Markdown Editor Polish:**
   - Trim repeated focus-area/tag-cloud sections where agreed to shorten mobile scroll length while preserving showcase quality.
   - Polish `browser-markdown-editor/index.html` and replace placeholder artwork with an authentic UI screenshot.
3. **GDPR, SEO & Infrastructure:**
   - Self-host WOFF2 font files locally instead of loading from Google servers.
   - Add a dedicated multilingual `/privacy` notice, generate a `1200×630` JPG/PNG OpenGraph social preview card, and configure a custom domain if desired.

## PR #6 Decision Log (19 May – Dec 2026 Update: 4 unibz Case Studies + UK English)
- **Active Branch / Cache Version:** `feat/unibz-projects-uk-english` · `?v=15` (`styles.css`, `script.js`, `sw.js` `daniel-portfolio-cache-v15`).
- **British (UK) English Standard:** All visible English prose, ARIA labels, OpenGraph (`en_GB`), UK dates (`DD Month YYYY`), and blog metadata standardised to UK spelling (`-ise`/`-isation`, `Analyser`, `Licence`). Existing URLs, filenames (`air-analyzer*.html`, `images/air-analyzer-*`, `posts/my-first-post.md`, PDF link), CSS classes, JS identifiers, and Schema `@type: "EducationalOrganization"` remain unchanged to preserve links & SEO.
- **Featured Projects (6-Card `3×2` Symmetry):** Added 4 verified `unibz` engineering projects from private `danielkarasani/portfolio-staging` alongside Air Analyser and AR Thesis:
  1. `PCIA VGR PLC` (Jul 2024, Solo lab module, Fischertechnik I4.0 24V, IEC 61131-3 FBD)
  2. `IKEA-ALVE visTABLE Factory Planning` (Jun 2024, 2-person project, CRAFT `112` / ALDEP / LCR vs. LNFT / Lean Pull)
  3. `duka AG Shipping Intralogistics AGVs` (Jan 2024, 7-student Industry Challenge, `81.1 s` AutoCAD cycle vs. `2.4 min` takt, `€176,974` CAPEX, `~36%` 3-yr ROI)
  4. `Konditorei MAX Excel/VBA PPS Tool` (May 2023, 3-student team, 19 sheets, 65 charts, 95% service `z=1.645`, Andler EOQ)
- **Blog Feed:** Expanded `blog-posts.json` & all 3 `noscriptPosts` lists to 6 trilingual posts (`Portable Markdown Editor` stays #1 featured in Blog & live at `browser-markdown-editor/index.html`).
- **Privacy / GDPR Guardrail (Extended):** Zero university teammates' names, zero matriculation IDs, zero professor/company contact details or emails, and zero vendor/stock/internal DUKA drawings included.

## PR #7 Decision Log (Privacy Pages, Custom 1200×630 OG PNG, Anonymised AR Thesis Methodology)
- **Active Branch / Cache Version:** `feat/privacy-og-ar-thesis` · `?v=16` (`sw.js` `daniel-portfolio-cache-v16`, precaching `privacy.html` / `-de.html` / `-it.html`).
- **Dedicated Trilingual Privacy Pages:** Replaced the JS-only `#privacy-modal` with crawlable `privacy.html`, `privacy-de.html` (formal `Sie`), and `privacy-it.html` (formal `Lei`) generated by `buildPrivacyPage(d)`, linked in all footers, Command Palette (`Ctrl+K`), and `sitemap.xml`.
- **Fonts & Markdown Editor:** Per user request, Google Fonts remain on Google's CDN (no local `.woff2` self-hosting yet) and `browser-markdown-editor/` remains deferred to a later task.
- **OpenGraph `1200×630` PNG:** Added `images/og-card-daniel-karasani.png` (`1200×630` dark-warm copper palette with framed portrait) wired into `renderHead()` with `og:image:type`, `og:image:width`, `og:image:height`, and `og:image:alt` (`air` case study keeps `air-analyzer-real-front.webp`).
- **Strictly Anonymised AR Thesis Methodology (`posts/my-first-post.md`, `posts/ar-maintenance-de.md`, `posts/ar-maintenance-it.md`):** Upgraded all 3 posts with the mixed-methods CMMS–SCADA diagnostic methodology, Use Case 1 & Use Case 2 (CM & "hidden failures"), 10-step closed-loop AR–CMMS workflow with LOTO & food-hygiene gating, TVM capital budgeting (NPV/IRR @ 10% over 5 yrs vs. Simple ROI; 25% trap vs. 30% threshold; conservative exclusion of transient subsidies; TCO), tiered tablet-first HMD roadmap, SWOT table, and literature citations — with **zero proprietary company names (`Dr. Schär`, `Ultimo`), machine models (`Flowpack`, `PFM`, `Ghibli`), site/line names, internal IT/maintenance budgets, supervisor/family names, or thesis figures**.
- **Bug Fix:** Fixed 6 CSS/meta attribute `colour` typos (`theme-colour`, `prefers-colour-scheme`, `colour:`) inside `beta.html` and `404.html` templates.

## PR #8 Decision Log (Focus Areas 3×2 Update, Core Expertise Cleanup & Skills Refinements)
- **Active Branch / Cache Version:** `feat/focus-areas-skills-update` · `?v=17` (`styles.css`, `script.js`, `sw.js` `daniel-portfolio-cache-v17`).
- **Focus Areas (`3×2` Grid across EN / DE / IT):** Removed `IoT` from `Industrial Engineering & IoT` → `Industrial Engineering` (*Industrieingenieurwesen* / *Ingegneria Industriale*) using `cog` icon, and added `Political Consulting` (`landmark` icon) + `Fact, Data & Thematic Research` (`fileSearch` icon) to form a 6-card `3×2` desktop grid (`.focus-pillars-grid` updated to `repeat(3, minmax(0, 1fr))`).
- **Core Expertise & Interests + JSON-LD:** Removed `Digital Twins` and `Human-Robot Collaboration` (and DE/IT equivalents) across `expertise.tags`, and added `Political Consulting`, `Fact & Data Research`, and `Thematic Research` (and DE/IT equivalents + JSON-LD `knowsAbout`).
- **Skills & Languages Refinements:** Qualified `ANSYS` as `ANSYS (Basic)` / `ANSYS (Grundkenntnisse)` / `ANSYS (Base)`; enriched `Languages` pills with `Italian (C1 · Bilingualism Certificate, Province of Bolzano)` and `English (C1 · IELTS Band 6.5)` while keeping German as Native (`Muttersprache` / `Madrelingua`) and intentionally omitting `Python`.

## PR #9 Decision Log (Zöschg GmbH Official Internship Confirmation Excerpt)
- **Active Branch / Cache Version:** `feat/zoeschg-internship-reference` · `?v=18` (`styles.css`, `script.js`, `sw.js` `daniel-portfolio-cache-v18`).
- **Zöschg GmbH Traineeship Alignment & Reference Card (EN / DE / IT):** Aligned role titles (`Electrical Technician` / `Elektrotechniker` / `Elettrotecnico`), tasks (`Wartung der Elektroanlagen`, `Installation von intelligenten Beleuchtungssystemen`, `Installation von elektrischen Ladestationen`), and skill pills across all 3 languages, and added a GDPR-safe `<aside class="employer-reference">` confirmation excerpt attributed strictly to `Zoeschg GmbH – Srl · Meran/Merano (BZ), April/Aprile 2021` (omitting signer personal name, date of birth, street addresses, phone, VAT/PEC/SDI).
- **Private Staging Archive:** Uploaded the original `Bestätigung_Praktikum_Karasani_Daniel_210422.pdf` strictly to the private `danielkarasani/portfolio-staging` repository (never added to `danielkarasani.github.io`).

## PR #10 Decision Log (Frigotherm Ferrari Official Employment Confirmation Excerpt)
- **Active Branch / Cache Version:** `feat/frigotherm-employment-reference` · `?v=19` (`styles.css`, `script.js`, `sw.js` `daniel-portfolio-cache-v19`).
- **Frigotherm Ferrari Traineeship Alignment & Reference Card (EN / DE / IT):** Updated the Jul–Aug 2019 entry with full-time badge, primary area (`Montage von Kühlanlagen` / assembly of commercial refrigeration systems), and skill pills, and added a GDPR-safe `<aside class="employer-reference">` confirmation excerpt attributed strictly to `Frigotherm Ferrari Srl / GmbH · Lana (BZ), May/Mai/Maggio 2020` (omitting signer personal name, street addresses, phone/fax, email, and VAT/P.IVA).
- **Private Staging Rename:** Renamed the uploaded staging PDF to `Arbeitsbestätigung_Frigotherm_Ferrari_Karasani_Daniel_2019.pdf` inside private `danielkarasani/portfolio-staging` (never copied to `danielkarasani.github.io`).

## Decision Log (21 Dec 2026: Audit Fixes, Static Article Pages & Octapse)
- **Active Branch / Cache Version:** `claude/beautiful-bohr-okokjc` · `?v=20` (`styles.css`, `script.js`, `sw.js` `daniel-portfolio-cache-v20`).
- **Static article pages replace the JS reader:** every post in `blog-posts.json` (new fields `slug`, `isoDate`) is pre-rendered to its own page with its own title, description, canonical URL, hreflang links, `TechArticle` JSON-LD and a `1200×630` preview image (`images/og/<slug>.jpg`, used when the file exists). The blog list is static HTML. `blog.html?post=<file>.md` links are forwarded to the matching page by `initBlogFeed()`. `marked` and `DOMPurify` are no longer loaded from jsDelivr, and the privacy pages say so.
- **Octapse:** shown as a "Currently Building" spotlight above the `3×2` project grid (the grid itself is unchanged) and as the case study `octapse.html` / `-de` / `-it` (`posts/octapse-*.md`). Wording follows the Octapse website's own rules: no "open source", no "free", no millisecond figures, no percent-complete, no release date, no download button, and no links to the private repositories. Status line: in active development, no public download yet. Role line: product owner and architect; implementation with AI coding agents under Daniel's review. Counts in the case study (29 crates, 20 modules, 59 ADRs, 9 CI workflows) were taken from the app repository on 21 Dec 2026 and need updating when they change.
- **Copy corrections (EN / DE / IT):** English pill now cites the unibz C1 certificate (IELTS 6.5 maps to B2, so it is listed only as its own credential); highlight reads `9 Credentials` and the heading `Licences & Certifications` (only four of nine have a verification link); contact button reads `Send Message`; removed skill pills without supporting evidence on the site (`Lean Six Sigma`, `Microsoft Dynamics 365`, `Warehouse Management (WMS)`, `Databases`) and two generic soft skills (`Teamwork`, `Flexibility`).
- **Accessibility:** language links are at least `24px` wide at the narrowest breakpoint; inline links in article and privacy text are underlined; the blog list has a (visually hidden) `h2`; the Markdown editor page has a title, description, canonical URL, preview tags, an `h1` and a main landmark.
- **Deliberately not changed (owner decisions still open):** `Political Consulting` focus area (nothing on the site backs it yet); the Dr. Schär logo in the timeline versus guardrail §3.4; the phone number inside `Daniel_Karasani_CV.pdf` and on page 57 of the Air Analyser PDF, which also names four school staff on page 5; Google Fonts still load from Google; the portrait is over-compressed; the Markdown editor's tab and note-list ARIA structure.

## Decision Log (23 Dec 2026: Owner Feedback Round)
- **Cache Version:** `?v=23` (`styles.css`, `script.js`, `sw.js` `daniel-portfolio-cache-v23`); Markdown editor cache `v5`.
- **CV and Air Analyser documentation on request:** both PDFs were removed from the site and the branch, and every link to them (local and pCloud) was replaced. With Daniel's go-ahead the history of all branches was rewritten on 23 Dec 2026: both PDFs are gone and the phone number in old page versions is replaced by `[phone removed]`. In a second pass the street address was removed as well; only the city remains. Commit IDs from before that date no longer match; the IDs in this file were updated. The tag `v-archive-2026-12-06` was deleted, and GitHub Support removed `refs/pull/1` to `refs/pull/10` and the unreferenced commits on 24 Dec 2026 (checked on 25 Dec: old commits and PDFs can no longer be retrieved). Never merge or push an old clone. Three more figures were extracted for the case study (program flow, SPI routines, enclosure sketch).
- **Fonts self-hosted:** Inter and Outfit variable fonts (`fonts/`, SIL OFL 1.1). No request goes to Google.
- **Markdown editor:** marked, DOMPurify and JSZip are embedded in `index.html` (byte-identical to the former CDN files, apart from the source-map comment), so the single file works offline. Tab bar and note list no longer nest buttons inside ARIA widgets.
- **Dr. Schär:** Global Production Engineer now lists nine tasks from Daniel's own notes. The private reason for a colleague's absence is deliberately not published.
- **Octapse:** "Why" and "My Role" follow Daniel's own account. The counts table was removed because the numbers go stale. Competing apps are not named, matching the Octapse website's rule (no comparisons before a lawyer's check). Mockups (`images/octapse-mockup*.webp`) are captures of the drawn previews on the Octapse website and are labelled "Design preview"; replace them with real screenshots after the release.
- **Skills:** restored where the site backs them, in more precise wording (Dynamics NAV / 365, databases and data migration, inventory and warehouse management, cross-functional teamwork, adaptability). `Lean Six Sigma` stays out because there is no belt certificate; `Lean Manufacturing` covers it. Long lists collapse into native `<details>`, so all entries remain on the page.
- **Political Consulting:** backed by a new block on the About page. The AI-written manuscript on Italian politics is not mentioned until it has been reviewed (private repository `political-research`).
- **Portrait:** re-exported at `1200×1178` from the `2086×2048` original in the history.
- **Air Analyser status corrected (confirmed by Daniel):** the sensor read-out in Assembler was not finished by the end of the school year; with Arduino libraries the sensors worked. Do not describe the Assembler firmware as complete.
- **No em or en dashes on the site (Daniel's request):** website text uses commas, colons, full stops or brackets instead. Date and number ranges use a plain hyphen (`2021-2025`). Do not use a spaced hyphen as a sentence dash either.
- **Google Search Console:** `google31e4bb61aebb4ada.html` in the repository root proves ownership to Google. Keep it; deleting it ends the verification.
- **Bilingualism certificate C1:** the pCloud link was dead and is gone; the card shows a grey "available on request" label (`onRequest: true` in `scripts/build_site.js`).
