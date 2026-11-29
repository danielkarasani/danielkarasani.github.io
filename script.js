// ==========================================
// 0. CENTRALIZED CONFIGURATION
// ==========================================
const APP_CONFIG = {
    cloudCvLink: "https://e.pcloud.link/publink/show?code=XZpKJrZH5ORGlFrt08s2ydJNPalt48JPirV",
    cloudDocLink: "https://e.pcloud.link/publink/show?code=XZRdJrZip1FWlOLtK87Iev3mcasHJQRvYPk",
    localCvPath: "Daniel_Karasani_CV.pdf",
    email: "daniel.karasani@gmail.com"
};

const ICON_MOON = '<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
const ICON_SUN = '<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';

function safeStorageGet(storageType, key) {
    try {
        const storage = storageType === 'session' ? window.sessionStorage : window.localStorage;
        return storage.getItem(key);
    } catch {
        return null;
    }
}

function safeStorageSet(storageType, key, value) {
    try {
        const storage = storageType === 'session' ? window.sessionStorage : window.localStorage;
        storage.setItem(key, value);
    } catch {
        // Storage unavailable or blocked
    }
}

function debounce(func, wait) {
    let timeout;
    return function (...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

function getFocusableElements(container) {
    if (!container) return [];
    return Array.from(
        container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(el => el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden');
}

function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    const focusables = getFocusableElements(container);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey) {
        if (document.activeElement === first || !container.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
        }
    } else if (document.activeElement === last || !container.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
    }
}

// ==========================================
// 1. SNAPPY PRELOADER (~500ms fill + 300ms fade)
// ==========================================
(function initPreloader() {
    const startTime = performance.now();
    const minVisibleMs = 480;

    const hidePreloader = () => {
        if (document.body.classList.contains('loaded')) return;
        const alreadySkipped = document.documentElement.classList.contains('preloader-skipped');
        const elapsed = performance.now() - startTime;
        const wait = alreadySkipped ? 0 : Math.max(0, minVisibleMs - elapsed);

        setTimeout(() => {
            document.body.classList.add('loaded');
            safeStorageSet('session', 'preloader-completed', 'true');
        }, wait);
    };

    if (document.readyState === 'complete') {
        hidePreloader();
    } else {
        window.addEventListener('load', hidePreloader);
        setTimeout(hidePreloader, 1100);
    }
})();

// ==========================================
// 2. THEME TOGGLE (SVG MOON / SUN)
// ==========================================
function updateThemeMetaTag(isDark) {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', isDark ? '#161210' : '#c89b72');
    }
}

function applyTheme(isDark, persist = false) {
    document.documentElement.classList.toggle('dark-theme', isDark);
    document.body.classList.toggle('dark-theme', isDark);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.innerHTML = isDark ? ICON_SUN : ICON_MOON;
        btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }
    updateThemeMetaTag(isDark);
    if (persist) {
        safeStorageSet('local', 'theme', isDark ? 'dark' : 'light');
    }
}

function initThemeToggle() {
    const saved = safeStorageGet('local', 'theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved === 'dark' || (!saved && prefersDark), false);

    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.addEventListener('click', () => {
            const nextIsDark = !document.documentElement.classList.contains('dark-theme');
            applyTheme(nextIsDark, true);
        });
    }
}

// ==========================================
// 3. SCROLL PROGRESS BAR, AUTO-HIDE NAV, SCROLLSPY & BACK-TO-TOP
// ==========================================
function initScrollProgressBar() {
    const bar = document.querySelector('.scroll-progress-bar');
    const fill = document.querySelector('.scroll-progress-fill');
    if (!bar || !fill) return;

    if (
        typeof CSS !== 'undefined' &&
        CSS.supports &&
        (CSS.supports('animation-timeline', 'scroll()') || CSS.supports('animation-timeline', 'scroll(root)'))
    ) {
        return;
    }

    const nav = bar.closest('nav');
    if (nav) nav.classList.add('js-progress-active');

    function updateProgress() {
        const scrolled = window.scrollY || document.documentElement.scrollTop;
        const total = document.documentElement.scrollHeight - window.innerHeight;
        const progress = total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 0;
        fill.style.transform = `scaleX(${progress})`;
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

function initAutoHideNavAndBackToTop() {
    const nav = document.querySelector('nav');
    const backTop = document.getElementById('back-to-top');
    let lastScrollY = 0;
    const scrollThreshold = 12;

    function handleScroll() {
        const currentScrollY = window.scrollY || document.documentElement.scrollTop;

        if (backTop) {
            backTop.classList.toggle('visible', currentScrollY > 450);
        }

        if (!nav) return;

        if (window.innerWidth > 1140) {
            nav.classList.remove('nav-hidden');
            lastScrollY = currentScrollY;
            return;
        }

        if (currentScrollY <= 70) {
            nav.classList.remove('nav-hidden');
            lastScrollY = currentScrollY;
            return;
        }

        const navLinks = document.querySelector('.nav-links');
        if (navLinks && navLinks.classList.contains('active')) {
            lastScrollY = currentScrollY;
            return;
        }

        const delta = currentScrollY - lastScrollY;
        if (delta > scrollThreshold) {
            nav.classList.add('nav-hidden');
            lastScrollY = currentScrollY;
        } else if (delta < -scrollThreshold) {
            nav.classList.remove('nav-hidden');
            lastScrollY = currentScrollY;
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    if (backTop) {
        backTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (!navLinks.length) return;

    const sections = navLinks
        .map(link => {
            const id = link.getAttribute('href').slice(1);
            const el = document.getElementById(id);
            return el ? { id, el, link } : null;
        })
        .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeId = entry.target.id;
                    sections.forEach(s => {
                        s.link.classList.toggle('nav-active', s.id === activeId);
                    });
                }
            });
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach(s => observer.observe(s.el));
}

// ==========================================
// 4. DYNAMIC LINKS, DURATIONS & TAB TITLE
// ==========================================
function initDynamicLinksAndDurations() {
    document.querySelectorAll('.js-cloud-cv-link').forEach(el => { el.href = APP_CONFIG.cloudCvLink; });
    document.querySelectorAll('.js-cloud-doc-link').forEach(el => { el.href = APP_CONFIG.cloudDocLink; });
    document.querySelectorAll('.js-local-cv-link').forEach(el => { el.href = APP_CONFIG.localCvPath; });

    // Dynamically keep "Present" experience durations accurate
    const pageLang = document.documentElement.lang || 'en';
    const now = new Date();
    document.querySelectorAll('[data-duration-start]').forEach(el => {
        const startStr = el.getAttribute('data-duration-start');
        const match = startStr && startStr.match(/^(\d{4})-(\d{2})$/);
        if (!match) return;
        const startYear = parseInt(match[1], 10);
        const startMonth = parseInt(match[2], 10);
        let totalMonths = (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1;
        if (totalMonths < 1) totalMonths = 1;
        const yrs = Math.floor(totalMonths / 12);
        const mos = totalMonths % 12;

        let formatted = '';
        if (pageLang === 'de') {
            const yStr = yrs ? `${yrs} ${yrs === 1 ? 'Jahr' : 'Jahre'}` : '';
            const mStr = mos ? `${mos} ${mos === 1 ? 'Monat' : 'Monate'}` : '';
            formatted = [yStr, mStr].filter(Boolean).join(' ');
        } else if (pageLang === 'it') {
            const yStr = yrs ? `${yrs} ${yrs === 1 ? 'anno' : 'anni'}` : '';
            const mStr = mos ? `${mos} ${mos === 1 ? 'mese' : 'mesi'}` : '';
            formatted = [yStr, mStr].filter(Boolean).join(' ');
        } else {
            const yStr = yrs ? `${yrs} ${yrs === 1 ? 'yr' : 'yrs'}` : '';
            const mStr = mos ? `${mos} ${mos === 1 ? 'mo' : 'mos'}` : '';
            formatted = [yStr, mStr].filter(Boolean).join(' ');
        }
        if (formatted) {
            el.textContent = formatted;
        }
    });
}

const originalTitle = document.title;
let activePageTitle = document.title;

function initDynamicTabTitle() {
    const awayTitles = {
        en: 'Come back! 👀',
        de: 'Komm zurück! 👀',
        it: 'Torna presto! 👀'
    };
    const awayValues = Object.values(awayTitles);

    document.addEventListener('visibilitychange', () => {
        const pageLang = document.documentElement.lang || 'en';
        const awayTitle = awayTitles[pageLang] || awayTitles.en;
        if (document.hidden) {
            if (!awayValues.includes(document.title)) {
                activePageTitle = document.title;
            }
            document.title = awayTitle;
        } else {
            document.title = activePageTitle || originalTitle;
        }
    });
}

// ==========================================
// 5. MOBILE NAVIGATION DRAWER (WITH FOCUS TRAP)
// ==========================================
function initMobileNav() {
    const navLinks = document.querySelector('.nav-links');
    const nav = document.querySelector('nav');
    const hamburger = document.querySelector('.hamburger-menu');
    if (!navLinks || !nav || !hamburger) return;

    function openMenu() {
        navLinks.classList.add('active');
        hamburger.classList.add('active');
        nav.classList.add('menu-open');
        nav.classList.remove('nav-hidden');
        document.body.classList.add('no-scroll');
        hamburger.setAttribute('aria-expanded', 'true');
        const firstLink = navLinks.querySelector('a');
        if (firstLink) setTimeout(() => firstLink.focus(), 60);
    }

    function closeMenu(restoreFocus = false) {
        if (!navLinks.classList.contains('active')) return;
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        nav.classList.remove('menu-open');
        document.body.classList.remove('no-scroll');
        hamburger.setAttribute('aria-expanded', 'false');
        if (restoreFocus) hamburger.focus();
    }

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navLinks.classList.contains('active')) {
            closeMenu(false);
        } else {
            openMenu();
        }
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (e) => {
        if (!navLinks.classList.contains('active')) return;
        if (e.key === 'Escape') {
            closeMenu(true);
        } else if (e.key === 'Tab') {
            trapFocus(nav, e);
        }
    });

    window.addEventListener('resize', debounce(() => {
        if (window.innerWidth > 1140 && navLinks.classList.contains('active')) {
            closeMenu(false);
        }
    }, 100), { passive: true });
}

// ==========================================
// 6. CMD+K COMMAND PALETTE (EXPANDED + FOCUS TRAP)
// ==========================================
function initCommandPalette() {
    const existing = document.getElementById('command-palette');
    if (existing) existing.remove();

    const pageLang = document.documentElement.lang || 'en';
    const suffix = pageLang === 'de' ? '-de' : (pageLang === 'it' ? '-it' : '');
    const indexFile = `index${suffix}.html`;
    const aboutFile = `about${suffix}.html`;
    const blogFile = `blog${suffix}.html`;
    const airFile = `air-analyzer${suffix}.html`;

    const i18n = {
        en: {
            placeholder: "Search pages, sections, or actions...",
            searchLabel: "Search site",
            closeLabel: "Close search",
            dialogLabel: "Site search",
            copiedEmail: "Email copied!",
            items: [
                { type: 'link', href: indexFile, label: 'Home Page' },
                { type: 'link', href: aboutFile, label: 'About Me — Full Story' },
                { type: 'link', href: `${indexFile}#projects`, label: 'Featured Projects' },
                { type: 'link', href: airFile, label: 'Case Study: Air Analyzer' },
                { type: 'link', href: 'browser-markdown-editor/index.html', label: 'Live App: Portable Markdown Editor', blank: true },
                { type: 'link', href: `${indexFile}#experience`, label: 'Professional Experience' },
                { type: 'link', href: `${indexFile}#education`, label: 'Education & Certifications' },
                { type: 'link', href: `${indexFile}#skills`, label: 'Technical Knowledge & Skills' },
                { type: 'link', href: blogFile, label: 'Engineering Blog (The Logic Log)' },
                { type: 'link', href: `${indexFile}#contact`, label: 'Contact Form' },
                { type: 'link', href: APP_CONFIG.localCvPath, label: 'Download CV (PDF)', blank: true },
                { type: 'action', action: 'theme', label: 'Toggle Light / Dark Theme' },
                { type: 'action', action: 'copy-email', label: `Copy Email (${APP_CONFIG.email})` },
                { type: 'link', href: 'index-de.html', label: 'Switch Language: Deutsch (DE)' },
                { type: 'link', href: 'index-it.html', label: 'Switch Language: Italiano (IT)' }
            ]
        },
        de: {
            placeholder: "Seiten, Bereiche oder Aktionen suchen...",
            searchLabel: "Website durchsuchen",
            closeLabel: "Suche schließen",
            dialogLabel: "Website-Suche",
            copiedEmail: "E-Mail kopiert!",
            items: [
                { type: 'link', href: indexFile, label: 'Startseite' },
                { type: 'link', href: aboutFile, label: 'Über mich — Vollständige Story' },
                { type: 'link', href: `${indexFile}#projects`, label: 'Ausgewählte Projekte' },
                { type: 'link', href: airFile, label: 'Fallstudie: Air Analyzer' },
                { type: 'link', href: 'browser-markdown-editor/index.html', label: 'Live-App: Portabler Markdown-Editor', blank: true },
                { type: 'link', href: `${indexFile}#experience`, label: 'Berufserfahrung' },
                { type: 'link', href: `${indexFile}#education`, label: 'Ausbildung & Zertifikate' },
                { type: 'link', href: `${indexFile}#skills`, label: 'Technische Kompetenzen' },
                { type: 'link', href: blogFile, label: 'Blog (Das Logik-Logbuch)' },
                { type: 'link', href: `${indexFile}#contact`, label: 'Kontaktformular' },
                { type: 'link', href: APP_CONFIG.localCvPath, label: 'Lebenslauf (PDF) herunterladen', blank: true },
                { type: 'action', action: 'theme', label: 'Hell- / Dunkelmodus umschalten' },
                { type: 'action', action: 'copy-email', label: `E-Mail kopieren (${APP_CONFIG.email})` },
                { type: 'link', href: 'index.html', label: 'Sprache wechseln: English (EN)' },
                { type: 'link', href: 'index-it.html', label: 'Sprache wechseln: Italiano (IT)' }
            ]
        },
        it: {
            placeholder: "Cerca pagine, sezioni o azioni...",
            searchLabel: "Cerca nel sito",
            closeLabel: "Chiudi ricerca",
            dialogLabel: "Ricerca nel sito",
            copiedEmail: "E-mail copiata!",
            items: [
                { type: 'link', href: indexFile, label: 'Home Page' },
                { type: 'link', href: aboutFile, label: 'Chi Sono — Storia Completa' },
                { type: 'link', href: `${indexFile}#projects`, label: 'Progetti in Evidenza' },
                { type: 'link', href: airFile, label: 'Caso di Studio: Air Analyzer' },
                { type: 'link', href: 'browser-markdown-editor/index.html', label: 'App Live: Editor Markdown Portatile', blank: true },
                { type: 'link', href: `${indexFile}#experience`, label: 'Esperienza Professionale' },
                { type: 'link', href: `${indexFile}#education`, label: 'Formazione e Certificazioni' },
                { type: 'link', href: `${indexFile}#skills`, label: 'Competenze Tecniche' },
                { type: 'link', href: blogFile, label: 'Blog (Il Diario della Logica)' },
                { type: 'link', href: `${indexFile}#contact`, label: 'Modulo di Contatto' },
                { type: 'link', href: APP_CONFIG.localCvPath, label: 'Scarica CV (PDF)', blank: true },
                { type: 'action', action: 'theme', label: 'Cambia Tema Chiaro / Scuro' },
                { type: 'action', action: 'copy-email', label: `Copia E-mail (${APP_CONFIG.email})` },
                { type: 'link', href: 'index.html', label: 'Cambia Lingua: English (EN)' },
                { type: 'link', href: 'index-de.html', label: 'Cambia Lingua: Deutsch (DE)' }
            ]
        }
    };

    const labels = i18n[pageLang] || i18n.en;
    const palette = document.createElement('div');
    palette.id = 'command-palette';
    palette.setAttribute('role', 'dialog');
    palette.setAttribute('aria-modal', 'true');
    palette.setAttribute('aria-label', labels.dialogLabel);

    const itemsHTML = labels.items.map(item => {
        if (item.type === 'action') {
            return `<li><button type="button" data-palette-action="${item.action}">${item.label}</button></li>`;
        }
        const attrs = item.blank ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<li><a href="${item.href}"${attrs}>${item.label}</a></li>`;
    }).join('');

    palette.innerHTML = `
        <div class="palette-content">
            <div class="palette-input-wrap">
                <input type="text" id="palette-input" aria-label="${labels.searchLabel}" placeholder="${labels.placeholder}">
                <button type="button" id="palette-close" aria-label="${labels.closeLabel}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
            <ul id="palette-results">${itemsHTML}</ul>
        </div>
    `;
    document.body.appendChild(palette);

    const paletteInput = document.getElementById('palette-input');
    const closeBtn = document.getElementById('palette-close');
    const paletteItems = Array.from(palette.querySelectorAll('#palette-results li'));
    let activeIndex = -1;
    let triggerEl = null;

    function getVisibleItems() {
        return paletteItems.filter(item => item.style.display !== 'none');
    }

    function updateSelection() {
        const visible = getVisibleItems();
        visible.forEach((item, idx) => {
            item.classList.toggle('selected', idx === activeIndex);
            if (idx === activeIndex) item.scrollIntoView({ block: 'nearest' });
        });
    }

    function openPalette(opener = null) {
        triggerEl = opener || document.activeElement;
        const nav = document.querySelector('nav');
        const navLinks = document.querySelector('.nav-links');
        const hamburger = document.querySelector('.hamburger-menu');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            if (nav) nav.classList.remove('menu-open');
            if (hamburger) {
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        }

        palette.style.display = 'flex';
        void palette.offsetHeight;
        palette.classList.add('palette-visible');
        document.body.classList.add('no-scroll');

        paletteInput.value = '';
        paletteItems.forEach(item => { item.style.display = 'block'; item.classList.remove('selected'); });
        activeIndex = 0;
        updateSelection();
        setTimeout(() => paletteInput.focus(), 40);
    }

    function closePalette() {
        if (!palette.classList.contains('palette-visible')) return;
        palette.classList.remove('palette-visible');
        document.body.classList.remove('no-scroll');
        activeIndex = -1;
        setTimeout(() => {
            if (!palette.classList.contains('palette-visible')) {
                palette.style.display = 'none';
            }
        }, 200);
        if (triggerEl && typeof triggerEl.focus === 'function') {
            triggerEl.focus();
        }
    }

    const searchBtn = document.getElementById('search-toggle');
    if (searchBtn) {
        searchBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (palette.classList.contains('palette-visible')) {
                closePalette();
            } else {
                openPalette(searchBtn);
            }
        });
    }

    if (closeBtn) closeBtn.addEventListener('click', closePalette);

    palette.addEventListener('click', (e) => {
        if (e.target === palette) {
            closePalette();
            return;
        }
        const actionBtn = e.target.closest('button[data-palette-action]');
        if (actionBtn) {
            const act = actionBtn.getAttribute('data-palette-action');
            if (act === 'theme') {
                applyTheme(!document.documentElement.classList.contains('dark-theme'), true);
                closePalette();
            } else if (act === 'copy-email') {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(APP_CONFIG.email).catch(() => {});
                }
                const orig = actionBtn.textContent;
                actionBtn.textContent = labels.copiedEmail;
                setTimeout(() => {
                    actionBtn.textContent = orig;
                    closePalette();
                }, 700);
            }
            return;
        }
        const link = e.target.closest('#palette-results a');
        if (link) {
            closePalette();
        }
    });

    document.addEventListener('keydown', (e) => {
        const isVisible = palette.classList.contains('palette-visible');
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (isVisible) closePalette();
            else openPalette(document.activeElement);
            return;
        }
        if (!isVisible) return;
        if (e.key === 'Escape') {
            closePalette();
            return;
        }
        if (e.key === 'Tab') {
            trapFocus(palette, e);
            return;
        }
        const visible = getVisibleItems();
        if (!visible.length) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeIndex = (activeIndex + 1) % visible.length;
            updateSelection();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeIndex = (activeIndex - 1 + visible.length) % visible.length;
            updateSelection();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            const target = visible[activeIndex]?.querySelector('a, button');
            if (target) target.click();
        }
    });

    paletteInput.addEventListener('input', debounce((e) => {
        const query = e.target.value.toLowerCase().trim();
        paletteItems.forEach(item => {
            item.style.display = item.textContent.toLowerCase().includes(query) ? 'block' : 'none';
            item.classList.remove('selected');
        });
        activeIndex = 0;
        updateSelection();
    }, 80));
}

// ==========================================
// 7. REVEAL OBSERVER, CURSOR HALO, TYPEWRITER & TILT
// ==========================================
function initRevealObserver() {
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
        return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initCursorHalo() {
    const cursorOutline = document.querySelector('.cursor-outline');
    if (!cursorOutline) return;

    let mouseX = 0, mouseY = 0, outlineX = 0, outlineY = 0;
    let isCursorActive = false;
    let isLoopRunning = false;
    const finePointerQuery = window.matchMedia('(pointer: fine)');

    const shouldEnable = () => window.innerWidth > 990 && finePointerQuery.matches;

    const hoverSelector = [
        'a', 'button', 'summary', 'input', 'textarea', 'select',
        '.hover-target', '.project-card', '.timeline-content',
        '.edu-card', '.cert-card', '.skill-tag', '.keyword-tag',
        '.focus-pillar-card', '.narrative-block', '.contact-box', '.hero-image'
    ].join(', ');

    const deactivate = () => {
        if (!isCursorActive) return;
        isCursorActive = false;
        isLoopRunning = false;
        document.body.classList.remove('cursor-hover');
        cursorOutline.style.opacity = '0';
    };

    const animate = () => {
        if (!isCursorActive) { isLoopRunning = false; return; }
        const dx = mouseX - outlineX;
        const dy = mouseY - outlineY;
        outlineX += dx * 0.15;
        outlineY += dy * 0.15;
        cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
        if (Math.abs(dx) < 0.12 && Math.abs(dy) < 0.12) {
            outlineX = mouseX;
            outlineY = mouseY;
            cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
            isLoopRunning = false;
            return;
        }
        requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', (e) => {
        if (!shouldEnable()) { deactivate(); return; }
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!isCursorActive) {
            outlineX = mouseX;
            outlineY = mouseY;
            cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
            isCursorActive = true;
            cursorOutline.style.opacity = '1';
        }
        if (!isLoopRunning) {
            isLoopRunning = true;
            animate();
        }
    }, { passive: true });

    window.addEventListener('touchstart', deactivate, { passive: true });
    document.addEventListener('mouseleave', deactivate);
    window.addEventListener('blur', deactivate);
    window.addEventListener('resize', debounce(() => { if (!shouldEnable()) deactivate(); }, 100), { passive: true });

    document.addEventListener('mouseover', (e) => {
        if (shouldEnable() && e.target instanceof Element && e.target.closest(hoverSelector)) {
            document.body.classList.add('cursor-hover');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (!(e.target instanceof Element)) return;
        const target = e.target.closest(hoverSelector);
        if (shouldEnable() && target) {
            if (e.relatedTarget instanceof Node && target.contains(e.relatedTarget)) return;
            document.body.classList.remove('cursor-hover');
        }
    });
}

function initTypewriter() {
    const typeTarget = document.getElementById('typewriter');
    if (!typeTarget) return;

    const pageLang = document.documentElement.lang || 'en';
    const phrases = {
        en: [
            'Optimizing reality.',
            'Automating processes.',
            'Driving efficiency.',
            'Transforming data.',
            'Bridging tech & business.'
        ],
        de: [
            'Realität optimieren.',
            'Prozesse automatisieren.',
            'Effizienz steigern.',
            'Daten transformieren.',
            'Technik & Wirtschaft verbinden.'
        ],
        it: [
            'Ottimizzare la realtà.',
            'Automatizzare i processi.',
            'Guidare l’efficienza.',
            'Trasformare i dati.',
            'Unire tecnologia e business.'
        ]
    };
    const words = phrases[pageLang] || phrases.en;

    let wordIndex = 0;
    let charIndex = words[0].length;
    let isDeleting = true;
    let isVisible = true;
    let timer = null;

    typeTarget.textContent = words[0];

    function tick() {
        if (!isVisible) return;
        const current = words[wordIndex];
        charIndex += isDeleting ? -1 : 1;
        typeTarget.textContent = current.substring(0, charIndex) || '\u200B';

        let delay = isDeleting ? 42 : 76;
        if (!isDeleting && charIndex === current.length) {
            delay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 360;
        }
        timer = setTimeout(tick, delay);
    }

    function schedule(delayMs) {
        clearTimeout(timer);
        timer = setTimeout(tick, delayMs);
    }

    schedule(650);

    const hero = typeTarget.closest('.hero');
    if (hero && 'IntersectionObserver' in window) {
        let initialObserved = true;
        const obs = new IntersectionObserver((entries) => {
            const latest = entries[entries.length - 1];
            const nowVisible = latest.isIntersecting;
            if (initialObserved) {
                initialObserved = false;
                isVisible = nowVisible;
                if (!nowVisible) clearTimeout(timer);
                return;
            }
            if (nowVisible === isVisible) return;
            isVisible = nowVisible;
            if (isVisible) {
                schedule(500);
            } else {
                clearTimeout(timer);
            }
        }, { threshold: 0 });
        obs.observe(hero);
    }
}

function initTiltCards() {
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
        return;
    }
    document.querySelectorAll('.tilt-card').forEach(card => {
        let rect = null;
        card.addEventListener('mouseenter', () => { rect = card.getBoundingClientRect(); });
        card.addEventListener('mousemove', (e) => {
            if (!rect) rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rx = ((y - rect.height / 2) / (rect.height / 2)) * -10;
            const ry = ((x - rect.width / 2) / (rect.width / 2)) * 10;
            card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            rect = null;
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

// ==========================================
// 8. CONTACT FORM (ACCESSIBLE INLINE ERRORS, FORMAL ITALIAN LEI)
// ==========================================
const contactTranslations = {
    en: {
        sending: "Sending...",
        successTitle: "Message Sent!",
        successText: "Thank you for reaching out! Your message has been received successfully. I will review your inquiry and get back to you as soon as possible.",
        resetBtn: "Send Another Message",
        error: "Something went wrong while sending your message. Please try again or email daniel.karasani@gmail.com directly."
    },
    de: {
        sending: "Wird gesendet...",
        successTitle: "Nachricht gesendet!",
        successText: "Vielen Dank für Ihre Kontaktaufnahme! Ihre Nachricht wurde erfolgreich übermittelt. Ich werde Ihre Anfrage prüfen und mich so schnell wie möglich bei Ihnen melden.",
        resetBtn: "Weitere Nachricht senden",
        error: "Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder schreiben Sie direkt an daniel.karasani@gmail.com."
    },
    it: {
        sending: "Invio in corso...",
        successTitle: "Messaggio inviato!",
        successText: "Grazie per avermi contattato! Il Suo messaggio è stato ricevuto con successo. Esaminerò la Sua richiesta e Le risponderò al più presto.",
        resetBtn: "Invia un altro messaggio",
        error: "Si è verificato un errore durante l'invio. La prego di riprovare o di scrivere direttamente a daniel.karasani@gmail.com."
    }
};

function initContactForm() {
    const contactForm = document.querySelector('.contact-box form');
    if (!contactForm) return;

    const contactBox = document.querySelector('.contact-box');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (!submitBtn) return;

    const originalBtnHTML = submitBtn.innerHTML;
    const pageLang = document.documentElement.lang || 'en';
    const t = contactTranslations[pageLang] || contactTranslations.en;

    function showErrorBanner(msg) {
        let alertEl = contactForm.querySelector('.form-alert');
        if (!alertEl) {
            alertEl = document.createElement('div');
            alertEl.className = 'form-alert';
            alertEl.setAttribute('role', 'alert');
            contactForm.insertBefore(alertEl, submitBtn);
        }
        alertEl.textContent = msg;
    }

    function clearErrorBanner() {
        const alertEl = contactForm.querySelector('.form-alert');
        if (alertEl) alertEl.remove();
    }

    function resetSubmitButton() {
        submitBtn.disabled = false;
        contactForm.querySelectorAll('input, textarea').forEach(el => { el.disabled = false; });
        submitBtn.innerHTML = originalBtnHTML;
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrorBanner();

        const formData = new FormData(contactForm);
        const payload = JSON.stringify(Object.fromEntries(formData));

        submitBtn.disabled = true;
        contactForm.querySelectorAll('input, textarea').forEach(el => { el.disabled = true; });
        submitBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span>${t.sending}`;

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: payload
        })
            .then(async (response) => {
                const result = await response.json();
                if (response.status === 200 && result.success) {
                    contactForm.classList.add('contact-fade-out');
                    setTimeout(() => {
                        contactForm.style.display = 'none';
                        const card = document.createElement('div');
                        card.className = 'thank-you-card';
                        card.setAttribute('role', 'status');
                        card.innerHTML = `
                            <div class="success-animation">
                                <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52" aria-hidden="true">
                                    <circle class="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                                    <path class="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                                </svg>
                            </div>
                            <h3>${t.successTitle}</h3>
                            <p>${t.successText}</p>
                            <button type="button" class="btn btn-sm" id="btn-reset-form">${t.resetBtn}</button>
                        `;
                        contactBox.appendChild(card);

                        const resetBtn = card.querySelector('#btn-reset-form');
                        if (resetBtn) {
                            resetBtn.focus();
                            resetBtn.addEventListener('click', () => {
                                card.remove();
                                contactForm.reset();
                                contactForm.style.display = '';
                                contactForm.classList.remove('contact-fade-out');
                                resetSubmitButton();
                            });
                        }
                    }, 350);
                } else {
                    showErrorBanner(t.error);
                    resetSubmitButton();
                }
            })
            .catch(() => {
                showErrorBanner(t.error);
                resetSubmitButton();
            });
    });
}

// ==========================================
// 9. LOCALIZED BLOG FEED & ARTICLE MODAL
// ==========================================
let currentOpenPost = null;
let closePostTimer = null;
let blogModalTrigger = null;

function initBlogModalListeners() {
    const modal = document.getElementById('blog-modal');
    if (!modal || modal.dataset.listenersAttached === 'true') return;
    modal.dataset.listenersAttached = 'true';

    modal.addEventListener('click', (e) => {
        if (e.target === modal) window.closePost();
    });

    const shareBtn = document.getElementById('copy-post-link');
    if (shareBtn) {
        const lang = document.documentElement.lang || 'en';
        const copiedLabel = lang === 'de' ? 'Link kopiert!' : (lang === 'it' ? 'Link copiato!' : 'Link copied!');
        shareBtn.addEventListener('click', () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(window.location.href).catch(() => {});
            }
            const orig = shareBtn.textContent;
            shareBtn.textContent = copiedLabel;
            setTimeout(() => { shareBtn.textContent = orig; }, 1600);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') window.closePost();
        else if (e.key === 'Tab') trapFocus(modal, e);
    });
}

window.addEventListener('popstate', () => {
    const url = new URL(window.location);
    const postFile = url.searchParams.get('post');
    const modal = document.getElementById('blog-modal');
    if (postFile) {
        if (!modal || !modal.classList.contains('active') || currentOpenPost !== postFile) {
            window.openPost(postFile, false);
        }
    } else if (modal && modal.classList.contains('active')) {
        window.closePost(false);
    }
});

window.openPost = async function (filename, pushHistory = true) {
    const modal = document.getElementById('blog-modal');
    const reader = document.getElementById('md-reader');
    if (!modal || !reader) return;

    if (typeof filename !== 'string' || !/^[a-zA-Z0-9._-]+\.md$/.test(filename) || filename.includes('..')) {
        return;
    }

    if (closePostTimer) {
        clearTimeout(closePostTimer);
        closePostTimer = null;
    }

    blogModalTrigger = document.activeElement;
    currentOpenPost = filename;

    const pageLang = document.documentElement.lang || 'en';
    const blogTitleSuffix = {
        en: 'The Logic Log',
        de: 'Das Logik-Logbuch',
        it: 'Il Diario della Logica'
    };

    const loadingText = pageLang === 'de'
        ? '<em>Lade Artikel...</em>'
        : (pageLang === 'it' ? '<em>Caricamento articolo...</em>' : '<em>Loading article...</em>');

    const errorHTML = pageLang === 'de'
        ? '<h2>Artikel nicht gefunden</h2><p>Das angeforderte Dokument konnte nicht geladen werden.</p>'
        : (pageLang === 'it'
            ? '<h2>Articolo non trovato</h2><p>Impossibile caricare il documento richiesto.</p>'
            : '<h2>Article Not Found</h2><p>Could not load the requested document.</p>');

    modal.classList.add('active');
    document.body.classList.add('no-scroll');
    reader.innerHTML = loadingText;

    const closeBtn = modal.querySelector('.close-modal');
    if (closeBtn) setTimeout(() => closeBtn.focus(), 50);

    if (pushHistory) {
        try {
            const url = new URL(window.location);
            if (url.searchParams.get('post') !== filename) {
                url.searchParams.set('post', filename);
                window.history.pushState({}, '', url);
            }
        } catch {
            // Ignore restricted history API
        }
    }

    try {
        const response = await fetch(`posts/${encodeURIComponent(filename)}`);
        if (!response.ok) throw new Error('Not found');
        const markdownText = await response.text();
        if (currentOpenPost !== filename || !modal.classList.contains('active')) return;

        if (typeof window.marked !== 'undefined' && typeof window.DOMPurify !== 'undefined') {
            reader.innerHTML = window.DOMPurify.sanitize(window.marked.parse(markdownText));
        } else {
            const pre = document.createElement('pre');
            pre.style.whiteSpace = 'pre-wrap';
            pre.textContent = markdownText;
            reader.innerHTML = '';
            reader.appendChild(pre);
        }

        const matchTitle = markdownText.match(/^#\s+(.+)$/m);
        if (matchTitle) {
            activePageTitle = `${matchTitle[1].trim()} | ${blogTitleSuffix[pageLang] || blogTitleSuffix.en}`;
            document.title = activePageTitle;
        }
    } catch {
        if (currentOpenPost === filename) reader.innerHTML = errorHTML;
    }
};

window.closePost = function (pushHistory = true) {
    const modal = document.getElementById('blog-modal');
    const reader = document.getElementById('md-reader');
    if (!modal) return;

    currentOpenPost = null;
    modal.classList.remove('active');
    document.body.classList.remove('no-scroll');

    if (closePostTimer) clearTimeout(closePostTimer);
    if (reader) {
        closePostTimer = setTimeout(() => {
            if (!modal.classList.contains('active')) reader.innerHTML = '';
            closePostTimer = null;
        }, 350);
    }

    activePageTitle = originalTitle;
    document.title = originalTitle;

    if (pushHistory) {
        try {
            const url = new URL(window.location);
            if (url.searchParams.has('post')) {
                url.searchParams.delete('post');
                window.history.pushState({}, '', url);
            }
        } catch {
            // Ignore
        }
    }

    if (blogModalTrigger && typeof blogModalTrigger.focus === 'function') {
        blogModalTrigger.focus();
    }
};

async function initDynamicBlogFeed() {
    const grid = document.querySelector('.blog-grid');
    if (!grid) return;

    const lang = document.documentElement.lang || 'en';
    const readText = { en: 'Read Article', de: 'Artikel lesen', it: "Leggi l'articolo" }[lang] || 'Read Article';
    const loadingText = { en: 'Loading articles...', de: 'Lade Beiträge...', it: 'Caricamento articoli...' }[lang];
    const noscriptEl = grid.querySelector('noscript');

    grid.innerHTML = `<div class="blog-empty-message">${loadingText}</div>`;
    if (noscriptEl) grid.appendChild(noscriptEl);

    function escapeHTML(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    try {
        const res = await fetch('blog-posts.json');
        if (!res.ok) throw new Error('Feed error');
        const posts = await res.json();
        const filtered = posts.filter(post => post.languages && post.languages.includes(lang));

        grid.innerHTML = filtered.map(post => {
            const fileId = (post.files && post.files[lang]) || post.id;
            const dateStr = (post.date && (post.date[lang] || post.date.en)) || '';
            const readTime = (post.readTime && (post.readTime[lang] || post.readTime.en)) || '';
            const titleStr = (post.title && (post.title[lang] || post.title.en)) || '';
            const descStr = (post.description && (post.description[lang] || post.description.en)) || '';
            const catStr = post.category || 'General Topics';

            return `
                <a href="posts/${encodeURIComponent(fileId)}" data-post-id="${escapeHTML(fileId)}" data-category="${escapeHTML(catStr)}" class="blog-card hover-target">
                    <div class="blog-card-meta">
                        <span class="blog-date">${escapeHTML(dateStr)}</span>
                        ${readTime ? `<span class="blog-read-time">${escapeHTML(readTime)}</span>` : ''}
                    </div>
                    <h3>${escapeHTML(titleStr)}</h3>
                    <p>${escapeHTML(descStr)}</p>
                    <span class="project-link">${readText}
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </span>
                </a>
            `;
        }).join('');

        if (noscriptEl) grid.appendChild(noscriptEl);

        if (grid.dataset.clickBound !== 'true') {
            grid.dataset.clickBound = 'true';
            grid.addEventListener('click', (e) => {
                const card = e.target instanceof Element ? e.target.closest('.blog-card[data-post-id]') : null;
                if (card) {
                    e.preventDefault();
                    window.openPost(card.dataset.postId);
                }
            });
        }

        initBlogSorting();

        const postParam = new URLSearchParams(window.location.search).get('post');
        if (postParam) {
            // Map legacy EN IDs cleanly to localized variant when opening on DE/IT blog
            const matchedPost = posts.find(p => p.id === postParam || (p.files && Object.values(p.files).includes(postParam)));
            const resolvedFile = (matchedPost && matchedPost.files && matchedPost.files[lang]) || postParam;
            window.openPost(resolvedFile, false);
        }
    } catch {
        const errText = {
            en: 'Could not load blog posts. Please refresh or try again later.',
            de: 'Blog-Beiträge konnten nicht geladen werden. Bitte aktualisieren Sie die Seite.',
            it: 'Impossibile caricare gli articoli del blog. La prego di aggiornare la pagina.'
        }[lang];
        grid.innerHTML = `<div class="blog-empty-message">${errText}</div>`;
        if (noscriptEl) grid.appendChild(noscriptEl);
    }
}

function initBlogSorting() {
    const sortSelect = document.getElementById('blogSortSelect');
    const searchInput = document.getElementById('blogSearchInput');
    const grid = document.querySelector('.blog-grid');
    if (!grid) return;

    const lang = document.documentElement.lang || 'en';
    const emptyText = {
        en: 'No articles match your current filter or search.',
        de: 'Keine Artikel entsprechen dem aktuellen Filter oder Suchbegriff.',
        it: 'Nessun articolo corrisponde al filtro o alla ricerca corrente.'
    }[lang];

    const originalCards = Array.from(grid.querySelectorAll('.blog-card'));
    const filterBtns = document.querySelectorAll('.filter-btn');
    let activeCategory = 'all';

    let emptyEl = grid.querySelector('.blog-empty-message');
    if (!emptyEl) {
        emptyEl = document.createElement('div');
        emptyEl.className = 'blog-empty-message';
        emptyEl.setAttribute('role', 'status');
        emptyEl.style.display = 'none';
        emptyEl.textContent = emptyText;
        grid.appendChild(emptyEl);
    }

    function applyFilters() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        let visibleCount = 0;
        grid.querySelectorAll('.blog-card').forEach(card => {
            const text = `${card.querySelector('.blog-date')?.textContent || ''} ${card.querySelector('h3')?.textContent || ''} ${card.querySelector('p')?.textContent || ''}`.toLowerCase();
            const matchesSearch = !query || text.includes(query);
            const matchesCat = activeCategory === 'all' || (card.dataset.category || '') === activeCategory;
            const show = matchesSearch && matchesCat;
            card.style.display = show ? '' : 'none';
            if (show) visibleCount++;
        });
        emptyEl.style.display = visibleCount === 0 ? '' : 'none';
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget;
            filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
            target.classList.add('active');
            target.setAttribute('aria-pressed', 'true');
            activeCategory = target.dataset.filter || 'all';
            applyFilters();
        });
    });

    function parseDate(card) {
        const str = (card.querySelector('.blog-date')?.textContent || '').toLowerCase()
            .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/[^a-z0-9\s]/g, ' ');
        const months = {
            jan: 0, january: 0, januar: 0, gennaio: 0,
            feb: 1, february: 1, februar: 1, febbraio: 1,
            mar: 2, march: 2, marz: 2, maerz: 2, marzo: 2,
            apr: 3, april: 3, aprile: 3,
            may: 4, mai: 4, maggio: 4,
            jun: 5, june: 5, juni: 5, giugno: 5,
            jul: 6, july: 6, juli: 6, luglio: 6,
            aug: 7, august: 7, agosto: 7,
            sep: 8, september: 8, settembre: 8,
            oct: 9, october: 9, oktober: 9, ottobre: 9,
            nov: 10, november: 10, novembre: 10,
            dec: 11, december: 11, dezember: 11, dicembre: 11
        };
        const parts = str.split(/\s+/).filter(Boolean);
        let year = 1970, month = 0, day = 1;
        const yi = parts.findIndex(p => /^\d{4}$/.test(p));
        if (yi !== -1) { year = parseInt(parts.splice(yi, 1)[0], 10); }
        const mw = parts.find(p => months[p] !== undefined);
        if (mw) { month = months[mw]; parts.splice(parts.indexOf(mw), 1); }
        const dw = parts.find(p => /^\d{1,2}$/.test(p));
        if (dw) { day = parseInt(dw, 10); }
        return new Date(year, month, day);
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            const val = sortSelect.value;
            const ordered = val === 'default' ? [...originalCards] : Array.from(grid.querySelectorAll('.blog-card')).sort((a, b) => {
                if (val === 'newest' || val === 'oldest') {
                    return val === 'newest' ? parseDate(b) - parseDate(a) : parseDate(a) - parseDate(b);
                }
                const ta = (a.querySelector('h3')?.textContent || '').trim().toLowerCase();
                const tb = (b.querySelector('h3')?.textContent || '').trim().toLowerCase();
                return val === 'az' ? ta.localeCompare(tb) : tb.localeCompare(ta);
            });
            ordered.forEach(card => grid.insertBefore(card, emptyEl));
            applyFilters();
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', debounce(applyFilters, 140));
    }
}

// ==========================================
// 10. GALLERY LIGHTBOX (AIR ANALYZER)
// ==========================================
function initGalleryLightbox() {
    const triggers = Array.from(document.querySelectorAll('.gallery-trigger'));
    if (!triggers.length) return;

    const lang = document.documentElement.lang || 'en';
    const labels = {
        en: { dialog: 'Image viewer', close: 'Close image', prev: 'Previous image', next: 'Next image' },
        de: { dialog: 'Bildansicht', close: 'Bild schließen', prev: 'Vorheriges Bild', next: 'Nächstes Bild' },
        it: { dialog: 'Visualizzatore immagini', close: 'Chiudi immagine', prev: 'Immagine precedente', next: 'Immagine successiva' }
    }[lang] || { dialog: 'Image viewer', close: 'Close image', prev: 'Previous', next: 'Next' };

    const modal = document.createElement('div');
    modal.id = 'lightbox-modal';
    modal.className = 'lightbox-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', labels.dialog);
    modal.innerHTML = `
        <button type="button" class="lightbox-btn lightbox-close" aria-label="${labels.close}">&times;</button>
        <button type="button" class="lightbox-btn lightbox-prev" aria-label="${labels.prev}">&#8249;</button>
        <figure class="lightbox-figure">
            <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="">
            <figcaption class="lightbox-caption"></figcaption>
        </figure>
        <button type="button" class="lightbox-btn lightbox-next" aria-label="${labels.next}">&#8250;</button>
    `;
    document.body.appendChild(modal);

    const imgEl = modal.querySelector('img');
    const capEl = modal.querySelector('.lightbox-caption');
    const closeBtn = modal.querySelector('.lightbox-close');
    const prevBtn = modal.querySelector('.lightbox-prev');
    const nextBtn = modal.querySelector('.lightbox-next');

    let index = 0;
    let opener = null;
    let touchStartX = 0;

    function render(i) {
        index = (i + triggers.length) % triggers.length;
        const img = triggers[index].querySelector('img');
        if (!img) return;
        imgEl.src = img.src;
        imgEl.alt = img.alt;
        capEl.textContent = `${img.alt} (${index + 1} / ${triggers.length})`;
    }

    function open(i, trigger) {
        opener = trigger;
        render(i);
        modal.classList.add('active');
        document.body.classList.add('no-scroll');
        setTimeout(() => closeBtn.focus(), 40);
    }

    function close() {
        if (!modal.classList.contains('active')) return;
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
        if (opener && typeof opener.focus === 'function') opener.focus();
    }

    triggers.forEach((btn, i) => btn.addEventListener('click', () => open(i, btn)));
    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => render(index - 1));
    nextBtn.addEventListener('click', () => render(index + 1));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

    modal.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    modal.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 45) render(diff > 0 ? index - 1 : index + 1);
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') render(index - 1);
        else if (e.key === 'ArrowRight') render(index + 1);
        else if (e.key === 'Tab') trapFocus(modal, e);
    });
}

// ==========================================
// 11. PRIVACY & LEGAL NOTICE MODAL (GDPR / ITALY)
// ==========================================
function initPrivacyModal() {
    const openBtn = document.getElementById('open-privacy-modal');
    const modal = document.getElementById('privacy-modal');
    if (!openBtn || !modal) return;
    const closeBtn = modal.querySelector('.close-modal');

    function open() {
        modal.classList.add('active');
        document.body.classList.add('no-scroll');
        if (closeBtn) setTimeout(() => closeBtn.focus(), 40);
    }

    function close() {
        if (!modal.classList.contains('active')) return;
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
        openBtn.focus();
    }

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'Tab') trapFocus(modal, e);
    });
}

// ==========================================
// 12. PRINT RESUME DETAILS EXPANSION
// ==========================================
function initPrintHelpers() {
    const openedForPrint = [];
    window.addEventListener('beforeprint', () => {
        openedForPrint.length = 0;
        document.querySelectorAll('details.role-details:not([open])').forEach(d => {
            d.setAttribute('open', '');
            openedForPrint.push(d);
        });
    });
    window.addEventListener('afterprint', () => {
        openedForPrint.forEach(d => d.removeAttribute('open'));
        openedForPrint.length = 0;
    });
}

// ==========================================
// 13. BOOTSTRAP & SERVICE WORKER
// ==========================================
function bootApp() {
    initThemeToggle();
    initDynamicLinksAndDurations();
    initDynamicTabTitle();
    initScrollProgressBar();
    initAutoHideNavAndBackToTop();
    initScrollSpy();
    initRevealObserver();
    initMobileNav();
    initCommandPalette();
    initCursorHalo();
    initTypewriter();
    initTiltCards();
    initContactForm();
    initBlogModalListeners();
    initGalleryLightbox();
    initPrivacyModal();
    initPrintHelpers();

    if (document.querySelector('.blog-grid')) {
        initDynamicBlogFeed();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootApp);
} else {
    bootApp();
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}